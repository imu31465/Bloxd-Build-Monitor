export const id = 318;
export const ids = [318];
export const modules = {
  44079: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => ae
    });
    const tN = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var ON = eN(77),
      VN = eN(4036),
      uN = eN(1354),
      KN = eN.n(uN),
      HN = eN(21),
      FN = eN(1729),
      fN = eN(40),
      rN = eN(1441),
      dN = eN(40580),
      LN = eN(1791),
      BN = eN(27);
    var jN = eN(42765),
      TN = eN(42760);
    const hN = 2 * Math.PI * 17;

    function RN(NN, nN, eN) {
      const {
        santaMarketMinX: tN,
        santaMarketMinZ: ON,
        santaMarketSize: VN
      } = NN;
      return (0, TN.e)(nN, eN, {
        mapMinX: tN,
        mapMaxX: tN + VN,
        mapMinZ: ON,
        mapMaxZ: ON + VN
      })
    }

    function XN(NN) {
      const nN = 100 / 3;
      return [NN % 3 * nN, Math.floor(NN / 3) * nN]
    }

    function YN(NN, nN, eN) {
      return function(NN, nN, eN, tN, ON) {
        const VN = eN / 3,
          uN = NN => Math.min(2, Math.max(0, Math.floor(NN / VN)));
        return 3 * uN(ON - nN) + 2 - uN(tN - NN)
      }(NN.santaMarketMinX, NN.santaMarketMinZ, NN.santaMarketSize, nN, eN)
    }
    const gN = "secretSantaDistrictEntered",
      JN = "data-here";
    class iN {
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
      update(NN, nN, eN, tN, ON) {
        const VN = performance.now(),
          uN = 100 / NN.santaMarketSize,
          KN = 4 + .008 * Math.min(1e3, VN - this.lastAt),
          HN = Math.hypot(nN - this.lastLeft, eN - this.lastTop) > KN * uN;
        this.lastLeft = nN, this.lastTop = eN, this.lastAt = VN;
        const FN = HN ? -1 : this.here,
          fN = function(NN, nN, eN, tN, ON) {
            if (NN >= 0) {
              const nN = 100 / 3,
                [VN, uN] = XN(NN);
              if (eN >= VN - ON && eN <= VN + nN + ON && tN >= uN - ON && tN <= uN + nN + ON) return NN
            }
            return nN
          }(FN, tN, nN, eN, 1.5 * uN);
        if (fN !== this.here) {
          var rN, dN;
          this.here = fN;
          const nN = NN.santaMarketDistricts[fN];
          FN >= 0 && VN - (null !== (rN = this.bannerAt[fN]) && void 0 !== rN ? rN : -1 / 0) >= 8e3 ? (this.bannerAt[fN] = VN, this.bannerSeq++, this.setBanner({
            key: nN,
            seq: this.bannerSeq,
            at: VN
          })) : (null === (dN = this.getBanner()) || void 0 === dN ? void 0 : dN.key) !== nN && this.setBanner(null)
        }
        var LN, BN;
        this.here !== this.drawnHere && (null === (LN = this.drawnCell) || void 0 === LN || LN.removeAttribute(JN), this.drawnCell = ON.querySelector(`[data-district="${this.here}"]`), null === (BN = this.drawnCell) || void 0 === BN || BN.setAttribute(JN, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(NN) {
        null === NN && null === this.banner || (this.banner = NN, BN.k.dr(gN, NN))
      }
    }
    const wN = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      ZN = ["blend", "clues", "bells", "tree", "coal"],
      bN = "secretSantaGiftedTipNext";
    const GN = "secretSantaTipChanged";
    class sN {
      constructor() {
        this.shown = null, this.count = 0, this.xO = null, this.hideTimer = null
      }
      vr(NN) {
        this.clearTimers(), this.xO = setTimeout((() => {
          var nN;
          this.xO = null;
          const {
            tip: eN,
            next: tN
          } = function(NN, nN) {
            if ("caught" === NN || "coaled" === NN) return {
              tip: NN,
              next: nN
            };
            const eN = nN % ZN.length;
            return {
              tip: ZN[eN],
              next: eN + 1
            }
          }(NN, null !== (nN = fN.h.getItem(bN)) && void 0 !== nN ? nN : 0);
          "gifted" === NN && fN.h.setItem(bN, tN), this.showNow(eN)
        }), 700)
      }
      show(NN) {
        this.clearTimers(), this.showNow(NN)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(NN) {
        this.set({
          tip: NN,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(NN) {
        NN !== this.shown && (this.shown = NN, BN.k.dr(GN, NN))
      }
      clearTimers() {
        this.xO && (clearTimeout(this.xO), this.xO = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class cN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = NN, this.minSpanMs = nN, this.element = null, this.animation = null
      }
      bind(NN, nN, eN) {
        this.element = NN, this.run(nN, eN)
      }
      run(NN) {
        var nN;
        let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (nN = this.animation) || void 0 === nN || nN.cancel(), this.animation = null, !this.element || null === NN) return;
        const tN = Math.max(1, eN, this.minSpanMs),
          ON = tN - eN,
          VN = NN => Math.max(0, Math.min(1, NN / tN));
        this.animation = this.element.animate([this.at(VN(Math.max(0, NN) + ON)), this.at(VN(ON))], {
          duration: Math.max(1, NN),
          fill: "forwards"
        })
      }
    }

    function oN() {
      return new cN((NN => ({
        opacity: .5 + .5 * NN
      })), 5e3)
    }
    class yN {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(NN, nN, eN) {
        var tN, ON;
        this.forgetOldRoundTrips(NN);
        const VN = NN - this.lastPressAt;
        if (this.lastPressAt = NN, VN < this.quietMs() || this.awaitingTimedOut(NN) || "idle" !== this.state || eN || NN < this.cooldownUntil || null === nN) return 0;
        const uN = Math.max(0, nN.awaySpeed) * ((null !== (tN = this.averageRoundTrip) && void 0 !== tN ? tN : 300) / 1e3);
        return nN.fL + uN > 5 ? 0 : (this.state = "predicted", this.predictedAt = NN, 500 + (null !== (ON = this.averageRoundTrip) && void 0 !== ON ? ON : 0))
      }
      vr(NN, nN, eN) {
        const tN = nN > 0 || !eN,
          ON = "predicted" === this.state;
        return eN && (this.cooldownUntil = NN + 1e3), tN && ON ? this.learnRoundTrip(NN, NN - this.predictedAt) : tN && this.awaitingTimedOut(NN) && (this.timedOutPressAt = null), nN > 0 ? (this.state = "confirmed", ON ? null : {
          kind: "start",
          ms: nN
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: eN
        })
      }
      expired(NN) {
        var nN;
        return !("predicted" !== this.state || NN - this.predictedAt < 1200 + (null !== (nN = this.averageRoundTrip) && void 0 !== nN ? nN : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(NN, NN - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var NN;
        const nN = this.recentRoundTrips.reduce(((NN, nN) => {
          let {
            ms: eN
          } = nN;
          return Math.max(NN, eN)
        }), null !== (NN = this.averageRoundTrip) && void 0 !== NN ? NN : 0);
        return Math.max(300, nN > 0 ? 1.5 * nN + 300 : 1e3)
      }
      awaitingTimedOut(NN) {
        return null !== this.timedOutPressAt && NN - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(NN) {
        for (; this.recentRoundTrips.length > 0 && NN - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(NN, nN) {
        const eN = Math.min(2e3, Math.max(0, nN));
        this.averageRoundTrip = null === this.averageRoundTrip ? eN : this.averageRoundTrip + .3 * (eN - this.averageRoundTrip), this.recentRoundTrips.push({
          at: NN,
          ms: eN
        })
      }
    }
    const CN = "secretSantaHudChanged",
      MN = "SecretSantaHudShown",
      DN = "SecretSantaMatchOrFinish",
      pN = "SecretSantaNaughtyLock",
      vN = ["Wrapping", "Naughty", "Cancelled"],
      IN = {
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
    class SN {
      constructor(NN) {
        this.onWrapStart = NN, this.view = IN, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new cN((NN => ({
          strokeDashoffset: 1 - NN
        }))), this.targetGlow = oN(), this.circleFade = oN(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new yN, this.district = new iN, this.tips = new sN, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = NN => {
          this.map = NN, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = NN => {
          this.arrow = NN, this.drawnArrow = ""
        }, this.bindCountdown = NN => {
          this.countdown.bind(NN, this.hintMsLeft())
        }, this.bindTargetGlow = NN => {
          this.targetGlow.bind(NN, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = NN => {
          this.circleFade.bind(NN, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = NN => {
          var nN;
          this.stopRing(), this.ring = NN, this.ringFill = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".SecretSantaRingFill")) && void 0 !== nN ? nN : null;
          const eN = this.view.naughtyEndsAt - performance.now();
          NN && eN > 0 && this.runRing("Naughty", eN)
        }, this.bindFlash = NN => {
          var nN;
          null === (nN = this.flashAnimation) || void 0 === nN || nN.cancel(), this.flashAnimation = null, this.flash = NN
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(NN) {
        this.district.reset(), this.tips.clear(), this.dr({
          ...this.view,
          market: NN,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(NN) {
        NN !== this.view.bells && this.dr({
          ...this.view,
          bells: NN
        })
      }
      receiveHint(NN) {
        const nN = this.view.hint,
          eN = kN(this.view.nextHintAt, performance.now() + NN.santaHintNextInMs, 1e3),
          tN = eN > this.view.nextHintAt,
          ON = !nN || nN.santaHintContract !== NN.santaHintContract || nN.santaHintDistrict !== NN.santaHintDistrict || nN.santaHintCircleX !== NN.santaHintCircleX || nN.santaHintCircleZ !== NN.santaHintCircleZ,
          VN = "hunting" === NN.santaHintState && (tN || ON) ? this.view.pulse + 1 : this.view.pulse;
        VN !== this.view.pulse && (this.targetFreshAt = performance.now()), this.dr({
          ...this.view,
          hint: NN,
          nextHintAt: eN,
          pulse: VN
        }), this.restartCountdown()
      }
      receiveStatus(NN) {
        var nN, eN;
        const tN = performance.now(),
          ON = kN(this.view.endsAt, tN + NN.santaStatusMsLeft),
          VN = NN.santaStatusNaughtyMs > 0 ? kN(this.view.naughtyEndsAt, tN + NN.santaStatusNaughtyMs) : 0,
          uN = 0 !== VN && 0 === this.view.naughtyEndsAt,
          KN = null !== (nN = NN.santaStatusTreeLitInMs) && void 0 !== nN ? nN : null,
          HN = null === KN ? 0 : kN(this.view.treeLitAt, tN + KN),
          FN = !0 === NN.santaStatusRush,
          fN = FN && 0 === this.view.rushBannerAt ? tN : this.view.rushBannerAt;
        this.dr({
          ...this.view,
          status: NN,
          endsAt: ON,
          naughtyEndsAt: VN,
          treeLitAt: HN,
          rush: FN,
          rushBannerAt: fN,
          shown: NN.santaStatusMsLeft > 0
        }), this.scheduleEnd(ON - tN), uN ? this.runRing("Naughty", NN.santaStatusNaughtyMs) : 0 === VN && null !== (eN = this.ring) && void 0 !== eN && eN.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(NN, nN) {
        if (!this.view.shown) return;
        const eN = this.wrap.press(NN, nN, this.view.naughtyEndsAt > NN);
        eN > 0 && this.startWrapRing(Math.max(1, eN - (performance.now() - NN)))
      }
      receiveWrap(NN, nN) {
        const eN = this.wrap.vr(performance.now(), NN, nN);
        "start" === (null === eN || void 0 === eN ? void 0 : eN.kind) ? this.startWrapRing(eN.ms): "end" === (null === eN || void 0 === eN ? void 0 : eN.kind) && this.endWrapRing(eN.done)
      }
      snowBlink() {
        var NN, nN, eN;
        null === (NN = this.flashAnimation) || void 0 === NN || NN.cancel();
        this.flashAnimation = null !== (nN = null === (eN = this.flash) || void 0 === eN ? void 0 : eN.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== nN ? nN : null
      }
      frame(NN, nN) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: eN,
          hint: tN
        } = this.view;
        if (!this.view.shown || !eN || !nN || !this.arrow || !this.map) return;
        const [ON, VN] = RN(eN, nN[0], nN[2]), uN = Math.min(100, Math.max(0, ON)), KN = Math.min(100, Math.max(0, VN)), HN = Math.min(95, Math.max(5, uN)), FN = Math.min(95, Math.max(5, KN)), fN = Math.round(180 * function(NN) {
          return NN - jN.f
        }(NN) / Math.PI), rN = `${HN.toFixed(1)}% ${FN.toFixed(1)}% ${fN}`;
        rN !== this.drawnArrow && (this.drawnArrow = rN, this.arrow.style.left = `${HN.toFixed(1)}%`, this.arrow.style.top = `${FN.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${fN}deg)`), this.district.update(eN, uN, KN, YN(eN, nN[0], nN[2]), this.map);
        const dN = "hunting" === (null === tN || void 0 === tN ? void 0 : tN.santaHintState) ? tN : null,
          LN = null !== dN && function(NN, nN) {
            let [eN, , tN] = nN;
            const {
              santaHintCircleX: ON,
              santaHintCircleZ: VN,
              santaHintCircleR: uN
            } = NN;
            return null !== ON && null !== VN && uN > 0 && Math.hypot(eN - ON, tN - VN) <= uN
          }(dN, nN);
        LN !== this.drawnInCircle && (this.drawnInCircle = LN, this.map.toggleAttribute("data-in-circle", LN))
      }
      dispose() {
        var NN;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(DN), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (NN = this.flashAnimation) || void 0 === NN || NN.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(MN, pN), this.view = IN
      }
      dr(NN) {
        this.view = NN, document.body.classList.toggle(MN, NN.shown), document.body.classList.toggle(pN, NN.shown && 0 !== NN.naughtyEndsAt), NN.shown && (this.clearFinishEnd(), document.body.classList.add(DN)), BN.k.dr(CN, NN, !0)
      }
      scheduleEnd(NN) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.dr({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(DN)
          }), 13e3)
        }), NN)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var NN;
        return "hunting" === (null === (NN = this.view.hint) || void 0 === NN ? void 0 : NN.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const NN = this.hintMsLeft();
        this.countdown.run(NN), this.targetGlow.run(NN, this.targetFadeMs()), this.circleFade.run(NN, this.targetFadeMs())
      }
      runRing(NN, nN) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(NN);
        const [eN, tN] = "Wrapping" === NN ? [hN, 0] : [0, hN], ON = [{
          strokeDashoffset: eN
        }, {
          strokeDashoffset: tN
        }], VN = this.ringFill.animate(ON, {
          duration: nN,
          fill: "forwards"
        });
        this.ringAnimation = VN, "Naughty" === NN && (VN.onfinish = () => {
          this.ringAnimation === VN && this.stopRing()
        })
      }
      startWrapRing(NN) {
        this.runRing("Wrapping", NN), this.onWrapStart()
      }
      endWrapRing(NN) {
        const nN = this.ring;
        if (null === nN || void 0 === nN || !nN.classList.contains("Wrapping")) return;
        var eN, tN;
        NN ? null === (eN = this.ringAnimation) || void 0 === eN || eN.finish() : null === (tN = this.ringAnimation) || void 0 === tN || tN.pause();
        nN.classList.toggle("Cancelled", !NN);
        const ON = nN.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: NN ? 1.6 : .8
        }], {
          duration: NN ? 350 : 300,
          easing: NN ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = ON, ON.onfinish = () => {
          this.ringEndAnimation === ON && this.stopRing()
        }
      }
      stopRing() {
        var NN, nN, eN;
        null === (NN = this.ringAnimation) || void 0 === NN || NN.cancel(), null === (nN = this.ringEndAnimation) || void 0 === nN || nN.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (eN = this.ring) || void 0 === eN || eN.classList.remove(...vN)
      }
    }

    function kN(NN, nN) {
      return 0 === NN || nN - NN > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? nN : Math.min(NN, nN)
    }
    var UN = eN(1521);
    const QN = "secretSantaControlsShown",
      lN = (0, ON.memo)((function(NN) {
        let {
          controller: nN
        } = NN;
        const {
          isTouchScreen: eN
        } = (0, HN.s)(["isTouchScreen"]), tN = (0, FN.x)(), {
          t: VN
        } = (0, rN.D)(), uN = (0, LN.f)(CN, nN.getView()).shown, BN = (0, dN.i)(), [jN] = (0, ON.useState)((() => {
          var NN;
          return null !== (NN = fN.h.getItem(QN)) && void 0 !== NN ? NN : 0
        })), [TN, hN] = (0, ON.useState)(jN >= 2), [RN, XN] = (0, ON.useState)(!1), YN = (0, ON.useRef)(!1), gN = eN && !tN, JN = !TN && RN && uN && !gN;
        return (0, ON.useEffect)((() => {
          if (!uN || RN || TN) return;
          const NN = setTimeout((() => {
            XN(!0)
          }), 16500);
          return () => {
            clearTimeout(NN)
          }
        }), [uN, RN, TN]), (0, ON.useEffect)((() => {
          !JN || BN || YN.current || (YN.current = !0, fN.h.setItem(QN, jN + 1))
        }), [JN, BN, jN]), (0, ON.useEffect)((() => {
          !TN && RN && uN && gN && (nN.tips.show("give"), fN.h.setItem(QN, jN + 1), hN(!0))
        }), [TN, RN, uN, gN, nN, jN]), (0, dN.m)(JN ? "secretSanta" : null, BN, (() => {
          hN(!0)
        })), JN ? (0, UN.jsxs)("div", {
          className: KN()("ControlsTutorialDiv", {
            Covered: BN
          }),
          children: [(0, UN.jsx)(dN.h, {}), (0, UN.jsx)(dN.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, UN.jsx)(dN.e, {
            header: VN("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), tN && (0, UN.jsx)(dN.e, {
            header: VN("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var xN = eN(99),
      aN = eN(1709),
      PN = eN(40787),
      EN = eN(5874);

    function mN() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const WN = (0, ON.memo)((function(NN) {
      let {
        controller: nN,
        aim: eN
      } = NN;
      const tN = (0, LN.f)(CN, nN.getView()).shown,
        {
          clientEscMenuOptions: VN
        } = (0, HN.s)(["clientEscMenuOptions"]),
        uN = VN.touchActionButtons ? PN.h.Context : PN.h.Primary,
        [KN, FN] = (0, ON.useState)(mN);
      return (0, LN.e)(EN.e, (() => {
        FN(mN())
      })), tN && null !== KN && void 0 !== KN && KN.isConnected ? (0, xN.createPortal)((0, UN.jsx)(zN, {
        aim: eN,
        slot: uN
      }, uN), KN) : null
    }));

    function zN(NN) {
      let {
        aim: nN,
        slot: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)();
      return (0, UN.jsx)(PN.d, {
        ref: nN.bindKey,
        slot: eN,
        className: "SecretSantaGiveKey",
        label: tN("secretSantaHud:giveKey"),
        ...(0, PN.p)((NN => {
          NN && nN.press()
        })),
        children: (0, UN.jsx)(aN.d, {
          name: "gift"
        })
      })
    }
    var qN = eN(888);

    function AN(NN, nN, eN) {
      const tN = eN[0] - NN[0],
        ON = eN[2] - NN[2],
        VN = Math.hypot(nN[0], nN[2]);
      let uN = NN[1];
      const KN = VN > 0 ? (tN * nN[0] + ON * nN[2]) / VN : 0;
      KN > 0 && (uN += nN[1] / VN * KN), uN = Math.max(eN[1], Math.min(eN[1] + 1.8, uN));
      const HN = [tN, uN - NN[1], ON],
        FN = Math.hypot(HN[0], HN[1], HN[2]),
        fN = Math.hypot(nN[0], nN[1], nN[2]);
      if (0 === FN || 0 === fN) return 0;
      const rN = (HN[0] * nN[0] + HN[1] * nN[1] + HN[2] * nN[2]) / (FN * fN);
      return 180 * Math.acos(Math.max(-1, Math.min(1, rN))) / Math.PI
    }
    const Nn = [1, .82, .3],
      nn = qN.d.Xh * qN.d.playerEyeToHeightRatio;
    class en {
      constructor(NN, nN) {
        this.api = NN, this.give = nN, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = NN => {
          this.key = NN, this.shownCheckedAt = -1 / 0, NN || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(NN, nN, eN) {
        this.refreshShown();
        const tN = this.shown && nN && !eN ? this.oL(NN, nN) : null;
        this.setPicked(tN), null !== tN && this.drawRing(tN)
      }
      press() {
        const NN = performance.now();
        null === this.picked || NN - this.lastSentAt < 300 || (this.lastSentAt = NN, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const NN = performance.now();
        if (NN - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = NN;
          const nN = this.key;
          this.setShown(null !== nN && null !== nN.offsetParent && "visible" === getComputedStyle(nN).visibility)
        }
      }
      setShown(NN) {
        NN !== this.shown && (this.shown = NN, document.body.classList.toggle("SecretSantaGiveKeyOn", NN))
      }
      oL(NN, nN) {
        const {
          api: eN,
          drawn: tN,
          eye: ON
        } = this;
        return ON[0] = nN[0], ON[1] = nN[1] + nn, ON[2] = nN[2], this.candidates.length = 0, eN.forEachEntity((VN => {
            if (eN.isLocalPlayer(VN) || !eN.isEntityInteractable(VN) || !eN.isEntityDrawn(VN) || !eN.readDrawnPosition(VN, tN)) return;
            const uN = Math.hypot(tN[0] - nN[0], tN[1] - nN[1], tN[2] - nN[2]);
            if (uN > 5 || AN(ON, NN.cameraDirection, tN) > 90) return;
            const KN = this.feet[this.candidates.length] ??= [0, 0, 0];
            KN[0] = tN[0], KN[1] = tN[1], KN[2] = tN[2], this.candidates.push({
              id: VN,
              feet: KN,
              fL: uN
            })
          })),
          function(NN, nN, eN, tN) {
            var ON, VN;
            let uN = null,
              KN = 1 / 0;
            for (const HN of eN) {
              const eN = AN(NN, nN, HN.feet);
              eN > 20 || (eN < KN || eN === KN && null !== uN && HN.fL < uN.fL) && tN(HN) && (uN = HN, KN = eN)
            }
            return null !== (ON = null === (VN = uN) || void 0 === VN ? void 0 : VN.id) && void 0 !== ON ? ON : null
          }(NN.cameraPosition, NN.cameraDirection, this.candidates, (NN => this.canSee(ON, NN.feet)))
      }
      canSee(NN, nN) {
        const {
          api: eN
        } = this, tN = nN[0] - NN[0], ON = nN[1] + 1.2 - NN[1], VN = nN[2] - NN[2], uN = Math.ceil(Math.hypot(tN, ON, VN) / .25);
        for (let KN = 1; KN < uN; KN++) {
          const nN = KN / uN;
          if (eN.isSolidToPlayerBlockId(eN.getBlockId(Math.floor(NN[0] + tN * nN), Math.floor(NN[1] + ON * nN), Math.floor(NN[2] + VN * nN)))) return !1
        }
        return !0
      }
      setPicked(NN) {
        var nN, eN;
        NN !== this.picked && (this.picked = NN, null === (nN = this.key) || void 0 === nN || null === (eN = nN.firstElementChild) || void 0 === eN || eN.classList.toggle("Lit", null !== NN), null === NN && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(NN) {
        const {
          anchor: nN
        } = this;
        if (!this.api.readDrawnPosition(NN, nN)) return;
        nN[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const NN = [],
            nN = [];
          for (let eN = 0; eN < 40; eN++) {
            const tN = eN / 40 * Math.PI * 2,
              [ON, VN] = [Math.cos(tN), Math.sin(tN)];
            NN.push(.48 * ON, 0, .48 * VN, .66 * ON, 0, .66 * VN);
            const [uN, KN] = [2 * eN, 2 * eN + 1], [HN, FN] = [(eN + 1) % 40 * 2, (eN + 1) % 40 * 2 + 1];
            nN.push(uN, KN, FN, uN, FN, HN, uN, FN, KN, uN, HN, FN)
          }
          return {
            positions: NN,
            indices: nN
          }
        }(), {
          rgb: Nn,
          alpha: .9
        }, nN));
        const eN = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = eN, this.ringScale[2] = eN, this.api.setGameMesh(this.ring, {
          anchor: nN,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var tn = eN(40798),
      On = eN(37602),
      Vn = eN(1368),
      un = eN(40824);
    const Kn = (0, ON.memo)((function(NN) {
      let {
        controller: nN,
        naughtyEndsAt: eN
      } = NN;
      return (0, UN.jsxs)("div", {
        ref: nN.bindRing,
        className: "SecretSantaRing",
        children: [(0, UN.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, UN.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, UN.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: hN,
              strokeDashoffset: hN
            }
          })]
        }), eN > 0 && (0, UN.jsx)(Hn, {
          endsAt: eN
        })]
      })
    }));

    function Hn(NN) {
      let {
        endsAt: nN
      } = NN;
      const {
        t: eN
      } = (0, rN.D)(), tN = (0, un.l)(nN);
      return tN <= 0 ? null : (0, UN.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, UN.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, UN.jsx)(aN.d, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", eN("secretSantaHud:naughty")]
        }), (0, UN.jsx)("span", {
          children: eN("secretSantaHud:naughtyWait", {
            seconds: tN
          })
        })]
      })
    }
    const Fn = "user-magnifying-glass",
      fn = "eyes",
      rn = "tree-christmas",
      dn = {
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

    function Ln(NN) {
      return NN && dn[NN] || "snowflake"
    }
    const Bn = "SecretSantaDistrictBanner",
      jn = {
        animationDuration: "2200ms"
      },
      Tn = (0, ON.memo)((function(NN) {
        let {
          controller: nN
        } = NN;
        const {
          t: eN
        } = (0, rN.D)(), tN = (0, LN.f)(gN, nN.district.getBanner());
        return tN ? (0, UN.jsxs)("div", {
          className: KN()(Bn, `District-${tN.key}`),
          style: jn,
          children: [(0, UN.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, UN.jsx)(aN.d, {
              name: Ln(tN.key)
            })
          }), eN(`secretSantaHud:district_${tN.key}`)]
        }, tN.seq) : null
      }));
    var hn = eN(2502),
      Rn = eN(1492);
    const Xn = "\x01",
      Yn = "\x02";

    function gn(NN) {
      let {
        scarf: nN,
        className: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)();
      return (0, UN.jsxs)("span", {
        className: KN()("SecretSantaScarf", `Scarf-${nN}`, eN),
        children: [(0, UN.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), tN(`secretSantaHud:scarfName_${nN}`)]
      })
    }
    const Jn = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function wn(NN) {
      let {
        hat: nN,
        className: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)();
      return (0, UN.jsxs)("span", {
        className: KN()("SecretSantaHat", `Hat-${nN}`, eN),
        children: [(0, UN.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Jn[nN],
          alt: "",
          draggable: !1
        }), tN(`secretSantaHud:hatName_${nN}`)]
      })
    }

    function Zn(NN) {
      let {
        scarf: nN,
        hat: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)();
      return (0, UN.jsx)(UN.Fragment, {
        children: bn(tN("secretSantaHud:lookName", {
          scarf: Xn,
          hat: Yn
        }), (0, UN.jsx)(gn, {
          scarf: nN
        }), (0, UN.jsx)(wn, {
          hat: eN
        }))
      })
    }

    function bn(NN) {
      for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
      const VN = [];
      return NN.split(Xn).forEach(((NN, nN) => {
        nN > 0 && VN.push(eN[0]), NN.split(Yn).forEach(((NN, nN) => {
          nN > 0 && VN.push(eN[1]), VN.push(NN)
        }))
      })), VN.map(((NN, nN) => (0, UN.jsx)(ON.Fragment, {
        children: NN
      }, nN)))
    }
    const Gn = {
        circle: {
          icon: Fn,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Fn,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: rn,
          text: "secretSantaHud:targetLit"
        }
      },
      sn = (0, ON.memo)((function(NN) {
        var nN, eN, tN;
        let {
          controller: VN,
          market: uN,
          hint: HN,
          nextHintAt: FN,
          pulse: fN,
          rush: dN
        } = NN;
        const {
          t: LN
        } = (0, rN.D)(), BN = (0, hn.k)("hiddenPlayerNames"), jN = null !== (nN = null === HN || void 0 === HN ? void 0 : HN.santaHintState) && void 0 !== nN ? nN : "none", TN = null !== (eN = null === HN || void 0 === HN ? void 0 : HN.santaHintTargetName) && void 0 !== eN ? eN : null, hN = null !== TN && (0, UN.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Rn.f)(TN, BN)
        }), RN = "hunting" === jN && null !== HN, XN = RN && !0 === HN.santaHintTreeLit, YN = function(NN, nN) {
          const [eN, tN] = (0, ON.useState)(null);
          nN && (null === eN || void 0 === eN ? void 0 : eN.contract) !== NN && tN({
            contract: NN,
            until: performance.now() + 1e4
          });
          const VN = (null === eN || void 0 === eN ? void 0 : eN.contract) === NN ? eN.until : 0,
            uN = (0, un.l)(VN);
          0 !== VN && 0 === uN && tN({
            contract: NN,
            until: 0
          });
          return nN && uN > 0
        }(null !== (tN = null === HN || void 0 === HN ? void 0 : HN.santaHintContract) && void 0 !== tN ? tN : 0, RN && HN.santaHintCircleR > 0 && !XN && !dN), gN = RN && !0 === HN.santaHintCatchUp;
        let JN, iN = `${jN}-${null!==TN&&void 0!==TN?TN:""}`;
        if (HN && "none" !== jN && hN)
          if ("lost" === jN) JN = (0, UN.jsxs)(UN.Fragment, {
            children: [(0, UN.jsx)(aN.d, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", bn(LN("secretSantaHud:lostLine", {
              name: Xn
            }), hN)]
          });
          else if (null !== HN.santaHintScarf) {
          var wN, ZN;
          iN += `-scarf-${HN.santaHintScarf}-${null!==(wN=HN.santaHintHat)&&void 0!==wN?wN:""}`, JN = bn(LN("secretSantaHud:lookingFor", {
            name: Xn,
            clue: Yn
          }), hN, (0, UN.jsx)(yn, {
            scarf: HN.santaHintScarf,
            hat: null !== (ZN = HN.santaHintHat) && void 0 !== ZN ? ZN : null
          }))
        } else {
          const NN = null === uN || void 0 === uN ? void 0 : uN.santaMarketDistricts[HN.santaHintDistrict];
          iN += `-district-${null!==NN&&void 0!==NN?NN:"?"}`, JN = bn(LN("secretSantaHud:findIn", {
            name: Xn,
            district: Yn
          }), hN, (0, UN.jsxs)("span", {
            className: KN()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== NN && `District-${NN}`),
            children: [(0, UN.jsx)(aN.d, {
              name: Ln(NN)
            }), " ", void 0 !== NN ? LN(`secretSantaHud:district_${NN}`) : "?"]
          }))
        } else JN = LN("secretSantaHud:finding");
        const [bN, GN] = (0, ON.useState)({
          key: iN,
          pulse: fN
        });
        bN.key !== iN && GN({
          key: iN,
          pulse: fN
        });
        const sN = bN.key === iN && fN !== bN.pulse;
        return (0, UN.jsxs)("div", {
          className: KN()("SecretSantaTarget", `State-${jN}`),
          children: [JN, "hunting" === jN && (0, UN.jsxs)(UN.Fragment, {
            children: [(0, UN.jsx)(cn, {
              controller: VN,
              nextHintAt: FN,
              note: XN ? "lit" : YN ? gN ? "catchUp" : "circle" : null
            }), sN && (0, UN.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, fN)]
          })]
        }, iN)
      }));

    function cn(NN) {
      let {
        controller: nN,
        nextHintAt: eN,
        note: tN
      } = NN;
      const {
        t: VN
      } = (0, rN.D)(), uN = (0, un.l)(eN), [KN, HN] = (0, ON.useState)(null), [FN, fN] = (0, ON.useState)(null);
      (0, ON.useLayoutEffect)((() => {
        if (!KN) return;
        const NN = () => {
          const NN = KN.offsetWidth,
            nN = KN.offsetHeight;
          fN((eN => eN && eN.width === NN && eN.height === nN ? eN : {
            width: NN,
            height: nN
          }))
        };
        NN();
        const nN = new ResizeObserver(NN);
        return nN.observe(KN), () => {
          nN.disconnect()
        }
      }), [KN]);
      return (0, UN.jsxs)(UN.Fragment, {
        children: [(0, UN.jsx)("div", {
          ref: HN,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: FN && FN.width > 8 && FN.height > 8 && (0, UN.jsx)("svg", {
            viewBox: `0 0 ${FN.width} ${FN.height}`,
            children: (0, UN.jsx)("path", {
              ref: nN.bindCountdown,
              d: `M${FN.width/2} 2H${FN.width-2}V${FN.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === tN ? (0, UN.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, UN.jsx)(aN.d, {
            name: "arrows-rotate"
          }), " ", VN("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, uN)
          })]
        }) : (0, UN.jsx)(Cn, {
          kind: tN
        }, tN)]
      })
    }

    function yn(NN) {
      let {
        scarf: nN,
        hat: eN
      } = NN;
      return (0, UN.jsxs)(UN.Fragment, {
        children: [(0, UN.jsx)(gn, {
          scarf: nN,
          className: "SecretSantaClueChip"
        }), null !== eN && (0, UN.jsxs)(UN.Fragment, {
          children: [(0, UN.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, UN.jsx)(wn, {
            hat: eN,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Cn(NN) {
      let {
        kind: nN
      } = NN;
      const {
        t: eN
      } = (0, rN.D)(), {
        icon: tN,
        text: ON
      } = Gn[nN];
      return (0, UN.jsxs)("div", {
        className: KN()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${nN}`),
        children: [(0, UN.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, UN.jsx)(aN.d, {
            name: tN
          })
        }), " ", eN(ON)]
      })
    }
    const Mn = "SecretSantaTip",
      Dn = (0, ON.memo)((function(NN) {
        let {
          controller: nN
        } = NN;
        const {
          t: eN
        } = (0, rN.D)(), tN = (0, LN.f)(GN, nN.tips.getShown());
        return tN ? (0, UN.jsxs)("div", {
          className: Mn,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, UN.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, UN.jsx)(aN.d, {
              name: wN[tN.tip]
            })
          }), (0, UN.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, UN.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, UN.jsx)(aN.d, {
                name: "lightbulb"
              }), " ", eN("secretSantaHud:tipTitle")]
            }), (0, UN.jsx)("span", {
              className: "SecretSantaTipLine",
              children: eN(`secretSantaHud:tip_${tN.tip}`)
            })]
          })]
        }, tN.id) : null
      })),
      pn = "SecretSantaRushBanner",
      vn = {
        animationDuration: "4500ms"
      },
      In = (0, ON.memo)((function(NN) {
        let {
          shownAt: nN
        } = NN;
        const {
          t: eN
        } = (0, rN.D)(), tN = (0, un.l)(0 === nN ? 0 : nN + 4500);
        return 0 === nN || 0 === tN ? null : (0, UN.jsxs)("div", {
          className: pn,
          style: vn,
          children: [(0, UN.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, UN.jsx)(aN.d, {
              name: "bells"
            })
          }), (0, UN.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, UN.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: eN("secretSantaHud:rushTitle")
            }), (0, UN.jsx)("span", {
              className: "SecretSantaRushLine",
              children: eN("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Sn(NN) {
      let {
        litAt: nN,
        hunters: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)(), ON = (0, un.l)(nN);
      return (0, UN.jsxs)("span", {
        className: KN()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: ON <= 0
        }),
        children: [(0, UN.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, UN.jsx)(aN.d, {
            name: rn
          })
        }), " ", ON > 0 ? tN("secretSantaHud:treeLightsOn", {
          seconds: ON
        }) : tN(eN > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function kn(NN) {
      let {
        on: nN
      } = NN;
      return (0, UN.jsx)("span", {
        className: KN()("SecretSantaTreeLightString", {
          On: nN
        }),
        "aria-hidden": "true"
      })
    }
    const Un = (0, ON.memo)((function(NN) {
      var nN, eN;
      let {
        controller: ON,
        market: VN,
        hint: uN,
        pulse: HN,
        treeLightsOn: FN,
        santaDistricts: fN
      } = NN;
      const {
        t: dN
      } = (0, rN.D)(), LN = null !== (nN = null === uN || void 0 === uN ? void 0 : uN.santaHintState) && void 0 !== nN ? nN : "none", BN = "hunting" === LN && uN ? uN.santaHintDistrict : -1, jN = null !== (eN = null === VN || void 0 === VN ? void 0 : VN.santaMarketDistricts) && void 0 !== eN ? eN : tN, TN = "hunting" === LN && VN && uN ? function(NN, nN) {
        const {
          santaHintCircleX: eN,
          santaHintCircleZ: tN,
          santaHintCircleR: ON,
          santaHintContract: VN
        } = nN;
        if (null === eN || null === tN || ON <= 0) return null;
        const [uN, KN] = RN(NN, eN, tN), HN = 200 * ON / NN.santaMarketSize, FN = xn(uN), fN = Math.sqrt(Math.max(0, (HN / 2) ** 2 - (FN - uN) ** 2)), rN = xn(KN - fN >= 9 ? KN - fN : KN + fN);
        return {
          left: uN,
          top: KN,
          size: HN,
          contract: VN,
          badgeLeft: FN,
          badgeTop: rN
        }
      }(VN, uN) : null;
      return (0, UN.jsxs)("div", {
        ref: ON.bindMap,
        className: KN()("SecretSantaMinimap", `State-${LN}`, {
          WithCircle: null !== TN
        }),
        children: [(0, UN.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, UN.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: jN.map(((NN, nN) => (0, UN.jsxs)("div", {
            className: KN()("SecretSantaDistrict", `District-${NN}`, {
              Target: nN === BN
            }),
            "data-district": nN,
            children: [(0, UN.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, UN.jsx)(aN.d, {
                name: Ln(NN)
              })
            }), (0, UN.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: dN(`secretSantaHud:district_${NN}`)
            }), "greatTree" === NN && (0, UN.jsx)(kn, {
              on: FN
            })]
          }, NN)))
        }), BN >= 0 && (0, UN.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Qn(BN),
          children: [(0, UN.jsx)("div", {
            ref: ON.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, UN.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, HN)]
        }), fN.map((NN => (0, UN.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Qn(NN),
          "aria-label": dN("secretSantaHud:santaArea"),
          children: (0, UN.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, UN.jsx)(aN.d, {
              name: fn
            })
          })
        }, NN))), TN && (0, UN.jsxs)("div", {
          ref: ON.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, UN.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${TN.left}%`,
              top: `${TN.top}%`,
              width: `${TN.size}%`,
              height: `${TN.size}%`
            }
          }, TN.contract), (0, UN.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${TN.badgeLeft}%`,
              top: `${TN.badgeTop}%`
            },
            children: (0, UN.jsx)(aN.d, {
              name: Fn
            })
          }, `badge-${TN.contract}`)]
        }), (0, UN.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, UN.jsx)("div", {
            ref: ON.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, UN.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, UN.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, UN.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, UN.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === LN && (0, UN.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, UN.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, UN.jsx)(aN.d, {
              name: "snowflake"
            })
          }), (0, UN.jsx)("span", {
            className: "SmallTextBold",
            children: dN("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Qn(NN) {
      const [nN, eN] = XN(NN);
      return {
        left: `${nN}%`,
        top: `${eN}%`
      }
    }

    function xn(NN) {
      return Math.min(91, Math.max(9, NN))
    }

    function an(NN) {
      let {
        bells: nN
      } = NN;
      return (0, UN.jsx)("div", {
        className: KN()("SecretSantaFrost", `Bells-${nN}`),
        "aria-hidden": "true",
        children: (0, UN.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Pn(NN) {
      let {
        bells: nN
      } = NN;
      const {
        t: eN
      } = (0, rN.D)();
      return (0, UN.jsxs)("span", {
        className: KN()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${nN}`),
        children: [(0, UN.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, UN.jsx)(aN.d, {
            name: "bell"
          })
        }), " ", eN(2 === nN ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const En = [],
      mn = [Bn, pn, Mn];

    function Wn(NN) {
      var nN, eN;
      let {
        controller: tN
      } = NN;
      const ON = (0, LN.f)(CN, tN.getView());
      return (0, UN.jsxs)(UN.Fragment, {
        children: [ON.shown && (0, UN.jsx)(an, {
          bells: ON.bells
        }), (0, UN.jsx)("div", {
          ref: tN.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, UN.jsx)(Kn, {
          controller: tN,
          naughtyEndsAt: ON.naughtyEndsAt
        }), ON.shown && (0, UN.jsxs)(UN.Fragment, {
          children: [(0, UN.jsx)(ee, {
            controller: tN,
            status: ON.status,
            endsAt: ON.endsAt,
            bells: ON.bells,
            treeLitAt: ON.treeLitAt,
            rush: ON.rush,
            rushBannerAt: ON.rushBannerAt
          }), (0, UN.jsx)(zn, {
            controller: tN,
            market: ON.market,
            hint: ON.hint,
            pulse: ON.pulse,
            treeLightsOn: 0 !== ON.treeLitAt,
            rush: ON.rush,
            santaDistricts: null !== (nN = null === (eN = ON.status) || void 0 === eN ? void 0 : eN.santaStatusSantaDistricts) && void 0 !== nN ? nN : En
          }), (0, UN.jsx)(tn.g, {
            children: (0, UN.jsx)(sn, {
              controller: tN,
              market: ON.market,
              hint: ON.hint,
              nextHintAt: ON.nextHintAt,
              pulse: ON.pulse,
              rush: ON.rush
            })
          })]
        })]
      })
    }

    function zn(NN) {
      let {
        controller: nN,
        market: eN,
        hint: tN,
        pulse: VN,
        treeLightsOn: uN,
        rush: HN,
        santaDistricts: FN
      } = NN;
      const {
        t: fN
      } = (0, rN.D)(), [dN, LN] = (0, ON.useState)(null);
      (0, EN.n)(dN, qn);
      const BN = HN ? FN : En;
      return (0, UN.jsx)("div", {
        ref: LN,
        className: KN()("SecretSantaMapPanel", {
          WithLegendRoom: HN
        }),
        children: (0, UN.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, UN.jsx)(Un, {
            controller: nN,
            market: eN,
            hint: tN,
            pulse: VN,
            treeLightsOn: uN,
            santaDistricts: BN
          }), HN && (0, UN.jsxs)("div", {
            className: KN()("SecretSantaMapLegend", {
              Empty: 0 === BN.length
            }),
            children: [(0, UN.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, UN.jsx)(aN.d, {
                name: fn
              })
            }), (0, UN.jsx)("span", {
              children: fN("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function qn(NN) {
      const nN = () => {
        const nN = NN.getBoundingClientRect();
        let eN = 0;
        for (const NN of ne()) NN.left < nN.right && NN.right > nN.left && (eN = Math.max(eN, NN.bottom));
        const tN = (0, EN.j)(nN.left, nN.right, eN);
        An(NN, "--ss-map-top", eN + 6), An(NN, "--ss-map-bottom", null === tN ? null : (0, EN.f)(NN) - tN + 6)
      };
      nN();
      const eN = Ne(nN);
      return {
        layout: nN,
        clear: () => {
          eN(), NN.style.removeProperty("--ss-map-top"), NN.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function An(NN, nN, eN) {
      const tN = null === eN ? "" : `${Math.ceil(eN)}px`;
      NN.style.getPropertyValue(nN) !== tN && NN.style.setProperty(nN, tN)
    }

    function Ne(NN) {
      const nN = document.querySelector(`.${On.j}`),
        eN = new ResizeObserver(NN);
      for (const VN of [document.querySelector(`.${On.f}`), nN]) VN && eN.observe(VN);
      const tN = new MutationObserver(NN),
        ON = null === nN || void 0 === nN ? void 0 : nN.querySelector(".TopRightElementsRight");
      return ON && tN.observe(ON, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        eN.disconnect(), tN.disconnect()
      }
    }

    function ne() {
      const NN = `.${On.j}`,
        nN = document.querySelectorAll(`.${On.f}, ${NN} .TopRightIcon:not(.TopRightTray *), ${NN} .CondensedSocialBarInner`);
      return Array.from(nN, (NN => NN.getBoundingClientRect())).filter((NN => NN.width > 0 && NN.height > 0))
    }
    const ee = (0, ON.memo)((function(NN) {
      let {
        controller: nN,
        status: eN,
        endsAt: tN,
        bells: VN,
        treeLitAt: uN,
        rush: KN,
        rushBannerAt: HN
      } = NN;
      const {
        t: FN
      } = (0, rN.D)(), [fN, dN] = (0, ON.useState)(null);
      return function(NN) {
        (0, ON.useLayoutEffect)((() => {
          if (!NN) return;
          const nN = document.documentElement;
          let eN = 0,
            tN = window.innerWidth;
          const ON = () => {
              NN.style.removeProperty("top");
              const tN = ne(),
                ON = Array.from(NN.children).filter((NN => NN instanceof HTMLElement && !mn.some((nN => NN.classList.contains(nN))))),
                VN = NN.getBoundingClientRect(),
                uN = ON.map((NN => {
                  const nN = VN.left + NN.offsetLeft,
                    eN = VN.top + NN.offsetTop;
                  return {
                    left: nN,
                    right: nN + NN.offsetWidth,
                    top: eN,
                    bottom: eN + NN.offsetHeight
                  }
                }));
              let KN = 0;
              for (let NN = 0; NN < tN.length; NN++) {
                let NN = KN;
                for (const nN of uN)
                  for (const eN of tN) {
                    nN.left < eN.right + On.b && nN.right > eN.left - On.b && nN.top + KN < eN.bottom + 4 && nN.bottom + KN > eN.top && (NN = Math.max(NN, Math.ceil(eN.bottom + 4 - nN.top)))
                  }
                if (NN === KN) break;
                KN = NN
              }
              KN > 0 && (NN.style.top = `${NN.getBoundingClientRect().top+KN}px`);
              const HN = Math.max(0, ...uN.map((NN => NN.bottom - VN.top)));
              (0, Vn.k)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (eN = Math.max(eN, Math.ceil(NN.getBoundingClientRect().top + HN)), nN.style.setProperty("--ss-top-bar-bottom", `${eN}px`))
            },
            VN = () => {
              window.innerWidth !== tN && (tN = window.innerWidth, eN = 0), ON()
            };
          ON();
          const uN = new ResizeObserver(ON);
          uN.observe(NN);
          const KN = Ne(ON),
            HN = new MutationObserver((NN => {
              NN.some((NN => {
                const nN = NN.target instanceof Element ? NN.target : NN.target.parentElement;
                return !(null !== nN && void 0 !== nN && nN.closest(".SecretSantaClock"))
              })) && ON()
            }));
          HN.observe(NN, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const FN = new MutationObserver((NN => {
              NN.some((NN => NN.target instanceof Element && NN.target.classList.contains("Chat"))) && ON()
            })),
            fN = document.querySelector(".TopLeftElements");
          return fN && FN.observe(fN, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", VN), () => {
            uN.disconnect(), KN(), HN.disconnect(), FN.disconnect(), window.removeEventListener("resize", VN), nN.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [NN])
      }(fN), (0, UN.jsxs)("div", {
        ref: dN,
        className: "SecretSantaTop",
        children: [(0, UN.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, UN.jsx)(te, {
            endsAt: tN,
            rush: KN
          }), eN && (0, UN.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, UN.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, UN.jsx)(aN.d, {
                name: "star"
              }), " ", eN.santaStatusPoints]
            }, eN.santaStatusPoints), (0, UN.jsx)("span", {
              className: "SecretSantaRank",
              children: FN("secretSantaHud:rank", {
                rank: eN.santaStatusRank,
                players: eN.santaStatusPlayers
              })
            })]
          })]
        }), eN && (0, UN.jsx)(Oe, {
          status: eN,
          bells: VN,
          treeLitAt: uN
        }), (0, UN.jsx)(Tn, {
          controller: nN
        }), (0, UN.jsx)(In, {
          shownAt: HN
        }), (0, UN.jsx)(Dn, {
          controller: nN
        })]
      })
    }));

    function te(NN) {
      let {
        endsAt: nN,
        rush: eN
      } = NN;
      const tN = (0, un.l)(nN);
      return 0 === nN ? (0, UN.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, UN.jsxs)("span", {
        className: KN()("SecretSantaClock", {
          Rush: eN,
          Urgent: tN <= 30
        }),
        children: [(0, UN.jsx)(aN.d, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, UN.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, un.e)(tN)
        }, eN ? tN : void 0)]
      })
    }
    const Oe = (0, ON.memo)((function(NN) {
      let {
        status: nN,
        bells: eN,
        treeLitAt: tN
      } = NN;
      const {
        t: ON
      } = (0, rN.D)(), VN = Math.min(2, Math.max(0, nN.santaStatusHunters)), uN = nN.santaStatusScarf, KN = (0, UN.jsx)(Zn, {
        scarf: uN,
        hat: nN.santaStatusHat
      });
      let HN = (0, UN.jsx)("span", {
        children: bn(ON("secretSantaHud:youWearLook", {
          look: Xn
        }), KN)
      });
      if (nN.santaStatusKnown) {
        const NN = nN.santaStatusHatKnown ? bn(ON("secretSantaHud:spottedLook", {
          look: Xn
        }), KN) : bn(ON("secretSantaHud:spottedScarf", {
          scarf: Xn
        }), (0, UN.jsx)(gn, {
          scarf: uN
        }));
        HN = (0, UN.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, UN.jsx)(aN.d, {
            name: "eye"
          }), " ", NN]
        })
      }
      let FN = null;
      return 0 !== tN ? FN = (0, UN.jsx)(Sn, {
        litAt: tN,
        hunters: VN
      }) : 0 !== eN ? FN = (0, UN.jsx)(Pn, {
        bells: eN
      }) : VN > 0 && (FN = (0, UN.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, UN.jsx)(aN.d, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", ON(1 === VN ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, UN.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [FN, HN]
      }, VN)
    }));
    var Ve = eN(3723);
    const ue = [226, 36, 52],
      Ke = [246, 250, 255],
      He = [168, 214, 255],
      Fe = [24, 24, 28],
      fe = [44, 44, 50],
      re = [112, 112, 122],
      de = [255, 112, 36];

    function Le(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [NN[0], NN[1], NN[2], eN],
        maxColor: [nN[0], nN[1], nN[2], eN]
      }, {
        timeFraction: 1,
        minColor: [NN[0], NN[1], NN[2], 0],
        maxColor: [nN[0], nN[1], nN[2], 0]
      }]
    }

    function Be(NN, nN, eN) {
      let [tN, ON, VN] = NN;
      return {
        pos1: [tN - nN, ON, VN - nN],
        pos2: [tN + nN, ON + eN, VN + nN]
      }
    }

    function je(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eN = .45 * nN;
      return [{
        texture: "square_particle",
        ...Be(NN, eN, 1.4 * nN),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * nN,
        maxSize: .34 * nN,
        manualEmitCount: Math.round(26 * nN),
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
        colorGradients: Le(fe, re, .95),
        hideDist: 48,
        blendMode: Ve.g.Standard
      }, {
        texture: "square_particle",
        ...Be(NN, .6 * eN, 1.2 * nN),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * nN),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Fe[0], Fe[1], Fe[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Fe[0], Fe[1], Fe[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Ve.g.Standard
      }, {
        texture: "glint",
        ...Be(NN, .7 * eN, 1.2 * nN),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * nN),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Le(de, ue),
        hideDist: 48,
        blendMode: Ve.g.Add
      }]
    }

    function Te(NN, nN) {
      return {
        texture: "glint",
        ...Be(NN, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: nN,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Le(Ke, He),
        hideDist: 16,
        blendMode: Ve.g.Add
      }
    }
    var he = eN(125);
    const Re = "harp_pling",
      Xe = "cloth1",
      Ye = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      ge = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Je = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      ie = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      we = "keysJingle",
      Ze = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      be = [.6, 1.35],
      Ge = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function se(NN, nN) {
      return 1 === nN ? NN : {
        ...NN,
        manualEmitCount: Math.max(1, Math.round(NN.manualEmitCount * nN))
      }
    }
    class ce {
      constructor(NN, nN) {
        this.api = NN, this.localPlayerId = nN, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, he.isMobile)() ? .6 : 1, NN.preloadSounds([Re, we, Xe])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(NN) {
        const nN = this.hint;
        this.hint = NN, "none" !== NN.santaHintState && (nN && nN.santaHintContract === NN.santaHintContract ? null === nN.santaHintScarf && null !== NN.santaHintScarf ? this.play(ge) : null === nN.santaHintHat && null !== NN.santaHintHat && this.play(Je) : this.play(Ye))
      }
      receiveStatus(NN) {
        (NN.santaStatusKnown && !this.spotted || NN.santaStatusHatKnown && !this.hatSpotted) && this.play(ie), this.spotted = NN.santaStatusKnown, this.hatSpotted = NN.santaStatusHatKnown;
        const nN = !0 === NN.santaStatusRush;
        if (nN !== this.rush) {
          if (this.rush = nN, nN) {
            const [NN, nN] = be;
            this.api.playSound(this.localPlayerId, we, NN, nN), this.play(Ge)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Xe, .5, 1.2)
      }
      setBells(NN) {
        this.bells = NN;
        const nN = Ze[NN],
          [eN, tN] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((NN, ON) => {
          var VN;
          const [uN, KN] = null !== (VN = nN[ON]) && void 0 !== VN ? VN : [0, 1], HN = Math.min(1, uN * eN), FN = KN * tN;
          var fN;
          (0 === HN && NN.target > 0 && NN.sound && this.stopLater(NN), NN.target = HN, HN > 0 && FN !== NN.rate) && (NN.rate = FN, null === (fN = NN.sound) || void 0 === fN || fN.rate(FN))
        }))
      }
      receiveFx(NN) {
        let {
          santaFxKind: nN,
          santaFxAt: eN
        } = NN;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === nN) eN && this.burst(je(eN));
          else if ("toTunnel" === nN) this.later(300, (() => {
          const [NN, nN, eN] = this.ahead();
          this.burst([Te([NN, nN - 1, eN], 36)])
        }));
        else {
          const [NN, nN, eN] = this.ahead();
          this.burst(je([NN, nN - .6, eN], .8))
        }
      }
      frame(NN) {
        const {
          cameraPosition: nN,
          cameraDirection: eN
        } = NN;
        this.camera[0] = nN[0], this.camera[1] = nN[1], this.camera[2] = nN[2], this.look[0] = eN[0], this.look[1] = eN[1], this.look[2] = eN[2];
        const tN = performance.now(),
          ON = Math.min(.1, (tN - (this.lastFrameAt || tN)) / 1e3);
        this.lastFrameAt = tN;
        for (const uN of this.layers) {
          if (0 === uN.volume && 0 === uN.target && !uN.sound) continue;
          uN.target > 0 && !uN.sound && (uN.sound = this.api.playSound(this.localPlayerId, we, 0, uN.rate, void 0, !0));
          const NN = (uN.target > uN.volume ? 3 : 1.2) * ON;
          var VN;
          if (uN.volume = uN.target > uN.volume ? Math.min(uN.target, uN.volume + NN) : Math.max(uN.target, uN.volume - NN), uN.volume <= 0 && 0 === uN.target) this.silence(uN);
          else null === (VN = uN.sound) || void 0 === VN || VN.setRelativeVolume(uN.volume)
        }
      }
      dispose() {
        for (const NN of this.timers) window.clearTimeout(NN);
        this.timers.clear();
        for (const NN of this.layers) NN.target = 0, this.silence(NN)
      }
      silence(NN) {
        var nN;
        null === (nN = NN.sound) || void 0 === nN || nN.stop(), NN.sound = null, NN.volume = 0
      }
      stopLater(NN) {
        const nN = NN.sound,
          eN = window.setTimeout((() => {
            this.timers.delete(eN), NN.sound === nN && 0 === NN.target && this.silence(NN)
          }), NN.volume / 1.2 * 1e3 + 150);
        this.timers.add(eN)
      }
      ahead() {
        const [NN, nN, eN] = this.camera, [tN, ON, VN] = this.look;
        return [NN + 1.8 * tN, nN + 1.8 * ON - .35, eN + 1.8 * VN]
      }
      later(NN, nN) {
        const eN = window.setTimeout((() => {
          this.timers.delete(eN), nN()
        }), NN);
        this.timers.add(eN)
      }
      play(NN) {
        for (const [nN, eN, tN] of NN) 0 === nN ? this.api.playSound(this.localPlayerId, Re, eN, tN) : this.later(nN, (() => {
          this.api.playSound(this.localPlayerId, Re, eN, tN)
        }))
      }
      burst(NN) {
        for (const nN of NN) this.api.playParticleEffect(se(nN, this.particleShare))
      }
    }
    class oe {
      constructor(NN) {
        this.api = NN, this.wait = null
      }
      vr(NN) {
        const nN = performance.now();
        this.wait = {
          min: NN.santaFlyoverMin,
          max: NN.santaFlyoverMax,
          start: NN.santaFlyoverStart,
          until: nN + NN.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: nN
        }
      }
      frame(NN) {
        const nN = this.wait;
        if (!nN) return;
        const eN = performance.now(),
          tN = eN - nN.lastFrameAt;
        nN.lastFrameAt = eN, eN > nN.until ? this.wait = null : null !== nN.loadedAt ? (nN.settledFrames = tN <= 60 ? nN.settledFrames + 1 : 0, nN.settledFrames >= 6 && eN - nN.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : NN && this.isLoaded(nN, NN) && (nN.loadedAt = eN)
      }
      isLoaded(NN, nN) {
        let {
          min: eN,
          max: tN,
          start: ON
        } = NN;
        if (nN[0] < eN[0] || nN[0] > tN[0] || nN[2] < eN[2] || nN[2] > tN[2]) return !1;
        const VN = qN.d.Gr,
          uN = NN => NN.map((NN => Math.floor(NN / VN))),
          KN = [uN(nN), uN(ON)],
          [HN, FN] = [uN(eN), uN(tN)];
        for (let fN = HN[0]; fN <= FN[0]; fN++)
          for (let NN = HN[1]; NN <= FN[1]; NN++)
            for (let nN = HN[2]; nN <= FN[2]; nN++) {
              if (KN.some((eN => {
                  let [tN, ON, VN] = eN;
                  return (fN - tN) ** 2 + (NN - ON) ** 2 + (nN - VN) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(fN * VN, NN * VN, nN * VN)) return !1
            }
        return !0
      }
    }
    var ye = eN(43208),
      Ce = eN(1542);
    class Me {
      constructor(NN) {
        this.api = NN, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Yr()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Yr()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Yr()
      }
      resend() {
        this.sent = null, this.Yr()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Yr() {
        var NN, nN, eN;
        const tN = (0, Ce.W)().gameRender(),
          ON = null !== (NN = null === tN || void 0 === tN ? void 0 : tN.backing) && void 0 !== NN ? NN : null === tN || void 0 === tN ? void 0 : tN.canvas,
          VN = null !== (nN = null === ON || void 0 === ON ? void 0 : ON.width) && void 0 !== nN ? nN : 0,
          uN = null !== (eN = null === ON || void 0 === ON ? void 0 : ON.height) && void 0 !== eN ? eN : 0;
        if (VN <= 0 || uN <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const KN = window.innerWidth / window.innerHeight,
          HN = (0, ye.d)(VN, uN),
          FN = this.sent;
        if (FN && Math.abs(KN / FN.aspect - 1) < .02 && Math.abs(HN / FN.tagScale - 1) < .02) return;
        this.sent = {
          aspect: KN,
          tagScale: HN
        };
        const fN = {
          santaViewAspect: KN,
          santaTagScale: HN
        };
        this.api.sendMessageToServer("secretSantaView", fN)
      }
    }
    var De = eN(43934),
      pe = eN(43942),
      ve = eN(40653);
    const Ie = [{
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
      Se = (0, ON.memo)((function() {
        const {
          t: NN
        } = (0, rN.D)();
        return (0, UN.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Ie.map((nN => {
            let {
              icon: eN,
              title: tN,
              line: ON,
              points: VN
            } = nN;
            return (0, UN.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, UN.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, UN.jsx)(aN.d, {
                  name: eN
                })
              }), (0, UN.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, UN.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: NN(tN)
                }), (0, UN.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: NN(ON, {
                    points: VN
                  })
                })]
              })]
            }, tN)
          })), (0, UN.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, UN.jsx)(aN.d, {
              name: "coins",
              fixedWidth: !0
            }), (0, UN.jsx)("span", {
              children: NN("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      ke = "secretSantaIntroShown";
    class Ue {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = NN => {
          this.element = NN, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(NN) {
        this.armedUntil = performance.now() + NN + 3e3
      }
      close() {
        const NN = performance.now();
        this.closable(NN) && this.fadeOut(NN, 1)
      }
      frame(NN) {
        const nN = performance.now(),
          eN = this.snowAlpha(nN);
        if ("off" === this.stage) {
          if (!(eN >= 1 && (!NN || nN < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", nN)
        }
        const tN = Math.min(1, (nN - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (eN >= 1) return void this.draw(tN);
          if (!(nN < this.armedUntil)) return eN > 0 ? void this.draw(tN * eN) : (this.setStage("off", nN), void this.draw(0));
          this.armedUntil = 0, this.startIntro(nN, tN)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(nN)), this.snowCleared ||= eN <= 0, !(nN >= this.introUntil || this.snowCleared && eN > 0)) return void this.draw(tN);
          this.fadeOut(nN, this.drawn)
        }
        const ON = this.outFrom * (1 - (nN - this.stageAt) / 200);
        ON <= 0 && this.setStage("off", nN), this.draw(Math.max(0, ON))
      }
      closable(NN) {
        return "intro" === this.stage && NN - this.stageAt >= 1e3
      }
      setStage(NN, nN) {
        this.stage = NN, this.stageAt = nN, this.drawClosable(!1)
      }
      startIntro(NN, nN) {
        const eN = this.introCount();
        fN.h.setItem(ke, eN + 1), this.introUntil = NN + (eN < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", NN), this.stageAt = NN - 300 * nN
      }
      fadeOut(NN, nN) {
        this.outFrom = Math.max(0, nN), this.setStage("out", NN)
      }
      introCount() {
        var NN;
        return null !== (NN = fN.h.getItem(ke)) && void 0 !== NN ? NN : 0
      }
      snowAlpha(NN) {
        var nN, eN, tN, ON;
        (null === (nN = this.fade) || void 0 === nN || !nN.isConnected) && NN - this.fadeLookedAt >= 250 && (this.fadeLookedAt = NN, this.fade = document.querySelector(`[${ve.d}]`));
        const VN = null === (eN = this.fade) || void 0 === eN ? void 0 : eN.style;
        if (!VN || "none" === VN.display) return 0;
        const uN = null !== (tN = null === (ON = VN.backgroundColor.match(/\d+/g)) || void 0 === ON ? void 0 : ON.slice(0, 3).map(Number)) && void 0 !== tN ? tN : [];
        return 3 === uN.length && uN.every((NN => NN >= 200)) && Number(VN.opacity) || 0
      }
      draw(NN) {
        const nN = Math.round(100 * NN) / 100;
        this.element && nN !== this.drawn && (this.drawn = nN, this.element.style.opacity = String(nN), this.element.style.display = nN > 0 ? "flex" : "none")
      }
      drawClosable(NN) {
        this.element && NN !== this.drawnClosable && (this.drawnClosable = NN, this.element.classList.toggle("Closable", NN))
      }
    }
    const Qe = (0, ON.memo)((function(NN) {
        let {
          controller: nN
        } = NN;
        const {
          t: eN
        } = (0, rN.D)(), {
          isTouchScreen: tN
        } = (0, HN.s)(["isTouchScreen"]), VN = (0, FN.x)();
        return (0, ON.useEffect)((() => {
          const NN = () => {
            nN.close()
          };
          return window.addEventListener("pointerdown", NN, !0), () => {
            window.removeEventListener("pointerdown", NN, !0)
          }
        }), [nN]), (0, UN.jsx)("div", {
          ref: nN.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, UN.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, UN.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, UN.jsx)(aN.d, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), eN("secretSantaHud:titleName")]
            }), (0, UN.jsx)(Se, {}), !VN && (0, UN.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, UN.jsx)(aN.d, {
                name: tN ? "hand-back-point-up" : "computer-mouse"
              }), eN(tN ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      le = "SecretSantaMode";

    function xe(NN) {
      document.body.classList.toggle("SecretSantaPodium", NN)
    }
    const ae = function(NN, nN, eN, tN) {
      let {
        localPlayerId: uN
      } = tN;
      const KN = new SN((() => {
          var NN;
          null === (NN = dN) || void 0 === NN || NN.wrapStarted()
        })),
        HN = new Ue,
        FN = [0, 0, 0];
      let fN = null,
        rN = null,
        dN = null,
        LN = null,
        BN = null,
        jN = null,
        TN = null,
        hN = null;
      const RN = NN => {
          fN && null !== NN && NN !== uN && !hN && (hN = {
            target: NN,
            at: performance.now(),
            first: null
          })
        },
        XN = (NN, nN) => {
          hN = null, KN.pressGift(NN.at, nN)
        },
        YN = (NN, nN, eN) => {
          const tN = [0, 0, 0];
          eN && NN.readDrawnPosition(nN.target, tN) ? nN.first ? XN(nN, function(NN, nN, eN, tN) {
            const ON = eN[0] - NN[0],
              VN = eN[1] - NN[1],
              uN = eN[2] - NN[2],
              KN = Math.hypot(ON, VN, uN);
            return 0 === KN || tN <= 0 ? {
              fL: KN,
              awaySpeed: 0
            } : {
              fL: KN,
              awaySpeed: (ON * (eN[0] - nN[0]) + VN * (eN[1] - nN[1]) + uN * (eN[2] - nN[2])) / KN / tN
            }
          }(eN, nN.first.pos, tN, (performance.now() - nN.first.at) / 1e3)) : nN.first = {
            pos: tN,
            at: performance.now()
          } : XN(nN, null)
        };
      return {
        onCreate: NN => {
          fN = NN, document.body.classList.add(le), dN = new ce(NN, uN), LN = new De.e(NN, pe.g), BN = new oe(NN), jN = new Me(NN);
          const nN = new en(NN, (nN => {
            const eN = {
              santaGiveTarget: nN
            };
            NN.sendMessageToServer("secretSantaGive", eN), RN(nN)
          }));
          TN = nN, rN = (0, VN.R)((0, ON.createElement)(ON.Fragment, null, (0, ON.createElement)(Wn, {
            controller: KN
          }), (0, ON.createElement)(WN, {
            controller: KN,
            aim: nN
          }), (0, ON.createElement)(lN, {
            controller: KN
          }), (0, ON.createElement)(Qe, {
            controller: HN
          })))
        },
        onClose: () => {
          var NN, nN, eN, tN, ON;
          document.body.classList.remove(le), xe(!1), null === (NN = rN) || void 0 === NN || NN(), rN = null, KN.dispose(), null === (nN = dN) || void 0 === nN || nN.dispose(), dN = null, null === (eN = LN) || void 0 === eN || eN.dispose(), LN = null, BN = null, null === (tN = jN) || void 0 === tN || tN.dispose(), jN = null, null === (ON = TN) || void 0 === ON || ON.dispose(), TN = null, fN = null
        },
        onPlayerAltAction: (NN, nN, eN, tN, ON, VN) => {
          RN(VN)
        },
        onPlayerAttackEntity: (NN, nN) => {
          RN(nN)
        },
        onAfterRender: (NN, nN) => {
          var eN, tN, ON, VN, rN;
          const jN = null !== (eN = fN) && void 0 !== eN && eN.readDrawnPosition(uN, FN) ? FN : null;
          hN && fN && YN(fN, hN, jN), null === (tN = TN) || void 0 === tN || tN.frame(nN, jN, KN.getView().naughtyEndsAt > performance.now()), KN.frame(nN.cameraHeading, jN), null === (ON = dN) || void 0 === ON || ON.frame(nN), null === (VN = LN) || void 0 === VN || VN.onAfterRender(nN.cameraPosition), null === (rN = BN) || void 0 === rN || rN.frame(jN), HN.frame(KN.getView().shown)
        },
        onReceivedMessageFromServer: (NN, nN) => {
          var eN;
          if ("secretSantaHint" === NN) KN.receiveHint(nN), null === (eN = dN) || void 0 === eN || eN.receiveHint(nN);
          else if ("secretSantaStatus" === NN) {
            var tN;
            KN.receiveStatus(nN), null === (tN = dN) || void 0 === tN || tN.receiveStatus(nN)
          } else if ("secretSantaWrap" === NN) {
            hN && XN(hN, null);
            const {
              santaWrapMs: NN,
              santaWrapDone: eN
            } = nN;
            KN.receiveWrap(NN, eN)
          } else if ("secretSantaMarket" === NN) {
            var ON;
            null === (ON = dN) || void 0 === ON || ON.reset(), KN.receiveMarket(nN)
          } else if ("secretSantaBells" === NN) {
            var VN;
            const {
              santaBellsLevel: NN
            } = nN;
            KN.receiveBells(NN), null === (VN = dN) || void 0 === VN || VN.setBells(NN)
          } else if ("secretSantaFx" === NN) {
            var uN;
            const NN = nN;
            "toTunnel" === NN.santaFxKind && KN.snowBlink(), null === (uN = dN) || void 0 === uN || uN.receiveFx(NN)
          } else if ("secretSantaTip" === NN) KN.tips.vr(nN.santaTipMoment);
          else if ("secretSantaFlyover" === NN) {
            var FN, rN;
            if (null === (FN = BN) || void 0 === FN || FN.vr(nN), HN.receiveFlyover(nN.santaFlyoverWaitMs), HN.isFirstMatches()) null === (rN = fN) || void 0 === rN || rN.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === NN) {
            const {
              santaPodiumShown: NN
            } = nN;
            var LN;
            if (xe(NN), !NN) null === (LN = jN) || void 0 === LN || LN.resend()
          }
        }
      }
    }
  },
  43208: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      d: () => VN
    });
    const tN = 1400,
      ON = .45;

    function VN(NN, nN) {
      const eN = Math.max(NN, nN);
      return eN < tN ? Math.pow(tN / eN, ON) : 1
    }
    const uN = .9;

    function KN(NN, nN, eN, tN, ON, VN) {
      if (!(ON > 0 && ON < VN && nN > 0)) return NN;
      const KN = 2 * eN * tN * (ON / VN);
      return KN > 0 ? Math.min(NN, uN * KN / nN) : NN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);