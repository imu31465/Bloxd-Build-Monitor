export const id = 31;
export const ids = [31];
export const modules = {
  39079: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(6990),
      Yk = jk(6978);

    function Qk(kk) {
      let {
        children: Rk,
        showing: jk,
        globallyUniqueKey: Qk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: Tk = !0,
        keepsMovement: ck = !1
      } = kk;
      return (0, Yk.d)(!0, jk, Qk, ck), (0, rk.e)(Tk, jk), jk || wk ? Rk : null
    }
  },
  12741: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      e: () => ck,
      h: () => Tk
    });
    jk(29);
    var rk = jk(2602),
      Yk = jk(1907),
      Qk = jk(1888);
    const wk = kk => {
        var Rk, jk;
        return (0, Qk.l)() && null !== (Rk = null === (jk = (0, Yk.c)()) || void 0 === jk ? void 0 : jk.getGlyphForNoaAction(kk)) && void 0 !== Rk ? Rk : null
      },
      Tk = "controllerGlyph:",
      ck = kk => kk.startsWith(Tk);
    Qk.d, rk.e, rk.b
  },
  12575: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => Yk
    });
    let rk = null;
    const Yk = function(kk) {
        const Rk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rk = Rk, () => {
          rk === Rk && (rk = null)
        }
      },
      Qk = () => {
        var kk;
        return null !== (kk = rk) && void 0 !== kk && kk.canCycle() ? rk.cycle : null
      }
  },
  66772: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Wj
    });
    const rk = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Yk = jk(76),
      Qk = jk(4343),
      wk = jk(1383),
      Tk = jk.n(wk),
      ck = jk(21),
      yk = jk(1888),
      Uk = jk(39),
      Ak = jk(1528),
      Ck = jk(42032),
      Ek = jk(1963),
      Gk = jk(29);
    var Lk = jk(66774),
      Dk = jk(66778);
    const bk = 2 * Math.PI * 17;

    function Bk(kk, Rk, jk) {
      const {
        santaMarketMinX: rk,
        santaMarketMinZ: Yk,
        santaMarketSize: Qk
      } = kk;
      return (0, Dk.d)(Rk, jk, {
        mapMinX: rk,
        mapMaxX: rk + Qk,
        mapMinZ: Yk,
        mapMaxZ: Yk + Qk
      })
    }

    function Ik(kk) {
      const Rk = 100 / 3;
      return [kk % 3 * Rk, Math.floor(kk / 3) * Rk]
    }

    function dk(kk, Rk, jk) {
      return function(kk, Rk, jk, rk, Yk) {
        const Qk = jk / 3,
          wk = kk => Math.min(2, Math.max(0, Math.floor(kk / Qk)));
        return 3 * wk(Yk - Rk) + 2 - wk(rk - kk)
      }(kk.santaMarketMinX, kk.santaMarketMinZ, kk.santaMarketSize, Rk, jk)
    }
    const lk = "secretSantaDistrictEntered",
      Sk = "data-here";
    class qk {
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
      update(kk, Rk, jk, rk, Yk) {
        const Qk = performance.now(),
          wk = 100 / kk.santaMarketSize,
          Tk = 4 + .008 * Math.min(1e3, Qk - this.lastAt),
          ck = Math.hypot(Rk - this.lastLeft, jk - this.lastTop) > Tk * wk;
        this.lastLeft = Rk, this.lastTop = jk, this.lastAt = Qk;
        const yk = ck ? -1 : this.here,
          Uk = function(kk, Rk, jk, rk, Yk) {
            if (kk >= 0) {
              const Rk = 100 / 3,
                [Qk, wk] = Ik(kk);
              if (jk >= Qk - Yk && jk <= Qk + Rk + Yk && rk >= wk - Yk && rk <= wk + Rk + Yk) return kk
            }
            return Rk
          }(yk, rk, Rk, jk, 1.5 * wk);
        if (Uk !== this.here) {
          var Ak, Ck, Ek;
          this.here = Uk;
          const Rk = kk.santaMarketDistricts[Uk];
          yk >= 0 && Qk - (null !== (Ak = this.bannerAt[Uk]) && void 0 !== Ak ? Ak : -1 / 0) >= 8e3 ? (this.bannerAt[Uk] = Qk, this.bannerSeq++, this.setBanner({
            key: Rk,
            seq: this.bannerSeq,
            at: Qk
          })) : (null !== (Ck = null === (Ek = this.getBanner()) || void 0 === Ek ? void 0 : Ek.key) && void 0 !== Ck ? Ck : Rk) !== Rk && this.setBanner(null)
        }
        var Gk, Lk;
        this.here !== this.drawnHere && (null === (Gk = this.drawnCell) || void 0 === Gk || Gk.removeAttribute(Sk), this.drawnCell = Yk.querySelector(`[data-district="${this.here}"]`), null === (Lk = this.drawnCell) || void 0 === Lk || Lk.setAttribute(Sk, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(kk) {
        null === kk && null === this.banner || (this.banner = kk, Gk.l.EA(lk, kk))
      }
    }

    function nk(kk, Rk) {
      if (!kk || "none" === kk.santaHintState || null === kk.santaHintTargetName) return {
        kind: "noGiftee"
      };
      if ("lost" === kk.santaHintState) return {
        kind: "lost"
      };
      var jk;
      if (null !== kk.santaHintScarf) return {
        kind: "look",
        scarf: kk.santaHintScarf,
        hat: null !== (jk = kk.santaHintHat) && void 0 !== jk ? jk : null
      };
      const rk = null === Rk || void 0 === Rk ? void 0 : Rk.santaMarketDistricts[kk.santaHintDistrict];
      return rk ? {
        kind: "district",
        district: rk
      } : {
        kind: "hunting"
      }
    }
    const Kk = {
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
      ak = ["blend", "clues", "bells", "tree", "coal"],
      pk = "secretSantaGiftedTipNext";
    const zk = "secretSantaTipChanged";
    class Fk {
      constructor() {
        this.shown = null, this.count = 0, this.CQ = null, this.hideTimer = null
      }
      xA(kk) {
        this.clearTimers(), this.CQ = setTimeout((() => {
          var Rk;
          this.CQ = null;
          const {
            tip: jk,
            next: rk
          } = function(kk, Rk) {
            if ("caught" === kk || "coaled" === kk) return {
              tip: kk,
              next: Rk
            };
            const jk = Rk % ak.length;
            return {
              tip: ak[jk],
              next: jk + 1
            }
          }(kk, null !== (Rk = Uk.k.getItem(pk)) && void 0 !== Rk ? Rk : 0);
          "gifted" === kk && Uk.k.setItem(pk, rk), this.showNow({
            tip: jk,
            id: ++this.count
          })
        }), 700)
      }
      show(kk) {
        this.clearTimers(), this.showNow({
          tip: kk,
          id: ++this.count
        })
      }
      showNaughty(kk, Rk) {
        this.clearTimers(), this.showNow({
          tip: "naughty",
          id: ++this.count,
          clue: nk(kk, Rk)
        })
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(kk) {
        this.set(kk), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(kk) {
        kk !== this.shown && (this.shown = kk, Gk.l.EA(zk, kk))
      }
      clearTimers() {
        this.CQ && (clearTimeout(this.CQ), this.CQ = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Hk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = kk, this.minSpanMs = Rk, this.element = null, this.animation = null
      }
      bind(kk, Rk, jk) {
        this.element = kk, this.run(Rk, jk)
      }
      run(kk) {
        var Rk;
        let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (Rk = this.animation) || void 0 === Rk || Rk.cancel(), this.animation = null, !this.element || null === kk) return;
        const rk = Math.max(1, jk, this.minSpanMs),
          Yk = rk - jk,
          Qk = kk => Math.max(0, Math.min(1, kk / rk));
        this.animation = this.element.animate([this.at(Qk(Math.max(0, kk) + Yk)), this.at(Qk(Yk))], {
          duration: Math.max(1, kk),
          fill: "forwards"
        })
      }
    }

    function Zk() {
      return new Hk((kk => ({
        opacity: .5 + .5 * kk
      })), 5e3)
    }
    class tk {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(kk, Rk, jk) {
        var rk, Yk;
        this.forgetOldRoundTrips(kk);
        const Qk = kk - this.lastPressAt;
        if (this.lastPressAt = kk, Qk < this.quietMs() || this.awaitingTimedOut(kk) || "idle" !== this.state || jk || kk < this.cooldownUntil || null === Rk) return 0;
        const wk = Math.max(0, Rk.awaySpeed) * ((null !== (rk = this.averageRoundTrip) && void 0 !== rk ? rk : 300) / 1e3);
        return Rk.distance + wk > 5 ? 0 : (this.state = "predicted", this.predictedAt = kk, 500 + (null !== (Yk = this.averageRoundTrip) && void 0 !== Yk ? Yk : 0))
      }
      xA(kk, Rk, jk) {
        const rk = Rk > 0 || !jk,
          Yk = "predicted" === this.state;
        return jk && (this.cooldownUntil = kk + 1e3), rk && Yk ? this.learnRoundTrip(kk, kk - this.predictedAt) : rk && this.awaitingTimedOut(kk) && (this.timedOutPressAt = null), Rk > 0 ? (this.state = "confirmed", Yk ? null : {
          kind: "start",
          ms: Rk
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: jk
        })
      }
      expired(kk) {
        var Rk;
        return !("predicted" !== this.state || kk - this.predictedAt < 1200 + (null !== (Rk = this.averageRoundTrip) && void 0 !== Rk ? Rk : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(kk, kk - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var kk;
        const Rk = this.recentRoundTrips.reduce(((kk, Rk) => {
          let {
            ms: jk
          } = Rk;
          return Math.max(kk, jk)
        }), null !== (kk = this.averageRoundTrip) && void 0 !== kk ? kk : 0);
        return Math.max(300, Rk > 0 ? 1.5 * Rk + 300 : 1e3)
      }
      awaitingTimedOut(kk) {
        return null !== this.timedOutPressAt && kk - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(kk) {
        for (; this.recentRoundTrips.length > 0 && kk - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(kk, Rk) {
        const jk = Math.min(2e3, Math.max(0, Rk));
        this.averageRoundTrip = null === this.averageRoundTrip ? jk : this.averageRoundTrip + .3 * (jk - this.averageRoundTrip), this.recentRoundTrips.push({
          at: kk,
          ms: jk
        })
      }
    }
    const Xk = "secretSantaHudChanged",
      xk = "SecretSantaHudShown",
      Jk = "SecretSantaMatchOrFinish",
      Nk = "SecretSantaNaughtyLock",
      vk = ["Wrapping", "Naughty", "Cancelled"],
      fk = {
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
    class ik {
      constructor(kk) {
        this.onWrapStart = kk, this.view = fk, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Hk((kk => ({
          strokeDashoffset: 1 - kk
        }))), this.targetGlow = Zk(), this.circleFade = Zk(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new tk, this.district = new qk, this.tips = new Fk, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = kk => {
          this.map = kk, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = kk => {
          this.arrow = kk, this.drawnArrow = ""
        }, this.bindCountdown = kk => {
          this.countdown.bind(kk, this.hintMsLeft())
        }, this.bindTargetGlow = kk => {
          this.targetGlow.bind(kk, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = kk => {
          this.circleFade.bind(kk, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = kk => {
          var Rk;
          this.stopRing(), this.ring = kk, this.ringFill = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SecretSantaRingFill")) && void 0 !== Rk ? Rk : null;
          const jk = this.view.naughtyEndsAt - performance.now();
          kk && jk > 0 && this.runRing("Naughty", jk)
        }, this.bindFlash = kk => {
          var Rk;
          null === (Rk = this.flashAnimation) || void 0 === Rk || Rk.cancel(), this.flashAnimation = null, this.flash = kk
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(kk) {
        this.district.reset(), this.tips.clear(), this.EA({
          ...this.view,
          market: kk,
          hint: null,
          nextHintAt: 0,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(kk) {
        kk !== this.view.bells && this.EA({
          ...this.view,
          bells: kk
        })
      }
      receiveHint(kk) {
        const Rk = this.view.hint,
          jk = Vk(this.view.nextHintAt, performance.now() + kk.santaHintNextInMs, 1e3),
          rk = jk > this.view.nextHintAt,
          Yk = !Rk || Rk.santaHintContract !== kk.santaHintContract || Rk.santaHintDistrict !== kk.santaHintDistrict || Rk.santaHintCircleX !== kk.santaHintCircleX || Rk.santaHintCircleZ !== kk.santaHintCircleZ,
          Qk = "hunting" === kk.santaHintState && (rk || Yk) ? this.view.pulse + 1 : this.view.pulse;
        Qk !== this.view.pulse && (this.targetFreshAt = performance.now()), this.EA({
          ...this.view,
          hint: kk,
          nextHintAt: jk,
          pulse: Qk
        }), this.restartCountdown()
      }
      receiveStatus(kk) {
        var Rk, jk;
        const rk = performance.now(),
          Yk = Vk(this.view.endsAt, rk + kk.santaStatusMsLeft),
          Qk = kk.santaStatusNaughtyMs > 0 ? Vk(this.view.naughtyEndsAt, rk + kk.santaStatusNaughtyMs) : 0,
          wk = 0 !== Qk && 0 === this.view.naughtyEndsAt,
          Tk = null !== (Rk = kk.santaStatusTreeLitInMs) && void 0 !== Rk ? Rk : null,
          ck = null === Tk ? 0 : Vk(this.view.treeLitAt, rk + Tk),
          yk = !0 === kk.santaStatusRush,
          Uk = yk && 0 === this.view.rushBannerAt ? rk : this.view.rushBannerAt;
        this.EA({
          ...this.view,
          status: kk,
          endsAt: Yk,
          naughtyEndsAt: Qk,
          treeLitAt: ck,
          rush: yk,
          rushBannerAt: Uk,
          shown: kk.santaStatusMsLeft > 0
        }), this.scheduleEnd(Yk - rk), wk ? (this.runRing("Naughty", kk.santaStatusNaughtyMs), this.tips.showNaughty(this.view.hint, this.view.market)) : 0 === Qk && null !== (jk = this.ring) && void 0 !== jk && jk.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(kk, Rk) {
        if (!this.view.shown) return;
        const jk = this.wrap.press(kk, Rk, this.view.naughtyEndsAt > kk);
        jk > 0 && this.startWrapRing(Math.max(1, jk - (performance.now() - kk)))
      }
      receiveWrap(kk, Rk) {
        const jk = this.wrap.xA(performance.now(), kk, Rk);
        "start" === (null === jk || void 0 === jk ? void 0 : jk.kind) ? this.startWrapRing(jk.ms): "end" === (null === jk || void 0 === jk ? void 0 : jk.kind) && this.endWrapRing(jk.done)
      }
      snowBlink() {
        var kk, Rk, jk;
        null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel();
        this.flashAnimation = null !== (Rk = null === (jk = this.flash) || void 0 === jk ? void 0 : jk.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== Rk ? Rk : null
      }
      frame(kk, Rk) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: jk,
          hint: rk
        } = this.view;
        if (!this.view.shown || !jk || !Rk || !this.arrow || !this.map) return;
        const [Yk, Qk] = Bk(jk, Rk[0], Rk[2]), wk = Math.min(100, Math.max(0, Yk)), Tk = Math.min(100, Math.max(0, Qk)), ck = Math.min(95, Math.max(5, wk)), yk = Math.min(95, Math.max(5, Tk)), Uk = Math.round(180 * function(kk) {
          return kk - Lk.g
        }(kk) / Math.PI), Ak = `${ck.toFixed(1)}% ${yk.toFixed(1)}% ${Uk}`;
        Ak !== this.drawnArrow && (this.drawnArrow = Ak, this.arrow.style.left = `${ck.toFixed(1)}%`, this.arrow.style.top = `${yk.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Uk}deg)`), this.district.update(jk, wk, Tk, dk(jk, Rk[0], Rk[2]), this.map);
        const Ck = "hunting" === (null === rk || void 0 === rk ? void 0 : rk.santaHintState) ? rk : null,
          Ek = null !== Ck && function(kk, Rk) {
            let [jk, , rk] = Rk;
            const {
              santaHintCircleX: Yk,
              santaHintCircleZ: Qk,
              santaHintCircleR: wk
            } = kk;
            return null !== Yk && null !== Qk && wk > 0 && Math.hypot(jk - Yk, rk - Qk) <= wk
          }(Ck, Rk);
        Ek !== this.drawnInCircle && (this.drawnInCircle = Ek, this.map.toggleAttribute("data-in-circle", Ek))
      }
      dispose() {
        var kk;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Jk), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (kk = this.flashAnimation) || void 0 === kk || kk.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(xk, Nk), this.view = fk
      }
      EA(kk) {
        this.view = kk, document.body.classList.toggle(xk, kk.shown), document.body.classList.toggle(Nk, kk.shown && 0 !== kk.naughtyEndsAt), kk.shown && (this.clearFinishEnd(), document.body.classList.add(Jk)), Gk.l.EA(Xk, kk, !0)
      }
      scheduleEnd(kk) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.EA({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Jk)
          }), 13e3)
        }), kk)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var kk;
        return "hunting" === (null === (kk = this.view.hint) || void 0 === kk ? void 0 : kk.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const kk = this.hintMsLeft();
        this.countdown.run(kk), this.targetGlow.run(kk, this.targetFadeMs()), this.circleFade.run(kk, this.targetFadeMs())
      }
      runRing(kk, Rk) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(kk);
        const [jk, rk] = "Wrapping" === kk ? [bk, 0] : [0, bk], Yk = [{
          strokeDashoffset: jk
        }, {
          strokeDashoffset: rk
        }], Qk = this.ringFill.animate(Yk, {
          duration: Rk,
          fill: "forwards"
        });
        this.ringAnimation = Qk, "Naughty" === kk && (Qk.onfinish = () => {
          this.ringAnimation === Qk && this.stopRing()
        })
      }
      startWrapRing(kk) {
        this.runRing("Wrapping", kk), this.onWrapStart()
      }
      endWrapRing(kk) {
        const Rk = this.ring;
        if (null === Rk || void 0 === Rk || !Rk.classList.contains("Wrapping")) return;
        var jk, rk;
        kk ? null === (jk = this.ringAnimation) || void 0 === jk || jk.finish() : null === (rk = this.ringAnimation) || void 0 === rk || rk.pause();
        Rk.classList.toggle("Cancelled", !kk);
        const Yk = Rk.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: kk ? 1.6 : .8
        }], {
          duration: kk ? 350 : 300,
          easing: kk ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Yk, Yk.onfinish = () => {
          this.ringEndAnimation === Yk && this.stopRing()
        }
      }
      stopRing() {
        var kk, Rk, jk;
        null === (kk = this.ringAnimation) || void 0 === kk || kk.cancel(), null === (Rk = this.ringEndAnimation) || void 0 === Rk || Rk.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (jk = this.ring) || void 0 === jk || jk.classList.remove(...vk)
      }
    }

    function Vk(kk, Rk) {
      return 0 === kk || Rk - kk > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Rk : Math.min(kk, Rk)
    }
    var sk = jk(1413);
    const uk = "secretSantaControlsShown",
      Pk = (0, Yk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        const {
          isTouchScreen: jk
        } = (0, ck.p)(["isTouchScreen"]), rk = (0, yk.z)(), {
          t: Qk
        } = (0, Ak.D)(), wk = (0, Ek.h)(Xk, Rk.getView()).shown, Gk = (0, Ck.l)(), [Lk] = (0, Yk.useState)((() => {
          var kk;
          return null !== (kk = Uk.k.getItem(uk)) && void 0 !== kk ? kk : 0
        })), [Dk, bk] = (0, Yk.useState)(Lk >= 2), [Bk, Ik] = (0, Yk.useState)(!1), dk = (0, Yk.useRef)(!1), lk = jk && !rk, Sk = !Dk && Bk && wk && !lk;
        return (0, Yk.useEffect)((() => {
          if (!wk || Bk || Dk) return;
          const kk = setTimeout((() => {
            Ik(!0)
          }), 16500);
          return () => {
            clearTimeout(kk)
          }
        }), [wk, Bk, Dk]), (0, Yk.useEffect)((() => {
          !Sk || Gk || dk.current || (dk.current = !0, Uk.k.setItem(uk, Lk + 1))
        }), [Sk, Gk, Lk]), (0, Yk.useEffect)((() => {
          !Dk && Bk && wk && lk && (Rk.tips.show("give"), Uk.k.setItem(uk, Lk + 1), bk(!0))
        }), [Dk, Bk, wk, lk, Rk, Lk]), (0, Ck.m)(Sk ? "secretSanta" : null, Gk, (() => {
          bk(!0)
        })), Sk ? (0, sk.jsxs)("div", {
          className: Tk()("ControlsTutorialDiv", {
            Covered: Gk
          }),
          children: [(0, sk.jsx)(Ck.j, {}), (0, sk.jsx)(Ck.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, sk.jsx)(Ck.d, {
            header: Qk("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), rk && (0, sk.jsx)(Ck.d, {
            header: Qk("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var mk = jk(94),
      hk = jk(1867),
      gk = jk(42221),
      ek = jk(6423);

    function Wk() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ok = (0, Yk.memo)((function(kk) {
      let {
        controller: Rk,
        aim: jk
      } = kk;
      const rk = (0, Ek.h)(Xk, Rk.getView()).shown,
        {
          clientEscMenuOptions: Qk
        } = (0, ck.p)(["clientEscMenuOptions"]),
        wk = Qk.touchActionButtons ? gk.g.Context : gk.g.Primary,
        [Tk, yk] = (0, Yk.useState)(Wk);
      return (0, Ek.e)(ek.c, (() => {
        yk(Wk())
      })), rk && null !== Tk && void 0 !== Tk && Tk.isConnected ? (0, mk.createPortal)((0, sk.jsx)(Mk, {
        aim: jk,
        slot: wk
      }, wk), Tk) : null
    }));

    function Mk(kk) {
      let {
        aim: Rk,
        slot: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return (0, sk.jsx)(gk.d, {
        ref: Rk.bindKey,
        slot: jk,
        className: "SecretSantaGiveKey",
        label: rk("secretSantaHud:giveKey"),
        ...(0, gk.k)((kk => {
          kk && Rk.press()
        })),
        children: (0, sk.jsx)(hk.e, {
          name: "gift"
        })
      })
    }
    var kR = jk(933);

    function RR(kk, Rk, jk) {
      const rk = jk[0] - kk[0],
        Yk = jk[2] - kk[2],
        Qk = Math.hypot(Rk[0], Rk[2]);
      let wk = kk[1];
      const Tk = Qk > 0 ? (rk * Rk[0] + Yk * Rk[2]) / Qk : 0;
      Tk > 0 && (wk += Rk[1] / Qk * Tk), wk = Math.max(jk[1], Math.min(jk[1] + 1.8, wk));
      const ck = [rk, wk - kk[1], Yk],
        yk = Math.hypot(ck[0], ck[1], ck[2]),
        Uk = Math.hypot(Rk[0], Rk[1], Rk[2]);
      if (0 === yk || 0 === Uk) return 0;
      const Ak = (ck[0] * Rk[0] + ck[1] * Rk[1] + ck[2] * Rk[2]) / (yk * Uk);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Ak))) / Math.PI
    }
    const jR = [1, .82, .3],
      rR = kR.e.yE * kR.e.playerEyeToHeightRatio;
    class YR {
      constructor(kk, Rk) {
        this.api = kk, this.give = Rk, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = kk => {
          this.key = kk, this.shownCheckedAt = -1 / 0, kk || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(kk, Rk, jk) {
        this.refreshShown();
        const rk = this.shown && Rk && !jk ? this.lE(kk, Rk) : null;
        this.setPicked(rk), null !== rk && this.drawRing(rk)
      }
      press() {
        const kk = performance.now();
        null === this.picked || kk - this.lastSentAt < 300 || (this.lastSentAt = kk, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const kk = performance.now();
        if (kk - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = kk;
          const Rk = this.key;
          this.setShown(null !== Rk && null !== Rk.offsetParent && "visible" === getComputedStyle(Rk).visibility)
        }
      }
      setShown(kk) {
        kk !== this.shown && (this.shown = kk, document.body.classList.toggle("SecretSantaGiveKeyOn", kk))
      }
      lE(kk, Rk) {
        const {
          api: jk,
          drawn: rk,
          eye: Yk
        } = this;
        return Yk[0] = Rk[0], Yk[1] = Rk[1] + rR, Yk[2] = Rk[2], this.candidates.length = 0, jk.forEachEntity((Qk => {
            if (jk.isLocalPlayer(Qk) || !jk.isEntityInteractable(Qk) || !jk.isEntityDrawn(Qk) || !jk.readDrawnPosition(Qk, rk)) return;
            const wk = Math.hypot(rk[0] - Rk[0], rk[1] - Rk[1], rk[2] - Rk[2]);
            if (wk > 5 || RR(Yk, kk.cameraDirection, rk) > 90) return;
            const Tk = this.feet[this.candidates.length] ??= [0, 0, 0];
            Tk[0] = rk[0], Tk[1] = rk[1], Tk[2] = rk[2], this.candidates.push({
              id: Qk,
              feet: Tk,
              distance: wk
            })
          })),
          function(kk, Rk, jk, rk) {
            var Yk, Qk;
            let wk = null,
              Tk = 1 / 0;
            for (const ck of jk) {
              const jk = RR(kk, Rk, ck.feet);
              jk > 20 || (jk < Tk || jk === Tk && null !== wk && ck.distance < wk.distance) && rk(ck) && (wk = ck, Tk = jk)
            }
            return null !== (Yk = null === (Qk = wk) || void 0 === Qk ? void 0 : Qk.id) && void 0 !== Yk ? Yk : null
          }(kk.cameraPosition, kk.cameraDirection, this.candidates, (kk => this.canSee(Yk, kk.feet)))
      }
      canSee(kk, Rk) {
        const {
          api: jk
        } = this, rk = Rk[0] - kk[0], Yk = Rk[1] + 1.2 - kk[1], Qk = Rk[2] - kk[2], wk = Math.ceil(Math.hypot(rk, Yk, Qk) / .25);
        for (let Tk = 1; Tk < wk; Tk++) {
          const Rk = Tk / wk;
          if (jk.isSolidToPlayerBlockId(jk.getBlockId(Math.floor(kk[0] + rk * Rk), Math.floor(kk[1] + Yk * Rk), Math.floor(kk[2] + Qk * Rk)))) return !1
        }
        return !0
      }
      setPicked(kk) {
        var Rk, jk;
        kk !== this.picked && (this.picked = kk, null === (Rk = this.key) || void 0 === Rk || null === (jk = Rk.firstElementChild) || void 0 === jk || jk.classList.toggle("Lit", null !== kk), null === kk && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(kk) {
        const {
          anchor: Rk
        } = this;
        if (!this.api.readDrawnPosition(kk, Rk)) return;
        Rk[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const kk = [],
            Rk = [];
          for (let jk = 0; jk < 40; jk++) {
            const rk = jk / 40 * Math.PI * 2,
              [Yk, Qk] = [Math.cos(rk), Math.sin(rk)];
            kk.push(.48 * Yk, 0, .48 * Qk, .66 * Yk, 0, .66 * Qk);
            const [wk, Tk] = [2 * jk, 2 * jk + 1], [ck, yk] = [(jk + 1) % 40 * 2, (jk + 1) % 40 * 2 + 1];
            Rk.push(wk, Tk, yk, wk, yk, ck, wk, yk, Tk, wk, ck, yk)
          }
          return {
            positions: kk,
            indices: Rk
          }
        }(), {
          rgb: jR,
          alpha: .9
        }, Rk));
        const jk = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = jk, this.ringScale[2] = jk, this.api.setGameMesh(this.ring, {
          anchor: Rk,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var QR = jk(42236),
      wR = jk(42278),
      TR = jk(1445),
      cR = jk(1606),
      yR = jk(42260);
    const UR = (0, Yk.memo)((function(kk) {
      let {
        controller: Rk,
        naughtyEndsAt: jk
      } = kk;
      return (0, sk.jsxs)("div", {
        ref: Rk.bindRing,
        className: "SecretSantaRing",
        children: [(0, sk.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, sk.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, sk.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: bk,
              strokeDashoffset: bk
            }
          })]
        }), jk > 0 && (0, sk.jsx)(AR, {
          endsAt: jk
        })]
      })
    }));

    function AR(kk) {
      let {
        endsAt: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)(), rk = (0, yR.h)(Rk);
      return rk <= 0 ? null : (0, sk.jsxs)(cR.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, sk.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, sk.jsx)(hk.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", jk("secretSantaHud:naughty")]
        }), (0, sk.jsx)("span", {
          children: jk("secretSantaHud:naughtyWait", {
            seconds: rk
          })
        })]
      })
    }
    const CR = "user-magnifying-glass",
      ER = "eyes",
      GR = "tree-christmas",
      LR = {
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

    function DR(kk) {
      return kk && LR[kk] || "snowflake"
    }
    const bR = "SecretSantaDistrictBanner",
      BR = {
        animationDuration: "2200ms"
      },
      IR = (0, Yk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        const {
          t: jk
        } = (0, Ak.D)(), rk = (0, Ek.h)(lk, Rk.district.getBanner()), [Qk, wk] = (0, Yk.useState)(null), ck = function(kk) {
          const [Rk, jk] = (0, Yk.useState)(-1);
          return (0, Yk.useEffect)((() => {
            if (!kk) return;
            const {
              seq: Rk,
              element: rk
            } = kk, Yk = () => {
              const kk = null === rk.nextElementSibling;
              return kk && jk(Rk), kk
            };
            if (Yk() || !rk.parentElement) return;
            const Qk = new MutationObserver((() => {
              Yk() && Qk.disconnect()
            }));
            return Qk.observe(rk.parentElement, {
              childList: !0
            }), () => {
              Qk.disconnect()
            }
          }), [kk]), Rk
        }(Qk);
        return rk && rk.seq !== ck ? (0, sk.jsxs)(cR.b, {
          level: 3,
          surface: "hud",
          className: Tk()(bR, `District-${rk.key}`),
          style: BR,
          onAnimationEnd: kk => {
            kk.target === kk.currentTarget && wk({
              seq: rk.seq,
              element: kk.currentTarget
            })
          },
          children: [(0, sk.jsx)(cR.b, {
            as: "span",
            level: 2,
            className: "SecretSantaDistrictBannerIcon",
            children: (0, sk.jsx)(hk.e, {
              name: DR(rk.key)
            })
          }), jk(`secretSantaHud:district_${rk.key}`)]
        }, rk.seq) : null
      }));
    var dR = jk(2663),
      lR = jk(1591);
    const SR = "\x01",
      qR = "\x02";

    function nR(kk) {
      let {
        scarf: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return (0, sk.jsxs)("span", {
        className: Tk()("SecretSantaScarf", `Scarf-${Rk}`, jk),
        children: [(0, sk.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), rk(`secretSantaHud:scarfName_${Rk}`)]
      })
    }
    const KR = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function aR(kk) {
      let {
        hat: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return (0, sk.jsxs)("span", {
        className: Tk()("SecretSantaHat", `Hat-${Rk}`, jk),
        children: [(0, sk.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: KR[Rk],
          alt: "",
          draggable: !1
        }), rk(`secretSantaHud:hatName_${Rk}`)]
      })
    }

    function pR(kk) {
      let {
        district: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return (0, sk.jsxs)("span", {
        className: Tk()("SecretSantaDistrictName", void 0 !== Rk && `District-${Rk}`, jk),
        children: [(0, sk.jsx)(hk.e, {
          name: DR(Rk)
        }), " ", void 0 !== Rk ? rk(`secretSantaHud:district_${Rk}`) : "?"]
      })
    }

    function zR(kk) {
      let {
        scarf: Rk,
        hat: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return (0, sk.jsx)(sk.Fragment, {
        children: FR(rk("secretSantaHud:lookName", {
          scarf: SR,
          hat: qR
        }), (0, sk.jsx)(nR, {
          scarf: Rk
        }), (0, sk.jsx)(aR, {
          hat: jk
        }))
      })
    }

    function FR(kk) {
      for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
      const Qk = [];
      return kk.split(SR).forEach(((kk, Rk) => {
        Rk > 0 && Qk.push(jk[0]), kk.split(qR).forEach(((kk, Rk) => {
          Rk > 0 && Qk.push(jk[1]), Qk.push(kk)
        }))
      })), Qk.map(((kk, Rk) => (0, sk.jsx)(Yk.Fragment, {
        children: kk
      }, Rk)))
    }
    const HR = {
        circle: {
          icon: CR,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: CR,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: GR,
          text: "secretSantaHud:targetLit"
        }
      },
      ZR = (0, Yk.memo)((function(kk) {
        var Rk, jk, rk;
        let {
          controller: Qk,
          market: wk,
          hint: ck,
          nextHintAt: yk,
          pulse: Uk,
          rush: Ck
        } = kk;
        const {
          t: Ek
        } = (0, Ak.D)(), Gk = (0, dR.i)("hiddenPlayerNames"), Lk = null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.santaHintState) && void 0 !== Rk ? Rk : "none", Dk = null !== (jk = null === ck || void 0 === ck ? void 0 : ck.santaHintTargetName) && void 0 !== jk ? jk : null, bk = null !== Dk && (0, sk.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, lR.e)(Dk, Gk)
        }), Bk = "hunting" === Lk && null !== ck, Ik = Bk && !0 === ck.santaHintTreeLit, dk = function(kk, Rk) {
          const [jk, rk] = (0, Yk.useState)(null);
          Rk && (null === jk || void 0 === jk ? void 0 : jk.contract) !== kk && rk({
            contract: kk,
            until: performance.now() + 1e4
          });
          const Qk = (null === jk || void 0 === jk ? void 0 : jk.contract) === kk ? jk.until : 0,
            wk = (0, yR.h)(Qk);
          0 !== Qk && 0 === wk && rk({
            contract: kk,
            until: 0
          });
          return Rk && wk > 0
        }(null !== (rk = null === ck || void 0 === ck ? void 0 : ck.santaHintContract) && void 0 !== rk ? rk : 0, Bk && ck.santaHintCircleR > 0 && !Ik && !Ck), lk = Bk && !0 === ck.santaHintCatchUp, Sk = nk(ck, wk);
        let qk, Kk = `${Lk}-${null!==Dk&&void 0!==Dk?Dk:""}`;
        if ("noGiftee" === Sk.kind) qk = Ek("secretSantaHud:finding");
        else if ("lost" === Sk.kind) qk = (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)(hk.e, {
            name: "snowflake",
            className: "SecretSantaLostLineIcon"
          }), " ", FR(Ek("secretSantaHud:lostLine", {
            name: SR
          }), bk)]
        });
        else if ("look" === Sk.kind) {
          var ak;
          Kk += `-scarf-${Sk.scarf}-${null!==(ak=Sk.hat)&&void 0!==ak?ak:""}`, qk = FR(Ek("secretSantaHud:lookingFor", {
            name: SR,
            clue: qR
          }), bk, (0, sk.jsx)(tR, {
            scarf: Sk.scarf,
            hat: Sk.hat
          }))
        } else {
          const kk = "district" === Sk.kind ? Sk.district : void 0;
          Kk += `-district-${null!==kk&&void 0!==kk?kk:"?"}`, qk = FR(Ek("secretSantaHud:findIn", {
            name: SR,
            district: qR
          }), bk, (0, sk.jsx)(pR, {
            district: kk,
            className: "SecretSantaClueChip"
          }))
        }
        const [pk, zk] = (0, Yk.useState)({
          key: Kk,
          pulse: Uk
        });
        pk.key !== Kk && zk({
          key: Kk,
          pulse: Uk
        });
        const Fk = pk.key === Kk && Uk !== pk.pulse;
        return (0, sk.jsxs)(cR.b, {
          level: 3,
          surface: "hud",
          className: Tk()("SecretSantaTarget", `State-${Lk}`),
          children: [qk, "hunting" === Lk && (0, sk.jsxs)(sk.Fragment, {
            children: [(0, sk.jsx)(oR, {
              controller: Qk,
              nextHintAt: yk,
              note: Ik ? "lit" : dk ? lk ? "catchUp" : "circle" : null
            }), Fk && (0, sk.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, Uk)]
          })]
        }, Kk)
      }));

    function oR(kk) {
      let {
        controller: Rk,
        nextHintAt: jk,
        note: rk
      } = kk;
      const {
        t: Qk
      } = (0, Ak.D)(), wk = (0, yR.h)(jk), [Tk, ck] = (0, Yk.useState)(null), [yk, Uk] = (0, Yk.useState)(null);
      (0, Yk.useLayoutEffect)((() => {
        if (!Tk) return;
        const kk = () => {
          const kk = Tk.offsetWidth,
            Rk = Tk.offsetHeight;
          Uk((jk => jk && jk.width === kk && jk.height === Rk ? jk : {
            width: kk,
            height: Rk
          }))
        };
        kk();
        const Rk = new ResizeObserver(kk);
        return Rk.observe(Tk), () => {
          Rk.disconnect()
        }
      }), [Tk]);
      return (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsx)("div", {
          ref: ck,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: yk && yk.width > 8 && yk.height > 8 && (0, sk.jsx)("svg", {
            viewBox: `0 0 ${yk.width} ${yk.height}`,
            children: (0, sk.jsx)("path", {
              ref: Rk.bindCountdown,
              d: `M${yk.width/2} 2H${yk.width-2}V${yk.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === rk ? (0, sk.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, sk.jsx)(hk.e, {
            name: "arrows-rotate"
          }), " ", Qk("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, wk)
          })]
        }) : (0, sk.jsx)(XR, {
          kind: rk
        }, rk)]
      })
    }

    function tR(kk) {
      let {
        scarf: Rk,
        hat: jk
      } = kk;
      return (0, sk.jsxs)(sk.Fragment, {
        children: [(0, sk.jsx)(nR, {
          scarf: Rk,
          className: "SecretSantaClueChip"
        }), null !== jk && (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, sk.jsx)(aR, {
            hat: jk,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function XR(kk) {
      let {
        kind: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)(), {
        icon: rk,
        text: Yk
      } = HR[Rk];
      return (0, sk.jsxs)("div", {
        className: Tk()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Rk}`),
        children: [(0, sk.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, sk.jsx)(hk.e, {
            name: rk
          })
        }), " ", jk(Yk)]
      })
    }
    const xR = "SecretSantaTip",
      JR = (0, Yk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        const {
          t: jk
        } = (0, Ak.D)(), rk = (0, Ek.h)(zk, Rk.tips.getShown());
        return rk ? (0, sk.jsxs)(cR.b, {
          level: 3,
          surface: "panel",
          className: Tk()(xR, {
            Naughty: "naughty" === rk.tip
          }),
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, sk.jsx)(cR.b, {
            as: "span",
            level: 2,
            className: "SecretSantaTipIcon",
            children: (0, sk.jsx)(hk.e, {
              name: Kk[rk.tip]
            })
          }), (0, sk.jsx)("span", {
            className: "SecretSantaTipText",
            children: "naughty" === rk.tip ? (0, sk.jsxs)(sk.Fragment, {
              children: [(0, sk.jsx)("span", {
                className: "SecretSantaTipTitle",
                children: jk("secretSantaHud:naughty")
              }), (0, sk.jsx)("span", {
                className: "SecretSantaTipLine",
                children: (0, sk.jsx)(NR, {
                  clue: rk.clue
                })
              }), (0, sk.jsx)("span", {
                className: "SecretSantaTipRule",
                children: jk("secretSantaHud:naughtyRule")
              })]
            }) : (0, sk.jsxs)(sk.Fragment, {
              children: [(0, sk.jsxs)("span", {
                className: "SecretSantaTipTitle",
                children: [(0, sk.jsx)(hk.e, {
                  name: "lightbulb"
                }), " ", jk("secretSantaHud:tipTitle")]
              }), (0, sk.jsx)("span", {
                className: "SecretSantaTipLine",
                children: jk(`secretSantaHud:tip_${rk.tip}`)
              })]
            })
          })]
        }, rk.id) : null
      }));

    function NR(kk) {
      let {
        clue: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)();
      switch (Rk.kind) {
        case "look":
          return (0, sk.jsx)(sk.Fragment, {
            children: FR(jk("secretSantaHud:naughtyLook", {
              clue: SR
            }), null === Rk.hat ? (0, sk.jsx)(nR, {
              scarf: Rk.scarf
            }) : (0, sk.jsx)(zR, {
              scarf: Rk.scarf,
              hat: Rk.hat
            }))
          });
        case "district":
          return (0, sk.jsx)(sk.Fragment, {
            children: FR(jk("secretSantaHud:naughtyDistrict", {
              district: SR
            }), (0, sk.jsx)(pR, {
              district: Rk.district
            }))
          });
        case "hunting":
          return (0, sk.jsx)(sk.Fragment, {
            children: jk("secretSantaHud:naughtyHunting")
          });
        case "lost":
          return (0, sk.jsx)(sk.Fragment, {
            children: jk("secretSantaHud:naughtyLost")
          });
        case "noGiftee":
          return (0, sk.jsx)(sk.Fragment, {
            children: jk("secretSantaHud:naughtyNoGiftee")
          });
        default:
          return Rk
      }
    }
    var vR = jk(2575);
    const fR = "SecretSantaNextStep",
      iR = (0, Yk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        const {
          status: jk,
          hint: rk,
          market: Yk,
          bells: Qk
        } = (0, Ek.h)(Xk, Rk.getView()), wk = function(kk, Rk, jk, rk) {
          if (!0 !== (null === kk || void 0 === kk ? void 0 : kk.santaStatusFirstMatch)) return null;
          if (0 !== rk) return {
            kind: "santaClose"
          };
          if ("lost" === (null === Rk || void 0 === Rk ? void 0 : Rk.santaHintState)) return {
            kind: "lost"
          };
          if (!Rk || "hunting" !== Rk.santaHintState || null === Rk.santaHintTargetName) return {
            kind: "blend"
          };
          if (null !== Rk.santaHintScarf) return {
            kind: "look",
            scarf: Rk.santaHintScarf
          };
          const Yk = null === jk || void 0 === jk ? void 0 : jk.santaMarketDistricts[Rk.santaHintDistrict];
          return Yk ? {
            kind: "district",
            district: Yk
          } : {
            kind: "blend"
          }
        }(jk, rk, Yk, Qk);
        return wk ? (0, sk.jsxs)(cR.b, {
          level: 3,
          surface: "hud",
          className: Tk()(fR, {
            Danger: "santaClose" === wk.kind
          }),
          children: [(0, sk.jsx)(hk.e, {
            name: "santaClose" === wk.kind ? "bells" : "arrow-right",
            className: "SecretSantaNextStepIcon",
            "aria-hidden": "true"
          }), (0, sk.jsx)("span", {
            className: "SecretSantaNextStepText",
            children: (0, sk.jsx)(VR, {
              step: wk
            })
          })]
        }) : null
      }));

    function VR(kk) {
      let {
        step: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)(), {
        isTouchScreen: rk
      } = (0, ck.p)(["isTouchScreen"]), Yk = (0, yk.z)();
      switch (Rk.kind) {
        case "santaClose":
          return (0, sk.jsx)(sk.Fragment, {
            children: jk("secretSantaHud:stepSantaClose", {
              points: 100
            })
          });
        case "lost":
          return (0, sk.jsx)(sk.Fragment, {
            children: jk("secretSantaHud:stepLost")
          });
        case "district":
          return (0, sk.jsx)(sk.Fragment, {
            children: FR(jk("secretSantaHud:stepDistrict", {
              district: SR
            }), (0, sk.jsxs)("span", {
              className: Tk()("SecretSantaDistrictName", `District-${Rk.district}`),
              children: [(0, sk.jsx)(hk.e, {
                name: DR(Rk.district)
              }), " ", jk(`secretSantaHud:district_${Rk.district}`)]
            }))
          });
        case "look":
          return rk && !Yk ? (0, sk.jsx)(sk.Fragment, {
            children: FR(jk("secretSantaHud:stepLookTouch", {
              clue: SR,
              give: jk("secretSantaHud:giveKey")
            }), (0, sk.jsx)(nR, {
              scarf: Rk.scarf
            }))
          }) : (0, sk.jsx)(sk.Fragment, {
            children: FR(jk("secretSantaHud:stepLookKey", {
              clue: SR,
              key: qR
            }), (0, sk.jsx)(nR, {
              scarf: Rk.scarf
            }), (0, sk.jsx)(vR.e, {
              noaAction: "alt-fire",
              className: "SecretSantaNextStepKey"
            }))
          });
        case "blend":
          return (0, sk.jsx)(sk.Fragment, {
            children: jk("secretSantaHud:stepBlend")
          });
        default:
          return Rk
      }
    }
    const sR = "SecretSantaRushBanner",
      uR = {
        animationDuration: "4500ms"
      },
      PR = (0, Yk.memo)((function(kk) {
        let {
          shownAt: Rk
        } = kk;
        const {
          t: jk
        } = (0, Ak.D)(), rk = (0, yR.h)(0 === Rk ? 0 : Rk + 4500);
        return 0 === Rk || 0 === rk ? null : (0, sk.jsxs)(cR.b, {
          level: 3,
          className: sR,
          style: uR,
          children: [(0, sk.jsx)(cR.b, {
            as: "span",
            level: 2,
            className: "SecretSantaRushIcon",
            children: (0, sk.jsx)(hk.e, {
              name: "bells"
            })
          }), (0, sk.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, sk.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: jk("secretSantaHud:rushTitle")
            }), (0, sk.jsx)("span", {
              className: "SecretSantaRushLine",
              children: jk("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function mR(kk) {
      let {
        litAt: Rk,
        hunters: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)(), Yk = (0, yR.h)(Rk);
      return (0, sk.jsxs)("span", {
        className: Tk()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Yk <= 0
        }),
        children: [(0, sk.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, sk.jsx)(hk.e, {
            name: GR
          })
        }), " ", Yk > 0 ? rk("secretSantaHud:treeLightsOn", {
          seconds: Yk
        }) : rk(jk > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function hR(kk) {
      let {
        on: Rk
      } = kk;
      return (0, sk.jsx)("span", {
        className: Tk()("SecretSantaTreeLightString", {
          On: Rk
        }),
        "aria-hidden": "true"
      })
    }
    const gR = (0, Yk.memo)((function(kk) {
      var Rk, jk;
      let {
        controller: Yk,
        market: Qk,
        hint: wk,
        pulse: ck,
        treeLightsOn: yk,
        santaDistricts: Uk
      } = kk;
      const {
        t: Ck
      } = (0, Ak.D)(), Ek = null !== (Rk = null === wk || void 0 === wk ? void 0 : wk.santaHintState) && void 0 !== Rk ? Rk : "none", Gk = "hunting" === Ek && wk ? wk.santaHintDistrict : -1, Lk = null !== (jk = null === Qk || void 0 === Qk ? void 0 : Qk.santaMarketDistricts) && void 0 !== jk ? jk : rk, Dk = "hunting" === Ek && Qk && wk ? function(kk, Rk) {
        const {
          santaHintCircleX: jk,
          santaHintCircleZ: rk,
          santaHintCircleR: Yk,
          santaHintContract: Qk
        } = Rk;
        if (null === jk || null === rk || Yk <= 0) return null;
        const [wk, Tk] = Bk(kk, jk, rk), ck = 200 * Yk / kk.santaMarketSize, yk = WR(wk), Uk = Math.sqrt(Math.max(0, (ck / 2) ** 2 - (yk - wk) ** 2)), Ak = WR(Tk - Uk >= 9 ? Tk - Uk : Tk + Uk);
        return {
          left: wk,
          top: Tk,
          size: ck,
          contract: Qk,
          badgeLeft: yk,
          badgeTop: Ak
        }
      }(Qk, wk) : null;
      return (0, sk.jsxs)(cR.b, {
        level: 3,
        ref: Yk.bindMap,
        className: Tk()("SecretSantaMinimap", `State-${Ek}`, {
          WithCircle: null !== Dk
        }),
        children: [(0, sk.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, sk.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: Lk.map(((kk, Rk) => (0, sk.jsxs)("div", {
            className: Tk()("SecretSantaDistrict", `District-${kk}`, {
              Target: Rk === Gk
            }),
            "data-district": Rk,
            children: [(0, sk.jsx)(cR.b, {
              as: "span",
              level: 2,
              className: "SecretSantaDistrictIcon",
              children: (0, sk.jsx)(hk.e, {
                name: DR(kk)
              })
            }), (0, sk.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: Ck(`secretSantaHud:district_${kk}`)
            }), "greatTree" === kk && (0, sk.jsx)(hR, {
              on: yk
            })]
          }, kk)))
        }), Gk >= 0 && (0, sk.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: eR(Gk),
          children: [(0, sk.jsx)("div", {
            ref: Yk.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, sk.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, ck)]
        }), Uk.map((kk => (0, sk.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: eR(kk),
          "aria-label": Ck("secretSantaHud:santaArea"),
          children: (0, sk.jsx)(cR.b, {
            as: "span",
            level: 2,
            className: "SecretSantaSantaBadge",
            children: (0, sk.jsx)(hk.e, {
              name: ER
            })
          })
        }, kk))), Dk && (0, sk.jsxs)("div", {
          ref: Yk.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, sk.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Dk.left}%`,
              top: `${Dk.top}%`,
              width: `${Dk.size}%`,
              height: `${Dk.size}%`
            }
          }, Dk.contract), (0, sk.jsx)(cR.b, {
            as: "span",
            level: 2,
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Dk.badgeLeft}%`,
              top: `${Dk.badgeTop}%`
            },
            children: (0, sk.jsx)(hk.e, {
              name: CR
            })
          }, `badge-${Dk.contract}`)]
        }), (0, sk.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, sk.jsx)("div", {
            ref: Yk.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, sk.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, sk.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, sk.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, sk.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === Ek && (0, sk.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, sk.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, sk.jsx)(hk.e, {
              name: "snowflake"
            })
          }), (0, sk.jsx)("span", {
            className: "SmallTextBold",
            children: Ck("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function eR(kk) {
      const [Rk, jk] = Ik(kk);
      return {
        left: `${Rk}%`,
        top: `${jk}%`
      }
    }

    function WR(kk) {
      return Math.min(91, Math.max(9, kk))
    }

    function OR(kk) {
      let {
        bells: Rk
      } = kk;
      return (0, sk.jsx)("div", {
        className: Tk()("SecretSantaFrost", `Bells-${Rk}`),
        "aria-hidden": "true",
        children: (0, sk.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function MR(kk) {
      let {
        bells: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)();
      return (0, sk.jsxs)("span", {
        className: Tk()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Rk}`),
        children: [(0, sk.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, sk.jsx)(hk.e, {
            name: "bell"
          })
        }), " ", jk(2 === Rk ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const kj = [],
      Rj = [bR, sR, xR, fR];

    function jj(kk) {
      var Rk, jk;
      let {
        controller: rk
      } = kk;
      const Yk = (0, Ek.h)(Xk, rk.getView());
      return (0, sk.jsxs)(sk.Fragment, {
        children: [Yk.shown && (0, sk.jsx)(OR, {
          bells: Yk.bells
        }), (0, sk.jsx)("div", {
          ref: rk.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, sk.jsx)(UR, {
          controller: rk,
          naughtyEndsAt: Yk.naughtyEndsAt
        }), Yk.shown && (0, sk.jsxs)(sk.Fragment, {
          children: [(0, sk.jsx)(cj, {
            controller: rk,
            status: Yk.status,
            endsAt: Yk.endsAt,
            bells: Yk.bells,
            treeLitAt: Yk.treeLitAt,
            rush: Yk.rush,
            rushBannerAt: Yk.rushBannerAt
          }), (0, sk.jsx)(rj, {
            controller: rk,
            market: Yk.market,
            hint: Yk.hint,
            pulse: Yk.pulse,
            treeLightsOn: 0 !== Yk.treeLitAt,
            rush: Yk.rush,
            santaDistricts: null !== (Rk = null === (jk = Yk.status) || void 0 === jk ? void 0 : jk.santaStatusSantaDistricts) && void 0 !== Rk ? Rk : kj
          }), (0, sk.jsx)(QR.f, {
            children: (0, sk.jsx)(ZR, {
              controller: rk,
              market: Yk.market,
              hint: Yk.hint,
              nextHintAt: Yk.nextHintAt,
              pulse: Yk.pulse,
              rush: Yk.rush
            })
          })]
        })]
      })
    }

    function rj(kk) {
      let {
        controller: Rk,
        market: jk,
        hint: rk,
        pulse: Qk,
        treeLightsOn: wk,
        rush: ck,
        santaDistricts: yk
      } = kk;
      const {
        t: Uk
      } = (0, Ak.D)(), [Ck, Ek] = (0, Yk.useState)(null);
      (0, ek.s)(Ck, Yj);
      const Gk = ck ? yk : kj;
      return (0, sk.jsx)("div", {
        ref: Ek,
        className: Tk()("SecretSantaMapPanel", {
          WithLegendRoom: ck
        }),
        children: (0, sk.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, sk.jsx)(gR, {
            controller: Rk,
            market: jk,
            hint: rk,
            pulse: Qk,
            treeLightsOn: wk,
            santaDistricts: Gk
          }), ck && (0, sk.jsxs)(cR.b, {
            level: 3,
            surface: "hud",
            className: Tk()("SecretSantaMapLegend", {
              Empty: 0 === Gk.length
            }),
            children: [(0, sk.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, sk.jsx)(hk.e, {
                name: ER
              })
            }), (0, sk.jsx)("span", {
              children: Uk("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Yj(kk) {
      const Rk = () => {
        const Rk = kk.getBoundingClientRect();
        let jk = 0;
        for (const kk of Tj()) kk.left < Rk.right && kk.right > Rk.left && (jk = Math.max(jk, kk.bottom));
        const rk = (0, ek.m)(Rk.left, Rk.right, jk);
        Qj(kk, "--ss-map-top", jk + 6), Qj(kk, "--ss-map-bottom", null === rk ? null : (0, ek.i)(kk) - rk + 6)
      };
      Rk();
      const jk = wj(Rk);
      return {
        layout: Rk,
        clear: () => {
          jk(), kk.style.removeProperty("--ss-map-top"), kk.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Qj(kk, Rk, jk) {
      const rk = null === jk ? "" : `${Math.ceil(jk)}px`;
      kk.style.getPropertyValue(Rk) !== rk && kk.style.setProperty(Rk, rk)
    }

    function wj(kk) {
      const Rk = document.querySelector(`.${wR.n}`),
        jk = new ResizeObserver(kk);
      for (const Qk of [document.querySelector(`.${wR.l}`), Rk]) Qk && jk.observe(Qk);
      const rk = new MutationObserver(kk),
        Yk = null === Rk || void 0 === Rk ? void 0 : Rk.querySelector(".TopRightElementsRight");
      return Yk && rk.observe(Yk, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        jk.disconnect(), rk.disconnect()
      }
    }

    function Tj() {
      const kk = `.${wR.n}`,
        Rk = document.querySelectorAll(`.${wR.l}, ${kk} .TopRightIcon, ${kk} .CondensedSocialBarInner`);
      return Array.from(Rk, (kk => kk.getBoundingClientRect())).filter((kk => kk.width > 0 && kk.height > 0))
    }
    const cj = (0, Yk.memo)((function(kk) {
      let {
        controller: Rk,
        status: jk,
        endsAt: rk,
        bells: Qk,
        treeLitAt: wk,
        rush: Tk,
        rushBannerAt: ck
      } = kk;
      const {
        t: yk
      } = (0, Ak.D)(), [Uk, Ck] = (0, Yk.useState)(null);
      return function(kk) {
        (0, Yk.useLayoutEffect)((() => {
          if (!kk) return;
          const Rk = document.documentElement;
          let jk = 0,
            rk = window.innerWidth;
          const Yk = () => {
              kk.style.removeProperty("top");
              const rk = Tj(),
                Yk = Array.from(kk.children).filter((kk => kk instanceof HTMLElement && !Rj.some((Rk => kk.classList.contains(Rk))))),
                Qk = kk.getBoundingClientRect(),
                wk = kk => {
                  const Rk = Qk.left + kk.offsetLeft,
                    jk = Qk.top + kk.offsetTop;
                  return {
                    left: Rk,
                    right: Rk + kk.offsetWidth,
                    top: jk,
                    bottom: jk + kk.offsetHeight
                  }
                },
                Tk = Yk.map(wk);
              let ck = 0;
              for (let kk = 0; kk < rk.length; kk++) {
                let kk = ck;
                for (const Rk of Tk)
                  for (const jk of rk) {
                    Rk.left < jk.right + wR.k && Rk.right > jk.left - wR.k && Rk.top + ck < jk.bottom + 4 && Rk.bottom + ck > jk.top && (kk = Math.max(kk, Math.ceil(jk.bottom + 4 - Rk.top)))
                  }
                if (kk === ck) break;
                ck = kk
              }
              ck > 0 && (kk.style.top = `${kk.getBoundingClientRect().top+ck}px`);
              const yk = kk.querySelector(`:scope > .${fR}`),
                Uk = Math.max(0, ...[...Tk, ...yk ? [wk(yk)] : []].map((kk => kk.bottom - Qk.top)));
              (0, TR.q)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (jk = Math.max(jk, Math.ceil(kk.getBoundingClientRect().top + Uk)), Rk.style.setProperty("--ss-top-bar-bottom", `${jk}px`))
            },
            Qk = () => {
              window.innerWidth !== rk && (rk = window.innerWidth, jk = 0), Yk()
            };
          Yk();
          const wk = new ResizeObserver(Yk);
          wk.observe(kk);
          const Tk = wj(Yk),
            ck = new MutationObserver((kk => {
              kk.some((kk => {
                const Rk = kk.target instanceof Element ? kk.target : kk.target.parentElement;
                return !(null !== Rk && void 0 !== Rk && Rk.closest(".SecretSantaClock"))
              })) && Yk()
            }));
          ck.observe(kk, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const yk = new MutationObserver((kk => {
              kk.some((kk => kk.target instanceof Element && kk.target.classList.contains("Chat"))) && Yk()
            })),
            Uk = document.querySelector(".TopLeftElements");
          return Uk && yk.observe(Uk, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Qk), () => {
            wk.disconnect(), Tk(), ck.disconnect(), yk.disconnect(), window.removeEventListener("resize", Qk), Rk.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [kk])
      }(Uk), (0, sk.jsxs)("div", {
        ref: Ck,
        className: "SecretSantaTop",
        children: [(0, sk.jsxs)(cR.b, {
          level: 3,
          surface: "hud",
          className: "SecretSantaTopBar",
          children: [(0, sk.jsx)(yj, {
            endsAt: rk,
            rush: Tk
          }), jk && (0, sk.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, sk.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, sk.jsx)(hk.e, {
                name: "star"
              }), " ", jk.santaStatusPoints]
            }, jk.santaStatusPoints), (0, sk.jsx)("span", {
              className: "SecretSantaRank",
              children: yk("secretSantaHud:rank", {
                rank: jk.santaStatusRank,
                players: jk.santaStatusPlayers
              })
            })]
          })]
        }), jk && (0, sk.jsx)(Uj, {
          status: jk,
          bells: Qk,
          treeLitAt: wk
        }), (0, sk.jsx)(iR, {
          controller: Rk
        }), (0, sk.jsx)(IR, {
          controller: Rk
        }), (0, sk.jsx)(PR, {
          shownAt: ck
        }), (0, sk.jsx)(JR, {
          controller: Rk
        })]
      })
    }));

    function yj(kk) {
      let {
        endsAt: Rk,
        rush: jk
      } = kk;
      const rk = (0, yR.h)(Rk);
      return 0 === Rk ? (0, sk.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, sk.jsxs)("span", {
        className: Tk()("SecretSantaClock", {
          Rush: jk,
          Urgent: rk <= 30
        }),
        children: [(0, sk.jsx)(hk.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, sk.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, yR.c)(rk)
        }, jk ? rk : void 0)]
      })
    }
    const Uj = (0, Yk.memo)((function(kk) {
      let {
        status: Rk,
        bells: jk,
        treeLitAt: rk
      } = kk;
      const {
        t: Yk
      } = (0, Ak.D)(), Qk = Math.min(2, Math.max(0, Rk.santaStatusHunters)), wk = Rk.santaStatusScarf, Tk = (0, sk.jsx)(zR, {
        scarf: wk,
        hat: Rk.santaStatusHat
      });
      let ck = (0, sk.jsx)("span", {
        children: FR(Yk("secretSantaHud:youWearLook", {
          look: SR
        }), Tk)
      });
      if (Rk.santaStatusKnown) {
        const kk = Rk.santaStatusHatKnown ? FR(Yk("secretSantaHud:spottedLook", {
          look: SR
        }), Tk) : FR(Yk("secretSantaHud:spottedScarf", {
          scarf: SR
        }), (0, sk.jsx)(nR, {
          scarf: wk
        }));
        ck = (0, sk.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, sk.jsx)(hk.e, {
            name: "eye"
          }), " ", kk]
        })
      }
      let yk = null;
      return 0 !== rk ? yk = (0, sk.jsx)(mR, {
        litAt: rk,
        hunters: Qk
      }) : 0 !== jk ? yk = (0, sk.jsx)(MR, {
        bells: jk
      }) : Qk > 0 && (yk = (0, sk.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, sk.jsx)(hk.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Yk(1 === Qk ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, sk.jsxs)(cR.b, {
        level: 3,
        surface: "hud",
        className: "SecretSantaYouTab",
        children: [yk, ck]
      }, Qk)
    }));
    var Aj = jk(3992);
    const Cj = [226, 36, 52],
      Ej = [246, 250, 255],
      Gj = [168, 214, 255],
      Lj = [24, 24, 28],
      Dj = [44, 44, 50],
      bj = [112, 112, 122],
      Bj = [255, 112, 36];

    function Ij(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [kk[0], kk[1], kk[2], jk],
        maxColor: [Rk[0], Rk[1], Rk[2], jk]
      }, {
        timeFraction: 1,
        minColor: [kk[0], kk[1], kk[2], 0],
        maxColor: [Rk[0], Rk[1], Rk[2], 0]
      }]
    }

    function dj(kk, Rk, jk) {
      let [rk, Yk, Qk] = kk;
      return {
        pos1: [rk - Rk, Yk, Qk - Rk],
        pos2: [rk + Rk, Yk + jk, Qk + Rk]
      }
    }

    function lj(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const jk = .45 * Rk;
      return [{
        texture: "square_particle",
        ...dj(kk, jk, 1.4 * Rk),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * Rk,
        maxSize: .34 * Rk,
        manualEmitCount: Math.round(26 * Rk),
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
        colorGradients: Ij(Dj, bj, .95),
        hideDist: 48,
        blendMode: Aj.g.Standard
      }, {
        texture: "square_particle",
        ...dj(kk, .6 * jk, 1.2 * Rk),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * Rk),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Lj[0], Lj[1], Lj[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Lj[0], Lj[1], Lj[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Aj.g.Standard
      }, {
        texture: "glint",
        ...dj(kk, .7 * jk, 1.2 * Rk),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * Rk),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ij(Bj, Cj),
        hideDist: 48,
        blendMode: Aj.g.Add
      }]
    }

    function Sj(kk, Rk) {
      return {
        texture: "glint",
        ...dj(kk, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: Rk,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: Ij(Ej, Gj),
        hideDist: 16,
        blendMode: Aj.g.Add
      }
    }
    var qj = jk(117);
    const nj = "harp_pling",
      Kj = "cloth1",
      aj = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      pj = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      zj = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      Fj = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Hj = "keysJingle",
      Zj = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      oj = [.6, 1.35],
      tj = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Xj(kk, Rk) {
      return 1 === Rk ? kk : {
        ...kk,
        manualEmitCount: Math.max(1, Math.round(kk.manualEmitCount * Rk))
      }
    }
    class xj {
      constructor(kk, Rk) {
        this.api = kk, this.localPlayerId = Rk, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, qj.isMobile)() ? .6 : 1, kk.preloadSounds([nj, Hj, Kj])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(kk) {
        const Rk = this.hint;
        this.hint = kk, "none" !== kk.santaHintState && (Rk && Rk.santaHintContract === kk.santaHintContract ? null === Rk.santaHintScarf && null !== kk.santaHintScarf ? this.play(pj) : null === Rk.santaHintHat && null !== kk.santaHintHat && this.play(zj) : this.play(aj))
      }
      receiveStatus(kk) {
        (kk.santaStatusKnown && !this.spotted || kk.santaStatusHatKnown && !this.hatSpotted) && this.play(Fj), this.spotted = kk.santaStatusKnown, this.hatSpotted = kk.santaStatusHatKnown;
        const Rk = !0 === kk.santaStatusRush;
        if (Rk !== this.rush) {
          if (this.rush = Rk, Rk) {
            const [kk, Rk] = oj;
            this.api.playSound(this.localPlayerId, Hj, kk, Rk), this.play(tj)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, Kj, .5, 1.2)
      }
      setBells(kk) {
        this.bells = kk;
        const Rk = Zj[kk],
          [jk, rk] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((kk, Yk) => {
          var Qk;
          const [wk, Tk] = null !== (Qk = Rk[Yk]) && void 0 !== Qk ? Qk : [0, 1], ck = Math.min(1, wk * jk), yk = Tk * rk;
          var Uk;
          (0 === ck && kk.target > 0 && kk.sound && this.stopLater(kk), kk.target = ck, ck > 0 && yk !== kk.rate) && (kk.rate = yk, null === (Uk = kk.sound) || void 0 === Uk || Uk.rate(yk))
        }))
      }
      receiveFx(kk) {
        let {
          santaFxKind: Rk,
          santaFxAt: jk
        } = kk;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === Rk) jk && this.burst(lj(jk));
          else if ("toTunnel" === Rk) this.later(300, (() => {
          const [kk, Rk, jk] = this.ahead();
          this.burst([Sj([kk, Rk - 1, jk], 36)])
        }));
        else {
          const [kk, Rk, jk] = this.ahead();
          this.burst(lj([kk, Rk - .6, jk], .8))
        }
      }
      frame(kk) {
        const {
          cameraPosition: Rk,
          cameraDirection: jk
        } = kk;
        this.camera[0] = Rk[0], this.camera[1] = Rk[1], this.camera[2] = Rk[2], this.look[0] = jk[0], this.look[1] = jk[1], this.look[2] = jk[2];
        const rk = performance.now(),
          Yk = Math.min(.1, (rk - (this.lastFrameAt || rk)) / 1e3);
        this.lastFrameAt = rk;
        for (const wk of this.layers) {
          if (0 === wk.volume && 0 === wk.target && !wk.sound) continue;
          wk.target > 0 && !wk.sound && (wk.sound = this.api.playSound(this.localPlayerId, Hj, 0, wk.rate, void 0, !0));
          const kk = (wk.target > wk.volume ? 3 : 1.2) * Yk;
          var Qk;
          if (wk.volume = wk.target > wk.volume ? Math.min(wk.target, wk.volume + kk) : Math.max(wk.target, wk.volume - kk), wk.volume <= 0 && 0 === wk.target) this.silence(wk);
          else null === (Qk = wk.sound) || void 0 === Qk || Qk.setRelativeVolume(wk.volume)
        }
      }
      dispose() {
        for (const kk of this.timers) window.clearTimeout(kk);
        this.timers.clear();
        for (const kk of this.layers) kk.target = 0, this.silence(kk)
      }
      silence(kk) {
        var Rk;
        null === (Rk = kk.sound) || void 0 === Rk || Rk.stop(), kk.sound = null, kk.volume = 0
      }
      stopLater(kk) {
        const Rk = kk.sound,
          jk = window.setTimeout((() => {
            this.timers.delete(jk), kk.sound === Rk && 0 === kk.target && this.silence(kk)
          }), kk.volume / 1.2 * 1e3 + 150);
        this.timers.add(jk)
      }
      ahead() {
        const [kk, Rk, jk] = this.camera, [rk, Yk, Qk] = this.look;
        return [kk + 1.8 * rk, Rk + 1.8 * Yk - .35, jk + 1.8 * Qk]
      }
      later(kk, Rk) {
        const jk = window.setTimeout((() => {
          this.timers.delete(jk), Rk()
        }), kk);
        this.timers.add(jk)
      }
      play(kk) {
        for (const [Rk, jk, rk] of kk) 0 === Rk ? this.api.playSound(this.localPlayerId, nj, jk, rk) : this.later(Rk, (() => {
          this.api.playSound(this.localPlayerId, nj, jk, rk)
        }))
      }
      burst(kk) {
        for (const Rk of kk) this.api.playParticleEffect(Xj(Rk, this.particleShare))
      }
    }
    class Jj {
      constructor(kk) {
        this.api = kk, this.wait = null
      }
      xA(kk) {
        const Rk = performance.now();
        this.wait = {
          min: kk.santaFlyoverMin,
          max: kk.santaFlyoverMax,
          start: kk.santaFlyoverStart,
          until: Rk + kk.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: Rk
        }
      }
      frame(kk) {
        const Rk = this.wait;
        if (!Rk) return;
        const jk = performance.now(),
          rk = jk - Rk.lastFrameAt;
        Rk.lastFrameAt = jk, jk > Rk.until ? this.wait = null : null !== Rk.loadedAt ? (Rk.settledFrames = rk <= 60 ? Rk.settledFrames + 1 : 0, Rk.settledFrames >= 6 && jk - Rk.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : kk && this.isLoaded(Rk, kk) && (Rk.loadedAt = jk)
      }
      isLoaded(kk, Rk) {
        let {
          min: jk,
          max: rk,
          start: Yk
        } = kk;
        if (Rk[0] < jk[0] || Rk[0] > rk[0] || Rk[2] < jk[2] || Rk[2] > rk[2]) return !1;
        const Qk = kR.e.zA,
          wk = kk => kk.map((kk => Math.floor(kk / Qk))),
          Tk = [wk(Rk), wk(Yk)],
          [ck, yk] = [wk(jk), wk(rk)];
        for (let Uk = ck[0]; Uk <= yk[0]; Uk++)
          for (let kk = ck[1]; kk <= yk[1]; kk++)
            for (let Rk = ck[2]; Rk <= yk[2]; Rk++) {
              if (Tk.some((jk => {
                  let [rk, Yk, Qk] = jk;
                  return (Uk - rk) ** 2 + (kk - Yk) ** 2 + (Rk - Qk) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(Uk * Qk, kk * Qk, Rk * Qk)) return !1
            }
        return !0
      }
    }
    var Nj = jk(1663);
    class vj {
      constructor(kk) {
        this.api = kk, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.lA()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.lA()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.lA()
      }
      resend() {
        this.sent = null, this.lA()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      lA() {
        var kk, Rk, jk;
        const rk = (0, Nj.jb)().gameRender(),
          Yk = null !== (kk = null === rk || void 0 === rk ? void 0 : rk.backing) && void 0 !== kk ? kk : null === rk || void 0 === rk ? void 0 : rk.canvas,
          Qk = null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.width) && void 0 !== Rk ? Rk : 0,
          wk = null !== (jk = null === Yk || void 0 === Yk ? void 0 : Yk.height) && void 0 !== jk ? jk : 0;
        if (Qk <= 0 || wk <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Tk = window.innerWidth / window.innerHeight,
          ck = function(kk, Rk) {
            const jk = Math.max(kk, Rk);
            return jk < 1400 ? Math.pow(1400 / jk, .45) : 1
          }(Qk, wk),
          yk = this.sent;
        if (yk && Math.abs(Tk / yk.aspect - 1) < .02 && Math.abs(ck / yk.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Tk,
          tagScale: ck
        };
        const Uk = {
          santaViewAspect: Tk,
          santaTagScale: ck
        };
        this.api.sendMessageToServer("secretSantaView", Uk)
      }
    }
    var fj = jk(66651),
      ij = jk(66657),
      Vj = jk(42088);
    const sj = [{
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
      uj = (0, Yk.memo)((function() {
        const {
          t: kk
        } = (0, Ak.D)();
        return (0, sk.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [sj.map((Rk => {
            let {
              icon: jk,
              title: rk,
              line: Yk,
              points: Qk
            } = Rk;
            return (0, sk.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, sk.jsx)(cR.b, {
                as: "span",
                level: 2,
                className: "SecretSantaIntroBadge",
                children: (0, sk.jsx)(hk.e, {
                  name: jk
                })
              }), (0, sk.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, sk.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: kk(rk)
                }), (0, sk.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: kk(Yk, {
                    points: Qk
                  })
                })]
              })]
            }, rk)
          })), (0, sk.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, sk.jsx)(hk.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, sk.jsx)("span", {
              children: kk("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Pj = "secretSantaIntroShown";
    class mj {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = kk => {
          this.element = kk, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(kk) {
        this.armedUntil = performance.now() + kk + 3e3
      }
      close() {
        const kk = performance.now();
        this.closable(kk) && this.fadeOut(kk, 1)
      }
      frame(kk) {
        const Rk = performance.now(),
          jk = this.snowAlpha(Rk);
        if ("off" === this.stage) {
          if (!(jk >= 1 && (!kk || Rk < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", Rk)
        }
        const rk = Math.min(1, (Rk - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (jk >= 1) return void this.draw(rk);
          if (!(Rk < this.armedUntil)) return jk > 0 ? void this.draw(rk * jk) : (this.setStage("off", Rk), void this.draw(0));
          this.armedUntil = 0, this.startIntro(Rk, rk)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(Rk)), this.snowCleared ||= jk <= 0, !(Rk >= this.introUntil || this.snowCleared && jk > 0)) return void this.draw(rk);
          this.fadeOut(Rk, this.drawn)
        }
        const Yk = this.outFrom * (1 - (Rk - this.stageAt) / 200);
        Yk <= 0 && this.setStage("off", Rk), this.draw(Math.max(0, Yk))
      }
      closable(kk) {
        return "intro" === this.stage && kk - this.stageAt >= 1e3
      }
      setStage(kk, Rk) {
        this.stage = kk, this.stageAt = Rk, this.drawClosable(!1)
      }
      startIntro(kk, Rk) {
        const jk = this.introCount();
        Uk.k.setItem(Pj, jk + 1), this.introUntil = kk + (jk < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", kk), this.stageAt = kk - 300 * Rk
      }
      fadeOut(kk, Rk) {
        this.outFrom = Math.max(0, Rk), this.setStage("out", kk)
      }
      introCount() {
        var kk;
        return null !== (kk = Uk.k.getItem(Pj)) && void 0 !== kk ? kk : 0
      }
      snowAlpha(kk) {
        var Rk, jk, rk, Yk;
        (null === (Rk = this.fade) || void 0 === Rk || !Rk.isConnected) && kk - this.fadeLookedAt >= 250 && (this.fadeLookedAt = kk, this.fade = document.querySelector(`[${Vj.c}]`));
        const Qk = null === (jk = this.fade) || void 0 === jk ? void 0 : jk.style;
        if (!Qk || "none" === Qk.display) return 0;
        const wk = null !== (rk = null === (Yk = Qk.backgroundColor.match(/\d+/g)) || void 0 === Yk ? void 0 : Yk.slice(0, 3).map(Number)) && void 0 !== rk ? rk : [];
        return 3 === wk.length && wk.every((kk => kk >= 200)) && Number(Qk.opacity) || 0
      }
      draw(kk) {
        const Rk = Math.round(100 * kk) / 100;
        this.element && Rk !== this.drawn && (this.drawn = Rk, this.element.style.opacity = String(Rk), this.element.style.display = Rk > 0 ? "flex" : "none")
      }
      drawClosable(kk) {
        this.element && kk !== this.drawnClosable && (this.drawnClosable = kk, this.element.classList.toggle("Closable", kk))
      }
    }
    const hj = (0, Yk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        const {
          t: jk
        } = (0, Ak.D)(), {
          isTouchScreen: rk
        } = (0, ck.p)(["isTouchScreen"]), Qk = (0, yk.z)();
        return (0, Yk.useEffect)((() => {
          const kk = () => {
            Rk.close()
          };
          return window.addEventListener("pointerdown", kk, !0), () => {
            window.removeEventListener("pointerdown", kk, !0)
          }
        }), [Rk]), (0, sk.jsx)("div", {
          ref: Rk.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, sk.jsxs)(cR.b, {
            level: 3,
            surface: "panel",
            className: "SecretSantaSnowTitleCard",
            children: [(0, sk.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, sk.jsx)(hk.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), jk("secretSantaHud:titleName")]
            }), (0, sk.jsx)(uj, {}), !Qk && (0, sk.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, sk.jsx)(hk.e, {
                name: rk ? "hand-back-point-up" : "computer-mouse"
              }), jk(rk ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      gj = "SecretSantaMode";

    function ej(kk) {
      document.body.classList.toggle("SecretSantaPodium", kk)
    }
    const Wj = function(kk, Rk, jk, rk) {
      let {
        localPlayerId: wk
      } = rk;
      const Tk = new ik((() => {
          var kk;
          null === (kk = Ck) || void 0 === kk || kk.wrapStarted()
        })),
        ck = new mj,
        yk = [0, 0, 0];
      let Uk = null,
        Ak = null,
        Ck = null,
        Ek = null,
        Gk = null,
        Lk = null,
        Dk = null,
        bk = null;
      const Bk = kk => {
          Uk && null !== kk && kk !== wk && !bk && (bk = {
            target: kk,
            at: performance.now(),
            first: null
          })
        },
        Ik = (kk, Rk) => {
          bk = null, Tk.pressGift(kk.at, Rk)
        },
        dk = (kk, Rk, jk) => {
          const rk = [0, 0, 0];
          jk && kk.readDrawnPosition(Rk.target, rk) ? Rk.first ? Ik(Rk, function(kk, Rk, jk, rk) {
            const Yk = jk[0] - kk[0],
              Qk = jk[1] - kk[1],
              wk = jk[2] - kk[2],
              Tk = Math.hypot(Yk, Qk, wk);
            return 0 === Tk || rk <= 0 ? {
              distance: Tk,
              awaySpeed: 0
            } : {
              distance: Tk,
              awaySpeed: (Yk * (jk[0] - Rk[0]) + Qk * (jk[1] - Rk[1]) + wk * (jk[2] - Rk[2])) / Tk / rk
            }
          }(jk, Rk.first.pos, rk, (performance.now() - Rk.first.at) / 1e3)) : Rk.first = {
            pos: rk,
            at: performance.now()
          } : Ik(Rk, null)
        };
      return {
        onCreate: kk => {
          Uk = kk, document.body.classList.add(gj), Ck = new xj(kk, wk), Ek = new fj.d(kk, ij.f), Gk = new Jj(kk), Lk = new vj(kk);
          const Rk = new YR(kk, (Rk => {
            const jk = {
              santaGiveTarget: Rk
            };
            kk.sendMessageToServer("secretSantaGive", jk), Bk(Rk)
          }));
          Dk = Rk, Ak = (0, Qk.V)((0, Yk.createElement)(Yk.Fragment, null, (0, Yk.createElement)(jj, {
            controller: Tk
          }), (0, Yk.createElement)(Ok, {
            controller: Tk,
            aim: Rk
          }), (0, Yk.createElement)(Pk, {
            controller: Tk
          }), (0, Yk.createElement)(hj, {
            controller: ck
          })))
        },
        onClose: () => {
          var kk, Rk, jk, rk, Yk;
          document.body.classList.remove(gj), ej(!1), null === (kk = Ak) || void 0 === kk || kk(), Ak = null, Tk.dispose(), null === (Rk = Ck) || void 0 === Rk || Rk.dispose(), Ck = null, null === (jk = Ek) || void 0 === jk || jk.dispose(), Ek = null, Gk = null, null === (rk = Lk) || void 0 === rk || rk.dispose(), Lk = null, null === (Yk = Dk) || void 0 === Yk || Yk.dispose(), Dk = null, Uk = null
        },
        onPlayerAltAction: (kk, Rk, jk, rk, Yk, Qk) => {
          Bk(Qk)
        },
        onPlayerAttackEntity: (kk, Rk) => {
          Bk(Rk)
        },
        onAfterRender: (kk, Rk) => {
          var jk, rk, Yk, Qk, Ak;
          const Lk = null !== (jk = Uk) && void 0 !== jk && jk.readDrawnPosition(wk, yk) ? yk : null;
          bk && Uk && dk(Uk, bk, Lk), null === (rk = Dk) || void 0 === rk || rk.frame(Rk, Lk, Tk.getView().naughtyEndsAt > performance.now()), Tk.frame(Rk.cameraHeading, Lk), null === (Yk = Ck) || void 0 === Yk || Yk.frame(Rk), null === (Qk = Ek) || void 0 === Qk || Qk.onAfterRender(Rk.cameraPosition), null === (Ak = Gk) || void 0 === Ak || Ak.frame(Lk), ck.frame(Tk.getView().shown)
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          var jk;
          if ("secretSantaHint" === kk) Tk.receiveHint(Rk), null === (jk = Ck) || void 0 === jk || jk.receiveHint(Rk);
          else if ("secretSantaStatus" === kk) {
            var rk;
            Tk.receiveStatus(Rk), null === (rk = Ck) || void 0 === rk || rk.receiveStatus(Rk)
          } else if ("secretSantaWrap" === kk) {
            bk && Ik(bk, null);
            const {
              santaWrapMs: kk,
              santaWrapDone: jk
            } = Rk;
            Tk.receiveWrap(kk, jk)
          } else if ("secretSantaMarket" === kk) {
            var Yk;
            null === (Yk = Ck) || void 0 === Yk || Yk.reset(), Tk.receiveMarket(Rk)
          } else if ("secretSantaBells" === kk) {
            var Qk;
            const {
              santaBellsLevel: kk
            } = Rk;
            Tk.receiveBells(kk), null === (Qk = Ck) || void 0 === Qk || Qk.setBells(kk)
          } else if ("secretSantaFx" === kk) {
            var wk;
            const kk = Rk;
            "toTunnel" === kk.santaFxKind && Tk.snowBlink(), null === (wk = Ck) || void 0 === wk || wk.receiveFx(kk)
          } else if ("secretSantaTip" === kk) Tk.tips.xA(Rk.santaTipMoment);
          else if ("secretSantaFlyover" === kk) {
            var yk, Ak;
            if (null === (yk = Gk) || void 0 === yk || yk.xA(Rk), ck.receiveFlyover(Rk.santaFlyoverWaitMs), ck.isFirstMatches()) null === (Ak = Uk) || void 0 === Ak || Ak.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === kk) {
            const {
              santaPodiumShown: kk
            } = Rk;
            var Ek;
            if (ej(kk), !kk) null === (Ek = Lk) || void 0 === Ek || Ek.resend()
          }
        }
      }
    }
  },
  66774: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      g: () => Yk
    });
    var rk = jk(472);
    const Yk = (0, rk.Ib)([0, 0, -1]),
      Qk = [{
        name: "S",
        bearing: (0, rk.Ib)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, rk.Ib)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Yk
      }, {
        name: "W",
        bearing: (0, rk.Ib)([1, 0, 0])
      }]
  },
  66778: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      f: () => Qk
    });
    var rk = jk(66774);

    function Yk(kk, Rk, jk) {
      return [100 * (jk.mapMaxX - kk) / (jk.mapMaxX - jk.mapMinX), 100 * (Rk - jk.mapMinZ) / (jk.mapMaxZ - jk.mapMinZ)]
    }

    function Qk(kk, Rk, jk, Qk) {
      const [wk, Tk] = Yk(kk, Rk, Qk), ck = rk.g - jk;
      return {
        rotation: ck,
        transform: `rotate(${ck}rad) translate(-${wk}%, -${Tk}%)`
      }
    }
  },
  66154: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      h: () => Qk
    });
    const rk = 1 / .6,
      Yk = {
        kind: "smokePuff"
      };
    class Qk {
      constructor(kk, Rk, jk) {
        this.style = kk, this.capacity = Rk, this.half = jk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, Rk, jk) {
        var rk;
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (jk === this.lastFrame) return !1;
        if (this.lastFrame = jk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Qk = null !== (rk = this.particles) && void 0 !== rk ? rk : this.make(kk, Rk, jk);
        return Qk && (Qk.moveTo(Rk, this.half), Qk.emit(Yk)), !0
      }
      make(kk, Rk, jk) {
        if (jk - this.failedFrame < this.retryFrames && jk >= this.failedFrame) return null;
        const Qk = kk.createParticles(function(kk, Rk) {
          var jk;
          const [
            [Qk, wk, Tk],
            [ck, yk, Uk]
          ] = kk.colours, [Ak, Ck] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Ek = {
            minColor: [Qk, wk, Tk, Ak],
            maxColor: [ck, yk, Uk, Ck]
          }, Gk = [{
            timeFraction: 0,
            ...Ek
          }];
          return kk.hold && Gk.push({
            timeFraction: kk.hold,
            ...Ek
          }), Gk.push({
            timeFraction: 1,
            minColor: [Qk, wk, Tk, 0],
            maxColor: [ck, yk, Uk, 0]
          }), {
            texture: null !== (jk = kk.texture) && void 0 !== jk ? jk : kk.soft ? Yk : "square_particle",
            capacity: Rk,
            minLifeTime: kk.life[0] / rk,
            maxLifeTime: kk.life[1] / rk,
            minEmitPower: kk.power[0] * rk,
            maxEmitPower: kk.power[1] * rk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * rk * rk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: Gk,
            blendMode: kk.blendMode
          }
        }(this.style, this.capacity), {
          pos: Rk,
          half: this.half
        });
        return Qk.isLive() ? (this.retryFrames = 0, this.particles = Qk, Qk) : (Qk.dispose(), this.failedFrame = jk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66651: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(117);
    class Yk {
      constructor(kk, Rk) {
        this.api = kk, this.style = Rk, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, rk.isMobile)() ? Rk.touch : Rk.desktop;
        const {
          half: jk,
          low: Yk,
          high: Qk
        } = Rk.box;
        this.boxHalfExtents = [jk, (Qk - Yk) / 2, jk]
      }
      onAfterRender(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const jk = performance.now(),
          rk = 0 === this.lastMs ? 0 : Math.min(jk - this.lastMs, 250) / 1e3;
        this.lastMs = jk;
        const {
          half: Yk,
          low: Qk,
          high: wk
        } = this.style.box, Tk = Math.hypot(kk[0] - this.last[0], kk[1] - this.last[1], kk[2] - this.last[2]) > Yk;
        if (this.last[0] = kk[0], this.last[1] = kk[1], this.last[2] = kk[2], Tk && this.dispose(), (Tk || jk >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = jk + 250, this.roofed = this.hasRoof(kk)), !this.api.particlesEnabled()) return void this.dispose();
        const ck = this.tier.perS * Rk;
        if (this.roofed || ck <= 0) return void(this.budget = 0);
        const yk = this.at;
        let Uk;
        yk[0] = kk[0], yk[1] = kk[1] + (Qk + wk) / 2, yk[2] = kk[2], this.system ? (this.budget = Math.min(this.budget + ck * rk, ck / 4), Uk = Math.floor(this.budget), this.budget -= Uk) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: yk,
          half: this.boxHalfExtents
        }), Uk = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Uk > 0 && (this.system.moveTo(yk, this.boxHalfExtents), this.system.emit(Uk))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var kk;
        null === (kk = this.system) || void 0 === kk || kk.dispose(), this.system = null
      }
      hasRoof(kk) {
        let [Rk, jk, rk] = kk;
        const Yk = Math.floor(Rk),
          Qk = Math.floor(rk);
        let wk = 0;
        for (let Tk = Math.floor(jk) + 1; Tk <= Math.floor(jk) + this.style.box.high; Tk++)
          if (wk = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Yk, Tk, Qk)) ? wk + 1 : 0, wk >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66657: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      f: () => ck
    });
    var rk = jk(3992),
      Yk = jk(66154);

    function Qk(kk, Rk, jk, rk) {
      let [Yk, Qk, wk] = kk;
      return [{
        timeFraction: 0,
        minColor: [Yk, Qk, wk, 0]
      }, {
        timeFraction: jk,
        minColor: [Yk, Qk, wk, Rk]
      }, {
        timeFraction: rk,
        minColor: [Yk, Qk, wk, Rk]
      }, {
        timeFraction: 1,
        minColor: [Yk, Qk, wk, 0]
      }]
    }
    const wk = [8, 12],
      Tk = .3,
      ck = {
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
          minLifeTime: wk[0] / Yk.d,
          maxLifeTime: wk[1] / Yk.d,
          minEmitPower: 1.1 * Yk.d * .8,
          maxEmitPower: 1.1 * Yk.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Tk, -1, Tk],
          colorGradients: Qk([245, 250, 255], .9, .12, .85),
          blendMode: rk.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      yk = [.9, 1.2],
      Uk = [.04, .1],
      Ak = {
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
          minLifeTime: yk[0] / Yk.d,
          maxLifeTime: yk[1] / Yk.d,
          minEmitPower: 14 * Yk.d * .9,
          maxEmitPower: 14 * Yk.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Uk[0], -1, Uk[0]],
          dir2: [Uk[1], -1, Uk[1]],
          colorGradients: Qk([190, 210, 235], .6, .08, .9),
          blendMode: rk.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);