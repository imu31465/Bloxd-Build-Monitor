export const id = 257;
export const ids = [257];
export const modules = {
  40297: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      GiftOpening: () => Up
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1418),
      Ut = ht(22),
      Gt = ht(1797),
      et = ht(37510),
      kt = ht(6434),
      mt = ht(1762),
      Tt = ht(1679),
      Ot = ht(3907),
      rt = ht(4448),
      ft = ht(3896),
      Kt = ht(1345),
      it = ht(5507),
      qt = ht(1504);
    const ot = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function It(tt) {
      let {
        wrap: pt,
        className: ht,
        rootRef: Lt,
        bodyRef: Rt,
        lidRef: bt,
        seamRef: Ut
      } = tt;
      const Gt = ot[pt];
      return (0, qt.jsxs)("div", {
        className: At()("GiftBox", `GiftBoxWrap_${pt}`, ht),
        ref: Lt,
        children: [(0, qt.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, qt.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Rt,
          children: [(0, qt.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, qt.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Gt && (0, qt.jsx)("span", {
                className: "GiftBoxPrint",
                children: Gt
              }), "blocks" === pt && (0, qt.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, qt.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, qt.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, qt.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, qt.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, qt.jsxs)("div", {
              className: "GiftBoxLid",
              ref: bt,
              children: [(0, qt.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, qt.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, qt.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, qt.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, qt.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, qt.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, qt.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, qt.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Ut
          })]
        })]
      })
    }
    var Qt = ht(6148),
      Yt = ht(4605),
      Bt = ht(3743);

    function Dt(tt, pt) {
      const [ht] = pt.cosmeticPacks;
      return void 0 !== ht ? (0, Bt.f)(ht) : pt.superDays > 0 ? tt("paymentHistory:superRankDays", {
        count: pt.superDays
      }) : pt.hyperDays > 0 ? tt("paymentHistory:hyperRankDays", {
        count: pt.hyperDays
      }) : void 0 !== pt.seasonPassLevel ? tt("paymentHistory:seasonPassLevel", {
        level: pt.seasonPassLevel
      }) : tt("paymentHistory:premiumCurrency", {
        count: pt.premiumCurrency
      })
    }

    function Mt(tt) {
      var pt, ht;
      const {
        t: Lt
      } = (0, bt.A)(), Rt = (0, Yt.g)(null !== (pt = tt.message) && void 0 !== pt ? pt : "");
      return null === Rt ? null : Lt(Rt.key, {
        name: tt.recipientName,
        tier: null !== (ht = tt.tierLabel) && void 0 !== ht ? ht : ""
      })
    }

    function Ct(tt) {
      let {
        gift: pt,
        shown: ht
      } = tt;
      const {
        t: Lt
      } = (0, bt.A)(), Rt = Mt(pt);
      return (0, qt.jsxs)("div", {
        className: At()("GiftOpeningCard", {
          GiftOpeningCardShown: ht
        }),
        children: [(0, qt.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Dt(Lt, pt.items)
        }), null !== Rt && (0, qt.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Rt
        }), (0, qt.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: pt.senderName
        })]
      })
    }

    function jt(tt) {
      let {
        gift: pt
      } = tt;
      const ht = Mt(pt);
      return null === ht ? null : (0, qt.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${ht}"`
      })
    }

    function lt(tt) {
      let {
        gift: pt,
        preview: ht,
        analyticsValue: Lt,
        onReplay: Rt,
        onClose: At
      } = tt;
      const {
        t: et
      } = (0, bt.A)(), {
        gameState: kt
      } = (0, Ut.l)(["gameState"]), Ot = !ht && pt.items.cosmeticPacks.length > 0 && !(0, Ut.d)(kt);
      return (0, qt.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [ht && (0, qt.jsxs)(mt.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Rt,
          children: [(0, qt.jsx)(Tt.e, {
            name: "rotate-right"
          }), " ", et("giftOpening:replay")]
        }), Ot && (0, qt.jsx)(mt.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Gt.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Lt
            }), (0, Bt.n)(), At()
          },
          children: et("general:customize")
        }), (0, qt.jsx)(mt.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Ot,
          touchPressOn: "pointerup",
          onClick: At,
          children: et(ht ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Xt = ht(40304);
    const st = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      dt = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Wt = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function ut(tt, pt) {
      return "sting" === tt ? st[pt] : dt[tt]
    }

    function Pt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Xt.c.play(ut(tt, pt), Wt[tt]).rate(Math.pow(2, 2 * ht / 12))
      } catch (Lt) {
        console.warn("[gift-opening] a sound failed to play", Lt)
      }
    }
    const gt = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Ft {
      constructor(tt, pt) {
        this.parts = tt, this.options = pt, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(tt) {
        this.phase = tt, this.options.onPhase(tt)
      }
      at(tt, pt) {
        this.timers.push(setTimeout(pt, tt))
      }
      animate(tt, pt, ht) {
        this.animations.push(tt.animate(pt, {
          fill: "forwards",
          ...ht
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: tt,
          reducedMotion: pt
        } = this.options, ht = pt ? [{
          opacity: 0
        }, {
          opacity: 1
        }] : [{
          transform: "translateY(-140%) scale(0.9)",
          opacity: 0,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        }, {
          transform: "translateY(0) scale(1.14, 0.86)",
          opacity: 1,
          offset: .68
        }, {
          transform: "scale(0.95, 1.07)",
          offset: .84
        }, {
          transform: "none"
        }];
        this.animate(this.parts.body, ht, {
          duration: pt ? 200 : tt.arriveMs,
          fill: "none"
        }), this.at(pt ? 200 : tt.arriveMs, (() => {
          this.setPhase("wait")
        }))
      }
      tap() {
        switch (this.phase) {
          case "wait":
            return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
          case "charge":
            return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
          case "reveal":
          case "card":
            return void this.skip()
        }
      }
      openQuietly() {
        this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
          opacity: 1
        }, {
          opacity: 0
        }], {
          duration: 300
        }), this.animate(this.parts.character, [{
          opacity: 0,
          transform: "scale(0.95)"
        }, {
          opacity: 1,
          transform: "none"
        }], {
          duration: 300
        }), Pt("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: tt,
          tier: pt,
          fx: ht
        } = this.options;
        this.setPhase("charge");
        const Lt = tt.wobbles,
          Rt = tt.burstAt,
          At = (tt.chargeMs - 80) / Lt.length,
          bt = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Rt
          }];
        Lt.forEach(((tt, ht) => {
          const Lt = 80 + ht * At;
          bt.push({
            transform: `rotate(${tt}deg) translateX(${.3*tt}px)`,
            offset: (Lt + .3 * At) / Rt
          }), bt.push({
            transform: `rotate(${-tt}deg) translateX(${.3*-tt}px)`,
            offset: (Lt + .75 * At) / Rt
          }), this.at(Lt, (() => {
            Pt("wobble", pt, ht)
          }))
        })), bt.push({
          transform: "rotate(0deg)",
          offset: tt.chargeMs / Rt
        }), bt.push({
          transform: "scale(1.12, 0.84)",
          offset: (tt.chargeMs + 40) / Rt
        }), bt.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, bt, {
          duration: Rt
        });
        const Ut = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Lt.forEach(((tt, pt) => {
          const ht = (pt + 1) / (Lt.length + .5);
          Ut.push({
            opacity: ht,
            transform: `translate(-50%, -50%) scale(${.7+.5*ht})`,
            offset: (80 + (pt + 1) * At) / Rt
          })
        })), Ut.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Ut, {
          duration: Rt,
          easing: "linear"
        });
        const Gt = this.parts.box.querySelector(".GiftBoxCracks");
        Gt && this.animate(Gt, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Rt,
          easing: "steps(3, end)"
        });
        const {
          x: et,
          y: kt
        } = this.boxCentre();
        null === ht || void 0 === ht || ht.charge(et, kt, tt.chargeMs), this.at(Rt, (() => {
          this.burst(Rt)
        }))
      }
      boxCentre() {
        const tt = this.parts.box.getBoundingClientRect();
        return {
          x: tt.left + tt.width / 2,
          y: tt.top + .45 * tt.height,
          floorY: tt.bottom
        }
      }
      burst(tt) {
        const {
          timeline: pt,
          tier: ht,
          fx: Lt
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Rt = pt => Math.max(0, pt - tt),
          At = {
            duration: 620,
            easing: gt
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], At);
        for (const et of this.parts.lid.querySelectorAll(":scope > *")) this.animate(et, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], At);
        if (this.animate(this.parts.body, [{
            transform: "scale(1.12, 0.84)"
          }, {
            transform: "scale(0.94, 1.1)",
            offset: .35
          }, {
            transform: "none"
          }], {
            duration: 260,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
          }), this.animate(this.parts.seam, [{
            opacity: 1,
            transform: "translate(-50%, -50%) scale(1.3)"
          }, {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(3)"
          }], {
            duration: 380,
            easing: gt
          }), pt.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: pt.flashAlpha,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 320,
            easing: "ease-out"
          }), this.animate(this.parts.ring, [{
            opacity: .9,
            transform: "translate(-50%, -50%) scale(0.2)"
          }, {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(3.6)"
          }], {
            duration: 520,
            easing: gt
          }), this.animate(this.parts.beam, [{
            opacity: 0,
            transform: "translateX(-50%) scaleY(0)"
          }, {
            opacity: 1,
            transform: "translateX(-50%) scaleY(1)",
            offset: .25
          }, {
            opacity: 0,
            transform: "translateX(-50%) scaleY(1) scaleX(0.3)"
          }], {
            duration: 900,
            easing: gt
          }), pt.kickPx > 0) {
          const tt = pt.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${tt}px, ${-tt}px)`
          }, {
            transform: `translate(${.7*-tt}px, ${.5*tt}px)`
          }, {
            transform: `translate(${.4*tt}px, ${.3*tt}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Pt("pop", ht), Pt("sparkle", ht, 2);
        const {
          x: bt,
          y: Ut,
          floorY: Gt
        } = this.boxCentre();
        null === Lt || void 0 === Lt || Lt.burst(bt, Ut, pt.burstParticles, Gt), this.at(Rt(pt.revealAt), (() => {
          this.reveal()
        })), this.at(Rt(pt.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Rt(pt.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: tt,
          tier: pt,
          fx: ht
        } = this.options;
        this.setPhase("reveal"), this.animate(this.parts.character, [{
          opacity: 0,
          transform: "translateY(30%) scale(0.5)"
        }, {
          opacity: 1,
          transform: "translateY(-4%) scale(1.08)",
          offset: .6
        }, {
          opacity: 1,
          transform: "none"
        }], {
          duration: 520,
          easing: gt
        }), this.animate(this.parts.body, [{
          opacity: 1,
          transform: "none"
        }, {
          opacity: 0,
          transform: "translateY(25%) scale(0.85)"
        }], {
          duration: 420,
          delay: 120,
          easing: "ease-in"
        }), Pt("sting", pt), null === ht || void 0 === ht || ht.linger(this.boxCentre().x, tt.buttonsAt - tt.revealAt + 1500, tt.rain)
      }
      skip() {
        var tt;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (tt = this.options.fx) || void 0 === tt || tt.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const tt of this.animations) tt.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const tt of this.timers) clearTimeout(tt);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var nt = ht(4612);
    const vt = {
      2: 500,
      3: 1200
    };
    const Zt = {
      1: {
        arriveMs: 450,
        wobbles: [5, 9],
        chargeMs: 500,
        hitStopMs: 80,
        revealAt: 700,
        cardAt: 1050,
        buttonsAt: 2400,
        burstParticles: 50,
        flashAlpha: .25,
        kickPx: 0,
        rain: !1
      },
      2: {
        arriveMs: 450,
        wobbles: [4, 7, 11],
        chargeMs: 720,
        hitStopMs: 100,
        revealAt: 950,
        cardAt: 1300,
        buttonsAt: 3e3,
        burstParticles: 90,
        flashAlpha: .35,
        kickPx: 0,
        rain: !1
      },
      3: {
        arriveMs: 450,
        wobbles: [4, 8, 13],
        chargeMs: 780,
        hitStopMs: 140,
        revealAt: 1050,
        cardAt: 1450,
        buttonsAt: 3400,
        burstParticles: 140,
        flashAlpha: .4,
        kickPx: 4,
        rain: !0
      }
    };

    function yt(tt) {
      const pt = Zt[tt];
      return {
        ...pt,
        burstAt: pt.chargeMs + pt.hitStopMs
      }
    }
    const Nt = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function wt(tt, pt, ht) {
      const Lt = document.createElement("canvas"),
        Rt = Math.ceil(tt * pt);
      Lt.width = Rt, Lt.height = Rt;
      const At = Lt.getContext("2d");
      return At && ht(At, Rt), {
        image: Lt
      }
    }

    function xt(tt, pt) {
      return wt(16, pt, ((pt, ht) => {
        pt.fillStyle = tt, pt.fillRect(.3 * ht, 0, .4 * ht, ht)
      }))
    }

    function Ht(tt, pt, ht) {
      return wt(14, ht, ((ht, Lt) => {
        ht.fillStyle = pt, ht.fillRect(0, 0, Lt, Lt), ht.fillStyle = tt, ht.fillRect(0, 0, Lt, .35 * Lt)
      }))
    }

    function Vt(tt, pt) {
      return wt(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, pt, ((pt, ht) => {
        const Lt = ht / 2;
        pt.fillStyle = tt, pt.beginPath();
        for (let tt = 0; tt < 10; tt++) {
          const ht = tt % 2 === 0 ? Lt : .45 * Lt,
            Rt = -Math.PI / 2 + tt * Math.PI / 5;
          pt.lineTo(Lt + Math.cos(Rt) * ht, Lt + Math.sin(Rt) * ht)
        }
        pt.closePath(), pt.fill()
      }))
    }

    function ct(tt, pt) {
      return wt(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, pt, ((pt, ht) => {
        const Lt = pt.createRadialGradient(ht / 2, ht / 2, 0, ht / 2, ht / 2, ht / 2);
        Lt.addColorStop(0, "rgba(255,255,255,1)"), Lt.addColorStop(.25, tt), Lt.addColorStop(1, "rgba(0,0,0,0)"), pt.fillStyle = Lt, pt.fillRect(0, 0, ht, ht)
      }))
    }
    const zt = {
      classic: tt => [xt("#e63946", tt), xt("#ffffff", tt), xt("#ffd166", tt), xt("#2a9d8f", tt), Vt("#ffd166", tt, 14)],
      blocks: tt => [Ht("#6abe30", "#8a5a33", tt), Ht("#8a5a33", "#6d4426", tt), Ht("#9da3a6", "#7b8083", tt), Ht("#7ff3f0", "#3fb7c0", tt)],
      sweater: tt => [ct("#ffffff", tt, 18), ct("#dff3ff", tt, 12), Vt("#ffffff", tt, 12)],
      festive: tt => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((pt => function(tt, pt) {
        return wt(26, pt, ((pt, ht) => {
          pt.font = `${Math.round(.8*ht)}px sans-serif`, pt.textAlign = "center", pt.textBaseline = "middle", pt.fillText(tt, ht / 2, ht / 2 + .05 * ht)
        }))
      }(pt, tt)))
    };
    const Et = {
      classic: {
        gravity: 1e3,
        speed: [380, 760],
        lifeMs: [1e3, 1500],
        drag: .35,
        bounce: !1,
        flutter: !0
      },
      blocks: {
        gravity: 1500,
        speed: [320, 700],
        lifeMs: [1100, 1500],
        drag: .6,
        bounce: !0,
        flutter: !1
      },
      sweater: {
        gravity: 260,
        speed: [200, 480],
        lifeMs: [1600, 2200],
        drag: .2,
        bounce: !1,
        flutter: !1
      },
      festive: {
        gravity: 900,
        speed: [360, 700],
        lifeMs: [1100, 1500],
        drag: .35,
        bounce: !1,
        flutter: !1
      }
    };

    function St(tt) {
      let [pt, ht] = tt;
      return pt + Math.random() * (ht - pt)
    }

    function Jt(tt) {
      return tt[Math.floor(Math.random() * tt.length)]
    }
    class tp {
      constructor(tt, pt) {
        var ht, Lt, Rt;
        this.canvas = tt, this.options = pt, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Pm = tt => {
          const pt = Math.min(tt - this.lastAt, 50);
          this.lastAt = tt, this.spawnLingering(pt), this.step(pt), this.draw();
          const ht = tt < this.embersUntil || tt < this.rainUntil;
          this.frame = this.particles.length > 0 || ht ? requestAnimationFrame(this.Pm) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = tt.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, pt.phone ? 1.5 : 2), this.sprites = (ht = pt.wrap, Lt = Nt[pt.tier], Rt = this.scale, {
          burst: zt[ht](Rt),
          spark: ct(Lt, Rt),
          rain: [Vt("#ffc83d", Rt, 16), xt("#ffc83d", Rt), xt("#fff1b8", Rt)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: tt,
          clientHeight: pt
        } = this.canvas;
        this.canvas.width = Math.round(tt * this.scale), this.canvas.height = Math.round(pt * this.scale)
      }
      count(tt) {
        return Math.round(this.options.phone ? tt / 2 : tt)
      }
      add(tt) {
        this.particles.push({
          motion: "fall",
          Aq: 0,
          uH: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: tt.x,
          fromY: tt.y,
          toX: tt.x,
          toY: tt.y,
          floorY: 1 / 0,
          additive: !1,
          ...tt,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(tt, pt, ht) {
        for (let Lt = 0; Lt < this.count(18 + 8 * this.options.tier); Lt++) {
          const Lt = Math.random() * Math.PI * 2,
            Rt = St([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: tt,
            y: pt,
            fromX: tt + Math.cos(Lt) * Rt,
            fromY: pt + Math.sin(Lt) * Rt,
            size: St([.5, 1]),
            lifeMs: ht * St([.55, 1]),
            additive: !0
          })
        }
      }
      burst(tt, pt, ht, Lt) {
        const Rt = Et[this.options.wrap];
        for (let At = 0; At < this.count(ht); At++) {
          const ht = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            At = St(Rt.speed);
          this.add({
            sprite: Jt(this.sprites.burst),
            x: tt + 30 * (Math.random() - .5),
            y: pt,
            Aq: Math.cos(ht) * At,
            uH: Math.sin(ht) * At,
            gravity: Rt.gravity,
            drag: Rt.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Rt.flutter ? St([8, 16]) : 0,
            size: St([.7, 1.15]),
            lifeMs: St(Rt.lifeMs),
            floorY: Rt.bounce ? Lt : 1 / 0
          })
        }
        for (let At = 0; At < this.count(16 + 8 * this.options.tier); At++) {
          const ht = Math.random() * Math.PI * 2,
            Lt = St([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: tt,
            y: pt,
            Aq: Math.cos(ht) * Lt,
            uH: Math.sin(ht) * Lt,
            gravity: 200,
            drag: .05,
            size: St([.4, .9]),
            lifeMs: St([350, 700]),
            additive: !0
          })
        }
      }
      linger(tt, pt, ht) {
        const Lt = performance.now();
        this.embersX = tt, this.embersUntil = Lt + pt, this.rainUntil = ht ? Lt + Math.min(pt, 1800) : 0, this.wake()
      }
      spawnLingering(tt) {
        const {
          clientWidth: pt,
          clientHeight: ht
        } = this.canvas, Lt = performance.now(), Rt = (Lt < this.embersUntil ? this.count(14) : 0) + (Lt < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Rt * tt / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Lt < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Jt(this.sprites.rain),
          x: Math.random() * pt,
          y: -20,
          Aq: 60 * (Math.random() - .5),
          uH: St([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: St([6, 12]),
          size: St([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(pt, 420),
          y: ht * St([.55, .8]),
          Aq: 20 * (Math.random() - .5),
          uH: -St([30, 70]),
          drag: .6,
          size: St([.3, .6]),
          lifeMs: St([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var tt;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (tt = this.context) || void 0 === tt || tt.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Pm), this.canvas.style.visibility = "visible")
      }
      step(tt) {
        const pt = tt / 1e3;
        let ht = 0;
        for (const Lt of this.particles)
          if (Lt.ageMs += tt, !(Lt.ageMs >= Lt.lifeMs)) {
            if ("converge" === Lt.motion) {
              const tt = Lt.ageMs / Lt.lifeMs,
                pt = tt * tt * tt;
              Lt.x = Lt.fromX + (Lt.toX - Lt.fromX) * pt, Lt.y = Lt.fromY + (Lt.toY - Lt.fromY) * pt
            } else {
              const tt = Math.pow(1 - Lt.drag, pt);
              Lt.Aq *= tt, Lt.uH = Lt.uH * tt + Lt.gravity * pt, Lt.x += Lt.Aq * pt, Lt.y += Lt.uH * pt, Lt.y > Lt.floorY && Lt.uH > 0 && (Lt.y = Lt.floorY, Lt.uH *= -.35, Lt.Aq *= .6, Lt.floorY = 1 / 0)
            }
            Lt.rotation += Lt.spin * pt, Lt.flutter += Lt.flutterSpeed * pt, this.particles[ht++] = Lt
          } this.particles.length = ht
      }
      draw() {
        const tt = this.context;
        if (tt) {
          tt.setTransform(1, 0, 0, 1, 0, 0), tt.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const pt of this.particles) {
            const ht = pt.ageMs / pt.lifeMs,
              Lt = "converge" === pt.motion ? .35 + .65 * ht : Math.min(1, 4 * (1 - ht)),
              Rt = pt.size,
              At = Math.cos(pt.rotation) * Rt,
              bt = Math.sin(pt.rotation) * Rt,
              Ut = 0 === pt.flutterSpeed ? 1 : Math.cos(pt.flutter);
            tt.globalAlpha = Lt, tt.globalCompositeOperation = pt.additive ? "lighter" : "source-over", tt.setTransform(At * Ut, bt * Ut, -bt, At, pt.x * this.scale, pt.y * this.scale);
            const {
              image: Gt
            } = pt.sprite;
            tt.drawImage(Gt, -Gt.width / 2, -Gt.height / 2)
          }
          tt.globalAlpha = 1, tt.globalCompositeOperation = "source-over"
        }
      }
    }
    var pp = ht(3872),
      hp = ht(1894),
      Lp = ht(1901),
      Rp = ht(2943);
    var Ap = ht(4554);
    const bp = 5e3;

    function Up(tt) {
      let {
        request: pt
      } = tt;
      const {
        t: ht
      } = (0, bt.A)(), {
        userContext: Rt
      } = (0, Kt.d)(), {
        gift: ot,
        preview: Yt
      } = pt, {
        isTouchScreen: Bt
      } = (0, Ut.l)(["isTouchScreen"]), Dt = function(tt) {
        var pt;
        const ht = nt.g.find((pt => pt.id === tt));
        return null !== (pt = null === ht || void 0 === ht ? void 0 : ht.id) && void 0 !== pt ? pt : "classic"
      }(ot.wrap), Mt = (st = ot.gems) >= vt[3] ? 3 : st >= vt[2] ? 2 : 1;
      var st;
      const dt = `${Dt}:t${Mt}`,
        [Wt] = (0, Lt.useState)((() => function(tt, pt) {
          const [ht] = tt.cosmeticPacks;
          let Lt = null;
          if ((0, pp.h)(tt) ? Lt = "rank" : void 0 === ht && tt.premiumCurrency > 0 && (Lt = "gems"), void 0 === ht) return {
            cosmetics: pt,
            badge: Lt
          };
          const Rt = (0, hp.g)(ht),
            At = void 0 === Rt ? void 0 : Lp.b[Rt];
          if (void 0 !== At) return {
            cosmetics: At.cosmetics,
            badge: Lt
          };
          const bt = {
              ...pt
            },
            Ut = new Set;
          for (const Gt of (0, Rp.l)(ht)) {
            const [tt, pt] = Gt.split("|");
            Ut.has(tt) || (Ut.add(tt), bt[tt] = pt)
          }
          return {
            cosmetics: bt,
            badge: Lt
          }
        }(ot.items, {
          ...Rt.getPlayerCosmetics()
        }))),
        [Pt, gt] = (0, Lt.useState)("arrive"),
        [Zt, wt] = (0, Lt.useState)(0),
        [xt, Ht] = (0, Lt.useState)(!1),
        [Vt, ct] = (0, Lt.useState)(!1),
        [zt, Et] = (0, Lt.useState)(!1),
        St = (0, Lt.useRef)(null),
        Jt = (0, Lt.useRef)(null),
        Up = {
          box: (0, Lt.useRef)(null),
          body: (0, Lt.useRef)(null),
          lid: (0, Lt.useRef)(null),
          seam: (0, Lt.useRef)(null),
          character: (0, Lt.useRef)(null),
          ring: (0, Lt.useRef)(null),
          beam: (0, Lt.useRef)(null),
          flash: (0, Lt.useRef)(null),
          shake: (0, Lt.useRef)(null),
          canvas: (0, Lt.useRef)(null)
        };
      (0, it.e)("paused"), (0, Lt.useEffect)((() => {
        const tt = setTimeout((() => {
          Et(!0)
        }), bp);
        return () => {
          clearTimeout(tt)
        }
      }), []), (0, Lt.useEffect)((() => {
        const tt = (0, Ap.c)(),
          ht = Up.canvas.current,
          Lt = ht && !tt ? new tp(ht, {
            wrap: Dt,
            tier: Mt,
            phone: Bt
          }) : null,
          Rt = () => {
            null === Lt || void 0 === Lt || Lt.resize()
          };
        window.addEventListener("resize", Rt),
          function(tt) {
            for (const pt of ["wobble", "pop", "sparkle", "sting"]) Xt.c.preload(ut(pt, tt))
          }(Mt), gt("arrive");
        const At = new Ft({
          box: Up.box.current,
          body: Up.body.current,
          lid: Up.lid.current,
          seam: Up.seam.current,
          character: Up.character.current,
          ring: Up.ring.current,
          beam: Up.beam.current,
          flash: Up.flash.current,
          shake: Up.shake.current
        }, {
          tier: Mt,
          timeline: yt(Mt),
          reducedMotion: tt,
          fx: Lt,
          onPhase: gt,
          onOpened: () => {
            var tt;
            Yt || ((0, Gt.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: dt
            }), null === (tt = pt.onOpened) || void 0 === tt || tt.call(pt))
          }
        });
        return Jt.current = At, At.arrive(), () => {
          window.removeEventListener("resize", Rt), At.dispose(), Lt && (! function(tt) {
            if (tt.frameMs.length < 10) return;
            const pt = [...tt.frameMs].sort(((tt, pt) => tt - pt)),
              ht = {
                frames: pt.length,
                medianFps: Math.round(1e3 / Math.max(pt[Math.floor(pt.length / 2)], 1)),
                p95FrameMs: Math.round(pt[Math.floor(.95 * pt.length)])
              };
            window.giftOpeningFrames = ht, console.info("[gift-opening] frames", ht)
          }(Lt), Lt.stop())
        }
      }), [Zt]);
      const Gp = () => {
          (0, Qt.e)(pt)
        },
        ep = () => {
          var tt;
          Yt || (0, Gt.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${dt}:${Pt}`
          }), null === (tt = Jt.current) || void 0 === tt || tt.skip()
        },
        kp = xt || Vt || zt,
        mp = "arrive" === Pt || "wait" === Pt || "charge" === Pt,
        Tp = "charge" === Pt || "reveal" === Pt || "card" === Pt || "wait" === Pt && kp,
        Op = {
          "--gift-tier": Nt[Mt]
        };
      return (0, qt.jsx)(kt.b, {
        className: "GiftOpeningScreen",
        close: "done" === Pt ? Gp : Tp ? ep : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, qt.jsxs)("div", {
          className: At()("GiftOpening", `GiftOpeningTier${Mt}`, `GiftOpeningPhase_${Pt}`, {
            GiftOpeningDrawn: xt
          }),
          style: Op,
          ref: Up.shake,
          children: [(0, qt.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, qt.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, qt.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, qt.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Up.beam
            }), (0, qt.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Up.character,
              children: [(0, qt.jsx)(Lt.Suspense, {
                fallback: null,
                children: (0, qt.jsx)(rt.d, {
                  ref: St,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: mp ? null : et.e.store.yaw,
                  onNoWebGl: () => {
                    ct(!0)
                  },
                  onReady: () => {
                    var tt, pt;
                    null === (tt = St.current) || void 0 === tt || tt.resetCamera(), null === (pt = St.current) || void 0 === pt || pt.setAllCosmetics(Wt.cosmetics)
                  },
                  onDrawn: () => {
                    Ht(!0)
                  }
                })
              }), (Vt || !mp && !xt) && (0, qt.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, qt.jsx)(ft.d, {
                  cosmetics: Wt.cosmetics
                })
              }), Wt.badge && (0, qt.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Wt.badge ? (0, qt.jsx)(Ot.f, {}) : (0, qt.jsx)(Tt.e, {
                  name: "bolt"
                })
              })]
            }), (0, qt.jsx)(It, {
              wrap: Dt,
              className: At()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Pt
              }),
              rootRef: Up.box,
              bodyRef: Up.body,
              lidRef: Up.lid,
              seamRef: Up.seam
            }), (0, qt.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Up.ring
            })]
          }), (0, qt.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Up.canvas
          }), (0, qt.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Up.flash
          }), mp && (0, qt.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, qt.jsx)("div", {
              className: "SmallTextBold",
              children: ht("giftOpening:sentYou", {
                name: ot.senderName
              })
            }), (0, qt.jsx)(jt, {
              gift: ot
            })]
          }), "wait" === Pt && kp && (0, qt.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: ht("giftOpening:tapToOpen")
          }), (0, qt.jsx)(Ct, {
            gift: ot,
            shown: "card" === Pt || "done" === Pt
          }), "done" !== Pt && (0, qt.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": ht("giftOpening:tapToOpen"),
            onClick: () => {
              var tt;
              ("wait" !== Pt || kp) && (null === (tt = Jt.current) || void 0 === tt || tt.tap())
            }
          }), Tp && (0, qt.jsxs)(mt.h, {
            className: "GiftOpeningSkip",
            onClick: ep,
            children: [ht("giftOpening:skip"), " ", (0, qt.jsx)(Tt.e, {
              name: "arrow-right"
            })]
          }), "done" === Pt && (0, qt.jsx)(lt, {
            gift: ot,
            preview: Yt,
            analyticsValue: dt,
            onReplay: () => {
              wt(Zt + 1)
            },
            onClose: Gp
          })]
        })
      })
    }
  },
  37510: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    const Lt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Rt = {
        ...Lt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      At = {
        player: Lt,
        store: Rt,
        showcase: {
          ...Rt,
          target: [0, 1.9, 0]
        }
      }
  },
  40324: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => et,
      g: () => bt,
      i: () => Ut
    });
    var Lt = ht(723),
      Rt = ht(3028);

    function At(tt) {
      return tt === (0, Rt.d)().fS ? (0, Rt.d)().LJ : tt
    }

    function bt(tt, pt) {
      const ht = At(pt);
      return String(ht) === String(tt.LJ) ? tt.LJ : ht
    }

    function Ut(tt) {
      return !(0, Lt.I)(tt) && At(tt) === (0, Rt.d)().LJ
    }
    const Gt = "gravity";

    function et() {
      return (0, Rt.d)().physics[Gt][1]
    }
  },
  40304: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ct
    });
    var Lt = ht(40308),
      Rt = ht(864),
      At = ht(7199),
      bt = ht(40312),
      Ut = ht(40321),
      Gt = ht(40366),
      et = ht(40324),
      kt = ht(441),
      mt = ht.n(kt),
      Tt = ht(3028),
      Ot = ht(40363),
      rt = ht(26),
      ft = ht(22),
      Kt = ht(40327),
      it = ht(40332),
      qt = ht(40334),
      ot = ht(40338),
      It = ht(40351),
      Qt = ht(40354),
      Yt = ht(40360);
    const Bt = new Set(["note"]);
    const Dt = {
      stop: () => Dt,
      fade: () => Dt,
      rate: () => Dt,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Dt,
      setPannerAttr: () => Dt,
      setPosition: () => Dt,
      setMuffle: () => Dt
    };
    class Mt {
      constructor(tt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Gt.i, this._howl = (0, Ut.countDecodesAs)(new At.Howl({
          src: [...(0, Lt.s)(tt).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = this._howl.play(bt.e);
        tt && this._howl.loop(!0, pt);
        let ht = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), pt);
        const Lt = {
          stop: () => {
            var tt;
            return null === (tt = this.liveHowl()) || void 0 === tt || tt.stop(pt), Lt
          },
          fade: (tt, ht, Rt) => {
            var At;
            return null === (At = this.liveHowl()) || void 0 === At || At.fade(tt, ht, Rt, pt), Lt
          },
          rate: tt => {
            var ht;
            return null === (ht = this.liveHowl()) || void 0 === ht || ht.rate(tt, pt), Lt
          },
          stopsAtOnce: () => this._howl.playing(pt) && !this._howl._playLock,
          isAlive: () => {
            const tt = this._howl._soundById(pt);
            return !this._loadFailed && !!tt && !tt._ended
          },
          getDurationMs: () => this._howl._soundById(pt) ? 1e3 * this._howl.duration(pt) / this._howl.rate(pt) : 0,
          getVolume: () => ht * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => ht,
          setRelativeVolume: tt => {
            var Rt;
            if (tt > 1) throw new Error("Volume should be <= 1");
            return ht = ft.b.get("soundOnFromAd") ? tt : 0, null === (Rt = this.liveHowl()) || void 0 === Rt || Rt.volume(Math.min(1, ht * this._volumeMultiplier.getTotalMultipliedVal()), pt), Lt
          },
          setPannerAttr: tt => {
            let {
              coneInnerAngle: ht,
              coneOuterAngle: Rt = 360,
              coneOuterGain: At,
              distanceModel: bt,
              maxDistance: Ut,
              panningModel: Gt,
              refDistance: et,
              rolloffFactor: kt
            } = tt;
            return this._setPannerAttr({
              id: pt,
              coneInnerAngle: ht,
              coneOuterAngle: Rt,
              coneOuterGain: At,
              distanceModel: bt,
              maxDistance: Ut,
              panningModel: Gt,
              refDistance: et,
              rolloffFactor: kt
            }), Lt
          },
          setPosition: tt => {
            var ht;
            return null === (ht = this.liveHowl()) || void 0 === ht || ht.pos(tt[2], tt[1], tt[0], pt), Lt
          },
          setMuffle: tt => {
            const ht = this.liveHowl();
            return ht && (0, Yt.e)(ht, pt, tt), Lt
          }
        };
        return Lt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, bt.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
      _setPannerAttr(tt) {
        let {
          id: pt,
          coneInnerAngle: ht = 360,
          coneOuterAngle: Lt = 360,
          coneOuterGain: Rt = 0,
          distanceModel: At = "inverse",
          maxDistance: bt = 1e3,
          panningModel: Ut = "HRTF",
          refDistance: Gt = Ot.k,
          rolloffFactor: et = 1
        } = tt;
        const kt = this.liveHowl();
        if (null === kt) return;
        kt.pannerAttr({
          coneOuterAngle: Lt
        }, pt);
        const mt = {
          coneInnerAngle: ht,
          coneOuterAngle: Lt,
          coneOuterGain: Rt,
          distanceModel: At,
          maxDistance: bt,
          panningModel: Ut,
          refDistance: Gt,
          rolloffFactor: et
        };
        kt.pannerAttr(mt, pt)
      }
    }
    const Ct = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Kt.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rt.m.subscribe("appManagerUpdated|soundVolume", (tt => {
          const pt = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const ht of pt) ht.setGlobalVolume(tt)
        }))
      }
      play(tt, pt) {
        var ht;
        let At, bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (ht = (0, Tt.d)()) || void 0 === ht ? void 0 : ht.LJ,
          Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ot.i,
          Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ot.k,
          kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var rt;
        (0, Tt.d)() ? At = !!Array.isArray(bt) || (0, et.b)(bt) !== (null === (rt = (0, Tt.d)()) || void 0 === rt ? void 0 : rt.LJ): At = !1;
        const ft = (0, Lt.i)(tt),
          it = this.loadSound(At ? this.spatialSounds : this.stereoSounds, tt);
        if (!At) {
          const tt = it.play(kt);
          return tt.setRelativeVolume(pt), tt
        }
        const qt = (0, Tt.d)(),
          ot = Array.isArray(bt) ? bt : qt.fC.EY(bt),
          It = qt.fC.EY(qt.LJ);
        if (!ot || mt().sqrDist(ot, It) > Ut * Ut) return Dt;
        let Yt;
        if (!kt) {
          if (!this.spatialVoices.admit({
              group: Bt.has(ft) ? null : (0, Kt.d)(tt),
              loudness: (0, Kt.c)(pt, mt().ub(ot, It), Gt),
              startMs: performance.now(),
              getDurationMs: () => {
                var tt, pt;
                return null !== (tt = null === (pt = Yt) || void 0 === pt ? void 0 : pt.getDurationMs()) && void 0 !== tt ? tt : 0
              },
              isAlive: () => {
                var tt, pt;
                return null !== (tt = null === (pt = Yt) || void 0 === pt ? void 0 : pt.isAlive()) && void 0 !== tt && tt
              },
              canStop: () => {
                var tt, pt;
                return null !== (tt = null === (pt = Yt) || void 0 === pt ? void 0 : pt.stopsAtOnce()) && void 0 !== tt && tt
              },
              stop: () => {
                var tt;
                null === (tt = Yt) || void 0 === tt || tt.stop()
              }
            })) return Dt
        }
        return Yt = it.play(kt), Yt.setRelativeVolume(pt), Yt.setPannerAttr({
          refDistance: Gt
        }), Yt.setPosition([ot[0], ot[1] + Rt.e.Di * Rt.e.playerEyeToHeightRatio, ot[2]]), !kt && (0, Qt.i)() && (0, Qt.f)(ft, tt, ot[0] - It[0], ot[2] - It[2]), Yt
      }
      preload(tt) {
        const pt = (0, Lt.o)(tt) ? [tt] : (0, Lt.u)(tt);
        if (0 === pt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const ht of pt) this.loadSound(this.stereoSounds, ht)
      }
      preloadAtIdle(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ot.e;
        const ht = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const Rt of ht) this.idlePreloads.add(Rt);
        const Lt = this.idlePreloadGeneration;
        (0, qt.e)(ht, {
          ...pt,
          pA: () => Lt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (pt) {
              return Promise.reject(pt)
            }
          }
        })
      }
      loadSound(tt, pt) {
        const ht = tt[pt];
        if (ht) return ht;
        const Rt = this.makeSound(tt, pt);
        for (const bt of null !== (At = (0, Lt.p)(pt)) && void 0 !== At ? At : []) {
          var At;
          tt[bt] || this.makeSound(tt, bt)
        }
        return Rt
      }
      makeSound(tt, pt) {
        (0, ot.f)(pt);
        const ht = new Mt(pt);
        return ht.setGlobalVolume(ft.b.get("soundVolume")), tt[pt] = ht, ht
      }
      freeSoundsAfterGame() {
        (0, It.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const tt of [this.stereoSounds, this.spatialSounds])
          for (const [pt, ht] of Object.entries(tt)) !it.b.has((0, Lt.i)(pt)) && ht.loaded() && (ht.unloadOnceIdle(), delete tt[pt])
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);