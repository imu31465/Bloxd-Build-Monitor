export const id = 305;
export const ids = [305];
export const modules = {
  42821: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => eq
    });
    const Ps = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var as = qs(60),
      Ys = qs(3841),
      bs = qs(1345),
      gs = qs.n(bs),
      vs = qs(25),
      Fs = qs(1740),
      zs = qs(36),
      Xs = qs(1467),
      ds = qs(39488),
      os = qs(1777),
      Bs = qs(28);
    var Os = qs(41589),
      is = qs(41581);
    const Ds = 2 * Math.PI * 17;

    function ts(ss, Ms, qs) {
      const {
        santaMarketMinX: Ps,
        santaMarketMinZ: as,
        santaMarketSize: Ys
      } = ss;
      return (0, is.b)(Ms, qs, {
        mapMinX: Ps,
        mapMaxX: Ps + Ys,
        mapMinZ: as,
        mapMaxZ: as + Ys
      })
    }

    function Gs(ss) {
      const Ms = 100 / 3;
      return [ss % 3 * Ms, Math.floor(ss / 3) * Ms]
    }

    function Zs(ss, Ms, qs) {
      return function(ss, Ms, qs, Ps, as) {
        const Ys = qs / 3,
          bs = ss => Math.min(2, Math.max(0, Math.floor(ss / Ys)));
        return 3 * bs(as - Ms) + 2 - bs(Ps - ss)
      }(ss.santaMarketMinX, ss.santaMarketMinZ, ss.santaMarketSize, Ms, qs)
    }
    const Us = "secretSantaDistrictEntered",
      Qs = "data-here";
    class Ws {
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
      update(ss, Ms, qs, Ps, as) {
        const Ys = performance.now(),
          bs = 100 / ss.santaMarketSize,
          gs = 4 + .008 * Math.min(1e3, Ys - this.lastAt),
          vs = Math.hypot(Ms - this.lastLeft, qs - this.lastTop) > gs * bs;
        this.lastLeft = Ms, this.lastTop = qs, this.lastAt = Ys;
        const Fs = vs ? -1 : this.here,
          zs = function(ss, Ms, qs, Ps, as) {
            if (ss >= 0) {
              const Ms = 100 / 3,
                [Ys, bs] = Gs(ss);
              if (qs >= Ys - as && qs <= Ys + Ms + as && Ps >= bs - as && Ps <= bs + Ms + as) return ss
            }
            return Ms
          }(Fs, Ps, Ms, qs, 1.5 * bs);
        if (zs !== this.here) {
          var Xs, ds;
          this.here = zs;
          const Ms = ss.santaMarketDistricts[zs];
          Fs >= 0 && Ys - (null !== (Xs = this.bannerAt[zs]) && void 0 !== Xs ? Xs : -1 / 0) >= 8e3 ? (this.bannerAt[zs] = Ys, this.bannerSeq++, this.setBanner({
            key: Ms,
            seq: this.bannerSeq,
            at: Ys
          })) : (null === (ds = this.getBanner()) || void 0 === ds ? void 0 : ds.key) !== Ms && this.setBanner(null)
        }
        var os, Bs;
        this.here !== this.drawnHere && (null === (os = this.drawnCell) || void 0 === os || os.removeAttribute(Qs), this.drawnCell = as.querySelector(`[data-district="${this.here}"]`), null === (Bs = this.drawnCell) || void 0 === Bs || Bs.setAttribute(Qs, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ss) {
        null === ss && null === this.banner || (this.banner = ss, Bs.l.ez(Us, ss))
      }
    }
    const Es = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      cs = ["blend", "clues", "bells", "tree", "coal"],
      Ss = "secretSantaGiftedTipNext";
    const ps = "secretSantaTipChanged";
    class Hs {
      constructor() {
        this.shown = null, this.count = 0, this.Wq = null, this.hideTimer = null
      }
      BX(ss) {
        this.clearTimers(), this.Wq = setTimeout((() => {
          var Ms;
          this.Wq = null;
          const {
            tip: qs,
            next: Ps
          } = function(ss, Ms) {
            if ("caught" === ss || "coaled" === ss) return {
              tip: ss,
              next: Ms
            };
            const qs = Ms % cs.length;
            return {
              tip: cs[qs],
              next: qs + 1
            }
          }(ss, null !== (Ms = zs.h.getItem(Ss)) && void 0 !== Ms ? Ms : 0);
          "gifted" === ss && zs.h.setItem(Ss, Ps), this.showNow(qs)
        }), 700)
      }
      show(ss) {
        this.clearTimers(), this.showNow(ss)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ss) {
        this.set({
          tip: ss,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ss) {
        ss !== this.shown && (this.shown = ss, Bs.l.ez(ps, ss))
      }
      clearTimers() {
        this.Wq && (clearTimeout(this.Wq), this.Wq = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Ks {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ss, this.minSpanMs = Ms, this.element = null, this.animation = null
      }
      bind(ss, Ms, qs) {
        this.element = ss, this.run(Ms, qs)
      }
      run(ss) {
        var Ms;
        let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Ms = this.animation) || void 0 === Ms || Ms.cancel(), this.animation = null, !this.element || null === ss) return;
        const Ps = Math.max(1, qs, this.minSpanMs),
          as = Ps - qs,
          Ys = ss => Math.max(0, Math.min(1, ss / Ps));
        this.animation = this.element.animate([this.at(Ys(Math.max(0, ss) + as)), this.at(Ys(as))], {
          duration: Math.max(1, ss),
          fill: "forwards"
        })
      }
    }

    function ns() {
      return new Ks((ss => ({
        opacity: .5 + .5 * ss
      })), 5e3)
    }
    class Is {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ss, Ms, qs) {
        var Ps, as;
        this.forgetOldRoundTrips(ss);
        const Ys = ss - this.lastPressAt;
        if (this.lastPressAt = ss, Ys < this.quietMs() || this.awaitingTimedOut(ss) || "idle" !== this.state || qs || ss < this.cooldownUntil || null === Ms) return 0;
        const bs = Math.max(0, Ms.awaySpeed) * ((null !== (Ps = this.averageRoundTrip) && void 0 !== Ps ? Ps : 300) / 1e3);
        return Ms.distance + bs > 5 ? 0 : (this.state = "predicted", this.predictedAt = ss, 500 + (null !== (as = this.averageRoundTrip) && void 0 !== as ? as : 0))
      }
      BX(ss, Ms, qs) {
        const Ps = Ms > 0 || !qs,
          as = "predicted" === this.state;
        return qs && (this.cooldownUntil = ss + 1e3), Ps && as ? this.learnRoundTrip(ss, ss - this.predictedAt) : Ps && this.awaitingTimedOut(ss) && (this.timedOutPressAt = null), Ms > 0 ? (this.state = "confirmed", as ? null : {
          kind: "start",
          ms: Ms
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: qs
        })
      }
      expired(ss) {
        var Ms;
        return !("predicted" !== this.state || ss - this.predictedAt < 1200 + (null !== (Ms = this.averageRoundTrip) && void 0 !== Ms ? Ms : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ss, ss - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ss;
        const Ms = this.recentRoundTrips.reduce(((ss, Ms) => {
          let {
            ms: qs
          } = Ms;
          return Math.max(ss, qs)
        }), null !== (ss = this.averageRoundTrip) && void 0 !== ss ? ss : 0);
        return Math.max(300, Ms > 0 ? 1.5 * Ms + 300 : 1e3)
      }
      awaitingTimedOut(ss) {
        return null !== this.timedOutPressAt && ss - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ss) {
        for (; this.recentRoundTrips.length > 0 && ss - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ss, Ms) {
        const qs = Math.min(2e3, Math.max(0, Ms));
        this.averageRoundTrip = null === this.averageRoundTrip ? qs : this.averageRoundTrip + .3 * (qs - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ss,
          ms: qs
        })
      }
    }
    const ks = "secretSantaHudChanged",
      xs = "SecretSantaHudShown",
      Ls = "SecretSantaMatchOrFinish",
      Ts = "SecretSantaNaughtyLock",
      ls = ["Wrapping", "Naughty", "Cancelled"],
      As = {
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
    class fs {
      constructor(ss) {
        this.onWrapStart = ss, this.view = As, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Ks((ss => ({
          strokeDashoffset: 1 - ss
        }))), this.targetGlow = ns(), this.circleFade = ns(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Is, this.district = new Ws, this.tips = new Hs, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ss => {
          this.map = ss, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ss => {
          this.arrow = ss, this.drawnArrow = ""
        }, this.bindCountdown = ss => {
          this.countdown.bind(ss, this.hintMsLeft())
        }, this.bindTargetGlow = ss => {
          this.targetGlow.bind(ss, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ss => {
          this.circleFade.bind(ss, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ss => {
          var Ms;
          this.stopRing(), this.ring = ss, this.ringFill = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SecretSantaRingFill")) && void 0 !== Ms ? Ms : null;
          const qs = this.view.naughtyEndsAt - performance.now();
          ss && qs > 0 && this.runRing("Naughty", qs)
        }, this.bindFlash = ss => {
          var Ms;
          null === (Ms = this.flashAnimation) || void 0 === Ms || Ms.cancel(), this.flashAnimation = null, this.flash = ss
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ss) {
        this.district.reset(), this.tips.clear(), this.ez({
          ...this.view,
          market: ss,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ss) {
        ss !== this.view.bells && this.ez({
          ...this.view,
          bells: ss
        })
      }
      receiveHint(ss) {
        const Ms = this.view.hint,
          qs = Rs(this.view.nextHintAt, performance.now() + ss.santaHintNextInMs, 1e3),
          Ps = qs > this.view.nextHintAt,
          as = !Ms || Ms.santaHintContract !== ss.santaHintContract || Ms.santaHintDistrict !== ss.santaHintDistrict || Ms.santaHintCircleX !== ss.santaHintCircleX || Ms.santaHintCircleZ !== ss.santaHintCircleZ,
          Ys = "hunting" === ss.santaHintState && (Ps || as) ? this.view.pulse + 1 : this.view.pulse;
        Ys !== this.view.pulse && (this.targetFreshAt = performance.now()), this.ez({
          ...this.view,
          hint: ss,
          nextHintAt: qs,
          pulse: Ys
        }), this.restartCountdown()
      }
      receiveStatus(ss) {
        var Ms, qs;
        const Ps = performance.now(),
          as = Rs(this.view.endsAt, Ps + ss.santaStatusMsLeft),
          Ys = ss.santaStatusNaughtyMs > 0 ? Rs(this.view.naughtyEndsAt, Ps + ss.santaStatusNaughtyMs) : 0,
          bs = 0 !== Ys && 0 === this.view.naughtyEndsAt,
          gs = null !== (Ms = ss.santaStatusTreeLitInMs) && void 0 !== Ms ? Ms : null,
          vs = null === gs ? 0 : Rs(this.view.treeLitAt, Ps + gs),
          Fs = !0 === ss.santaStatusRush,
          zs = Fs && 0 === this.view.rushBannerAt ? Ps : this.view.rushBannerAt;
        this.ez({
          ...this.view,
          status: ss,
          endsAt: as,
          naughtyEndsAt: Ys,
          treeLitAt: vs,
          rush: Fs,
          rushBannerAt: zs,
          shown: ss.santaStatusMsLeft > 0
        }), this.scheduleEnd(as - Ps), bs ? this.runRing("Naughty", ss.santaStatusNaughtyMs) : 0 === Ys && null !== (qs = this.ring) && void 0 !== qs && qs.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ss, Ms) {
        if (!this.view.shown) return;
        const qs = this.wrap.press(ss, Ms, this.view.naughtyEndsAt > ss);
        qs > 0 && this.startWrapRing(Math.max(1, qs - (performance.now() - ss)))
      }
      receiveWrap(ss, Ms) {
        const qs = this.wrap.BX(performance.now(), ss, Ms);
        "start" === (null === qs || void 0 === qs ? void 0 : qs.kind) ? this.startWrapRing(qs.ms): "end" === (null === qs || void 0 === qs ? void 0 : qs.kind) && this.endWrapRing(qs.done)
      }
      snowBlink() {
        var ss, Ms, qs;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel();
        this.flashAnimation = null !== (Ms = null === (qs = this.flash) || void 0 === qs ? void 0 : qs.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Ms ? Ms : null
      }
      frame(ss, Ms) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: qs,
          hint: Ps
        } = this.view;
        if (!this.view.shown || !qs || !Ms || !this.arrow || !this.map) return;
        const [as, Ys] = ts(qs, Ms[0], Ms[2]), bs = Math.min(100, Math.max(0, as)), gs = Math.min(100, Math.max(0, Ys)), vs = Math.min(95, Math.max(5, bs)), Fs = Math.min(95, Math.max(5, gs)), zs = Math.round(180 * function(ss) {
          return ss - Os.f
        }(ss) / Math.PI), Xs = `${vs.toFixed(1)}% ${Fs.toFixed(1)}% ${zs}`;
        Xs !== this.drawnArrow && (this.drawnArrow = Xs, this.arrow.style.left = `${vs.toFixed(1)}%`, this.arrow.style.top = `${Fs.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${zs}deg)`), this.district.update(qs, bs, gs, Zs(qs, Ms[0], Ms[2]), this.map);
        const ds = "hunting" === (null === Ps || void 0 === Ps ? void 0 : Ps.santaHintState) ? Ps : null,
          os = null !== ds && function(ss, Ms) {
            let [qs, , Ps] = Ms;
            const {
              santaHintCircleX: as,
              santaHintCircleZ: Ys,
              santaHintCircleR: bs
            } = ss;
            return null !== as && null !== Ys && bs > 0 && Math.hypot(qs - as, Ps - Ys) <= bs
          }(ds, Ms);
        os !== this.drawnInCircle && (this.drawnInCircle = os, this.map.toggleAttribute("data-in-circle", os))
      }
      dispose() {
        var ss;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Ls), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(xs, Ts), this.view = As
      }
      ez(ss) {
        this.view = ss, document.body.classList.toggle(xs, ss.shown), document.body.classList.toggle(Ts, ss.shown && 0 !== ss.naughtyEndsAt), ss.shown && (this.clearFinishEnd(), document.body.classList.add(Ls)), Bs.l.ez(ks, ss, !0)
      }
      scheduleEnd(ss) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.ez({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Ls)
          }), 13e3)
        }), ss)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ss;
        return "hunting" === (null === (ss = this.view.hint) || void 0 === ss ? void 0 : ss.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ss = this.hintMsLeft();
        this.countdown.run(ss), this.targetGlow.run(ss, this.targetFadeMs()), this.circleFade.run(ss, this.targetFadeMs())
      }
      runRing(ss, Ms) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ss);
        const [qs, Ps] = "Wrapping" === ss ? [Ds, 0] : [0, Ds], as = [{
          strokeDashoffset: qs
        }, {
          strokeDashoffset: Ps
        }], Ys = this.ringFill.animate(as, {
          duration: Ms,
          fill: "forwards"
        });
        this.ringAnimation = Ys, "Naughty" === ss && (Ys.onfinish = () => {
          this.ringAnimation === Ys && this.stopRing()
        })
      }
      startWrapRing(ss) {
        this.runRing("Wrapping", ss), this.onWrapStart()
      }
      endWrapRing(ss) {
        const Ms = this.ring;
        if (null === Ms || void 0 === Ms || !Ms.classList.contains("Wrapping")) return;
        var qs, Ps;
        ss ? null === (qs = this.ringAnimation) || void 0 === qs || qs.finish() : null === (Ps = this.ringAnimation) || void 0 === Ps || Ps.pause();
        Ms.classList.toggle("Cancelled", !ss);
        const as = Ms.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ss ? 1.6 : .8
        }], {
          duration: ss ? 350 : 300,
          easing: ss ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = as, as.onfinish = () => {
          this.ringEndAnimation === as && this.stopRing()
        }
      }
      stopRing() {
        var ss, Ms, qs;
        null === (ss = this.ringAnimation) || void 0 === ss || ss.cancel(), null === (Ms = this.ringEndAnimation) || void 0 === Ms || Ms.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (qs = this.ring) || void 0 === qs || qs.classList.remove(...ls)
      }
    }

    function Rs(ss, Ms) {
      return 0 === ss || Ms - ss > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Ms : Math.min(ss, Ms)
    }
    var ys = qs(1552);
    const Cs = "secretSantaControlsShown",
      es = (0, as.memo)((function(ss) {
        let {
          controller: Ms
        } = ss;
        const {
          isTouchScreen: qs
        } = (0, vs.p)(["isTouchScreen"]), Ps = (0, Fs.B)(), {
          t: Ys
        } = (0, Xs.H)(), bs = (0, os.i)(ks, Ms.getView()).shown, Bs = (0, ds.m)(), [Os] = (0, as.useState)((() => {
          var ss;
          return null !== (ss = zs.h.getItem(Cs)) && void 0 !== ss ? ss : 0
        })), [is, Ds] = (0, as.useState)(Os >= 2), [ts, Gs] = (0, as.useState)(!1), Zs = (0, as.useRef)(!1), Us = qs && !Ps, Qs = !is && ts && bs && !Us;
        return (0, as.useEffect)((() => {
          if (!bs || ts || is) return;
          const ss = setTimeout((() => {
            Gs(!0)
          }), 16500);
          return () => {
            clearTimeout(ss)
          }
        }), [bs, ts, is]), (0, as.useEffect)((() => {
          !Qs || Bs || Zs.current || (Zs.current = !0, zs.h.setItem(Cs, Os + 1))
        }), [Qs, Bs, Os]), (0, as.useEffect)((() => {
          !is && ts && bs && Us && (Ms.tips.show("give"), zs.h.setItem(Cs, Os + 1), Ds(!0))
        }), [is, ts, bs, Us, Ms, Os]), (0, ds.p)(Qs ? "secretSanta" : null, Bs, (() => {
          Ds(!0)
        })), Qs ? (0, ys.jsxs)("div", {
          className: gs()("ControlsTutorialDiv", {
            Covered: Bs
          }),
          children: [(0, ys.jsx)(ds.i, {}), (0, ys.jsx)(ds.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, ys.jsx)(ds.d, {
            header: Ys("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Ps && (0, ys.jsx)(ds.d, {
            header: Ys("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var hs = qs(74),
      Ns = qs(1713),
      us = qs(39575),
      Vs = qs(5226);

    function ws() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const rs = (0, as.memo)((function(ss) {
      let {
        controller: Ms,
        aim: qs
      } = ss;
      const Ps = (0, os.i)(ks, Ms.getView()).shown,
        {
          clientEscMenuOptions: Ys
        } = (0, vs.p)(["clientEscMenuOptions"]),
        bs = Ys.touchActionButtons ? us.f.Context : us.f.Primary,
        [gs, Fs] = (0, as.useState)(ws);
      return (0, os.f)(Vs.c, (() => {
        Fs(ws())
      })), Ps && null !== gs && void 0 !== gs && gs.isConnected ? (0, hs.createPortal)((0, ys.jsx)(ms, {
        aim: qs,
        slot: bs
      }, bs), gs) : null
    }));

    function ms(ss) {
      let {
        aim: Ms,
        slot: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)();
      return (0, ys.jsx)(us.c, {
        ref: Ms.bindKey,
        slot: qs,
        className: "SecretSantaGiveKey",
        label: Ps("secretSantaHud:giveKey"),
        ...(0, us.k)((ss => {
          ss && Ms.press()
        })),
        children: (0, ys.jsx)(Ns.c, {
          name: "gift"
        })
      })
    }
    var sM = qs(902);

    function MM(ss, Ms, qs) {
      const Ps = qs[0] - ss[0],
        as = qs[2] - ss[2],
        Ys = Math.hypot(Ms[0], Ms[2]);
      let bs = ss[1];
      const gs = Ys > 0 ? (Ps * Ms[0] + as * Ms[2]) / Ys : 0;
      gs > 0 && (bs += Ms[1] / Ys * gs), bs = Math.max(qs[1], Math.min(qs[1] + 1.8, bs));
      const vs = [Ps, bs - ss[1], as],
        Fs = Math.hypot(vs[0], vs[1], vs[2]),
        zs = Math.hypot(Ms[0], Ms[1], Ms[2]);
      if (0 === Fs || 0 === zs) return 0;
      const Xs = (vs[0] * Ms[0] + vs[1] * Ms[1] + vs[2] * Ms[2]) / (Fs * zs);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Xs))) / Math.PI
    }
    const qM = [1, .82, .3],
      PM = sM.f.Bi * sM.f.playerEyeToHeightRatio;
    class aM {
      constructor(ss, Ms) {
        this.api = ss, this.give = Ms, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ss => {
          this.key = ss, this.shownCheckedAt = -1 / 0, ss || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ss, Ms, qs) {
        this.refreshShown();
        const Ps = this.shown && Ms && !qs ? this.Jo(ss, Ms) : null;
        this.setPicked(Ps), null !== Ps && this.drawRing(Ps)
      }
      press() {
        const ss = performance.now();
        null === this.picked || ss - this.lastSentAt < 300 || (this.lastSentAt = ss, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const ss = performance.now();
        if (ss - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = ss;
          const Ms = this.key;
          this.setShown(null !== Ms && null !== Ms.offsetParent && "visible" === getComputedStyle(Ms).visibility)
        }
      }
      setShown(ss) {
        ss !== this.shown && (this.shown = ss, document.body.classList.toggle("SecretSantaGiveKeyOn", ss))
      }
      Jo(ss, Ms) {
        const {
          api: qs,
          drawn: Ps,
          eye: as
        } = this;
        return as[0] = Ms[0], as[1] = Ms[1] + PM, as[2] = Ms[2], this.candidates.length = 0, qs.forEachEntity((Ys => {
            if (qs.isLocalPlayer(Ys) || !qs.isEntityInteractable(Ys) || !qs.isEntityDrawn(Ys) || !qs.readDrawnPosition(Ys, Ps)) return;
            const bs = Math.hypot(Ps[0] - Ms[0], Ps[1] - Ms[1], Ps[2] - Ms[2]);
            if (bs > 5 || MM(as, ss.cameraDirection, Ps) > 90) return;
            const gs = this.feet[this.candidates.length] ??= [0, 0, 0];
            gs[0] = Ps[0], gs[1] = Ps[1], gs[2] = Ps[2], this.candidates.push({
              id: Ys,
              feet: gs,
              distance: bs
            })
          })),
          function(ss, Ms, qs, Ps) {
            var as, Ys;
            let bs = null,
              gs = 1 / 0;
            for (const vs of qs) {
              const qs = MM(ss, Ms, vs.feet);
              qs > 20 || (qs < gs || qs === gs && null !== bs && vs.distance < bs.distance) && Ps(vs) && (bs = vs, gs = qs)
            }
            return null !== (as = null === (Ys = bs) || void 0 === Ys ? void 0 : Ys.id) && void 0 !== as ? as : null
          }(ss.cameraPosition, ss.cameraDirection, this.candidates, (ss => this.canSee(as, ss.feet)))
      }
      canSee(ss, Ms) {
        const {
          api: qs
        } = this, Ps = Ms[0] - ss[0], as = Ms[1] + 1.2 - ss[1], Ys = Ms[2] - ss[2], bs = Math.ceil(Math.hypot(Ps, as, Ys) / .25);
        for (let gs = 1; gs < bs; gs++) {
          const Ms = gs / bs;
          if (qs.isSolidToPlayerBlockId(qs.getBlockId(Math.floor(ss[0] + Ps * Ms), Math.floor(ss[1] + as * Ms), Math.floor(ss[2] + Ys * Ms)))) return !1
        }
        return !0
      }
      setPicked(ss) {
        var Ms, qs;
        ss !== this.picked && (this.picked = ss, null === (Ms = this.key) || void 0 === Ms || null === (qs = Ms.firstElementChild) || void 0 === qs || qs.classList.toggle("Lit", null !== ss), null === ss && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ss) {
        const {
          anchor: Ms
        } = this;
        if (!this.api.readDrawnPosition(ss, Ms)) return;
        Ms[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ss = [],
            Ms = [];
          for (let qs = 0; qs < 40; qs++) {
            const Ps = qs / 40 * Math.PI * 2,
              [as, Ys] = [Math.cos(Ps), Math.sin(Ps)];
            ss.push(.48 * as, 0, .48 * Ys, .66 * as, 0, .66 * Ys);
            const [bs, gs] = [2 * qs, 2 * qs + 1], [vs, Fs] = [(qs + 1) % 40 * 2, (qs + 1) % 40 * 2 + 1];
            Ms.push(bs, gs, Fs, bs, Fs, vs, bs, Fs, gs, bs, vs, Fs)
          }
          return {
            positions: ss,
            indices: Ms
          }
        }(), {
          rgb: qM,
          alpha: .9
        }, Ms));
        const qs = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = qs, this.ringScale[2] = qs, this.api.setGameMesh(this.ring, {
          anchor: Ms,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var YM = qs(39585),
      bM = qs(36604),
      gM = qs(1359),
      vM = qs(39622);
    const FM = (0, as.memo)((function(ss) {
      let {
        controller: Ms,
        naughtyEndsAt: qs
      } = ss;
      return (0, ys.jsxs)("div", {
        ref: Ms.bindRing,
        className: "SecretSantaRing",
        children: [(0, ys.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, ys.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, ys.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Ds,
              strokeDashoffset: Ds
            }
          })]
        }), qs > 0 && (0, ys.jsx)(zM, {
          endsAt: qs
        })]
      })
    }));

    function zM(ss) {
      let {
        endsAt: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)(), Ps = (0, vM.l)(Ms);
      return Ps <= 0 ? null : (0, ys.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, ys.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, ys.jsx)(Ns.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", qs("secretSantaHud:naughty")]
        }), (0, ys.jsx)("span", {
          children: qs("secretSantaHud:naughtyWait", {
            seconds: Ps
          })
        })]
      })
    }
    const XM = "user-magnifying-glass",
      dM = "eyes",
      oM = "tree-christmas",
      BM = {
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

    function OM(ss) {
      return ss && BM[ss] || "snowflake"
    }
    const JM = "SecretSantaDistrictBanner",
      iM = {
        animationDuration: "2200ms"
      },
      DM = (0, as.memo)((function(ss) {
        let {
          controller: Ms
        } = ss;
        const {
          t: qs
        } = (0, Xs.H)(), Ps = (0, os.i)(Us, Ms.district.getBanner());
        return Ps ? (0, ys.jsxs)("div", {
          className: gs()(JM, `District-${Ps.key}`),
          style: iM,
          children: [(0, ys.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, ys.jsx)(Ns.c, {
              name: OM(Ps.key)
            })
          }), qs(`secretSantaHud:district_${Ps.key}`)]
        }, Ps.seq) : null
      }));
    var tM = qs(2431),
      GM = qs(1519);
    const ZM = "\x01",
      UM = "\x02";

    function QM(ss) {
      let {
        scarf: Ms,
        className: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)();
      return (0, ys.jsxs)("span", {
        className: gs()("SecretSantaScarf", `Scarf-${Ms}`, qs),
        children: [(0, ys.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Ps(`secretSantaHud:scarfName_${Ms}`)]
      })
    }
    const WM = {
      santa: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAA2OSURBVHic7Z1bbBzVGcf/55y57Xq943ucG5vENAbbQAiBkNL0SlNoUVSgfWh5KJXSQiUqtfBUtUKteIOXPvSlQuoTKq3UQtVWbR8IhXBJTANKIEmJUpLYuRhix85u1rtz5nb6sJes13udmd1ZE/8kP3jGO3P2/Od833++c2YMrBIqJOwGeEDTdf0BADuFEAOEkDkAkwDOJJPJd8NuXLOsKAF0Xe8F8BiAzwMYA5DI75oC8KIQ4kAqlfpnyM1sihUjQCwWG2OMPQXgTgC3VPmzAwCeXEkjgYXdgEbQdf1eSunTAPaUXPWVSADYwBj7t2VZ6TY20TOdLoCm6/r3AfwYwL0AtMKOCCV4ON6FCCW4aDulnxlkjK3VNO0NzrkRSquboGMFiEaja7u6un5FCLkfwO7Sfb2MYl9vN0ZVGROaguPcwlVXFHZrACQAKuf8MAA7lC/QIB0pgK7rdzDGngHwlfJ4P6HJ2NfbjT6JFrdt0xQcMUwYoijCGgBKJBJxDMM40ubmN0WnCaDpuv5NAE8D+DqAntKde2IRPBSPQiZLvYNMCEYUGUe5CbuoARIAejVNO885P92+r9AcHSOAruu9mqY9AeCRvM0sEqEE+3q7sSOiVP18N6PophTHuVW6OQFgQJblI6Zpzraw+Z7pCAFisdgYpfSXAO4DcFfpvnUyw4/6urFOrt/UdTIDAcFH5pKwP0gp3cgYe6sTnVHoAtSymDsiCvb1diNCG79dGVEkzNgOLtluYZMGoEuSpEHDMF7rtKQcpgB1LeaeWMTTgUcVGSfNJc6ohxBiq6raxzl/M6D2B0IoAjRqMb0iE4KbVBmHjSVJ+QYAiqZpac75CX/fIDjaLkCzFtMrEUpwgyzhcNYs3ZwAMKxp2gec8xnfJwmAdgrgyWL6oY9R9DFWyRl1TLmiLQL4tZh+WCczLDhuxXJFPB5/NZPJmNU/3XpaLkBQFtMP1coVjuNEwi5XtPSbx+Pxb1BKfx6UxfTDNk3BoSwvTcpr8kk5GWZSbpUAWjwef5wQ8sOgLaZXZEIwWrlcsSYajX5kGMZ0WxuUJ3ABChYTwLfKQ04QFtMP1coVQog1YZUrAhWgu7v7HkmSngPwQHnICdJi+mGdzGAIgWlraVKmlPYyxv7TbmcUlACarusPEkJ+Vh5yAGBvdxR7A7aYfhhV5UrlCkmSpA3tLlf4FiAaja6NRqOP17KY21pkMf1QoVyxBgBXVVXjnL/Trnb4EiAWi41JkvSLahbzp/1xDEmh1/sqIhOChCwtS8qEkJiqqrOc81PtaIfn3qllMXd3qXi0J9YxIaca3YxWLFcQQja0q1zhRYC6FvNLXVrtI3QQfYwiQihOmuGUK5oSoJbFXCczPNoTC81i+iGhSKGVKxoWoJ7F/F5PLHSL6YewyhUNCaDr+rdXisX0QxjliroCxOPx+wkhT64ki+mVWuUKRVFOmaZ5Luhz1hRA1/U78rNWj5Ru73SL6Ydq5QpCyLCqqu9wzueDPF/NHtQ07R4AT5VOnqwUi+mHauUKQshA0OWKmlmTEBIrTbg7Igr2dkeDOndHs7c7ihFFKt3UA+BOWZafKM+Dfqg5AlRVvRHAzsIIuOy4GFNlxNjKdTvNMK4qlcoVIshyRb0QFCGE3JNfUQAHwJzj4FZVAfsUh6AC7ShX1BSAc76gqmoPgK2FUTDvuBikFMOyhOtAA3QzikHGcNRYWq6glM5RSo/6zQf1bIwty/ICpfRGAOOFjdO2g3FFQtd1EoqGJFapXDHMGPuEc/6en2PX9ZGmac5qmtYL4NbCKOBCwM21AJHrQISM40I4Ls7aDrLXlsD3AGCapp30U7RryMhrmnaGELI2n5ABALOOixGZIUop5DZNrIfBguXgomlBANApxakyayqEuMw5n/RaqmhIAM65oaqqTQgZKU3IKVcgITEolEL6lCUEVwAXTQvz9rV+7aYEaVdgvqReRAgZUFX1tNeE3PCtLOf8YnlCXnBdbJQZFABRxvBpGQjcFbjALWRcd9m+tRLFh5aDknGwxk9CbqaWUDEhn7dd3K7JMF2BCKUr3hklbQcXuYVc0FkOIwQSyX3vEjwn5KaKOdUSMiHAOonBFljRSfmSaWPWsqt0/TWGGMW07QaSkJuuplVLyKOKlD8YgbrCYpErgCnDxFXXaeCvcwSVkJsWoFZCHlUkmEJAJhTSChEh47iYMsyqIacaQSVkT/XkWgk5TikM14VGaceXK0otpheCSMheC/pVE/J2LTcnzIVAtEOTciWL6YUgErLnGZVaCXmDxCAAmEIg2mFJuZbF9ILfhOxrSqtWQlYJgSPQUc6onsX0ip+E7EuAagn5vO3g1vzyFFsIMEJCL1c0ajG94Cch+57UrZSQM0LgqiuKM0qGK0JLyl4sphcqJWRCyDRj7ESthBzErLrNGDvNGLulNCHPOi5USrA2P3Gfdd22lyu8WkwvVEnIGwG8VOu5g0CCcyaTmQHwbP6NVUVez3Ccz682EwDmLRtu6/sCADBn2ZjmJpw2dH6BcUVC/9J8l5Akqea6ncCyYzKZfFcIsUyEv6YNzDq5q8ISAkm7taHAFcAFbmHOav9zd6ZYJvaVep8JdGEP5/yUqqqx0tUUDoAZ28GoIkEiBLYQLStXcFdgmpvIBmQxm+Gy4+IviybSS4f4Kcdx/lgrBAW+sopz/n4kErkFQDS/igAZITDv5EoVyF8pQZcrChazNT6nNsdNG69kTZSN7StCiN85jlPzLS2tWNpmU0qPMsZuArC5sIZmwXVhCoFNcsEZBVeumOEW5uz2d70pBN4yLLxvLgt3VwC8DeC5dDpd8+nLlqwttCwrLcvy/yilNwP4TGH7jOMizgiGWO60lvA3h2C5AucMC4shhZz9Wavc9QDABwD2W5b1k3qdj1Y+qG2a5mw0Gj0nhBgpXV133naxSZbQRQlcH+WKjOPiXAvuahthynbwStYqj/cAcEAI8UIqlXrGsqy6CRitflLeMIxpTdMW87mgmJTPWg7G1VxSdgTgAtBo4yLMWTZmfFQx/XDIsDBpWMviPYBXhRC/TqVSL7R0PqAJtFgstjXviLKEkIFCUuZC4Kx1rVxhNViuKFQxr7TYylbCFAJ/y5iYWn7uDwDsB/BsKpV6vdnjBuoF8y/m2AxgOyFkV9n7nZcxrsjY06UWfx+UpaoicFfgPDdhLffaLWfGdvFK1qzk8w8AeNOyrN/kb0abxpcAuq5vAbCFEDIhhNgJYFedVwsv48H+GDa51xqzRpGXlSuStoNLpt3Wu9oCx00bhwyr0q4DQojnCSFvJ5NJz6/FbEqAaDS6ljG2hVI6BuDLXjp8qKcLE4lBjCcGMZEYxFBPF46+PInkhdxzDzIh6Jeloggz3ELSCSfkHMhalUJOOVMADgJ41XXdE47jnG5mNNQUoNDhjLHRkit8Y/nbrmrRpcmYSAwVO3zz8PKP2tzCu394C/xqFgAQoRQxRnGBWzBE+y2mPhDHh5qC109/jMXKV381rgA4B+AgIWTScZyT9QRZJkA+jm8nhOz20uEAsHN0fc0Or0R6LoWjL0/C4TkDkXXdUOL9xps3YuwLY5DzBuHMx1dwbGoWx6dmMXnyQrOHKwoihHjDdd330un0kof9lgjQ29u723Xd+wBsA/DZRjt+IjGIiU3XrnKvzJ3+BCf+kZtKFQDSTnuj/vjnx7H59s01/6YgxrGzl3BsquG32xTujI9QSv+1sLDwRmFHUYD8ex8eE0JsK38ispzNwz2YSAzirtH1vjq8Ep/89wJO7n8fAGC6oi0hSFZl7Hp4F+KD8aY/e2xqFu+cvIBjU7M483Hde68DhJAjtm3/tjASigLouv4DAN8F8MXyTxU6PHeFD6FLa+3T8KXhaNFxW+Z+9IE4+jb0Y+vdW4shxw+LhoVjU5dyI6S6IK8B+H0ymXweZQK8WOpqto8MY88dW9rS4ZUoiMCN4FYwRONR9K/vR/+G3E8k3trXphUE+fvkqdJwNQXgYDKZ/A7y/+igwHCppfzc+Aas74shY5hwXBeqzKDKUvk5WkZsII7bHtyJoy9Pwsp6uwGTVRnDW4bb1uEFUhmO1KKBZIbDdRxMJAZKBUgAOFP4pW6PcssGL5ldUmUJEVWCKkuQW/ygdlGElyZxJcvrBiJZlZdc4V5iuhcWDROpDMf81SxSi83915SmL+lSQQghUBUJWn50tEKQ2EActz20E4f/fAhpY/lLS/rX92N4ZDiUDk8tGkhlOGzHe4j0FVOEEDC4BSP/WH9BkIiSGyFSQAuyYgNx7Hj4bhz800HEBuLFK7x/Q38gx68Ht2ykFjnmr2Z8d3g5gQb1ckEYo1BlqZg//AgSG4jjq49/LcDWVqfQ4cmMgdQiXxKCg6alWdVxXGQcE5l8WGSMIqLIOUEUCbRDVu7ajlsMKfNXsy3t8HLaZ2vygqSzHOlcyQeyxK6NkDYKUtrhqQzHYoXc0i7aKkA5lu3Asp2iIKosQVWklljeUmvYrFNpJaEKUE4ly+tVkE7t8HI6SoBymrG8QVrDdtLRApRSzfJeTi6uqA4vZ8UIUE5BkPn8JM5KpTMeXbmOWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQWRUgZFYFCJlVAUJmVYCQ+T9SqbruBWaY5QAAAABJRU5ErkJggg==",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function EM(ss) {
      let {
        hat: Ms,
        className: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)();
      return (0, ys.jsxs)("span", {
        className: gs()("SecretSantaHat", `Hat-${Ms}`, qs),
        children: [(0, ys.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: WM[Ms],
          alt: "",
          draggable: !1
        }), Ps(`secretSantaHud:hatName_${Ms}`)]
      })
    }

    function cM(ss) {
      let {
        scarf: Ms,
        hat: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)();
      return (0, ys.jsx)(ys.Fragment, {
        children: SM(Ps("secretSantaHud:lookName", {
          scarf: ZM,
          hat: UM
        }), (0, ys.jsx)(QM, {
          scarf: Ms
        }), (0, ys.jsx)(EM, {
          hat: qs
        }))
      })
    }

    function SM(ss) {
      for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
      const Ys = [];
      return ss.split(ZM).forEach(((ss, Ms) => {
        Ms > 0 && Ys.push(qs[0]), ss.split(UM).forEach(((ss, Ms) => {
          Ms > 0 && Ys.push(qs[1]), Ys.push(ss)
        }))
      })), Ys.map(((ss, Ms) => (0, ys.jsx)(as.Fragment, {
        children: ss
      }, Ms)))
    }
    const pM = {
        circle: {
          icon: XM,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: XM,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: oM,
          text: "secretSantaHud:targetLit"
        }
      },
      HM = (0, as.memo)((function(ss) {
        var Ms, qs, Ps;
        let {
          controller: Ys,
          market: bs,
          hint: vs,
          nextHintAt: Fs,
          pulse: zs,
          rush: ds
        } = ss;
        const {
          t: os
        } = (0, Xs.H)(), Bs = (0, tM.h)("hiddenPlayerNames"), Os = null !== (Ms = null === vs || void 0 === vs ? void 0 : vs.santaHintState) && void 0 !== Ms ? Ms : "none", is = null !== (qs = null === vs || void 0 === vs ? void 0 : vs.santaHintTargetName) && void 0 !== qs ? qs : null, Ds = null !== is && (0, ys.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, GM.d)(is, Bs)
        }), ts = "hunting" === Os && null !== vs, Gs = ts && !0 === vs.santaHintTreeLit, Zs = function(ss, Ms) {
          const [qs, Ps] = (0, as.useState)(null);
          Ms && (null === qs || void 0 === qs ? void 0 : qs.contract) !== ss && Ps({
            contract: ss,
            until: performance.now() + 1e4
          });
          const Ys = (null === qs || void 0 === qs ? void 0 : qs.contract) === ss ? qs.until : 0,
            bs = (0, vM.l)(Ys);
          0 !== Ys && 0 === bs && Ps({
            contract: ss,
            until: 0
          });
          return Ms && bs > 0
        }(null !== (Ps = null === vs || void 0 === vs ? void 0 : vs.santaHintContract) && void 0 !== Ps ? Ps : 0, ts && vs.santaHintCircleR > 0 && !Gs && !ds), Us = ts && !0 === vs.santaHintCatchUp;
        let Qs, Ws = `${Os}-${null!==is&&void 0!==is?is:""}`;
        if (vs && "none" !== Os && Ds)
          if ("lost" === Os) Qs = (0, ys.jsxs)(ys.Fragment, {
            children: [(0, ys.jsx)(Ns.c, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", SM(os("secretSantaHud:lostLine", {
              name: ZM
            }), Ds)]
          });
          else if (null !== vs.santaHintScarf) {
          var Es, cs;
          Ws += `-scarf-${vs.santaHintScarf}-${null!==(Es=vs.santaHintHat)&&void 0!==Es?Es:""}`, Qs = SM(os("secretSantaHud:lookingFor", {
            name: ZM,
            clue: UM
          }), Ds, (0, ys.jsx)(nM, {
            scarf: vs.santaHintScarf,
            hat: null !== (cs = vs.santaHintHat) && void 0 !== cs ? cs : null
          }))
        } else {
          const ss = null === bs || void 0 === bs ? void 0 : bs.santaMarketDistricts[vs.santaHintDistrict];
          Ws += `-district-${null!==ss&&void 0!==ss?ss:"?"}`, Qs = SM(os("secretSantaHud:findIn", {
            name: ZM,
            district: UM
          }), Ds, (0, ys.jsxs)("span", {
            className: gs()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ss && `District-${ss}`),
            children: [(0, ys.jsx)(Ns.c, {
              name: OM(ss)
            }), " ", void 0 !== ss ? os(`secretSantaHud:district_${ss}`) : "?"]
          }))
        } else Qs = os("secretSantaHud:finding");
        const [Ss, ps] = (0, as.useState)({
          key: Ws,
          pulse: zs
        });
        Ss.key !== Ws && ps({
          key: Ws,
          pulse: zs
        });
        const Hs = Ss.key === Ws && zs !== Ss.pulse;
        return (0, ys.jsxs)("div", {
          className: gs()("SecretSantaTarget", `State-${Os}`),
          children: [Qs, "hunting" === Os && (0, ys.jsxs)(ys.Fragment, {
            children: [(0, ys.jsx)(KM, {
              controller: Ys,
              nextHintAt: Fs,
              note: Gs ? "lit" : Zs ? Us ? "catchUp" : "circle" : null
            }), Hs && (0, ys.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, zs)]
          })]
        }, Ws)
      }));

    function KM(ss) {
      let {
        controller: Ms,
        nextHintAt: qs,
        note: Ps
      } = ss;
      const {
        t: Ys
      } = (0, Xs.H)(), bs = (0, vM.l)(qs), [gs, vs] = (0, as.useState)(null), [Fs, zs] = (0, as.useState)(null);
      (0, as.useLayoutEffect)((() => {
        if (!gs) return;
        const ss = () => {
          const ss = gs.offsetWidth,
            Ms = gs.offsetHeight;
          zs((qs => qs && qs.width === ss && qs.height === Ms ? qs : {
            width: ss,
            height: Ms
          }))
        };
        ss();
        const Ms = new ResizeObserver(ss);
        return Ms.observe(gs), () => {
          Ms.disconnect()
        }
      }), [gs]);
      return (0, ys.jsxs)(ys.Fragment, {
        children: [(0, ys.jsx)("div", {
          ref: vs,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Fs && Fs.width > 8 && Fs.height > 8 && (0, ys.jsx)("svg", {
            viewBox: `0 0 ${Fs.width} ${Fs.height}`,
            children: (0, ys.jsx)("path", {
              ref: Ms.bindCountdown,
              d: `M${Fs.width/2} 2H${Fs.width-2}V${Fs.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Ps ? (0, ys.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, ys.jsx)(Ns.c, {
            name: "arrows-rotate"
          }), " ", Ys("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, bs)
          })]
        }) : (0, ys.jsx)(IM, {
          kind: Ps
        }, Ps)]
      })
    }

    function nM(ss) {
      let {
        scarf: Ms,
        hat: qs
      } = ss;
      return (0, ys.jsxs)(ys.Fragment, {
        children: [(0, ys.jsx)(QM, {
          scarf: Ms,
          className: "SecretSantaClueChip"
        }), null !== qs && (0, ys.jsxs)(ys.Fragment, {
          children: [(0, ys.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, ys.jsx)(EM, {
            hat: qs,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function IM(ss) {
      let {
        kind: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)(), {
        icon: Ps,
        text: as
      } = pM[Ms];
      return (0, ys.jsxs)("div", {
        className: gs()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Ms}`),
        children: [(0, ys.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, ys.jsx)(Ns.c, {
            name: Ps
          })
        }), " ", qs(as)]
      })
    }
    const kM = "SecretSantaTip",
      xM = (0, as.memo)((function(ss) {
        let {
          controller: Ms
        } = ss;
        const {
          t: qs
        } = (0, Xs.H)(), Ps = (0, os.i)(ps, Ms.tips.getShown());
        return Ps ? (0, ys.jsxs)("div", {
          className: kM,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, ys.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, ys.jsx)(Ns.c, {
              name: Es[Ps.tip]
            })
          }), (0, ys.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, ys.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, ys.jsx)(Ns.c, {
                name: "lightbulb"
              }), " ", qs("secretSantaHud:tipTitle")]
            }), (0, ys.jsx)("span", {
              className: "SecretSantaTipLine",
              children: qs(`secretSantaHud:tip_${Ps.tip}`)
            })]
          })]
        }, Ps.id) : null
      })),
      LM = "SecretSantaRushBanner",
      TM = {
        animationDuration: "4500ms"
      },
      lM = (0, as.memo)((function(ss) {
        let {
          shownAt: Ms
        } = ss;
        const {
          t: qs
        } = (0, Xs.H)(), Ps = (0, vM.l)(0 === Ms ? 0 : Ms + 4500);
        return 0 === Ms || 0 === Ps ? null : (0, ys.jsxs)("div", {
          className: LM,
          style: TM,
          children: [(0, ys.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, ys.jsx)(Ns.c, {
              name: "bells"
            })
          }), (0, ys.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, ys.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: qs("secretSantaHud:rushTitle")
            }), (0, ys.jsx)("span", {
              className: "SecretSantaRushLine",
              children: qs("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function AM(ss) {
      let {
        litAt: Ms,
        hunters: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)(), as = (0, vM.l)(Ms);
      return (0, ys.jsxs)("span", {
        className: gs()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: as <= 0
        }),
        children: [(0, ys.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, ys.jsx)(Ns.c, {
            name: oM
          })
        }), " ", as > 0 ? Ps("secretSantaHud:treeLightsOn", {
          seconds: as
        }) : Ps(qs > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function fM(ss) {
      let {
        on: Ms
      } = ss;
      return (0, ys.jsx)("span", {
        className: gs()("SecretSantaTreeLightString", {
          On: Ms
        }),
        "aria-hidden": "true"
      })
    }
    const RM = (0, as.memo)((function(ss) {
      var Ms, qs;
      let {
        controller: as,
        market: Ys,
        hint: bs,
        pulse: vs,
        treeLightsOn: Fs,
        santaDistricts: zs
      } = ss;
      const {
        t: ds
      } = (0, Xs.H)(), os = null !== (Ms = null === bs || void 0 === bs ? void 0 : bs.santaHintState) && void 0 !== Ms ? Ms : "none", Bs = "hunting" === os && bs ? bs.santaHintDistrict : -1, Os = null !== (qs = null === Ys || void 0 === Ys ? void 0 : Ys.santaMarketDistricts) && void 0 !== qs ? qs : Ps, is = "hunting" === os && Ys && bs ? function(ss, Ms) {
        const {
          santaHintCircleX: qs,
          santaHintCircleZ: Ps,
          santaHintCircleR: as,
          santaHintContract: Ys
        } = Ms;
        if (null === qs || null === Ps || as <= 0) return null;
        const [bs, gs] = ts(ss, qs, Ps), vs = 200 * as / ss.santaMarketSize, Fs = CM(bs), zs = Math.sqrt(Math.max(0, (vs / 2) ** 2 - (Fs - bs) ** 2)), Xs = CM(gs - zs >= 9 ? gs - zs : gs + zs);
        return {
          left: bs,
          top: gs,
          size: vs,
          contract: Ys,
          badgeLeft: Fs,
          badgeTop: Xs
        }
      }(Ys, bs) : null;
      return (0, ys.jsxs)("div", {
        ref: as.bindMap,
        className: gs()("SecretSantaMinimap", `State-${os}`, {
          WithCircle: null !== is
        }),
        children: [(0, ys.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, ys.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Os.map(((ss, Ms) => (0, ys.jsxs)("div", {
            className: gs()("SecretSantaDistrict", `District-${ss}`, {
              Target: Ms === Bs
            }),
            "data-district": Ms,
            children: [(0, ys.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, ys.jsx)(Ns.c, {
                name: OM(ss)
              })
            }), (0, ys.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: ds(`secretSantaHud:district_${ss}`)
            }), "greatTree" === ss && (0, ys.jsx)(fM, {
              on: Fs
            })]
          }, ss)))
        }), Bs >= 0 && (0, ys.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: yM(Bs),
          children: [(0, ys.jsx)("div", {
            ref: as.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, ys.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, vs)]
        }), zs.map((ss => (0, ys.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: yM(ss),
          "aria-label": ds("secretSantaHud:santaArea"),
          children: (0, ys.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, ys.jsx)(Ns.c, {
              name: dM
            })
          })
        }, ss))), is && (0, ys.jsxs)("div", {
          ref: as.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, ys.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${is.left}%`,
              top: `${is.top}%`,
              width: `${is.size}%`,
              height: `${is.size}%`
            }
          }, is.contract), (0, ys.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${is.badgeLeft}%`,
              top: `${is.badgeTop}%`
            },
            children: (0, ys.jsx)(Ns.c, {
              name: XM
            })
          }, `badge-${is.contract}`)]
        }), (0, ys.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, ys.jsx)("div", {
            ref: as.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, ys.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, ys.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, ys.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, ys.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === os && (0, ys.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, ys.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, ys.jsx)(Ns.c, {
              name: "snowflake"
            })
          }), (0, ys.jsx)("span", {
            className: "SmallTextBold",
            children: ds("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function yM(ss) {
      const [Ms, qs] = Gs(ss);
      return {
        left: `${Ms}%`,
        top: `${qs}%`
      }
    }

    function CM(ss) {
      return Math.min(91, Math.max(9, ss))
    }

    function eM(ss) {
      let {
        bells: Ms
      } = ss;
      return (0, ys.jsx)("div", {
        className: gs()("SecretSantaFrost", `Bells-${Ms}`),
        "aria-hidden": "true",
        children: (0, ys.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function hM(ss) {
      let {
        bells: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)();
      return (0, ys.jsxs)("span", {
        className: gs()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Ms}`),
        children: [(0, ys.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, ys.jsx)(Ns.c, {
            name: "bell"
          })
        }), " ", qs(2 === Ms ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const NM = [],
      uM = [JM, LM, kM];

    function VM(ss) {
      var Ms, qs;
      let {
        controller: Ps
      } = ss;
      const as = (0, os.i)(ks, Ps.getView());
      return (0, ys.jsxs)(ys.Fragment, {
        children: [as.shown && (0, ys.jsx)(eM, {
          bells: as.bells
        }), (0, ys.jsx)("div", {
          ref: Ps.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, ys.jsx)(FM, {
          controller: Ps,
          naughtyEndsAt: as.naughtyEndsAt
        }), as.shown && (0, ys.jsxs)(ys.Fragment, {
          children: [(0, ys.jsx)(Mq, {
            controller: Ps,
            status: as.status,
            endsAt: as.endsAt,
            bells: as.bells,
            treeLitAt: as.treeLitAt,
            rush: as.rush,
            rushBannerAt: as.rushBannerAt
          }), (0, ys.jsx)(wM, {
            controller: Ps,
            market: as.market,
            hint: as.hint,
            pulse: as.pulse,
            treeLightsOn: 0 !== as.treeLitAt,
            rush: as.rush,
            santaDistricts: null !== (Ms = null === (qs = as.status) || void 0 === qs ? void 0 : qs.santaStatusSantaDistricts) && void 0 !== Ms ? Ms : NM
          }), (0, ys.jsx)(YM.g, {
            children: (0, ys.jsx)(HM, {
              controller: Ps,
              market: as.market,
              hint: as.hint,
              nextHintAt: as.nextHintAt,
              pulse: as.pulse,
              rush: as.rush
            })
          })]
        })]
      })
    }

    function wM(ss) {
      let {
        controller: Ms,
        market: qs,
        hint: Ps,
        pulse: Ys,
        treeLightsOn: bs,
        rush: vs,
        santaDistricts: Fs
      } = ss;
      const {
        t: zs
      } = (0, Xs.H)(), [ds, os] = (0, as.useState)(null);
      (0, Vs.o)(ds, rM);
      const Bs = vs ? Fs : NM;
      return (0, ys.jsx)("div", {
        ref: os,
        className: gs()("SecretSantaMapPanel", {
          WithLegendRoom: vs
        }),
        children: (0, ys.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, ys.jsx)(RM, {
            controller: Ms,
            market: qs,
            hint: Ps,
            pulse: Ys,
            treeLightsOn: bs,
            santaDistricts: Bs
          }), vs && (0, ys.jsxs)("div", {
            className: gs()("SecretSantaMapLegend", {
              Empty: 0 === Bs.length
            }),
            children: [(0, ys.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, ys.jsx)(Ns.c, {
                name: dM
              })
            }), (0, ys.jsx)("span", {
              children: zs("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function rM(ss) {
      const Ms = () => {
        const Ms = ss.getBoundingClientRect();
        let qs = 0;
        for (const ss of sq()) ss.left < Ms.right && ss.right > Ms.left && (qs = Math.max(qs, ss.bottom));
        const Ps = (0, Vs.k)(Ms.left, Ms.right, qs);
        jM(ss, "--ss-map-top", qs + 6), jM(ss, "--ss-map-bottom", null === Ps ? null : (0, Vs.g)(ss) - Ps + 6)
      };
      Ms();
      const qs = mM(Ms);
      return {
        layout: Ms,
        clear: () => {
          qs(), ss.style.removeProperty("--ss-map-top"), ss.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function jM(ss, Ms, qs) {
      const Ps = null === qs ? "" : `${Math.ceil(qs)}px`;
      ss.style.getPropertyValue(Ms) !== Ps && ss.style.setProperty(Ms, Ps)
    }

    function mM(ss) {
      const Ms = document.querySelector(`.${bM.g}`),
        qs = new ResizeObserver(ss);
      for (const Ys of [document.querySelector(`.${bM.e}`), Ms]) Ys && qs.observe(Ys);
      const Ps = new MutationObserver(ss),
        as = null === Ms || void 0 === Ms ? void 0 : Ms.querySelector(".TopRightElementsRight");
      return as && Ps.observe(as, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        qs.disconnect(), Ps.disconnect()
      }
    }

    function sq() {
      const ss = `.${bM.g}`,
        Ms = document.querySelectorAll(`.${bM.e}, ${ss} .TopRightIcon:not(.TopRightTray *), ${ss} .CondensedSocialBarInner`);
      return Array.from(Ms, (ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0 && ss.height > 0))
    }
    const Mq = (0, as.memo)((function(ss) {
      let {
        controller: Ms,
        status: qs,
        endsAt: Ps,
        bells: Ys,
        treeLitAt: bs,
        rush: gs,
        rushBannerAt: vs
      } = ss;
      const {
        t: Fs
      } = (0, Xs.H)(), [zs, ds] = (0, as.useState)(null);
      return function(ss) {
        (0, as.useLayoutEffect)((() => {
          if (!ss) return;
          const Ms = document.documentElement;
          let qs = 0,
            Ps = window.innerWidth;
          const as = () => {
              ss.style.removeProperty("top");
              const Ps = sq(),
                as = Array.from(ss.children).filter((ss => ss instanceof HTMLElement && !uM.some((Ms => ss.classList.contains(Ms))))),
                Ys = ss.getBoundingClientRect(),
                bs = as.map((ss => {
                  const Ms = Ys.left + ss.offsetLeft,
                    qs = Ys.top + ss.offsetTop;
                  return {
                    left: Ms,
                    right: Ms + ss.offsetWidth,
                    top: qs,
                    bottom: qs + ss.offsetHeight
                  }
                }));
              let gs = 0;
              for (let ss = 0; ss < Ps.length; ss++) {
                let ss = gs;
                for (const Ms of bs)
                  for (const qs of Ps) {
                    Ms.left < qs.right + bM.c && Ms.right > qs.left - bM.c && Ms.top + gs < qs.bottom + 4 && Ms.bottom + gs > qs.top && (ss = Math.max(ss, Math.ceil(qs.bottom + 4 - Ms.top)))
                  }
                if (ss === gs) break;
                gs = ss
              }
              gs > 0 && (ss.style.top = `${ss.getBoundingClientRect().top+gs}px`);
              const vs = Math.max(0, ...bs.map((ss => ss.bottom - Ys.top)));
              (0, gM.g)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (qs = Math.max(qs, Math.ceil(ss.getBoundingClientRect().top + vs)), Ms.style.setProperty("--ss-top-bar-bottom", `${qs}px`))
            },
            Ys = () => {
              window.innerWidth !== Ps && (Ps = window.innerWidth, qs = 0), as()
            };
          as();
          const bs = new ResizeObserver(as);
          bs.observe(ss);
          const gs = mM(as),
            vs = new MutationObserver((ss => {
              ss.some((ss => {
                const Ms = ss.target instanceof Element ? ss.target : ss.target.parentElement;
                return !(null !== Ms && void 0 !== Ms && Ms.closest(".SecretSantaClock"))
              })) && as()
            }));
          vs.observe(ss, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Fs = new MutationObserver((ss => {
              ss.some((ss => ss.target instanceof Element && ss.target.classList.contains("Chat"))) && as()
            })),
            zs = document.querySelector(".TopLeftElements");
          return zs && Fs.observe(zs, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Ys), () => {
            bs.disconnect(), gs(), vs.disconnect(), Fs.disconnect(), window.removeEventListener("resize", Ys), Ms.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ss])
      }(zs), (0, ys.jsxs)("div", {
        ref: ds,
        className: "SecretSantaTop",
        children: [(0, ys.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, ys.jsx)(qq, {
            endsAt: Ps,
            rush: gs
          }), qs && (0, ys.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, ys.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, ys.jsx)(Ns.c, {
                name: "star"
              }), " ", qs.santaStatusPoints]
            }, qs.santaStatusPoints), (0, ys.jsx)("span", {
              className: "SecretSantaRank",
              children: Fs("secretSantaHud:rank", {
                rank: qs.santaStatusRank,
                players: qs.santaStatusPlayers
              })
            })]
          })]
        }), qs && (0, ys.jsx)(Pq, {
          status: qs,
          bells: Ys,
          treeLitAt: bs
        }), (0, ys.jsx)(DM, {
          controller: Ms
        }), (0, ys.jsx)(lM, {
          shownAt: vs
        }), (0, ys.jsx)(xM, {
          controller: Ms
        })]
      })
    }));

    function qq(ss) {
      let {
        endsAt: Ms,
        rush: qs
      } = ss;
      const Ps = (0, vM.l)(Ms);
      return 0 === Ms ? (0, ys.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, ys.jsxs)("span", {
        className: gs()("SecretSantaClock", {
          Rush: qs,
          Urgent: Ps <= 30
        }),
        children: [(0, ys.jsx)(Ns.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, ys.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, vM.d)(Ps)
        }, qs ? Ps : void 0)]
      })
    }
    const Pq = (0, as.memo)((function(ss) {
      let {
        status: Ms,
        bells: qs,
        treeLitAt: Ps
      } = ss;
      const {
        t: as
      } = (0, Xs.H)(), Ys = Math.min(2, Math.max(0, Ms.santaStatusHunters)), bs = Ms.santaStatusScarf, gs = (0, ys.jsx)(cM, {
        scarf: bs,
        hat: Ms.santaStatusHat
      });
      let vs = (0, ys.jsx)("span", {
        children: SM(as("secretSantaHud:youWearLook", {
          look: ZM
        }), gs)
      });
      if (Ms.santaStatusKnown) {
        const ss = Ms.santaStatusHatKnown ? SM(as("secretSantaHud:spottedLook", {
          look: ZM
        }), gs) : SM(as("secretSantaHud:spottedScarf", {
          scarf: ZM
        }), (0, ys.jsx)(QM, {
          scarf: bs
        }));
        vs = (0, ys.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, ys.jsx)(Ns.c, {
            name: "eye"
          }), " ", ss]
        })
      }
      let Fs = null;
      return 0 !== Ps ? Fs = (0, ys.jsx)(AM, {
        litAt: Ps,
        hunters: Ys
      }) : 0 !== qs ? Fs = (0, ys.jsx)(hM, {
        bells: qs
      }) : Ys > 0 && (Fs = (0, ys.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, ys.jsx)(Ns.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", as(1 === Ys ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, ys.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [Fs, vs]
      }, Ys)
    }));
    var aq = qs(3373);
    const Yq = [226, 36, 52],
      bq = [246, 250, 255],
      gq = [168, 214, 255],
      vq = [24, 24, 28],
      Fq = [44, 44, 50],
      zq = [112, 112, 122],
      Xq = [255, 112, 36];

    function dq(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ss[0], ss[1], ss[2], qs],
        maxColor: [Ms[0], Ms[1], Ms[2], qs]
      }, {
        timeFraction: 1,
        minColor: [ss[0], ss[1], ss[2], 0],
        maxColor: [Ms[0], Ms[1], Ms[2], 0]
      }]
    }

    function oq(ss, Ms, qs) {
      let [Ps, as, Ys] = ss;
      return {
        pos1: [Ps - Ms, as, Ys - Ms],
        pos2: [Ps + Ms, as + qs, Ys + Ms]
      }
    }

    function Bq(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const qs = .45 * Ms;
      return [{
        texture: "square_particle",
        ...oq(ss, qs, 1.4 * Ms),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Ms,
        maxSize: .34 * Ms,
        manualEmitCount: Math.round(26 * Ms),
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
        colorGradients: dq(Fq, zq, .95),
        hideDist: 48,
        blendMode: aq.c.Standard
      }, {
        texture: "square_particle",
        ...oq(ss, .6 * qs, 1.2 * Ms),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Ms),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [vq[0], vq[1], vq[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [vq[0], vq[1], vq[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: aq.c.Standard
      }, {
        texture: "glint",
        ...oq(ss, .7 * qs, 1.2 * Ms),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Ms),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: dq(Xq, Yq),
        hideDist: 48,
        blendMode: aq.c.Add
      }]
    }

    function Oq(ss, Ms) {
      return {
        texture: "glint",
        ...oq(ss, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Ms,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: dq(bq, gq),
        hideDist: 16,
        blendMode: aq.c.Add
      }
    }
    var Jq = qs(90);
    const iq = "harp_pling",
      Dq = "cloth1",
      tq = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Gq = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Zq = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Uq = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Qq = "keysJingle",
      Wq = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      Eq = [.6, 1.35],
      cq = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Sq(ss, Ms) {
      return 1 === Ms ? ss : {
        ...ss,
        manualEmitCount: Math.max(1, Math.round(ss.manualEmitCount * Ms))
      }
    }
    class pq {
      constructor(ss, Ms) {
        this.api = ss, this.localPlayerId = Ms, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Jq.isMobile)() ? .6 : 1, ss.preloadSounds([iq, Qq, Dq])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ss) {
        const Ms = this.hint;
        this.hint = ss, "none" !== ss.santaHintState && (Ms && Ms.santaHintContract === ss.santaHintContract ? null === Ms.santaHintScarf && null !== ss.santaHintScarf ? this.play(Gq) : null === Ms.santaHintHat && null !== ss.santaHintHat && this.play(Zq) : this.play(tq))
      }
      receiveStatus(ss) {
        (ss.santaStatusKnown && !this.spotted || ss.santaStatusHatKnown && !this.hatSpotted) && this.play(Uq), this.spotted = ss.santaStatusKnown, this.hatSpotted = ss.santaStatusHatKnown;
        const Ms = !0 === ss.santaStatusRush;
        if (Ms !== this.rush) {
          if (this.rush = Ms, Ms) {
            const [ss, Ms] = Eq;
            this.api.playSound(this.localPlayerId, Qq, ss, Ms), this.play(cq)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Dq, .5, 1.2)
      }
      setBells(ss) {
        this.bells = ss;
        const Ms = Wq[ss],
          [qs, Ps] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ss, as) => {
          var Ys;
          const [bs, gs] = null !== (Ys = Ms[as]) && void 0 !== Ys ? Ys : [0, 1], vs = Math.min(1, bs * qs), Fs = gs * Ps;
          var zs;
          (0 === vs && ss.target > 0 && ss.sound && this.stopLater(ss), ss.target = vs, vs > 0 && Fs !== ss.rate) && (ss.rate = Fs, null === (zs = ss.sound) || void 0 === zs || zs.rate(Fs))
        }))
      }
      receiveFx(ss) {
        let {
          santaFxKind: Ms,
          santaFxAt: qs
        } = ss;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Ms) qs && this.burst(Bq(qs));
          else if ("toTunnel" === Ms) this.later(300, (() => {
          const [ss, Ms, qs] = this.ahead();
          this.burst([Oq([ss, Ms - 1, qs], 36)])
        }));
        else {
          const [ss, Ms, qs] = this.ahead();
          this.burst(Bq([ss, Ms - .6, qs], .8))
        }
      }
      frame(ss) {
        const {
          cameraPosition: Ms,
          cameraDirection: qs
        } = ss;
        this.camera[0] = Ms[0], this.camera[1] = Ms[1], this.camera[2] = Ms[2], this.look[0] = qs[0], this.look[1] = qs[1], this.look[2] = qs[2];
        const Ps = performance.now(),
          as = Math.min(.1, (Ps - (this.lastFrameAt || Ps)) / 1e3);
        this.lastFrameAt = Ps;
        for (const bs of this.layers) {
          if (0 === bs.volume && 0 === bs.target && !bs.sound) continue;
          bs.target > 0 && !bs.sound && (bs.sound = this.api.playSound(this.localPlayerId, Qq, 0, bs.rate, void 0, !0));
          const ss = (bs.target > bs.volume ? 3 : 1.2) * as;
          var Ys;
          if (bs.volume = bs.target > bs.volume ? Math.min(bs.target, bs.volume + ss) : Math.max(bs.target, bs.volume - ss), bs.volume <= 0 && 0 === bs.target) this.silence(bs);
          else null === (Ys = bs.sound) || void 0 === Ys || Ys.setRelativeVolume(bs.volume)
        }
      }
      dispose() {
        for (const ss of this.timers) window.clearTimeout(ss);
        this.timers.clear();
        for (const ss of this.layers) ss.target = 0, this.silence(ss)
      }
      silence(ss) {
        var Ms;
        null === (Ms = ss.sound) || void 0 === Ms || Ms.stop(), ss.sound = null, ss.volume = 0
      }
      stopLater(ss) {
        const Ms = ss.sound,
          qs = window.setTimeout((() => {
            this.timers.delete(qs), ss.sound === Ms && 0 === ss.target && this.silence(ss)
          }), ss.volume / 1.2 * 1e3 + 150);
        this.timers.add(qs)
      }
      ahead() {
        const [ss, Ms, qs] = this.camera, [Ps, as, Ys] = this.look;
        return [ss + 1.8 * Ps, Ms + 1.8 * as - .35, qs + 1.8 * Ys]
      }
      later(ss, Ms) {
        const qs = window.setTimeout((() => {
          this.timers.delete(qs), Ms()
        }), ss);
        this.timers.add(qs)
      }
      play(ss) {
        for (const [Ms, qs, Ps] of ss) 0 === Ms ? this.api.playSound(this.localPlayerId, iq, qs, Ps) : this.later(Ms, (() => {
          this.api.playSound(this.localPlayerId, iq, qs, Ps)
        }))
      }
      burst(ss) {
        for (const Ms of ss) this.api.playParticleEffect(Sq(Ms, this.particleShare))
      }
    }
    class Hq {
      constructor(ss) {
        this.api = ss, this.wait = null
      }
      BX(ss) {
        const Ms = performance.now();
        this.wait = {
          min: ss.santaFlyoverMin,
          max: ss.santaFlyoverMax,
          start: ss.santaFlyoverStart,
          until: Ms + ss.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Ms
        }
      }
      frame(ss) {
        const Ms = this.wait;
        if (!Ms) return;
        const qs = performance.now(),
          Ps = qs - Ms.lastFrameAt;
        Ms.lastFrameAt = qs, qs > Ms.until ? this.wait = null : null !== Ms.loadedAt ? (Ms.settledFrames = Ps <= 60 ? Ms.settledFrames + 1 : 0, Ms.settledFrames >= 6 && qs - Ms.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ss && this.isLoaded(Ms, ss) && (Ms.loadedAt = qs)
      }
      isLoaded(ss, Ms) {
        let {
          min: qs,
          max: Ps,
          start: as
        } = ss;
        if (Ms[0] < qs[0] || Ms[0] > Ps[0] || Ms[2] < qs[2] || Ms[2] > Ps[2]) return !1;
        const Ys = sM.f.bX,
          bs = ss => ss.map((ss => Math.floor(ss / Ys))),
          gs = [bs(Ms), bs(as)],
          [vs, Fs] = [bs(qs), bs(Ps)];
        for (let zs = vs[0]; zs <= Fs[0]; zs++)
          for (let ss = vs[1]; ss <= Fs[1]; ss++)
            for (let Ms = vs[2]; Ms <= Fs[2]; Ms++) {
              if (gs.some((qs => {
                  let [Ps, as, Ys] = qs;
                  return (zs - Ps) ** 2 + (ss - as) ** 2 + (Ms - Ys) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(zs * Ys, ss * Ys, Ms * Ys)) return !1
            }
        return !0
      }
    }
    var Kq = qs(41991),
      nq = qs(1576);
    class Iq {
      constructor(ss) {
        this.api = ss, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.mz()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.mz()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.mz()
      }
      resend() {
        this.sent = null, this.mz()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      mz() {
        var ss, Ms, qs;
        const Ps = (0, nq.Z)().gameRender(),
          as = null !== (ss = null === (Ms = null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.backing) && void 0 !== qs ? qs : null === Ps || void 0 === Ps ? void 0 : Ps.canvas) || void 0 === Ms ? void 0 : Ms.width) && void 0 !== ss ? ss : 0;
        if (as <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Ys = window.innerWidth / window.innerHeight,
          bs = (0, Kq.e)(as),
          gs = this.sent;
        if (gs && Math.abs(Ys / gs.aspect - 1) < .02 && Math.abs(bs / gs.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Ys,
          tagScale: bs
        };
        const vs = {
          santaViewAspect: Ys,
          santaTagScale: bs
        };
        this.api.sendMessageToServer("secretSantaView", vs)
      }
    }
    var kq = qs(42702),
      xq = qs(42708),
      Lq = qs(39539);
    const Tq = [{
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
      lq = (0, as.memo)((function() {
        const {
          t: ss
        } = (0, Xs.H)();
        return (0, ys.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Tq.map((Ms => {
            let {
              icon: qs,
              title: Ps,
              line: as,
              points: Ys
            } = Ms;
            return (0, ys.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, ys.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, ys.jsx)(Ns.c, {
                  name: qs
                })
              }), (0, ys.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, ys.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ss(Ps)
                }), (0, ys.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ss(as, {
                    points: Ys
                  })
                })]
              })]
            }, Ps)
          })), (0, ys.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, ys.jsx)(Ns.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, ys.jsx)("span", {
              children: ss("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Aq = "secretSantaIntroShown";
    class fq {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ss => {
          this.element = ss, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ss) {
        this.armedUntil = performance.now() + ss + 3e3
      }
      close() {
        const ss = performance.now();
        this.closable(ss) && this.fadeOut(ss, 1)
      }
      frame(ss) {
        const Ms = performance.now(),
          qs = this.snowAlpha(Ms);
        if ("off" === this.stage) {
          if (!(qs >= 1 && (!ss || Ms < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Ms)
        }
        const Ps = Math.min(1, (Ms - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (qs >= 1) return void this.draw(Ps);
          if (!(Ms < this.armedUntil)) return qs > 0 ? void this.draw(Ps * qs) : (this.setStage("off", Ms), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Ms, Ps)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Ms)), this.snowCleared ||= qs <= 0, !(Ms >= this.introUntil || this.snowCleared && qs > 0)) return void this.draw(Ps);
          this.fadeOut(Ms, this.drawn)
        }
        const as = this.outFrom * (1 - (Ms - this.stageAt) / 200);
        as <= 0 && this.setStage("off", Ms), this.draw(Math.max(0, as))
      }
      closable(ss) {
        return "intro" === this.stage && ss - this.stageAt >= 1e3
      }
      setStage(ss, Ms) {
        this.stage = ss, this.stageAt = Ms, this.drawClosable(!1)
      }
      startIntro(ss, Ms) {
        const qs = this.introCount();
        zs.h.setItem(Aq, qs + 1), this.introUntil = ss + (qs < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ss), this.stageAt = ss - 300 * Ms
      }
      fadeOut(ss, Ms) {
        this.outFrom = Math.max(0, Ms), this.setStage("out", ss)
      }
      introCount() {
        var ss;
        return null !== (ss = zs.h.getItem(Aq)) && void 0 !== ss ? ss : 0
      }
      snowAlpha(ss) {
        var Ms, qs, Ps, as;
        (null === (Ms = this.fade) || void 0 === Ms || !Ms.isConnected) && ss - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ss, this.fade = document.querySelector(`[${Lq.c}]`));
        const Ys = null === (qs = this.fade) || void 0 === qs ? void 0 : qs.style;
        if (!Ys || "none" === Ys.display) return 0;
        const bs = null !== (Ps = null === (as = Ys.backgroundColor.match(/\d+/g)) || void 0 === as ? void 0 : as.slice(0, 3).map(Number)) && void 0 !== Ps ? Ps : [];
        return 3 === bs.length && bs.every((ss => ss >= 200)) && Number(Ys.opacity) || 0
      }
      draw(ss) {
        const Ms = Math.round(100 * ss) / 100;
        this.element && Ms !== this.drawn && (this.drawn = Ms, this.element.style.opacity = String(Ms), this.element.style.display = Ms > 0 ? "flex" : "none")
      }
      drawClosable(ss) {
        this.element && ss !== this.drawnClosable && (this.drawnClosable = ss, this.element.classList.toggle("Closable", ss))
      }
    }
    const Rq = (0, as.memo)((function(ss) {
        let {
          controller: Ms
        } = ss;
        const {
          t: qs
        } = (0, Xs.H)(), {
          isTouchScreen: Ps
        } = (0, vs.p)(["isTouchScreen"]), Ys = (0, Fs.B)();
        return (0, as.useEffect)((() => {
          const ss = () => {
            Ms.close()
          };
          return window.addEventListener("pointerdown", ss, !0), () => {
            window.removeEventListener("pointerdown", ss, !0)
          }
        }), [Ms]), (0, ys.jsx)("div", {
          ref: Ms.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, ys.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, ys.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, ys.jsx)(Ns.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), qs("secretSantaHud:titleName")]
            }), (0, ys.jsx)(lq, {}), !Ys && (0, ys.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, ys.jsx)(Ns.c, {
                name: Ps ? "hand-back-point-up" : "computer-mouse"
              }), qs(Ps ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      yq = "SecretSantaMode";

    function Cq(ss) {
      document.body.classList.toggle("SecretSantaPodium", ss)
    }
    const eq = function(ss, Ms, qs, Ps) {
      let {
        localPlayerId: bs
      } = Ps;
      const gs = new fs((() => {
          var ss;
          null === (ss = ds) || void 0 === ss || ss.wrapStarted()
        })),
        vs = new fq,
        Fs = [0, 0, 0];
      let zs = null,
        Xs = null,
        ds = null,
        os = null,
        Bs = null,
        Os = null,
        is = null,
        Ds = null;
      const ts = ss => {
          zs && null !== ss && ss !== bs && !Ds && (Ds = {
            target: ss,
            at: performance.now(),
            first: null
          })
        },
        Gs = (ss, Ms) => {
          Ds = null, gs.pressGift(ss.at, Ms)
        },
        Zs = (ss, Ms, qs) => {
          const Ps = [0, 0, 0];
          qs && ss.readDrawnPosition(Ms.target, Ps) ? Ms.first ? Gs(Ms, function(ss, Ms, qs, Ps) {
            const as = qs[0] - ss[0],
              Ys = qs[1] - ss[1],
              bs = qs[2] - ss[2],
              gs = Math.hypot(as, Ys, bs);
            return 0 === gs || Ps <= 0 ? {
              distance: gs,
              awaySpeed: 0
            } : {
              distance: gs,
              awaySpeed: (as * (qs[0] - Ms[0]) + Ys * (qs[1] - Ms[1]) + bs * (qs[2] - Ms[2])) / gs / Ps
            }
          }(qs, Ms.first.pos, Ps, (performance.now() - Ms.first.at) / 1e3)) : Ms.first = {
            pos: Ps,
            at: performance.now()
          } : Gs(Ms, null)
        };
      return {
        onCreate: ss => {
          zs = ss, document.body.classList.add(yq), ds = new pq(ss, bs), os = new kq.b(ss, xq.h), Bs = new Hq(ss), Os = new Iq(ss);
          const Ms = new aM(ss, (Ms => {
            const qs = {
              santaGiveTarget: Ms
            };
            ss.sendMessageToServer("secretSantaGive", qs), ts(Ms)
          }));
          is = Ms, Xs = (0, Ys.L)((0, as.createElement)(as.Fragment, null, (0, as.createElement)(VM, {
            controller: gs
          }), (0, as.createElement)(rs, {
            controller: gs,
            aim: Ms
          }), (0, as.createElement)(es, {
            controller: gs
          }), (0, as.createElement)(Rq, {
            controller: vs
          })))
        },
        onClose: () => {
          var ss, Ms, qs, Ps, as;
          document.body.classList.remove(yq), Cq(!1), null === (ss = Xs) || void 0 === ss || ss(), Xs = null, gs.dispose(), null === (Ms = ds) || void 0 === Ms || Ms.dispose(), ds = null, null === (qs = os) || void 0 === qs || qs.dispose(), os = null, Bs = null, null === (Ps = Os) || void 0 === Ps || Ps.dispose(), Os = null, null === (as = is) || void 0 === as || as.dispose(), is = null, zs = null
        },
        onPlayerAltAction: (ss, Ms, qs, Ps, as, Ys) => {
          ts(Ys)
        },
        onPlayerAttackEntity: (ss, Ms) => {
          ts(Ms)
        },
        onAfterRender: (ss, Ms) => {
          var qs, Ps, as, Ys, Xs;
          const Os = null !== (qs = zs) && void 0 !== qs && qs.readDrawnPosition(bs, Fs) ? Fs : null;
          Ds && zs && Zs(zs, Ds, Os), null === (Ps = is) || void 0 === Ps || Ps.frame(Ms, Os, gs.getView().naughtyEndsAt > performance.now()), gs.frame(Ms.cameraHeading, Os), null === (as = ds) || void 0 === as || as.frame(Ms), null === (Ys = os) || void 0 === Ys || Ys.onAfterRender(Ms.cameraPosition), null === (Xs = Bs) || void 0 === Xs || Xs.frame(Os), vs.frame(gs.getView().shown)
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          var qs;
          if ("secretSantaHint" === ss) gs.receiveHint(Ms), null === (qs = ds) || void 0 === qs || qs.receiveHint(Ms);
          else if ("secretSantaStatus" === ss) {
            var Ps;
            gs.receiveStatus(Ms), null === (Ps = ds) || void 0 === Ps || Ps.receiveStatus(Ms)
          } else if ("secretSantaWrap" === ss) {
            Ds && Gs(Ds, null);
            const {
              santaWrapMs: ss,
              santaWrapDone: qs
            } = Ms;
            gs.receiveWrap(ss, qs)
          } else if ("secretSantaMarket" === ss) {
            var as;
            null === (as = ds) || void 0 === as || as.reset(), gs.receiveMarket(Ms)
          } else if ("secretSantaBells" === ss) {
            var Ys;
            const {
              santaBellsLevel: ss
            } = Ms;
            gs.receiveBells(ss), null === (Ys = ds) || void 0 === Ys || Ys.setBells(ss)
          } else if ("secretSantaFx" === ss) {
            var bs;
            const ss = Ms;
            "toTunnel" === ss.santaFxKind && gs.snowBlink(), null === (bs = ds) || void 0 === bs || bs.receiveFx(ss)
          } else if ("secretSantaTip" === ss) gs.tips.BX(Ms.santaTipMoment);
          else if ("secretSantaFlyover" === ss) {
            var Fs, Xs;
            if (null === (Fs = Bs) || void 0 === Fs || Fs.BX(Ms), vs.receiveFlyover(Ms.santaFlyoverWaitMs), vs.isFirstMatches()) null === (Xs = zs) || void 0 === Xs || Xs.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ss) {
            const {
              santaPodiumShown: ss
            } = Ms;
            var os;
            if (Cq(ss), !ss) null === (os = Os) || void 0 === os || os.resend()
          }
        }
      }
    }
  },
  41991: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    const Ps = 1400,
      as = .45;

    function Ys(ss) {
      return ss < Ps ? Math.pow(Ps / ss, as) : 1
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);