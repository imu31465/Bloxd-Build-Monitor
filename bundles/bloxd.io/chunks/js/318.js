export const id = 318;
export const ids = [318];
export const modules = {
  43802: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => YG
    });
    const us = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var ns = Gs(67),
      cs = Gs(3925),
      Es = Gs(1294),
      Ks = Gs.n(Es),
      bs = Gs(22),
      os = Gs(1675),
      Zs = Gs(41),
      Us = Gs(1389),
      Ps = Gs(40404),
      xs = Gs(1730),
      qs = Gs(25);
    var ks = Gs(42516),
      Qs = Gs(42514);
    const Ms = 2 * Math.PI * 17;

    function ls(ss, ws, Gs) {
      const {
        santaMarketMinX: us,
        santaMarketMinZ: ns,
        santaMarketSize: cs
      } = ss;
      return (0, Qs.e)(ws, Gs, {
        mapMinX: us,
        mapMaxX: us + cs,
        mapMinZ: ns,
        mapMaxZ: ns + cs
      })
    }

    function Cs(ss) {
      const ws = 100 / 3;
      return [ss % 3 * ws, Math.floor(ss / 3) * ws]
    }

    function ms(ss, ws, Gs) {
      return function(ss, ws, Gs, us, ns) {
        const cs = Gs / 3,
          Es = ss => Math.min(2, Math.max(0, Math.floor(ss / cs)));
        return 3 * Es(ns - ws) + 2 - Es(us - ss)
      }(ss.santaMarketMinX, ss.santaMarketMinZ, ss.santaMarketSize, ws, Gs)
    }
    const gs = "secretSantaDistrictEntered",
      rs = "data-here";
    class Ds {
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
      update(ss, ws, Gs, us, ns) {
        const cs = performance.now(),
          Es = 100 / ss.santaMarketSize,
          Ks = 4 + .008 * Math.min(1e3, cs - this.lastAt),
          bs = Math.hypot(ws - this.lastLeft, Gs - this.lastTop) > Ks * Es;
        this.lastLeft = ws, this.lastTop = Gs, this.lastAt = cs;
        const os = bs ? -1 : this.here,
          Zs = function(ss, ws, Gs, us, ns) {
            if (ss >= 0) {
              const ws = 100 / 3,
                [cs, Es] = Cs(ss);
              if (Gs >= cs - ns && Gs <= cs + ws + ns && us >= Es - ns && us <= Es + ws + ns) return ss
            }
            return ws
          }(os, us, ws, Gs, 1.5 * Es);
        if (Zs !== this.here) {
          var Us, Ps;
          this.here = Zs;
          const ws = ss.santaMarketDistricts[Zs];
          os >= 0 && cs - (null !== (Us = this.bannerAt[Zs]) && void 0 !== Us ? Us : -1 / 0) >= 8e3 ? (this.bannerAt[Zs] = cs, this.bannerSeq++, this.setBanner({
            key: ws,
            seq: this.bannerSeq,
            at: cs
          })) : (null === (Ps = this.getBanner()) || void 0 === Ps ? void 0 : Ps.key) !== ws && this.setBanner(null)
        }
        var xs, qs;
        this.here !== this.drawnHere && (null === (xs = this.drawnCell) || void 0 === xs || xs.removeAttribute(rs), this.drawnCell = ns.querySelector(`[data-district="${this.here}"]`), null === (qs = this.drawnCell) || void 0 === qs || qs.setAttribute(rs, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ss) {
        null === ss && null === this.banner || (this.banner = ss, qs.j.bo(gs, ss))
      }
    }
    const ys = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      Fs = ["blend", "clues", "bells", "tree", "coal"],
      zs = "secretSantaGiftedTipNext";
    const Os = "secretSantaTipChanged";
    class Is {
      constructor() {
        this.shown = null, this.count = 0, this.Wn = null, this.hideTimer = null
      }
      Wo(ss) {
        this.clearTimers(), this.Wn = setTimeout((() => {
          var ws;
          this.Wn = null;
          const {
            tip: Gs,
            next: us
          } = function(ss, ws) {
            if ("caught" === ss || "coaled" === ss) return {
              tip: ss,
              next: ws
            };
            const Gs = ws % Fs.length;
            return {
              tip: Fs[Gs],
              next: Gs + 1
            }
          }(ss, null !== (ws = Zs.f.getItem(zs)) && void 0 !== ws ? ws : 0);
          "gifted" === ss && Zs.f.setItem(zs, us), this.showNow(Gs)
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
        ss !== this.shown && (this.shown = ss, qs.j.bo(Os, ss))
      }
      clearTimers() {
        this.Wn && (clearTimeout(this.Wn), this.Wn = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class es {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ss, this.minSpanMs = ws, this.element = null, this.animation = null
      }
      bind(ss, ws, Gs) {
        this.element = ss, this.run(ws, Gs)
      }
      run(ss) {
        var ws;
        let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (ws = this.animation) || void 0 === ws || ws.cancel(), this.animation = null, !this.element || null === ss) return;
        const us = Math.max(1, Gs, this.minSpanMs),
          ns = us - Gs,
          cs = ss => Math.max(0, Math.min(1, ss / us));
        this.animation = this.element.animate([this.at(cs(Math.max(0, ss) + ns)), this.at(cs(ns))], {
          duration: Math.max(1, ss),
          fill: "forwards"
        })
      }
    }

    function Bs() {
      return new es((ss => ({
        opacity: .5 + .5 * ss
      })), 5e3)
    }
    class Hs {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ss, ws, Gs) {
        var us, ns;
        this.forgetOldRoundTrips(ss);
        const cs = ss - this.lastPressAt;
        if (this.lastPressAt = ss, cs < this.quietMs() || this.awaitingTimedOut(ss) || "idle" !== this.state || Gs || ss < this.cooldownUntil || null === ws) return 0;
        const Es = Math.max(0, ws.awaySpeed) * ((null !== (us = this.averageRoundTrip) && void 0 !== us ? us : 300) / 1e3);
        return ws.oU + Es > 5 ? 0 : (this.state = "predicted", this.predictedAt = ss, 500 + (null !== (ns = this.averageRoundTrip) && void 0 !== ns ? ns : 0))
      }
      Wo(ss, ws, Gs) {
        const us = ws > 0 || !Gs,
          ns = "predicted" === this.state;
        return Gs && (this.cooldownUntil = ss + 1e3), us && ns ? this.learnRoundTrip(ss, ss - this.predictedAt) : us && this.awaitingTimedOut(ss) && (this.timedOutPressAt = null), ws > 0 ? (this.state = "confirmed", ns ? null : {
          kind: "start",
          ms: ws
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Gs
        })
      }
      expired(ss) {
        var ws;
        return !("predicted" !== this.state || ss - this.predictedAt < 1200 + (null !== (ws = this.averageRoundTrip) && void 0 !== ws ? ws : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ss, ss - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ss;
        const ws = this.recentRoundTrips.reduce(((ss, ws) => {
          let {
            ms: Gs
          } = ws;
          return Math.max(ss, Gs)
        }), null !== (ss = this.averageRoundTrip) && void 0 !== ss ? ss : 0);
        return Math.max(300, ws > 0 ? 1.5 * ws + 300 : 1e3)
      }
      awaitingTimedOut(ss) {
        return null !== this.timedOutPressAt && ss - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ss) {
        for (; this.recentRoundTrips.length > 0 && ss - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ss, ws) {
        const Gs = Math.min(2e3, Math.max(0, ws));
        this.averageRoundTrip = null === this.averageRoundTrip ? Gs : this.averageRoundTrip + .3 * (Gs - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ss,
          ms: Gs
        })
      }
    }
    const Ts = "secretSantaHudChanged",
      hs = "SecretSantaHudShown",
      Ss = "SecretSantaMatchOrFinish",
      ts = "SecretSantaNaughtyLock",
      Rs = ["Wrapping", "Naughty", "Cancelled"],
      Ws = {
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
    class Vs {
      constructor(ss) {
        this.onWrapStart = ss, this.view = Ws, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new es((ss => ({
          strokeDashoffset: 1 - ss
        }))), this.targetGlow = Bs(), this.circleFade = Bs(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Hs, this.district = new Ds, this.tips = new Is, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ss => {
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
          var ws;
          this.stopRing(), this.ring = ss, this.ringFill = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.querySelector(".SecretSantaRingFill")) && void 0 !== ws ? ws : null;
          const Gs = this.view.naughtyEndsAt - performance.now();
          ss && Gs > 0 && this.runRing("Naughty", Gs)
        }, this.bindFlash = ss => {
          var ws;
          null === (ws = this.flashAnimation) || void 0 === ws || ws.cancel(), this.flashAnimation = null, this.flash = ss
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ss) {
        this.district.reset(), this.tips.clear(), this.bo({
          ...this.view,
          market: ss,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ss) {
        ss !== this.view.bells && this.bo({
          ...this.view,
          bells: ss
        })
      }
      receiveHint(ss) {
        const ws = this.view.hint,
          Gs = Ls(this.view.nextHintAt, performance.now() + ss.santaHintNextInMs, 1e3),
          us = Gs > this.view.nextHintAt,
          ns = !ws || ws.santaHintContract !== ss.santaHintContract || ws.santaHintDistrict !== ss.santaHintDistrict || ws.santaHintCircleX !== ss.santaHintCircleX || ws.santaHintCircleZ !== ss.santaHintCircleZ,
          cs = "hunting" === ss.santaHintState && (us || ns) ? this.view.pulse + 1 : this.view.pulse;
        cs !== this.view.pulse && (this.targetFreshAt = performance.now()), this.bo({
          ...this.view,
          hint: ss,
          nextHintAt: Gs,
          pulse: cs
        }), this.restartCountdown()
      }
      receiveStatus(ss) {
        var ws, Gs;
        const us = performance.now(),
          ns = Ls(this.view.endsAt, us + ss.santaStatusMsLeft),
          cs = ss.santaStatusNaughtyMs > 0 ? Ls(this.view.naughtyEndsAt, us + ss.santaStatusNaughtyMs) : 0,
          Es = 0 !== cs && 0 === this.view.naughtyEndsAt,
          Ks = null !== (ws = ss.santaStatusTreeLitInMs) && void 0 !== ws ? ws : null,
          bs = null === Ks ? 0 : Ls(this.view.treeLitAt, us + Ks),
          os = !0 === ss.santaStatusRush,
          Zs = os && 0 === this.view.rushBannerAt ? us : this.view.rushBannerAt;
        this.bo({
          ...this.view,
          status: ss,
          endsAt: ns,
          naughtyEndsAt: cs,
          treeLitAt: bs,
          rush: os,
          rushBannerAt: Zs,
          shown: ss.santaStatusMsLeft > 0
        }), this.scheduleEnd(ns - us), Es ? this.runRing("Naughty", ss.santaStatusNaughtyMs) : 0 === cs && null !== (Gs = this.ring) && void 0 !== Gs && Gs.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ss, ws) {
        if (!this.view.shown) return;
        const Gs = this.wrap.press(ss, ws, this.view.naughtyEndsAt > ss);
        Gs > 0 && this.startWrapRing(Math.max(1, Gs - (performance.now() - ss)))
      }
      receiveWrap(ss, ws) {
        const Gs = this.wrap.Wo(performance.now(), ss, ws);
        "start" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) ? this.startWrapRing(Gs.ms): "end" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && this.endWrapRing(Gs.done)
      }
      snowBlink() {
        var ss, ws, Gs;
        null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel();
        this.flashAnimation = null !== (ws = null === (Gs = this.flash) || void 0 === Gs ? void 0 : Gs.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== ws ? ws : null
      }
      frame(ss, ws) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Gs,
          hint: us
        } = this.view;
        if (!this.view.shown || !Gs || !ws || !this.arrow || !this.map) return;
        const [ns, cs] = ls(Gs, ws[0], ws[2]), Es = Math.min(100, Math.max(0, ns)), Ks = Math.min(100, Math.max(0, cs)), bs = Math.min(95, Math.max(5, Es)), os = Math.min(95, Math.max(5, Ks)), Zs = Math.round(180 * function(ss) {
          return ss - ks.h
        }(ss) / Math.PI), Us = `${bs.toFixed(1)}% ${os.toFixed(1)}% ${Zs}`;
        Us !== this.drawnArrow && (this.drawnArrow = Us, this.arrow.style.left = `${bs.toFixed(1)}%`, this.arrow.style.top = `${os.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Zs}deg)`), this.district.update(Gs, Es, Ks, ms(Gs, ws[0], ws[2]), this.map);
        const Ps = "hunting" === (null === us || void 0 === us ? void 0 : us.santaHintState) ? us : null,
          xs = null !== Ps && function(ss, ws) {
            let [Gs, , us] = ws;
            const {
              santaHintCircleX: ns,
              santaHintCircleZ: cs,
              santaHintCircleR: Es
            } = ss;
            return null !== ns && null !== cs && Es > 0 && Math.hypot(Gs - ns, us - cs) <= Es
          }(Ps, ws);
        xs !== this.drawnInCircle && (this.drawnInCircle = xs, this.map.toggleAttribute("data-in-circle", xs))
      }
      dispose() {
        var ss;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Ss), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ss = this.flashAnimation) || void 0 === ss || ss.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(hs, ts), this.view = Ws
      }
      bo(ss) {
        this.view = ss, document.body.classList.toggle(hs, ss.shown), document.body.classList.toggle(ts, ss.shown && 0 !== ss.naughtyEndsAt), ss.shown && (this.clearFinishEnd(), document.body.classList.add(Ss)), qs.j.bo(Ts, ss, !0)
      }
      scheduleEnd(ss) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.bo({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Ss)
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
      runRing(ss, ws) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ss);
        const [Gs, us] = "Wrapping" === ss ? [Ms, 0] : [0, Ms], ns = [{
          strokeDashoffset: Gs
        }, {
          strokeDashoffset: us
        }], cs = this.ringFill.animate(ns, {
          duration: ws,
          fill: "forwards"
        });
        this.ringAnimation = cs, "Naughty" === ss && (cs.onfinish = () => {
          this.ringAnimation === cs && this.stopRing()
        })
      }
      startWrapRing(ss) {
        this.runRing("Wrapping", ss), this.onWrapStart()
      }
      endWrapRing(ss) {
        const ws = this.ring;
        if (null === ws || void 0 === ws || !ws.classList.contains("Wrapping")) return;
        var Gs, us;
        ss ? null === (Gs = this.ringAnimation) || void 0 === Gs || Gs.finish() : null === (us = this.ringAnimation) || void 0 === us || us.pause();
        ws.classList.toggle("Cancelled", !ss);
        const ns = ws.animate([{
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
        this.ringEndAnimation = ns, ns.onfinish = () => {
          this.ringEndAnimation === ns && this.stopRing()
        }
      }
      stopRing() {
        var ss, ws, Gs;
        null === (ss = this.ringAnimation) || void 0 === ss || ss.cancel(), null === (ws = this.ringEndAnimation) || void 0 === ws || ws.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Gs = this.ring) || void 0 === Gs || Gs.classList.remove(...Rs)
      }
    }

    function Ls(ss, ws) {
      return 0 === ss || ws - ss > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ws : Math.min(ss, ws)
    }
    var ps = Gs(1481);
    const vs = "secretSantaControlsShown",
      Ys = (0, ns.memo)((function(ss) {
        let {
          controller: ws
        } = ss;
        const {
          isTouchScreen: Gs
        } = (0, bs.t)(["isTouchScreen"]), us = (0, os.E)(), {
          t: cs
        } = (0, Us.B)(), Es = (0, xs.k)(Ts, ws.getView()).shown, qs = (0, Ps.h)(), [ks] = (0, ns.useState)((() => {
          var ss;
          return null !== (ss = Zs.f.getItem(vs)) && void 0 !== ss ? ss : 0
        })), [Qs, Ms] = (0, ns.useState)(ks >= 2), [ls, Cs] = (0, ns.useState)(!1), ms = (0, ns.useRef)(!1), gs = Gs && !us, rs = !Qs && ls && Es && !gs;
        return (0, ns.useEffect)((() => {
          if (!Es || ls || Qs) return;
          const ss = setTimeout((() => {
            Cs(!0)
          }), 16500);
          return () => {
            clearTimeout(ss)
          }
        }), [Es, ls, Qs]), (0, ns.useEffect)((() => {
          !rs || qs || ms.current || (ms.current = !0, Zs.f.setItem(vs, ks + 1))
        }), [rs, qs, ks]), (0, ns.useEffect)((() => {
          !Qs && ls && Es && gs && (ws.tips.show("give"), Zs.f.setItem(vs, ks + 1), Ms(!0))
        }), [Qs, ls, Es, gs, ws, ks]), (0, Ps.k)(rs ? "secretSanta" : null, qs, (() => {
          Ms(!0)
        })), rs ? (0, ps.jsxs)("div", {
          className: Ks()("ControlsTutorialDiv", {
            Covered: qs
          }),
          children: [(0, ps.jsx)(Ps.g, {}), (0, ps.jsx)(Ps.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, ps.jsx)(Ps.d, {
            header: cs("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), us && (0, ps.jsx)(Ps.d, {
            header: cs("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var as = Gs(81),
      fs = Gs(1656),
      Ns = Gs(40619),
      Xs = Gs(5733);

    function As() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const ds = (0, ns.memo)((function(ss) {
      let {
        controller: ws,
        aim: Gs
      } = ss;
      const us = (0, xs.k)(Ts, ws.getView()).shown,
        {
          clientEscMenuOptions: cs
        } = (0, bs.t)(["clientEscMenuOptions"]),
        Es = cs.touchActionButtons ? Ns.f.Context : Ns.f.Primary,
        [Ks, os] = (0, ns.useState)(As);
      return (0, xs.i)(Xs.d, (() => {
        os(As())
      })), us && null !== Ks && void 0 !== Ks && Ks.isConnected ? (0, as.createPortal)((0, ps.jsx)(is, {
        aim: Gs,
        slot: Es
      }, Es), Ks) : null
    }));

    function is(ss) {
      let {
        aim: ws,
        slot: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)();
      return (0, ps.jsx)(Ns.e, {
        ref: ws.bindKey,
        slot: Gs,
        className: "SecretSantaGiveKey",
        label: us("secretSantaHud:giveKey"),
        ...(0, Ns.m)((ss => {
          ss && ws.press()
        })),
        children: (0, ps.jsx)(fs.e, {
          name: "gift"
        })
      })
    }
    var sw = Gs(838);

    function ww(ss, ws, Gs) {
      const us = Gs[0] - ss[0],
        ns = Gs[2] - ss[2],
        cs = Math.hypot(ws[0], ws[2]);
      let Es = ss[1];
      const Ks = cs > 0 ? (us * ws[0] + ns * ws[2]) / cs : 0;
      Ks > 0 && (Es += ws[1] / cs * Ks), Es = Math.max(Gs[1], Math.min(Gs[1] + 1.8, Es));
      const bs = [us, Es - ss[1], ns],
        os = Math.hypot(bs[0], bs[1], bs[2]),
        Zs = Math.hypot(ws[0], ws[1], ws[2]);
      if (0 === os || 0 === Zs) return 0;
      const Us = (bs[0] * ws[0] + bs[1] * ws[1] + bs[2] * ws[2]) / (os * Zs);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Us))) / Math.PI
    }
    const Gw = [1, .82, .3],
      uw = sw.i.ek * sw.i.playerEyeToHeightRatio;
    class nw {
      constructor(ss, ws) {
        this.api = ss, this.give = ws, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ss => {
          this.key = ss, this.shownCheckedAt = -1 / 0, ss || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ss, ws, Gs) {
        this.refreshShown();
        const us = this.shown && ws && !Gs ? this.IU(ss, ws) : null;
        this.setPicked(us), null !== us && this.drawRing(us)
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
          const ws = this.key;
          this.setShown(null !== ws && null !== ws.offsetParent && "visible" === getComputedStyle(ws).visibility)
        }
      }
      setShown(ss) {
        ss !== this.shown && (this.shown = ss, document.body.classList.toggle("SecretSantaGiveKeyOn", ss))
      }
      IU(ss, ws) {
        const {
          api: Gs,
          drawn: us,
          eye: ns
        } = this;
        return ns[0] = ws[0], ns[1] = ws[1] + uw, ns[2] = ws[2], this.candidates.length = 0, Gs.forEachEntity((cs => {
            if (Gs.isLocalPlayer(cs) || !Gs.isEntityInteractable(cs) || !Gs.isEntityDrawn(cs) || !Gs.readDrawnPosition(cs, us)) return;
            const Es = Math.hypot(us[0] - ws[0], us[1] - ws[1], us[2] - ws[2]);
            if (Es > 5 || ww(ns, ss.cameraDirection, us) > 90) return;
            const Ks = this.feet[this.candidates.length] ??= [0, 0, 0];
            Ks[0] = us[0], Ks[1] = us[1], Ks[2] = us[2], this.candidates.push({
              id: cs,
              feet: Ks,
              oU: Es
            })
          })),
          function(ss, ws, Gs, us) {
            var ns, cs;
            let Es = null,
              Ks = 1 / 0;
            for (const bs of Gs) {
              const Gs = ww(ss, ws, bs.feet);
              Gs > 20 || (Gs < Ks || Gs === Ks && null !== Es && bs.oU < Es.oU) && us(bs) && (Es = bs, Ks = Gs)
            }
            return null !== (ns = null === (cs = Es) || void 0 === cs ? void 0 : cs.id) && void 0 !== ns ? ns : null
          }(ss.cameraPosition, ss.cameraDirection, this.candidates, (ss => this.canSee(ns, ss.feet)))
      }
      canSee(ss, ws) {
        const {
          api: Gs
        } = this, us = ws[0] - ss[0], ns = ws[1] + 1.2 - ss[1], cs = ws[2] - ss[2], Es = Math.ceil(Math.hypot(us, ns, cs) / .25);
        for (let Ks = 1; Ks < Es; Ks++) {
          const ws = Ks / Es;
          if (Gs.isSolidToPlayerBlockId(Gs.getBlockId(Math.floor(ss[0] + us * ws), Math.floor(ss[1] + ns * ws), Math.floor(ss[2] + cs * ws)))) return !1
        }
        return !0
      }
      setPicked(ss) {
        var ws, Gs;
        ss !== this.picked && (this.picked = ss, null === (ws = this.key) || void 0 === ws || null === (Gs = ws.firstElementChild) || void 0 === Gs || Gs.classList.toggle("Lit", null !== ss), null === ss && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ss) {
        const {
          anchor: ws
        } = this;
        if (!this.api.readDrawnPosition(ss, ws)) return;
        ws[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ss = [],
            ws = [];
          for (let Gs = 0; Gs < 40; Gs++) {
            const us = Gs / 40 * Math.PI * 2,
              [ns, cs] = [Math.cos(us), Math.sin(us)];
            ss.push(.48 * ns, 0, .48 * cs, .66 * ns, 0, .66 * cs);
            const [Es, Ks] = [2 * Gs, 2 * Gs + 1], [bs, os] = [(Gs + 1) % 40 * 2, (Gs + 1) % 40 * 2 + 1];
            ws.push(Es, Ks, os, Es, os, bs, Es, os, Ks, Es, bs, os)
          }
          return {
            positions: ss,
            indices: ws
          }
        }(), {
          rgb: Gw,
          alpha: .9
        }, ws));
        const Gs = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Gs, this.ringScale[2] = Gs, this.api.setGameMesh(this.ring, {
          anchor: ws,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Ew = Gs(40631),
      Jw = Gs(37527),
      Kw = Gs(1307),
      jw = Gs(40655);
    const bw = (0, ns.memo)((function(ss) {
      let {
        controller: ws,
        naughtyEndsAt: Gs
      } = ss;
      return (0, ps.jsxs)("div", {
        ref: ws.bindRing,
        className: "SecretSantaRing",
        children: [(0, ps.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, ps.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, ps.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Ms,
              strokeDashoffset: Ms
            }
          })]
        }), Gs > 0 && (0, ps.jsx)(ow, {
          endsAt: Gs
        })]
      })
    }));

    function ow(ss) {
      let {
        endsAt: ws
      } = ss;
      const {
        t: Gs
      } = (0, Us.B)(), us = (0, jw.k)(ws);
      return us <= 0 ? null : (0, ps.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, ps.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, ps.jsx)(fs.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Gs("secretSantaHud:naughty")]
        }), (0, ps.jsx)("span", {
          children: Gs("secretSantaHud:naughtyWait", {
            seconds: us
          })
        })]
      })
    }
    const Zw = "user-magnifying-glass",
      Uw = "eyes",
      Pw = "tree-christmas",
      xw = {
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

    function qw(ss) {
      return ss && xw[ss] || "snowflake"
    }
    const kw = "SecretSantaDistrictBanner",
      Qw = {
        animationDuration: "2200ms"
      },
      Mw = (0, ns.memo)((function(ss) {
        let {
          controller: ws
        } = ss;
        const {
          t: Gs
        } = (0, Us.B)(), us = (0, xs.k)(gs, ws.district.getBanner());
        return us ? (0, ps.jsxs)("div", {
          className: Ks()(kw, `District-${us.key}`),
          style: Qw,
          children: [(0, ps.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, ps.jsx)(fs.e, {
              name: qw(us.key)
            })
          }), Gs(`secretSantaHud:district_${us.key}`)]
        }, us.seq) : null
      }));
    var lw = Gs(2365),
      Cw = Gs(1449);
    const mw = "\x01",
      gw = "\x02";

    function rw(ss) {
      let {
        scarf: ws,
        className: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)();
      return (0, ps.jsxs)("span", {
        className: Ks()("SecretSantaScarf", `Scarf-${ws}`, Gs),
        children: [(0, ps.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), us(`secretSantaHud:scarfName_${ws}`)]
      })
    }
    const Dw = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAhiSURBVHic7Z3NbyLnHce/z/AywOKOQX6RnY3Xa4fNhjarKk262kpppV62p16r/gu99FJVzanKIWqUW9VjLr30Rcqtp+6lVTdqV5us0qrakmbdOAY7JDEE+xlgYICZpwdmyDDGhoFhnsH7fC6rNQw8+n2Yhy/M8/ADBFwhvAcwKYqiZADsALgO4DYh5A5j7BkAIIR8yhh7AOAhgE8A7FNKT3iPeRLCLCCRTqd3JEm6DuAlQsgdAHkA18YcVwRQsIR8YJrmJ41GYx9AO6BxeyJUAtLpdH6Kgo9jlJCCT0OeGa4CFEXZAbBDCPkGY+w2gDs+FHwcRQAPCCEPGWOPrelqf87PeS6BCkilUhuRSGRHkqQ8gO9PU3Aluoprch7PJvK4JucBAEW9gMN2AUW9ANqreB1WEcADAH8xTbNgGMa+pmmfeX2QaZmrALvgkUjkeccr/FkAy5M+RkK6gi05j63EC9iS81iPb194/y86ByjpBZTaH6KkF9A2m16GfArg0D5DDMP4aN5CfBVgJxXG2AuEkFenKTgA3Ei+MnHBx+EU8qT1vtfDB0IYY+8SQj70O2HNJOCcaHjV67SyZU0n/Vd6fpYhjaXULqCk96erUtvze3GREHLkZ+T1KmAoGkqSdHeagq/Ht7El53Ej+fLcCz6OUruAJ61HKOkFfNE58Hp4kRByZJrmvWkj7zgB02bxIeyC29NKQrri5fDAaJvNofePaYR4/QxyRoAf0dBOKrnUy6Eu+DhsIXvao5kS1kWRd0iAoii/AvDjWaOhEl31OtCFgPYqfkTeP1BKX7P/MBCgKMrfAHx3kkdxRsMbyVcubcHHQXsVPGm9P03kvU8p/R5sAdYr/xfn3dtrFn9a8fgZ5E1K6Wu2gAP3tBNkNLysjIm8RUrpti2AOW/5ycZvEJNkxIiMmCQHOeZLh2ao0Hp1NA0Vv6++PnQbpZRERx3UNTvomh0AdRBCBiJikowoiQU19oWkbWj9oluFN9C78P4jBThhjKHD2uiY/SjrFBKXkoiQiH+jX0C6po5672TigrsZK8CNU0gTFBKJDE1Xl11I19ShGSqaRh1aT0WX6TM9nmcBbkxmQDc06NAAYCBElhKISTIIpFmfgisGM6AZav9V7kPB3cwswM1AiNEXEpFiiBMZMSm+EELsgmu9/jzeNrW5Pp/vAtwYZhctdNEy+v+3hcStMyQMaIaKevckkIK7mbsAN18JaQDA4MwIMvI6o6FmqIE853kELsCNM/ICGJwZfkZeZzSs98K1WoW7ADcdc3Tk9SLEaxbnSegEOHF/Bjkv8vodDYMk1ALcjIq8tc7nC1VwN+HOhGMwmbHQxceiC7gMCAGcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcMYWUHT+sW7U+IzmEqOZZ668FWF/HW3t+hgsTfxj9Q0sRbLYiO9iI7aLjfguliLZgIe82GimimrvENXup6j2Ds8IIIQcAUAEAGRZXgGQc+7l6rAWvuyVUdQfYytfxrfvtBC70oIkmejqcTAzHOt/eF/TtYlEe7iSPYXyzOdYv7mPA+MR3iv/E9SojPrK/ADA73Rd/3sU/TWKbymK8i3rxpFLn+OpFlZ3i1jd7c9WLbqERjWLZiWLRjUDs/t0LVmMRHtILqtIZihSGRVyeuKl6QcA3qOUvgXnFTFK6Y8URfk5IeSHk+z7Sip1JJX6QEijmkWzmkGjkkWzejmnq5RdcOtfj9gb/P5kFx/uS5LWmfA2IeSnjLFfenn09EoN6ZUa1m9+DDiE0PIa2vRrXgcbCuR0E+nV2rQFH4IQ8lvG2K/dOyrPXBOmlJ4sL3va1jsSpxCjG7WEZNGoZEIrRE43kcqoSC73pxUp6u9qilHbWQO5KB+J9aBsHEPZOAaAISG0vIaulgxiGGeIJXSkV2tzK/gkcFkV4RSy+eJ/0dGSaFQz1hmSnZuQWEIfFDuZoYgl+F/QD8WylHiqhexWC9mtMgAMhKjl9ZkSlp1U0qu10BTcTSgEuHELmTTyzhANuRFKAW7ckbdFl6B+ttaPvFq/4OnV2kIU3M1CCHBjC1m/+THildniIW/Et6GcEQI4IwRwRgjgjBDAGSGAM0IAZ4QAzggBnBECOCMEcEYI4IwQwBkhgDNCAGeEAM4IAZwRAjgjBHBGCOCMEMAZIYAz5wk4dW5b2iuf4OFHZbT08P70V1jQuwYeFys4rAxtHClaNT3DyHVBVreHdwD8DAD2yjXslfv7xq6uLCG3mcVzGxnkNrNIygu5tMg39K6BUkXFYUVFqari+HTkz16+Y9X0DOdVb58QUmCM3Xc3dTiq1nFUreOv/+6fILaQF7dXkdu8nBsz3JQqKv5XPrmo4E7uW7Uc2a3v3CY+y8vL32SM/QDAqwC+M2kvsNxmFrnNDJ7bzAQi5DCAlXGliorDar3/Kq9MvCftFMA/ALxLCPnz6enpv0bd6cIuSlZDn5cA3AZwd5qmbLeurw2mq6srS14OnYh5CDg+1VCq9qeVvbLn3xm1m7/ds3qNfXBRr8qJ+4j50ZYwKUeH3j/8EOKHAGfBSxUVetfwcvhM7Q+n7qTnR2POpBzFre21wbSVXfK+MWMaAVTTrWLXsVeueS04/GwA6lsvST/6j2WXkshZ7x2TCplEgLPghxUVVPO8UWNuLXDn1k3Vj+bMk0TeUQImjIYXEVgT6KD6CfvSEtEp5Nb1NcAhYK984nfBA2mDzqujdkJRlK/P2oU1t5mF3u15iYY2Z7qiUkr/w6PvfCh6yvvVFvcCfG9D6xehEODGh8gbeGfsaQmlADcjhNwdcXYUAdwLe8HdLIQAN4qi7DDG1iRJSgCAaZptQsixX9FQIBAIBALBU8D/AWYl8SKImmzgAAAAAElFTkSuQmCC",
      antlers: "data:image/png;base64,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"
    };

    function yw(ss) {
      let {
        hat: ws,
        className: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)();
      return (0, ps.jsxs)("span", {
        className: Ks()("SecretSantaHat", `Hat-${ws}`, Gs),
        children: [(0, ps.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Dw[ws],
          alt: "",
          draggable: !1
        }), us(`secretSantaHud:hatName_${ws}`)]
      })
    }

    function Fw(ss) {
      let {
        scarf: ws,
        hat: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)();
      return (0, ps.jsx)(ps.Fragment, {
        children: zw(us("secretSantaHud:lookName", {
          scarf: mw,
          hat: gw
        }), (0, ps.jsx)(rw, {
          scarf: ws
        }), (0, ps.jsx)(yw, {
          hat: Gs
        }))
      })
    }

    function zw(ss) {
      for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
      const cs = [];
      return ss.split(mw).forEach(((ss, ws) => {
        ws > 0 && cs.push(Gs[0]), ss.split(gw).forEach(((ss, ws) => {
          ws > 0 && cs.push(Gs[1]), cs.push(ss)
        }))
      })), cs.map(((ss, ws) => (0, ps.jsx)(ns.Fragment, {
        children: ss
      }, ws)))
    }
    const Ow = {
        circle: {
          icon: Zw,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Zw,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: Pw,
          text: "secretSantaHud:targetLit"
        }
      },
      Iw = (0, ns.memo)((function(ss) {
        var ws, Gs, us;
        let {
          controller: cs,
          market: Es,
          hint: bs,
          nextHintAt: os,
          pulse: Zs,
          rush: Ps
        } = ss;
        const {
          t: xs
        } = (0, Us.B)(), qs = (0, lw.f)("hiddenPlayerNames"), ks = null !== (ws = null === bs || void 0 === bs ? void 0 : bs.santaHintState) && void 0 !== ws ? ws : "none", Qs = null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.santaHintTargetName) && void 0 !== Gs ? Gs : null, Ms = null !== Qs && (0, ps.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, Cw.g)(Qs, qs)
        }), ls = "hunting" === ks && null !== bs, Cs = ls && !0 === bs.santaHintTreeLit, ms = function(ss, ws) {
          const [Gs, us] = (0, ns.useState)(null);
          ws && (null === Gs || void 0 === Gs ? void 0 : Gs.contract) !== ss && us({
            contract: ss,
            until: performance.now() + 1e4
          });
          const cs = (null === Gs || void 0 === Gs ? void 0 : Gs.contract) === ss ? Gs.until : 0,
            Es = (0, jw.k)(cs);
          0 !== cs && 0 === Es && us({
            contract: ss,
            until: 0
          });
          return ws && Es > 0
        }(null !== (us = null === bs || void 0 === bs ? void 0 : bs.santaHintContract) && void 0 !== us ? us : 0, ls && bs.santaHintCircleR > 0 && !Cs && !Ps), gs = ls && !0 === bs.santaHintCatchUp;
        let rs, Ds = `${ks}-${null!==Qs&&void 0!==Qs?Qs:""}`;
        if (bs && "none" !== ks && Ms)
          if ("lost" === ks) rs = (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)(fs.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", zw(xs("secretSantaHud:lostLine", {
              name: mw
            }), Ms)]
          });
          else if (null !== bs.santaHintScarf) {
          var ys, Fs;
          Ds += `-scarf-${bs.santaHintScarf}-${null!==(ys=bs.santaHintHat)&&void 0!==ys?ys:""}`, rs = zw(xs("secretSantaHud:lookingFor", {
            name: mw,
            clue: gw
          }), Ms, (0, ps.jsx)(Bw, {
            scarf: bs.santaHintScarf,
            hat: null !== (Fs = bs.santaHintHat) && void 0 !== Fs ? Fs : null
          }))
        } else {
          const ss = null === Es || void 0 === Es ? void 0 : Es.santaMarketDistricts[bs.santaHintDistrict];
          Ds += `-district-${null!==ss&&void 0!==ss?ss:"?"}`, rs = zw(xs("secretSantaHud:findIn", {
            name: mw,
            district: gw
          }), Ms, (0, ps.jsxs)("span", {
            className: Ks()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ss && `District-${ss}`),
            children: [(0, ps.jsx)(fs.e, {
              name: qw(ss)
            }), " ", void 0 !== ss ? xs(`secretSantaHud:district_${ss}`) : "?"]
          }))
        } else rs = xs("secretSantaHud:finding");
        const [zs, Os] = (0, ns.useState)({
          key: Ds,
          pulse: Zs
        });
        zs.key !== Ds && Os({
          key: Ds,
          pulse: Zs
        });
        const Is = zs.key === Ds && Zs !== zs.pulse;
        return (0, ps.jsxs)("div", {
          className: Ks()("SecretSantaTarget", `State-${ks}`),
          children: [rs, "hunting" === ks && (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)(ew, {
              controller: cs,
              nextHintAt: os,
              note: Cs ? "lit" : ms ? gs ? "catchUp" : "circle" : null
            }), Is && (0, ps.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Zs)]
          })]
        }, Ds)
      }));

    function ew(ss) {
      let {
        controller: ws,
        nextHintAt: Gs,
        note: us
      } = ss;
      const {
        t: cs
      } = (0, Us.B)(), Es = (0, jw.k)(Gs), [Ks, bs] = (0, ns.useState)(null), [os, Zs] = (0, ns.useState)(null);
      (0, ns.useLayoutEffect)((() => {
        if (!Ks) return;
        const ss = () => {
          const ss = Ks.offsetWidth,
            ws = Ks.offsetHeight;
          Zs((Gs => Gs && Gs.width === ss && Gs.height === ws ? Gs : {
            width: ss,
            height: ws
          }))
        };
        ss();
        const ws = new ResizeObserver(ss);
        return ws.observe(Ks), () => {
          ws.disconnect()
        }
      }), [Ks]);
      return (0, ps.jsxs)(ps.Fragment, {
        children: [(0, ps.jsx)("div", {
          ref: bs,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: os && os.width > 8 && os.height > 8 && (0, ps.jsx)("svg", {
            viewBox: `0 0 ${os.width} ${os.height}`,
            children: (0, ps.jsx)("path", {
              ref: ws.bindCountdown,
              d: `M${os.width/2} 2H${os.width-2}V${os.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === us ? (0, ps.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, ps.jsx)(fs.e, {
            name: "arrows-rotate"
          }), " ", cs("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Es)
          })]
        }) : (0, ps.jsx)(Hw, {
          kind: us
        }, us)]
      })
    }

    function Bw(ss) {
      let {
        scarf: ws,
        hat: Gs
      } = ss;
      return (0, ps.jsxs)(ps.Fragment, {
        children: [(0, ps.jsx)(rw, {
          scarf: ws,
          className: "SecretSantaClueChip"
        }), null !== Gs && (0, ps.jsxs)(ps.Fragment, {
          children: [(0, ps.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, ps.jsx)(yw, {
            hat: Gs,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function Hw(ss) {
      let {
        kind: ws
      } = ss;
      const {
        t: Gs
      } = (0, Us.B)(), {
        icon: us,
        text: ns
      } = Ow[ws];
      return (0, ps.jsxs)("div", {
        className: Ks()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${ws}`),
        children: [(0, ps.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, ps.jsx)(fs.e, {
            name: us
          })
        }), " ", Gs(ns)]
      })
    }
    const Tw = "SecretSantaTip",
      hw = (0, ns.memo)((function(ss) {
        let {
          controller: ws
        } = ss;
        const {
          t: Gs
        } = (0, Us.B)(), us = (0, xs.k)(Os, ws.tips.getShown());
        return us ? (0, ps.jsxs)("div", {
          className: Tw,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, ps.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, ps.jsx)(fs.e, {
              name: ys[us.tip]
            })
          }), (0, ps.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, ps.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, ps.jsx)(fs.e, {
                name: "lightbulb"
              }), " ", Gs("secretSantaHud:tipTitle")]
            }), (0, ps.jsx)("span", {
              className: "SecretSantaTipLine",
              children: Gs(`secretSantaHud:tip_${us.tip}`)
            })]
          })]
        }, us.id) : null
      })),
      Sw = "SecretSantaRushBanner",
      tw = {
        animationDuration: "4500ms"
      },
      Rw = (0, ns.memo)((function(ss) {
        let {
          shownAt: ws
        } = ss;
        const {
          t: Gs
        } = (0, Us.B)(), us = (0, jw.k)(0 === ws ? 0 : ws + 4500);
        return 0 === ws || 0 === us ? null : (0, ps.jsxs)("div", {
          className: Sw,
          style: tw,
          children: [(0, ps.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, ps.jsx)(fs.e, {
              name: "bells"
            })
          }), (0, ps.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, ps.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Gs("secretSantaHud:rushTitle")
            }), (0, ps.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Gs("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Ww(ss) {
      let {
        litAt: ws,
        hunters: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)(), ns = (0, jw.k)(ws);
      return (0, ps.jsxs)("span", {
        className: Ks()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: ns <= 0
        }),
        children: [(0, ps.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, ps.jsx)(fs.e, {
            name: Pw
          })
        }), " ", ns > 0 ? us("secretSantaHud:treeLightsOn", {
          seconds: ns
        }) : us(Gs > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Vw(ss) {
      let {
        on: ws
      } = ss;
      return (0, ps.jsx)("span", {
        className: Ks()("SecretSantaTreeLightString", {
          On: ws
        }),
        "aria-hidden": "true"
      })
    }
    const Lw = (0, ns.memo)((function(ss) {
      var ws, Gs;
      let {
        controller: ns,
        market: cs,
        hint: Es,
        pulse: bs,
        treeLightsOn: os,
        santaDistricts: Zs
      } = ss;
      const {
        t: Ps
      } = (0, Us.B)(), xs = null !== (ws = null === Es || void 0 === Es ? void 0 : Es.santaHintState) && void 0 !== ws ? ws : "none", qs = "hunting" === xs && Es ? Es.santaHintDistrict : -1, ks = null !== (Gs = null === cs || void 0 === cs ? void 0 : cs.santaMarketDistricts) && void 0 !== Gs ? Gs : us, Qs = "hunting" === xs && cs && Es ? function(ss, ws) {
        const {
          santaHintCircleX: Gs,
          santaHintCircleZ: us,
          santaHintCircleR: ns,
          santaHintContract: cs
        } = ws;
        if (null === Gs || null === us || ns <= 0) return null;
        const [Es, Ks] = ls(ss, Gs, us), bs = 200 * ns / ss.santaMarketSize, os = vw(Es), Zs = Math.sqrt(Math.max(0, (bs / 2) ** 2 - (os - Es) ** 2)), Us = vw(Ks - Zs >= 9 ? Ks - Zs : Ks + Zs);
        return {
          left: Es,
          top: Ks,
          size: bs,
          contract: cs,
          badgeLeft: os,
          badgeTop: Us
        }
      }(cs, Es) : null;
      return (0, ps.jsxs)("div", {
        ref: ns.bindMap,
        className: Ks()("SecretSantaMinimap", `State-${xs}`, {
          WithCircle: null !== Qs
        }),
        children: [(0, ps.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, ps.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: ks.map(((ss, ws) => (0, ps.jsxs)("div", {
            className: Ks()("SecretSantaDistrict", `District-${ss}`, {
              Target: ws === qs
            }),
            "data-district": ws,
            children: [(0, ps.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, ps.jsx)(fs.e, {
                name: qw(ss)
              })
            }), (0, ps.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Ps(`secretSantaHud:district_${ss}`)
            }), "greatTree" === ss && (0, ps.jsx)(Vw, {
              on: os
            })]
          }, ss)))
        }), qs >= 0 && (0, ps.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: pw(qs),
          children: [(0, ps.jsx)("div", {
            ref: ns.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, ps.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, bs)]
        }), Zs.map((ss => (0, ps.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: pw(ss),
          "aria-label": Ps("secretSantaHud:santaArea"),
          children: (0, ps.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, ps.jsx)(fs.e, {
              name: Uw
            })
          })
        }, ss))), Qs && (0, ps.jsxs)("div", {
          ref: ns.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, ps.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Qs.left}%`,
              top: `${Qs.top}%`,
              width: `${Qs.size}%`,
              height: `${Qs.size}%`
            }
          }, Qs.contract), (0, ps.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Qs.badgeLeft}%`,
              top: `${Qs.badgeTop}%`
            },
            children: (0, ps.jsx)(fs.e, {
              name: Zw
            })
          }, `badge-${Qs.contract}`)]
        }), (0, ps.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, ps.jsx)("div", {
            ref: ns.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, ps.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, ps.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, ps.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, ps.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === xs && (0, ps.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, ps.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, ps.jsx)(fs.e, {
              name: "snowflake"
            })
          }), (0, ps.jsx)("span", {
            className: "SmallTextBold",
            children: Ps("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function pw(ss) {
      const [ws, Gs] = Cs(ss);
      return {
        left: `${ws}%`,
        top: `${Gs}%`
      }
    }

    function vw(ss) {
      return Math.min(91, Math.max(9, ss))
    }

    function Yw(ss) {
      let {
        bells: ws
      } = ss;
      return (0, ps.jsx)("div", {
        className: Ks()("SecretSantaFrost", `Bells-${ws}`),
        "aria-hidden": "true",
        children: (0, ps.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function aw(ss) {
      let {
        bells: ws
      } = ss;
      const {
        t: Gs
      } = (0, Us.B)();
      return (0, ps.jsxs)("span", {
        className: Ks()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ws}`),
        children: [(0, ps.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, ps.jsx)(fs.e, {
            name: "bell"
          })
        }), " ", Gs(2 === ws ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const fw = [],
      Nw = [kw, Sw, Tw];

    function Xw(ss) {
      var ws, Gs;
      let {
        controller: us
      } = ss;
      const ns = (0, xs.k)(Ts, us.getView());
      return (0, ps.jsxs)(ps.Fragment, {
        children: [ns.shown && (0, ps.jsx)(Yw, {
          bells: ns.bells
        }), (0, ps.jsx)("div", {
          ref: us.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, ps.jsx)(bw, {
          controller: us,
          naughtyEndsAt: ns.naughtyEndsAt
        }), ns.shown && (0, ps.jsxs)(ps.Fragment, {
          children: [(0, ps.jsx)(GG, {
            controller: us,
            status: ns.status,
            endsAt: ns.endsAt,
            bells: ns.bells,
            treeLitAt: ns.treeLitAt,
            rush: ns.rush,
            rushBannerAt: ns.rushBannerAt
          }), (0, ps.jsx)(Aw, {
            controller: us,
            market: ns.market,
            hint: ns.hint,
            pulse: ns.pulse,
            treeLightsOn: 0 !== ns.treeLitAt,
            rush: ns.rush,
            santaDistricts: null !== (ws = null === (Gs = ns.status) || void 0 === Gs ? void 0 : Gs.santaStatusSantaDistricts) && void 0 !== ws ? ws : fw
          }), (0, ps.jsx)(Ew.h, {
            children: (0, ps.jsx)(Iw, {
              controller: us,
              market: ns.market,
              hint: ns.hint,
              nextHintAt: ns.nextHintAt,
              pulse: ns.pulse,
              rush: ns.rush
            })
          })]
        })]
      })
    }

    function Aw(ss) {
      let {
        controller: ws,
        market: Gs,
        hint: us,
        pulse: cs,
        treeLightsOn: Es,
        rush: bs,
        santaDistricts: os
      } = ss;
      const {
        t: Zs
      } = (0, Us.B)(), [Ps, xs] = (0, ns.useState)(null);
      (0, Xs.r)(Ps, dw);
      const qs = bs ? os : fw;
      return (0, ps.jsx)("div", {
        ref: xs,
        className: Ks()("SecretSantaMapPanel", {
          WithLegendRoom: bs
        }),
        children: (0, ps.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, ps.jsx)(Lw, {
            controller: ws,
            market: Gs,
            hint: us,
            pulse: cs,
            treeLightsOn: Es,
            santaDistricts: qs
          }), bs && (0, ps.jsxs)("div", {
            className: Ks()("SecretSantaMapLegend", {
              Empty: 0 === qs.length
            }),
            children: [(0, ps.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, ps.jsx)(fs.e, {
                name: Uw
              })
            }), (0, ps.jsx)("span", {
              children: Zs("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function dw(ss) {
      const ws = () => {
        const ws = ss.getBoundingClientRect();
        let Gs = 0;
        for (const ss of wG()) ss.left < ws.right && ss.right > ws.left && (Gs = Math.max(Gs, ss.bottom));
        const us = (0, Xs.j)(ws.left, ws.right, Gs);
        iw(ss, "--ss-map-top", Gs + 6), iw(ss, "--ss-map-bottom", null === us ? null : (0, Xs.g)(ss) - us + 6)
      };
      ws();
      const Gs = sG(ws);
      return {
        layout: ws,
        clear: () => {
          Gs(), ss.style.removeProperty("--ss-map-top"), ss.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function iw(ss, ws, Gs) {
      const us = null === Gs ? "" : `${Math.ceil(Gs)}px`;
      ss.style.getPropertyValue(ws) !== us && ss.style.setProperty(ws, us)
    }

    function sG(ss) {
      const ws = document.querySelector(`.${Jw.i}`),
        Gs = new ResizeObserver(ss);
      for (const cs of [document.querySelector(`.${Jw.g}`), ws]) cs && Gs.observe(cs);
      const us = new MutationObserver(ss),
        ns = null === ws || void 0 === ws ? void 0 : ws.querySelector(".TopRightElementsRight");
      return ns && us.observe(ns, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Gs.disconnect(), us.disconnect()
      }
    }

    function wG() {
      const ss = `.${Jw.i}`,
        ws = document.querySelectorAll(`.${Jw.g}, ${ss} .TopRightIcon:not(.TopRightTray *), ${ss} .CondensedSocialBarInner`);
      return Array.from(ws, (ss => ss.getBoundingClientRect())).filter((ss => ss.width > 0 && ss.height > 0))
    }
    const GG = (0, ns.memo)((function(ss) {
      let {
        controller: ws,
        status: Gs,
        endsAt: us,
        bells: cs,
        treeLitAt: Es,
        rush: Ks,
        rushBannerAt: bs
      } = ss;
      const {
        t: os
      } = (0, Us.B)(), [Zs, Ps] = (0, ns.useState)(null);
      return function(ss) {
        (0, ns.useLayoutEffect)((() => {
          if (!ss) return;
          const ws = document.documentElement;
          let Gs = 0,
            us = window.innerWidth;
          const ns = () => {
              ss.style.removeProperty("top");
              const us = wG(),
                ns = Array.from(ss.children).filter((ss => ss instanceof HTMLElement && !Nw.some((ws => ss.classList.contains(ws))))),
                cs = ss.getBoundingClientRect(),
                Es = ns.map((ss => {
                  const ws = cs.left + ss.offsetLeft,
                    Gs = cs.top + ss.offsetTop;
                  return {
                    left: ws,
                    right: ws + ss.offsetWidth,
                    top: Gs,
                    bottom: Gs + ss.offsetHeight
                  }
                }));
              let Ks = 0;
              for (let ss = 0; ss < us.length; ss++) {
                let ss = Ks;
                for (const ws of Es)
                  for (const Gs of us) {
                    ws.left < Gs.right + Jw.d && ws.right > Gs.left - Jw.d && ws.top + Ks < Gs.bottom + 4 && ws.bottom + Ks > Gs.top && (ss = Math.max(ss, Math.ceil(Gs.bottom + 4 - ws.top)))
                  }
                if (ss === Ks) break;
                Ks = ss
              }
              Ks > 0 && (ss.style.top = `${ss.getBoundingClientRect().top+Ks}px`);
              const bs = Math.max(0, ...Es.map((ss => ss.bottom - cs.top)));
              (0, Kw.l)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Gs = Math.max(Gs, Math.ceil(ss.getBoundingClientRect().top + bs)), ws.style.setProperty("--ss-top-bar-bottom", `${Gs}px`))
            },
            cs = () => {
              window.innerWidth !== us && (us = window.innerWidth, Gs = 0), ns()
            };
          ns();
          const Es = new ResizeObserver(ns);
          Es.observe(ss);
          const Ks = sG(ns),
            bs = new MutationObserver((ss => {
              ss.some((ss => {
                const ws = ss.target instanceof Element ? ss.target : ss.target.parentElement;
                return !(null !== ws && void 0 !== ws && ws.closest(".SecretSantaClock"))
              })) && ns()
            }));
          bs.observe(ss, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const os = new MutationObserver((ss => {
              ss.some((ss => ss.target instanceof Element && ss.target.classList.contains("Chat"))) && ns()
            })),
            Zs = document.querySelector(".TopLeftElements");
          return Zs && os.observe(Zs, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", cs), () => {
            Es.disconnect(), Ks(), bs.disconnect(), os.disconnect(), window.removeEventListener("resize", cs), ws.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ss])
      }(Zs), (0, ps.jsxs)("div", {
        ref: Ps,
        className: "SecretSantaTop",
        children: [(0, ps.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, ps.jsx)(uG, {
            endsAt: us,
            rush: Ks
          }), Gs && (0, ps.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, ps.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, ps.jsx)(fs.e, {
                name: "star"
              }), " ", Gs.santaStatusPoints]
            }, Gs.santaStatusPoints), (0, ps.jsx)("span", {
              className: "SecretSantaRank",
              children: os("secretSantaHud:rank", {
                rank: Gs.santaStatusRank,
                players: Gs.santaStatusPlayers
              })
            })]
          })]
        }), Gs && (0, ps.jsx)(nG, {
          status: Gs,
          bells: cs,
          treeLitAt: Es
        }), (0, ps.jsx)(Mw, {
          controller: ws
        }), (0, ps.jsx)(Rw, {
          shownAt: bs
        }), (0, ps.jsx)(hw, {
          controller: ws
        })]
      })
    }));

    function uG(ss) {
      let {
        endsAt: ws,
        rush: Gs
      } = ss;
      const us = (0, jw.k)(ws);
      return 0 === ws ? (0, ps.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, ps.jsxs)("span", {
        className: Ks()("SecretSantaClock", {
          Rush: Gs,
          Urgent: us <= 30
        }),
        children: [(0, ps.jsx)(fs.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, ps.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, jw.d)(us)
        }, Gs ? us : void 0)]
      })
    }
    const nG = (0, ns.memo)((function(ss) {
      let {
        status: ws,
        bells: Gs,
        treeLitAt: us
      } = ss;
      const {
        t: ns
      } = (0, Us.B)(), cs = Math.min(2, Math.max(0, ws.santaStatusHunters)), Es = ws.santaStatusScarf, Ks = (0, ps.jsx)(Fw, {
        scarf: Es,
        hat: ws.santaStatusHat
      });
      let bs = (0, ps.jsx)("span", {
        children: zw(ns("secretSantaHud:youWearLook", {
          look: mw
        }), Ks)
      });
      if (ws.santaStatusKnown) {
        const ss = ws.santaStatusHatKnown ? zw(ns("secretSantaHud:spottedLook", {
          look: mw
        }), Ks) : zw(ns("secretSantaHud:spottedScarf", {
          scarf: mw
        }), (0, ps.jsx)(rw, {
          scarf: Es
        }));
        bs = (0, ps.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, ps.jsx)(fs.e, {
            name: "eye"
          }), " ", ss]
        })
      }
      let os = null;
      return 0 !== us ? os = (0, ps.jsx)(Ww, {
        litAt: us,
        hunters: cs
      }) : 0 !== Gs ? os = (0, ps.jsx)(aw, {
        bells: Gs
      }) : cs > 0 && (os = (0, ps.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, ps.jsx)(fs.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", ns(1 === cs ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, ps.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [os, bs]
      }, cs)
    }));
    var cG = Gs(3603);
    const EG = [226, 36, 52],
      JG = [246, 250, 255],
      KG = [168, 214, 255],
      jG = [24, 24, 28],
      bG = [44, 44, 50],
      oG = [112, 112, 122],
      ZG = [255, 112, 36];

    function UG(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ss[0], ss[1], ss[2], Gs],
        maxColor: [ws[0], ws[1], ws[2], Gs]
      }, {
        timeFraction: 1,
        minColor: [ss[0], ss[1], ss[2], 0],
        maxColor: [ws[0], ws[1], ws[2], 0]
      }]
    }

    function PG(ss, ws, Gs) {
      let [us, ns, cs] = ss;
      return {
        pos1: [us - ws, ns, cs - ws],
        pos2: [us + ws, ns + Gs, cs + ws]
      }
    }

    function xG(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Gs = .45 * ws;
      return [{
        texture: "square_particle",
        ...PG(ss, Gs, 1.4 * ws),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * ws,
        maxSize: .34 * ws,
        manualEmitCount: Math.round(26 * ws),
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
        colorGradients: UG(bG, oG, .95),
        hideDist: 48,
        blendMode: cG.e.Standard
      }, {
        texture: "square_particle",
        ...PG(ss, .6 * Gs, 1.2 * ws),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * ws),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [jG[0], jG[1], jG[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [jG[0], jG[1], jG[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: cG.e.Standard
      }, {
        texture: "glint",
        ...PG(ss, .7 * Gs, 1.2 * ws),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * ws),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: UG(ZG, EG),
        hideDist: 48,
        blendMode: cG.e.Add
      }]
    }

    function qG(ss, ws) {
      return {
        texture: "glint",
        ...PG(ss, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: ws,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: UG(JG, KG),
        hideDist: 16,
        blendMode: cG.e.Add
      }
    }
    var kG = Gs(100);
    const QG = "harp_pling",
      MG = "cloth1",
      lG = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      CG = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      mG = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      gG = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      rG = "keysJingle",
      DG = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      yG = [.6, 1.35],
      FG = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function zG(ss, ws) {
      return 1 === ws ? ss : {
        ...ss,
        manualEmitCount: Math.max(1, Math.round(ss.manualEmitCount * ws))
      }
    }
    class OG {
      constructor(ss, ws) {
        this.api = ss, this.localPlayerId = ws, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, kG.isMobile)() ? .6 : 1, ss.preloadSounds([QG, rG, MG])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ss) {
        const ws = this.hint;
        this.hint = ss, "none" !== ss.santaHintState && (ws && ws.santaHintContract === ss.santaHintContract ? null === ws.santaHintScarf && null !== ss.santaHintScarf ? this.play(CG) : null === ws.santaHintHat && null !== ss.santaHintHat && this.play(mG) : this.play(lG))
      }
      receiveStatus(ss) {
        (ss.santaStatusKnown && !this.spotted || ss.santaStatusHatKnown && !this.hatSpotted) && this.play(gG), this.spotted = ss.santaStatusKnown, this.hatSpotted = ss.santaStatusHatKnown;
        const ws = !0 === ss.santaStatusRush;
        if (ws !== this.rush) {
          if (this.rush = ws, ws) {
            const [ss, ws] = yG;
            this.api.playSound(this.localPlayerId, rG, ss, ws), this.play(FG)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, MG, .5, 1.2)
      }
      setBells(ss) {
        this.bells = ss;
        const ws = DG[ss],
          [Gs, us] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ss, ns) => {
          var cs;
          const [Es, Ks] = null !== (cs = ws[ns]) && void 0 !== cs ? cs : [0, 1], bs = Math.min(1, Es * Gs), os = Ks * us;
          var Zs;
          (0 === bs && ss.target > 0 && ss.sound && this.stopLater(ss), ss.target = bs, bs > 0 && os !== ss.rate) && (ss.rate = os, null === (Zs = ss.sound) || void 0 === Zs || Zs.rate(os))
        }))
      }
      receiveFx(ss) {
        let {
          santaFxKind: ws,
          santaFxAt: Gs
        } = ss;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === ws) Gs && this.burst(xG(Gs));
          else if ("toTunnel" === ws) this.later(300, (() => {
          const [ss, ws, Gs] = this.ahead();
          this.burst([qG([ss, ws - 1, Gs], 36)])
        }));
        else {
          const [ss, ws, Gs] = this.ahead();
          this.burst(xG([ss, ws - .6, Gs], .8))
        }
      }
      frame(ss) {
        const {
          cameraPosition: ws,
          cameraDirection: Gs
        } = ss;
        this.camera[0] = ws[0], this.camera[1] = ws[1], this.camera[2] = ws[2], this.look[0] = Gs[0], this.look[1] = Gs[1], this.look[2] = Gs[2];
        const us = performance.now(),
          ns = Math.min(.1, (us - (this.lastFrameAt || us)) / 1e3);
        this.lastFrameAt = us;
        for (const Es of this.layers) {
          if (0 === Es.volume && 0 === Es.target && !Es.sound) continue;
          Es.target > 0 && !Es.sound && (Es.sound = this.api.playSound(this.localPlayerId, rG, 0, Es.rate, void 0, !0));
          const ss = (Es.target > Es.volume ? 3 : 1.2) * ns;
          var cs;
          if (Es.volume = Es.target > Es.volume ? Math.min(Es.target, Es.volume + ss) : Math.max(Es.target, Es.volume - ss), Es.volume <= 0 && 0 === Es.target) this.silence(Es);
          else null === (cs = Es.sound) || void 0 === cs || cs.setRelativeVolume(Es.volume)
        }
      }
      dispose() {
        for (const ss of this.timers) window.clearTimeout(ss);
        this.timers.clear();
        for (const ss of this.layers) ss.target = 0, this.silence(ss)
      }
      silence(ss) {
        var ws;
        null === (ws = ss.sound) || void 0 === ws || ws.stop(), ss.sound = null, ss.volume = 0
      }
      stopLater(ss) {
        const ws = ss.sound,
          Gs = window.setTimeout((() => {
            this.timers.delete(Gs), ss.sound === ws && 0 === ss.target && this.silence(ss)
          }), ss.volume / 1.2 * 1e3 + 150);
        this.timers.add(Gs)
      }
      ahead() {
        const [ss, ws, Gs] = this.camera, [us, ns, cs] = this.look;
        return [ss + 1.8 * us, ws + 1.8 * ns - .35, Gs + 1.8 * cs]
      }
      later(ss, ws) {
        const Gs = window.setTimeout((() => {
          this.timers.delete(Gs), ws()
        }), ss);
        this.timers.add(Gs)
      }
      play(ss) {
        for (const [ws, Gs, us] of ss) 0 === ws ? this.api.playSound(this.localPlayerId, QG, Gs, us) : this.later(ws, (() => {
          this.api.playSound(this.localPlayerId, QG, Gs, us)
        }))
      }
      burst(ss) {
        for (const ws of ss) this.api.playParticleEffect(zG(ws, this.particleShare))
      }
    }
    class IG {
      constructor(ss) {
        this.api = ss, this.wait = null
      }
      Wo(ss) {
        const ws = performance.now();
        this.wait = {
          min: ss.santaFlyoverMin,
          max: ss.santaFlyoverMax,
          start: ss.santaFlyoverStart,
          until: ws + ss.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: ws
        }
      }
      frame(ss) {
        const ws = this.wait;
        if (!ws) return;
        const Gs = performance.now(),
          us = Gs - ws.lastFrameAt;
        ws.lastFrameAt = Gs, Gs > ws.until ? this.wait = null : null !== ws.loadedAt ? (ws.settledFrames = us <= 60 ? ws.settledFrames + 1 : 0, ws.settledFrames >= 6 && Gs - ws.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ss && this.isLoaded(ws, ss) && (ws.loadedAt = Gs)
      }
      isLoaded(ss, ws) {
        let {
          min: Gs,
          max: us,
          start: ns
        } = ss;
        if (ws[0] < Gs[0] || ws[0] > us[0] || ws[2] < Gs[2] || ws[2] > us[2]) return !1;
        const cs = sw.i.zo,
          Es = ss => ss.map((ss => Math.floor(ss / cs))),
          Ks = [Es(ws), Es(ns)],
          [bs, os] = [Es(Gs), Es(us)];
        for (let Zs = bs[0]; Zs <= os[0]; Zs++)
          for (let ss = bs[1]; ss <= os[1]; ss++)
            for (let ws = bs[2]; ws <= os[2]; ws++) {
              if (Ks.some((Gs => {
                  let [us, ns, cs] = Gs;
                  return (Zs - us) ** 2 + (ss - ns) ** 2 + (ws - cs) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Zs * cs, ss * cs, ws * cs)) return !1
            }
        return !0
      }
    }
    var eG = Gs(42924),
      BG = Gs(1505);
    class HG {
      constructor(ss) {
        this.api = ss, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Qo()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Qo()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Qo()
      }
      resend() {
        this.sent = null, this.Qo()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Qo() {
        var ss, ws, Gs;
        const us = (0, BG.cb)().gameRender(),
          ns = null !== (ss = null === us || void 0 === us ? void 0 : us.backing) && void 0 !== ss ? ss : null === us || void 0 === us ? void 0 : us.canvas,
          cs = null !== (ws = null === ns || void 0 === ns ? void 0 : ns.width) && void 0 !== ws ? ws : 0,
          Es = null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.height) && void 0 !== Gs ? Gs : 0;
        if (cs <= 0 || Es <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Ks = window.innerWidth / window.innerHeight,
          bs = (0, eG.h)(cs, Es),
          os = this.sent;
        if (os && Math.abs(Ks / os.aspect - 1) < .02 && Math.abs(bs / os.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Ks,
          tagScale: bs
        };
        const Zs = {
          santaViewAspect: Ks,
          santaTagScale: bs
        };
        this.api.sendMessageToServer("secretSantaView", Zs)
      }
    }
    var TG = Gs(43660),
      hG = Gs(43669),
      SG = Gs(40508);
    const tG = [{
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
      RG = (0, ns.memo)((function() {
        const {
          t: ss
        } = (0, Us.B)();
        return (0, ps.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [tG.map((ws => {
            let {
              icon: Gs,
              title: us,
              line: ns,
              points: cs
            } = ws;
            return (0, ps.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, ps.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, ps.jsx)(fs.e, {
                  name: Gs
                })
              }), (0, ps.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, ps.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ss(us)
                }), (0, ps.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ss(ns, {
                    points: cs
                  })
                })]
              })]
            }, us)
          })), (0, ps.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, ps.jsx)(fs.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, ps.jsx)("span", {
              children: ss("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      WG = "secretSantaIntroShown";
    class VG {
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
        const ws = performance.now(),
          Gs = this.snowAlpha(ws);
        if ("off" === this.stage) {
          if (!(Gs >= 1 && (!ss || ws < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", ws)
        }
        const us = Math.min(1, (ws - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Gs >= 1) return void this.draw(us);
          if (!(ws < this.armedUntil)) return Gs > 0 ? void this.draw(us * Gs) : (this.setStage("off", ws), void this.draw(0));
          this.armedUntil = 0, this.startIntro(ws, us)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(ws)), this.snowCleared ||= Gs <= 0, !(ws >= this.introUntil || this.snowCleared && Gs > 0)) return void this.draw(us);
          this.fadeOut(ws, this.drawn)
        }
        const ns = this.outFrom * (1 - (ws - this.stageAt) / 200);
        ns <= 0 && this.setStage("off", ws), this.draw(Math.max(0, ns))
      }
      closable(ss) {
        return "intro" === this.stage && ss - this.stageAt >= 1e3
      }
      setStage(ss, ws) {
        this.stage = ss, this.stageAt = ws, this.drawClosable(!1)
      }
      startIntro(ss, ws) {
        const Gs = this.introCount();
        Zs.f.setItem(WG, Gs + 1), this.introUntil = ss + (Gs < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ss), this.stageAt = ss - 300 * ws
      }
      fadeOut(ss, ws) {
        this.outFrom = Math.max(0, ws), this.setStage("out", ss)
      }
      introCount() {
        var ss;
        return null !== (ss = Zs.f.getItem(WG)) && void 0 !== ss ? ss : 0
      }
      snowAlpha(ss) {
        var ws, Gs, us, ns;
        (null === (ws = this.fade) || void 0 === ws || !ws.isConnected) && ss - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ss, this.fade = document.querySelector(`[${SG.c}]`));
        const cs = null === (Gs = this.fade) || void 0 === Gs ? void 0 : Gs.style;
        if (!cs || "none" === cs.display) return 0;
        const Es = null !== (us = null === (ns = cs.backgroundColor.match(/\d+/g)) || void 0 === ns ? void 0 : ns.slice(0, 3).map(Number)) && void 0 !== us ? us : [];
        return 3 === Es.length && Es.every((ss => ss >= 200)) && Number(cs.opacity) || 0
      }
      draw(ss) {
        const ws = Math.round(100 * ss) / 100;
        this.element && ws !== this.drawn && (this.drawn = ws, this.element.style.opacity = String(ws), this.element.style.display = ws > 0 ? "flex" : "none")
      }
      drawClosable(ss) {
        this.element && ss !== this.drawnClosable && (this.drawnClosable = ss, this.element.classList.toggle("Closable", ss))
      }
    }
    const LG = (0, ns.memo)((function(ss) {
        let {
          controller: ws
        } = ss;
        const {
          t: Gs
        } = (0, Us.B)(), {
          isTouchScreen: us
        } = (0, bs.t)(["isTouchScreen"]), cs = (0, os.E)();
        return (0, ns.useEffect)((() => {
          const ss = () => {
            ws.close()
          };
          return window.addEventListener("pointerdown", ss, !0), () => {
            window.removeEventListener("pointerdown", ss, !0)
          }
        }), [ws]), (0, ps.jsx)("div", {
          ref: ws.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, ps.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, ps.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, ps.jsx)(fs.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Gs("secretSantaHud:titleName")]
            }), (0, ps.jsx)(RG, {}), !cs && (0, ps.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, ps.jsx)(fs.e, {
                name: us ? "hand-back-point-up" : "computer-mouse"
              }), Gs(us ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      pG = "SecretSantaMode";

    function vG(ss) {
      document.body.classList.toggle("SecretSantaPodium", ss)
    }
    const YG = function(ss, ws, Gs, us) {
      let {
        localPlayerId: Es
      } = us;
      const Ks = new Vs((() => {
          var ss;
          null === (ss = Ps) || void 0 === ss || ss.wrapStarted()
        })),
        bs = new VG,
        os = [0, 0, 0];
      let Zs = null,
        Us = null,
        Ps = null,
        xs = null,
        qs = null,
        ks = null,
        Qs = null,
        Ms = null;
      const ls = ss => {
          Zs && null !== ss && ss !== Es && !Ms && (Ms = {
            target: ss,
            at: performance.now(),
            first: null
          })
        },
        Cs = (ss, ws) => {
          Ms = null, Ks.pressGift(ss.at, ws)
        },
        ms = (ss, ws, Gs) => {
          const us = [0, 0, 0];
          Gs && ss.readDrawnPosition(ws.target, us) ? ws.first ? Cs(ws, function(ss, ws, Gs, us) {
            const ns = Gs[0] - ss[0],
              cs = Gs[1] - ss[1],
              Es = Gs[2] - ss[2],
              Ks = Math.hypot(ns, cs, Es);
            return 0 === Ks || us <= 0 ? {
              oU: Ks,
              awaySpeed: 0
            } : {
              oU: Ks,
              awaySpeed: (ns * (Gs[0] - ws[0]) + cs * (Gs[1] - ws[1]) + Es * (Gs[2] - ws[2])) / Ks / us
            }
          }(Gs, ws.first.pos, us, (performance.now() - ws.first.at) / 1e3)) : ws.first = {
            pos: us,
            at: performance.now()
          } : Cs(ws, null)
        };
      return {
        onCreate: ss => {
          Zs = ss, document.body.classList.add(pG), Ps = new OG(ss, Es), xs = new TG.d(ss, hG.g), qs = new IG(ss), ks = new HG(ss);
          const ws = new nw(ss, (ws => {
            const Gs = {
              santaGiveTarget: ws
            };
            ss.sendMessageToServer("secretSantaGive", Gs), ls(ws)
          }));
          Qs = ws, Us = (0, cs.Z)((0, ns.createElement)(ns.Fragment, null, (0, ns.createElement)(Xw, {
            controller: Ks
          }), (0, ns.createElement)(ds, {
            controller: Ks,
            aim: ws
          }), (0, ns.createElement)(Ys, {
            controller: Ks
          }), (0, ns.createElement)(LG, {
            controller: bs
          })))
        },
        onClose: () => {
          var ss, ws, Gs, us, ns;
          document.body.classList.remove(pG), vG(!1), null === (ss = Us) || void 0 === ss || ss(), Us = null, Ks.dispose(), null === (ws = Ps) || void 0 === ws || ws.dispose(), Ps = null, null === (Gs = xs) || void 0 === Gs || Gs.dispose(), xs = null, qs = null, null === (us = ks) || void 0 === us || us.dispose(), ks = null, null === (ns = Qs) || void 0 === ns || ns.dispose(), Qs = null, Zs = null
        },
        onPlayerAltAction: (ss, ws, Gs, us, ns, cs) => {
          ls(cs)
        },
        onPlayerAttackEntity: (ss, ws) => {
          ls(ws)
        },
        onAfterRender: (ss, ws) => {
          var Gs, us, ns, cs, Us;
          const ks = null !== (Gs = Zs) && void 0 !== Gs && Gs.readDrawnPosition(Es, os) ? os : null;
          Ms && Zs && ms(Zs, Ms, ks), null === (us = Qs) || void 0 === us || us.frame(ws, ks, Ks.getView().naughtyEndsAt > performance.now()), Ks.frame(ws.cameraHeading, ks), null === (ns = Ps) || void 0 === ns || ns.frame(ws), null === (cs = xs) || void 0 === cs || cs.onAfterRender(ws.cameraPosition), null === (Us = qs) || void 0 === Us || Us.frame(ks), bs.frame(Ks.getView().shown)
        },
        onReceivedMessageFromServer: (ss, ws) => {
          var Gs;
          if ("secretSantaHint" === ss) Ks.receiveHint(ws), null === (Gs = Ps) || void 0 === Gs || Gs.receiveHint(ws);
          else if ("secretSantaStatus" === ss) {
            var us;
            Ks.receiveStatus(ws), null === (us = Ps) || void 0 === us || us.receiveStatus(ws)
          } else if ("secretSantaWrap" === ss) {
            Ms && Cs(Ms, null);
            const {
              santaWrapMs: ss,
              santaWrapDone: Gs
            } = ws;
            Ks.receiveWrap(ss, Gs)
          } else if ("secretSantaMarket" === ss) {
            var ns;
            null === (ns = Ps) || void 0 === ns || ns.reset(), Ks.receiveMarket(ws)
          } else if ("secretSantaBells" === ss) {
            var cs;
            const {
              santaBellsLevel: ss
            } = ws;
            Ks.receiveBells(ss), null === (cs = Ps) || void 0 === cs || cs.setBells(ss)
          } else if ("secretSantaFx" === ss) {
            var Es;
            const ss = ws;
            "toTunnel" === ss.santaFxKind && Ks.snowBlink(), null === (Es = Ps) || void 0 === Es || Es.receiveFx(ss)
          } else if ("secretSantaTip" === ss) Ks.tips.Wo(ws.santaTipMoment);
          else if ("secretSantaFlyover" === ss) {
            var os, Us;
            if (null === (os = qs) || void 0 === os || os.Wo(ws), bs.receiveFlyover(ws.santaFlyoverWaitMs), bs.isFirstMatches()) null === (Us = Zs) || void 0 === Us || Us.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ss) {
            const {
              santaPodiumShown: ss
            } = ws;
            var xs;
            if (vG(ss), !ss) null === (xs = ks) || void 0 === xs || xs.resend()
          }
        }
      }
    }
  },
  42924: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      h: () => cs
    });
    const us = 1400,
      ns = .45;

    function cs(ss, ws) {
      const Gs = Math.max(ss, ws);
      return Gs < us ? Math.pow(us / Gs, ns) : 1
    }
    const Es = .9;

    function Ks(ss, ws, Gs, us, ns, cs) {
      if (!(ns > 0 && ns < cs && ws > 0)) return ss;
      const Ks = 2 * Gs * us * (ns / cs);
      return Ks > 0 ? Math.min(ss, Es * Ks / ws) : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);