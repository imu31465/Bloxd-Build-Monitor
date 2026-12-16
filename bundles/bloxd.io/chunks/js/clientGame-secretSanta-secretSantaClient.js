export const id = 31;
export const ids = [31];
export const modules = {
  38667: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(6987),
      Dw = Uw(6968);

    function uw(ww) {
      let {
        children: Pw,
        showing: Uw,
        globallyUniqueKey: uw,
        alwaysMountChildren: jw = !1,
        doGameplayStartStopOnShow: pw = !0,
        keepsMovement: ow = !1
      } = ww;
      return (0, Dw.d)(!0, Uw, uw, ow), (0, Fw.e)(pw, Uw), Uw || jw ? Pw : null
    }
  },
  12218: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => ow,
      f: () => pw
    });
    Uw(25);
    var Fw = Uw(2621),
      Dw = Uw(1885),
      uw = Uw(1869);
    const jw = ww => {
        var Pw, Uw;
        return (0, uw.j)() && null !== (Pw = null === (Uw = (0, Dw.h)()) || void 0 === Uw ? void 0 : Uw.getGlyphForNoaAction(ww)) && void 0 !== Pw ? Pw : null
      },
      pw = "controllerGlyph:",
      ow = ww => ww.startsWith(pw);
    uw.e, Fw.e, Fw.c
  },
  12061: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => Dw
    });
    let Fw = null;
    const Dw = function(ww) {
        const Pw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Fw = Pw, () => {
          Fw === Pw && (Fw = null)
        }
      },
      uw = () => {
        var ww;
        return null !== (ww = Fw) && void 0 !== ww && ww.canCycle() ? Fw.cycle : null
      }
  },
  66859: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => XU
    });
    const Fw = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Dw = Uw(76),
      uw = Uw(4349),
      jw = Uw(1390),
      pw = Uw.n(jw),
      ow = Uw(18),
      Lw = Uw(1869),
      Kw = Uw(36),
      tw = Uw(1527),
      ew = Uw(41788),
      Qw = Uw(1938),
      hw = Uw(25);
    var Ew = Uw(66863),
      Zw = Uw(66870);
    const gw = 2 * Math.PI * 17;

    function Ww(ww, Pw, Uw) {
      const {
        santaMarketMinX: Fw,
        santaMarketMinZ: Dw,
        santaMarketSize: uw
      } = ww;
      return (0, Zw.c)(Pw, Uw, {
        mapMinX: Fw,
        mapMaxX: Fw + uw,
        mapMinZ: Dw,
        mapMaxZ: Dw + uw
      })
    }

    function nw(ww) {
      const Pw = 100 / 3;
      return [ww % 3 * Pw, Math.floor(ww / 3) * Pw]
    }

    function sw(ww, Pw, Uw) {
      return function(ww, Pw, Uw, Fw, Dw) {
        const uw = Uw / 3,
          jw = ww => Math.min(2, Math.max(0, Math.floor(ww / uw)));
        return 3 * jw(Dw - Pw) + 2 - jw(Fw - ww)
      }(ww.santaMarketMinX, ww.santaMarketMinZ, ww.santaMarketSize, Pw, Uw)
    }
    const aw = "secretSantaDistrictEntered",
      Aw = "data-here";
    class lw {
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
      update(ww, Pw, Uw, Fw, Dw) {
        const uw = performance.now(),
          jw = 100 / ww.santaMarketSize,
          pw = 4 + .008 * Math.min(1e3, uw - this.lastAt),
          ow = Math.hypot(Pw - this.lastLeft, Uw - this.lastTop) > pw * jw;
        this.lastLeft = Pw, this.lastTop = Uw, this.lastAt = uw;
        const Lw = ow ? -1 : this.here,
          Kw = function(ww, Pw, Uw, Fw, Dw) {
            if (ww >= 0) {
              const Pw = 100 / 3,
                [uw, jw] = nw(ww);
              if (Uw >= uw - Dw && Uw <= uw + Pw + Dw && Fw >= jw - Dw && Fw <= jw + Pw + Dw) return ww
            }
            return Pw
          }(Lw, Fw, Pw, Uw, 1.5 * jw);
        if (Kw !== this.here) {
          var tw, ew, Qw;
          this.here = Kw;
          const Pw = ww.santaMarketDistricts[Kw];
          Lw >= 0 && uw - (null !== (tw = this.bannerAt[Kw]) && void 0 !== tw ? tw : -1 / 0) >= 8e3 ? (this.bannerAt[Kw] = uw, this.bannerSeq++, this.setBanner({
            key: Pw,
            seq: this.bannerSeq,
            at: uw
          })) : (null !== (ew = null === (Qw = this.getBanner()) || void 0 === Qw ? void 0 : Qw.key) && void 0 !== ew ? ew : Pw) !== Pw && this.setBanner(null)
        }
        var hw, Ew;
        this.here !== this.drawnHere && (null === (hw = this.drawnCell) || void 0 === hw || hw.removeAttribute(Aw), this.drawnCell = Dw.querySelector(`[data-district="${this.here}"]`), null === (Ew = this.drawnCell) || void 0 === Ew || Ew.setAttribute(Aw, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ww) {
        null === ww && null === this.banner || (this.banner = ww, hw.l.Kt(aw, ww))
      }
    }

    function dw(ww, Pw) {
      if (!ww || "none" === ww.santaHintState || null === ww.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === ww.santaHintState) return {
        kind: "lost"
      };
      var Uw;
      if (null !== ww.santaHintScarf) return {
        kind: "look",
        scarf: ww.santaHintScarf,
        hat: null !== (Uw = ww.santaHintHat) && void 0 !== Uw ? Uw : null
      };
      const Fw = null === Pw || void 0 === Pw ? void 0 : Pw.santaMarketDistricts[ww.santaHintDistrict];
      return Fw ? {
        kind: "district",
        district: Fw
      } : {
        kind: "hunting"
      }
    }
    const Hw = {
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
      qw = ["blend", "clues", "bells", "tree", "coal"],
      Mw = "secretSantaGiftedTipNext";
    const mw = "secretSantaTipChanged";
    class fw {
      constructor() {
        this.shown = null, this.count = 0, this.PF = null, this.hideTimer = null
      }
      Gt(ww) {
        this.clearTimers(), this.PF = setTimeout((() => {
          var Pw;
          this.PF = null;
          const {
            tip: Uw,
            next: Fw
          } = function(ww, Pw) {
            if ("caught" === ww || "coaled" === ww) return {
              tip: ww,
              next: Pw
            };
            const Uw = Pw % qw.length;
            return {
              tip: qw[Uw],
              next: Uw + 1
            }
          }(ww, null !== (Pw = Kw.h.getItem(Mw)) && void 0 !== Pw ? Pw : 0);
          "gifted" === ww && Kw.h.setItem(Mw, Fw), this.showNow({
            tip: Uw,
            id: ++this.count
          })
        }), 700)
      }
      show(ww) {
        this.clearTimers(), this.showNow({
          tip: ww,
          id: ++this.count
        })
      }
      showNaughty(ww, Pw) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: dw(ww, Pw)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ww) {
        this.set(ww), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ww) {
        ww !== this.shown && (this.shown = ww, hw.l.Kt(mw, ww))
      }
      clearTimers() {
        this.PF && (clearTimeout(this.PF), this.PF = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Bw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ww, this.minSpanMs = Pw, this.element = null, this.animation = null
      }
      bind(ww, Pw, Uw) {
        this.element = ww, this.run(Pw, Uw)
      }
      run(ww) {
        var Pw;
        let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Pw = this.animation) || void 0 === Pw || Pw.cancel(), this.animation = null, !this.element || null === ww) return;
        const Fw = Math.max(1, Uw, this.minSpanMs),
          Dw = Fw - Uw,
          uw = ww => Math.max(0, Math.min(1, ww / Fw));
        this.animation = this.element.animate([this.at(uw(Math.max(0, ww) + Dw)), this.at(uw(Dw))], {
          duration: Math.max(1, ww),
          fill: "forwards"
        })
      }
    }

    function zw() {
      return new Bw((ww => ({
        opacity: .5 + .5 * ww
      })), 5e3)
    }
    class Yw {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ww, Pw, Uw) {
        var Fw, Dw;
        this.forgetOldRoundTrips(ww);
        const uw = ww - this.lastPressAt;
        if (this.lastPressAt = ww, uw < this.quietMs() || this.awaitingTimedOut(ww) || "idle" !== this.state || Uw || ww < this.cooldownUntil || null === Pw) return 0;
        const jw = Math.max(0, Pw.awaySpeed) * ((null !== (Fw = this.averageRoundTrip) && void 0 !== Fw ? Fw : 300) / 1e3);
        return Pw.distance + jw > 5 ? 0 : (this.state = "predicted", this.predictedAt = ww, 500 + (null !== (Dw = this.averageRoundTrip) && void 0 !== Dw ? Dw : 0))
      }
      Gt(ww, Pw, Uw) {
        const Fw = Pw > 0 || !Uw,
          Dw = "predicted" === this.state;
        return Uw && (this.cooldownUntil = ww + 1e3), Fw && Dw ? this.learnRoundTrip(ww, ww - this.predictedAt) : Fw && this.awaitingTimedOut(ww) && (this.timedOutPressAt = null), Pw > 0 ? (this.state = "confirmed", Dw ? null : {
          kind: "start",
          ms: Pw
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Uw
        })
      }
      expired(ww) {
        var Pw;
        return !("predicted" !== this.state || ww - this.predictedAt < 1200 + (null !== (Pw = this.averageRoundTrip) && void 0 !== Pw ? Pw : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ww, ww - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ww;
        const Pw = this.recentRoundTrips.reduce(((ww, Pw) => {
          let {
            ms: Uw
          } = Pw;
          return Math.max(ww, Uw)
        }), null !== (ww = this.averageRoundTrip) && void 0 !== ww ? ww : 0);
        return Math.max(300, Pw > 0 ? 1.5 * Pw + 300 : 1e3)
      }
      awaitingTimedOut(ww) {
        return null !== this.timedOutPressAt && ww - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ww) {
        for (; this.recentRoundTrips.length > 0 && ww - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ww, Pw) {
        const Uw = Math.min(2e3, Math.max(0, Pw));
        this.averageRoundTrip = null === this.averageRoundTrip ? Uw : this.averageRoundTrip + .3 * (Uw - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ww,
          ms: Uw
        })
      }
    }
    const Sw = "secretSantaHudChanged",
      iw = "SecretSantaHudShown",
      kw = "SecretSantaMatchOrFinish",
      xw = "SecretSantaNaughtyLock",
      Gw = ["Wrapping", "Naughty", "Cancelled"],
      vw = {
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
    class Cw {
      constructor(ww) {
        this.onWrapStart = ww, this.view = vw, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Bw((ww => ({
          strokeDashoffset: 1 - ww
        }))), this.targetGlow = zw(), this.circleFade = zw(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Yw, this.district = new lw, this.tips = new fw, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ww => {
          this.map = ww, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ww => {
          this.arrow = ww, this.drawnArrow = ""
        }, this.bindCountdown = ww => {
          this.countdown.bind(ww, this.hintMsLeft())
        }, this.bindTargetGlow = ww => {
          this.targetGlow.bind(ww, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ww => {
          this.circleFade.bind(ww, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ww => {
          var Pw;
          this.stopRing(), this.ring = ww, this.ringFill = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SecretSantaRingFill")) && void 0 !== Pw ? Pw : null;
          const Uw = this.view.naughtyEndsAt - performance.now();
          ww && Uw > 0 && this.runRing("Naughty", Uw)
        }, this.bindFlash = ww => {
          var Pw;
          null === (Pw = this.flashAnimation) || void 0 === Pw || Pw.cancel(), this.flashAnimation = null, this.flash = ww
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ww) {
        this.district.reset(), this.tips.clear(), this.Kt({
          ...this.view,
          market: ww,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ww) {
        ww !== this.view.bells && this.Kt({
          ...this.view,
          bells: ww
        })
      }
      receiveHint(ww) {
        const Pw = this.view.hint,
          Uw = yw(this.view.nextHintAt, performance.now() + ww.santaHintNextInMs, 1e3),
          Fw = Uw > this.view.nextHintAt,
          Dw = !Pw || Pw.santaHintContract !== ww.santaHintContract || Pw.santaHintDistrict !== ww.santaHintDistrict || Pw.santaHintCircleX !== ww.santaHintCircleX || Pw.santaHintCircleZ !== ww.santaHintCircleZ,
          uw = "hunting" === ww.santaHintState && (Fw || Dw) ? this.view.pulse + 1 : this.view.pulse;
        uw !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Kt({
          ...this.view,
          hint: ww,
          nextHintAt: Uw,
          pulse: uw
        }), this.restartCountdown()
      }
      receiveStatus(ww) {
        var Pw, Uw;
        const Fw = performance.now(),
          Dw = yw(this.view.endsAt, Fw + ww.santaStatusMsLeft),
          uw = ww.santaStatusNaughtyMs > 0 ? yw(this.view.naughtyEndsAt, Fw + ww.santaStatusNaughtyMs) : 0,
          jw = 0 !== uw && 0 === this.view.naughtyEndsAt,
          pw = null !== (Pw = ww.santaStatusTreeLitInMs) && void 0 !== Pw ? Pw : null,
          ow = null === pw ? 0 : yw(this.view.treeLitAt, Fw + pw),
          Lw = !0 === ww.santaStatusRush,
          Kw = Lw && 0 === this.view.rushBannerAt ? Fw : this.view.rushBannerAt;
        this.Kt({
          ...this.view,
          status: ww,
          endsAt: Dw,
          naughtyEndsAt: uw,
          treeLitAt: ow,
          rush: Lw,
          rushBannerAt: Kw,
          shown: ww.santaStatusMsLeft > 0
        }), this.scheduleEnd(Dw - Fw), jw ? (this.runRing("Naughty", ww.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === uw && null !== (Uw = this.ring) && void 0 !== Uw && Uw.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ww, Pw) {
        if (!this.view.shown) return;
        const Uw = this.wrap.press(ww, Pw, this.view.naughtyEndsAt > ww);
        Uw > 0 && this.startWrapRing(Math.max(1, Uw - (performance.now() - ww)))
      }
      receiveWrap(ww, Pw) {
        const Uw = this.wrap.Gt(performance.now(), ww, Pw);
        "start" === (null === Uw || void 0 === Uw ? void 0 : Uw.kind) ? this.startWrapRing(Uw.ms): "end" === (null === Uw || void 0 === Uw ? void 0 : Uw.kind) && this.endWrapRing(Uw.done)
      }
      snowBlink() {
        var ww, Pw, Uw;
        null === (ww = this.flashAnimation) || void 0 === ww || ww.cancel();
        this.flashAnimation = null !== (Pw = null === (Uw = this.flash) || void 0 === Uw ? void 0 : Uw.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Pw ? Pw : null
      }
      frame(ww, Pw) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Uw,
          hint: Fw
        } = this.view;
        if (!this.view.shown || !Uw || !Pw || !this.arrow || !this.map) return;
        const [Dw, uw] = Ww(Uw, Pw[0], Pw[2]), jw = Math.min(100, Math.max(0, Dw)), pw = Math.min(100, Math.max(0, uw)), ow = Math.min(95, Math.max(5, jw)), Lw = Math.min(95, Math.max(5, pw)), Kw = Math.round(180 * function(ww) {
          return ww - Ew.f
        }(ww) / Math.PI), tw = `${ow.toFixed(1)}% ${Lw.toFixed(1)}% ${Kw}`;
        tw !== this.drawnArrow && (this.drawnArrow = tw, this.arrow.style.left = `${ow.toFixed(1)}%`, this.arrow.style.top = `${Lw.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Kw}deg)`), this.district.update(Uw, jw, pw, sw(Uw, Pw[0], Pw[2]), this.map);
        const ew = "hunting" === (null === Fw || void 0 === Fw ? void 0 : Fw.santaHintState) ? Fw : null,
          Qw = null !== ew && function(ww, Pw) {
            let [Uw, , Fw] = Pw;
            const {
              santaHintCircleX: Dw,
              santaHintCircleZ: uw,
              santaHintCircleR: jw
            } = ww;
            return null !== Dw && null !== uw && jw > 0 && Math.hypot(Uw - Dw, Fw - uw) <= jw
          }(ew, Pw);
        Qw !== this.drawnInCircle && (this.drawnInCircle = Qw, this.map.toggleAttribute("data-in-circle", Qw))
      }
      dispose() {
        var ww;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(kw), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ww = this.flashAnimation) || void 0 === ww || ww.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(iw, xw), this.view = vw
      }
      Kt(ww) {
        this.view = ww, document.body.classList.toggle(iw, ww.shown), document.body.classList.toggle(xw, ww.shown && 0 !== ww.naughtyEndsAt), ww.shown && (this.clearFinishEnd(), document.body.classList.add(kw)), hw.l.Kt(Sw, ww, !0)
      }
      scheduleEnd(ww) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Kt({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(kw)
          }), 13e3)
        }), ww)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ww;
        return "hunting" === (null === (ww = this.view.hint) || void 0 === ww ? void 0 : ww.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ww = this.hintMsLeft();
        this.countdown.run(ww), this.targetGlow.run(ww, this.targetFadeMs()), this.circleFade.run(ww, this.targetFadeMs())
      }
      runRing(ww, Pw) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ww);
        const [Uw, Fw] = "Wrapping" === ww ? [gw, 0] : [0, gw], Dw = [{
          strokeDashoffset: Uw
        }, {
          strokeDashoffset: Fw
        }], uw = this.ringFill.animate(Dw, {
          duration: Pw,
          fill: "forwards"
        });
        this.ringAnimation = uw, "Naughty" === ww && (uw.onfinish = () => {
          this.ringAnimation === uw && this.stopRing()
        })
      }
      startWrapRing(ww) {
        this.runRing("Wrapping", ww), this.onWrapStart()
      }
      endWrapRing(ww) {
        const Pw = this.ring;
        if (null === Pw || void 0 === Pw || !Pw.classList.contains("Wrapping")) return;
        var Uw, Fw;
        ww ? null === (Uw = this.ringAnimation) || void 0 === Uw || Uw.finish() : null === (Fw = this.ringAnimation) || void 0 === Fw || Fw.pause();
        Pw.classList.toggle("Cancelled", !ww);
        const Dw = Pw.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ww ? 1.6 : .8
        }], {
          duration: ww ? 350 : 300,
          easing: ww ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Dw, Dw.onfinish = () => {
          this.ringEndAnimation === Dw && this.stopRing()
        }
      }
      stopRing() {
        var ww, Pw, Uw;
        null === (ww = this.ringAnimation) || void 0 === ww || ww.cancel(), null === (Pw = this.ringEndAnimation) || void 0 === Pw || Pw.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Uw = this.ring) || void 0 === Uw || Uw.classList.remove(...Gw)
      }
    }

    function yw(ww, Pw) {
      return 0 === ww || Pw - ww > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Pw : Math.min(ww, Pw)
    }
    var Rw = Uw(1428);
    const Ow = "secretSantaControlsShown",
      Tw = (0, Dw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        const {
          isTouchScreen: Uw
        } = (0, ow.p)(["isTouchScreen"]), Fw = (0, Lw.u)(), {
          t: uw
        } = (0, tw.F)(), jw = (0, Qw.m)(Sw, Pw.getView()).shown, hw = (0, ew.j)(), [Ew] = (0, Dw.useState)((() => {
          var ww;
          return null !== (ww = Kw.h.getItem(Ow)) && void 0 !== ww ? ww : 0
        })), [Zw, gw] = (0, Dw.useState)(Ew >= 2), [Ww, nw] = (0, Dw.useState)(!1), sw = (0, Dw.useRef)(!1), aw = Uw && !Fw, Aw = !Zw && Ww && jw && !aw;
        return (0, Dw.useEffect)((() => {
          if (!jw || Ww || Zw) return;
          const ww = setTimeout((() => {
            nw(!0)
          }), 16500);
          return () => {
            clearTimeout(ww)
          }
        }), [jw, Ww, Zw]), (0, Dw.useEffect)((() => {
          !Aw || hw || sw.current || (sw.current = !0, Kw.h.setItem(Ow, Ew + 1))
        }), [Aw, hw, Ew]), (0, Dw.useEffect)((() => {
          !Zw && Ww && jw && aw && (Pw.tips.show("give"), Kw.h.setItem(Ow, Ew + 1), gw(!0))
        }), [Zw, Ww, jw, aw, Pw, Ew]), (0, ew.k)(Aw ? "secretSanta" : null, hw, (() => {
          gw(!0)
        })), Aw ? (0, Rw.jsxs)("div", {
          className: pw()("ControlsTutorialDiv", {
            Covered: hw
          }),
          children: [(0, Rw.jsx)(ew.f, {}), (0, Rw.jsx)(ew.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Rw.jsx)(ew.b, {
            header: uw("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Fw && (0, Rw.jsx)(ew.b, {
            header: uw("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Jw = Uw(97),
      Vw = Uw(1853),
      rw = Uw(41984),
      Iw = Uw(6312);

    function Xw() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Nw = (0, Dw.memo)((function(ww) {
      let {
        controller: Pw,
        aim: Uw
      } = ww;
      const Fw = (0, Qw.m)(Sw, Pw.getView()).shown,
        {
          clientEscMenuOptions: uw
        } = (0, ow.p)(["clientEscMenuOptions"]),
        jw = uw.touchActionButtons ? rw.e.Context : rw.e.Primary,
        [pw, Lw] = (0, Dw.useState)(Xw);
      return (0, Qw.i)(Iw.b, (() => {
        Lw(Xw())
      })), Fw && null !== pw && void 0 !== pw && pw.isConnected ? (0, Jw.createPortal)((0, Rw.jsx)(bw, {
        aim: Uw,
        slot: jw
      }, jw), pw) : null
    }));

    function bw(ww) {
      let {
        aim: Pw,
        slot: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return (0, Rw.jsx)(rw.b, {
        ref: Pw.bindKey,
        slot: Uw,
        className: "SecretSantaGiveKey",
        label: Fw("secretSantaHud:giveKey"),
        ...(0, rw.i)((ww => {
          ww && Pw.press()
        })),
        children: (0, Rw.jsx)(Vw.b, {
          name: "gift"
        })
      })
    }
    var wP = Uw(958);

    function PP(ww, Pw, Uw) {
      const Fw = Uw[0] - ww[0],
        Dw = Uw[2] - ww[2],
        uw = Math.hypot(Pw[0], Pw[2]);
      let jw = ww[1];
      const pw = uw > 0 ? (Fw * Pw[0] + Dw * Pw[2]) / uw : 0;
      pw > 0 && (jw += Pw[1] / uw * pw), jw = Math.max(Uw[1], Math.min(Uw[1] + 1.8, jw));
      const ow = [Fw, jw - ww[1], Dw],
        Lw = Math.hypot(ow[0], ow[1], ow[2]),
        Kw = Math.hypot(Pw[0], Pw[1], Pw[2]);
      if (0 === Lw || 0 === Kw) return 0;
      const tw = (ow[0] * Pw[0] + ow[1] * Pw[1] + ow[2] * Pw[2]) / (Lw * Kw);
      return 180 * Math.acos(Math.max(-1, Math.min(1, tw))) / Math.PI
    }
    const UP = [1, .82, .3],
      FP = wP.h.FQ * wP.h.playerEyeToHeightRatio;
    class DP {
      constructor(ww, Pw) {
        this.api = ww, this.give = Pw, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ww => {
          this.key = ww, this.shownCheckedAt = -1 / 0, ww || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ww, Pw, Uw) {
        this.refreshShown();
        const Fw = this.shown && Pw && !Uw ? this.LQ(ww, Pw) : null;
        this.setPicked(Fw), null !== Fw && this.drawRing(Fw)
      }
      press() {
        const ww = performance.now();
        null === this.picked || ww - this.lastSentAt < 300 || (this.lastSentAt = ww, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const ww = performance.now();
        if (ww - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = ww;
          const Pw = this.key;
          this.setShown(null !== Pw && null !== Pw.offsetParent && "visible" === getComputedStyle(Pw).visibility)
        }
      }
      setShown(ww) {
        ww !== this.shown && (this.shown = ww, document.body.classList.toggle("SecretSantaGiveKeyOn", ww))
      }
      LQ(ww, Pw) {
        const {
          api: Uw,
          drawn: Fw,
          eye: Dw
        } = this;
        return Dw[0] = Pw[0], Dw[1] = Pw[1] + FP, Dw[2] = Pw[2], this.candidates.length = 0, Uw.forEachEntity((uw => {
            if (Uw.isLocalPlayer(uw) || !Uw.isEntityInteractable(uw) || !Uw.isEntityDrawn(uw) || !Uw.readDrawnPosition(uw, Fw)) return;
            const jw = Math.hypot(Fw[0] - Pw[0], Fw[1] - Pw[1], Fw[2] - Pw[2]);
            if (jw > 5 || PP(Dw, ww.cameraDirection, Fw) > 90) return;
            const pw = this.feet[this.candidates.length] ??= [0, 0, 0];
            pw[0] = Fw[0], pw[1] = Fw[1], pw[2] = Fw[2], this.candidates.push({
              id: uw,
              feet: pw,
              distance: jw
            })
          })),
          function(ww, Pw, Uw, Fw) {
            var Dw, uw;
            let jw = null,
              pw = 1 / 0;
            for (const ow of Uw) {
              const Uw = PP(ww, Pw, ow.feet);
              Uw > 20 || (Uw < pw || Uw === pw && null !== jw && ow.distance < jw.distance) && Fw(ow) && (jw = ow, pw = Uw)
            }
            return null !== (Dw = null === (uw = jw) || void 0 === uw ? void 0 : uw.id) && void 0 !== Dw ? Dw : null
          }(ww.cameraPosition, ww.cameraDirection, this.candidates, (ww => this.canSee(Dw, ww.feet)))
      }
      canSee(ww, Pw) {
        const {
          api: Uw
        } = this, Fw = Pw[0] - ww[0], Dw = Pw[1] + 1.2 - ww[1], uw = Pw[2] - ww[2], jw = Math.ceil(Math.hypot(Fw, Dw, uw) / .25);
        for (let pw = 1; pw < jw; pw++) {
          const Pw = pw / jw;
          if (Uw.isSolidToPlayerBlockId(Uw.getBlockId(Math.floor(ww[0] + Fw * Pw), Math.floor(ww[1] + Dw * Pw), Math.floor(ww[2] + uw * Pw)))) return !1
        }
        return !0
      }
      setPicked(ww) {
        var Pw, Uw;
        ww !== this.picked && (this.picked = ww, null === (Pw = this.key) || void 0 === Pw || null === (Uw = Pw.firstElementChild) || void 0 === Uw || Uw.classList.toggle("Lit", null !== ww), null === ww && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ww) {
        const {
          anchor: Pw
        } = this;
        if (!this.api.readDrawnPosition(ww, Pw)) return;
        Pw[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ww = [],
            Pw = [];
          for (let Uw = 0; Uw < 40; Uw++) {
            const Fw = Uw / 40 * Math.PI * 2,
              [Dw, uw] = [Math.cos(Fw), Math.sin(Fw)];
            ww.push(.48 * Dw, 0, .48 * uw, .66 * Dw, 0, .66 * uw);
            const [jw, pw] = [2 * Uw, 2 * Uw + 1], [ow, Lw] = [(Uw + 1) % 40 * 2, (Uw + 1) % 40 * 2 + 1];
            Pw.push(jw, pw, Lw, jw, Lw, ow, jw, Lw, pw, jw, ow, Lw)
          }
          return {
            positions: ww,
            indices: Pw
          }
        }(), {
          rgb: UP,
          alpha: .9
        }, Pw));
        const Uw = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Uw, this.ringScale[2] = Uw, this.api.setGameMesh(this.ring, {
          anchor: Pw,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var uP = Uw(41992),
      jP = Uw(42038),
      pP = Uw(1448),
      oP = Uw(1597),
      LP = Uw(42019);
    const KP = (0, Dw.memo)((function(ww) {
      let {
        controller: Pw,
        naughtyEndsAt: Uw
      } = ww;
      return (0, Rw.jsxs)("div", {
        ref: Pw.bindRing,
        className: "SecretSantaRing",
        children: [(0, Rw.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Rw.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Rw.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: gw,
              strokeDashoffset: gw
            }
          })]
        }), Uw > 0 && (0, Rw.jsx)(tP, {
          endsAt: Uw
        })]
      })
    }));

    function tP(ww) {
      let {
        endsAt: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), Fw = (0, LP.f)(Pw);
      return Fw <= 0 ? null : (0, Rw.jsxs)(oP.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Rw.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Rw.jsx)(Vw.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Uw("secretSantaHud:naughty")]
        }), (0, Rw.jsx)("span", {
          children: Uw("secretSantaHud:naughtyWait", {
            seconds: Fw
          })
        })]
      })
    }
    const eP = "user-magnifying-glass",
      QP = "eyes",
      hP = "tree-christmas",
      EP = {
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

    function ZP(ww) {
      return ww && EP[ww] || "snowflake"
    }
    const gP = "SecretSantaDistrictBanner",
      WP = {
        animationDuration: "2200ms"
      },
      nP = (0, Dw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        const {
          t: Uw
        } = (0, tw.F)(), Fw = (0, Qw.m)(aw, Pw.district.getBanner()), [uw, jw] = (0, Dw.useState)(null), ow = function(ww) {
          const [Pw, Uw] = (0, Dw.useState)(-1);
          return (0, Dw.useEffect)((() => {
            if (!ww) return;
            const {
              seq: Pw,
              element: Fw
            } = ww, Dw = () => {
              const ww = null === Fw.nextElementSibling;
              return ww && Uw(Pw), ww
            };
            if (Dw() || !Fw.parentElement) return;
            const uw = new MutationObserver((() => {
              Dw() && uw.disconnect()
            }));
            return uw.observe(Fw.parentElement, {
              childList: !0
            }), () => {
              uw.disconnect()
            }
          }), [ww]), Pw
        }(uw);
        return Fw && Fw.seq !== ow ? (0, Rw.jsxs)(oP.d, {
          level: 3,
          surface: "hud",
          className: pw()(gP, `District-${Fw.key}`),
          style: WP,
          onAnimationEnd: ww => {
            ww.target === ww.currentTarget && jw({
              seq: Fw.seq,
              element: ww.currentTarget
            })
          },
          children: [(0, Rw.jsx)(oP.d, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Rw.jsx)(Vw.b, {
              name: ZP(Fw.key)
            })
          }), Uw(`secretSantaHud:district_${Fw.key}`)]
        }, Fw.seq) : null
      }));
    var sP = Uw(2683),
      aP = Uw(1587);
    const AP = "\x01",
      lP = "\x02";

    function dP(ww) {
      let {
        scarf: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return (0, Rw.jsxs)("span", {
        className: pw()("SecretSantaScarf", `Scarf-${Pw}`, Uw),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Fw(`secretSantaHud:scarfName_${Pw}`)]
      })
    }
    const HP = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA9mSURBVHic7Z1bbBzXecd/Z2b2Tu0sL6Luomj5EtuyIyuNaFu24zoJDAeIgxoOEgF5cF7aoA9N0YfAaVEkRRAU8EtbIH0o2qAFGtRI6xcngC+xYyduZIFB4kvDWKFki16JomiSu+Tscnd2dmfm9GFnyd3lrrj3XVn8AwSx3DkzZ77/zHe+6yHsoK8Q/Z5AEwgODQ3dpCjKJHBCCHEfcBA4BFwGzkop/1cIcQ64aBjGar8n3AgGnoBwOLxP07QnhRCPAXcAE9sMiQsh5qWUPwF+bhjGb3s01Zag9nsC10I0Gr1ZVdXvCCG+ADwIxBoYFgMOA7cARwKBQMayrPd7MN2WMLAEhMPhfYqifMkT/vEWThEDIkKIS8FgMGdZ1tUuTLNtaL28mK7rNwE3CSGOSSmngL2eoK5KKc8Cb7muO7e+vv6eoijDntqpEL4eVTg1FeT+kyEemApy6IDGmekcL76a4cx0jktX7PLDjwghHpdSXozFYocApJRZx3Hm19fXLwK5Xt5/LXR9DdB1fRh4EngEuK8RHQ6cBV4D/qZ0/C1HfTzznVFOnggSCNSetmm6vP07ix/8m8HPXjfLz1d9zTjwnhDiZ1LKGW/RvtiB220aXX0DIpHIXiHEt6WUx4GHGhw24f3sLxfcrojCnnGF+HweVYFQSCEcUljPuCSSNolVG9OUxeuGRfX5al5DSvmYR8azsVjsx2tra++0ectNo2sEeE/+F5sUfjnqjnFcWM+4rGdcLnxgtTfRIhlPSynvj8Vi3+w1Cd18A4Y9tbNFkKemgpyaCnHqZBA9qvCr6Rxv/trkhVeyXZlIad0AODOdw0i5tQ57SEr5FV3XU71UR10jQEo57jlLAOzbo/LMd0d59JEIilJ57LHb/XzjqSgFW/LTF9f56+8nWUnUFFJDiO4SfOHz4Y2F+tjt/orvZ87leeHVLGemTc5MV6zDp6WUzwPXPwGKogSllBv6d98ejaOTGu/PWQT8gnBIIeTp8OSqTSJpk0q7BAIwNqK2RcCXH4+wZ9xHKCQYiqi4Lhukm6ZLTBc8+scB/ui4SiLp8IcLhdLQCUVRgu3eezPoqRlagpWXWHmHVcPphA6viYItKaQlqfQmkfML+Y2FelCgNHDMxwKm6Q6c8LmRCBhUtK2CwuHwPlVVb1JV9TYp5ZQQ4k4p5QHgSmem+PFGywREo9GvCSEe9LzbQ1LKGEXrB+/3kQ7O82OLlgjQdf37Xozm/gYjlDuog6YJiEajXwMeaNG77QmiUZXxMY2s6WKaLk6VRSvzEplxcDMuMte6udsJNE2Ap3a2CP/Y7X4e8KKUx+7wc2Y6x5ueo1MVoew6NE0Q01ViejHavp5xmXs/hz2fR2ZcZL7MGnJ6OrUtaEUFPVr+4Z/+fpTPPxxhfKwytXD4iSFOPzEEwC/PmLzyi0x7M20Cti1ZXLIrHDw34+Ku9lnaNdAKARXRxU/fE2DNsMlkHEKhoofrurC0YpNM2iS8m96/r3e5n7l4nrl4vmfXawcd84TLPc9B9DgHFTuOWJ/Rl1jQ9YBqBxMYB5aklPPlqdN2r9MzAj73mTATB/2YObeuedhLZC3J7ILLSrpiEnHXdQ/quv4v1Q5mCUIUs22qqsZ1XT8rhJiWUs4YhvFqK/Po6RsQCAgCgaJ5mEjazC8UGhjVGZiWZGbO4fxVh9kFl8srNdl/WQhxukEHs5TWvE8I8XwsFju0trb2783Oq20CZNZFhLdfSrIph/MfWBWWUTeRNSXnzheYvVDg3AWbS/Pb+iJvAJ9owcGckFL+BfCGruuXm30T2iag8LscBARKVEHZpSKiRXPTzbjIdQeZKdrgl8Y11D2+di/XEF5+Pcd/Pdew37EGvAnMA39a/WW5g3npin2t1OlDwGeB3hIAgCVxlx3c5eKTnU/Y2Pn+KfgGTeC1Uk2pEOKclPIvS1+cPBHgz57SefhUCD1a+XZ/46koeLnln7y0zg9/lC7/+jTw7WbmeiNZQeUCn3YcZ9ZxnIvZbPZqLBb7brmDedcdfm6/VWPNsMnnlbISGIdE0iGxarOecXjoPj8//FHFNbaredqCG4IAIcTfOY7zSkngjY4rT52aptsVo+GGIAAgnU6f6fccaqGvBIRCoq8hC6947Ka+TaDXBIRCgnCwqFNDoeLi1q2qiO2g6/q3vMLdg+XlM71GKwRUFLt+9R9SHJ/UOD6hcXxSY29s02qYXXA4v+Ayu+ASGXP4wTNDnZp3W9B1/cfAyUFIm7ZCwLPA06UPi2suL72d56W3i+Hfm/eq+DQ4N1/pbJ0YG4zlRtf1bwEngb4LnxYJeMZz1Wt6jO8vtuflappgbFSFC90JU3hqp0L4hw9oxZ6DqRCnpoIcPqBhWbIiblWCNIuOZcnBbBdNE2AYxmokEvmKpmnf9ByPtvSnpglGR1RGhzVGR1Siu1QefWQXl67YFY0XnYKU8mD55xf/ey+33ewnFFLwaZtl7aW4laKAZUmSiwXy7+XA6azR0JJeyGQyi7quPwM8B0wCU0KI+7yba5gQVYG77ggyFFG2CODwAY3dj4V58N4AiaTN67/qGAkV89OjCotLxThRqWZ1PeOSWLVJJB1suyhwN+N2XPi0YwV5baC/9X6e83q6hhVFiZYKXKWUr1/rHOV1/gA+TRAKCT5aqmy4APD7r3GiDqHkePUyo9exldHzMDe8zFgs9nCz5yilNXsZpu43boiUpJTyKV3Xpa7rA5eovm4IGNYV1NZn2zdHazsMhnHeAD51PMjRycCGebieKZqI/cDllaJzef7qFpM73uy5rhsCSnBdudEZabZBQMn2j+5SME1Jwa6vnaTpsjxf4NmXLWYXXLJW3WOfbXYefSVAWhKZchBRFVGn91c6xWMun5dbrJNQ6NptzuXNgOVNeocOahw+UHnr5Y6XsCTOir3pbDmSpQWHt+eu6WS+4TjOfzZz//SbACwX+6JXwVaW1nRTXipzfbN4NjMuUdXGUppffWKIf/3HPRV/M02XxSWbo5Mq4ZCgYMsNv8M0XRKrDotLBRJJh9z7VjNebhx4VlGUFwzDaLpMZXBUUFla077aXlnhoQNbb8tIO1v6xnyaYO6S1arN/wsp5WulGqFWhM9AEdACfJogPKzUrLJIeNUXpSqMUEhwcH+lN1ewZVsOVyqV+l7Lgz10hQAv0dF1+DTBvZ+OQJnAR4dVRkc0EslieOFai+sgoCMElGWWquNCPYFpupg5iWm6vLuQ55N3hhgd0Rgd0bj1aICCLTfK1AcNLROg6/qn6gXiSn1i3UKpw2XVcHgtt7X91MpXfvZpAn2X2hYBifSWe1ps+WRlaImAaDT6mJcPOO1VhrV4dYGtgrZNCkFRBGoBnKuFCsvIjSi4+ta+g+WVoo9QKicJBZt3oRNpyexCsYzxnQ+dats/7hVytY2mCfCe/KcbKeGrTnTsHlGKCY6cLNrbYYUrwyqaI9kdUhjRBNlFG0URhPyCsF8QCigENEFi3SHZREljdaS1mTDGP79s8dZM/YCglPJ1IcR042esj1begCfrCb9WZqkapWT8muFw+Uqeo5N+Du73MxTZlFDo52kyH3W2r6yZSuzstesE3hBCzBqG8Vz7s2qNgNPlH558fIjPnKov8BJS6c2qsvJExy1HAywsFjZyAeGQguMOpOUSB/4HmO6U8OlEj9hf/XmUgF8QChRf+XBIQVHqC7weyp2kQv1YS7/wZWDOMIzfd3qfuY6YoeUlfAzoriTtQAixsra21pX9RwcyH6CElW0fDdUnCNawgLqFbjmXAxmKUCf8qBN+ZNbFTTm4qw6q5RLd5yM8phEZ0wjqat2C2eX/GycaHcOvp/DrBlqkvR5lKeV/CCHmdV0/C0wDc53aHnkgCShBhBXUsIK618f47Y2Pcx0NKzmKlRwFQA1Y+HUDv27g0w3UQG0zZyXhcu5CgZXkFnN3witfPOV9jgsh5qPR6MtlDXst7UPaKAHlG2d3DD5bkjOcrqsSxwpgLo1jLo2DR0hgNIE/auAzQcvHuHRZ8Mu3FpmJLzeyXdqElHJCCHGKzYa996o2n22IkLoZjRq73NbcdPXNl/ZvGVtvEfbZkmBBErQhWJAoLly4mscfVjZUS2RMw9dAzxleDKiWCvJ9NEFIHm3oHLWQyRWYiS/x69kFZuLLLK01rcLipUaQ7TaGrSBA1/XPbSfwatxy1MeJu/3cc1eAE3f7GRpSNghQCkNo+WG0fIyALYmKd7eMv1Aj9j+y5x6G9oI/WlQbok6soh4BweVP4He2PhitYmktw0x8md/HlztCSHkj3wYBsVjs68BxKeWXGq0iiAR9HJsY586J3Uzdtp/xWAQtkqGgpJHZGIqzuQGhJlbZpf5myzlqEaDH7sXnG90cG8kQHEng11P4dGPj79UECFdDzccIpm+tuHansbSWYXp2wSNkiUyu4TqmuBDieeCdUkurwHvygb/dLr5TLvBjE7uZ3Nv4Xk3tEFANv24QGEni+NKsLIGWH0bND6Pa/Sl/n1tcK3tDGiLkDeB7hmG8WlqEP1tP+McmdnPsyKbQBwF5Qydv6ACE+z0ZYHJvjMm9Mb44dQvAJhkfLjETX641ZKOltfQGfFiudv7k/ts4cfO+jgpcESYR9V00Kto6t7wBmhZlaNcn0bRox67db8zElzn73mVe+M0H5X+OG4ZxpPQGVOj8R+6eQAjBSipL0KcS8Gn4tPZMRVeGSNv3IrDRRBJNWUUTq2haAZ9vtPjjH0GI3jRzdxuZXJ5U1iKVyWHmLI5NjFUTMMG1/AApJTmrQM4q6jMhBAG/RtCnEvT70FqsE5RoFOQ4Badok8d6kj3uPqyCTTJtksrkSGUt7Abj3w17wpWE5FBVhYBPI+C9Ia0Scr3CKtikMhZGNkcqY2EVWstftByKcByXrJMn6/l65YSEAj4UMfD/oKkp2I7LatpsW+DV6FgsqJyQ1bSJT1M33xC/dt0RYjvuhg5PZS0yue7sQde1YFzBdijYDuvev3IpERIKaAR8gxkDTGUtkqlsVwVejZ5JYpOQYiQy4NMI+DfXkH6g9IQb3u9+oG+PolWwK/RoMODrmMlbD+WmYTJtNjCi+xgYXVDP5G2HkHKBN2Ma9hIDQ0A5avkgoYBvW5O33DRcTZsDKfBqDCQB1ZBSks3VNnmzuULHTcNe4rogoBrlJu/lZaOBEYOLG8t9HUDsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ+wQ0GfsENBn7BDQZ/w/OBa5EPIaUpcAAAAASUVORK5CYII="
    };

    function qP(ww) {
      let {
        hat: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return (0, Rw.jsxs)("span", {
        className: pw()("SecretSantaHat", `Hat-${Pw}`, Uw),
        children: [(0, Rw.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: HP[Pw],
          alt: "",
          draggable: !1
        }), Fw(`secretSantaHud:hatName_${Pw}`)]
      })
    }

    function MP(ww) {
      let {
        district: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return (0, Rw.jsxs)("span", {
        className: pw()("SecretSantaDistrictName", void 0 !== Pw && `District-${Pw}`, Uw),
        children: [(0, Rw.jsx)(Vw.b, {
          name: ZP(Pw)
        }), " ", void 0 !== Pw ? Fw(`secretSantaHud:district_${Pw}`) : "?"]
      })
    }

    function mP(ww) {
      let {
        scarf: Pw,
        hat: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return (0, Rw.jsx)(Rw.Fragment, {
        children: fP(Fw("secretSantaHud:lookName", {
          scarf: AP,
          hat: lP
        }), (0, Rw.jsx)(dP, {
          scarf: Pw
        }), (0, Rw.jsx)(qP, {
          hat: Uw
        }))
      })
    }

    function fP(ww) {
      for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
      const uw = [];
      return ww.split(AP).forEach(((ww, Pw) => {
        Pw > 0 && uw.push(Uw[0]), ww.split(lP).forEach(((ww, Pw) => {
          Pw > 0 && uw.push(Uw[1]), uw.push(ww)
        }))
      })), uw.map(((ww, Pw) => (0, Rw.jsx)(Dw.Fragment, {
        children: ww
      }, Pw)))
    }
    const BP = {
        circle: {
          icon: eP,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: eP,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: hP,
          text: "secretSantaHud:targetLit"
        }
      },
      zP = (0, Dw.memo)((function(ww) {
        var Pw, Uw, Fw;
        let {
          controller: uw,
          market: jw,
          hint: ow,
          nextHintAt: Lw,
          pulse: Kw,
          rush: ew
        } = ww;
        const {
          t: Qw
        } = (0, tw.F)(), hw = (0, sP.i)("hiddenPlayerNames"), Ew = null !== (Pw = null === ow || void 0 === ow ? void 0 : ow.santaHintState) && void 0 !== Pw ? Pw : "none", Zw = null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.santaHintTargetName) && void 0 !== Uw ? Uw : null, gw = null !== Zw && (0, Rw.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, aP.g)(Zw, hw)
        }), Ww = "hunting" === Ew && null !== ow, nw = Ww && !0 === ow.santaHintTreeLit, sw = function(ww, Pw) {
          const [Uw, Fw] = (0, Dw.useState)(null);
          Pw && (null === Uw || void 0 === Uw ? void 0 : Uw.contract) !== ww && Fw({
            contract: ww,
            until: performance.now() + 1e4
          });
          const uw = (null === Uw || void 0 === Uw ? void 0 : Uw.contract) === ww ? Uw.until : 0,
            jw = (0, LP.f)(uw);
          0 !== uw && 0 === jw && Fw({
            contract: ww,
            until: 0
          });
          return Pw && jw > 0
        }(null !== (Fw = null === ow || void 0 === ow ? void 0 : ow.santaHintContract) && void 0 !== Fw ? Fw : 0, Ww && ow.santaHintCircleR > 0 && !nw && !ew), aw = Ww && !0 === ow.santaHintCatchUp, Aw = dw(ow, jw);
        let lw, Hw = `${Ew}-${null!==Zw&&void 0!==Zw?Zw:""}`;
        if ("noGiftee" === Aw.kind) lw = Qw("secretSantaHud:finding");
        else if ("lost" === Aw.kind) lw = (0, Rw.jsxs)(Rw.Fragment, {
          children: [(0, Rw.jsx)(Vw.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", fP(Qw("secretSantaHud:lostLine", {
            name: AP
          }), gw)]
        });
        else if ("look" === Aw.kind) {
          var qw;
          Hw += `-scarf-${Aw.scarf}-${null!==(qw=Aw.hat)&&void 0!==qw?qw:""}`, lw = fP(Qw("secretSantaHud:lookingFor", {
            name: AP,
            clue: lP
          }), gw, (0, Rw.jsx)(SP, {
            scarf: Aw.scarf,
            hat: Aw.hat
          }))
        } else {
          const ww = "district" === Aw.kind ? Aw.district : void 0;
          Hw += `-district-${null!==ww&&void 0!==ww?ww:"?"}`, lw = fP(Qw("secretSantaHud:findIn", {
            name: AP,
            district: lP
          }), gw, (0, Rw.jsx)(MP, {
            district: ww,
            className: "SecretSantaClueChip"
          }))
        }
        const [Mw, mw] = (0, Dw.useState)({
          key: Hw,
          pulse: Kw
        });
        Mw.key !== Hw && mw({
          key: Hw,
          pulse: Kw
        });
        const fw = Mw.key === Hw && Kw !== Mw.pulse;
        return (0, Rw.jsxs)(oP.d, {
          level: 3,
          surface: "hud",
          className: pw()("SecretSantaTarget", `State-${Ew}`),
          children: [lw, "hunting" === Ew && (0, Rw.jsxs)(Rw.Fragment, {
            children: [(0, Rw.jsx)(YP, {
              controller: uw,
              nextHintAt: Lw,
              note: nw ? "lit" : sw ? aw ? "catchUp" : "circle" : null
            }), fw && (0, Rw.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Kw)]
          })]
        }, Hw)
      }));

    function YP(ww) {
      let {
        controller: Pw,
        nextHintAt: Uw,
        note: Fw
      } = ww;
      const {
        t: uw
      } = (0, tw.F)(), jw = (0, LP.f)(Uw), [pw, ow] = (0, Dw.useState)(null), [Lw, Kw] = (0, Dw.useState)(null);
      (0, Dw.useLayoutEffect)((() => {
        if (!pw) return;
        const ww = () => {
          const ww = pw.offsetWidth,
            Pw = pw.offsetHeight;
          Kw((Uw => Uw && Uw.width === ww && Uw.height === Pw ? Uw : {
            width: ww,
            height: Pw
          }))
        };
        ww();
        const Pw = new ResizeObserver(ww);
        return Pw.observe(pw), () => {
          Pw.disconnect()
        }
      }), [pw]);
      return (0, Rw.jsxs)(Rw.Fragment, {
        children: [(0, Rw.jsx)("div", {
          ref: ow,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Lw && Lw.width > 8 && Lw.height > 8 && (0, Rw.jsx)("svg", {
            viewBox: `0 0 ${Lw.width} ${Lw.height}`,
            children: (0, Rw.jsx)("path", {
              ref: Pw.bindCountdown,
              d: `M${Lw.width/2} 2H${Lw.width-2}V${Lw.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Fw ? (0, Rw.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Rw.jsx)(Vw.b, {
            name: "arrows-rotate"
          }), " ", uw("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, jw)
          })]
        }) : (0, Rw.jsx)(iP, {
          kind: Fw
        }, Fw)]
      })
    }

    function SP(ww) {
      let {
        scarf: Pw,
        hat: Uw
      } = ww;
      return (0, Rw.jsxs)(Rw.Fragment, {
        children: [(0, Rw.jsx)(dP, {
          scarf: Pw,
          className: "SecretSantaClueChip"
        }), null !== Uw && (0, Rw.jsxs)(Rw.Fragment, {
          children: [(0, Rw.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Rw.jsx)(qP, {
            hat: Uw,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function iP(ww) {
      let {
        kind: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), {
        icon: Fw,
        text: Dw
      } = BP[Pw];
      return (0, Rw.jsxs)("div", {
        className: pw()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Pw}`),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Rw.jsx)(Vw.b, {
            name: Fw
          })
        }), " ", Uw(Dw)]
      })
    }
    const kP = "SecretSantaTip",
      xP = (0, Dw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        const {
          t: Uw
        } = (0, tw.F)(), Fw = (0, Qw.m)(mw, Pw.tips.getShown());
        return Fw ? (0, Rw.jsxs)(oP.d, {
          level: 3,
          surface: "panel",
          className: pw()(kP, {
            Naughty: "naughty" === Fw.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Rw.jsx)(oP.d, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, Rw.jsx)(Vw.b, {
              name: Hw[Fw.tip]
            })
          }), (0, Rw.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === Fw.tip ? (0, Rw.jsxs)(Rw.Fragment, {
              children: [(0, Rw.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Uw("secretSantaHud:naughty")
              }), (0, Rw.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, Rw.jsx)(GP, {
                  clue: Fw.clue
                })
              }), (0, Rw.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Uw("secretSantaHud:naughtyRule")
              })]
            }) : (0, Rw.jsxs)(Rw.Fragment, {
              children: [(0, Rw.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, Rw.jsx)(Vw.b, {
                  name: "lightbulb"
                }), " ", Uw("secretSantaHud:tipTitle")]
              }), (0, Rw.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Uw(`secretSantaHud:tip_${Fw.tip}`)
              })]
            })
          })]
        }, Fw.id) : null
      }));

    function GP(ww) {
      let {
        clue: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)();
      switch (Pw.kind) {
        case "look":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: fP(Uw("secretSantaHud:naughtyLook", {
              clue: AP
            }), null === Pw.hat ? (0, Rw.jsx)(dP, {
              scarf: Pw.scarf
            }) : (0, Rw.jsx)(mP, {
              scarf: Pw.scarf,
              hat: Pw.hat
            }))
          });
        case "district":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: fP(Uw("secretSantaHud:naughtyDistrict", {
              district: AP
            }), (0, Rw.jsx)(MP, {
              district: Pw.district
            }))
          });
        case "hunting":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Uw("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Uw("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Uw("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return Pw
      }
    }
    var vP = Uw(2590);
    const CP = "SecretSantaNextStep",
      yP = (0, Dw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        const {
          status: Uw,
          hint: Fw,
          market: Dw,
          bells: uw
        } = (0, Qw.m)(Sw, Pw.getView()), jw = function(ww, Pw, Uw, Fw) {
          if (!0 !== (null === ww || void 0 === ww ? void 0 : ww.santaStatusFirstMatch)) return null;
          if (0 !== Fw) return {
            kind: "santaClose"
          };
          if ("lost" === (null === Pw || void 0 === Pw ? void 0 : Pw.santaHintState)) return {
            kind: "lost"
          };
          if (!Pw || "hunting" !== Pw.santaHintState || null === Pw.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== Pw.santaHintScarf) return {
            kind: "look",
            scarf: Pw.santaHintScarf
          };
          const Dw = null === Uw || void 0 === Uw ? void 0 : Uw.santaMarketDistricts[Pw.santaHintDistrict];
          return Dw ? {
            kind: "district",
            district: Dw
          } : {
            kind: "blend"
          }
        }(Uw, Fw, Dw, uw);
        return jw ? (0, Rw.jsxs)(oP.d, {
          level: 3,
          surface: "hud",
          className: pw()(CP, {
            Danger: "santaClose" === jw.kind
          }),
          children: [(0, Rw.jsx)(Vw.b, {
            name: "santaClose" === jw.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, Rw.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, Rw.jsx)(RP, {
              step: jw
            })
          })]
        }) : null
      }));

    function RP(ww) {
      let {
        step: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), {
        isTouchScreen: Fw
      } = (0, ow.p)(["isTouchScreen"]), Dw = (0, Lw.u)();
      switch (Pw.kind) {
        case "santaClose":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Uw("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Uw("secretSantaHud:stepLost")
          });
        case "district":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: fP(Uw("secretSantaHud:stepDistrict", {
              district: AP
            }), (0, Rw.jsxs)("span", {
              className: pw()("SecretSantaDistrictName", `District-${Pw.district}`),
              children: [(0, Rw.jsx)(Vw.b, {
                name: ZP(Pw.district)
              }), " ", Uw(`secretSantaHud:district_${Pw.district}`)]
            }))
          });
        case "look":
          return Fw && !Dw ? (0, Rw.jsx)(Rw.Fragment, {
            children: fP(Uw("secretSantaHud:stepLookTouch", {
              clue: AP,
              give: Uw("secretSantaHud:giveKey")
            }), (0, Rw.jsx)(dP, {
              scarf: Pw.scarf
            }))
          }) : (0, Rw.jsx)(Rw.Fragment, {
            children: fP(Uw("secretSantaHud:stepLookKey", {
              clue: AP,
              key: lP
            }), (0, Rw.jsx)(dP, {
              scarf: Pw.scarf
            }), (0, Rw.jsx)(vP.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, Rw.jsx)(Rw.Fragment, {
            children: Uw("secretSantaHud:stepBlend")
          });
        default:
          return Pw
      }
    }
    const OP = "SecretSantaRushBanner",
      cP = {
        animationDuration: "4500ms"
      },
      TP = (0, Dw.memo)((function(ww) {
        let {
          shownAt: Pw
        } = ww;
        const {
          t: Uw
        } = (0, tw.F)(), Fw = (0, LP.f)(0 === Pw ? 0 : Pw + 4500);
        return 0 === Pw || 0 === Fw ? null : (0, Rw.jsxs)(oP.d, {
          level: 3,
          className: OP,
          style: cP,
          children: [(0, Rw.jsx)(oP.d, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, Rw.jsx)(Vw.b, {
              name: "bells"
            })
          }), (0, Rw.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Rw.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Uw("secretSantaHud:rushTitle")
            }), (0, Rw.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Uw("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function JP(ww) {
      let {
        litAt: Pw,
        hunters: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)(), Dw = (0, LP.f)(Pw);
      return (0, Rw.jsxs)("span", {
        className: pw()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Dw <= 0
        }),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Rw.jsx)(Vw.b, {
            name: hP
          })
        }), " ", Dw > 0 ? Fw("secretSantaHud:treeLightsOn", {
          seconds: Dw
        }) : Fw(Uw > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function VP(ww) {
      let {
        on: Pw
      } = ww;
      return (0, Rw.jsx)("span", {
        className: pw()("SecretSantaTreeLightString", {
          On: Pw
        }),
        "aria-hidden": "true"
      })
    }
    const rP = (0, Dw.memo)((function(ww) {
      var Pw, Uw;
      let {
        controller: Dw,
        market: uw,
        hint: jw,
        pulse: ow,
        treeLightsOn: Lw,
        santaDistricts: Kw
      } = ww;
      const {
        t: ew
      } = (0, tw.F)(), Qw = null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.santaHintState) && void 0 !== Pw ? Pw : "none", hw = "hunting" === Qw && jw ? jw.santaHintDistrict : -1, Ew = null !== (Uw = null === uw || void 0 === uw ? void 0 : uw.santaMarketDistricts) && void 0 !== Uw ? Uw : Fw, Zw = "hunting" === Qw && uw && jw ? function(ww, Pw) {
        const {
          santaHintCircleX: Uw,
          santaHintCircleZ: Fw,
          santaHintCircleR: Dw,
          santaHintContract: uw
        } = Pw;
        if (null === Uw || null === Fw || Dw <= 0) return null;
        const [jw, pw] = Ww(ww, Uw, Fw), ow = 200 * Dw / ww.santaMarketSize, Lw = XP(jw), Kw = Math.sqrt(Math.max(0, (ow / 2) ** 2 - (Lw - jw) ** 2)), tw = XP(pw - Kw >= 9 ? pw - Kw : pw + Kw);
        return {
          left: jw,
          top: pw,
          size: ow,
          contract: uw,
          badgeLeft: Lw,
          badgeTop: tw
        }
      }(uw, jw) : null;
      return (0, Rw.jsxs)(oP.d, {
        level: 3,
        ref: Dw.bindMap,
        className: pw()("SecretSantaMinimap", `State-${Qw}`, {
          WithCircle: null !== Zw
        }),
        children: [(0, Rw.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Rw.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Ew.map(((ww, Pw) => (0, Rw.jsxs)("div", {
            className: pw()("SecretSantaDistrict", `District-${ww}`, {
              Target: Pw === hw
            }),
            "data-district": Pw,
            children: [(0, Rw.jsx)(oP.d, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, Rw.jsx)(Vw.b, {
                name: ZP(ww)
              })
            }), (0, Rw.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: ew(`secretSantaHud:district_${ww}`)
            }), "greatTree" === ww && (0, Rw.jsx)(VP, {
              on: Lw
            })]
          }, ww)))
        }), hw >= 0 && (0, Rw.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: IP(hw),
          children: [(0, Rw.jsx)("div", {
            ref: Dw.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Rw.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, ow)]
        }), Kw.map((ww => (0, Rw.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: IP(ww),
          "aria-label": ew("secretSantaHud:santaArea"),
          children: (0, Rw.jsx)(oP.d, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, Rw.jsx)(Vw.b, {
              name: QP
            })
          })
        }, ww))), Zw && (0, Rw.jsxs)("div", {
          ref: Dw.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Rw.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Zw.left}%`,
              top: `${Zw.top}%`,
              width: `${Zw.size}%`,
              height: `${Zw.size}%`
            }
          }, Zw.contract), (0, Rw.jsx)(oP.d, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Zw.badgeLeft}%`,
              top: `${Zw.badgeTop}%`
            },
            children: (0, Rw.jsx)(Vw.b, {
              name: eP
            })
          }, `badge-${Zw.contract}`)]
        }), (0, Rw.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Rw.jsx)("div", {
            ref: Dw.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Rw.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Rw.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Rw.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Rw.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Qw && (0, Rw.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Rw.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Rw.jsx)(Vw.b, {
              name: "snowflake"
            })
          }), (0, Rw.jsx)("span", {
            className: "SmallTextBold",
            children: ew("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function IP(ww) {
      const [Pw, Uw] = nw(ww);
      return {
        left: `${Pw}%`,
        top: `${Uw}%`
      }
    }

    function XP(ww) {
      return Math.min(91, Math.max(9, ww))
    }

    function NP(ww) {
      let {
        bells: Pw
      } = ww;
      return (0, Rw.jsx)("div", {
        className: pw()("SecretSantaFrost", `Bells-${Pw}`),
        "aria-hidden": "true",
        children: (0, Rw.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function bP(ww) {
      let {
        bells: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)();
      return (0, Rw.jsxs)("span", {
        className: pw()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Pw}`),
        children: [(0, Rw.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Rw.jsx)(Vw.b, {
            name: "bell"
          })
        }), " ", Uw(2 === Pw ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const wU = [],
      PU = [gP, OP, kP, CP];

    function UU(ww) {
      var Pw, Uw;
      let {
        controller: Fw
      } = ww;
      const Dw = (0, Qw.m)(Sw, Fw.getView());
      return (0, Rw.jsxs)(Rw.Fragment, {
        children: [Dw.shown && (0, Rw.jsx)(NP, {
          bells: Dw.bells
        }), (0, Rw.jsx)("div", {
          ref: Fw.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Rw.jsx)(KP, {
          controller: Fw,
          naughtyEndsAt: Dw.naughtyEndsAt
        }), Dw.shown && (0, Rw.jsxs)(Rw.Fragment, {
          children: [(0, Rw.jsx)(oU, {
            controller: Fw,
            status: Dw.status,
            endsAt: Dw.endsAt,
            bells: Dw.bells,
            treeLitAt: Dw.treeLitAt,
            rush: Dw.rush,
            rushBannerAt: Dw.rushBannerAt
          }), (0, Rw.jsx)(FU, {
            controller: Fw,
            market: Dw.market,
            hint: Dw.hint,
            pulse: Dw.pulse,
            treeLightsOn: 0 !== Dw.treeLitAt,
            rush: Dw.rush,
            santaDistricts: null !== (Pw = null === (Uw = Dw.status) || void 0 === Uw ? void 0 : Uw.santaStatusSantaDistricts) && void 0 !== Pw ? Pw : wU
          }), (0, Rw.jsx)(uP.f, {
            children: (0, Rw.jsx)(zP, {
              controller: Fw,
              market: Dw.market,
              hint: Dw.hint,
              nextHintAt: Dw.nextHintAt,
              pulse: Dw.pulse,
              rush: Dw.rush
            })
          })]
        })]
      })
    }

    function FU(ww) {
      let {
        controller: Pw,
        market: Uw,
        hint: Fw,
        pulse: uw,
        treeLightsOn: jw,
        rush: ow,
        santaDistricts: Lw
      } = ww;
      const {
        t: Kw
      } = (0, tw.F)(), [ew, Qw] = (0, Dw.useState)(null);
      (0, Iw.s)(ew, DU);
      const hw = ow ? Lw : wU;
      return (0, Rw.jsx)("div", {
        ref: Qw,
        className: pw()("SecretSantaMapPanel", {
          WithLegendRoom: ow
        }),
        children: (0, Rw.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Rw.jsx)(rP, {
            controller: Pw,
            market: Uw,
            hint: Fw,
            pulse: uw,
            treeLightsOn: jw,
            santaDistricts: hw
          }), ow && (0, Rw.jsxs)(oP.d, {
            level: 3,
            surface: "hud",
            className: pw()("SecretSantaMapLegend", {
              Empty: 0 === hw.length
            }),
            children: [(0, Rw.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Rw.jsx)(Vw.b, {
                name: QP
              })
            }), (0, Rw.jsx)("span", {
              children: Kw("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function DU(ww) {
      const Pw = () => {
        const Pw = ww.getBoundingClientRect();
        let Uw = 0;
        for (const ww of pU()) ww.left < Pw.right && ww.right > Pw.left && (Uw = Math.max(Uw, ww.bottom));
        const Fw = (0, Iw.o)(Pw.left, Pw.right, Uw);
        uU(ww, "--ss-map-top", Uw + 6), uU(ww, "--ss-map-bottom", null === Fw ? null : (0, Iw.i)(ww) - Fw + 6)
      };
      Pw();
      const Uw = jU(Pw);
      return {
        layout: Pw,
        clear: () => {
          Uw(), ww.style.removeProperty("--ss-map-top"), ww.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function uU(ww, Pw, Uw) {
      const Fw = null === Uw ? "" : `${Math.ceil(Uw)}px`;
      ww.style.getPropertyValue(Pw) !== Fw && ww.style.setProperty(Pw, Fw)
    }

    function jU(ww) {
      const Pw = document.querySelector(`.${jP.o}`),
        Uw = new ResizeObserver(ww);
      for (const uw of [document.querySelector(`.${jP.l}`), Pw]) uw && Uw.observe(uw);
      const Fw = new MutationObserver(ww),
        Dw = null === Pw || void 0 === Pw ? void 0 : Pw.querySelector(".TopRightElementsRight");
      return Dw && Fw.observe(Dw, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Uw.disconnect(), Fw.disconnect()
      }
    }

    function pU() {
      const ww = `.${jP.o}`,
        Pw = document.querySelectorAll(`.${jP.l}, ${ww} .TopRightIcon, ${ww} .CondensedSocialBarInner`);
      return Array.from(Pw, (ww => ww.getBoundingClientRect())).filter((ww => ww.width > 0 && ww.height > 0))
    }
    const oU = (0, Dw.memo)((function(ww) {
      let {
        controller: Pw,
        status: Uw,
        endsAt: Fw,
        bells: uw,
        treeLitAt: jw,
        rush: pw,
        rushBannerAt: ow
      } = ww;
      const {
        t: Lw
      } = (0, tw.F)(), [Kw, ew] = (0, Dw.useState)(null);
      return function(ww) {
        (0, Dw.useLayoutEffect)((() => {
          if (!ww) return;
          const Pw = document.documentElement;
          let Uw = 0,
            Fw = window.innerWidth;
          const Dw = () => {
              ww.style.removeProperty("top");
              const Fw = pU(),
                Dw = Array.from(ww.children).filter((ww => ww instanceof HTMLElement && !PU.some((Pw => ww.classList.contains(Pw))))),
                uw = ww.getBoundingClientRect(),
                jw = ww => {
                  const Pw = uw.left + ww.offsetLeft,
                    Uw = uw.top + ww.offsetTop;
                  return {
                    left: Pw,
                    right: Pw + ww.offsetWidth,
                    top: Uw,
                    bottom: Uw + ww.offsetHeight
                  }
                },
                pw = Dw.map(jw);
              let ow = 0;
              for (let ww = 0; ww < Fw.length; ww++) {
                let ww = ow;
                for (const Pw of pw)
                  for (const Uw of Fw) {
                    Pw.left < Uw.right + jP.j && Pw.right > Uw.left - jP.j && Pw.top + ow < Uw.bottom + 4 && Pw.bottom + ow > Uw.top && (ww = Math.max(ww, Math.ceil(Uw.bottom + 4 - Pw.top)))
                  }
                if (ww === ow) break;
                ow = ww
              }
              ow > 0 && (ww.style.top = `${ww.getBoundingClientRect().top+ow}px`);
              const Lw = ww.querySelector(`:scope > .${CP}`),
                Kw = Math.max(0, ...[...pw, ...Lw ? [jw(Lw)] : []].map((ww => ww.bottom - uw.top)));
              (0, pP.s)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Uw = Math.max(Uw, Math.ceil(ww.getBoundingClientRect().top + Kw)), Pw.style.setProperty("--ss-top-bar-bottom", `${Uw}px`))
            },
            uw = () => {
              window.innerWidth !== Fw && (Fw = window.innerWidth, Uw = 0), Dw()
            };
          Dw();
          const jw = new ResizeObserver(Dw);
          jw.observe(ww);
          const pw = jU(Dw),
            ow = new MutationObserver((ww => {
              ww.some((ww => {
                const Pw = ww.target instanceof Element ? ww.target : ww.target.parentElement;
                return !(null !== Pw && void 0 !== Pw && Pw.closest(".SecretSantaClock"))
              })) && Dw()
            }));
          ow.observe(ww, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Lw = new MutationObserver((ww => {
              ww.some((ww => ww.target instanceof Element && ww.target.classList.contains("Chat"))) && Dw()
            })),
            Kw = document.querySelector(".TopLeftElements");
          return Kw && Lw.observe(Kw, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", uw), () => {
            jw.disconnect(), pw(), ow.disconnect(), Lw.disconnect(), window.removeEventListener("resize", uw), Pw.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ww])
      }(Kw), (0, Rw.jsxs)("div", {
        ref: ew,
        className: "SecretSantaTop",
        children: [(0, Rw.jsxs)(oP.d, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, Rw.jsx)(LU, {
            endsAt: Fw,
            rush: pw
          }), Uw && (0, Rw.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Rw.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Rw.jsx)(Vw.b, {
                name: "star"
              }), " ", Uw.santaStatusPoints]
            }, Uw.santaStatusPoints), (0, Rw.jsx)("span", {
              className: "SecretSantaRank",
              children: Lw("secretSantaHud:rank", {
                rank: Uw.santaStatusRank,
                players: Uw.santaStatusPlayers
              })
            })]
          })]
        }), Uw && (0, Rw.jsx)(KU, {
          status: Uw,
          bells: uw,
          treeLitAt: jw
        }), (0, Rw.jsx)(yP, {
          controller: Pw
        }), (0, Rw.jsx)(nP, {
          controller: Pw
        }), (0, Rw.jsx)(TP, {
          shownAt: ow
        }), (0, Rw.jsx)(xP, {
          controller: Pw
        })]
      })
    }));

    function LU(ww) {
      let {
        endsAt: Pw,
        rush: Uw
      } = ww;
      const Fw = (0, LP.f)(Pw);
      return 0 === Pw ? (0, Rw.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Rw.jsxs)("span", {
        className: pw()("SecretSantaClock", {
          Rush: Uw,
          Urgent: Fw <= 30
        }),
        children: [(0, Rw.jsx)(Vw.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Rw.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, LP.d)(Fw)
        }, Uw ? Fw : void 0)]
      })
    }
    const KU = (0, Dw.memo)((function(ww) {
      let {
        status: Pw,
        bells: Uw,
        treeLitAt: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), uw = Math.min(2, Math.max(0, Pw.santaStatusHunters)), jw = Pw.santaStatusScarf, pw = (0, Rw.jsx)(mP, {
        scarf: jw,
        hat: Pw.santaStatusHat
      });
      let ow = (0, Rw.jsx)("span", {
        children: fP(Dw("secretSantaHud:youWearLook", {
          look: AP
        }), pw)
      });
      if (Pw.santaStatusKnown) {
        const ww = Pw.santaStatusHatKnown ? fP(Dw("secretSantaHud:spottedLook", {
          look: AP
        }), pw) : fP(Dw("secretSantaHud:spottedScarf", {
          scarf: AP
        }), (0, Rw.jsx)(dP, {
          scarf: jw
        }));
        ow = (0, Rw.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Rw.jsx)(Vw.b, {
            name: "eye"
          }), " ", ww]
        })
      }
      let Lw = null;
      return 0 !== Fw ? Lw = (0, Rw.jsx)(JP, {
        litAt: Fw,
        hunters: uw
      }) : 0 !== Uw ? Lw = (0, Rw.jsx)(bP, {
        bells: Uw
      }) : uw > 0 && (Lw = (0, Rw.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Rw.jsx)(Vw.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Dw(1 === uw ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Rw.jsxs)(oP.d, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [Lw, ow]
      }, uw)
    }));
    var tU = Uw(4014);
    const eU = [226, 36, 52],
      QU = [246, 250, 255],
      hU = [168, 214, 255],
      EU = [24, 24, 28],
      ZU = [44, 44, 50],
      gU = [112, 112, 122],
      WU = [255, 112, 36];

    function nU(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ww[0], ww[1], ww[2], Uw],
        maxColor: [Pw[0], Pw[1], Pw[2], Uw]
      }, {
        timeFraction: 1,
        minColor: [ww[0], ww[1], ww[2], 0],
        maxColor: [Pw[0], Pw[1], Pw[2], 0]
      }]
    }

    function sU(ww, Pw, Uw) {
      let [Fw, Dw, uw] = ww;
      return {
        pos1: [Fw - Pw, Dw, uw - Pw],
        pos2: [Fw + Pw, Dw + Uw, uw + Pw]
      }
    }

    function aU(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Uw = .45 * Pw;
      return [{
        texture: "square_particle",
        ...sU(ww, Uw, 1.4 * Pw),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Pw,
        maxSize: .34 * Pw,
        manualEmitCount: Math.round(26 * Pw),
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
        colorGradients: nU(ZU, gU, .95),
        hideDist: 48,
        blendMode: tU.g.Standard
      }, {
        texture: "square_particle",
        ...sU(ww, .6 * Uw, 1.2 * Pw),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Pw),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [EU[0], EU[1], EU[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [EU[0], EU[1], EU[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: tU.g.Standard
      }, {
        texture: "glint",
        ...sU(ww, .7 * Uw, 1.2 * Pw),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Pw),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: nU(WU, eU),
        hideDist: 48,
        blendMode: tU.g.Add
      }]
    }

    function AU(ww, Pw) {
      return {
        texture: "glint",
        ...sU(ww, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Pw,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: nU(QU, hU),
        hideDist: 16,
        blendMode: tU.g.Add
      }
    }
    var lU = Uw(127);
    const dU = "harp_pling",
      HU = "cloth1",
      qU = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      MU = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      mU = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      fU = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      BU = "keysJingle",
      zU = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      YU = [.6, 1.35],
      SU = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function iU(ww, Pw) {
      return 1 === Pw ? ww : {
        ...ww,
        manualEmitCount: Math.max(1, Math.round(ww.manualEmitCount * Pw))
      }
    }
    class kU {
      constructor(ww, Pw) {
        this.api = ww, this.localPlayerId = Pw, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, lU.isMobile)() ? .6 : 1, ww.preloadSounds([dU, BU, HU])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ww) {
        const Pw = this.hint;
        this.hint = ww, "none" !== ww.santaHintState && (Pw && Pw.santaHintContract === ww.santaHintContract ? null === Pw.santaHintScarf && null !== ww.santaHintScarf ? this.play(MU) : null === Pw.santaHintHat && null !== ww.santaHintHat && this.play(mU) : this.play(qU))
      }
      receiveStatus(ww) {
        (ww.santaStatusKnown && !this.spotted || ww.santaStatusHatKnown && !this.hatSpotted) && this.play(fU), this.spotted = ww.santaStatusKnown, this.hatSpotted = ww.santaStatusHatKnown;
        const Pw = !0 === ww.santaStatusRush;
        if (Pw !== this.rush) {
          if (this.rush = Pw, Pw) {
            const [ww, Pw] = YU;
            this.api.playSound(this.localPlayerId, BU, ww, Pw), this.play(SU)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, HU, .5, 1.2)
      }
      setBells(ww) {
        this.bells = ww;
        const Pw = zU[ww],
          [Uw, Fw] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ww, Dw) => {
          var uw;
          const [jw, pw] = null !== (uw = Pw[Dw]) && void 0 !== uw ? uw : [0, 1], ow = Math.min(1, jw * Uw), Lw = pw * Fw;
          var Kw;
          (0 === ow && ww.target > 0 && ww.sound && this.stopLater(ww), ww.target = ow, ow > 0 && Lw !== ww.rate) && (ww.rate = Lw, null === (Kw = ww.sound) || void 0 === Kw || Kw.rate(Lw))
        }))
      }
      receiveFx(ww) {
        let {
          santaFxKind: Pw,
          santaFxAt: Uw
        } = ww;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Pw) Uw && this.burst(aU(Uw));
          else if ("toTunnel" === Pw) this.later(300, (() => {
          const [ww, Pw, Uw] = this.ahead();
          this.burst([AU([ww, Pw - 1, Uw], 36)])
        }));
        else {
          const [ww, Pw, Uw] = this.ahead();
          this.burst(aU([ww, Pw - .6, Uw], .8))
        }
      }
      frame(ww) {
        const {
          cameraPosition: Pw,
          cameraDirection: Uw
        } = ww;
        this.camera[0] = Pw[0], this.camera[1] = Pw[1], this.camera[2] = Pw[2], this.look[0] = Uw[0], this.look[1] = Uw[1], this.look[2] = Uw[2];
        const Fw = performance.now(),
          Dw = Math.min(.1, (Fw - (this.lastFrameAt || Fw)) / 1e3);
        this.lastFrameAt = Fw;
        for (const jw of this.layers) {
          if (0 === jw.volume && 0 === jw.target && !jw.sound) continue;
          jw.target > 0 && !jw.sound && (jw.sound = this.api.playSound(this.localPlayerId, BU, 0, jw.rate, void 0, !0));
          const ww = (jw.target > jw.volume ? 3 : 1.2) * Dw;
          var uw;
          if (jw.volume = jw.target > jw.volume ? Math.min(jw.target, jw.volume + ww) : Math.max(jw.target, jw.volume - ww), jw.volume <= 0 && 0 === jw.target) this.silence(jw);
          else null === (uw = jw.sound) || void 0 === uw || uw.setRelativeVolume(jw.volume)
        }
      }
      dispose() {
        for (const ww of this.timers) window.clearTimeout(ww);
        this.timers.clear();
        for (const ww of this.layers) ww.target = 0, this.silence(ww)
      }
      silence(ww) {
        var Pw;
        null === (Pw = ww.sound) || void 0 === Pw || Pw.stop(), ww.sound = null, ww.volume = 0
      }
      stopLater(ww) {
        const Pw = ww.sound,
          Uw = window.setTimeout((() => {
            this.timers.delete(Uw), ww.sound === Pw && 0 === ww.target && this.silence(ww)
          }), ww.volume / 1.2 * 1e3 + 150);
        this.timers.add(Uw)
      }
      ahead() {
        const [ww, Pw, Uw] = this.camera, [Fw, Dw, uw] = this.look;
        return [ww + 1.8 * Fw, Pw + 1.8 * Dw - .35, Uw + 1.8 * uw]
      }
      later(ww, Pw) {
        const Uw = window.setTimeout((() => {
          this.timers.delete(Uw), Pw()
        }), ww);
        this.timers.add(Uw)
      }
      play(ww) {
        for (const [Pw, Uw, Fw] of ww) 0 === Pw ? this.api.playSound(this.localPlayerId, dU, Uw, Fw) : this.later(Pw, (() => {
          this.api.playSound(this.localPlayerId, dU, Uw, Fw)
        }))
      }
      burst(ww) {
        for (const Pw of ww) this.api.playParticleEffect(iU(Pw, this.particleShare))
      }
    }
    class xU {
      constructor(ww) {
        this.api = ww, this.wait = null
      }
      Gt(ww) {
        const Pw = performance.now();
        this.wait = {
          min: ww.santaFlyoverMin,
          max: ww.santaFlyoverMax,
          start: ww.santaFlyoverStart,
          until: Pw + ww.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Pw
        }
      }
      frame(ww) {
        const Pw = this.wait;
        if (!Pw) return;
        const Uw = performance.now(),
          Fw = Uw - Pw.lastFrameAt;
        Pw.lastFrameAt = Uw, Uw > Pw.until ? this.wait = null : null !== Pw.loadedAt ? (Pw.settledFrames = Fw <= 60 ? Pw.settledFrames + 1 : 0, Pw.settledFrames >= 6 && Uw - Pw.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ww && this.isLoaded(Pw, ww) && (Pw.loadedAt = Uw)
      }
      isLoaded(ww, Pw) {
        let {
          min: Uw,
          max: Fw,
          start: Dw
        } = ww;
        if (Pw[0] < Uw[0] || Pw[0] > Fw[0] || Pw[2] < Uw[2] || Pw[2] > Fw[2]) return !1;
        const uw = wP.h.ft,
          jw = ww => ww.map((ww => Math.floor(ww / uw))),
          pw = [jw(Pw), jw(Dw)],
          [ow, Lw] = [jw(Uw), jw(Fw)];
        for (let Kw = ow[0]; Kw <= Lw[0]; Kw++)
          for (let ww = ow[1]; ww <= Lw[1]; ww++)
            for (let Pw = ow[2]; Pw <= Lw[2]; Pw++) {
              if (pw.some((Uw => {
                  let [Fw, Dw, uw] = Uw;
                  return (Kw - Fw) ** 2 + (ww - Dw) ** 2 + (Pw - uw) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Kw * uw, ww * uw, Pw * uw)) return !1
            }
        return !0
      }
    }
    var GU = Uw(1644);
    class vU {
      constructor(ww) {
        this.api = ww, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Wt()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Wt()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Wt()
      }
      resend() {
        this.sent = null, this.Wt()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Wt() {
        var ww, Pw, Uw;
        const Fw = (0, GU.eb)().gameRender(),
          Dw = null !== (ww = null === Fw || void 0 === Fw ? void 0 : Fw.backing) && void 0 !== ww ? ww : null === Fw || void 0 === Fw ? void 0 : Fw.canvas,
          uw = null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.width) && void 0 !== Pw ? Pw : 0,
          jw = null !== (Uw = null === Dw || void 0 === Dw ? void 0 : Dw.height) && void 0 !== Uw ? Uw : 0;
        if (uw <= 0 || jw <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const pw = window.innerWidth / window.innerHeight,
          ow = function(ww, Pw) {
            const Uw = Math.max(ww, Pw);
            return Uw < 1400 ? Math.pow(1400 / Uw, .45) : 1
          }(uw, jw),
          Lw = this.sent;
        if (Lw && Math.abs(pw / Lw.aspect - 1) < .02 && Math.abs(ow / Lw.tagScale - 1) < .02) return;
        this.sent = {
          aspect: pw,
          tagScale: ow
        };
        const Kw = {
          santaViewAspect: pw,
          santaTagScale: ow
        };
        this.api.sendMessageToServer("secretSantaView", Kw)
      }
    }
    var CU = Uw(66751),
      yU = Uw(66754),
      RU = Uw(41848);
    const OU = [{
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
      cU = (0, Dw.memo)((function() {
        const {
          t: ww
        } = (0, tw.F)();
        return (0, Rw.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [OU.map((Pw => {
            let {
              icon: Uw,
              title: Fw,
              line: Dw,
              points: uw
            } = Pw;
            return (0, Rw.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Rw.jsx)(oP.d, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, Rw.jsx)(Vw.b, {
                  name: Uw
                })
              }), (0, Rw.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Rw.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ww(Fw)
                }), (0, Rw.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ww(Dw, {
                    points: uw
                  })
                })]
              })]
            }, Fw)
          })), (0, Rw.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Rw.jsx)(Vw.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, Rw.jsx)("span", {
              children: ww("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      TU = "secretSantaIntroShown";
    class JU {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ww => {
          this.element = ww, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ww) {
        this.armedUntil = performance.now() + ww + 3e3
      }
      close() {
        const ww = performance.now();
        this.closable(ww) && this.fadeOut(ww, 1)
      }
      frame(ww) {
        const Pw = performance.now(),
          Uw = this.snowAlpha(Pw);
        if ("off" === this.stage) {
          if (!(Uw >= 1 && (!ww || Pw < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Pw)
        }
        const Fw = Math.min(1, (Pw - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Uw >= 1) return void this.draw(Fw);
          if (!(Pw < this.armedUntil)) return Uw > 0 ? void this.draw(Fw * Uw) : (this.setStage("off", Pw), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Pw, Fw)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Pw)), this.snowCleared ||= Uw <= 0, !(Pw >= this.introUntil || this.snowCleared && Uw > 0)) return void this.draw(Fw);
          this.fadeOut(Pw, this.drawn)
        }
        const Dw = this.outFrom * (1 - (Pw - this.stageAt) / 200);
        Dw <= 0 && this.setStage("off", Pw), this.draw(Math.max(0, Dw))
      }
      closable(ww) {
        return "intro" === this.stage && ww - this.stageAt >= 1e3
      }
      setStage(ww, Pw) {
        this.stage = ww, this.stageAt = Pw, this.drawClosable(!1)
      }
      startIntro(ww, Pw) {
        const Uw = this.introCount();
        Kw.h.setItem(TU, Uw + 1), this.introUntil = ww + (Uw < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ww), this.stageAt = ww - 300 * Pw
      }
      fadeOut(ww, Pw) {
        this.outFrom = Math.max(0, Pw), this.setStage("out", ww)
      }
      introCount() {
        var ww;
        return null !== (ww = Kw.h.getItem(TU)) && void 0 !== ww ? ww : 0
      }
      snowAlpha(ww) {
        var Pw, Uw, Fw, Dw;
        (null === (Pw = this.fade) || void 0 === Pw || !Pw.isConnected) && ww - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ww, this.fade = document.querySelector(`[${RU.c}]`));
        const uw = null === (Uw = this.fade) || void 0 === Uw ? void 0 : Uw.style;
        if (!uw || "none" === uw.display) return 0;
        const jw = null !== (Fw = null === (Dw = uw.backgroundColor.match(/\d+/g)) || void 0 === Dw ? void 0 : Dw.slice(0, 3).map(Number)) && void 0 !== Fw ? Fw : [];
        return 3 === jw.length && jw.every((ww => ww >= 200)) && Number(uw.opacity) || 0
      }
      draw(ww) {
        const Pw = Math.round(100 * ww) / 100;
        this.element && Pw !== this.drawn && (this.drawn = Pw, this.element.style.opacity = String(Pw), this.element.style.display = Pw > 0 ? "flex" : "none")
      }
      drawClosable(ww) {
        this.element && ww !== this.drawnClosable && (this.drawnClosable = ww, this.element.classList.toggle("Closable", ww))
      }
    }
    const VU = (0, Dw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        const {
          t: Uw
        } = (0, tw.F)(), {
          isTouchScreen: Fw
        } = (0, ow.p)(["isTouchScreen"]), uw = (0, Lw.u)();
        return (0, Dw.useEffect)((() => {
          const ww = () => {
            Pw.close()
          };
          return window.addEventListener("pointerdown", ww, !0), () => {
            window.removeEventListener("pointerdown", ww, !0)
          }
        }), [Pw]), (0, Rw.jsx)("div", {
          ref: Pw.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Rw.jsxs)(oP.d, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, Rw.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Rw.jsx)(Vw.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Uw("secretSantaHud:titleName")]
            }), (0, Rw.jsx)(cU, {}), !uw && (0, Rw.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Rw.jsx)(Vw.b, {
                name: Fw ? "hand-back-point-up" : "computer-mouse"
              }), Uw(Fw ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      rU = "SecretSantaMode";

    function IU(ww) {
      document.body.classList.toggle("SecretSantaPodium", ww)
    }
    const XU = function(ww, Pw, Uw, Fw) {
      let {
        localPlayerId: jw
      } = Fw;
      const pw = new Cw((() => {
          var ww;
          null === (ww = ew) || void 0 === ww || ww.wrapStarted()
        })),
        ow = new JU,
        Lw = [0, 0, 0];
      let Kw = null,
        tw = null,
        ew = null,
        Qw = null,
        hw = null,
        Ew = null,
        Zw = null,
        gw = null;
      const Ww = ww => {
          Kw && null !== ww && ww !== jw && !gw && (gw = {
            target: ww,
            at: performance.now(),
            first: null
          })
        },
        nw = (ww, Pw) => {
          gw = null, pw.pressGift(ww.at, Pw)
        },
        sw = (ww, Pw, Uw) => {
          const Fw = [0, 0, 0];
          Uw && ww.readDrawnPosition(Pw.target, Fw) ? Pw.first ? nw(Pw, function(ww, Pw, Uw, Fw) {
            const Dw = Uw[0] - ww[0],
              uw = Uw[1] - ww[1],
              jw = Uw[2] - ww[2],
              pw = Math.hypot(Dw, uw, jw);
            return 0 === pw || Fw <= 0 ? {
              distance: pw,
              awaySpeed: 0
            } : {
              distance: pw,
              awaySpeed: (Dw * (Uw[0] - Pw[0]) + uw * (Uw[1] - Pw[1]) + jw * (Uw[2] - Pw[2])) / pw / Fw
            }
          }(Uw, Pw.first.pos, Fw, (performance.now() - Pw.first.at) / 1e3)) : Pw.first = {
            pos: Fw,
            at: performance.now()
          } : nw(Pw, null)
        };
      return {
        onCreate: ww => {
          Kw = ww, document.body.classList.add(rU), ew = new kU(ww, jw), Qw = new CU.d(ww, yU.f), hw = new xU(ww), Ew = new vU(ww);
          const Pw = new DP(ww, (Pw => {
            const Uw = {
              santaGiveTarget: Pw
            };
            ww.sendMessageToServer("secretSantaGive", Uw), Ww(Pw)
          }));
          Zw = Pw, tw = (0, uw.W)((0, Dw.createElement)(Dw.Fragment, null, (0, Dw.createElement)(UU, {
            controller: pw
          }), (0, Dw.createElement)(Nw, {
            controller: pw,
            aim: Pw
          }), (0, Dw.createElement)(Tw, {
            controller: pw
          }), (0, Dw.createElement)(VU, {
            controller: ow
          })))
        },
        onClose: () => {
          var ww, Pw, Uw, Fw, Dw;
          document.body.classList.remove(rU), IU(!1), null === (ww = tw) || void 0 === ww || ww(), tw = null, pw.dispose(), null === (Pw = ew) || void 0 === Pw || Pw.dispose(), ew = null, null === (Uw = Qw) || void 0 === Uw || Uw.dispose(), Qw = null, hw = null, null === (Fw = Ew) || void 0 === Fw || Fw.dispose(), Ew = null, null === (Dw = Zw) || void 0 === Dw || Dw.dispose(), Zw = null, Kw = null
        },
        onPlayerAltAction: (ww, Pw, Uw, Fw, Dw, uw) => {
          Ww(uw)
        },
        onPlayerAttackEntity: (ww, Pw) => {
          Ww(Pw)
        },
        onAfterRender: (ww, Pw) => {
          var Uw, Fw, Dw, uw, tw;
          const Ew = null !== (Uw = Kw) && void 0 !== Uw && Uw.readDrawnPosition(jw, Lw) ? Lw : null;
          gw && Kw && sw(Kw, gw, Ew), null === (Fw = Zw) || void 0 === Fw || Fw.frame(Pw, Ew, pw.getView().naughtyEndsAt > performance.now()), pw.frame(Pw.cameraHeading, Ew), null === (Dw = ew) || void 0 === Dw || Dw.frame(Pw), null === (uw = Qw) || void 0 === uw || uw.onAfterRender(Pw.cameraPosition), null === (tw = hw) || void 0 === tw || tw.frame(Ew), ow.frame(pw.getView().shown)
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          var Uw;
          if ("secretSantaHint" === ww) pw.receiveHint(Pw), null === (Uw = ew) || void 0 === Uw || Uw.receiveHint(Pw);
          else if ("secretSantaStatus" === ww) {
            var Fw;
            pw.receiveStatus(Pw), null === (Fw = ew) || void 0 === Fw || Fw.receiveStatus(Pw)
          } else if ("secretSantaWrap" === ww) {
            gw && nw(gw, null);
            const {
              santaWrapMs: ww,
              santaWrapDone: Uw
            } = Pw;
            pw.receiveWrap(ww, Uw)
          } else if ("secretSantaMarket" === ww) {
            var Dw;
            null === (Dw = ew) || void 0 === Dw || Dw.reset(), pw.receiveMarket(Pw)
          } else if ("secretSantaBells" === ww) {
            var uw;
            const {
              santaBellsLevel: ww
            } = Pw;
            pw.receiveBells(ww), null === (uw = ew) || void 0 === uw || uw.setBells(ww)
          } else if ("secretSantaFx" === ww) {
            var jw;
            const ww = Pw;
            "toTunnel" === ww.santaFxKind && pw.snowBlink(), null === (jw = ew) || void 0 === jw || jw.receiveFx(ww)
          } else if ("secretSantaTip" === ww) pw.tips.Gt(Pw.santaTipMoment);
          else if ("secretSantaFlyover" === ww) {
            var Lw, tw;
            if (null === (Lw = hw) || void 0 === Lw || Lw.Gt(Pw), ow.receiveFlyover(Pw.santaFlyoverWaitMs), ow.isFirstMatches()) null === (tw = Kw) || void 0 === tw || tw.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ww) {
            const {
              santaPodiumShown: ww
            } = Pw;
            var Qw;
            if (IU(ww), !ww) null === (Qw = Ew) || void 0 === Qw || Qw.resend()
          }
        }
      }
    }
  },
  66863: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      f: () => Dw
    });
    var Fw = Uw(472);
    const Dw = (0, Fw.Jb)([0, 0, -1]),
      uw = [{
        name: "S",
        bearing: (0, Fw.Jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Fw.Jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Dw
      }, {
        name: "W",
        bearing: (0, Fw.Jb)([1, 0, 0])
      }]
  },
  66870: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      e: () => uw
    });
    var Fw = Uw(66863);

    function Dw(ww, Pw, Uw) {
      return [100 * (Uw.mapMaxX - ww) / (Uw.mapMaxX - Uw.mapMinX), 100 * (Pw - Uw.mapMinZ) / (Uw.mapMaxZ - Uw.mapMinZ)]
    }

    function uw(ww, Pw, Uw, uw) {
      const [jw, pw] = Dw(ww, Pw, uw), ow = Fw.f - Uw;
      return {
        rotation: ow,
        transform: `rotate(${ow}rad) translate(-${jw}%, -${pw}%)`
      }
    }
  },
  66214: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      c: () => uw
    });
    const Fw = 1 / .6,
      Dw = {
        kind: "smokePuff"
      };
    class uw {
      constructor(ww, Pw, Uw) {
        this.style = ww, this.capacity = Pw, this.half = Uw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, Pw, Uw) {
        var Fw;
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Uw === this.lastFrame) return !1;
        if (this.lastFrame = Uw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const uw = null !== (Fw = this.particles) && void 0 !== Fw ? Fw : this.make(ww, Pw, Uw);
        return uw && (uw.moveTo(Pw, this.half), uw.emit(Dw)), !0
      }
      make(ww, Pw, Uw) {
        if (Uw - this.failedFrame < this.retryFrames && Uw >= this.failedFrame) return null;
        const uw = ww.createParticles(function(ww, Pw) {
          var Uw;
          const [
            [uw, jw, pw],
            [ow, Lw, Kw]
          ] = ww.colours, [tw, ew] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Qw = {
            minColor: [uw, jw, pw, tw],
            maxColor: [ow, Lw, Kw, ew]
          }, hw = [{
            timeFraction: 0,
            ...Qw
          }];
          return ww.hold && hw.push({
            timeFraction: ww.hold,
            ...Qw
          }), hw.push({
            timeFraction: 1,
            minColor: [uw, jw, pw, 0],
            maxColor: [ow, Lw, Kw, 0]
          }), {
            texture: null !== (Uw = ww.texture) && void 0 !== Uw ? Uw : ww.soft ? Dw : "square_particle",
            capacity: Pw,
            minLifeTime: ww.life[0] / Fw,
            maxLifeTime: ww.life[1] / Fw,
            minEmitPower: ww.power[0] * Fw,
            maxEmitPower: ww.power[1] * Fw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * Fw * Fw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: hw,
            blendMode: ww.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pw,
          half: this.half
        });
        return uw.isLive() ? (this.retryFrames = 0, this.particles = uw, uw) : (uw.dispose(), this.failedFrame = Uw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66751: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(127);
    class Dw {
      constructor(ww, Pw) {
        this.api = ww, this.style = Pw, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Fw.isMobile)() ? Pw.touch : Pw.desktop;
        const {
          half: Uw,
          low: Dw,
          high: uw
        } = Pw.box;
        this.boxHalfExtents = [Uw, (uw - Dw) / 2, Uw]
      }
      onAfterRender(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Uw = performance.now(),
          Fw = 0 === this.lastMs ? 0 : Math.min(Uw - this.lastMs, 250) / 1e3;
        this.lastMs = Uw;
        const {
          half: Dw,
          low: uw,
          high: jw
        } = this.style.box, pw = Math.hypot(ww[0] - this.last[0], ww[1] - this.last[1], ww[2] - this.last[2]) > Dw;
        if (this.last[0] = ww[0], this.last[1] = ww[1], this.last[2] = ww[2], pw && this.dispose(), (pw || Uw >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Uw + 250, this.roofed = this.hasRoof(ww)), !this.api.particlesEnabled()) return void this.dispose();
        const ow = this.tier.perS * Pw;
        if (this.roofed || ow <= 0) return void(this.budget = 0);
        const Lw = this.at;
        let Kw;
        Lw[0] = ww[0], Lw[1] = ww[1] + (uw + jw) / 2, Lw[2] = ww[2], this.system ? (this.budget = Math.min(this.budget + ow * Fw, ow / 4), Kw = Math.floor(this.budget), this.budget -= Kw) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Lw,
          half: this.boxHalfExtents
        }), Kw = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Kw > 0 && (this.system.moveTo(Lw, this.boxHalfExtents), this.system.emit(Kw))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ww;
        null === (ww = this.system) || void 0 === ww || ww.dispose(), this.system = null
      }
      hasRoof(ww) {
        let [Pw, Uw, Fw] = ww;
        const Dw = Math.floor(Pw),
          uw = Math.floor(Fw);
        let jw = 0;
        for (let pw = Math.floor(Uw) + 1; pw <= Math.floor(Uw) + this.style.box.high; pw++)
          if (jw = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Dw, pw, uw)) ? jw + 1 : 0, jw >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66754: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => tw,
      f: () => ow
    });
    var Fw = Uw(4014),
      Dw = Uw(66214);

    function uw(ww, Pw, Uw, Fw) {
      let [Dw, uw, jw] = ww;
      return [{
        timeFraction: 0,
        minColor: [Dw, uw, jw, 0]
      }, {
        timeFraction: Uw,
        minColor: [Dw, uw, jw, Pw]
      }, {
        timeFraction: Fw,
        minColor: [Dw, uw, jw, Pw]
      }, {
        timeFraction: 1,
        minColor: [Dw, uw, jw, 0]
      }]
    }
    const jw = [8, 12],
      pw = .3,
      ow = {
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
          minLifeTime: jw[0] / Dw.b,
          maxLifeTime: jw[1] / Dw.b,
          minEmitPower: 1.1 * Dw.b * .8,
          maxEmitPower: 1.1 * Dw.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [pw, -1, pw],
          colorGradients: uw([245, 250, 255], .9, .12, .85),
          blendMode: Fw.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Lw = [.9, 1.2],
      Kw = [.04, .1],
      tw = {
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
          minLifeTime: Lw[0] / Dw.b,
          maxLifeTime: Lw[1] / Dw.b,
          minEmitPower: 14 * Dw.b * .9,
          maxEmitPower: 14 * Dw.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Kw[0], -1, Kw[0]],
          dir2: [Kw[1], -1, Kw[1]],
          colorGradients: uw([190, 210, 235], .6, .08, .9),
          blendMode: Fw.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);