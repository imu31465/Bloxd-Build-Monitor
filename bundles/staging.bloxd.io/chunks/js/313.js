export const id = 313;
export const ids = [313];
export const modules = {
  43423: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => uQ
    });
    const Yb = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Vb = Qb(73),
      Hb = Qb(3852),
      Sb = Qb(1385),
      rb = Qb.n(Sb),
      fb = Qb(23),
      mb = Qb(1744),
      Ab = Qb(40),
      Fb = Qb(1477),
      wb = Qb(39963),
      Xb = Qb(1804),
      Gb = Qb(30);
    var Tb = Qb(42160),
      kb = Qb(42156);
    const ib = 2 * Math.PI * 17;

    function ab(bb, Lb, Qb) {
      const {
        santaMarketMinX: Yb,
        santaMarketMinZ: Vb,
        santaMarketSize: Hb
      } = bb;
      return (0, kb.d)(Lb, Qb, {
        mapMinX: Yb,
        mapMaxX: Yb + Hb,
        mapMinZ: Vb,
        mapMaxZ: Vb + Hb
      })
    }

    function lb(bb) {
      const Lb = 100 / 3;
      return [bb % 3 * Lb, Math.floor(bb / 3) * Lb]
    }

    function Nb(bb, Lb, Qb) {
      return function(bb, Lb, Qb, Yb, Vb) {
        const Hb = Qb / 3,
          Sb = bb => Math.min(2, Math.max(0, Math.floor(bb / Hb)));
        return 3 * Sb(Vb - Lb) + 2 - Sb(Yb - bb)
      }(bb.santaMarketMinX, bb.santaMarketMinZ, bb.santaMarketSize, Lb, Qb)
    }
    const sb = "secretSantaDistrictEntered",
      xb = "data-here";
    class zb {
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
      update(bb, Lb, Qb, Yb, Vb) {
        const Hb = performance.now(),
          Sb = 100 / bb.santaMarketSize,
          rb = 4 + .008 * Math.min(1e3, Hb - this.lastAt),
          fb = Math.hypot(Lb - this.lastLeft, Qb - this.lastTop) > rb * Sb;
        this.lastLeft = Lb, this.lastTop = Qb, this.lastAt = Hb;
        const mb = fb ? -1 : this.here,
          Ab = function(bb, Lb, Qb, Yb, Vb) {
            if (bb >= 0) {
              const Lb = 100 / 3,
                [Hb, Sb] = lb(bb);
              if (Qb >= Hb - Vb && Qb <= Hb + Lb + Vb && Yb >= Sb - Vb && Yb <= Sb + Lb + Vb) return bb
            }
            return Lb
          }(mb, Yb, Lb, Qb, 1.5 * Sb);
        if (Ab !== this.here) {
          var Fb, wb;
          this.here = Ab;
          const Lb = bb.santaMarketDistricts[Ab];
          mb >= 0 && Hb - (null !== (Fb = this.bannerAt[Ab]) && void 0 !== Fb ? Fb : -1 / 0) >= 8e3 ? (this.bannerAt[Ab] = Hb, this.bannerSeq++, this.setBanner({
            key: Lb,
            seq: this.bannerSeq,
            at: Hb
          })) : (null === (wb = this.getBanner()) || void 0 === wb ? void 0 : wb.key) !== Lb && this.setBanner(null)
        }
        var Xb, Gb;
        this.here !== this.drawnHere && (null === (Xb = this.drawnCell) || void 0 === Xb || Xb.removeAttribute(xb), this.drawnCell = Vb.querySelector(`[data-district="${this.here}"]`), null === (Gb = this.drawnCell) || void 0 === Gb || Gb.setAttribute(xb, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(bb) {
        null === bb && null === this.banner || (this.banner = bb, Gb.i.YF(sb, bb))
      }
    }
    const Pb = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      gb = ["blend", "clues", "bells", "tree", "coal"],
      Jb = "secretSantaGiftedTipNext";
    const eb = "secretSantaTipChanged";
    class Kb {
      constructor() {
        this.shown = null, this.count = 0, this.FQ = null, this.hideTimer = null
      }
      JF(bb) {
        this.clearTimers(), this.FQ = setTimeout((() => {
          var Lb;
          this.FQ = null;
          const {
            tip: Qb,
            next: Yb
          } = function(bb, Lb) {
            if ("caught" === bb || "coaled" === bb) return {
              tip: bb,
              next: Lb
            };
            const Qb = Lb % gb.length;
            return {
              tip: gb[Qb],
              next: Qb + 1
            }
          }(bb, null !== (Lb = Ab.j.getItem(Jb)) && void 0 !== Lb ? Lb : 0);
          "gifted" === bb && Ab.j.setItem(Jb, Yb), this.showNow(Qb)
        }), 700)
      }
      show(bb) {
        this.clearTimers(), this.showNow(bb)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(bb) {
        this.set({
          tip: bb,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(bb) {
        bb !== this.shown && (this.shown = bb, Gb.i.YF(eb, bb))
      }
      clearTimers() {
        this.FQ && (clearTimeout(this.FQ), this.FQ = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class pb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = bb, this.minSpanMs = Lb, this.element = null, this.animation = null
      }
      bind(bb, Lb, Qb) {
        this.element = bb, this.run(Lb, Qb)
      }
      run(bb) {
        var Lb;
        let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Lb = this.animation) || void 0 === Lb || Lb.cancel(), this.animation = null, !this.element || null === bb) return;
        const Yb = Math.max(1, Qb, this.minSpanMs),
          Vb = Yb - Qb,
          Hb = bb => Math.max(0, Math.min(1, bb / Yb));
        this.animation = this.element.animate([this.at(Hb(Math.max(0, bb) + Vb)), this.at(Hb(Vb))], {
          duration: Math.max(1, bb),
          fill: "forwards"
        })
      }
    }

    function Mb() {
      return new pb((bb => ({
        opacity: .5 + .5 * bb
      })), 5e3)
    }
    class ob {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(bb, Lb, Qb) {
        var Yb, Vb;
        this.forgetOldRoundTrips(bb);
        const Hb = bb - this.lastPressAt;
        if (this.lastPressAt = bb, Hb < this.quietMs() || this.awaitingTimedOut(bb) || "idle" !== this.state || Qb || bb < this.cooldownUntil || null === Lb) return 0;
        const Sb = Math.max(0, Lb.awaySpeed) * ((null !== (Yb = this.averageRoundTrip) && void 0 !== Yb ? Yb : 300) / 1e3);
        return Lb.distance + Sb > 5 ? 0 : (this.state = "predicted", this.predictedAt = bb, 500 + (null !== (Vb = this.averageRoundTrip) && void 0 !== Vb ? Vb : 0))
      }
      JF(bb, Lb, Qb) {
        const Yb = Lb > 0 || !Qb,
          Vb = "predicted" === this.state;
        return Qb && (this.cooldownUntil = bb + 1e3), Yb && Vb ? this.learnRoundTrip(bb, bb - this.predictedAt) : Yb && this.awaitingTimedOut(bb) && (this.timedOutPressAt = null), Lb > 0 ? (this.state = "confirmed", Vb ? null : {
          kind: "start",
          ms: Lb
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Qb
        })
      }
      expired(bb) {
        var Lb;
        return !("predicted" !== this.state || bb - this.predictedAt < 1200 + (null !== (Lb = this.averageRoundTrip) && void 0 !== Lb ? Lb : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(bb, bb - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var bb;
        const Lb = this.recentRoundTrips.reduce(((bb, Lb) => {
          let {
            ms: Qb
          } = Lb;
          return Math.max(bb, Qb)
        }), null !== (bb = this.averageRoundTrip) && void 0 !== bb ? bb : 0);
        return Math.max(300, Lb > 0 ? 1.5 * Lb + 300 : 1e3)
      }
      awaitingTimedOut(bb) {
        return null !== this.timedOutPressAt && bb - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(bb) {
        for (; this.recentRoundTrips.length > 0 && bb - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(bb, Lb) {
        const Qb = Math.min(2e3, Math.max(0, Lb));
        this.averageRoundTrip = null === this.averageRoundTrip ? Qb : this.averageRoundTrip + .3 * (Qb - this.averageRoundTrip), this.recentRoundTrips.push({
          at: bb,
          ms: Qb
        })
      }
    }
    const jb = "secretSantaHudChanged",
      Ib = "SecretSantaHudShown",
      Eb = "SecretSantaMatchOrFinish",
      Ob = "SecretSantaNaughtyLock",
      Bb = ["Wrapping", "Naughty", "Cancelled"],
      hb = {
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
    class tb {
      constructor(bb) {
        this.onWrapStart = bb, this.view = hb, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new pb((bb => ({
          strokeDashoffset: 1 - bb
        }))), this.targetGlow = Mb(), this.circleFade = Mb(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new ob, this.district = new zb, this.tips = new Kb, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = bb => {
          this.map = bb, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = bb => {
          this.arrow = bb, this.drawnArrow = ""
        }, this.bindCountdown = bb => {
          this.countdown.bind(bb, this.hintMsLeft())
        }, this.bindTargetGlow = bb => {
          this.targetGlow.bind(bb, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = bb => {
          this.circleFade.bind(bb, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = bb => {
          var Lb;
          this.stopRing(), this.ring = bb, this.ringFill = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".SecretSantaRingFill")) && void 0 !== Lb ? Lb : null;
          const Qb = this.view.naughtyEndsAt - performance.now();
          bb && Qb > 0 && this.runRing("Naughty", Qb)
        }, this.bindFlash = bb => {
          var Lb;
          null === (Lb = this.flashAnimation) || void 0 === Lb || Lb.cancel(), this.flashAnimation = null, this.flash = bb
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(bb) {
        this.district.reset(), this.tips.clear(), this.YF({
          ...this.view,
          market: bb,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(bb) {
        bb !== this.view.bells && this.YF({
          ...this.view,
          bells: bb
        })
      }
      receiveHint(bb) {
        const Lb = this.view.hint,
          Qb = Cb(this.view.nextHintAt, performance.now() + bb.santaHintNextInMs, 1e3),
          Yb = Qb > this.view.nextHintAt,
          Vb = !Lb || Lb.santaHintContract !== bb.santaHintContract || Lb.santaHintDistrict !== bb.santaHintDistrict || Lb.santaHintCircleX !== bb.santaHintCircleX || Lb.santaHintCircleZ !== bb.santaHintCircleZ,
          Hb = "hunting" === bb.santaHintState && (Yb || Vb) ? this.view.pulse + 1 : this.view.pulse;
        Hb !== this.view.pulse && (this.targetFreshAt = performance.now()), this.YF({
          ...this.view,
          hint: bb,
          nextHintAt: Qb,
          pulse: Hb
        }), this.restartCountdown()
      }
      receiveStatus(bb) {
        var Lb, Qb;
        const Yb = performance.now(),
          Vb = Cb(this.view.endsAt, Yb + bb.santaStatusMsLeft),
          Hb = bb.santaStatusNaughtyMs > 0 ? Cb(this.view.naughtyEndsAt, Yb + bb.santaStatusNaughtyMs) : 0,
          Sb = 0 !== Hb && 0 === this.view.naughtyEndsAt,
          rb = null !== (Lb = bb.santaStatusTreeLitInMs) && void 0 !== Lb ? Lb : null,
          fb = null === rb ? 0 : Cb(this.view.treeLitAt, Yb + rb),
          mb = !0 === bb.santaStatusRush,
          Ab = mb && 0 === this.view.rushBannerAt ? Yb : this.view.rushBannerAt;
        this.YF({
          ...this.view,
          status: bb,
          endsAt: Vb,
          naughtyEndsAt: Hb,
          treeLitAt: fb,
          rush: mb,
          rushBannerAt: Ab,
          shown: bb.santaStatusMsLeft > 0
        }), this.scheduleEnd(Vb - Yb), Sb ? this.runRing("Naughty", bb.santaStatusNaughtyMs) : 0 === Hb && null !== (Qb = this.ring) && void 0 !== Qb && Qb.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(bb, Lb) {
        if (!this.view.shown) return;
        const Qb = this.wrap.press(bb, Lb, this.view.naughtyEndsAt > bb);
        Qb > 0 && this.startWrapRing(Math.max(1, Qb - (performance.now() - bb)))
      }
      receiveWrap(bb, Lb) {
        const Qb = this.wrap.JF(performance.now(), bb, Lb);
        "start" === (null === Qb || void 0 === Qb ? void 0 : Qb.kind) ? this.startWrapRing(Qb.ms): "end" === (null === Qb || void 0 === Qb ? void 0 : Qb.kind) && this.endWrapRing(Qb.done)
      }
      snowBlink() {
        var bb, Lb, Qb;
        null === (bb = this.flashAnimation) || void 0 === bb || bb.cancel();
        this.flashAnimation = null !== (Lb = null === (Qb = this.flash) || void 0 === Qb ? void 0 : Qb.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Lb ? Lb : null
      }
      frame(bb, Lb) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Qb,
          hint: Yb
        } = this.view;
        if (!this.view.shown || !Qb || !Lb || !this.arrow || !this.map) return;
        const [Vb, Hb] = ab(Qb, Lb[0], Lb[2]), Sb = Math.min(100, Math.max(0, Vb)), rb = Math.min(100, Math.max(0, Hb)), fb = Math.min(95, Math.max(5, Sb)), mb = Math.min(95, Math.max(5, rb)), Ab = Math.round(180 * function(bb) {
          return bb - Tb.f
        }(bb) / Math.PI), Fb = `${fb.toFixed(1)}% ${mb.toFixed(1)}% ${Ab}`;
        Fb !== this.drawnArrow && (this.drawnArrow = Fb, this.arrow.style.left = `${fb.toFixed(1)}%`, this.arrow.style.top = `${mb.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Ab}deg)`), this.district.update(Qb, Sb, rb, Nb(Qb, Lb[0], Lb[2]), this.map);
        const wb = "hunting" === (null === Yb || void 0 === Yb ? void 0 : Yb.santaHintState) ? Yb : null,
          Xb = null !== wb && function(bb, Lb) {
            let [Qb, , Yb] = Lb;
            const {
              santaHintCircleX: Vb,
              santaHintCircleZ: Hb,
              santaHintCircleR: Sb
            } = bb;
            return null !== Vb && null !== Hb && Sb > 0 && Math.hypot(Qb - Vb, Yb - Hb) <= Sb
          }(wb, Lb);
        Xb !== this.drawnInCircle && (this.drawnInCircle = Xb, this.map.toggleAttribute("data-in-circle", Xb))
      }
      dispose() {
        var bb;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Eb), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (bb = this.flashAnimation) || void 0 === bb || bb.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Ib, Ob), this.view = hb
      }
      YF(bb) {
        this.view = bb, document.body.classList.toggle(Ib, bb.shown), document.body.classList.toggle(Ob, bb.shown && 0 !== bb.naughtyEndsAt), bb.shown && (this.clearFinishEnd(), document.body.classList.add(Eb)), Gb.i.YF(jb, bb, !0)
      }
      scheduleEnd(bb) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.YF({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Eb)
          }), 13e3)
        }), bb)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var bb;
        return "hunting" === (null === (bb = this.view.hint) || void 0 === bb ? void 0 : bb.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const bb = this.hintMsLeft();
        this.countdown.run(bb), this.targetGlow.run(bb, this.targetFadeMs()), this.circleFade.run(bb, this.targetFadeMs())
      }
      runRing(bb, Lb) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(bb);
        const [Qb, Yb] = "Wrapping" === bb ? [ib, 0] : [0, ib], Vb = [{
          strokeDashoffset: Qb
        }, {
          strokeDashoffset: Yb
        }], Hb = this.ringFill.animate(Vb, {
          duration: Lb,
          fill: "forwards"
        });
        this.ringAnimation = Hb, "Naughty" === bb && (Hb.onfinish = () => {
          this.ringAnimation === Hb && this.stopRing()
        })
      }
      startWrapRing(bb) {
        this.runRing("Wrapping", bb), this.onWrapStart()
      }
      endWrapRing(bb) {
        const Lb = this.ring;
        if (null === Lb || void 0 === Lb || !Lb.classList.contains("Wrapping")) return;
        var Qb, Yb;
        bb ? null === (Qb = this.ringAnimation) || void 0 === Qb || Qb.finish() : null === (Yb = this.ringAnimation) || void 0 === Yb || Yb.pause();
        Lb.classList.toggle("Cancelled", !bb);
        const Vb = Lb.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: bb ? 1.6 : .8
        }], {
          duration: bb ? 350 : 300,
          easing: bb ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Vb, Vb.onfinish = () => {
          this.ringEndAnimation === Vb && this.stopRing()
        }
      }
      stopRing() {
        var bb, Lb, Qb;
        null === (bb = this.ringAnimation) || void 0 === bb || bb.cancel(), null === (Lb = this.ringEndAnimation) || void 0 === Lb || Lb.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Qb = this.ring) || void 0 === Qb || Qb.classList.remove(...Bb)
      }
    }

    function Cb(bb, Lb) {
      return 0 === bb || Lb - bb > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Lb : Math.min(bb, Lb)
    }
    var qb = Qb(1569);
    const ub = "secretSantaControlsShown",
      cb = (0, Vb.memo)((function(bb) {
        let {
          controller: Lb
        } = bb;
        const {
          isTouchScreen: Qb
        } = (0, fb.m)(["isTouchScreen"]), Yb = (0, mb.v)(), {
          t: Hb
        } = (0, Fb.F)(), Sb = (0, Xb.h)(jb, Lb.getView()).shown, Gb = (0, wb.n)(), [Tb] = (0, Vb.useState)((() => {
          var bb;
          return null !== (bb = Ab.j.getItem(ub)) && void 0 !== bb ? bb : 0
        })), [kb, ib] = (0, Vb.useState)(Tb >= 2), [ab, lb] = (0, Vb.useState)(!1), Nb = (0, Vb.useRef)(!1), sb = Qb && !Yb, xb = !kb && ab && Sb && !sb;
        return (0, Vb.useEffect)((() => {
          if (!Sb || ab || kb) return;
          const bb = setTimeout((() => {
            lb(!0)
          }), 16500);
          return () => {
            clearTimeout(bb)
          }
        }), [Sb, ab, kb]), (0, Vb.useEffect)((() => {
          !xb || Gb || Nb.current || (Nb.current = !0, Ab.j.setItem(ub, Tb + 1))
        }), [xb, Gb, Tb]), (0, Vb.useEffect)((() => {
          !kb && ab && Sb && sb && (Lb.tips.show("give"), Ab.j.setItem(ub, Tb + 1), ib(!0))
        }), [kb, ab, Sb, sb, Lb, Tb]), (0, wb.o)(xb ? "secretSanta" : null, Gb, (() => {
          ib(!0)
        })), xb ? (0, qb.jsxs)("div", {
          className: rb()("ControlsTutorialDiv", {
            Covered: Gb
          }),
          children: [(0, qb.jsx)(wb.j, {}), (0, qb.jsx)(wb.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, qb.jsx)(wb.c, {
            header: Hb("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Yb && (0, qb.jsx)(wb.c, {
            header: Hb("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var yb = Qb(90),
      Wb = Qb(1729),
      Db = Qb(40160),
      Ub = Qb(5472);

    function Zb() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const nb = (0, Vb.memo)((function(bb) {
      let {
        controller: Lb,
        aim: Qb
      } = bb;
      const Yb = (0, Xb.h)(jb, Lb.getView()).shown,
        {
          clientEscMenuOptions: Hb
        } = (0, fb.m)(["clientEscMenuOptions"]),
        Sb = Hb.touchActionButtons ? Db.f.Context : Db.f.Primary,
        [rb, mb] = (0, Vb.useState)(Zb);
      return (0, Xb.d)(Ub.e, (() => {
        mb(Zb())
      })), Yb && null !== rb && void 0 !== rb && rb.isConnected ? (0, yb.createPortal)((0, qb.jsx)(vb, {
        aim: Qb,
        slot: Sb
      }, Sb), rb) : null
    }));

    function vb(bb) {
      let {
        aim: Lb,
        slot: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)();
      return (0, qb.jsx)(Db.d, {
        ref: Lb.bindKey,
        slot: Qb,
        className: "SecretSantaGiveKey",
        label: Yb("secretSantaHud:giveKey"),
        ...(0, Db.i)((bb => {
          bb && Lb.press()
        })),
        children: (0, qb.jsx)(Wb.b, {
          name: "gift"
        })
      })
    }
    var Rb = Qb(901);

    function db(bb, Lb, Qb) {
      const Yb = Qb[0] - bb[0],
        Vb = Qb[2] - bb[2],
        Hb = Math.hypot(Lb[0], Lb[2]);
      let Sb = bb[1];
      const rb = Hb > 0 ? (Yb * Lb[0] + Vb * Lb[2]) / Hb : 0;
      rb > 0 && (Sb += Lb[1] / Hb * rb), Sb = Math.max(Qb[1], Math.min(Qb[1] + 1.8, Sb));
      const fb = [Yb, Sb - bb[1], Vb],
        mb = Math.hypot(fb[0], fb[1], fb[2]),
        Ab = Math.hypot(Lb[0], Lb[1], Lb[2]);
      if (0 === mb || 0 === Ab) return 0;
      const Fb = (fb[0] * Lb[0] + fb[1] * Lb[1] + fb[2] * Lb[2]) / (mb * Ab);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Fb))) / Math.PI
    }
    const bL = [1, .82, .3],
      LL = Rb.f.Xi * Rb.f.playerEyeToHeightRatio;
    class QL {
      constructor(bb, Lb) {
        this.api = bb, this.give = Lb, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = bb => {
          this.key = bb, this.shownCheckedAt = -1 / 0, bb || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(bb, Lb, Qb) {
        this.refreshShown();
        const Yb = this.shown && Lb && !Qb ? this.wX(bb, Lb) : null;
        this.setPicked(Yb), null !== Yb && this.drawRing(Yb)
      }
      press() {
        const bb = performance.now();
        null === this.picked || bb - this.lastSentAt < 300 || (this.lastSentAt = bb, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const bb = performance.now();
        if (bb - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = bb;
          const Lb = this.key;
          this.setShown(null !== Lb && null !== Lb.offsetParent && "visible" === getComputedStyle(Lb).visibility)
        }
      }
      setShown(bb) {
        bb !== this.shown && (this.shown = bb, document.body.classList.toggle("SecretSantaGiveKeyOn", bb))
      }
      wX(bb, Lb) {
        const {
          api: Qb,
          drawn: Yb,
          eye: Vb
        } = this;
        return Vb[0] = Lb[0], Vb[1] = Lb[1] + LL, Vb[2] = Lb[2], this.candidates.length = 0, Qb.forEachEntity((Hb => {
            if (Qb.isLocalPlayer(Hb) || !Qb.isEntityInteractable(Hb) || !Qb.isEntityDrawn(Hb) || !Qb.readDrawnPosition(Hb, Yb)) return;
            const Sb = Math.hypot(Yb[0] - Lb[0], Yb[1] - Lb[1], Yb[2] - Lb[2]);
            if (Sb > 5 || db(Vb, bb.cameraDirection, Yb) > 90) return;
            const rb = this.feet[this.candidates.length] ??= [0, 0, 0];
            rb[0] = Yb[0], rb[1] = Yb[1], rb[2] = Yb[2], this.candidates.push({
              id: Hb,
              feet: rb,
              distance: Sb
            })
          })),
          function(bb, Lb, Qb, Yb) {
            var Vb, Hb;
            let Sb = null,
              rb = 1 / 0;
            for (const fb of Qb) {
              const Qb = db(bb, Lb, fb.feet);
              Qb > 20 || (Qb < rb || Qb === rb && null !== Sb && fb.distance < Sb.distance) && Yb(fb) && (Sb = fb, rb = Qb)
            }
            return null !== (Vb = null === (Hb = Sb) || void 0 === Hb ? void 0 : Hb.id) && void 0 !== Vb ? Vb : null
          }(bb.cameraPosition, bb.cameraDirection, this.candidates, (bb => this.canSee(Vb, bb.feet)))
      }
      canSee(bb, Lb) {
        const {
          api: Qb
        } = this, Yb = Lb[0] - bb[0], Vb = Lb[1] + 1.2 - bb[1], Hb = Lb[2] - bb[2], Sb = Math.ceil(Math.hypot(Yb, Vb, Hb) / .25);
        for (let rb = 1; rb < Sb; rb++) {
          const Lb = rb / Sb;
          if (Qb.isSolidToPlayerBlockId(Qb.getBlockId(Math.floor(bb[0] + Yb * Lb), Math.floor(bb[1] + Vb * Lb), Math.floor(bb[2] + Hb * Lb)))) return !1
        }
        return !0
      }
      setPicked(bb) {
        var Lb, Qb;
        bb !== this.picked && (this.picked = bb, null === (Lb = this.key) || void 0 === Lb || null === (Qb = Lb.firstElementChild) || void 0 === Qb || Qb.classList.toggle("Lit", null !== bb), null === bb && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(bb) {
        const {
          anchor: Lb
        } = this;
        if (!this.api.readDrawnPosition(bb, Lb)) return;
        Lb[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const bb = [],
            Lb = [];
          for (let Qb = 0; Qb < 40; Qb++) {
            const Yb = Qb / 40 * Math.PI * 2,
              [Vb, Hb] = [Math.cos(Yb), Math.sin(Yb)];
            bb.push(.48 * Vb, 0, .48 * Hb, .66 * Vb, 0, .66 * Hb);
            const [Sb, rb] = [2 * Qb, 2 * Qb + 1], [fb, mb] = [(Qb + 1) % 40 * 2, (Qb + 1) % 40 * 2 + 1];
            Lb.push(Sb, rb, mb, Sb, mb, fb, Sb, mb, rb, Sb, fb, mb)
          }
          return {
            positions: bb,
            indices: Lb
          }
        }(), {
          rgb: bL,
          alpha: .9
        }, Lb));
        const Qb = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Qb, this.ringScale[2] = Qb, this.api.setGameMesh(this.ring, {
          anchor: Lb,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var YL = Qb(40172),
      VL = Qb(37009),
      HL = Qb(1395),
      SL = Qb(40198);
    const rL = (0, Vb.memo)((function(bb) {
      let {
        controller: Lb,
        naughtyEndsAt: Qb
      } = bb;
      return (0, qb.jsxs)("div", {
        ref: Lb.bindRing,
        className: "SecretSantaRing",
        children: [(0, qb.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, qb.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, qb.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: ib,
              strokeDashoffset: ib
            }
          })]
        }), Qb > 0 && (0, qb.jsx)(fL, {
          endsAt: Qb
        })]
      })
    }));

    function fL(bb) {
      let {
        endsAt: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)(), Yb = (0, SL.h)(Lb);
      return Yb <= 0 ? null : (0, qb.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, qb.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, qb.jsx)(Wb.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Qb("secretSantaHud:naughty")]
        }), (0, qb.jsx)("span", {
          children: Qb("secretSantaHud:naughtyWait", {
            seconds: Yb
          })
        })]
      })
    }
    const mL = "user-magnifying-glass",
      AL = "eyes",
      FL = "tree-christmas",
      wL = {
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

    function XL(bb) {
      return bb && wL[bb] || "snowflake"
    }
    const GL = "SecretSantaDistrictBanner",
      TL = {
        animationDuration: "2200ms"
      },
      kL = (0, Vb.memo)((function(bb) {
        let {
          controller: Lb
        } = bb;
        const {
          t: Qb
        } = (0, Fb.F)(), Yb = (0, Xb.h)(sb, Lb.district.getBanner());
        return Yb ? (0, qb.jsxs)("div", {
          className: rb()(GL, `District-${Yb.key}`),
          style: TL,
          children: [(0, qb.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, qb.jsx)(Wb.b, {
              name: XL(Yb.key)
            })
          }), Qb(`secretSantaHud:district_${Yb.key}`)]
        }, Yb.seq) : null
      }));
    var iL = Qb(2476),
      aL = Qb(1529);
    const lL = "\x01",
      NL = "\x02";

    function sL(bb) {
      let {
        scarf: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)();
      return (0, qb.jsxs)("span", {
        className: rb()("SecretSantaScarf", `Scarf-${Lb}`, Qb),
        children: [(0, qb.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Yb(`secretSantaHud:scarfName_${Lb}`)]
      })
    }
    const xL = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function zL(bb) {
      let {
        hat: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)();
      return (0, qb.jsxs)("span", {
        className: rb()("SecretSantaHat", `Hat-${Lb}`, Qb),
        children: [(0, qb.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: xL[Lb],
          alt: "",
          draggable: !1
        }), Yb(`secretSantaHud:hatName_${Lb}`)]
      })
    }

    function PL(bb) {
      let {
        scarf: Lb,
        hat: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)();
      return (0, qb.jsx)(qb.Fragment, {
        children: gL(Yb("secretSantaHud:lookName", {
          scarf: lL,
          hat: NL
        }), (0, qb.jsx)(sL, {
          scarf: Lb
        }), (0, qb.jsx)(zL, {
          hat: Qb
        }))
      })
    }

    function gL(bb) {
      for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
      const Hb = [];
      return bb.split(lL).forEach(((bb, Lb) => {
        Lb > 0 && Hb.push(Qb[0]), bb.split(NL).forEach(((bb, Lb) => {
          Lb > 0 && Hb.push(Qb[1]), Hb.push(bb)
        }))
      })), Hb.map(((bb, Lb) => (0, qb.jsx)(Vb.Fragment, {
        children: bb
      }, Lb)))
    }
    const JL = {
        circle: {
          icon: mL,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: mL,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: FL,
          text: "secretSantaHud:targetLit"
        }
      },
      eL = (0, Vb.memo)((function(bb) {
        var Lb, Qb, Yb;
        let {
          controller: Hb,
          market: Sb,
          hint: fb,
          nextHintAt: mb,
          pulse: Ab,
          rush: wb
        } = bb;
        const {
          t: Xb
        } = (0, Fb.F)(), Gb = (0, iL.g)("hiddenPlayerNames"), Tb = null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.santaHintState) && void 0 !== Lb ? Lb : "none", kb = null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.santaHintTargetName) && void 0 !== Qb ? Qb : null, ib = null !== kb && (0, qb.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, aL.g)(kb, Gb)
        }), ab = "hunting" === Tb && null !== fb, lb = ab && !0 === fb.santaHintTreeLit, Nb = function(bb, Lb) {
          const [Qb, Yb] = (0, Vb.useState)(null);
          Lb && (null === Qb || void 0 === Qb ? void 0 : Qb.contract) !== bb && Yb({
            contract: bb,
            until: performance.now() + 1e4
          });
          const Hb = (null === Qb || void 0 === Qb ? void 0 : Qb.contract) === bb ? Qb.until : 0,
            Sb = (0, SL.h)(Hb);
          0 !== Hb && 0 === Sb && Yb({
            contract: bb,
            until: 0
          });
          return Lb && Sb > 0
        }(null !== (Yb = null === fb || void 0 === fb ? void 0 : fb.santaHintContract) && void 0 !== Yb ? Yb : 0, ab && fb.santaHintCircleR > 0 && !lb && !wb), sb = ab && !0 === fb.santaHintCatchUp;
        let xb, zb = `${Tb}-${null!==kb&&void 0!==kb?kb:""}`;
        if (fb && "none" !== Tb && ib)
          if ("lost" === Tb) xb = (0, qb.jsxs)(qb.Fragment, {
            children: [(0, qb.jsx)(Wb.b, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", gL(Xb("secretSantaHud:lostLine", {
              name: lL
            }), ib)]
          });
          else if (null !== fb.santaHintScarf) {
          var Pb, gb;
          zb += `-scarf-${fb.santaHintScarf}-${null!==(Pb=fb.santaHintHat)&&void 0!==Pb?Pb:""}`, xb = gL(Xb("secretSantaHud:lookingFor", {
            name: lL,
            clue: NL
          }), ib, (0, qb.jsx)(pL, {
            scarf: fb.santaHintScarf,
            hat: null !== (gb = fb.santaHintHat) && void 0 !== gb ? gb : null
          }))
        } else {
          const bb = null === Sb || void 0 === Sb ? void 0 : Sb.santaMarketDistricts[fb.santaHintDistrict];
          zb += `-district-${null!==bb&&void 0!==bb?bb:"?"}`, xb = gL(Xb("secretSantaHud:findIn", {
            name: lL,
            district: NL
          }), ib, (0, qb.jsxs)("span", {
            className: rb()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== bb && `District-${bb}`),
            children: [(0, qb.jsx)(Wb.b, {
              name: XL(bb)
            }), " ", void 0 !== bb ? Xb(`secretSantaHud:district_${bb}`) : "?"]
          }))
        } else xb = Xb("secretSantaHud:finding");
        const [Jb, eb] = (0, Vb.useState)({
          key: zb,
          pulse: Ab
        });
        Jb.key !== zb && eb({
          key: zb,
          pulse: Ab
        });
        const Kb = Jb.key === zb && Ab !== Jb.pulse;
        return (0, qb.jsxs)("div", {
          className: rb()("SecretSantaTarget", `State-${Tb}`),
          children: [xb, "hunting" === Tb && (0, qb.jsxs)(qb.Fragment, {
            children: [(0, qb.jsx)(KL, {
              controller: Hb,
              nextHintAt: mb,
              note: lb ? "lit" : Nb ? sb ? "catchUp" : "circle" : null
            }), Kb && (0, qb.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Ab)]
          })]
        }, zb)
      }));

    function KL(bb) {
      let {
        controller: Lb,
        nextHintAt: Qb,
        note: Yb
      } = bb;
      const {
        t: Hb
      } = (0, Fb.F)(), Sb = (0, SL.h)(Qb), [rb, fb] = (0, Vb.useState)(null), [mb, Ab] = (0, Vb.useState)(null);
      (0, Vb.useLayoutEffect)((() => {
        if (!rb) return;
        const bb = () => {
          const bb = rb.offsetWidth,
            Lb = rb.offsetHeight;
          Ab((Qb => Qb && Qb.width === bb && Qb.height === Lb ? Qb : {
            width: bb,
            height: Lb
          }))
        };
        bb();
        const Lb = new ResizeObserver(bb);
        return Lb.observe(rb), () => {
          Lb.disconnect()
        }
      }), [rb]);
      return (0, qb.jsxs)(qb.Fragment, {
        children: [(0, qb.jsx)("div", {
          ref: fb,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: mb && mb.width > 8 && mb.height > 8 && (0, qb.jsx)("svg", {
            viewBox: `0 0 ${mb.width} ${mb.height}`,
            children: (0, qb.jsx)("path", {
              ref: Lb.bindCountdown,
              d: `M${mb.width/2} 2H${mb.width-2}V${mb.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Yb ? (0, qb.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, qb.jsx)(Wb.b, {
            name: "arrows-rotate"
          }), " ", Hb("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Sb)
          })]
        }) : (0, qb.jsx)(ML, {
          kind: Yb
        }, Yb)]
      })
    }

    function pL(bb) {
      let {
        scarf: Lb,
        hat: Qb
      } = bb;
      return (0, qb.jsxs)(qb.Fragment, {
        children: [(0, qb.jsx)(sL, {
          scarf: Lb,
          className: "SecretSantaClueChip"
        }), null !== Qb && (0, qb.jsxs)(qb.Fragment, {
          children: [(0, qb.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, qb.jsx)(zL, {
            hat: Qb,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function ML(bb) {
      let {
        kind: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)(), {
        icon: Yb,
        text: Vb
      } = JL[Lb];
      return (0, qb.jsxs)("div", {
        className: rb()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Lb}`),
        children: [(0, qb.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, qb.jsx)(Wb.b, {
            name: Yb
          })
        }), " ", Qb(Vb)]
      })
    }
    const oL = "SecretSantaTip",
      jL = (0, Vb.memo)((function(bb) {
        let {
          controller: Lb
        } = bb;
        const {
          t: Qb
        } = (0, Fb.F)(), Yb = (0, Xb.h)(eb, Lb.tips.getShown());
        return Yb ? (0, qb.jsxs)("div", {
          className: oL,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, qb.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, qb.jsx)(Wb.b, {
              name: Pb[Yb.tip]
            })
          }), (0, qb.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, qb.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, qb.jsx)(Wb.b, {
                name: "lightbulb"
              }), " ", Qb("secretSantaHud:tipTitle")]
            }), (0, qb.jsx)("span", {
              className: "SecretSantaTipLine",
              children: Qb(`secretSantaHud:tip_${Yb.tip}`)
            })]
          })]
        }, Yb.id) : null
      })),
      IL = "SecretSantaRushBanner",
      EL = {
        animationDuration: "4500ms"
      },
      OL = (0, Vb.memo)((function(bb) {
        let {
          shownAt: Lb
        } = bb;
        const {
          t: Qb
        } = (0, Fb.F)(), Yb = (0, SL.h)(0 === Lb ? 0 : Lb + 4500);
        return 0 === Lb || 0 === Yb ? null : (0, qb.jsxs)("div", {
          className: IL,
          style: EL,
          children: [(0, qb.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, qb.jsx)(Wb.b, {
              name: "bells"
            })
          }), (0, qb.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, qb.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Qb("secretSantaHud:rushTitle")
            }), (0, qb.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Qb("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function BL(bb) {
      let {
        litAt: Lb,
        hunters: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)(), Vb = (0, SL.h)(Lb);
      return (0, qb.jsxs)("span", {
        className: rb()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Vb <= 0
        }),
        children: [(0, qb.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, qb.jsx)(Wb.b, {
            name: FL
          })
        }), " ", Vb > 0 ? Yb("secretSantaHud:treeLightsOn", {
          seconds: Vb
        }) : Yb(Qb > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function hL(bb) {
      let {
        on: Lb
      } = bb;
      return (0, qb.jsx)("span", {
        className: rb()("SecretSantaTreeLightString", {
          On: Lb
        }),
        "aria-hidden": "true"
      })
    }
    const tL = (0, Vb.memo)((function(bb) {
      var Lb, Qb;
      let {
        controller: Vb,
        market: Hb,
        hint: Sb,
        pulse: fb,
        treeLightsOn: mb,
        santaDistricts: Ab
      } = bb;
      const {
        t: wb
      } = (0, Fb.F)(), Xb = null !== (Lb = null === Sb || void 0 === Sb ? void 0 : Sb.santaHintState) && void 0 !== Lb ? Lb : "none", Gb = "hunting" === Xb && Sb ? Sb.santaHintDistrict : -1, Tb = null !== (Qb = null === Hb || void 0 === Hb ? void 0 : Hb.santaMarketDistricts) && void 0 !== Qb ? Qb : Yb, kb = "hunting" === Xb && Hb && Sb ? function(bb, Lb) {
        const {
          santaHintCircleX: Qb,
          santaHintCircleZ: Yb,
          santaHintCircleR: Vb,
          santaHintContract: Hb
        } = Lb;
        if (null === Qb || null === Yb || Vb <= 0) return null;
        const [Sb, rb] = ab(bb, Qb, Yb), fb = 200 * Vb / bb.santaMarketSize, mb = qL(Sb), Ab = Math.sqrt(Math.max(0, (fb / 2) ** 2 - (mb - Sb) ** 2)), Fb = qL(rb - Ab >= 9 ? rb - Ab : rb + Ab);
        return {
          left: Sb,
          top: rb,
          size: fb,
          contract: Hb,
          badgeLeft: mb,
          badgeTop: Fb
        }
      }(Hb, Sb) : null;
      return (0, qb.jsxs)("div", {
        ref: Vb.bindMap,
        className: rb()("SecretSantaMinimap", `State-${Xb}`, {
          WithCircle: null !== kb
        }),
        children: [(0, qb.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, qb.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Tb.map(((bb, Lb) => (0, qb.jsxs)("div", {
            className: rb()("SecretSantaDistrict", `District-${bb}`, {
              Target: Lb === Gb
            }),
            "data-district": Lb,
            children: [(0, qb.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, qb.jsx)(Wb.b, {
                name: XL(bb)
              })
            }), (0, qb.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: wb(`secretSantaHud:district_${bb}`)
            }), "greatTree" === bb && (0, qb.jsx)(hL, {
              on: mb
            })]
          }, bb)))
        }), Gb >= 0 && (0, qb.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: CL(Gb),
          children: [(0, qb.jsx)("div", {
            ref: Vb.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, qb.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, fb)]
        }), Ab.map((bb => (0, qb.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: CL(bb),
          "aria-label": wb("secretSantaHud:santaArea"),
          children: (0, qb.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, qb.jsx)(Wb.b, {
              name: AL
            })
          })
        }, bb))), kb && (0, qb.jsxs)("div", {
          ref: Vb.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, qb.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${kb.left}%`,
              top: `${kb.top}%`,
              width: `${kb.size}%`,
              height: `${kb.size}%`
            }
          }, kb.contract), (0, qb.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${kb.badgeLeft}%`,
              top: `${kb.badgeTop}%`
            },
            children: (0, qb.jsx)(Wb.b, {
              name: mL
            })
          }, `badge-${kb.contract}`)]
        }), (0, qb.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, qb.jsx)("div", {
            ref: Vb.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, qb.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, qb.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, qb.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, qb.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Xb && (0, qb.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, qb.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, qb.jsx)(Wb.b, {
              name: "snowflake"
            })
          }), (0, qb.jsx)("span", {
            className: "SmallTextBold",
            children: wb("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function CL(bb) {
      const [Lb, Qb] = lb(bb);
      return {
        left: `${Lb}%`,
        top: `${Qb}%`
      }
    }

    function qL(bb) {
      return Math.min(91, Math.max(9, bb))
    }

    function uL(bb) {
      let {
        bells: Lb
      } = bb;
      return (0, qb.jsx)("div", {
        className: rb()("SecretSantaFrost", `Bells-${Lb}`),
        "aria-hidden": "true",
        children: (0, qb.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function cL(bb) {
      let {
        bells: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)();
      return (0, qb.jsxs)("span", {
        className: rb()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Lb}`),
        children: [(0, qb.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, qb.jsx)(Wb.b, {
            name: "bell"
          })
        }), " ", Qb(2 === Lb ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const yL = [],
      WL = [GL, IL, oL];

    function DL(bb) {
      var Lb, Qb;
      let {
        controller: Yb
      } = bb;
      const Vb = (0, Xb.h)(jb, Yb.getView());
      return (0, qb.jsxs)(qb.Fragment, {
        children: [Vb.shown && (0, qb.jsx)(uL, {
          bells: Vb.bells
        }), (0, qb.jsx)("div", {
          ref: Yb.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, qb.jsx)(rL, {
          controller: Yb,
          naughtyEndsAt: Vb.naughtyEndsAt
        }), Vb.shown && (0, qb.jsxs)(qb.Fragment, {
          children: [(0, qb.jsx)(dL, {
            controller: Yb,
            status: Vb.status,
            endsAt: Vb.endsAt,
            bells: Vb.bells,
            treeLitAt: Vb.treeLitAt,
            rush: Vb.rush,
            rushBannerAt: Vb.rushBannerAt
          }), (0, qb.jsx)(UL, {
            controller: Yb,
            market: Vb.market,
            hint: Vb.hint,
            pulse: Vb.pulse,
            treeLightsOn: 0 !== Vb.treeLitAt,
            rush: Vb.rush,
            santaDistricts: null !== (Lb = null === (Qb = Vb.status) || void 0 === Qb ? void 0 : Qb.santaStatusSantaDistricts) && void 0 !== Lb ? Lb : yL
          }), (0, qb.jsx)(YL.e, {
            children: (0, qb.jsx)(eL, {
              controller: Yb,
              market: Vb.market,
              hint: Vb.hint,
              nextHintAt: Vb.nextHintAt,
              pulse: Vb.pulse,
              rush: Vb.rush
            })
          })]
        })]
      })
    }

    function UL(bb) {
      let {
        controller: Lb,
        market: Qb,
        hint: Yb,
        pulse: Hb,
        treeLightsOn: Sb,
        rush: fb,
        santaDistricts: mb
      } = bb;
      const {
        t: Ab
      } = (0, Fb.F)(), [wb, Xb] = (0, Vb.useState)(null);
      (0, Ub.r)(wb, ZL);
      const Gb = fb ? mb : yL;
      return (0, qb.jsx)("div", {
        ref: Xb,
        className: rb()("SecretSantaMapPanel", {
          WithLegendRoom: fb
        }),
        children: (0, qb.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, qb.jsx)(tL, {
            controller: Lb,
            market: Qb,
            hint: Yb,
            pulse: Hb,
            treeLightsOn: Sb,
            santaDistricts: Gb
          }), fb && (0, qb.jsxs)("div", {
            className: rb()("SecretSantaMapLegend", {
              Empty: 0 === Gb.length
            }),
            children: [(0, qb.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, qb.jsx)(Wb.b, {
                name: AL
              })
            }), (0, qb.jsx)("span", {
              children: Ab("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function ZL(bb) {
      const Lb = () => {
        const Lb = bb.getBoundingClientRect();
        let Qb = 0;
        for (const bb of RL()) bb.left < Lb.right && bb.right > Lb.left && (Qb = Math.max(Qb, bb.bottom));
        const Yb = (0, Ub.j)(Lb.left, Lb.right, Qb);
        nL(bb, "--ss-map-top", Qb + 6), nL(bb, "--ss-map-bottom", null === Yb ? null : (0, Ub.h)(bb) - Yb + 6)
      };
      Lb();
      const Qb = vL(Lb);
      return {
        layout: Lb,
        clear: () => {
          Qb(), bb.style.removeProperty("--ss-map-top"), bb.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function nL(bb, Lb, Qb) {
      const Yb = null === Qb ? "" : `${Math.ceil(Qb)}px`;
      bb.style.getPropertyValue(Lb) !== Yb && bb.style.setProperty(Lb, Yb)
    }

    function vL(bb) {
      const Lb = document.querySelector(`.${VL.i}`),
        Qb = new ResizeObserver(bb);
      for (const Hb of [document.querySelector(`.${VL.h}`), Lb]) Hb && Qb.observe(Hb);
      const Yb = new MutationObserver(bb),
        Vb = null === Lb || void 0 === Lb ? void 0 : Lb.querySelector(".TopRightElementsRight");
      return Vb && Yb.observe(Vb, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Qb.disconnect(), Yb.disconnect()
      }
    }

    function RL() {
      const bb = `.${VL.i}`,
        Lb = document.querySelectorAll(`.${VL.h}, ${bb} .TopRightIcon:not(.TopRightTray *), ${bb} .CondensedSocialBarInner`);
      return Array.from(Lb, (bb => bb.getBoundingClientRect())).filter((bb => bb.width > 0 && bb.height > 0))
    }
    const dL = (0, Vb.memo)((function(bb) {
      let {
        controller: Lb,
        status: Qb,
        endsAt: Yb,
        bells: Hb,
        treeLitAt: Sb,
        rush: rb,
        rushBannerAt: fb
      } = bb;
      const {
        t: mb
      } = (0, Fb.F)(), [Ab, wb] = (0, Vb.useState)(null);
      return function(bb) {
        (0, Vb.useLayoutEffect)((() => {
          if (!bb) return;
          const Lb = document.documentElement;
          let Qb = 0,
            Yb = window.innerWidth;
          const Vb = () => {
              bb.style.removeProperty("top");
              const Yb = RL(),
                Vb = Array.from(bb.children).filter((bb => bb instanceof HTMLElement && !WL.some((Lb => bb.classList.contains(Lb))))),
                Hb = bb.getBoundingClientRect(),
                Sb = Vb.map((bb => {
                  const Lb = Hb.left + bb.offsetLeft,
                    Qb = Hb.top + bb.offsetTop;
                  return {
                    left: Lb,
                    right: Lb + bb.offsetWidth,
                    top: Qb,
                    bottom: Qb + bb.offsetHeight
                  }
                }));
              let rb = 0;
              for (let bb = 0; bb < Yb.length; bb++) {
                let bb = rb;
                for (const Lb of Sb)
                  for (const Qb of Yb) {
                    Lb.left < Qb.right + VL.d && Lb.right > Qb.left - VL.d && Lb.top + rb < Qb.bottom + 4 && Lb.bottom + rb > Qb.top && (bb = Math.max(bb, Math.ceil(Qb.bottom + 4 - Lb.top)))
                  }
                if (bb === rb) break;
                rb = bb
              }
              rb > 0 && (bb.style.top = `${bb.getBoundingClientRect().top+rb}px`);
              const fb = Math.max(0, ...Sb.map((bb => bb.bottom - Hb.top)));
              (0, HL.h)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Qb = Math.max(Qb, Math.ceil(bb.getBoundingClientRect().top + fb)), Lb.style.setProperty("--ss-top-bar-bottom", `${Qb}px`))
            },
            Hb = () => {
              window.innerWidth !== Yb && (Yb = window.innerWidth, Qb = 0), Vb()
            };
          Vb();
          const Sb = new ResizeObserver(Vb);
          Sb.observe(bb);
          const rb = vL(Vb),
            fb = new MutationObserver((bb => {
              bb.some((bb => {
                const Lb = bb.target instanceof Element ? bb.target : bb.target.parentElement;
                return !(null !== Lb && void 0 !== Lb && Lb.closest(".SecretSantaClock"))
              })) && Vb()
            }));
          fb.observe(bb, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const mb = new MutationObserver((bb => {
              bb.some((bb => bb.target instanceof Element && bb.target.classList.contains("Chat"))) && Vb()
            })),
            Ab = document.querySelector(".TopLeftElements");
          return Ab && mb.observe(Ab, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Hb), () => {
            Sb.disconnect(), rb(), fb.disconnect(), mb.disconnect(), window.removeEventListener("resize", Hb), Lb.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [bb])
      }(Ab), (0, qb.jsxs)("div", {
        ref: wb,
        className: "SecretSantaTop",
        children: [(0, qb.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, qb.jsx)(bQ, {
            endsAt: Yb,
            rush: rb
          }), Qb && (0, qb.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, qb.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, qb.jsx)(Wb.b, {
                name: "star"
              }), " ", Qb.santaStatusPoints]
            }, Qb.santaStatusPoints), (0, qb.jsx)("span", {
              className: "SecretSantaRank",
              children: mb("secretSantaHud:rank", {
                rank: Qb.santaStatusRank,
                players: Qb.santaStatusPlayers
              })
            })]
          })]
        }), Qb && (0, qb.jsx)(LQ, {
          status: Qb,
          bells: Hb,
          treeLitAt: Sb
        }), (0, qb.jsx)(kL, {
          controller: Lb
        }), (0, qb.jsx)(OL, {
          shownAt: fb
        }), (0, qb.jsx)(jL, {
          controller: Lb
        })]
      })
    }));

    function bQ(bb) {
      let {
        endsAt: Lb,
        rush: Qb
      } = bb;
      const Yb = (0, SL.h)(Lb);
      return 0 === Lb ? (0, qb.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, qb.jsxs)("span", {
        className: rb()("SecretSantaClock", {
          Rush: Qb,
          Urgent: Yb <= 30
        }),
        children: [(0, qb.jsx)(Wb.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, qb.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, SL.c)(Yb)
        }, Qb ? Yb : void 0)]
      })
    }
    const LQ = (0, Vb.memo)((function(bb) {
      let {
        status: Lb,
        bells: Qb,
        treeLitAt: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Fb.F)(), Hb = Math.min(2, Math.max(0, Lb.santaStatusHunters)), Sb = Lb.santaStatusScarf, rb = (0, qb.jsx)(PL, {
        scarf: Sb,
        hat: Lb.santaStatusHat
      });
      let fb = (0, qb.jsx)("span", {
        children: gL(Vb("secretSantaHud:youWearLook", {
          look: lL
        }), rb)
      });
      if (Lb.santaStatusKnown) {
        const bb = Lb.santaStatusHatKnown ? gL(Vb("secretSantaHud:spottedLook", {
          look: lL
        }), rb) : gL(Vb("secretSantaHud:spottedScarf", {
          scarf: lL
        }), (0, qb.jsx)(sL, {
          scarf: Sb
        }));
        fb = (0, qb.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, qb.jsx)(Wb.b, {
            name: "eye"
          }), " ", bb]
        })
      }
      let mb = null;
      return 0 !== Yb ? mb = (0, qb.jsx)(BL, {
        litAt: Yb,
        hunters: Hb
      }) : 0 !== Qb ? mb = (0, qb.jsx)(cL, {
        bells: Qb
      }) : Hb > 0 && (mb = (0, qb.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, qb.jsx)(Wb.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Vb(1 === Hb ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, qb.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [mb, fb]
      }, Hb)
    }));
    var QQ = Qb(3524);
    const YQ = [226, 36, 52],
      VQ = [246, 250, 255],
      HQ = [168, 214, 255],
      SQ = [24, 24, 28],
      rQ = [44, 44, 50],
      fQ = [112, 112, 122],
      mQ = [255, 112, 36];

    function AQ(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [bb[0], bb[1], bb[2], Qb],
        maxColor: [Lb[0], Lb[1], Lb[2], Qb]
      }, {
        timeFraction: 1,
        minColor: [bb[0], bb[1], bb[2], 0],
        maxColor: [Lb[0], Lb[1], Lb[2], 0]
      }]
    }

    function FQ(bb, Lb, Qb) {
      let [Yb, Vb, Hb] = bb;
      return {
        pos1: [Yb - Lb, Vb, Hb - Lb],
        pos2: [Yb + Lb, Vb + Qb, Hb + Lb]
      }
    }

    function wQ(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Qb = .45 * Lb;
      return [{
        texture: "square_particle",
        ...FQ(bb, Qb, 1.4 * Lb),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Lb,
        maxSize: .34 * Lb,
        manualEmitCount: Math.round(26 * Lb),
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
        colorGradients: AQ(rQ, fQ, .95),
        hideDist: 48,
        blendMode: QQ.g.Standard
      }, {
        texture: "square_particle",
        ...FQ(bb, .6 * Qb, 1.2 * Lb),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Lb),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [SQ[0], SQ[1], SQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [SQ[0], SQ[1], SQ[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: QQ.g.Standard
      }, {
        texture: "glint",
        ...FQ(bb, .7 * Qb, 1.2 * Lb),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Lb),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: AQ(mQ, YQ),
        hideDist: 48,
        blendMode: QQ.g.Add
      }]
    }

    function XQ(bb, Lb) {
      return {
        texture: "glint",
        ...FQ(bb, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Lb,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: AQ(VQ, HQ),
        hideDist: 16,
        blendMode: QQ.g.Add
      }
    }
    var GQ = Qb(111);
    const TQ = "harp_pling",
      kQ = "cloth1",
      iQ = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      aQ = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      lQ = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      NQ = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      sQ = "keysJingle",
      xQ = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      zQ = [.6, 1.35],
      PQ = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function gQ(bb, Lb) {
      return 1 === Lb ? bb : {
        ...bb,
        manualEmitCount: Math.max(1, Math.round(bb.manualEmitCount * Lb))
      }
    }
    class JQ {
      constructor(bb, Lb) {
        this.api = bb, this.localPlayerId = Lb, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, GQ.isMobile)() ? .6 : 1, bb.preloadSounds([TQ, sQ, kQ])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(bb) {
        const Lb = this.hint;
        this.hint = bb, "none" !== bb.santaHintState && (Lb && Lb.santaHintContract === bb.santaHintContract ? null === Lb.santaHintScarf && null !== bb.santaHintScarf ? this.play(aQ) : null === Lb.santaHintHat && null !== bb.santaHintHat && this.play(lQ) : this.play(iQ))
      }
      receiveStatus(bb) {
        (bb.santaStatusKnown && !this.spotted || bb.santaStatusHatKnown && !this.hatSpotted) && this.play(NQ), this.spotted = bb.santaStatusKnown, this.hatSpotted = bb.santaStatusHatKnown;
        const Lb = !0 === bb.santaStatusRush;
        if (Lb !== this.rush) {
          if (this.rush = Lb, Lb) {
            const [bb, Lb] = zQ;
            this.api.playSound(this.localPlayerId, sQ, bb, Lb), this.play(PQ)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, kQ, .5, 1.2)
      }
      setBells(bb) {
        this.bells = bb;
        const Lb = xQ[bb],
          [Qb, Yb] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((bb, Vb) => {
          var Hb;
          const [Sb, rb] = null !== (Hb = Lb[Vb]) && void 0 !== Hb ? Hb : [0, 1], fb = Math.min(1, Sb * Qb), mb = rb * Yb;
          var Ab;
          (0 === fb && bb.target > 0 && bb.sound && this.stopLater(bb), bb.target = fb, fb > 0 && mb !== bb.rate) && (bb.rate = mb, null === (Ab = bb.sound) || void 0 === Ab || Ab.rate(mb))
        }))
      }
      receiveFx(bb) {
        let {
          santaFxKind: Lb,
          santaFxAt: Qb
        } = bb;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Lb) Qb && this.burst(wQ(Qb));
          else if ("toTunnel" === Lb) this.later(300, (() => {
          const [bb, Lb, Qb] = this.ahead();
          this.burst([XQ([bb, Lb - 1, Qb], 36)])
        }));
        else {
          const [bb, Lb, Qb] = this.ahead();
          this.burst(wQ([bb, Lb - .6, Qb], .8))
        }
      }
      frame(bb) {
        const {
          cameraPosition: Lb,
          cameraDirection: Qb
        } = bb;
        this.camera[0] = Lb[0], this.camera[1] = Lb[1], this.camera[2] = Lb[2], this.look[0] = Qb[0], this.look[1] = Qb[1], this.look[2] = Qb[2];
        const Yb = performance.now(),
          Vb = Math.min(.1, (Yb - (this.lastFrameAt || Yb)) / 1e3);
        this.lastFrameAt = Yb;
        for (const Sb of this.layers) {
          if (0 === Sb.volume && 0 === Sb.target && !Sb.sound) continue;
          Sb.target > 0 && !Sb.sound && (Sb.sound = this.api.playSound(this.localPlayerId, sQ, 0, Sb.rate, void 0, !0));
          const bb = (Sb.target > Sb.volume ? 3 : 1.2) * Vb;
          var Hb;
          if (Sb.volume = Sb.target > Sb.volume ? Math.min(Sb.target, Sb.volume + bb) : Math.max(Sb.target, Sb.volume - bb), Sb.volume <= 0 && 0 === Sb.target) this.silence(Sb);
          else null === (Hb = Sb.sound) || void 0 === Hb || Hb.setRelativeVolume(Sb.volume)
        }
      }
      dispose() {
        for (const bb of this.timers) window.clearTimeout(bb);
        this.timers.clear();
        for (const bb of this.layers) bb.target = 0, this.silence(bb)
      }
      silence(bb) {
        var Lb;
        null === (Lb = bb.sound) || void 0 === Lb || Lb.stop(), bb.sound = null, bb.volume = 0
      }
      stopLater(bb) {
        const Lb = bb.sound,
          Qb = window.setTimeout((() => {
            this.timers.delete(Qb), bb.sound === Lb && 0 === bb.target && this.silence(bb)
          }), bb.volume / 1.2 * 1e3 + 150);
        this.timers.add(Qb)
      }
      ahead() {
        const [bb, Lb, Qb] = this.camera, [Yb, Vb, Hb] = this.look;
        return [bb + 1.8 * Yb, Lb + 1.8 * Vb - .35, Qb + 1.8 * Hb]
      }
      later(bb, Lb) {
        const Qb = window.setTimeout((() => {
          this.timers.delete(Qb), Lb()
        }), bb);
        this.timers.add(Qb)
      }
      play(bb) {
        for (const [Lb, Qb, Yb] of bb) 0 === Lb ? this.api.playSound(this.localPlayerId, TQ, Qb, Yb) : this.later(Lb, (() => {
          this.api.playSound(this.localPlayerId, TQ, Qb, Yb)
        }))
      }
      burst(bb) {
        for (const Lb of bb) this.api.playParticleEffect(gQ(Lb, this.particleShare))
      }
    }
    class eQ {
      constructor(bb) {
        this.api = bb, this.wait = null
      }
      JF(bb) {
        const Lb = performance.now();
        this.wait = {
          min: bb.santaFlyoverMin,
          max: bb.santaFlyoverMax,
          start: bb.santaFlyoverStart,
          until: Lb + bb.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Lb
        }
      }
      frame(bb) {
        const Lb = this.wait;
        if (!Lb) return;
        const Qb = performance.now(),
          Yb = Qb - Lb.lastFrameAt;
        Lb.lastFrameAt = Qb, Qb > Lb.until ? this.wait = null : null !== Lb.loadedAt ? (Lb.settledFrames = Yb <= 60 ? Lb.settledFrames + 1 : 0, Lb.settledFrames >= 6 && Qb - Lb.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : bb && this.isLoaded(Lb, bb) && (Lb.loadedAt = Qb)
      }
      isLoaded(bb, Lb) {
        let {
          min: Qb,
          max: Yb,
          start: Vb
        } = bb;
        if (Lb[0] < Qb[0] || Lb[0] > Yb[0] || Lb[2] < Qb[2] || Lb[2] > Yb[2]) return !1;
        const Hb = Rb.f.aF,
          Sb = bb => bb.map((bb => Math.floor(bb / Hb))),
          rb = [Sb(Lb), Sb(Vb)],
          [fb, mb] = [Sb(Qb), Sb(Yb)];
        for (let Ab = fb[0]; Ab <= mb[0]; Ab++)
          for (let bb = fb[1]; bb <= mb[1]; bb++)
            for (let Lb = fb[2]; Lb <= mb[2]; Lb++) {
              if (rb.some((Qb => {
                  let [Yb, Vb, Hb] = Qb;
                  return (Ab - Yb) ** 2 + (bb - Vb) ** 2 + (Lb - Hb) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Ab * Hb, bb * Hb, Lb * Hb)) return !1
            }
        return !0
      }
    }
    var KQ = Qb(42567),
      pQ = Qb(1589);
    class MQ {
      constructor(bb) {
        this.api = bb, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.FF()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.FF()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.FF()
      }
      resend() {
        this.sent = null, this.FF()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      FF() {
        var bb, Lb, Qb;
        const Yb = (0, pQ.ib)().gameRender(),
          Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.backing) && void 0 !== bb ? bb : null === Yb || void 0 === Yb ? void 0 : Yb.canvas,
          Hb = null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.width) && void 0 !== Lb ? Lb : 0,
          Sb = null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.height) && void 0 !== Qb ? Qb : 0;
        if (Hb <= 0 || Sb <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const rb = window.innerWidth / window.innerHeight,
          fb = (0, KQ.h)(Hb, Sb),
          mb = this.sent;
        if (mb && Math.abs(rb / mb.aspect - 1) < .02 && Math.abs(fb / mb.tagScale - 1) < .02) return;
        this.sent = {
          aspect: rb,
          tagScale: fb
        };
        const Ab = {
          santaViewAspect: rb,
          santaTagScale: fb
        };
        this.api.sendMessageToServer("secretSantaView", Ab)
      }
    }
    var oQ = Qb(43295),
      jQ = Qb(43303),
      IQ = Qb(40031);
    const EQ = [{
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
      OQ = (0, Vb.memo)((function() {
        const {
          t: bb
        } = (0, Fb.F)();
        return (0, qb.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [EQ.map((Lb => {
            let {
              icon: Qb,
              title: Yb,
              line: Vb,
              points: Hb
            } = Lb;
            return (0, qb.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, qb.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, qb.jsx)(Wb.b, {
                  name: Qb
                })
              }), (0, qb.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, qb.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: bb(Yb)
                }), (0, qb.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: bb(Vb, {
                    points: Hb
                  })
                })]
              })]
            }, Yb)
          })), (0, qb.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, qb.jsx)(Wb.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, qb.jsx)("span", {
              children: bb("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      BQ = "secretSantaIntroShown";
    class hQ {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = bb => {
          this.element = bb, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(bb) {
        this.armedUntil = performance.now() + bb + 3e3
      }
      close() {
        const bb = performance.now();
        this.closable(bb) && this.fadeOut(bb, 1)
      }
      frame(bb) {
        const Lb = performance.now(),
          Qb = this.snowAlpha(Lb);
        if ("off" === this.stage) {
          if (!(Qb >= 1 && (!bb || Lb < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Lb)
        }
        const Yb = Math.min(1, (Lb - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Qb >= 1) return void this.draw(Yb);
          if (!(Lb < this.armedUntil)) return Qb > 0 ? void this.draw(Yb * Qb) : (this.setStage("off", Lb), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Lb, Yb)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Lb)), this.snowCleared ||= Qb <= 0, !(Lb >= this.introUntil || this.snowCleared && Qb > 0)) return void this.draw(Yb);
          this.fadeOut(Lb, this.drawn)
        }
        const Vb = this.outFrom * (1 - (Lb - this.stageAt) / 200);
        Vb <= 0 && this.setStage("off", Lb), this.draw(Math.max(0, Vb))
      }
      closable(bb) {
        return "intro" === this.stage && bb - this.stageAt >= 1e3
      }
      setStage(bb, Lb) {
        this.stage = bb, this.stageAt = Lb, this.drawClosable(!1)
      }
      startIntro(bb, Lb) {
        const Qb = this.introCount();
        Ab.j.setItem(BQ, Qb + 1), this.introUntil = bb + (Qb < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", bb), this.stageAt = bb - 300 * Lb
      }
      fadeOut(bb, Lb) {
        this.outFrom = Math.max(0, Lb), this.setStage("out", bb)
      }
      introCount() {
        var bb;
        return null !== (bb = Ab.j.getItem(BQ)) && void 0 !== bb ? bb : 0
      }
      snowAlpha(bb) {
        var Lb, Qb, Yb, Vb;
        (null === (Lb = this.fade) || void 0 === Lb || !Lb.isConnected) && bb - this.fadeLookedAt >= 250 && (this.fadeLookedAt = bb, this.fade = document.querySelector(`[${IQ.e}]`));
        const Hb = null === (Qb = this.fade) || void 0 === Qb ? void 0 : Qb.style;
        if (!Hb || "none" === Hb.display) return 0;
        const Sb = null !== (Yb = null === (Vb = Hb.backgroundColor.match(/\d+/g)) || void 0 === Vb ? void 0 : Vb.slice(0, 3).map(Number)) && void 0 !== Yb ? Yb : [];
        return 3 === Sb.length && Sb.every((bb => bb >= 200)) && Number(Hb.opacity) || 0
      }
      draw(bb) {
        const Lb = Math.round(100 * bb) / 100;
        this.element && Lb !== this.drawn && (this.drawn = Lb, this.element.style.opacity = String(Lb), this.element.style.display = Lb > 0 ? "flex" : "none")
      }
      drawClosable(bb) {
        this.element && bb !== this.drawnClosable && (this.drawnClosable = bb, this.element.classList.toggle("Closable", bb))
      }
    }
    const tQ = (0, Vb.memo)((function(bb) {
        let {
          controller: Lb
        } = bb;
        const {
          t: Qb
        } = (0, Fb.F)(), {
          isTouchScreen: Yb
        } = (0, fb.m)(["isTouchScreen"]), Hb = (0, mb.v)();
        return (0, Vb.useEffect)((() => {
          const bb = () => {
            Lb.close()
          };
          return window.addEventListener("pointerdown", bb, !0), () => {
            window.removeEventListener("pointerdown", bb, !0)
          }
        }), [Lb]), (0, qb.jsx)("div", {
          ref: Lb.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, qb.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, qb.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, qb.jsx)(Wb.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Qb("secretSantaHud:titleName")]
            }), (0, qb.jsx)(OQ, {}), !Hb && (0, qb.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, qb.jsx)(Wb.b, {
                name: Yb ? "hand-back-point-up" : "computer-mouse"
              }), Qb(Yb ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      CQ = "SecretSantaMode";

    function qQ(bb) {
      document.body.classList.toggle("SecretSantaPodium", bb)
    }
    const uQ = function(bb, Lb, Qb, Yb) {
      let {
        localPlayerId: Sb
      } = Yb;
      const rb = new tb((() => {
          var bb;
          null === (bb = wb) || void 0 === bb || bb.wrapStarted()
        })),
        fb = new hQ,
        mb = [0, 0, 0];
      let Ab = null,
        Fb = null,
        wb = null,
        Xb = null,
        Gb = null,
        Tb = null,
        kb = null,
        ib = null;
      const ab = bb => {
          Ab && null !== bb && bb !== Sb && !ib && (ib = {
            target: bb,
            at: performance.now(),
            first: null
          })
        },
        lb = (bb, Lb) => {
          ib = null, rb.pressGift(bb.at, Lb)
        },
        Nb = (bb, Lb, Qb) => {
          const Yb = [0, 0, 0];
          Qb && bb.readDrawnPosition(Lb.target, Yb) ? Lb.first ? lb(Lb, function(bb, Lb, Qb, Yb) {
            const Vb = Qb[0] - bb[0],
              Hb = Qb[1] - bb[1],
              Sb = Qb[2] - bb[2],
              rb = Math.hypot(Vb, Hb, Sb);
            return 0 === rb || Yb <= 0 ? {
              distance: rb,
              awaySpeed: 0
            } : {
              distance: rb,
              awaySpeed: (Vb * (Qb[0] - Lb[0]) + Hb * (Qb[1] - Lb[1]) + Sb * (Qb[2] - Lb[2])) / rb / Yb
            }
          }(Qb, Lb.first.pos, Yb, (performance.now() - Lb.first.at) / 1e3)) : Lb.first = {
            pos: Yb,
            at: performance.now()
          } : lb(Lb, null)
        };
      return {
        onCreate: bb => {
          Ab = bb, document.body.classList.add(CQ), wb = new JQ(bb, Sb), Xb = new oQ.d(bb, jQ.f), Gb = new eQ(bb), Tb = new MQ(bb);
          const Lb = new QL(bb, (Lb => {
            const Qb = {
              santaGiveTarget: Lb
            };
            bb.sendMessageToServer("secretSantaGive", Qb), ab(Lb)
          }));
          kb = Lb, Fb = (0, Hb.J)((0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(DL, {
            controller: rb
          }), (0, Vb.createElement)(nb, {
            controller: rb,
            aim: Lb
          }), (0, Vb.createElement)(cb, {
            controller: rb
          }), (0, Vb.createElement)(tQ, {
            controller: fb
          })))
        },
        onClose: () => {
          var bb, Lb, Qb, Yb, Vb;
          document.body.classList.remove(CQ), qQ(!1), null === (bb = Fb) || void 0 === bb || bb(), Fb = null, rb.dispose(), null === (Lb = wb) || void 0 === Lb || Lb.dispose(), wb = null, null === (Qb = Xb) || void 0 === Qb || Qb.dispose(), Xb = null, Gb = null, null === (Yb = Tb) || void 0 === Yb || Yb.dispose(), Tb = null, null === (Vb = kb) || void 0 === Vb || Vb.dispose(), kb = null, Ab = null
        },
        onPlayerAltAction: (bb, Lb, Qb, Yb, Vb, Hb) => {
          ab(Hb)
        },
        onPlayerAttackEntity: (bb, Lb) => {
          ab(Lb)
        },
        onAfterRender: (bb, Lb) => {
          var Qb, Yb, Vb, Hb, Fb;
          const Tb = null !== (Qb = Ab) && void 0 !== Qb && Qb.readDrawnPosition(Sb, mb) ? mb : null;
          ib && Ab && Nb(Ab, ib, Tb), null === (Yb = kb) || void 0 === Yb || Yb.frame(Lb, Tb, rb.getView().naughtyEndsAt > performance.now()), rb.frame(Lb.cameraHeading, Tb), null === (Vb = wb) || void 0 === Vb || Vb.frame(Lb), null === (Hb = Xb) || void 0 === Hb || Hb.onAfterRender(Lb.cameraPosition), null === (Fb = Gb) || void 0 === Fb || Fb.frame(Tb), fb.frame(rb.getView().shown)
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          var Qb;
          if ("secretSantaHint" === bb) rb.receiveHint(Lb), null === (Qb = wb) || void 0 === Qb || Qb.receiveHint(Lb);
          else if ("secretSantaStatus" === bb) {
            var Yb;
            rb.receiveStatus(Lb), null === (Yb = wb) || void 0 === Yb || Yb.receiveStatus(Lb)
          } else if ("secretSantaWrap" === bb) {
            ib && lb(ib, null);
            const {
              santaWrapMs: bb,
              santaWrapDone: Qb
            } = Lb;
            rb.receiveWrap(bb, Qb)
          } else if ("secretSantaMarket" === bb) {
            var Vb;
            null === (Vb = wb) || void 0 === Vb || Vb.reset(), rb.receiveMarket(Lb)
          } else if ("secretSantaBells" === bb) {
            var Hb;
            const {
              santaBellsLevel: bb
            } = Lb;
            rb.receiveBells(bb), null === (Hb = wb) || void 0 === Hb || Hb.setBells(bb)
          } else if ("secretSantaFx" === bb) {
            var Sb;
            const bb = Lb;
            "toTunnel" === bb.santaFxKind && rb.snowBlink(), null === (Sb = wb) || void 0 === Sb || Sb.receiveFx(bb)
          } else if ("secretSantaTip" === bb) rb.tips.JF(Lb.santaTipMoment);
          else if ("secretSantaFlyover" === bb) {
            var mb, Fb;
            if (null === (mb = Gb) || void 0 === mb || mb.JF(Lb), fb.receiveFlyover(Lb.santaFlyoverWaitMs), fb.isFirstMatches()) null === (Fb = Ab) || void 0 === Fb || Fb.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === bb) {
            const {
              santaPodiumShown: bb
            } = Lb;
            var Xb;
            if (qQ(bb), !bb) null === (Xb = Tb) || void 0 === Xb || Xb.resend()
          }
        }
      }
    }
  },
  42567: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      h: () => Hb
    });
    const Yb = 1400,
      Vb = .45;

    function Hb(bb, Lb) {
      const Qb = Math.max(bb, Lb);
      return Qb < Yb ? Math.pow(Yb / Qb, Vb) : 1
    }
    const Sb = .9;

    function rb(bb, Lb, Qb, Yb, Vb, Hb) {
      if (!(Vb > 0 && Vb < Hb && Lb > 0)) return bb;
      const rb = 2 * Qb * Yb * (Vb / Hb);
      return rb > 0 ? Math.min(bb, Sb * rb / Lb) : bb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);