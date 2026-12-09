export const id = 314;
export const ids = [314];
export const modules = {
  43751: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => bj
    });
    const le = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Me = je(69),
      ae = je(3916),
      Re = je(1315),
      ne = je.n(Re),
      Ye = je(20),
      re = je(1704),
      oe = je(42),
      Ke = je(1412),
      ie = je(40220),
      Ae = je(1765),
      we = je(28);
    var fe = je(42439),
      Ne = je(42434);
    const Pe = 2 * Math.PI * 17;

    function me(ee, Qe, je) {
      const {
        santaMarketMinX: le,
        santaMarketMinZ: Me,
        santaMarketSize: ae
      } = ee;
      return (0, Ne.b)(Qe, je, {
        mapMinX: le,
        mapMaxX: le + ae,
        mapMinZ: Me,
        mapMaxZ: Me + ae
      })
    }

    function pe(ee) {
      const Qe = 100 / 3;
      return [ee % 3 * Qe, Math.floor(ee / 3) * Qe]
    }

    function ce(ee, Qe, je) {
      return function(ee, Qe, je, le, Me) {
        const ae = je / 3,
          Re = ee => Math.min(2, Math.max(0, Math.floor(ee / ae)));
        return 3 * Re(Me - Qe) + 2 - Re(le - ee)
      }(ee.santaMarketMinX, ee.santaMarketMinZ, ee.santaMarketSize, Qe, je)
    }
    const ve = "secretSantaDistrictEntered",
      Se = "data-here";
    class he {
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
      update(ee, Qe, je, le, Me) {
        const ae = performance.now(),
          Re = 100 / ee.santaMarketSize,
          ne = 4 + .008 * Math.min(1e3, ae - this.lastAt),
          Ye = Math.hypot(Qe - this.lastLeft, je - this.lastTop) > ne * Re;
        this.lastLeft = Qe, this.lastTop = je, this.lastAt = ae;
        const re = Ye ? -1 : this.here,
          oe = function(ee, Qe, je, le, Me) {
            if (ee >= 0) {
              const Qe = 100 / 3,
                [ae, Re] = pe(ee);
              if (je >= ae - Me && je <= ae + Qe + Me && le >= Re - Me && le <= Re + Qe + Me) return ee
            }
            return Qe
          }(re, le, Qe, je, 1.5 * Re);
        if (oe !== this.here) {
          var Ke, ie;
          this.here = oe;
          const Qe = ee.santaMarketDistricts[oe];
          re >= 0 && ae - (null !== (Ke = this.bannerAt[oe]) && void 0 !== Ke ? Ke : -1 / 0) >= 8e3 ? (this.bannerAt[oe] = ae, this.bannerSeq++, this.setBanner({
            key: Qe,
            seq: this.bannerSeq,
            at: ae
          })) : (null === (ie = this.getBanner()) || void 0 === ie ? void 0 : ie.key) !== Qe && this.setBanner(null)
        }
        var Ae, we;
        this.here !== this.drawnHere && (null === (Ae = this.drawnCell) || void 0 === Ae || Ae.removeAttribute(Se), this.drawnCell = Me.querySelector(`[data-district="${this.here}"]`), null === (we = this.drawnCell) || void 0 === we || we.setAttribute(Se, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ee) {
        null === ee && null === this.banner || (this.banner = ee, we.i.iK(ve, ee))
      }
    }
    const Ge = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      Fe = ["blend", "clues", "bells", "tree", "coal"],
      ge = "secretSantaGiftedTipNext";
    const te = "secretSantaTipChanged";
    class Be {
      constructor() {
        this.shown = null, this.count = 0, this.WM = null, this.hideTimer = null
      }
      WK(ee) {
        this.clearTimers(), this.WM = setTimeout((() => {
          var Qe;
          this.WM = null;
          const {
            tip: je,
            next: le
          } = function(ee, Qe) {
            if ("caught" === ee || "coaled" === ee) return {
              tip: ee,
              next: Qe
            };
            const je = Qe % Fe.length;
            return {
              tip: Fe[je],
              next: je + 1
            }
          }(ee, null !== (Qe = oe.i.getItem(ge)) && void 0 !== Qe ? Qe : 0);
          "gifted" === ee && oe.i.setItem(ge, le), this.showNow(je)
        }), 700)
      }
      show(ee) {
        this.clearTimers(), this.showNow(ee)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ee) {
        this.set({
          tip: ee,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ee) {
        ee !== this.shown && (this.shown = ee, we.i.iK(te, ee))
      }
      clearTimers() {
        this.WM && (clearTimeout(this.WM), this.WM = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class ze {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ee, this.minSpanMs = Qe, this.element = null, this.animation = null
      }
      bind(ee, Qe, je) {
        this.element = ee, this.run(Qe, je)
      }
      run(ee) {
        var Qe;
        let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Qe = this.animation) || void 0 === Qe || Qe.cancel(), this.animation = null, !this.element || null === ee) return;
        const le = Math.max(1, je, this.minSpanMs),
          Me = le - je,
          ae = ee => Math.max(0, Math.min(1, ee / le));
        this.animation = this.element.animate([this.at(ae(Math.max(0, ee) + Me)), this.at(ae(Me))], {
          duration: Math.max(1, ee),
          fill: "forwards"
        })
      }
    }

    function Le() {
      return new ze((ee => ({
        opacity: .5 + .5 * ee
      })), 5e3)
    }
    class Te {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ee, Qe, je) {
        var le, Me;
        this.forgetOldRoundTrips(ee);
        const ae = ee - this.lastPressAt;
        if (this.lastPressAt = ee, ae < this.quietMs() || this.awaitingTimedOut(ee) || "idle" !== this.state || je || ee < this.cooldownUntil || null === Qe) return 0;
        const Re = Math.max(0, Qe.awaySpeed) * ((null !== (le = this.averageRoundTrip) && void 0 !== le ? le : 300) / 1e3);
        return Qe.distance + Re > 5 ? 0 : (this.state = "predicted", this.predictedAt = ee, 500 + (null !== (Me = this.averageRoundTrip) && void 0 !== Me ? Me : 0))
      }
      WK(ee, Qe, je) {
        const le = Qe > 0 || !je,
          Me = "predicted" === this.state;
        return je && (this.cooldownUntil = ee + 1e3), le && Me ? this.learnRoundTrip(ee, ee - this.predictedAt) : le && this.awaitingTimedOut(ee) && (this.timedOutPressAt = null), Qe > 0 ? (this.state = "confirmed", Me ? null : {
          kind: "start",
          ms: Qe
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: je
        })
      }
      expired(ee) {
        var Qe;
        return !("predicted" !== this.state || ee - this.predictedAt < 1200 + (null !== (Qe = this.averageRoundTrip) && void 0 !== Qe ? Qe : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ee, ee - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ee;
        const Qe = this.recentRoundTrips.reduce(((ee, Qe) => {
          let {
            ms: je
          } = Qe;
          return Math.max(ee, je)
        }), null !== (ee = this.averageRoundTrip) && void 0 !== ee ? ee : 0);
        return Math.max(300, Qe > 0 ? 1.5 * Qe + 300 : 1e3)
      }
      awaitingTimedOut(ee) {
        return null !== this.timedOutPressAt && ee - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ee) {
        for (; this.recentRoundTrips.length > 0 && ee - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ee, Qe) {
        const je = Math.min(2e3, Math.max(0, Qe));
        this.averageRoundTrip = null === this.averageRoundTrip ? je : this.averageRoundTrip + .3 * (je - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ee,
          ms: je
        })
      }
    }
    const Ue = "secretSantaHudChanged",
      qe = "SecretSantaHudShown",
      Je = "SecretSantaMatchOrFinish",
      We = "SecretSantaNaughtyLock",
      Ce = ["Wrapping", "Naughty", "Cancelled"],
      ye = {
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
    class Ie {
      constructor(ee) {
        this.onWrapStart = ee, this.view = ye, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new ze((ee => ({
          strokeDashoffset: 1 - ee
        }))), this.targetGlow = Le(), this.circleFade = Le(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Te, this.district = new he, this.tips = new Be, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ee => {
          this.map = ee, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ee => {
          this.arrow = ee, this.drawnArrow = ""
        }, this.bindCountdown = ee => {
          this.countdown.bind(ee, this.hintMsLeft())
        }, this.bindTargetGlow = ee => {
          this.targetGlow.bind(ee, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ee => {
          this.circleFade.bind(ee, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ee => {
          var Qe;
          this.stopRing(), this.ring = ee, this.ringFill = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SecretSantaRingFill")) && void 0 !== Qe ? Qe : null;
          const je = this.view.naughtyEndsAt - performance.now();
          ee && je > 0 && this.runRing("Naughty", je)
        }, this.bindFlash = ee => {
          var Qe;
          null === (Qe = this.flashAnimation) || void 0 === Qe || Qe.cancel(), this.flashAnimation = null, this.flash = ee
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ee) {
        this.district.reset(), this.tips.clear(), this.iK({
          ...this.view,
          market: ee,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ee) {
        ee !== this.view.bells && this.iK({
          ...this.view,
          bells: ee
        })
      }
      receiveHint(ee) {
        const Qe = this.view.hint,
          je = He(this.view.nextHintAt, performance.now() + ee.santaHintNextInMs, 1e3),
          le = je > this.view.nextHintAt,
          Me = !Qe || Qe.santaHintContract !== ee.santaHintContract || Qe.santaHintDistrict !== ee.santaHintDistrict || Qe.santaHintCircleX !== ee.santaHintCircleX || Qe.santaHintCircleZ !== ee.santaHintCircleZ,
          ae = "hunting" === ee.santaHintState && (le || Me) ? this.view.pulse + 1 : this.view.pulse;
        ae !== this.view.pulse && (this.targetFreshAt = performance.now()), this.iK({
          ...this.view,
          hint: ee,
          nextHintAt: je,
          pulse: ae
        }), this.restartCountdown()
      }
      receiveStatus(ee) {
        var Qe, je;
        const le = performance.now(),
          Me = He(this.view.endsAt, le + ee.santaStatusMsLeft),
          ae = ee.santaStatusNaughtyMs > 0 ? He(this.view.naughtyEndsAt, le + ee.santaStatusNaughtyMs) : 0,
          Re = 0 !== ae && 0 === this.view.naughtyEndsAt,
          ne = null !== (Qe = ee.santaStatusTreeLitInMs) && void 0 !== Qe ? Qe : null,
          Ye = null === ne ? 0 : He(this.view.treeLitAt, le + ne),
          re = !0 === ee.santaStatusRush,
          oe = re && 0 === this.view.rushBannerAt ? le : this.view.rushBannerAt;
        this.iK({
          ...this.view,
          status: ee,
          endsAt: Me,
          naughtyEndsAt: ae,
          treeLitAt: Ye,
          rush: re,
          rushBannerAt: oe,
          shown: ee.santaStatusMsLeft > 0
        }), this.scheduleEnd(Me - le), Re ? this.runRing("Naughty", ee.santaStatusNaughtyMs) : 0 === ae && null !== (je = this.ring) && void 0 !== je && je.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ee, Qe) {
        if (!this.view.shown) return;
        const je = this.wrap.press(ee, Qe, this.view.naughtyEndsAt > ee);
        je > 0 && this.startWrapRing(Math.max(1, je - (performance.now() - ee)))
      }
      receiveWrap(ee, Qe) {
        const je = this.wrap.WK(performance.now(), ee, Qe);
        "start" === (null === je || void 0 === je ? void 0 : je.kind) ? this.startWrapRing(je.ms): "end" === (null === je || void 0 === je ? void 0 : je.kind) && this.endWrapRing(je.done)
      }
      snowBlink() {
        var ee, Qe, je;
        null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel();
        this.flashAnimation = null !== (Qe = null === (je = this.flash) || void 0 === je ? void 0 : je.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Qe ? Qe : null
      }
      frame(ee, Qe) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: je,
          hint: le
        } = this.view;
        if (!this.view.shown || !je || !Qe || !this.arrow || !this.map) return;
        const [Me, ae] = me(je, Qe[0], Qe[2]), Re = Math.min(100, Math.max(0, Me)), ne = Math.min(100, Math.max(0, ae)), Ye = Math.min(95, Math.max(5, Re)), re = Math.min(95, Math.max(5, ne)), oe = Math.round(180 * function(ee) {
          return ee - fe.c
        }(ee) / Math.PI), Ke = `${Ye.toFixed(1)}% ${re.toFixed(1)}% ${oe}`;
        Ke !== this.drawnArrow && (this.drawnArrow = Ke, this.arrow.style.left = `${Ye.toFixed(1)}%`, this.arrow.style.top = `${re.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${oe}deg)`), this.district.update(je, Re, ne, ce(je, Qe[0], Qe[2]), this.map);
        const ie = "hunting" === (null === le || void 0 === le ? void 0 : le.santaHintState) ? le : null,
          Ae = null !== ie && function(ee, Qe) {
            let [je, , le] = Qe;
            const {
              santaHintCircleX: Me,
              santaHintCircleZ: ae,
              santaHintCircleR: Re
            } = ee;
            return null !== Me && null !== ae && Re > 0 && Math.hypot(je - Me, le - ae) <= Re
          }(ie, Qe);
        Ae !== this.drawnInCircle && (this.drawnInCircle = Ae, this.map.toggleAttribute("data-in-circle", Ae))
      }
      dispose() {
        var ee;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Je), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(qe, We), this.view = ye
      }
      iK(ee) {
        this.view = ee, document.body.classList.toggle(qe, ee.shown), document.body.classList.toggle(We, ee.shown && 0 !== ee.naughtyEndsAt), ee.shown && (this.clearFinishEnd(), document.body.classList.add(Je)), we.i.iK(Ue, ee, !0)
      }
      scheduleEnd(ee) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.iK({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Je)
          }), 13e3)
        }), ee)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ee;
        return "hunting" === (null === (ee = this.view.hint) || void 0 === ee ? void 0 : ee.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ee = this.hintMsLeft();
        this.countdown.run(ee), this.targetGlow.run(ee, this.targetFadeMs()), this.circleFade.run(ee, this.targetFadeMs())
      }
      runRing(ee, Qe) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ee);
        const [je, le] = "Wrapping" === ee ? [Pe, 0] : [0, Pe], Me = [{
          strokeDashoffset: je
        }, {
          strokeDashoffset: le
        }], ae = this.ringFill.animate(Me, {
          duration: Qe,
          fill: "forwards"
        });
        this.ringAnimation = ae, "Naughty" === ee && (ae.onfinish = () => {
          this.ringAnimation === ae && this.stopRing()
        })
      }
      startWrapRing(ee) {
        this.runRing("Wrapping", ee), this.onWrapStart()
      }
      endWrapRing(ee) {
        const Qe = this.ring;
        if (null === Qe || void 0 === Qe || !Qe.classList.contains("Wrapping")) return;
        var je, le;
        ee ? null === (je = this.ringAnimation) || void 0 === je || je.finish() : null === (le = this.ringAnimation) || void 0 === le || le.pause();
        Qe.classList.toggle("Cancelled", !ee);
        const Me = Qe.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ee ? 1.6 : .8
        }], {
          duration: ee ? 350 : 300,
          easing: ee ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Me, Me.onfinish = () => {
          this.ringEndAnimation === Me && this.stopRing()
        }
      }
      stopRing() {
        var ee, Qe, je;
        null === (ee = this.ringAnimation) || void 0 === ee || ee.cancel(), null === (Qe = this.ringEndAnimation) || void 0 === Qe || Qe.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (je = this.ring) || void 0 === je || je.classList.remove(...Ce)
      }
    }

    function He(ee, Qe) {
      return 0 === ee || Qe - ee > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Qe : Math.min(ee, Qe)
    }
    var se = je(1515);
    const be = "secretSantaControlsShown",
      de = (0, Me.memo)((function(ee) {
        let {
          controller: Qe
        } = ee;
        const {
          isTouchScreen: je
        } = (0, Ye.n)(["isTouchScreen"]), le = (0, re.v)(), {
          t: ae
        } = (0, Ke.F)(), Re = (0, Ae.f)(Ue, Qe.getView()).shown, we = (0, ie.j)(), [fe] = (0, Me.useState)((() => {
          var ee;
          return null !== (ee = oe.i.getItem(be)) && void 0 !== ee ? ee : 0
        })), [Ne, Pe] = (0, Me.useState)(fe >= 2), [me, pe] = (0, Me.useState)(!1), ce = (0, Me.useRef)(!1), ve = je && !le, Se = !Ne && me && Re && !ve;
        return (0, Me.useEffect)((() => {
          if (!Re || me || Ne) return;
          const ee = setTimeout((() => {
            pe(!0)
          }), 16500);
          return () => {
            clearTimeout(ee)
          }
        }), [Re, me, Ne]), (0, Me.useEffect)((() => {
          !Se || we || ce.current || (ce.current = !0, oe.i.setItem(be, fe + 1))
        }), [Se, we, fe]), (0, Me.useEffect)((() => {
          !Ne && me && Re && ve && (Qe.tips.show("give"), oe.i.setItem(be, fe + 1), Pe(!0))
        }), [Ne, me, Re, ve, Qe, fe]), (0, ie.l)(Se ? "secretSanta" : null, we, (() => {
          Pe(!0)
        })), Se ? (0, se.jsxs)("div", {
          className: ne()("ControlsTutorialDiv", {
            Covered: we
          }),
          children: [(0, se.jsx)(ie.g, {}), (0, se.jsx)(ie.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, se.jsx)(ie.c, {
            header: ae("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), le && (0, se.jsx)(ie.c, {
            header: ae("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var ke = je(89),
      Oe = je(1676),
      Xe = je(40426),
      xe = je(5546);

    function Ee() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ve = (0, Me.memo)((function(ee) {
      let {
        controller: Qe,
        aim: je
      } = ee;
      const le = (0, Ae.f)(Ue, Qe.getView()).shown,
        {
          clientEscMenuOptions: ae
        } = (0, Ye.n)(["clientEscMenuOptions"]),
        Re = ae.touchActionButtons ? Xe.d.Context : Xe.d.Primary,
        [ne, re] = (0, Me.useState)(Ee);
      return (0, Ae.e)(xe.d, (() => {
        re(Ee())
      })), le && null !== ne && void 0 !== ne && ne.isConnected ? (0, ke.createPortal)((0, se.jsx)(ue, {
        aim: je,
        slot: Re
      }, Re), ne) : null
    }));

    function ue(ee) {
      let {
        aim: Qe,
        slot: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)();
      return (0, se.jsx)(Xe.c, {
        ref: Qe.bindKey,
        slot: je,
        className: "SecretSantaGiveKey",
        label: le("secretSantaHud:giveKey"),
        ...(0, Xe.k)((ee => {
          ee && Qe.press()
        })),
        children: (0, se.jsx)(Oe.e, {
          name: "gift"
        })
      })
    }
    var Ze = je(862);

    function De(ee, Qe, je) {
      const le = je[0] - ee[0],
        Me = je[2] - ee[2],
        ae = Math.hypot(Qe[0], Qe[2]);
      let Re = ee[1];
      const ne = ae > 0 ? (le * Qe[0] + Me * Qe[2]) / ae : 0;
      ne > 0 && (Re += Qe[1] / ae * ne), Re = Math.max(je[1], Math.min(je[1] + 1.8, Re));
      const Ye = [le, Re - ee[1], Me],
        re = Math.hypot(Ye[0], Ye[1], Ye[2]),
        oe = Math.hypot(Qe[0], Qe[1], Qe[2]);
      if (0 === re || 0 === oe) return 0;
      const Ke = (Ye[0] * Qe[0] + Ye[1] * Qe[1] + Ye[2] * Qe[2]) / (re * oe);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Ke))) / Math.PI
    }
    const eQ = [1, .82, .3],
      QQ = Ze.h.hP * Ze.h.playerEyeToHeightRatio;
    class jQ {
      constructor(ee, Qe) {
        this.api = ee, this.give = Qe, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ee => {
          this.key = ee, this.shownCheckedAt = -1 / 0, ee || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ee, Qe, je) {
        this.refreshShown();
        const le = this.shown && Qe && !je ? this.UA(ee, Qe) : null;
        this.setPicked(le), null !== le && this.drawRing(le)
      }
      press() {
        const ee = performance.now();
        null === this.picked || ee - this.lastSentAt < 300 || (this.lastSentAt = ee, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const ee = performance.now();
        if (ee - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = ee;
          const Qe = this.key;
          this.setShown(null !== Qe && null !== Qe.offsetParent && "visible" === getComputedStyle(Qe).visibility)
        }
      }
      setShown(ee) {
        ee !== this.shown && (this.shown = ee, document.body.classList.toggle("SecretSantaGiveKeyOn", ee))
      }
      UA(ee, Qe) {
        const {
          api: je,
          drawn: le,
          eye: Me
        } = this;
        return Me[0] = Qe[0], Me[1] = Qe[1] + QQ, Me[2] = Qe[2], this.candidates.length = 0, je.forEachEntity((ae => {
            if (je.isLocalPlayer(ae) || !je.isEntityInteractable(ae) || !je.isEntityDrawn(ae) || !je.readDrawnPosition(ae, le)) return;
            const Re = Math.hypot(le[0] - Qe[0], le[1] - Qe[1], le[2] - Qe[2]);
            if (Re > 5 || De(Me, ee.cameraDirection, le) > 90) return;
            const ne = this.feet[this.candidates.length] ??= [0, 0, 0];
            ne[0] = le[0], ne[1] = le[1], ne[2] = le[2], this.candidates.push({
              id: ae,
              feet: ne,
              distance: Re
            })
          })),
          function(ee, Qe, je, le) {
            var Me, ae;
            let Re = null,
              ne = 1 / 0;
            for (const Ye of je) {
              const je = De(ee, Qe, Ye.feet);
              je > 20 || (je < ne || je === ne && null !== Re && Ye.distance < Re.distance) && le(Ye) && (Re = Ye, ne = je)
            }
            return null !== (Me = null === (ae = Re) || void 0 === ae ? void 0 : ae.id) && void 0 !== Me ? Me : null
          }(ee.cameraPosition, ee.cameraDirection, this.candidates, (ee => this.canSee(Me, ee.feet)))
      }
      canSee(ee, Qe) {
        const {
          api: je
        } = this, le = Qe[0] - ee[0], Me = Qe[1] + 1.2 - ee[1], ae = Qe[2] - ee[2], Re = Math.ceil(Math.hypot(le, Me, ae) / .25);
        for (let ne = 1; ne < Re; ne++) {
          const Qe = ne / Re;
          if (je.isSolidToPlayerBlockId(je.getBlockId(Math.floor(ee[0] + le * Qe), Math.floor(ee[1] + Me * Qe), Math.floor(ee[2] + ae * Qe)))) return !1
        }
        return !0
      }
      setPicked(ee) {
        var Qe, je;
        ee !== this.picked && (this.picked = ee, null === (Qe = this.key) || void 0 === Qe || null === (je = Qe.firstElementChild) || void 0 === je || je.classList.toggle("Lit", null !== ee), null === ee && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ee) {
        const {
          anchor: Qe
        } = this;
        if (!this.api.readDrawnPosition(ee, Qe)) return;
        Qe[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ee = [],
            Qe = [];
          for (let je = 0; je < 40; je++) {
            const le = je / 40 * Math.PI * 2,
              [Me, ae] = [Math.cos(le), Math.sin(le)];
            ee.push(.48 * Me, 0, .48 * ae, .66 * Me, 0, .66 * ae);
            const [Re, ne] = [2 * je, 2 * je + 1], [Ye, re] = [(je + 1) % 40 * 2, (je + 1) % 40 * 2 + 1];
            Qe.push(Re, ne, re, Re, re, Ye, Re, re, ne, Re, Ye, re)
          }
          return {
            positions: ee,
            indices: Qe
          }
        }(), {
          rgb: eQ,
          alpha: .9
        }, Qe));
        const je = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = je, this.ringScale[2] = je, this.api.setGameMesh(this.ring, {
          anchor: Qe,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var lQ = je(40440),
      MQ = je(37294),
      aQ = je(1329),
      RQ = je(40467);
    const nQ = (0, Me.memo)((function(ee) {
      let {
        controller: Qe,
        naughtyEndsAt: je
      } = ee;
      return (0, se.jsxs)("div", {
        ref: Qe.bindRing,
        className: "SecretSantaRing",
        children: [(0, se.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, se.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, se.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: Pe,
              strokeDashoffset: Pe
            }
          })]
        }), je > 0 && (0, se.jsx)(YQ, {
          endsAt: je
        })]
      })
    }));

    function YQ(ee) {
      let {
        endsAt: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)(), le = (0, RQ.h)(Qe);
      return le <= 0 ? null : (0, se.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, se.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, se.jsx)(Oe.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", je("secretSantaHud:naughty")]
        }), (0, se.jsx)("span", {
          children: je("secretSantaHud:naughtyWait", {
            seconds: le
          })
        })]
      })
    }
    const rQ = "user-magnifying-glass",
      oQ = "eyes",
      KQ = "tree-christmas",
      iQ = {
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

    function AQ(ee) {
      return ee && iQ[ee] || "snowflake"
    }
    const wQ = "SecretSantaDistrictBanner",
      fQ = {
        animationDuration: "2200ms"
      },
      NQ = (0, Me.memo)((function(ee) {
        let {
          controller: Qe
        } = ee;
        const {
          t: je
        } = (0, Ke.F)(), le = (0, Ae.f)(ve, Qe.district.getBanner());
        return le ? (0, se.jsxs)("div", {
          className: ne()(wQ, `District-${le.key}`),
          style: fQ,
          children: [(0, se.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, se.jsx)(Oe.e, {
              name: AQ(le.key)
            })
          }), je(`secretSantaHud:district_${le.key}`)]
        }, le.seq) : null
      }));
    var PQ = je(2434),
      mQ = je(1486);
    const pQ = "\x01",
      cQ = "\x02";

    function vQ(ee) {
      let {
        scarf: Qe,
        className: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)();
      return (0, se.jsxs)("span", {
        className: ne()("SecretSantaScarf", `Scarf-${Qe}`, je),
        children: [(0, se.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), le(`secretSantaHud:scarfName_${Qe}`)]
      })
    }
    const SQ = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIrsC/ciyrJJpmlcJIauU0k8AlAA8p5TeIoT8rVqtfi27jv1KeQC2ba/our4CoEIIWaOUXgJQjuyyBWAfwD1K6c1arXZLYnX7liG7Akk5jnMWwCKl9ANCyC8ArIcNTilNO6Qc/pwQsu04zs5J6glKAEixlhVCSDnDoVFdA1CjlH4LYAygl9KshVKaqdGdoo65BRNzCya++8bFD9+3wx99TAj5N4CbAFyuX2BEEgZgAGuJaW7BRGnBRLFkwDqjvd1eLBlRAACwbtv24uHh4SaXLzJiCQHgOM4NABUAn2W1FuuMhmLJQImd6Z1ULOkwTAKv/RZimfWsMQAcNf7vAWwA+LjnvhFrcYp69jLOa3j13I9uqjAbUl5cATiOc4NSukwI6dj4naylH50r6UkA67Zt/+kk2BDvHlAhhPwquiGrtWRR4AOUHtnQf+I/mj8pNsQbQGzS9OEvLcz/aGKoX+i1KZpvArRbAfw2BdEAwyQoxnvB9EmxocH6fHbNRT9M2v0XRwOg5QY4PPCw96KF6ss23LoPn110wwHUudKxa8a6bdsrg1ddjJSYiCUV+EDL9dFuUbTcoPvO9Ohfmg1pmnZZdRvi3QMyy2tT1Gs+Dl62sb/TQr3m9278iEIbimgawEc86jpKSQPQy1r6+l3sEOd83IY0TVu3LKs0qjrzkFAAgU/h1n283j9q9Nf7HppvAtDsJ3q6mA0lrwOU0kuGYSjdC3gD2I5+ePHfdt/W0o/yFkHBiX2lsuo2xBUApTR2Adx54nEs6+j/C+/HxxWq2xDvHnCP3TABANRrAZqN/j0+k7rYkGmaV/kUOry4AvA87x4h5Gl0W/WV3/mAESjNhgghq1wLHUJcATQajeeU0q+i2/a2+QEIbah4vBd8wpbDlZOIUdBdAAfhh1fbfnTpeLTqAADAShAESs6KuQPwfX8TwJPoNp69ABQoOBryVixvUCaEKDka4g6ALQl/Ed0mwoaSF2NCyIaKNiRqIibchpLDUVVtSAiANBuqvuIzGQM625Cu68v8Ch1MQgAwGxI+GkqZE1QA5LkVPICErQVRSu9EP/O+ECNlcQ7AuuM4Sk3KhAEghHwbnRV7bYpXnCGEiYmIypTSD/gV2r+EAahWqw9kjIaScwKWSVLGhkQuR7tCbYgp7ValSjYk9H5Amg1xWxuinW0IwGU+hfYvoQCYDUlfG2KJCSUk+pakC+DL6AauF2KmqfPHvqYyiQnh94SDINiM2lCzQVGvcZqURWwooTC4JV3CAWiatpmMivC8U4bOiQklbEg4gGq1uk8pjf0ZEU8bUj24JSWWQim9p4INseCWVEkBkGZD1ZccF+cUDm5JAcBsKDYcFZGYUDG4JTOaqERiQnZwSxqAtMQE7zmBisEtaQAajcbzIAhii3OnMbglOx2thA3JDG5JBTAObkkGMA5uybcgCE9MpE/KpCUmpAMQHtyCWsEt6QBOe3BLOgCmUxvcUgKAKvlRTdNOJ4A0G+KZnOuyRH1ddGJCCQBMd6MfRAS3UkZDa6ITEyoBeCw6uOWclx/cUgbAaQ1uKQPgtAa3VAIgNj/aJbgl0oaUApBmQzWOi3M9bEiIlAIAwCWExEZDIoJbKTa0JioxoRoA+L7/UHRiwjmenBMW3FIOwGkLbikFwLbtFUrpz5P3CP6fg1tSn5jlOM4igEX2yOIKgLXEg7mBiA0VpjicL12euCXiwX9CAViWVdJ1fZEtel0PGzzLk3P3tn0+AJhkPfiPK4CwwXVdX46c4fPsy2VSIW9itTyLhfdtPI0vmI5MlAKEHH/+KCFkzbKsUqPReM6l4FEDSHk+9BqAeUpp5gYHgMryRVwtz2C1PIPLc+8O/XzzJWqtN6Os8pHou7Wh2GZKr5qm+YXjOF9RSu+wieKjarW6P6qih3qBQ9jg7E9+Or1goadWyzNYXZh92+iddPuHTXy9+3iYKncU0Y5a4x+3XdSrHYe9W4SQp2yQcJctIA4FpF8Aedu2F1mq+CNN09YHafDLc9NYLc/gp8sXuzZ4UjtvavjzwzsZ9hxA5AjCs+89PPpXK+tRW4SQpyxgdi8IgseHh4eP+nl0fiYAlmWVDMO4QQjZALAyaIMfneGzKOQHf2Tx55tf8rEh1gtyXh7WyyLub+3i8fZBhqNi2gKwSSm95XnezSzXjp4Apqamlgghf2AZymtZajE7XWBn+HtDN3hSvG1o3i7iN4s/AwDU3Tbub+3g7w+f4f7WLnYO6ll/1TfsnTZ/rNVq33XbsetFmGUmN3o1ftjgoYfPTheyVrRvzdvnuAFIjoYLeROV5YuoLF8EAOwc1HF/axcPtnZ7AQnbasOyrK49oSsATdPOMtuJNX44NLxankFl+T2uDZ7UkjOHnG6g6XNYnugxHZmdLuD6dAHXf7IAMCB3Hz5jQHZQd2Nv8rhGCNnQNO2vAAYGMMU8HwAwPzOF3/36Q/z4UhGmkf0FC6PWkjOHB3tPM+w5gPpIw8xOF/Bp5Qo+rVxB3W3hn49e4C+37+PZ3mG4ywprw47qBSAffbFO3jRwtpDDi/1DEEKQmzCQN3XkTEMokCvOBW4AzpiTmfaruy3UGk3U6i5qjSY8PwABYOjx4K+maV1vbw48EaOUwm224TaPup2ua8iZBnIMSKIiI9WobWjJuYB5u4glZw7ORDqAZttDrd5EteGiVm+i2R5N2SObCft+gIbfQoONgHkD+e3SGpp+O8Oe3TU7OYWcfnyUxqvBk+K2FpQEYhr6OyATBjQy3FsUZye7Wmvf8vwgZil1N/NkbCgJWw1tez7ano9DNoeKApnMjW6e0I/2Xr8R3uBJSbsfkASSMw3kJt5ZFg+FZ3iV/a+ClHmFSbPtxXw2ZxqYzBlDjbDCkUp4pqsoZQAkFQWSdcibNjRUXcoCiCo55A2BTE4YaLht7L1unJgGT+pEAEgqCuTJblV2dYaSUqmI06gxAMkaA5CsMQDJGgOQrDEAyRoDkKwxAMkaA5CsMQDJGgOQrDEAyfofoqWWANz8mskAAAAASUVORK5CYII=",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function hQ(ee) {
      let {
        hat: Qe,
        className: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)();
      return (0, se.jsxs)("span", {
        className: ne()("SecretSantaHat", `Hat-${Qe}`, je),
        children: [(0, se.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: SQ[Qe],
          alt: "",
          draggable: !1
        }), le(`secretSantaHud:hatName_${Qe}`)]
      })
    }

    function GQ(ee) {
      let {
        scarf: Qe,
        hat: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)();
      return (0, se.jsx)(se.Fragment, {
        children: FQ(le("secretSantaHud:lookName", {
          scarf: pQ,
          hat: cQ
        }), (0, se.jsx)(vQ, {
          scarf: Qe
        }), (0, se.jsx)(hQ, {
          hat: je
        }))
      })
    }

    function FQ(ee) {
      for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
      const ae = [];
      return ee.split(pQ).forEach(((ee, Qe) => {
        Qe > 0 && ae.push(je[0]), ee.split(cQ).forEach(((ee, Qe) => {
          Qe > 0 && ae.push(je[1]), ae.push(ee)
        }))
      })), ae.map(((ee, Qe) => (0, se.jsx)(Me.Fragment, {
        children: ee
      }, Qe)))
    }
    const gQ = {
        circle: {
          icon: rQ,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: rQ,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: KQ,
          text: "secretSantaHud:targetLit"
        }
      },
      tQ = (0, Me.memo)((function(ee) {
        var Qe, je, le;
        let {
          controller: ae,
          market: Re,
          hint: Ye,
          nextHintAt: re,
          pulse: oe,
          rush: ie
        } = ee;
        const {
          t: Ae
        } = (0, Ke.F)(), we = (0, PQ.m)("hiddenPlayerNames"), fe = null !== (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.santaHintState) && void 0 !== Qe ? Qe : "none", Ne = null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.santaHintTargetName) && void 0 !== je ? je : null, Pe = null !== Ne && (0, se.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, mQ.g)(Ne, we)
        }), me = "hunting" === fe && null !== Ye, pe = me && !0 === Ye.santaHintTreeLit, ce = function(ee, Qe) {
          const [je, le] = (0, Me.useState)(null);
          Qe && (null === je || void 0 === je ? void 0 : je.contract) !== ee && le({
            contract: ee,
            until: performance.now() + 1e4
          });
          const ae = (null === je || void 0 === je ? void 0 : je.contract) === ee ? je.until : 0,
            Re = (0, RQ.h)(ae);
          0 !== ae && 0 === Re && le({
            contract: ee,
            until: 0
          });
          return Qe && Re > 0
        }(null !== (le = null === Ye || void 0 === Ye ? void 0 : Ye.santaHintContract) && void 0 !== le ? le : 0, me && Ye.santaHintCircleR > 0 && !pe && !ie), ve = me && !0 === Ye.santaHintCatchUp;
        let Se, he = `${fe}-${null!==Ne&&void 0!==Ne?Ne:""}`;
        if (Ye && "none" !== fe && Pe)
          if ("lost" === fe) Se = (0, se.jsxs)(se.Fragment, {
            children: [(0, se.jsx)(Oe.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", FQ(Ae("secretSantaHud:lostLine", {
              name: pQ
            }), Pe)]
          });
          else if (null !== Ye.santaHintScarf) {
          var Ge, Fe;
          he += `-scarf-${Ye.santaHintScarf}-${null!==(Ge=Ye.santaHintHat)&&void 0!==Ge?Ge:""}`, Se = FQ(Ae("secretSantaHud:lookingFor", {
            name: pQ,
            clue: cQ
          }), Pe, (0, se.jsx)(zQ, {
            scarf: Ye.santaHintScarf,
            hat: null !== (Fe = Ye.santaHintHat) && void 0 !== Fe ? Fe : null
          }))
        } else {
          const ee = null === Re || void 0 === Re ? void 0 : Re.santaMarketDistricts[Ye.santaHintDistrict];
          he += `-district-${null!==ee&&void 0!==ee?ee:"?"}`, Se = FQ(Ae("secretSantaHud:findIn", {
            name: pQ,
            district: cQ
          }), Pe, (0, se.jsxs)("span", {
            className: ne()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ee && `District-${ee}`),
            children: [(0, se.jsx)(Oe.e, {
              name: AQ(ee)
            }), " ", void 0 !== ee ? Ae(`secretSantaHud:district_${ee}`) : "?"]
          }))
        } else Se = Ae("secretSantaHud:finding");
        const [ge, te] = (0, Me.useState)({
          key: he,
          pulse: oe
        });
        ge.key !== he && te({
          key: he,
          pulse: oe
        });
        const Be = ge.key === he && oe !== ge.pulse;
        return (0, se.jsxs)("div", {
          className: ne()("SecretSantaTarget", `State-${fe}`),
          children: [Se, "hunting" === fe && (0, se.jsxs)(se.Fragment, {
            children: [(0, se.jsx)(BQ, {
              controller: ae,
              nextHintAt: re,
              note: pe ? "lit" : ce ? ve ? "catchUp" : "circle" : null
            }), Be && (0, se.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, oe)]
          })]
        }, he)
      }));

    function BQ(ee) {
      let {
        controller: Qe,
        nextHintAt: je,
        note: le
      } = ee;
      const {
        t: ae
      } = (0, Ke.F)(), Re = (0, RQ.h)(je), [ne, Ye] = (0, Me.useState)(null), [re, oe] = (0, Me.useState)(null);
      (0, Me.useLayoutEffect)((() => {
        if (!ne) return;
        const ee = () => {
          const ee = ne.offsetWidth,
            Qe = ne.offsetHeight;
          oe((je => je && je.width === ee && je.height === Qe ? je : {
            width: ee,
            height: Qe
          }))
        };
        ee();
        const Qe = new ResizeObserver(ee);
        return Qe.observe(ne), () => {
          Qe.disconnect()
        }
      }), [ne]);
      return (0, se.jsxs)(se.Fragment, {
        children: [(0, se.jsx)("div", {
          ref: Ye,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: re && re.width > 8 && re.height > 8 && (0, se.jsx)("svg", {
            viewBox: `0 0 ${re.width} ${re.height}`,
            children: (0, se.jsx)("path", {
              ref: Qe.bindCountdown,
              d: `M${re.width/2} 2H${re.width-2}V${re.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === le ? (0, se.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, se.jsx)(Oe.e, {
            name: "arrows-rotate"
          }), " ", ae("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Re)
          })]
        }) : (0, se.jsx)(LQ, {
          kind: le
        }, le)]
      })
    }

    function zQ(ee) {
      let {
        scarf: Qe,
        hat: je
      } = ee;
      return (0, se.jsxs)(se.Fragment, {
        children: [(0, se.jsx)(vQ, {
          scarf: Qe,
          className: "SecretSantaClueChip"
        }), null !== je && (0, se.jsxs)(se.Fragment, {
          children: [(0, se.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, se.jsx)(hQ, {
            hat: je,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function LQ(ee) {
      let {
        kind: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)(), {
        icon: le,
        text: Me
      } = gQ[Qe];
      return (0, se.jsxs)("div", {
        className: ne()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Qe}`),
        children: [(0, se.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, se.jsx)(Oe.e, {
            name: le
          })
        }), " ", je(Me)]
      })
    }
    const TQ = "SecretSantaTip",
      UQ = (0, Me.memo)((function(ee) {
        let {
          controller: Qe
        } = ee;
        const {
          t: je
        } = (0, Ke.F)(), le = (0, Ae.f)(te, Qe.tips.getShown());
        return le ? (0, se.jsxs)("div", {
          className: TQ,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, se.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, se.jsx)(Oe.e, {
              name: Ge[le.tip]
            })
          }), (0, se.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, se.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, se.jsx)(Oe.e, {
                name: "lightbulb"
              }), " ", je("secretSantaHud:tipTitle")]
            }), (0, se.jsx)("span", {
              className: "SecretSantaTipLine",
              children: je(`secretSantaHud:tip_${le.tip}`)
            })]
          })]
        }, le.id) : null
      })),
      qQ = "SecretSantaRushBanner",
      JQ = {
        animationDuration: "4500ms"
      },
      WQ = (0, Me.memo)((function(ee) {
        let {
          shownAt: Qe
        } = ee;
        const {
          t: je
        } = (0, Ke.F)(), le = (0, RQ.h)(0 === Qe ? 0 : Qe + 4500);
        return 0 === Qe || 0 === le ? null : (0, se.jsxs)("div", {
          className: qQ,
          style: JQ,
          children: [(0, se.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, se.jsx)(Oe.e, {
              name: "bells"
            })
          }), (0, se.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, se.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: je("secretSantaHud:rushTitle")
            }), (0, se.jsx)("span", {
              className: "SecretSantaRushLine",
              children: je("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function CQ(ee) {
      let {
        litAt: Qe,
        hunters: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)(), Me = (0, RQ.h)(Qe);
      return (0, se.jsxs)("span", {
        className: ne()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Me <= 0
        }),
        children: [(0, se.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, se.jsx)(Oe.e, {
            name: KQ
          })
        }), " ", Me > 0 ? le("secretSantaHud:treeLightsOn", {
          seconds: Me
        }) : le(je > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function yQ(ee) {
      let {
        on: Qe
      } = ee;
      return (0, se.jsx)("span", {
        className: ne()("SecretSantaTreeLightString", {
          On: Qe
        }),
        "aria-hidden": "true"
      })
    }
    const IQ = (0, Me.memo)((function(ee) {
      var Qe, je;
      let {
        controller: Me,
        market: ae,
        hint: Re,
        pulse: Ye,
        treeLightsOn: re,
        santaDistricts: oe
      } = ee;
      const {
        t: ie
      } = (0, Ke.F)(), Ae = null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.santaHintState) && void 0 !== Qe ? Qe : "none", we = "hunting" === Ae && Re ? Re.santaHintDistrict : -1, fe = null !== (je = null === ae || void 0 === ae ? void 0 : ae.santaMarketDistricts) && void 0 !== je ? je : le, Ne = "hunting" === Ae && ae && Re ? function(ee, Qe) {
        const {
          santaHintCircleX: je,
          santaHintCircleZ: le,
          santaHintCircleR: Me,
          santaHintContract: ae
        } = Qe;
        if (null === je || null === le || Me <= 0) return null;
        const [Re, ne] = me(ee, je, le), Ye = 200 * Me / ee.santaMarketSize, re = sQ(Re), oe = Math.sqrt(Math.max(0, (Ye / 2) ** 2 - (re - Re) ** 2)), Ke = sQ(ne - oe >= 9 ? ne - oe : ne + oe);
        return {
          left: Re,
          top: ne,
          size: Ye,
          contract: ae,
          badgeLeft: re,
          badgeTop: Ke
        }
      }(ae, Re) : null;
      return (0, se.jsxs)("div", {
        ref: Me.bindMap,
        className: ne()("SecretSantaMinimap", `State-${Ae}`, {
          WithCircle: null !== Ne
        }),
        children: [(0, se.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, se.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: fe.map(((ee, Qe) => (0, se.jsxs)("div", {
            className: ne()("SecretSantaDistrict", `District-${ee}`, {
              Target: Qe === we
            }),
            "data-district": Qe,
            children: [(0, se.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, se.jsx)(Oe.e, {
                name: AQ(ee)
              })
            }), (0, se.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: ie(`secretSantaHud:district_${ee}`)
            }), "greatTree" === ee && (0, se.jsx)(yQ, {
              on: re
            })]
          }, ee)))
        }), we >= 0 && (0, se.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: HQ(we),
          children: [(0, se.jsx)("div", {
            ref: Me.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, se.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, Ye)]
        }), oe.map((ee => (0, se.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: HQ(ee),
          "aria-label": ie("secretSantaHud:santaArea"),
          children: (0, se.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, se.jsx)(Oe.e, {
              name: oQ
            })
          })
        }, ee))), Ne && (0, se.jsxs)("div", {
          ref: Me.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, se.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Ne.left}%`,
              top: `${Ne.top}%`,
              width: `${Ne.size}%`,
              height: `${Ne.size}%`
            }
          }, Ne.contract), (0, se.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Ne.badgeLeft}%`,
              top: `${Ne.badgeTop}%`
            },
            children: (0, se.jsx)(Oe.e, {
              name: rQ
            })
          }, `badge-${Ne.contract}`)]
        }), (0, se.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, se.jsx)("div", {
            ref: Me.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, se.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, se.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, se.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, se.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Ae && (0, se.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, se.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, se.jsx)(Oe.e, {
              name: "snowflake"
            })
          }), (0, se.jsx)("span", {
            className: "SmallTextBold",
            children: ie("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function HQ(ee) {
      const [Qe, je] = pe(ee);
      return {
        left: `${Qe}%`,
        top: `${je}%`
      }
    }

    function sQ(ee) {
      return Math.min(91, Math.max(9, ee))
    }

    function bQ(ee) {
      let {
        bells: Qe
      } = ee;
      return (0, se.jsx)("div", {
        className: ne()("SecretSantaFrost", `Bells-${Qe}`),
        "aria-hidden": "true",
        children: (0, se.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function dQ(ee) {
      let {
        bells: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)();
      return (0, se.jsxs)("span", {
        className: ne()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Qe}`),
        children: [(0, se.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, se.jsx)(Oe.e, {
            name: "bell"
          })
        }), " ", je(2 === Qe ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const kQ = [],
      OQ = [wQ, qQ, TQ];

    function XQ(ee) {
      var Qe, je;
      let {
        controller: le
      } = ee;
      const Me = (0, Ae.f)(Ue, le.getView());
      return (0, se.jsxs)(se.Fragment, {
        children: [Me.shown && (0, se.jsx)(bQ, {
          bells: Me.bells
        }), (0, se.jsx)("div", {
          ref: le.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, se.jsx)(nQ, {
          controller: le,
          naughtyEndsAt: Me.naughtyEndsAt
        }), Me.shown && (0, se.jsxs)(se.Fragment, {
          children: [(0, se.jsx)(DQ, {
            controller: le,
            status: Me.status,
            endsAt: Me.endsAt,
            bells: Me.bells,
            treeLitAt: Me.treeLitAt,
            rush: Me.rush,
            rushBannerAt: Me.rushBannerAt
          }), (0, se.jsx)(xQ, {
            controller: le,
            market: Me.market,
            hint: Me.hint,
            pulse: Me.pulse,
            treeLightsOn: 0 !== Me.treeLitAt,
            rush: Me.rush,
            santaDistricts: null !== (Qe = null === (je = Me.status) || void 0 === je ? void 0 : je.santaStatusSantaDistricts) && void 0 !== Qe ? Qe : kQ
          }), (0, se.jsx)(lQ.e, {
            children: (0, se.jsx)(tQ, {
              controller: le,
              market: Me.market,
              hint: Me.hint,
              nextHintAt: Me.nextHintAt,
              pulse: Me.pulse,
              rush: Me.rush
            })
          })]
        })]
      })
    }

    function xQ(ee) {
      let {
        controller: Qe,
        market: je,
        hint: le,
        pulse: ae,
        treeLightsOn: Re,
        rush: Ye,
        santaDistricts: re
      } = ee;
      const {
        t: oe
      } = (0, Ke.F)(), [ie, Ae] = (0, Me.useState)(null);
      (0, xe.n)(ie, EQ);
      const we = Ye ? re : kQ;
      return (0, se.jsx)("div", {
        ref: Ae,
        className: ne()("SecretSantaMapPanel", {
          WithLegendRoom: Ye
        }),
        children: (0, se.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, se.jsx)(IQ, {
            controller: Qe,
            market: je,
            hint: le,
            pulse: ae,
            treeLightsOn: Re,
            santaDistricts: we
          }), Ye && (0, se.jsxs)("div", {
            className: ne()("SecretSantaMapLegend", {
              Empty: 0 === we.length
            }),
            children: [(0, se.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, se.jsx)(Oe.e, {
                name: oQ
              })
            }), (0, se.jsx)("span", {
              children: oe("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function EQ(ee) {
      const Qe = () => {
        const Qe = ee.getBoundingClientRect();
        let je = 0;
        for (const ee of ZQ()) ee.left < Qe.right && ee.right > Qe.left && (je = Math.max(je, ee.bottom));
        const le = (0, xe.i)(Qe.left, Qe.right, je);
        VQ(ee, "--ss-map-top", je + 6), VQ(ee, "--ss-map-bottom", null === le ? null : (0, xe.f)(ee) - le + 6)
      };
      Qe();
      const je = uQ(Qe);
      return {
        layout: Qe,
        clear: () => {
          je(), ee.style.removeProperty("--ss-map-top"), ee.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function VQ(ee, Qe, je) {
      const le = null === je ? "" : `${Math.ceil(je)}px`;
      ee.style.getPropertyValue(Qe) !== le && ee.style.setProperty(Qe, le)
    }

    function uQ(ee) {
      const Qe = document.querySelector(`.${MQ.j}`),
        je = new ResizeObserver(ee);
      for (const ae of [document.querySelector(`.${MQ.g}`), Qe]) ae && je.observe(ae);
      const le = new MutationObserver(ee),
        Me = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".TopRightElementsRight");
      return Me && le.observe(Me, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        je.disconnect(), le.disconnect()
      }
    }

    function ZQ() {
      const ee = `.${MQ.j}`,
        Qe = document.querySelectorAll(`.${MQ.g}, ${ee} .TopRightIcon:not(.TopRightTray *), ${ee} .CondensedSocialBarInner`);
      return Array.from(Qe, (ee => ee.getBoundingClientRect())).filter((ee => ee.width > 0 && ee.height > 0))
    }
    const DQ = (0, Me.memo)((function(ee) {
      let {
        controller: Qe,
        status: je,
        endsAt: le,
        bells: ae,
        treeLitAt: Re,
        rush: ne,
        rushBannerAt: Ye
      } = ee;
      const {
        t: re
      } = (0, Ke.F)(), [oe, ie] = (0, Me.useState)(null);
      return function(ee) {
        (0, Me.useLayoutEffect)((() => {
          if (!ee) return;
          const Qe = document.documentElement;
          let je = 0,
            le = window.innerWidth;
          const Me = () => {
              ee.style.removeProperty("top");
              const le = ZQ(),
                Me = Array.from(ee.children).filter((ee => ee instanceof HTMLElement && !OQ.some((Qe => ee.classList.contains(Qe))))),
                ae = ee.getBoundingClientRect(),
                Re = Me.map((ee => {
                  const Qe = ae.left + ee.offsetLeft,
                    je = ae.top + ee.offsetTop;
                  return {
                    left: Qe,
                    right: Qe + ee.offsetWidth,
                    top: je,
                    bottom: je + ee.offsetHeight
                  }
                }));
              let ne = 0;
              for (let ee = 0; ee < le.length; ee++) {
                let ee = ne;
                for (const Qe of Re)
                  for (const je of le) {
                    Qe.left < je.right + MQ.d && Qe.right > je.left - MQ.d && Qe.top + ne < je.bottom + 4 && Qe.bottom + ne > je.top && (ee = Math.max(ee, Math.ceil(je.bottom + 4 - Qe.top)))
                  }
                if (ee === ne) break;
                ne = ee
              }
              ne > 0 && (ee.style.top = `${ee.getBoundingClientRect().top+ne}px`);
              const Ye = Math.max(0, ...Re.map((ee => ee.bottom - ae.top)));
              (0, aQ.j)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (je = Math.max(je, Math.ceil(ee.getBoundingClientRect().top + Ye)), Qe.style.setProperty("--ss-top-bar-bottom", `${je}px`))
            },
            ae = () => {
              window.innerWidth !== le && (le = window.innerWidth, je = 0), Me()
            };
          Me();
          const Re = new ResizeObserver(Me);
          Re.observe(ee);
          const ne = uQ(Me),
            Ye = new MutationObserver((ee => {
              ee.some((ee => {
                const Qe = ee.target instanceof Element ? ee.target : ee.target.parentElement;
                return !(null !== Qe && void 0 !== Qe && Qe.closest(".SecretSantaClock"))
              })) && Me()
            }));
          Ye.observe(ee, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const re = new MutationObserver((ee => {
              ee.some((ee => ee.target instanceof Element && ee.target.classList.contains("Chat"))) && Me()
            })),
            oe = document.querySelector(".TopLeftElements");
          return oe && re.observe(oe, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", ae), () => {
            Re.disconnect(), ne(), Ye.disconnect(), re.disconnect(), window.removeEventListener("resize", ae), Qe.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ee])
      }(oe), (0, se.jsxs)("div", {
        ref: ie,
        className: "SecretSantaTop",
        children: [(0, se.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, se.jsx)(ej, {
            endsAt: le,
            rush: ne
          }), je && (0, se.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, se.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, se.jsx)(Oe.e, {
                name: "star"
              }), " ", je.santaStatusPoints]
            }, je.santaStatusPoints), (0, se.jsx)("span", {
              className: "SecretSantaRank",
              children: re("secretSantaHud:rank", {
                rank: je.santaStatusRank,
                players: je.santaStatusPlayers
              })
            })]
          })]
        }), je && (0, se.jsx)(Qj, {
          status: je,
          bells: ae,
          treeLitAt: Re
        }), (0, se.jsx)(NQ, {
          controller: Qe
        }), (0, se.jsx)(WQ, {
          shownAt: Ye
        }), (0, se.jsx)(UQ, {
          controller: Qe
        })]
      })
    }));

    function ej(ee) {
      let {
        endsAt: Qe,
        rush: je
      } = ee;
      const le = (0, RQ.h)(Qe);
      return 0 === Qe ? (0, se.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, se.jsxs)("span", {
        className: ne()("SecretSantaClock", {
          Rush: je,
          Urgent: le <= 30
        }),
        children: [(0, se.jsx)(Oe.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, se.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, RQ.d)(le)
        }, je ? le : void 0)]
      })
    }
    const Qj = (0, Me.memo)((function(ee) {
      let {
        status: Qe,
        bells: je,
        treeLitAt: le
      } = ee;
      const {
        t: Me
      } = (0, Ke.F)(), ae = Math.min(2, Math.max(0, Qe.santaStatusHunters)), Re = Qe.santaStatusScarf, ne = (0, se.jsx)(GQ, {
        scarf: Re,
        hat: Qe.santaStatusHat
      });
      let Ye = (0, se.jsx)("span", {
        children: FQ(Me("secretSantaHud:youWearLook", {
          look: pQ
        }), ne)
      });
      if (Qe.santaStatusKnown) {
        const ee = Qe.santaStatusHatKnown ? FQ(Me("secretSantaHud:spottedLook", {
          look: pQ
        }), ne) : FQ(Me("secretSantaHud:spottedScarf", {
          scarf: pQ
        }), (0, se.jsx)(vQ, {
          scarf: Re
        }));
        Ye = (0, se.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, se.jsx)(Oe.e, {
            name: "eye"
          }), " ", ee]
        })
      }
      let re = null;
      return 0 !== le ? re = (0, se.jsx)(CQ, {
        litAt: le,
        hunters: ae
      }) : 0 !== je ? re = (0, se.jsx)(dQ, {
        bells: je
      }) : ae > 0 && (re = (0, se.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, se.jsx)(Oe.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Me(1 === ae ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, se.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [re, Ye]
      }, ae)
    }));
    var jj = je(3600);
    const lj = [226, 36, 52],
      Mj = [246, 250, 255],
      aj = [168, 214, 255],
      Rj = [24, 24, 28],
      nj = [44, 44, 50],
      Yj = [112, 112, 122],
      rj = [255, 112, 36];

    function oj(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ee[0], ee[1], ee[2], je],
        maxColor: [Qe[0], Qe[1], Qe[2], je]
      }, {
        timeFraction: 1,
        minColor: [ee[0], ee[1], ee[2], 0],
        maxColor: [Qe[0], Qe[1], Qe[2], 0]
      }]
    }

    function Kj(ee, Qe, je) {
      let [le, Me, ae] = ee;
      return {
        pos1: [le - Qe, Me, ae - Qe],
        pos2: [le + Qe, Me + je, ae + Qe]
      }
    }

    function ij(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const je = .45 * Qe;
      return [{
        texture: "square_particle",
        ...Kj(ee, je, 1.4 * Qe),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Qe,
        maxSize: .34 * Qe,
        manualEmitCount: Math.round(26 * Qe),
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
        colorGradients: oj(nj, Yj, .95),
        hideDist: 48,
        blendMode: jj.e.Standard
      }, {
        texture: "square_particle",
        ...Kj(ee, .6 * je, 1.2 * Qe),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Qe),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Rj[0], Rj[1], Rj[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Rj[0], Rj[1], Rj[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: jj.e.Standard
      }, {
        texture: "glint",
        ...Kj(ee, .7 * je, 1.2 * Qe),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Qe),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: oj(rj, lj),
        hideDist: 48,
        blendMode: jj.e.Add
      }]
    }

    function Aj(ee, Qe) {
      return {
        texture: "glint",
        ...Kj(ee, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Qe,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: oj(Mj, aj),
        hideDist: 16,
        blendMode: jj.e.Add
      }
    }
    var wj = je(117);
    const fj = "harp_pling",
      Nj = "cloth1",
      Pj = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      mj = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      pj = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      cj = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      vj = "keysJingle",
      Sj = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      hj = [.6, 1.35],
      Gj = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Fj(ee, Qe) {
      return 1 === Qe ? ee : {
        ...ee,
        manualEmitCount: Math.max(1, Math.round(ee.manualEmitCount * Qe))
      }
    }
    class gj {
      constructor(ee, Qe) {
        this.api = ee, this.localPlayerId = Qe, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, wj.isMobile)() ? .6 : 1, ee.preloadSounds([fj, vj, Nj])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ee) {
        const Qe = this.hint;
        this.hint = ee, "none" !== ee.santaHintState && (Qe && Qe.santaHintContract === ee.santaHintContract ? null === Qe.santaHintScarf && null !== ee.santaHintScarf ? this.play(mj) : null === Qe.santaHintHat && null !== ee.santaHintHat && this.play(pj) : this.play(Pj))
      }
      receiveStatus(ee) {
        (ee.santaStatusKnown && !this.spotted || ee.santaStatusHatKnown && !this.hatSpotted) && this.play(cj), this.spotted = ee.santaStatusKnown, this.hatSpotted = ee.santaStatusHatKnown;
        const Qe = !0 === ee.santaStatusRush;
        if (Qe !== this.rush) {
          if (this.rush = Qe, Qe) {
            const [ee, Qe] = hj;
            this.api.playSound(this.localPlayerId, vj, ee, Qe), this.play(Gj)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Nj, .5, 1.2)
      }
      setBells(ee) {
        this.bells = ee;
        const Qe = Sj[ee],
          [je, le] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ee, Me) => {
          var ae;
          const [Re, ne] = null !== (ae = Qe[Me]) && void 0 !== ae ? ae : [0, 1], Ye = Math.min(1, Re * je), re = ne * le;
          var oe;
          (0 === Ye && ee.target > 0 && ee.sound && this.stopLater(ee), ee.target = Ye, Ye > 0 && re !== ee.rate) && (ee.rate = re, null === (oe = ee.sound) || void 0 === oe || oe.rate(re))
        }))
      }
      receiveFx(ee) {
        let {
          santaFxKind: Qe,
          santaFxAt: je
        } = ee;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Qe) je && this.burst(ij(je));
          else if ("toTunnel" === Qe) this.later(300, (() => {
          const [ee, Qe, je] = this.ahead();
          this.burst([Aj([ee, Qe - 1, je], 36)])
        }));
        else {
          const [ee, Qe, je] = this.ahead();
          this.burst(ij([ee, Qe - .6, je], .8))
        }
      }
      frame(ee) {
        const {
          cameraPosition: Qe,
          cameraDirection: je
        } = ee;
        this.camera[0] = Qe[0], this.camera[1] = Qe[1], this.camera[2] = Qe[2], this.look[0] = je[0], this.look[1] = je[1], this.look[2] = je[2];
        const le = performance.now(),
          Me = Math.min(.1, (le - (this.lastFrameAt || le)) / 1e3);
        this.lastFrameAt = le;
        for (const Re of this.layers) {
          if (0 === Re.volume && 0 === Re.target && !Re.sound) continue;
          Re.target > 0 && !Re.sound && (Re.sound = this.api.playSound(this.localPlayerId, vj, 0, Re.rate, void 0, !0));
          const ee = (Re.target > Re.volume ? 3 : 1.2) * Me;
          var ae;
          if (Re.volume = Re.target > Re.volume ? Math.min(Re.target, Re.volume + ee) : Math.max(Re.target, Re.volume - ee), Re.volume <= 0 && 0 === Re.target) this.silence(Re);
          else null === (ae = Re.sound) || void 0 === ae || ae.setRelativeVolume(Re.volume)
        }
      }
      dispose() {
        for (const ee of this.timers) window.clearTimeout(ee);
        this.timers.clear();
        for (const ee of this.layers) ee.target = 0, this.silence(ee)
      }
      silence(ee) {
        var Qe;
        null === (Qe = ee.sound) || void 0 === Qe || Qe.stop(), ee.sound = null, ee.volume = 0
      }
      stopLater(ee) {
        const Qe = ee.sound,
          je = window.setTimeout((() => {
            this.timers.delete(je), ee.sound === Qe && 0 === ee.target && this.silence(ee)
          }), ee.volume / 1.2 * 1e3 + 150);
        this.timers.add(je)
      }
      ahead() {
        const [ee, Qe, je] = this.camera, [le, Me, ae] = this.look;
        return [ee + 1.8 * le, Qe + 1.8 * Me - .35, je + 1.8 * ae]
      }
      later(ee, Qe) {
        const je = window.setTimeout((() => {
          this.timers.delete(je), Qe()
        }), ee);
        this.timers.add(je)
      }
      play(ee) {
        for (const [Qe, je, le] of ee) 0 === Qe ? this.api.playSound(this.localPlayerId, fj, je, le) : this.later(Qe, (() => {
          this.api.playSound(this.localPlayerId, fj, je, le)
        }))
      }
      burst(ee) {
        for (const Qe of ee) this.api.playParticleEffect(Fj(Qe, this.particleShare))
      }
    }
    class tj {
      constructor(ee) {
        this.api = ee, this.wait = null
      }
      WK(ee) {
        const Qe = performance.now();
        this.wait = {
          min: ee.santaFlyoverMin,
          max: ee.santaFlyoverMax,
          start: ee.santaFlyoverStart,
          until: Qe + ee.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Qe
        }
      }
      frame(ee) {
        const Qe = this.wait;
        if (!Qe) return;
        const je = performance.now(),
          le = je - Qe.lastFrameAt;
        Qe.lastFrameAt = je, je > Qe.until ? this.wait = null : null !== Qe.loadedAt ? (Qe.settledFrames = le <= 60 ? Qe.settledFrames + 1 : 0, Qe.settledFrames >= 6 && je - Qe.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ee && this.isLoaded(Qe, ee) && (Qe.loadedAt = je)
      }
      isLoaded(ee, Qe) {
        let {
          min: je,
          max: le,
          start: Me
        } = ee;
        if (Qe[0] < je[0] || Qe[0] > le[0] || Qe[2] < je[2] || Qe[2] > le[2]) return !1;
        const ae = Ze.h.tK,
          Re = ee => ee.map((ee => Math.floor(ee / ae))),
          ne = [Re(Qe), Re(Me)],
          [Ye, re] = [Re(je), Re(le)];
        for (let oe = Ye[0]; oe <= re[0]; oe++)
          for (let ee = Ye[1]; ee <= re[1]; ee++)
            for (let Qe = Ye[2]; Qe <= re[2]; Qe++) {
              if (ne.some((je => {
                  let [le, Me, ae] = je;
                  return (oe - le) ** 2 + (ee - Me) ** 2 + (Qe - ae) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(oe * ae, ee * ae, Qe * ae)) return !1
            }
        return !0
      }
    }
    var Bj = je(42886),
      zj = je(1532);
    class Lj {
      constructor(ee) {
        this.api = ee, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.cK()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.cK()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.cK()
      }
      resend() {
        this.sent = null, this.cK()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      cK() {
        var ee, Qe, je;
        const le = (0, zj.ab)().gameRender(),
          Me = null !== (ee = null === le || void 0 === le ? void 0 : le.backing) && void 0 !== ee ? ee : null === le || void 0 === le ? void 0 : le.canvas,
          ae = null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.width) && void 0 !== Qe ? Qe : 0,
          Re = null !== (je = null === Me || void 0 === Me ? void 0 : Me.height) && void 0 !== je ? je : 0;
        if (ae <= 0 || Re <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const ne = window.innerWidth / window.innerHeight,
          Ye = (0, Bj.g)(ae, Re),
          re = this.sent;
        if (re && Math.abs(ne / re.aspect - 1) < .02 && Math.abs(Ye / re.tagScale - 1) < .02) return;
        this.sent = {
          aspect: ne,
          tagScale: Ye
        };
        const oe = {
          santaViewAspect: ne,
          santaTagScale: Ye
        };
        this.api.sendMessageToServer("secretSantaView", oe)
      }
    }
    var Tj = je(43632),
      Uj = je(43635),
      qj = je(40311);
    const Jj = [{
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
      Wj = (0, Me.memo)((function() {
        const {
          t: ee
        } = (0, Ke.F)();
        return (0, se.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Jj.map((Qe => {
            let {
              icon: je,
              title: le,
              line: Me,
              points: ae
            } = Qe;
            return (0, se.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, se.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, se.jsx)(Oe.e, {
                  name: je
                })
              }), (0, se.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, se.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ee(le)
                }), (0, se.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ee(Me, {
                    points: ae
                  })
                })]
              })]
            }, le)
          })), (0, se.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, se.jsx)(Oe.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, se.jsx)("span", {
              children: ee("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Cj = "secretSantaIntroShown";
    class yj {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ee => {
          this.element = ee, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ee) {
        this.armedUntil = performance.now() + ee + 3e3
      }
      close() {
        const ee = performance.now();
        this.closable(ee) && this.fadeOut(ee, 1)
      }
      frame(ee) {
        const Qe = performance.now(),
          je = this.snowAlpha(Qe);
        if ("off" === this.stage) {
          if (!(je >= 1 && (!ee || Qe < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Qe)
        }
        const le = Math.min(1, (Qe - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (je >= 1) return void this.draw(le);
          if (!(Qe < this.armedUntil)) return je > 0 ? void this.draw(le * je) : (this.setStage("off", Qe), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Qe, le)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Qe)), this.snowCleared ||= je <= 0, !(Qe >= this.introUntil || this.snowCleared && je > 0)) return void this.draw(le);
          this.fadeOut(Qe, this.drawn)
        }
        const Me = this.outFrom * (1 - (Qe - this.stageAt) / 200);
        Me <= 0 && this.setStage("off", Qe), this.draw(Math.max(0, Me))
      }
      closable(ee) {
        return "intro" === this.stage && ee - this.stageAt >= 1e3
      }
      setStage(ee, Qe) {
        this.stage = ee, this.stageAt = Qe, this.drawClosable(!1)
      }
      startIntro(ee, Qe) {
        const je = this.introCount();
        oe.i.setItem(Cj, je + 1), this.introUntil = ee + (je < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ee), this.stageAt = ee - 300 * Qe
      }
      fadeOut(ee, Qe) {
        this.outFrom = Math.max(0, Qe), this.setStage("out", ee)
      }
      introCount() {
        var ee;
        return null !== (ee = oe.i.getItem(Cj)) && void 0 !== ee ? ee : 0
      }
      snowAlpha(ee) {
        var Qe, je, le, Me;
        (null === (Qe = this.fade) || void 0 === Qe || !Qe.isConnected) && ee - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ee, this.fade = document.querySelector(`[${qj.d}]`));
        const ae = null === (je = this.fade) || void 0 === je ? void 0 : je.style;
        if (!ae || "none" === ae.display) return 0;
        const Re = null !== (le = null === (Me = ae.backgroundColor.match(/\d+/g)) || void 0 === Me ? void 0 : Me.slice(0, 3).map(Number)) && void 0 !== le ? le : [];
        return 3 === Re.length && Re.every((ee => ee >= 200)) && Number(ae.opacity) || 0
      }
      draw(ee) {
        const Qe = Math.round(100 * ee) / 100;
        this.element && Qe !== this.drawn && (this.drawn = Qe, this.element.style.opacity = String(Qe), this.element.style.display = Qe > 0 ? "flex" : "none")
      }
      drawClosable(ee) {
        this.element && ee !== this.drawnClosable && (this.drawnClosable = ee, this.element.classList.toggle("Closable", ee))
      }
    }
    const Ij = (0, Me.memo)((function(ee) {
        let {
          controller: Qe
        } = ee;
        const {
          t: je
        } = (0, Ke.F)(), {
          isTouchScreen: le
        } = (0, Ye.n)(["isTouchScreen"]), ae = (0, re.v)();
        return (0, Me.useEffect)((() => {
          const ee = () => {
            Qe.close()
          };
          return window.addEventListener("pointerdown", ee, !0), () => {
            window.removeEventListener("pointerdown", ee, !0)
          }
        }), [Qe]), (0, se.jsx)("div", {
          ref: Qe.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, se.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, se.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, se.jsx)(Oe.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), je("secretSantaHud:titleName")]
            }), (0, se.jsx)(Wj, {}), !ae && (0, se.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, se.jsx)(Oe.e, {
                name: le ? "hand-back-point-up" : "computer-mouse"
              }), je(le ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Hj = "SecretSantaMode";

    function sj(ee) {
      document.body.classList.toggle("SecretSantaPodium", ee)
    }
    const bj = function(ee, Qe, je, le) {
      let {
        localPlayerId: Re
      } = le;
      const ne = new Ie((() => {
          var ee;
          null === (ee = ie) || void 0 === ee || ee.wrapStarted()
        })),
        Ye = new yj,
        re = [0, 0, 0];
      let oe = null,
        Ke = null,
        ie = null,
        Ae = null,
        we = null,
        fe = null,
        Ne = null,
        Pe = null;
      const me = ee => {
          oe && null !== ee && ee !== Re && !Pe && (Pe = {
            target: ee,
            at: performance.now(),
            first: null
          })
        },
        pe = (ee, Qe) => {
          Pe = null, ne.pressGift(ee.at, Qe)
        },
        ce = (ee, Qe, je) => {
          const le = [0, 0, 0];
          je && ee.readDrawnPosition(Qe.target, le) ? Qe.first ? pe(Qe, function(ee, Qe, je, le) {
            const Me = je[0] - ee[0],
              ae = je[1] - ee[1],
              Re = je[2] - ee[2],
              ne = Math.hypot(Me, ae, Re);
            return 0 === ne || le <= 0 ? {
              distance: ne,
              awaySpeed: 0
            } : {
              distance: ne,
              awaySpeed: (Me * (je[0] - Qe[0]) + ae * (je[1] - Qe[1]) + Re * (je[2] - Qe[2])) / ne / le
            }
          }(je, Qe.first.pos, le, (performance.now() - Qe.first.at) / 1e3)) : Qe.first = {
            pos: le,
            at: performance.now()
          } : pe(Qe, null)
        };
      return {
        onCreate: ee => {
          oe = ee, document.body.classList.add(Hj), ie = new gj(ee, Re), Ae = new Tj.c(ee, Uj.h), we = new tj(ee), fe = new Lj(ee);
          const Qe = new jQ(ee, (Qe => {
            const je = {
              santaGiveTarget: Qe
            };
            ee.sendMessageToServer("secretSantaGive", je), me(Qe)
          }));
          Ne = Qe, Ke = (0, ae.T)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(XQ, {
            controller: ne
          }), (0, Me.createElement)(Ve, {
            controller: ne,
            aim: Qe
          }), (0, Me.createElement)(de, {
            controller: ne
          }), (0, Me.createElement)(Ij, {
            controller: Ye
          })))
        },
        onClose: () => {
          var ee, Qe, je, le, Me;
          document.body.classList.remove(Hj), sj(!1), null === (ee = Ke) || void 0 === ee || ee(), Ke = null, ne.dispose(), null === (Qe = ie) || void 0 === Qe || Qe.dispose(), ie = null, null === (je = Ae) || void 0 === je || je.dispose(), Ae = null, we = null, null === (le = fe) || void 0 === le || le.dispose(), fe = null, null === (Me = Ne) || void 0 === Me || Me.dispose(), Ne = null, oe = null
        },
        onPlayerAltAction: (ee, Qe, je, le, Me, ae) => {
          me(ae)
        },
        onPlayerAttackEntity: (ee, Qe) => {
          me(Qe)
        },
        onAfterRender: (ee, Qe) => {
          var je, le, Me, ae, Ke;
          const fe = null !== (je = oe) && void 0 !== je && je.readDrawnPosition(Re, re) ? re : null;
          Pe && oe && ce(oe, Pe, fe), null === (le = Ne) || void 0 === le || le.frame(Qe, fe, ne.getView().naughtyEndsAt > performance.now()), ne.frame(Qe.cameraHeading, fe), null === (Me = ie) || void 0 === Me || Me.frame(Qe), null === (ae = Ae) || void 0 === ae || ae.onAfterRender(Qe.cameraPosition), null === (Ke = we) || void 0 === Ke || Ke.frame(fe), Ye.frame(ne.getView().shown)
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          var je;
          if ("secretSantaHint" === ee) ne.receiveHint(Qe), null === (je = ie) || void 0 === je || je.receiveHint(Qe);
          else if ("secretSantaStatus" === ee) {
            var le;
            ne.receiveStatus(Qe), null === (le = ie) || void 0 === le || le.receiveStatus(Qe)
          } else if ("secretSantaWrap" === ee) {
            Pe && pe(Pe, null);
            const {
              santaWrapMs: ee,
              santaWrapDone: je
            } = Qe;
            ne.receiveWrap(ee, je)
          } else if ("secretSantaMarket" === ee) {
            var Me;
            null === (Me = ie) || void 0 === Me || Me.reset(), ne.receiveMarket(Qe)
          } else if ("secretSantaBells" === ee) {
            var ae;
            const {
              santaBellsLevel: ee
            } = Qe;
            ne.receiveBells(ee), null === (ae = ie) || void 0 === ae || ae.setBells(ee)
          } else if ("secretSantaFx" === ee) {
            var Re;
            const ee = Qe;
            "toTunnel" === ee.santaFxKind && ne.snowBlink(), null === (Re = ie) || void 0 === Re || Re.receiveFx(ee)
          } else if ("secretSantaTip" === ee) ne.tips.WK(Qe.santaTipMoment);
          else if ("secretSantaFlyover" === ee) {
            var re, Ke;
            if (null === (re = we) || void 0 === re || re.WK(Qe), Ye.receiveFlyover(Qe.santaFlyoverWaitMs), Ye.isFirstMatches()) null === (Ke = oe) || void 0 === Ke || Ke.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ee) {
            const {
              santaPodiumShown: ee
            } = Qe;
            var Ae;
            if (sj(ee), !ee) null === (Ae = fe) || void 0 === Ae || Ae.resend()
          }
        }
      }
    }
  },
  42886: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      g: () => ae
    });
    const le = 1400,
      Me = .45;

    function ae(ee, Qe) {
      const je = Math.max(ee, Qe);
      return je < le ? Math.pow(le / je, Me) : 1
    }
    const Re = .9;

    function ne(ee, Qe, je, le, Me, ae) {
      if (!(Me > 0 && Me < ae && Qe > 0)) return ee;
      const ne = 2 * je * le * (Me / ae);
      return ne > 0 ? Math.min(ee, Re * ne / Qe) : ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);