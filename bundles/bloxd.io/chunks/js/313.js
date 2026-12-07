export const id = 313;
export const ids = [313];
export const modules = {
  43475: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Gg
    });
    const Zx = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var Px = gx(74),
      Ux = gx(3903),
      bx = gx(1352),
      Fx = gx.n(bx),
      fx = gx(24),
      zx = gx(1715),
      kx = gx(47),
      sx = gx(1429),
      ax = gx(39974),
      wx = gx(1764),
      Nx = gx(32);
    var lx = gx(42192),
      Ix = gx(42184);
    const cx = 2 * Math.PI * 17;

    function vx(xx, px, gx) {
      const {
        santaMarketMinX: Zx,
        santaMarketMinZ: Px,
        santaMarketSize: Ux
      } = xx;
      return (0, Ix.e)(px, gx, {
        mapMinX: Zx,
        mapMaxX: Zx + Ux,
        mapMinZ: Px,
        mapMaxZ: Px + Ux
      })
    }

    function dx(xx) {
      const px = 100 / 3;
      return [xx % 3 * px, Math.floor(xx / 3) * px]
    }

    function Yx(xx, px, gx) {
      return function(xx, px, gx, Zx, Px) {
        const Ux = gx / 3,
          bx = xx => Math.min(2, Math.max(0, Math.floor(xx / Ux)));
        return 3 * bx(Px - px) + 2 - bx(Zx - xx)
      }(xx.santaMarketMinX, xx.santaMarketMinZ, xx.santaMarketSize, px, gx)
    }
    const qx = "secretSantaDistrictEntered",
      hx = "data-here";
    class nx {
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
      update(xx, px, gx, Zx, Px) {
        const Ux = performance.now(),
          bx = 100 / xx.santaMarketSize,
          Fx = 4 + .008 * Math.min(1e3, Ux - this.lastAt),
          fx = Math.hypot(px - this.lastLeft, gx - this.lastTop) > Fx * bx;
        this.lastLeft = px, this.lastTop = gx, this.lastAt = Ux;
        const zx = fx ? -1 : this.here,
          kx = function(xx, px, gx, Zx, Px) {
            if (xx >= 0) {
              const px = 100 / 3,
                [Ux, bx] = dx(xx);
              if (gx >= Ux - Px && gx <= Ux + px + Px && Zx >= bx - Px && Zx <= bx + px + Px) return xx
            }
            return px
          }(zx, Zx, px, gx, 1.5 * bx);
        if (kx !== this.here) {
          var sx, ax;
          this.here = kx;
          const px = xx.santaMarketDistricts[kx];
          zx >= 0 && Ux - (null !== (sx = this.bannerAt[kx]) && void 0 !== sx ? sx : -1 / 0) >= 8e3 ? (this.bannerAt[kx] = Ux, this.bannerSeq++, this.setBanner({
            key: px,
            seq: this.bannerSeq,
            at: Ux
          })) : (null === (ax = this.getBanner()) || void 0 === ax ? void 0 : ax.key) !== px && this.setBanner(null)
        }
        var wx, Nx;
        this.here !== this.drawnHere && (null === (wx = this.drawnCell) || void 0 === wx || wx.removeAttribute(hx), this.drawnCell = Px.querySelector(`[data-district="${this.here}"]`), null === (Nx = this.drawnCell) || void 0 === Nx || Nx.setAttribute(hx, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(xx) {
        null === xx && null === this.banner || (this.banner = xx, Nx.m.Ak(qx, xx))
      }
    }
    const ox = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      Lx = ["blend", "clues", "bells", "tree", "coal"],
      Tx = "secretSantaGiftedTipNext";
    const Cx = "secretSantaTipChanged";
    class Hx {
      constructor() {
        this.shown = null, this.count = 0, this.qg = null, this.hideTimer = null
      }
      Ls(xx) {
        this.clearTimers(), this.qg = setTimeout((() => {
          var px;
          this.qg = null;
          const {
            tip: gx,
            next: Zx
          } = function(xx, px) {
            if ("caught" === xx || "coaled" === xx) return {
              tip: xx,
              next: px
            };
            const gx = px % Lx.length;
            return {
              tip: Lx[gx],
              next: gx + 1
            }
          }(xx, null !== (px = kx.e.getItem(Tx)) && void 0 !== px ? px : 0);
          "gifted" === xx && kx.e.setItem(Tx, Zx), this.showNow(gx)
        }), 700)
      }
      show(xx) {
        this.clearTimers(), this.showNow(xx)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(xx) {
        this.set({
          tip: xx,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(xx) {
        xx !== this.shown && (this.shown = xx, Nx.m.Ak(Cx, xx))
      }
      clearTimers() {
        this.qg && (clearTimeout(this.qg), this.qg = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Bx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = xx, this.minSpanMs = px, this.element = null, this.animation = null
      }
      bind(xx, px, gx) {
        this.element = xx, this.run(px, gx)
      }
      run(xx) {
        var px;
        let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (px = this.animation) || void 0 === px || px.cancel(), this.animation = null, !this.element || null === xx) return;
        const Zx = Math.max(1, gx, this.minSpanMs),
          Px = Zx - gx,
          Ux = xx => Math.max(0, Math.min(1, xx / Zx));
        this.animation = this.element.animate([this.at(Ux(Math.max(0, xx) + Px)), this.at(Ux(Px))], {
          duration: Math.max(1, xx),
          fill: "forwards"
        })
      }
    }

    function ex() {
      return new Bx((xx => ({
        opacity: .5 + .5 * xx
      })), 5e3)
    }
    class Xx {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(xx, px, gx) {
        var Zx, Px;
        this.forgetOldRoundTrips(xx);
        const Ux = xx - this.lastPressAt;
        if (this.lastPressAt = xx, Ux < this.quietMs() || this.awaitingTimedOut(xx) || "idle" !== this.state || gx || xx < this.cooldownUntil || null === px) return 0;
        const bx = Math.max(0, px.awaySpeed) * ((null !== (Zx = this.averageRoundTrip) && void 0 !== Zx ? Zx : 300) / 1e3);
        return px.distance + bx > 5 ? 0 : (this.state = "predicted", this.predictedAt = xx, 500 + (null !== (Px = this.averageRoundTrip) && void 0 !== Px ? Px : 0))
      }
      Ls(xx, px, gx) {
        const Zx = px > 0 || !gx,
          Px = "predicted" === this.state;
        return gx && (this.cooldownUntil = xx + 1e3), Zx && Px ? this.learnRoundTrip(xx, xx - this.predictedAt) : Zx && this.awaitingTimedOut(xx) && (this.timedOutPressAt = null), px > 0 ? (this.state = "confirmed", Px ? null : {
          kind: "start",
          ms: px
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: gx
        })
      }
      expired(xx) {
        var px;
        return !("predicted" !== this.state || xx - this.predictedAt < 1200 + (null !== (px = this.averageRoundTrip) && void 0 !== px ? px : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(xx, xx - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var xx;
        const px = this.recentRoundTrips.reduce(((xx, px) => {
          let {
            ms: gx
          } = px;
          return Math.max(xx, gx)
        }), null !== (xx = this.averageRoundTrip) && void 0 !== xx ? xx : 0);
        return Math.max(300, px > 0 ? 1.5 * px + 300 : 1e3)
      }
      awaitingTimedOut(xx) {
        return null !== this.timedOutPressAt && xx - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(xx) {
        for (; this.recentRoundTrips.length > 0 && xx - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(xx, px) {
        const gx = Math.min(2e3, Math.max(0, px));
        this.averageRoundTrip = null === this.averageRoundTrip ? gx : this.averageRoundTrip + .3 * (gx - this.averageRoundTrip), this.recentRoundTrips.push({
          at: xx,
          ms: gx
        })
      }
    }
    const yx = "secretSantaHudChanged",
      Dx = "SecretSantaHudShown",
      Jx = "SecretSantaMatchOrFinish",
      Qx = "SecretSantaNaughtyLock",
      Kx = ["Wrapping", "Naughty", "Cancelled"],
      Wx = {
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
    class tx {
      constructor(xx) {
        this.onWrapStart = xx, this.view = Wx, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Bx((xx => ({
          strokeDashoffset: 1 - xx
        }))), this.targetGlow = ex(), this.circleFade = ex(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Xx, this.district = new nx, this.tips = new Hx, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = xx => {
          this.map = xx, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = xx => {
          this.arrow = xx, this.drawnArrow = ""
        }, this.bindCountdown = xx => {
          this.countdown.bind(xx, this.hintMsLeft())
        }, this.bindTargetGlow = xx => {
          this.targetGlow.bind(xx, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = xx => {
          this.circleFade.bind(xx, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = xx => {
          var px;
          this.stopRing(), this.ring = xx, this.ringFill = null !== (px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".SecretSantaRingFill")) && void 0 !== px ? px : null;
          const gx = this.view.naughtyEndsAt - performance.now();
          xx && gx > 0 && this.runRing("Naughty", gx)
        }, this.bindFlash = xx => {
          var px;
          null === (px = this.flashAnimation) || void 0 === px || px.cancel(), this.flashAnimation = null, this.flash = xx
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(xx) {
        this.district.reset(), this.tips.clear(), this.Ak({
          ...this.view,
          market: xx,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(xx) {
        xx !== this.view.bells && this.Ak({
          ...this.view,
          bells: xx
        })
      }
      receiveHint(xx) {
        const px = this.view.hint,
          gx = Ox(this.view.nextHintAt, performance.now() + xx.santaHintNextInMs, 1e3),
          Zx = gx > this.view.nextHintAt,
          Px = !px || px.santaHintContract !== xx.santaHintContract || px.santaHintDistrict !== xx.santaHintDistrict || px.santaHintCircleX !== xx.santaHintCircleX || px.santaHintCircleZ !== xx.santaHintCircleZ,
          Ux = "hunting" === xx.santaHintState && (Zx || Px) ? this.view.pulse + 1 : this.view.pulse;
        Ux !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Ak({
          ...this.view,
          hint: xx,
          nextHintAt: gx,
          pulse: Ux
        }), this.restartCountdown()
      }
      receiveStatus(xx) {
        var px, gx;
        const Zx = performance.now(),
          Px = Ox(this.view.endsAt, Zx + xx.santaStatusMsLeft),
          Ux = xx.santaStatusNaughtyMs > 0 ? Ox(this.view.naughtyEndsAt, Zx + xx.santaStatusNaughtyMs) : 0,
          bx = 0 !== Ux && 0 === this.view.naughtyEndsAt,
          Fx = null !== (px = xx.santaStatusTreeLitInMs) && void 0 !== px ? px : null,
          fx = null === Fx ? 0 : Ox(this.view.treeLitAt, Zx + Fx),
          zx = !0 === xx.santaStatusRush,
          kx = zx && 0 === this.view.rushBannerAt ? Zx : this.view.rushBannerAt;
        this.Ak({
          ...this.view,
          status: xx,
          endsAt: Px,
          naughtyEndsAt: Ux,
          treeLitAt: fx,
          rush: zx,
          rushBannerAt: kx,
          shown: xx.santaStatusMsLeft > 0
        }), this.scheduleEnd(Px - Zx), bx ? this.runRing("Naughty", xx.santaStatusNaughtyMs) : 0 === Ux && null !== (gx = this.ring) && void 0 !== gx && gx.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(xx, px) {
        if (!this.view.shown) return;
        const gx = this.wrap.press(xx, px, this.view.naughtyEndsAt > xx);
        gx > 0 && this.startWrapRing(Math.max(1, gx - (performance.now() - xx)))
      }
      receiveWrap(xx, px) {
        const gx = this.wrap.Ls(performance.now(), xx, px);
        "start" === (null === gx || void 0 === gx ? void 0 : gx.kind) ? this.startWrapRing(gx.ms): "end" === (null === gx || void 0 === gx ? void 0 : gx.kind) && this.endWrapRing(gx.done)
      }
      snowBlink() {
        var xx, px, gx;
        null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel();
        this.flashAnimation = null !== (px = null === (gx = this.flash) || void 0 === gx ? void 0 : gx.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== px ? px : null
      }
      frame(xx, px) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: gx,
          hint: Zx
        } = this.view;
        if (!this.view.shown || !gx || !px || !this.arrow || !this.map) return;
        const [Px, Ux] = vx(gx, px[0], px[2]), bx = Math.min(100, Math.max(0, Px)), Fx = Math.min(100, Math.max(0, Ux)), fx = Math.min(95, Math.max(5, bx)), zx = Math.min(95, Math.max(5, Fx)), kx = Math.round(180 * function(xx) {
          return xx - lx.g
        }(xx) / Math.PI), sx = `${fx.toFixed(1)}% ${zx.toFixed(1)}% ${kx}`;
        sx !== this.drawnArrow && (this.drawnArrow = sx, this.arrow.style.left = `${fx.toFixed(1)}%`, this.arrow.style.top = `${zx.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${kx}deg)`), this.district.update(gx, bx, Fx, Yx(gx, px[0], px[2]), this.map);
        const ax = "hunting" === (null === Zx || void 0 === Zx ? void 0 : Zx.santaHintState) ? Zx : null,
          wx = null !== ax && function(xx, px) {
            let [gx, , Zx] = px;
            const {
              santaHintCircleX: Px,
              santaHintCircleZ: Ux,
              santaHintCircleR: bx
            } = xx;
            return null !== Px && null !== Ux && bx > 0 && Math.hypot(gx - Px, Zx - Ux) <= bx
          }(ax, px);
        wx !== this.drawnInCircle && (this.drawnInCircle = wx, this.map.toggleAttribute("data-in-circle", wx))
      }
      dispose() {
        var xx;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Jx), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (xx = this.flashAnimation) || void 0 === xx || xx.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Dx, Qx), this.view = Wx
      }
      Ak(xx) {
        this.view = xx, document.body.classList.toggle(Dx, xx.shown), document.body.classList.toggle(Qx, xx.shown && 0 !== xx.naughtyEndsAt), xx.shown && (this.clearFinishEnd(), document.body.classList.add(Jx)), Nx.m.Ak(yx, xx, !0)
      }
      scheduleEnd(xx) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Ak({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Jx)
          }), 13e3)
        }), xx)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var xx;
        return "hunting" === (null === (xx = this.view.hint) || void 0 === xx ? void 0 : xx.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const xx = this.hintMsLeft();
        this.countdown.run(xx), this.targetGlow.run(xx, this.targetFadeMs()), this.circleFade.run(xx, this.targetFadeMs())
      }
      runRing(xx, px) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(xx);
        const [gx, Zx] = "Wrapping" === xx ? [cx, 0] : [0, cx], Px = [{
          strokeDashoffset: gx
        }, {
          strokeDashoffset: Zx
        }], Ux = this.ringFill.animate(Px, {
          duration: px,
          fill: "forwards"
        });
        this.ringAnimation = Ux, "Naughty" === xx && (Ux.onfinish = () => {
          this.ringAnimation === Ux && this.stopRing()
        })
      }
      startWrapRing(xx) {
        this.runRing("Wrapping", xx), this.onWrapStart()
      }
      endWrapRing(xx) {
        const px = this.ring;
        if (null === px || void 0 === px || !px.classList.contains("Wrapping")) return;
        var gx, Zx;
        xx ? null === (gx = this.ringAnimation) || void 0 === gx || gx.finish() : null === (Zx = this.ringAnimation) || void 0 === Zx || Zx.pause();
        px.classList.toggle("Cancelled", !xx);
        const Px = px.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: xx ? 1.6 : .8
        }], {
          duration: xx ? 350 : 300,
          easing: xx ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = Px, Px.onfinish = () => {
          this.ringEndAnimation === Px && this.stopRing()
        }
      }
      stopRing() {
        var xx, px, gx;
        null === (xx = this.ringAnimation) || void 0 === xx || xx.cancel(), null === (px = this.ringEndAnimation) || void 0 === px || px.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (gx = this.ring) || void 0 === gx || gx.classList.remove(...Kx)
      }
    }

    function Ox(xx, px) {
      return 0 === xx || px - xx > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? px : Math.min(xx, px)
    }
    var Vx = gx(1526);
    const Mx = "secretSantaControlsShown",
      Gx = (0, Px.memo)((function(xx) {
        let {
          controller: px
        } = xx;
        const {
          isTouchScreen: gx
        } = (0, fx.p)(["isTouchScreen"]), Zx = (0, zx.w)(), {
          t: Ux
        } = (0, sx.D)(), bx = (0, wx.h)(yx, px.getView()).shown, Nx = (0, ax.m)(), [lx] = (0, Px.useState)((() => {
          var xx;
          return null !== (xx = kx.e.getItem(Mx)) && void 0 !== xx ? xx : 0
        })), [Ix, cx] = (0, Px.useState)(lx >= 2), [vx, dx] = (0, Px.useState)(!1), Yx = (0, Px.useRef)(!1), qx = gx && !Zx, hx = !Ix && vx && bx && !qx;
        return (0, Px.useEffect)((() => {
          if (!bx || vx || Ix) return;
          const xx = setTimeout((() => {
            dx(!0)
          }), 16500);
          return () => {
            clearTimeout(xx)
          }
        }), [bx, vx, Ix]), (0, Px.useEffect)((() => {
          !hx || Nx || Yx.current || (Yx.current = !0, kx.e.setItem(Mx, lx + 1))
        }), [hx, Nx, lx]), (0, Px.useEffect)((() => {
          !Ix && vx && bx && qx && (px.tips.show("give"), kx.e.setItem(Mx, lx + 1), cx(!0))
        }), [Ix, vx, bx, qx, px, lx]), (0, ax.p)(hx ? "secretSanta" : null, Nx, (() => {
          cx(!0)
        })), hx ? (0, Vx.jsxs)("div", {
          className: Fx()("ControlsTutorialDiv", {
            Covered: Nx
          }),
          children: [(0, Vx.jsx)(ax.k, {}), (0, Vx.jsx)(ax.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Vx.jsx)(ax.e, {
            header: Ux("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), Zx && (0, Vx.jsx)(ax.e, {
            header: Ux("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Sx = gx(92),
      ux = gx(1693),
      ix = gx(40180),
      rx = gx(5451);

    function mx() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ex = (0, Px.memo)((function(xx) {
      let {
        controller: px,
        aim: gx
      } = xx;
      const Zx = (0, wx.h)(yx, px.getView()).shown,
        {
          clientEscMenuOptions: Ux
        } = (0, fx.p)(["clientEscMenuOptions"]),
        bx = Ux.touchActionButtons ? ix.d.Context : ix.d.Primary,
        [Fx, zx] = (0, Px.useState)(mx);
      return (0, wx.g)(rx.e, (() => {
        zx(mx())
      })), Zx && null !== Fx && void 0 !== Fx && Fx.isConnected ? (0, Sx.createPortal)((0, Vx.jsx)(jx, {
        aim: gx,
        slot: bx
      }, bx), Fx) : null
    }));

    function jx(xx) {
      let {
        aim: px,
        slot: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)();
      return (0, Vx.jsx)(ix.b, {
        ref: px.bindKey,
        slot: gx,
        className: "SecretSantaGiveKey",
        label: Zx("secretSantaHud:giveKey"),
        ...(0, ix.g)((xx => {
          xx && px.press()
        })),
        children: (0, Vx.jsx)(ux.b, {
          name: "gift"
        })
      })
    }
    var Rx = gx(909);

    function Ax(xx, px, gx) {
      const Zx = gx[0] - xx[0],
        Px = gx[2] - xx[2],
        Ux = Math.hypot(px[0], px[2]);
      let bx = xx[1];
      const Fx = Ux > 0 ? (Zx * px[0] + Px * px[2]) / Ux : 0;
      Fx > 0 && (bx += px[1] / Ux * Fx), bx = Math.max(gx[1], Math.min(gx[1] + 1.8, bx));
      const fx = [Zx, bx - xx[1], Px],
        zx = Math.hypot(fx[0], fx[1], fx[2]),
        kx = Math.hypot(px[0], px[1], px[2]);
      if (0 === zx || 0 === kx) return 0;
      const sx = (fx[0] * px[0] + fx[1] * px[1] + fx[2] * px[2]) / (zx * kx);
      return 180 * Math.acos(Math.max(-1, Math.min(1, sx))) / Math.PI
    }
    const xp = [1, .82, .3],
      pp = Rx.f.hc * Rx.f.playerEyeToHeightRatio;
    class gp {
      constructor(xx, px) {
        this.api = xx, this.give = px, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = xx => {
          this.key = xx, this.shownCheckedAt = -1 / 0, xx || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(xx, px, gx) {
        this.refreshShown();
        const Zx = this.shown && px && !gx ? this.Cw(xx, px) : null;
        this.setPicked(Zx), null !== Zx && this.drawRing(Zx)
      }
      press() {
        const xx = performance.now();
        null === this.picked || xx - this.lastSentAt < 300 || (this.lastSentAt = xx, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const xx = performance.now();
        if (xx - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = xx;
          const px = this.key;
          this.setShown(null !== px && null !== px.offsetParent && "visible" === getComputedStyle(px).visibility)
        }
      }
      setShown(xx) {
        xx !== this.shown && (this.shown = xx, document.body.classList.toggle("SecretSantaGiveKeyOn", xx))
      }
      Cw(xx, px) {
        const {
          api: gx,
          drawn: Zx,
          eye: Px
        } = this;
        return Px[0] = px[0], Px[1] = px[1] + pp, Px[2] = px[2], this.candidates.length = 0, gx.forEachEntity((Ux => {
            if (gx.isLocalPlayer(Ux) || !gx.isEntityInteractable(Ux) || !gx.isEntityDrawn(Ux) || !gx.readDrawnPosition(Ux, Zx)) return;
            const bx = Math.hypot(Zx[0] - px[0], Zx[1] - px[1], Zx[2] - px[2]);
            if (bx > 5 || Ax(Px, xx.cameraDirection, Zx) > 90) return;
            const Fx = this.feet[this.candidates.length] ??= [0, 0, 0];
            Fx[0] = Zx[0], Fx[1] = Zx[1], Fx[2] = Zx[2], this.candidates.push({
              id: Ux,
              feet: Fx,
              distance: bx
            })
          })),
          function(xx, px, gx, Zx) {
            var Px, Ux;
            let bx = null,
              Fx = 1 / 0;
            for (const fx of gx) {
              const gx = Ax(xx, px, fx.feet);
              gx > 20 || (gx < Fx || gx === Fx && null !== bx && fx.distance < bx.distance) && Zx(fx) && (bx = fx, Fx = gx)
            }
            return null !== (Px = null === (Ux = bx) || void 0 === Ux ? void 0 : Ux.id) && void 0 !== Px ? Px : null
          }(xx.cameraPosition, xx.cameraDirection, this.candidates, (xx => this.canSee(Px, xx.feet)))
      }
      canSee(xx, px) {
        const {
          api: gx
        } = this, Zx = px[0] - xx[0], Px = px[1] + 1.2 - xx[1], Ux = px[2] - xx[2], bx = Math.ceil(Math.hypot(Zx, Px, Ux) / .25);
        for (let Fx = 1; Fx < bx; Fx++) {
          const px = Fx / bx;
          if (gx.isSolidToPlayerBlockId(gx.getBlockId(Math.floor(xx[0] + Zx * px), Math.floor(xx[1] + Px * px), Math.floor(xx[2] + Ux * px)))) return !1
        }
        return !0
      }
      setPicked(xx) {
        var px, gx;
        xx !== this.picked && (this.picked = xx, null === (px = this.key) || void 0 === px || null === (gx = px.firstElementChild) || void 0 === gx || gx.classList.toggle("Lit", null !== xx), null === xx && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(xx) {
        const {
          anchor: px
        } = this;
        if (!this.api.readDrawnPosition(xx, px)) return;
        px[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const xx = [],
            px = [];
          for (let gx = 0; gx < 40; gx++) {
            const Zx = gx / 40 * Math.PI * 2,
              [Px, Ux] = [Math.cos(Zx), Math.sin(Zx)];
            xx.push(.48 * Px, 0, .48 * Ux, .66 * Px, 0, .66 * Ux);
            const [bx, Fx] = [2 * gx, 2 * gx + 1], [fx, zx] = [(gx + 1) % 40 * 2, (gx + 1) % 40 * 2 + 1];
            px.push(bx, Fx, zx, bx, zx, fx, bx, zx, Fx, bx, fx, zx)
          }
          return {
            positions: xx,
            indices: px
          }
        }(), {
          rgb: xp,
          alpha: .9
        }, px));
        const gx = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = gx, this.ringScale[2] = gx, this.api.setGameMesh(this.ring, {
          anchor: px,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Zp = gx(40193),
      Pp = gx(37116),
      Up = gx(1363),
      bp = gx(40219);
    const Fp = (0, Px.memo)((function(xx) {
      let {
        controller: px,
        naughtyEndsAt: gx
      } = xx;
      return (0, Vx.jsxs)("div", {
        ref: px.bindRing,
        className: "SecretSantaRing",
        children: [(0, Vx.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Vx.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Vx.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: cx,
              strokeDashoffset: cx
            }
          })]
        }), gx > 0 && (0, Vx.jsx)(fp, {
          endsAt: gx
        })]
      })
    }));

    function fp(xx) {
      let {
        endsAt: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)(), Zx = (0, bp.e)(px);
      return Zx <= 0 ? null : (0, Vx.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Vx.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Vx.jsx)(ux.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", gx("secretSantaHud:naughty")]
        }), (0, Vx.jsx)("span", {
          children: gx("secretSantaHud:naughtyWait", {
            seconds: Zx
          })
        })]
      })
    }
    const zp = "user-magnifying-glass",
      kp = "eyes",
      sp = "tree-christmas",
      ap = {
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

    function wp(xx) {
      return xx && ap[xx] || "snowflake"
    }
    const Np = "SecretSantaDistrictBanner",
      lp = {
        animationDuration: "2200ms"
      },
      Ip = (0, Px.memo)((function(xx) {
        let {
          controller: px
        } = xx;
        const {
          t: gx
        } = (0, sx.D)(), Zx = (0, wx.h)(qx, px.district.getBanner());
        return Zx ? (0, Vx.jsxs)("div", {
          className: Fx()(Np, `District-${Zx.key}`),
          style: lp,
          children: [(0, Vx.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Vx.jsx)(ux.b, {
              name: wp(Zx.key)
            })
          }), gx(`secretSantaHud:district_${Zx.key}`)]
        }, Zx.seq) : null
      }));
    var cp = gx(2473),
      vp = gx(1495);
    const dp = "\x01",
      Yp = "\x02";

    function qp(xx) {
      let {
        scarf: px,
        className: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)();
      return (0, Vx.jsxs)("span", {
        className: Fx()("SecretSantaScarf", `Scarf-${px}`, gx),
        children: [(0, Vx.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), Zx(`secretSantaHud:scarfName_${px}`)]
      })
    }
    const hp = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAk8SURBVHic7Z1Nb9vIAYbf4YclU4zpRLFjbeKVYzh11zHQ7B6qukAXbQ7r+rC3bPsL+h/aX9D/sJcCBXrLPdhDN4cAXaTApls08TbobgI32cSxE9tSLIWSSE4PHiYkTUnUx3y41gsEgWjSM5qH83Jm+JoExpIqIrsC/ciyrJJpmlcJIauU0k8AlAA8p5TeIoT8rVqtfi27jv1KeQC2ba/our4CoEIIWaOUXgJQjuyyBWAfwD1K6c1arXZLYnX7liG7Akk5jnMWwCKl9ANCyC8ArIcNTilNO6Qc/pwQsu04zs5J6glKAEixlhVCSDnDoVFdA1CjlH4LYAygl9KshVKaqdGdoo65BRNzCya++8bFD9+3wx99TAj5N4CbAFyuX2BEEgZgAGuJaW7BRGnBRLFkwDqjvd1eLBlRAACwbtv24uHh4SaXLzJiCQHgOM4NABUAn2W1FuuMhmLJQImd6Z1ULOkwTAKv/RZimfWsMQAcNf7vAWwA+LjnvhFrcYp69jLOa3j13I9uqjAbUl5cATiOc4NSukwI6dj4naylH50r6UkA67Zt/+kk2BDvHlAhhPwquiGrtWRR4AOUHtnQf+I/mj8pNsQbQGzS9OEvLcz/aGKoX+i1KZpvArRbAfw2BdEAwyQoxnvB9EmxocH6fHbNRT9M2v0XRwOg5QY4PPCw96KF6ss23LoPn110wwHUudKxa8a6bdsrg1ddjJSYiCUV+EDL9dFuUbTcoPvO9Ohfmg1pmnZZdRvi3QMyy2tT1Gs+Dl62sb/TQr3m9278iEIbimgawEc86jpKSQPQy1r6+l3sEOd83IY0TVu3LKs0qjrzkFAAgU/h1n283j9q9Nf7HppvAtDsJ3q6mA0lrwOU0kuGYSjdC3gD2I5+ePHfdt/W0o/yFkHBiX2lsuo2xBUApTR2Adx54nEs6+j/C+/HxxWq2xDvHnCP3TABANRrAZqN/j0+k7rYkGmaV/kUOry4AvA87x4h5Gl0W/WV3/mAESjNhgghq1wLHUJcATQajeeU0q+i2/a2+QEIbah4vBd8wpbDlZOIUdBdAAfhh1fbfnTpeLTqAADAShAESs6KuQPwfX8TwJPoNp69ABQoOBryVixvUCaEKDka4g6ALQl/Ed0mwoaSF2NCyIaKNiRqIibchpLDUVVtSAiANBuqvuIzGQM625Cu68v8Ch1MQgAwGxI+GkqZE1QA5LkVPICErQVRSu9EP/O+ECNlcQ7AuuM4Sk3KhAEghHwbnRV7bYpXnCGEiYmIypTSD/gV2r+EAahWqw9kjIaScwKWSVLGhkQuR7tCbYgp7ValSjYk9H5Amg1xWxuinW0IwGU+hfYvoQCYDUlfG2KJCSUk+pakC+DL6AauF2KmqfPHvqYyiQnh94SDINiM2lCzQVGvcZqURWwooTC4JV3CAWiatpmMivC8U4bOiQklbEg4gGq1uk8pjf0ZEU8bUj24JSWWQim9p4INseCWVEkBkGZD1ZccF+cUDm5JAcBsKDYcFZGYUDG4JTOaqERiQnZwSxqAtMQE7zmBisEtaQAajcbzIAhii3OnMbglOx2thA3JDG5JBTAObkkGMA5uybcgCE9MpE/KpCUmpAMQHtyCWsEt6QBOe3BLOgCmUxvcUgKAKvlRTdNOJ4A0G+KZnOuyRH1ddGJCCQBMd6MfRAS3UkZDa6ITEyoBeCw6uOWclx/cUgbAaQ1uKQPgtAa3VAIgNj/aJbgl0oaUApBmQzWOi3M9bEiIlAIAwCWExEZDIoJbKTa0JioxoRoA+L7/UHRiwjmenBMW3FIOwGkLbikFwLbtFUrpz5P3CP6fg1tSn5jlOM4igEX2yOIKgLXEg7mBiA0VpjicL12euCXiwX9CAViWVdJ1fZEtel0PGzzLk3P3tn0+AJhkPfiPK4CwwXVdX46c4fPsy2VSIW9itTyLhfdtPI0vmI5MlAKEHH/+KCFkzbKsUqPReM6l4FEDSHk+9BqAeUpp5gYHgMryRVwtz2C1PIPLc+8O/XzzJWqtN6Os8pHou7Wh2GZKr5qm+YXjOF9RSu+wieKjarW6P6qih3qBQ9jg7E9+Or1goadWyzNYXZh92+iddPuHTXy9+3iYKncU0Y5a4x+3XdSrHYe9W4SQp2yQcJctIA4FpF8Aedu2F1mq+CNN09YHafDLc9NYLc/gp8sXuzZ4UjtvavjzwzsZ9hxA5AjCs+89PPpXK+tRW4SQpyxgdi8IgseHh4eP+nl0fiYAlmWVDMO4QQjZALAyaIMfneGzKOQHf2Tx55tf8rEh1gtyXh7WyyLub+3i8fZBhqNi2gKwSSm95XnezSzXjp4Apqamlgghf2AZymtZajE7XWBn+HtDN3hSvG1o3i7iN4s/AwDU3Tbub+3g7w+f4f7WLnYO6ll/1TfsnTZ/rNVq33XbsetFmGUmN3o1ftjgoYfPTheyVrRvzdvnuAFIjoYLeROV5YuoLF8EAOwc1HF/axcPtnZ7AQnbasOyrK49oSsATdPOMtuJNX44NLxankFl+T2uDZ7UkjOHnG6g6XNYnugxHZmdLuD6dAHXf7IAMCB3Hz5jQHZQd2Nv8rhGCNnQNO2vAAYGMMU8HwAwPzOF3/36Q/z4UhGmkf0FC6PWkjOHB3tPM+w5gPpIw8xOF/Bp5Qo+rVxB3W3hn49e4C+37+PZ3mG4ywprw47qBSAffbFO3jRwtpDDi/1DEEKQmzCQN3XkTEMokCvOBW4AzpiTmfaruy3UGk3U6i5qjSY8PwABYOjx4K+maV1vbw48EaOUwm224TaPup2ua8iZBnIMSKIiI9WobWjJuYB5u4glZw7ORDqAZttDrd5EteGiVm+i2R5N2SObCft+gIbfQoONgHkD+e3SGpp+O8Oe3TU7OYWcfnyUxqvBk+K2FpQEYhr6OyATBjQy3FsUZye7Wmvf8vwgZil1N/NkbCgJWw1tez7ano9DNoeKApnMjW6e0I/2Xr8R3uBJSbsfkASSMw3kJt5ZFg+FZ3iV/a+ClHmFSbPtxXw2ZxqYzBlDjbDCkUp4pqsoZQAkFQWSdcibNjRUXcoCiCo55A2BTE4YaLht7L1unJgGT+pEAEgqCuTJblV2dYaSUqmI06gxAMkaA5CsMQDJGgOQrDEAyRoDkKwxAMkaA5CsMQDJGgOQrDEAyfofoqWWANz8mskAAAAASUVORK5CYII=",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function np(xx) {
      let {
        hat: px,
        className: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)();
      return (0, Vx.jsxs)("span", {
        className: Fx()("SecretSantaHat", `Hat-${px}`, gx),
        children: [(0, Vx.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: hp[px],
          alt: "",
          draggable: !1
        }), Zx(`secretSantaHud:hatName_${px}`)]
      })
    }

    function op(xx) {
      let {
        scarf: px,
        hat: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)();
      return (0, Vx.jsx)(Vx.Fragment, {
        children: Lp(Zx("secretSantaHud:lookName", {
          scarf: dp,
          hat: Yp
        }), (0, Vx.jsx)(qp, {
          scarf: px
        }), (0, Vx.jsx)(np, {
          hat: gx
        }))
      })
    }

    function Lp(xx) {
      for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
      const Ux = [];
      return xx.split(dp).forEach(((xx, px) => {
        px > 0 && Ux.push(gx[0]), xx.split(Yp).forEach(((xx, px) => {
          px > 0 && Ux.push(gx[1]), Ux.push(xx)
        }))
      })), Ux.map(((xx, px) => (0, Vx.jsx)(Px.Fragment, {
        children: xx
      }, px)))
    }
    const Tp = {
        circle: {
          icon: zp,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: zp,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: sp,
          text: "secretSantaHud:targetLit"
        }
      },
      Cp = (0, Px.memo)((function(xx) {
        var px, gx, Zx;
        let {
          controller: Ux,
          market: bx,
          hint: fx,
          nextHintAt: zx,
          pulse: kx,
          rush: ax
        } = xx;
        const {
          t: wx
        } = (0, sx.D)(), Nx = (0, cp.g)("hiddenPlayerNames"), lx = null !== (px = null === fx || void 0 === fx ? void 0 : fx.santaHintState) && void 0 !== px ? px : "none", Ix = null !== (gx = null === fx || void 0 === fx ? void 0 : fx.santaHintTargetName) && void 0 !== gx ? gx : null, cx = null !== Ix && (0, Vx.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, vp.e)(Ix, Nx)
        }), vx = "hunting" === lx && null !== fx, dx = vx && !0 === fx.santaHintTreeLit, Yx = function(xx, px) {
          const [gx, Zx] = (0, Px.useState)(null);
          px && (null === gx || void 0 === gx ? void 0 : gx.contract) !== xx && Zx({
            contract: xx,
            until: performance.now() + 1e4
          });
          const Ux = (null === gx || void 0 === gx ? void 0 : gx.contract) === xx ? gx.until : 0,
            bx = (0, bp.e)(Ux);
          0 !== Ux && 0 === bx && Zx({
            contract: xx,
            until: 0
          });
          return px && bx > 0
        }(null !== (Zx = null === fx || void 0 === fx ? void 0 : fx.santaHintContract) && void 0 !== Zx ? Zx : 0, vx && fx.santaHintCircleR > 0 && !dx && !ax), qx = vx && !0 === fx.santaHintCatchUp;
        let hx, nx = `${lx}-${null!==Ix&&void 0!==Ix?Ix:""}`;
        if (fx && "none" !== lx && cx)
          if ("lost" === lx) hx = (0, Vx.jsxs)(Vx.Fragment, {
            children: [(0, Vx.jsx)(ux.b, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", Lp(wx("secretSantaHud:lostLine", {
              name: dp
            }), cx)]
          });
          else if (null !== fx.santaHintScarf) {
          var ox, Lx;
          nx += `-scarf-${fx.santaHintScarf}-${null!==(ox=fx.santaHintHat)&&void 0!==ox?ox:""}`, hx = Lp(wx("secretSantaHud:lookingFor", {
            name: dp,
            clue: Yp
          }), cx, (0, Vx.jsx)(Bp, {
            scarf: fx.santaHintScarf,
            hat: null !== (Lx = fx.santaHintHat) && void 0 !== Lx ? Lx : null
          }))
        } else {
          const xx = null === bx || void 0 === bx ? void 0 : bx.santaMarketDistricts[fx.santaHintDistrict];
          nx += `-district-${null!==xx&&void 0!==xx?xx:"?"}`, hx = Lp(wx("secretSantaHud:findIn", {
            name: dp,
            district: Yp
          }), cx, (0, Vx.jsxs)("span", {
            className: Fx()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== xx && `District-${xx}`),
            children: [(0, Vx.jsx)(ux.b, {
              name: wp(xx)
            }), " ", void 0 !== xx ? wx(`secretSantaHud:district_${xx}`) : "?"]
          }))
        } else hx = wx("secretSantaHud:finding");
        const [Tx, Cx] = (0, Px.useState)({
          key: nx,
          pulse: kx
        });
        Tx.key !== nx && Cx({
          key: nx,
          pulse: kx
        });
        const Hx = Tx.key === nx && kx !== Tx.pulse;
        return (0, Vx.jsxs)("div", {
          className: Fx()("SecretSantaTarget", `State-${lx}`),
          children: [hx, "hunting" === lx && (0, Vx.jsxs)(Vx.Fragment, {
            children: [(0, Vx.jsx)(Hp, {
              controller: Ux,
              nextHintAt: zx,
              note: dx ? "lit" : Yx ? qx ? "catchUp" : "circle" : null
            }), Hx && (0, Vx.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, kx)]
          })]
        }, nx)
      }));

    function Hp(xx) {
      let {
        controller: px,
        nextHintAt: gx,
        note: Zx
      } = xx;
      const {
        t: Ux
      } = (0, sx.D)(), bx = (0, bp.e)(gx), [Fx, fx] = (0, Px.useState)(null), [zx, kx] = (0, Px.useState)(null);
      (0, Px.useLayoutEffect)((() => {
        if (!Fx) return;
        const xx = () => {
          const xx = Fx.offsetWidth,
            px = Fx.offsetHeight;
          kx((gx => gx && gx.width === xx && gx.height === px ? gx : {
            width: xx,
            height: px
          }))
        };
        xx();
        const px = new ResizeObserver(xx);
        return px.observe(Fx), () => {
          px.disconnect()
        }
      }), [Fx]);
      return (0, Vx.jsxs)(Vx.Fragment, {
        children: [(0, Vx.jsx)("div", {
          ref: fx,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: zx && zx.width > 8 && zx.height > 8 && (0, Vx.jsx)("svg", {
            viewBox: `0 0 ${zx.width} ${zx.height}`,
            children: (0, Vx.jsx)("path", {
              ref: px.bindCountdown,
              d: `M${zx.width/2} 2H${zx.width-2}V${zx.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === Zx ? (0, Vx.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Vx.jsx)(ux.b, {
            name: "arrows-rotate"
          }), " ", Ux("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, bx)
          })]
        }) : (0, Vx.jsx)(ep, {
          kind: Zx
        }, Zx)]
      })
    }

    function Bp(xx) {
      let {
        scarf: px,
        hat: gx
      } = xx;
      return (0, Vx.jsxs)(Vx.Fragment, {
        children: [(0, Vx.jsx)(qp, {
          scarf: px,
          className: "SecretSantaClueChip"
        }), null !== gx && (0, Vx.jsxs)(Vx.Fragment, {
          children: [(0, Vx.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Vx.jsx)(np, {
            hat: gx,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function ep(xx) {
      let {
        kind: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)(), {
        icon: Zx,
        text: Px
      } = Tp[px];
      return (0, Vx.jsxs)("div", {
        className: Fx()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${px}`),
        children: [(0, Vx.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Vx.jsx)(ux.b, {
            name: Zx
          })
        }), " ", gx(Px)]
      })
    }
    const Xp = "SecretSantaTip",
      yp = (0, Px.memo)((function(xx) {
        let {
          controller: px
        } = xx;
        const {
          t: gx
        } = (0, sx.D)(), Zx = (0, wx.h)(Cx, px.tips.getShown());
        return Zx ? (0, Vx.jsxs)("div", {
          className: Xp,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Vx.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, Vx.jsx)(ux.b, {
              name: ox[Zx.tip]
            })
          }), (0, Vx.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, Vx.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, Vx.jsx)(ux.b, {
                name: "lightbulb"
              }), " ", gx("secretSantaHud:tipTitle")]
            }), (0, Vx.jsx)("span", {
              className: "SecretSantaTipLine",
              children: gx(`secretSantaHud:tip_${Zx.tip}`)
            })]
          })]
        }, Zx.id) : null
      })),
      Dp = "SecretSantaRushBanner",
      Jp = {
        animationDuration: "4500ms"
      },
      Qp = (0, Px.memo)((function(xx) {
        let {
          shownAt: px
        } = xx;
        const {
          t: gx
        } = (0, sx.D)(), Zx = (0, bp.e)(0 === px ? 0 : px + 4500);
        return 0 === px || 0 === Zx ? null : (0, Vx.jsxs)("div", {
          className: Dp,
          style: Jp,
          children: [(0, Vx.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, Vx.jsx)(ux.b, {
              name: "bells"
            })
          }), (0, Vx.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Vx.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: gx("secretSantaHud:rushTitle")
            }), (0, Vx.jsx)("span", {
              className: "SecretSantaRushLine",
              children: gx("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function Kp(xx) {
      let {
        litAt: px,
        hunters: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)(), Px = (0, bp.e)(px);
      return (0, Vx.jsxs)("span", {
        className: Fx()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: Px <= 0
        }),
        children: [(0, Vx.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Vx.jsx)(ux.b, {
            name: sp
          })
        }), " ", Px > 0 ? Zx("secretSantaHud:treeLightsOn", {
          seconds: Px
        }) : Zx(gx > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Wp(xx) {
      let {
        on: px
      } = xx;
      return (0, Vx.jsx)("span", {
        className: Fx()("SecretSantaTreeLightString", {
          On: px
        }),
        "aria-hidden": "true"
      })
    }
    const tp = (0, Px.memo)((function(xx) {
      var px, gx;
      let {
        controller: Px,
        market: Ux,
        hint: bx,
        pulse: fx,
        treeLightsOn: zx,
        santaDistricts: kx
      } = xx;
      const {
        t: ax
      } = (0, sx.D)(), wx = null !== (px = null === bx || void 0 === bx ? void 0 : bx.santaHintState) && void 0 !== px ? px : "none", Nx = "hunting" === wx && bx ? bx.santaHintDistrict : -1, lx = null !== (gx = null === Ux || void 0 === Ux ? void 0 : Ux.santaMarketDistricts) && void 0 !== gx ? gx : Zx, Ix = "hunting" === wx && Ux && bx ? function(xx, px) {
        const {
          santaHintCircleX: gx,
          santaHintCircleZ: Zx,
          santaHintCircleR: Px,
          santaHintContract: Ux
        } = px;
        if (null === gx || null === Zx || Px <= 0) return null;
        const [bx, Fx] = vx(xx, gx, Zx), fx = 200 * Px / xx.santaMarketSize, zx = Vp(bx), kx = Math.sqrt(Math.max(0, (fx / 2) ** 2 - (zx - bx) ** 2)), sx = Vp(Fx - kx >= 9 ? Fx - kx : Fx + kx);
        return {
          left: bx,
          top: Fx,
          size: fx,
          contract: Ux,
          badgeLeft: zx,
          badgeTop: sx
        }
      }(Ux, bx) : null;
      return (0, Vx.jsxs)("div", {
        ref: Px.bindMap,
        className: Fx()("SecretSantaMinimap", `State-${wx}`, {
          WithCircle: null !== Ix
        }),
        children: [(0, Vx.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Vx.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: lx.map(((xx, px) => (0, Vx.jsxs)("div", {
            className: Fx()("SecretSantaDistrict", `District-${xx}`, {
              Target: px === Nx
            }),
            "data-district": px,
            children: [(0, Vx.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, Vx.jsx)(ux.b, {
                name: wp(xx)
              })
            }), (0, Vx.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: ax(`secretSantaHud:district_${xx}`)
            }), "greatTree" === xx && (0, Vx.jsx)(Wp, {
              on: zx
            })]
          }, xx)))
        }), Nx >= 0 && (0, Vx.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Op(Nx),
          children: [(0, Vx.jsx)("div", {
            ref: Px.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Vx.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, fx)]
        }), kx.map((xx => (0, Vx.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Op(xx),
          "aria-label": ax("secretSantaHud:santaArea"),
          children: (0, Vx.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, Vx.jsx)(ux.b, {
              name: kp
            })
          })
        }, xx))), Ix && (0, Vx.jsxs)("div", {
          ref: Px.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Vx.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Ix.left}%`,
              top: `${Ix.top}%`,
              width: `${Ix.size}%`,
              height: `${Ix.size}%`
            }
          }, Ix.contract), (0, Vx.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Ix.badgeLeft}%`,
              top: `${Ix.badgeTop}%`
            },
            children: (0, Vx.jsx)(ux.b, {
              name: zp
            })
          }, `badge-${Ix.contract}`)]
        }), (0, Vx.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Vx.jsx)("div", {
            ref: Px.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Vx.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Vx.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Vx.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Vx.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === wx && (0, Vx.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Vx.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Vx.jsx)(ux.b, {
              name: "snowflake"
            })
          }), (0, Vx.jsx)("span", {
            className: "SmallTextBold",
            children: ax("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Op(xx) {
      const [px, gx] = dx(xx);
      return {
        left: `${px}%`,
        top: `${gx}%`
      }
    }

    function Vp(xx) {
      return Math.min(91, Math.max(9, xx))
    }

    function Mp(xx) {
      let {
        bells: px
      } = xx;
      return (0, Vx.jsx)("div", {
        className: Fx()("SecretSantaFrost", `Bells-${px}`),
        "aria-hidden": "true",
        children: (0, Vx.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Gp(xx) {
      let {
        bells: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)();
      return (0, Vx.jsxs)("span", {
        className: Fx()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${px}`),
        children: [(0, Vx.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Vx.jsx)(ux.b, {
            name: "bell"
          })
        }), " ", gx(2 === px ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const Sp = [],
      ip = [Np, Dp, Xp];

    function rp(xx) {
      var px, gx;
      let {
        controller: Zx
      } = xx;
      const Px = (0, wx.h)(yx, Zx.getView());
      return (0, Vx.jsxs)(Vx.Fragment, {
        children: [Px.shown && (0, Vx.jsx)(Mp, {
          bells: Px.bells
        }), (0, Vx.jsx)("div", {
          ref: Zx.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Vx.jsx)(Fp, {
          controller: Zx,
          naughtyEndsAt: Px.naughtyEndsAt
        }), Px.shown && (0, Vx.jsxs)(Vx.Fragment, {
          children: [(0, Vx.jsx)(xg, {
            controller: Zx,
            status: Px.status,
            endsAt: Px.endsAt,
            bells: Px.bells,
            treeLitAt: Px.treeLitAt,
            rush: Px.rush,
            rushBannerAt: Px.rushBannerAt
          }), (0, Vx.jsx)(mp, {
            controller: Zx,
            market: Px.market,
            hint: Px.hint,
            pulse: Px.pulse,
            treeLightsOn: 0 !== Px.treeLitAt,
            rush: Px.rush,
            santaDistricts: null !== (px = null === (gx = Px.status) || void 0 === gx ? void 0 : gx.santaStatusSantaDistricts) && void 0 !== px ? px : Sp
          }), (0, Vx.jsx)(Zp.g, {
            children: (0, Vx.jsx)(Cp, {
              controller: Zx,
              market: Px.market,
              hint: Px.hint,
              nextHintAt: Px.nextHintAt,
              pulse: Px.pulse,
              rush: Px.rush
            })
          })]
        })]
      })
    }

    function mp(xx) {
      let {
        controller: px,
        market: gx,
        hint: Zx,
        pulse: Ux,
        treeLightsOn: bx,
        rush: fx,
        santaDistricts: zx
      } = xx;
      const {
        t: kx
      } = (0, sx.D)(), [ax, wx] = (0, Px.useState)(null);
      (0, rx.o)(ax, Ep);
      const Nx = fx ? zx : Sp;
      return (0, Vx.jsx)("div", {
        ref: wx,
        className: Fx()("SecretSantaMapPanel", {
          WithLegendRoom: fx
        }),
        children: (0, Vx.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Vx.jsx)(tp, {
            controller: px,
            market: gx,
            hint: Zx,
            pulse: Ux,
            treeLightsOn: bx,
            santaDistricts: Nx
          }), fx && (0, Vx.jsxs)("div", {
            className: Fx()("SecretSantaMapLegend", {
              Empty: 0 === Nx.length
            }),
            children: [(0, Vx.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Vx.jsx)(ux.b, {
                name: kp
              })
            }), (0, Vx.jsx)("span", {
              children: kx("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Ep(xx) {
      const px = () => {
        const px = xx.getBoundingClientRect();
        let gx = 0;
        for (const xx of Ap()) xx.left < px.right && xx.right > px.left && (gx = Math.max(gx, xx.bottom));
        const Zx = (0, rx.l)(px.left, px.right, gx);
        jp(xx, "--ss-map-top", gx + 6), jp(xx, "--ss-map-bottom", null === Zx ? null : (0, rx.i)(xx) - Zx + 6)
      };
      px();
      const gx = Rp(px);
      return {
        layout: px,
        clear: () => {
          gx(), xx.style.removeProperty("--ss-map-top"), xx.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function jp(xx, px, gx) {
      const Zx = null === gx ? "" : `${Math.ceil(gx)}px`;
      xx.style.getPropertyValue(px) !== Zx && xx.style.setProperty(px, Zx)
    }

    function Rp(xx) {
      const px = document.querySelector(`.${Pp.i}`),
        gx = new ResizeObserver(xx);
      for (const Ux of [document.querySelector(`.${Pp.f}`), px]) Ux && gx.observe(Ux);
      const Zx = new MutationObserver(xx),
        Px = null === px || void 0 === px ? void 0 : px.querySelector(".TopRightElementsRight");
      return Px && Zx.observe(Px, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        gx.disconnect(), Zx.disconnect()
      }
    }

    function Ap() {
      const xx = `.${Pp.i}`,
        px = document.querySelectorAll(`.${Pp.f}, ${xx} .TopRightIcon:not(.TopRightTray *), ${xx} .CondensedSocialBarInner`);
      return Array.from(px, (xx => xx.getBoundingClientRect())).filter((xx => xx.width > 0 && xx.height > 0))
    }
    const xg = (0, Px.memo)((function(xx) {
      let {
        controller: px,
        status: gx,
        endsAt: Zx,
        bells: Ux,
        treeLitAt: bx,
        rush: Fx,
        rushBannerAt: fx
      } = xx;
      const {
        t: zx
      } = (0, sx.D)(), [kx, ax] = (0, Px.useState)(null);
      return function(xx) {
        (0, Px.useLayoutEffect)((() => {
          if (!xx) return;
          const px = document.documentElement;
          let gx = 0,
            Zx = window.innerWidth;
          const Px = () => {
              xx.style.removeProperty("top");
              const Zx = Ap(),
                Px = Array.from(xx.children).filter((xx => xx instanceof HTMLElement && !ip.some((px => xx.classList.contains(px))))),
                Ux = xx.getBoundingClientRect(),
                bx = Px.map((xx => {
                  const px = Ux.left + xx.offsetLeft,
                    gx = Ux.top + xx.offsetTop;
                  return {
                    left: px,
                    right: px + xx.offsetWidth,
                    top: gx,
                    bottom: gx + xx.offsetHeight
                  }
                }));
              let Fx = 0;
              for (let xx = 0; xx < Zx.length; xx++) {
                let xx = Fx;
                for (const px of bx)
                  for (const gx of Zx) {
                    px.left < gx.right + Pp.c && px.right > gx.left - Pp.c && px.top + Fx < gx.bottom + 4 && px.bottom + Fx > gx.top && (xx = Math.max(xx, Math.ceil(gx.bottom + 4 - px.top)))
                  }
                if (xx === Fx) break;
                Fx = xx
              }
              Fx > 0 && (xx.style.top = `${xx.getBoundingClientRect().top+Fx}px`);
              const fx = Math.max(0, ...bx.map((xx => xx.bottom - Ux.top)));
              (0, Up.l)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (gx = Math.max(gx, Math.ceil(xx.getBoundingClientRect().top + fx)), px.style.setProperty("--ss-top-bar-bottom", `${gx}px`))
            },
            Ux = () => {
              window.innerWidth !== Zx && (Zx = window.innerWidth, gx = 0), Px()
            };
          Px();
          const bx = new ResizeObserver(Px);
          bx.observe(xx);
          const Fx = Rp(Px),
            fx = new MutationObserver((xx => {
              xx.some((xx => {
                const px = xx.target instanceof Element ? xx.target : xx.target.parentElement;
                return !(null !== px && void 0 !== px && px.closest(".SecretSantaClock"))
              })) && Px()
            }));
          fx.observe(xx, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const zx = new MutationObserver((xx => {
              xx.some((xx => xx.target instanceof Element && xx.target.classList.contains("Chat"))) && Px()
            })),
            kx = document.querySelector(".TopLeftElements");
          return kx && zx.observe(kx, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Ux), () => {
            bx.disconnect(), Fx(), fx.disconnect(), zx.disconnect(), window.removeEventListener("resize", Ux), px.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [xx])
      }(kx), (0, Vx.jsxs)("div", {
        ref: ax,
        className: "SecretSantaTop",
        children: [(0, Vx.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, Vx.jsx)(pg, {
            endsAt: Zx,
            rush: Fx
          }), gx && (0, Vx.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Vx.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Vx.jsx)(ux.b, {
                name: "star"
              }), " ", gx.santaStatusPoints]
            }, gx.santaStatusPoints), (0, Vx.jsx)("span", {
              className: "SecretSantaRank",
              children: zx("secretSantaHud:rank", {
                rank: gx.santaStatusRank,
                players: gx.santaStatusPlayers
              })
            })]
          })]
        }), gx && (0, Vx.jsx)(gg, {
          status: gx,
          bells: Ux,
          treeLitAt: bx
        }), (0, Vx.jsx)(Ip, {
          controller: px
        }), (0, Vx.jsx)(Qp, {
          shownAt: fx
        }), (0, Vx.jsx)(yp, {
          controller: px
        })]
      })
    }));

    function pg(xx) {
      let {
        endsAt: px,
        rush: gx
      } = xx;
      const Zx = (0, bp.e)(px);
      return 0 === px ? (0, Vx.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Vx.jsxs)("span", {
        className: Fx()("SecretSantaClock", {
          Rush: gx,
          Urgent: Zx <= 30
        }),
        children: [(0, Vx.jsx)(ux.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Vx.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, bp.c)(Zx)
        }, gx ? Zx : void 0)]
      })
    }
    const gg = (0, Px.memo)((function(xx) {
      let {
        status: px,
        bells: gx,
        treeLitAt: Zx
      } = xx;
      const {
        t: Px
      } = (0, sx.D)(), Ux = Math.min(2, Math.max(0, px.santaStatusHunters)), bx = px.santaStatusScarf, Fx = (0, Vx.jsx)(op, {
        scarf: bx,
        hat: px.santaStatusHat
      });
      let fx = (0, Vx.jsx)("span", {
        children: Lp(Px("secretSantaHud:youWearLook", {
          look: dp
        }), Fx)
      });
      if (px.santaStatusKnown) {
        const xx = px.santaStatusHatKnown ? Lp(Px("secretSantaHud:spottedLook", {
          look: dp
        }), Fx) : Lp(Px("secretSantaHud:spottedScarf", {
          scarf: dp
        }), (0, Vx.jsx)(qp, {
          scarf: bx
        }));
        fx = (0, Vx.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Vx.jsx)(ux.b, {
            name: "eye"
          }), " ", xx]
        })
      }
      let zx = null;
      return 0 !== Zx ? zx = (0, Vx.jsx)(Kp, {
        litAt: Zx,
        hunters: Ux
      }) : 0 !== gx ? zx = (0, Vx.jsx)(Gp, {
        bells: gx
      }) : Ux > 0 && (zx = (0, Vx.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Vx.jsx)(ux.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", Px(1 === Ux ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Vx.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [zx, fx]
      }, Ux)
    }));
    var Zg = gx(3595);
    const Pg = [226, 36, 52],
      Ug = [246, 250, 255],
      bg = [168, 214, 255],
      Fg = [24, 24, 28],
      fg = [44, 44, 50],
      zg = [112, 112, 122],
      kg = [255, 112, 36];

    function sg(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [xx[0], xx[1], xx[2], gx],
        maxColor: [px[0], px[1], px[2], gx]
      }, {
        timeFraction: 1,
        minColor: [xx[0], xx[1], xx[2], 0],
        maxColor: [px[0], px[1], px[2], 0]
      }]
    }

    function ag(xx, px, gx) {
      let [Zx, Px, Ux] = xx;
      return {
        pos1: [Zx - px, Px, Ux - px],
        pos2: [Zx + px, Px + gx, Ux + px]
      }
    }

    function wg(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const gx = .45 * px;
      return [{
        texture: "square_particle",
        ...ag(xx, gx, 1.4 * px),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * px,
        maxSize: .34 * px,
        manualEmitCount: Math.round(26 * px),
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
        colorGradients: sg(fg, zg, .95),
        hideDist: 48,
        blendMode: Zg.g.Standard
      }, {
        texture: "square_particle",
        ...ag(xx, .6 * gx, 1.2 * px),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * px),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Fg[0], Fg[1], Fg[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Fg[0], Fg[1], Fg[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Zg.g.Standard
      }, {
        texture: "glint",
        ...ag(xx, .7 * gx, 1.2 * px),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * px),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: sg(kg, Pg),
        hideDist: 48,
        blendMode: Zg.g.Add
      }]
    }

    function Ng(xx, px) {
      return {
        texture: "glint",
        ...ag(xx, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: px,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: sg(Ug, bg),
        hideDist: 16,
        blendMode: Zg.g.Add
      }
    }
    var lg = gx(110);
    const Ig = "harp_pling",
      cg = "cloth1",
      vg = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      dg = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      Yg = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      qg = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      hg = "keysJingle",
      ng = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      og = [.6, 1.35],
      Lg = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function Tg(xx, px) {
      return 1 === px ? xx : {
        ...xx,
        manualEmitCount: Math.max(1, Math.round(xx.manualEmitCount * px))
      }
    }
    class Cg {
      constructor(xx, px) {
        this.api = xx, this.localPlayerId = px, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, lg.isMobile)() ? .6 : 1, xx.preloadSounds([Ig, hg, cg])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(xx) {
        const px = this.hint;
        this.hint = xx, "none" !== xx.santaHintState && (px && px.santaHintContract === xx.santaHintContract ? null === px.santaHintScarf && null !== xx.santaHintScarf ? this.play(dg) : null === px.santaHintHat && null !== xx.santaHintHat && this.play(Yg) : this.play(vg))
      }
      receiveStatus(xx) {
        (xx.santaStatusKnown && !this.spotted || xx.santaStatusHatKnown && !this.hatSpotted) && this.play(qg), this.spotted = xx.santaStatusKnown, this.hatSpotted = xx.santaStatusHatKnown;
        const px = !0 === xx.santaStatusRush;
        if (px !== this.rush) {
          if (this.rush = px, px) {
            const [xx, px] = og;
            this.api.playSound(this.localPlayerId, hg, xx, px), this.play(Lg)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, cg, .5, 1.2)
      }
      setBells(xx) {
        this.bells = xx;
        const px = ng[xx],
          [gx, Zx] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((xx, Px) => {
          var Ux;
          const [bx, Fx] = null !== (Ux = px[Px]) && void 0 !== Ux ? Ux : [0, 1], fx = Math.min(1, bx * gx), zx = Fx * Zx;
          var kx;
          (0 === fx && xx.target > 0 && xx.sound && this.stopLater(xx), xx.target = fx, fx > 0 && zx !== xx.rate) && (xx.rate = zx, null === (kx = xx.sound) || void 0 === kx || kx.rate(zx))
        }))
      }
      receiveFx(xx) {
        let {
          santaFxKind: px,
          santaFxAt: gx
        } = xx;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === px) gx && this.burst(wg(gx));
          else if ("toTunnel" === px) this.later(300, (() => {
          const [xx, px, gx] = this.ahead();
          this.burst([Ng([xx, px - 1, gx], 36)])
        }));
        else {
          const [xx, px, gx] = this.ahead();
          this.burst(wg([xx, px - .6, gx], .8))
        }
      }
      frame(xx) {
        const {
          cameraPosition: px,
          cameraDirection: gx
        } = xx;
        this.camera[0] = px[0], this.camera[1] = px[1], this.camera[2] = px[2], this.look[0] = gx[0], this.look[1] = gx[1], this.look[2] = gx[2];
        const Zx = performance.now(),
          Px = Math.min(.1, (Zx - (this.lastFrameAt || Zx)) / 1e3);
        this.lastFrameAt = Zx;
        for (const bx of this.layers) {
          if (0 === bx.volume && 0 === bx.target && !bx.sound) continue;
          bx.target > 0 && !bx.sound && (bx.sound = this.api.playSound(this.localPlayerId, hg, 0, bx.rate, void 0, !0));
          const xx = (bx.target > bx.volume ? 3 : 1.2) * Px;
          var Ux;
          if (bx.volume = bx.target > bx.volume ? Math.min(bx.target, bx.volume + xx) : Math.max(bx.target, bx.volume - xx), bx.volume <= 0 && 0 === bx.target) this.silence(bx);
          else null === (Ux = bx.sound) || void 0 === Ux || Ux.setRelativeVolume(bx.volume)
        }
      }
      dispose() {
        for (const xx of this.timers) window.clearTimeout(xx);
        this.timers.clear();
        for (const xx of this.layers) xx.target = 0, this.silence(xx)
      }
      silence(xx) {
        var px;
        null === (px = xx.sound) || void 0 === px || px.stop(), xx.sound = null, xx.volume = 0
      }
      stopLater(xx) {
        const px = xx.sound,
          gx = window.setTimeout((() => {
            this.timers.delete(gx), xx.sound === px && 0 === xx.target && this.silence(xx)
          }), xx.volume / 1.2 * 1e3 + 150);
        this.timers.add(gx)
      }
      ahead() {
        const [xx, px, gx] = this.camera, [Zx, Px, Ux] = this.look;
        return [xx + 1.8 * Zx, px + 1.8 * Px - .35, gx + 1.8 * Ux]
      }
      later(xx, px) {
        const gx = window.setTimeout((() => {
          this.timers.delete(gx), px()
        }), xx);
        this.timers.add(gx)
      }
      play(xx) {
        for (const [px, gx, Zx] of xx) 0 === px ? this.api.playSound(this.localPlayerId, Ig, gx, Zx) : this.later(px, (() => {
          this.api.playSound(this.localPlayerId, Ig, gx, Zx)
        }))
      }
      burst(xx) {
        for (const px of xx) this.api.playParticleEffect(Tg(px, this.particleShare))
      }
    }
    class Hg {
      constructor(xx) {
        this.api = xx, this.wait = null
      }
      Ls(xx) {
        const px = performance.now();
        this.wait = {
          min: xx.santaFlyoverMin,
          max: xx.santaFlyoverMax,
          start: xx.santaFlyoverStart,
          until: px + xx.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: px
        }
      }
      frame(xx) {
        const px = this.wait;
        if (!px) return;
        const gx = performance.now(),
          Zx = gx - px.lastFrameAt;
        px.lastFrameAt = gx, gx > px.until ? this.wait = null : null !== px.loadedAt ? (px.settledFrames = Zx <= 60 ? px.settledFrames + 1 : 0, px.settledFrames >= 6 && gx - px.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : xx && this.isLoaded(px, xx) && (px.loadedAt = gx)
      }
      isLoaded(xx, px) {
        let {
          min: gx,
          max: Zx,
          start: Px
        } = xx;
        if (px[0] < gx[0] || px[0] > Zx[0] || px[2] < gx[2] || px[2] > Zx[2]) return !1;
        const Ux = Rx.f.Is,
          bx = xx => xx.map((xx => Math.floor(xx / Ux))),
          Fx = [bx(px), bx(Px)],
          [fx, zx] = [bx(gx), bx(Zx)];
        for (let kx = fx[0]; kx <= zx[0]; kx++)
          for (let xx = fx[1]; xx <= zx[1]; xx++)
            for (let px = fx[2]; px <= zx[2]; px++) {
              if (Fx.some((gx => {
                  let [Zx, Px, Ux] = gx;
                  return (kx - Zx) ** 2 + (xx - Px) ** 2 + (px - Ux) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(kx * Ux, xx * Ux, px * Ux)) return !1
            }
        return !0
      }
    }
    var Bg = gx(42607),
      eg = gx(1547);
    class Xg {
      constructor(xx) {
        this.api = xx, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Fs()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Fs()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Fs()
      }
      resend() {
        this.sent = null, this.Fs()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Fs() {
        var xx, px, gx;
        const Zx = (0, eg.Q)().gameRender(),
          Px = null !== (xx = null === Zx || void 0 === Zx ? void 0 : Zx.backing) && void 0 !== xx ? xx : null === Zx || void 0 === Zx ? void 0 : Zx.canvas,
          Ux = null !== (px = null === Px || void 0 === Px ? void 0 : Px.width) && void 0 !== px ? px : 0,
          bx = null !== (gx = null === Px || void 0 === Px ? void 0 : Px.height) && void 0 !== gx ? gx : 0;
        if (Ux <= 0 || bx <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Fx = window.innerWidth / window.innerHeight,
          fx = (0, Bg.g)(Ux, bx),
          zx = this.sent;
        if (zx && Math.abs(Fx / zx.aspect - 1) < .02 && Math.abs(fx / zx.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Fx,
          tagScale: fx
        };
        const kx = {
          santaViewAspect: Fx,
          santaTagScale: fx
        };
        this.api.sendMessageToServer("secretSantaView", kx)
      }
    }
    var yg = gx(43345),
      Dg = gx(43348),
      Jg = gx(40056);
    const Qg = [{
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
      Kg = (0, Px.memo)((function() {
        const {
          t: xx
        } = (0, sx.D)();
        return (0, Vx.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Qg.map((px => {
            let {
              icon: gx,
              title: Zx,
              line: Px,
              points: Ux
            } = px;
            return (0, Vx.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Vx.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, Vx.jsx)(ux.b, {
                  name: gx
                })
              }), (0, Vx.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Vx.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: xx(Zx)
                }), (0, Vx.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: xx(Px, {
                    points: Ux
                  })
                })]
              })]
            }, Zx)
          })), (0, Vx.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Vx.jsx)(ux.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, Vx.jsx)("span", {
              children: xx("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Wg = "secretSantaIntroShown";
    class tg {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = xx => {
          this.element = xx, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(xx) {
        this.armedUntil = performance.now() + xx + 3e3
      }
      close() {
        const xx = performance.now();
        this.closable(xx) && this.fadeOut(xx, 1)
      }
      frame(xx) {
        const px = performance.now(),
          gx = this.snowAlpha(px);
        if ("off" === this.stage) {
          if (!(gx >= 1 && (!xx || px < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", px)
        }
        const Zx = Math.min(1, (px - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (gx >= 1) return void this.draw(Zx);
          if (!(px < this.armedUntil)) return gx > 0 ? void this.draw(Zx * gx) : (this.setStage("off", px), void this.draw(0));
          this.armedUntil = 0, this.startIntro(px, Zx)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(px)), this.snowCleared ||= gx <= 0, !(px >= this.introUntil || this.snowCleared && gx > 0)) return void this.draw(Zx);
          this.fadeOut(px, this.drawn)
        }
        const Px = this.outFrom * (1 - (px - this.stageAt) / 200);
        Px <= 0 && this.setStage("off", px), this.draw(Math.max(0, Px))
      }
      closable(xx) {
        return "intro" === this.stage && xx - this.stageAt >= 1e3
      }
      setStage(xx, px) {
        this.stage = xx, this.stageAt = px, this.drawClosable(!1)
      }
      startIntro(xx, px) {
        const gx = this.introCount();
        kx.e.setItem(Wg, gx + 1), this.introUntil = xx + (gx < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", xx), this.stageAt = xx - 300 * px
      }
      fadeOut(xx, px) {
        this.outFrom = Math.max(0, px), this.setStage("out", xx)
      }
      introCount() {
        var xx;
        return null !== (xx = kx.e.getItem(Wg)) && void 0 !== xx ? xx : 0
      }
      snowAlpha(xx) {
        var px, gx, Zx, Px;
        (null === (px = this.fade) || void 0 === px || !px.isConnected) && xx - this.fadeLookedAt >= 250 && (this.fadeLookedAt = xx, this.fade = document.querySelector(`[${Jg.d}]`));
        const Ux = null === (gx = this.fade) || void 0 === gx ? void 0 : gx.style;
        if (!Ux || "none" === Ux.display) return 0;
        const bx = null !== (Zx = null === (Px = Ux.backgroundColor.match(/\d+/g)) || void 0 === Px ? void 0 : Px.slice(0, 3).map(Number)) && void 0 !== Zx ? Zx : [];
        return 3 === bx.length && bx.every((xx => xx >= 200)) && Number(Ux.opacity) || 0
      }
      draw(xx) {
        const px = Math.round(100 * xx) / 100;
        this.element && px !== this.drawn && (this.drawn = px, this.element.style.opacity = String(px), this.element.style.display = px > 0 ? "flex" : "none")
      }
      drawClosable(xx) {
        this.element && xx !== this.drawnClosable && (this.drawnClosable = xx, this.element.classList.toggle("Closable", xx))
      }
    }
    const Og = (0, Px.memo)((function(xx) {
        let {
          controller: px
        } = xx;
        const {
          t: gx
        } = (0, sx.D)(), {
          isTouchScreen: Zx
        } = (0, fx.p)(["isTouchScreen"]), Ux = (0, zx.w)();
        return (0, Px.useEffect)((() => {
          const xx = () => {
            px.close()
          };
          return window.addEventListener("pointerdown", xx, !0), () => {
            window.removeEventListener("pointerdown", xx, !0)
          }
        }), [px]), (0, Vx.jsx)("div", {
          ref: px.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Vx.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, Vx.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Vx.jsx)(ux.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), gx("secretSantaHud:titleName")]
            }), (0, Vx.jsx)(Kg, {}), !Ux && (0, Vx.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Vx.jsx)(ux.b, {
                name: Zx ? "hand-back-point-up" : "computer-mouse"
              }), gx(Zx ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Vg = "SecretSantaMode";

    function Mg(xx) {
      document.body.classList.toggle("SecretSantaPodium", xx)
    }
    const Gg = function(xx, px, gx, Zx) {
      let {
        localPlayerId: bx
      } = Zx;
      const Fx = new tx((() => {
          var xx;
          null === (xx = ax) || void 0 === xx || xx.wrapStarted()
        })),
        fx = new tg,
        zx = [0, 0, 0];
      let kx = null,
        sx = null,
        ax = null,
        wx = null,
        Nx = null,
        lx = null,
        Ix = null,
        cx = null;
      const vx = xx => {
          kx && null !== xx && xx !== bx && !cx && (cx = {
            target: xx,
            at: performance.now(),
            first: null
          })
        },
        dx = (xx, px) => {
          cx = null, Fx.pressGift(xx.at, px)
        },
        Yx = (xx, px, gx) => {
          const Zx = [0, 0, 0];
          gx && xx.readDrawnPosition(px.target, Zx) ? px.first ? dx(px, function(xx, px, gx, Zx) {
            const Px = gx[0] - xx[0],
              Ux = gx[1] - xx[1],
              bx = gx[2] - xx[2],
              Fx = Math.hypot(Px, Ux, bx);
            return 0 === Fx || Zx <= 0 ? {
              distance: Fx,
              awaySpeed: 0
            } : {
              distance: Fx,
              awaySpeed: (Px * (gx[0] - px[0]) + Ux * (gx[1] - px[1]) + bx * (gx[2] - px[2])) / Fx / Zx
            }
          }(gx, px.first.pos, Zx, (performance.now() - px.first.at) / 1e3)) : px.first = {
            pos: Zx,
            at: performance.now()
          } : dx(px, null)
        };
      return {
        onCreate: xx => {
          kx = xx, document.body.classList.add(Vg), ax = new Cg(xx, bx), wx = new yg.b(xx, Dg.d), Nx = new Hg(xx), lx = new Xg(xx);
          const px = new gp(xx, (px => {
            const gx = {
              santaGiveTarget: px
            };
            xx.sendMessageToServer("secretSantaGive", gx), vx(px)
          }));
          Ix = px, sx = (0, Ux.W)((0, Px.createElement)(Px.Fragment, null, (0, Px.createElement)(rp, {
            controller: Fx
          }), (0, Px.createElement)(Ex, {
            controller: Fx,
            aim: px
          }), (0, Px.createElement)(Gx, {
            controller: Fx
          }), (0, Px.createElement)(Og, {
            controller: fx
          })))
        },
        onClose: () => {
          var xx, px, gx, Zx, Px;
          document.body.classList.remove(Vg), Mg(!1), null === (xx = sx) || void 0 === xx || xx(), sx = null, Fx.dispose(), null === (px = ax) || void 0 === px || px.dispose(), ax = null, null === (gx = wx) || void 0 === gx || gx.dispose(), wx = null, Nx = null, null === (Zx = lx) || void 0 === Zx || Zx.dispose(), lx = null, null === (Px = Ix) || void 0 === Px || Px.dispose(), Ix = null, kx = null
        },
        onPlayerAltAction: (xx, px, gx, Zx, Px, Ux) => {
          vx(Ux)
        },
        onPlayerAttackEntity: (xx, px) => {
          vx(px)
        },
        onAfterRender: (xx, px) => {
          var gx, Zx, Px, Ux, sx;
          const lx = null !== (gx = kx) && void 0 !== gx && gx.readDrawnPosition(bx, zx) ? zx : null;
          cx && kx && Yx(kx, cx, lx), null === (Zx = Ix) || void 0 === Zx || Zx.frame(px, lx, Fx.getView().naughtyEndsAt > performance.now()), Fx.frame(px.cameraHeading, lx), null === (Px = ax) || void 0 === Px || Px.frame(px), null === (Ux = wx) || void 0 === Ux || Ux.onAfterRender(px.cameraPosition), null === (sx = Nx) || void 0 === sx || sx.frame(lx), fx.frame(Fx.getView().shown)
        },
        onReceivedMessageFromServer: (xx, px) => {
          var gx;
          if ("secretSantaHint" === xx) Fx.receiveHint(px), null === (gx = ax) || void 0 === gx || gx.receiveHint(px);
          else if ("secretSantaStatus" === xx) {
            var Zx;
            Fx.receiveStatus(px), null === (Zx = ax) || void 0 === Zx || Zx.receiveStatus(px)
          } else if ("secretSantaWrap" === xx) {
            cx && dx(cx, null);
            const {
              santaWrapMs: xx,
              santaWrapDone: gx
            } = px;
            Fx.receiveWrap(xx, gx)
          } else if ("secretSantaMarket" === xx) {
            var Px;
            null === (Px = ax) || void 0 === Px || Px.reset(), Fx.receiveMarket(px)
          } else if ("secretSantaBells" === xx) {
            var Ux;
            const {
              santaBellsLevel: xx
            } = px;
            Fx.receiveBells(xx), null === (Ux = ax) || void 0 === Ux || Ux.setBells(xx)
          } else if ("secretSantaFx" === xx) {
            var bx;
            const xx = px;
            "toTunnel" === xx.santaFxKind && Fx.snowBlink(), null === (bx = ax) || void 0 === bx || bx.receiveFx(xx)
          } else if ("secretSantaTip" === xx) Fx.tips.Ls(px.santaTipMoment);
          else if ("secretSantaFlyover" === xx) {
            var zx, sx;
            if (null === (zx = Nx) || void 0 === zx || zx.Ls(px), fx.receiveFlyover(px.santaFlyoverWaitMs), fx.isFirstMatches()) null === (sx = kx) || void 0 === sx || sx.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === xx) {
            const {
              santaPodiumShown: xx
            } = px;
            var wx;
            if (Mg(xx), !xx) null === (wx = lx) || void 0 === wx || wx.resend()
          }
        }
      }
    }
  },
  42607: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      g: () => Ux
    });
    const Zx = 1400,
      Px = .45;

    function Ux(xx, px) {
      const gx = Math.max(xx, px);
      return gx < Zx ? Math.pow(Zx / gx, Px) : 1
    }
    const bx = .9;

    function Fx(xx, px, gx, Zx, Px, Ux) {
      if (!(Px > 0 && Px < Ux && px > 0)) return xx;
      const Fx = 2 * gx * Zx * (Px / Ux);
      return Fx > 0 ? Math.min(xx, bx * Fx / px) : xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);