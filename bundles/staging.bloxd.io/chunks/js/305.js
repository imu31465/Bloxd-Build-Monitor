export const id = 305;
export const ids = [305];
export const modules = {
  42749: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => hI
    });
    const KF = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var sF = IF(83),
      AF = IF(3793),
      uF = IF(1294),
      iF = IF.n(uF),
      bF = IF(26),
      oF = IF(1649),
      rF = IF(49),
      GF = IF(1393),
      kF = IF(39529),
      QF = IF(1710),
      YF = IF(34);
    var zF = IF(41549),
      BF = IF(41546);
    const JF = 2 * Math.PI * 17;

    function SF(FF, cF, IF) {
      const {
        santaMarketMinX: KF,
        santaMarketMinZ: sF,
        santaMarketSize: AF
      } = FF;
      return (0, BF.b)(cF, IF, {
        mapMinX: KF,
        mapMaxX: KF + AF,
        mapMinZ: sF,
        mapMaxZ: sF + AF
      })
    }

    function VF(FF) {
      const cF = 100 / 3;
      return [FF % 3 * cF, Math.floor(FF / 3) * cF]
    }

    function tF(FF, cF, IF) {
      return function(FF, cF, IF, KF, sF) {
        const AF = IF / 3,
          uF = FF => Math.min(2, Math.max(0, Math.floor(FF / AF)));
        return 3 * uF(sF - cF) + 2 - uF(KF - FF)
      }(FF.santaMarketMinX, FF.santaMarketMinZ, FF.santaMarketSize, cF, IF)
    }
    const RF = "secretSantaDistrictEntered",
      pF = "data-here";
    class fF {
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
      update(FF, cF, IF, KF, sF) {
        const AF = performance.now(),
          uF = 100 / FF.santaMarketSize,
          iF = 4 + .008 * Math.min(1e3, AF - this.lastAt),
          bF = Math.hypot(cF - this.lastLeft, IF - this.lastTop) > iF * uF;
        this.lastLeft = cF, this.lastTop = IF, this.lastAt = AF;
        const oF = bF ? -1 : this.here,
          rF = function(FF, cF, IF, KF, sF) {
            if (FF >= 0) {
              const cF = 100 / 3,
                [AF, uF] = VF(FF);
              if (IF >= AF - sF && IF <= AF + cF + sF && KF >= uF - sF && KF <= uF + cF + sF) return FF
            }
            return cF
          }(oF, KF, cF, IF, 1.5 * uF);
        if (rF !== this.here) {
          var GF, kF;
          this.here = rF;
          const cF = FF.santaMarketDistricts[rF];
          oF >= 0 && AF - (null !== (GF = this.bannerAt[rF]) && void 0 !== GF ? GF : -1 / 0) >= 8e3 ? (this.bannerAt[rF] = AF, this.bannerSeq++, this.setBanner({
            key: cF,
            seq: this.bannerSeq,
            at: AF
          })) : (null === (kF = this.getBanner()) || void 0 === kF ? void 0 : kF.key) !== cF && this.setBanner(null)
        }
        var QF, YF;
        this.here !== this.drawnHere && (null === (QF = this.drawnCell) || void 0 === QF || QF.removeAttribute(pF), this.drawnCell = sF.querySelector(`[data-district="${this.here}"]`), null === (YF = this.drawnCell) || void 0 === YF || YF.setAttribute(pF, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(FF) {
        null === FF && null === this.banner || (this.banner = FF, YF.k.YG(RF, FF))
      }
    }
    const MF = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      eF = ["blend", "clues", "bells", "tree", "coal"],
      DF = "secretSantaGiftedTipNext";
    const LF = "secretSantaTipChanged";
    class CF {
      constructor() {
        this.shown = null, this.count = 0, this.tI = null, this.hideTimer = null
      }
      OG(FF) {
        this.clearTimers(), this.tI = setTimeout((() => {
          var cF;
          this.tI = null;
          const {
            tip: IF,
            next: KF
          } = function(FF, cF) {
            if ("caught" === FF || "coaled" === FF) return {
              tip: FF,
              next: cF
            };
            const IF = cF % eF.length;
            return {
              tip: eF[IF],
              next: IF + 1
            }
          }(FF, null !== (cF = rF.g.getItem(DF)) && void 0 !== cF ? cF : 0);
          "gifted" === FF && rF.g.setItem(DF, KF), this.showNow(IF)
        }), 700)
      }
      show(FF) {
        this.clearTimers(), this.showNow(FF)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(FF) {
        this.set({
          tip: FF,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(FF) {
        FF !== this.shown && (this.shown = FF, YF.k.YG(LF, FF))
      }
      clearTimers() {
        this.tI && (clearTimeout(this.tI), this.tI = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class xF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = FF, this.minSpanMs = cF, this.element = null, this.animation = null
      }
      bind(FF, cF, IF) {
        this.element = FF, this.run(cF, IF)
      }
      run(FF) {
        var cF;
        let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (cF = this.animation) || void 0 === cF || cF.cancel(), this.animation = null, !this.element || null === FF) return;
        const KF = Math.max(1, IF, this.minSpanMs),
          sF = KF - IF,
          AF = FF => Math.max(0, Math.min(1, FF / KF));
        this.animation = this.element.animate([this.at(AF(Math.max(0, FF) + sF)), this.at(AF(sF))], {
          duration: Math.max(1, FF),
          fill: "forwards"
        })
      }
    }

    function aF() {
      return new xF((FF => ({
        opacity: .5 + .5 * FF
      })), 5e3)
    }
    class qF {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(FF, cF, IF) {
        var KF, sF;
        this.forgetOldRoundTrips(FF);
        const AF = FF - this.lastPressAt;
        if (this.lastPressAt = FF, AF < this.quietMs() || this.awaitingTimedOut(FF) || "idle" !== this.state || IF || FF < this.cooldownUntil || null === cF) return 0;
        const uF = Math.max(0, cF.awaySpeed) * ((null !== (KF = this.averageRoundTrip) && void 0 !== KF ? KF : 300) / 1e3);
        return cF.distance + uF > 5 ? 0 : (this.state = "predicted", this.predictedAt = FF, 500 + (null !== (sF = this.averageRoundTrip) && void 0 !== sF ? sF : 0))
      }
      OG(FF, cF, IF) {
        const KF = cF > 0 || !IF,
          sF = "predicted" === this.state;
        return IF && (this.cooldownUntil = FF + 1e3), KF && sF ? this.learnRoundTrip(FF, FF - this.predictedAt) : KF && this.awaitingTimedOut(FF) && (this.timedOutPressAt = null), cF > 0 ? (this.state = "confirmed", sF ? null : {
          kind: "start",
          ms: cF
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: IF
        })
      }
      expired(FF) {
        var cF;
        return !("predicted" !== this.state || FF - this.predictedAt < 1200 + (null !== (cF = this.averageRoundTrip) && void 0 !== cF ? cF : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(FF, FF - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var FF;
        const cF = this.recentRoundTrips.reduce(((FF, cF) => {
          let {
            ms: IF
          } = cF;
          return Math.max(FF, IF)
        }), null !== (FF = this.averageRoundTrip) && void 0 !== FF ? FF : 0);
        return Math.max(300, cF > 0 ? 1.5 * cF + 300 : 1e3)
      }
      awaitingTimedOut(FF) {
        return null !== this.timedOutPressAt && FF - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(FF) {
        for (; this.recentRoundTrips.length > 0 && FF - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(FF, cF) {
        const IF = Math.min(2e3, Math.max(0, cF));
        this.averageRoundTrip = null === this.averageRoundTrip ? IF : this.averageRoundTrip + .3 * (IF - this.averageRoundTrip), this.recentRoundTrips.push({
          at: FF,
          ms: IF
        })
      }
    }
    const PF = "secretSantaHudChanged",
      TF = "SecretSantaHudShown",
      dF = "SecretSantaMatchOrFinish",
      XF = "SecretSantaNaughtyLock",
      yF = ["Wrapping", "Naughty", "Cancelled"],
      lF = {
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
    class HF {
      constructor(FF) {
        this.onWrapStart = FF, this.view = lF, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new xF((FF => ({
          strokeDashoffset: 1 - FF
        }))), this.targetGlow = aF(), this.circleFade = aF(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new qF, this.district = new fF, this.tips = new CF, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = FF => {
          this.map = FF, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = FF => {
          this.arrow = FF, this.drawnArrow = ""
        }, this.bindCountdown = FF => {
          this.countdown.bind(FF, this.hintMsLeft())
        }, this.bindTargetGlow = FF => {
          this.targetGlow.bind(FF, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = FF => {
          this.circleFade.bind(FF, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = FF => {
          var cF;
          this.stopRing(), this.ring = FF, this.ringFill = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".SecretSantaRingFill")) && void 0 !== cF ? cF : null;
          const IF = this.view.naughtyEndsAt - performance.now();
          FF && IF > 0 && this.runRing("Naughty", IF)
        }, this.bindFlash = FF => {
          var cF;
          null === (cF = this.flashAnimation) || void 0 === cF || cF.cancel(), this.flashAnimation = null, this.flash = FF
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(FF) {
        this.district.reset(), this.tips.clear(), this.YG({
          ...this.view,
          market: FF,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(FF) {
        FF !== this.view.bells && this.YG({
          ...this.view,
          bells: FF
        })
      }
      receiveHint(FF) {
        const cF = this.view.hint,
          IF = OF(this.view.nextHintAt, performance.now() + FF.santaHintNextInMs, 1e3),
          KF = IF > this.view.nextHintAt,
          sF = !cF || cF.santaHintContract !== FF.santaHintContract || cF.santaHintDistrict !== FF.santaHintDistrict || cF.santaHintCircleX !== FF.santaHintCircleX || cF.santaHintCircleZ !== FF.santaHintCircleZ,
          AF = "hunting" === FF.santaHintState && (KF || sF) ? this.view.pulse + 1 : this.view.pulse;
        AF !== this.view.pulse && (this.targetFreshAt = performance.now()), this.YG({
          ...this.view,
          hint: FF,
          nextHintAt: IF,
          pulse: AF
        }), this.restartCountdown()
      }
      receiveStatus(FF) {
        var cF, IF;
        const KF = performance.now(),
          sF = OF(this.view.endsAt, KF + FF.santaStatusMsLeft),
          AF = FF.santaStatusNaughtyMs > 0 ? OF(this.view.naughtyEndsAt, KF + FF.santaStatusNaughtyMs) : 0,
          uF = 0 !== AF && 0 === this.view.naughtyEndsAt,
          iF = null !== (cF = FF.santaStatusTreeLitInMs) && void 0 !== cF ? cF : null,
          bF = null === iF ? 0 : OF(this.view.treeLitAt, KF + iF),
          oF = !0 === FF.santaStatusRush,
          rF = oF && 0 === this.view.rushBannerAt ? KF : this.view.rushBannerAt;
        this.YG({
          ...this.view,
          status: FF,
          endsAt: sF,
          naughtyEndsAt: AF,
          treeLitAt: bF,
          rush: oF,
          rushBannerAt: rF,
          shown: FF.santaStatusMsLeft > 0
        }), this.scheduleEnd(sF - KF), uF ? this.runRing("Naughty", FF.santaStatusNaughtyMs) : 0 === AF && null !== (IF = this.ring) && void 0 !== IF && IF.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(FF, cF) {
        if (!this.view.shown) return;
        const IF = this.wrap.press(FF, cF, this.view.naughtyEndsAt > FF);
        IF > 0 && this.startWrapRing(Math.max(1, IF - (performance.now() - FF)))
      }
      receiveWrap(FF, cF) {
        const IF = this.wrap.OG(performance.now(), FF, cF);
        "start" === (null === IF || void 0 === IF ? void 0 : IF.kind) ? this.startWrapRing(IF.ms): "end" === (null === IF || void 0 === IF ? void 0 : IF.kind) && this.endWrapRing(IF.done)
      }
      snowBlink() {
        var FF, cF, IF;
        null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel();
        this.flashAnimation = null !== (cF = null === (IF = this.flash) || void 0 === IF ? void 0 : IF.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== cF ? cF : null
      }
      frame(FF, cF) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: IF,
          hint: KF
        } = this.view;
        if (!this.view.shown || !IF || !cF || !this.arrow || !this.map) return;
        const [sF, AF] = SF(IF, cF[0], cF[2]), uF = Math.min(100, Math.max(0, sF)), iF = Math.min(100, Math.max(0, AF)), bF = Math.min(95, Math.max(5, uF)), oF = Math.min(95, Math.max(5, iF)), rF = Math.round(180 * function(FF) {
          return FF - zF.h
        }(FF) / Math.PI), GF = `${bF.toFixed(1)}% ${oF.toFixed(1)}% ${rF}`;
        GF !== this.drawnArrow && (this.drawnArrow = GF, this.arrow.style.left = `${bF.toFixed(1)}%`, this.arrow.style.top = `${oF.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${rF}deg)`), this.district.update(IF, uF, iF, tF(IF, cF[0], cF[2]), this.map);
        const kF = "hunting" === (null === KF || void 0 === KF ? void 0 : KF.santaHintState) ? KF : null,
          QF = null !== kF && function(FF, cF) {
            let [IF, , KF] = cF;
            const {
              santaHintCircleX: sF,
              santaHintCircleZ: AF,
              santaHintCircleR: uF
            } = FF;
            return null !== sF && null !== AF && uF > 0 && Math.hypot(IF - sF, KF - AF) <= uF
          }(kF, cF);
        QF !== this.drawnInCircle && (this.drawnInCircle = QF, this.map.toggleAttribute("data-in-circle", QF))
      }
      dispose() {
        var FF;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(dF), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(TF, XF), this.view = lF
      }
      YG(FF) {
        this.view = FF, document.body.classList.toggle(TF, FF.shown), document.body.classList.toggle(XF, FF.shown && 0 !== FF.naughtyEndsAt), FF.shown && (this.clearFinishEnd(), document.body.classList.add(dF)), YF.k.YG(PF, FF, !0)
      }
      scheduleEnd(FF) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.YG({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(dF)
          }), 13e3)
        }), FF)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var FF;
        return "hunting" === (null === (FF = this.view.hint) || void 0 === FF ? void 0 : FF.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const FF = this.hintMsLeft();
        this.countdown.run(FF), this.targetGlow.run(FF, this.targetFadeMs()), this.circleFade.run(FF, this.targetFadeMs())
      }
      runRing(FF, cF) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(FF);
        const [IF, KF] = "Wrapping" === FF ? [JF, 0] : [0, JF], sF = [{
          strokeDashoffset: IF
        }, {
          strokeDashoffset: KF
        }], AF = this.ringFill.animate(sF, {
          duration: cF,
          fill: "forwards"
        });
        this.ringAnimation = AF, "Naughty" === FF && (AF.onfinish = () => {
          this.ringAnimation === AF && this.stopRing()
        })
      }
      startWrapRing(FF) {
        this.runRing("Wrapping", FF), this.onWrapStart()
      }
      endWrapRing(FF) {
        const cF = this.ring;
        if (null === cF || void 0 === cF || !cF.classList.contains("Wrapping")) return;
        var IF, KF;
        FF ? null === (IF = this.ringAnimation) || void 0 === IF || IF.finish() : null === (KF = this.ringAnimation) || void 0 === KF || KF.pause();
        cF.classList.toggle("Cancelled", !FF);
        const sF = cF.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: FF ? 1.6 : .8
        }], {
          duration: FF ? 350 : 300,
          easing: FF ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = sF, sF.onfinish = () => {
          this.ringEndAnimation === sF && this.stopRing()
        }
      }
      stopRing() {
        var FF, cF, IF;
        null === (FF = this.ringAnimation) || void 0 === FF || FF.cancel(), null === (cF = this.ringEndAnimation) || void 0 === cF || cF.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (IF = this.ring) || void 0 === IF || IF.classList.remove(...yF)
      }
    }

    function OF(FF, cF) {
      return 0 === FF || cF - FF > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? cF : Math.min(FF, cF)
    }
    var UF = IF(1490);
    const hF = "secretSantaControlsShown",
      mF = (0, sF.memo)((function(FF) {
        let {
          controller: cF
        } = FF;
        const {
          isTouchScreen: IF
        } = (0, bF.n)(["isTouchScreen"]), KF = (0, oF.u)(), {
          t: AF
        } = (0, GF.F)(), uF = (0, QF.g)(PF, cF.getView()).shown, YF = (0, kF.j)(), [zF] = (0, sF.useState)((() => {
          var FF;
          return null !== (FF = rF.g.getItem(hF)) && void 0 !== FF ? FF : 0
        })), [BF, JF] = (0, sF.useState)(zF >= 2), [SF, VF] = (0, sF.useState)(!1), tF = (0, sF.useRef)(!1), RF = IF && !KF, pF = !BF && SF && uF && !RF;
        return (0, sF.useEffect)((() => {
          if (!uF || SF || BF) return;
          const FF = setTimeout((() => {
            VF(!0)
          }), 16500);
          return () => {
            clearTimeout(FF)
          }
        }), [uF, SF, BF]), (0, sF.useEffect)((() => {
          !pF || YF || tF.current || (tF.current = !0, rF.g.setItem(hF, zF + 1))
        }), [pF, YF, zF]), (0, sF.useEffect)((() => {
          !BF && SF && uF && RF && (cF.tips.show("give"), rF.g.setItem(hF, zF + 1), JF(!0))
        }), [BF, SF, uF, RF, cF, zF]), (0, kF.k)(pF ? "secretSanta" : null, YF, (() => {
          JF(!0)
        })), pF ? (0, UF.jsxs)("div", {
          className: iF()("ControlsTutorialDiv", {
            Covered: YF
          }),
          children: [(0, UF.jsx)(kF.h, {}), (0, UF.jsx)(kF.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, UF.jsx)(kF.b, {
            header: AF("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), KF && (0, UF.jsx)(kF.b, {
            header: AF("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var nF = IF(103),
      ZF = IF(1625),
      jF = IF(39637),
      NF = IF(5187);

    function wF() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const EF = (0, sF.memo)((function(FF) {
      let {
        controller: cF,
        aim: IF
      } = FF;
      const KF = (0, QF.g)(PF, cF.getView()).shown,
        {
          clientEscMenuOptions: AF
        } = (0, bF.n)(["clientEscMenuOptions"]),
        uF = AF.touchActionButtons ? jF.i.Context : jF.i.Primary,
        [iF, oF] = (0, sF.useState)(wF);
      return (0, QF.e)(NF.b, (() => {
        oF(wF())
      })), KF && null !== iF && void 0 !== iF && iF.isConnected ? (0, nF.createPortal)((0, UF.jsx)(gF, {
        aim: IF,
        slot: uF
      }, uF), iF) : null
    }));

    function gF(FF) {
      let {
        aim: cF,
        slot: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)();
      return (0, UF.jsx)(jF.e, {
        ref: cF.bindKey,
        slot: IF,
        className: "SecretSantaGiveKey",
        label: KF("secretSantaHud:giveKey"),
        ...(0, jF.o)((FF => {
          FF && cF.press()
        })),
        children: (0, UF.jsx)(ZF.b, {
          name: "gift"
        })
      })
    }
    var WF = IF(879);

    function vF(FF, cF, IF) {
      const KF = IF[0] - FF[0],
        sF = IF[2] - FF[2],
        AF = Math.hypot(cF[0], cF[2]);
      let uF = FF[1];
      const iF = AF > 0 ? (KF * cF[0] + sF * cF[2]) / AF : 0;
      iF > 0 && (uF += cF[1] / AF * iF), uF = Math.max(IF[1], Math.min(IF[1] + 1.8, uF));
      const bF = [KF, uF - FF[1], sF],
        oF = Math.hypot(bF[0], bF[1], bF[2]),
        rF = Math.hypot(cF[0], cF[1], cF[2]);
      if (0 === oF || 0 === rF) return 0;
      const GF = (bF[0] * cF[0] + bF[1] * cF[1] + bF[2] * cF[2]) / (oF * rF);
      return 180 * Math.acos(Math.max(-1, Math.min(1, GF))) / Math.PI
    }
    const Fc = [1, .82, .3],
      cc = WF.g.MJ * WF.g.playerEyeToHeightRatio;
    class Ic {
      constructor(FF, cF) {
        this.api = FF, this.give = cF, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = FF => {
          this.key = FF, this.shownCheckedAt = -1 / 0, FF || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(FF, cF, IF) {
        this.refreshShown();
        const KF = this.shown && cF && !IF ? this.qQ(FF, cF) : null;
        this.setPicked(KF), null !== KF && this.drawRing(KF)
      }
      press() {
        const FF = performance.now();
        null === this.picked || FF - this.lastSentAt < 300 || (this.lastSentAt = FF, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const FF = performance.now();
        if (FF - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = FF;
          const cF = this.key;
          this.setShown(null !== cF && null !== cF.offsetParent && "visible" === getComputedStyle(cF).visibility)
        }
      }
      setShown(FF) {
        FF !== this.shown && (this.shown = FF, document.body.classList.toggle("SecretSantaGiveKeyOn", FF))
      }
      qQ(FF, cF) {
        const {
          api: IF,
          drawn: KF,
          eye: sF
        } = this;
        return sF[0] = cF[0], sF[1] = cF[1] + cc, sF[2] = cF[2], this.candidates.length = 0, IF.forEachEntity((AF => {
            if (IF.isLocalPlayer(AF) || !IF.isEntityInteractable(AF) || !IF.isEntityDrawn(AF) || !IF.readDrawnPosition(AF, KF)) return;
            const uF = Math.hypot(KF[0] - cF[0], KF[1] - cF[1], KF[2] - cF[2]);
            if (uF > 5 || vF(sF, FF.cameraDirection, KF) > 90) return;
            const iF = this.feet[this.candidates.length] ??= [0, 0, 0];
            iF[0] = KF[0], iF[1] = KF[1], iF[2] = KF[2], this.candidates.push({
              id: AF,
              feet: iF,
              distance: uF
            })
          })),
          function(FF, cF, IF, KF) {
            var sF, AF;
            let uF = null,
              iF = 1 / 0;
            for (const bF of IF) {
              const IF = vF(FF, cF, bF.feet);
              IF > 20 || (IF < iF || IF === iF && null !== uF && bF.distance < uF.distance) && KF(bF) && (uF = bF, iF = IF)
            }
            return null !== (sF = null === (AF = uF) || void 0 === AF ? void 0 : AF.id) && void 0 !== sF ? sF : null
          }(FF.cameraPosition, FF.cameraDirection, this.candidates, (FF => this.canSee(sF, FF.feet)))
      }
      canSee(FF, cF) {
        const {
          api: IF
        } = this, KF = cF[0] - FF[0], sF = cF[1] + 1.2 - FF[1], AF = cF[2] - FF[2], uF = Math.ceil(Math.hypot(KF, sF, AF) / .25);
        for (let iF = 1; iF < uF; iF++) {
          const cF = iF / uF;
          if (IF.isSolidToPlayerBlockId(IF.getBlockId(Math.floor(FF[0] + KF * cF), Math.floor(FF[1] + sF * cF), Math.floor(FF[2] + AF * cF)))) return !1
        }
        return !0
      }
      setPicked(FF) {
        var cF, IF;
        FF !== this.picked && (this.picked = FF, null === (cF = this.key) || void 0 === cF || null === (IF = cF.firstElementChild) || void 0 === IF || IF.classList.toggle("Lit", null !== FF), null === FF && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(FF) {
        const {
          anchor: cF
        } = this;
        if (!this.api.readDrawnPosition(FF, cF)) return;
        cF[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const FF = [],
            cF = [];
          for (let IF = 0; IF < 40; IF++) {
            const KF = IF / 40 * Math.PI * 2,
              [sF, AF] = [Math.cos(KF), Math.sin(KF)];
            FF.push(.48 * sF, 0, .48 * AF, .66 * sF, 0, .66 * AF);
            const [uF, iF] = [2 * IF, 2 * IF + 1], [bF, oF] = [(IF + 1) % 40 * 2, (IF + 1) % 40 * 2 + 1];
            cF.push(uF, iF, oF, uF, oF, bF, uF, oF, iF, uF, bF, oF)
          }
          return {
            positions: FF,
            indices: cF
          }
        }(), {
          rgb: Fc,
          alpha: .9
        }, cF));
        const IF = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = IF, this.ringScale[2] = IF, this.api.setGameMesh(this.ring, {
          anchor: cF,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Kc = IF(39651),
      sc = IF(36654),
      Ac = IF(1307),
      uc = IF(39684);
    const ic = (0, sF.memo)((function(FF) {
      let {
        controller: cF,
        naughtyEndsAt: IF
      } = FF;
      return (0, UF.jsxs)("div", {
        ref: cF.bindRing,
        className: "SecretSantaRing",
        children: [(0, UF.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, UF.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, UF.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: JF,
              strokeDashoffset: JF
            }
          })]
        }), IF > 0 && (0, UF.jsx)(bc, {
          endsAt: IF
        })]
      })
    }));

    function bc(FF) {
      let {
        endsAt: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)(), KF = (0, uc.f)(cF);
      return KF <= 0 ? null : (0, UF.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, UF.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, UF.jsx)(ZF.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", IF("secretSantaHud:naughty")]
        }), (0, UF.jsx)("span", {
          children: IF("secretSantaHud:naughtyWait", {
            seconds: KF
          })
        })]
      })
    }
    const oc = "user-magnifying-glass",
      rc = "eyes",
      Gc = "tree-christmas",
      kc = {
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

    function Qc(FF) {
      return FF && kc[FF] || "snowflake"
    }
    const Yc = "SecretSantaDistrictBanner",
      zc = {
        animationDuration: "2200ms"
      },
      Bc = (0, sF.memo)((function(FF) {
        let {
          controller: cF
        } = FF;
        const {
          t: IF
        } = (0, GF.F)(), KF = (0, QF.g)(RF, cF.district.getBanner());
        return KF ? (0, UF.jsxs)("div", {
          className: iF()(Yc, `District-${KF.key}`),
          style: zc,
          children: [(0, UF.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, UF.jsx)(ZF.b, {
              name: Qc(KF.key)
            })
          }), IF(`secretSantaHud:district_${KF.key}`)]
        }, KF.seq) : null
      }));
    var Jc = IF(2361),
      Sc = IF(1460);
    const Vc = "\x01",
      tc = "\x02";

    function Rc(FF) {
      let {
        scarf: cF,
        className: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)();
      return (0, UF.jsxs)("span", {
        className: iF()("SecretSantaScarf", `Scarf-${cF}`, IF),
        children: [(0, UF.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), KF(`secretSantaHud:scarfName_${cF}`)]
      })
    }
    const pc = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function fc(FF) {
      let {
        hat: cF,
        className: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)();
      return (0, UF.jsxs)("span", {
        className: iF()("SecretSantaHat", `Hat-${cF}`, IF),
        children: [(0, UF.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: pc[cF],
          alt: "",
          draggable: !1
        }), KF(`secretSantaHud:hatName_${cF}`)]
      })
    }

    function Mc(FF) {
      let {
        scarf: cF,
        hat: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)();
      return (0, UF.jsx)(UF.Fragment, {
        children: ec(KF("secretSantaHud:lookName", {
          scarf: Vc,
          hat: tc
        }), (0, UF.jsx)(Rc, {
          scarf: cF
        }), (0, UF.jsx)(fc, {
          hat: IF
        }))
      })
    }

    function ec(FF) {
      for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
      const AF = [];
      return FF.split(Vc).forEach(((FF, cF) => {
        cF > 0 && AF.push(IF[0]), FF.split(tc).forEach(((FF, cF) => {
          cF > 0 && AF.push(IF[1]), AF.push(FF)
        }))
      })), AF.map(((FF, cF) => (0, UF.jsx)(sF.Fragment, {
        children: FF
      }, cF)))
    }
    const Dc = {
        circle: {
          icon: oc,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: oc,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Gc,
          text: "secretSantaHud:targetLit"
        }
      },
      Lc = (0, sF.memo)((function(FF) {
        var cF, IF, KF;
        let {
          controller: AF,
          market: uF,
          hint: bF,
          nextHintAt: oF,
          pulse: rF,
          rush: kF
        } = FF;
        const {
          t: QF
        } = (0, GF.F)(), YF = (0, Jc.h)("hiddenPlayerNames"), zF = null !== (cF = null === bF || void 0 === bF ? void 0 : bF.santaHintState) && void 0 !== cF ? cF : "none", BF = null !== (IF = null === bF || void 0 === bF ? void 0 : bF.santaHintTargetName) && void 0 !== IF ? IF : null, JF = null !== BF && (0, UF.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Sc.g)(BF, YF)
        }), SF = "hunting" === zF && null !== bF, VF = SF && !0 === bF.santaHintTreeLit, tF = function(FF, cF) {
          const [IF, KF] = (0, sF.useState)(null);
          cF && (null === IF || void 0 === IF ? void 0 : IF.contract) !== FF && KF({
            contract: FF,
            until: performance.now() + 1e4
          });
          const AF = (null === IF || void 0 === IF ? void 0 : IF.contract) === FF ? IF.until : 0,
            uF = (0, uc.f)(AF);
          0 !== AF && 0 === uF && KF({
            contract: FF,
            until: 0
          });
          return cF && uF > 0
        }(null !== (KF = null === bF || void 0 === bF ? void 0 : bF.santaHintContract) && void 0 !== KF ? KF : 0, SF && bF.santaHintCircleR > 0 && !VF && !kF), RF = SF && !0 === bF.santaHintCatchUp;
        let pF, fF = `${zF}-${null!==BF&&void 0!==BF?BF:""}`;
        if (bF && "none" !== zF && JF)
          if ("lost" === zF) pF = (0, UF.jsxs)(UF.Fragment, {
            children: [(0, UF.jsx)(ZF.b, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", ec(QF("secretSantaHud:lostLine", {
              name: Vc
            }), JF)]
          });
          else if (null !== bF.santaHintScarf) {
          var MF, eF;
          fF += `-scarf-${bF.santaHintScarf}-${null!==(MF=bF.santaHintHat)&&void 0!==MF?MF:""}`, pF = ec(QF("secretSantaHud:lookingFor", {
            name: Vc,
            clue: tc
          }), JF, (0, UF.jsx)(xc, {
            scarf: bF.santaHintScarf,
            hat: null !== (eF = bF.santaHintHat) && void 0 !== eF ? eF : null
          }))
        } else {
          const FF = null === uF || void 0 === uF ? void 0 : uF.santaMarketDistricts[bF.santaHintDistrict];
          fF += `-district-${null!==FF&&void 0!==FF?FF:"?"}`, pF = ec(QF("secretSantaHud:findIn", {
            name: Vc,
            district: tc
          }), JF, (0, UF.jsxs)("span", {
            className: iF()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== FF && `District-${FF}`),
            children: [(0, UF.jsx)(ZF.b, {
              name: Qc(FF)
            }), " ", void 0 !== FF ? QF(`secretSantaHud:district_${FF}`) : "?"]
          }))
        } else pF = QF("secretSantaHud:finding");
        const [DF, LF] = (0, sF.useState)({
          key: fF,
          pulse: rF
        });
        DF.key !== fF && LF({
          key: fF,
          pulse: rF
        });
        const CF = DF.key === fF && rF !== DF.pulse;
        return (0, UF.jsxs)("div", {
          className: iF()("SecretSantaTarget", `State-${zF}`),
          children: [pF, "hunting" === zF && (0, UF.jsxs)(UF.Fragment, {
            children: [(0, UF.jsx)(Cc, {
              controller: AF,
              nextHintAt: oF,
              note: VF ? "lit" : tF ? RF ? "catchUp" : "circle" : null
            }), CF && (0, UF.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, rF)]
          })]
        }, fF)
      }));

    function Cc(FF) {
      let {
        controller: cF,
        nextHintAt: IF,
        note: KF
      } = FF;
      const {
        t: AF
      } = (0, GF.F)(), uF = (0, uc.f)(IF), [iF, bF] = (0, sF.useState)(null), [oF, rF] = (0, sF.useState)(null);
      (0, sF.useLayoutEffect)((() => {
        if (!iF) return;
        const FF = () => {
          const FF = iF.offsetWidth,
            cF = iF.offsetHeight;
          rF((IF => IF && IF.width === FF && IF.height === cF ? IF : {
            width: FF,
            height: cF
          }))
        };
        FF();
        const cF = new ResizeObserver(FF);
        return cF.observe(iF), () => {
          cF.disconnect()
        }
      }), [iF]);
      return (0, UF.jsxs)(UF.Fragment, {
        children: [(0, UF.jsx)("div", {
          ref: bF,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: oF && oF.width > 8 && oF.height > 8 && (0, UF.jsx)("svg", {
            viewBox: `0 0 ${oF.width} ${oF.height}`,
            children: (0, UF.jsx)("path", {
              ref: cF.bindCountdown,
              d: `M${oF.width/2} 2H${oF.width-2}V${oF.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === KF ? (0, UF.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, UF.jsx)(ZF.b, {
            name: "arrows-rotate"
          }), " ", AF("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, uF)
          })]
        }) : (0, UF.jsx)(ac, {
          kind: KF
        }, KF)]
      })
    }

    function xc(FF) {
      let {
        scarf: cF,
        hat: IF
      } = FF;
      return (0, UF.jsxs)(UF.Fragment, {
        children: [(0, UF.jsx)(Rc, {
          scarf: cF,
          className: "SecretSantaClueChip"
        }), null !== IF && (0, UF.jsxs)(UF.Fragment, {
          children: [(0, UF.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, UF.jsx)(fc, {
            hat: IF,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function ac(FF) {
      let {
        kind: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)(), {
        icon: KF,
        text: sF
      } = Dc[cF];
      return (0, UF.jsxs)("div", {
        className: iF()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${cF}`),
        children: [(0, UF.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, UF.jsx)(ZF.b, {
            name: KF
          })
        }), " ", IF(sF)]
      })
    }
    const qc = "SecretSantaTip",
      Pc = (0, sF.memo)((function(FF) {
        let {
          controller: cF
        } = FF;
        const {
          t: IF
        } = (0, GF.F)(), KF = (0, QF.g)(LF, cF.tips.getShown());
        return KF ? (0, UF.jsxs)("div", {
          className: qc,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, UF.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, UF.jsx)(ZF.b, {
              name: MF[KF.tip]
            })
          }), (0, UF.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, UF.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, UF.jsx)(ZF.b, {
                name: "lightbulb"
              }), " ", IF("secretSantaHud:tipTitle")]
            }), (0, UF.jsx)("span", {
              className: "SecretSantaTipLine",
              children: IF(`secretSantaHud:tip_${KF.tip}`)
            })]
          })]
        }, KF.id) : null
      })),
      Tc = "SecretSantaRushBanner",
      dc = {
        animationDuration: "4500ms"
      },
      Xc = (0, sF.memo)((function(FF) {
        let {
          shownAt: cF
        } = FF;
        const {
          t: IF
        } = (0, GF.F)(), KF = (0, uc.f)(0 === cF ? 0 : cF + 4500);
        return 0 === cF || 0 === KF ? null : (0, UF.jsxs)("div", {
          className: Tc,
          style: dc,
          children: [(0, UF.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, UF.jsx)(ZF.b, {
              name: "bells"
            })
          }), (0, UF.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, UF.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: IF("secretSantaHud:rushTitle")
            }), (0, UF.jsx)("span", {
              className: "SecretSantaRushLine",
              children: IF("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function yc(FF) {
      let {
        litAt: cF,
        hunters: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)(), sF = (0, uc.f)(cF);
      return (0, UF.jsxs)("span", {
        className: iF()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: sF <= 0
        }),
        children: [(0, UF.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, UF.jsx)(ZF.b, {
            name: Gc
          })
        }), " ", sF > 0 ? KF("secretSantaHud:treeLightsOn", {
          seconds: sF
        }) : KF(IF > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function lc(FF) {
      let {
        on: cF
      } = FF;
      return (0, UF.jsx)("span", {
        className: iF()("SecretSantaTreeLightString", {
          On: cF
        }),
        "aria-hidden": "true"
      })
    }
    const Hc = (0, sF.memo)((function(FF) {
      var cF, IF;
      let {
        controller: sF,
        market: AF,
        hint: uF,
        pulse: bF,
        treeLightsOn: oF,
        santaDistricts: rF
      } = FF;
      const {
        t: kF
      } = (0, GF.F)(), QF = null !== (cF = null === uF || void 0 === uF ? void 0 : uF.santaHintState) && void 0 !== cF ? cF : "none", YF = "hunting" === QF && uF ? uF.santaHintDistrict : -1, zF = null !== (IF = null === AF || void 0 === AF ? void 0 : AF.santaMarketDistricts) && void 0 !== IF ? IF : KF, BF = "hunting" === QF && AF && uF ? function(FF, cF) {
        const {
          santaHintCircleX: IF,
          santaHintCircleZ: KF,
          santaHintCircleR: sF,
          santaHintContract: AF
        } = cF;
        if (null === IF || null === KF || sF <= 0) return null;
        const [uF, iF] = SF(FF, IF, KF), bF = 200 * sF / FF.santaMarketSize, oF = Uc(uF), rF = Math.sqrt(Math.max(0, (bF / 2) ** 2 - (oF - uF) ** 2)), GF = Uc(iF - rF >= 9 ? iF - rF : iF + rF);
        return {
          left: uF,
          top: iF,
          size: bF,
          contract: AF,
          badgeLeft: oF,
          badgeTop: GF
        }
      }(AF, uF) : null;
      return (0, UF.jsxs)("div", {
        ref: sF.bindMap,
        className: iF()("SecretSantaMinimap", `State-${QF}`, {
          WithCircle: null !== BF
        }),
        children: [(0, UF.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, UF.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: zF.map(((FF, cF) => (0, UF.jsxs)("div", {
            className: iF()("SecretSantaDistrict", `District-${FF}`, {
              Target: cF === YF
            }),
            "data-district": cF,
            children: [(0, UF.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, UF.jsx)(ZF.b, {
                name: Qc(FF)
              })
            }), (0, UF.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: kF(`secretSantaHud:district_${FF}`)
            }), "greatTree" === FF && (0, UF.jsx)(lc, {
              on: oF
            })]
          }, FF)))
        }), YF >= 0 && (0, UF.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Oc(YF),
          children: [(0, UF.jsx)("div", {
            ref: sF.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, UF.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, bF)]
        }), rF.map((FF => (0, UF.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Oc(FF),
          "aria-label": kF("secretSantaHud:santaArea"),
          children: (0, UF.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, UF.jsx)(ZF.b, {
              name: rc
            })
          })
        }, FF))), BF && (0, UF.jsxs)("div", {
          ref: sF.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, UF.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${BF.left}%`,
              top: `${BF.top}%`,
              width: `${BF.size}%`,
              height: `${BF.size}%`
            }
          }, BF.contract), (0, UF.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${BF.badgeLeft}%`,
              top: `${BF.badgeTop}%`
            },
            children: (0, UF.jsx)(ZF.b, {
              name: oc
            })
          }, `badge-${BF.contract}`)]
        }), (0, UF.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, UF.jsx)("div", {
            ref: sF.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, UF.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, UF.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, UF.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, UF.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === QF && (0, UF.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, UF.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, UF.jsx)(ZF.b, {
              name: "snowflake"
            })
          }), (0, UF.jsx)("span", {
            className: "SmallTextBold",
            children: kF("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Oc(FF) {
      const [cF, IF] = VF(FF);
      return {
        left: `${cF}%`,
        top: `${IF}%`
      }
    }

    function Uc(FF) {
      return Math.min(91, Math.max(9, FF))
    }

    function hc(FF) {
      let {
        bells: cF
      } = FF;
      return (0, UF.jsx)("div", {
        className: iF()("SecretSantaFrost", `Bells-${cF}`),
        "aria-hidden": "true",
        children: (0, UF.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function mc(FF) {
      let {
        bells: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)();
      return (0, UF.jsxs)("span", {
        className: iF()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${cF}`),
        children: [(0, UF.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, UF.jsx)(ZF.b, {
            name: "bell"
          })
        }), " ", IF(2 === cF ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const nc = [],
      Zc = [Yc, Tc, qc];

    function jc(FF) {
      var cF, IF;
      let {
        controller: KF
      } = FF;
      const sF = (0, QF.g)(PF, KF.getView());
      return (0, UF.jsxs)(UF.Fragment, {
        children: [sF.shown && (0, UF.jsx)(hc, {
          bells: sF.bells
        }), (0, UF.jsx)("div", {
          ref: KF.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, UF.jsx)(ic, {
          controller: KF,
          naughtyEndsAt: sF.naughtyEndsAt
        }), sF.shown && (0, UF.jsxs)(UF.Fragment, {
          children: [(0, UF.jsx)(vc, {
            controller: KF,
            status: sF.status,
            endsAt: sF.endsAt,
            bells: sF.bells,
            treeLitAt: sF.treeLitAt,
            rush: sF.rush,
            rushBannerAt: sF.rushBannerAt
          }), (0, UF.jsx)(Nc, {
            controller: KF,
            market: sF.market,
            hint: sF.hint,
            pulse: sF.pulse,
            treeLightsOn: 0 !== sF.treeLitAt,
            rush: sF.rush,
            santaDistricts: null !== (cF = null === (IF = sF.status) || void 0 === IF ? void 0 : IF.santaStatusSantaDistricts) && void 0 !== cF ? cF : nc
          }), (0, UF.jsx)(Kc.i, {
            children: (0, UF.jsx)(Lc, {
              controller: KF,
              market: sF.market,
              hint: sF.hint,
              nextHintAt: sF.nextHintAt,
              pulse: sF.pulse,
              rush: sF.rush
            })
          })]
        })]
      })
    }

    function Nc(FF) {
      let {
        controller: cF,
        market: IF,
        hint: KF,
        pulse: AF,
        treeLightsOn: uF,
        rush: bF,
        santaDistricts: oF
      } = FF;
      const {
        t: rF
      } = (0, GF.F)(), [kF, QF] = (0, sF.useState)(null);
      (0, NF.m)(kF, wc);
      const YF = bF ? oF : nc;
      return (0, UF.jsx)("div", {
        ref: QF,
        className: iF()("SecretSantaMapPanel", {
          WithLegendRoom: bF
        }),
        children: (0, UF.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, UF.jsx)(Hc, {
            controller: cF,
            market: IF,
            hint: KF,
            pulse: AF,
            treeLightsOn: uF,
            santaDistricts: YF
          }), bF && (0, UF.jsxs)("div", {
            className: iF()("SecretSantaMapLegend", {
              Empty: 0 === YF.length
            }),
            children: [(0, UF.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, UF.jsx)(ZF.b, {
                name: rc
              })
            }), (0, UF.jsx)("span", {
              children: rF("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function wc(FF) {
      const cF = () => {
        const cF = FF.getBoundingClientRect();
        let IF = 0;
        for (const FF of Wc()) FF.left < cF.right && FF.right > cF.left && (IF = Math.max(IF, FF.bottom));
        const KF = (0, NF.g)(cF.left, cF.right, IF);
        Ec(FF, "--ss-map-top", IF + 6), Ec(FF, "--ss-map-bottom", null === KF ? null : (0, NF.e)(FF) - KF + 6)
      };
      cF();
      const IF = gc(cF);
      return {
        layout: cF,
        clear: () => {
          IF(), FF.style.removeProperty("--ss-map-top"), FF.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Ec(FF, cF, IF) {
      const KF = null === IF ? "" : `${Math.ceil(IF)}px`;
      FF.style.getPropertyValue(cF) !== KF && FF.style.setProperty(cF, KF)
    }

    function gc(FF) {
      const cF = document.querySelector(`.${sc.l}`),
        IF = new ResizeObserver(FF);
      for (const AF of [document.querySelector(`.${sc.h}`), cF]) AF && IF.observe(AF);
      const KF = new MutationObserver(FF),
        sF = null === cF || void 0 === cF ? void 0 : cF.querySelector(".TopRightElementsRight");
      return sF && KF.observe(sF, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        IF.disconnect(), KF.disconnect()
      }
    }

    function Wc() {
      const FF = `.${sc.l}`,
        cF = document.querySelectorAll(`.${sc.h}, ${FF} .TopRightIcon:not(.TopRightTray *), ${FF} .CondensedSocialBarInner`);
      return Array.from(cF, (FF => FF.getBoundingClientRect())).filter((FF => FF.width > 0 && FF.height > 0))
    }
    const vc = (0, sF.memo)((function(FF) {
      let {
        controller: cF,
        status: IF,
        endsAt: KF,
        bells: AF,
        treeLitAt: uF,
        rush: iF,
        rushBannerAt: bF
      } = FF;
      const {
        t: oF
      } = (0, GF.F)(), [rF, kF] = (0, sF.useState)(null);
      return function(FF) {
        (0, sF.useLayoutEffect)((() => {
          if (!FF) return;
          const cF = document.documentElement;
          let IF = 0,
            KF = window.innerWidth;
          const sF = () => {
              FF.style.removeProperty("top");
              const KF = Wc(),
                sF = Array.from(FF.children).filter((FF => FF instanceof HTMLElement && !Zc.some((cF => FF.classList.contains(cF))))),
                AF = FF.getBoundingClientRect(),
                uF = sF.map((FF => {
                  const cF = AF.left + FF.offsetLeft,
                    IF = AF.top + FF.offsetTop;
                  return {
                    left: cF,
                    right: cF + FF.offsetWidth,
                    top: IF,
                    bottom: IF + FF.offsetHeight
                  }
                }));
              let iF = 0;
              for (let FF = 0; FF < KF.length; FF++) {
                let FF = iF;
                for (const cF of uF)
                  for (const IF of KF) {
                    cF.left < IF.right + sc.e && cF.right > IF.left - sc.e && cF.top + iF < IF.bottom + 4 && cF.bottom + iF > IF.top && (FF = Math.max(FF, Math.ceil(IF.bottom + 4 - cF.top)))
                  }
                if (FF === iF) break;
                iF = FF
              }
              iF > 0 && (FF.style.top = `${FF.getBoundingClientRect().top+iF}px`);
              const bF = Math.max(0, ...uF.map((FF => FF.bottom - AF.top)));
              (0, Ac.h)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (IF = Math.max(IF, Math.ceil(FF.getBoundingClientRect().top + bF)), cF.style.setProperty("--ss-top-bar-bottom", `${IF}px`))
            },
            AF = () => {
              window.innerWidth !== KF && (KF = window.innerWidth, IF = 0), sF()
            };
          sF();
          const uF = new ResizeObserver(sF);
          uF.observe(FF);
          const iF = gc(sF),
            bF = new MutationObserver((FF => {
              FF.some((FF => {
                const cF = FF.target instanceof Element ? FF.target : FF.target.parentElement;
                return !(null !== cF && void 0 !== cF && cF.closest(".SecretSantaClock"))
              })) && sF()
            }));
          bF.observe(FF, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const oF = new MutationObserver((FF => {
              FF.some((FF => FF.target instanceof Element && FF.target.classList.contains("Chat"))) && sF()
            })),
            rF = document.querySelector(".TopLeftElements");
          return rF && oF.observe(rF, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", AF), () => {
            uF.disconnect(), iF(), bF.disconnect(), oF.disconnect(), window.removeEventListener("resize", AF), cF.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [FF])
      }(rF), (0, UF.jsxs)("div", {
        ref: kF,
        className: "SecretSantaTop",
        children: [(0, UF.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, UF.jsx)(FI, {
            endsAt: KF,
            rush: iF
          }), IF && (0, UF.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, UF.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, UF.jsx)(ZF.b, {
                name: "star"
              }), " ", IF.santaStatusPoints]
            }, IF.santaStatusPoints), (0, UF.jsx)("span", {
              className: "SecretSantaRank",
              children: oF("secretSantaHud:rank", {
                rank: IF.santaStatusRank,
                players: IF.santaStatusPlayers
              })
            })]
          })]
        }), IF && (0, UF.jsx)(cI, {
          status: IF,
          bells: AF,
          treeLitAt: uF
        }), (0, UF.jsx)(Bc, {
          controller: cF
        }), (0, UF.jsx)(Xc, {
          shownAt: bF
        }), (0, UF.jsx)(Pc, {
          controller: cF
        })]
      })
    }));

    function FI(FF) {
      let {
        endsAt: cF,
        rush: IF
      } = FF;
      const KF = (0, uc.f)(cF);
      return 0 === cF ? (0, UF.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, UF.jsxs)("span", {
        className: iF()("SecretSantaClock", {
          Rush: IF,
          Urgent: KF <= 30
        }),
        children: [(0, UF.jsx)(ZF.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, UF.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, uc.d)(KF)
        }, IF ? KF : void 0)]
      })
    }
    const cI = (0, sF.memo)((function(FF) {
      let {
        status: cF,
        bells: IF,
        treeLitAt: KF
      } = FF;
      const {
        t: sF
      } = (0, GF.F)(), AF = Math.min(2, Math.max(0, cF.santaStatusHunters)), uF = cF.santaStatusScarf, iF = (0, UF.jsx)(Mc, {
        scarf: uF,
        hat: cF.santaStatusHat
      });
      let bF = (0, UF.jsx)("span", {
        children: ec(sF("secretSantaHud:youWearLook", {
          look: Vc
        }), iF)
      });
      if (cF.santaStatusKnown) {
        const FF = cF.santaStatusHatKnown ? ec(sF("secretSantaHud:spottedLook", {
          look: Vc
        }), iF) : ec(sF("secretSantaHud:spottedScarf", {
          scarf: Vc
        }), (0, UF.jsx)(Rc, {
          scarf: uF
        }));
        bF = (0, UF.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, UF.jsx)(ZF.b, {
            name: "eye"
          }), " ", FF]
        })
      }
      let oF = null;
      return 0 !== KF ? oF = (0, UF.jsx)(yc, {
        litAt: KF,
        hunters: AF
      }) : 0 !== IF ? oF = (0, UF.jsx)(mc, {
        bells: IF
      }) : AF > 0 && (oF = (0, UF.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, UF.jsx)(ZF.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", sF(1 === AF ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, UF.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [oF, bF]
      }, AF)
    }));
    var II = IF(3339);
    const KI = [226, 36, 52],
      sI = [246, 250, 255],
      AI = [168, 214, 255],
      uI = [24, 24, 28],
      iI = [44, 44, 50],
      bI = [112, 112, 122],
      oI = [255, 112, 36];

    function rI(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [FF[0], FF[1], FF[2], IF],
        maxColor: [cF[0], cF[1], cF[2], IF]
      }, {
        timeFraction: 1,
        minColor: [FF[0], FF[1], FF[2], 0],
        maxColor: [cF[0], cF[1], cF[2], 0]
      }]
    }

    function GI(FF, cF, IF) {
      let [KF, sF, AF] = FF;
      return {
        pos1: [KF - cF, sF, AF - cF],
        pos2: [KF + cF, sF + IF, AF + cF]
      }
    }

    function kI(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const IF = .45 * cF;
      return [{
        texture: "square_particle",
        ...GI(FF, IF, 1.4 * cF),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * cF,
        maxSize: .34 * cF,
        manualEmitCount: Math.round(26 * cF),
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
        colorGradients: rI(iI, bI, .95),
        hideDist: 48,
        blendMode: II.g.Standard
      }, {
        texture: "square_particle",
        ...GI(FF, .6 * IF, 1.2 * cF),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * cF),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [uI[0], uI[1], uI[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [uI[0], uI[1], uI[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: II.g.Standard
      }, {
        texture: "glint",
        ...GI(FF, .7 * IF, 1.2 * cF),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * cF),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: rI(oI, KI),
        hideDist: 48,
        blendMode: II.g.Add
      }]
    }

    function QI(FF, cF) {
      return {
        texture: "glint",
        ...GI(FF, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: cF,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: rI(sI, AI),
        hideDist: 16,
        blendMode: II.g.Add
      }
    }
    var YI = IF(120);
    const zI = "harp_pling",
      BI = "cloth1",
      JI = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      SI = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      VI = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      tI = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      RI = "keysJingle",
      pI = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      fI = [.6, 1.35],
      MI = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function eI(FF, cF) {
      return 1 === cF ? FF : {
        ...FF,
        manualEmitCount: Math.max(1, Math.round(FF.manualEmitCount * cF))
      }
    }
    class DI {
      constructor(FF, cF) {
        this.api = FF, this.localPlayerId = cF, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, YI.isMobile)() ? .6 : 1, FF.preloadSounds([zI, RI, BI])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(FF) {
        const cF = this.hint;
        this.hint = FF, "none" !== FF.santaHintState && (cF && cF.santaHintContract === FF.santaHintContract ? null === cF.santaHintScarf && null !== FF.santaHintScarf ? this.play(SI) : null === cF.santaHintHat && null !== FF.santaHintHat && this.play(VI) : this.play(JI))
      }
      receiveStatus(FF) {
        (FF.santaStatusKnown && !this.spotted || FF.santaStatusHatKnown && !this.hatSpotted) && this.play(tI), this.spotted = FF.santaStatusKnown, this.hatSpotted = FF.santaStatusHatKnown;
        const cF = !0 === FF.santaStatusRush;
        if (cF !== this.rush) {
          if (this.rush = cF, cF) {
            const [FF, cF] = fI;
            this.api.playSound(this.localPlayerId, RI, FF, cF), this.play(MI)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, BI, .5, 1.2)
      }
      setBells(FF) {
        this.bells = FF;
        const cF = pI[FF],
          [IF, KF] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((FF, sF) => {
          var AF;
          const [uF, iF] = null !== (AF = cF[sF]) && void 0 !== AF ? AF : [0, 1], bF = Math.min(1, uF * IF), oF = iF * KF;
          var rF;
          (0 === bF && FF.target > 0 && FF.sound && this.stopLater(FF), FF.target = bF, bF > 0 && oF !== FF.rate) && (FF.rate = oF, null === (rF = FF.sound) || void 0 === rF || rF.rate(oF))
        }))
      }
      receiveFx(FF) {
        let {
          santaFxKind: cF,
          santaFxAt: IF
        } = FF;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === cF) IF && this.burst(kI(IF));
          else if ("toTunnel" === cF) this.later(300, (() => {
          const [FF, cF, IF] = this.ahead();
          this.burst([QI([FF, cF - 1, IF], 36)])
        }));
        else {
          const [FF, cF, IF] = this.ahead();
          this.burst(kI([FF, cF - .6, IF], .8))
        }
      }
      frame(FF) {
        const {
          cameraPosition: cF,
          cameraDirection: IF
        } = FF;
        this.camera[0] = cF[0], this.camera[1] = cF[1], this.camera[2] = cF[2], this.look[0] = IF[0], this.look[1] = IF[1], this.look[2] = IF[2];
        const KF = performance.now(),
          sF = Math.min(.1, (KF - (this.lastFrameAt || KF)) / 1e3);
        this.lastFrameAt = KF;
        for (const uF of this.layers) {
          if (0 === uF.volume && 0 === uF.target && !uF.sound) continue;
          uF.target > 0 && !uF.sound && (uF.sound = this.api.playSound(this.localPlayerId, RI, 0, uF.rate, void 0, !0));
          const FF = (uF.target > uF.volume ? 3 : 1.2) * sF;
          var AF;
          if (uF.volume = uF.target > uF.volume ? Math.min(uF.target, uF.volume + FF) : Math.max(uF.target, uF.volume - FF), uF.volume <= 0 && 0 === uF.target) this.silence(uF);
          else null === (AF = uF.sound) || void 0 === AF || AF.setRelativeVolume(uF.volume)
        }
      }
      dispose() {
        for (const FF of this.timers) window.clearTimeout(FF);
        this.timers.clear();
        for (const FF of this.layers) FF.target = 0, this.silence(FF)
      }
      silence(FF) {
        var cF;
        null === (cF = FF.sound) || void 0 === cF || cF.stop(), FF.sound = null, FF.volume = 0
      }
      stopLater(FF) {
        const cF = FF.sound,
          IF = window.setTimeout((() => {
            this.timers.delete(IF), FF.sound === cF && 0 === FF.target && this.silence(FF)
          }), FF.volume / 1.2 * 1e3 + 150);
        this.timers.add(IF)
      }
      ahead() {
        const [FF, cF, IF] = this.camera, [KF, sF, AF] = this.look;
        return [FF + 1.8 * KF, cF + 1.8 * sF - .35, IF + 1.8 * AF]
      }
      later(FF, cF) {
        const IF = window.setTimeout((() => {
          this.timers.delete(IF), cF()
        }), FF);
        this.timers.add(IF)
      }
      play(FF) {
        for (const [cF, IF, KF] of FF) 0 === cF ? this.api.playSound(this.localPlayerId, zI, IF, KF) : this.later(cF, (() => {
          this.api.playSound(this.localPlayerId, zI, IF, KF)
        }))
      }
      burst(FF) {
        for (const cF of FF) this.api.playParticleEffect(eI(cF, this.particleShare))
      }
    }
    class LI {
      constructor(FF) {
        this.api = FF, this.wait = null
      }
      OG(FF) {
        const cF = performance.now();
        this.wait = {
          min: FF.santaFlyoverMin,
          max: FF.santaFlyoverMax,
          start: FF.santaFlyoverStart,
          until: cF + FF.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: cF
        }
      }
      frame(FF) {
        const cF = this.wait;
        if (!cF) return;
        const IF = performance.now(),
          KF = IF - cF.lastFrameAt;
        cF.lastFrameAt = IF, IF > cF.until ? this.wait = null : null !== cF.loadedAt ? (cF.settledFrames = KF <= 60 ? cF.settledFrames + 1 : 0, cF.settledFrames >= 6 && IF - cF.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : FF && this.isLoaded(cF, FF) && (cF.loadedAt = IF)
      }
      isLoaded(FF, cF) {
        let {
          min: IF,
          max: KF,
          start: sF
        } = FF;
        if (cF[0] < IF[0] || cF[0] > KF[0] || cF[2] < IF[2] || cF[2] > KF[2]) return !1;
        const AF = WF.g.qG,
          uF = FF => FF.map((FF => Math.floor(FF / AF))),
          iF = [uF(cF), uF(sF)],
          [bF, oF] = [uF(IF), uF(KF)];
        for (let rF = bF[0]; rF <= oF[0]; rF++)
          for (let FF = bF[1]; FF <= oF[1]; FF++)
            for (let cF = bF[2]; cF <= oF[2]; cF++) {
              if (iF.some((IF => {
                  let [KF, sF, AF] = IF;
                  return (rF - KF) ** 2 + (FF - sF) ** 2 + (cF - AF) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(rF * AF, FF * AF, cF * AF)) return !1
            }
        return !0
      }
    }
    var CI = IF(41916),
      xI = IF(1509);
    class aI {
      constructor(FF) {
        this.api = FF, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.MG()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.MG()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.MG()
      }
      resend() {
        this.sent = null, this.MG()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      MG() {
        var FF, cF, IF;
        const KF = (0, xI.U)().gameRender(),
          sF = null !== (FF = null === (cF = null !== (IF = null === KF || void 0 === KF ? void 0 : KF.backing) && void 0 !== IF ? IF : null === KF || void 0 === KF ? void 0 : KF.canvas) || void 0 === cF ? void 0 : cF.width) && void 0 !== FF ? FF : 0;
        if (sF <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const AF = window.innerWidth / window.innerHeight,
          uF = (0, CI.b)(sF),
          iF = this.sent;
        if (iF && Math.abs(AF / iF.aspect - 1) < .02 && Math.abs(uF / iF.tagScale - 1) < .02) return;
        this.sent = {
          aspect: AF,
          tagScale: uF
        };
        const bF = {
          santaViewAspect: AF,
          santaTagScale: uF
        };
        this.api.sendMessageToServer("secretSantaView", bF)
      }
    }
    var qI = IF(42619),
      PI = IF(42626),
      TI = IF(39598);
    const dI = [{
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
      XI = (0, sF.memo)((function() {
        const {
          t: FF
        } = (0, GF.F)();
        return (0, UF.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [dI.map((cF => {
            let {
              icon: IF,
              title: KF,
              line: sF,
              points: AF
            } = cF;
            return (0, UF.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, UF.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, UF.jsx)(ZF.b, {
                  name: IF
                })
              }), (0, UF.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, UF.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: FF(KF)
                }), (0, UF.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: FF(sF, {
                    points: AF
                  })
                })]
              })]
            }, KF)
          })), (0, UF.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, UF.jsx)(ZF.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, UF.jsx)("span", {
              children: FF("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      yI = "secretSantaIntroShown";
    class lI {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = FF => {
          this.element = FF, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(FF) {
        this.armedUntil = performance.now() + FF + 3e3
      }
      close() {
        const FF = performance.now();
        this.closable(FF) && this.fadeOut(FF, 1)
      }
      frame(FF) {
        const cF = performance.now(),
          IF = this.snowAlpha(cF);
        if ("off" === this.stage) {
          if (!(IF >= 1 && (!FF || cF < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", cF)
        }
        const KF = Math.min(1, (cF - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (IF >= 1) return void this.draw(KF);
          if (!(cF < this.armedUntil)) return IF > 0 ? void this.draw(KF * IF) : (this.setStage("off", cF), void this.draw(0));
          this.armedUntil = 0, this.startIntro(cF, KF)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(cF)), this.snowCleared ||= IF <= 0, !(cF >= this.introUntil || this.snowCleared && IF > 0)) return void this.draw(KF);
          this.fadeOut(cF, this.drawn)
        }
        const sF = this.outFrom * (1 - (cF - this.stageAt) / 200);
        sF <= 0 && this.setStage("off", cF), this.draw(Math.max(0, sF))
      }
      closable(FF) {
        return "intro" === this.stage && FF - this.stageAt >= 1e3
      }
      setStage(FF, cF) {
        this.stage = FF, this.stageAt = cF, this.drawClosable(!1)
      }
      startIntro(FF, cF) {
        const IF = this.introCount();
        rF.g.setItem(yI, IF + 1), this.introUntil = FF + (IF < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", FF), this.stageAt = FF - 300 * cF
      }
      fadeOut(FF, cF) {
        this.outFrom = Math.max(0, cF), this.setStage("out", FF)
      }
      introCount() {
        var FF;
        return null !== (FF = rF.g.getItem(yI)) && void 0 !== FF ? FF : 0
      }
      snowAlpha(FF) {
        var cF, IF, KF, sF;
        (null === (cF = this.fade) || void 0 === cF || !cF.isConnected) && FF - this.fadeLookedAt >= 250 && (this.fadeLookedAt = FF, this.fade = document.querySelector(`[${TI.d}]`));
        const AF = null === (IF = this.fade) || void 0 === IF ? void 0 : IF.style;
        if (!AF || "none" === AF.display) return 0;
        const uF = null !== (KF = null === (sF = AF.backgroundColor.match(/\d+/g)) || void 0 === sF ? void 0 : sF.slice(0, 3).map(Number)) && void 0 !== KF ? KF : [];
        return 3 === uF.length && uF.every((FF => FF >= 200)) && Number(AF.opacity) || 0
      }
      draw(FF) {
        const cF = Math.round(100 * FF) / 100;
        this.element && cF !== this.drawn && (this.drawn = cF, this.element.style.opacity = String(cF), this.element.style.display = cF > 0 ? "flex" : "none")
      }
      drawClosable(FF) {
        this.element && FF !== this.drawnClosable && (this.drawnClosable = FF, this.element.classList.toggle("Closable", FF))
      }
    }
    const HI = (0, sF.memo)((function(FF) {
        let {
          controller: cF
        } = FF;
        const {
          t: IF
        } = (0, GF.F)(), {
          isTouchScreen: KF
        } = (0, bF.n)(["isTouchScreen"]), AF = (0, oF.u)();
        return (0, sF.useEffect)((() => {
          const FF = () => {
            cF.close()
          };
          return window.addEventListener("pointerdown", FF, !0), () => {
            window.removeEventListener("pointerdown", FF, !0)
          }
        }), [cF]), (0, UF.jsx)("div", {
          ref: cF.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, UF.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, UF.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, UF.jsx)(ZF.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), IF("secretSantaHud:titleName")]
            }), (0, UF.jsx)(XI, {}), !AF && (0, UF.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, UF.jsx)(ZF.b, {
                name: KF ? "hand-back-point-up" : "computer-mouse"
              }), IF(KF ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      OI = "SecretSantaMode";

    function UI(FF) {
      document.body.classList.toggle("SecretSantaPodium", FF)
    }
    const hI = function(FF, cF, IF, KF) {
      let {
        localPlayerId: uF
      } = KF;
      const iF = new HF((() => {
          var FF;
          null === (FF = kF) || void 0 === FF || FF.wrapStarted()
        })),
        bF = new lI,
        oF = [0, 0, 0];
      let rF = null,
        GF = null,
        kF = null,
        QF = null,
        YF = null,
        zF = null,
        BF = null,
        JF = null;
      const SF = FF => {
          rF && null !== FF && FF !== uF && !JF && (JF = {
            target: FF,
            at: performance.now(),
            first: null
          })
        },
        VF = (FF, cF) => {
          JF = null, iF.pressGift(FF.at, cF)
        },
        tF = (FF, cF, IF) => {
          const KF = [0, 0, 0];
          IF && FF.readDrawnPosition(cF.target, KF) ? cF.first ? VF(cF, function(FF, cF, IF, KF) {
            const sF = IF[0] - FF[0],
              AF = IF[1] - FF[1],
              uF = IF[2] - FF[2],
              iF = Math.hypot(sF, AF, uF);
            return 0 === iF || KF <= 0 ? {
              distance: iF,
              awaySpeed: 0
            } : {
              distance: iF,
              awaySpeed: (sF * (IF[0] - cF[0]) + AF * (IF[1] - cF[1]) + uF * (IF[2] - cF[2])) / iF / KF
            }
          }(IF, cF.first.pos, KF, (performance.now() - cF.first.at) / 1e3)) : cF.first = {
            pos: KF,
            at: performance.now()
          } : VF(cF, null)
        };
      return {
        onCreate: FF => {
          rF = FF, document.body.classList.add(OI), kF = new DI(FF, uF), QF = new qI.d(FF, PI.g), YF = new LI(FF), zF = new aI(FF);
          const cF = new Ic(FF, (cF => {
            const IF = {
              santaGiveTarget: cF
            };
            FF.sendMessageToServer("secretSantaGive", IF), SF(cF)
          }));
          BF = cF, GF = (0, AF.Y)((0, sF.createElement)(sF.Fragment, null, (0, sF.createElement)(jc, {
            controller: iF
          }), (0, sF.createElement)(EF, {
            controller: iF,
            aim: cF
          }), (0, sF.createElement)(mF, {
            controller: iF
          }), (0, sF.createElement)(HI, {
            controller: bF
          })))
        },
        onClose: () => {
          var FF, cF, IF, KF, sF;
          document.body.classList.remove(OI), UI(!1), null === (FF = GF) || void 0 === FF || FF(), GF = null, iF.dispose(), null === (cF = kF) || void 0 === cF || cF.dispose(), kF = null, null === (IF = QF) || void 0 === IF || IF.dispose(), QF = null, YF = null, null === (KF = zF) || void 0 === KF || KF.dispose(), zF = null, null === (sF = BF) || void 0 === sF || sF.dispose(), BF = null, rF = null
        },
        onPlayerAltAction: (FF, cF, IF, KF, sF, AF) => {
          SF(AF)
        },
        onPlayerAttackEntity: (FF, cF) => {
          SF(cF)
        },
        onAfterRender: (FF, cF) => {
          var IF, KF, sF, AF, GF;
          const zF = null !== (IF = rF) && void 0 !== IF && IF.readDrawnPosition(uF, oF) ? oF : null;
          JF && rF && tF(rF, JF, zF), null === (KF = BF) || void 0 === KF || KF.frame(cF, zF, iF.getView().naughtyEndsAt > performance.now()), iF.frame(cF.cameraHeading, zF), null === (sF = kF) || void 0 === sF || sF.frame(cF), null === (AF = QF) || void 0 === AF || AF.onAfterRender(cF.cameraPosition), null === (GF = YF) || void 0 === GF || GF.frame(zF), bF.frame(iF.getView().shown)
        },
        onReceivedMessageFromServer: (FF, cF) => {
          var IF;
          if ("secretSantaHint" === FF) iF.receiveHint(cF), null === (IF = kF) || void 0 === IF || IF.receiveHint(cF);
          else if ("secretSantaStatus" === FF) {
            var KF;
            iF.receiveStatus(cF), null === (KF = kF) || void 0 === KF || KF.receiveStatus(cF)
          } else if ("secretSantaWrap" === FF) {
            JF && VF(JF, null);
            const {
              santaWrapMs: FF,
              santaWrapDone: IF
            } = cF;
            iF.receiveWrap(FF, IF)
          } else if ("secretSantaMarket" === FF) {
            var sF;
            null === (sF = kF) || void 0 === sF || sF.reset(), iF.receiveMarket(cF)
          } else if ("secretSantaBells" === FF) {
            var AF;
            const {
              santaBellsLevel: FF
            } = cF;
            iF.receiveBells(FF), null === (AF = kF) || void 0 === AF || AF.setBells(FF)
          } else if ("secretSantaFx" === FF) {
            var uF;
            const FF = cF;
            "toTunnel" === FF.santaFxKind && iF.snowBlink(), null === (uF = kF) || void 0 === uF || uF.receiveFx(FF)
          } else if ("secretSantaTip" === FF) iF.tips.OG(cF.santaTipMoment);
          else if ("secretSantaFlyover" === FF) {
            var oF, GF;
            if (null === (oF = YF) || void 0 === oF || oF.OG(cF), bF.receiveFlyover(cF.santaFlyoverWaitMs), bF.isFirstMatches()) null === (GF = rF) || void 0 === GF || GF.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === FF) {
            const {
              santaPodiumShown: FF
            } = cF;
            var QF;
            if (UI(FF), !FF) null === (QF = zF) || void 0 === QF || QF.resend()
          }
        }
      }
    }
  },
  41916: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    const KF = 1400,
      sF = .45;

    function AF(FF) {
      return FF < KF ? Math.pow(KF / FF, sF) : 1
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);