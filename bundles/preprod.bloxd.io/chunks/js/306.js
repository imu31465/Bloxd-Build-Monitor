export const id = 306;
export const ids = [306];
export const modules = {
  43051: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => kd
    });
    const fs = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Bs = xs(66),
      Gs = xs(3872),
      Ys = xs(1311),
      Xs = xs.n(Ys),
      rs = xs(16),
      Es = xs(1704),
      qs = xs(31),
      Ns = xs(1418),
      Ks = xs(39677),
      ws = xs(1765),
      Ls = xs(19);
    var Vs = xs(41816),
      Fs = xs(41809);
    const is = 2 * Math.PI * 17;

    function Os(ss, ds, xs) {
      const {
        santaMarketMinX: fs,
        santaMarketMinZ: Bs,
        santaMarketSize: Gs
      } = ss;
      return (0, Fs.b)(ds, xs, {
        mapMinX: fs,
        mapMaxX: fs + Gs,
        mapMinZ: Bs,
        mapMaxZ: Bs + Gs
      })
    }

    function ps(ss) {
      const ds = 100 / 3;
      return [ss % 3 * ds, Math.floor(ss / 3) * ds]
    }

    function us(ss, ds, xs) {
      return function(ss, ds, xs, fs, Bs) {
        const Gs = xs / 3,
          Ys = ss => Math.min(2, Math.max(0, Math.floor(ss / Gs)));
        return 3 * Ys(Bs - ds) + 2 - Ys(fs - ss)
      }(ss.santaMarketMinX, ss.santaMarketMinZ, ss.santaMarketSize, ds, xs)
    }
    const gs = "secretSantaDistrictEntered",
      es = "data-here";
    class Rs {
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
      update(ss, ds, xs, fs, Bs) {
        const Gs = performance.now(),
          Ys = 100 / ss.santaMarketSize,
          Xs = 4 + .008 * Math.min(1e3, Gs - this.lastAt),
          rs = Math.hypot(ds - this.lastLeft, xs - this.lastTop) > Xs * Ys;
        this.lastLeft = ds, this.lastTop = xs, this.lastAt = Gs;
        const Es = rs ? -1 : this.here,
          qs = function(ss, ds, xs, fs, Bs) {
            if (ss >= 0) {
              const ds = 100 / 3,
                [Gs, Ys] = ps(ss);
              if (xs >= Gs - Bs && xs <= Gs + ds + Bs && fs >= Ys - Bs && fs <= Ys + ds + Bs) return ss
            }
            return ds
          }(Es, fs, ds, xs, 1.5 * Ys);
        if (qs !== this.here) {
          var Ns, Ks;
          this.here = qs;
          const ds = ss.santaMarketDistricts[qs];
          Es >= 0 && Gs - (null !== (Ns = this.bannerAt[qs]) && void 0 !== Ns ? Ns : -1 / 0) >= 8e3 ? (this.bannerAt[qs] = Gs, this.bannerSeq++, this.setBanner({
            key: ds,
            seq: this.bannerSeq,
            at: Gs
          })) : (null === (Ks = this.getBanner()) || void 0 === Ks ? void 0 : Ks.key) !== ds && this.setBanner(null)
        }
        var ws, Ls;
        this.here !== this.drawnHere && (null === (ws = this.drawnCell) || void 0 === ws || ws.removeAttribute(es), this.drawnCell = Bs.querySelector(`[data-district="${this.here}"]`), null === (Ls = this.drawnCell) || void 0 === Ls || Ls.setAttribute(es, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ss) {
        null === ss && null === this.banner || (this.banner = ss, Ls.k.EE(gs, ss))
      }
    }
    const Ss = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      bs = ["blend", "clues", "bells", "tree", "coal"],
      Ws = "secretSantaGiftedTipNext";
    const cs = "secretSantaTipChanged";
    class Hs {
      constructor() {
        this.shown = null, this.count = 0, this.kf = null, this.hideTimer = null
      }
      ZE(ss) {
        this.clearTimers(), this.kf = setTimeout((() => {
          var ds;
          this.kf = null;
          const {
            tip: xs,
            next: fs
          } = function(ss, ds) {
            if ("caught" === ss || "coaled" === ss) return {
              tip: ss,
              next: ds
            };
            const xs = ds % bs.length;
            return {
              tip: bs[xs],
              next: xs + 1
            }
          }(ss, null !== (ds = qs.i.getItem(Ws)) && void 0 !== ds ? ds : 0);
          "gifted" === ss && qs.i.setItem(Ws, fs), this.showNow(xs)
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
        ss !== this.shown && (this.shown = ss, Ls.k.EE(cs, ss))
      }
      clearTimers() {
        this.kf && (clearTimeout(this.kf), this.kf = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class vs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ss, this.minSpanMs = ds, this.element = null, this.animation = null
      }
      bind(ss, ds, xs) {
        this.element = ss, this.run(ds, xs)
      }
      run(ss) {
        var ds;
        let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (ds = this.animation) || void 0 === ds || ds.cancel(), this.animation = null, !this.element || null === ss) return;
        const fs = Math.max(1, xs, this.minSpanMs),
          Bs = fs - xs,
          Gs = ss => Math.max(0, Math.min(1, ss / fs));
        this.animation = this.element.animate([this.at(Gs(Math.max(0, ss) + Bs)), this.at(Gs(Bs))], {
          duration: Math.max(1, ss),
          fill: "forwards"
        })
      }
    }

    function Us() {
      return new vs((ss => ({
        opacity: .5 + .5 * ss
      })), 5e3)
    }
    class Ts {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ss, ds, xs) {
        var fs, Bs;
        this.forgetOldRoundTrips(ss);
        const Gs = ss - this.lastPressAt;
        if (this.lastPressAt = ss, Gs < this.quietMs() || this.awaitingTimedOut(ss) || "idle" !== this.state || xs || ss < this.cooldownUntil || null === ds) return 0;
        const Ys = Math.max(0, ds.awaySpeed) * ((null !== (fs = this.averageRoundTrip) && void 0 !== fs ? fs : 300) / 1e3);
        return ds.distance + Ys > 5 ? 0 : (this.state = "predicted", this.predictedAt = ss, 500 + (null !== (Bs = this.averageRoundTrip) && void 0 !== Bs ? Bs : 0))
      }
      ZE(ss, ds, xs) {
        const fs = ds > 0 || !xs,
          Bs = "predicted" === this.state;
        return xs && (this.cooldownUntil = ss + 1e3), fs && Bs ? this.learnRoundTrip(ss, ss - this.predictedAt) : fs && this.awaitingTimedOut(ss) && (this.timedOutPressAt = null), ds > 0 ? (this.state = "confirmed", Bs ? null : {
          kind: "start",
          ms: ds
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: xs
        })
      }
      expired(ss) {
        var ds;
        return !("predicted" !== this.state || ss - this.predictedAt < 1200 + (null !== (ds = this.averageRoundTrip) && void 0 !== ds ? ds : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ss, ss - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ss;
        const ds = this.recentRoundTrips.reduce(((ss, ds) => {
          let {
            ms: xs
          } = ds;
          return Math.max(ss, xs)
        }), null !== (ss = this.averageRoundTrip) && void 0 !== ss ? ss : 0);
        return Math.max(300, ds > 0 ? 1.5 * ds + 300 : 1e3)
      }
      awaitingTimedOut(ss) {
        return null !== this.timedOutPressAt && ss - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ss) {
        for (; this.recentRoundTrips.length > 0 && ss - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ss, ds) {
        const xs = Math.min(2e3, Math.max(0, ds));
        this.averageRoundTrip = null === this.averageRoundTrip ? xs : this.averageRoundTrip + .3 * (xs - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ss,
          ms: xs
        })
      }
    }
    const ys = "secretSantaHudChanged",
      Zs = "SecretSantaHudShown",
      Cs = "SecretSantaMatchOrFinish",
      As = "SecretSantaNaughtyLock",
      zs = ["Wrapping", "Naughty", "Cancelled"],
      as = {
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
    class ls {
      constructor(ss) {
        this.onWrapStart = ss, this.view = as, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new vs((ss => ({
          strokeDashoffset: 1 - ss
        }))), this.targetGlow = Us(), this.circleFade = Us(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Ts, this.district = new Rs, this.tips = new Hs, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ss => {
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
          var ds;
          this.stopRing(), this.ring = ss, this.ringFill = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SecretSantaRingFill")) && void 0 !== ds ? ds : null;
          const xs = this.view.naughtyEndsAt - performance.now();
          ss && xs > 0 && this.runRing("Naughty", xs)
        }, this.bindFlash = ss => {
          var ds;
          null === (ds = this.flashAnimation) || void 0 === ds || ds.cancel(), this.flashAnimation = null, this.flash = ss
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ss) {
        this.district.reset(), this.tips.clear(), this.EE({
          ...this.view,
          market: ss,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ss) {
        ss !== this.view.bells && this.EE({
          ...this.view,
          bells: ss
        })
      }
      receiveHint(ss) {
        const ds = this.view.hint,
          xs = os(this.view.nextHintAt, performance.now() + ss.santaHintNextInMs, 1e3),
          fs = xs > this.view.nextHintAt,
          Bs = !ds || ds.santaHintContract !== ss.santaHintContract || ds.santaHintDistrict !== ss.santaHintDistrict || ds.santaHintCircleX !== ss.santaHintCircleX || ds.santaHintCircleZ !== ss.santaHintCircleZ,
          Gs = "hunting" === ss.santaHintState && (fs || Bs) ? this.view.pulse + 1 : this.view.pulse;
        Gs !== this.view.pulse && (this.targetFreshAt = performance.now()), this.EE({
          ...this.view,
          hint: ss,
          nextHintAt: xs,
          pulse: Gs
        }), this.restartCountdown()
      }
      receiveStatus(ss) {
        var ds, xs;
        const fs = performance.now(),
          Bs = os(this.view.endsAt, fs + ss.santaStatusMsLeft),
          Gs = ss.santaStatusNaughtyMs > 0 ? os(this.view.naughtyEndsAt, fs + ss.santaStatusNaughtyMs) : 0,
          Ys = 0 !== Gs && 0 === this.view.naughtyEndsAt,
          Xs = null !== (ds = ss.santaStatusTreeLitInMs) && void 0 !== ds ? ds : null,
          rs = null === Xs ? 0 : os(this.view.treeLitAt, fs + Xs),
          Es = !0 === ss.santaStatusRush,
          qs = Es && 0 === this.view.rushBannerAt ? fs : this.view.rushBannerAt;
        this.EE({
          ...this.view,
          status: ss,
          endsAt: Bs,
          naughtyEndsAt: Gs,
          treeLitAt: rs,
          rush: Es,
          rushBannerAt: qs,
          shown: ss.santaStatusMsLeft > 0
        }), this.scheduleEnd(Bs - fs), Ys ? this.runRing("Naughty", ss.santaStatusNaughtyMs) : 0 === Gs && null !== (xs = this.ring) && void 0 !== xs && xs.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ss, ds) {
        if (!this.view.shown) return;
        const xs = this.wrap.press(ss, ds, this.view.naughtyEndsAt > ss);
        xs > 0 && this.startWrapRing(Math.max(1, xs - (performance.now() - ss)))
      }
      receiveWrap(ss, ds) {
        const xs = this.wrap.ZE(performance.now(), ss, ds);
        "start" === (null === xs || void 0 === xs ? void 0 : xs.kind) ? this.startWrapRing(xs.ms): "end" === (null === xs || void 0 === xs ? void 0 : xs.kind) && this.endWrapRing(xs.done)
      }
      snowBlink() {
        var ss, ds, xs;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel();
        this.flashAnimation = null !== (ds = null === (xs = this.flash) || void 0 === xs ? void 0 : xs.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== ds ? ds : null
      }
      frame(ss, ds) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: xs,
          hint: fs
        } = this.view;
        if (!this.view.shown || !xs || !ds || !this.arrow || !this.map) return;
        const [Bs, Gs] = Os(xs, ds[0], ds[2]), Ys = Math.min(100, Math.max(0, Bs)), Xs = Math.min(100, Math.max(0, Gs)), rs = Math.min(95, Math.max(5, Ys)), Es = Math.min(95, Math.max(5, Xs)), qs = Math.round(180 * function(ss) {
          return ss - Vs.g
        }(ss) / Math.PI), Ns = `${rs.toFixed(1)}% ${Es.toFixed(1)}% ${qs}`;
        Ns !== this.drawnArrow && (this.drawnArrow = Ns, this.arrow.style.left = `${rs.toFixed(1)}%`, this.arrow.style.top = `${Es.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${qs}deg)`), this.district.update(xs, Ys, Xs, us(xs, ds[0], ds[2]), this.map);
        const Ks = "hunting" === (null === fs || void 0 === fs ? void 0 : fs.santaHintState) ? fs : null,
          ws = null !== Ks && function(ss, ds) {
            let [xs, , fs] = ds;
            const {
              santaHintCircleX: Bs,
              santaHintCircleZ: Gs,
              santaHintCircleR: Ys
            } = ss;
            return null !== Bs && null !== Gs && Ys > 0 && Math.hypot(xs - Bs, fs - Gs) <= Ys
          }(Ks, ds);
        ws !== this.drawnInCircle && (this.drawnInCircle = ws, this.map.toggleAttribute("data-in-circle", ws))
      }
      dispose() {
        var ss;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Cs), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Zs, As), this.view = as
      }
      EE(ss) {
        this.view = ss, document.body.classList.toggle(Zs, ss.shown), document.body.classList.toggle(As, ss.shown && 0 !== ss.naughtyEndsAt), ss.shown && (this.clearFinishEnd(), document.body.classList.add(Cs)), Ls.k.EE(ys, ss, !0)
      }
      scheduleEnd(ss) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.EE({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Cs)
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
      runRing(ss, ds) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ss);
        const [xs, fs] = "Wrapping" === ss ? [is, 0] : [0, is], Bs = [{
          strokeDashoffset: xs
        }, {
          strokeDashoffset: fs
        }], Gs = this.ringFill.animate(Bs, {
          duration: ds,
          fill: "forwards"
        });
        this.ringAnimation = Gs, "Naughty" === ss && (Gs.onfinish = () => {
          this.ringAnimation === Gs && this.stopRing()
        })
      }
      startWrapRing(ss) {
        this.runRing("Wrapping", ss), this.onWrapStart()
      }
      endWrapRing(ss) {
        const ds = this.ring;
        if (null === ds || void 0 === ds || !ds.classList.contains("Wrapping")) return;
        var xs, fs;
        ss ? null === (xs = this.ringAnimation) || void 0 === xs || xs.finish() : null === (fs = this.ringAnimation) || void 0 === fs || fs.pause();
        ds.classList.toggle("Cancelled", !ss);
        const Bs = ds.animate([{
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
        this.ringEndAnimation = Bs, Bs.onfinish = () => {
          this.ringEndAnimation === Bs && this.stopRing()
        }
      }
      stopRing() {
        var ss, ds, xs;
        null === (ss = this.ringAnimation) || void 0 === ss || ss.cancel(), null === (ds = this.ringEndAnimation) || void 0 === ds || ds.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (xs = this.ring) || void 0 === xs || xs.classList.remove(...zs)
      }
    }

    function os(ss, ds) {
      return 0 === ss || ds - ss > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ds : Math.min(ss, ds)
    }
    var ms = xs(1518);
    const Is = "secretSantaControlsShown",
      Qs = (0, Bs.memo)((function(ss) {
        let {
          controller: ds
        } = ss;
        const {
          isTouchScreen: xs
        } = (0, rs.o)(["isTouchScreen"]), fs = (0, Es.s)(), {
          t: Gs
        } = (0, Ns.I)(), Ys = (0, ws.f)(ys, ds.getView()).shown, Ls = (0, Ks.j)(), [Vs] = (0, Bs.useState)((() => {
          var ss;
          return null !== (ss = qs.i.getItem(Is)) && void 0 !== ss ? ss : 0
        })), [Fs, is] = (0, Bs.useState)(Vs >= 2), [Os, ps] = (0, Bs.useState)(!1), us = (0, Bs.useRef)(!1), gs = xs && !fs, es = !Fs && Os && Ys && !gs;
        return (0, Bs.useEffect)((() => {
          if (!Ys || Os || Fs) return;
          const ss = setTimeout((() => {
            ps(!0)
          }), 16500);
          return () => {
            clearTimeout(ss)
          }
        }), [Ys, Os, Fs]), (0, Bs.useEffect)((() => {
          !es || Ls || us.current || (us.current = !0, qs.i.setItem(Is, Vs + 1))
        }), [es, Ls, Vs]), (0, Bs.useEffect)((() => {
          !Fs && Os && Ys && gs && (ds.tips.show("give"), qs.i.setItem(Is, Vs + 1), is(!0))
        }), [Fs, Os, Ys, gs, ds, Vs]), (0, Ks.l)(es ? "secretSanta" : null, Ls, (() => {
          is(!0)
        })), es ? (0, ms.jsxs)("div", {
          className: Xs()("ControlsTutorialDiv", {
            Covered: Ls
          }),
          children: [(0, ms.jsx)(Ks.f, {}), (0, ms.jsx)(Ks.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, ms.jsx)(Ks.b, {
            header: Gs("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), fs && (0, ms.jsx)(Ks.b, {
            header: Gs("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var ks = xs(88),
      Ps = xs(1676),
      ns = xs(39800),
      Ms = xs(5282);

    function ts() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const hs = (0, Bs.memo)((function(ss) {
      let {
        controller: ds,
        aim: xs
      } = ss;
      const fs = (0, ws.f)(ys, ds.getView()).shown,
        {
          clientEscMenuOptions: Gs
        } = (0, rs.o)(["clientEscMenuOptions"]),
        Ys = Gs.touchActionButtons ? ns.d.Context : ns.d.Primary,
        [Xs, Es] = (0, Bs.useState)(ts);
      return (0, ws.e)(Ms.b, (() => {
        Es(ts())
      })), fs && null !== Xs && void 0 !== Xs && Xs.isConnected ? (0, ks.createPortal)((0, ms.jsx)(Ds, {
        aim: xs,
        slot: Ys
      }, Ys), Xs) : null
    }));

    function Ds(ss) {
      let {
        aim: ds,
        slot: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)();
      return (0, ms.jsx)(ns.c, {
        ref: ds.bindKey,
        slot: xs,
        className: "SecretSantaGiveKey",
        label: fs("secretSantaHud:giveKey"),
        ...(0, ns.h)((ss => {
          ss && ds.press()
        })),
        children: (0, ms.jsx)(Ps.e, {
          name: "gift"
        })
      })
    }
    var sj = xs(856);

    function jj(ss, ds, xs) {
      const fs = xs[0] - ss[0],
        Bs = xs[2] - ss[2],
        Gs = Math.hypot(ds[0], ds[2]);
      let Ys = ss[1];
      const Xs = Gs > 0 ? (fs * ds[0] + Bs * ds[2]) / Gs : 0;
      Xs > 0 && (Ys += ds[1] / Gs * Xs), Ys = Math.max(xs[1], Math.min(xs[1] + 1.8, Ys));
      const rs = [fs, Ys - ss[1], Bs],
        Es = Math.hypot(rs[0], rs[1], rs[2]),
        qs = Math.hypot(ds[0], ds[1], ds[2]);
      if (0 === Es || 0 === qs) return 0;
      const Ns = (rs[0] * ds[0] + rs[1] * ds[1] + rs[2] * ds[2]) / (Es * qs);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Ns))) / Math.PI
    }
    const dj = [1, .82, .3],
      xj = sj.e.gV * sj.e.playerEyeToHeightRatio;
    class fj {
      constructor(ss, ds) {
        this.api = ss, this.give = ds, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ss => {
          this.key = ss, this.shownCheckedAt = -1 / 0, ss || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ss, ds, xs) {
        this.refreshShown();
        const fs = this.shown && ds && !xs ? this.RN(ss, ds) : null;
        this.setPicked(fs), null !== fs && this.drawRing(fs)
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
          const ds = this.key;
          this.setShown(null !== ds && null !== ds.offsetParent && "visible" === getComputedStyle(ds).visibility)
        }
      }
      setShown(ss) {
        ss !== this.shown && (this.shown = ss, document.body.classList.toggle("SecretSantaGiveKeyOn", ss))
      }
      RN(ss, ds) {
        const {
          api: xs,
          drawn: fs,
          eye: Bs
        } = this;
        return Bs[0] = ds[0], Bs[1] = ds[1] + xj, Bs[2] = ds[2], this.candidates.length = 0, xs.forEachEntity((Gs => {
            if (xs.isLocalPlayer(Gs) || !xs.isEntityInteractable(Gs) || !xs.isEntityDrawn(Gs) || !xs.readDrawnPosition(Gs, fs)) return;
            const Ys = Math.hypot(fs[0] - ds[0], fs[1] - ds[1], fs[2] - ds[2]);
            if (Ys > 5 || jj(Bs, ss.cameraDirection, fs) > 90) return;
            const Xs = this.feet[this.candidates.length] ??= [0, 0, 0];
            Xs[0] = fs[0], Xs[1] = fs[1], Xs[2] = fs[2], this.candidates.push({
              id: Gs,
              feet: Xs,
              distance: Ys
            })
          })),
          function(ss, ds, xs, fs) {
            var Bs, Gs;
            let Ys = null,
              Xs = 1 / 0;
            for (const rs of xs) {
              const xs = jj(ss, ds, rs.feet);
              xs > 20 || (xs < Xs || xs === Xs && null !== Ys && rs.distance < Ys.distance) && fs(rs) && (Ys = rs, Xs = xs)
            }
            return null !== (Bs = null === (Gs = Ys) || void 0 === Gs ? void 0 : Gs.id) && void 0 !== Bs ? Bs : null
          }(ss.cameraPosition, ss.cameraDirection, this.candidates, (ss => this.canSee(Bs, ss.feet)))
      }
      canSee(ss, ds) {
        const {
          api: xs
        } = this, fs = ds[0] - ss[0], Bs = ds[1] + 1.2 - ss[1], Gs = ds[2] - ss[2], Ys = Math.ceil(Math.hypot(fs, Bs, Gs) / .25);
        for (let Xs = 1; Xs < Ys; Xs++) {
          const ds = Xs / Ys;
          if (xs.isSolidToPlayerBlockId(xs.getBlockId(Math.floor(ss[0] + fs * ds), Math.floor(ss[1] + Bs * ds), Math.floor(ss[2] + Gs * ds)))) return !1
        }
        return !0
      }
      setPicked(ss) {
        var ds, xs;
        ss !== this.picked && (this.picked = ss, null === (ds = this.key) || void 0 === ds || null === (xs = ds.firstElementChild) || void 0 === xs || xs.classList.toggle("Lit", null !== ss), null === ss && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ss) {
        const {
          anchor: ds
        } = this;
        if (!this.api.readDrawnPosition(ss, ds)) return;
        ds[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ss = [],
            ds = [];
          for (let xs = 0; xs < 40; xs++) {
            const fs = xs / 40 * Math.PI * 2,
              [Bs, Gs] = [Math.cos(fs), Math.sin(fs)];
            ss.push(.48 * Bs, 0, .48 * Gs, .66 * Bs, 0, .66 * Gs);
            const [Ys, Xs] = [2 * xs, 2 * xs + 1], [rs, Es] = [(xs + 1) % 40 * 2, (xs + 1) % 40 * 2 + 1];
            ds.push(Ys, Xs, Es, Ys, Es, rs, Ys, Es, Xs, Ys, rs, Es)
          }
          return {
            positions: ss,
            indices: ds
          }
        }(), {
          rgb: dj,
          alpha: .9
        }, ds));
        const xs = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = xs, this.ringScale[2] = xs, this.api.setGameMesh(this.ring, {
          anchor: ds,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Jj = xs(39810),
      Bj = xs(36875),
      Gj = xs(1325),
      Yj = xs(39838);
    const Xj = (0, Bs.memo)((function(ss) {
      let {
        controller: ds,
        naughtyEndsAt: xs
      } = ss;
      return (0, ms.jsxs)("div", {
        ref: ds.bindRing,
        className: "SecretSantaRing",
        children: [(0, ms.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, ms.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, ms.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: is,
              strokeDashoffset: is
            }
          })]
        }), xs > 0 && (0, ms.jsx)(rj, {
          endsAt: xs
        })]
      })
    }));

    function rj(ss) {
      let {
        endsAt: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)(), fs = (0, Yj.f)(ds);
      return fs <= 0 ? null : (0, ms.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, ms.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, ms.jsx)(Ps.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", xs("secretSantaHud:naughty")]
        }), (0, ms.jsx)("span", {
          children: xs("secretSantaHud:naughtyWait", {
            seconds: fs
          })
        })]
      })
    }
    const Ej = "user-magnifying-glass",
      qj = "eyes",
      Nj = "tree-christmas",
      Kj = {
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

    function wj(ss) {
      return ss && Kj[ss] || "snowflake"
    }
    const Lj = "SecretSantaDistrictBanner",
      Vj = {
        animationDuration: "2200ms"
      },
      Fj = (0, Bs.memo)((function(ss) {
        let {
          controller: ds
        } = ss;
        const {
          t: xs
        } = (0, Ns.I)(), fs = (0, ws.f)(gs, ds.district.getBanner());
        return fs ? (0, ms.jsxs)("div", {
          className: Xs()(Lj, `District-${fs.key}`),
          style: Vj,
          children: [(0, ms.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, ms.jsx)(Ps.e, {
              name: wj(fs.key)
            })
          }), xs(`secretSantaHud:district_${fs.key}`)]
        }, fs.seq) : null
      }));
    var ij = xs(2421),
      Oj = xs(1492);
    const pj = "\x01",
      uj = "\x02";

    function gj(ss) {
      let {
        scarf: ds,
        className: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)();
      return (0, ms.jsxs)("span", {
        className: Xs()("SecretSantaScarf", `Scarf-${ds}`, xs),
        children: [(0, ms.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), fs(`secretSantaHud:scarfName_${ds}`)]
      })
    }
    const ej = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function Rj(ss) {
      let {
        hat: ds,
        className: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)();
      return (0, ms.jsxs)("span", {
        className: Xs()("SecretSantaHat", `Hat-${ds}`, xs),
        children: [(0, ms.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: ej[ds],
          alt: "",
          draggable: !1
        }), fs(`secretSantaHud:hatName_${ds}`)]
      })
    }

    function Sj(ss) {
      let {
        scarf: ds,
        hat: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)();
      return (0, ms.jsx)(ms.Fragment, {
        children: bj(fs("secretSantaHud:lookName", {
          scarf: pj,
          hat: uj
        }), (0, ms.jsx)(gj, {
          scarf: ds
        }), (0, ms.jsx)(Rj, {
          hat: xs
        }))
      })
    }

    function bj(ss) {
      for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
      const Gs = [];
      return ss.split(pj).forEach(((ss, ds) => {
        ds > 0 && Gs.push(xs[0]), ss.split(uj).forEach(((ss, ds) => {
          ds > 0 && Gs.push(xs[1]), Gs.push(ss)
        }))
      })), Gs.map(((ss, ds) => (0, ms.jsx)(Bs.Fragment, {
        children: ss
      }, ds)))
    }
    const Wj = {
        circle: {
          icon: Ej,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Ej,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Nj,
          text: "secretSantaHud:targetLit"
        }
      },
      cj = (0, Bs.memo)((function(ss) {
        var ds, xs, fs;
        let {
          controller: Gs,
          market: Ys,
          hint: rs,
          nextHintAt: Es,
          pulse: qs,
          rush: Ks
        } = ss;
        const {
          t: ws
        } = (0, Ns.I)(), Ls = (0, ij.j)("hiddenPlayerNames"), Vs = null !== (ds = null === rs || void 0 === rs ? void 0 : rs.santaHintState) && void 0 !== ds ? ds : "none", Fs = null !== (xs = null === rs || void 0 === rs ? void 0 : rs.santaHintTargetName) && void 0 !== xs ? xs : null, is = null !== Fs && (0, ms.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Oj.e)(Fs, Ls)
        }), Os = "hunting" === Vs && null !== rs, ps = Os && !0 === rs.santaHintTreeLit, us = function(ss, ds) {
          const [xs, fs] = (0, Bs.useState)(null);
          ds && (null === xs || void 0 === xs ? void 0 : xs.contract) !== ss && fs({
            contract: ss,
            until: performance.now() + 1e4
          });
          const Gs = (null === xs || void 0 === xs ? void 0 : xs.contract) === ss ? xs.until : 0,
            Ys = (0, Yj.f)(Gs);
          0 !== Gs && 0 === Ys && fs({
            contract: ss,
            until: 0
          });
          return ds && Ys > 0
        }(null !== (fs = null === rs || void 0 === rs ? void 0 : rs.santaHintContract) && void 0 !== fs ? fs : 0, Os && rs.santaHintCircleR > 0 && !ps && !Ks), gs = Os && !0 === rs.santaHintCatchUp;
        let es, Rs = `${Vs}-${null!==Fs&&void 0!==Fs?Fs:""}`;
        if (rs && "none" !== Vs && is)
          if ("lost" === Vs) es = (0, ms.jsxs)(ms.Fragment, {
            children: [(0, ms.jsx)(Ps.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", bj(ws("secretSantaHud:lostLine", {
              name: pj
            }), is)]
          });
          else if (null !== rs.santaHintScarf) {
          var Ss, bs;
          Rs += `-scarf-${rs.santaHintScarf}-${null!==(Ss=rs.santaHintHat)&&void 0!==Ss?Ss:""}`, es = bj(ws("secretSantaHud:lookingFor", {
            name: pj,
            clue: uj
          }), is, (0, ms.jsx)(vj, {
            scarf: rs.santaHintScarf,
            hat: null !== (bs = rs.santaHintHat) && void 0 !== bs ? bs : null
          }))
        } else {
          const ss = null === Ys || void 0 === Ys ? void 0 : Ys.santaMarketDistricts[rs.santaHintDistrict];
          Rs += `-district-${null!==ss&&void 0!==ss?ss:"?"}`, es = bj(ws("secretSantaHud:findIn", {
            name: pj,
            district: uj
          }), is, (0, ms.jsxs)("span", {
            className: Xs()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ss && `District-${ss}`),
            children: [(0, ms.jsx)(Ps.e, {
              name: wj(ss)
            }), " ", void 0 !== ss ? ws(`secretSantaHud:district_${ss}`) : "?"]
          }))
        } else es = ws("secretSantaHud:finding");
        const [Ws, cs] = (0, Bs.useState)({
          key: Rs,
          pulse: qs
        });
        Ws.key !== Rs && cs({
          key: Rs,
          pulse: qs
        });
        const Hs = Ws.key === Rs && qs !== Ws.pulse;
        return (0, ms.jsxs)("div", {
          className: Xs()("SecretSantaTarget", `State-${Vs}`),
          children: [es, "hunting" === Vs && (0, ms.jsxs)(ms.Fragment, {
            children: [(0, ms.jsx)(Hj, {
              controller: Gs,
              nextHintAt: Es,
              note: ps ? "lit" : us ? gs ? "catchUp" : "circle" : null
            }), Hs && (0, ms.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, qs)]
          })]
        }, Rs)
      }));

    function Hj(ss) {
      let {
        controller: ds,
        nextHintAt: xs,
        note: fs
      } = ss;
      const {
        t: Gs
      } = (0, Ns.I)(), Ys = (0, Yj.f)(xs), [Xs, rs] = (0, Bs.useState)(null), [Es, qs] = (0, Bs.useState)(null);
      (0, Bs.useLayoutEffect)((() => {
        if (!Xs) return;
        const ss = () => {
          const ss = Xs.offsetWidth,
            ds = Xs.offsetHeight;
          qs((xs => xs && xs.width === ss && xs.height === ds ? xs : {
            width: ss,
            height: ds
          }))
        };
        ss();
        const ds = new ResizeObserver(ss);
        return ds.observe(Xs), () => {
          ds.disconnect()
        }
      }), [Xs]);
      return (0, ms.jsxs)(ms.Fragment, {
        children: [(0, ms.jsx)("div", {
          ref: rs,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: Es && Es.width > 8 && Es.height > 8 && (0, ms.jsx)("svg", {
            viewBox: `0 0 ${Es.width} ${Es.height}`,
            children: (0, ms.jsx)("path", {
              ref: ds.bindCountdown,
              d: `M${Es.width/2} 2H${Es.width-2}V${Es.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === fs ? (0, ms.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, ms.jsx)(Ps.e, {
            name: "arrows-rotate"
          }), " ", Gs("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Ys)
          })]
        }) : (0, ms.jsx)(Uj, {
          kind: fs
        }, fs)]
      })
    }

    function vj(ss) {
      let {
        scarf: ds,
        hat: xs
      } = ss;
      return (0, ms.jsxs)(ms.Fragment, {
        children: [(0, ms.jsx)(gj, {
          scarf: ds,
          className: "SecretSantaClueChip"
        }), null !== xs && (0, ms.jsxs)(ms.Fragment, {
          children: [(0, ms.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, ms.jsx)(Rj, {
            hat: xs,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Uj(ss) {
      let {
        kind: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)(), {
        icon: fs,
        text: Bs
      } = Wj[ds];
      return (0, ms.jsxs)("div", {
        className: Xs()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${ds}`),
        children: [(0, ms.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, ms.jsx)(Ps.e, {
            name: fs
          })
        }), " ", xs(Bs)]
      })
    }
    const Tj = "SecretSantaTip",
      yj = (0, Bs.memo)((function(ss) {
        let {
          controller: ds
        } = ss;
        const {
          t: xs
        } = (0, Ns.I)(), fs = (0, ws.f)(cs, ds.tips.getShown());
        return fs ? (0, ms.jsxs)("div", {
          className: Tj,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, ms.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, ms.jsx)(Ps.e, {
              name: Ss[fs.tip]
            })
          }), (0, ms.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, ms.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, ms.jsx)(Ps.e, {
                name: "lightbulb"
              }), " ", xs("secretSantaHud:tipTitle")]
            }), (0, ms.jsx)("span", {
              className: "SecretSantaTipLine",
              children: xs(`secretSantaHud:tip_${fs.tip}`)
            })]
          })]
        }, fs.id) : null
      })),
      Zj = "SecretSantaRushBanner",
      Cj = {
        animationDuration: "4500ms"
      },
      Aj = (0, Bs.memo)((function(ss) {
        let {
          shownAt: ds
        } = ss;
        const {
          t: xs
        } = (0, Ns.I)(), fs = (0, Yj.f)(0 === ds ? 0 : ds + 4500);
        return 0 === ds || 0 === fs ? null : (0, ms.jsxs)("div", {
          className: Zj,
          style: Cj,
          children: [(0, ms.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, ms.jsx)(Ps.e, {
              name: "bells"
            })
          }), (0, ms.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, ms.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: xs("secretSantaHud:rushTitle")
            }), (0, ms.jsx)("span", {
              className: "SecretSantaRushLine",
              children: xs("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function zj(ss) {
      let {
        litAt: ds,
        hunters: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)(), Bs = (0, Yj.f)(ds);
      return (0, ms.jsxs)("span", {
        className: Xs()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Bs <= 0
        }),
        children: [(0, ms.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, ms.jsx)(Ps.e, {
            name: Nj
          })
        }), " ", Bs > 0 ? fs("secretSantaHud:treeLightsOn", {
          seconds: Bs
        }) : fs(xs > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function aj(ss) {
      let {
        on: ds
      } = ss;
      return (0, ms.jsx)("span", {
        className: Xs()("SecretSantaTreeLightString", {
          On: ds
        }),
        "aria-hidden": "true"
      })
    }
    const lj = (0, Bs.memo)((function(ss) {
      var ds, xs;
      let {
        controller: Bs,
        market: Gs,
        hint: Ys,
        pulse: rs,
        treeLightsOn: Es,
        santaDistricts: qs
      } = ss;
      const {
        t: Ks
      } = (0, Ns.I)(), ws = null !== (ds = null === Ys || void 0 === Ys ? void 0 : Ys.santaHintState) && void 0 !== ds ? ds : "none", Ls = "hunting" === ws && Ys ? Ys.santaHintDistrict : -1, Vs = null !== (xs = null === Gs || void 0 === Gs ? void 0 : Gs.santaMarketDistricts) && void 0 !== xs ? xs : fs, Fs = "hunting" === ws && Gs && Ys ? function(ss, ds) {
        const {
          santaHintCircleX: xs,
          santaHintCircleZ: fs,
          santaHintCircleR: Bs,
          santaHintContract: Gs
        } = ds;
        if (null === xs || null === fs || Bs <= 0) return null;
        const [Ys, Xs] = Os(ss, xs, fs), rs = 200 * Bs / ss.santaMarketSize, Es = mj(Ys), qs = Math.sqrt(Math.max(0, (rs / 2) ** 2 - (Es - Ys) ** 2)), Ns = mj(Xs - qs >= 9 ? Xs - qs : Xs + qs);
        return {
          left: Ys,
          top: Xs,
          size: rs,
          contract: Gs,
          badgeLeft: Es,
          badgeTop: Ns
        }
      }(Gs, Ys) : null;
      return (0, ms.jsxs)("div", {
        ref: Bs.bindMap,
        className: Xs()("SecretSantaMinimap", `State-${ws}`, {
          WithCircle: null !== Fs
        }),
        children: [(0, ms.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, ms.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Vs.map(((ss, ds) => (0, ms.jsxs)("div", {
            className: Xs()("SecretSantaDistrict", `District-${ss}`, {
              Target: ds === Ls
            }),
            "data-district": ds,
            children: [(0, ms.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, ms.jsx)(Ps.e, {
                name: wj(ss)
              })
            }), (0, ms.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Ks(`secretSantaHud:district_${ss}`)
            }), "greatTree" === ss && (0, ms.jsx)(aj, {
              on: Es
            })]
          }, ss)))
        }), Ls >= 0 && (0, ms.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: oj(Ls),
          children: [(0, ms.jsx)("div", {
            ref: Bs.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, ms.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, rs)]
        }), qs.map((ss => (0, ms.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: oj(ss),
          "aria-label": Ks("secretSantaHud:santaArea"),
          children: (0, ms.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, ms.jsx)(Ps.e, {
              name: qj
            })
          })
        }, ss))), Fs && (0, ms.jsxs)("div", {
          ref: Bs.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, ms.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Fs.left}%`,
              top: `${Fs.top}%`,
              width: `${Fs.size}%`,
              height: `${Fs.size}%`
            }
          }, Fs.contract), (0, ms.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Fs.badgeLeft}%`,
              top: `${Fs.badgeTop}%`
            },
            children: (0, ms.jsx)(Ps.e, {
              name: Ej
            })
          }, `badge-${Fs.contract}`)]
        }), (0, ms.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, ms.jsx)("div", {
            ref: Bs.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, ms.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, ms.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, ms.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, ms.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === ws && (0, ms.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, ms.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, ms.jsx)(Ps.e, {
              name: "snowflake"
            })
          }), (0, ms.jsx)("span", {
            className: "SmallTextBold",
            children: Ks("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function oj(ss) {
      const [ds, xs] = ps(ss);
      return {
        left: `${ds}%`,
        top: `${xs}%`
      }
    }

    function mj(ss) {
      return Math.min(91, Math.max(9, ss))
    }

    function Ij(ss) {
      let {
        bells: ds
      } = ss;
      return (0, ms.jsx)("div", {
        className: Xs()("SecretSantaFrost", `Bells-${ds}`),
        "aria-hidden": "true",
        children: (0, ms.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Qj(ss) {
      let {
        bells: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)();
      return (0, ms.jsxs)("span", {
        className: Xs()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ds}`),
        children: [(0, ms.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, ms.jsx)(Ps.e, {
            name: "bell"
          })
        }), " ", xs(2 === ds ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const kj = [],
      Pj = [Lj, Zj, Tj];

    function nj(ss) {
      var ds, xs;
      let {
        controller: fs
      } = ss;
      const Bs = (0, ws.f)(ys, fs.getView());
      return (0, ms.jsxs)(ms.Fragment, {
        children: [Bs.shown && (0, ms.jsx)(Ij, {
          bells: Bs.bells
        }), (0, ms.jsx)("div", {
          ref: fs.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, ms.jsx)(Xj, {
          controller: fs,
          naughtyEndsAt: Bs.naughtyEndsAt
        }), Bs.shown && (0, ms.jsxs)(ms.Fragment, {
          children: [(0, ms.jsx)(jd, {
            controller: fs,
            status: Bs.status,
            endsAt: Bs.endsAt,
            bells: Bs.bells,
            treeLitAt: Bs.treeLitAt,
            rush: Bs.rush,
            rushBannerAt: Bs.rushBannerAt
          }), (0, ms.jsx)(Mj, {
            controller: fs,
            market: Bs.market,
            hint: Bs.hint,
            pulse: Bs.pulse,
            treeLightsOn: 0 !== Bs.treeLitAt,
            rush: Bs.rush,
            santaDistricts: null !== (ds = null === (xs = Bs.status) || void 0 === xs ? void 0 : xs.santaStatusSantaDistricts) && void 0 !== ds ? ds : kj
          }), (0, ms.jsx)(Jj.h, {
            children: (0, ms.jsx)(cj, {
              controller: fs,
              market: Bs.market,
              hint: Bs.hint,
              nextHintAt: Bs.nextHintAt,
              pulse: Bs.pulse,
              rush: Bs.rush
            })
          })]
        })]
      })
    }

    function Mj(ss) {
      let {
        controller: ds,
        market: xs,
        hint: fs,
        pulse: Gs,
        treeLightsOn: Ys,
        rush: rs,
        santaDistricts: Es
      } = ss;
      const {
        t: qs
      } = (0, Ns.I)(), [Ks, ws] = (0, Bs.useState)(null);
      (0, Ms.j)(Ks, tj);
      const Ls = rs ? Es : kj;
      return (0, ms.jsx)("div", {
        ref: ws,
        className: Xs()("SecretSantaMapPanel", {
          WithLegendRoom: rs
        }),
        children: (0, ms.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, ms.jsx)(lj, {
            controller: ds,
            market: xs,
            hint: fs,
            pulse: Gs,
            treeLightsOn: Ys,
            santaDistricts: Ls
          }), rs && (0, ms.jsxs)("div", {
            className: Xs()("SecretSantaMapLegend", {
              Empty: 0 === Ls.length
            }),
            children: [(0, ms.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, ms.jsx)(Ps.e, {
                name: qj
              })
            }), (0, ms.jsx)("span", {
              children: qs("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function tj(ss) {
      const ds = () => {
        const ds = ss.getBoundingClientRect();
        let xs = 0;
        for (const ss of sd()) ss.left < ds.right && ss.right > ds.left && (xs = Math.max(xs, ss.bottom));
        const fs = (0, Ms.g)(ds.left, ds.right, xs);
        hj(ss, "--ss-map-top", xs + 6), hj(ss, "--ss-map-bottom", null === fs ? null : (0, Ms.d)(ss) - fs + 6)
      };
      ds();
      const xs = Dj(ds);
      return {
        layout: ds,
        clear: () => {
          xs(), ss.style.removeProperty("--ss-map-top"), ss.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function hj(ss, ds, xs) {
      const fs = null === xs ? "" : `${Math.ceil(xs)}px`;
      ss.style.getPropertyValue(ds) !== fs && ss.style.setProperty(ds, fs)
    }

    function Dj(ss) {
      const ds = document.querySelector(`.${Bj.k}`),
        xs = new ResizeObserver(ss);
      for (const Gs of [document.querySelector(`.${Bj.g}`), ds]) Gs && xs.observe(Gs);
      const fs = new MutationObserver(ss),
        Bs = null === ds || void 0 === ds ? void 0 : ds.querySelector(".TopRightElementsRight");
      return Bs && fs.observe(Bs, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        xs.disconnect(), fs.disconnect()
      }
    }

    function sd() {
      const ss = `.${Bj.k}`,
        ds = document.querySelectorAll(`.${Bj.g}, ${ss} .TopRightIcon:not(.TopRightTray *), ${ss} .CondensedSocialBarInner`);
      return Array.from(ds, (ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0 && ss.height > 0))
    }
    const jd = (0, Bs.memo)((function(ss) {
      let {
        controller: ds,
        status: xs,
        endsAt: fs,
        bells: Gs,
        treeLitAt: Ys,
        rush: Xs,
        rushBannerAt: rs
      } = ss;
      const {
        t: Es
      } = (0, Ns.I)(), [qs, Ks] = (0, Bs.useState)(null);
      return function(ss) {
        (0, Bs.useLayoutEffect)((() => {
          if (!ss) return;
          const ds = document.documentElement;
          let xs = 0,
            fs = window.innerWidth;
          const Bs = () => {
              ss.style.removeProperty("top");
              const fs = sd(),
                Bs = Array.from(ss.children).filter((ss => ss instanceof HTMLElement && !Pj.some((ds => ss.classList.contains(ds))))),
                Gs = ss.getBoundingClientRect(),
                Ys = Bs.map((ss => {
                  const ds = Gs.left + ss.offsetLeft,
                    xs = Gs.top + ss.offsetTop;
                  return {
                    left: ds,
                    right: ds + ss.offsetWidth,
                    top: xs,
                    bottom: xs + ss.offsetHeight
                  }
                }));
              let Xs = 0;
              for (let ss = 0; ss < fs.length; ss++) {
                let ss = Xs;
                for (const ds of Ys)
                  for (const xs of fs) {
                    ds.left < xs.right + Bj.c && ds.right > xs.left - Bj.c && ds.top + Xs < xs.bottom + 4 && ds.bottom + Xs > xs.top && (ss = Math.max(ss, Math.ceil(xs.bottom + 4 - ds.top)))
                  }
                if (ss === Xs) break;
                Xs = ss
              }
              Xs > 0 && (ss.style.top = `${ss.getBoundingClientRect().top+Xs}px`);
              const rs = Math.max(0, ...Ys.map((ss => ss.bottom - Gs.top)));
              (0, Gj.h)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (xs = Math.max(xs, Math.ceil(ss.getBoundingClientRect().top + rs)), ds.style.setProperty("--ss-top-bar-bottom", `${xs}px`))
            },
            Gs = () => {
              window.innerWidth !== fs && (fs = window.innerWidth, xs = 0), Bs()
            };
          Bs();
          const Ys = new ResizeObserver(Bs);
          Ys.observe(ss);
          const Xs = Dj(Bs),
            rs = new MutationObserver((ss => {
              ss.some((ss => {
                const ds = ss.target instanceof Element ? ss.target : ss.target.parentElement;
                return !(null !== ds && void 0 !== ds && ds.closest(".SecretSantaClock"))
              })) && Bs()
            }));
          rs.observe(ss, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const Es = new MutationObserver((ss => {
              ss.some((ss => ss.target instanceof Element && ss.target.classList.contains("Chat"))) && Bs()
            })),
            qs = document.querySelector(".TopLeftElements");
          return qs && Es.observe(qs, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Gs), () => {
            Ys.disconnect(), Xs(), rs.disconnect(), Es.disconnect(), window.removeEventListener("resize", Gs), ds.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ss])
      }(qs), (0, ms.jsxs)("div", {
        ref: Ks,
        className: "SecretSantaTop",
        children: [(0, ms.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, ms.jsx)(dd, {
            endsAt: fs,
            rush: Xs
          }), xs && (0, ms.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, ms.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, ms.jsx)(Ps.e, {
                name: "star"
              }), " ", xs.santaStatusPoints]
            }, xs.santaStatusPoints), (0, ms.jsx)("span", {
              className: "SecretSantaRank",
              children: Es("secretSantaHud:rank", {
                rank: xs.santaStatusRank,
                players: xs.santaStatusPlayers
              })
            })]
          })]
        }), xs && (0, ms.jsx)(xd, {
          status: xs,
          bells: Gs,
          treeLitAt: Ys
        }), (0, ms.jsx)(Fj, {
          controller: ds
        }), (0, ms.jsx)(Aj, {
          shownAt: rs
        }), (0, ms.jsx)(yj, {
          controller: ds
        })]
      })
    }));

    function dd(ss) {
      let {
        endsAt: ds,
        rush: xs
      } = ss;
      const fs = (0, Yj.f)(ds);
      return 0 === ds ? (0, ms.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, ms.jsxs)("span", {
        className: Xs()("SecretSantaClock", {
          Rush: xs,
          Urgent: fs <= 30
        }),
        children: [(0, ms.jsx)(Ps.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, ms.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, Yj.b)(fs)
        }, xs ? fs : void 0)]
      })
    }
    const xd = (0, Bs.memo)((function(ss) {
      let {
        status: ds,
        bells: xs,
        treeLitAt: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ns.I)(), Gs = Math.min(2, Math.max(0, ds.santaStatusHunters)), Ys = ds.santaStatusScarf, Xs = (0, ms.jsx)(Sj, {
        scarf: Ys,
        hat: ds.santaStatusHat
      });
      let rs = (0, ms.jsx)("span", {
        children: bj(Bs("secretSantaHud:youWearLook", {
          look: pj
        }), Xs)
      });
      if (ds.santaStatusKnown) {
        const ss = ds.santaStatusHatKnown ? bj(Bs("secretSantaHud:spottedLook", {
          look: pj
        }), Xs) : bj(Bs("secretSantaHud:spottedScarf", {
          scarf: pj
        }), (0, ms.jsx)(gj, {
          scarf: Ys
        }));
        rs = (0, ms.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, ms.jsx)(Ps.e, {
            name: "eye"
          }), " ", ss]
        })
      }
      let Es = null;
      return 0 !== fs ? Es = (0, ms.jsx)(zj, {
        litAt: fs,
        hunters: Gs
      }) : 0 !== xs ? Es = (0, ms.jsx)(Qj, {
        bells: xs
      }) : Gs > 0 && (Es = (0, ms.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, ms.jsx)(Ps.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Bs(1 === Gs ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, ms.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [Es, rs]
      }, Gs)
    }));
    var fd = xs(3409);
    const Jd = [226, 36, 52],
      Bd = [246, 250, 255],
      Gd = [168, 214, 255],
      Yd = [24, 24, 28],
      Xd = [44, 44, 50],
      rd = [112, 112, 122],
      Ed = [255, 112, 36];

    function qd(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ss[0], ss[1], ss[2], xs],
        maxColor: [ds[0], ds[1], ds[2], xs]
      }, {
        timeFraction: 1,
        minColor: [ss[0], ss[1], ss[2], 0],
        maxColor: [ds[0], ds[1], ds[2], 0]
      }]
    }

    function Nd(ss, ds, xs) {
      let [fs, Bs, Gs] = ss;
      return {
        pos1: [fs - ds, Bs, Gs - ds],
        pos2: [fs + ds, Bs + xs, Gs + ds]
      }
    }

    function Kd(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const xs = .45 * ds;
      return [{
        texture: "square_particle",
        ...Nd(ss, xs, 1.4 * ds),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * ds,
        maxSize: .34 * ds,
        manualEmitCount: Math.round(26 * ds),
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
        colorGradients: qd(Xd, rd, .95),
        hideDist: 48,
        blendMode: fd.f.Standard
      }, {
        texture: "square_particle",
        ...Nd(ss, .6 * xs, 1.2 * ds),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * ds),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Yd[0], Yd[1], Yd[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Yd[0], Yd[1], Yd[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: fd.f.Standard
      }, {
        texture: "glint",
        ...Nd(ss, .7 * xs, 1.2 * ds),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * ds),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: qd(Ed, Jd),
        hideDist: 48,
        blendMode: fd.f.Add
      }]
    }

    function wd(ss, ds) {
      return {
        texture: "glint",
        ...Nd(ss, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: ds,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: qd(Bd, Gd),
        hideDist: 16,
        blendMode: fd.f.Add
      }
    }
    var Ld = xs(117);
    const Vd = "harp_pling",
      Fd = "cloth1",
      Od = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      pd = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      ud = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      gd = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ed = "keysJingle",
      Rd = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      Sd = [.6, 1.35],
      bd = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Wd(ss, ds) {
      return 1 === ds ? ss : {
        ...ss,
        manualEmitCount: Math.max(1, Math.round(ss.manualEmitCount * ds))
      }
    }
    class cd {
      constructor(ss, ds) {
        this.api = ss, this.localPlayerId = ds, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Ld.isMobile)() ? .6 : 1, ss.preloadSounds([Vd, ed, Fd])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ss) {
        const ds = this.hint;
        this.hint = ss, "none" !== ss.santaHintState && (ds && ds.santaHintContract === ss.santaHintContract ? null === ds.santaHintScarf && null !== ss.santaHintScarf ? this.play(pd) : null === ds.santaHintHat && null !== ss.santaHintHat && this.play(ud) : this.play(Od))
      }
      receiveStatus(ss) {
        (ss.santaStatusKnown && !this.spotted || ss.santaStatusHatKnown && !this.hatSpotted) && this.play(gd), this.spotted = ss.santaStatusKnown, this.hatSpotted = ss.santaStatusHatKnown;
        const ds = !0 === ss.santaStatusRush;
        if (ds !== this.rush) {
          if (this.rush = ds, ds) {
            const [ss, ds] = Sd;
            this.api.playSound(this.localPlayerId, ed, ss, ds), this.play(bd)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Fd, .5, 1.2)
      }
      setBells(ss) {
        this.bells = ss;
        const ds = Rd[ss],
          [xs, fs] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ss, Bs) => {
          var Gs;
          const [Ys, Xs] = null !== (Gs = ds[Bs]) && void 0 !== Gs ? Gs : [0, 1], rs = Math.min(1, Ys * xs), Es = Xs * fs;
          var qs;
          (0 === rs && ss.target > 0 && ss.sound && this.stopLater(ss), ss.target = rs, rs > 0 && Es !== ss.rate) && (ss.rate = Es, null === (qs = ss.sound) || void 0 === qs || qs.rate(Es))
        }))
      }
      receiveFx(ss) {
        let {
          santaFxKind: ds,
          santaFxAt: xs
        } = ss;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === ds) xs && this.burst(Kd(xs));
          else if ("toTunnel" === ds) this.later(300, (() => {
          const [ss, ds, xs] = this.ahead();
          this.burst([wd([ss, ds - 1, xs], 36)])
        }));
        else {
          const [ss, ds, xs] = this.ahead();
          this.burst(Kd([ss, ds - .6, xs], .8))
        }
      }
      frame(ss) {
        const {
          cameraPosition: ds,
          cameraDirection: xs
        } = ss;
        this.camera[0] = ds[0], this.camera[1] = ds[1], this.camera[2] = ds[2], this.look[0] = xs[0], this.look[1] = xs[1], this.look[2] = xs[2];
        const fs = performance.now(),
          Bs = Math.min(.1, (fs - (this.lastFrameAt || fs)) / 1e3);
        this.lastFrameAt = fs;
        for (const Ys of this.layers) {
          if (0 === Ys.volume && 0 === Ys.target && !Ys.sound) continue;
          Ys.target > 0 && !Ys.sound && (Ys.sound = this.api.playSound(this.localPlayerId, ed, 0, Ys.rate, void 0, !0));
          const ss = (Ys.target > Ys.volume ? 3 : 1.2) * Bs;
          var Gs;
          if (Ys.volume = Ys.target > Ys.volume ? Math.min(Ys.target, Ys.volume + ss) : Math.max(Ys.target, Ys.volume - ss), Ys.volume <= 0 && 0 === Ys.target) this.silence(Ys);
          else null === (Gs = Ys.sound) || void 0 === Gs || Gs.setRelativeVolume(Ys.volume)
        }
      }
      dispose() {
        for (const ss of this.timers) window.clearTimeout(ss);
        this.timers.clear();
        for (const ss of this.layers) ss.target = 0, this.silence(ss)
      }
      silence(ss) {
        var ds;
        null === (ds = ss.sound) || void 0 === ds || ds.stop(), ss.sound = null, ss.volume = 0
      }
      stopLater(ss) {
        const ds = ss.sound,
          xs = window.setTimeout((() => {
            this.timers.delete(xs), ss.sound === ds && 0 === ss.target && this.silence(ss)
          }), ss.volume / 1.2 * 1e3 + 150);
        this.timers.add(xs)
      }
      ahead() {
        const [ss, ds, xs] = this.camera, [fs, Bs, Gs] = this.look;
        return [ss + 1.8 * fs, ds + 1.8 * Bs - .35, xs + 1.8 * Gs]
      }
      later(ss, ds) {
        const xs = window.setTimeout((() => {
          this.timers.delete(xs), ds()
        }), ss);
        this.timers.add(xs)
      }
      play(ss) {
        for (const [ds, xs, fs] of ss) 0 === ds ? this.api.playSound(this.localPlayerId, Vd, xs, fs) : this.later(ds, (() => {
          this.api.playSound(this.localPlayerId, Vd, xs, fs)
        }))
      }
      burst(ss) {
        for (const ds of ss) this.api.playParticleEffect(Wd(ds, this.particleShare))
      }
    }
    class Hd {
      constructor(ss) {
        this.api = ss, this.wait = null
      }
      ZE(ss) {
        const ds = performance.now();
        this.wait = {
          min: ss.santaFlyoverMin,
          max: ss.santaFlyoverMax,
          start: ss.santaFlyoverStart,
          until: ds + ss.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: ds
        }
      }
      frame(ss) {
        const ds = this.wait;
        if (!ds) return;
        const xs = performance.now(),
          fs = xs - ds.lastFrameAt;
        ds.lastFrameAt = xs, xs > ds.until ? this.wait = null : null !== ds.loadedAt ? (ds.settledFrames = fs <= 60 ? ds.settledFrames + 1 : 0, ds.settledFrames >= 6 && xs - ds.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ss && this.isLoaded(ds, ss) && (ds.loadedAt = xs)
      }
      isLoaded(ss, ds) {
        let {
          min: xs,
          max: fs,
          start: Bs
        } = ss;
        if (ds[0] < xs[0] || ds[0] > fs[0] || ds[2] < xs[2] || ds[2] > fs[2]) return !1;
        const Gs = sj.e.SE,
          Ys = ss => ss.map((ss => Math.floor(ss / Gs))),
          Xs = [Ys(ds), Ys(Bs)],
          [rs, Es] = [Ys(xs), Ys(fs)];
        for (let qs = rs[0]; qs <= Es[0]; qs++)
          for (let ss = rs[1]; ss <= Es[1]; ss++)
            for (let ds = rs[2]; ds <= Es[2]; ds++) {
              if (Xs.some((xs => {
                  let [fs, Bs, Gs] = xs;
                  return (qs - fs) ** 2 + (ss - Bs) ** 2 + (ds - Gs) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(qs * Gs, ss * Gs, ds * Gs)) return !1
            }
        return !0
      }
    }
    var vd = xs(42204),
      Ud = xs(1536);
    class Td {
      constructor(ss) {
        this.api = ss, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.iE()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.iE()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.iE()
      }
      resend() {
        this.sent = null, this.iE()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      iE() {
        var ss, ds, xs;
        const fs = (0, Ud.bb)().gameRender(),
          Bs = null !== (ss = null === (ds = null !== (xs = null === fs || void 0 === fs ? void 0 : fs.backing) && void 0 !== xs ? xs : null === fs || void 0 === fs ? void 0 : fs.canvas) || void 0 === ds ? void 0 : ds.width) && void 0 !== ss ? ss : 0;
        if (Bs <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Gs = window.innerWidth / window.innerHeight,
          Ys = (0, vd.b)(Bs),
          Xs = this.sent;
        if (Xs && Math.abs(Gs / Xs.aspect - 1) < .02 && Math.abs(Ys / Xs.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Gs,
          tagScale: Ys
        };
        const rs = {
          santaViewAspect: Gs,
          santaTagScale: Ys
        };
        this.api.sendMessageToServer("secretSantaView", rs)
      }
    }
    var yd = xs(42923),
      Zd = xs(42929),
      Cd = xs(39763);
    const Ad = [{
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
      zd = (0, Bs.memo)((function() {
        const {
          t: ss
        } = (0, Ns.I)();
        return (0, ms.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Ad.map((ds => {
            let {
              icon: xs,
              title: fs,
              line: Bs,
              points: Gs
            } = ds;
            return (0, ms.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, ms.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, ms.jsx)(Ps.e, {
                  name: xs
                })
              }), (0, ms.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, ms.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ss(fs)
                }), (0, ms.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ss(Bs, {
                    points: Gs
                  })
                })]
              })]
            }, fs)
          })), (0, ms.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, ms.jsx)(Ps.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, ms.jsx)("span", {
              children: ss("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      ld = "secretSantaIntroShown";
    class od {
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
        const ds = performance.now(),
          xs = this.snowAlpha(ds);
        if ("off" === this.stage) {
          if (!(xs >= 1 && (!ss || ds < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", ds)
        }
        const fs = Math.min(1, (ds - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (xs >= 1) return void this.draw(fs);
          if (!(ds < this.armedUntil)) return xs > 0 ? void this.draw(fs * xs) : (this.setStage("off", ds), void this.draw(0));
          this.armedUntil = 0, this.startIntro(ds, fs)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(ds)), this.snowCleared ||= xs <= 0, !(ds >= this.introUntil || this.snowCleared && xs > 0)) return void this.draw(fs);
          this.fadeOut(ds, this.drawn)
        }
        const Bs = this.outFrom * (1 - (ds - this.stageAt) / 200);
        Bs <= 0 && this.setStage("off", ds), this.draw(Math.max(0, Bs))
      }
      closable(ss) {
        return "intro" === this.stage && ss - this.stageAt >= 1e3
      }
      setStage(ss, ds) {
        this.stage = ss, this.stageAt = ds, this.drawClosable(!1)
      }
      startIntro(ss, ds) {
        const xs = this.introCount();
        qs.i.setItem(ld, xs + 1), this.introUntil = ss + (xs < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ss), this.stageAt = ss - 300 * ds
      }
      fadeOut(ss, ds) {
        this.outFrom = Math.max(0, ds), this.setStage("out", ss)
      }
      introCount() {
        var ss;
        return null !== (ss = qs.i.getItem(ld)) && void 0 !== ss ? ss : 0
      }
      snowAlpha(ss) {
        var ds, xs, fs, Bs;
        (null === (ds = this.fade) || void 0 === ds || !ds.isConnected) && ss - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ss, this.fade = document.querySelector(`[${Cd.e}]`));
        const Gs = null === (xs = this.fade) || void 0 === xs ? void 0 : xs.style;
        if (!Gs || "none" === Gs.display) return 0;
        const Ys = null !== (fs = null === (Bs = Gs.backgroundColor.match(/\d+/g)) || void 0 === Bs ? void 0 : Bs.slice(0, 3).map(Number)) && void 0 !== fs ? fs : [];
        return 3 === Ys.length && Ys.every((ss => ss >= 200)) && Number(Gs.opacity) || 0
      }
      draw(ss) {
        const ds = Math.round(100 * ss) / 100;
        this.element && ds !== this.drawn && (this.drawn = ds, this.element.style.opacity = String(ds), this.element.style.display = ds > 0 ? "flex" : "none")
      }
      drawClosable(ss) {
        this.element && ss !== this.drawnClosable && (this.drawnClosable = ss, this.element.classList.toggle("Closable", ss))
      }
    }
    const md = (0, Bs.memo)((function(ss) {
        let {
          controller: ds
        } = ss;
        const {
          t: xs
        } = (0, Ns.I)(), {
          isTouchScreen: fs
        } = (0, rs.o)(["isTouchScreen"]), Gs = (0, Es.s)();
        return (0, Bs.useEffect)((() => {
          const ss = () => {
            ds.close()
          };
          return window.addEventListener("pointerdown", ss, !0), () => {
            window.removeEventListener("pointerdown", ss, !0)
          }
        }), [ds]), (0, ms.jsx)("div", {
          ref: ds.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, ms.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, ms.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, ms.jsx)(Ps.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), xs("secretSantaHud:titleName")]
            }), (0, ms.jsx)(zd, {}), !Gs && (0, ms.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, ms.jsx)(Ps.e, {
                name: fs ? "hand-back-point-up" : "computer-mouse"
              }), xs(fs ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Id = "SecretSantaMode";

    function Qd(ss) {
      document.body.classList.toggle("SecretSantaPodium", ss)
    }
    const kd = function(ss, ds, xs, fs) {
      let {
        localPlayerId: Ys
      } = fs;
      const Xs = new ls((() => {
          var ss;
          null === (ss = Ks) || void 0 === ss || ss.wrapStarted()
        })),
        rs = new od,
        Es = [0, 0, 0];
      let qs = null,
        Ns = null,
        Ks = null,
        ws = null,
        Ls = null,
        Vs = null,
        Fs = null,
        is = null;
      const Os = ss => {
          qs && null !== ss && ss !== Ys && !is && (is = {
            target: ss,
            at: performance.now(),
            first: null
          })
        },
        ps = (ss, ds) => {
          is = null, Xs.pressGift(ss.at, ds)
        },
        us = (ss, ds, xs) => {
          const fs = [0, 0, 0];
          xs && ss.readDrawnPosition(ds.target, fs) ? ds.first ? ps(ds, function(ss, ds, xs, fs) {
            const Bs = xs[0] - ss[0],
              Gs = xs[1] - ss[1],
              Ys = xs[2] - ss[2],
              Xs = Math.hypot(Bs, Gs, Ys);
            return 0 === Xs || fs <= 0 ? {
              distance: Xs,
              awaySpeed: 0
            } : {
              distance: Xs,
              awaySpeed: (Bs * (xs[0] - ds[0]) + Gs * (xs[1] - ds[1]) + Ys * (xs[2] - ds[2])) / Xs / fs
            }
          }(xs, ds.first.pos, fs, (performance.now() - ds.first.at) / 1e3)) : ds.first = {
            pos: fs,
            at: performance.now()
          } : ps(ds, null)
        };
      return {
        onCreate: ss => {
          qs = ss, document.body.classList.add(Id), Ks = new cd(ss, Ys), ws = new yd.d(ss, Zd.g), Ls = new Hd(ss), Vs = new Td(ss);
          const ds = new fj(ss, (ds => {
            const xs = {
              santaGiveTarget: ds
            };
            ss.sendMessageToServer("secretSantaGive", xs), Os(ds)
          }));
          Fs = ds, Ns = (0, Gs.P)((0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(nj, {
            controller: Xs
          }), (0, Bs.createElement)(hs, {
            controller: Xs,
            aim: ds
          }), (0, Bs.createElement)(Qs, {
            controller: Xs
          }), (0, Bs.createElement)(md, {
            controller: rs
          })))
        },
        onClose: () => {
          var ss, ds, xs, fs, Bs;
          document.body.classList.remove(Id), Qd(!1), null === (ss = Ns) || void 0 === ss || ss(), Ns = null, Xs.dispose(), null === (ds = Ks) || void 0 === ds || ds.dispose(), Ks = null, null === (xs = ws) || void 0 === xs || xs.dispose(), ws = null, Ls = null, null === (fs = Vs) || void 0 === fs || fs.dispose(), Vs = null, null === (Bs = Fs) || void 0 === Bs || Bs.dispose(), Fs = null, qs = null
        },
        onPlayerAltAction: (ss, ds, xs, fs, Bs, Gs) => {
          Os(Gs)
        },
        onPlayerAttackEntity: (ss, ds) => {
          Os(ds)
        },
        onAfterRender: (ss, ds) => {
          var xs, fs, Bs, Gs, Ns;
          const Vs = null !== (xs = qs) && void 0 !== xs && xs.readDrawnPosition(Ys, Es) ? Es : null;
          is && qs && us(qs, is, Vs), null === (fs = Fs) || void 0 === fs || fs.frame(ds, Vs, Xs.getView().naughtyEndsAt > performance.now()), Xs.frame(ds.cameraHeading, Vs), null === (Bs = Ks) || void 0 === Bs || Bs.frame(ds), null === (Gs = ws) || void 0 === Gs || Gs.onAfterRender(ds.cameraPosition), null === (Ns = Ls) || void 0 === Ns || Ns.frame(Vs), rs.frame(Xs.getView().shown)
        },
        onReceivedMessageFromServer: (ss, ds) => {
          var xs;
          if ("secretSantaHint" === ss) Xs.receiveHint(ds), null === (xs = Ks) || void 0 === xs || xs.receiveHint(ds);
          else if ("secretSantaStatus" === ss) {
            var fs;
            Xs.receiveStatus(ds), null === (fs = Ks) || void 0 === fs || fs.receiveStatus(ds)
          } else if ("secretSantaWrap" === ss) {
            is && ps(is, null);
            const {
              santaWrapMs: ss,
              santaWrapDone: xs
            } = ds;
            Xs.receiveWrap(ss, xs)
          } else if ("secretSantaMarket" === ss) {
            var Bs;
            null === (Bs = Ks) || void 0 === Bs || Bs.reset(), Xs.receiveMarket(ds)
          } else if ("secretSantaBells" === ss) {
            var Gs;
            const {
              santaBellsLevel: ss
            } = ds;
            Xs.receiveBells(ss), null === (Gs = Ks) || void 0 === Gs || Gs.setBells(ss)
          } else if ("secretSantaFx" === ss) {
            var Ys;
            const ss = ds;
            "toTunnel" === ss.santaFxKind && Xs.snowBlink(), null === (Ys = Ks) || void 0 === Ys || Ys.receiveFx(ss)
          } else if ("secretSantaTip" === ss) Xs.tips.ZE(ds.santaTipMoment);
          else if ("secretSantaFlyover" === ss) {
            var Es, Ns;
            if (null === (Es = Ls) || void 0 === Es || Es.ZE(ds), rs.receiveFlyover(ds.santaFlyoverWaitMs), rs.isFirstMatches()) null === (Ns = qs) || void 0 === Ns || Ns.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ss) {
            const {
              santaPodiumShown: ss
            } = ds;
            var ws;
            if (Qd(ss), !ss) null === (ws = Vs) || void 0 === ws || ws.resend()
          }
        }
      }
    }
  },
  42204: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    const fs = 1400,
      Bs = .45;

    function Gs(ss) {
      return ss < fs ? Math.pow(fs / ss, Bs) : 1
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);