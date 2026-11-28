export const id = 228;
export const ids = [228];
export const modules = {
  37807: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      GiftOpening: () => Wj
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1204),
      Dt = bt(16),
      Qt = bt(1572),
      Ct = bt(35503),
      Jt = bt(5285),
      Vt = bt(1545),
      pt = bt(1434),
      It = bt(3310),
      Tt = bt(3697),
      nt = bt(3256),
      ot = bt(1136),
      rt = bt(4366),
      it = bt(1317);
    const Rt = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function zt(tt) {
      let {
        wrap: jt,
        className: bt,
        rootRef: dt,
        bodyRef: qt,
        lidRef: Wt,
        seamRef: Dt
      } = tt;
      const Qt = Rt[jt];
      return (0, it.jsxs)("div", {
        className: Kt()("GiftBox", `GiftBoxWrap_${jt}`, bt),
        ref: dt,
        children: [(0, it.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, it.jsxs)("div", {
          className: "GiftBoxBody",
          ref: qt,
          children: [(0, it.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, it.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Qt && (0, it.jsx)("span", {
                className: "GiftBoxPrint",
                children: Qt
              }), "blocks" === jt && (0, it.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, it.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, it.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, it.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, it.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, it.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Wt,
              children: [(0, it.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, it.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, it.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, it.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, it.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, it.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, it.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, it.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Dt
          })]
        })]
      })
    }
    var lt = bt(5054),
      Bt = bt(4245),
      Yt = bt(3001);

    function Nt(tt, jt) {
      const [bt] = jt.cosmeticPacks;
      return void 0 !== bt ? (0, Yt.k)(bt) : jt.superDays > 0 ? tt("paymentHistory:superRankDays", {
        count: jt.superDays
      }) : jt.hyperDays > 0 ? tt("paymentHistory:hyperRankDays", {
        count: jt.hyperDays
      }) : tt("paymentHistory:premiumCurrency", {
        count: jt.premiumCurrency
      })
    }

    function vt(tt) {
      var jt, bt;
      const {
        t: dt
      } = (0, Wt.J)(), qt = Bt.n.find((jt => jt.id === tt.message));
      return {
        message: void 0 === qt ? null : dt(qt.key, {
          name: tt.recipientName,
          level: null !== (jt = tt.senderLevel) && void 0 !== jt ? jt : 1,
          tier: null !== (bt = tt.tierLabel) && void 0 !== bt ? bt : ""
        }),
        level: null === tt.senderLevel || "levelFlex" === (null === qt || void 0 === qt ? void 0 : qt.kind) ? null : dt("giftOpening:gifterLevel", {
          level: tt.senderLevel
        })
      }
    }

    function Ot(tt) {
      let {
        gift: jt,
        shown: bt
      } = tt;
      const {
        t: dt
      } = (0, Wt.J)(), {
        message: qt,
        level: Dt
      } = vt(jt);
      return (0, it.jsxs)("div", {
        className: Kt()("GiftOpeningCard", {
          GiftOpeningCardShown: bt
        }),
        children: [(0, it.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Nt(dt, jt.items)
        }), null !== qt && (0, it.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: qt
        }), (0, it.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [jt.senderName, null !== Dt && ` \xb7 ${Dt}`]
        })]
      })
    }

    function St(tt) {
      let {
        gift: jt
      } = tt;
      const {
        message: bt,
        level: dt
      } = vt(jt);
      return (0, it.jsxs)(it.Fragment, {
        children: [null !== bt && (0, it.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${bt}"`
        }), null !== dt && (0, it.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: dt
        })]
      })
    }

    function Mt(tt) {
      let {
        gift: jt,
        preview: bt,
        analyticsValue: dt,
        onReplay: qt,
        onClose: Kt
      } = tt;
      const {
        t: Ct
      } = (0, Wt.J)(), {
        gameState: Jt
      } = (0, Dt.m)(["gameState"]), It = !bt && jt.items.cosmeticPacks.length > 0 && !(0, Dt.g)(Jt);
      return (0, it.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [bt && (0, it.jsxs)(Vt.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: qt,
          children: [(0, it.jsx)(pt.d, {
            name: "rotate-right"
          }), " ", Ct("giftOpening:replay")]
        }), It && (0, it.jsx)(Vt.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Qt.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: dt
            }), (0, Yt.r)(), Kt()
          },
          children: Ct("general:customize")
        }), (0, it.jsx)(Vt.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !It,
          touchPressOn: "pointerup",
          onClick: Kt,
          children: Ct(bt ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Ht = bt(37812);
    const ct = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      st = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      mt = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function et(tt, jt) {
      return "sting" === tt ? ct[jt] : st[tt]
    }

    function Ut(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Ht.e.play(et(tt, jt), mt[tt]).rate(Math.pow(2, 2 * bt / 12))
      } catch (dt) {
        console.warn("[gift-opening] a sound failed to play", dt)
      }
    }
    const Gt = "cubic-bezier(0.22, 1, 0.36, 1)";
    class xt {
      constructor(tt, jt) {
        this.parts = tt, this.options = jt, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(tt) {
        this.phase = tt, this.options.onPhase(tt)
      }
      at(tt, jt) {
        this.timers.push(setTimeout(jt, tt))
      }
      animate(tt, jt, bt) {
        this.animations.push(tt.animate(jt, {
          fill: "forwards",
          ...bt
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: tt,
          reducedMotion: jt
        } = this.options, bt = jt ? [{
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
        this.animate(this.parts.body, bt, {
          duration: jt ? 200 : tt.arriveMs,
          fill: "none"
        }), this.at(jt ? 200 : tt.arriveMs, (() => {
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
        }), Ut("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: tt,
          tier: jt,
          fx: bt
        } = this.options;
        this.setPhase("charge");
        const dt = tt.wobbles,
          qt = tt.burstAt,
          Kt = (tt.chargeMs - 80) / dt.length,
          Wt = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / qt
          }];
        dt.forEach(((tt, bt) => {
          const dt = 80 + bt * Kt;
          Wt.push({
            transform: `rotate(${tt}deg) translateX(${.3*tt}px)`,
            offset: (dt + .3 * Kt) / qt
          }), Wt.push({
            transform: `rotate(${-tt}deg) translateX(${.3*-tt}px)`,
            offset: (dt + .75 * Kt) / qt
          }), this.at(dt, (() => {
            Ut("wobble", jt, bt)
          }))
        })), Wt.push({
          transform: "rotate(0deg)",
          offset: tt.chargeMs / qt
        }), Wt.push({
          transform: "scale(1.12, 0.84)",
          offset: (tt.chargeMs + 40) / qt
        }), Wt.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Wt, {
          duration: qt
        });
        const Dt = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        dt.forEach(((tt, jt) => {
          const bt = (jt + 1) / (dt.length + .5);
          Dt.push({
            opacity: bt,
            transform: `translate(-50%, -50%) scale(${.7+.5*bt})`,
            offset: (80 + (jt + 1) * Kt) / qt
          })
        })), Dt.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Dt, {
          duration: qt,
          easing: "linear"
        });
        const Qt = this.parts.box.querySelector(".GiftBoxCracks");
        Qt && this.animate(Qt, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: qt,
          easing: "steps(3, end)"
        });
        const {
          x: Ct,
          y: Jt
        } = this.boxCentre();
        null === bt || void 0 === bt || bt.charge(Ct, Jt, tt.chargeMs), this.at(qt, (() => {
          this.burst(qt)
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
          timeline: jt,
          tier: bt,
          fx: dt
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const qt = jt => Math.max(0, jt - tt),
          Kt = {
            duration: 620,
            easing: Gt
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Kt);
        for (const Ct of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Ct, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Kt);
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
            easing: Gt
          }), jt.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: jt.flashAlpha,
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
            easing: Gt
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
            easing: Gt
          }), jt.kickPx > 0) {
          const tt = jt.kickPx;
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
        Ut("pop", bt), Ut("sparkle", bt, 2);
        const {
          x: Wt,
          y: Dt,
          floorY: Qt
        } = this.boxCentre();
        null === dt || void 0 === dt || dt.burst(Wt, Dt, jt.burstParticles, Qt), this.at(qt(jt.revealAt), (() => {
          this.reveal()
        })), this.at(qt(jt.cardAt), (() => {
          this.setPhase("card")
        })), this.at(qt(jt.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: tt,
          tier: jt,
          fx: bt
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
          easing: Gt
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
        }), Ut("sting", jt), null === bt || void 0 === bt || bt.linger(this.boxCentre().x, tt.buttonsAt - tt.revealAt + 1500, tt.rain)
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
    const ht = {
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

    function Pt(tt) {
      const jt = Zt[tt];
      return {
        ...jt,
        burstAt: jt.chargeMs + jt.hitStopMs
      }
    }
    const ut = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function gt(tt, jt, bt) {
      const dt = document.createElement("canvas"),
        qt = Math.ceil(tt * jt);
      dt.width = qt, dt.height = qt;
      const Kt = dt.getContext("2d");
      return Kt && bt(Kt, qt), {
        image: dt
      }
    }

    function Xt(tt, jt) {
      return gt(16, jt, ((jt, bt) => {
        jt.fillStyle = tt, jt.fillRect(.3 * bt, 0, .4 * bt, bt)
      }))
    }

    function Et(tt, jt, bt) {
      return gt(14, bt, ((bt, dt) => {
        bt.fillStyle = jt, bt.fillRect(0, 0, dt, dt), bt.fillStyle = tt, bt.fillRect(0, 0, dt, .35 * dt)
      }))
    }

    function Ft(tt, jt) {
      return gt(18, jt, ((jt, bt) => {
        jt.fillStyle = tt, jt.beginPath(), jt.moveTo(bt / 2, 0), jt.lineTo(.85 * bt, .55 * bt), jt.lineTo(bt / 2, bt), jt.lineTo(.2 * bt, .45 * bt), jt.closePath(), jt.fill(), jt.fillStyle = "rgba(255,255,255,0.55)", jt.beginPath(), jt.moveTo(bt / 2, 0), jt.lineTo(.6 * bt, .5 * bt), jt.lineTo(.2 * bt, .45 * bt), jt.closePath(), jt.fill()
      }))
    }

    function yt(tt, jt) {
      return gt(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, jt, ((jt, bt) => {
        const dt = bt / 2;
        jt.fillStyle = tt, jt.beginPath();
        for (let tt = 0; tt < 10; tt++) {
          const bt = tt % 2 === 0 ? dt : .45 * dt,
            qt = -Math.PI / 2 + tt * Math.PI / 5;
          jt.lineTo(dt + Math.cos(qt) * bt, dt + Math.sin(qt) * bt)
        }
        jt.closePath(), jt.fill()
      }))
    }

    function Lt(tt, jt) {
      return gt(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, jt, ((jt, bt) => {
        const dt = jt.createRadialGradient(bt / 2, bt / 2, 0, bt / 2, bt / 2, bt / 2);
        dt.addColorStop(0, "rgba(255,255,255,1)"), dt.addColorStop(.25, tt), dt.addColorStop(1, "rgba(0,0,0,0)"), jt.fillStyle = dt, jt.fillRect(0, 0, bt, bt)
      }))
    }
    const kt = {
      classic: tt => [Xt("#e63946", tt), Xt("#ffffff", tt), Xt("#ffd166", tt), Xt("#2a9d8f", tt), yt("#ffd166", tt, 14)],
      blocks: tt => [Et("#6abe30", "#8a5a33", tt), Et("#8a5a33", "#6d4426", tt), Et("#9da3a6", "#7b8083", tt), Et("#7ff3f0", "#3fb7c0", tt)],
      gems: tt => [Ft("#b673ff", tt), Ft("#ff7ad9", tt), Ft("#6fe0ff", tt), Ft("#ffffff", tt)],
      stars: tt => [yt("#fff6b0", tt), yt("#ffffff", tt, 14), yt("#9fd0ff", tt, 12), Lt("#9fd0ff", tt, 16)],
      legend: tt => [Xt("#ffc83d", tt), Xt("#ff5d8f", tt), Xt("#5ab8ff", tt), Xt("#7cf29a", tt), yt("#ffc83d", tt), yt("#fff4c2", tt, 14)],
      sweater: tt => [Lt("#ffffff", tt, 18), Lt("#dff3ff", tt, 12), yt("#ffffff", tt, 12)],
      festive: tt => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((jt => function(tt, jt) {
        return gt(26, jt, ((jt, bt) => {
          jt.font = `${Math.round(.8*bt)}px sans-serif`, jt.textAlign = "center", jt.textBaseline = "middle", jt.fillText(tt, bt / 2, bt / 2 + .05 * bt)
        }))
      }(jt, tt)))
    };
    const ft = {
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
      gems: {
        gravity: 900,
        speed: [420, 820],
        lifeMs: [800, 1200],
        drag: .3,
        bounce: !1,
        flutter: !1
      },
      stars: {
        gravity: 350,
        speed: [260, 560],
        lifeMs: [1100, 1600],
        drag: .25,
        bounce: !1,
        flutter: !1
      },
      legend: {
        gravity: 800,
        speed: [420, 860],
        lifeMs: [1100, 1600],
        drag: .3,
        bounce: !1,
        flutter: !0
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

    function wt(tt) {
      let [jt, bt] = tt;
      return jt + Math.random() * (bt - jt)
    }

    function At(tt) {
      return tt[Math.floor(Math.random() * tt.length)]
    }
    class tj {
      constructor(tt, jt) {
        var bt, dt, qt;
        this.canvas = tt, this.options = jt, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.BJ = tt => {
          const jt = Math.min(tt - this.lastAt, 50);
          this.lastAt = tt, this.spawnLingering(jt), this.step(jt), this.draw();
          const bt = tt < this.embersUntil || tt < this.rainUntil;
          this.frame = this.particles.length > 0 || bt ? requestAnimationFrame(this.BJ) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = tt.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, jt.phone ? 1.5 : 2), this.sprites = (bt = jt.wrap, dt = ut[jt.tier], qt = this.scale, {
          burst: kt[bt](qt),
          spark: Lt(dt, qt),
          rain: [yt("#ffc83d", qt, 16), Xt("#ffc83d", qt), Xt("#fff1b8", qt)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: tt,
          clientHeight: jt
        } = this.canvas;
        this.canvas.width = Math.round(tt * this.scale), this.canvas.height = Math.round(jt * this.scale)
      }
      count(tt) {
        return Math.round(this.options.phone ? tt / 2 : tt)
      }
      add(tt) {
        this.particles.push({
          motion: "fall",
          vU: 0,
          rU: 0,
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
      charge(tt, jt, bt) {
        for (let dt = 0; dt < this.count(18 + 8 * this.options.tier); dt++) {
          const dt = Math.random() * Math.PI * 2,
            qt = wt([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: tt,
            y: jt,
            fromX: tt + Math.cos(dt) * qt,
            fromY: jt + Math.sin(dt) * qt,
            size: wt([.5, 1]),
            lifeMs: bt * wt([.55, 1]),
            additive: !0
          })
        }
      }
      burst(tt, jt, bt, dt) {
        const qt = ft[this.options.wrap];
        for (let Kt = 0; Kt < this.count(bt); Kt++) {
          const bt = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Kt = wt(qt.speed);
          this.add({
            sprite: At(this.sprites.burst),
            x: tt + 30 * (Math.random() - .5),
            y: jt,
            vU: Math.cos(bt) * Kt,
            rU: Math.sin(bt) * Kt,
            gravity: qt.gravity,
            drag: qt.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: qt.flutter ? wt([8, 16]) : 0,
            size: wt([.7, 1.15]),
            lifeMs: wt(qt.lifeMs),
            floorY: qt.bounce ? dt : 1 / 0
          })
        }
        for (let Kt = 0; Kt < this.count(16 + 8 * this.options.tier); Kt++) {
          const bt = Math.random() * Math.PI * 2,
            dt = wt([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: tt,
            y: jt,
            vU: Math.cos(bt) * dt,
            rU: Math.sin(bt) * dt,
            gravity: 200,
            drag: .05,
            size: wt([.4, .9]),
            lifeMs: wt([350, 700]),
            additive: !0
          })
        }
      }
      linger(tt, jt, bt) {
        const dt = performance.now();
        this.embersX = tt, this.embersUntil = dt + jt, this.rainUntil = bt ? dt + Math.min(jt, 1800) : 0, this.wake()
      }
      spawnLingering(tt) {
        const {
          clientWidth: jt,
          clientHeight: bt
        } = this.canvas, dt = performance.now(), qt = (dt < this.embersUntil ? this.count(14) : 0) + (dt < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += qt * tt / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, dt < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: At(this.sprites.rain),
          x: Math.random() * jt,
          y: -20,
          vU: 60 * (Math.random() - .5),
          rU: wt([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: wt([6, 12]),
          size: wt([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(jt, 420),
          y: bt * wt([.55, .8]),
          vU: 20 * (Math.random() - .5),
          rU: -wt([30, 70]),
          drag: .6,
          size: wt([.3, .6]),
          lifeMs: wt([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.BJ), this.canvas.style.visibility = "visible")
      }
      step(tt) {
        const jt = tt / 1e3;
        let bt = 0;
        for (const dt of this.particles)
          if (dt.ageMs += tt, !(dt.ageMs >= dt.lifeMs)) {
            if ("converge" === dt.motion) {
              const tt = dt.ageMs / dt.lifeMs,
                jt = tt * tt * tt;
              dt.x = dt.fromX + (dt.toX - dt.fromX) * jt, dt.y = dt.fromY + (dt.toY - dt.fromY) * jt
            } else {
              const tt = Math.pow(1 - dt.drag, jt);
              dt.vU *= tt, dt.rU = dt.rU * tt + dt.gravity * jt, dt.x += dt.vU * jt, dt.y += dt.rU * jt, dt.y > dt.floorY && dt.rU > 0 && (dt.y = dt.floorY, dt.rU *= -.35, dt.vU *= .6, dt.floorY = 1 / 0)
            }
            dt.rotation += dt.spin * jt, dt.flutter += dt.flutterSpeed * jt, this.particles[bt++] = dt
          } this.particles.length = bt
      }
      draw() {
        const tt = this.context;
        if (tt) {
          tt.setTransform(1, 0, 0, 1, 0, 0), tt.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const jt of this.particles) {
            const bt = jt.ageMs / jt.lifeMs,
              dt = "converge" === jt.motion ? .35 + .65 * bt : Math.min(1, 4 * (1 - bt)),
              qt = jt.size,
              Kt = Math.cos(jt.rotation) * qt,
              Wt = Math.sin(jt.rotation) * qt,
              Dt = 0 === jt.flutterSpeed ? 1 : Math.cos(jt.flutter);
            tt.globalAlpha = dt, tt.globalCompositeOperation = jt.additive ? "lighter" : "source-over", tt.setTransform(Kt * Dt, Wt * Dt, -Wt, Kt, jt.x * this.scale, jt.y * this.scale);
            const {
              image: Qt
            } = jt.sprite;
            tt.drawImage(Qt, -Qt.width / 2, -Qt.height / 2)
          }
          tt.globalAlpha = 1, tt.globalCompositeOperation = "source-over"
        }
      }
    }
    var jj = bt(3241),
      bj = bt(1649),
      dj = bt(1653),
      qj = bt(3199);
    const Kj = 5e3;

    function Wj(tt) {
      let {
        request: jt
      } = tt;
      const {
        t: bt
      } = (0, Wt.J)(), {
        userContext: qt
      } = (0, ot.d)(), {
        gift: Rt,
        preview: Yt
      } = jt, {
        isTouchScreen: Nt
      } = (0, Dt.m)(["isTouchScreen"]), vt = function(tt) {
        var jt;
        const bt = Bt.p.find((jt => jt.id === tt));
        return null !== (jt = null === bt || void 0 === bt ? void 0 : bt.id) && void 0 !== jt ? jt : "classic"
      }(Rt.wrap), ct = (st = Rt.gems) >= ht[3] ? 3 : st >= ht[2] ? 2 : 1;
      var st;
      const mt = `${vt}:t${ct}`,
        [Ut] = (0, dt.useState)((() => function(tt, jt) {
          const [bt] = tt.cosmeticPacks;
          let dt = null;
          if ((0, jj.g)(tt) ? dt = "rank" : void 0 === bt && tt.premiumCurrency > 0 && (dt = "gems"), void 0 === bt) return {
            cosmetics: jt,
            badge: dt
          };
          const qt = (0, bj.g)(bt),
            Kt = void 0 === qt ? void 0 : dj.c[qt];
          if (void 0 !== Kt) return {
            cosmetics: Kt.cosmetics,
            badge: dt
          };
          const Wt = {
              ...jt
            },
            Dt = new Set;
          for (const Qt of (0, qj.j)(bt)) {
            const [tt, jt] = Qt.split("|");
            Dt.has(tt) || (Dt.add(tt), Wt[tt] = jt)
          }
          return {
            cosmetics: Wt,
            badge: dt
          }
        }(Rt.items, {
          ...qt.getPlayerCosmetics()
        }))),
        [Gt, Zt] = (0, dt.useState)("arrive"),
        [gt, Xt] = (0, dt.useState)(0),
        [Et, Ft] = (0, dt.useState)(!1),
        [yt, Lt] = (0, dt.useState)(!1),
        [kt, ft] = (0, dt.useState)(!1),
        wt = (0, dt.useRef)(null),
        At = (0, dt.useRef)(null),
        Wj = {
          box: (0, dt.useRef)(null),
          body: (0, dt.useRef)(null),
          lid: (0, dt.useRef)(null),
          seam: (0, dt.useRef)(null),
          character: (0, dt.useRef)(null),
          ring: (0, dt.useRef)(null),
          beam: (0, dt.useRef)(null),
          flash: (0, dt.useRef)(null),
          shake: (0, dt.useRef)(null),
          canvas: (0, dt.useRef)(null)
        };
      (0, rt.f)("paused"), (0, dt.useEffect)((() => {
        const tt = setTimeout((() => {
          ft(!0)
        }), Kj);
        return () => {
          clearTimeout(tt)
        }
      }), []), (0, dt.useEffect)((() => {
        const tt = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          bt = Wj.canvas.current,
          dt = bt && !tt ? new tj(bt, {
            wrap: vt,
            tier: ct,
            phone: Nt
          }) : null,
          qt = () => {
            null === dt || void 0 === dt || dt.resize()
          };
        window.addEventListener("resize", qt),
          function(tt) {
            for (const jt of ["wobble", "pop", "sparkle", "sting"]) Ht.e.preload(et(jt, tt))
          }(ct), Zt("arrive");
        const Kt = new xt({
          box: Wj.box.current,
          body: Wj.body.current,
          lid: Wj.lid.current,
          seam: Wj.seam.current,
          character: Wj.character.current,
          ring: Wj.ring.current,
          beam: Wj.beam.current,
          flash: Wj.flash.current,
          shake: Wj.shake.current
        }, {
          tier: ct,
          timeline: Pt(ct),
          reducedMotion: tt,
          fx: dt,
          onPhase: Zt,
          onOpened: () => {
            var tt;
            Yt || ((0, Qt.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: mt
            }), null === (tt = jt.onOpened) || void 0 === tt || tt.call(jt))
          }
        });
        return At.current = Kt, Kt.arrive(), () => {
          window.removeEventListener("resize", qt), Kt.dispose(), dt && (! function(tt) {
            if (tt.frameMs.length < 10) return;
            const jt = [...tt.frameMs].sort(((tt, jt) => tt - jt)),
              bt = {
                frames: jt.length,
                medianFps: Math.round(1e3 / Math.max(jt[Math.floor(jt.length / 2)], 1)),
                p95FrameMs: Math.round(jt[Math.floor(.95 * jt.length)])
              };
            window.giftOpeningFrames = bt, console.info("[gift-opening] frames", bt)
          }(dt), dt.stop())
        }
      }), [gt]);
      const Dj = () => {
          (0, lt.c)(jt)
        },
        aj = () => {
          var tt;
          Yt || (0, Qt.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${mt}:${Gt}`
          }), null === (tt = At.current) || void 0 === tt || tt.skip()
        },
        Qj = Et || yt || kt,
        Cj = "arrive" === Gt || "wait" === Gt || "charge" === Gt,
        Jj = "charge" === Gt || "reveal" === Gt || "card" === Gt || "wait" === Gt && Qj,
        Vj = {
          "--gift-tier": ut[ct]
        };
      return (0, it.jsx)(Jt.b, {
        className: "GiftOpeningScreen",
        close: "done" === Gt ? Dj : Jj ? aj : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, it.jsxs)("div", {
          className: Kt()("GiftOpening", `GiftOpeningTier${ct}`, `GiftOpeningPhase_${Gt}`, {
            GiftOpeningDrawn: Et
          }),
          style: Vj,
          ref: Wj.shake,
          children: [(0, it.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, it.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, it.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, it.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Wj.beam
            }), (0, it.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Wj.character,
              children: [(0, it.jsx)(dt.Suspense, {
                fallback: null,
                children: (0, it.jsx)(Tt.b, {
                  ref: wt,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: Cj ? null : Ct.b.store.yaw,
                  onNoWebGl: () => {
                    Lt(!0)
                  },
                  onReady: () => {
                    var tt, jt;
                    null === (tt = wt.current) || void 0 === tt || tt.resetCamera(), null === (jt = wt.current) || void 0 === jt || jt.setAllCosmetics(Ut.cosmetics)
                  },
                  onDrawn: () => {
                    Ft(!0)
                  }
                })
              }), (yt || !Cj && !Et) && (0, it.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, it.jsx)(nt.c, {
                  cosmetics: Ut.cosmetics
                })
              }), Ut.badge && (0, it.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Ut.badge ? (0, it.jsx)(It.c, {}) : (0, it.jsx)(pt.d, {
                  name: "bolt"
                })
              })]
            }), (0, it.jsx)(zt, {
              wrap: vt,
              className: Kt()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Gt
              }),
              rootRef: Wj.box,
              bodyRef: Wj.body,
              lidRef: Wj.lid,
              seamRef: Wj.seam
            }), (0, it.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Wj.ring
            })]
          }), (0, it.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Wj.canvas
          }), (0, it.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Wj.flash
          }), Cj && (0, it.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, it.jsx)("div", {
              className: "SmallTextBold",
              children: bt("giftOpening:sentYou", {
                name: Rt.senderName
              })
            }), (0, it.jsx)(St, {
              gift: Rt
            })]
          }), "wait" === Gt && Qj && (0, it.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: bt("giftOpening:tapToOpen")
          }), (0, it.jsx)(Ot, {
            gift: Rt,
            shown: "card" === Gt || "done" === Gt
          }), "done" !== Gt && (0, it.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": bt("giftOpening:tapToOpen"),
            onClick: () => {
              var tt;
              ("wait" !== Gt || Qj) && (null === (tt = At.current) || void 0 === tt || tt.tap())
            }
          }), Jj && (0, it.jsxs)(Vt.j, {
            className: "GiftOpeningSkip",
            onClick: aj,
            children: [bt("giftOpening:skip"), " ", (0, it.jsx)(pt.d, {
              name: "arrow-right"
            })]
          }), "done" === Gt && (0, it.jsx)(Mt, {
            gift: Rt,
            preview: Yt,
            analyticsValue: mt,
            onReplay: () => {
              Xt(gt + 1)
            },
            onClose: Dj
          })]
        })
      })
    }
  },
  35510: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => qt,
      g: () => Vt
    });
    var dt = bt(1653);

    function qt(tt) {
      var jt;
      return {
        ...Dt.store,
        yaw: Dt.store.yaw + (null !== (jt = dt.c[tt].previewYaw) && void 0 !== jt ? jt : 0)
      }
    }
    const Kt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Wt = {
        ...Kt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Dt = {
        player: Kt,
        store: Wt,
        showcase: {
          ...Wt,
          target: [0, 1.9, 0]
        }
      };

    function Qt(tt, jt) {
      tt instanceof Promise ? tt.then(jt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : jt(tt)
    }
    class Ct {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var jt;
        this.view = tt, null === (jt = this.opened) || void 0 === jt || jt.show(tt)
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Jt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, jt;
        return null !== (tt = null === (jt = this.opened) || void 0 === jt ? void 0 : jt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, jt) {
        var bt;
        null === (bt = this.opened) || void 0 === bt || bt.setCosmetic(tt, jt)
      }
      setNametag(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setNametag(tt)
      }
      playEmote(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.playEmote(tt)
      }
      setOrbit(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var jt;
        await this.ready, await (null === (jt = this.opened) || void 0 === jt ? void 0 : jt.untilDrawn(tt))
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Vt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ct(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ct(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ct(this.current().openMobLineup(tt))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, jt) {
        return new Jt(this.current().openCharacter(tt, jt))
      }
    }
  },
  35503: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt.b,
      c: () => dt.e,
      g: () => dt.g
    });
    var dt = bt(35510);
    class qt {
      constructor(tt) {
        this.load = tt, this.loaded = null, this.loading = null
      }
      run(tt) {
        return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
          throw this.loading = null, tt
        })), this.loading.then(tt))
      }
    }
    class Kt {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(311)]).then((() => bt(42909))))), this.characterScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(177), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(225), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(280), bt.e(184)]).then((() => bt(43012)))))
      }
      openMob(tt) {
        return this.mobScene.run((jt => jt.openMobPreview(tt)))
      }
      openPet(tt) {
        return this.mobScene.run((jt => jt.openPetPreview(tt)))
      }
      openMobLineup(tt) {
        return this.mobScene.run((jt => jt.openMobLineupPreview(tt)))
      }
      openCharacter(tt, jt) {
        return this.characterScene.run((bt => bt.openCharacterPreview(tt, jt)))
      }
    }
    dt.g.setDefaultHost((() => new Kt))
  },
  37833: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => Qt,
      d: () => Wt
    });
    var dt = bt(645),
      qt = bt(2381);

    function Kt(tt) {
      return tt === (0, qt.g)().mG ? (0, qt.g)().xG : tt
    }

    function Wt(tt) {
      return !(0, dt.C)(tt) && Kt(tt) === (0, qt.g)().xG
    }
    const Dt = "gravity";

    function Qt() {
      return (0, qt.g)().physics[Dt][1]
    }
  },
  37812: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Nt
    });
    var dt = bt(37816),
      qt = bt(182),
      Kt = bt(5645),
      Wt = bt(37825),
      Dt = bt(37829),
      Qt = bt(37872),
      Ct = bt(37833),
      Jt = bt(365),
      Vt = bt.n(Jt),
      pt = bt(2381),
      It = bt(37864),
      Tt = bt(19),
      nt = bt(16),
      ot = bt(37836),
      rt = bt(37840),
      it = bt(37846),
      Rt = bt(37851),
      zt = bt(37856);
    const lt = new Set(["note"]);
    const Bt = {
      stop: () => Bt,
      fade: () => Bt,
      rate: () => Bt,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Bt,
      setPannerAttr: () => Bt,
      setPosition: () => Bt
    };
    class Yt {
      constructor(tt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Qt.i, this._howl = (0, Dt.countDecodesAs)(new Kt.Howl({
          src: [...(0, dt.p)(tt).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = this._howl.play(Wt.d);
        tt && this._howl.loop(!0, jt);
        let bt = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), jt);
        const dt = {
          stop: () => {
            var tt;
            return null === (tt = this.liveHowl()) || void 0 === tt || tt.stop(jt), dt
          },
          fade: (tt, bt, qt) => {
            var Kt;
            return null === (Kt = this.liveHowl()) || void 0 === Kt || Kt.fade(tt, bt, qt, jt), dt
          },
          rate: tt => {
            var bt;
            return null === (bt = this.liveHowl()) || void 0 === bt || bt.rate(tt, jt), dt
          },
          stopsAtOnce: () => this._howl.playing(jt) && !this._howl._playLock,
          isAlive: () => {
            const tt = this._howl._soundById(jt);
            return !this._loadFailed && !!tt && !tt._ended
          },
          getDurationMs: () => this._howl._soundById(jt) ? 1e3 * this._howl.duration(jt) / this._howl.rate(jt) : 0,
          getVolume: () => bt * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => bt,
          setRelativeVolume: tt => {
            var qt;
            if (tt > 1) throw new Error("Volume should be <= 1");
            return bt = nt.e.get("soundOnFromAd") ? tt : 0, null === (qt = this.liveHowl()) || void 0 === qt || qt.volume(Math.min(1, bt * this._volumeMultiplier.getTotalMultipliedVal()), jt), dt
          },
          setPannerAttr: tt => {
            let {
              coneInnerAngle: bt,
              coneOuterAngle: qt = 360,
              coneOuterGain: Kt,
              distanceModel: Wt,
              maxDistance: Dt,
              panningModel: Qt,
              refDistance: Ct,
              rolloffFactor: Jt
            } = tt;
            return this._setPannerAttr({
              id: jt,
              coneInnerAngle: bt,
              coneOuterAngle: qt,
              coneOuterGain: Kt,
              distanceModel: Wt,
              maxDistance: Dt,
              panningModel: Qt,
              refDistance: Ct,
              rolloffFactor: Jt
            }), dt
          },
          setPosition: tt => {
            var bt;
            return null === (bt = this.liveHowl()) || void 0 === bt || bt.pos(tt[2], tt[1], tt[0], jt), dt
          }
        };
        return dt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Wt.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
      _setPannerAttr(tt) {
        let {
          id: jt,
          coneInnerAngle: bt = 360,
          coneOuterAngle: dt = 360,
          coneOuterGain: qt = 0,
          distanceModel: Kt = "inverse",
          maxDistance: Wt = 1e3,
          panningModel: Dt = "HRTF",
          refDistance: Qt = It.k,
          rolloffFactor: Ct = 1
        } = tt;
        const Jt = this.liveHowl();
        if (null === Jt) return;
        Jt.pannerAttr({
          coneOuterAngle: dt
        }, jt);
        const Vt = {
          coneInnerAngle: bt,
          coneOuterAngle: dt,
          coneOuterGain: qt,
          distanceModel: Kt,
          maxDistance: Wt,
          panningModel: Dt,
          refDistance: Qt,
          rolloffFactor: Ct
        };
        Jt.pannerAttr(Vt, jt)
      }
    }
    const Nt = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ot.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Tt.k.subscribe("appManagerUpdated|soundVolume", (tt => {
          const jt = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const bt of jt) bt.setGlobalVolume(tt)
        }))
      }
      play(tt, jt) {
        var bt;
        let Kt, Wt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (bt = (0, pt.g)()) || void 0 === bt ? void 0 : bt.xG,
          Dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : It.i,
          Qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : It.k,
          Jt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Tt;
        (0, pt.g)() ? Kt = !!Array.isArray(Wt) || (0, Ct.b)(Wt) !== (null === (Tt = (0, pt.g)()) || void 0 === Tt ? void 0 : Tt.xG): Kt = !1;
        const nt = (0, dt.h)(tt),
          rt = this.loadSound(Kt ? this.spatialSounds : this.stereoSounds, tt);
        if (!Kt) {
          const tt = rt.play(Jt);
          return tt.setRelativeVolume(jt), tt
        }
        const it = (0, pt.g)(),
          Rt = Array.isArray(Wt) ? Wt : it.lN.zB(Wt),
          Yt = it.lN.zB(it.xG);
        if (!Rt || Vt().sqrDist(Rt, Yt) > Dt * Dt) return Bt;
        let Nt;
        if (!Jt) {
          if (!this.spatialVoices.admit({
              group: lt.has(nt) ? null : (0, ot.g)(tt),
              loudness: (0, ot.c)(jt, Vt().OW(Rt, Yt), Qt),
              startMs: performance.now(),
              getDurationMs: () => {
                var tt, jt;
                return null !== (tt = null === (jt = Nt) || void 0 === jt ? void 0 : jt.getDurationMs()) && void 0 !== tt ? tt : 0
              },
              isAlive: () => {
                var tt, jt;
                return null !== (tt = null === (jt = Nt) || void 0 === jt ? void 0 : jt.isAlive()) && void 0 !== tt && tt
              },
              canStop: () => {
                var tt, jt;
                return null !== (tt = null === (jt = Nt) || void 0 === jt ? void 0 : jt.stopsAtOnce()) && void 0 !== tt && tt
              },
              stop: () => {
                var tt;
                null === (tt = Nt) || void 0 === tt || tt.stop()
              }
            })) return Bt
        }
        return Nt = rt.play(Jt), Nt.setRelativeVolume(jt), Nt.setPannerAttr({
          refDistance: Qt
        }), Nt.setPosition([Rt[0], Rt[1] + qt.e.ao * qt.e.playerEyeToHeightRatio, Rt[2]]), !Jt && (0, zt.f)() && (0, zt.e)(nt, tt, Rt[0] - Yt[0], Rt[2] - Yt[2]), Nt
      }
      preload(tt) {
        const jt = (0, dt.k)(tt) ? [tt] : (0, dt.q)(tt);
        if (0 === jt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const bt of jt) this.loadSound(this.stereoSounds, bt)
      }
      preloadAtIdle(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.e;
        const bt = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const qt of bt) this.idlePreloads.add(qt);
        const dt = this.idlePreloadGeneration;
        (0, it.e)(bt, {
          ...jt,
          Gt: () => dt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (jt) {
              return Promise.reject(jt)
            }
          }
        })
      }
      loadSound(tt, jt) {
        const bt = tt[jt];
        if (bt) return bt;
        const qt = this.makeSound(tt, jt);
        for (const Wt of null !== (Kt = (0, dt.n)(jt)) && void 0 !== Kt ? Kt : []) {
          var Kt;
          tt[Wt] || this.makeSound(tt, Wt)
        }
        return qt
      }
      makeSound(tt, jt) {
        (0, Rt.f)(jt);
        const bt = new Yt(jt);
        return bt.setGlobalVolume(nt.e.get("soundVolume")), tt[jt] = bt, bt
      }
      freeSoundsAfterGame() {
        this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const tt of [this.stereoSounds, this.spatialSounds])
          for (const [jt, bt] of Object.entries(tt)) !rt.b.has((0, dt.h)(jt)) && bt.loaded() && (bt.unloadOnceIdle(), delete tt[jt])
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);