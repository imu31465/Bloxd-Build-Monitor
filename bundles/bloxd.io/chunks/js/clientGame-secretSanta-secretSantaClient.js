export const id = 31;
export const ids = [31];
export const modules = {
  39368: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(7148),
      FU = eU(7132);

    function OU(UU) {
      let {
        children: jU,
        showing: eU,
        globallyUniqueKey: OU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: KU = !0,
        keepsMovement: TU = !1
      } = UU;
      return (0, FU.c)(!0, eU, OU, TU), (0, nU.b)(KU, eU), eU || pU ? jU : null
    }
  },
  13037: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => TU,
      l: () => KU
    });
    eU(22);
    var nU = eU(2686),
      FU = eU(1921),
      OU = eU(1908);
    const pU = UU => {
        var jU, eU;
        return (0, OU.m)() && null !== (jU = null === (eU = (0, FU.f)()) || void 0 === eU ? void 0 : eU.getGlyphForNoaAction(UU)) && void 0 !== jU ? jU : null
      },
      KU = "controllerGlyph:",
      TU = UU => UU.startsWith(KU);
    OU.d, nU.d, nU.c
  },
  12883: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => FU
    });
    let nU = null;
    const FU = function(UU) {
        const jU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return nU = jU, () => {
          nU === jU && (nU = null)
        }
      },
      OU = () => {
        var UU;
        return null !== (UU = nU) && void 0 !== UU && UU.canCycle() ? nU.cycle : null
      }
  },
  67073: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => xe
    });
    const nU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var FU = eU(70),
      OU = eU(4375),
      pU = eU(1406),
      KU = eU.n(pU),
      TU = eU(15),
      wU = eU(1908),
      qU = eU(32),
      uU = eU(1527),
      AU = eU(42248),
      lU = eU(1970),
      JU = eU(22);
    var WU = eU(67076),
      aU = eU(67083);
    const zU = 2 * Math.PI * 17;

    function fU(UU, jU, eU) {
      const {
        santaMarketMinX: nU,
        santaMarketMinZ: FU,
        santaMarketSize: OU
      } = UU;
      return (0, aU.c)(jU, eU, {
        mapMinX: nU,
        mapMaxX: nU + OU,
        mapMinZ: FU,
        mapMaxZ: FU + OU
      })
    }

    function tU(UU) {
      const jU = 100 / 3;
      return [UU % 3 * jU, Math.floor(UU / 3) * jU]
    }

    function HU(UU, jU, eU) {
      return function(UU, jU, eU, nU, FU) {
        const OU = eU / 3,
          pU = UU => Math.min(2, Math.max(0, Math.floor(UU / OU)));
        return 3 * pU(FU - jU) + 2 - pU(nU - UU)
      }(UU.santaMarketMinX, UU.santaMarketMinZ, UU.santaMarketSize, jU, eU)
    }
    const DU = "secretSantaDistrictEntered",
      RU = "data-here";
    class LU {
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
      update(UU, jU, eU, nU, FU) {
        const OU = performance.now(),
          pU = 100 / UU.santaMarketSize,
          KU = 4 + .008 * Math.min(1e3, OU - this.lastAt),
          TU = Math.hypot(jU - this.lastLeft, eU - this.lastTop) > KU * pU;
        this.lastLeft = jU, this.lastTop = eU, this.lastAt = OU;
        const wU = TU ? -1 : this.here,
          qU = function(UU, jU, eU, nU, FU) {
            if (UU >= 0) {
              const jU = 100 / 3,
                [OU, pU] = tU(UU);
              if (eU >= OU - FU && eU <= OU + jU + FU && nU >= pU - FU && nU <= pU + jU + FU) return UU
            }
            return jU
          }(wU, nU, jU, eU, 1.5 * pU);
        if (qU !== this.here) {
          var uU, AU, lU;
          this.here = qU;
          const jU = UU.santaMarketDistricts[qU];
          wU >= 0 && OU - (null !== (uU = this.bannerAt[qU]) && void 0 !== uU ? uU : -1 / 0) >= 8e3 ? (this.bannerAt[qU] = OU, this.bannerSeq++, this.setBanner({
            key: jU,
            seq: this.bannerSeq,
            at: OU
          })) : (null !== (AU = null === (lU = this.getBanner()) || void 0 === lU ? void 0 : lU.key) && void 0 !== AU ? AU : jU) !== jU && this.setBanner(null)
        }
        var JU, WU;
        this.here !== this.drawnHere && (null === (JU = this.drawnCell) || void 0 === JU || JU.removeAttribute(RU), this.drawnCell = FU.querySelector(`[data-district="${this.here}"]`), null === (WU = this.drawnCell) || void 0 === WU || WU.setAttribute(RU, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(UU) {
        null === UU && null === this.banner || (this.banner = UU, JU.m.Au(DU, UU))
      }
    }

    function SU(UU, jU) {
      if (!UU || "none" === UU.santaHintState || null === UU.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === UU.santaHintState) return {
        kind: "lost"
      };
      var eU;
      if (null !== UU.santaHintScarf) return {
        kind: "look",
        scarf: UU.santaHintScarf,
        hat: null !== (eU = UU.santaHintHat) && void 0 !== eU ? eU : null
      };
      const nU = null === jU || void 0 === jU ? void 0 : jU.santaMarketDistricts[UU.santaHintDistrict];
      return nU ? {
        kind: "district",
        district: nU
      } : {
        kind: "hunting"
      }
    }
    const cU = {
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
      NU = ["blend", "clues", "bells", "tree", "coal"],
      XU = "secretSantaGiftedTipNext";
    const oU = "secretSantaTipChanged";
    class EU {
      constructor() {
        this.shown = null, this.count = 0, this.pe = null, this.hideTimer = null
      }
      Gu(UU) {
        this.clearTimers(), this.pe = setTimeout((() => {
          var jU;
          this.pe = null;
          const {
            tip: eU,
            next: nU
          } = function(UU, jU) {
            if ("caught" === UU || "coaled" === UU) return {
              tip: UU,
              next: jU
            };
            const eU = jU % NU.length;
            return {
              tip: NU[eU],
              next: eU + 1
            }
          }(UU, null !== (jU = qU.g.getItem(XU)) && void 0 !== jU ? jU : 0);
          "gifted" === UU && qU.g.setItem(XU, nU), this.showNow({
            tip: eU,
            id: ++this.count
          })
        }), 700)
      }
      show(UU) {
        this.clearTimers(), this.showNow({
          tip: UU,
          id: ++this.count
        })
      }
      showNaughty(UU, jU) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: SU(UU, jU)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(UU) {
        this.set(UU), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(UU) {
        UU !== this.shown && (this.shown = UU, JU.m.Au(oU, UU))
      }
      clearTimers() {
        this.pe && (clearTimeout(this.pe), this.pe = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class BU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = UU, this.minSpanMs = jU, this.element = null, this.animation = null
      }
      bind(UU, jU, eU) {
        this.element = UU, this.run(jU, eU)
      }
      run(UU) {
        var jU;
        let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (jU = this.animation) || void 0 === jU || jU.cancel(), this.animation = null, !this.element || null === UU) return;
        const nU = Math.max(1, eU, this.minSpanMs),
          FU = nU - eU,
          OU = UU => Math.max(0, Math.min(1, UU / nU));
        this.animation = this.element.animate([this.at(OU(Math.max(0, UU) + FU)), this.at(OU(FU))], {
          duration: Math.max(1, UU),
          fill: "forwards"
        })
      }
    }

    function ZU() {
      return new BU((UU => ({
        opacity: .5 + .5 * UU
      })), 5e3)
    }
    class rU {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(UU, jU, eU) {
        var nU, FU;
        this.forgetOldRoundTrips(UU);
        const OU = UU - this.lastPressAt;
        if (this.lastPressAt = UU, OU < this.quietMs() || this.awaitingTimedOut(UU) || "idle" !== this.state || eU || UU < this.cooldownUntil || null === jU) return 0;
        const pU = Math.max(0, jU.awaySpeed) * ((null !== (nU = this.averageRoundTrip) && void 0 !== nU ? nU : 300) / 1e3);
        return jU.distance + pU > 5 ? 0 : (this.state = "predicted", this.predictedAt = UU, 500 + (null !== (FU = this.averageRoundTrip) && void 0 !== FU ? FU : 0))
      }
      Gu(UU, jU, eU) {
        const nU = jU > 0 || !eU,
          FU = "predicted" === this.state;
        return eU && (this.cooldownUntil = UU + 1e3), nU && FU ? this.learnRoundTrip(UU, UU - this.predictedAt) : nU && this.awaitingTimedOut(UU) && (this.timedOutPressAt = null), jU > 0 ? (this.state = "confirmed", FU ? null : {
          kind: "start",
          ms: jU
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: eU
        })
      }
      expired(UU) {
        var jU;
        return !("predicted" !== this.state || UU - this.predictedAt < 1200 + (null !== (jU = this.averageRoundTrip) && void 0 !== jU ? jU : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(UU, UU - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var UU;
        const jU = this.recentRoundTrips.reduce(((UU, jU) => {
          let {
            ms: eU
          } = jU;
          return Math.max(UU, eU)
        }), null !== (UU = this.averageRoundTrip) && void 0 !== UU ? UU : 0);
        return Math.max(300, jU > 0 ? 1.5 * jU + 300 : 1e3)
      }
      awaitingTimedOut(UU) {
        return null !== this.timedOutPressAt && UU - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(UU) {
        for (; this.recentRoundTrips.length > 0 && UU - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(UU, jU) {
        const eU = Math.min(2e3, Math.max(0, jU));
        this.averageRoundTrip = null === this.averageRoundTrip ? eU : this.averageRoundTrip + .3 * (eU - this.averageRoundTrip), this.recentRoundTrips.push({
          at: UU,
          ms: eU
        })
      }
    }
    const YU = "secretSantaHudChanged",
      IU = "SecretSantaHudShown",
      GU = "SecretSantaMatchOrFinish",
      hU = "SecretSantaNaughtyLock",
      VU = ["Wrapping", "Naughty", "Cancelled"],
      yU = {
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
    class iU {
      constructor(UU) {
        this.onWrapStart = UU, this.view = yU, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new BU((UU => ({
          strokeDashoffset: 1 - UU
        }))), this.targetGlow = ZU(), this.circleFade = ZU(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new rU, this.district = new LU, this.tips = new EU, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = UU => {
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
          var jU;
          this.stopRing(), this.ring = UU, this.ringFill = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SecretSantaRingFill")) && void 0 !== jU ? jU : null;
          const eU = this.view.naughtyEndsAt - performance.now();
          UU && eU > 0 && this.runRing("Naughty", eU)
        }, this.bindFlash = UU => {
          var jU;
          null === (jU = this.flashAnimation) || void 0 === jU || jU.cancel(), this.flashAnimation = null, this.flash = UU
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(UU) {
        this.district.reset(), this.tips.clear(), this.Au({
          ...this.view,
          market: UU,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(UU) {
        UU !== this.view.bells && this.Au({
          ...this.view,
          bells: UU
        })
      }
      receiveHint(UU) {
        const jU = this.view.hint,
          eU = gU(this.view.nextHintAt, performance.now() + UU.santaHintNextInMs, 1e3),
          nU = eU > this.view.nextHintAt,
          FU = !jU || jU.santaHintContract !== UU.santaHintContract || jU.santaHintDistrict !== UU.santaHintDistrict || jU.santaHintCircleX !== UU.santaHintCircleX || jU.santaHintCircleZ !== UU.santaHintCircleZ,
          OU = "hunting" === UU.santaHintState && (nU || FU) ? this.view.pulse + 1 : this.view.pulse;
        OU !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Au({
          ...this.view,
          hint: UU,
          nextHintAt: eU,
          pulse: OU
        }), this.restartCountdown()
      }
      receiveStatus(UU) {
        var jU, eU;
        const nU = performance.now(),
          FU = gU(this.view.endsAt, nU + UU.santaStatusMsLeft),
          OU = UU.santaStatusNaughtyMs > 0 ? gU(this.view.naughtyEndsAt, nU + UU.santaStatusNaughtyMs) : 0,
          pU = 0 !== OU && 0 === this.view.naughtyEndsAt,
          KU = null !== (jU = UU.santaStatusTreeLitInMs) && void 0 !== jU ? jU : null,
          TU = null === KU ? 0 : gU(this.view.treeLitAt, nU + KU),
          wU = !0 === UU.santaStatusRush,
          qU = wU && 0 === this.view.rushBannerAt ? nU : this.view.rushBannerAt;
        this.Au({
          ...this.view,
          status: UU,
          endsAt: FU,
          naughtyEndsAt: OU,
          treeLitAt: TU,
          rush: wU,
          rushBannerAt: qU,
          shown: UU.santaStatusMsLeft > 0
        }), this.scheduleEnd(FU - nU), pU ? (this.runRing("Naughty", UU.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === OU && null !== (eU = this.ring) && void 0 !== eU && eU.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(UU, jU) {
        if (!this.view.shown) return;
        const eU = this.wrap.press(UU, jU, this.view.naughtyEndsAt > UU);
        eU > 0 && this.startWrapRing(Math.max(1, eU - (performance.now() - UU)))
      }
      receiveWrap(UU, jU) {
        const eU = this.wrap.Gu(performance.now(), UU, jU);
        "start" === (null === eU || void 0 === eU ? void 0 : eU.kind) ? this.startWrapRing(eU.ms): "end" === (null === eU || void 0 === eU ? void 0 : eU.kind) && this.endWrapRing(eU.done)
      }
      snowBlink() {
        var UU, jU, eU;
        null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel();
        this.flashAnimation = null !== (jU = null === (eU = this.flash) || void 0 === eU ? void 0 : eU.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== jU ? jU : null
      }
      frame(UU, jU) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: eU,
          hint: nU
        } = this.view;
        if (!this.view.shown || !eU || !jU || !this.arrow || !this.map) return;
        const [FU, OU] = fU(eU, jU[0], jU[2]), pU = Math.min(100, Math.max(0, FU)), KU = Math.min(100, Math.max(0, OU)), TU = Math.min(95, Math.max(5, pU)), wU = Math.min(95, Math.max(5, KU)), qU = Math.round(180 * function(UU) {
          return UU - WU.e
        }(UU) / Math.PI), uU = `${TU.toFixed(1)}% ${wU.toFixed(1)}% ${qU}`;
        uU !== this.drawnArrow && (this.drawnArrow = uU, this.arrow.style.left = `${TU.toFixed(1)}%`, this.arrow.style.top = `${wU.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${qU}deg)`), this.district.update(eU, pU, KU, HU(eU, jU[0], jU[2]), this.map);
        const AU = "hunting" === (null === nU || void 0 === nU ? void 0 : nU.santaHintState) ? nU : null,
          lU = null !== AU && function(UU, jU) {
            let [eU, , nU] = jU;
            const {
              santaHintCircleX: FU,
              santaHintCircleZ: OU,
              santaHintCircleR: pU
            } = UU;
            return null !== FU && null !== OU && pU > 0 && Math.hypot(eU - FU, nU - OU) <= pU
          }(AU, jU);
        lU !== this.drawnInCircle && (this.drawnInCircle = lU, this.map.toggleAttribute("data-in-circle", lU))
      }
      dispose() {
        var UU;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(GU), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (UU = this.flashAnimation) || void 0 === UU || UU.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(IU, hU), this.view = yU
      }
      Au(UU) {
        this.view = UU, document.body.classList.toggle(IU, UU.shown), document.body.classList.toggle(hU, UU.shown && 0 !== UU.naughtyEndsAt), UU.shown && (this.clearFinishEnd(), document.body.classList.add(GU)), JU.m.Au(YU, UU, !0)
      }
      scheduleEnd(UU) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Au({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(GU)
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
      runRing(UU, jU) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(UU);
        const [eU, nU] = "Wrapping" === UU ? [zU, 0] : [0, zU], FU = [{
          strokeDashoffset: eU
        }, {
          strokeDashoffset: nU
        }], OU = this.ringFill.animate(FU, {
          duration: jU,
          fill: "forwards"
        });
        this.ringAnimation = OU, "Naughty" === UU && (OU.onfinish = () => {
          this.ringAnimation === OU && this.stopRing()
        })
      }
      startWrapRing(UU) {
        this.runRing("Wrapping", UU), this.onWrapStart()
      }
      endWrapRing(UU) {
        const jU = this.ring;
        if (null === jU || void 0 === jU || !jU.classList.contains("Wrapping")) return;
        var eU, nU;
        UU ? null === (eU = this.ringAnimation) || void 0 === eU || eU.finish() : null === (nU = this.ringAnimation) || void 0 === nU || nU.pause();
        jU.classList.toggle("Cancelled", !UU);
        const FU = jU.animate([{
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
        this.ringEndAnimation = FU, FU.onfinish = () => {
          this.ringEndAnimation === FU && this.stopRing()
        }
      }
      stopRing() {
        var UU, jU, eU;
        null === (UU = this.ringAnimation) || void 0 === UU || UU.cancel(), null === (jU = this.ringEndAnimation) || void 0 === jU || jU.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (eU = this.ring) || void 0 === eU || eU.classList.remove(...VU)
      }
    }

    function gU(UU, jU) {
      return 0 === UU || jU - UU > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? jU : Math.min(UU, jU)
    }
    var QU = eU(1435);
    const CU = "secretSantaControlsShown",
      mU = (0, FU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        const {
          isTouchScreen: eU
        } = (0, TU.p)(["isTouchScreen"]), nU = (0, wU.v)(), {
          t: OU
        } = (0, uU.P)(), pU = (0, lU.i)(YU, jU.getView()).shown, JU = (0, AU.o)(), [WU] = (0, FU.useState)((() => {
          var UU;
          return null !== (UU = qU.g.getItem(CU)) && void 0 !== UU ? UU : 0
        })), [aU, zU] = (0, FU.useState)(WU >= 2), [fU, tU] = (0, FU.useState)(!1), HU = (0, FU.useRef)(!1), DU = eU && !nU, RU = !aU && fU && pU && !DU;
        return (0, FU.useEffect)((() => {
          if (!pU || fU || aU) return;
          const UU = setTimeout((() => {
            tU(!0)
          }), 16500);
          return () => {
            clearTimeout(UU)
          }
        }), [pU, fU, aU]), (0, FU.useEffect)((() => {
          !RU || JU || HU.current || (HU.current = !0, qU.g.setItem(CU, WU + 1))
        }), [RU, JU, WU]), (0, FU.useEffect)((() => {
          !aU && fU && pU && DU && (jU.tips.show("give"), qU.g.setItem(CU, WU + 1), zU(!0))
        }), [aU, fU, pU, DU, jU, WU]), (0, AU.q)(RU ? "secretSanta" : null, JU, (() => {
          zU(!0)
        })), RU ? (0, QU.jsxs)("div", {
          className: KU()("ControlsTutorialDiv", {
            Covered: JU
          }),
          children: [(0, QU.jsx)(AU.k, {}), (0, QU.jsx)(AU.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, QU.jsx)(AU.e, {
            header: OU("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), nU && (0, QU.jsx)(AU.e, {
            header: OU("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var kU = eU(91),
      sU = eU(1899),
      bU = eU(42424),
      MU = eU(6554);

    function xU() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const vU = (0, FU.memo)((function(UU) {
      let {
        controller: jU,
        aim: eU
      } = UU;
      const nU = (0, lU.i)(YU, jU.getView()).shown,
        {
          clientEscMenuOptions: OU
        } = (0, TU.p)(["clientEscMenuOptions"]),
        pU = OU.touchActionButtons ? bU.d.Context : bU.d.Primary,
        [KU, wU] = (0, FU.useState)(xU);
      return (0, lU.f)(MU.b, (() => {
        wU(xU())
      })), nU && null !== KU && void 0 !== KU && KU.isConnected ? (0, kU.createPortal)((0, QU.jsx)(PU, {
        aim: eU,
        slot: pU
      }, pU), KU) : null
    }));

    function PU(UU) {
      let {
        aim: jU,
        slot: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return (0, QU.jsx)(bU.c, {
        ref: jU.bindKey,
        slot: eU,
        className: "SecretSantaGiveKey",
        label: nU("secretSantaHud:giveKey"),
        ...(0, bU.g)((UU => {
          UU && jU.press()
        })),
        children: (0, QU.jsx)(sU.c, {
          name: "gift"
        })
      })
    }
    var dU = eU(938);

    function Uj(UU, jU, eU) {
      const nU = eU[0] - UU[0],
        FU = eU[2] - UU[2],
        OU = Math.hypot(jU[0], jU[2]);
      let pU = UU[1];
      const KU = OU > 0 ? (nU * jU[0] + FU * jU[2]) / OU : 0;
      KU > 0 && (pU += jU[1] / OU * KU), pU = Math.max(eU[1], Math.min(eU[1] + 1.8, pU));
      const TU = [nU, pU - UU[1], FU],
        wU = Math.hypot(TU[0], TU[1], TU[2]),
        qU = Math.hypot(jU[0], jU[1], jU[2]);
      if (0 === wU || 0 === qU) return 0;
      const uU = (TU[0] * jU[0] + TU[1] * jU[1] + TU[2] * jU[2]) / (wU * qU);
      return 180 * Math.acos(Math.max(-1, Math.min(1, uU))) / Math.PI
    }
    const jj = [1, .82, .3],
      ej = dU.g.Tl * dU.g.playerEyeToHeightRatio;
    class nj {
      constructor(UU, jU) {
        this.api = UU, this.give = jU, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = UU => {
          this.key = UU, this.shownCheckedAt = -1 / 0, UU || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(UU, jU, eU) {
        this.refreshShown();
        const nU = this.shown && jU && !eU ? this.Jl(UU, jU) : null;
        this.setPicked(nU), null !== nU && this.drawRing(nU)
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
          const jU = this.key;
          this.setShown(null !== jU && null !== jU.offsetParent && "visible" === getComputedStyle(jU).visibility)
        }
      }
      setShown(UU) {
        UU !== this.shown && (this.shown = UU, document.body.classList.toggle("SecretSantaGiveKeyOn", UU))
      }
      Jl(UU, jU) {
        const {
          api: eU,
          drawn: nU,
          eye: FU
        } = this;
        return FU[0] = jU[0], FU[1] = jU[1] + ej, FU[2] = jU[2], this.candidates.length = 0, eU.forEachEntity((OU => {
            if (eU.isLocalPlayer(OU) || !eU.isEntityInteractable(OU) || !eU.isEntityDrawn(OU) || !eU.readDrawnPosition(OU, nU)) return;
            const pU = Math.hypot(nU[0] - jU[0], nU[1] - jU[1], nU[2] - jU[2]);
            if (pU > 5 || Uj(FU, UU.cameraDirection, nU) > 90) return;
            const KU = this.feet[this.candidates.length] ??= [0, 0, 0];
            KU[0] = nU[0], KU[1] = nU[1], KU[2] = nU[2], this.candidates.push({
              id: OU,
              feet: KU,
              distance: pU
            })
          })),
          function(UU, jU, eU, nU) {
            var FU, OU;
            let pU = null,
              KU = 1 / 0;
            for (const TU of eU) {
              const eU = Uj(UU, jU, TU.feet);
              eU > 20 || (eU < KU || eU === KU && null !== pU && TU.distance < pU.distance) && nU(TU) && (pU = TU, KU = eU)
            }
            return null !== (FU = null === (OU = pU) || void 0 === OU ? void 0 : OU.id) && void 0 !== FU ? FU : null
          }(UU.cameraPosition, UU.cameraDirection, this.candidates, (UU => this.canSee(FU, UU.feet)))
      }
      canSee(UU, jU) {
        const {
          api: eU
        } = this, nU = jU[0] - UU[0], FU = jU[1] + 1.2 - UU[1], OU = jU[2] - UU[2], pU = Math.ceil(Math.hypot(nU, FU, OU) / .25);
        for (let KU = 1; KU < pU; KU++) {
          const jU = KU / pU;
          if (eU.isSolidToPlayerBlockId(eU.getBlockId(Math.floor(UU[0] + nU * jU), Math.floor(UU[1] + FU * jU), Math.floor(UU[2] + OU * jU)))) return !1
        }
        return !0
      }
      setPicked(UU) {
        var jU, eU;
        UU !== this.picked && (this.picked = UU, null === (jU = this.key) || void 0 === jU || null === (eU = jU.firstElementChild) || void 0 === eU || eU.classList.toggle("Lit", null !== UU), null === UU && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(UU) {
        const {
          anchor: jU
        } = this;
        if (!this.api.readDrawnPosition(UU, jU)) return;
        jU[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const UU = [],
            jU = [];
          for (let eU = 0; eU < 40; eU++) {
            const nU = eU / 40 * Math.PI * 2,
              [FU, OU] = [Math.cos(nU), Math.sin(nU)];
            UU.push(.48 * FU, 0, .48 * OU, .66 * FU, 0, .66 * OU);
            const [pU, KU] = [2 * eU, 2 * eU + 1], [TU, wU] = [(eU + 1) % 40 * 2, (eU + 1) % 40 * 2 + 1];
            jU.push(pU, KU, wU, pU, wU, TU, pU, wU, KU, pU, TU, wU)
          }
          return {
            positions: UU,
            indices: jU
          }
        }(), {
          rgb: jj,
          alpha: .9
        }, jU));
        const eU = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = eU, this.ringScale[2] = eU, this.api.setGameMesh(this.ring, {
          anchor: jU,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Fj = eU(42433),
      Oj = eU(42487),
      pj = eU(1466),
      Kj = eU(1621),
      Tj = eU(42466);
    const wj = (0, FU.memo)((function(UU) {
      let {
        controller: jU,
        naughtyEndsAt: eU
      } = UU;
      return (0, QU.jsxs)("div", {
        ref: jU.bindRing,
        className: "SecretSantaRing",
        children: [(0, QU.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, QU.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, QU.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: zU,
              strokeDashoffset: zU
            }
          })]
        }), eU > 0 && (0, QU.jsx)(qj, {
          endsAt: eU
        })]
      })
    }));

    function qj(UU) {
      let {
        endsAt: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)(), nU = (0, Tj.g)(jU);
      return nU <= 0 ? null : (0, QU.jsxs)(Kj.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, QU.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, QU.jsx)(sU.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", eU("secretSantaHud:naughty")]
        }), (0, QU.jsx)("span", {
          children: eU("secretSantaHud:naughtyWait", {
            seconds: nU
          })
        })]
      })
    }
    const uj = "user-magnifying-glass",
      Aj = "eyes",
      lj = "tree-christmas",
      Jj = {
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

    function Wj(UU) {
      return UU && Jj[UU] || "snowflake"
    }
    const aj = "SecretSantaDistrictBanner",
      zj = {
        animationDuration: "2200ms"
      },
      fj = (0, FU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        const {
          t: eU
        } = (0, uU.P)(), nU = (0, lU.i)(DU, jU.district.getBanner()), [OU, pU] = (0, FU.useState)(null), TU = function(UU) {
          const [jU, eU] = (0, FU.useState)(-1);
          return (0, FU.useEffect)((() => {
            if (!UU) return;
            const {
              seq: jU,
              element: nU
            } = UU, FU = () => {
              const UU = null === nU.nextElementSibling;
              return UU && eU(jU), UU
            };
            if (FU() || !nU.parentElement) return;
            const OU = new MutationObserver((() => {
              FU() && OU.disconnect()
            }));
            return OU.observe(nU.parentElement, {
              childList: !0
            }), () => {
              OU.disconnect()
            }
          }), [UU]), jU
        }(OU);
        return nU && nU.seq !== TU ? (0, QU.jsxs)(Kj.c, {
          level: 3,
          surface: "hud",
          className: KU()(aj, `District-${nU.key}`),
          style: zj,
          onAnimationEnd: UU => {
            UU.target === UU.currentTarget && pU({
              seq: nU.seq,
              element: UU.currentTarget
            })
          },
          children: [(0, QU.jsx)(Kj.c, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, QU.jsx)(sU.c, {
              name: Wj(nU.key)
            })
          }), eU(`secretSantaHud:district_${nU.key}`)]
        }, nU.seq) : null
      }));
    var tj = eU(2742),
      Hj = eU(1600);
    const Dj = "\x01",
      Rj = "\x02";

    function Lj(UU) {
      let {
        scarf: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return (0, QU.jsxs)("span", {
        className: KU()("SecretSantaScarf", `Scarf-${jU}`, eU),
        children: [(0, QU.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), nU(`secretSantaHud:scarfName_${jU}`)]
      })
    }
    const Sj = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIrsC/ciyrJJpmlcJIauU0k8AlAA8p5TeIoT8rVqtfi27jv1KeQC2ba/our4CoEIIWaOUXgJQjuyyBWAfwD1K6c1arXZLYnX7liG7Akk5jnMWwCKl9ANCyC8ArIcNTilNO6Qc/pwQsu04zs5J6glKAEixlhVCSDnDoVFdA1CjlH4LYAygl9KshVKaqdGdoo65BRNzCya++8bFD9+3wx99TAj5N4CbAFyuX2BEEgZgAGuJaW7BRGnBRLFkwDqjvd1eLBlRAACwbtv24uHh4SaXLzJiCQHgOM4NABUAn2W1FuuMhmLJQImd6Z1ULOkwTAKv/RZimfWsMQAcNf7vAWwA+LjnvhFrcYp69jLOa3j13I9uqjAbUl5cATiOc4NSukwI6dj4naylH50r6UkA67Zt/+kk2BDvHlAhhPwquiGrtWRR4AOUHtnQf+I/mj8pNsQbQGzS9OEvLcz/aGKoX+i1KZpvArRbAfw2BdEAwyQoxnvB9EmxocH6fHbNRT9M2v0XRwOg5QY4PPCw96KF6ss23LoPn110wwHUudKxa8a6bdsrg1ddjJSYiCUV+EDL9dFuUbTcoPvO9Ohfmg1pmnZZdRvi3QMyy2tT1Gs+Dl62sb/TQr3m9278iEIbimgawEc86jpKSQPQy1r6+l3sEOd83IY0TVu3LKs0qjrzkFAAgU/h1n283j9q9Nf7HppvAtDsJ3q6mA0lrwOU0kuGYSjdC3gD2I5+ePHfdt/W0o/yFkHBiX2lsuo2xBUApTR2Adx54nEs6+j/C+/HxxWq2xDvHnCP3TABANRrAZqN/j0+k7rYkGmaV/kUOry4AvA87x4h5Gl0W/WV3/mAESjNhgghq1wLHUJcATQajeeU0q+i2/a2+QEIbah4vBd8wpbDlZOIUdBdAAfhh1fbfnTpeLTqAADAShAESs6KuQPwfX8TwJPoNp69ABQoOBryVixvUCaEKDka4g6ALQl/Ed0mwoaSF2NCyIaKNiRqIibchpLDUVVtSAiANBuqvuIzGQM625Cu68v8Ch1MQgAwGxI+GkqZE1QA5LkVPICErQVRSu9EP/O+ECNlcQ7AuuM4Sk3KhAEghHwbnRV7bYpXnCGEiYmIypTSD/gV2r+EAahWqw9kjIaScwKWSVLGhkQuR7tCbYgp7ValSjYk9H5Amg1xWxuinW0IwGU+hfYvoQCYDUlfG2KJCSUk+pakC+DL6AauF2KmqfPHvqYyiQnh94SDINiM2lCzQVGvcZqURWwooTC4JV3CAWiatpmMivC8U4bOiQklbEg4gGq1uk8pjf0ZEU8bUj24JSWWQim9p4INseCWVEkBkGZD1ZccF+cUDm5JAcBsKDYcFZGYUDG4JTOaqERiQnZwSxqAtMQE7zmBisEtaQAajcbzIAhii3OnMbglOx2thA3JDG5JBTAObkkGMA5uybcgCE9MpE/KpCUmpAMQHtyCWsEt6QBOe3BLOgCmUxvcUgKAKvlRTdNOJ4A0G+KZnOuyRH1ddGJCCQBMd6MfRAS3UkZDa6ITEyoBeCw6uOWclx/cUgbAaQ1uKQPgtAa3VAIgNj/aJbgl0oaUApBmQzWOi3M9bEiIlAIAwCWExEZDIoJbKTa0JioxoRoA+L7/UHRiwjmenBMW3FIOwGkLbikFwLbtFUrpz5P3CP6fg1tSn5jlOM4igEX2yOIKgLXEg7mBiA0VpjicL12euCXiwX9CAViWVdJ1fZEtel0PGzzLk3P3tn0+AJhkPfiPK4CwwXVdX46c4fPsy2VSIW9itTyLhfdtPI0vmI5MlAKEHH/+KCFkzbKsUqPReM6l4FEDSHk+9BqAeUpp5gYHgMryRVwtz2C1PIPLc+8O/XzzJWqtN6Os8pHou7Wh2GZKr5qm+YXjOF9RSu+wieKjarW6P6qih3qBQ9jg7E9+Or1goadWyzNYXZh92+iddPuHTXy9+3iYKncU0Y5a4x+3XdSrHYe9W4SQp2yQcJctIA4FpF8Aedu2F1mq+CNN09YHafDLc9NYLc/gp8sXuzZ4UjtvavjzwzsZ9hxA5AjCs+89PPpXK+tRW4SQpyxgdi8IgseHh4eP+nl0fiYAlmWVDMO4QQjZALAyaIMfneGzKOQHf2Tx55tf8rEh1gtyXh7WyyLub+3i8fZBhqNi2gKwSSm95XnezSzXjp4Apqamlgghf2AZymtZajE7XWBn+HtDN3hSvG1o3i7iN4s/AwDU3Tbub+3g7w+f4f7WLnYO6ll/1TfsnTZ/rNVq33XbsetFmGUmN3o1ftjgoYfPTheyVrRvzdvnuAFIjoYLeROV5YuoLF8EAOwc1HF/axcPtnZ7AQnbasOyrK49oSsATdPOMtuJNX44NLxankFl+T2uDZ7UkjOHnG6g6XNYnugxHZmdLuD6dAHXf7IAMCB3Hz5jQHZQd2Nv8rhGCNnQNO2vAAYGMMU8HwAwPzOF3/36Q/z4UhGmkf0FC6PWkjOHB3tPM+w5gPpIw8xOF/Bp5Qo+rVxB3W3hn49e4C+37+PZ3mG4ywprw47qBSAffbFO3jRwtpDDi/1DEEKQmzCQN3XkTEMokCvOBW4AzpiTmfaruy3UGk3U6i5qjSY8PwABYOjx4K+maV1vbw48EaOUwm224TaPup2ua8iZBnIMSKIiI9WobWjJuYB5u4glZw7ORDqAZttDrd5EteGiVm+i2R5N2SObCft+gIbfQoONgHkD+e3SGpp+O8Oe3TU7OYWcfnyUxqvBk+K2FpQEYhr6OyATBjQy3FsUZye7Wmvf8vwgZil1N/NkbCgJWw1tez7ano9DNoeKApnMjW6e0I/2Xr8R3uBJSbsfkASSMw3kJt5ZFg+FZ3iV/a+ClHmFSbPtxXw2ZxqYzBlDjbDCkUp4pqsoZQAkFQWSdcibNjRUXcoCiCo55A2BTE4YaLht7L1unJgGT+pEAEgqCuTJblV2dYaSUqmI06gxAMkaA5CsMQDJGgOQrDEAyRoDkKwxAMkaA5CsMQDJGgOQrDEAyfofoqWWANz8mskAAAAASUVORK5CYII=",
      bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/M8/ADBFwhvAcwKYqiZADsALgO4DYh5A5j7BkAIIR8yhh7AOAhgE8A7FNKT3iPeRLCLCCRTqd3JEm6DuAlQsgdAHkA18YcVwRQsIR8YJrmJ41GYx9AO6BxeyJUAtLpdH6Kgo9jlJCCT0OeGa4CFEXZAbBDCPkGY+w2gDs+FHwcRQAPCCEPGWOPrelqf87PeS6BCkilUhuRSGRHkqQ8gO9PU3Aluoprch7PJvK4JucBAEW9gMN2AUW9ANqreB1WEcADAH8xTbNgGMa+pmmfeX2QaZmrALvgkUjkeccr/FkAy5M+RkK6gi05j63EC9iS81iPb194/y86ByjpBZTaH6KkF9A2m16GfArg0D5DDMP4aN5CfBVgJxXG2AuEkFenKTgA3Ei+MnHBx+EU8qT1vtfDB0IYY+8SQj70O2HNJOCcaHjV67SyZU0n/Vd6fpYhjaXULqCk96erUtvze3GREHLkZ+T1KmAoGkqSdHeagq/Ht7El53Ej+fLcCz6OUruAJ61HKOkFfNE58Hp4kRByZJrmvWkj7zgB02bxIeyC29NKQrri5fDAaJvNofePaYR4/QxyRoAf0dBOKrnUy6Eu+DhsIXvao5kS1kWRd0iAoii/AvDjWaOhEl31OtCFgPYqfkTeP1BKX7P/MBCgKMrfAHx3kkdxRsMbyVcubcHHQXsVPGm9P03kvU8p/R5sAdYr/xfn3dtrFn9a8fgZ5E1K6Wu2gAP3tBNkNLysjIm8RUrpti2AOW/5ycZvEJNkxIiMmCQHOeZLh2ao0Hp1NA0Vv6++PnQbpZRERx3UNTvomh0AdRBCBiJikowoiQU19oWkbWj9oluFN9C78P4jBThhjKHD2uiY/SjrFBKXkoiQiH+jX0C6po5672TigrsZK8CNU0gTFBKJDE1Xl11I19ShGSqaRh1aT0WX6TM9nmcBbkxmQDc06NAAYCBElhKISTIIpFmfgisGM6AZav9V7kPB3cwswM1AiNEXEpFiiBMZMSm+EELsgmu9/jzeNrW5Pp/vAtwYZhctdNEy+v+3hcStMyQMaIaKevckkIK7mbsAN18JaQDA4MwIMvI6o6FmqIE853kELsCNM/ICGJwZfkZeZzSs98K1WoW7ADcdc3Tk9SLEaxbnSegEOHF/Bjkv8vodDYMk1ALcjIq8tc7nC1VwN+HOhGMwmbHQxceiC7gMCAGcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcMYWUHT+sW7U+IzmEqOZZ668FWF/HW3t+hgsTfxj9Q0sRbLYiO9iI7aLjfguliLZgIe82GimimrvENXup6j2Ds8IIIQcAUAEAGRZXgGQc+7l6rAWvuyVUdQfYytfxrfvtBC70oIkmejqcTAzHOt/eF/TtYlEe7iSPYXyzOdYv7mPA+MR3iv/E9SojPrK/ADA73Rd/3sU/TWKbymK8i3rxpFLn+OpFlZ3i1jd7c9WLbqERjWLZiWLRjUDs/t0LVmMRHtILqtIZihSGRVyeuKl6QcA3qOUvgXnFTFK6Y8URfk5IeSHk+z7Sip1JJX6QEijmkWzmkGjkkWzejmnq5RdcOtfj9gb/P5kFx/uS5LWmfA2IeSnjLFfenn09EoN6ZUa1m9+DDiE0PIa2vRrXgcbCuR0E+nV2rQFH4IQ8lvG2K/dOyrPXBOmlJ4sL3va1jsSpxCjG7WEZNGoZEIrRE43kcqoSC73pxUp6u9qilHbWQO5KB+J9aBsHEPZOAaAISG0vIaulgxiGGeIJXSkV2tzK/gkcFkV4RSy+eJ/0dGSaFQz1hmSnZuQWEIfFDuZoYgl+F/QD8WylHiqhexWC9mtMgAMhKjl9ZkSlp1U0qu10BTcTSgEuHELmTTyzhANuRFKAW7ckbdFl6B+ttaPvFq/4OnV2kIU3M1CCHBjC1m/+THildniIW/Et6GcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcEYI4IwQwBkhgDNCAGeEAM4IAZwRAjgjBHBGCOCMEMAZIYAz5wk4dW5b2iuf4OFHZbT08P70V1jQuwYeFys4rAxtHClaNT3DyHVBVreHdwD8DAD2yjXslfv7xq6uLCG3mcVzGxnkNrNIygu5tMg39K6BUkXFYUVFqari+HTkz16+Y9X0DOdVb58QUmCM3Xc3dTiq1nFUreOv/+6fILaQF7dXkdu8nBsz3JQqKv5XPrmo4E7uW7Uc2a3v3CY+y8vL32SM/QDAqwC+M2kvsNxmFrnNDJ7bzAQi5DCAlXGliorDar3/Kq9MvCftFMA/ALxLCPnz6enpv0bd6cIuSlZDn5cA3AZwd5qmbLeurw2mq6srS14OnYh5CDg+1VCq9qeVvbLn3xm1m7/ds3qNfXBRr8qJ+4j50ZYwKUeH3j/8EOKHAGfBSxUVetfwcvhM7Q+n7qTnR2POpBzFre21wbSVXfK+MWMaAVTTrWLXsVeueS04/GwA6lsvST/6j2WXkshZ7x2TCplEgLPghxUVVPO8UWNuLXDn1k3Vj+bMk0TeUQImjIYXEVgT6KD6CfvSEtEp5Nb1NcAhYK984nfBA2mDzqujdkJRlK/P2oU1t5mF3u15iYY2Z7qiUkr/w6PvfCh6yvvVFvcCfG9D6xehEODGh8gbeGfsaQmlADcjhNwdcXYUAdwLe8HdLIQAN4qi7DDG1iRJSgCAaZptQsixX9FQIBAIBALBU8D/AWYl8SKImmzgAAAAAElFTkSuQmCC",
      antlers: "data:image/png;base64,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"
    };

    function cj(UU) {
      let {
        hat: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return (0, QU.jsxs)("span", {
        className: KU()("SecretSantaHat", `Hat-${jU}`, eU),
        children: [(0, QU.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Sj[jU],
          alt: "",
          draggable: !1
        }), nU(`secretSantaHud:hatName_${jU}`)]
      })
    }

    function Nj(UU) {
      let {
        district: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return (0, QU.jsxs)("span", {
        className: KU()("SecretSantaDistrictName", void 0 !== jU && `District-${jU}`, eU),
        children: [(0, QU.jsx)(sU.c, {
          name: Wj(jU)
        }), " ", void 0 !== jU ? nU(`secretSantaHud:district_${jU}`) : "?"]
      })
    }

    function Xj(UU) {
      let {
        scarf: jU,
        hat: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return (0, QU.jsx)(QU.Fragment, {
        children: oj(nU("secretSantaHud:lookName", {
          scarf: Dj,
          hat: Rj
        }), (0, QU.jsx)(Lj, {
          scarf: jU
        }), (0, QU.jsx)(cj, {
          hat: eU
        }))
      })
    }

    function oj(UU) {
      for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
      const OU = [];
      return UU.split(Dj).forEach(((UU, jU) => {
        jU > 0 && OU.push(eU[0]), UU.split(Rj).forEach(((UU, jU) => {
          jU > 0 && OU.push(eU[1]), OU.push(UU)
        }))
      })), OU.map(((UU, jU) => (0, QU.jsx)(FU.Fragment, {
        children: UU
      }, jU)))
    }
    const Ej = {
        circle: {
          icon: uj,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: uj,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: lj,
          text: "secretSantaHud:targetLit"
        }
      },
      Bj = (0, FU.memo)((function(UU) {
        var jU, eU, nU;
        let {
          controller: OU,
          market: pU,
          hint: TU,
          nextHintAt: wU,
          pulse: qU,
          rush: AU
        } = UU;
        const {
          t: lU
        } = (0, uU.P)(), JU = (0, tj.j)("hiddenPlayerNames"), WU = null !== (jU = null === TU || void 0 === TU ? void 0 : TU.santaHintState) && void 0 !== jU ? jU : "none", aU = null !== (eU = null === TU || void 0 === TU ? void 0 : TU.santaHintTargetName) && void 0 !== eU ? eU : null, zU = null !== aU && (0, QU.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Hj.d)(aU, JU)
        }), fU = "hunting" === WU && null !== TU, tU = fU && !0 === TU.santaHintTreeLit, HU = function(UU, jU) {
          const [eU, nU] = (0, FU.useState)(null);
          jU && (null === eU || void 0 === eU ? void 0 : eU.contract) !== UU && nU({
            contract: UU,
            until: performance.now() + 1e4
          });
          const OU = (null === eU || void 0 === eU ? void 0 : eU.contract) === UU ? eU.until : 0,
            pU = (0, Tj.g)(OU);
          0 !== OU && 0 === pU && nU({
            contract: UU,
            until: 0
          });
          return jU && pU > 0
        }(null !== (nU = null === TU || void 0 === TU ? void 0 : TU.santaHintContract) && void 0 !== nU ? nU : 0, fU && TU.santaHintCircleR > 0 && !tU && !AU), DU = fU && !0 === TU.santaHintCatchUp, RU = SU(TU, pU);
        let LU, cU = `${WU}-${null!==aU&&void 0!==aU?aU:""}`;
        if ("noGiftee" === RU.kind) LU = lU("secretSantaHud:finding");
        else if ("lost" === RU.kind) LU = (0, QU.jsxs)(QU.Fragment, {
          children: [(0, QU.jsx)(sU.c, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", oj(lU("secretSantaHud:lostLine", {
            name: Dj
          }), zU)]
        });
        else if ("look" === RU.kind) {
          var NU;
          cU += `-scarf-${RU.scarf}-${null!==(NU=RU.hat)&&void 0!==NU?NU:""}`, LU = oj(lU("secretSantaHud:lookingFor", {
            name: Dj,
            clue: Rj
          }), zU, (0, QU.jsx)(rj, {
            scarf: RU.scarf,
            hat: RU.hat
          }))
        } else {
          const UU = "district" === RU.kind ? RU.district : void 0;
          cU += `-district-${null!==UU&&void 0!==UU?UU:"?"}`, LU = oj(lU("secretSantaHud:findIn", {
            name: Dj,
            district: Rj
          }), zU, (0, QU.jsx)(Nj, {
            district: UU,
            className: "SecretSantaClueChip"
          }))
        }
        const [XU, oU] = (0, FU.useState)({
          key: cU,
          pulse: qU
        });
        XU.key !== cU && oU({
          key: cU,
          pulse: qU
        });
        const EU = XU.key === cU && qU !== XU.pulse;
        return (0, QU.jsxs)(Kj.c, {
          level: 3,
          surface: "hud",
          className: KU()("SecretSantaTarget", `State-${WU}`),
          children: [LU, "hunting" === WU && (0, QU.jsxs)(QU.Fragment, {
            children: [(0, QU.jsx)(Zj, {
              controller: OU,
              nextHintAt: wU,
              note: tU ? "lit" : HU ? DU ? "catchUp" : "circle" : null
            }), EU && (0, QU.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, qU)]
          })]
        }, cU)
      }));

    function Zj(UU) {
      let {
        controller: jU,
        nextHintAt: eU,
        note: nU
      } = UU;
      const {
        t: OU
      } = (0, uU.P)(), pU = (0, Tj.g)(eU), [KU, TU] = (0, FU.useState)(null), [wU, qU] = (0, FU.useState)(null);
      (0, FU.useLayoutEffect)((() => {
        if (!KU) return;
        const UU = () => {
          const UU = KU.offsetWidth,
            jU = KU.offsetHeight;
          qU((eU => eU && eU.width === UU && eU.height === jU ? eU : {
            width: UU,
            height: jU
          }))
        };
        UU();
        const jU = new ResizeObserver(UU);
        return jU.observe(KU), () => {
          jU.disconnect()
        }
      }), [KU]);
      return (0, QU.jsxs)(QU.Fragment, {
        children: [(0, QU.jsx)("div", {
          ref: TU,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: wU && wU.width > 8 && wU.height > 8 && (0, QU.jsx)("svg", {
            viewBox: `0 0 ${wU.width} ${wU.height}`,
            children: (0, QU.jsx)("path", {
              ref: jU.bindCountdown,
              d: `M${wU.width/2} 2H${wU.width-2}V${wU.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === nU ? (0, QU.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, QU.jsx)(sU.c, {
            name: "arrows-rotate"
          }), " ", OU("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, pU)
          })]
        }) : (0, QU.jsx)(Yj, {
          kind: nU
        }, nU)]
      })
    }

    function rj(UU) {
      let {
        scarf: jU,
        hat: eU
      } = UU;
      return (0, QU.jsxs)(QU.Fragment, {
        children: [(0, QU.jsx)(Lj, {
          scarf: jU,
          className: "SecretSantaClueChip"
        }), null !== eU && (0, QU.jsxs)(QU.Fragment, {
          children: [(0, QU.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, QU.jsx)(cj, {
            hat: eU,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Yj(UU) {
      let {
        kind: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)(), {
        icon: nU,
        text: FU
      } = Ej[jU];
      return (0, QU.jsxs)("div", {
        className: KU()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${jU}`),
        children: [(0, QU.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, QU.jsx)(sU.c, {
            name: nU
          })
        }), " ", eU(FU)]
      })
    }
    const Ij = "SecretSantaTip",
      Gj = (0, FU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        const {
          t: eU
        } = (0, uU.P)(), nU = (0, lU.i)(oU, jU.tips.getShown());
        return nU ? (0, QU.jsxs)(Kj.c, {
          level: 3,
          surface: "panel",
          className: KU()(Ij, {
            Naughty: "naughty" === nU.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, QU.jsx)(Kj.c, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, QU.jsx)(sU.c, {
              name: cU[nU.tip]
            })
          }), (0, QU.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === nU.tip ? (0, QU.jsxs)(QU.Fragment, {
              children: [(0, QU.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: eU("secretSantaHud:naughty")
              }), (0, QU.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, QU.jsx)(hj, {
                  clue: nU.clue
                })
              }), (0, QU.jsx)("span", {
                className: "SecretSantaTipRule",
                children: eU("secretSantaHud:naughtyRule")
              })]
            }) : (0, QU.jsxs)(QU.Fragment, {
              children: [(0, QU.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, QU.jsx)(sU.c, {
                  name: "lightbulb"
                }), " ", eU("secretSantaHud:tipTitle")]
              }), (0, QU.jsx)("span", {
                className: "SecretSantaTipLine",
                children: eU(`secretSantaHud:tip_${nU.tip}`)
              })]
            })
          })]
        }, nU.id) : null
      }));

    function hj(UU) {
      let {
        clue: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)();
      switch (jU.kind) {
        case "look":
          return (0, QU.jsx)(QU.Fragment, {
            children: oj(eU("secretSantaHud:naughtyLook", {
              clue: Dj
            }), null === jU.hat ? (0, QU.jsx)(Lj, {
              scarf: jU.scarf
            }) : (0, QU.jsx)(Xj, {
              scarf: jU.scarf,
              hat: jU.hat
            }))
          });
        case "district":
          return (0, QU.jsx)(QU.Fragment, {
            children: oj(eU("secretSantaHud:naughtyDistrict", {
              district: Dj
            }), (0, QU.jsx)(Nj, {
              district: jU.district
            }))
          });
        case "hunting":
          return (0, QU.jsx)(QU.Fragment, {
            children: eU("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, QU.jsx)(QU.Fragment, {
            children: eU("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, QU.jsx)(QU.Fragment, {
            children: eU("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return jU
      }
    }
    var Vj = eU(2650);
    const yj = "SecretSantaNextStep",
      ij = (0, FU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        const {
          status: eU,
          hint: nU,
          market: FU,
          bells: OU
        } = (0, lU.i)(YU, jU.getView()), pU = function(UU, jU, eU, nU) {
          if (!0 !== (null === UU || void 0 === UU ? void 0 : UU.santaStatusFirstMatch)) return null;
          if (0 !== nU) return {
            kind: "santaClose"
          };
          if ("lost" === (null === jU || void 0 === jU ? void 0 : jU.santaHintState)) return {
            kind: "lost"
          };
          if (!jU || "hunting" !== jU.santaHintState || null === jU.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== jU.santaHintScarf) return {
            kind: "look",
            scarf: jU.santaHintScarf
          };
          const FU = null === eU || void 0 === eU ? void 0 : eU.santaMarketDistricts[jU.santaHintDistrict];
          return FU ? {
            kind: "district",
            district: FU
          } : {
            kind: "blend"
          }
        }(eU, nU, FU, OU);
        return pU ? (0, QU.jsxs)(Kj.c, {
          level: 3,
          surface: "hud",
          className: KU()(yj, {
            Danger: "santaClose" === pU.kind
          }),
          children: [(0, QU.jsx)(sU.c, {
            name: "santaClose" === pU.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, QU.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, QU.jsx)(gj, {
              step: pU
            })
          })]
        }) : null
      }));

    function gj(UU) {
      let {
        step: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)(), {
        isTouchScreen: nU
      } = (0, TU.p)(["isTouchScreen"]), FU = (0, wU.v)();
      switch (jU.kind) {
        case "santaClose":
          return (0, QU.jsx)(QU.Fragment, {
            children: eU("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, QU.jsx)(QU.Fragment, {
            children: eU("secretSantaHud:stepLost")
          });
        case "district":
          return (0, QU.jsx)(QU.Fragment, {
            children: oj(eU("secretSantaHud:stepDistrict", {
              district: Dj
            }), (0, QU.jsxs)("span", {
              className: KU()("SecretSantaDistrictName", `District-${jU.district}`),
              children: [(0, QU.jsx)(sU.c, {
                name: Wj(jU.district)
              }), " ", eU(`secretSantaHud:district_${jU.district}`)]
            }))
          });
        case "look":
          return nU && !FU ? (0, QU.jsx)(QU.Fragment, {
            children: oj(eU("secretSantaHud:stepLookTouch", {
              clue: Dj,
              give: eU("secretSantaHud:giveKey")
            }), (0, QU.jsx)(Lj, {
              scarf: jU.scarf
            }))
          }) : (0, QU.jsx)(QU.Fragment, {
            children: oj(eU("secretSantaHud:stepLookKey", {
              clue: Dj,
              key: Rj
            }), (0, QU.jsx)(Lj, {
              scarf: jU.scarf
            }), (0, QU.jsx)(Vj.d, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, QU.jsx)(QU.Fragment, {
            children: eU("secretSantaHud:stepBlend")
          });
        default:
          return jU
      }
    }
    const Qj = "SecretSantaRushBanner",
      Cj = {
        animationDuration: "4500ms"
      },
      mj = (0, FU.memo)((function(UU) {
        let {
          shownAt: jU
        } = UU;
        const {
          t: eU
        } = (0, uU.P)(), nU = (0, Tj.g)(0 === jU ? 0 : jU + 4500);
        return 0 === jU || 0 === nU ? null : (0, QU.jsxs)(Kj.c, {
          level: 3,
          className: Qj,
          style: Cj,
          children: [(0, QU.jsx)(Kj.c, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, QU.jsx)(sU.c, {
              name: "bells"
            })
          }), (0, QU.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, QU.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: eU("secretSantaHud:rushTitle")
            }), (0, QU.jsx)("span", {
              className: "SecretSantaRushLine",
              children: eU("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function kj(UU) {
      let {
        litAt: jU,
        hunters: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)(), FU = (0, Tj.g)(jU);
      return (0, QU.jsxs)("span", {
        className: KU()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: FU <= 0
        }),
        children: [(0, QU.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, QU.jsx)(sU.c, {
            name: lj
          })
        }), " ", FU > 0 ? nU("secretSantaHud:treeLightsOn", {
          seconds: FU
        }) : nU(eU > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function sj(UU) {
      let {
        on: jU
      } = UU;
      return (0, QU.jsx)("span", {
        className: KU()("SecretSantaTreeLightString", {
          On: jU
        }),
        "aria-hidden": "true"
      })
    }
    const bj = (0, FU.memo)((function(UU) {
      var jU, eU;
      let {
        controller: FU,
        market: OU,
        hint: pU,
        pulse: TU,
        treeLightsOn: wU,
        santaDistricts: qU
      } = UU;
      const {
        t: AU
      } = (0, uU.P)(), lU = null !== (jU = null === pU || void 0 === pU ? void 0 : pU.santaHintState) && void 0 !== jU ? jU : "none", JU = "hunting" === lU && pU ? pU.santaHintDistrict : -1, WU = null !== (eU = null === OU || void 0 === OU ? void 0 : OU.santaMarketDistricts) && void 0 !== eU ? eU : nU, aU = "hunting" === lU && OU && pU ? function(UU, jU) {
        const {
          santaHintCircleX: eU,
          santaHintCircleZ: nU,
          santaHintCircleR: FU,
          santaHintContract: OU
        } = jU;
        if (null === eU || null === nU || FU <= 0) return null;
        const [pU, KU] = fU(UU, eU, nU), TU = 200 * FU / UU.santaMarketSize, wU = xj(pU), qU = Math.sqrt(Math.max(0, (TU / 2) ** 2 - (wU - pU) ** 2)), uU = xj(KU - qU >= 9 ? KU - qU : KU + qU);
        return {
          left: pU,
          top: KU,
          size: TU,
          contract: OU,
          badgeLeft: wU,
          badgeTop: uU
        }
      }(OU, pU) : null;
      return (0, QU.jsxs)(Kj.c, {
        level: 3,
        ref: FU.bindMap,
        className: KU()("SecretSantaMinimap", `State-${lU}`, {
          WithCircle: null !== aU
        }),
        children: [(0, QU.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, QU.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: WU.map(((UU, jU) => (0, QU.jsxs)("div", {
            className: KU()("SecretSantaDistrict", `District-${UU}`, {
              Target: jU === JU
            }),
            "data-district": jU,
            children: [(0, QU.jsx)(Kj.c, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, QU.jsx)(sU.c, {
                name: Wj(UU)
              })
            }), (0, QU.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: AU(`secretSantaHud:district_${UU}`)
            }), "greatTree" === UU && (0, QU.jsx)(sj, {
              on: wU
            })]
          }, UU)))
        }), JU >= 0 && (0, QU.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Mj(JU),
          children: [(0, QU.jsx)("div", {
            ref: FU.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, QU.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, TU)]
        }), qU.map((UU => (0, QU.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Mj(UU),
          "aria-label": AU("secretSantaHud:santaArea"),
          children: (0, QU.jsx)(Kj.c, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, QU.jsx)(sU.c, {
              name: Aj
            })
          })
        }, UU))), aU && (0, QU.jsxs)("div", {
          ref: FU.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, QU.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${aU.left}%`,
              top: `${aU.top}%`,
              width: `${aU.size}%`,
              height: `${aU.size}%`
            }
          }, aU.contract), (0, QU.jsx)(Kj.c, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${aU.badgeLeft}%`,
              top: `${aU.badgeTop}%`
            },
            children: (0, QU.jsx)(sU.c, {
              name: uj
            })
          }, `badge-${aU.contract}`)]
        }), (0, QU.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, QU.jsx)("div", {
            ref: FU.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, QU.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, QU.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, QU.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, QU.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === lU && (0, QU.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, QU.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, QU.jsx)(sU.c, {
              name: "snowflake"
            })
          }), (0, QU.jsx)("span", {
            className: "SmallTextBold",
            children: AU("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Mj(UU) {
      const [jU, eU] = tU(UU);
      return {
        left: `${jU}%`,
        top: `${eU}%`
      }
    }

    function xj(UU) {
      return Math.min(91, Math.max(9, UU))
    }

    function vj(UU) {
      let {
        bells: jU
      } = UU;
      return (0, QU.jsx)("div", {
        className: KU()("SecretSantaFrost", `Bells-${jU}`),
        "aria-hidden": "true",
        children: (0, QU.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Pj(UU) {
      let {
        bells: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)();
      return (0, QU.jsxs)("span", {
        className: KU()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${jU}`),
        children: [(0, QU.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, QU.jsx)(sU.c, {
            name: "bell"
          })
        }), " ", eU(2 === jU ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const dj = [],
      Ue = [aj, Qj, Ij, yj];

    function je(UU) {
      var jU, eU;
      let {
        controller: nU
      } = UU;
      const FU = (0, lU.i)(YU, nU.getView());
      return (0, QU.jsxs)(QU.Fragment, {
        children: [FU.shown && (0, QU.jsx)(vj, {
          bells: FU.bells
        }), (0, QU.jsx)("div", {
          ref: nU.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, QU.jsx)(wj, {
          controller: nU,
          naughtyEndsAt: FU.naughtyEndsAt
        }), FU.shown && (0, QU.jsxs)(QU.Fragment, {
          children: [(0, QU.jsx)(Ke, {
            controller: nU,
            status: FU.status,
            endsAt: FU.endsAt,
            bells: FU.bells,
            treeLitAt: FU.treeLitAt,
            rush: FU.rush,
            rushBannerAt: FU.rushBannerAt
          }), (0, QU.jsx)(ee, {
            controller: nU,
            market: FU.market,
            hint: FU.hint,
            pulse: FU.pulse,
            treeLightsOn: 0 !== FU.treeLitAt,
            rush: FU.rush,
            santaDistricts: null !== (jU = null === (eU = FU.status) || void 0 === eU ? void 0 : eU.santaStatusSantaDistricts) && void 0 !== jU ? jU : dj
          }), (0, QU.jsx)(Fj.g, {
            children: (0, QU.jsx)(Bj, {
              controller: nU,
              market: FU.market,
              hint: FU.hint,
              nextHintAt: FU.nextHintAt,
              pulse: FU.pulse,
              rush: FU.rush
            })
          })]
        })]
      })
    }

    function ee(UU) {
      let {
        controller: jU,
        market: eU,
        hint: nU,
        pulse: OU,
        treeLightsOn: pU,
        rush: TU,
        santaDistricts: wU
      } = UU;
      const {
        t: qU
      } = (0, uU.P)(), [AU, lU] = (0, FU.useState)(null);
      (0, MU.p)(AU, ne);
      const JU = TU ? wU : dj;
      return (0, QU.jsx)("div", {
        ref: lU,
        className: KU()("SecretSantaMapPanel", {
          WithLegendRoom: TU
        }),
        children: (0, QU.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, QU.jsx)(bj, {
            controller: jU,
            market: eU,
            hint: nU,
            pulse: OU,
            treeLightsOn: pU,
            santaDistricts: JU
          }), TU && (0, QU.jsxs)(Kj.c, {
            level: 3,
            surface: "hud",
            className: KU()("SecretSantaMapLegend", {
              Empty: 0 === JU.length
            }),
            children: [(0, QU.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, QU.jsx)(sU.c, {
                name: Aj
              })
            }), (0, QU.jsx)("span", {
              children: qU("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function ne(UU) {
      const jU = () => {
        const jU = UU.getBoundingClientRect();
        let eU = 0;
        for (const UU of pe()) UU.left < jU.right && UU.right > jU.left && (eU = Math.max(eU, UU.bottom));
        const nU = (0, MU.j)(jU.left, jU.right, eU);
        Fe(UU, "--ss-map-top", eU + 6), Fe(UU, "--ss-map-bottom", null === nU ? null : (0, MU.f)(UU) - nU + 6)
      };
      jU();
      const eU = Oe(jU);
      return {
        layout: jU,
        clear: () => {
          eU(), UU.style.removeProperty("--ss-map-top"), UU.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Fe(UU, jU, eU) {
      const nU = null === eU ? "" : `${Math.ceil(eU)}px`;
      UU.style.getPropertyValue(jU) !== nU && UU.style.setProperty(jU, nU)
    }

    function Oe(UU) {
      const jU = document.querySelector(`.${Oj.t}`),
        eU = new ResizeObserver(UU);
      for (const OU of [document.querySelector(`.${Oj.s}`), jU]) OU && eU.observe(OU);
      const nU = new MutationObserver(UU),
        FU = null === jU || void 0 === jU ? void 0 : jU.querySelector(".TopRightElementsRight");
      return FU && nU.observe(FU, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        eU.disconnect(), nU.disconnect()
      }
    }

    function pe() {
      const UU = `.${Oj.t}`,
        jU = document.querySelectorAll(`.${Oj.s}, ${UU} .TopRightIcon, ${UU} .CondensedSocialBarInner`);
      return Array.from(jU, (UU => UU.getBoundingClientRect())).filter((UU => UU.width > 0 && UU.height > 0))
    }
    const Ke = (0, FU.memo)((function(UU) {
      let {
        controller: jU,
        status: eU,
        endsAt: nU,
        bells: OU,
        treeLitAt: pU,
        rush: KU,
        rushBannerAt: TU
      } = UU;
      const {
        t: wU
      } = (0, uU.P)(), [qU, AU] = (0, FU.useState)(null);
      return function(UU) {
        (0, FU.useLayoutEffect)((() => {
          if (!UU) return;
          const jU = document.documentElement;
          let eU = 0,
            nU = window.innerWidth;
          const FU = () => {
              UU.style.removeProperty("top");
              const nU = pe(),
                FU = Array.from(UU.children).filter((UU => UU instanceof HTMLElement && !Ue.some((jU => UU.classList.contains(jU))))),
                OU = UU.getBoundingClientRect(),
                pU = UU => {
                  const jU = OU.left + UU.offsetLeft,
                    eU = OU.top + UU.offsetTop;
                  return {
                    left: jU,
                    right: jU + UU.offsetWidth,
                    top: eU,
                    bottom: eU + UU.offsetHeight
                  }
                },
                KU = FU.map(pU);
              let TU = 0;
              for (let UU = 0; UU < nU.length; UU++) {
                let UU = TU;
                for (const jU of KU)
                  for (const eU of nU) {
                    jU.left < eU.right + Oj.o && jU.right > eU.left - Oj.o && jU.top + TU < eU.bottom + 4 && jU.bottom + TU > eU.top && (UU = Math.max(UU, Math.ceil(eU.bottom + 4 - jU.top)))
                  }
                if (UU === TU) break;
                TU = UU
              }
              TU > 0 && (UU.style.top = `${UU.getBoundingClientRect().top+TU}px`);
              const wU = UU.querySelector(`:scope > .${yj}`),
                qU = Math.max(0, ...[...KU, ...wU ? [pU(wU)] : []].map((UU => UU.bottom - OU.top)));
              (0, pj.s)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (eU = Math.max(eU, Math.ceil(UU.getBoundingClientRect().top + qU)), jU.style.setProperty("--ss-top-bar-bottom", `${eU}px`))
            },
            OU = () => {
              window.innerWidth !== nU && (nU = window.innerWidth, eU = 0), FU()
            };
          FU();
          const pU = new ResizeObserver(FU);
          pU.observe(UU);
          const KU = Oe(FU),
            TU = new MutationObserver((UU => {
              UU.some((UU => {
                const jU = UU.target instanceof Element ? UU.target : UU.target.parentElement;
                return !(null !== jU && void 0 !== jU && jU.closest(".SecretSantaClock"))
              })) && FU()
            }));
          TU.observe(UU, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const wU = new MutationObserver((UU => {
              UU.some((UU => UU.target instanceof Element && UU.target.classList.contains("Chat"))) && FU()
            })),
            qU = document.querySelector(".TopLeftElements");
          return qU && wU.observe(qU, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", OU), () => {
            pU.disconnect(), KU(), TU.disconnect(), wU.disconnect(), window.removeEventListener("resize", OU), jU.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [UU])
      }(qU), (0, QU.jsxs)("div", {
        ref: AU,
        className: "SecretSantaTop",
        children: [(0, QU.jsxs)(Kj.c, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, QU.jsx)(Te, {
            endsAt: nU,
            rush: KU
          }), eU && (0, QU.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, QU.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, QU.jsx)(sU.c, {
                name: "star"
              }), " ", eU.santaStatusPoints]
            }, eU.santaStatusPoints), (0, QU.jsx)("span", {
              className: "SecretSantaRank",
              children: wU("secretSantaHud:rank", {
                rank: eU.santaStatusRank,
                players: eU.santaStatusPlayers
              })
            })]
          })]
        }), eU && (0, QU.jsx)(we, {
          status: eU,
          bells: OU,
          treeLitAt: pU
        }), (0, QU.jsx)(ij, {
          controller: jU
        }), (0, QU.jsx)(fj, {
          controller: jU
        }), (0, QU.jsx)(mj, {
          shownAt: TU
        }), (0, QU.jsx)(Gj, {
          controller: jU
        })]
      })
    }));

    function Te(UU) {
      let {
        endsAt: jU,
        rush: eU
      } = UU;
      const nU = (0, Tj.g)(jU);
      return 0 === jU ? (0, QU.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, QU.jsxs)("span", {
        className: KU()("SecretSantaClock", {
          Rush: eU,
          Urgent: nU <= 30
        }),
        children: [(0, QU.jsx)(sU.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, QU.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Tj.b)(nU)
        }, eU ? nU : void 0)]
      })
    }
    const we = (0, FU.memo)((function(UU) {
      let {
        status: jU,
        bells: eU,
        treeLitAt: nU
      } = UU;
      const {
        t: FU
      } = (0, uU.P)(), OU = Math.min(2, Math.max(0, jU.santaStatusHunters)), pU = jU.santaStatusScarf, KU = (0, QU.jsx)(Xj, {
        scarf: pU,
        hat: jU.santaStatusHat
      });
      let TU = (0, QU.jsx)("span", {
        children: oj(FU("secretSantaHud:youWearLook", {
          look: Dj
        }), KU)
      });
      if (jU.santaStatusKnown) {
        const UU = jU.santaStatusHatKnown ? oj(FU("secretSantaHud:spottedLook", {
          look: Dj
        }), KU) : oj(FU("secretSantaHud:spottedScarf", {
          scarf: Dj
        }), (0, QU.jsx)(Lj, {
          scarf: pU
        }));
        TU = (0, QU.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, QU.jsx)(sU.c, {
            name: "eye"
          }), " ", UU]
        })
      }
      let wU = null;
      return 0 !== nU ? wU = (0, QU.jsx)(kj, {
        litAt: nU,
        hunters: OU
      }) : 0 !== eU ? wU = (0, QU.jsx)(Pj, {
        bells: eU
      }) : OU > 0 && (wU = (0, QU.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, QU.jsx)(sU.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", FU(1 === OU ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, QU.jsxs)(Kj.c, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [wU, TU]
      }, OU)
    }));
    var qe = eU(4005);
    const ue = [226, 36, 52],
      Ae = [246, 250, 255],
      le = [168, 214, 255],
      Je = [24, 24, 28],
      We = [44, 44, 50],
      ae = [112, 112, 122],
      ze = [255, 112, 36];

    function fe(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [UU[0], UU[1], UU[2], eU],
        maxColor: [jU[0], jU[1], jU[2], eU]
      }, {
        timeFraction: 1,
        minColor: [UU[0], UU[1], UU[2], 0],
        maxColor: [jU[0], jU[1], jU[2], 0]
      }]
    }

    function te(UU, jU, eU) {
      let [nU, FU, OU] = UU;
      return {
        pos1: [nU - jU, FU, OU - jU],
        pos2: [nU + jU, FU + eU, OU + jU]
      }
    }

    function He(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eU = .45 * jU;
      return [{
        texture: "square_particle",
        ...te(UU, eU, 1.4 * jU),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * jU,
        maxSize: .34 * jU,
        manualEmitCount: Math.round(26 * jU),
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
        colorGradients: fe(We, ae, .95),
        hideDist: 48,
        blendMode: qe.h.Standard
      }, {
        texture: "square_particle",
        ...te(UU, .6 * eU, 1.2 * jU),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * jU),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Je[0], Je[1], Je[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Je[0], Je[1], Je[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: qe.h.Standard
      }, {
        texture: "glint",
        ...te(UU, .7 * eU, 1.2 * jU),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * jU),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: fe(ze, ue),
        hideDist: 48,
        blendMode: qe.h.Add
      }]
    }

    function De(UU, jU) {
      return {
        texture: "glint",
        ...te(UU, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: jU,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: fe(Ae, le),
        hideDist: 16,
        blendMode: qe.h.Add
      }
    }
    var Re = eU(113);
    const Le = "harp_pling",
      Se = "cloth1",
      ce = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Ne = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Xe = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      oe = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Ee = "keysJingle",
      Be = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      Ze = [.6, 1.35],
      re = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Ye(UU, jU) {
      return 1 === jU ? UU : {
        ...UU,
        manualEmitCount: Math.max(1, Math.round(UU.manualEmitCount * jU))
      }
    }
    class Ie {
      constructor(UU, jU) {
        this.api = UU, this.localPlayerId = jU, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Re.isMobile)() ? .6 : 1, UU.preloadSounds([Le, Ee, Se])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(UU) {
        const jU = this.hint;
        this.hint = UU, "none" !== UU.santaHintState && (jU && jU.santaHintContract === UU.santaHintContract ? null === jU.santaHintScarf && null !== UU.santaHintScarf ? this.play(Ne) : null === jU.santaHintHat && null !== UU.santaHintHat && this.play(Xe) : this.play(ce))
      }
      receiveStatus(UU) {
        (UU.santaStatusKnown && !this.spotted || UU.santaStatusHatKnown && !this.hatSpotted) && this.play(oe), this.spotted = UU.santaStatusKnown, this.hatSpotted = UU.santaStatusHatKnown;
        const jU = !0 === UU.santaStatusRush;
        if (jU !== this.rush) {
          if (this.rush = jU, jU) {
            const [UU, jU] = Ze;
            this.api.playSound(this.localPlayerId, Ee, UU, jU), this.play(re)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Se, .5, 1.2)
      }
      setBells(UU) {
        this.bells = UU;
        const jU = Be[UU],
          [eU, nU] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((UU, FU) => {
          var OU;
          const [pU, KU] = null !== (OU = jU[FU]) && void 0 !== OU ? OU : [0, 1], TU = Math.min(1, pU * eU), wU = KU * nU;
          var qU;
          (0 === TU && UU.target > 0 && UU.sound && this.stopLater(UU), UU.target = TU, TU > 0 && wU !== UU.rate) && (UU.rate = wU, null === (qU = UU.sound) || void 0 === qU || qU.rate(wU))
        }))
      }
      receiveFx(UU) {
        let {
          santaFxKind: jU,
          santaFxAt: eU
        } = UU;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === jU) eU && this.burst(He(eU));
          else if ("toTunnel" === jU) this.later(300, (() => {
          const [UU, jU, eU] = this.ahead();
          this.burst([De([UU, jU - 1, eU], 36)])
        }));
        else {
          const [UU, jU, eU] = this.ahead();
          this.burst(He([UU, jU - .6, eU], .8))
        }
      }
      frame(UU) {
        const {
          cameraPosition: jU,
          cameraDirection: eU
        } = UU;
        this.camera[0] = jU[0], this.camera[1] = jU[1], this.camera[2] = jU[2], this.look[0] = eU[0], this.look[1] = eU[1], this.look[2] = eU[2];
        const nU = performance.now(),
          FU = Math.min(.1, (nU - (this.lastFrameAt || nU)) / 1e3);
        this.lastFrameAt = nU;
        for (const pU of this.layers) {
          if (0 === pU.volume && 0 === pU.target && !pU.sound) continue;
          pU.target > 0 && !pU.sound && (pU.sound = this.api.playSound(this.localPlayerId, Ee, 0, pU.rate, void 0, !0));
          const UU = (pU.target > pU.volume ? 3 : 1.2) * FU;
          var OU;
          if (pU.volume = pU.target > pU.volume ? Math.min(pU.target, pU.volume + UU) : Math.max(pU.target, pU.volume - UU), pU.volume <= 0 && 0 === pU.target) this.silence(pU);
          else null === (OU = pU.sound) || void 0 === OU || OU.setRelativeVolume(pU.volume)
        }
      }
      dispose() {
        for (const UU of this.timers) window.clearTimeout(UU);
        this.timers.clear();
        for (const UU of this.layers) UU.target = 0, this.silence(UU)
      }
      silence(UU) {
        var jU;
        null === (jU = UU.sound) || void 0 === jU || jU.stop(), UU.sound = null, UU.volume = 0
      }
      stopLater(UU) {
        const jU = UU.sound,
          eU = window.setTimeout((() => {
            this.timers.delete(eU), UU.sound === jU && 0 === UU.target && this.silence(UU)
          }), UU.volume / 1.2 * 1e3 + 150);
        this.timers.add(eU)
      }
      ahead() {
        const [UU, jU, eU] = this.camera, [nU, FU, OU] = this.look;
        return [UU + 1.8 * nU, jU + 1.8 * FU - .35, eU + 1.8 * OU]
      }
      later(UU, jU) {
        const eU = window.setTimeout((() => {
          this.timers.delete(eU), jU()
        }), UU);
        this.timers.add(eU)
      }
      play(UU) {
        for (const [jU, eU, nU] of UU) 0 === jU ? this.api.playSound(this.localPlayerId, Le, eU, nU) : this.later(jU, (() => {
          this.api.playSound(this.localPlayerId, Le, eU, nU)
        }))
      }
      burst(UU) {
        for (const jU of UU) this.api.playParticleEffect(Ye(jU, this.particleShare))
      }
    }
    class Ge {
      constructor(UU) {
        this.api = UU, this.wait = null
      }
      Gu(UU) {
        const jU = performance.now();
        this.wait = {
          min: UU.santaFlyoverMin,
          max: UU.santaFlyoverMax,
          start: UU.santaFlyoverStart,
          until: jU + UU.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: jU
        }
      }
      frame(UU) {
        const jU = this.wait;
        if (!jU) return;
        const eU = performance.now(),
          nU = eU - jU.lastFrameAt;
        jU.lastFrameAt = eU, eU > jU.until ? this.wait = null : null !== jU.loadedAt ? (jU.settledFrames = nU <= 60 ? jU.settledFrames + 1 : 0, jU.settledFrames >= 6 && eU - jU.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : UU && this.isLoaded(jU, UU) && (jU.loadedAt = eU)
      }
      isLoaded(UU, jU) {
        let {
          min: eU,
          max: nU,
          start: FU
        } = UU;
        if (jU[0] < eU[0] || jU[0] > nU[0] || jU[2] < eU[2] || jU[2] > nU[2]) return !1;
        const OU = dU.g.ou,
          pU = UU => UU.map((UU => Math.floor(UU / OU))),
          KU = [pU(jU), pU(FU)],
          [TU, wU] = [pU(eU), pU(nU)];
        for (let qU = TU[0]; qU <= wU[0]; qU++)
          for (let UU = TU[1]; UU <= wU[1]; UU++)
            for (let jU = TU[2]; jU <= wU[2]; jU++) {
              if (KU.some((eU => {
                  let [nU, FU, OU] = eU;
                  return (qU - nU) ** 2 + (UU - FU) ** 2 + (jU - OU) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(qU * OU, UU * OU, jU * OU)) return !1
            }
        return !0
      }
    }
    var he = eU(1679);
    class Ve {
      constructor(UU) {
        this.api = UU, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Hu()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Hu()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Hu()
      }
      resend() {
        this.sent = null, this.Hu()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Hu() {
        var UU, jU, eU;
        const nU = (0, he._)().gameRender(),
          FU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.backing) && void 0 !== UU ? UU : null === nU || void 0 === nU ? void 0 : nU.canvas,
          OU = null !== (jU = null === FU || void 0 === FU ? void 0 : FU.width) && void 0 !== jU ? jU : 0,
          pU = null !== (eU = null === FU || void 0 === FU ? void 0 : FU.height) && void 0 !== eU ? eU : 0;
        if (OU <= 0 || pU <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const KU = window.innerWidth / window.innerHeight,
          TU = function(UU, jU) {
            const eU = Math.max(UU, jU);
            return eU < 1400 ? Math.pow(1400 / eU, .45) : 1
          }(OU, pU),
          wU = this.sent;
        if (wU && Math.abs(KU / wU.aspect - 1) < .02 && Math.abs(TU / wU.tagScale - 1) < .02) return;
        this.sent = {
          aspect: KU,
          tagScale: TU
        };
        const qU = {
          santaViewAspect: KU,
          santaTagScale: TU
        };
        this.api.sendMessageToServer("secretSantaView", qU)
      }
    }
    var ye = eU(66919),
      ie = eU(66922),
      ge = eU(42298);
    const Qe = [{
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
      Ce = (0, FU.memo)((function() {
        const {
          t: UU
        } = (0, uU.P)();
        return (0, QU.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Qe.map((jU => {
            let {
              icon: eU,
              title: nU,
              line: FU,
              points: OU
            } = jU;
            return (0, QU.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, QU.jsx)(Kj.c, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, QU.jsx)(sU.c, {
                  name: eU
                })
              }), (0, QU.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, QU.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: UU(nU)
                }), (0, QU.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: UU(FU, {
                    points: OU
                  })
                })]
              })]
            }, nU)
          })), (0, QU.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, QU.jsx)(sU.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, QU.jsx)("span", {
              children: UU("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      me = "secretSantaIntroShown";
    class ke {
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
        const jU = performance.now(),
          eU = this.snowAlpha(jU);
        if ("off" === this.stage) {
          if (!(eU >= 1 && (!UU || jU < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", jU)
        }
        const nU = Math.min(1, (jU - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (eU >= 1) return void this.draw(nU);
          if (!(jU < this.armedUntil)) return eU > 0 ? void this.draw(nU * eU) : (this.setStage("off", jU), void this.draw(0));
          this.armedUntil = 0, this.startIntro(jU, nU)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(jU)), this.snowCleared ||= eU <= 0, !(jU >= this.introUntil || this.snowCleared && eU > 0)) return void this.draw(nU);
          this.fadeOut(jU, this.drawn)
        }
        const FU = this.outFrom * (1 - (jU - this.stageAt) / 200);
        FU <= 0 && this.setStage("off", jU), this.draw(Math.max(0, FU))
      }
      closable(UU) {
        return "intro" === this.stage && UU - this.stageAt >= 1e3
      }
      setStage(UU, jU) {
        this.stage = UU, this.stageAt = jU, this.drawClosable(!1)
      }
      startIntro(UU, jU) {
        const eU = this.introCount();
        qU.g.setItem(me, eU + 1), this.introUntil = UU + (eU < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", UU), this.stageAt = UU - 300 * jU
      }
      fadeOut(UU, jU) {
        this.outFrom = Math.max(0, jU), this.setStage("out", UU)
      }
      introCount() {
        var UU;
        return null !== (UU = qU.g.getItem(me)) && void 0 !== UU ? UU : 0
      }
      snowAlpha(UU) {
        var jU, eU, nU, FU;
        (null === (jU = this.fade) || void 0 === jU || !jU.isConnected) && UU - this.fadeLookedAt >= 250 && (this.fadeLookedAt = UU, this.fade = document.querySelector(`[${ge.e}]`));
        const OU = null === (eU = this.fade) || void 0 === eU ? void 0 : eU.style;
        if (!OU || "none" === OU.display) return 0;
        const pU = null !== (nU = null === (FU = OU.backgroundColor.match(/\d+/g)) || void 0 === FU ? void 0 : FU.slice(0, 3).map(Number)) && void 0 !== nU ? nU : [];
        return 3 === pU.length && pU.every((UU => UU >= 200)) && Number(OU.opacity) || 0
      }
      draw(UU) {
        const jU = Math.round(100 * UU) / 100;
        this.element && jU !== this.drawn && (this.drawn = jU, this.element.style.opacity = String(jU), this.element.style.display = jU > 0 ? "flex" : "none")
      }
      drawClosable(UU) {
        this.element && UU !== this.drawnClosable && (this.drawnClosable = UU, this.element.classList.toggle("Closable", UU))
      }
    }
    const se = (0, FU.memo)((function(UU) {
        let {
          controller: jU
        } = UU;
        const {
          t: eU
        } = (0, uU.P)(), {
          isTouchScreen: nU
        } = (0, TU.p)(["isTouchScreen"]), OU = (0, wU.v)();
        return (0, FU.useEffect)((() => {
          const UU = () => {
            jU.close()
          };
          return window.addEventListener("pointerdown", UU, !0), () => {
            window.removeEventListener("pointerdown", UU, !0)
          }
        }), [jU]), (0, QU.jsx)("div", {
          ref: jU.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, QU.jsxs)(Kj.c, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, QU.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, QU.jsx)(sU.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), eU("secretSantaHud:titleName")]
            }), (0, QU.jsx)(Ce, {}), !OU && (0, QU.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, QU.jsx)(sU.c, {
                name: nU ? "hand-back-point-up" : "computer-mouse"
              }), eU(nU ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      be = "SecretSantaMode";

    function Me(UU) {
      document.body.classList.toggle("SecretSantaPodium", UU)
    }
    const xe = function(UU, jU, eU, nU) {
      let {
        localPlayerId: pU
      } = nU;
      const KU = new iU((() => {
          var UU;
          null === (UU = AU) || void 0 === UU || UU.wrapStarted()
        })),
        TU = new ke,
        wU = [0, 0, 0];
      let qU = null,
        uU = null,
        AU = null,
        lU = null,
        JU = null,
        WU = null,
        aU = null,
        zU = null;
      const fU = UU => {
          qU && null !== UU && UU !== pU && !zU && (zU = {
            target: UU,
            at: performance.now(),
            first: null
          })
        },
        tU = (UU, jU) => {
          zU = null, KU.pressGift(UU.at, jU)
        },
        HU = (UU, jU, eU) => {
          const nU = [0, 0, 0];
          eU && UU.readDrawnPosition(jU.target, nU) ? jU.first ? tU(jU, function(UU, jU, eU, nU) {
            const FU = eU[0] - UU[0],
              OU = eU[1] - UU[1],
              pU = eU[2] - UU[2],
              KU = Math.hypot(FU, OU, pU);
            return 0 === KU || nU <= 0 ? {
              distance: KU,
              awaySpeed: 0
            } : {
              distance: KU,
              awaySpeed: (FU * (eU[0] - jU[0]) + OU * (eU[1] - jU[1]) + pU * (eU[2] - jU[2])) / KU / nU
            }
          }(eU, jU.first.pos, nU, (performance.now() - jU.first.at) / 1e3)) : jU.first = {
            pos: nU,
            at: performance.now()
          } : tU(jU, null)
        };
      return {
        onCreate: UU => {
          qU = UU, document.body.classList.add(be), AU = new Ie(UU, pU), lU = new ye.b(UU, ie.e), JU = new Ge(UU), WU = new Ve(UU);
          const jU = new nj(UU, (jU => {
            const eU = {
              santaGiveTarget: jU
            };
            UU.sendMessageToServer("secretSantaGive", eU), fU(jU)
          }));
          aU = jU, uU = (0, OU.K)((0, FU.createElement)(FU.Fragment, null, (0, FU.createElement)(je, {
            controller: KU
          }), (0, FU.createElement)(vU, {
            controller: KU,
            aim: jU
          }), (0, FU.createElement)(mU, {
            controller: KU
          }), (0, FU.createElement)(se, {
            controller: TU
          })))
        },
        onClose: () => {
          var UU, jU, eU, nU, FU;
          document.body.classList.remove(be), Me(!1), null === (UU = uU) || void 0 === UU || UU(), uU = null, KU.dispose(), null === (jU = AU) || void 0 === jU || jU.dispose(), AU = null, null === (eU = lU) || void 0 === eU || eU.dispose(), lU = null, JU = null, null === (nU = WU) || void 0 === nU || nU.dispose(), WU = null, null === (FU = aU) || void 0 === FU || FU.dispose(), aU = null, qU = null
        },
        onPlayerAltAction: (UU, jU, eU, nU, FU, OU) => {
          fU(OU)
        },
        onPlayerAttackEntity: (UU, jU) => {
          fU(jU)
        },
        onAfterRender: (UU, jU) => {
          var eU, nU, FU, OU, uU;
          const WU = null !== (eU = qU) && void 0 !== eU && eU.readDrawnPosition(pU, wU) ? wU : null;
          zU && qU && HU(qU, zU, WU), null === (nU = aU) || void 0 === nU || nU.frame(jU, WU, KU.getView().naughtyEndsAt > performance.now()), KU.frame(jU.cameraHeading, WU), null === (FU = AU) || void 0 === FU || FU.frame(jU), null === (OU = lU) || void 0 === OU || OU.onAfterRender(jU.cameraPosition), null === (uU = JU) || void 0 === uU || uU.frame(WU), TU.frame(KU.getView().shown)
        },
        onReceivedMessageFromServer: (UU, jU) => {
          var eU;
          if ("secretSantaHint" === UU) KU.receiveHint(jU), null === (eU = AU) || void 0 === eU || eU.receiveHint(jU);
          else if ("secretSantaStatus" === UU) {
            var nU;
            KU.receiveStatus(jU), null === (nU = AU) || void 0 === nU || nU.receiveStatus(jU)
          } else if ("secretSantaWrap" === UU) {
            zU && tU(zU, null);
            const {
              santaWrapMs: UU,
              santaWrapDone: eU
            } = jU;
            KU.receiveWrap(UU, eU)
          } else if ("secretSantaMarket" === UU) {
            var FU;
            null === (FU = AU) || void 0 === FU || FU.reset(), KU.receiveMarket(jU)
          } else if ("secretSantaBells" === UU) {
            var OU;
            const {
              santaBellsLevel: UU
            } = jU;
            KU.receiveBells(UU), null === (OU = AU) || void 0 === OU || OU.setBells(UU)
          } else if ("secretSantaFx" === UU) {
            var pU;
            const UU = jU;
            "toTunnel" === UU.santaFxKind && KU.snowBlink(), null === (pU = AU) || void 0 === pU || pU.receiveFx(UU)
          } else if ("secretSantaTip" === UU) KU.tips.Gu(jU.santaTipMoment);
          else if ("secretSantaFlyover" === UU) {
            var wU, uU;
            if (null === (wU = JU) || void 0 === wU || wU.Gu(jU), TU.receiveFlyover(jU.santaFlyoverWaitMs), TU.isFirstMatches()) null === (uU = qU) || void 0 === uU || uU.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === UU) {
            const {
              santaPodiumShown: UU
            } = jU;
            var lU;
            if (Me(UU), !UU) null === (lU = WU) || void 0 === lU || lU.resend()
          }
        }
      }
    }
  },
  67076: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      e: () => FU
    });
    var nU = eU(474);
    const FU = (0, nU.Ab)([0, 0, -1]),
      OU = [{
        name: "S",
        bearing: (0, nU.Ab)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, nU.Ab)([-1, 0, 0])
      }, {
        name: "N",
        bearing: FU
      }, {
        name: "W",
        bearing: (0, nU.Ab)([1, 0, 0])
      }]
  },
  67083: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    var nU = eU(67076);

    function FU(UU, jU, eU) {
      return [100 * (eU.mapMaxX - UU) / (eU.mapMaxX - eU.mapMinX), 100 * (jU - eU.mapMinZ) / (eU.mapMaxZ - eU.mapMinZ)]
    }

    function OU(UU, jU, eU, OU) {
      const [pU, KU] = FU(UU, jU, OU), TU = nU.e - eU;
      return {
        rotation: TU,
        transform: `rotate(${TU}rad) translate(-${pU}%, -${KU}%)`
      }
    }
  },
  66381: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      g: () => OU
    });
    const nU = 1 / .6,
      FU = {
        kind: "smokePuff"
      };
    class OU {
      constructor(UU, jU, eU) {
        this.style = UU, this.capacity = jU, this.half = eU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, jU, eU) {
        var nU;
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eU === this.lastFrame) return !1;
        if (this.lastFrame = eU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const OU = null !== (nU = this.particles) && void 0 !== nU ? nU : this.make(UU, jU, eU);
        return OU && (OU.moveTo(jU, this.half), OU.emit(FU)), !0
      }
      make(UU, jU, eU) {
        if (eU - this.failedFrame < this.retryFrames && eU >= this.failedFrame) return null;
        const OU = UU.createParticles(function(UU, jU) {
          var eU;
          const [
            [OU, pU, KU],
            [TU, wU, qU]
          ] = UU.colours, [uU, AU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, lU = {
            minColor: [OU, pU, KU, uU],
            maxColor: [TU, wU, qU, AU]
          }, JU = [{
            timeFraction: 0,
            ...lU
          }];
          return UU.hold && JU.push({
            timeFraction: UU.hold,
            ...lU
          }), JU.push({
            timeFraction: 1,
            minColor: [OU, pU, KU, 0],
            maxColor: [TU, wU, qU, 0]
          }), {
            texture: null !== (eU = UU.texture) && void 0 !== eU ? eU : UU.soft ? FU : "square_particle",
            capacity: jU,
            minLifeTime: UU.life[0] / nU,
            maxLifeTime: UU.life[1] / nU,
            minEmitPower: UU.power[0] * nU,
            maxEmitPower: UU.power[1] * nU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * nU * nU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: JU,
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: jU,
          half: this.half
        });
        return OU.isLive() ? (this.retryFrames = 0, this.particles = OU, OU) : (OU.dispose(), this.failedFrame = eU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66919: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(113);
    class FU {
      constructor(UU, jU) {
        this.api = UU, this.style = jU, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, nU.isMobile)() ? jU.touch : jU.desktop;
        const {
          half: eU,
          low: FU,
          high: OU
        } = jU.box;
        this.boxHalfExtents = [eU, (OU - FU) / 2, eU]
      }
      onAfterRender(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eU = performance.now(),
          nU = 0 === this.lastMs ? 0 : Math.min(eU - this.lastMs, 250) / 1e3;
        this.lastMs = eU;
        const {
          half: FU,
          low: OU,
          high: pU
        } = this.style.box, KU = Math.hypot(UU[0] - this.last[0], UU[1] - this.last[1], UU[2] - this.last[2]) > FU;
        if (this.last[0] = UU[0], this.last[1] = UU[1], this.last[2] = UU[2], KU && this.dispose(), (KU || eU >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = eU + 250, this.roofed = this.hasRoof(UU)), !this.api.particlesEnabled()) return void this.dispose();
        const TU = this.tier.perS * jU;
        if (this.roofed || TU <= 0) return void(this.budget = 0);
        const wU = this.at;
        let qU;
        wU[0] = UU[0], wU[1] = UU[1] + (OU + pU) / 2, wU[2] = UU[2], this.system ? (this.budget = Math.min(this.budget + TU * nU, TU / 4), qU = Math.floor(this.budget), this.budget -= qU) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: wU,
          half: this.boxHalfExtents
        }), qU = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), qU > 0 && (this.system.moveTo(wU, this.boxHalfExtents), this.system.emit(qU))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      hasRoof(UU) {
        let [jU, eU, nU] = UU;
        const FU = Math.floor(jU),
          OU = Math.floor(nU);
        let pU = 0;
        for (let KU = Math.floor(eU) + 1; KU <= Math.floor(eU) + this.style.box.high; KU++)
          if (pU = this.api.isSolidToPlayerBlockId(this.api.getBlockId(FU, KU, OU)) ? pU + 1 : 0, pU >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66922: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      e: () => TU
    });
    var nU = eU(4005),
      FU = eU(66381);

    function OU(UU, jU, eU, nU) {
      let [FU, OU, pU] = UU;
      return [{
        timeFraction: 0,
        minColor: [FU, OU, pU, 0]
      }, {
        timeFraction: eU,
        minColor: [FU, OU, pU, jU]
      }, {
        timeFraction: nU,
        minColor: [FU, OU, pU, jU]
      }, {
        timeFraction: 1,
        minColor: [FU, OU, pU, 0]
      }]
    }
    const pU = [8, 12],
      KU = .3,
      TU = {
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
          minLifeTime: pU[0] / FU.c,
          maxLifeTime: pU[1] / FU.c,
          minEmitPower: 1.1 * FU.c * .8,
          maxEmitPower: 1.1 * FU.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KU, -1, KU],
          colorGradients: OU([245, 250, 255], .9, .12, .85),
          blendMode: nU.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      wU = [.9, 1.2],
      qU = [.04, .1],
      uU = {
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
          minLifeTime: wU[0] / FU.c,
          maxLifeTime: wU[1] / FU.c,
          minEmitPower: 14 * FU.c * .9,
          maxEmitPower: 14 * FU.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [qU[0], -1, qU[0]],
          dir2: [qU[1], -1, qU[1]],
          colorGradients: OU([190, 210, 235], .6, .08, .9),
          blendMode: nU.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);