export const id = 31;
export const ids = [31];
export const modules = {
  38885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(7038),
      qe = Ne(7020);

    function ye(ee) {
      let {
        children: Pe,
        showing: Ne,
        globallyUniqueKey: ye,
        alwaysMountChildren: Ye = !1,
        doGameplayStartStopOnShow: te = !0,
        keepsMovement: le = !1
      } = ee;
      return (0, qe.e)(!0, Ne, ye, le), (0, Me.d)(te, Ne), Ne || Ye ? Pe : null
    }
  },
  12843: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => le,
      h: () => te
    });
    Ne(29);
    var Me = Ne(2638),
      qe = Ne(1906),
      ye = Ne(1889);
    const Ye = ee => {
        var Pe, Ne;
        return (0, ye.j)() && null !== (Pe = null === (Ne = (0, qe.d)()) || void 0 === Ne ? void 0 : Ne.getGlyphForNoaAction(ee)) && void 0 !== Pe ? Pe : null
      },
      te = "controllerGlyph:",
      le = ee => ee.startsWith(te);
    ye.b, Me.h, Me.d
  },
  12690: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => qe
    });
    let Me = null;
    const qe = function(ee) {
        const Pe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Me = Pe, () => {
          Me === Pe && (Me = null)
        }
      },
      ye = () => {
        var ee;
        return null !== (ee = Me) && void 0 !== ee && ee.canCycle() ? Me.cycle : null
      }
  },
  66467: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ON
    });
    const Me = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var qe = Ne(64),
      ye = Ne(4286),
      Ye = Ne(1373),
      te = Ne.n(Ye),
      le = Ne(23),
      se = Ne(1889),
      Qe = Ne(37),
      xe = Ne(1535),
      Re = Ne(41811),
      Le = Ne(1966),
      me = Ne(29);
    var he = Ne(66474),
      ue = Ne(66483);
    const He = 2 * Math.PI * 17;

    function Xe(ee, Pe, Ne) {
      const {
        santaMarketMinX: Me,
        santaMarketMinZ: qe,
        santaMarketSize: ye
      } = ee;
      return (0, ue.d)(Pe, Ne, {
        mapMinX: Me,
        mapMaxX: Me + ye,
        mapMinZ: qe,
        mapMaxZ: qe + ye
      })
    }

    function de(ee) {
      const Pe = 100 / 3;
      return [ee % 3 * Pe, Math.floor(ee / 3) * Pe]
    }

    function Ve(ee, Pe, Ne) {
      return function(ee, Pe, Ne, Me, qe) {
        const ye = Ne / 3,
          Ye = ee => Math.min(2, Math.max(0, Math.floor(ee / ye)));
        return 3 * Ye(qe - Pe) + 2 - Ye(Me - ee)
      }(ee.santaMarketMinX, ee.santaMarketMinZ, ee.santaMarketSize, Pe, Ne)
    }
    const Fe = "secretSantaDistrictEntered",
      Se = "data-here";
    class Ze {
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
      update(ee, Pe, Ne, Me, qe) {
        const ye = performance.now(),
          Ye = 100 / ee.santaMarketSize,
          te = 4 + .008 * Math.min(1e3, ye - this.lastAt),
          le = Math.hypot(Pe - this.lastLeft, Ne - this.lastTop) > te * Ye;
        this.lastLeft = Pe, this.lastTop = Ne, this.lastAt = ye;
        const se = le ? -1 : this.here,
          Qe = function(ee, Pe, Ne, Me, qe) {
            if (ee >= 0) {
              const Pe = 100 / 3,
                [ye, Ye] = de(ee);
              if (Ne >= ye - qe && Ne <= ye + Pe + qe && Me >= Ye - qe && Me <= Ye + Pe + qe) return ee
            }
            return Pe
          }(se, Me, Pe, Ne, 1.5 * Ye);
        if (Qe !== this.here) {
          var xe, Re, Le;
          this.here = Qe;
          const Pe = ee.santaMarketDistricts[Qe];
          se >= 0 && ye - (null !== (xe = this.bannerAt[Qe]) && void 0 !== xe ? xe : -1 / 0) >= 8e3 ? (this.bannerAt[Qe] = ye, this.bannerSeq++, this.setBanner({
            key: Pe,
            seq: this.bannerSeq,
            at: ye
          })) : (null !== (Re = null === (Le = this.getBanner()) || void 0 === Le ? void 0 : Le.key) && void 0 !== Re ? Re : Pe) !== Pe && this.setBanner(null)
        }
        var me, he;
        this.here !== this.drawnHere && (null === (me = this.drawnCell) || void 0 === me || me.removeAttribute(Se), this.drawnCell = qe.querySelector(`[data-district="${this.here}"]`), null === (he = this.drawnCell) || void 0 === he || he.setAttribute(Se, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ee) {
        null === ee && null === this.banner || (this.banner = ee, me.l.Dx(Fe, ee))
      }
    }

    function je(ee, Pe) {
      if (!ee || "none" === ee.santaHintState || null === ee.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === ee.santaHintState) return {
        kind: "lost"
      };
      var Ne;
      if (null !== ee.santaHintScarf) return {
        kind: "look",
        scarf: ee.santaHintScarf,
        hat: null !== (Ne = ee.santaHintHat) && void 0 !== Ne ? Ne : null
      };
      const Me = null === Pe || void 0 === Pe ? void 0 : Pe.santaMarketDistricts[ee.santaHintDistrict];
      return Me ? {
        kind: "district",
        district: Me
      } : {
        kind: "hunting"
      }
    }
    const Ke = {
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
      ze = ["blend", "clues", "bells", "tree", "coal"],
      We = "secretSantaGiftedTipNext";
    const ke = "secretSantaTipChanged";
    class De {
      constructor() {
        this.shown = null, this.count = 0, this.uy = null, this.hideTimer = null
      }
      qR(ee) {
        this.clearTimers(), this.uy = setTimeout((() => {
          var Pe;
          this.uy = null;
          const {
            tip: Ne,
            next: Me
          } = function(ee, Pe) {
            if ("caught" === ee || "coaled" === ee) return {
              tip: ee,
              next: Pe
            };
            const Ne = Pe % ze.length;
            return {
              tip: ze[Ne],
              next: Ne + 1
            }
          }(ee, null !== (Pe = Qe.k.getItem(We)) && void 0 !== Pe ? Pe : 0);
          "gifted" === ee && Qe.k.setItem(We, Me), this.showNow({
            tip: Ne,
            id: ++this.count
          })
        }), 700)
      }
      show(ee) {
        this.clearTimers(), this.showNow({
          tip: ee,
          id: ++this.count
        })
      }
      showNaughty(ee, Pe) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: je(ee, Pe)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ee) {
        this.set(ee), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ee) {
        ee !== this.shown && (this.shown = ee, me.l.Dx(ke, ee))
      }
      clearTimers() {
        this.uy && (clearTimeout(this.uy), this.uy = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Je {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ee, this.minSpanMs = Pe, this.element = null, this.animation = null
      }
      bind(ee, Pe, Ne) {
        this.element = ee, this.run(Pe, Ne)
      }
      run(ee) {
        var Pe;
        let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Pe = this.animation) || void 0 === Pe || Pe.cancel(), this.animation = null, !this.element || null === ee) return;
        const Me = Math.max(1, Ne, this.minSpanMs),
          qe = Me - Ne,
          ye = ee => Math.max(0, Math.min(1, ee / Me));
        this.animation = this.element.animate([this.at(ye(Math.max(0, ee) + qe)), this.at(ye(qe))], {
          duration: Math.max(1, ee),
          fill: "forwards"
        })
      }
    }

    function ve() {
      return new Je((ee => ({
        opacity: .5 + .5 * ee
      })), 5e3)
    }
    class pe {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ee, Pe, Ne) {
        var Me, qe;
        this.forgetOldRoundTrips(ee);
        const ye = ee - this.lastPressAt;
        if (this.lastPressAt = ee, ye < this.quietMs() || this.awaitingTimedOut(ee) || "idle" !== this.state || Ne || ee < this.cooldownUntil || null === Pe) return 0;
        const Ye = Math.max(0, Pe.awaySpeed) * ((null !== (Me = this.averageRoundTrip) && void 0 !== Me ? Me : 300) / 1e3);
        return Pe.distance + Ye > 5 ? 0 : (this.state = "predicted", this.predictedAt = ee, 500 + (null !== (qe = this.averageRoundTrip) && void 0 !== qe ? qe : 0))
      }
      qR(ee, Pe, Ne) {
        const Me = Pe > 0 || !Ne,
          qe = "predicted" === this.state;
        return Ne && (this.cooldownUntil = ee + 1e3), Me && qe ? this.learnRoundTrip(ee, ee - this.predictedAt) : Me && this.awaitingTimedOut(ee) && (this.timedOutPressAt = null), Pe > 0 ? (this.state = "confirmed", qe ? null : {
          kind: "start",
          ms: Pe
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: Ne
        })
      }
      expired(ee) {
        var Pe;
        return !("predicted" !== this.state || ee - this.predictedAt < 1200 + (null !== (Pe = this.averageRoundTrip) && void 0 !== Pe ? Pe : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ee, ee - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ee;
        const Pe = this.recentRoundTrips.reduce(((ee, Pe) => {
          let {
            ms: Ne
          } = Pe;
          return Math.max(ee, Ne)
        }), null !== (ee = this.averageRoundTrip) && void 0 !== ee ? ee : 0);
        return Math.max(300, Pe > 0 ? 1.5 * Pe + 300 : 1e3)
      }
      awaitingTimedOut(ee) {
        return null !== this.timedOutPressAt && ee - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ee) {
        for (; this.recentRoundTrips.length > 0 && ee - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ee, Pe) {
        const Ne = Math.min(2e3, Math.max(0, Pe));
        this.averageRoundTrip = null === this.averageRoundTrip ? Ne : this.averageRoundTrip + .3 * (Ne - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ee,
          ms: Ne
        })
      }
    }
    const Ae = "secretSantaHudChanged",
      ne = "SecretSantaHudShown",
      Ue = "SecretSantaMatchOrFinish",
      we = "SecretSantaNaughtyLock",
      Ee = ["Wrapping", "Naughty", "Cancelled"],
      Te = {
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
    class oe {
      constructor(ee) {
        this.onWrapStart = ee, this.view = Te, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Je((ee => ({
          strokeDashoffset: 1 - ee
        }))), this.targetGlow = ve(), this.circleFade = ve(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new pe, this.district = new Ze, this.tips = new De, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ee => {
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
          var Pe;
          this.stopRing(), this.ring = ee, this.ringFill = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SecretSantaRingFill")) && void 0 !== Pe ? Pe : null;
          const Ne = this.view.naughtyEndsAt - performance.now();
          ee && Ne > 0 && this.runRing("Naughty", Ne)
        }, this.bindFlash = ee => {
          var Pe;
          null === (Pe = this.flashAnimation) || void 0 === Pe || Pe.cancel(), this.flashAnimation = null, this.flash = ee
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ee) {
        this.district.reset(), this.tips.clear(), this.Dx({
          ...this.view,
          market: ee,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ee) {
        ee !== this.view.bells && this.Dx({
          ...this.view,
          bells: ee
        })
      }
      receiveHint(ee) {
        const Pe = this.view.hint,
          Ne = ge(this.view.nextHintAt, performance.now() + ee.santaHintNextInMs, 1e3),
          Me = Ne > this.view.nextHintAt,
          qe = !Pe || Pe.santaHintContract !== ee.santaHintContract || Pe.santaHintDistrict !== ee.santaHintDistrict || Pe.santaHintCircleX !== ee.santaHintCircleX || Pe.santaHintCircleZ !== ee.santaHintCircleZ,
          ye = "hunting" === ee.santaHintState && (Me || qe) ? this.view.pulse + 1 : this.view.pulse;
        ye !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Dx({
          ...this.view,
          hint: ee,
          nextHintAt: Ne,
          pulse: ye
        }), this.restartCountdown()
      }
      receiveStatus(ee) {
        var Pe, Ne;
        const Me = performance.now(),
          qe = ge(this.view.endsAt, Me + ee.santaStatusMsLeft),
          ye = ee.santaStatusNaughtyMs > 0 ? ge(this.view.naughtyEndsAt, Me + ee.santaStatusNaughtyMs) : 0,
          Ye = 0 !== ye && 0 === this.view.naughtyEndsAt,
          te = null !== (Pe = ee.santaStatusTreeLitInMs) && void 0 !== Pe ? Pe : null,
          le = null === te ? 0 : ge(this.view.treeLitAt, Me + te),
          se = !0 === ee.santaStatusRush,
          Qe = se && 0 === this.view.rushBannerAt ? Me : this.view.rushBannerAt;
        this.Dx({
          ...this.view,
          status: ee,
          endsAt: qe,
          naughtyEndsAt: ye,
          treeLitAt: le,
          rush: se,
          rushBannerAt: Qe,
          shown: ee.santaStatusMsLeft > 0
        }), this.scheduleEnd(qe - Me), Ye ? (this.runRing("Naughty", ee.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === ye && null !== (Ne = this.ring) && void 0 !== Ne && Ne.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ee, Pe) {
        if (!this.view.shown) return;
        const Ne = this.wrap.press(ee, Pe, this.view.naughtyEndsAt > ee);
        Ne > 0 && this.startWrapRing(Math.max(1, Ne - (performance.now() - ee)))
      }
      receiveWrap(ee, Pe) {
        const Ne = this.wrap.qR(performance.now(), ee, Pe);
        "start" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? this.startWrapRing(Ne.ms): "end" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && this.endWrapRing(Ne.done)
      }
      snowBlink() {
        var ee, Pe, Ne;
        null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel();
        this.flashAnimation = null !== (Pe = null === (Ne = this.flash) || void 0 === Ne ? void 0 : Ne.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Pe ? Pe : null
      }
      frame(ee, Pe) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: Ne,
          hint: Me
        } = this.view;
        if (!this.view.shown || !Ne || !Pe || !this.arrow || !this.map) return;
        const [qe, ye] = Xe(Ne, Pe[0], Pe[2]), Ye = Math.min(100, Math.max(0, qe)), te = Math.min(100, Math.max(0, ye)), le = Math.min(95, Math.max(5, Ye)), se = Math.min(95, Math.max(5, te)), Qe = Math.round(180 * function(ee) {
          return ee - he.g
        }(ee) / Math.PI), xe = `${le.toFixed(1)}% ${se.toFixed(1)}% ${Qe}`;
        xe !== this.drawnArrow && (this.drawnArrow = xe, this.arrow.style.left = `${le.toFixed(1)}%`, this.arrow.style.top = `${se.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Qe}deg)`), this.district.update(Ne, Ye, te, Ve(Ne, Pe[0], Pe[2]), this.map);
        const Re = "hunting" === (null === Me || void 0 === Me ? void 0 : Me.santaHintState) ? Me : null,
          Le = null !== Re && function(ee, Pe) {
            let [Ne, , Me] = Pe;
            const {
              santaHintCircleX: qe,
              santaHintCircleZ: ye,
              santaHintCircleR: Ye
            } = ee;
            return null !== qe && null !== ye && Ye > 0 && Math.hypot(Ne - qe, Me - ye) <= Ye
          }(Re, Pe);
        Le !== this.drawnInCircle && (this.drawnInCircle = Le, this.map.toggleAttribute("data-in-circle", Le))
      }
      dispose() {
        var ee;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Ue), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(ne, we), this.view = Te
      }
      Dx(ee) {
        this.view = ee, document.body.classList.toggle(ne, ee.shown), document.body.classList.toggle(we, ee.shown && 0 !== ee.naughtyEndsAt), ee.shown && (this.clearFinishEnd(), document.body.classList.add(Ue)), me.l.Dx(Ae, ee, !0)
      }
      scheduleEnd(ee) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Dx({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Ue)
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
      runRing(ee, Pe) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ee);
        const [Ne, Me] = "Wrapping" === ee ? [He, 0] : [0, He], qe = [{
          strokeDashoffset: Ne
        }, {
          strokeDashoffset: Me
        }], ye = this.ringFill.animate(qe, {
          duration: Pe,
          fill: "forwards"
        });
        this.ringAnimation = ye, "Naughty" === ee && (ye.onfinish = () => {
          this.ringAnimation === ye && this.stopRing()
        })
      }
      startWrapRing(ee) {
        this.runRing("Wrapping", ee), this.onWrapStart()
      }
      endWrapRing(ee) {
        const Pe = this.ring;
        if (null === Pe || void 0 === Pe || !Pe.classList.contains("Wrapping")) return;
        var Ne, Me;
        ee ? null === (Ne = this.ringAnimation) || void 0 === Ne || Ne.finish() : null === (Me = this.ringAnimation) || void 0 === Me || Me.pause();
        Pe.classList.toggle("Cancelled", !ee);
        const qe = Pe.animate([{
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
        this.ringEndAnimation = qe, qe.onfinish = () => {
          this.ringEndAnimation === qe && this.stopRing()
        }
      }
      stopRing() {
        var ee, Pe, Ne;
        null === (ee = this.ringAnimation) || void 0 === ee || ee.cancel(), null === (Pe = this.ringEndAnimation) || void 0 === Pe || Pe.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (Ne = this.ring) || void 0 === Ne || Ne.classList.remove(...Ee)
      }
    }

    function ge(ee, Pe) {
      return 0 === ee || Pe - ee > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Pe : Math.min(ee, Pe)
    }
    var Ge = Ne(1411);
    const re = "secretSantaControlsShown",
      Be = (0, qe.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        const {
          isTouchScreen: Ne
        } = (0, le.m)(["isTouchScreen"]), Me = (0, se.v)(), {
          t: ye
        } = (0, xe.D)(), Ye = (0, Le.k)(Ae, Pe.getView()).shown, me = (0, Re.l)(), [he] = (0, qe.useState)((() => {
          var ee;
          return null !== (ee = Qe.k.getItem(re)) && void 0 !== ee ? ee : 0
        })), [ue, He] = (0, qe.useState)(he >= 2), [Xe, de] = (0, qe.useState)(!1), Ve = (0, qe.useRef)(!1), Fe = Ne && !Me, Se = !ue && Xe && Ye && !Fe;
        return (0, qe.useEffect)((() => {
          if (!Ye || Xe || ue) return;
          const ee = setTimeout((() => {
            de(!0)
          }), 16500);
          return () => {
            clearTimeout(ee)
          }
        }), [Ye, Xe, ue]), (0, qe.useEffect)((() => {
          !Se || me || Ve.current || (Ve.current = !0, Qe.k.setItem(re, he + 1))
        }), [Se, me, he]), (0, qe.useEffect)((() => {
          !ue && Xe && Ye && Fe && (Pe.tips.show("give"), Qe.k.setItem(re, he + 1), He(!0))
        }), [ue, Xe, Ye, Fe, Pe, he]), (0, Re.p)(Se ? "secretSanta" : null, me, (() => {
          He(!0)
        })), Se ? (0, Ge.jsxs)("div", {
          className: te()("ControlsTutorialDiv", {
            Covered: me
          }),
          children: [(0, Ge.jsx)(Re.i, {}), (0, Ge.jsx)(Re.b, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Ge.jsx)(Re.b, {
            header: ye("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Me && (0, Ge.jsx)(Re.b, {
            header: ye("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Ce = Ne(80),
      fe = Ne(1874),
      Ie = Ne(41970),
      ie = Ne(6426);

    function Oe() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const ce = (0, qe.memo)((function(ee) {
      let {
        controller: Pe,
        aim: Ne
      } = ee;
      const Me = (0, Le.k)(Ae, Pe.getView()).shown,
        {
          clientEscMenuOptions: ye
        } = (0, le.m)(["clientEscMenuOptions"]),
        Ye = ye.touchActionButtons ? Ie.c.Context : Ie.c.Primary,
        [te, se] = (0, qe.useState)(Oe);
      return (0, Le.i)(ie.e, (() => {
        se(Oe())
      })), Me && null !== te && void 0 !== te && te.isConnected ? (0, Ce.createPortal)((0, Ge.jsx)(ae, {
        aim: Ne,
        slot: Ye
      }, Ye), te) : null
    }));

    function ae(ee) {
      let {
        aim: Pe,
        slot: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return (0, Ge.jsx)(Ie.b, {
        ref: Pe.bindKey,
        slot: Ne,
        className: "SecretSantaGiveKey",
        label: Me("secretSantaHud:giveKey"),
        ...(0, Ie.h)((ee => {
          ee && Pe.press()
        })),
        children: (0, Ge.jsx)(fe.b, {
          name: "gift"
        })
      })
    }
    var be = Ne(923);

    function eP(ee, Pe, Ne) {
      const Me = Ne[0] - ee[0],
        qe = Ne[2] - ee[2],
        ye = Math.hypot(Pe[0], Pe[2]);
      let Ye = ee[1];
      const te = ye > 0 ? (Me * Pe[0] + qe * Pe[2]) / ye : 0;
      te > 0 && (Ye += Pe[1] / ye * te), Ye = Math.max(Ne[1], Math.min(Ne[1] + 1.8, Ye));
      const le = [Me, Ye - ee[1], qe],
        se = Math.hypot(le[0], le[1], le[2]),
        Qe = Math.hypot(Pe[0], Pe[1], Pe[2]);
      if (0 === se || 0 === Qe) return 0;
      const xe = (le[0] * Pe[0] + le[1] * Pe[1] + le[2] * Pe[2]) / (se * Qe);
      return 180 * Math.acos(Math.max(-1, Math.min(1, xe))) / Math.PI
    }
    const PP = [1, .82, .3],
      NP = be.d.jL * be.d.playerEyeToHeightRatio;
    class MP {
      constructor(ee, Pe) {
        this.api = ee, this.give = Pe, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ee => {
          this.key = ee, this.shownCheckedAt = -1 / 0, ee || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ee, Pe, Ne) {
        this.refreshShown();
        const Me = this.shown && Pe && !Ne ? this.JL(ee, Pe) : null;
        this.setPicked(Me), null !== Me && this.drawRing(Me)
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
          const Pe = this.key;
          this.setShown(null !== Pe && null !== Pe.offsetParent && "visible" === getComputedStyle(Pe).visibility)
        }
      }
      setShown(ee) {
        ee !== this.shown && (this.shown = ee, document.body.classList.toggle("SecretSantaGiveKeyOn", ee))
      }
      JL(ee, Pe) {
        const {
          api: Ne,
          drawn: Me,
          eye: qe
        } = this;
        return qe[0] = Pe[0], qe[1] = Pe[1] + NP, qe[2] = Pe[2], this.candidates.length = 0, Ne.forEachEntity((ye => {
            if (Ne.isLocalPlayer(ye) || !Ne.isEntityInteractable(ye) || !Ne.isEntityDrawn(ye) || !Ne.readDrawnPosition(ye, Me)) return;
            const Ye = Math.hypot(Me[0] - Pe[0], Me[1] - Pe[1], Me[2] - Pe[2]);
            if (Ye > 5 || eP(qe, ee.cameraDirection, Me) > 90) return;
            const te = this.feet[this.candidates.length] ??= [0, 0, 0];
            te[0] = Me[0], te[1] = Me[1], te[2] = Me[2], this.candidates.push({
              id: ye,
              feet: te,
              distance: Ye
            })
          })),
          function(ee, Pe, Ne, Me) {
            var qe, ye;
            let Ye = null,
              te = 1 / 0;
            for (const le of Ne) {
              const Ne = eP(ee, Pe, le.feet);
              Ne > 20 || (Ne < te || Ne === te && null !== Ye && le.distance < Ye.distance) && Me(le) && (Ye = le, te = Ne)
            }
            return null !== (qe = null === (ye = Ye) || void 0 === ye ? void 0 : ye.id) && void 0 !== qe ? qe : null
          }(ee.cameraPosition, ee.cameraDirection, this.candidates, (ee => this.canSee(qe, ee.feet)))
      }
      canSee(ee, Pe) {
        const {
          api: Ne
        } = this, Me = Pe[0] - ee[0], qe = Pe[1] + 1.2 - ee[1], ye = Pe[2] - ee[2], Ye = Math.ceil(Math.hypot(Me, qe, ye) / .25);
        for (let te = 1; te < Ye; te++) {
          const Pe = te / Ye;
          if (Ne.isSolidToPlayerBlockId(Ne.getBlockId(Math.floor(ee[0] + Me * Pe), Math.floor(ee[1] + qe * Pe), Math.floor(ee[2] + ye * Pe)))) return !1
        }
        return !0
      }
      setPicked(ee) {
        var Pe, Ne;
        ee !== this.picked && (this.picked = ee, null === (Pe = this.key) || void 0 === Pe || null === (Ne = Pe.firstElementChild) || void 0 === Ne || Ne.classList.toggle("Lit", null !== ee), null === ee && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ee) {
        const {
          anchor: Pe
        } = this;
        if (!this.api.readDrawnPosition(ee, Pe)) return;
        Pe[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ee = [],
            Pe = [];
          for (let Ne = 0; Ne < 40; Ne++) {
            const Me = Ne / 40 * Math.PI * 2,
              [qe, ye] = [Math.cos(Me), Math.sin(Me)];
            ee.push(.48 * qe, 0, .48 * ye, .66 * qe, 0, .66 * ye);
            const [Ye, te] = [2 * Ne, 2 * Ne + 1], [le, se] = [(Ne + 1) % 40 * 2, (Ne + 1) % 40 * 2 + 1];
            Pe.push(Ye, te, se, Ye, se, le, Ye, se, te, Ye, le, se)
          }
          return {
            positions: ee,
            indices: Pe
          }
        }(), {
          rgb: PP,
          alpha: .9
        }, Pe));
        const Ne = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = Ne, this.ringScale[2] = Ne, this.api.setGameMesh(this.ring, {
          anchor: Pe,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var qP = Ne(41984),
      yP = Ne(42034),
      YP = Ne(1449),
      tP = Ne(1623),
      lP = Ne(42015);
    const sP = (0, qe.memo)((function(ee) {
      let {
        controller: Pe,
        naughtyEndsAt: Ne
      } = ee;
      return (0, Ge.jsxs)("div", {
        ref: Pe.bindRing,
        className: "SecretSantaRing",
        children: [(0, Ge.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Ge.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Ge.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: He,
              strokeDashoffset: He
            }
          })]
        }), Ne > 0 && (0, Ge.jsx)(QP, {
          endsAt: Ne
        })]
      })
    }));

    function QP(ee) {
      let {
        endsAt: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)(), Me = (0, lP.j)(Pe);
      return Me <= 0 ? null : (0, Ge.jsxs)(tP.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Ge.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Ge.jsx)(fe.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", Ne("secretSantaHud:naughty")]
        }), (0, Ge.jsx)("span", {
          children: Ne("secretSantaHud:naughtyWait", {
            seconds: Me
          })
        })]
      })
    }
    const xP = "user-magnifying-glass",
      RP = "eyes",
      LP = "tree-christmas",
      mP = {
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

    function hP(ee) {
      return ee && mP[ee] || "snowflake"
    }
    const uP = "SecretSantaDistrictBanner",
      HP = {
        animationDuration: "2200ms"
      },
      XP = (0, qe.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        const {
          t: Ne
        } = (0, xe.D)(), Me = (0, Le.k)(Fe, Pe.district.getBanner()), [ye, Ye] = (0, qe.useState)(null), le = function(ee) {
          const [Pe, Ne] = (0, qe.useState)(-1);
          return (0, qe.useEffect)((() => {
            if (!ee) return;
            const {
              seq: Pe,
              element: Me
            } = ee, qe = () => {
              const ee = null === Me.nextElementSibling;
              return ee && Ne(Pe), ee
            };
            if (qe() || !Me.parentElement) return;
            const ye = new MutationObserver((() => {
              qe() && ye.disconnect()
            }));
            return ye.observe(Me.parentElement, {
              childList: !0
            }), () => {
              ye.disconnect()
            }
          }), [ee]), Pe
        }(ye);
        return Me && Me.seq !== le ? (0, Ge.jsxs)(tP.e, {
          level: 3,
          surface: "hud",
          className: te()(uP, `District-${Me.key}`),
          style: HP,
          onAnimationEnd: ee => {
            ee.target === ee.currentTarget && Ye({
              seq: Me.seq,
              element: ee.currentTarget
            })
          },
          children: [(0, Ge.jsx)(tP.e, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Ge.jsx)(fe.b, {
              name: hP(Me.key)
            })
          }), Ne(`secretSantaHud:district_${Me.key}`)]
        }, Me.seq) : null
      }));
    var dP = Ne(2705),
      VP = Ne(1600);
    const FP = "\x01",
      SP = "\x02";

    function ZP(ee) {
      let {
        scarf: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return (0, Ge.jsxs)("span", {
        className: te()("SecretSantaScarf", `Scarf-${Pe}`, Ne),
        children: [(0, Ge.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Me(`secretSantaHud:scarfName_${Pe}`)]
      })
    }
    const jP = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function KP(ee) {
      let {
        hat: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return (0, Ge.jsxs)("span", {
        className: te()("SecretSantaHat", `Hat-${Pe}`, Ne),
        children: [(0, Ge.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: jP[Pe],
          alt: "",
          draggable: !1
        }), Me(`secretSantaHud:hatName_${Pe}`)]
      })
    }

    function zP(ee) {
      let {
        district: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return (0, Ge.jsxs)("span", {
        className: te()("SecretSantaDistrictName", void 0 !== Pe && `District-${Pe}`, Ne),
        children: [(0, Ge.jsx)(fe.b, {
          name: hP(Pe)
        }), " ", void 0 !== Pe ? Me(`secretSantaHud:district_${Pe}`) : "?"]
      })
    }

    function WP(ee) {
      let {
        scarf: Pe,
        hat: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return (0, Ge.jsx)(Ge.Fragment, {
        children: kP(Me("secretSantaHud:lookName", {
          scarf: FP,
          hat: SP
        }), (0, Ge.jsx)(ZP, {
          scarf: Pe
        }), (0, Ge.jsx)(KP, {
          hat: Ne
        }))
      })
    }

    function kP(ee) {
      for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
      const ye = [];
      return ee.split(FP).forEach(((ee, Pe) => {
        Pe > 0 && ye.push(Ne[0]), ee.split(SP).forEach(((ee, Pe) => {
          Pe > 0 && ye.push(Ne[1]), ye.push(ee)
        }))
      })), ye.map(((ee, Pe) => (0, Ge.jsx)(qe.Fragment, {
        children: ee
      }, Pe)))
    }
    const DP = {
        circle: {
          icon: xP,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: xP,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: LP,
          text: "secretSantaHud:targetLit"
        }
      },
      JP = (0, qe.memo)((function(ee) {
        var Pe, Ne, Me;
        let {
          controller: ye,
          market: Ye,
          hint: le,
          nextHintAt: se,
          pulse: Qe,
          rush: Re
        } = ee;
        const {
          t: Le
        } = (0, xe.D)(), me = (0, dP.m)("hiddenPlayerNames"), he = null !== (Pe = null === le || void 0 === le ? void 0 : le.santaHintState) && void 0 !== Pe ? Pe : "none", ue = null !== (Ne = null === le || void 0 === le ? void 0 : le.santaHintTargetName) && void 0 !== Ne ? Ne : null, He = null !== ue && (0, Ge.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, VP.g)(ue, me)
        }), Xe = "hunting" === he && null !== le, de = Xe && !0 === le.santaHintTreeLit, Ve = function(ee, Pe) {
          const [Ne, Me] = (0, qe.useState)(null);
          Pe && (null === Ne || void 0 === Ne ? void 0 : Ne.contract) !== ee && Me({
            contract: ee,
            until: performance.now() + 1e4
          });
          const ye = (null === Ne || void 0 === Ne ? void 0 : Ne.contract) === ee ? Ne.until : 0,
            Ye = (0, lP.j)(ye);
          0 !== ye && 0 === Ye && Me({
            contract: ee,
            until: 0
          });
          return Pe && Ye > 0
        }(null !== (Me = null === le || void 0 === le ? void 0 : le.santaHintContract) && void 0 !== Me ? Me : 0, Xe && le.santaHintCircleR > 0 && !de && !Re), Fe = Xe && !0 === le.santaHintCatchUp, Se = je(le, Ye);
        let Ze, Ke = `${he}-${null!==ue&&void 0!==ue?ue:""}`;
        if ("noGiftee" === Se.kind) Ze = Le("secretSantaHud:finding");
        else if ("lost" === Se.kind) Ze = (0, Ge.jsxs)(Ge.Fragment, {
          children: [(0, Ge.jsx)(fe.b, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", kP(Le("secretSantaHud:lostLine", {
            name: FP
          }), He)]
        });
        else if ("look" === Se.kind) {
          var ze;
          Ke += `-scarf-${Se.scarf}-${null!==(ze=Se.hat)&&void 0!==ze?ze:""}`, Ze = kP(Le("secretSantaHud:lookingFor", {
            name: FP,
            clue: SP
          }), He, (0, Ge.jsx)(pP, {
            scarf: Se.scarf,
            hat: Se.hat
          }))
        } else {
          const ee = "district" === Se.kind ? Se.district : void 0;
          Ke += `-district-${null!==ee&&void 0!==ee?ee:"?"}`, Ze = kP(Le("secretSantaHud:findIn", {
            name: FP,
            district: SP
          }), He, (0, Ge.jsx)(zP, {
            district: ee,
            className: "SecretSantaClueChip"
          }))
        }
        const [We, ke] = (0, qe.useState)({
          key: Ke,
          pulse: Qe
        });
        We.key !== Ke && ke({
          key: Ke,
          pulse: Qe
        });
        const De = We.key === Ke && Qe !== We.pulse;
        return (0, Ge.jsxs)(tP.e, {
          level: 3,
          surface: "hud",
          className: te()("SecretSantaTarget", `State-${he}`),
          children: [Ze, "hunting" === he && (0, Ge.jsxs)(Ge.Fragment, {
            children: [(0, Ge.jsx)(vP, {
              controller: ye,
              nextHintAt: se,
              note: de ? "lit" : Ve ? Fe ? "catchUp" : "circle" : null
            }), De && (0, Ge.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Qe)]
          })]
        }, Ke)
      }));

    function vP(ee) {
      let {
        controller: Pe,
        nextHintAt: Ne,
        note: Me
      } = ee;
      const {
        t: ye
      } = (0, xe.D)(), Ye = (0, lP.j)(Ne), [te, le] = (0, qe.useState)(null), [se, Qe] = (0, qe.useState)(null);
      (0, qe.useLayoutEffect)((() => {
        if (!te) return;
        const ee = () => {
          const ee = te.offsetWidth,
            Pe = te.offsetHeight;
          Qe((Ne => Ne && Ne.width === ee && Ne.height === Pe ? Ne : {
            width: ee,
            height: Pe
          }))
        };
        ee();
        const Pe = new ResizeObserver(ee);
        return Pe.observe(te), () => {
          Pe.disconnect()
        }
      }), [te]);
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsx)("div", {
          ref: le,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: se && se.width > 8 && se.height > 8 && (0, Ge.jsx)("svg", {
            viewBox: `0 0 ${se.width} ${se.height}`,
            children: (0, Ge.jsx)("path", {
              ref: Pe.bindCountdown,
              d: `M${se.width/2} 2H${se.width-2}V${se.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Me ? (0, Ge.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Ge.jsx)(fe.b, {
            name: "arrows-rotate"
          }), " ", ye("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, Ye)
          })]
        }) : (0, Ge.jsx)(AP, {
          kind: Me
        }, Me)]
      })
    }

    function pP(ee) {
      let {
        scarf: Pe,
        hat: Ne
      } = ee;
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsx)(ZP, {
          scarf: Pe,
          className: "SecretSantaClueChip"
        }), null !== Ne && (0, Ge.jsxs)(Ge.Fragment, {
          children: [(0, Ge.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Ge.jsx)(KP, {
            hat: Ne,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function AP(ee) {
      let {
        kind: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)(), {
        icon: Me,
        text: qe
      } = DP[Pe];
      return (0, Ge.jsxs)("div", {
        className: te()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Pe}`),
        children: [(0, Ge.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Ge.jsx)(fe.b, {
            name: Me
          })
        }), " ", Ne(qe)]
      })
    }
    const nP = "SecretSantaTip",
      UP = (0, qe.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        const {
          t: Ne
        } = (0, xe.D)(), Me = (0, Le.k)(ke, Pe.tips.getShown());
        return Me ? (0, Ge.jsxs)(tP.e, {
          level: 3,
          surface: "panel",
          className: te()(nP, {
            Naughty: "naughty" === Me.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Ge.jsx)(tP.e, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, Ge.jsx)(fe.b, {
              name: Ke[Me.tip]
            })
          }), (0, Ge.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === Me.tip ? (0, Ge.jsxs)(Ge.Fragment, {
              children: [(0, Ge.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: Ne("secretSantaHud:naughty")
              }), (0, Ge.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, Ge.jsx)(wP, {
                  clue: Me.clue
                })
              }), (0, Ge.jsx)("span", {
                className: "SecretSantaTipRule",
                children: Ne("secretSantaHud:naughtyRule")
              })]
            }) : (0, Ge.jsxs)(Ge.Fragment, {
              children: [(0, Ge.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, Ge.jsx)(fe.b, {
                  name: "lightbulb"
                }), " ", Ne("secretSantaHud:tipTitle")]
              }), (0, Ge.jsx)("span", {
                className: "SecretSantaTipLine",
                children: Ne(`secretSantaHud:tip_${Me.tip}`)
              })]
            })
          })]
        }, Me.id) : null
      }));

    function wP(ee) {
      let {
        clue: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)();
      switch (Pe.kind) {
        case "look":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: kP(Ne("secretSantaHud:naughtyLook", {
              clue: FP
            }), null === Pe.hat ? (0, Ge.jsx)(ZP, {
              scarf: Pe.scarf
            }) : (0, Ge.jsx)(WP, {
              scarf: Pe.scarf,
              hat: Pe.hat
            }))
          });
        case "district":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: kP(Ne("secretSantaHud:naughtyDistrict", {
              district: FP
            }), (0, Ge.jsx)(zP, {
              district: Pe.district
            }))
          });
        case "hunting":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: Ne("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: Ne("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: Ne("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return Pe
      }
    }
    var EP = Ne(2614);
    const TP = "SecretSantaNextStep",
      oP = (0, qe.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        const {
          status: Ne,
          hint: Me,
          market: qe,
          bells: ye
        } = (0, Le.k)(Ae, Pe.getView()), Ye = function(ee, Pe, Ne, Me) {
          if (!0 !== (null === ee || void 0 === ee ? void 0 : ee.santaStatusFirstMatch)) return null;
          if (0 !== Me) return {
            kind: "santaClose"
          };
          if ("lost" === (null === Pe || void 0 === Pe ? void 0 : Pe.santaHintState)) return {
            kind: "lost"
          };
          if (!Pe || "hunting" !== Pe.santaHintState || null === Pe.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== Pe.santaHintScarf) return {
            kind: "look",
            scarf: Pe.santaHintScarf
          };
          const qe = null === Ne || void 0 === Ne ? void 0 : Ne.santaMarketDistricts[Pe.santaHintDistrict];
          return qe ? {
            kind: "district",
            district: qe
          } : {
            kind: "blend"
          }
        }(Ne, Me, qe, ye);
        return Ye ? (0, Ge.jsxs)(tP.e, {
          level: 3,
          surface: "hud",
          className: te()(TP, {
            Danger: "santaClose" === Ye.kind
          }),
          children: [(0, Ge.jsx)(fe.b, {
            name: "santaClose" === Ye.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, Ge.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, Ge.jsx)(gP, {
              step: Ye
            })
          })]
        }) : null
      }));

    function gP(ee) {
      let {
        step: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)(), {
        isTouchScreen: Me
      } = (0, le.m)(["isTouchScreen"]), qe = (0, se.v)();
      switch (Pe.kind) {
        case "santaClose":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: Ne("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: Ne("secretSantaHud:stepLost")
          });
        case "district":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: kP(Ne("secretSantaHud:stepDistrict", {
              district: FP
            }), (0, Ge.jsxs)("span", {
              className: te()("SecretSantaDistrictName", `District-${Pe.district}`),
              children: [(0, Ge.jsx)(fe.b, {
                name: hP(Pe.district)
              }), " ", Ne(`secretSantaHud:district_${Pe.district}`)]
            }))
          });
        case "look":
          return Me && !qe ? (0, Ge.jsx)(Ge.Fragment, {
            children: kP(Ne("secretSantaHud:stepLookTouch", {
              clue: FP,
              give: Ne("secretSantaHud:giveKey")
            }), (0, Ge.jsx)(ZP, {
              scarf: Pe.scarf
            }))
          }) : (0, Ge.jsx)(Ge.Fragment, {
            children: kP(Ne("secretSantaHud:stepLookKey", {
              clue: FP,
              key: SP
            }), (0, Ge.jsx)(ZP, {
              scarf: Pe.scarf
            }), (0, Ge.jsx)(EP.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, Ge.jsx)(Ge.Fragment, {
            children: Ne("secretSantaHud:stepBlend")
          });
        default:
          return Pe
      }
    }
    const GP = "SecretSantaRushBanner",
      rP = {
        animationDuration: "4500ms"
      },
      BP = (0, qe.memo)((function(ee) {
        let {
          shownAt: Pe
        } = ee;
        const {
          t: Ne
        } = (0, xe.D)(), Me = (0, lP.j)(0 === Pe ? 0 : Pe + 4500);
        return 0 === Pe || 0 === Me ? null : (0, Ge.jsxs)(tP.e, {
          level: 3,
          className: GP,
          style: rP,
          children: [(0, Ge.jsx)(tP.e, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, Ge.jsx)(fe.b, {
              name: "bells"
            })
          }), (0, Ge.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Ge.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: Ne("secretSantaHud:rushTitle")
            }), (0, Ge.jsx)("span", {
              className: "SecretSantaRushLine",
              children: Ne("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function CP(ee) {
      let {
        litAt: Pe,
        hunters: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)(), qe = (0, lP.j)(Pe);
      return (0, Ge.jsxs)("span", {
        className: te()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: qe <= 0
        }),
        children: [(0, Ge.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Ge.jsx)(fe.b, {
            name: LP
          })
        }), " ", qe > 0 ? Me("secretSantaHud:treeLightsOn", {
          seconds: qe
        }) : Me(Ne > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function fP(ee) {
      let {
        on: Pe
      } = ee;
      return (0, Ge.jsx)("span", {
        className: te()("SecretSantaTreeLightString", {
          On: Pe
        }),
        "aria-hidden": "true"
      })
    }
    const IP = (0, qe.memo)((function(ee) {
      var Pe, Ne;
      let {
        controller: qe,
        market: ye,
        hint: Ye,
        pulse: le,
        treeLightsOn: se,
        santaDistricts: Qe
      } = ee;
      const {
        t: Re
      } = (0, xe.D)(), Le = null !== (Pe = null === Ye || void 0 === Ye ? void 0 : Ye.santaHintState) && void 0 !== Pe ? Pe : "none", me = "hunting" === Le && Ye ? Ye.santaHintDistrict : -1, he = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.santaMarketDistricts) && void 0 !== Ne ? Ne : Me, ue = "hunting" === Le && ye && Ye ? function(ee, Pe) {
        const {
          santaHintCircleX: Ne,
          santaHintCircleZ: Me,
          santaHintCircleR: qe,
          santaHintContract: ye
        } = Pe;
        if (null === Ne || null === Me || qe <= 0) return null;
        const [Ye, te] = Xe(ee, Ne, Me), le = 200 * qe / ee.santaMarketSize, se = OP(Ye), Qe = Math.sqrt(Math.max(0, (le / 2) ** 2 - (se - Ye) ** 2)), xe = OP(te - Qe >= 9 ? te - Qe : te + Qe);
        return {
          left: Ye,
          top: te,
          size: le,
          contract: ye,
          badgeLeft: se,
          badgeTop: xe
        }
      }(ye, Ye) : null;
      return (0, Ge.jsxs)(tP.e, {
        level: 3,
        ref: qe.bindMap,
        className: te()("SecretSantaMinimap", `State-${Le}`, {
          WithCircle: null !== ue
        }),
        children: [(0, Ge.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Ge.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: he.map(((ee, Pe) => (0, Ge.jsxs)("div", {
            className: te()("SecretSantaDistrict", `District-${ee}`, {
              Target: Pe === me
            }),
            "data-district": Pe,
            children: [(0, Ge.jsx)(tP.e, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, Ge.jsx)(fe.b, {
                name: hP(ee)
              })
            }), (0, Ge.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Re(`secretSantaHud:district_${ee}`)
            }), "greatTree" === ee && (0, Ge.jsx)(fP, {
              on: se
            })]
          }, ee)))
        }), me >= 0 && (0, Ge.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: iP(me),
          children: [(0, Ge.jsx)("div", {
            ref: qe.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Ge.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, le)]
        }), Qe.map((ee => (0, Ge.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: iP(ee),
          "aria-label": Re("secretSantaHud:santaArea"),
          children: (0, Ge.jsx)(tP.e, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, Ge.jsx)(fe.b, {
              name: RP
            })
          })
        }, ee))), ue && (0, Ge.jsxs)("div", {
          ref: qe.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Ge.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${ue.left}%`,
              top: `${ue.top}%`,
              width: `${ue.size}%`,
              height: `${ue.size}%`
            }
          }, ue.contract), (0, Ge.jsx)(tP.e, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${ue.badgeLeft}%`,
              top: `${ue.badgeTop}%`
            },
            children: (0, Ge.jsx)(fe.b, {
              name: xP
            })
          }, `badge-${ue.contract}`)]
        }), (0, Ge.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Ge.jsx)("div", {
            ref: qe.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Ge.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Ge.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Ge.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Ge.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Le && (0, Ge.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Ge.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Ge.jsx)(fe.b, {
              name: "snowflake"
            })
          }), (0, Ge.jsx)("span", {
            className: "SmallTextBold",
            children: Re("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function iP(ee) {
      const [Pe, Ne] = de(ee);
      return {
        left: `${Pe}%`,
        top: `${Ne}%`
      }
    }

    function OP(ee) {
      return Math.min(91, Math.max(9, ee))
    }

    function cP(ee) {
      let {
        bells: Pe
      } = ee;
      return (0, Ge.jsx)("div", {
        className: te()("SecretSantaFrost", `Bells-${Pe}`),
        "aria-hidden": "true",
        children: (0, Ge.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function aP(ee) {
      let {
        bells: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)();
      return (0, Ge.jsxs)("span", {
        className: te()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Pe}`),
        children: [(0, Ge.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Ge.jsx)(fe.b, {
            name: "bell"
          })
        }), " ", Ne(2 === Pe ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const bP = [],
      eN = [uP, GP, nP, TP];

    function PN(ee) {
      var Pe, Ne;
      let {
        controller: Me
      } = ee;
      const qe = (0, Le.k)(Ae, Me.getView());
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [qe.shown && (0, Ge.jsx)(cP, {
          bells: qe.bells
        }), (0, Ge.jsx)("div", {
          ref: Me.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Ge.jsx)(sP, {
          controller: Me,
          naughtyEndsAt: qe.naughtyEndsAt
        }), qe.shown && (0, Ge.jsxs)(Ge.Fragment, {
          children: [(0, Ge.jsx)(tN, {
            controller: Me,
            status: qe.status,
            endsAt: qe.endsAt,
            bells: qe.bells,
            treeLitAt: qe.treeLitAt,
            rush: qe.rush,
            rushBannerAt: qe.rushBannerAt
          }), (0, Ge.jsx)(NN, {
            controller: Me,
            market: qe.market,
            hint: qe.hint,
            pulse: qe.pulse,
            treeLightsOn: 0 !== qe.treeLitAt,
            rush: qe.rush,
            santaDistricts: null !== (Pe = null === (Ne = qe.status) || void 0 === Ne ? void 0 : Ne.santaStatusSantaDistricts) && void 0 !== Pe ? Pe : bP
          }), (0, Ge.jsx)(qP.f, {
            children: (0, Ge.jsx)(JP, {
              controller: Me,
              market: qe.market,
              hint: qe.hint,
              nextHintAt: qe.nextHintAt,
              pulse: qe.pulse,
              rush: qe.rush
            })
          })]
        })]
      })
    }

    function NN(ee) {
      let {
        controller: Pe,
        market: Ne,
        hint: Me,
        pulse: ye,
        treeLightsOn: Ye,
        rush: le,
        santaDistricts: se
      } = ee;
      const {
        t: Qe
      } = (0, xe.D)(), [Re, Le] = (0, qe.useState)(null);
      (0, ie.q)(Re, MN);
      const me = le ? se : bP;
      return (0, Ge.jsx)("div", {
        ref: Le,
        className: te()("SecretSantaMapPanel", {
          WithLegendRoom: le
        }),
        children: (0, Ge.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Ge.jsx)(IP, {
            controller: Pe,
            market: Ne,
            hint: Me,
            pulse: ye,
            treeLightsOn: Ye,
            santaDistricts: me
          }), le && (0, Ge.jsxs)(tP.e, {
            level: 3,
            surface: "hud",
            className: te()("SecretSantaMapLegend", {
              Empty: 0 === me.length
            }),
            children: [(0, Ge.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Ge.jsx)(fe.b, {
                name: RP
              })
            }), (0, Ge.jsx)("span", {
              children: Qe("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function MN(ee) {
      const Pe = () => {
        const Pe = ee.getBoundingClientRect();
        let Ne = 0;
        for (const ee of YN()) ee.left < Pe.right && ee.right > Pe.left && (Ne = Math.max(Ne, ee.bottom));
        const Me = (0, ie.m)(Pe.left, Pe.right, Ne);
        qN(ee, "--ss-map-top", Ne + 6), qN(ee, "--ss-map-bottom", null === Me ? null : (0, ie.h)(ee) - Me + 6)
      };
      Pe();
      const Ne = yN(Pe);
      return {
        layout: Pe,
        clear: () => {
          Ne(), ee.style.removeProperty("--ss-map-top"), ee.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function qN(ee, Pe, Ne) {
      const Me = null === Ne ? "" : `${Math.ceil(Ne)}px`;
      ee.style.getPropertyValue(Pe) !== Me && ee.style.setProperty(Pe, Me)
    }

    function yN(ee) {
      const Pe = document.querySelector(`.${yP.m}`),
        Ne = new ResizeObserver(ee);
      for (const ye of [document.querySelector(`.${yP.k}`), Pe]) ye && Ne.observe(ye);
      const Me = new MutationObserver(ee),
        qe = null === Pe || void 0 === Pe ? void 0 : Pe.querySelector(".TopRightElementsRight");
      return qe && Me.observe(qe, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        Ne.disconnect(), Me.disconnect()
      }
    }

    function YN() {
      const ee = `.${yP.m}`,
        Pe = document.querySelectorAll(`.${yP.k}, ${ee} .TopRightIcon, ${ee} .CondensedSocialBarInner`);
      return Array.from(Pe, (ee => ee.getBoundingClientRect())).filter((ee => ee.width > 0 && ee.height > 0))
    }
    const tN = (0, qe.memo)((function(ee) {
      let {
        controller: Pe,
        status: Ne,
        endsAt: Me,
        bells: ye,
        treeLitAt: Ye,
        rush: te,
        rushBannerAt: le
      } = ee;
      const {
        t: se
      } = (0, xe.D)(), [Qe, Re] = (0, qe.useState)(null);
      return function(ee) {
        (0, qe.useLayoutEffect)((() => {
          if (!ee) return;
          const Pe = document.documentElement;
          let Ne = 0,
            Me = window.innerWidth;
          const qe = () => {
              ee.style.removeProperty("top");
              const Me = YN(),
                qe = Array.from(ee.children).filter((ee => ee instanceof HTMLElement && !eN.some((Pe => ee.classList.contains(Pe))))),
                ye = ee.getBoundingClientRect(),
                Ye = ee => {
                  const Pe = ye.left + ee.offsetLeft,
                    Ne = ye.top + ee.offsetTop;
                  return {
                    left: Pe,
                    right: Pe + ee.offsetWidth,
                    top: Ne,
                    bottom: Ne + ee.offsetHeight
                  }
                },
                te = qe.map(Ye);
              let le = 0;
              for (let ee = 0; ee < Me.length; ee++) {
                let ee = le;
                for (const Pe of te)
                  for (const Ne of Me) {
                    Pe.left < Ne.right + yP.j && Pe.right > Ne.left - yP.j && Pe.top + le < Ne.bottom + 4 && Pe.bottom + le > Ne.top && (ee = Math.max(ee, Math.ceil(Ne.bottom + 4 - Pe.top)))
                  }
                if (ee === le) break;
                le = ee
              }
              le > 0 && (ee.style.top = `${ee.getBoundingClientRect().top+le}px`);
              const se = ee.querySelector(`:scope > .${TP}`),
                Qe = Math.max(0, ...[...te, ...se ? [Ye(se)] : []].map((ee => ee.bottom - ye.top)));
              (0, YP.m)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Ne = Math.max(Ne, Math.ceil(ee.getBoundingClientRect().top + Qe)), Pe.style.setProperty("--ss-top-bar-bottom", `${Ne}px`))
            },
            ye = () => {
              window.innerWidth !== Me && (Me = window.innerWidth, Ne = 0), qe()
            };
          qe();
          const Ye = new ResizeObserver(qe);
          Ye.observe(ee);
          const te = yN(qe),
            le = new MutationObserver((ee => {
              ee.some((ee => {
                const Pe = ee.target instanceof Element ? ee.target : ee.target.parentElement;
                return !(null !== Pe && void 0 !== Pe && Pe.closest(".SecretSantaClock"))
              })) && qe()
            }));
          le.observe(ee, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const se = new MutationObserver((ee => {
              ee.some((ee => ee.target instanceof Element && ee.target.classList.contains("Chat"))) && qe()
            })),
            Qe = document.querySelector(".TopLeftElements");
          return Qe && se.observe(Qe, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", ye), () => {
            Ye.disconnect(), te(), le.disconnect(), se.disconnect(), window.removeEventListener("resize", ye), Pe.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ee])
      }(Qe), (0, Ge.jsxs)("div", {
        ref: Re,
        className: "SecretSantaTop",
        children: [(0, Ge.jsxs)(tP.e, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, Ge.jsx)(lN, {
            endsAt: Me,
            rush: te
          }), Ne && (0, Ge.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Ge.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Ge.jsx)(fe.b, {
                name: "star"
              }), " ", Ne.santaStatusPoints]
            }, Ne.santaStatusPoints), (0, Ge.jsx)("span", {
              className: "SecretSantaRank",
              children: se("secretSantaHud:rank", {
                rank: Ne.santaStatusRank,
                players: Ne.santaStatusPlayers
              })
            })]
          })]
        }), Ne && (0, Ge.jsx)(sN, {
          status: Ne,
          bells: ye,
          treeLitAt: Ye
        }), (0, Ge.jsx)(oP, {
          controller: Pe
        }), (0, Ge.jsx)(XP, {
          controller: Pe
        }), (0, Ge.jsx)(BP, {
          shownAt: le
        }), (0, Ge.jsx)(UP, {
          controller: Pe
        })]
      })
    }));

    function lN(ee) {
      let {
        endsAt: Pe,
        rush: Ne
      } = ee;
      const Me = (0, lP.j)(Pe);
      return 0 === Pe ? (0, Ge.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Ge.jsxs)("span", {
        className: te()("SecretSantaClock", {
          Rush: Ne,
          Urgent: Me <= 30
        }),
        children: [(0, Ge.jsx)(fe.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Ge.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, lP.d)(Me)
        }, Ne ? Me : void 0)]
      })
    }
    const sN = (0, qe.memo)((function(ee) {
      let {
        status: Pe,
        bells: Ne,
        treeLitAt: Me
      } = ee;
      const {
        t: qe
      } = (0, xe.D)(), ye = Math.min(2, Math.max(0, Pe.santaStatusHunters)), Ye = Pe.santaStatusScarf, te = (0, Ge.jsx)(WP, {
        scarf: Ye,
        hat: Pe.santaStatusHat
      });
      let le = (0, Ge.jsx)("span", {
        children: kP(qe("secretSantaHud:youWearLook", {
          look: FP
        }), te)
      });
      if (Pe.santaStatusKnown) {
        const ee = Pe.santaStatusHatKnown ? kP(qe("secretSantaHud:spottedLook", {
          look: FP
        }), te) : kP(qe("secretSantaHud:spottedScarf", {
          scarf: FP
        }), (0, Ge.jsx)(ZP, {
          scarf: Ye
        }));
        le = (0, Ge.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Ge.jsx)(fe.b, {
            name: "eye"
          }), " ", ee]
        })
      }
      let se = null;
      return 0 !== Me ? se = (0, Ge.jsx)(CP, {
        litAt: Me,
        hunters: ye
      }) : 0 !== Ne ? se = (0, Ge.jsx)(aP, {
        bells: Ne
      }) : ye > 0 && (se = (0, Ge.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Ge.jsx)(fe.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", qe(1 === ye ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Ge.jsxs)(tP.e, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [se, le]
      }, ye)
    }));
    var QN = Ne(3955);
    const xN = [226, 36, 52],
      RN = [246, 250, 255],
      LN = [168, 214, 255],
      mN = [24, 24, 28],
      hN = [44, 44, 50],
      uN = [112, 112, 122],
      HN = [255, 112, 36];

    function XN(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ee[0], ee[1], ee[2], Ne],
        maxColor: [Pe[0], Pe[1], Pe[2], Ne]
      }, {
        timeFraction: 1,
        minColor: [ee[0], ee[1], ee[2], 0],
        maxColor: [Pe[0], Pe[1], Pe[2], 0]
      }]
    }

    function dN(ee, Pe, Ne) {
      let [Me, qe, ye] = ee;
      return {
        pos1: [Me - Pe, qe, ye - Pe],
        pos2: [Me + Pe, qe + Ne, ye + Pe]
      }
    }

    function VN(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ne = .45 * Pe;
      return [{
        texture: "square_particle",
        ...dN(ee, Ne, 1.4 * Pe),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Pe,
        maxSize: .34 * Pe,
        manualEmitCount: Math.round(26 * Pe),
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
        colorGradients: XN(hN, uN, .95),
        hideDist: 48,
        blendMode: QN.i.Standard
      }, {
        texture: "square_particle",
        ...dN(ee, .6 * Ne, 1.2 * Pe),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Pe),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [mN[0], mN[1], mN[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [mN[0], mN[1], mN[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: QN.i.Standard
      }, {
        texture: "glint",
        ...dN(ee, .7 * Ne, 1.2 * Pe),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Pe),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: XN(HN, xN),
        hideDist: 48,
        blendMode: QN.i.Add
      }]
    }

    function FN(ee, Pe) {
      return {
        texture: "glint",
        ...dN(ee, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Pe,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: XN(RN, LN),
        hideDist: 16,
        blendMode: QN.i.Add
      }
    }
    var SN = Ne(99);
    const ZN = "harp_pling",
      jN = "cloth1",
      KN = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      zN = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      WN = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      kN = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      DN = "keysJingle",
      JN = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      vN = [.6, 1.35],
      pN = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function AN(ee, Pe) {
      return 1 === Pe ? ee : {
        ...ee,
        manualEmitCount: Math.max(1, Math.round(ee.manualEmitCount * Pe))
      }
    }
    class nN {
      constructor(ee, Pe) {
        this.api = ee, this.localPlayerId = Pe, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, SN.isMobile)() ? .6 : 1, ee.preloadSounds([ZN, DN, jN])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ee) {
        const Pe = this.hint;
        this.hint = ee, "none" !== ee.santaHintState && (Pe && Pe.santaHintContract === ee.santaHintContract ? null === Pe.santaHintScarf && null !== ee.santaHintScarf ? this.play(zN) : null === Pe.santaHintHat && null !== ee.santaHintHat && this.play(WN) : this.play(KN))
      }
      receiveStatus(ee) {
        (ee.santaStatusKnown && !this.spotted || ee.santaStatusHatKnown && !this.hatSpotted) && this.play(kN), this.spotted = ee.santaStatusKnown, this.hatSpotted = ee.santaStatusHatKnown;
        const Pe = !0 === ee.santaStatusRush;
        if (Pe !== this.rush) {
          if (this.rush = Pe, Pe) {
            const [ee, Pe] = vN;
            this.api.playSound(this.localPlayerId, DN, ee, Pe), this.play(pN)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, jN, .5, 1.2)
      }
      setBells(ee) {
        this.bells = ee;
        const Pe = JN[ee],
          [Ne, Me] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ee, qe) => {
          var ye;
          const [Ye, te] = null !== (ye = Pe[qe]) && void 0 !== ye ? ye : [0, 1], le = Math.min(1, Ye * Ne), se = te * Me;
          var Qe;
          (0 === le && ee.target > 0 && ee.sound && this.stopLater(ee), ee.target = le, le > 0 && se !== ee.rate) && (ee.rate = se, null === (Qe = ee.sound) || void 0 === Qe || Qe.rate(se))
        }))
      }
      receiveFx(ee) {
        let {
          santaFxKind: Pe,
          santaFxAt: Ne
        } = ee;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Pe) Ne && this.burst(VN(Ne));
          else if ("toTunnel" === Pe) this.later(300, (() => {
          const [ee, Pe, Ne] = this.ahead();
          this.burst([FN([ee, Pe - 1, Ne], 36)])
        }));
        else {
          const [ee, Pe, Ne] = this.ahead();
          this.burst(VN([ee, Pe - .6, Ne], .8))
        }
      }
      frame(ee) {
        const {
          cameraPosition: Pe,
          cameraDirection: Ne
        } = ee;
        this.camera[0] = Pe[0], this.camera[1] = Pe[1], this.camera[2] = Pe[2], this.look[0] = Ne[0], this.look[1] = Ne[1], this.look[2] = Ne[2];
        const Me = performance.now(),
          qe = Math.min(.1, (Me - (this.lastFrameAt || Me)) / 1e3);
        this.lastFrameAt = Me;
        for (const Ye of this.layers) {
          if (0 === Ye.volume && 0 === Ye.target && !Ye.sound) continue;
          Ye.target > 0 && !Ye.sound && (Ye.sound = this.api.playSound(this.localPlayerId, DN, 0, Ye.rate, void 0, !0));
          const ee = (Ye.target > Ye.volume ? 3 : 1.2) * qe;
          var ye;
          if (Ye.volume = Ye.target > Ye.volume ? Math.min(Ye.target, Ye.volume + ee) : Math.max(Ye.target, Ye.volume - ee), Ye.volume <= 0 && 0 === Ye.target) this.silence(Ye);
          else null === (ye = Ye.sound) || void 0 === ye || ye.setRelativeVolume(Ye.volume)
        }
      }
      dispose() {
        for (const ee of this.timers) window.clearTimeout(ee);
        this.timers.clear();
        for (const ee of this.layers) ee.target = 0, this.silence(ee)
      }
      silence(ee) {
        var Pe;
        null === (Pe = ee.sound) || void 0 === Pe || Pe.stop(), ee.sound = null, ee.volume = 0
      }
      stopLater(ee) {
        const Pe = ee.sound,
          Ne = window.setTimeout((() => {
            this.timers.delete(Ne), ee.sound === Pe && 0 === ee.target && this.silence(ee)
          }), ee.volume / 1.2 * 1e3 + 150);
        this.timers.add(Ne)
      }
      ahead() {
        const [ee, Pe, Ne] = this.camera, [Me, qe, ye] = this.look;
        return [ee + 1.8 * Me, Pe + 1.8 * qe - .35, Ne + 1.8 * ye]
      }
      later(ee, Pe) {
        const Ne = window.setTimeout((() => {
          this.timers.delete(Ne), Pe()
        }), ee);
        this.timers.add(Ne)
      }
      play(ee) {
        for (const [Pe, Ne, Me] of ee) 0 === Pe ? this.api.playSound(this.localPlayerId, ZN, Ne, Me) : this.later(Pe, (() => {
          this.api.playSound(this.localPlayerId, ZN, Ne, Me)
        }))
      }
      burst(ee) {
        for (const Pe of ee) this.api.playParticleEffect(AN(Pe, this.particleShare))
      }
    }
    class UN {
      constructor(ee) {
        this.api = ee, this.wait = null
      }
      qR(ee) {
        const Pe = performance.now();
        this.wait = {
          min: ee.santaFlyoverMin,
          max: ee.santaFlyoverMax,
          start: ee.santaFlyoverStart,
          until: Pe + ee.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Pe
        }
      }
      frame(ee) {
        const Pe = this.wait;
        if (!Pe) return;
        const Ne = performance.now(),
          Me = Ne - Pe.lastFrameAt;
        Pe.lastFrameAt = Ne, Ne > Pe.until ? this.wait = null : null !== Pe.loadedAt ? (Pe.settledFrames = Me <= 60 ? Pe.settledFrames + 1 : 0, Pe.settledFrames >= 6 && Ne - Pe.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ee && this.isLoaded(Pe, ee) && (Pe.loadedAt = Ne)
      }
      isLoaded(ee, Pe) {
        let {
          min: Ne,
          max: Me,
          start: qe
        } = ee;
        if (Pe[0] < Ne[0] || Pe[0] > Me[0] || Pe[2] < Ne[2] || Pe[2] > Me[2]) return !1;
        const ye = be.d.ix,
          Ye = ee => ee.map((ee => Math.floor(ee / ye))),
          te = [Ye(Pe), Ye(qe)],
          [le, se] = [Ye(Ne), Ye(Me)];
        for (let Qe = le[0]; Qe <= se[0]; Qe++)
          for (let ee = le[1]; ee <= se[1]; ee++)
            for (let Pe = le[2]; Pe <= se[2]; Pe++) {
              if (te.some((Ne => {
                  let [Me, qe, ye] = Ne;
                  return (Qe - Me) ** 2 + (ee - qe) ** 2 + (Pe - ye) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Qe * ye, ee * ye, Pe * ye)) return !1
            }
        return !0
      }
    }
    var wN = Ne(1668);
    class EN {
      constructor(ee) {
        this.api = ee, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Tx()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Tx()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Tx()
      }
      resend() {
        this.sent = null, this.Tx()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Tx() {
        var ee, Pe, Ne;
        const Me = (0, wN.eb)().gameRender(),
          qe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.backing) && void 0 !== ee ? ee : null === Me || void 0 === Me ? void 0 : Me.canvas,
          ye = null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.width) && void 0 !== Pe ? Pe : 0,
          Ye = null !== (Ne = null === qe || void 0 === qe ? void 0 : qe.height) && void 0 !== Ne ? Ne : 0;
        if (ye <= 0 || Ye <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const te = window.innerWidth / window.innerHeight,
          le = function(ee, Pe) {
            const Ne = Math.max(ee, Pe);
            return Ne < 1400 ? Math.pow(1400 / Ne, .45) : 1
          }(ye, Ye),
          se = this.sent;
        if (se && Math.abs(te / se.aspect - 1) < .02 && Math.abs(le / se.tagScale - 1) < .02) return;
        this.sent = {
          aspect: te,
          tagScale: le
        };
        const Qe = {
          santaViewAspect: te,
          santaTagScale: le
        };
        this.api.sendMessageToServer("secretSantaView", Qe)
      }
    }
    var TN = Ne(66346),
      oN = Ne(66349),
      gN = Ne(41855);
    const GN = [{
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
      rN = (0, qe.memo)((function() {
        const {
          t: ee
        } = (0, xe.D)();
        return (0, Ge.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [GN.map((Pe => {
            let {
              icon: Ne,
              title: Me,
              line: qe,
              points: ye
            } = Pe;
            return (0, Ge.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Ge.jsx)(tP.e, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, Ge.jsx)(fe.b, {
                  name: Ne
                })
              }), (0, Ge.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Ge.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ee(Me)
                }), (0, Ge.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ee(qe, {
                    points: ye
                  })
                })]
              })]
            }, Me)
          })), (0, Ge.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Ge.jsx)(fe.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, Ge.jsx)("span", {
              children: ee("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      BN = "secretSantaIntroShown";
    class CN {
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
        const Pe = performance.now(),
          Ne = this.snowAlpha(Pe);
        if ("off" === this.stage) {
          if (!(Ne >= 1 && (!ee || Pe < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Pe)
        }
        const Me = Math.min(1, (Pe - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (Ne >= 1) return void this.draw(Me);
          if (!(Pe < this.armedUntil)) return Ne > 0 ? void this.draw(Me * Ne) : (this.setStage("off", Pe), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Pe, Me)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Pe)), this.snowCleared ||= Ne <= 0, !(Pe >= this.introUntil || this.snowCleared && Ne > 0)) return void this.draw(Me);
          this.fadeOut(Pe, this.drawn)
        }
        const qe = this.outFrom * (1 - (Pe - this.stageAt) / 200);
        qe <= 0 && this.setStage("off", Pe), this.draw(Math.max(0, qe))
      }
      closable(ee) {
        return "intro" === this.stage && ee - this.stageAt >= 1e3
      }
      setStage(ee, Pe) {
        this.stage = ee, this.stageAt = Pe, this.drawClosable(!1)
      }
      startIntro(ee, Pe) {
        const Ne = this.introCount();
        Qe.k.setItem(BN, Ne + 1), this.introUntil = ee + (Ne < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ee), this.stageAt = ee - 300 * Pe
      }
      fadeOut(ee, Pe) {
        this.outFrom = Math.max(0, Pe), this.setStage("out", ee)
      }
      introCount() {
        var ee;
        return null !== (ee = Qe.k.getItem(BN)) && void 0 !== ee ? ee : 0
      }
      snowAlpha(ee) {
        var Pe, Ne, Me, qe;
        (null === (Pe = this.fade) || void 0 === Pe || !Pe.isConnected) && ee - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ee, this.fade = document.querySelector(`[${gN.b}]`));
        const ye = null === (Ne = this.fade) || void 0 === Ne ? void 0 : Ne.style;
        if (!ye || "none" === ye.display) return 0;
        const Ye = null !== (Me = null === (qe = ye.backgroundColor.match(/\d+/g)) || void 0 === qe ? void 0 : qe.slice(0, 3).map(Number)) && void 0 !== Me ? Me : [];
        return 3 === Ye.length && Ye.every((ee => ee >= 200)) && Number(ye.opacity) || 0
      }
      draw(ee) {
        const Pe = Math.round(100 * ee) / 100;
        this.element && Pe !== this.drawn && (this.drawn = Pe, this.element.style.opacity = String(Pe), this.element.style.display = Pe > 0 ? "flex" : "none")
      }
      drawClosable(ee) {
        this.element && ee !== this.drawnClosable && (this.drawnClosable = ee, this.element.classList.toggle("Closable", ee))
      }
    }
    const fN = (0, qe.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        const {
          t: Ne
        } = (0, xe.D)(), {
          isTouchScreen: Me
        } = (0, le.m)(["isTouchScreen"]), ye = (0, se.v)();
        return (0, qe.useEffect)((() => {
          const ee = () => {
            Pe.close()
          };
          return window.addEventListener("pointerdown", ee, !0), () => {
            window.removeEventListener("pointerdown", ee, !0)
          }
        }), [Pe]), (0, Ge.jsx)("div", {
          ref: Pe.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Ge.jsxs)(tP.e, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, Ge.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Ge.jsx)(fe.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), Ne("secretSantaHud:titleName")]
            }), (0, Ge.jsx)(rN, {}), !ye && (0, Ge.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Ge.jsx)(fe.b, {
                name: Me ? "hand-back-point-up" : "computer-mouse"
              }), Ne(Me ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      IN = "SecretSantaMode";

    function iN(ee) {
      document.body.classList.toggle("SecretSantaPodium", ee)
    }
    const ON = function(ee, Pe, Ne, Me) {
      let {
        localPlayerId: Ye
      } = Me;
      const te = new oe((() => {
          var ee;
          null === (ee = Re) || void 0 === ee || ee.wrapStarted()
        })),
        le = new CN,
        se = [0, 0, 0];
      let Qe = null,
        xe = null,
        Re = null,
        Le = null,
        me = null,
        he = null,
        ue = null,
        He = null;
      const Xe = ee => {
          Qe && null !== ee && ee !== Ye && !He && (He = {
            target: ee,
            at: performance.now(),
            first: null
          })
        },
        de = (ee, Pe) => {
          He = null, te.pressGift(ee.at, Pe)
        },
        Ve = (ee, Pe, Ne) => {
          const Me = [0, 0, 0];
          Ne && ee.readDrawnPosition(Pe.target, Me) ? Pe.first ? de(Pe, function(ee, Pe, Ne, Me) {
            const qe = Ne[0] - ee[0],
              ye = Ne[1] - ee[1],
              Ye = Ne[2] - ee[2],
              te = Math.hypot(qe, ye, Ye);
            return 0 === te || Me <= 0 ? {
              distance: te,
              awaySpeed: 0
            } : {
              distance: te,
              awaySpeed: (qe * (Ne[0] - Pe[0]) + ye * (Ne[1] - Pe[1]) + Ye * (Ne[2] - Pe[2])) / te / Me
            }
          }(Ne, Pe.first.pos, Me, (performance.now() - Pe.first.at) / 1e3)) : Pe.first = {
            pos: Me,
            at: performance.now()
          } : de(Pe, null)
        };
      return {
        onCreate: ee => {
          Qe = ee, document.body.classList.add(IN), Re = new nN(ee, Ye), Le = new TN.e(ee, oN.g), me = new UN(ee), he = new EN(ee);
          const Pe = new MP(ee, (Pe => {
            const Ne = {
              santaGiveTarget: Pe
            };
            ee.sendMessageToServer("secretSantaGive", Ne), Xe(Pe)
          }));
          ue = Pe, xe = (0, ye.P)((0, qe.createElement)(qe.Fragment, null, (0, qe.createElement)(PN, {
            controller: te
          }), (0, qe.createElement)(ce, {
            controller: te,
            aim: Pe
          }), (0, qe.createElement)(Be, {
            controller: te
          }), (0, qe.createElement)(fN, {
            controller: le
          })))
        },
        onClose: () => {
          var ee, Pe, Ne, Me, qe;
          document.body.classList.remove(IN), iN(!1), null === (ee = xe) || void 0 === ee || ee(), xe = null, te.dispose(), null === (Pe = Re) || void 0 === Pe || Pe.dispose(), Re = null, null === (Ne = Le) || void 0 === Ne || Ne.dispose(), Le = null, me = null, null === (Me = he) || void 0 === Me || Me.dispose(), he = null, null === (qe = ue) || void 0 === qe || qe.dispose(), ue = null, Qe = null
        },
        onPlayerAltAction: (ee, Pe, Ne, Me, qe, ye) => {
          Xe(ye)
        },
        onPlayerAttackEntity: (ee, Pe) => {
          Xe(Pe)
        },
        onAfterRender: (ee, Pe) => {
          var Ne, Me, qe, ye, xe;
          const he = null !== (Ne = Qe) && void 0 !== Ne && Ne.readDrawnPosition(Ye, se) ? se : null;
          He && Qe && Ve(Qe, He, he), null === (Me = ue) || void 0 === Me || Me.frame(Pe, he, te.getView().naughtyEndsAt > performance.now()), te.frame(Pe.cameraHeading, he), null === (qe = Re) || void 0 === qe || qe.frame(Pe), null === (ye = Le) || void 0 === ye || ye.onAfterRender(Pe.cameraPosition), null === (xe = me) || void 0 === xe || xe.frame(he), le.frame(te.getView().shown)
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          var Ne;
          if ("secretSantaHint" === ee) te.receiveHint(Pe), null === (Ne = Re) || void 0 === Ne || Ne.receiveHint(Pe);
          else if ("secretSantaStatus" === ee) {
            var Me;
            te.receiveStatus(Pe), null === (Me = Re) || void 0 === Me || Me.receiveStatus(Pe)
          } else if ("secretSantaWrap" === ee) {
            He && de(He, null);
            const {
              santaWrapMs: ee,
              santaWrapDone: Ne
            } = Pe;
            te.receiveWrap(ee, Ne)
          } else if ("secretSantaMarket" === ee) {
            var qe;
            null === (qe = Re) || void 0 === qe || qe.reset(), te.receiveMarket(Pe)
          } else if ("secretSantaBells" === ee) {
            var ye;
            const {
              santaBellsLevel: ee
            } = Pe;
            te.receiveBells(ee), null === (ye = Re) || void 0 === ye || ye.setBells(ee)
          } else if ("secretSantaFx" === ee) {
            var Ye;
            const ee = Pe;
            "toTunnel" === ee.santaFxKind && te.snowBlink(), null === (Ye = Re) || void 0 === Ye || Ye.receiveFx(ee)
          } else if ("secretSantaTip" === ee) te.tips.qR(Pe.santaTipMoment);
          else if ("secretSantaFlyover" === ee) {
            var se, xe;
            if (null === (se = me) || void 0 === se || se.qR(Pe), le.receiveFlyover(Pe.santaFlyoverWaitMs), le.isFirstMatches()) null === (xe = Qe) || void 0 === xe || xe.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ee) {
            const {
              santaPodiumShown: ee
            } = Pe;
            var Le;
            if (iN(ee), !ee) null === (Le = he) || void 0 === Le || Le.resend()
          }
        }
      }
    }
  },
  66474: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => qe
    });
    var Me = Ne(459);
    const qe = (0, Me.yb)([0, 0, -1]),
      ye = [{
        name: "S",
        bearing: (0, Me.yb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Me.yb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: qe
      }, {
        name: "W",
        bearing: (0, Me.yb)([1, 0, 0])
      }]
  },
  66483: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      h: () => ye
    });
    var Me = Ne(66474);

    function qe(ee, Pe, Ne) {
      return [100 * (Ne.mapMaxX - ee) / (Ne.mapMaxX - Ne.mapMinX), 100 * (Pe - Ne.mapMinZ) / (Ne.mapMaxZ - Ne.mapMinZ)]
    }

    function ye(ee, Pe, Ne, ye) {
      const [Ye, te] = qe(ee, Pe, ye), le = Me.g - Ne;
      return {
        rotation: le,
        transform: `rotate(${le}rad) translate(-${Ye}%, -${te}%)`
      }
    }
  },
  65841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => ye
    });
    const Me = 1 / .6,
      qe = {
        kind: "smokePuff"
      };
    class ye {
      constructor(ee, Pe, Ne) {
        this.style = ee, this.capacity = Pe, this.half = Ne, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ee, Pe, Ne) {
        var Me;
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ne === this.lastFrame) return !1;
        if (this.lastFrame = Ne, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ye = null !== (Me = this.particles) && void 0 !== Me ? Me : this.make(ee, Pe, Ne);
        return ye && (ye.moveTo(Pe, this.half), ye.emit(qe)), !0
      }
      make(ee, Pe, Ne) {
        if (Ne - this.failedFrame < this.retryFrames && Ne >= this.failedFrame) return null;
        const ye = ee.createParticles(function(ee, Pe) {
          var Ne;
          const [
            [ye, Ye, te],
            [le, se, Qe]
          ] = ee.colours, [xe, Re] = "number" === typeof ee.alpha ? [ee.alpha, ee.alpha] : ee.alpha, Le = {
            minColor: [ye, Ye, te, xe],
            maxColor: [le, se, Qe, Re]
          }, me = [{
            timeFraction: 0,
            ...Le
          }];
          return ee.hold && me.push({
            timeFraction: ee.hold,
            ...Le
          }), me.push({
            timeFraction: 1,
            minColor: [ye, Ye, te, 0],
            maxColor: [le, se, Qe, 0]
          }), {
            texture: null !== (Ne = ee.texture) && void 0 !== Ne ? Ne : ee.soft ? qe : "square_particle",
            capacity: Pe,
            minLifeTime: ee.life[0] / Me,
            maxLifeTime: ee.life[1] / Me,
            minEmitPower: ee.power[0] * Me,
            maxEmitPower: ee.power[1] * Me,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Me * Me, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: me,
            blendMode: ee.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pe,
          half: this.half
        });
        return ye.isLive() ? (this.retryFrames = 0, this.particles = ye, ye) : (ye.dispose(), this.failedFrame = Ne, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66346: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    var Me = Ne(99);
    class qe {
      constructor(ee, Pe) {
        this.api = ee, this.style = Pe, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Me.isMobile)() ? Pe.touch : Pe.desktop;
        const {
          half: Ne,
          low: qe,
          high: ye
        } = Pe.box;
        this.boxHalfExtents = [Ne, (ye - qe) / 2, Ne]
      }
      onAfterRender(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ne = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(Ne - this.lastMs, 250) / 1e3;
        this.lastMs = Ne;
        const {
          half: qe,
          low: ye,
          high: Ye
        } = this.style.box, te = Math.hypot(ee[0] - this.last[0], ee[1] - this.last[1], ee[2] - this.last[2]) > qe;
        if (this.last[0] = ee[0], this.last[1] = ee[1], this.last[2] = ee[2], te && this.dispose(), (te || Ne >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Ne + 250, this.roofed = this.hasRoof(ee)), !this.api.particlesEnabled()) return void this.dispose();
        const le = this.tier.perS * Pe;
        if (this.roofed || le <= 0) return void(this.budget = 0);
        const se = this.at;
        let Qe;
        se[0] = ee[0], se[1] = ee[1] + (ye + Ye) / 2, se[2] = ee[2], this.system ? (this.budget = Math.min(this.budget + le * Me, le / 4), Qe = Math.floor(this.budget), this.budget -= Qe) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: se,
          half: this.boxHalfExtents
        }), Qe = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Qe > 0 && (this.system.moveTo(se, this.boxHalfExtents), this.system.emit(Qe))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ee;
        null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
      }
      hasRoof(ee) {
        let [Pe, Ne, Me] = ee;
        const qe = Math.floor(Pe),
          ye = Math.floor(Me);
        let Ye = 0;
        for (let te = Math.floor(Ne) + 1; te <= Math.floor(Ne) + this.style.box.high; te++)
          if (Ye = this.api.isSolidToPlayerBlockId(this.api.getBlockId(qe, te, ye)) ? Ye + 1 : 0, Ye >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66349: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      g: () => le
    });
    var Me = Ne(3955),
      qe = Ne(65841);

    function ye(ee, Pe, Ne, Me) {
      let [qe, ye, Ye] = ee;
      return [{
        timeFraction: 0,
        minColor: [qe, ye, Ye, 0]
      }, {
        timeFraction: Ne,
        minColor: [qe, ye, Ye, Pe]
      }, {
        timeFraction: Me,
        minColor: [qe, ye, Ye, Pe]
      }, {
        timeFraction: 1,
        minColor: [qe, ye, Ye, 0]
      }]
    }
    const Ye = [8, 12],
      te = .3,
      le = {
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
          minLifeTime: Ye[0] / qe.e,
          maxLifeTime: Ye[1] / qe.e,
          minEmitPower: 1.1 * qe.e * .8,
          maxEmitPower: 1.1 * qe.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [te, -1, te],
          colorGradients: ye([245, 250, 255], .9, .12, .85),
          blendMode: Me.i.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      se = [.9, 1.2],
      Qe = [.04, .1],
      xe = {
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
          minLifeTime: se[0] / qe.e,
          maxLifeTime: se[1] / qe.e,
          minEmitPower: 14 * qe.e * .9,
          maxEmitPower: 14 * qe.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Qe[0], -1, Qe[0]],
          dir2: [Qe[1], -1, Qe[1]],
          colorGradients: ye([190, 210, 235], .6, .08, .9),
          blendMode: Me.i.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);