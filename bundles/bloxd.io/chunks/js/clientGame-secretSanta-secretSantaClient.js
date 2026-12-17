export const id = 31;
export const ids = [31];
export const modules = {
  38945: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(6977),
      SO = MO(6963);

    function HO(OO) {
      let {
        children: DO,
        showing: MO,
        globallyUniqueKey: HO,
        alwaysMountChildren: IO = !1,
        doGameplayStartStopOnShow: uO = !0,
        keepsMovement: kO = !1
      } = OO;
      return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
    }
  },
  12715: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      d: () => kO,
      e: () => uO
    });
    MO(18);
    var TO = MO(2593),
      SO = MO(1873),
      HO = MO(1856);
    const IO = OO => {
        var DO, MO;
        return (0, HO.m)() && null !== (DO = null === (MO = (0, SO.d)()) || void 0 === MO ? void 0 : MO.getGlyphForNoaAction(OO)) && void 0 !== DO ? DO : null
      },
      uO = "controllerGlyph:",
      kO = OO => OO.startsWith(uO);
    HO.d, TO.h, TO.d
  },
  12540: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;
    const SO = function(OO) {
        const DO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return TO = DO, () => {
          TO === DO && (TO = null)
        }
      },
      HO = () => {
        var OO;
        return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
      }
  },
  67054: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => VM
    });
    const TO = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var SO = MO(63),
      HO = MO(4260),
      IO = MO(1348),
      uO = MO.n(IO),
      kO = MO(13),
      aO = MO(1856),
      QO = MO(27),
      LO = MO(1489),
      gO = MO(41851),
      zO = MO(1926),
      EO = MO(18);
    var PO = MO(67061),
      xO = MO(67066);
    const XO = 2 * Math.PI * 17;

    function pO(OO, DO, MO) {
      const {
        santaMarketMinX: TO,
        santaMarketMinZ: SO,
        santaMarketSize: HO
      } = OO;
      return (0, xO.d)(DO, MO, {
        mapMinX: TO,
        mapMaxX: TO + HO,
        mapMinZ: SO,
        mapMaxZ: SO + HO
      })
    }

    function wO(OO) {
      const DO = 100 / 3;
      return [OO % 3 * DO, Math.floor(OO / 3) * DO]
    }

    function CO(OO, DO, MO) {
      return function(OO, DO, MO, TO, SO) {
        const HO = MO / 3,
          IO = OO => Math.min(2, Math.max(0, Math.floor(OO / HO)));
        return 3 * IO(SO - DO) + 2 - IO(TO - OO)
      }(OO.santaMarketMinX, OO.santaMarketMinZ, OO.santaMarketSize, DO, MO)
    }
    const ZO = "secretSantaDistrictEntered",
      KO = "data-here";
    class UO {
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
      update(OO, DO, MO, TO, SO) {
        const HO = performance.now(),
          IO = 100 / OO.santaMarketSize,
          uO = 4 + .008 * Math.min(1e3, HO - this.lastAt),
          kO = Math.hypot(DO - this.lastLeft, MO - this.lastTop) > uO * IO;
        this.lastLeft = DO, this.lastTop = MO, this.lastAt = HO;
        const aO = kO ? -1 : this.here,
          QO = function(OO, DO, MO, TO, SO) {
            if (OO >= 0) {
              const DO = 100 / 3,
                [HO, IO] = wO(OO);
              if (MO >= HO - SO && MO <= HO + DO + SO && TO >= IO - SO && TO <= IO + DO + SO) return OO
            }
            return DO
          }(aO, TO, DO, MO, 1.5 * IO);
        if (QO !== this.here) {
          var LO, gO, zO;
          this.here = QO;
          const DO = OO.santaMarketDistricts[QO];
          aO >= 0 && HO - (null !== (LO = this.bannerAt[QO]) && void 0 !== LO ? LO : -1 / 0) >= 8e3 ? (this.bannerAt[QO] = HO, this.bannerSeq++, this.setBanner({
            key: DO,
            seq: this.bannerSeq,
            at: HO
          })) : (null !== (gO = null === (zO = this.getBanner()) || void 0 === zO ? void 0 : zO.key) && void 0 !== gO ? gO : DO) !== DO && this.setBanner(null)
        }
        var EO, PO;
        this.here !== this.drawnHere && (null === (EO = this.drawnCell) || void 0 === EO || EO.removeAttribute(KO), this.drawnCell = SO.querySelector(`[data-district="${this.here}"]`), null === (PO = this.drawnCell) || void 0 === PO || PO.setAttribute(KO, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(OO) {
        null === OO && null === this.banner || (this.banner = OO, EO.k.kL(ZO, OO))
      }
    }

    function sO(OO, DO) {
      if (!OO || "none" === OO.santaHintState || null === OO.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === OO.santaHintState) return {
        kind: "lost"
      };
      var MO;
      if (null !== OO.santaHintScarf) return {
        kind: "look",
        scarf: OO.santaHintScarf,
        hat: null !== (MO = OO.santaHintHat) && void 0 !== MO ? MO : null
      };
      const TO = null === DO || void 0 === DO ? void 0 : DO.santaMarketDistricts[OO.santaHintDistrict];
      return TO ? {
        kind: "district",
        district: TO
      } : {
        kind: "hunting"
      }
    }
    const AO = {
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
      RO = ["blend", "clues", "bells", "tree", "coal"],
      jO = "secretSantaGiftedTipNext";
    const eO = "secretSantaTipChanged";
    class yO {
      constructor() {
        this.shown = null, this.count = 0, this.LM = null, this.hideTimer = null
      }
      iL(OO) {
        this.clearTimers(), this.LM = setTimeout((() => {
          var DO;
          this.LM = null;
          const {
            tip: MO,
            next: TO
          } = function(OO, DO) {
            if ("caught" === OO || "coaled" === OO) return {
              tip: OO,
              next: DO
            };
            const MO = DO % RO.length;
            return {
              tip: RO[MO],
              next: MO + 1
            }
          }(OO, null !== (DO = QO.g.getItem(jO)) && void 0 !== DO ? DO : 0);
          "gifted" === OO && QO.g.setItem(jO, TO), this.showNow({
            tip: MO,
            id: ++this.count
          })
        }), 700)
      }
      show(OO) {
        this.clearTimers(), this.showNow({
          tip: OO,
          id: ++this.count
        })
      }
      showNaughty(OO, DO) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: sO(OO, DO)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(OO) {
        this.set(OO), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(OO) {
        OO !== this.shown && (this.shown = OO, EO.k.kL(eO, OO))
      }
      clearTimers() {
        this.LM && (clearTimeout(this.LM), this.LM = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class iO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = OO, this.minSpanMs = DO, this.element = null, this.animation = null
      }
      bind(OO, DO, MO) {
        this.element = OO, this.run(DO, MO)
      }
      run(OO) {
        var DO;
        let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (DO = this.animation) || void 0 === DO || DO.cancel(), this.animation = null, !this.element || null === OO) return;
        const TO = Math.max(1, MO, this.minSpanMs),
          SO = TO - MO,
          HO = OO => Math.max(0, Math.min(1, OO / TO));
        this.animation = this.element.animate([this.at(HO(Math.max(0, OO) + SO)), this.at(HO(SO))], {
          duration: Math.max(1, OO),
          fill: "forwards"
        })
      }
    }

    function YO() {
      return new iO((OO => ({
        opacity: .5 + .5 * OO
      })), 5e3)
    }
    class WO {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(OO, DO, MO) {
        var TO, SO;
        this.forgetOldRoundTrips(OO);
        const HO = OO - this.lastPressAt;
        if (this.lastPressAt = OO, HO < this.quietMs() || this.awaitingTimedOut(OO) || "idle" !== this.state || MO || OO < this.cooldownUntil || null === DO) return 0;
        const IO = Math.max(0, DO.awaySpeed) * ((null !== (TO = this.averageRoundTrip) && void 0 !== TO ? TO : 300) / 1e3);
        return DO.distance + IO > 5 ? 0 : (this.state = "predicted", this.predictedAt = OO, 500 + (null !== (SO = this.averageRoundTrip) && void 0 !== SO ? SO : 0))
      }
      iL(OO, DO, MO) {
        const TO = DO > 0 || !MO,
          SO = "predicted" === this.state;
        return MO && (this.cooldownUntil = OO + 1e3), TO && SO ? this.learnRoundTrip(OO, OO - this.predictedAt) : TO && this.awaitingTimedOut(OO) && (this.timedOutPressAt = null), DO > 0 ? (this.state = "confirmed", SO ? null : {
          kind: "start",
          ms: DO
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: MO
        })
      }
      expired(OO) {
        var DO;
        return !("predicted" !== this.state || OO - this.predictedAt < 1200 + (null !== (DO = this.averageRoundTrip) && void 0 !== DO ? DO : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(OO, OO - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var OO;
        const DO = this.recentRoundTrips.reduce(((OO, DO) => {
          let {
            ms: MO
          } = DO;
          return Math.max(OO, MO)
        }), null !== (OO = this.averageRoundTrip) && void 0 !== OO ? OO : 0);
        return Math.max(300, DO > 0 ? 1.5 * DO + 300 : 1e3)
      }
      awaitingTimedOut(OO) {
        return null !== this.timedOutPressAt && OO - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(OO) {
        for (; this.recentRoundTrips.length > 0 && OO - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(OO, DO) {
        const MO = Math.min(2e3, Math.max(0, DO));
        this.averageRoundTrip = null === this.averageRoundTrip ? MO : this.averageRoundTrip + .3 * (MO - this.averageRoundTrip), this.recentRoundTrips.push({
          at: OO,
          ms: MO
        })
      }
    }
    const fO = "secretSantaHudChanged",
      NO = "SecretSantaHudShown",
      lO = "SecretSantaMatchOrFinish",
      dO = "SecretSantaNaughtyLock",
      qO = ["Wrapping", "Naughty", "Cancelled"],
      hO = {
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
    class rO {
      constructor(OO) {
        this.onWrapStart = OO, this.view = hO, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new iO((OO => ({
          strokeDashoffset: 1 - OO
        }))), this.targetGlow = YO(), this.circleFade = YO(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new WO, this.district = new UO, this.tips = new yO, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = OO => {
          this.map = OO, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = OO => {
          this.arrow = OO, this.drawnArrow = ""
        }, this.bindCountdown = OO => {
          this.countdown.bind(OO, this.hintMsLeft())
        }, this.bindTargetGlow = OO => {
          this.targetGlow.bind(OO, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = OO => {
          this.circleFade.bind(OO, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = OO => {
          var DO;
          this.stopRing(), this.ring = OO, this.ringFill = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".SecretSantaRingFill")) && void 0 !== DO ? DO : null;
          const MO = this.view.naughtyEndsAt - performance.now();
          OO && MO > 0 && this.runRing("Naughty", MO)
        }, this.bindFlash = OO => {
          var DO;
          null === (DO = this.flashAnimation) || void 0 === DO || DO.cancel(), this.flashAnimation = null, this.flash = OO
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(OO) {
        this.district.reset(), this.tips.clear(), this.kL({
          ...this.view,
          market: OO,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(OO) {
        OO !== this.view.bells && this.kL({
          ...this.view,
          bells: OO
        })
      }
      receiveHint(OO) {
        const DO = this.view.hint,
          MO = cO(this.view.nextHintAt, performance.now() + OO.santaHintNextInMs, 1e3),
          TO = MO > this.view.nextHintAt,
          SO = !DO || DO.santaHintContract !== OO.santaHintContract || DO.santaHintDistrict !== OO.santaHintDistrict || DO.santaHintCircleX !== OO.santaHintCircleX || DO.santaHintCircleZ !== OO.santaHintCircleZ,
          HO = "hunting" === OO.santaHintState && (TO || SO) ? this.view.pulse + 1 : this.view.pulse;
        HO !== this.view.pulse && (this.targetFreshAt = performance.now()), this.kL({
          ...this.view,
          hint: OO,
          nextHintAt: MO,
          pulse: HO
        }), this.restartCountdown()
      }
      receiveStatus(OO) {
        var DO, MO;
        const TO = performance.now(),
          SO = cO(this.view.endsAt, TO + OO.santaStatusMsLeft),
          HO = OO.santaStatusNaughtyMs > 0 ? cO(this.view.naughtyEndsAt, TO + OO.santaStatusNaughtyMs) : 0,
          IO = 0 !== HO && 0 === this.view.naughtyEndsAt,
          uO = null !== (DO = OO.santaStatusTreeLitInMs) && void 0 !== DO ? DO : null,
          kO = null === uO ? 0 : cO(this.view.treeLitAt, TO + uO),
          aO = !0 === OO.santaStatusRush,
          QO = aO && 0 === this.view.rushBannerAt ? TO : this.view.rushBannerAt;
        this.kL({
          ...this.view,
          status: OO,
          endsAt: SO,
          naughtyEndsAt: HO,
          treeLitAt: kO,
          rush: aO,
          rushBannerAt: QO,
          shown: OO.santaStatusMsLeft > 0
        }), this.scheduleEnd(SO - TO), IO ? (this.runRing("Naughty", OO.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === HO && null !== (MO = this.ring) && void 0 !== MO && MO.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(OO, DO) {
        if (!this.view.shown) return;
        const MO = this.wrap.press(OO, DO, this.view.naughtyEndsAt > OO);
        MO > 0 && this.startWrapRing(Math.max(1, MO - (performance.now() - OO)))
      }
      receiveWrap(OO, DO) {
        const MO = this.wrap.iL(performance.now(), OO, DO);
        "start" === (null === MO || void 0 === MO ? void 0 : MO.kind) ? this.startWrapRing(MO.ms): "end" === (null === MO || void 0 === MO ? void 0 : MO.kind) && this.endWrapRing(MO.done)
      }
      snowBlink() {
        var OO, DO, MO;
        null === (OO = this.flashAnimation) || void 0 === OO || OO.cancel();
        this.flashAnimation = null !== (DO = null === (MO = this.flash) || void 0 === MO ? void 0 : MO.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== DO ? DO : null
      }
      frame(OO, DO) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: MO,
          hint: TO
        } = this.view;
        if (!this.view.shown || !MO || !DO || !this.arrow || !this.map) return;
        const [SO, HO] = pO(MO, DO[0], DO[2]), IO = Math.min(100, Math.max(0, SO)), uO = Math.min(100, Math.max(0, HO)), kO = Math.min(95, Math.max(5, IO)), aO = Math.min(95, Math.max(5, uO)), QO = Math.round(180 * function(OO) {
          return OO - PO.c
        }(OO) / Math.PI), LO = `${kO.toFixed(1)}% ${aO.toFixed(1)}% ${QO}`;
        LO !== this.drawnArrow && (this.drawnArrow = LO, this.arrow.style.left = `${kO.toFixed(1)}%`, this.arrow.style.top = `${aO.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${QO}deg)`), this.district.update(MO, IO, uO, CO(MO, DO[0], DO[2]), this.map);
        const gO = "hunting" === (null === TO || void 0 === TO ? void 0 : TO.santaHintState) ? TO : null,
          zO = null !== gO && function(OO, DO) {
            let [MO, , TO] = DO;
            const {
              santaHintCircleX: SO,
              santaHintCircleZ: HO,
              santaHintCircleR: IO
            } = OO;
            return null !== SO && null !== HO && IO > 0 && Math.hypot(MO - SO, TO - HO) <= IO
          }(gO, DO);
        zO !== this.drawnInCircle && (this.drawnInCircle = zO, this.map.toggleAttribute("data-in-circle", zO))
      }
      dispose() {
        var OO;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(lO), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (OO = this.flashAnimation) || void 0 === OO || OO.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(NO, dO), this.view = hO
      }
      kL(OO) {
        this.view = OO, document.body.classList.toggle(NO, OO.shown), document.body.classList.toggle(dO, OO.shown && 0 !== OO.naughtyEndsAt), OO.shown && (this.clearFinishEnd(), document.body.classList.add(lO)), EO.k.kL(fO, OO, !0)
      }
      scheduleEnd(OO) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.kL({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(lO)
          }), 13e3)
        }), OO)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var OO;
        return "hunting" === (null === (OO = this.view.hint) || void 0 === OO ? void 0 : OO.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const OO = this.hintMsLeft();
        this.countdown.run(OO), this.targetGlow.run(OO, this.targetFadeMs()), this.circleFade.run(OO, this.targetFadeMs())
      }
      runRing(OO, DO) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(OO);
        const [MO, TO] = "Wrapping" === OO ? [XO, 0] : [0, XO], SO = [{
          strokeDashoffset: MO
        }, {
          strokeDashoffset: TO
        }], HO = this.ringFill.animate(SO, {
          duration: DO,
          fill: "forwards"
        });
        this.ringAnimation = HO, "Naughty" === OO && (HO.onfinish = () => {
          this.ringAnimation === HO && this.stopRing()
        })
      }
      startWrapRing(OO) {
        this.runRing("Wrapping", OO), this.onWrapStart()
      }
      endWrapRing(OO) {
        const DO = this.ring;
        if (null === DO || void 0 === DO || !DO.classList.contains("Wrapping")) return;
        var MO, TO;
        OO ? null === (MO = this.ringAnimation) || void 0 === MO || MO.finish() : null === (TO = this.ringAnimation) || void 0 === TO || TO.pause();
        DO.classList.toggle("Cancelled", !OO);
        const SO = DO.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: OO ? 1.6 : .8
        }], {
          duration: OO ? 350 : 300,
          easing: OO ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = SO, SO.onfinish = () => {
          this.ringEndAnimation === SO && this.stopRing()
        }
      }
      stopRing() {
        var OO, DO, MO;
        null === (OO = this.ringAnimation) || void 0 === OO || OO.cancel(), null === (DO = this.ringEndAnimation) || void 0 === DO || DO.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (MO = this.ring) || void 0 === MO || MO.classList.remove(...qO)
      }
    }

    function cO(OO, DO) {
      return 0 === OO || DO - OO > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? DO : Math.min(OO, DO)
    }
    var JO = MO(1386);
    const BO = "secretSantaControlsShown",
      mO = (0, SO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        const {
          isTouchScreen: MO
        } = (0, kO.n)(["isTouchScreen"]), TO = (0, aO.u)(), {
          t: HO
        } = (0, LO.E)(), IO = (0, zO.g)(fO, DO.getView()).shown, EO = (0, gO.n)(), [PO] = (0, SO.useState)((() => {
          var OO;
          return null !== (OO = QO.g.getItem(BO)) && void 0 !== OO ? OO : 0
        })), [xO, XO] = (0, SO.useState)(PO >= 2), [pO, wO] = (0, SO.useState)(!1), CO = (0, SO.useRef)(!1), ZO = MO && !TO, KO = !xO && pO && IO && !ZO;
        return (0, SO.useEffect)((() => {
          if (!IO || pO || xO) return;
          const OO = setTimeout((() => {
            wO(!0)
          }), 16500);
          return () => {
            clearTimeout(OO)
          }
        }), [IO, pO, xO]), (0, SO.useEffect)((() => {
          !KO || EO || CO.current || (CO.current = !0, QO.g.setItem(BO, PO + 1))
        }), [KO, EO, PO]), (0, SO.useEffect)((() => {
          !xO && pO && IO && ZO && (DO.tips.show("give"), QO.g.setItem(BO, PO + 1), XO(!0))
        }), [xO, pO, IO, ZO, DO, PO]), (0, gO.q)(KO ? "secretSanta" : null, EO, (() => {
          XO(!0)
        })), KO ? (0, JO.jsxs)("div", {
          className: uO()("ControlsTutorialDiv", {
            Covered: EO
          }),
          children: [(0, JO.jsx)(gO.j, {}), (0, JO.jsx)(gO.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, JO.jsx)(gO.d, {
            header: HO("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), TO && (0, JO.jsx)(gO.d, {
            header: HO("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var FO = MO(80),
      tO = MO(1844),
      oO = MO(42044),
      vO = MO(6329);

    function VO() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const bO = (0, SO.memo)((function(OO) {
      let {
        controller: DO,
        aim: MO
      } = OO;
      const TO = (0, zO.g)(fO, DO.getView()).shown,
        {
          clientEscMenuOptions: HO
        } = (0, kO.n)(["clientEscMenuOptions"]),
        IO = HO.touchActionButtons ? oO.c.Context : oO.c.Primary,
        [uO, aO] = (0, SO.useState)(VO);
      return (0, zO.f)(vO.e, (() => {
        aO(VO())
      })), TO && null !== uO && void 0 !== uO && uO.isConnected ? (0, FO.createPortal)((0, JO.jsx)(GO, {
        aim: MO,
        slot: IO
      }, IO), uO) : null
    }));

    function GO(OO) {
      let {
        aim: DO,
        slot: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return (0, JO.jsx)(oO.b, {
        ref: DO.bindKey,
        slot: MO,
        className: "SecretSantaGiveKey",
        label: TO("secretSantaHud:giveKey"),
        ...(0, oO.f)((OO => {
          OO && DO.press()
        })),
        children: (0, JO.jsx)(tO.b, {
          name: "gift"
        })
      })
    }
    var nO = MO(861);

    function OD(OO, DO, MO) {
      const TO = MO[0] - OO[0],
        SO = MO[2] - OO[2],
        HO = Math.hypot(DO[0], DO[2]);
      let IO = OO[1];
      const uO = HO > 0 ? (TO * DO[0] + SO * DO[2]) / HO : 0;
      uO > 0 && (IO += DO[1] / HO * uO), IO = Math.max(MO[1], Math.min(MO[1] + 1.8, IO));
      const kO = [TO, IO - OO[1], SO],
        aO = Math.hypot(kO[0], kO[1], kO[2]),
        QO = Math.hypot(DO[0], DO[1], DO[2]);
      if (0 === aO || 0 === QO) return 0;
      const LO = (kO[0] * DO[0] + kO[1] * DO[1] + kO[2] * DO[2]) / (aO * QO);
      return 180 * Math.acos(Math.max(-1, Math.min(1, LO))) / Math.PI
    }
    const DD = [1, .82, .3],
      MD = nO.g.mg * nO.g.playerEyeToHeightRatio;
    class TD {
      constructor(OO, DO) {
        this.api = OO, this.give = DO, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = OO => {
          this.key = OO, this.shownCheckedAt = -1 / 0, OO || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(OO, DO, MO) {
        this.refreshShown();
        const TO = this.shown && DO && !MO ? this.bg(OO, DO) : null;
        this.setPicked(TO), null !== TO && this.drawRing(TO)
      }
      press() {
        const OO = performance.now();
        null === this.picked || OO - this.lastSentAt < 300 || (this.lastSentAt = OO, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const OO = performance.now();
        if (OO - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = OO;
          const DO = this.key;
          this.setShown(null !== DO && null !== DO.offsetParent && "visible" === getComputedStyle(DO).visibility)
        }
      }
      setShown(OO) {
        OO !== this.shown && (this.shown = OO, document.body.classList.toggle("SecretSantaGiveKeyOn", OO))
      }
      bg(OO, DO) {
        const {
          api: MO,
          drawn: TO,
          eye: SO
        } = this;
        return SO[0] = DO[0], SO[1] = DO[1] + MD, SO[2] = DO[2], this.candidates.length = 0, MO.forEachEntity((HO => {
            if (MO.isLocalPlayer(HO) || !MO.isEntityInteractable(HO) || !MO.isEntityDrawn(HO) || !MO.readDrawnPosition(HO, TO)) return;
            const IO = Math.hypot(TO[0] - DO[0], TO[1] - DO[1], TO[2] - DO[2]);
            if (IO > 5 || OD(SO, OO.cameraDirection, TO) > 90) return;
            const uO = this.feet[this.candidates.length] ??= [0, 0, 0];
            uO[0] = TO[0], uO[1] = TO[1], uO[2] = TO[2], this.candidates.push({
              id: HO,
              feet: uO,
              distance: IO
            })
          })),
          function(OO, DO, MO, TO) {
            var SO, HO;
            let IO = null,
              uO = 1 / 0;
            for (const kO of MO) {
              const MO = OD(OO, DO, kO.feet);
              MO > 20 || (MO < uO || MO === uO && null !== IO && kO.distance < IO.distance) && TO(kO) && (IO = kO, uO = MO)
            }
            return null !== (SO = null === (HO = IO) || void 0 === HO ? void 0 : HO.id) && void 0 !== SO ? SO : null
          }(OO.cameraPosition, OO.cameraDirection, this.candidates, (OO => this.canSee(SO, OO.feet)))
      }
      canSee(OO, DO) {
        const {
          api: MO
        } = this, TO = DO[0] - OO[0], SO = DO[1] + 1.2 - OO[1], HO = DO[2] - OO[2], IO = Math.ceil(Math.hypot(TO, SO, HO) / .25);
        for (let uO = 1; uO < IO; uO++) {
          const DO = uO / IO;
          if (MO.isSolidToPlayerBlockId(MO.getBlockId(Math.floor(OO[0] + TO * DO), Math.floor(OO[1] + SO * DO), Math.floor(OO[2] + HO * DO)))) return !1
        }
        return !0
      }
      setPicked(OO) {
        var DO, MO;
        OO !== this.picked && (this.picked = OO, null === (DO = this.key) || void 0 === DO || null === (MO = DO.firstElementChild) || void 0 === MO || MO.classList.toggle("Lit", null !== OO), null === OO && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(OO) {
        const {
          anchor: DO
        } = this;
        if (!this.api.readDrawnPosition(OO, DO)) return;
        DO[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const OO = [],
            DO = [];
          for (let MO = 0; MO < 40; MO++) {
            const TO = MO / 40 * Math.PI * 2,
              [SO, HO] = [Math.cos(TO), Math.sin(TO)];
            OO.push(.48 * SO, 0, .48 * HO, .66 * SO, 0, .66 * HO);
            const [IO, uO] = [2 * MO, 2 * MO + 1], [kO, aO] = [(MO + 1) % 40 * 2, (MO + 1) % 40 * 2 + 1];
            DO.push(IO, uO, aO, IO, aO, kO, IO, aO, uO, IO, kO, aO)
          }
          return {
            positions: OO,
            indices: DO
          }
        }(), {
          rgb: DD,
          alpha: .9
        }, DO));
        const MO = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = MO, this.ringScale[2] = MO, this.api.setGameMesh(this.ring, {
          anchor: DO,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var SD = MO(42057),
      HD = MO(42099),
      ID = MO(1407),
      uD = MO(1564),
      kD = MO(42081);
    const aD = (0, SO.memo)((function(OO) {
      let {
        controller: DO,
        naughtyEndsAt: MO
      } = OO;
      return (0, JO.jsxs)("div", {
        ref: DO.bindRing,
        className: "SecretSantaRing",
        children: [(0, JO.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, JO.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, JO.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: XO,
              strokeDashoffset: XO
            }
          })]
        }), MO > 0 && (0, JO.jsx)(QD, {
          endsAt: MO
        })]
      })
    }));

    function QD(OO) {
      let {
        endsAt: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)(), TO = (0, kD.i)(DO);
      return TO <= 0 ? null : (0, JO.jsxs)(uD.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, JO.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, JO.jsx)(tO.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", MO("secretSantaHud:naughty")]
        }), (0, JO.jsx)("span", {
          children: MO("secretSantaHud:naughtyWait", {
            seconds: TO
          })
        })]
      })
    }
    const LD = "user-magnifying-glass",
      gD = "eyes",
      zD = "tree-christmas",
      ED = {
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

    function PD(OO) {
      return OO && ED[OO] || "snowflake"
    }
    const xD = "SecretSantaDistrictBanner",
      XD = {
        animationDuration: "2200ms"
      },
      pD = (0, SO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        const {
          t: MO
        } = (0, LO.E)(), TO = (0, zO.g)(ZO, DO.district.getBanner()), [HO, IO] = (0, SO.useState)(null), kO = function(OO) {
          const [DO, MO] = (0, SO.useState)(-1);
          return (0, SO.useEffect)((() => {
            if (!OO) return;
            const {
              seq: DO,
              element: TO
            } = OO, SO = () => {
              const OO = null === TO.nextElementSibling;
              return OO && MO(DO), OO
            };
            if (SO() || !TO.parentElement) return;
            const HO = new MutationObserver((() => {
              SO() && HO.disconnect()
            }));
            return HO.observe(TO.parentElement, {
              childList: !0
            }), () => {
              HO.disconnect()
            }
          }), [OO]), DO
        }(HO);
        return TO && TO.seq !== kO ? (0, JO.jsxs)(uD.b, {
          level: 3,
          surface: "hud",
          className: uO()(xD, `District-${TO.key}`),
          style: XD,
          onAnimationEnd: OO => {
            OO.target === OO.currentTarget && IO({
              seq: TO.seq,
              element: OO.currentTarget
            })
          },
          children: [(0, JO.jsx)(uD.b, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, JO.jsx)(tO.b, {
              name: PD(TO.key)
            })
          }), MO(`secretSantaHud:district_${TO.key}`)]
        }, TO.seq) : null
      }));
    var wD = MO(2654),
      CD = MO(1548);
    const ZD = "\x01",
      KD = "\x02";

    function UD(OO) {
      let {
        scarf: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return (0, JO.jsxs)("span", {
        className: uO()("SecretSantaScarf", `Scarf-${DO}`, MO),
        children: [(0, JO.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), TO(`secretSantaHud:scarfName_${DO}`)]
      })
    }
    const sD = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIrsC/ciyrJJpmlcJIauU0k8AlAA8p5TeIoT8rVqtfi27jv1KeQC2ba/our4CoEIIWaOUXgJQjuyyBWAfwD1K6c1arXZLYnX7liG7Akk5jnMWwCKl9ANCyC8ArIcNTilNO6Qc/pwQsu04zs5J6glKAEixlhVCSDnDoVFdA1CjlH4LYAygl9KshVKaqdGdoo65BRNzCya++8bFD9+3wx99TAj5N4CbAFyuX2BEEgZgAGuJaW7BRGnBRLFkwDqjvd1eLBlRAACwbtv24uHh4SaXLzJiCQHgOM4NABUAn2W1FuuMhmLJQImd6Z1ULOkwTAKv/RZimfWsMQAcNf7vAWwA+LjnvhFrcYp69jLOa3j13I9uqjAbUl5cATiOc4NSukwI6dj4naylH50r6UkA67Zt/+kk2BDvHlAhhPwquiGrtWRR4AOUHtnQf+I/mj8pNsQbQGzS9OEvLcz/aGKoX+i1KZpvArRbAfw2BdEAwyQoxnvB9EmxocH6fHbNRT9M2v0XRwOg5QY4PPCw96KF6ss23LoPn110wwHUudKxa8a6bdsrg1ddjJSYiCUV+EDL9dFuUbTcoPvO9Ohfmg1pmnZZdRvi3QMyy2tT1Gs+Dl62sb/TQr3m9278iEIbimgawEc86jpKSQPQy1r6+l3sEOd83IY0TVu3LKs0qjrzkFAAgU/h1n283j9q9Nf7HppvAtDsJ3q6mA0lrwOU0kuGYSjdC3gD2I5+ePHfdt/W0o/yFkHBiX2lsuo2xBUApTR2Adx54nEs6+j/C+/HxxWq2xDvHnCP3TABANRrAZqN/j0+k7rYkGmaV/kUOry4AvA87x4h5Gl0W/WV3/mAESjNhgghq1wLHUJcATQajeeU0q+i2/a2+QEIbah4vBd8wpbDlZOIUdBdAAfhh1fbfnTpeLTqAADAShAESs6KuQPwfX8TwJPoNp69ABQoOBryVixvUCaEKDka4g6ALQl/Ed0mwoaSF2NCyIaKNiRqIibchpLDUVVtSAiANBuqvuIzGQM625Cu68v8Ch1MQgAwGxI+GkqZE1QA5LkVPICErQVRSu9EP/O+ECNlcQ7AuuM4Sk3KhAEghHwbnRV7bYpXnCGEiYmIypTSD/gV2r+EAahWqw9kjIaScwKWSVLGhkQuR7tCbYgp7ValSjYk9H5Amg1xWxuinW0IwGU+hfYvoQCYDUlfG2KJCSUk+pakC+DL6AauF2KmqfPHvqYyiQnh94SDINiM2lCzQVGvcZqURWwooTC4JV3CAWiatpmMivC8U4bOiQklbEg4gGq1uk8pjf0ZEU8bUj24JSWWQim9p4INseCWVEkBkGZD1ZccF+cUDm5JAcBsKDYcFZGYUDG4JTOaqERiQnZwSxqAtMQE7zmBisEtaQAajcbzIAhii3OnMbglOx2thA3JDG5JBTAObkkGMA5uybcgCE9MpE/KpCUmpAMQHtyCWsEt6QBOe3BLOgCmUxvcUgKAKvlRTdNOJ4A0G+KZnOuyRH1ddGJCCQBMd6MfRAS3UkZDa6ITEyoBeCw6uOWclx/cUgbAaQ1uKQPgtAa3VAIgNj/aJbgl0oaUApBmQzWOi3M9bEiIlAIAwCWExEZDIoJbKTa0JioxoRoA+L7/UHRiwjmenBMW3FIOwGkLbikFwLbtFUrpz5P3CP6fg1tSn5jlOM4igEX2yOIKgLXEg7mBiA0VpjicL12euCXiwX9CAViWVdJ1fZEtel0PGzzLk3P3tn0+AJhkPfiPK4CwwXVdX46c4fPsy2VSIW9itTyLhfdtPI0vmI5MlAKEHH/+KCFkzbKsUqPReM6l4FEDSHk+9BqAeUpp5gYHgMryRVwtz2C1PIPLc+8O/XzzJWqtN6Os8pHou7Wh2GZKr5qm+YXjOF9RSu+wieKjarW6P6qih3qBQ9jg7E9+Or1goadWyzNYXZh92+iddPuHTXy9+3iYKncU0Y5a4x+3XdSrHYe9W4SQp2yQcJctIA4FpF8Aedu2F1mq+CNN09YHafDLc9NYLc/gp8sXuzZ4UjtvavjzwzsZ9hxA5AjCs+89PPpXK+tRW4SQpyxgdi8IgseHh4eP+nl0fiYAlmWVDMO4QQjZALAyaIMfneGzKOQHf2Tx55tf8rEh1gtyXh7WyyLub+3i8fZBhqNi2gKwSSm95XnezSzXjp4Apqamlgghf2AZymtZajE7XWBn+HtDN3hSvG1o3i7iN4s/AwDU3Tbub+3g7w+f4f7WLnYO6ll/1TfsnTZ/rNVq33XbsetFmGUmN3o1ftjgoYfPTheyVrRvzdvnuAFIjoYLeROV5YuoLF8EAOwc1HF/axcPtnZ7AQnbasOyrK49oSsATdPOMtuJNX44NLxankFl+T2uDZ7UkjOHnG6g6XNYnugxHZmdLuD6dAHXf7IAMCB3Hz5jQHZQd2Nv8rhGCNnQNO2vAAYGMMU8HwAwPzOF3/36Q/z4UhGmkf0FC6PWkjOHB3tPM+w5gPpIw8xOF/Bp5Qo+rVxB3W3hn49e4C+37+PZ3mG4ywprw47qBSAffbFO3jRwtpDDi/1DEEKQmzCQN3XkTEMokCvOBW4AzpiTmfaruy3UGk3U6i5qjSY8PwABYOjx4K+maV1vbw48EaOUwm224TaPup2ua8iZBnIMSKIiI9WobWjJuYB5u4glZw7ORDqAZttDrd5EteGiVm+i2R5N2SObCft+gIbfQoONgHkD+e3SGpp+O8Oe3TU7OYWcfnyUxqvBk+K2FpQEYhr6OyATBjQy3FsUZye7Wmvf8vwgZil1N/NkbCgJWw1tez7ano9DNoeKApnMjW6e0I/2Xr8R3uBJSbsfkASSMw3kJt5ZFg+FZ3iV/a+ClHmFSbPtxXw2ZxqYzBlDjbDCkUp4pqsoZQAkFQWSdcibNjRUXcoCiCo55A2BTE4YaLht7L1unJgGT+pEAEgqCuTJblV2dYaSUqmI06gxAMkaA5CsMQDJGgOQrDEAyRoDkKwxAMkaA5CsMQDJGgOQrDEAyfofoqWWANz8mskAAAAASUVORK5CYII=",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function AD(OO) {
      let {
        hat: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return (0, JO.jsxs)("span", {
        className: uO()("SecretSantaHat", `Hat-${DO}`, MO),
        children: [(0, JO.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: sD[DO],
          alt: "",
          draggable: !1
        }), TO(`secretSantaHud:hatName_${DO}`)]
      })
    }

    function RD(OO) {
      let {
        district: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return (0, JO.jsxs)("span", {
        className: uO()("SecretSantaDistrictName", void 0 !== DO && `District-${DO}`, MO),
        children: [(0, JO.jsx)(tO.b, {
          name: PD(DO)
        }), " ", void 0 !== DO ? TO(`secretSantaHud:district_${DO}`) : "?"]
      })
    }

    function jD(OO) {
      let {
        scarf: DO,
        hat: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return (0, JO.jsx)(JO.Fragment, {
        children: eD(TO("secretSantaHud:lookName", {
          scarf: ZD,
          hat: KD
        }), (0, JO.jsx)(UD, {
          scarf: DO
        }), (0, JO.jsx)(AD, {
          hat: MO
        }))
      })
    }

    function eD(OO) {
      for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
      const HO = [];
      return OO.split(ZD).forEach(((OO, DO) => {
        DO > 0 && HO.push(MO[0]), OO.split(KD).forEach(((OO, DO) => {
          DO > 0 && HO.push(MO[1]), HO.push(OO)
        }))
      })), HO.map(((OO, DO) => (0, JO.jsx)(SO.Fragment, {
        children: OO
      }, DO)))
    }
    const yD = {
        circle: {
          icon: LD,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: LD,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: zD,
          text: "secretSantaHud:targetLit"
        }
      },
      iD = (0, SO.memo)((function(OO) {
        var DO, MO, TO;
        let {
          controller: HO,
          market: IO,
          hint: kO,
          nextHintAt: aO,
          pulse: QO,
          rush: gO
        } = OO;
        const {
          t: zO
        } = (0, LO.E)(), EO = (0, wD.i)("hiddenPlayerNames"), PO = null !== (DO = null === kO || void 0 === kO ? void 0 : kO.santaHintState) && void 0 !== DO ? DO : "none", xO = null !== (MO = null === kO || void 0 === kO ? void 0 : kO.santaHintTargetName) && void 0 !== MO ? MO : null, XO = null !== xO && (0, JO.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, CD.h)(xO, EO)
        }), pO = "hunting" === PO && null !== kO, wO = pO && !0 === kO.santaHintTreeLit, CO = function(OO, DO) {
          const [MO, TO] = (0, SO.useState)(null);
          DO && (null === MO || void 0 === MO ? void 0 : MO.contract) !== OO && TO({
            contract: OO,
            until: performance.now() + 1e4
          });
          const HO = (null === MO || void 0 === MO ? void 0 : MO.contract) === OO ? MO.until : 0,
            IO = (0, kD.i)(HO);
          0 !== HO && 0 === IO && TO({
            contract: OO,
            until: 0
          });
          return DO && IO > 0
        }(null !== (TO = null === kO || void 0 === kO ? void 0 : kO.santaHintContract) && void 0 !== TO ? TO : 0, pO && kO.santaHintCircleR > 0 && !wO && !gO), ZO = pO && !0 === kO.santaHintCatchUp, KO = sO(kO, IO);
        let UO, AO = `${PO}-${null!==xO&&void 0!==xO?xO:""}`;
        if ("noGiftee" === KO.kind) UO = zO("secretSantaHud:finding");
        else if ("lost" === KO.kind) UO = (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)(tO.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", eD(zO("secretSantaHud:lostLine", {
            name: ZD
          }), XO)]
        });
        else if ("look" === KO.kind) {
          var RO;
          AO += `-scarf-${KO.scarf}-${null!==(RO=KO.hat)&&void 0!==RO?RO:""}`, UO = eD(zO("secretSantaHud:lookingFor", {
            name: ZD,
            clue: KD
          }), XO, (0, JO.jsx)(WD, {
            scarf: KO.scarf,
            hat: KO.hat
          }))
        } else {
          const OO = "district" === KO.kind ? KO.district : void 0;
          AO += `-district-${null!==OO&&void 0!==OO?OO:"?"}`, UO = eD(zO("secretSantaHud:findIn", {
            name: ZD,
            district: KD
          }), XO, (0, JO.jsx)(RD, {
            district: OO,
            className: "SecretSantaClueChip"
          }))
        }
        const [jO, eO] = (0, SO.useState)({
          key: AO,
          pulse: QO
        });
        jO.key !== AO && eO({
          key: AO,
          pulse: QO
        });
        const yO = jO.key === AO && QO !== jO.pulse;
        return (0, JO.jsxs)(uD.b, {
          level: 3,
          surface: "hud",
          className: uO()("SecretSantaTarget", `State-${PO}`),
          children: [UO, "hunting" === PO && (0, JO.jsxs)(JO.Fragment, {
            children: [(0, JO.jsx)(YD, {
              controller: HO,
              nextHintAt: aO,
              note: wO ? "lit" : CO ? ZO ? "catchUp" : "circle" : null
            }), yO && (0, JO.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, QO)]
          })]
        }, AO)
      }));

    function YD(OO) {
      let {
        controller: DO,
        nextHintAt: MO,
        note: TO
      } = OO;
      const {
        t: HO
      } = (0, LO.E)(), IO = (0, kD.i)(MO), [uO, kO] = (0, SO.useState)(null), [aO, QO] = (0, SO.useState)(null);
      (0, SO.useLayoutEffect)((() => {
        if (!uO) return;
        const OO = () => {
          const OO = uO.offsetWidth,
            DO = uO.offsetHeight;
          QO((MO => MO && MO.width === OO && MO.height === DO ? MO : {
            width: OO,
            height: DO
          }))
        };
        OO();
        const DO = new ResizeObserver(OO);
        return DO.observe(uO), () => {
          DO.disconnect()
        }
      }), [uO]);
      return (0, JO.jsxs)(JO.Fragment, {
        children: [(0, JO.jsx)("div", {
          ref: kO,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: aO && aO.width > 8 && aO.height > 8 && (0, JO.jsx)("svg", {
            viewBox: `0 0 ${aO.width} ${aO.height}`,
            children: (0, JO.jsx)("path", {
              ref: DO.bindCountdown,
              d: `M${aO.width/2} 2H${aO.width-2}V${aO.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === TO ? (0, JO.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, JO.jsx)(tO.b, {
            name: "arrows-rotate"
          }), " ", HO("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, IO)
          })]
        }) : (0, JO.jsx)(fD, {
          kind: TO
        }, TO)]
      })
    }

    function WD(OO) {
      let {
        scarf: DO,
        hat: MO
      } = OO;
      return (0, JO.jsxs)(JO.Fragment, {
        children: [(0, JO.jsx)(UD, {
          scarf: DO,
          className: "SecretSantaClueChip"
        }), null !== MO && (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, JO.jsx)(AD, {
            hat: MO,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function fD(OO) {
      let {
        kind: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)(), {
        icon: TO,
        text: SO
      } = yD[DO];
      return (0, JO.jsxs)("div", {
        className: uO()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${DO}`),
        children: [(0, JO.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, JO.jsx)(tO.b, {
            name: TO
          })
        }), " ", MO(SO)]
      })
    }
    const ND = "SecretSantaTip",
      lD = (0, SO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        const {
          t: MO
        } = (0, LO.E)(), TO = (0, zO.g)(eO, DO.tips.getShown());
        return TO ? (0, JO.jsxs)(uD.b, {
          level: 3,
          surface: "panel",
          className: uO()(ND, {
            Naughty: "naughty" === TO.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, JO.jsx)(uD.b, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, JO.jsx)(tO.b, {
              name: AO[TO.tip]
            })
          }), (0, JO.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === TO.tip ? (0, JO.jsxs)(JO.Fragment, {
              children: [(0, JO.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: MO("secretSantaHud:naughty")
              }), (0, JO.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, JO.jsx)(dD, {
                  clue: TO.clue
                })
              }), (0, JO.jsx)("span", {
                className: "SecretSantaTipRule",
                children: MO("secretSantaHud:naughtyRule")
              })]
            }) : (0, JO.jsxs)(JO.Fragment, {
              children: [(0, JO.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, JO.jsx)(tO.b, {
                  name: "lightbulb"
                }), " ", MO("secretSantaHud:tipTitle")]
              }), (0, JO.jsx)("span", {
                className: "SecretSantaTipLine",
                children: MO(`secretSantaHud:tip_${TO.tip}`)
              })]
            })
          })]
        }, TO.id) : null
      }));

    function dD(OO) {
      let {
        clue: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)();
      switch (DO.kind) {
        case "look":
          return (0, JO.jsx)(JO.Fragment, {
            children: eD(MO("secretSantaHud:naughtyLook", {
              clue: ZD
            }), null === DO.hat ? (0, JO.jsx)(UD, {
              scarf: DO.scarf
            }) : (0, JO.jsx)(jD, {
              scarf: DO.scarf,
              hat: DO.hat
            }))
          });
        case "district":
          return (0, JO.jsx)(JO.Fragment, {
            children: eD(MO("secretSantaHud:naughtyDistrict", {
              district: ZD
            }), (0, JO.jsx)(RD, {
              district: DO.district
            }))
          });
        case "hunting":
          return (0, JO.jsx)(JO.Fragment, {
            children: MO("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, JO.jsx)(JO.Fragment, {
            children: MO("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, JO.jsx)(JO.Fragment, {
            children: MO("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return DO
      }
    }
    var qD = MO(2564);
    const hD = "SecretSantaNextStep",
      rD = (0, SO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        const {
          status: MO,
          hint: TO,
          market: SO,
          bells: HO
        } = (0, zO.g)(fO, DO.getView()), IO = function(OO, DO, MO, TO) {
          if (!0 !== (null === OO || void 0 === OO ? void 0 : OO.santaStatusFirstMatch)) return null;
          if (0 !== TO) return {
            kind: "santaClose"
          };
          if ("lost" === (null === DO || void 0 === DO ? void 0 : DO.santaHintState)) return {
            kind: "lost"
          };
          if (!DO || "hunting" !== DO.santaHintState || null === DO.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== DO.santaHintScarf) return {
            kind: "look",
            scarf: DO.santaHintScarf
          };
          const SO = null === MO || void 0 === MO ? void 0 : MO.santaMarketDistricts[DO.santaHintDistrict];
          return SO ? {
            kind: "district",
            district: SO
          } : {
            kind: "blend"
          }
        }(MO, TO, SO, HO);
        return IO ? (0, JO.jsxs)(uD.b, {
          level: 3,
          surface: "hud",
          className: uO()(hD, {
            Danger: "santaClose" === IO.kind
          }),
          children: [(0, JO.jsx)(tO.b, {
            name: "santaClose" === IO.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, JO.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, JO.jsx)(cD, {
              step: IO
            })
          })]
        }) : null
      }));

    function cD(OO) {
      let {
        step: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)(), {
        isTouchScreen: TO
      } = (0, kO.n)(["isTouchScreen"]), SO = (0, aO.u)();
      switch (DO.kind) {
        case "santaClose":
          return (0, JO.jsx)(JO.Fragment, {
            children: MO("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, JO.jsx)(JO.Fragment, {
            children: MO("secretSantaHud:stepLost")
          });
        case "district":
          return (0, JO.jsx)(JO.Fragment, {
            children: eD(MO("secretSantaHud:stepDistrict", {
              district: ZD
            }), (0, JO.jsxs)("span", {
              className: uO()("SecretSantaDistrictName", `District-${DO.district}`),
              children: [(0, JO.jsx)(tO.b, {
                name: PD(DO.district)
              }), " ", MO(`secretSantaHud:district_${DO.district}`)]
            }))
          });
        case "look":
          return TO && !SO ? (0, JO.jsx)(JO.Fragment, {
            children: eD(MO("secretSantaHud:stepLookTouch", {
              clue: ZD,
              give: MO("secretSantaHud:giveKey")
            }), (0, JO.jsx)(UD, {
              scarf: DO.scarf
            }))
          }) : (0, JO.jsx)(JO.Fragment, {
            children: eD(MO("secretSantaHud:stepLookKey", {
              clue: ZD,
              key: KD
            }), (0, JO.jsx)(UD, {
              scarf: DO.scarf
            }), (0, JO.jsx)(qD.c, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, JO.jsx)(JO.Fragment, {
            children: MO("secretSantaHud:stepBlend")
          });
        default:
          return DO
      }
    }
    const JD = "SecretSantaRushBanner",
      BD = {
        animationDuration: "4500ms"
      },
      mD = (0, SO.memo)((function(OO) {
        let {
          shownAt: DO
        } = OO;
        const {
          t: MO
        } = (0, LO.E)(), TO = (0, kD.i)(0 === DO ? 0 : DO + 4500);
        return 0 === DO || 0 === TO ? null : (0, JO.jsxs)(uD.b, {
          level: 3,
          className: JD,
          style: BD,
          children: [(0, JO.jsx)(uD.b, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, JO.jsx)(tO.b, {
              name: "bells"
            })
          }), (0, JO.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, JO.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: MO("secretSantaHud:rushTitle")
            }), (0, JO.jsx)("span", {
              className: "SecretSantaRushLine",
              children: MO("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function FD(OO) {
      let {
        litAt: DO,
        hunters: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)(), SO = (0, kD.i)(DO);
      return (0, JO.jsxs)("span", {
        className: uO()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: SO <= 0
        }),
        children: [(0, JO.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, JO.jsx)(tO.b, {
            name: zD
          })
        }), " ", SO > 0 ? TO("secretSantaHud:treeLightsOn", {
          seconds: SO
        }) : TO(MO > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function tD(OO) {
      let {
        on: DO
      } = OO;
      return (0, JO.jsx)("span", {
        className: uO()("SecretSantaTreeLightString", {
          On: DO
        }),
        "aria-hidden": "true"
      })
    }
    const oD = (0, SO.memo)((function(OO) {
      var DO, MO;
      let {
        controller: SO,
        market: HO,
        hint: IO,
        pulse: kO,
        treeLightsOn: aO,
        santaDistricts: QO
      } = OO;
      const {
        t: gO
      } = (0, LO.E)(), zO = null !== (DO = null === IO || void 0 === IO ? void 0 : IO.santaHintState) && void 0 !== DO ? DO : "none", EO = "hunting" === zO && IO ? IO.santaHintDistrict : -1, PO = null !== (MO = null === HO || void 0 === HO ? void 0 : HO.santaMarketDistricts) && void 0 !== MO ? MO : TO, xO = "hunting" === zO && HO && IO ? function(OO, DO) {
        const {
          santaHintCircleX: MO,
          santaHintCircleZ: TO,
          santaHintCircleR: SO,
          santaHintContract: HO
        } = DO;
        if (null === MO || null === TO || SO <= 0) return null;
        const [IO, uO] = pO(OO, MO, TO), kO = 200 * SO / OO.santaMarketSize, aO = VD(IO), QO = Math.sqrt(Math.max(0, (kO / 2) ** 2 - (aO - IO) ** 2)), LO = VD(uO - QO >= 9 ? uO - QO : uO + QO);
        return {
          left: IO,
          top: uO,
          size: kO,
          contract: HO,
          badgeLeft: aO,
          badgeTop: LO
        }
      }(HO, IO) : null;
      return (0, JO.jsxs)(uD.b, {
        level: 3,
        ref: SO.bindMap,
        className: uO()("SecretSantaMinimap", `State-${zO}`, {
          WithCircle: null !== xO
        }),
        children: [(0, JO.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, JO.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: PO.map(((OO, DO) => (0, JO.jsxs)("div", {
            className: uO()("SecretSantaDistrict", `District-${OO}`, {
              Target: DO === EO
            }),
            "data-district": DO,
            children: [(0, JO.jsx)(uD.b, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, JO.jsx)(tO.b, {
                name: PD(OO)
              })
            }), (0, JO.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: gO(`secretSantaHud:district_${OO}`)
            }), "greatTree" === OO && (0, JO.jsx)(tD, {
              on: aO
            })]
          }, OO)))
        }), EO >= 0 && (0, JO.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: vD(EO),
          children: [(0, JO.jsx)("div", {
            ref: SO.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, JO.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, kO)]
        }), QO.map((OO => (0, JO.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: vD(OO),
          "aria-label": gO("secretSantaHud:santaArea"),
          children: (0, JO.jsx)(uD.b, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, JO.jsx)(tO.b, {
              name: gD
            })
          })
        }, OO))), xO && (0, JO.jsxs)("div", {
          ref: SO.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, JO.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${xO.left}%`,
              top: `${xO.top}%`,
              width: `${xO.size}%`,
              height: `${xO.size}%`
            }
          }, xO.contract), (0, JO.jsx)(uD.b, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${xO.badgeLeft}%`,
              top: `${xO.badgeTop}%`
            },
            children: (0, JO.jsx)(tO.b, {
              name: LD
            })
          }, `badge-${xO.contract}`)]
        }), (0, JO.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, JO.jsx)("div", {
            ref: SO.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, JO.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, JO.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, JO.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, JO.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === zO && (0, JO.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, JO.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, JO.jsx)(tO.b, {
              name: "snowflake"
            })
          }), (0, JO.jsx)("span", {
            className: "SmallTextBold",
            children: gO("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function vD(OO) {
      const [DO, MO] = wO(OO);
      return {
        left: `${DO}%`,
        top: `${MO}%`
      }
    }

    function VD(OO) {
      return Math.min(91, Math.max(9, OO))
    }

    function bD(OO) {
      let {
        bells: DO
      } = OO;
      return (0, JO.jsx)("div", {
        className: uO()("SecretSantaFrost", `Bells-${DO}`),
        "aria-hidden": "true",
        children: (0, JO.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function GD(OO) {
      let {
        bells: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)();
      return (0, JO.jsxs)("span", {
        className: uO()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${DO}`),
        children: [(0, JO.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, JO.jsx)(tO.b, {
            name: "bell"
          })
        }), " ", MO(2 === DO ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const nD = [],
      OM = [xD, JD, ND, hD];

    function DM(OO) {
      var DO, MO;
      let {
        controller: TO
      } = OO;
      const SO = (0, zO.g)(fO, TO.getView());
      return (0, JO.jsxs)(JO.Fragment, {
        children: [SO.shown && (0, JO.jsx)(bD, {
          bells: SO.bells
        }), (0, JO.jsx)("div", {
          ref: TO.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, JO.jsx)(aD, {
          controller: TO,
          naughtyEndsAt: SO.naughtyEndsAt
        }), SO.shown && (0, JO.jsxs)(JO.Fragment, {
          children: [(0, JO.jsx)(uM, {
            controller: TO,
            status: SO.status,
            endsAt: SO.endsAt,
            bells: SO.bells,
            treeLitAt: SO.treeLitAt,
            rush: SO.rush,
            rushBannerAt: SO.rushBannerAt
          }), (0, JO.jsx)(MM, {
            controller: TO,
            market: SO.market,
            hint: SO.hint,
            pulse: SO.pulse,
            treeLightsOn: 0 !== SO.treeLitAt,
            rush: SO.rush,
            santaDistricts: null !== (DO = null === (MO = SO.status) || void 0 === MO ? void 0 : MO.santaStatusSantaDistricts) && void 0 !== DO ? DO : nD
          }), (0, JO.jsx)(SD.h, {
            children: (0, JO.jsx)(iD, {
              controller: TO,
              market: SO.market,
              hint: SO.hint,
              nextHintAt: SO.nextHintAt,
              pulse: SO.pulse,
              rush: SO.rush
            })
          })]
        })]
      })
    }

    function MM(OO) {
      let {
        controller: DO,
        market: MO,
        hint: TO,
        pulse: HO,
        treeLightsOn: IO,
        rush: kO,
        santaDistricts: aO
      } = OO;
      const {
        t: QO
      } = (0, LO.E)(), [gO, zO] = (0, SO.useState)(null);
      (0, vO.s)(gO, TM);
      const EO = kO ? aO : nD;
      return (0, JO.jsx)("div", {
        ref: zO,
        className: uO()("SecretSantaMapPanel", {
          WithLegendRoom: kO
        }),
        children: (0, JO.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, JO.jsx)(oD, {
            controller: DO,
            market: MO,
            hint: TO,
            pulse: HO,
            treeLightsOn: IO,
            santaDistricts: EO
          }), kO && (0, JO.jsxs)(uD.b, {
            level: 3,
            surface: "hud",
            className: uO()("SecretSantaMapLegend", {
              Empty: 0 === EO.length
            }),
            children: [(0, JO.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, JO.jsx)(tO.b, {
                name: gD
              })
            }), (0, JO.jsx)("span", {
              children: QO("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function TM(OO) {
      const DO = () => {
        const DO = OO.getBoundingClientRect();
        let MO = 0;
        for (const OO of IM()) OO.left < DO.right && OO.right > DO.left && (MO = Math.max(MO, OO.bottom));
        const TO = (0, vO.o)(DO.left, DO.right, MO);
        SM(OO, "--ss-map-top", MO + 6), SM(OO, "--ss-map-bottom", null === TO ? null : (0, vO.l)(OO) - TO + 6)
      };
      DO();
      const MO = HM(DO);
      return {
        layout: DO,
        clear: () => {
          MO(), OO.style.removeProperty("--ss-map-top"), OO.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function SM(OO, DO, MO) {
      const TO = null === MO ? "" : `${Math.ceil(MO)}px`;
      OO.style.getPropertyValue(DO) !== TO && OO.style.setProperty(DO, TO)
    }

    function HM(OO) {
      const DO = document.querySelector(`.${HD.o}`),
        MO = new ResizeObserver(OO);
      for (const HO of [document.querySelector(`.${HD.n}`), DO]) HO && MO.observe(HO);
      const TO = new MutationObserver(OO),
        SO = null === DO || void 0 === DO ? void 0 : DO.querySelector(".TopRightElementsRight");
      return SO && TO.observe(SO, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        MO.disconnect(), TO.disconnect()
      }
    }

    function IM() {
      const OO = `.${HD.o}`,
        DO = document.querySelectorAll(`.${HD.n}, ${OO} .TopRightIcon, ${OO} .CondensedSocialBarInner`);
      return Array.from(DO, (OO => OO.getBoundingClientRect())).filter((OO => OO.width > 0 && OO.height > 0))
    }
    const uM = (0, SO.memo)((function(OO) {
      let {
        controller: DO,
        status: MO,
        endsAt: TO,
        bells: HO,
        treeLitAt: IO,
        rush: uO,
        rushBannerAt: kO
      } = OO;
      const {
        t: aO
      } = (0, LO.E)(), [QO, gO] = (0, SO.useState)(null);
      return function(OO) {
        (0, SO.useLayoutEffect)((() => {
          if (!OO) return;
          const DO = document.documentElement;
          let MO = 0,
            TO = window.innerWidth;
          const SO = () => {
              OO.style.removeProperty("top");
              const TO = IM(),
                SO = Array.from(OO.children).filter((OO => OO instanceof HTMLElement && !OM.some((DO => OO.classList.contains(DO))))),
                HO = OO.getBoundingClientRect(),
                IO = OO => {
                  const DO = HO.left + OO.offsetLeft,
                    MO = HO.top + OO.offsetTop;
                  return {
                    left: DO,
                    right: DO + OO.offsetWidth,
                    top: MO,
                    bottom: MO + OO.offsetHeight
                  }
                },
                uO = SO.map(IO);
              let kO = 0;
              for (let OO = 0; OO < TO.length; OO++) {
                let OO = kO;
                for (const DO of uO)
                  for (const MO of TO) {
                    DO.left < MO.right + HD.l && DO.right > MO.left - HD.l && DO.top + kO < MO.bottom + 4 && DO.bottom + kO > MO.top && (OO = Math.max(OO, Math.ceil(MO.bottom + 4 - DO.top)))
                  }
                if (OO === kO) break;
                kO = OO
              }
              kO > 0 && (OO.style.top = `${OO.getBoundingClientRect().top+kO}px`);
              const aO = OO.querySelector(`:scope > .${hD}`),
                QO = Math.max(0, ...[...uO, ...aO ? [IO(aO)] : []].map((OO => OO.bottom - HO.top)));
              (0, ID.y)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (MO = Math.max(MO, Math.ceil(OO.getBoundingClientRect().top + QO)), DO.style.setProperty("--ss-top-bar-bottom", `${MO}px`))
            },
            HO = () => {
              window.innerWidth !== TO && (TO = window.innerWidth, MO = 0), SO()
            };
          SO();
          const IO = new ResizeObserver(SO);
          IO.observe(OO);
          const uO = HM(SO),
            kO = new MutationObserver((OO => {
              OO.some((OO => {
                const DO = OO.target instanceof Element ? OO.target : OO.target.parentElement;
                return !(null !== DO && void 0 !== DO && DO.closest(".SecretSantaClock"))
              })) && SO()
            }));
          kO.observe(OO, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const aO = new MutationObserver((OO => {
              OO.some((OO => OO.target instanceof Element && OO.target.classList.contains("Chat"))) && SO()
            })),
            QO = document.querySelector(".TopLeftElements");
          return QO && aO.observe(QO, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", HO), () => {
            IO.disconnect(), uO(), kO.disconnect(), aO.disconnect(), window.removeEventListener("resize", HO), DO.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [OO])
      }(QO), (0, JO.jsxs)("div", {
        ref: gO,
        className: "SecretSantaTop",
        children: [(0, JO.jsxs)(uD.b, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, JO.jsx)(kM, {
            endsAt: TO,
            rush: uO
          }), MO && (0, JO.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, JO.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, JO.jsx)(tO.b, {
                name: "star"
              }), " ", MO.santaStatusPoints]
            }, MO.santaStatusPoints), (0, JO.jsx)("span", {
              className: "SecretSantaRank",
              children: aO("secretSantaHud:rank", {
                rank: MO.santaStatusRank,
                players: MO.santaStatusPlayers
              })
            })]
          })]
        }), MO && (0, JO.jsx)(aM, {
          status: MO,
          bells: HO,
          treeLitAt: IO
        }), (0, JO.jsx)(rD, {
          controller: DO
        }), (0, JO.jsx)(pD, {
          controller: DO
        }), (0, JO.jsx)(mD, {
          shownAt: kO
        }), (0, JO.jsx)(lD, {
          controller: DO
        })]
      })
    }));

    function kM(OO) {
      let {
        endsAt: DO,
        rush: MO
      } = OO;
      const TO = (0, kD.i)(DO);
      return 0 === DO ? (0, JO.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, JO.jsxs)("span", {
        className: uO()("SecretSantaClock", {
          Rush: MO,
          Urgent: TO <= 30
        }),
        children: [(0, JO.jsx)(tO.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, JO.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, kD.d)(TO)
        }, MO ? TO : void 0)]
      })
    }
    const aM = (0, SO.memo)((function(OO) {
      let {
        status: DO,
        bells: MO,
        treeLitAt: TO
      } = OO;
      const {
        t: SO
      } = (0, LO.E)(), HO = Math.min(2, Math.max(0, DO.santaStatusHunters)), IO = DO.santaStatusScarf, uO = (0, JO.jsx)(jD, {
        scarf: IO,
        hat: DO.santaStatusHat
      });
      let kO = (0, JO.jsx)("span", {
        children: eD(SO("secretSantaHud:youWearLook", {
          look: ZD
        }), uO)
      });
      if (DO.santaStatusKnown) {
        const OO = DO.santaStatusHatKnown ? eD(SO("secretSantaHud:spottedLook", {
          look: ZD
        }), uO) : eD(SO("secretSantaHud:spottedScarf", {
          scarf: ZD
        }), (0, JO.jsx)(UD, {
          scarf: IO
        }));
        kO = (0, JO.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, JO.jsx)(tO.b, {
            name: "eye"
          }), " ", OO]
        })
      }
      let aO = null;
      return 0 !== TO ? aO = (0, JO.jsx)(FD, {
        litAt: TO,
        hunters: HO
      }) : 0 !== MO ? aO = (0, JO.jsx)(GD, {
        bells: MO
      }) : HO > 0 && (aO = (0, JO.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, JO.jsx)(tO.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", SO(1 === HO ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, JO.jsxs)(uD.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [aO, kO]
      }, HO)
    }));
    var QM = MO(3911);
    const LM = [226, 36, 52],
      gM = [246, 250, 255],
      zM = [168, 214, 255],
      EM = [24, 24, 28],
      PM = [44, 44, 50],
      xM = [112, 112, 122],
      XM = [255, 112, 36];

    function pM(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [OO[0], OO[1], OO[2], MO],
        maxColor: [DO[0], DO[1], DO[2], MO]
      }, {
        timeFraction: 1,
        minColor: [OO[0], OO[1], OO[2], 0],
        maxColor: [DO[0], DO[1], DO[2], 0]
      }]
    }

    function wM(OO, DO, MO) {
      let [TO, SO, HO] = OO;
      return {
        pos1: [TO - DO, SO, HO - DO],
        pos2: [TO + DO, SO + MO, HO + DO]
      }
    }

    function CM(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const MO = .45 * DO;
      return [{
        texture: "square_particle",
        ...wM(OO, MO, 1.4 * DO),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * DO,
        maxSize: .34 * DO,
        manualEmitCount: Math.round(26 * DO),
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
        colorGradients: pM(PM, xM, .95),
        hideDist: 48,
        blendMode: QM.h.Standard
      }, {
        texture: "square_particle",
        ...wM(OO, .6 * MO, 1.2 * DO),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * DO),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [EM[0], EM[1], EM[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [EM[0], EM[1], EM[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: QM.h.Standard
      }, {
        texture: "glint",
        ...wM(OO, .7 * MO, 1.2 * DO),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * DO),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: pM(XM, LM),
        hideDist: 48,
        blendMode: QM.h.Add
      }]
    }

    function ZM(OO, DO) {
      return {
        texture: "glint",
        ...wM(OO, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: DO,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: pM(gM, zM),
        hideDist: 16,
        blendMode: QM.h.Add
      }
    }
    var KM = MO(96);
    const UM = "harp_pling",
      sM = "cloth1",
      AM = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      RM = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      jM = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      eM = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      yM = "keysJingle",
      iM = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      YM = [.6, 1.35],
      WM = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function fM(OO, DO) {
      return 1 === DO ? OO : {
        ...OO,
        manualEmitCount: Math.max(1, Math.round(OO.manualEmitCount * DO))
      }
    }
    class NM {
      constructor(OO, DO) {
        this.api = OO, this.localPlayerId = DO, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, KM.isMobile)() ? .6 : 1, OO.preloadSounds([UM, yM, sM])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(OO) {
        const DO = this.hint;
        this.hint = OO, "none" !== OO.santaHintState && (DO && DO.santaHintContract === OO.santaHintContract ? null === DO.santaHintScarf && null !== OO.santaHintScarf ? this.play(RM) : null === DO.santaHintHat && null !== OO.santaHintHat && this.play(jM) : this.play(AM))
      }
      receiveStatus(OO) {
        (OO.santaStatusKnown && !this.spotted || OO.santaStatusHatKnown && !this.hatSpotted) && this.play(eM), this.spotted = OO.santaStatusKnown, this.hatSpotted = OO.santaStatusHatKnown;
        const DO = !0 === OO.santaStatusRush;
        if (DO !== this.rush) {
          if (this.rush = DO, DO) {
            const [OO, DO] = YM;
            this.api.playSound(this.localPlayerId, yM, OO, DO), this.play(WM)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, sM, .5, 1.2)
      }
      setBells(OO) {
        this.bells = OO;
        const DO = iM[OO],
          [MO, TO] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((OO, SO) => {
          var HO;
          const [IO, uO] = null !== (HO = DO[SO]) && void 0 !== HO ? HO : [0, 1], kO = Math.min(1, IO * MO), aO = uO * TO;
          var QO;
          (0 === kO && OO.target > 0 && OO.sound && this.stopLater(OO), OO.target = kO, kO > 0 && aO !== OO.rate) && (OO.rate = aO, null === (QO = OO.sound) || void 0 === QO || QO.rate(aO))
        }))
      }
      receiveFx(OO) {
        let {
          santaFxKind: DO,
          santaFxAt: MO
        } = OO;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === DO) MO && this.burst(CM(MO));
          else if ("toTunnel" === DO) this.later(300, (() => {
          const [OO, DO, MO] = this.ahead();
          this.burst([ZM([OO, DO - 1, MO], 36)])
        }));
        else {
          const [OO, DO, MO] = this.ahead();
          this.burst(CM([OO, DO - .6, MO], .8))
        }
      }
      frame(OO) {
        const {
          cameraPosition: DO,
          cameraDirection: MO
        } = OO;
        this.camera[0] = DO[0], this.camera[1] = DO[1], this.camera[2] = DO[2], this.look[0] = MO[0], this.look[1] = MO[1], this.look[2] = MO[2];
        const TO = performance.now(),
          SO = Math.min(.1, (TO - (this.lastFrameAt || TO)) / 1e3);
        this.lastFrameAt = TO;
        for (const IO of this.layers) {
          if (0 === IO.volume && 0 === IO.target && !IO.sound) continue;
          IO.target > 0 && !IO.sound && (IO.sound = this.api.playSound(this.localPlayerId, yM, 0, IO.rate, void 0, !0));
          const OO = (IO.target > IO.volume ? 3 : 1.2) * SO;
          var HO;
          if (IO.volume = IO.target > IO.volume ? Math.min(IO.target, IO.volume + OO) : Math.max(IO.target, IO.volume - OO), IO.volume <= 0 && 0 === IO.target) this.silence(IO);
          else null === (HO = IO.sound) || void 0 === HO || HO.setRelativeVolume(IO.volume)
        }
      }
      dispose() {
        for (const OO of this.timers) window.clearTimeout(OO);
        this.timers.clear();
        for (const OO of this.layers) OO.target = 0, this.silence(OO)
      }
      silence(OO) {
        var DO;
        null === (DO = OO.sound) || void 0 === DO || DO.stop(), OO.sound = null, OO.volume = 0
      }
      stopLater(OO) {
        const DO = OO.sound,
          MO = window.setTimeout((() => {
            this.timers.delete(MO), OO.sound === DO && 0 === OO.target && this.silence(OO)
          }), OO.volume / 1.2 * 1e3 + 150);
        this.timers.add(MO)
      }
      ahead() {
        const [OO, DO, MO] = this.camera, [TO, SO, HO] = this.look;
        return [OO + 1.8 * TO, DO + 1.8 * SO - .35, MO + 1.8 * HO]
      }
      later(OO, DO) {
        const MO = window.setTimeout((() => {
          this.timers.delete(MO), DO()
        }), OO);
        this.timers.add(MO)
      }
      play(OO) {
        for (const [DO, MO, TO] of OO) 0 === DO ? this.api.playSound(this.localPlayerId, UM, MO, TO) : this.later(DO, (() => {
          this.api.playSound(this.localPlayerId, UM, MO, TO)
        }))
      }
      burst(OO) {
        for (const DO of OO) this.api.playParticleEffect(fM(DO, this.particleShare))
      }
    }
    class lM {
      constructor(OO) {
        this.api = OO, this.wait = null
      }
      iL(OO) {
        const DO = performance.now();
        this.wait = {
          min: OO.santaFlyoverMin,
          max: OO.santaFlyoverMax,
          start: OO.santaFlyoverStart,
          until: DO + OO.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: DO
        }
      }
      frame(OO) {
        const DO = this.wait;
        if (!DO) return;
        const MO = performance.now(),
          TO = MO - DO.lastFrameAt;
        DO.lastFrameAt = MO, MO > DO.until ? this.wait = null : null !== DO.loadedAt ? (DO.settledFrames = TO <= 60 ? DO.settledFrames + 1 : 0, DO.settledFrames >= 6 && MO - DO.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : OO && this.isLoaded(DO, OO) && (DO.loadedAt = MO)
      }
      isLoaded(OO, DO) {
        let {
          min: MO,
          max: TO,
          start: SO
        } = OO;
        if (DO[0] < MO[0] || DO[0] > TO[0] || DO[2] < MO[2] || DO[2] > TO[2]) return !1;
        const HO = nO.g.UL,
          IO = OO => OO.map((OO => Math.floor(OO / HO))),
          uO = [IO(DO), IO(SO)],
          [kO, aO] = [IO(MO), IO(TO)];
        for (let QO = kO[0]; QO <= aO[0]; QO++)
          for (let OO = kO[1]; OO <= aO[1]; OO++)
            for (let DO = kO[2]; DO <= aO[2]; DO++) {
              if (uO.some((MO => {
                  let [TO, SO, HO] = MO;
                  return (QO - TO) ** 2 + (OO - SO) ** 2 + (DO - HO) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(QO * HO, OO * HO, DO * HO)) return !1
            }
        return !0
      }
    }
    var dM = MO(1624);
    class qM {
      constructor(OO) {
        this.api = OO, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.xL()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.xL()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.xL()
      }
      resend() {
        this.sent = null, this.xL()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      xL() {
        var OO, DO, MO;
        const TO = (0, dM.fb)().gameRender(),
          SO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.backing) && void 0 !== OO ? OO : null === TO || void 0 === TO ? void 0 : TO.canvas,
          HO = null !== (DO = null === SO || void 0 === SO ? void 0 : SO.width) && void 0 !== DO ? DO : 0,
          IO = null !== (MO = null === SO || void 0 === SO ? void 0 : SO.height) && void 0 !== MO ? MO : 0;
        if (HO <= 0 || IO <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const uO = window.innerWidth / window.innerHeight,
          kO = function(OO, DO) {
            const MO = Math.max(OO, DO);
            return MO < 1400 ? Math.pow(1400 / MO, .45) : 1
          }(HO, IO),
          aO = this.sent;
        if (aO && Math.abs(uO / aO.aspect - 1) < .02 && Math.abs(kO / aO.tagScale - 1) < .02) return;
        this.sent = {
          aspect: uO,
          tagScale: kO
        };
        const QO = {
          santaViewAspect: uO,
          santaTagScale: kO
        };
        this.api.sendMessageToServer("secretSantaView", QO)
      }
    }
    var hM = MO(66928),
      rM = MO(66937),
      cM = MO(41918);
    const JM = [{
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
      BM = (0, SO.memo)((function() {
        const {
          t: OO
        } = (0, LO.E)();
        return (0, JO.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [JM.map((DO => {
            let {
              icon: MO,
              title: TO,
              line: SO,
              points: HO
            } = DO;
            return (0, JO.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, JO.jsx)(uD.b, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, JO.jsx)(tO.b, {
                  name: MO
                })
              }), (0, JO.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, JO.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: OO(TO)
                }), (0, JO.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: OO(SO, {
                    points: HO
                  })
                })]
              })]
            }, TO)
          })), (0, JO.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, JO.jsx)(tO.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, JO.jsx)("span", {
              children: OO("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      mM = "secretSantaIntroShown";
    class FM {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = OO => {
          this.element = OO, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(OO) {
        this.armedUntil = performance.now() + OO + 3e3
      }
      close() {
        const OO = performance.now();
        this.closable(OO) && this.fadeOut(OO, 1)
      }
      frame(OO) {
        const DO = performance.now(),
          MO = this.snowAlpha(DO);
        if ("off" === this.stage) {
          if (!(MO >= 1 && (!OO || DO < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", DO)
        }
        const TO = Math.min(1, (DO - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (MO >= 1) return void this.draw(TO);
          if (!(DO < this.armedUntil)) return MO > 0 ? void this.draw(TO * MO) : (this.setStage("off", DO), void this.draw(0));
          this.armedUntil = 0, this.startIntro(DO, TO)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(DO)), this.snowCleared ||= MO <= 0, !(DO >= this.introUntil || this.snowCleared && MO > 0)) return void this.draw(TO);
          this.fadeOut(DO, this.drawn)
        }
        const SO = this.outFrom * (1 - (DO - this.stageAt) / 200);
        SO <= 0 && this.setStage("off", DO), this.draw(Math.max(0, SO))
      }
      closable(OO) {
        return "intro" === this.stage && OO - this.stageAt >= 1e3
      }
      setStage(OO, DO) {
        this.stage = OO, this.stageAt = DO, this.drawClosable(!1)
      }
      startIntro(OO, DO) {
        const MO = this.introCount();
        QO.g.setItem(mM, MO + 1), this.introUntil = OO + (MO < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", OO), this.stageAt = OO - 300 * DO
      }
      fadeOut(OO, DO) {
        this.outFrom = Math.max(0, DO), this.setStage("out", OO)
      }
      introCount() {
        var OO;
        return null !== (OO = QO.g.getItem(mM)) && void 0 !== OO ? OO : 0
      }
      snowAlpha(OO) {
        var DO, MO, TO, SO;
        (null === (DO = this.fade) || void 0 === DO || !DO.isConnected) && OO - this.fadeLookedAt >= 250 && (this.fadeLookedAt = OO, this.fade = document.querySelector(`[${cM.d}]`));
        const HO = null === (MO = this.fade) || void 0 === MO ? void 0 : MO.style;
        if (!HO || "none" === HO.display) return 0;
        const IO = null !== (TO = null === (SO = HO.backgroundColor.match(/\d+/g)) || void 0 === SO ? void 0 : SO.slice(0, 3).map(Number)) && void 0 !== TO ? TO : [];
        return 3 === IO.length && IO.every((OO => OO >= 200)) && Number(HO.opacity) || 0
      }
      draw(OO) {
        const DO = Math.round(100 * OO) / 100;
        this.element && DO !== this.drawn && (this.drawn = DO, this.element.style.opacity = String(DO), this.element.style.display = DO > 0 ? "flex" : "none")
      }
      drawClosable(OO) {
        this.element && OO !== this.drawnClosable && (this.drawnClosable = OO, this.element.classList.toggle("Closable", OO))
      }
    }
    const tM = (0, SO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        const {
          t: MO
        } = (0, LO.E)(), {
          isTouchScreen: TO
        } = (0, kO.n)(["isTouchScreen"]), HO = (0, aO.u)();
        return (0, SO.useEffect)((() => {
          const OO = () => {
            DO.close()
          };
          return window.addEventListener("pointerdown", OO, !0), () => {
            window.removeEventListener("pointerdown", OO, !0)
          }
        }), [DO]), (0, JO.jsx)("div", {
          ref: DO.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, JO.jsxs)(uD.b, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, JO.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, JO.jsx)(tO.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), MO("secretSantaHud:titleName")]
            }), (0, JO.jsx)(BM, {}), !HO && (0, JO.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, JO.jsx)(tO.b, {
                name: TO ? "hand-back-point-up" : "computer-mouse"
              }), MO(TO ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      oM = "SecretSantaMode";

    function vM(OO) {
      document.body.classList.toggle("SecretSantaPodium", OO)
    }
    const VM = function(OO, DO, MO, TO) {
      let {
        localPlayerId: IO
      } = TO;
      const uO = new rO((() => {
          var OO;
          null === (OO = gO) || void 0 === OO || OO.wrapStarted()
        })),
        kO = new FM,
        aO = [0, 0, 0];
      let QO = null,
        LO = null,
        gO = null,
        zO = null,
        EO = null,
        PO = null,
        xO = null,
        XO = null;
      const pO = OO => {
          QO && null !== OO && OO !== IO && !XO && (XO = {
            target: OO,
            at: performance.now(),
            first: null
          })
        },
        wO = (OO, DO) => {
          XO = null, uO.pressGift(OO.at, DO)
        },
        CO = (OO, DO, MO) => {
          const TO = [0, 0, 0];
          MO && OO.readDrawnPosition(DO.target, TO) ? DO.first ? wO(DO, function(OO, DO, MO, TO) {
            const SO = MO[0] - OO[0],
              HO = MO[1] - OO[1],
              IO = MO[2] - OO[2],
              uO = Math.hypot(SO, HO, IO);
            return 0 === uO || TO <= 0 ? {
              distance: uO,
              awaySpeed: 0
            } : {
              distance: uO,
              awaySpeed: (SO * (MO[0] - DO[0]) + HO * (MO[1] - DO[1]) + IO * (MO[2] - DO[2])) / uO / TO
            }
          }(MO, DO.first.pos, TO, (performance.now() - DO.first.at) / 1e3)) : DO.first = {
            pos: TO,
            at: performance.now()
          } : wO(DO, null)
        };
      return {
        onCreate: OO => {
          QO = OO, document.body.classList.add(oM), gO = new NM(OO, IO), zO = new hM.b(OO, rM.f), EO = new lM(OO), PO = new qM(OO);
          const DO = new TD(OO, (DO => {
            const MO = {
              santaGiveTarget: DO
            };
            OO.sendMessageToServer("secretSantaGive", MO), pO(DO)
          }));
          xO = DO, LO = (0, HO.P)((0, SO.createElement)(SO.Fragment, null, (0, SO.createElement)(DM, {
            controller: uO
          }), (0, SO.createElement)(bO, {
            controller: uO,
            aim: DO
          }), (0, SO.createElement)(mO, {
            controller: uO
          }), (0, SO.createElement)(tM, {
            controller: kO
          })))
        },
        onClose: () => {
          var OO, DO, MO, TO, SO;
          document.body.classList.remove(oM), vM(!1), null === (OO = LO) || void 0 === OO || OO(), LO = null, uO.dispose(), null === (DO = gO) || void 0 === DO || DO.dispose(), gO = null, null === (MO = zO) || void 0 === MO || MO.dispose(), zO = null, EO = null, null === (TO = PO) || void 0 === TO || TO.dispose(), PO = null, null === (SO = xO) || void 0 === SO || SO.dispose(), xO = null, QO = null
        },
        onPlayerAltAction: (OO, DO, MO, TO, SO, HO) => {
          pO(HO)
        },
        onPlayerAttackEntity: (OO, DO) => {
          pO(DO)
        },
        onAfterRender: (OO, DO) => {
          var MO, TO, SO, HO, LO;
          const PO = null !== (MO = QO) && void 0 !== MO && MO.readDrawnPosition(IO, aO) ? aO : null;
          XO && QO && CO(QO, XO, PO), null === (TO = xO) || void 0 === TO || TO.frame(DO, PO, uO.getView().naughtyEndsAt > performance.now()), uO.frame(DO.cameraHeading, PO), null === (SO = gO) || void 0 === SO || SO.frame(DO), null === (HO = zO) || void 0 === HO || HO.onAfterRender(DO.cameraPosition), null === (LO = EO) || void 0 === LO || LO.frame(PO), kO.frame(uO.getView().shown)
        },
        onReceivedMessageFromServer: (OO, DO) => {
          var MO;
          if ("secretSantaHint" === OO) uO.receiveHint(DO), null === (MO = gO) || void 0 === MO || MO.receiveHint(DO);
          else if ("secretSantaStatus" === OO) {
            var TO;
            uO.receiveStatus(DO), null === (TO = gO) || void 0 === TO || TO.receiveStatus(DO)
          } else if ("secretSantaWrap" === OO) {
            XO && wO(XO, null);
            const {
              santaWrapMs: OO,
              santaWrapDone: MO
            } = DO;
            uO.receiveWrap(OO, MO)
          } else if ("secretSantaMarket" === OO) {
            var SO;
            null === (SO = gO) || void 0 === SO || SO.reset(), uO.receiveMarket(DO)
          } else if ("secretSantaBells" === OO) {
            var HO;
            const {
              santaBellsLevel: OO
            } = DO;
            uO.receiveBells(OO), null === (HO = gO) || void 0 === HO || HO.setBells(OO)
          } else if ("secretSantaFx" === OO) {
            var IO;
            const OO = DO;
            "toTunnel" === OO.santaFxKind && uO.snowBlink(), null === (IO = gO) || void 0 === IO || IO.receiveFx(OO)
          } else if ("secretSantaTip" === OO) uO.tips.iL(DO.santaTipMoment);
          else if ("secretSantaFlyover" === OO) {
            var aO, LO;
            if (null === (aO = EO) || void 0 === aO || aO.iL(DO), kO.receiveFlyover(DO.santaFlyoverWaitMs), kO.isFirstMatches()) null === (LO = QO) || void 0 === LO || LO.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === OO) {
            const {
              santaPodiumShown: OO
            } = DO;
            var zO;
            if (vM(OO), !OO) null === (zO = PO) || void 0 === zO || zO.resend()
          }
        }
      }
    }
  },
  67061: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      c: () => SO
    });
    var TO = MO(390);
    const SO = (0, TO.Jb)([0, 0, -1]),
      HO = [{
        name: "S",
        bearing: (0, TO.Jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, TO.Jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: SO
      }, {
        name: "W",
        bearing: (0, TO.Jb)([1, 0, 0])
      }]
  },
  67066: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      e: () => HO
    });
    var TO = MO(67061);

    function SO(OO, DO, MO) {
      return [100 * (MO.mapMaxX - OO) / (MO.mapMaxX - MO.mapMinX), 100 * (DO - MO.mapMinZ) / (MO.mapMaxZ - MO.mapMinZ)]
    }

    function HO(OO, DO, MO, HO) {
      const [IO, uO] = SO(OO, DO, HO), kO = TO.c - MO;
      return {
        rotation: kO,
        transform: `rotate(${kO}rad) translate(-${IO}%, -${uO}%)`
      }
    }
  },
  66430: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => HO
    });
    const TO = 1 / .6,
      SO = {
        kind: "smokePuff"
      };
    class HO {
      constructor(OO, DO, MO) {
        this.style = OO, this.capacity = DO, this.half = MO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, DO, MO) {
        var TO;
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (MO === this.lastFrame) return !1;
        if (this.lastFrame = MO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const HO = null !== (TO = this.particles) && void 0 !== TO ? TO : this.make(OO, DO, MO);
        return HO && (HO.moveTo(DO, this.half), HO.emit(SO)), !0
      }
      make(OO, DO, MO) {
        if (MO - this.failedFrame < this.retryFrames && MO >= this.failedFrame) return null;
        const HO = OO.createParticles(function(OO, DO) {
          var MO;
          const [
            [HO, IO, uO],
            [kO, aO, QO]
          ] = OO.colours, [LO, gO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, zO = {
            minColor: [HO, IO, uO, LO],
            maxColor: [kO, aO, QO, gO]
          }, EO = [{
            timeFraction: 0,
            ...zO
          }];
          return OO.hold && EO.push({
            timeFraction: OO.hold,
            ...zO
          }), EO.push({
            timeFraction: 1,
            minColor: [HO, IO, uO, 0],
            maxColor: [kO, aO, QO, 0]
          }), {
            texture: null !== (MO = OO.texture) && void 0 !== MO ? MO : OO.soft ? SO : "square_particle",
            capacity: DO,
            minLifeTime: OO.life[0] / TO,
            maxLifeTime: OO.life[1] / TO,
            minEmitPower: OO.power[0] * TO,
            maxEmitPower: OO.power[1] * TO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * TO * TO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: EO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: DO,
          half: this.half
        });
        return HO.isLive() ? (this.retryFrames = 0, this.particles = HO, HO) : (HO.dispose(), this.failedFrame = MO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66928: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(96);
    class SO {
      constructor(OO, DO) {
        this.api = OO, this.style = DO, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, TO.isMobile)() ? DO.touch : DO.desktop;
        const {
          half: MO,
          low: SO,
          high: HO
        } = DO.box;
        this.boxHalfExtents = [MO, (HO - SO) / 2, MO]
      }
      onAfterRender(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const MO = performance.now(),
          TO = 0 === this.lastMs ? 0 : Math.min(MO - this.lastMs, 250) / 1e3;
        this.lastMs = MO;
        const {
          half: SO,
          low: HO,
          high: IO
        } = this.style.box, uO = Math.hypot(OO[0] - this.last[0], OO[1] - this.last[1], OO[2] - this.last[2]) > SO;
        if (this.last[0] = OO[0], this.last[1] = OO[1], this.last[2] = OO[2], uO && this.dispose(), (uO || MO >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = MO + 250, this.roofed = this.hasRoof(OO)), !this.api.particlesEnabled()) return void this.dispose();
        const kO = this.tier.perS * DO;
        if (this.roofed || kO <= 0) return void(this.budget = 0);
        const aO = this.at;
        let QO;
        aO[0] = OO[0], aO[1] = OO[1] + (HO + IO) / 2, aO[2] = OO[2], this.system ? (this.budget = Math.min(this.budget + kO * TO, kO / 4), QO = Math.floor(this.budget), this.budget -= QO) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: aO,
          half: this.boxHalfExtents
        }), QO = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), QO > 0 && (this.system.moveTo(aO, this.boxHalfExtents), this.system.emit(QO))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var OO;
        null === (OO = this.system) || void 0 === OO || OO.dispose(), this.system = null
      }
      hasRoof(OO) {
        let [DO, MO, TO] = OO;
        const SO = Math.floor(DO),
          HO = Math.floor(TO);
        let IO = 0;
        for (let uO = Math.floor(MO) + 1; uO <= Math.floor(MO) + this.style.box.high; uO++)
          if (IO = this.api.isSolidToPlayerBlockId(this.api.getBlockId(SO, uO, HO)) ? IO + 1 : 0, IO >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66937: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      f: () => kO
    });
    var TO = MO(3911),
      SO = MO(66430);

    function HO(OO, DO, MO, TO) {
      let [SO, HO, IO] = OO;
      return [{
        timeFraction: 0,
        minColor: [SO, HO, IO, 0]
      }, {
        timeFraction: MO,
        minColor: [SO, HO, IO, DO]
      }, {
        timeFraction: TO,
        minColor: [SO, HO, IO, DO]
      }, {
        timeFraction: 1,
        minColor: [SO, HO, IO, 0]
      }]
    }
    const IO = [8, 12],
      uO = .3,
      kO = {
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
          minLifeTime: IO[0] / SO.c,
          maxLifeTime: IO[1] / SO.c,
          minEmitPower: 1.1 * SO.c * .8,
          maxEmitPower: 1.1 * SO.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [uO, -1, uO],
          colorGradients: HO([245, 250, 255], .9, .12, .85),
          blendMode: TO.h.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      aO = [.9, 1.2],
      QO = [.04, .1],
      LO = {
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
          minLifeTime: aO[0] / SO.c,
          maxLifeTime: aO[1] / SO.c,
          minEmitPower: 14 * SO.c * .9,
          maxEmitPower: 14 * SO.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [QO[0], -1, QO[0]],
          dir2: [QO[1], -1, QO[1]],
          colorGradients: HO([190, 210, 235], .6, .08, .9),
          blendMode: TO.h.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);