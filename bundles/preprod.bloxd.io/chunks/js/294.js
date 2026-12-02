export const id = 294;
export const ids = [294];
export const modules = {
  42666: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => BP
    });
    var tV = PV(219);
    const pV = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var fV = PV(70),
      IV = PV(3750),
      SV = PV(1250),
      gV = PV.n(SV),
      jV = PV(24),
      ZV = PV(1669),
      cV = PV(42),
      bV = PV(1338),
      kV = PV(39400),
      LV = PV(1728),
      TV = PV(32);
    var wV = PV(41474),
      nV = PV(41471);
    const eV = 2 * Math.PI * 17;

    function sV(VV, XV, PV) {
      const {
        santaMarketMinX: tV,
        santaMarketMinZ: pV,
        santaMarketSize: fV
      } = VV;
      return (0, nV.e)(XV, PV, {
        mapMinX: tV,
        mapMaxX: tV + fV,
        mapMinZ: pV,
        mapMaxZ: pV + fV
      })
    }

    function YV(VV, XV, PV) {
      return function(VV, XV, PV, tV, pV) {
        const fV = PV / 3,
          IV = VV => Math.min(2, Math.max(0, Math.floor(VV / fV)));
        return 3 * IV(pV - XV) + 2 - IV(tV - VV)
      }(VV.santaMarketMinX, VV.santaMarketMinZ, VV.santaMarketSize, XV, PV)
    }
    const UV = "secretSantaDistrictEntered",
      CV = "data-here";
    class lV {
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
      update(VV, XV, PV, tV, pV) {
        const fV = performance.now(),
          IV = 100 / VV.santaMarketSize,
          SV = 4 + .008 * Math.min(1e3, fV - this.lastAt),
          gV = Math.hypot(XV - this.lastLeft, PV - this.lastTop) > SV * IV;
        this.lastLeft = XV, this.lastTop = PV, this.lastAt = fV;
        const jV = gV ? -1 : this.here,
          ZV = function(VV, XV, PV, tV, pV) {
            if (VV >= 0) {
              const XV = 100 / 3,
                fV = VV % 3 * XV,
                IV = Math.floor(VV / 3) * XV;
              if (PV >= fV - pV && PV <= fV + XV + pV && tV >= IV - pV && tV <= IV + XV + pV) return VV
            }
            return XV
          }(jV, tV, XV, PV, 1.5 * IV);
        if (ZV !== this.here) {
          var cV, bV;
          this.here = ZV;
          const XV = VV.santaMarketDistricts[ZV];
          jV >= 0 && fV - (null !== (cV = this.bannerAt[ZV]) && void 0 !== cV ? cV : -1 / 0) >= 8e3 ? (this.bannerAt[ZV] = fV, this.bannerSeq++, this.setBanner({
            key: XV,
            seq: this.bannerSeq,
            at: fV
          })) : (null === (bV = this.getBanner()) || void 0 === bV ? void 0 : bV.key) !== XV && this.setBanner(null)
        }
        var kV, LV;
        this.here !== this.drawnHere && (null === (kV = this.drawnCell) || void 0 === kV || kV.removeAttribute(CV), this.drawnCell = pV.querySelector(`[data-district="${this.here}"]`), null === (LV = this.drawnCell) || void 0 === LV || LV.setAttribute(CV, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(VV) {
        null === VV && null === this.banner || (this.banner = VV, TV.j.mZ(UV, VV))
      }
    }
    const EV = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      OV = ["blend", "clues", "bells", "tree", "coal"],
      FV = "secretSantaGiftedTipNext";
    const KV = "secretSantaTipChanged";
    class rV {
      constructor() {
        this.shown = null, this.count = 0, this.lt = null, this.hideTimer = null
      }
      Oc(VV) {
        this.clearTimers(), this.lt = setTimeout((() => {
          var XV;
          this.lt = null;
          const {
            tip: PV,
            next: tV
          } = function(VV, XV) {
            if ("caught" === VV || "coaled" === VV) return {
              tip: VV,
              next: XV
            };
            const PV = XV % OV.length;
            return {
              tip: OV[PV],
              next: PV + 1
            }
          }(VV, null !== (XV = cV.l.getItem(FV)) && void 0 !== XV ? XV : 0);
          "gifted" === VV && cV.l.setItem(FV, tV), this.set({
            tip: PV,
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
      set(VV) {
        VV !== this.shown && (this.shown = VV, TV.j.mZ(KV, VV))
      }
      clearTimers() {
        this.lt && (clearTimeout(this.lt), this.lt = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class WV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = VV, this.minSpanMs = XV, this.element = null, this.animation = null
      }
      bind(VV, XV, PV) {
        this.element = VV, this.run(XV, PV)
      }
      run(VV) {
        var XV;
        let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (XV = this.animation) || void 0 === XV || XV.cancel(), this.animation = null, !this.element || null === VV) return;
        const tV = Math.max(1, PV, this.minSpanMs),
          pV = tV - PV,
          fV = VV => Math.max(0, Math.min(1, VV / tV));
        this.animation = this.element.animate([this.at(fV(Math.max(0, VV) + pV)), this.at(fV(pV))], {
          duration: Math.max(1, VV),
          fill: "forwards"
        })
      }
    }

    function dV() {
      return new WV((VV => ({
        opacity: .5 + .5 * VV
      })), 5e3)
    }
    class aV {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(VV, XV, PV) {
        var tV, pV;
        this.forgetOldRoundTrips(VV);
        const fV = VV - this.lastPressAt;
        if (this.lastPressAt = VV, fV < this.quietMs() || this.awaitingTimedOut(VV) || "idle" !== this.state || PV || VV < this.cooldownUntil || null === XV) return 0;
        const IV = Math.max(0, XV.awaySpeed) * ((null !== (tV = this.averageRoundTrip) && void 0 !== tV ? tV : 300) / 1e3);
        return XV.distance + IV > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = VV, this.ownRing = !0, this.faded = !1, 500 + (null !== (pV = this.averageRoundTrip) && void 0 !== pV ? pV : 0))
      }
      turnedAway(VV, XV, PV) {
        if (!this.mayTurnAway(VV)) return !1;
        const tV = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(XV <= 40 + (tV >= PV ? 180 : 180 * Math.asin(tV / PV) / Math.PI) && PV <= 5 + Math.max(.5, tV)) && (this.faded = !0, !0)
      }
      mayTurnAway(VV) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && VV - this.predictedAt <= 350
      }
      Oc(VV, XV, PV) {
        const tV = XV > 0 || !PV,
          pV = "predicted" === this.state;
        return PV && (this.cooldownUntil = VV + 1e3), tV && pV ? this.learnRoundTrip(VV, VV - this.predictedAt) : tV && this.awaitingTimedOut(VV) && (this.timedOutPressAt = null), XV > 0 ? (this.state = "confirmed", pV ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: XV
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !PV ? null : {
          kind: "end",
          done: PV
        })
      }
      expired(VV) {
        var XV;
        return !("predicted" !== this.state || VV - this.predictedAt < 1200 + (null !== (XV = this.averageRoundTrip) && void 0 !== XV ? XV : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(VV, VV - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var VV;
        const XV = this.recentRoundTrips.reduce(((VV, XV) => {
          let {
            ms: PV
          } = XV;
          return Math.max(VV, PV)
        }), null !== (VV = this.averageRoundTrip) && void 0 !== VV ? VV : 0);
        return Math.max(300, XV > 0 ? 1.5 * XV + 300 : 1e3)
      }
      awaitingTimedOut(VV) {
        return null !== this.timedOutPressAt && VV - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(VV) {
        for (; this.recentRoundTrips.length > 0 && VV - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(VV, XV) {
        const PV = Math.min(2e3, Math.max(0, XV));
        this.averageRoundTrip = null === this.averageRoundTrip ? PV : this.averageRoundTrip + .3 * (PV - this.averageRoundTrip), this.recentRoundTrips.push({
          at: VV,
          ms: PV
        })
      }
    }
    const iV = "secretSantaHudChanged",
      zV = "SecretSantaHudShown",
      uV = "SecretSantaMatchOrFinish",
      vV = "SecretSantaNaughtyLock",
      DV = ["Wrapping", "Naughty", "Cancelled"],
      BV = {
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
    class QV {
      constructor(VV) {
        this.onWrapStart = VV, this.view = BV, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new WV((VV => ({
          strokeDashoffset: 1 - VV
        }))), this.targetGlow = dV(), this.circleFade = dV(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new aV, this.district = new lV, this.tips = new rV, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = VV => {
          this.map = VV, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = VV => {
          this.arrow = VV, this.drawnArrow = ""
        }, this.bindCountdown = VV => {
          this.countdown.bind(VV, this.hintMsLeft())
        }, this.bindTargetGlow = VV => {
          this.targetGlow.bind(VV, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = VV => {
          this.circleFade.bind(VV, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = VV => {
          var XV;
          this.stopRing(), this.ring = VV, this.ringFill = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".SecretSantaRingFill")) && void 0 !== XV ? XV : null;
          const PV = this.view.naughtyEndsAt - performance.now();
          VV && PV > 0 && this.runRing("Naughty", PV)
        }, this.bindFlash = VV => {
          var XV;
          null === (XV = this.flashAnimation) || void 0 === XV || XV.cancel(), this.flashAnimation = null, this.flash = VV
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(VV) {
        this.district.reset(), this.tips.clear(), this.mZ({
          ...this.view,
          market: VV,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(VV) {
        VV !== this.view.bells && this.mZ({
          ...this.view,
          bells: VV
        })
      }
      receiveHint(VV) {
        const XV = this.view.hint,
          PV = oV(this.view.nextHintAt, performance.now() + VV.santaHintNextInMs, 1e3),
          tV = PV > this.view.nextHintAt,
          pV = !XV || XV.santaHintContract !== VV.santaHintContract || XV.santaHintDistrict !== VV.santaHintDistrict || XV.santaHintCircleX !== VV.santaHintCircleX || XV.santaHintCircleZ !== VV.santaHintCircleZ,
          fV = "hunting" === VV.santaHintState && (tV || pV) ? this.view.pulse + 1 : this.view.pulse;
        fV !== this.view.pulse && (this.targetFreshAt = performance.now()), this.mZ({
          ...this.view,
          hint: VV,
          nextHintAt: PV,
          pulse: fV
        }), this.restartCountdown()
      }
      receiveStatus(VV) {
        var XV, PV;
        const tV = performance.now(),
          pV = oV(this.view.endsAt, tV + VV.santaStatusMsLeft),
          fV = VV.santaStatusNaughtyMs > 0 ? oV(this.view.naughtyEndsAt, tV + VV.santaStatusNaughtyMs) : 0,
          IV = 0 !== fV && 0 === this.view.naughtyEndsAt,
          SV = null !== (XV = VV.santaStatusTreeLitInMs) && void 0 !== XV ? XV : null,
          gV = null === SV ? 0 : oV(this.view.treeLitAt, tV + SV),
          jV = !0 === VV.santaStatusRush,
          ZV = jV && 0 === this.view.rushBannerAt ? tV : this.view.rushBannerAt;
        this.mZ({
          ...this.view,
          status: VV,
          endsAt: pV,
          naughtyEndsAt: fV,
          treeLitAt: gV,
          rush: jV,
          rushBannerAt: ZV,
          shown: VV.santaStatusMsLeft > 0
        }), this.scheduleEnd(pV - tV), IV ? this.runRing("Naughty", VV.santaStatusNaughtyMs) : 0 === fV && null !== (PV = this.ring) && void 0 !== PV && PV.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(VV, XV) {
        if (!this.view.shown) return !1;
        const PV = this.wrap.press(VV, XV, this.view.naughtyEndsAt > VV);
        return PV > 0 && this.startWrapRing(Math.max(1, PV - (performance.now() - VV))), PV > 0
      }
      aimAtWrap(VV, XV) {
        const PV = performance.now();
        return this.wrap.turnedAway(PV, VV, XV) && this.endWrapRing(!1), this.wrap.mayTurnAway(PV)
      }
      receiveWrap(VV, XV) {
        const PV = this.wrap.Oc(performance.now(), VV, XV);
        "start" === (null === PV || void 0 === PV ? void 0 : PV.kind) ? this.startWrapRing(PV.ms): "end" === (null === PV || void 0 === PV ? void 0 : PV.kind) && (PV.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(PV.done))
      }
      snowBlink() {
        var VV, XV, PV;
        null === (VV = this.flashAnimation) || void 0 === VV || VV.cancel();
        this.flashAnimation = null !== (XV = null === (PV = this.flash) || void 0 === PV ? void 0 : PV.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== XV ? XV : null
      }
      frame(VV, XV) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: PV,
          hint: tV
        } = this.view;
        if (!this.view.shown || !PV || !XV || !this.arrow || !this.map) return;
        const [pV, fV] = sV(PV, XV[0], XV[2]), IV = Math.min(100, Math.max(0, pV)), SV = Math.min(100, Math.max(0, fV)), gV = Math.min(95, Math.max(5, IV)), jV = Math.min(95, Math.max(5, SV)), ZV = Math.round(180 * function(VV) {
          return VV - wV.f
        }(VV) / Math.PI), cV = `${gV.toFixed(1)}% ${jV.toFixed(1)}% ${ZV}`;
        cV !== this.drawnArrow && (this.drawnArrow = cV, this.arrow.style.left = `${gV.toFixed(1)}%`, this.arrow.style.top = `${jV.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${ZV}deg)`), this.district.update(PV, IV, SV, YV(PV, XV[0], XV[2]), this.map);
        const bV = "hunting" === (null === tV || void 0 === tV ? void 0 : tV.santaHintState) ? tV : null,
          kV = null !== bV && function(VV, XV) {
            let [PV, , tV] = XV;
            const {
              santaHintCircleX: pV,
              santaHintCircleZ: fV,
              santaHintCircleR: IV
            } = VV;
            return null !== pV && null !== fV && IV > 0 && Math.hypot(PV - pV, tV - fV) <= IV
          }(bV, XV);
        kV !== this.drawnInCircle && (this.drawnInCircle = kV, this.map.toggleAttribute("data-in-circle", kV))
      }
      dispose() {
        var VV;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(uV), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (VV = this.flashAnimation) || void 0 === VV || VV.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(zV, vV), this.view = BV
      }
      mZ(VV) {
        this.view = VV, document.body.classList.toggle(zV, VV.shown), document.body.classList.toggle(vV, VV.shown && 0 !== VV.naughtyEndsAt), VV.shown && (this.clearFinishEnd(), document.body.classList.add(uV)), TV.j.mZ(iV, VV, !0)
      }
      scheduleEnd(VV) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.mZ({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(uV)
          }), 13e3)
        }), VV)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var VV;
        return "hunting" === (null === (VV = this.view.hint) || void 0 === VV ? void 0 : VV.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const VV = this.hintMsLeft();
        this.countdown.run(VV), this.targetGlow.run(VV, this.targetFadeMs()), this.circleFade.run(VV, this.targetFadeMs())
      }
      runRing(VV, XV) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(VV);
        const [PV, tV] = "Wrapping" === VV ? [eV, 0] : [0, eV], pV = [{
          strokeDashoffset: PV
        }, {
          strokeDashoffset: tV
        }], fV = this.ringFill.animate(pV, {
          duration: XV,
          fill: "forwards"
        });
        this.ringAnimation = fV, "Naughty" === VV && (fV.onfinish = () => {
          this.ringAnimation === fV && this.stopRing()
        })
      }
      startWrapRing(VV) {
        this.runRing("Wrapping", VV), this.onWrapStart()
      }
      endWrapRing(VV) {
        const XV = this.ring;
        if (null === XV || void 0 === XV || !XV.classList.contains("Wrapping")) return;
        var PV, tV;
        VV ? null === (PV = this.ringAnimation) || void 0 === PV || PV.finish() : null === (tV = this.ringAnimation) || void 0 === tV || tV.pause();
        XV.classList.toggle("Cancelled", !VV);
        const pV = XV.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: VV ? 1.6 : .8
        }], {
          duration: VV ? 350 : 300,
          easing: VV ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = pV, pV.onfinish = () => {
          this.ringEndAnimation === pV && this.stopRing()
        }
      }
      stopRing() {
        var VV, XV, PV;
        null === (VV = this.ringAnimation) || void 0 === VV || VV.cancel(), null === (XV = this.ringEndAnimation) || void 0 === XV || XV.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (PV = this.ring) || void 0 === PV || PV.classList.remove(...DV)
      }
    }

    function oV(VV, XV) {
      return 0 === VV || XV - VV > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? XV : Math.min(VV, XV)
    }
    var hV = PV(1452);
    const qV = "secretSantaControlsShown",
      GV = (0, fV.memo)((function(VV) {
        let {
          controller: XV
        } = VV;
        const {
          isTouchScreen: PV
        } = (0, jV.k)(["isTouchScreen"]), tV = (0, ZV.x)(), {
          t: pV
        } = (0, bV.F)(), IV = (0, LV.j)(iV, XV.getView()).shown, SV = (0, kV.g)(), [TV] = (0, fV.useState)((() => {
          var VV;
          return null !== (VV = cV.l.getItem(qV)) && void 0 !== VV ? VV : 0
        })), [wV, nV] = (0, fV.useState)(TV >= 2), [eV, sV] = (0, fV.useState)(!1), YV = (0, fV.useRef)(!1), UV = !wV && eV && IV && (!PV || tV);
        return (0, fV.useEffect)((() => {
          if (!IV || eV || wV) return;
          const VV = setTimeout((() => {
            sV(!0)
          }), 16500);
          return () => {
            clearTimeout(VV)
          }
        }), [IV, eV, wV]), (0, fV.useEffect)((() => {
          !UV || SV || YV.current || (YV.current = !0, cV.l.setItem(qV, TV + 1))
        }), [UV, SV, TV]), (0, kV.k)(UV ? "secretSanta" : null, SV, (() => {
          nV(!0)
        })), UV ? (0, hV.jsxs)("div", {
          className: gV()("ControlsTutorialDiv", {
            Covered: SV
          }),
          children: [(0, hV.jsx)(kV.d, {}), (0, hV.jsx)(kV.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, hV.jsx)(kV.b, {
            header: pV("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), tV && (0, hV.jsx)(kV.b, {
            header: pV("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var JV = PV(39510),
      NV = PV(5213),
      RV = PV(36623),
      MV = PV(1267),
      AV = PV(1596),
      yV = PV(39555);
    const xV = (0, fV.memo)((function(VV) {
      let {
        controller: XV,
        naughtyEndsAt: PV
      } = VV;
      return (0, hV.jsxs)("div", {
        ref: XV.bindRing,
        className: "SecretSantaRing",
        children: [(0, hV.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, hV.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, hV.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: eV,
              strokeDashoffset: eV
            }
          })]
        }), PV > 0 && (0, hV.jsx)(HV, {
          endsAt: PV
        })]
      })
    }));

    function HV(VV) {
      let {
        endsAt: XV
      } = VV;
      const {
        t: PV
      } = (0, bV.F)(), tV = (0, yV.g)(XV);
      return tV <= 0 ? null : (0, hV.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, hV.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, hV.jsx)(AV.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", PV("secretSantaHud:naughty")]
        }), (0, hV.jsx)("span", {
          children: PV("secretSantaHud:naughtyWait", {
            seconds: tV
          })
        })]
      })
    }
    const mV = "user-magnifying-glass",
      VX = "tree-christmas",
      XX = {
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

    function PX(VV) {
      return VV && XX[VV] || "snowflake"
    }
    const tX = "SecretSantaDistrictBanner",
      pX = {
        animationDuration: "2200ms"
      },
      fX = (0, fV.memo)((function(VV) {
        let {
          controller: XV
        } = VV;
        const {
          t: PV
        } = (0, bV.F)(), tV = (0, LV.j)(UV, XV.district.getBanner());
        return tV ? (0, hV.jsxs)("div", {
          className: gV()(tX, `District-${tV.key}`),
          style: pX,
          children: [(0, hV.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, hV.jsx)(AV.e, {
              name: PX(tV.key)
            })
          }), PV(`secretSantaHud:district_${tV.key}`)]
        }, tV.seq) : null
      }));
    var IX = PV(2337),
      SX = PV(1422);
    const gX = "\x01",
      jX = "\x02";

    function ZX(VV) {
      let {
        scarf: XV,
        className: PV
      } = VV;
      const {
        t: tV
      } = (0, bV.F)();
      return (0, hV.jsxs)("span", {
        className: gV()("SecretSantaScarf", `Scarf-${XV}`, PV),
        children: [(0, hV.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), tV(`secretSantaHud:scarfName_${XV}`)]
      })
    }
    const cX = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function bX(VV) {
      let {
        hat: XV,
        className: PV
      } = VV;
      const {
        t: tV
      } = (0, bV.F)();
      return (0, hV.jsxs)("span", {
        className: gV()("SecretSantaHat", `Hat-${XV}`, PV),
        children: [(0, hV.jsx)(AV.e, {
          name: cX[XV]
        }), " ", tV(`secretSantaHud:hatName_${XV}`)]
      })
    }

    function kX(VV) {
      let {
        scarf: XV,
        hat: PV
      } = VV;
      const {
        t: tV
      } = (0, bV.F)();
      return (0, hV.jsx)(hV.Fragment, {
        children: LX(tV("secretSantaHud:lookName", {
          scarf: gX,
          hat: jX
        }), (0, hV.jsx)(ZX, {
          scarf: XV
        }), (0, hV.jsx)(bX, {
          hat: PV
        }))
      })
    }

    function LX(VV) {
      for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
      const pV = [];
      return VV.split(gX).forEach(((VV, XV) => {
        XV > 0 && pV.push(PV[0]), VV.split(jX).forEach(((VV, XV) => {
          XV > 0 && pV.push(PV[1]), pV.push(VV)
        }))
      })), pV.map(((VV, XV) => (0, hV.jsx)(fV.Fragment, {
        children: VV
      }, XV)))
    }
    const TX = {
        circle: {
          icon: mV,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: VX,
          text: "secretSantaHud:targetLit"
        }
      },
      wX = (0, fV.memo)((function(VV) {
        var XV, PV, tV;
        let {
          controller: pV,
          market: IV,
          hint: SV,
          nextHintAt: jV,
          pulse: ZV,
          rush: cV
        } = VV;
        const {
          t: kV
        } = (0, bV.F)(), LV = (0, IX.h)("hiddenPlayerNames"), TV = null !== (XV = null === SV || void 0 === SV ? void 0 : SV.santaHintState) && void 0 !== XV ? XV : "none", wV = null !== (PV = null === SV || void 0 === SV ? void 0 : SV.santaHintTargetName) && void 0 !== PV ? PV : null, nV = null !== wV && (0, hV.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, SX.g)(wV, LV)
        }), eV = "hunting" === TV && null !== SV, sV = eV && !0 === SV.santaHintTreeLit, YV = function(VV, XV) {
          const [PV, tV] = (0, fV.useState)(null);
          XV && (null === PV || void 0 === PV ? void 0 : PV.contract) !== VV && tV({
            contract: VV,
            until: performance.now() + 1e4
          });
          const pV = (null === PV || void 0 === PV ? void 0 : PV.contract) === VV ? PV.until : 0,
            IV = (0, yV.g)(pV);
          0 !== pV && 0 === IV && tV({
            contract: VV,
            until: 0
          });
          return XV && IV > 0
        }(null !== (tV = null === SV || void 0 === SV ? void 0 : SV.santaHintContract) && void 0 !== tV ? tV : 0, eV && SV.santaHintCircleR > 0 && !sV && !cV);
        let UV, CV = `${TV}-${null!==wV&&void 0!==wV?wV:""}`;
        if (SV && "none" !== TV && nV)
          if ("lost" === TV) UV = (0, hV.jsxs)(hV.Fragment, {
            children: [(0, hV.jsx)(AV.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", LX(kV("secretSantaHud:lostLine", {
              name: gX
            }), nV)]
          });
          else if (null !== SV.santaHintScarf) {
          var lV, EV;
          CV += `-scarf-${SV.santaHintScarf}-${null!==(lV=SV.santaHintHat)&&void 0!==lV?lV:""}`, UV = LX(kV("secretSantaHud:lookingFor", {
            name: gX,
            clue: jX
          }), nV, (0, hV.jsx)(eX, {
            scarf: SV.santaHintScarf,
            hat: null !== (EV = SV.santaHintHat) && void 0 !== EV ? EV : null
          }))
        } else {
          const VV = null === IV || void 0 === IV ? void 0 : IV.santaMarketDistricts[SV.santaHintDistrict];
          CV += `-district-${null!==VV&&void 0!==VV?VV:"?"}`, UV = LX(kV("secretSantaHud:findIn", {
            name: gX,
            district: jX
          }), nV, (0, hV.jsxs)("span", {
            className: gV()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== VV && `District-${VV}`),
            children: [(0, hV.jsx)(AV.e, {
              name: PX(VV)
            }), " ", void 0 !== VV ? kV(`secretSantaHud:district_${VV}`) : "?"]
          }))
        } else UV = kV("secretSantaHud:finding");
        const [OV, FV] = (0, fV.useState)({
          key: CV,
          pulse: ZV
        });
        OV.key !== CV && FV({
          key: CV,
          pulse: ZV
        });
        const KV = OV.key === CV && ZV !== OV.pulse;
        return (0, hV.jsxs)("div", {
          className: gV()("SecretSantaTarget", `State-${TV}`),
          children: [UV, "hunting" === TV && (0, hV.jsxs)(hV.Fragment, {
            children: [(0, hV.jsx)(nX, {
              controller: pV,
              nextHintAt: jV,
              note: sV ? "lit" : YV ? "circle" : null
            }), KV && (0, hV.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, ZV)]
          })]
        }, CV)
      }));

    function nX(VV) {
      let {
        controller: XV,
        nextHintAt: PV,
        note: tV
      } = VV;
      const {
        t: pV
      } = (0, bV.F)(), IV = (0, yV.g)(PV), [SV, gV] = (0, fV.useState)(null), [jV, ZV] = (0, fV.useState)(null);
      (0, fV.useLayoutEffect)((() => {
        if (!SV) return;
        const VV = () => {
          const VV = SV.offsetWidth,
            XV = SV.offsetHeight;
          ZV((PV => PV && PV.width === VV && PV.height === XV ? PV : {
            width: VV,
            height: XV
          }))
        };
        VV();
        const XV = new ResizeObserver(VV);
        return XV.observe(SV), () => {
          XV.disconnect()
        }
      }), [SV]);
      return (0, hV.jsxs)(hV.Fragment, {
        children: [(0, hV.jsx)("div", {
          ref: gV,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: jV && jV.width > 8 && jV.height > 8 && (0, hV.jsx)("svg", {
            viewBox: `0 0 ${jV.width} ${jV.height}`,
            children: (0, hV.jsx)("path", {
              ref: XV.bindCountdown,
              d: `M${jV.width/2} 2H${jV.width-2}V${jV.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === tV ? (0, hV.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, hV.jsx)(AV.e, {
            name: "arrows-rotate"
          }), " ", pV("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, IV)
          })]
        }) : (0, hV.jsx)(sX, {
          kind: tV
        }, tV)]
      })
    }

    function eX(VV) {
      let {
        scarf: XV,
        hat: PV
      } = VV;
      return (0, hV.jsxs)(hV.Fragment, {
        children: [(0, hV.jsx)(ZX, {
          scarf: XV,
          className: "SecretSantaClueChip"
        }), null !== PV && (0, hV.jsxs)(hV.Fragment, {
          children: [(0, hV.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, hV.jsx)(bX, {
            hat: PV,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function sX(VV) {
      let {
        kind: XV
      } = VV;
      const {
        t: PV
      } = (0, bV.F)(), {
        icon: tV,
        text: pV
      } = TX[XV];
      return (0, hV.jsxs)("div", {
        className: gV()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${XV}`),
        children: [(0, hV.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, hV.jsx)(AV.e, {
            name: tV
          })
        }), " ", PV(pV)]
      })
    }
    const YX = "SecretSantaTip",
      UX = (0, fV.memo)((function(VV) {
        let {
          controller: XV
        } = VV;
        const {
          t: PV
        } = (0, bV.F)(), tV = (0, LV.j)(KV, XV.tips.getShown());
        return tV ? (0, hV.jsxs)("div", {
          className: YX,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, hV.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, hV.jsx)(AV.e, {
              name: EV[tV.tip]
            })
          }), (0, hV.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, hV.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, hV.jsx)(AV.e, {
                name: "lightbulb"
              }), " ", PV("secretSantaHud:tipTitle")]
            }), (0, hV.jsx)("span", {
              className: "SecretSantaTipLine",
              children: PV(`secretSantaHud:tip_${tV.tip}`)
            })]
          })]
        }, tV.id) : null
      })),
      CX = "SecretSantaRushBanner",
      lX = {
        animationDuration: "4500ms"
      },
      EX = (0, fV.memo)((function(VV) {
        let {
          shownAt: XV
        } = VV;
        const {
          t: PV
        } = (0, bV.F)(), tV = (0, yV.g)(0 === XV ? 0 : XV + 4500);
        return 0 === XV || 0 === tV ? null : (0, hV.jsxs)("div", {
          className: CX,
          style: lX,
          children: [(0, hV.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, hV.jsx)(AV.e, {
              name: "bells"
            })
          }), (0, hV.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, hV.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: PV("secretSantaHud:rushTitle")
            }), (0, hV.jsx)("span", {
              className: "SecretSantaRushLine",
              children: PV("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function OX(VV) {
      let {
        litAt: XV,
        hunters: PV
      } = VV;
      const {
        t: tV
      } = (0, bV.F)(), pV = (0, yV.g)(XV);
      return (0, hV.jsxs)("span", {
        className: gV()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: pV <= 0
        }),
        children: [(0, hV.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, hV.jsx)(AV.e, {
            name: VX
          })
        }), " ", pV > 0 ? tV("secretSantaHud:treeLightsOn", {
          seconds: pV
        }) : tV(PV > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function FX(VV) {
      let {
        on: XV
      } = VV;
      return (0, hV.jsx)("span", {
        className: gV()("SecretSantaTreeLightString", {
          On: XV
        }),
        "aria-hidden": "true"
      })
    }
    const KX = (0, fV.memo)((function(VV) {
      var XV, PV;
      let {
        controller: tV,
        market: fV,
        hint: IV,
        pulse: SV,
        treeLightsOn: jV
      } = VV;
      const {
        t: ZV
      } = (0, bV.F)(), cV = null !== (XV = null === IV || void 0 === IV ? void 0 : IV.santaHintState) && void 0 !== XV ? XV : "none", kV = "hunting" === cV && IV ? IV.santaHintDistrict : -1, LV = null !== (PV = null === fV || void 0 === fV ? void 0 : fV.santaMarketDistricts) && void 0 !== PV ? PV : pV, TV = "hunting" === cV && fV && IV ? function(VV, XV) {
        const {
          santaHintCircleX: PV,
          santaHintCircleZ: tV,
          santaHintCircleR: pV,
          santaHintContract: fV
        } = XV;
        if (null === PV || null === tV || pV <= 0) return null;
        const [IV, SV] = sV(VV, PV, tV), gV = 200 * pV / VV.santaMarketSize, jV = rX(IV), ZV = Math.sqrt(Math.max(0, (gV / 2) ** 2 - (jV - IV) ** 2)), cV = rX(SV - ZV >= 9 ? SV - ZV : SV + ZV);
        return {
          left: IV,
          top: SV,
          size: gV,
          contract: fV,
          badgeLeft: jV,
          badgeTop: cV
        }
      }(fV, IV) : null;
      return (0, hV.jsxs)("div", {
        ref: tV.bindMap,
        className: gV()("SecretSantaMinimap", `State-${cV}`, {
          WithCircle: null !== TV
        }),
        children: [(0, hV.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, hV.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: LV.map(((VV, XV) => (0, hV.jsxs)("div", {
            className: gV()("SecretSantaDistrict", `District-${VV}`, {
              Target: XV === kV
            }),
            "data-district": XV,
            children: [(0, hV.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, hV.jsx)(AV.e, {
                name: PX(VV)
              })
            }), (0, hV.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: ZV(`secretSantaHud:district_${VV}`)
            }), "greatTree" === VV && (0, hV.jsx)(FX, {
              on: jV
            })]
          }, VV)))
        }), kV >= 0 && (0, hV.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: kV % 3 * (100 / 3) + "%",
            top: Math.floor(kV / 3) * (100 / 3) + "%"
          },
          children: [(0, hV.jsx)("div", {
            ref: tV.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, hV.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, SV)]
        }), TV && (0, hV.jsxs)("div", {
          ref: tV.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, hV.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${TV.left}%`,
              top: `${TV.top}%`,
              width: `${TV.size}%`,
              height: `${TV.size}%`
            }
          }, TV.contract), (0, hV.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${TV.badgeLeft}%`,
              top: `${TV.badgeTop}%`
            },
            children: (0, hV.jsx)(AV.e, {
              name: mV
            })
          }, `badge-${TV.contract}`)]
        }), (0, hV.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, hV.jsx)("div", {
            ref: tV.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, hV.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, hV.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, hV.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, hV.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === cV && (0, hV.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, hV.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, hV.jsx)(AV.e, {
              name: "snowflake"
            })
          }), (0, hV.jsx)("span", {
            className: "SmallTextBold",
            children: ZV("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function rX(VV) {
      return Math.min(91, Math.max(9, VV))
    }

    function WX(VV) {
      let {
        bells: XV
      } = VV;
      return (0, hV.jsx)("div", {
        className: gV()("SecretSantaFrost", `Bells-${XV}`),
        "aria-hidden": "true",
        children: (0, hV.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function dX(VV) {
      let {
        bells: XV
      } = VV;
      const {
        t: PV
      } = (0, bV.F)();
      return (0, hV.jsxs)("span", {
        className: gV()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${XV}`),
        children: [(0, hV.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, hV.jsx)(AV.e, {
            name: "bell"
          })
        }), " ", PV(2 === XV ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const aX = [tX, CX, YX];

    function iX(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, LV.j)(iV, XV.getView());
      return (0, hV.jsxs)(hV.Fragment, {
        children: [PV.shown && (0, hV.jsx)(WX, {
          bells: PV.bells
        }), (0, hV.jsx)("div", {
          ref: XV.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, hV.jsx)(xV, {
          controller: XV,
          naughtyEndsAt: PV.naughtyEndsAt
        }), PV.shown && (0, hV.jsxs)(hV.Fragment, {
          children: [(0, hV.jsx)(QX, {
            controller: XV,
            status: PV.status,
            endsAt: PV.endsAt,
            bells: PV.bells,
            treeLitAt: PV.treeLitAt,
            rush: PV.rush,
            rushBannerAt: PV.rushBannerAt
          }), (0, hV.jsx)(zX, {
            controller: XV,
            market: PV.market,
            hint: PV.hint,
            pulse: PV.pulse,
            treeLightsOn: 0 !== PV.treeLitAt
          }), (0, hV.jsx)(JV.g, {
            children: (0, hV.jsx)(wX, {
              controller: XV,
              market: PV.market,
              hint: PV.hint,
              nextHintAt: PV.nextHintAt,
              pulse: PV.pulse,
              rush: PV.rush
            })
          })]
        })]
      })
    }

    function zX(VV) {
      let {
        controller: XV,
        market: PV,
        hint: tV,
        pulse: pV,
        treeLightsOn: IV
      } = VV;
      const [SV, gV] = (0, fV.useState)(null);
      return (0, NV.p)(SV, uX), (0, hV.jsx)("div", {
        ref: gV,
        className: "SecretSantaMapPanel",
        children: (0, hV.jsx)(KX, {
          controller: XV,
          market: PV,
          hint: tV,
          pulse: pV,
          treeLightsOn: IV
        })
      })
    }

    function uX(VV) {
      const XV = () => {
        const XV = VV.getBoundingClientRect();
        let PV = 0;
        for (const VV of BX()) VV.left < XV.right && VV.right > XV.left && (PV = Math.max(PV, VV.bottom));
        const tV = (0, NV.h)(XV.left, XV.right, PV);
        vX(VV, "--ss-map-top", PV + 6), vX(VV, "--ss-map-bottom", null === tV ? null : (0, NV.e)(VV) - tV + 6)
      };
      XV();
      const PV = DX(XV);
      return {
        layout: XV,
        clear: () => {
          PV(), VV.style.removeProperty("--ss-map-top"), VV.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function vX(VV, XV, PV) {
      const tV = null === PV ? "" : `${Math.ceil(PV)}px`;
      VV.style.getPropertyValue(XV) !== tV && VV.style.setProperty(XV, tV)
    }

    function DX(VV) {
      const XV = document.querySelector(`.${RV.h}`),
        PV = new ResizeObserver(VV);
      for (const fV of [document.querySelector(`.${RV.f}`), XV]) fV && PV.observe(fV);
      const tV = new MutationObserver(VV),
        pV = null === XV || void 0 === XV ? void 0 : XV.querySelector(".TopRightElementsRight");
      return pV && tV.observe(pV, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        PV.disconnect(), tV.disconnect()
      }
    }

    function BX() {
      const VV = `.${RV.h}`,
        XV = document.querySelectorAll(`.${RV.f}, ${VV} .TopRightIcon:not(.TopRightTray *), ${VV} .CondensedSocialBarInner`);
      return Array.from(XV, (VV => VV.getBoundingClientRect())).filter((VV => VV.width > 0 && VV.height > 0))
    }
    const QX = (0, fV.memo)((function(VV) {
      let {
        controller: XV,
        status: PV,
        endsAt: tV,
        bells: pV,
        treeLitAt: IV,
        rush: SV,
        rushBannerAt: gV
      } = VV;
      const {
        t: jV
      } = (0, bV.F)(), [ZV, cV] = (0, fV.useState)(null);
      return function(VV) {
        (0, fV.useLayoutEffect)((() => {
          if (!VV) return;
          const XV = document.documentElement;
          let PV = 0,
            tV = window.innerWidth;
          const pV = () => {
              VV.style.removeProperty("top");
              const tV = BX(),
                pV = Array.from(VV.children).filter((VV => VV instanceof HTMLElement && !aX.some((XV => VV.classList.contains(XV))))),
                fV = VV.getBoundingClientRect(),
                IV = pV.map((VV => {
                  const XV = fV.left + VV.offsetLeft,
                    PV = fV.top + VV.offsetTop;
                  return {
                    left: XV,
                    right: XV + VV.offsetWidth,
                    top: PV,
                    bottom: PV + VV.offsetHeight
                  }
                }));
              let SV = 0;
              for (let VV = 0; VV < tV.length; VV++) {
                let VV = SV;
                for (const XV of IV)
                  for (const PV of tV) {
                    XV.left < PV.right + RV.b && XV.right > PV.left - RV.b && XV.top + SV < PV.bottom + 4 && XV.bottom + SV > PV.top && (VV = Math.max(VV, Math.ceil(PV.bottom + 4 - XV.top)))
                  }
                if (VV === SV) break;
                SV = VV
              }
              SV > 0 && (VV.style.top = `${VV.getBoundingClientRect().top+SV}px`);
              const gV = Math.max(0, ...IV.map((VV => VV.bottom - fV.top)));
              (0, MV.h)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (PV = Math.max(PV, Math.ceil(VV.getBoundingClientRect().top + gV)), XV.style.setProperty("--ss-top-bar-bottom", `${PV}px`))
            },
            fV = () => {
              window.innerWidth !== tV && (tV = window.innerWidth, PV = 0), pV()
            };
          pV();
          const IV = new ResizeObserver(pV);
          IV.observe(VV);
          const SV = DX(pV),
            gV = new MutationObserver((VV => {
              VV.some((VV => {
                const XV = VV.target instanceof Element ? VV.target : VV.target.parentElement;
                return !(null !== XV && void 0 !== XV && XV.closest(".SecretSantaClock"))
              })) && pV()
            }));
          gV.observe(VV, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const jV = new MutationObserver((VV => {
              VV.some((VV => VV.target instanceof Element && VV.target.classList.contains("Chat"))) && pV()
            })),
            ZV = document.querySelector(".TopLeftElements");
          return ZV && jV.observe(ZV, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", fV), () => {
            IV.disconnect(), SV(), gV.disconnect(), jV.disconnect(), window.removeEventListener("resize", fV), XV.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [VV])
      }(ZV), (0, hV.jsxs)("div", {
        ref: cV,
        className: "SecretSantaTop",
        children: [(0, hV.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, hV.jsx)(oX, {
            endsAt: tV,
            rush: SV
          }), PV && (0, hV.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, hV.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, hV.jsx)(AV.e, {
                name: "star"
              }), " ", PV.santaStatusPoints]
            }, PV.santaStatusPoints), (0, hV.jsx)("span", {
              className: "SecretSantaRank",
              children: jV("secretSantaHud:rank", {
                rank: PV.santaStatusRank,
                players: PV.santaStatusPlayers
              })
            })]
          })]
        }), PV && (0, hV.jsx)(hX, {
          status: PV,
          bells: pV,
          treeLitAt: IV
        }), (0, hV.jsx)(fX, {
          controller: XV
        }), (0, hV.jsx)(EX, {
          shownAt: gV
        }), (0, hV.jsx)(UX, {
          controller: XV
        })]
      })
    }));

    function oX(VV) {
      let {
        endsAt: XV,
        rush: PV
      } = VV;
      const tV = (0, yV.g)(XV);
      return 0 === XV ? (0, hV.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, hV.jsxs)("span", {
        className: gV()("SecretSantaClock", {
          Rush: PV,
          Urgent: tV <= 30
        }),
        children: [(0, hV.jsx)(AV.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, hV.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, yV.c)(tV)
        }, PV ? tV : void 0)]
      })
    }
    const hX = (0, fV.memo)((function(VV) {
      let {
        status: XV,
        bells: PV,
        treeLitAt: tV
      } = VV;
      const {
        t: pV
      } = (0, bV.F)(), fV = Math.min(2, Math.max(0, XV.santaStatusHunters)), IV = XV.santaStatusScarf, SV = (0, hV.jsx)(kX, {
        scarf: IV,
        hat: XV.santaStatusHat
      });
      let gV = (0, hV.jsx)("span", {
        children: LX(pV("secretSantaHud:youWearLook", {
          look: gX
        }), SV)
      });
      if (XV.santaStatusKnown) {
        const VV = XV.santaStatusHatKnown ? LX(pV("secretSantaHud:spottedLook", {
          look: gX
        }), SV) : LX(pV("secretSantaHud:spottedScarf", {
          scarf: gX
        }), (0, hV.jsx)(ZX, {
          scarf: IV
        }));
        gV = (0, hV.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, hV.jsx)(AV.e, {
            name: "eye"
          }), " ", VV]
        })
      }
      let jV = null;
      return 0 !== tV ? jV = (0, hV.jsx)(OX, {
        litAt: tV,
        hunters: fV
      }) : 0 !== PV ? jV = (0, hV.jsx)(dX, {
        bells: PV
      }) : fV > 0 && (jV = (0, hV.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, hV.jsx)(AV.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", pV(1 === fV ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, hV.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [jV, gV]
      }, fV)
    }));
    var qX = PV(3333);
    const GX = [226, 36, 52],
      JX = [246, 250, 255],
      NX = [168, 214, 255],
      RX = [24, 24, 28],
      MX = [44, 44, 50],
      AX = [112, 112, 122],
      yX = [255, 112, 36];

    function xX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [VV[0], VV[1], VV[2], PV],
        maxColor: [XV[0], XV[1], XV[2], PV]
      }, {
        timeFraction: 1,
        minColor: [VV[0], VV[1], VV[2], 0],
        maxColor: [XV[0], XV[1], XV[2], 0]
      }]
    }

    function HX(VV, XV, PV) {
      let [tV, pV, fV] = VV;
      return {
        pos1: [tV - XV, pV, fV - XV],
        pos2: [tV + XV, pV + PV, fV + XV]
      }
    }

    function mX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const PV = .45 * XV;
      return [{
        texture: "square_particle",
        ...HX(VV, PV, 1.4 * XV),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * XV,
        maxSize: .34 * XV,
        manualEmitCount: Math.round(26 * XV),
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
        colorGradients: xX(MX, AX, .95),
        hideDist: 48,
        blendMode: qX.g.Standard
      }, {
        texture: "square_particle",
        ...HX(VV, .6 * PV, 1.2 * XV),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * XV),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [RX[0], RX[1], RX[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [RX[0], RX[1], RX[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: qX.g.Standard
      }, {
        texture: "glint",
        ...HX(VV, .7 * PV, 1.2 * XV),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * XV),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: xX(yX, GX),
        hideDist: 48,
        blendMode: qX.g.Add
      }]
    }

    function VP(VV, XV) {
      return {
        texture: "glint",
        ...HX(VV, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: XV,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: xX(JX, NX),
        hideDist: 16,
        blendMode: qX.g.Add
      }
    }
    var XP = PV(112);
    const PP = "harp_pling",
      tP = "cloth1",
      pP = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      fP = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      IP = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      SP = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      gP = "keysJingle",
      jP = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      ZP = [.6, 1.35],
      cP = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function bP(VV, XV) {
      return 1 === XV ? VV : {
        ...VV,
        manualEmitCount: Math.max(1, Math.round(VV.manualEmitCount * XV))
      }
    }
    class kP {
      constructor(VV, XV) {
        this.api = VV, this.localPlayerId = XV, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, XP.isMobile)() ? .6 : 1, VV.preloadSounds([PP, gP, tP])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(VV) {
        const XV = this.hint;
        this.hint = VV, "none" !== VV.santaHintState && (XV && XV.santaHintContract === VV.santaHintContract ? null === XV.santaHintScarf && null !== VV.santaHintScarf ? this.play(fP) : null === XV.santaHintHat && null !== VV.santaHintHat && this.play(IP) : this.play(pP))
      }
      receiveStatus(VV) {
        (VV.santaStatusKnown && !this.spotted || VV.santaStatusHatKnown && !this.hatSpotted) && this.play(SP), this.spotted = VV.santaStatusKnown, this.hatSpotted = VV.santaStatusHatKnown;
        const XV = !0 === VV.santaStatusRush;
        if (XV !== this.rush) {
          if (this.rush = XV, XV) {
            const [VV, XV] = ZP;
            this.api.playSound(this.localPlayerId, gP, VV, XV), this.play(cP)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, tP, .5, 1.2)
      }
      setBells(VV) {
        this.bells = VV;
        const XV = jP[VV],
          [PV, tV] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((VV, pV) => {
          var fV;
          const [IV, SV] = null !== (fV = XV[pV]) && void 0 !== fV ? fV : [0, 1], gV = Math.min(1, IV * PV), jV = SV * tV;
          var ZV;
          (0 === gV && VV.target > 0 && VV.sound && this.stopLater(VV), VV.target = gV, gV > 0 && jV !== VV.rate) && (VV.rate = jV, null === (ZV = VV.sound) || void 0 === ZV || ZV.rate(jV))
        }))
      }
      receiveFx(VV) {
        let {
          santaFxKind: XV,
          santaFxAt: PV
        } = VV;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === XV) PV && this.burst(mX(PV));
          else if ("toTunnel" === XV) this.later(300, (() => {
          const [VV, XV, PV] = this.ahead();
          this.burst([VP([VV, XV - 1, PV], 36)])
        }));
        else {
          const [VV, XV, PV] = this.ahead();
          this.burst(mX([VV, XV - .6, PV], .8))
        }
      }
      frame(VV) {
        const {
          cameraPosition: XV,
          cameraDirection: PV
        } = VV;
        this.camera[0] = XV[0], this.camera[1] = XV[1], this.camera[2] = XV[2], this.look[0] = PV[0], this.look[1] = PV[1], this.look[2] = PV[2];
        const tV = performance.now(),
          pV = Math.min(.1, (tV - (this.lastFrameAt || tV)) / 1e3);
        this.lastFrameAt = tV;
        for (const IV of this.layers) {
          if (0 === IV.volume && 0 === IV.target && !IV.sound) continue;
          IV.target > 0 && !IV.sound && (IV.sound = this.api.playSound(this.localPlayerId, gP, 0, IV.rate, void 0, !0));
          const VV = (IV.target > IV.volume ? 3 : 1.2) * pV;
          var fV;
          if (IV.volume = IV.target > IV.volume ? Math.min(IV.target, IV.volume + VV) : Math.max(IV.target, IV.volume - VV), IV.volume <= 0 && 0 === IV.target) this.silence(IV);
          else null === (fV = IV.sound) || void 0 === fV || fV.setRelativeVolume(IV.volume)
        }
      }
      dispose() {
        for (const VV of this.timers) window.clearTimeout(VV);
        this.timers.clear();
        for (const VV of this.layers) VV.target = 0, this.silence(VV)
      }
      silence(VV) {
        var XV;
        null === (XV = VV.sound) || void 0 === XV || XV.stop(), VV.sound = null, VV.volume = 0
      }
      stopLater(VV) {
        const XV = VV.sound,
          PV = window.setTimeout((() => {
            this.timers.delete(PV), VV.sound === XV && 0 === VV.target && this.silence(VV)
          }), VV.volume / 1.2 * 1e3 + 150);
        this.timers.add(PV)
      }
      ahead() {
        const [VV, XV, PV] = this.camera, [tV, pV, fV] = this.look;
        return [VV + 1.8 * tV, XV + 1.8 * pV - .35, PV + 1.8 * fV]
      }
      later(VV, XV) {
        const PV = window.setTimeout((() => {
          this.timers.delete(PV), XV()
        }), VV);
        this.timers.add(PV)
      }
      play(VV) {
        for (const [XV, PV, tV] of VV) 0 === XV ? this.api.playSound(this.localPlayerId, PP, PV, tV) : this.later(XV, (() => {
          this.api.playSound(this.localPlayerId, PP, PV, tV)
        }))
      }
      burst(VV) {
        for (const XV of VV) this.api.playParticleEffect(bP(XV, this.particleShare))
      }
    }
    class LP {
      constructor(VV) {
        this.api = VV, this.wait = null
      }
      Oc(VV) {
        const XV = performance.now();
        this.wait = {
          min: VV.santaFlyoverMin,
          max: VV.santaFlyoverMax,
          start: VV.santaFlyoverStart,
          until: XV + VV.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: XV
        }
      }
      frame(VV) {
        const XV = this.wait;
        if (!XV) return;
        const PV = performance.now(),
          tV = PV - XV.lastFrameAt;
        XV.lastFrameAt = PV, PV > XV.until ? this.wait = null : null !== XV.loadedAt ? (XV.settledFrames = tV <= 60 ? XV.settledFrames + 1 : 0, XV.settledFrames >= 6 && PV - XV.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : VV && this.isLoaded(XV, VV) && (XV.loadedAt = PV)
      }
      isLoaded(VV, XV) {
        let {
          min: PV,
          max: pV,
          start: fV
        } = VV;
        if (XV[0] < PV[0] || XV[0] > pV[0] || XV[2] < PV[2] || XV[2] > pV[2]) return !1;
        const IV = tV.e.wc,
          SV = VV => VV.map((VV => Math.floor(VV / IV))),
          gV = [SV(XV), SV(fV)],
          [jV, ZV] = [SV(PV), SV(pV)];
        for (let tV = jV[0]; tV <= ZV[0]; tV++)
          for (let VV = jV[1]; VV <= ZV[1]; VV++)
            for (let XV = jV[2]; XV <= ZV[2]; XV++) {
              if (gV.some((PV => {
                  let [pV, fV, IV] = PV;
                  return (tV - pV) ** 2 + (VV - fV) ** 2 + (XV - IV) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(tV * IV, VV * IV, XV * IV)) return !1
            }
        return !0
      }
    }
    var TP = PV(41833),
      wP = PV(1470);
    class nP {
      constructor(VV) {
        this.api = VV, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.gc()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.gc()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.gc()
      }
      resend() {
        this.sent = null, this.gc()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      gc() {
        var VV, XV, PV;
        const tV = (0, wP.O)().gameRender(),
          pV = null !== (VV = null === (XV = null !== (PV = null === tV || void 0 === tV ? void 0 : tV.backing) && void 0 !== PV ? PV : null === tV || void 0 === tV ? void 0 : tV.canvas) || void 0 === XV ? void 0 : XV.width) && void 0 !== VV ? VV : 0;
        if (pV <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const fV = window.innerWidth / window.innerHeight,
          IV = (0, TP.c)(pV),
          SV = this.sent;
        if (SV && Math.abs(fV / SV.aspect - 1) < .02 && Math.abs(IV / SV.tagScale - 1) < .02) return;
        this.sent = {
          aspect: fV,
          tagScale: IV
        };
        const gV = {
          santaViewAspect: fV,
          santaTagScale: IV
        };
        this.api.sendMessageToServer("secretSantaView", gV)
      }
    }
    var eP = PV(42107);
    const sP = [20, 9, 20],
      YP = [8, 12],
      UP = .3,
      CP = [.05, .13],
      lP = {
        kind: "smokePuff"
      },
      EP = [245, 250, 255],
      OP = {
        yc: 900,
        perS: 80
      },
      FP = {
        yc: 360,
        perS: 34
      };
    class KP {
      constructor(VV) {
        this.api = VV, this.tier = (0, XP.isMobile)() ? FP : OP, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(VV) {
        const XV = performance.now(),
          PV = 0 === this.lastMs ? 0 : Math.min(XV - this.lastMs, 250) / 1e3;
        if (this.lastMs = XV, !this.api.particlesEnabled()) return void this.dispose();
        const tV = Math.hypot(VV[0] - this.last[0], VV[1] - this.last[1], VV[2] - this.last[2]) > 20;
        if (this.last[0] = VV[0], this.last[1] = VV[1], this.last[2] = VV[2], tV && this.dispose(), (tV || XV >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = XV + 250, this.roofed = this.hasRoof(VV)), this.roofed) return void(this.budget = 0);
        const pV = this.at;
        let fV;
        pV[0] = VV[0], pV[1] = VV[1] + 7, pV[2] = VV[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * PV, this.tier.perS / 4), fV = Math.floor(this.budget), this.budget -= fV) : (this.system = this.api.createParticles(this.opts(), {
          pos: pV,
          half: sP
        }), fV = Math.floor(this.tier.yc / 2)), fV > 0 && (this.system.moveTo(pV, sP), this.system.emit(fV))
      }
      dispose() {
        var VV;
        null === (VV = this.system) || void 0 === VV || VV.dispose(), this.system = null
      }
      hasRoof(VV) {
        let [XV, PV, tV] = VV;
        const pV = Math.floor(XV),
          fV = Math.floor(tV);
        let IV = 0;
        for (let SV = Math.floor(PV) + 1; SV <= Math.floor(PV) + 16; SV++)
          if (IV = this.api.isSolidToPlayerBlockId(this.api.getBlockId(pV, SV, fV)) ? IV + 1 : 0, IV >= 4) return !0;
        return !1
      }
      opts() {
        const [VV, XV, PV] = EP;
        return {
          texture: lP,
          yc: this.tier.yc,
          minLifeTime: YP[0] / eP.c,
          maxLifeTime: YP[1] / eP.c,
          minEmitPower: 1.1 * eP.c * .8,
          maxEmitPower: 1.1 * eP.c * 1.2,
          minSize: CP[0],
          maxSize: CP[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [UP, -1, UP],
          colorGradients: [{
            timeFraction: 0,
            minColor: [VV, XV, PV, 0]
          }, {
            timeFraction: .12,
            minColor: [VV, XV, PV, .9]
          }, {
            timeFraction: .85,
            minColor: [VV, XV, PV, .9]
          }, {
            timeFraction: 1,
            minColor: [VV, XV, PV, 0]
          }],
          blendMode: qX.g.Standard
        }
      }
    }
    var rP = PV(39482);
    const WP = [{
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
      dP = (0, fV.memo)((function() {
        const {
          t: VV
        } = (0, bV.F)();
        return (0, hV.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [WP.map((XV => {
            let {
              icon: PV,
              title: tV,
              line: pV
            } = XV;
            return (0, hV.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, hV.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, hV.jsx)(AV.e, {
                  name: PV
                })
              }), (0, hV.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, hV.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: VV(tV)
                }), (0, hV.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: VV(pV)
                })]
              })]
            }, tV)
          })), (0, hV.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, hV.jsx)(AV.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, hV.jsx)("span", {
              children: VV("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      aP = "secretSantaIntroShown";
    class iP {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = VV => {
          this.element = VV, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(VV) {
        this.armedUntil = performance.now() + VV + 3e3
      }
      close() {
        const VV = performance.now();
        this.closable(VV) && this.fadeOut(VV, 1)
      }
      frame(VV) {
        const XV = performance.now(),
          PV = this.snowAlpha(XV);
        if ("off" === this.stage) {
          if (!(PV >= 1 && (!VV || XV < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", XV)
        }
        const tV = Math.min(1, (XV - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (PV >= 1) return void this.draw(tV);
          if (!(XV < this.armedUntil)) return PV > 0 ? void this.draw(tV * PV) : (this.setStage("off", XV), void this.draw(0));
          this.armedUntil = 0, this.startIntro(XV, tV)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(XV)), this.snowCleared ||= PV <= 0, !(XV >= this.introUntil || this.snowCleared && PV > 0)) return void this.draw(tV);
          this.fadeOut(XV, this.drawn)
        }
        const pV = this.outFrom * (1 - (XV - this.stageAt) / 200);
        pV <= 0 && this.setStage("off", XV), this.draw(Math.max(0, pV))
      }
      closable(VV) {
        return "intro" === this.stage && VV - this.stageAt >= 1e3
      }
      setStage(VV, XV) {
        this.stage = VV, this.stageAt = XV, this.drawClosable(!1)
      }
      startIntro(VV, XV) {
        const PV = this.introCount();
        cV.l.setItem(aP, PV + 1), this.introUntil = VV + (PV < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", VV), this.stageAt = VV - 300 * XV
      }
      fadeOut(VV, XV) {
        this.outFrom = Math.max(0, XV), this.setStage("out", VV)
      }
      introCount() {
        var VV;
        return null !== (VV = cV.l.getItem(aP)) && void 0 !== VV ? VV : 0
      }
      snowAlpha(VV) {
        var XV, PV, tV, pV;
        (null === (XV = this.fade) || void 0 === XV || !XV.isConnected) && VV - this.fadeLookedAt >= 250 && (this.fadeLookedAt = VV, this.fade = document.querySelector(`[${rP.c}]`));
        const fV = null === (PV = this.fade) || void 0 === PV ? void 0 : PV.style;
        if (!fV || "none" === fV.display) return 0;
        const IV = null !== (tV = null === (pV = fV.backgroundColor.match(/\d+/g)) || void 0 === pV ? void 0 : pV.slice(0, 3).map(Number)) && void 0 !== tV ? tV : [];
        return 3 === IV.length && IV.every((VV => VV >= 200)) && Number(fV.opacity) || 0
      }
      draw(VV) {
        const XV = Math.round(100 * VV) / 100;
        this.element && XV !== this.drawn && (this.drawn = XV, this.element.style.opacity = String(XV), this.element.style.display = XV > 0 ? "flex" : "none")
      }
      drawClosable(VV) {
        this.element && VV !== this.drawnClosable && (this.drawnClosable = VV, this.element.classList.toggle("Closable", VV))
      }
    }
    const zP = (0, fV.memo)((function(VV) {
        let {
          controller: XV
        } = VV;
        const {
          t: PV
        } = (0, bV.F)(), {
          isTouchScreen: tV
        } = (0, jV.k)(["isTouchScreen"]), pV = (0, ZV.x)();
        return (0, fV.useEffect)((() => {
          const VV = () => {
            XV.close()
          };
          return window.addEventListener("pointerdown", VV, !0), () => {
            window.removeEventListener("pointerdown", VV, !0)
          }
        }), [XV]), (0, hV.jsx)("div", {
          ref: XV.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, hV.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, hV.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, hV.jsx)(AV.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), PV("secretSantaHud:titleName")]
            }), (0, hV.jsx)(dP, {}), !pV && (0, hV.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, hV.jsx)(AV.e, {
                name: tV ? "hand-back-point-up" : "computer-mouse"
              }), PV(tV ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      uP = "SecretSantaMode",
      vP = tV.e.Ln * tV.e.playerEyeToHeightRatio;

    function DP(VV) {
      document.body.classList.toggle("SecretSantaPodium", VV)
    }
    const BP = function(VV, XV, PV, tV) {
      let {
        localPlayerId: pV
      } = tV;
      const SV = new QV((() => {
          var VV;
          null === (VV = TV) || void 0 === VV || VV.wrapStarted()
        })),
        gV = new iP,
        jV = [0, 0, 0];
      let ZV = null;
      const cV = [0, 0, 0],
        bV = [0, 0, 0];
      let kV = null,
        LV = null,
        TV = null,
        wV = null,
        nV = null,
        eV = null,
        sV = null;
      const YV = VV => {
          kV && null !== VV && VV !== pV && !sV && (sV = {
            target: VV,
            at: performance.now(),
            first: null
          })
        },
        UV = (VV, XV) => {
          sV = null, SV.pressGift(VV.at, XV) && (ZV = VV.target)
        },
        CV = (VV, XV) => {
          if (null === ZV) return;
          if (!VV.readDrawnPosition(ZV, cV)) return void(ZV = null);
          bV[0] = XV[0], bV[1] = XV[1] + vP, bV[2] = XV[2];
          const PV = Math.hypot(cV[0] - XV[0], cV[1] - XV[1], cV[2] - XV[2]);
          SV.aimAtWrap(function(VV, XV, PV) {
            const tV = PV[0] - VV[0],
              pV = PV[2] - VV[2],
              fV = Math.hypot(XV[0], XV[2]);
            let IV = VV[1];
            const SV = fV > 0 ? (tV * XV[0] + pV * XV[2]) / fV : 0;
            SV > 0 && (IV += XV[1] / fV * SV), IV = Math.max(PV[1], Math.min(PV[1] + 1.8, IV));
            const gV = [tV, IV - VV[1], pV],
              jV = Math.hypot(gV[0], gV[1], gV[2]),
              ZV = Math.hypot(XV[0], XV[1], XV[2]);
            if (0 === jV || 0 === ZV) return 0;
            const cV = (gV[0] * XV[0] + gV[1] * XV[1] + gV[2] * XV[2]) / (jV * ZV);
            return 180 * Math.acos(Math.max(-1, Math.min(1, cV))) / Math.PI
          }(bV, VV.getActionRay().direction, cV), PV) || (ZV = null)
        },
        lV = (VV, XV, PV) => {
          const tV = [0, 0, 0];
          PV && VV.readDrawnPosition(XV.target, tV) ? XV.first ? UV(XV, function(VV, XV, PV, tV) {
            const pV = PV[0] - VV[0],
              fV = PV[1] - VV[1],
              IV = PV[2] - VV[2],
              SV = Math.hypot(pV, fV, IV);
            return 0 === SV || tV <= 0 ? {
              distance: SV,
              awaySpeed: 0
            } : {
              distance: SV,
              awaySpeed: (pV * (PV[0] - XV[0]) + fV * (PV[1] - XV[1]) + IV * (PV[2] - XV[2])) / SV / tV
            }
          }(PV, XV.first.pos, tV, (performance.now() - XV.first.at) / 1e3)) : XV.first = {
            pos: tV,
            at: performance.now()
          } : UV(XV, null)
        };
      return {
        onCreate: VV => {
          kV = VV, document.body.classList.add(uP), TV = new kP(VV, pV), wV = new KP(VV), nV = new LP(VV), eV = new nP(VV), LV = (0, IV.U)((0, fV.createElement)(fV.Fragment, null, (0, fV.createElement)(iX, {
            controller: SV
          }), (0, fV.createElement)(GV, {
            controller: SV
          }), (0, fV.createElement)(zP, {
            controller: gV
          })))
        },
        onClose: () => {
          var VV, XV, PV, tV;
          document.body.classList.remove(uP), DP(!1), null === (VV = LV) || void 0 === VV || VV(), LV = null, SV.dispose(), null === (XV = TV) || void 0 === XV || XV.dispose(), TV = null, null === (PV = wV) || void 0 === PV || PV.dispose(), wV = null, nV = null, null === (tV = eV) || void 0 === tV || tV.dispose(), eV = null, kV = null
        },
        onPlayerAltAction: (VV, XV, PV, tV, pV, fV) => {
          YV(fV)
        },
        onPlayerAttackEntity: (VV, XV) => {
          YV(XV)
        },
        onAfterRender: (VV, XV) => {
          var PV, tV, fV, IV;
          const ZV = null !== (PV = kV) && void 0 !== PV && PV.readDrawnPosition(pV, jV) ? jV : null;
          sV && kV && lV(kV, sV, ZV), kV && ZV && CV(kV, ZV), SV.frame(XV.cameraHeading, ZV), null === (tV = TV) || void 0 === tV || tV.frame(XV), null === (fV = wV) || void 0 === fV || fV.onAfterRender(XV.cameraPosition), null === (IV = nV) || void 0 === IV || IV.frame(ZV), gV.frame(SV.getView().shown)
        },
        onReceivedMessageFromServer: (VV, XV) => {
          var PV;
          if ("secretSantaHint" === VV) SV.receiveHint(XV), null === (PV = TV) || void 0 === PV || PV.receiveHint(XV);
          else if ("secretSantaStatus" === VV) {
            var tV;
            SV.receiveStatus(XV), null === (tV = TV) || void 0 === tV || tV.receiveStatus(XV)
          } else if ("secretSantaWrap" === VV) {
            sV && UV(sV, null);
            const {
              santaWrapMs: VV,
              santaWrapDone: PV
            } = XV;
            SV.receiveWrap(VV, PV)
          } else if ("secretSantaMarket" === VV) {
            var pV;
            null === (pV = TV) || void 0 === pV || pV.reset(), SV.receiveMarket(XV)
          } else if ("secretSantaBells" === VV) {
            var fV;
            const {
              santaBellsLevel: VV
            } = XV;
            SV.receiveBells(VV), null === (fV = TV) || void 0 === fV || fV.setBells(VV)
          } else if ("secretSantaFx" === VV) {
            var IV;
            const VV = XV;
            "toTunnel" === VV.santaFxKind && SV.snowBlink(), null === (IV = TV) || void 0 === IV || IV.receiveFx(VV)
          } else if ("secretSantaTip" === VV) SV.tips.Oc(XV.santaTipMoment);
          else if ("secretSantaFlyover" === VV) {
            var jV, ZV;
            if (null === (jV = nV) || void 0 === jV || jV.Oc(XV), gV.receiveFlyover(XV.santaFlyoverWaitMs), gV.isFirstMatches()) null === (ZV = kV) || void 0 === ZV || ZV.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === VV) {
            const {
              santaPodiumShown: VV
            } = XV;
            var cV;
            if (DP(VV), !VV) null === (cV = eV) || void 0 === cV || cV.resend()
          }
        }
      }
    }
  },
  42107: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      f: () => fV
    });
    const tV = 1 / .6,
      pV = {
        kind: "smokePuff"
      };
    class fV {
      constructor(VV, XV, PV) {
        this.style = VV, this.yc = XV, this.half = PV, this.particles = null, this.lastFrame = -1
      }
      emit(VV, XV, PV) {
        let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return PV !== this.lastFrame && (this.lastFrame = PV, this.particles || (this.particles = VV.createParticles(function(VV, XV) {
          const [
            [PV, fV, IV],
            [SV, gV, jV]
          ] = VV.colours;
          return {
            texture: VV.soft ? pV : "square_particle",
            yc: XV,
            minLifeTime: VV.life[0] / tV,
            maxLifeTime: VV.life[1] / tV,
            minEmitPower: VV.power[0] * tV,
            maxEmitPower: VV.power[1] * tV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * tV * tV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [PV, fV, IV, VV.alpha],
              maxColor: [SV, gV, jV, VV.alpha]
            }, {
              timeFraction: 1,
              minColor: [PV, fV, IV, 0],
              maxColor: [SV, gV, jV, 0]
            }],
            blendMode: VV.blendMode
          }
        }(this.style, this.yc), {
          pos: XV,
          half: this.half
        })), this.particles.moveTo(XV, this.half), this.particles.emit(fV), !0)
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null
      }
    }
  },
  41833: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    const tV = 1400,
      pV = .45;

    function fV(VV) {
      return VV < tV ? Math.pow(tV / VV, pV) : 1
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);