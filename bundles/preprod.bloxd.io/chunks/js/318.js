export const id = 318;
export const ids = [318];
export const modules = {
  44112: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => xh
    });
    const Lt = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Rt = ht(64),
      At = ht(3981),
      bt = ht(1330),
      Ut = ht.n(bt),
      Gt = ht(22),
      et = ht(1702),
      kt = ht(39),
      mt = ht(1418),
      Tt = ht(40550),
      Ot = ht(1760),
      rt = ht(26);
    var ft = ht(42756),
      Kt = ht(42748);
    const it = 2 * Math.PI * 17;

    function qt(tt, pt, ht) {
      const {
        santaMarketMinX: Lt,
        santaMarketMinZ: Rt,
        santaMarketSize: At
      } = tt;
      return (0, Kt.b)(pt, ht, {
        mapMinX: Lt,
        mapMaxX: Lt + At,
        mapMinZ: Rt,
        mapMaxZ: Rt + At
      })
    }

    function ot(tt) {
      const pt = 100 / 3;
      return [tt % 3 * pt, Math.floor(tt / 3) * pt]
    }

    function It(tt, pt, ht) {
      return function(tt, pt, ht, Lt, Rt) {
        const At = ht / 3,
          bt = tt => Math.min(2, Math.max(0, Math.floor(tt / At)));
        return 3 * bt(Rt - pt) + 2 - bt(Lt - tt)
      }(tt.santaMarketMinX, tt.santaMarketMinZ, tt.santaMarketSize, pt, ht)
    }
    const Qt = "secretSantaDistrictEntered",
      Yt = "data-here";
    class Bt {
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
      update(tt, pt, ht, Lt, Rt) {
        const At = performance.now(),
          bt = 100 / tt.santaMarketSize,
          Ut = 4 + .008 * Math.min(1e3, At - this.lastAt),
          Gt = Math.hypot(pt - this.lastLeft, ht - this.lastTop) > Ut * bt;
        this.lastLeft = pt, this.lastTop = ht, this.lastAt = At;
        const et = Gt ? -1 : this.here,
          kt = function(tt, pt, ht, Lt, Rt) {
            if (tt >= 0) {
              const pt = 100 / 3,
                [At, bt] = ot(tt);
              if (ht >= At - Rt && ht <= At + pt + Rt && Lt >= bt - Rt && Lt <= bt + pt + Rt) return tt
            }
            return pt
          }(et, Lt, pt, ht, 1.5 * bt);
        if (kt !== this.here) {
          var mt, Tt;
          this.here = kt;
          const pt = tt.santaMarketDistricts[kt];
          et >= 0 && At - (null !== (mt = this.bannerAt[kt]) && void 0 !== mt ? mt : -1 / 0) >= 8e3 ? (this.bannerAt[kt] = At, this.bannerSeq++, this.setBanner({
            key: pt,
            seq: this.bannerSeq,
            at: At
          })) : (null === (Tt = this.getBanner()) || void 0 === Tt ? void 0 : Tt.key) !== pt && this.setBanner(null)
        }
        var Ot, rt;
        this.here !== this.drawnHere && (null === (Ot = this.drawnCell) || void 0 === Ot || Ot.removeAttribute(Yt), this.drawnCell = Rt.querySelector(`[data-district="${this.here}"]`), null === (rt = this.drawnCell) || void 0 === rt || rt.setAttribute(Yt, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(tt) {
        null === tt && null === this.banner || (this.banner = tt, rt.m.bm(Qt, tt))
      }
    }
    const Dt = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      Mt = ["blend", "clues", "bells", "tree", "coal"],
      Ct = "secretSantaGiftedTipNext";
    const jt = "secretSantaTipChanged";
    class lt {
      constructor() {
        this.shown = null, this.count = 0, this.gR = null, this.hideTimer = null
      }
      dm(tt) {
        this.clearTimers(), this.gR = setTimeout((() => {
          var pt;
          this.gR = null;
          const {
            tip: ht,
            next: Lt
          } = function(tt, pt) {
            if ("caught" === tt || "coaled" === tt) return {
              tip: tt,
              next: pt
            };
            const ht = pt % Mt.length;
            return {
              tip: Mt[ht],
              next: ht + 1
            }
          }(tt, null !== (pt = kt.g.getItem(Ct)) && void 0 !== pt ? pt : 0);
          "gifted" === tt && kt.g.setItem(Ct, Lt), this.showNow(ht)
        }), 700)
      }
      show(tt) {
        this.clearTimers(), this.showNow(tt)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(tt) {
        this.set({
          tip: tt,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(tt) {
        tt !== this.shown && (this.shown = tt, rt.m.bm(jt, tt))
      }
      clearTimers() {
        this.gR && (clearTimeout(this.gR), this.gR = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Xt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = tt, this.minSpanMs = pt, this.element = null, this.animation = null
      }
      bind(tt, pt, ht) {
        this.element = tt, this.run(pt, ht)
      }
      run(tt) {
        var pt;
        let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (pt = this.animation) || void 0 === pt || pt.cancel(), this.animation = null, !this.element || null === tt) return;
        const Lt = Math.max(1, ht, this.minSpanMs),
          Rt = Lt - ht,
          At = tt => Math.max(0, Math.min(1, tt / Lt));
        this.animation = this.element.animate([this.at(At(Math.max(0, tt) + Rt)), this.at(At(Rt))], {
          duration: Math.max(1, tt),
          fill: "forwards"
        })
      }
    }

    function st() {
      return new Xt((tt => ({
        opacity: .5 + .5 * tt
      })), 5e3)
    }
    class dt {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(tt, pt, ht) {
        var Lt, Rt;
        this.forgetOldRoundTrips(tt);
        const At = tt - this.lastPressAt;
        if (this.lastPressAt = tt, At < this.quietMs() || this.awaitingTimedOut(tt) || "idle" !== this.state || ht || tt < this.cooldownUntil || null === pt) return 0;
        const bt = Math.max(0, pt.awaySpeed) * ((null !== (Lt = this.averageRoundTrip) && void 0 !== Lt ? Lt : 300) / 1e3);
        return pt.LO + bt > 5 ? 0 : (this.state = "predicted", this.predictedAt = tt, 500 + (null !== (Rt = this.averageRoundTrip) && void 0 !== Rt ? Rt : 0))
      }
      dm(tt, pt, ht) {
        const Lt = pt > 0 || !ht,
          Rt = "predicted" === this.state;
        return ht && (this.cooldownUntil = tt + 1e3), Lt && Rt ? this.learnRoundTrip(tt, tt - this.predictedAt) : Lt && this.awaitingTimedOut(tt) && (this.timedOutPressAt = null), pt > 0 ? (this.state = "confirmed", Rt ? null : {
          kind: "start",
          ms: pt
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: ht
        })
      }
      expired(tt) {
        var pt;
        return !("predicted" !== this.state || tt - this.predictedAt < 1200 + (null !== (pt = this.averageRoundTrip) && void 0 !== pt ? pt : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(tt, tt - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var tt;
        const pt = this.recentRoundTrips.reduce(((tt, pt) => {
          let {
            ms: ht
          } = pt;
          return Math.max(tt, ht)
        }), null !== (tt = this.averageRoundTrip) && void 0 !== tt ? tt : 0);
        return Math.max(300, pt > 0 ? 1.5 * pt + 300 : 1e3)
      }
      awaitingTimedOut(tt) {
        return null !== this.timedOutPressAt && tt - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(tt) {
        for (; this.recentRoundTrips.length > 0 && tt - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(tt, pt) {
        const ht = Math.min(2e3, Math.max(0, pt));
        this.averageRoundTrip = null === this.averageRoundTrip ? ht : this.averageRoundTrip + .3 * (ht - this.averageRoundTrip), this.recentRoundTrips.push({
          at: tt,
          ms: ht
        })
      }
    }
    const Wt = "secretSantaHudChanged",
      ut = "SecretSantaHudShown",
      Pt = "SecretSantaMatchOrFinish",
      gt = "SecretSantaNaughtyLock",
      Ft = ["Wrapping", "Naughty", "Cancelled"],
      nt = {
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
    class vt {
      constructor(tt) {
        this.onWrapStart = tt, this.view = nt, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Xt((tt => ({
          strokeDashoffset: 1 - tt
        }))), this.targetGlow = st(), this.circleFade = st(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new dt, this.district = new Bt, this.tips = new lt, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = tt => {
          this.map = tt, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = tt => {
          this.arrow = tt, this.drawnArrow = ""
        }, this.bindCountdown = tt => {
          this.countdown.bind(tt, this.hintMsLeft())
        }, this.bindTargetGlow = tt => {
          this.targetGlow.bind(tt, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = tt => {
          this.circleFade.bind(tt, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = tt => {
          var pt;
          this.stopRing(), this.ring = tt, this.ringFill = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SecretSantaRingFill")) && void 0 !== pt ? pt : null;
          const ht = this.view.naughtyEndsAt - performance.now();
          tt && ht > 0 && this.runRing("Naughty", ht)
        }, this.bindFlash = tt => {
          var pt;
          null === (pt = this.flashAnimation) || void 0 === pt || pt.cancel(), this.flashAnimation = null, this.flash = tt
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(tt) {
        this.district.reset(), this.tips.clear(), this.bm({
          ...this.view,
          market: tt,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(tt) {
        tt !== this.view.bells && this.bm({
          ...this.view,
          bells: tt
        })
      }
      receiveHint(tt) {
        const pt = this.view.hint,
          ht = Zt(this.view.nextHintAt, performance.now() + tt.santaHintNextInMs, 1e3),
          Lt = ht > this.view.nextHintAt,
          Rt = !pt || pt.santaHintContract !== tt.santaHintContract || pt.santaHintDistrict !== tt.santaHintDistrict || pt.santaHintCircleX !== tt.santaHintCircleX || pt.santaHintCircleZ !== tt.santaHintCircleZ,
          At = "hunting" === tt.santaHintState && (Lt || Rt) ? this.view.pulse + 1 : this.view.pulse;
        At !== this.view.pulse && (this.targetFreshAt = performance.now()), this.bm({
          ...this.view,
          hint: tt,
          nextHintAt: ht,
          pulse: At
        }), this.restartCountdown()
      }
      receiveStatus(tt) {
        var pt, ht;
        const Lt = performance.now(),
          Rt = Zt(this.view.endsAt, Lt + tt.santaStatusMsLeft),
          At = tt.santaStatusNaughtyMs > 0 ? Zt(this.view.naughtyEndsAt, Lt + tt.santaStatusNaughtyMs) : 0,
          bt = 0 !== At && 0 === this.view.naughtyEndsAt,
          Ut = null !== (pt = tt.santaStatusTreeLitInMs) && void 0 !== pt ? pt : null,
          Gt = null === Ut ? 0 : Zt(this.view.treeLitAt, Lt + Ut),
          et = !0 === tt.santaStatusRush,
          kt = et && 0 === this.view.rushBannerAt ? Lt : this.view.rushBannerAt;
        this.bm({
          ...this.view,
          status: tt,
          endsAt: Rt,
          naughtyEndsAt: At,
          treeLitAt: Gt,
          rush: et,
          rushBannerAt: kt,
          shown: tt.santaStatusMsLeft > 0
        }), this.scheduleEnd(Rt - Lt), bt ? this.runRing("Naughty", tt.santaStatusNaughtyMs) : 0 === At && null !== (ht = this.ring) && void 0 !== ht && ht.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(tt, pt) {
        if (!this.view.shown) return;
        const ht = this.wrap.press(tt, pt, this.view.naughtyEndsAt > tt);
        ht > 0 && this.startWrapRing(Math.max(1, ht - (performance.now() - tt)))
      }
      receiveWrap(tt, pt) {
        const ht = this.wrap.dm(performance.now(), tt, pt);
        "start" === (null === ht || void 0 === ht ? void 0 : ht.kind) ? this.startWrapRing(ht.ms): "end" === (null === ht || void 0 === ht ? void 0 : ht.kind) && this.endWrapRing(ht.done)
      }
      snowBlink() {
        var tt, pt, ht;
        null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel();
        this.flashAnimation = null !== (pt = null === (ht = this.flash) || void 0 === ht ? void 0 : ht.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== pt ? pt : null
      }
      frame(tt, pt) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: ht,
          hint: Lt
        } = this.view;
        if (!this.view.shown || !ht || !pt || !this.arrow || !this.map) return;
        const [Rt, At] = qt(ht, pt[0], pt[2]), bt = Math.min(100, Math.max(0, Rt)), Ut = Math.min(100, Math.max(0, At)), Gt = Math.min(95, Math.max(5, bt)), et = Math.min(95, Math.max(5, Ut)), kt = Math.round(180 * function(tt) {
          return tt - ft.g
        }(tt) / Math.PI), mt = `${Gt.toFixed(1)}% ${et.toFixed(1)}% ${kt}`;
        mt !== this.drawnArrow && (this.drawnArrow = mt, this.arrow.style.left = `${Gt.toFixed(1)}%`, this.arrow.style.top = `${et.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${kt}deg)`), this.district.update(ht, bt, Ut, It(ht, pt[0], pt[2]), this.map);
        const Tt = "hunting" === (null === Lt || void 0 === Lt ? void 0 : Lt.santaHintState) ? Lt : null,
          Ot = null !== Tt && function(tt, pt) {
            let [ht, , Lt] = pt;
            const {
              santaHintCircleX: Rt,
              santaHintCircleZ: At,
              santaHintCircleR: bt
            } = tt;
            return null !== Rt && null !== At && bt > 0 && Math.hypot(ht - Rt, Lt - At) <= bt
          }(Tt, pt);
        Ot !== this.drawnInCircle && (this.drawnInCircle = Ot, this.map.toggleAttribute("data-in-circle", Ot))
      }
      dispose() {
        var tt;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Pt), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (tt = this.flashAnimation) || void 0 === tt || tt.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(ut, gt), this.view = nt
      }
      bm(tt) {
        this.view = tt, document.body.classList.toggle(ut, tt.shown), document.body.classList.toggle(gt, tt.shown && 0 !== tt.naughtyEndsAt), tt.shown && (this.clearFinishEnd(), document.body.classList.add(Pt)), rt.m.bm(Wt, tt, !0)
      }
      scheduleEnd(tt) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.bm({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Pt)
          }), 13e3)
        }), tt)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var tt;
        return "hunting" === (null === (tt = this.view.hint) || void 0 === tt ? void 0 : tt.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const tt = this.hintMsLeft();
        this.countdown.run(tt), this.targetGlow.run(tt, this.targetFadeMs()), this.circleFade.run(tt, this.targetFadeMs())
      }
      runRing(tt, pt) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(tt);
        const [ht, Lt] = "Wrapping" === tt ? [it, 0] : [0, it], Rt = [{
          strokeDashoffset: ht
        }, {
          strokeDashoffset: Lt
        }], At = this.ringFill.animate(Rt, {
          duration: pt,
          fill: "forwards"
        });
        this.ringAnimation = At, "Naughty" === tt && (At.onfinish = () => {
          this.ringAnimation === At && this.stopRing()
        })
      }
      startWrapRing(tt) {
        this.runRing("Wrapping", tt), this.onWrapStart()
      }
      endWrapRing(tt) {
        const pt = this.ring;
        if (null === pt || void 0 === pt || !pt.classList.contains("Wrapping")) return;
        var ht, Lt;
        tt ? null === (ht = this.ringAnimation) || void 0 === ht || ht.finish() : null === (Lt = this.ringAnimation) || void 0 === Lt || Lt.pause();
        pt.classList.toggle("Cancelled", !tt);
        const Rt = pt.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: tt ? 1.6 : .8
        }], {
          duration: tt ? 350 : 300,
          easing: tt ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Rt, Rt.onfinish = () => {
          this.ringEndAnimation === Rt && this.stopRing()
        }
      }
      stopRing() {
        var tt, pt, ht;
        null === (tt = this.ringAnimation) || void 0 === tt || tt.cancel(), null === (pt = this.ringEndAnimation) || void 0 === pt || pt.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (ht = this.ring) || void 0 === ht || ht.classList.remove(...Ft)
      }
    }

    function Zt(tt, pt) {
      return 0 === tt || pt - tt > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? pt : Math.min(tt, pt)
    }
    var yt = ht(1504);
    const Nt = "secretSantaControlsShown",
      wt = (0, Rt.memo)((function(tt) {
        let {
          controller: pt
        } = tt;
        const {
          isTouchScreen: ht
        } = (0, Gt.l)(["isTouchScreen"]), Lt = (0, et.v)(), {
          t: At
        } = (0, mt.A)(), bt = (0, Ot.i)(Wt, pt.getView()).shown, rt = (0, Tt.l)(), [ft] = (0, Rt.useState)((() => {
          var tt;
          return null !== (tt = kt.g.getItem(Nt)) && void 0 !== tt ? tt : 0
        })), [Kt, it] = (0, Rt.useState)(ft >= 2), [qt, ot] = (0, Rt.useState)(!1), It = (0, Rt.useRef)(!1), Qt = ht && !Lt, Yt = !Kt && qt && bt && !Qt;
        return (0, Rt.useEffect)((() => {
          if (!bt || qt || Kt) return;
          const tt = setTimeout((() => {
            ot(!0)
          }), 16500);
          return () => {
            clearTimeout(tt)
          }
        }), [bt, qt, Kt]), (0, Rt.useEffect)((() => {
          !Yt || rt || It.current || (It.current = !0, kt.g.setItem(Nt, ft + 1))
        }), [Yt, rt, ft]), (0, Rt.useEffect)((() => {
          !Kt && qt && bt && Qt && (pt.tips.show("give"), kt.g.setItem(Nt, ft + 1), it(!0))
        }), [Kt, qt, bt, Qt, pt, ft]), (0, Tt.n)(Yt ? "secretSanta" : null, rt, (() => {
          it(!0)
        })), Yt ? (0, yt.jsxs)("div", {
          className: Ut()("ControlsTutorialDiv", {
            Covered: rt
          }),
          children: [(0, yt.jsx)(Tt.j, {}), (0, yt.jsx)(Tt.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, yt.jsx)(Tt.e, {
            header: At("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Lt && (0, yt.jsx)(Tt.e, {
            header: At("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var xt = ht(77),
      Ht = ht(1679),
      Vt = ht(40765),
      ct = ht(5789);

    function zt() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Et = (0, Rt.memo)((function(tt) {
      let {
        controller: pt,
        aim: ht
      } = tt;
      const Lt = (0, Ot.i)(Wt, pt.getView()).shown,
        {
          clientEscMenuOptions: At
        } = (0, Gt.l)(["clientEscMenuOptions"]),
        bt = At.touchActionButtons ? Vt.g.Context : Vt.g.Primary,
        [Ut, et] = (0, Rt.useState)(zt);
      return (0, Ot.e)(ct.c, (() => {
        et(zt())
      })), Lt && null !== Ut && void 0 !== Ut && Ut.isConnected ? (0, xt.createPortal)((0, yt.jsx)(St, {
        aim: ht,
        slot: bt
      }, bt), Ut) : null
    }));

    function St(tt) {
      let {
        aim: pt,
        slot: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)();
      return (0, yt.jsx)(Vt.e, {
        ref: pt.bindKey,
        slot: ht,
        className: "SecretSantaGiveKey",
        label: Lt("secretSantaHud:giveKey"),
        ...(0, Vt.l)((tt => {
          tt && pt.press()
        })),
        children: (0, yt.jsx)(Ht.e, {
          name: "gift"
        })
      })
    }
    var Jt = ht(864);

    function tp(tt, pt, ht) {
      const Lt = ht[0] - tt[0],
        Rt = ht[2] - tt[2],
        At = Math.hypot(pt[0], pt[2]);
      let bt = tt[1];
      const Ut = At > 0 ? (Lt * pt[0] + Rt * pt[2]) / At : 0;
      Ut > 0 && (bt += pt[1] / At * Ut), bt = Math.max(ht[1], Math.min(ht[1] + 1.8, bt));
      const Gt = [Lt, bt - tt[1], Rt],
        et = Math.hypot(Gt[0], Gt[1], Gt[2]),
        kt = Math.hypot(pt[0], pt[1], pt[2]);
      if (0 === et || 0 === kt) return 0;
      const mt = (Gt[0] * pt[0] + Gt[1] * pt[1] + Gt[2] * pt[2]) / (et * kt);
      return 180 * Math.acos(Math.max(-1, Math.min(1, mt))) / Math.PI
    }
    const pp = [1, .82, .3],
      hp = Jt.e.Di * Jt.e.playerEyeToHeightRatio;
    class Lp {
      constructor(tt, pt) {
        this.api = tt, this.give = pt, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = tt => {
          this.key = tt, this.shownCheckedAt = -1 / 0, tt || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(tt, pt, ht) {
        this.refreshShown();
        const Lt = this.shown && pt && !ht ? this.BO(tt, pt) : null;
        this.setPicked(Lt), null !== Lt && this.drawRing(Lt)
      }
      press() {
        const tt = performance.now();
        null === this.picked || tt - this.lastSentAt < 300 || (this.lastSentAt = tt, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const tt = performance.now();
        if (tt - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = tt;
          const pt = this.key;
          this.setShown(null !== pt && null !== pt.offsetParent && "visible" === getComputedStyle(pt).visibility)
        }
      }
      setShown(tt) {
        tt !== this.shown && (this.shown = tt, document.body.classList.toggle("SecretSantaGiveKeyOn", tt))
      }
      BO(tt, pt) {
        const {
          api: ht,
          drawn: Lt,
          eye: Rt
        } = this;
        return Rt[0] = pt[0], Rt[1] = pt[1] + hp, Rt[2] = pt[2], this.candidates.length = 0, ht.forEachEntity((At => {
            if (ht.isLocalPlayer(At) || !ht.isEntityInteractable(At) || !ht.isEntityDrawn(At) || !ht.readDrawnPosition(At, Lt)) return;
            const bt = Math.hypot(Lt[0] - pt[0], Lt[1] - pt[1], Lt[2] - pt[2]);
            if (bt > 5 || tp(Rt, tt.cameraDirection, Lt) > 90) return;
            const Ut = this.feet[this.candidates.length] ??= [0, 0, 0];
            Ut[0] = Lt[0], Ut[1] = Lt[1], Ut[2] = Lt[2], this.candidates.push({
              id: At,
              feet: Ut,
              LO: bt
            })
          })),
          function(tt, pt, ht, Lt) {
            var Rt, At;
            let bt = null,
              Ut = 1 / 0;
            for (const Gt of ht) {
              const ht = tp(tt, pt, Gt.feet);
              ht > 20 || (ht < Ut || ht === Ut && null !== bt && Gt.LO < bt.LO) && Lt(Gt) && (bt = Gt, Ut = ht)
            }
            return null !== (Rt = null === (At = bt) || void 0 === At ? void 0 : At.id) && void 0 !== Rt ? Rt : null
          }(tt.cameraPosition, tt.cameraDirection, this.candidates, (tt => this.canSee(Rt, tt.feet)))
      }
      canSee(tt, pt) {
        const {
          api: ht
        } = this, Lt = pt[0] - tt[0], Rt = pt[1] + 1.2 - tt[1], At = pt[2] - tt[2], bt = Math.ceil(Math.hypot(Lt, Rt, At) / .25);
        for (let Ut = 1; Ut < bt; Ut++) {
          const pt = Ut / bt;
          if (ht.isSolidToPlayerBlockId(ht.getBlockId(Math.floor(tt[0] + Lt * pt), Math.floor(tt[1] + Rt * pt), Math.floor(tt[2] + At * pt)))) return !1
        }
        return !0
      }
      setPicked(tt) {
        var pt, ht;
        tt !== this.picked && (this.picked = tt, null === (pt = this.key) || void 0 === pt || null === (ht = pt.firstElementChild) || void 0 === ht || ht.classList.toggle("Lit", null !== tt), null === tt && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(tt) {
        const {
          anchor: pt
        } = this;
        if (!this.api.readDrawnPosition(tt, pt)) return;
        pt[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const tt = [],
            pt = [];
          for (let ht = 0; ht < 40; ht++) {
            const Lt = ht / 40 * Math.PI * 2,
              [Rt, At] = [Math.cos(Lt), Math.sin(Lt)];
            tt.push(.48 * Rt, 0, .48 * At, .66 * Rt, 0, .66 * At);
            const [bt, Ut] = [2 * ht, 2 * ht + 1], [Gt, et] = [(ht + 1) % 40 * 2, (ht + 1) % 40 * 2 + 1];
            pt.push(bt, Ut, et, bt, et, Gt, bt, et, Ut, bt, Gt, et)
          }
          return {
            positions: tt,
            indices: pt
          }
        }(), {
          rgb: pp,
          alpha: .9
        }, pt));
        const ht = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = ht, this.ringScale[2] = ht, this.api.setGameMesh(this.ring, {
          anchor: pt,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Rp = ht(40774),
      Ap = ht(37614),
      bp = ht(1339),
      Up = ht(40803);
    const Gp = (0, Rt.memo)((function(tt) {
      let {
        controller: pt,
        naughtyEndsAt: ht
      } = tt;
      return (0, yt.jsxs)("div", {
        ref: pt.bindRing,
        className: "SecretSantaRing",
        children: [(0, yt.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, yt.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, yt.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: it,
              strokeDashoffset: it
            }
          })]
        }), ht > 0 && (0, yt.jsx)(ep, {
          endsAt: ht
        })]
      })
    }));

    function ep(tt) {
      let {
        endsAt: pt
      } = tt;
      const {
        t: ht
      } = (0, mt.A)(), Lt = (0, Up.l)(pt);
      return Lt <= 0 ? null : (0, yt.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, yt.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, yt.jsx)(Ht.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", ht("secretSantaHud:naughty")]
        }), (0, yt.jsx)("span", {
          children: ht("secretSantaHud:naughtyWait", {
            seconds: Lt
          })
        })]
      })
    }
    const kp = "user-magnifying-glass",
      mp = "eyes",
      Tp = "tree-christmas",
      Op = {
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

    function rp(tt) {
      return tt && Op[tt] || "snowflake"
    }
    const fp = "SecretSantaDistrictBanner",
      Kp = {
        animationDuration: "2200ms"
      },
      ip = (0, Rt.memo)((function(tt) {
        let {
          controller: pt
        } = tt;
        const {
          t: ht
        } = (0, mt.A)(), Lt = (0, Ot.i)(Qt, pt.district.getBanner());
        return Lt ? (0, yt.jsxs)("div", {
          className: Ut()(fp, `District-${Lt.key}`),
          style: Kp,
          children: [(0, yt.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, yt.jsx)(Ht.e, {
              name: rp(Lt.key)
            })
          }), ht(`secretSantaHud:district_${Lt.key}`)]
        }, Lt.seq) : null
      }));
    var qp = ht(2444),
      op = ht(1472);
    const Ip = "\x01",
      Qp = "\x02";

    function Yp(tt) {
      let {
        scarf: pt,
        className: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)();
      return (0, yt.jsxs)("span", {
        className: Ut()("SecretSantaScarf", `Scarf-${pt}`, ht),
        children: [(0, yt.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Lt(`secretSantaHud:scarfName_${pt}`)]
      })
    }
    const Bp = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function Dp(tt) {
      let {
        hat: pt,
        className: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)();
      return (0, yt.jsxs)("span", {
        className: Ut()("SecretSantaHat", `Hat-${pt}`, ht),
        children: [(0, yt.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Bp[pt],
          alt: "",
          draggable: !1
        }), Lt(`secretSantaHud:hatName_${pt}`)]
      })
    }

    function Mp(tt) {
      let {
        scarf: pt,
        hat: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)();
      return (0, yt.jsx)(yt.Fragment, {
        children: Cp(Lt("secretSantaHud:lookName", {
          scarf: Ip,
          hat: Qp
        }), (0, yt.jsx)(Yp, {
          scarf: pt
        }), (0, yt.jsx)(Dp, {
          hat: ht
        }))
      })
    }

    function Cp(tt) {
      for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
      const At = [];
      return tt.split(Ip).forEach(((tt, pt) => {
        pt > 0 && At.push(ht[0]), tt.split(Qp).forEach(((tt, pt) => {
          pt > 0 && At.push(ht[1]), At.push(tt)
        }))
      })), At.map(((tt, pt) => (0, yt.jsx)(Rt.Fragment, {
        children: tt
      }, pt)))
    }
    const jp = {
        circle: {
          icon: kp,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: kp,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Tp,
          text: "secretSantaHud:targetLit"
        }
      },
      lp = (0, Rt.memo)((function(tt) {
        var pt, ht, Lt;
        let {
          controller: At,
          market: bt,
          hint: Gt,
          nextHintAt: et,
          pulse: kt,
          rush: Tt
        } = tt;
        const {
          t: Ot
        } = (0, mt.A)(), rt = (0, qp.i)("hiddenPlayerNames"), ft = null !== (pt = null === Gt || void 0 === Gt ? void 0 : Gt.santaHintState) && void 0 !== pt ? pt : "none", Kt = null !== (ht = null === Gt || void 0 === Gt ? void 0 : Gt.santaHintTargetName) && void 0 !== ht ? ht : null, it = null !== Kt && (0, yt.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, op.g)(Kt, rt)
        }), qt = "hunting" === ft && null !== Gt, ot = qt && !0 === Gt.santaHintTreeLit, It = function(tt, pt) {
          const [ht, Lt] = (0, Rt.useState)(null);
          pt && (null === ht || void 0 === ht ? void 0 : ht.contract) !== tt && Lt({
            contract: tt,
            until: performance.now() + 1e4
          });
          const At = (null === ht || void 0 === ht ? void 0 : ht.contract) === tt ? ht.until : 0,
            bt = (0, Up.l)(At);
          0 !== At && 0 === bt && Lt({
            contract: tt,
            until: 0
          });
          return pt && bt > 0
        }(null !== (Lt = null === Gt || void 0 === Gt ? void 0 : Gt.santaHintContract) && void 0 !== Lt ? Lt : 0, qt && Gt.santaHintCircleR > 0 && !ot && !Tt), Qt = qt && !0 === Gt.santaHintCatchUp;
        let Yt, Bt = `${ft}-${null!==Kt&&void 0!==Kt?Kt:""}`;
        if (Gt && "none" !== ft && it)
          if ("lost" === ft) Yt = (0, yt.jsxs)(yt.Fragment, {
            children: [(0, yt.jsx)(Ht.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", Cp(Ot("secretSantaHud:lostLine", {
              name: Ip
            }), it)]
          });
          else if (null !== Gt.santaHintScarf) {
          var Dt, Mt;
          Bt += `-scarf-${Gt.santaHintScarf}-${null!==(Dt=Gt.santaHintHat)&&void 0!==Dt?Dt:""}`, Yt = Cp(Ot("secretSantaHud:lookingFor", {
            name: Ip,
            clue: Qp
          }), it, (0, yt.jsx)(sp, {
            scarf: Gt.santaHintScarf,
            hat: null !== (Mt = Gt.santaHintHat) && void 0 !== Mt ? Mt : null
          }))
        } else {
          const tt = null === bt || void 0 === bt ? void 0 : bt.santaMarketDistricts[Gt.santaHintDistrict];
          Bt += `-district-${null!==tt&&void 0!==tt?tt:"?"}`, Yt = Cp(Ot("secretSantaHud:findIn", {
            name: Ip,
            district: Qp
          }), it, (0, yt.jsxs)("span", {
            className: Ut()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== tt && `District-${tt}`),
            children: [(0, yt.jsx)(Ht.e, {
              name: rp(tt)
            }), " ", void 0 !== tt ? Ot(`secretSantaHud:district_${tt}`) : "?"]
          }))
        } else Yt = Ot("secretSantaHud:finding");
        const [Ct, jt] = (0, Rt.useState)({
          key: Bt,
          pulse: kt
        });
        Ct.key !== Bt && jt({
          key: Bt,
          pulse: kt
        });
        const lt = Ct.key === Bt && kt !== Ct.pulse;
        return (0, yt.jsxs)("div", {
          className: Ut()("SecretSantaTarget", `State-${ft}`),
          children: [Yt, "hunting" === ft && (0, yt.jsxs)(yt.Fragment, {
            children: [(0, yt.jsx)(Xp, {
              controller: At,
              nextHintAt: et,
              note: ot ? "lit" : It ? Qt ? "catchUp" : "circle" : null
            }), lt && (0, yt.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, kt)]
          })]
        }, Bt)
      }));

    function Xp(tt) {
      let {
        controller: pt,
        nextHintAt: ht,
        note: Lt
      } = tt;
      const {
        t: At
      } = (0, mt.A)(), bt = (0, Up.l)(ht), [Ut, Gt] = (0, Rt.useState)(null), [et, kt] = (0, Rt.useState)(null);
      (0, Rt.useLayoutEffect)((() => {
        if (!Ut) return;
        const tt = () => {
          const tt = Ut.offsetWidth,
            pt = Ut.offsetHeight;
          kt((ht => ht && ht.width === tt && ht.height === pt ? ht : {
            width: tt,
            height: pt
          }))
        };
        tt();
        const pt = new ResizeObserver(tt);
        return pt.observe(Ut), () => {
          pt.disconnect()
        }
      }), [Ut]);
      return (0, yt.jsxs)(yt.Fragment, {
        children: [(0, yt.jsx)("div", {
          ref: Gt,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: et && et.width > 8 && et.height > 8 && (0, yt.jsx)("svg", {
            viewBox: `0 0 ${et.width} ${et.height}`,
            children: (0, yt.jsx)("path", {
              ref: pt.bindCountdown,
              d: `M${et.width/2} 2H${et.width-2}V${et.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Lt ? (0, yt.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, yt.jsx)(Ht.e, {
            name: "arrows-rotate"
          }), " ", At("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, bt)
          })]
        }) : (0, yt.jsx)(dp, {
          kind: Lt
        }, Lt)]
      })
    }

    function sp(tt) {
      let {
        scarf: pt,
        hat: ht
      } = tt;
      return (0, yt.jsxs)(yt.Fragment, {
        children: [(0, yt.jsx)(Yp, {
          scarf: pt,
          className: "SecretSantaClueChip"
        }), null !== ht && (0, yt.jsxs)(yt.Fragment, {
          children: [(0, yt.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, yt.jsx)(Dp, {
            hat: ht,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function dp(tt) {
      let {
        kind: pt
      } = tt;
      const {
        t: ht
      } = (0, mt.A)(), {
        icon: Lt,
        text: Rt
      } = jp[pt];
      return (0, yt.jsxs)("div", {
        className: Ut()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${pt}`),
        children: [(0, yt.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, yt.jsx)(Ht.e, {
            name: Lt
          })
        }), " ", ht(Rt)]
      })
    }
    const Wp = "SecretSantaTip",
      Pp = (0, Rt.memo)((function(tt) {
        let {
          controller: pt
        } = tt;
        const {
          t: ht
        } = (0, mt.A)(), Lt = (0, Ot.i)(jt, pt.tips.getShown());
        return Lt ? (0, yt.jsxs)("div", {
          className: Wp,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, yt.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, yt.jsx)(Ht.e, {
              name: Dt[Lt.tip]
            })
          }), (0, yt.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, yt.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, yt.jsx)(Ht.e, {
                name: "lightbulb"
              }), " ", ht("secretSantaHud:tipTitle")]
            }), (0, yt.jsx)("span", {
              className: "SecretSantaTipLine",
              children: ht(`secretSantaHud:tip_${Lt.tip}`)
            })]
          })]
        }, Lt.id) : null
      })),
      gp = "SecretSantaRushBanner",
      Fp = {
        animationDuration: "4500ms"
      },
      np = (0, Rt.memo)((function(tt) {
        let {
          shownAt: pt
        } = tt;
        const {
          t: ht
        } = (0, mt.A)(), Lt = (0, Up.l)(0 === pt ? 0 : pt + 4500);
        return 0 === pt || 0 === Lt ? null : (0, yt.jsxs)("div", {
          className: gp,
          style: Fp,
          children: [(0, yt.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, yt.jsx)(Ht.e, {
              name: "bells"
            })
          }), (0, yt.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, yt.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: ht("secretSantaHud:rushTitle")
            }), (0, yt.jsx)("span", {
              className: "SecretSantaRushLine",
              children: ht("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function vp(tt) {
      let {
        litAt: pt,
        hunters: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)(), Rt = (0, Up.l)(pt);
      return (0, yt.jsxs)("span", {
        className: Ut()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Rt <= 0
        }),
        children: [(0, yt.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, yt.jsx)(Ht.e, {
            name: Tp
          })
        }), " ", Rt > 0 ? Lt("secretSantaHud:treeLightsOn", {
          seconds: Rt
        }) : Lt(ht > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Zp(tt) {
      let {
        on: pt
      } = tt;
      return (0, yt.jsx)("span", {
        className: Ut()("SecretSantaTreeLightString", {
          On: pt
        }),
        "aria-hidden": "true"
      })
    }
    const yp = (0, Rt.memo)((function(tt) {
      var pt, ht;
      let {
        controller: Rt,
        market: At,
        hint: bt,
        pulse: Gt,
        treeLightsOn: et,
        santaDistricts: kt
      } = tt;
      const {
        t: Tt
      } = (0, mt.A)(), Ot = null !== (pt = null === bt || void 0 === bt ? void 0 : bt.santaHintState) && void 0 !== pt ? pt : "none", rt = "hunting" === Ot && bt ? bt.santaHintDistrict : -1, ft = null !== (ht = null === At || void 0 === At ? void 0 : At.santaMarketDistricts) && void 0 !== ht ? ht : Lt, Kt = "hunting" === Ot && At && bt ? function(tt, pt) {
        const {
          santaHintCircleX: ht,
          santaHintCircleZ: Lt,
          santaHintCircleR: Rt,
          santaHintContract: At
        } = pt;
        if (null === ht || null === Lt || Rt <= 0) return null;
        const [bt, Ut] = qt(tt, ht, Lt), Gt = 200 * Rt / tt.santaMarketSize, et = wp(bt), kt = Math.sqrt(Math.max(0, (Gt / 2) ** 2 - (et - bt) ** 2)), mt = wp(Ut - kt >= 9 ? Ut - kt : Ut + kt);
        return {
          left: bt,
          top: Ut,
          size: Gt,
          contract: At,
          badgeLeft: et,
          badgeTop: mt
        }
      }(At, bt) : null;
      return (0, yt.jsxs)("div", {
        ref: Rt.bindMap,
        className: Ut()("SecretSantaMinimap", `State-${Ot}`, {
          WithCircle: null !== Kt
        }),
        children: [(0, yt.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, yt.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: ft.map(((tt, pt) => (0, yt.jsxs)("div", {
            className: Ut()("SecretSantaDistrict", `District-${tt}`, {
              Target: pt === rt
            }),
            "data-district": pt,
            children: [(0, yt.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, yt.jsx)(Ht.e, {
                name: rp(tt)
              })
            }), (0, yt.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Tt(`secretSantaHud:district_${tt}`)
            }), "greatTree" === tt && (0, yt.jsx)(Zp, {
              on: et
            })]
          }, tt)))
        }), rt >= 0 && (0, yt.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Np(rt),
          children: [(0, yt.jsx)("div", {
            ref: Rt.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, yt.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Gt)]
        }), kt.map((tt => (0, yt.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Np(tt),
          "aria-label": Tt("secretSantaHud:santaArea"),
          children: (0, yt.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, yt.jsx)(Ht.e, {
              name: mp
            })
          })
        }, tt))), Kt && (0, yt.jsxs)("div", {
          ref: Rt.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, yt.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Kt.left}%`,
              top: `${Kt.top}%`,
              width: `${Kt.size}%`,
              height: `${Kt.size}%`
            }
          }, Kt.contract), (0, yt.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Kt.badgeLeft}%`,
              top: `${Kt.badgeTop}%`
            },
            children: (0, yt.jsx)(Ht.e, {
              name: kp
            })
          }, `badge-${Kt.contract}`)]
        }), (0, yt.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, yt.jsx)("div", {
            ref: Rt.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, yt.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, yt.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, yt.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, yt.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Ot && (0, yt.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, yt.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, yt.jsx)(Ht.e, {
              name: "snowflake"
            })
          }), (0, yt.jsx)("span", {
            className: "SmallTextBold",
            children: Tt("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Np(tt) {
      const [pt, ht] = ot(tt);
      return {
        left: `${pt}%`,
        top: `${ht}%`
      }
    }

    function wp(tt) {
      return Math.min(91, Math.max(9, tt))
    }

    function xp(tt) {
      let {
        bells: pt
      } = tt;
      return (0, yt.jsx)("div", {
        className: Ut()("SecretSantaFrost", `Bells-${pt}`),
        "aria-hidden": "true",
        children: (0, yt.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Hp(tt) {
      let {
        bells: pt
      } = tt;
      const {
        t: ht
      } = (0, mt.A)();
      return (0, yt.jsxs)("span", {
        className: Ut()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${pt}`),
        children: [(0, yt.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, yt.jsx)(Ht.e, {
            name: "bell"
          })
        }), " ", ht(2 === pt ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const Vp = [],
      cp = [fp, gp, Wp];

    function zp(tt) {
      var pt, ht;
      let {
        controller: Lt
      } = tt;
      const Rt = (0, Ot.i)(Wt, Lt.getView());
      return (0, yt.jsxs)(yt.Fragment, {
        children: [Rt.shown && (0, yt.jsx)(xp, {
          bells: Rt.bells
        }), (0, yt.jsx)("div", {
          ref: Lt.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, yt.jsx)(Gp, {
          controller: Lt,
          naughtyEndsAt: Rt.naughtyEndsAt
        }), Rt.shown && (0, yt.jsxs)(yt.Fragment, {
          children: [(0, yt.jsx)(ph, {
            controller: Lt,
            status: Rt.status,
            endsAt: Rt.endsAt,
            bells: Rt.bells,
            treeLitAt: Rt.treeLitAt,
            rush: Rt.rush,
            rushBannerAt: Rt.rushBannerAt
          }), (0, yt.jsx)(ap, {
            controller: Lt,
            market: Rt.market,
            hint: Rt.hint,
            pulse: Rt.pulse,
            treeLightsOn: 0 !== Rt.treeLitAt,
            rush: Rt.rush,
            santaDistricts: null !== (pt = null === (ht = Rt.status) || void 0 === ht ? void 0 : ht.santaStatusSantaDistricts) && void 0 !== pt ? pt : Vp
          }), (0, yt.jsx)(Rp.i, {
            children: (0, yt.jsx)(lp, {
              controller: Lt,
              market: Rt.market,
              hint: Rt.hint,
              nextHintAt: Rt.nextHintAt,
              pulse: Rt.pulse,
              rush: Rt.rush
            })
          })]
        })]
      })
    }

    function ap(tt) {
      let {
        controller: pt,
        market: ht,
        hint: Lt,
        pulse: At,
        treeLightsOn: bt,
        rush: Gt,
        santaDistricts: et
      } = tt;
      const {
        t: kt
      } = (0, mt.A)(), [Tt, Ot] = (0, Rt.useState)(null);
      (0, ct.q)(Tt, Ep);
      const rt = Gt ? et : Vp;
      return (0, yt.jsx)("div", {
        ref: Ot,
        className: Ut()("SecretSantaMapPanel", {
          WithLegendRoom: Gt
        }),
        children: (0, yt.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, yt.jsx)(yp, {
            controller: pt,
            market: ht,
            hint: Lt,
            pulse: At,
            treeLightsOn: bt,
            santaDistricts: rt
          }), Gt && (0, yt.jsxs)("div", {
            className: Ut()("SecretSantaMapLegend", {
              Empty: 0 === rt.length
            }),
            children: [(0, yt.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, yt.jsx)(Ht.e, {
                name: mp
              })
            }), (0, yt.jsx)("span", {
              children: kt("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Ep(tt) {
      const pt = () => {
        const pt = tt.getBoundingClientRect();
        let ht = 0;
        for (const tt of th()) tt.left < pt.right && tt.right > pt.left && (ht = Math.max(ht, tt.bottom));
        const Lt = (0, ct.i)(pt.left, pt.right, ht);
        Sp(tt, "--ss-map-top", ht + 6), Sp(tt, "--ss-map-bottom", null === Lt ? null : (0, ct.g)(tt) - Lt + 6)
      };
      pt();
      const ht = Jp(pt);
      return {
        layout: pt,
        clear: () => {
          ht(), tt.style.removeProperty("--ss-map-top"), tt.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Sp(tt, pt, ht) {
      const Lt = null === ht ? "" : `${Math.ceil(ht)}px`;
      tt.style.getPropertyValue(pt) !== Lt && tt.style.setProperty(pt, Lt)
    }

    function Jp(tt) {
      const pt = document.querySelector(`.${Ap.i}`),
        ht = new ResizeObserver(tt);
      for (const At of [document.querySelector(`.${Ap.f}`), pt]) At && ht.observe(At);
      const Lt = new MutationObserver(tt),
        Rt = null === pt || void 0 === pt ? void 0 : pt.querySelector(".TopRightElementsRight");
      return Rt && Lt.observe(Rt, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        ht.disconnect(), Lt.disconnect()
      }
    }

    function th() {
      const tt = `.${Ap.i}`,
        pt = document.querySelectorAll(`.${Ap.f}, ${tt} .TopRightIcon:not(.TopRightTray *), ${tt} .CondensedSocialBarInner`);
      return Array.from(pt, (tt => tt.getBoundingClientRect())).filter((tt => tt.width > 0 && tt.height > 0))
    }
    const ph = (0, Rt.memo)((function(tt) {
      let {
        controller: pt,
        status: ht,
        endsAt: Lt,
        bells: At,
        treeLitAt: bt,
        rush: Ut,
        rushBannerAt: Gt
      } = tt;
      const {
        t: et
      } = (0, mt.A)(), [kt, Tt] = (0, Rt.useState)(null);
      return function(tt) {
        (0, Rt.useLayoutEffect)((() => {
          if (!tt) return;
          const pt = document.documentElement;
          let ht = 0,
            Lt = window.innerWidth;
          const Rt = () => {
              tt.style.removeProperty("top");
              const Lt = th(),
                Rt = Array.from(tt.children).filter((tt => tt instanceof HTMLElement && !cp.some((pt => tt.classList.contains(pt))))),
                At = tt.getBoundingClientRect(),
                bt = Rt.map((tt => {
                  const pt = At.left + tt.offsetLeft,
                    ht = At.top + tt.offsetTop;
                  return {
                    left: pt,
                    right: pt + tt.offsetWidth,
                    top: ht,
                    bottom: ht + tt.offsetHeight
                  }
                }));
              let Ut = 0;
              for (let tt = 0; tt < Lt.length; tt++) {
                let tt = Ut;
                for (const pt of bt)
                  for (const ht of Lt) {
                    pt.left < ht.right + Ap.c && pt.right > ht.left - Ap.c && pt.top + Ut < ht.bottom + 4 && pt.bottom + Ut > ht.top && (tt = Math.max(tt, Math.ceil(ht.bottom + 4 - pt.top)))
                  }
                if (tt === Ut) break;
                Ut = tt
              }
              Ut > 0 && (tt.style.top = `${tt.getBoundingClientRect().top+Ut}px`);
              const Gt = Math.max(0, ...bt.map((tt => tt.bottom - At.top)));
              (0, bp.q)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (ht = Math.max(ht, Math.ceil(tt.getBoundingClientRect().top + Gt)), pt.style.setProperty("--ss-top-bar-bottom", `${ht}px`))
            },
            At = () => {
              window.innerWidth !== Lt && (Lt = window.innerWidth, ht = 0), Rt()
            };
          Rt();
          const bt = new ResizeObserver(Rt);
          bt.observe(tt);
          const Ut = Jp(Rt),
            Gt = new MutationObserver((tt => {
              tt.some((tt => {
                const pt = tt.target instanceof Element ? tt.target : tt.target.parentElement;
                return !(null !== pt && void 0 !== pt && pt.closest(".SecretSantaClock"))
              })) && Rt()
            }));
          Gt.observe(tt, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const et = new MutationObserver((tt => {
              tt.some((tt => tt.target instanceof Element && tt.target.classList.contains("Chat"))) && Rt()
            })),
            kt = document.querySelector(".TopLeftElements");
          return kt && et.observe(kt, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", At), () => {
            bt.disconnect(), Ut(), Gt.disconnect(), et.disconnect(), window.removeEventListener("resize", At), pt.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [tt])
      }(kt), (0, yt.jsxs)("div", {
        ref: Tt,
        className: "SecretSantaTop",
        children: [(0, yt.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, yt.jsx)(hh, {
            endsAt: Lt,
            rush: Ut
          }), ht && (0, yt.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, yt.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, yt.jsx)(Ht.e, {
                name: "star"
              }), " ", ht.santaStatusPoints]
            }, ht.santaStatusPoints), (0, yt.jsx)("span", {
              className: "SecretSantaRank",
              children: et("secretSantaHud:rank", {
                rank: ht.santaStatusRank,
                players: ht.santaStatusPlayers
              })
            })]
          })]
        }), ht && (0, yt.jsx)(Lh, {
          status: ht,
          bells: At,
          treeLitAt: bt
        }), (0, yt.jsx)(ip, {
          controller: pt
        }), (0, yt.jsx)(np, {
          shownAt: Gt
        }), (0, yt.jsx)(Pp, {
          controller: pt
        })]
      })
    }));

    function hh(tt) {
      let {
        endsAt: pt,
        rush: ht
      } = tt;
      const Lt = (0, Up.l)(pt);
      return 0 === pt ? (0, yt.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, yt.jsxs)("span", {
        className: Ut()("SecretSantaClock", {
          Rush: ht,
          Urgent: Lt <= 30
        }),
        children: [(0, yt.jsx)(Ht.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, yt.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Up.e)(Lt)
        }, ht ? Lt : void 0)]
      })
    }
    const Lh = (0, Rt.memo)((function(tt) {
      let {
        status: pt,
        bells: ht,
        treeLitAt: Lt
      } = tt;
      const {
        t: Rt
      } = (0, mt.A)(), At = Math.min(2, Math.max(0, pt.santaStatusHunters)), bt = pt.santaStatusScarf, Ut = (0, yt.jsx)(Mp, {
        scarf: bt,
        hat: pt.santaStatusHat
      });
      let Gt = (0, yt.jsx)("span", {
        children: Cp(Rt("secretSantaHud:youWearLook", {
          look: Ip
        }), Ut)
      });
      if (pt.santaStatusKnown) {
        const tt = pt.santaStatusHatKnown ? Cp(Rt("secretSantaHud:spottedLook", {
          look: Ip
        }), Ut) : Cp(Rt("secretSantaHud:spottedScarf", {
          scarf: Ip
        }), (0, yt.jsx)(Yp, {
          scarf: bt
        }));
        Gt = (0, yt.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, yt.jsx)(Ht.e, {
            name: "eye"
          }), " ", tt]
        })
      }
      let et = null;
      return 0 !== Lt ? et = (0, yt.jsx)(vp, {
        litAt: Lt,
        hunters: At
      }) : 0 !== ht ? et = (0, yt.jsx)(Hp, {
        bells: ht
      }) : At > 0 && (et = (0, yt.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, yt.jsx)(Ht.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Rt(1 === At ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, yt.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [et, Gt]
      }, At)
    }));
    var Rh = ht(3658);
    const Ah = [226, 36, 52],
      bh = [246, 250, 255],
      Uh = [168, 214, 255],
      Gh = [24, 24, 28],
      eh = [44, 44, 50],
      kh = [112, 112, 122],
      mh = [255, 112, 36];

    function Th(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [tt[0], tt[1], tt[2], ht],
        maxColor: [pt[0], pt[1], pt[2], ht]
      }, {
        timeFraction: 1,
        minColor: [tt[0], tt[1], tt[2], 0],
        maxColor: [pt[0], pt[1], pt[2], 0]
      }]
    }

    function Oh(tt, pt, ht) {
      let [Lt, Rt, At] = tt;
      return {
        pos1: [Lt - pt, Rt, At - pt],
        pos2: [Lt + pt, Rt + ht, At + pt]
      }
    }

    function rh(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ht = .45 * pt;
      return [{
        texture: "square_particle",
        ...Oh(tt, ht, 1.4 * pt),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * pt,
        maxSize: .34 * pt,
        manualEmitCount: Math.round(26 * pt),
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
        colorGradients: Th(eh, kh, .95),
        hideDist: 48,
        blendMode: Rh.h.Standard
      }, {
        texture: "square_particle",
        ...Oh(tt, .6 * ht, 1.2 * pt),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * pt),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Gh[0], Gh[1], Gh[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Gh[0], Gh[1], Gh[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Rh.h.Standard
      }, {
        texture: "glint",
        ...Oh(tt, .7 * ht, 1.2 * pt),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * pt),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Th(mh, Ah),
        hideDist: 48,
        blendMode: Rh.h.Add
      }]
    }

    function fh(tt, pt) {
      return {
        texture: "glint",
        ...Oh(tt, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: pt,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Th(bh, Uh),
        hideDist: 16,
        blendMode: Rh.h.Add
      }
    }
    var Kh = ht(97);
    const ih = "harp_pling",
      qh = "cloth1",
      oh = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Ih = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Qh = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Yh = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Bh = "keysJingle",
      Dh = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      Mh = [.6, 1.35],
      Ch = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function jh(tt, pt) {
      return 1 === pt ? tt : {
        ...tt,
        manualEmitCount: Math.max(1, Math.round(tt.manualEmitCount * pt))
      }
    }
    class lh {
      constructor(tt, pt) {
        this.api = tt, this.localPlayerId = pt, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Kh.isMobile)() ? .6 : 1, tt.preloadSounds([ih, Bh, qh])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(tt) {
        const pt = this.hint;
        this.hint = tt, "none" !== tt.santaHintState && (pt && pt.santaHintContract === tt.santaHintContract ? null === pt.santaHintScarf && null !== tt.santaHintScarf ? this.play(Ih) : null === pt.santaHintHat && null !== tt.santaHintHat && this.play(Qh) : this.play(oh))
      }
      receiveStatus(tt) {
        (tt.santaStatusKnown && !this.spotted || tt.santaStatusHatKnown && !this.hatSpotted) && this.play(Yh), this.spotted = tt.santaStatusKnown, this.hatSpotted = tt.santaStatusHatKnown;
        const pt = !0 === tt.santaStatusRush;
        if (pt !== this.rush) {
          if (this.rush = pt, pt) {
            const [tt, pt] = Mh;
            this.api.playSound(this.localPlayerId, Bh, tt, pt), this.play(Ch)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, qh, .5, 1.2)
      }
      setBells(tt) {
        this.bells = tt;
        const pt = Dh[tt],
          [ht, Lt] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((tt, Rt) => {
          var At;
          const [bt, Ut] = null !== (At = pt[Rt]) && void 0 !== At ? At : [0, 1], Gt = Math.min(1, bt * ht), et = Ut * Lt;
          var kt;
          (0 === Gt && tt.target > 0 && tt.sound && this.stopLater(tt), tt.target = Gt, Gt > 0 && et !== tt.rate) && (tt.rate = et, null === (kt = tt.sound) || void 0 === kt || kt.rate(et))
        }))
      }
      receiveFx(tt) {
        let {
          santaFxKind: pt,
          santaFxAt: ht
        } = tt;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === pt) ht && this.burst(rh(ht));
          else if ("toTunnel" === pt) this.later(300, (() => {
          const [tt, pt, ht] = this.ahead();
          this.burst([fh([tt, pt - 1, ht], 36)])
        }));
        else {
          const [tt, pt, ht] = this.ahead();
          this.burst(rh([tt, pt - .6, ht], .8))
        }
      }
      frame(tt) {
        const {
          cameraPosition: pt,
          cameraDirection: ht
        } = tt;
        this.camera[0] = pt[0], this.camera[1] = pt[1], this.camera[2] = pt[2], this.look[0] = ht[0], this.look[1] = ht[1], this.look[2] = ht[2];
        const Lt = performance.now(),
          Rt = Math.min(.1, (Lt - (this.lastFrameAt || Lt)) / 1e3);
        this.lastFrameAt = Lt;
        for (const bt of this.layers) {
          if (0 === bt.volume && 0 === bt.target && !bt.sound) continue;
          bt.target > 0 && !bt.sound && (bt.sound = this.api.playSound(this.localPlayerId, Bh, 0, bt.rate, void 0, !0));
          const tt = (bt.target > bt.volume ? 3 : 1.2) * Rt;
          var At;
          if (bt.volume = bt.target > bt.volume ? Math.min(bt.target, bt.volume + tt) : Math.max(bt.target, bt.volume - tt), bt.volume <= 0 && 0 === bt.target) this.silence(bt);
          else null === (At = bt.sound) || void 0 === At || At.setRelativeVolume(bt.volume)
        }
      }
      dispose() {
        for (const tt of this.timers) window.clearTimeout(tt);
        this.timers.clear();
        for (const tt of this.layers) tt.target = 0, this.silence(tt)
      }
      silence(tt) {
        var pt;
        null === (pt = tt.sound) || void 0 === pt || pt.stop(), tt.sound = null, tt.volume = 0
      }
      stopLater(tt) {
        const pt = tt.sound,
          ht = window.setTimeout((() => {
            this.timers.delete(ht), tt.sound === pt && 0 === tt.target && this.silence(tt)
          }), tt.volume / 1.2 * 1e3 + 150);
        this.timers.add(ht)
      }
      ahead() {
        const [tt, pt, ht] = this.camera, [Lt, Rt, At] = this.look;
        return [tt + 1.8 * Lt, pt + 1.8 * Rt - .35, ht + 1.8 * At]
      }
      later(tt, pt) {
        const ht = window.setTimeout((() => {
          this.timers.delete(ht), pt()
        }), tt);
        this.timers.add(ht)
      }
      play(tt) {
        for (const [pt, ht, Lt] of tt) 0 === pt ? this.api.playSound(this.localPlayerId, ih, ht, Lt) : this.later(pt, (() => {
          this.api.playSound(this.localPlayerId, ih, ht, Lt)
        }))
      }
      burst(tt) {
        for (const pt of tt) this.api.playParticleEffect(jh(pt, this.particleShare))
      }
    }
    class Xh {
      constructor(tt) {
        this.api = tt, this.wait = null
      }
      dm(tt) {
        const pt = performance.now();
        this.wait = {
          min: tt.santaFlyoverMin,
          max: tt.santaFlyoverMax,
          start: tt.santaFlyoverStart,
          until: pt + tt.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: pt
        }
      }
      frame(tt) {
        const pt = this.wait;
        if (!pt) return;
        const ht = performance.now(),
          Lt = ht - pt.lastFrameAt;
        pt.lastFrameAt = ht, ht > pt.until ? this.wait = null : null !== pt.loadedAt ? (pt.settledFrames = Lt <= 60 ? pt.settledFrames + 1 : 0, pt.settledFrames >= 6 && ht - pt.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : tt && this.isLoaded(pt, tt) && (pt.loadedAt = ht)
      }
      isLoaded(tt, pt) {
        let {
          min: ht,
          max: Lt,
          start: Rt
        } = tt;
        if (pt[0] < ht[0] || pt[0] > Lt[0] || pt[2] < ht[2] || pt[2] > Lt[2]) return !1;
        const At = Jt.e.Bm,
          bt = tt => tt.map((tt => Math.floor(tt / At))),
          Ut = [bt(pt), bt(Rt)],
          [Gt, et] = [bt(ht), bt(Lt)];
        for (let kt = Gt[0]; kt <= et[0]; kt++)
          for (let tt = Gt[1]; tt <= et[1]; tt++)
            for (let pt = Gt[2]; pt <= et[2]; pt++) {
              if (Ut.some((ht => {
                  let [Lt, Rt, At] = ht;
                  return (kt - Lt) ** 2 + (tt - Rt) ** 2 + (pt - At) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(kt * At, tt * At, pt * At)) return !1
            }
        return !0
      }
    }
    var sh = ht(43191),
      dh = ht(1526);
    class Wh {
      constructor(tt) {
        this.api = tt, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Km()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Km()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Km()
      }
      resend() {
        this.sent = null, this.Km()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Km() {
        var tt, pt, ht;
        const Lt = (0, dh.O)().gameRender(),
          Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.backing) && void 0 !== tt ? tt : null === Lt || void 0 === Lt ? void 0 : Lt.canvas,
          At = null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.width) && void 0 !== pt ? pt : 0,
          bt = null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.height) && void 0 !== ht ? ht : 0;
        if (At <= 0 || bt <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Ut = window.innerWidth / window.innerHeight,
          Gt = (0, sh.h)(At, bt),
          et = this.sent;
        if (et && Math.abs(Ut / et.aspect - 1) < .02 && Math.abs(Gt / et.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Ut,
          tagScale: Gt
        };
        const kt = {
          santaViewAspect: Ut,
          santaTagScale: Gt
        };
        this.api.sendMessageToServer("secretSantaView", kt)
      }
    }
    var uh = ht(43968),
      Ph = ht(43974),
      gh = ht(40628);
    const Fh = [{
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
      nh = (0, Rt.memo)((function() {
        const {
          t: tt
        } = (0, mt.A)();
        return (0, yt.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Fh.map((pt => {
            let {
              icon: ht,
              title: Lt,
              line: Rt,
              points: At
            } = pt;
            return (0, yt.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, yt.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, yt.jsx)(Ht.e, {
                  name: ht
                })
              }), (0, yt.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, yt.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: tt(Lt)
                }), (0, yt.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: tt(Rt, {
                    points: At
                  })
                })]
              })]
            }, Lt)
          })), (0, yt.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, yt.jsx)(Ht.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, yt.jsx)("span", {
              children: tt("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      vh = "secretSantaIntroShown";
    class Zh {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = tt => {
          this.element = tt, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(tt) {
        this.armedUntil = performance.now() + tt + 3e3
      }
      close() {
        const tt = performance.now();
        this.closable(tt) && this.fadeOut(tt, 1)
      }
      frame(tt) {
        const pt = performance.now(),
          ht = this.snowAlpha(pt);
        if ("off" === this.stage) {
          if (!(ht >= 1 && (!tt || pt < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", pt)
        }
        const Lt = Math.min(1, (pt - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (ht >= 1) return void this.draw(Lt);
          if (!(pt < this.armedUntil)) return ht > 0 ? void this.draw(Lt * ht) : (this.setStage("off", pt), void this.draw(0));
          this.armedUntil = 0, this.startIntro(pt, Lt)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(pt)), this.snowCleared ||= ht <= 0, !(pt >= this.introUntil || this.snowCleared && ht > 0)) return void this.draw(Lt);
          this.fadeOut(pt, this.drawn)
        }
        const Rt = this.outFrom * (1 - (pt - this.stageAt) / 200);
        Rt <= 0 && this.setStage("off", pt), this.draw(Math.max(0, Rt))
      }
      closable(tt) {
        return "intro" === this.stage && tt - this.stageAt >= 1e3
      }
      setStage(tt, pt) {
        this.stage = tt, this.stageAt = pt, this.drawClosable(!1)
      }
      startIntro(tt, pt) {
        const ht = this.introCount();
        kt.g.setItem(vh, ht + 1), this.introUntil = tt + (ht < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", tt), this.stageAt = tt - 300 * pt
      }
      fadeOut(tt, pt) {
        this.outFrom = Math.max(0, pt), this.setStage("out", tt)
      }
      introCount() {
        var tt;
        return null !== (tt = kt.g.getItem(vh)) && void 0 !== tt ? tt : 0
      }
      snowAlpha(tt) {
        var pt, ht, Lt, Rt;
        (null === (pt = this.fade) || void 0 === pt || !pt.isConnected) && tt - this.fadeLookedAt >= 250 && (this.fadeLookedAt = tt, this.fade = document.querySelector(`[${gh.c}]`));
        const At = null === (ht = this.fade) || void 0 === ht ? void 0 : ht.style;
        if (!At || "none" === At.display) return 0;
        const bt = null !== (Lt = null === (Rt = At.backgroundColor.match(/\d+/g)) || void 0 === Rt ? void 0 : Rt.slice(0, 3).map(Number)) && void 0 !== Lt ? Lt : [];
        return 3 === bt.length && bt.every((tt => tt >= 200)) && Number(At.opacity) || 0
      }
      draw(tt) {
        const pt = Math.round(100 * tt) / 100;
        this.element && pt !== this.drawn && (this.drawn = pt, this.element.style.opacity = String(pt), this.element.style.display = pt > 0 ? "flex" : "none")
      }
      drawClosable(tt) {
        this.element && tt !== this.drawnClosable && (this.drawnClosable = tt, this.element.classList.toggle("Closable", tt))
      }
    }
    const yh = (0, Rt.memo)((function(tt) {
        let {
          controller: pt
        } = tt;
        const {
          t: ht
        } = (0, mt.A)(), {
          isTouchScreen: Lt
        } = (0, Gt.l)(["isTouchScreen"]), At = (0, et.v)();
        return (0, Rt.useEffect)((() => {
          const tt = () => {
            pt.close()
          };
          return window.addEventListener("pointerdown", tt, !0), () => {
            window.removeEventListener("pointerdown", tt, !0)
          }
        }), [pt]), (0, yt.jsx)("div", {
          ref: pt.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, yt.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, yt.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, yt.jsx)(Ht.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), ht("secretSantaHud:titleName")]
            }), (0, yt.jsx)(nh, {}), !At && (0, yt.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, yt.jsx)(Ht.e, {
                name: Lt ? "hand-back-point-up" : "computer-mouse"
              }), ht(Lt ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Nh = "SecretSantaMode";

    function wh(tt) {
      document.body.classList.toggle("SecretSantaPodium", tt)
    }
    const xh = function(tt, pt, ht, Lt) {
      let {
        localPlayerId: bt
      } = Lt;
      const Ut = new vt((() => {
          var tt;
          null === (tt = Tt) || void 0 === tt || tt.wrapStarted()
        })),
        Gt = new Zh,
        et = [0, 0, 0];
      let kt = null,
        mt = null,
        Tt = null,
        Ot = null,
        rt = null,
        ft = null,
        Kt = null,
        it = null;
      const qt = tt => {
          kt && null !== tt && tt !== bt && !it && (it = {
            target: tt,
            at: performance.now(),
            first: null
          })
        },
        ot = (tt, pt) => {
          it = null, Ut.pressGift(tt.at, pt)
        },
        It = (tt, pt, ht) => {
          const Lt = [0, 0, 0];
          ht && tt.readDrawnPosition(pt.target, Lt) ? pt.first ? ot(pt, function(tt, pt, ht, Lt) {
            const Rt = ht[0] - tt[0],
              At = ht[1] - tt[1],
              bt = ht[2] - tt[2],
              Ut = Math.hypot(Rt, At, bt);
            return 0 === Ut || Lt <= 0 ? {
              LO: Ut,
              awaySpeed: 0
            } : {
              LO: Ut,
              awaySpeed: (Rt * (ht[0] - pt[0]) + At * (ht[1] - pt[1]) + bt * (ht[2] - pt[2])) / Ut / Lt
            }
          }(ht, pt.first.pos, Lt, (performance.now() - pt.first.at) / 1e3)) : pt.first = {
            pos: Lt,
            at: performance.now()
          } : ot(pt, null)
        };
      return {
        onCreate: tt => {
          kt = tt, document.body.classList.add(Nh), Tt = new lh(tt, bt), Ot = new uh.b(tt, Ph.h), rt = new Xh(tt), ft = new Wh(tt);
          const pt = new Lp(tt, (pt => {
            const ht = {
              santaGiveTarget: pt
            };
            tt.sendMessageToServer("secretSantaGive", ht), qt(pt)
          }));
          Kt = pt, mt = (0, At.L)((0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(zp, {
            controller: Ut
          }), (0, Rt.createElement)(Et, {
            controller: Ut,
            aim: pt
          }), (0, Rt.createElement)(wt, {
            controller: Ut
          }), (0, Rt.createElement)(yh, {
            controller: Gt
          })))
        },
        onClose: () => {
          var tt, pt, ht, Lt, Rt;
          document.body.classList.remove(Nh), wh(!1), null === (tt = mt) || void 0 === tt || tt(), mt = null, Ut.dispose(), null === (pt = Tt) || void 0 === pt || pt.dispose(), Tt = null, null === (ht = Ot) || void 0 === ht || ht.dispose(), Ot = null, rt = null, null === (Lt = ft) || void 0 === Lt || Lt.dispose(), ft = null, null === (Rt = Kt) || void 0 === Rt || Rt.dispose(), Kt = null, kt = null
        },
        onPlayerAltAction: (tt, pt, ht, Lt, Rt, At) => {
          qt(At)
        },
        onPlayerAttackEntity: (tt, pt) => {
          qt(pt)
        },
        onAfterRender: (tt, pt) => {
          var ht, Lt, Rt, At, mt;
          const ft = null !== (ht = kt) && void 0 !== ht && ht.readDrawnPosition(bt, et) ? et : null;
          it && kt && It(kt, it, ft), null === (Lt = Kt) || void 0 === Lt || Lt.frame(pt, ft, Ut.getView().naughtyEndsAt > performance.now()), Ut.frame(pt.cameraHeading, ft), null === (Rt = Tt) || void 0 === Rt || Rt.frame(pt), null === (At = Ot) || void 0 === At || At.onAfterRender(pt.cameraPosition), null === (mt = rt) || void 0 === mt || mt.frame(ft), Gt.frame(Ut.getView().shown)
        },
        onReceivedMessageFromServer: (tt, pt) => {
          var ht;
          if ("secretSantaHint" === tt) Ut.receiveHint(pt), null === (ht = Tt) || void 0 === ht || ht.receiveHint(pt);
          else if ("secretSantaStatus" === tt) {
            var Lt;
            Ut.receiveStatus(pt), null === (Lt = Tt) || void 0 === Lt || Lt.receiveStatus(pt)
          } else if ("secretSantaWrap" === tt) {
            it && ot(it, null);
            const {
              santaWrapMs: tt,
              santaWrapDone: ht
            } = pt;
            Ut.receiveWrap(tt, ht)
          } else if ("secretSantaMarket" === tt) {
            var Rt;
            null === (Rt = Tt) || void 0 === Rt || Rt.reset(), Ut.receiveMarket(pt)
          } else if ("secretSantaBells" === tt) {
            var At;
            const {
              santaBellsLevel: tt
            } = pt;
            Ut.receiveBells(tt), null === (At = Tt) || void 0 === At || At.setBells(tt)
          } else if ("secretSantaFx" === tt) {
            var bt;
            const tt = pt;
            "toTunnel" === tt.santaFxKind && Ut.snowBlink(), null === (bt = Tt) || void 0 === bt || bt.receiveFx(tt)
          } else if ("secretSantaTip" === tt) Ut.tips.dm(pt.santaTipMoment);
          else if ("secretSantaFlyover" === tt) {
            var et, mt;
            if (null === (et = rt) || void 0 === et || et.dm(pt), Gt.receiveFlyover(pt.santaFlyoverWaitMs), Gt.isFirstMatches()) null === (mt = kt) || void 0 === mt || mt.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === tt) {
            const {
              santaPodiumShown: tt
            } = pt;
            var Ot;
            if (wh(tt), !tt) null === (Ot = ft) || void 0 === Ot || Ot.resend()
          }
        }
      }
    }
  },
  43191: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      h: () => At
    });
    const Lt = 1400,
      Rt = .45;

    function At(tt, pt) {
      const ht = Math.max(tt, pt);
      return ht < Lt ? Math.pow(Lt / ht, Rt) : 1
    }
    const bt = .9;

    function Ut(tt, pt, ht, Lt, Rt, At) {
      if (!(Rt > 0 && Rt < At && pt > 0)) return tt;
      const Ut = 2 * ht * Lt * (Rt / At);
      return Ut > 0 ? Math.min(tt, bt * Ut / pt) : tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);