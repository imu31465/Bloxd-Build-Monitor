export const id = 305;
export const ids = [305];
export const modules = {
  42894: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Jt
    });
    const ks = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var os = ts(49),
      Es = ts(3865),
      Ps = ts(1325),
      Os = ts.n(Ps),
      zs = ts(12),
      hs = ts(1705),
      ps = ts(21),
      xs = ts(1428),
      Ds = ts(39596),
      qs = ts(1762),
      fs = ts(14);
    var Hs = ts(41670),
      Ts = ts(41664);
    const Ms = 2 * Math.PI * 17;

    function ws(ss, Cs, ts) {
      const {
        santaMarketMinX: ks,
        santaMarketMinZ: os,
        santaMarketSize: Es
      } = ss;
      return (0, Ts.e)(Cs, ts, {
        mapMinX: ks,
        mapMaxX: ks + Es,
        mapMinZ: os,
        mapMaxZ: os + Es
      })
    }

    function Xs(ss) {
      const Cs = 100 / 3;
      return [ss % 3 * Cs, Math.floor(ss / 3) * Cs]
    }

    function As(ss, Cs, ts) {
      return function(ss, Cs, ts, ks, os) {
        const Es = ts / 3,
          Ps = ss => Math.min(2, Math.max(0, Math.floor(ss / Es)));
        return 3 * Ps(os - Cs) + 2 - Ps(ks - ss)
      }(ss.santaMarketMinX, ss.santaMarketMinZ, ss.santaMarketSize, Cs, ts)
    }
    const Ss = "secretSantaDistrictEntered",
      us = "data-here";
    class ns {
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
      update(ss, Cs, ts, ks, os) {
        const Es = performance.now(),
          Ps = 100 / ss.santaMarketSize,
          Os = 4 + .008 * Math.min(1e3, Es - this.lastAt),
          zs = Math.hypot(Cs - this.lastLeft, ts - this.lastTop) > Os * Ps;
        this.lastLeft = Cs, this.lastTop = ts, this.lastAt = Es;
        const hs = zs ? -1 : this.here,
          ps = function(ss, Cs, ts, ks, os) {
            if (ss >= 0) {
              const Cs = 100 / 3,
                [Es, Ps] = Xs(ss);
              if (ts >= Es - os && ts <= Es + Cs + os && ks >= Ps - os && ks <= Ps + Cs + os) return ss
            }
            return Cs
          }(hs, ks, Cs, ts, 1.5 * Ps);
        if (ps !== this.here) {
          var xs, Ds;
          this.here = ps;
          const Cs = ss.santaMarketDistricts[ps];
          hs >= 0 && Es - (null !== (xs = this.bannerAt[ps]) && void 0 !== xs ? xs : -1 / 0) >= 8e3 ? (this.bannerAt[ps] = Es, this.bannerSeq++, this.setBanner({
            key: Cs,
            seq: this.bannerSeq,
            at: Es
          })) : (null === (Ds = this.getBanner()) || void 0 === Ds ? void 0 : Ds.key) !== Cs && this.setBanner(null)
        }
        var qs, fs;
        this.here !== this.drawnHere && (null === (qs = this.drawnCell) || void 0 === qs || qs.removeAttribute(us), this.drawnCell = os.querySelector(`[data-district="${this.here}"]`), null === (fs = this.drawnCell) || void 0 === fs || fs.setAttribute(us, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ss) {
        null === ss && null === this.banner || (this.banner = ss, fs.j.vx(Ss, ss))
      }
    }
    const vs = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      ls = ["blend", "clues", "bells", "tree", "coal"],
      Vs = "secretSantaGiftedTipNext";
    const Gs = "secretSantaTipChanged";
    class as {
      constructor() {
        this.shown = null, this.count = 0, this.ct = null, this.hideTimer = null
      }
      sD(ss) {
        this.clearTimers(), this.ct = setTimeout((() => {
          var Cs;
          this.ct = null;
          const {
            tip: ts,
            next: ks
          } = function(ss, Cs) {
            if ("caught" === ss || "coaled" === ss) return {
              tip: ss,
              next: Cs
            };
            const ts = Cs % ls.length;
            return {
              tip: ls[ts],
              next: ts + 1
            }
          }(ss, null !== (Cs = ps.i.getItem(Vs)) && void 0 !== Cs ? Cs : 0);
          "gifted" === ss && ps.i.setItem(Vs, ks), this.showNow(ts)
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
        ss !== this.shown && (this.shown = ss, fs.j.vx(Gs, ss))
      }
      clearTimers() {
        this.ct && (clearTimeout(this.ct), this.ct = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Fs {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ss, this.minSpanMs = Cs, this.element = null, this.animation = null
      }
      bind(ss, Cs, ts) {
        this.element = ss, this.run(Cs, ts)
      }
      run(ss) {
        var Cs;
        let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Cs = this.animation) || void 0 === Cs || Cs.cancel(), this.animation = null, !this.element || null === ss) return;
        const ks = Math.max(1, ts, this.minSpanMs),
          os = ks - ts,
          Es = ss => Math.max(0, Math.min(1, ss / ks));
        this.animation = this.element.animate([this.at(Es(Math.max(0, ss) + os)), this.at(Es(os))], {
          duration: Math.max(1, ss),
          fill: "forwards"
        })
      }
    }

    function Bs() {
      return new Fs((ss => ({
        opacity: .5 + .5 * ss
      })), 5e3)
    }
    class bs {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ss, Cs, ts) {
        var ks, os;
        this.forgetOldRoundTrips(ss);
        const Es = ss - this.lastPressAt;
        if (this.lastPressAt = ss, Es < this.quietMs() || this.awaitingTimedOut(ss) || "idle" !== this.state || ts || ss < this.cooldownUntil || null === Cs) return 0;
        const Ps = Math.max(0, Cs.awaySpeed) * ((null !== (ks = this.averageRoundTrip) && void 0 !== ks ? ks : 300) / 1e3);
        return Cs.distance + Ps > 5 ? 0 : (this.state = "predicted", this.predictedAt = ss, 500 + (null !== (os = this.averageRoundTrip) && void 0 !== os ? os : 0))
      }
      sD(ss, Cs, ts) {
        const ks = Cs > 0 || !ts,
          os = "predicted" === this.state;
        return ts && (this.cooldownUntil = ss + 1e3), ks && os ? this.learnRoundTrip(ss, ss - this.predictedAt) : ks && this.awaitingTimedOut(ss) && (this.timedOutPressAt = null), Cs > 0 ? (this.state = "confirmed", os ? null : {
          kind: "start",
          ms: Cs
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: ts
        })
      }
      expired(ss) {
        var Cs;
        return !("predicted" !== this.state || ss - this.predictedAt < 1200 + (null !== (Cs = this.averageRoundTrip) && void 0 !== Cs ? Cs : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ss, ss - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ss;
        const Cs = this.recentRoundTrips.reduce(((ss, Cs) => {
          let {
            ms: ts
          } = Cs;
          return Math.max(ss, ts)
        }), null !== (ss = this.averageRoundTrip) && void 0 !== ss ? ss : 0);
        return Math.max(300, Cs > 0 ? 1.5 * Cs + 300 : 1e3)
      }
      awaitingTimedOut(ss) {
        return null !== this.timedOutPressAt && ss - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ss) {
        for (; this.recentRoundTrips.length > 0 && ss - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ss, Cs) {
        const ts = Math.min(2e3, Math.max(0, Cs));
        this.averageRoundTrip = null === this.averageRoundTrip ? ts : this.averageRoundTrip + .3 * (ts - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ss,
          ms: ts
        })
      }
    }
    const cs = "secretSantaHudChanged",
      Ks = "SecretSantaHudShown",
      Rs = "SecretSantaMatchOrFinish",
      Ls = "SecretSantaNaughtyLock",
      gs = ["Wrapping", "Naughty", "Cancelled"],
      Us = {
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
    class ys {
      constructor(ss) {
        this.onWrapStart = ss, this.view = Us, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Fs((ss => ({
          strokeDashoffset: 1 - ss
        }))), this.targetGlow = Bs(), this.circleFade = Bs(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new bs, this.district = new ns, this.tips = new as, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ss => {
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
          var Cs;
          this.stopRing(), this.ring = ss, this.ringFill = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SecretSantaRingFill")) && void 0 !== Cs ? Cs : null;
          const ts = this.view.naughtyEndsAt - performance.now();
          ss && ts > 0 && this.runRing("Naughty", ts)
        }, this.bindFlash = ss => {
          var Cs;
          null === (Cs = this.flashAnimation) || void 0 === Cs || Cs.cancel(), this.flashAnimation = null, this.flash = ss
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ss) {
        this.district.reset(), this.tips.clear(), this.vx({
          ...this.view,
          market: ss,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ss) {
        ss !== this.view.bells && this.vx({
          ...this.view,
          bells: ss
        })
      }
      receiveHint(ss) {
        const Cs = this.view.hint,
          ts = Ws(this.view.nextHintAt, performance.now() + ss.santaHintNextInMs, 1e3),
          ks = ts > this.view.nextHintAt,
          os = !Cs || Cs.santaHintContract !== ss.santaHintContract || Cs.santaHintDistrict !== ss.santaHintDistrict || Cs.santaHintCircleX !== ss.santaHintCircleX || Cs.santaHintCircleZ !== ss.santaHintCircleZ,
          Es = "hunting" === ss.santaHintState && (ks || os) ? this.view.pulse + 1 : this.view.pulse;
        Es !== this.view.pulse && (this.targetFreshAt = performance.now()), this.vx({
          ...this.view,
          hint: ss,
          nextHintAt: ts,
          pulse: Es
        }), this.restartCountdown()
      }
      receiveStatus(ss) {
        var Cs, ts;
        const ks = performance.now(),
          os = Ws(this.view.endsAt, ks + ss.santaStatusMsLeft),
          Es = ss.santaStatusNaughtyMs > 0 ? Ws(this.view.naughtyEndsAt, ks + ss.santaStatusNaughtyMs) : 0,
          Ps = 0 !== Es && 0 === this.view.naughtyEndsAt,
          Os = null !== (Cs = ss.santaStatusTreeLitInMs) && void 0 !== Cs ? Cs : null,
          zs = null === Os ? 0 : Ws(this.view.treeLitAt, ks + Os),
          hs = !0 === ss.santaStatusRush,
          ps = hs && 0 === this.view.rushBannerAt ? ks : this.view.rushBannerAt;
        this.vx({
          ...this.view,
          status: ss,
          endsAt: os,
          naughtyEndsAt: Es,
          treeLitAt: zs,
          rush: hs,
          rushBannerAt: ps,
          shown: ss.santaStatusMsLeft > 0
        }), this.scheduleEnd(os - ks), Ps ? this.runRing("Naughty", ss.santaStatusNaughtyMs) : 0 === Es && null !== (ts = this.ring) && void 0 !== ts && ts.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ss, Cs) {
        if (!this.view.shown) return;
        const ts = this.wrap.press(ss, Cs, this.view.naughtyEndsAt > ss);
        ts > 0 && this.startWrapRing(Math.max(1, ts - (performance.now() - ss)))
      }
      receiveWrap(ss, Cs) {
        const ts = this.wrap.sD(performance.now(), ss, Cs);
        "start" === (null === ts || void 0 === ts ? void 0 : ts.kind) ? this.startWrapRing(ts.ms): "end" === (null === ts || void 0 === ts ? void 0 : ts.kind) && this.endWrapRing(ts.done)
      }
      snowBlink() {
        var ss, Cs, ts;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel();
        this.flashAnimation = null !== (Cs = null === (ts = this.flash) || void 0 === ts ? void 0 : ts.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Cs ? Cs : null
      }
      frame(ss, Cs) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: ts,
          hint: ks
        } = this.view;
        if (!this.view.shown || !ts || !Cs || !this.arrow || !this.map) return;
        const [os, Es] = ws(ts, Cs[0], Cs[2]), Ps = Math.min(100, Math.max(0, os)), Os = Math.min(100, Math.max(0, Es)), zs = Math.min(95, Math.max(5, Ps)), hs = Math.min(95, Math.max(5, Os)), ps = Math.round(180 * function(ss) {
          return ss - Hs.d
        }(ss) / Math.PI), xs = `${zs.toFixed(1)}% ${hs.toFixed(1)}% ${ps}`;
        xs !== this.drawnArrow && (this.drawnArrow = xs, this.arrow.style.left = `${zs.toFixed(1)}%`, this.arrow.style.top = `${hs.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${ps}deg)`), this.district.update(ts, Ps, Os, As(ts, Cs[0], Cs[2]), this.map);
        const Ds = "hunting" === (null === ks || void 0 === ks ? void 0 : ks.santaHintState) ? ks : null,
          qs = null !== Ds && function(ss, Cs) {
            let [ts, , ks] = Cs;
            const {
              santaHintCircleX: os,
              santaHintCircleZ: Es,
              santaHintCircleR: Ps
            } = ss;
            return null !== os && null !== Es && Ps > 0 && Math.hypot(ts - os, ks - Es) <= Ps
          }(Ds, Cs);
        qs !== this.drawnInCircle && (this.drawnInCircle = qs, this.map.toggleAttribute("data-in-circle", qs))
      }
      dispose() {
        var ss;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Rs), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Ks, Ls), this.view = Us
      }
      vx(ss) {
        this.view = ss, document.body.classList.toggle(Ks, ss.shown), document.body.classList.toggle(Ls, ss.shown && 0 !== ss.naughtyEndsAt), ss.shown && (this.clearFinishEnd(), document.body.classList.add(Rs)), fs.j.vx(cs, ss, !0)
      }
      scheduleEnd(ss) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.vx({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Rs)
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
      runRing(ss, Cs) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ss);
        const [ts, ks] = "Wrapping" === ss ? [Ms, 0] : [0, Ms], os = [{
          strokeDashoffset: ts
        }, {
          strokeDashoffset: ks
        }], Es = this.ringFill.animate(os, {
          duration: Cs,
          fill: "forwards"
        });
        this.ringAnimation = Es, "Naughty" === ss && (Es.onfinish = () => {
          this.ringAnimation === Es && this.stopRing()
        })
      }
      startWrapRing(ss) {
        this.runRing("Wrapping", ss), this.onWrapStart()
      }
      endWrapRing(ss) {
        const Cs = this.ring;
        if (null === Cs || void 0 === Cs || !Cs.classList.contains("Wrapping")) return;
        var ts, ks;
        ss ? null === (ts = this.ringAnimation) || void 0 === ts || ts.finish() : null === (ks = this.ringAnimation) || void 0 === ks || ks.pause();
        Cs.classList.toggle("Cancelled", !ss);
        const os = Cs.animate([{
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
        this.ringEndAnimation = os, os.onfinish = () => {
          this.ringEndAnimation === os && this.stopRing()
        }
      }
      stopRing() {
        var ss, Cs, ts;
        null === (ss = this.ringAnimation) || void 0 === ss || ss.cancel(), null === (Cs = this.ringEndAnimation) || void 0 === Cs || Cs.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (ts = this.ring) || void 0 === ts || ts.classList.remove(...gs)
      }
    }

    function Ws(ss, Cs) {
      return 0 === ss || Cs - ss > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Cs : Math.min(ss, Cs)
    }
    var is = ts(1516);
    const rs = "secretSantaControlsShown",
      Zs = (0, os.memo)((function(ss) {
        let {
          controller: Cs
        } = ss;
        const {
          isTouchScreen: ts
        } = (0, zs.j)(["isTouchScreen"]), ks = (0, hs.z)(), {
          t: Es
        } = (0, xs.F)(), Ps = (0, qs.g)(cs, Cs.getView()).shown, fs = (0, Ds.m)(), [Hs] = (0, os.useState)((() => {
          var ss;
          return null !== (ss = ps.i.getItem(rs)) && void 0 !== ss ? ss : 0
        })), [Ts, Ms] = (0, os.useState)(Hs >= 2), [ws, Xs] = (0, os.useState)(!1), As = (0, os.useRef)(!1), Ss = ts && !ks, us = !Ts && ws && Ps && !Ss;
        return (0, os.useEffect)((() => {
          if (!Ps || ws || Ts) return;
          const ss = setTimeout((() => {
            Xs(!0)
          }), 16500);
          return () => {
            clearTimeout(ss)
          }
        }), [Ps, ws, Ts]), (0, os.useEffect)((() => {
          !us || fs || As.current || (As.current = !0, ps.i.setItem(rs, Hs + 1))
        }), [us, fs, Hs]), (0, os.useEffect)((() => {
          !Ts && ws && Ps && Ss && (Cs.tips.show("give"), ps.i.setItem(rs, Hs + 1), Ms(!0))
        }), [Ts, ws, Ps, Ss, Cs, Hs]), (0, Ds.n)(us ? "secretSanta" : null, fs, (() => {
          Ms(!0)
        })), us ? (0, is.jsxs)("div", {
          className: Os()("ControlsTutorialDiv", {
            Covered: fs
          }),
          children: [(0, is.jsx)(Ds.j, {}), (0, is.jsx)(Ds.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, is.jsx)(Ds.b, {
            header: Es("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), ks && (0, is.jsx)(Ds.b, {
            header: Es("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Qs = ts(66),
      Is = ts(1679),
      Ys = ts(39687),
      ds = ts(5334);

    function es() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ns = (0, os.memo)((function(ss) {
      let {
        controller: Cs,
        aim: ts
      } = ss;
      const ks = (0, qs.g)(cs, Cs.getView()).shown,
        {
          clientEscMenuOptions: Es
        } = (0, zs.j)(["clientEscMenuOptions"]),
        Ps = Es.touchActionButtons ? Ys.d.Context : Ys.d.Primary,
        [Os, hs] = (0, os.useState)(es);
      return (0, qs.e)(ds.d, (() => {
        hs(es())
      })), ks && null !== Os && void 0 !== Os && Os.isConnected ? (0, Qs.createPortal)((0, is.jsx)(ms, {
        aim: ts,
        slot: Ps
      }, Ps), Os) : null
    }));

    function ms(ss) {
      let {
        aim: Cs,
        slot: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)();
      return (0, is.jsx)(Ys.b, {
        ref: Cs.bindKey,
        slot: ts,
        className: "SecretSantaGiveKey",
        label: ks("secretSantaHud:giveKey"),
        ...(0, Ys.g)((ss => {
          ss && Cs.press()
        })),
        children: (0, is.jsx)(Is.c, {
          name: "gift"
        })
      })
    }
    var sC = ts(831);

    function CC(ss, Cs, ts) {
      const ks = ts[0] - ss[0],
        os = ts[2] - ss[2],
        Es = Math.hypot(Cs[0], Cs[2]);
      let Ps = ss[1];
      const Os = Es > 0 ? (ks * Cs[0] + os * Cs[2]) / Es : 0;
      Os > 0 && (Ps += Cs[1] / Es * Os), Ps = Math.max(ts[1], Math.min(ts[1] + 1.8, Ps));
      const zs = [ks, Ps - ss[1], os],
        hs = Math.hypot(zs[0], zs[1], zs[2]),
        ps = Math.hypot(Cs[0], Cs[1], Cs[2]);
      if (0 === hs || 0 === ps) return 0;
      const xs = (zs[0] * Cs[0] + zs[1] * Cs[1] + zs[2] * Cs[2]) / (hs * ps);
      return 180 * Math.acos(Math.max(-1, Math.min(1, xs))) / Math.PI
    }
    const tC = [1, .82, .3],
      kC = sC.f.yM * sC.f.playerEyeToHeightRatio;
    class oC {
      constructor(ss, Cs) {
        this.api = ss, this.give = Cs, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ss => {
          this.key = ss, this.shownCheckedAt = -1 / 0, ss || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ss, Cs, ts) {
        this.refreshShown();
        const ks = this.shown && Cs && !ts ? this.Uq(ss, Cs) : null;
        this.setPicked(ks), null !== ks && this.drawRing(ks)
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
          const Cs = this.key;
          this.setShown(null !== Cs && null !== Cs.offsetParent && "visible" === getComputedStyle(Cs).visibility)
        }
      }
      setShown(ss) {
        ss !== this.shown && (this.shown = ss, document.body.classList.toggle("SecretSantaGiveKeyOn", ss))
      }
      Uq(ss, Cs) {
        const {
          api: ts,
          drawn: ks,
          eye: os
        } = this;
        return os[0] = Cs[0], os[1] = Cs[1] + kC, os[2] = Cs[2], this.candidates.length = 0, ts.forEachEntity((Es => {
            if (ts.isLocalPlayer(Es) || !ts.isEntityInteractable(Es) || !ts.isEntityDrawn(Es) || !ts.readDrawnPosition(Es, ks)) return;
            const Ps = Math.hypot(ks[0] - Cs[0], ks[1] - Cs[1], ks[2] - Cs[2]);
            if (Ps > 5 || CC(os, ss.cameraDirection, ks) > 90) return;
            const Os = this.feet[this.candidates.length] ??= [0, 0, 0];
            Os[0] = ks[0], Os[1] = ks[1], Os[2] = ks[2], this.candidates.push({
              id: Es,
              feet: Os,
              distance: Ps
            })
          })),
          function(ss, Cs, ts, ks) {
            var os, Es;
            let Ps = null,
              Os = 1 / 0;
            for (const zs of ts) {
              const ts = CC(ss, Cs, zs.feet);
              ts > 20 || (ts < Os || ts === Os && null !== Ps && zs.distance < Ps.distance) && ks(zs) && (Ps = zs, Os = ts)
            }
            return null !== (os = null === (Es = Ps) || void 0 === Es ? void 0 : Es.id) && void 0 !== os ? os : null
          }(ss.cameraPosition, ss.cameraDirection, this.candidates, (ss => this.canSee(os, ss.feet)))
      }
      canSee(ss, Cs) {
        const {
          api: ts
        } = this, ks = Cs[0] - ss[0], os = Cs[1] + 1.2 - ss[1], Es = Cs[2] - ss[2], Ps = Math.ceil(Math.hypot(ks, os, Es) / .25);
        for (let Os = 1; Os < Ps; Os++) {
          const Cs = Os / Ps;
          if (ts.isSolidToPlayerBlockId(ts.getBlockId(Math.floor(ss[0] + ks * Cs), Math.floor(ss[1] + os * Cs), Math.floor(ss[2] + Es * Cs)))) return !1
        }
        return !0
      }
      setPicked(ss) {
        var Cs, ts;
        ss !== this.picked && (this.picked = ss, null === (Cs = this.key) || void 0 === Cs || null === (ts = Cs.firstElementChild) || void 0 === ts || ts.classList.toggle("Lit", null !== ss), null === ss && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ss) {
        const {
          anchor: Cs
        } = this;
        if (!this.api.readDrawnPosition(ss, Cs)) return;
        Cs[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ss = [],
            Cs = [];
          for (let ts = 0; ts < 40; ts++) {
            const ks = ts / 40 * Math.PI * 2,
              [os, Es] = [Math.cos(ks), Math.sin(ks)];
            ss.push(.48 * os, 0, .48 * Es, .66 * os, 0, .66 * Es);
            const [Ps, Os] = [2 * ts, 2 * ts + 1], [zs, hs] = [(ts + 1) % 40 * 2, (ts + 1) % 40 * 2 + 1];
            Cs.push(Ps, Os, hs, Ps, hs, zs, Ps, hs, Os, Ps, zs, hs)
          }
          return {
            positions: ss,
            indices: Cs
          }
        }(), {
          rgb: tC,
          alpha: .9
        }, Cs));
        const ts = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = ts, this.ringScale[2] = ts, this.api.setGameMesh(this.ring, {
          anchor: Cs,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var EC = ts(39694),
      PC = ts(36715),
      OC = ts(1334),
      zC = ts(39738);
    const hC = (0, os.memo)((function(ss) {
      let {
        controller: Cs,
        naughtyEndsAt: ts
      } = ss;
      return (0, is.jsxs)("div", {
        ref: Cs.bindRing,
        className: "SecretSantaRing",
        children: [(0, is.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, is.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, is.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Ms,
              strokeDashoffset: Ms
            }
          })]
        }), ts > 0 && (0, is.jsx)(pC, {
          endsAt: ts
        })]
      })
    }));

    function pC(ss) {
      let {
        endsAt: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)(), ks = (0, zC.l)(Cs);
      return ks <= 0 ? null : (0, is.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, is.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, is.jsx)(Is.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", ts("secretSantaHud:naughty")]
        }), (0, is.jsx)("span", {
          children: ts("secretSantaHud:naughtyWait", {
            seconds: ks
          })
        })]
      })
    }
    const xC = "user-magnifying-glass",
      DC = "eyes",
      qC = "tree-christmas",
      fC = {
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

    function HC(ss) {
      return ss && fC[ss] || "snowflake"
    }
    const TC = "SecretSantaDistrictBanner",
      MC = {
        animationDuration: "2200ms"
      },
      wC = (0, os.memo)((function(ss) {
        let {
          controller: Cs
        } = ss;
        const {
          t: ts
        } = (0, xs.F)(), ks = (0, qs.g)(Ss, Cs.district.getBanner());
        return ks ? (0, is.jsxs)("div", {
          className: Os()(TC, `District-${ks.key}`),
          style: MC,
          children: [(0, is.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, is.jsx)(Is.c, {
              name: HC(ks.key)
            })
          }), ts(`secretSantaHud:district_${ks.key}`)]
        }, ks.seq) : null
      }));
    var XC = ts(2418),
      AC = ts(1469);
    const SC = "\x01",
      uC = "\x02";

    function nC(ss) {
      let {
        scarf: Cs,
        className: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)();
      return (0, is.jsxs)("span", {
        className: Os()("SecretSantaScarf", `Scarf-${Cs}`, ts),
        children: [(0, is.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), ks(`secretSantaHud:scarfName_${Cs}`)]
      })
    }
    const vC = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function lC(ss) {
      let {
        hat: Cs,
        className: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)();
      return (0, is.jsxs)("span", {
        className: Os()("SecretSantaHat", `Hat-${Cs}`, ts),
        children: [(0, is.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: vC[Cs],
          alt: "",
          draggable: !1
        }), ks(`secretSantaHud:hatName_${Cs}`)]
      })
    }

    function VC(ss) {
      let {
        scarf: Cs,
        hat: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)();
      return (0, is.jsx)(is.Fragment, {
        children: GC(ks("secretSantaHud:lookName", {
          scarf: SC,
          hat: uC
        }), (0, is.jsx)(nC, {
          scarf: Cs
        }), (0, is.jsx)(lC, {
          hat: ts
        }))
      })
    }

    function GC(ss) {
      for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
      const Es = [];
      return ss.split(SC).forEach(((ss, Cs) => {
        Cs > 0 && Es.push(ts[0]), ss.split(uC).forEach(((ss, Cs) => {
          Cs > 0 && Es.push(ts[1]), Es.push(ss)
        }))
      })), Es.map(((ss, Cs) => (0, is.jsx)(os.Fragment, {
        children: ss
      }, Cs)))
    }
    const aC = {
        circle: {
          icon: xC,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: xC,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: qC,
          text: "secretSantaHud:targetLit"
        }
      },
      FC = (0, os.memo)((function(ss) {
        var Cs, ts, ks;
        let {
          controller: Es,
          market: Ps,
          hint: zs,
          nextHintAt: hs,
          pulse: ps,
          rush: Ds
        } = ss;
        const {
          t: qs
        } = (0, xs.F)(), fs = (0, XC.g)("hiddenPlayerNames"), Hs = null !== (Cs = null === zs || void 0 === zs ? void 0 : zs.santaHintState) && void 0 !== Cs ? Cs : "none", Ts = null !== (ts = null === zs || void 0 === zs ? void 0 : zs.santaHintTargetName) && void 0 !== ts ? ts : null, Ms = null !== Ts && (0, is.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, AC.e)(Ts, fs)
        }), ws = "hunting" === Hs && null !== zs, Xs = ws && !0 === zs.santaHintTreeLit, As = function(ss, Cs) {
          const [ts, ks] = (0, os.useState)(null);
          Cs && (null === ts || void 0 === ts ? void 0 : ts.contract) !== ss && ks({
            contract: ss,
            until: performance.now() + 1e4
          });
          const Es = (null === ts || void 0 === ts ? void 0 : ts.contract) === ss ? ts.until : 0,
            Ps = (0, zC.l)(Es);
          0 !== Es && 0 === Ps && ks({
            contract: ss,
            until: 0
          });
          return Cs && Ps > 0
        }(null !== (ks = null === zs || void 0 === zs ? void 0 : zs.santaHintContract) && void 0 !== ks ? ks : 0, ws && zs.santaHintCircleR > 0 && !Xs && !Ds), Ss = ws && !0 === zs.santaHintCatchUp;
        let us, ns = `${Hs}-${null!==Ts&&void 0!==Ts?Ts:""}`;
        if (zs && "none" !== Hs && Ms)
          if ("lost" === Hs) us = (0, is.jsxs)(is.Fragment, {
            children: [(0, is.jsx)(Is.c, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", GC(qs("secretSantaHud:lostLine", {
              name: SC
            }), Ms)]
          });
          else if (null !== zs.santaHintScarf) {
          var vs, ls;
          ns += `-scarf-${zs.santaHintScarf}-${null!==(vs=zs.santaHintHat)&&void 0!==vs?vs:""}`, us = GC(qs("secretSantaHud:lookingFor", {
            name: SC,
            clue: uC
          }), Ms, (0, is.jsx)(bC, {
            scarf: zs.santaHintScarf,
            hat: null !== (ls = zs.santaHintHat) && void 0 !== ls ? ls : null
          }))
        } else {
          const ss = null === Ps || void 0 === Ps ? void 0 : Ps.santaMarketDistricts[zs.santaHintDistrict];
          ns += `-district-${null!==ss&&void 0!==ss?ss:"?"}`, us = GC(qs("secretSantaHud:findIn", {
            name: SC,
            district: uC
          }), Ms, (0, is.jsxs)("span", {
            className: Os()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ss && `District-${ss}`),
            children: [(0, is.jsx)(Is.c, {
              name: HC(ss)
            }), " ", void 0 !== ss ? qs(`secretSantaHud:district_${ss}`) : "?"]
          }))
        } else us = qs("secretSantaHud:finding");
        const [Vs, Gs] = (0, os.useState)({
          key: ns,
          pulse: ps
        });
        Vs.key !== ns && Gs({
          key: ns,
          pulse: ps
        });
        const as = Vs.key === ns && ps !== Vs.pulse;
        return (0, is.jsxs)("div", {
          className: Os()("SecretSantaTarget", `State-${Hs}`),
          children: [us, "hunting" === Hs && (0, is.jsxs)(is.Fragment, {
            children: [(0, is.jsx)(BC, {
              controller: Es,
              nextHintAt: hs,
              note: Xs ? "lit" : As ? Ss ? "catchUp" : "circle" : null
            }), as && (0, is.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, ps)]
          })]
        }, ns)
      }));

    function BC(ss) {
      let {
        controller: Cs,
        nextHintAt: ts,
        note: ks
      } = ss;
      const {
        t: Es
      } = (0, xs.F)(), Ps = (0, zC.l)(ts), [Os, zs] = (0, os.useState)(null), [hs, ps] = (0, os.useState)(null);
      (0, os.useLayoutEffect)((() => {
        if (!Os) return;
        const ss = () => {
          const ss = Os.offsetWidth,
            Cs = Os.offsetHeight;
          ps((ts => ts && ts.width === ss && ts.height === Cs ? ts : {
            width: ss,
            height: Cs
          }))
        };
        ss();
        const Cs = new ResizeObserver(ss);
        return Cs.observe(Os), () => {
          Cs.disconnect()
        }
      }), [Os]);
      return (0, is.jsxs)(is.Fragment, {
        children: [(0, is.jsx)("div", {
          ref: zs,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: hs && hs.width > 8 && hs.height > 8 && (0, is.jsx)("svg", {
            viewBox: `0 0 ${hs.width} ${hs.height}`,
            children: (0, is.jsx)("path", {
              ref: Cs.bindCountdown,
              d: `M${hs.width/2} 2H${hs.width-2}V${hs.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === ks ? (0, is.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, is.jsx)(Is.c, {
            name: "arrows-rotate"
          }), " ", Es("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Ps)
          })]
        }) : (0, is.jsx)(cC, {
          kind: ks
        }, ks)]
      })
    }

    function bC(ss) {
      let {
        scarf: Cs,
        hat: ts
      } = ss;
      return (0, is.jsxs)(is.Fragment, {
        children: [(0, is.jsx)(nC, {
          scarf: Cs,
          className: "SecretSantaClueChip"
        }), null !== ts && (0, is.jsxs)(is.Fragment, {
          children: [(0, is.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, is.jsx)(lC, {
            hat: ts,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function cC(ss) {
      let {
        kind: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)(), {
        icon: ks,
        text: os
      } = aC[Cs];
      return (0, is.jsxs)("div", {
        className: Os()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Cs}`),
        children: [(0, is.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, is.jsx)(Is.c, {
            name: ks
          })
        }), " ", ts(os)]
      })
    }
    const KC = "SecretSantaTip",
      RC = (0, os.memo)((function(ss) {
        let {
          controller: Cs
        } = ss;
        const {
          t: ts
        } = (0, xs.F)(), ks = (0, qs.g)(Gs, Cs.tips.getShown());
        return ks ? (0, is.jsxs)("div", {
          className: KC,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, is.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, is.jsx)(Is.c, {
              name: vs[ks.tip]
            })
          }), (0, is.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, is.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, is.jsx)(Is.c, {
                name: "lightbulb"
              }), " ", ts("secretSantaHud:tipTitle")]
            }), (0, is.jsx)("span", {
              className: "SecretSantaTipLine",
              children: ts(`secretSantaHud:tip_${ks.tip}`)
            })]
          })]
        }, ks.id) : null
      })),
      LC = "SecretSantaRushBanner",
      gC = {
        animationDuration: "4500ms"
      },
      UC = (0, os.memo)((function(ss) {
        let {
          shownAt: Cs
        } = ss;
        const {
          t: ts
        } = (0, xs.F)(), ks = (0, zC.l)(0 === Cs ? 0 : Cs + 4500);
        return 0 === Cs || 0 === ks ? null : (0, is.jsxs)("div", {
          className: LC,
          style: gC,
          children: [(0, is.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, is.jsx)(Is.c, {
              name: "bells"
            })
          }), (0, is.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, is.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: ts("secretSantaHud:rushTitle")
            }), (0, is.jsx)("span", {
              className: "SecretSantaRushLine",
              children: ts("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function yC(ss) {
      let {
        litAt: Cs,
        hunters: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)(), os = (0, zC.l)(Cs);
      return (0, is.jsxs)("span", {
        className: Os()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: os <= 0
        }),
        children: [(0, is.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, is.jsx)(Is.c, {
            name: qC
          })
        }), " ", os > 0 ? ks("secretSantaHud:treeLightsOn", {
          seconds: os
        }) : ks(ts > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function WC(ss) {
      let {
        on: Cs
      } = ss;
      return (0, is.jsx)("span", {
        className: Os()("SecretSantaTreeLightString", {
          On: Cs
        }),
        "aria-hidden": "true"
      })
    }
    const iC = (0, os.memo)((function(ss) {
      var Cs, ts;
      let {
        controller: os,
        market: Es,
        hint: Ps,
        pulse: zs,
        treeLightsOn: hs,
        santaDistricts: ps
      } = ss;
      const {
        t: Ds
      } = (0, xs.F)(), qs = null !== (Cs = null === Ps || void 0 === Ps ? void 0 : Ps.santaHintState) && void 0 !== Cs ? Cs : "none", fs = "hunting" === qs && Ps ? Ps.santaHintDistrict : -1, Hs = null !== (ts = null === Es || void 0 === Es ? void 0 : Es.santaMarketDistricts) && void 0 !== ts ? ts : ks, Ts = "hunting" === qs && Es && Ps ? function(ss, Cs) {
        const {
          santaHintCircleX: ts,
          santaHintCircleZ: ks,
          santaHintCircleR: os,
          santaHintContract: Es
        } = Cs;
        if (null === ts || null === ks || os <= 0) return null;
        const [Ps, Os] = ws(ss, ts, ks), zs = 200 * os / ss.santaMarketSize, hs = ZC(Ps), ps = Math.sqrt(Math.max(0, (zs / 2) ** 2 - (hs - Ps) ** 2)), xs = ZC(Os - ps >= 9 ? Os - ps : Os + ps);
        return {
          left: Ps,
          top: Os,
          size: zs,
          contract: Es,
          badgeLeft: hs,
          badgeTop: xs
        }
      }(Es, Ps) : null;
      return (0, is.jsxs)("div", {
        ref: os.bindMap,
        className: Os()("SecretSantaMinimap", `State-${qs}`, {
          WithCircle: null !== Ts
        }),
        children: [(0, is.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, is.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Hs.map(((ss, Cs) => (0, is.jsxs)("div", {
            className: Os()("SecretSantaDistrict", `District-${ss}`, {
              Target: Cs === fs
            }),
            "data-district": Cs,
            children: [(0, is.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, is.jsx)(Is.c, {
                name: HC(ss)
              })
            }), (0, is.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Ds(`secretSantaHud:district_${ss}`)
            }), "greatTree" === ss && (0, is.jsx)(WC, {
              on: hs
            })]
          }, ss)))
        }), fs >= 0 && (0, is.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: rC(fs),
          children: [(0, is.jsx)("div", {
            ref: os.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, is.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, zs)]
        }), ps.map((ss => (0, is.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: rC(ss),
          "aria-label": Ds("secretSantaHud:santaArea"),
          children: (0, is.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, is.jsx)(Is.c, {
              name: DC
            })
          })
        }, ss))), Ts && (0, is.jsxs)("div", {
          ref: os.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, is.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Ts.left}%`,
              top: `${Ts.top}%`,
              width: `${Ts.size}%`,
              height: `${Ts.size}%`
            }
          }, Ts.contract), (0, is.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Ts.badgeLeft}%`,
              top: `${Ts.badgeTop}%`
            },
            children: (0, is.jsx)(Is.c, {
              name: xC
            })
          }, `badge-${Ts.contract}`)]
        }), (0, is.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, is.jsx)("div", {
            ref: os.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, is.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, is.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, is.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, is.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === qs && (0, is.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, is.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, is.jsx)(Is.c, {
              name: "snowflake"
            })
          }), (0, is.jsx)("span", {
            className: "SmallTextBold",
            children: Ds("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function rC(ss) {
      const [Cs, ts] = Xs(ss);
      return {
        left: `${Cs}%`,
        top: `${ts}%`
      }
    }

    function ZC(ss) {
      return Math.min(91, Math.max(9, ss))
    }

    function QC(ss) {
      let {
        bells: Cs
      } = ss;
      return (0, is.jsx)("div", {
        className: Os()("SecretSantaFrost", `Bells-${Cs}`),
        "aria-hidden": "true",
        children: (0, is.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function JC(ss) {
      let {
        bells: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)();
      return (0, is.jsxs)("span", {
        className: Os()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Cs}`),
        children: [(0, is.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, is.jsx)(Is.c, {
            name: "bell"
          })
        }), " ", ts(2 === Cs ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const IC = [],
      YC = [TC, LC, KC];

    function dC(ss) {
      var Cs, ts;
      let {
        controller: ks
      } = ss;
      const os = (0, qs.g)(cs, ks.getView());
      return (0, is.jsxs)(is.Fragment, {
        children: [os.shown && (0, is.jsx)(QC, {
          bells: os.bells
        }), (0, is.jsx)("div", {
          ref: ks.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, is.jsx)(hC, {
          controller: ks,
          naughtyEndsAt: os.naughtyEndsAt
        }), os.shown && (0, is.jsxs)(is.Fragment, {
          children: [(0, is.jsx)(Ct, {
            controller: ks,
            status: os.status,
            endsAt: os.endsAt,
            bells: os.bells,
            treeLitAt: os.treeLitAt,
            rush: os.rush,
            rushBannerAt: os.rushBannerAt
          }), (0, is.jsx)(eC, {
            controller: ks,
            market: os.market,
            hint: os.hint,
            pulse: os.pulse,
            treeLightsOn: 0 !== os.treeLitAt,
            rush: os.rush,
            santaDistricts: null !== (Cs = null === (ts = os.status) || void 0 === ts ? void 0 : ts.santaStatusSantaDistricts) && void 0 !== Cs ? Cs : IC
          }), (0, is.jsx)(EC.d, {
            children: (0, is.jsx)(FC, {
              controller: ks,
              market: os.market,
              hint: os.hint,
              nextHintAt: os.nextHintAt,
              pulse: os.pulse,
              rush: os.rush
            })
          })]
        })]
      })
    }

    function eC(ss) {
      let {
        controller: Cs,
        market: ts,
        hint: ks,
        pulse: Es,
        treeLightsOn: Ps,
        rush: zs,
        santaDistricts: hs
      } = ss;
      const {
        t: ps
      } = (0, xs.F)(), [Ds, qs] = (0, os.useState)(null);
      (0, ds.m)(Ds, NC);
      const fs = zs ? hs : IC;
      return (0, is.jsx)("div", {
        ref: qs,
        className: Os()("SecretSantaMapPanel", {
          WithLegendRoom: zs
        }),
        children: (0, is.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, is.jsx)(iC, {
            controller: Cs,
            market: ts,
            hint: ks,
            pulse: Es,
            treeLightsOn: Ps,
            santaDistricts: fs
          }), zs && (0, is.jsxs)("div", {
            className: Os()("SecretSantaMapLegend", {
              Empty: 0 === fs.length
            }),
            children: [(0, is.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, is.jsx)(Is.c, {
                name: DC
              })
            }), (0, is.jsx)("span", {
              children: ps("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function NC(ss) {
      const Cs = () => {
        const Cs = ss.getBoundingClientRect();
        let ts = 0;
        for (const ss of st()) ss.left < Cs.right && ss.right > Cs.left && (ts = Math.max(ts, ss.bottom));
        const ks = (0, ds.g)(Cs.left, Cs.right, ts);
        mC(ss, "--ss-map-top", ts + 6), mC(ss, "--ss-map-bottom", null === ks ? null : (0, ds.e)(ss) - ks + 6)
      };
      Cs();
      const ts = jC(Cs);
      return {
        layout: Cs,
        clear: () => {
          ts(), ss.style.removeProperty("--ss-map-top"), ss.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function mC(ss, Cs, ts) {
      const ks = null === ts ? "" : `${Math.ceil(ts)}px`;
      ss.style.getPropertyValue(Cs) !== ks && ss.style.setProperty(Cs, ks)
    }

    function jC(ss) {
      const Cs = document.querySelector(`.${PC.f}`),
        ts = new ResizeObserver(ss);
      for (const Es of [document.querySelector(`.${PC.e}`), Cs]) Es && ts.observe(Es);
      const ks = new MutationObserver(ss),
        os = null === Cs || void 0 === Cs ? void 0 : Cs.querySelector(".TopRightElementsRight");
      return os && ks.observe(os, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        ts.disconnect(), ks.disconnect()
      }
    }

    function st() {
      const ss = `.${PC.f}`,
        Cs = document.querySelectorAll(`.${PC.e}, ${ss} .TopRightIcon:not(.TopRightTray *), ${ss} .CondensedSocialBarInner`);
      return Array.from(Cs, (ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0 && ss.height > 0))
    }
    const Ct = (0, os.memo)((function(ss) {
      let {
        controller: Cs,
        status: ts,
        endsAt: ks,
        bells: Es,
        treeLitAt: Ps,
        rush: Os,
        rushBannerAt: zs
      } = ss;
      const {
        t: hs
      } = (0, xs.F)(), [ps, Ds] = (0, os.useState)(null);
      return function(ss) {
        (0, os.useLayoutEffect)((() => {
          if (!ss) return;
          const Cs = document.documentElement;
          let ts = 0,
            ks = window.innerWidth;
          const os = () => {
              ss.style.removeProperty("top");
              const ks = st(),
                os = Array.from(ss.children).filter((ss => ss instanceof HTMLElement && !YC.some((Cs => ss.classList.contains(Cs))))),
                Es = ss.getBoundingClientRect(),
                Ps = os.map((ss => {
                  const Cs = Es.left + ss.offsetLeft,
                    ts = Es.top + ss.offsetTop;
                  return {
                    left: Cs,
                    right: Cs + ss.offsetWidth,
                    top: ts,
                    bottom: ts + ss.offsetHeight
                  }
                }));
              let Os = 0;
              for (let ss = 0; ss < ks.length; ss++) {
                let ss = Os;
                for (const Cs of Ps)
                  for (const ts of ks) {
                    Cs.left < ts.right + PC.d && Cs.right > ts.left - PC.d && Cs.top + Os < ts.bottom + 4 && Cs.bottom + Os > ts.top && (ss = Math.max(ss, Math.ceil(ts.bottom + 4 - Cs.top)))
                  }
                if (ss === Os) break;
                Os = ss
              }
              Os > 0 && (ss.style.top = `${ss.getBoundingClientRect().top+Os}px`);
              const zs = Math.max(0, ...Ps.map((ss => ss.bottom - Es.top)));
              (0, OC.h)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (ts = Math.max(ts, Math.ceil(ss.getBoundingClientRect().top + zs)), Cs.style.setProperty("--ss-top-bar-bottom", `${ts}px`))
            },
            Es = () => {
              window.innerWidth !== ks && (ks = window.innerWidth, ts = 0), os()
            };
          os();
          const Ps = new ResizeObserver(os);
          Ps.observe(ss);
          const Os = jC(os),
            zs = new MutationObserver((ss => {
              ss.some((ss => {
                const Cs = ss.target instanceof Element ? ss.target : ss.target.parentElement;
                return !(null !== Cs && void 0 !== Cs && Cs.closest(".SecretSantaClock"))
              })) && os()
            }));
          zs.observe(ss, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const hs = new MutationObserver((ss => {
              ss.some((ss => ss.target instanceof Element && ss.target.classList.contains("Chat"))) && os()
            })),
            ps = document.querySelector(".TopLeftElements");
          return ps && hs.observe(ps, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Es), () => {
            Ps.disconnect(), Os(), zs.disconnect(), hs.disconnect(), window.removeEventListener("resize", Es), Cs.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ss])
      }(ps), (0, is.jsxs)("div", {
        ref: Ds,
        className: "SecretSantaTop",
        children: [(0, is.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, is.jsx)(tt, {
            endsAt: ks,
            rush: Os
          }), ts && (0, is.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, is.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, is.jsx)(Is.c, {
                name: "star"
              }), " ", ts.santaStatusPoints]
            }, ts.santaStatusPoints), (0, is.jsx)("span", {
              className: "SecretSantaRank",
              children: hs("secretSantaHud:rank", {
                rank: ts.santaStatusRank,
                players: ts.santaStatusPlayers
              })
            })]
          })]
        }), ts && (0, is.jsx)(kt, {
          status: ts,
          bells: Es,
          treeLitAt: Ps
        }), (0, is.jsx)(wC, {
          controller: Cs
        }), (0, is.jsx)(UC, {
          shownAt: zs
        }), (0, is.jsx)(RC, {
          controller: Cs
        })]
      })
    }));

    function tt(ss) {
      let {
        endsAt: Cs,
        rush: ts
      } = ss;
      const ks = (0, zC.l)(Cs);
      return 0 === Cs ? (0, is.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, is.jsxs)("span", {
        className: Os()("SecretSantaClock", {
          Rush: ts,
          Urgent: ks <= 30
        }),
        children: [(0, is.jsx)(Is.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, is.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, zC.e)(ks)
        }, ts ? ks : void 0)]
      })
    }
    const kt = (0, os.memo)((function(ss) {
      let {
        status: Cs,
        bells: ts,
        treeLitAt: ks
      } = ss;
      const {
        t: os
      } = (0, xs.F)(), Es = Math.min(2, Math.max(0, Cs.santaStatusHunters)), Ps = Cs.santaStatusScarf, Os = (0, is.jsx)(VC, {
        scarf: Ps,
        hat: Cs.santaStatusHat
      });
      let zs = (0, is.jsx)("span", {
        children: GC(os("secretSantaHud:youWearLook", {
          look: SC
        }), Os)
      });
      if (Cs.santaStatusKnown) {
        const ss = Cs.santaStatusHatKnown ? GC(os("secretSantaHud:spottedLook", {
          look: SC
        }), Os) : GC(os("secretSantaHud:spottedScarf", {
          scarf: SC
        }), (0, is.jsx)(nC, {
          scarf: Ps
        }));
        zs = (0, is.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, is.jsx)(Is.c, {
            name: "eye"
          }), " ", ss]
        })
      }
      let hs = null;
      return 0 !== ks ? hs = (0, is.jsx)(yC, {
        litAt: ks,
        hunters: Es
      }) : 0 !== ts ? hs = (0, is.jsx)(JC, {
        bells: ts
      }) : Es > 0 && (hs = (0, is.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, is.jsx)(Is.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", os(1 === Es ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, is.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [hs, zs]
      }, Es)
    }));
    var ot = ts(3402);
    const Et = [226, 36, 52],
      Pt = [246, 250, 255],
      Ot = [168, 214, 255],
      zt = [24, 24, 28],
      ht = [44, 44, 50],
      pt = [112, 112, 122],
      xt = [255, 112, 36];

    function Dt(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ss[0], ss[1], ss[2], ts],
        maxColor: [Cs[0], Cs[1], Cs[2], ts]
      }, {
        timeFraction: 1,
        minColor: [ss[0], ss[1], ss[2], 0],
        maxColor: [Cs[0], Cs[1], Cs[2], 0]
      }]
    }

    function qt(ss, Cs, ts) {
      let [ks, os, Es] = ss;
      return {
        pos1: [ks - Cs, os, Es - Cs],
        pos2: [ks + Cs, os + ts, Es + Cs]
      }
    }

    function ft(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ts = .45 * Cs;
      return [{
        texture: "square_particle",
        ...qt(ss, ts, 1.4 * Cs),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Cs,
        maxSize: .34 * Cs,
        manualEmitCount: Math.round(26 * Cs),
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
        colorGradients: Dt(ht, pt, .95),
        hideDist: 48,
        blendMode: ot.g.Standard
      }, {
        texture: "square_particle",
        ...qt(ss, .6 * ts, 1.2 * Cs),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Cs),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [zt[0], zt[1], zt[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [zt[0], zt[1], zt[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: ot.g.Standard
      }, {
        texture: "glint",
        ...qt(ss, .7 * ts, 1.2 * Cs),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Cs),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Dt(xt, Et),
        hideDist: 48,
        blendMode: ot.g.Add
      }]
    }

    function Ht(ss, Cs) {
      return {
        texture: "glint",
        ...qt(ss, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Cs,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Dt(Pt, Ot),
        hideDist: 16,
        blendMode: ot.g.Add
      }
    }
    var Tt = ts(91);
    const Mt = "harp_pling",
      wt = "cloth1",
      Xt = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      At = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      St = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      ut = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      nt = "keysJingle",
      vt = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      lt = [.6, 1.35],
      Vt = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Gt(ss, Cs) {
      return 1 === Cs ? ss : {
        ...ss,
        manualEmitCount: Math.max(1, Math.round(ss.manualEmitCount * Cs))
      }
    }
    class Ft {
      constructor(ss, Cs) {
        this.api = ss, this.localPlayerId = Cs, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Tt.isMobile)() ? .6 : 1, ss.preloadSounds([Mt, nt, wt])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ss) {
        const Cs = this.hint;
        this.hint = ss, "none" !== ss.santaHintState && (Cs && Cs.santaHintContract === ss.santaHintContract ? null === Cs.santaHintScarf && null !== ss.santaHintScarf ? this.play(At) : null === Cs.santaHintHat && null !== ss.santaHintHat && this.play(St) : this.play(Xt))
      }
      receiveStatus(ss) {
        (ss.santaStatusKnown && !this.spotted || ss.santaStatusHatKnown && !this.hatSpotted) && this.play(ut), this.spotted = ss.santaStatusKnown, this.hatSpotted = ss.santaStatusHatKnown;
        const Cs = !0 === ss.santaStatusRush;
        if (Cs !== this.rush) {
          if (this.rush = Cs, Cs) {
            const [ss, Cs] = lt;
            this.api.playSound(this.localPlayerId, nt, ss, Cs), this.play(Vt)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, wt, .5, 1.2)
      }
      setBells(ss) {
        this.bells = ss;
        const Cs = vt[ss],
          [ts, ks] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ss, os) => {
          var Es;
          const [Ps, Os] = null !== (Es = Cs[os]) && void 0 !== Es ? Es : [0, 1], zs = Math.min(1, Ps * ts), hs = Os * ks;
          var ps;
          (0 === zs && ss.target > 0 && ss.sound && this.stopLater(ss), ss.target = zs, zs > 0 && hs !== ss.rate) && (ss.rate = hs, null === (ps = ss.sound) || void 0 === ps || ps.rate(hs))
        }))
      }
      receiveFx(ss) {
        let {
          santaFxKind: Cs,
          santaFxAt: ts
        } = ss;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Cs) ts && this.burst(ft(ts));
          else if ("toTunnel" === Cs) this.later(300, (() => {
          const [ss, Cs, ts] = this.ahead();
          this.burst([Ht([ss, Cs - 1, ts], 36)])
        }));
        else {
          const [ss, Cs, ts] = this.ahead();
          this.burst(ft([ss, Cs - .6, ts], .8))
        }
      }
      frame(ss) {
        const {
          cameraPosition: Cs,
          cameraDirection: ts
        } = ss;
        this.camera[0] = Cs[0], this.camera[1] = Cs[1], this.camera[2] = Cs[2], this.look[0] = ts[0], this.look[1] = ts[1], this.look[2] = ts[2];
        const ks = performance.now(),
          os = Math.min(.1, (ks - (this.lastFrameAt || ks)) / 1e3);
        this.lastFrameAt = ks;
        for (const Ps of this.layers) {
          if (0 === Ps.volume && 0 === Ps.target && !Ps.sound) continue;
          Ps.target > 0 && !Ps.sound && (Ps.sound = this.api.playSound(this.localPlayerId, nt, 0, Ps.rate, void 0, !0));
          const ss = (Ps.target > Ps.volume ? 3 : 1.2) * os;
          var Es;
          if (Ps.volume = Ps.target > Ps.volume ? Math.min(Ps.target, Ps.volume + ss) : Math.max(Ps.target, Ps.volume - ss), Ps.volume <= 0 && 0 === Ps.target) this.silence(Ps);
          else null === (Es = Ps.sound) || void 0 === Es || Es.setRelativeVolume(Ps.volume)
        }
      }
      dispose() {
        for (const ss of this.timers) window.clearTimeout(ss);
        this.timers.clear();
        for (const ss of this.layers) ss.target = 0, this.silence(ss)
      }
      silence(ss) {
        var Cs;
        null === (Cs = ss.sound) || void 0 === Cs || Cs.stop(), ss.sound = null, ss.volume = 0
      }
      stopLater(ss) {
        const Cs = ss.sound,
          ts = window.setTimeout((() => {
            this.timers.delete(ts), ss.sound === Cs && 0 === ss.target && this.silence(ss)
          }), ss.volume / 1.2 * 1e3 + 150);
        this.timers.add(ts)
      }
      ahead() {
        const [ss, Cs, ts] = this.camera, [ks, os, Es] = this.look;
        return [ss + 1.8 * ks, Cs + 1.8 * os - .35, ts + 1.8 * Es]
      }
      later(ss, Cs) {
        const ts = window.setTimeout((() => {
          this.timers.delete(ts), Cs()
        }), ss);
        this.timers.add(ts)
      }
      play(ss) {
        for (const [Cs, ts, ks] of ss) 0 === Cs ? this.api.playSound(this.localPlayerId, Mt, ts, ks) : this.later(Cs, (() => {
          this.api.playSound(this.localPlayerId, Mt, ts, ks)
        }))
      }
      burst(ss) {
        for (const Cs of ss) this.api.playParticleEffect(Gt(Cs, this.particleShare))
      }
    }
    class Bt {
      constructor(ss) {
        this.api = ss, this.wait = null
      }
      sD(ss) {
        const Cs = performance.now();
        this.wait = {
          min: ss.santaFlyoverMin,
          max: ss.santaFlyoverMax,
          start: ss.santaFlyoverStart,
          until: Cs + ss.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Cs
        }
      }
      frame(ss) {
        const Cs = this.wait;
        if (!Cs) return;
        const ts = performance.now(),
          ks = ts - Cs.lastFrameAt;
        Cs.lastFrameAt = ts, ts > Cs.until ? this.wait = null : null !== Cs.loadedAt ? (Cs.settledFrames = ks <= 60 ? Cs.settledFrames + 1 : 0, Cs.settledFrames >= 6 && ts - Cs.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ss && this.isLoaded(Cs, ss) && (Cs.loadedAt = ts)
      }
      isLoaded(ss, Cs) {
        let {
          min: ts,
          max: ks,
          start: os
        } = ss;
        if (Cs[0] < ts[0] || Cs[0] > ks[0] || Cs[2] < ts[2] || Cs[2] > ks[2]) return !1;
        const Es = sC.f.Zx,
          Ps = ss => ss.map((ss => Math.floor(ss / Es))),
          Os = [Ps(Cs), Ps(os)],
          [zs, hs] = [Ps(ts), Ps(ks)];
        for (let ps = zs[0]; ps <= hs[0]; ps++)
          for (let ss = zs[1]; ss <= hs[1]; ss++)
            for (let Cs = zs[2]; Cs <= hs[2]; Cs++) {
              if (Os.some((ts => {
                  let [ks, os, Es] = ts;
                  return (ps - ks) ** 2 + (ss - os) ** 2 + (Cs - Es) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(ps * Es, ss * Es, Cs * Es)) return !1
            }
        return !0
      }
    }
    var bt = ts(42061),
      ct = ts(1540);
    class Kt {
      constructor(ss) {
        this.api = ss, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Rx()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Rx()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Rx()
      }
      resend() {
        this.sent = null, this.Rx()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Rx() {
        var ss, Cs, ts;
        const ks = (0, ct.V)().gameRender(),
          os = null !== (ss = null === (Cs = null !== (ts = null === ks || void 0 === ks ? void 0 : ks.backing) && void 0 !== ts ? ts : null === ks || void 0 === ks ? void 0 : ks.canvas) || void 0 === Cs ? void 0 : Cs.width) && void 0 !== ss ? ss : 0;
        if (os <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Es = window.innerWidth / window.innerHeight,
          Ps = (0, bt.b)(os),
          Os = this.sent;
        if (Os && Math.abs(Es / Os.aspect - 1) < .02 && Math.abs(Ps / Os.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Es,
          tagScale: Ps
        };
        const zs = {
          santaViewAspect: Es,
          santaTagScale: Ps
        };
        this.api.sendMessageToServer("secretSantaView", zs)
      }
    }
    var Rt = ts(42775),
      Lt = ts(42781),
      gt = ts(39658);
    const Ut = [{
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
      yt = (0, os.memo)((function() {
        const {
          t: ss
        } = (0, xs.F)();
        return (0, is.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Ut.map((Cs => {
            let {
              icon: ts,
              title: ks,
              line: os,
              points: Es
            } = Cs;
            return (0, is.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, is.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, is.jsx)(Is.c, {
                  name: ts
                })
              }), (0, is.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, is.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ss(ks)
                }), (0, is.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ss(os, {
                    points: Es
                  })
                })]
              })]
            }, ks)
          })), (0, is.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, is.jsx)(Is.c, {
              name: "coins",
              fixedWidth: !0
            }), (0, is.jsx)("span", {
              children: ss("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Wt = "secretSantaIntroShown";
    class it {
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
        const Cs = performance.now(),
          ts = this.snowAlpha(Cs);
        if ("off" === this.stage) {
          if (!(ts >= 1 && (!ss || Cs < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Cs)
        }
        const ks = Math.min(1, (Cs - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (ts >= 1) return void this.draw(ks);
          if (!(Cs < this.armedUntil)) return ts > 0 ? void this.draw(ks * ts) : (this.setStage("off", Cs), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Cs, ks)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Cs)), this.snowCleared ||= ts <= 0, !(Cs >= this.introUntil || this.snowCleared && ts > 0)) return void this.draw(ks);
          this.fadeOut(Cs, this.drawn)
        }
        const os = this.outFrom * (1 - (Cs - this.stageAt) / 200);
        os <= 0 && this.setStage("off", Cs), this.draw(Math.max(0, os))
      }
      closable(ss) {
        return "intro" === this.stage && ss - this.stageAt >= 1e3
      }
      setStage(ss, Cs) {
        this.stage = ss, this.stageAt = Cs, this.drawClosable(!1)
      }
      startIntro(ss, Cs) {
        const ts = this.introCount();
        ps.i.setItem(Wt, ts + 1), this.introUntil = ss + (ts < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ss), this.stageAt = ss - 300 * Cs
      }
      fadeOut(ss, Cs) {
        this.outFrom = Math.max(0, Cs), this.setStage("out", ss)
      }
      introCount() {
        var ss;
        return null !== (ss = ps.i.getItem(Wt)) && void 0 !== ss ? ss : 0
      }
      snowAlpha(ss) {
        var Cs, ts, ks, os;
        (null === (Cs = this.fade) || void 0 === Cs || !Cs.isConnected) && ss - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ss, this.fade = document.querySelector(`[${gt.d}]`));
        const Es = null === (ts = this.fade) || void 0 === ts ? void 0 : ts.style;
        if (!Es || "none" === Es.display) return 0;
        const Ps = null !== (ks = null === (os = Es.backgroundColor.match(/\d+/g)) || void 0 === os ? void 0 : os.slice(0, 3).map(Number)) && void 0 !== ks ? ks : [];
        return 3 === Ps.length && Ps.every((ss => ss >= 200)) && Number(Es.opacity) || 0
      }
      draw(ss) {
        const Cs = Math.round(100 * ss) / 100;
        this.element && Cs !== this.drawn && (this.drawn = Cs, this.element.style.opacity = String(Cs), this.element.style.display = Cs > 0 ? "flex" : "none")
      }
      drawClosable(ss) {
        this.element && ss !== this.drawnClosable && (this.drawnClosable = ss, this.element.classList.toggle("Closable", ss))
      }
    }
    const rt = (0, os.memo)((function(ss) {
        let {
          controller: Cs
        } = ss;
        const {
          t: ts
        } = (0, xs.F)(), {
          isTouchScreen: ks
        } = (0, zs.j)(["isTouchScreen"]), Es = (0, hs.z)();
        return (0, os.useEffect)((() => {
          const ss = () => {
            Cs.close()
          };
          return window.addEventListener("pointerdown", ss, !0), () => {
            window.removeEventListener("pointerdown", ss, !0)
          }
        }), [Cs]), (0, is.jsx)("div", {
          ref: Cs.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, is.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, is.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, is.jsx)(Is.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), ts("secretSantaHud:titleName")]
            }), (0, is.jsx)(yt, {}), !Es && (0, is.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, is.jsx)(Is.c, {
                name: ks ? "hand-back-point-up" : "computer-mouse"
              }), ts(ks ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Zt = "SecretSantaMode";

    function Qt(ss) {
      document.body.classList.toggle("SecretSantaPodium", ss)
    }
    const Jt = function(ss, Cs, ts, ks) {
      let {
        localPlayerId: Ps
      } = ks;
      const Os = new ys((() => {
          var ss;
          null === (ss = Ds) || void 0 === ss || ss.wrapStarted()
        })),
        zs = new it,
        hs = [0, 0, 0];
      let ps = null,
        xs = null,
        Ds = null,
        qs = null,
        fs = null,
        Hs = null,
        Ts = null,
        Ms = null;
      const ws = ss => {
          ps && null !== ss && ss !== Ps && !Ms && (Ms = {
            target: ss,
            at: performance.now(),
            first: null
          })
        },
        Xs = (ss, Cs) => {
          Ms = null, Os.pressGift(ss.at, Cs)
        },
        As = (ss, Cs, ts) => {
          const ks = [0, 0, 0];
          ts && ss.readDrawnPosition(Cs.target, ks) ? Cs.first ? Xs(Cs, function(ss, Cs, ts, ks) {
            const os = ts[0] - ss[0],
              Es = ts[1] - ss[1],
              Ps = ts[2] - ss[2],
              Os = Math.hypot(os, Es, Ps);
            return 0 === Os || ks <= 0 ? {
              distance: Os,
              awaySpeed: 0
            } : {
              distance: Os,
              awaySpeed: (os * (ts[0] - Cs[0]) + Es * (ts[1] - Cs[1]) + Ps * (ts[2] - Cs[2])) / Os / ks
            }
          }(ts, Cs.first.pos, ks, (performance.now() - Cs.first.at) / 1e3)) : Cs.first = {
            pos: ks,
            at: performance.now()
          } : Xs(Cs, null)
        };
      return {
        onCreate: ss => {
          ps = ss, document.body.classList.add(Zt), Ds = new Ft(ss, Ps), qs = new Rt.c(ss, Lt.d), fs = new Bt(ss), Hs = new Kt(ss);
          const Cs = new oC(ss, (Cs => {
            const ts = {
              santaGiveTarget: Cs
            };
            ss.sendMessageToServer("secretSantaGive", ts), ws(Cs)
          }));
          Ts = Cs, xs = (0, Es.S)((0, os.createElement)(os.Fragment, null, (0, os.createElement)(dC, {
            controller: Os
          }), (0, os.createElement)(Ns, {
            controller: Os,
            aim: Cs
          }), (0, os.createElement)(Zs, {
            controller: Os
          }), (0, os.createElement)(rt, {
            controller: zs
          })))
        },
        onClose: () => {
          var ss, Cs, ts, ks, os;
          document.body.classList.remove(Zt), Qt(!1), null === (ss = xs) || void 0 === ss || ss(), xs = null, Os.dispose(), null === (Cs = Ds) || void 0 === Cs || Cs.dispose(), Ds = null, null === (ts = qs) || void 0 === ts || ts.dispose(), qs = null, fs = null, null === (ks = Hs) || void 0 === ks || ks.dispose(), Hs = null, null === (os = Ts) || void 0 === os || os.dispose(), Ts = null, ps = null
        },
        onPlayerAltAction: (ss, Cs, ts, ks, os, Es) => {
          ws(Es)
        },
        onPlayerAttackEntity: (ss, Cs) => {
          ws(Cs)
        },
        onAfterRender: (ss, Cs) => {
          var ts, ks, os, Es, xs;
          const Hs = null !== (ts = ps) && void 0 !== ts && ts.readDrawnPosition(Ps, hs) ? hs : null;
          Ms && ps && As(ps, Ms, Hs), null === (ks = Ts) || void 0 === ks || ks.frame(Cs, Hs, Os.getView().naughtyEndsAt > performance.now()), Os.frame(Cs.cameraHeading, Hs), null === (os = Ds) || void 0 === os || os.frame(Cs), null === (Es = qs) || void 0 === Es || Es.onAfterRender(Cs.cameraPosition), null === (xs = fs) || void 0 === xs || xs.frame(Hs), zs.frame(Os.getView().shown)
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          var ts;
          if ("secretSantaHint" === ss) Os.receiveHint(Cs), null === (ts = Ds) || void 0 === ts || ts.receiveHint(Cs);
          else if ("secretSantaStatus" === ss) {
            var ks;
            Os.receiveStatus(Cs), null === (ks = Ds) || void 0 === ks || ks.receiveStatus(Cs)
          } else if ("secretSantaWrap" === ss) {
            Ms && Xs(Ms, null);
            const {
              santaWrapMs: ss,
              santaWrapDone: ts
            } = Cs;
            Os.receiveWrap(ss, ts)
          } else if ("secretSantaMarket" === ss) {
            var os;
            null === (os = Ds) || void 0 === os || os.reset(), Os.receiveMarket(Cs)
          } else if ("secretSantaBells" === ss) {
            var Es;
            const {
              santaBellsLevel: ss
            } = Cs;
            Os.receiveBells(ss), null === (Es = Ds) || void 0 === Es || Es.setBells(ss)
          } else if ("secretSantaFx" === ss) {
            var Ps;
            const ss = Cs;
            "toTunnel" === ss.santaFxKind && Os.snowBlink(), null === (Ps = Ds) || void 0 === Ps || Ps.receiveFx(ss)
          } else if ("secretSantaTip" === ss) Os.tips.sD(Cs.santaTipMoment);
          else if ("secretSantaFlyover" === ss) {
            var hs, xs;
            if (null === (hs = fs) || void 0 === hs || hs.sD(Cs), zs.receiveFlyover(Cs.santaFlyoverWaitMs), zs.isFirstMatches()) null === (xs = ps) || void 0 === xs || xs.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ss) {
            const {
              santaPodiumShown: ss
            } = Cs;
            var qs;
            if (Qt(ss), !ss) null === (qs = Hs) || void 0 === qs || qs.resend()
          }
        }
      }
    }
  },
  42061: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    const ks = 1400,
      os = .45;

    function Es(ss) {
      return ss < ks ? Math.pow(ks / ss, os) : 1
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);