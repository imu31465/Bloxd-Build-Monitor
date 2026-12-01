export const id = 231;
export const ids = [231];
export const modules = {
  38766: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      GiftOpening: () => hH
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1360),
      Jx = Ox(17),
      tx = Ox(1803),
      Sx = Ox(36041),
      Dx = Ox(5633),
      ox = Ox(1778),
      ix = Ox(1641),
      Xx = Ox(3579),
      Ix = Ox(3926),
      jx = Ox(3536),
      Nx = Ox(1289),
      Ax = Ox(4642),
      fx = Ox(1484);
    const Tx = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function ax(xx) {
      let {
        wrap: Hx,
        className: Ox,
        rootRef: rx,
        bodyRef: Kx,
        lidRef: cx,
        seamRef: Jx
      } = xx;
      const tx = Tx[Hx];
      return (0, fx.jsxs)("div", {
        className: hx()("GiftBox", `GiftBoxWrap_${Hx}`, Ox),
        ref: rx,
        children: [(0, fx.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, fx.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Kx,
          children: [(0, fx.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, fx.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [tx && (0, fx.jsx)("span", {
                className: "GiftBoxPrint",
                children: tx
              }), "blocks" === Hx && (0, fx.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, fx.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, fx.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, fx.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, fx.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, fx.jsxs)("div", {
              className: "GiftBoxLid",
              ref: cx,
              children: [(0, fx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, fx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, fx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, fx.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, fx.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, fx.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, fx.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, fx.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Jx
          })]
        })]
      })
    }
    var Px = Ox(5385),
      zx = Ox(4521),
      Wx = Ox(3407);

    function Yx(xx, Hx) {
      const [Ox] = Hx.cosmeticPacks;
      return void 0 !== Ox ? (0, Wx.j)(Ox) : Hx.superDays > 0 ? xx("paymentHistory:superRankDays", {
        count: Hx.superDays
      }) : Hx.hyperDays > 0 ? xx("paymentHistory:hyperRankDays", {
        count: Hx.hyperDays
      }) : xx("paymentHistory:premiumCurrency", {
        count: Hx.premiumCurrency
      })
    }

    function Fx(xx) {
      var Hx, Ox;
      const {
        t: rx
      } = (0, cx.D)(), Kx = zx.m.find((Hx => Hx.id === xx.message));
      return {
        message: void 0 === Kx ? null : rx(Kx.key, {
          name: xx.recipientName,
          level: null !== (Hx = xx.senderLevel) && void 0 !== Hx ? Hx : 1,
          tier: null !== (Ox = xx.tierLabel) && void 0 !== Ox ? Ox : ""
        }),
        level: null === xx.senderLevel || "levelFlex" === (null === Kx || void 0 === Kx ? void 0 : Kx.kind) ? null : rx("giftOpening:gifterLevel", {
          level: xx.senderLevel
        })
      }
    }

    function ux(xx) {
      let {
        gift: Hx,
        shown: Ox
      } = xx;
      const {
        t: rx
      } = (0, cx.D)(), {
        message: Kx,
        level: Jx
      } = Fx(Hx);
      return (0, fx.jsxs)("div", {
        className: hx()("GiftOpeningCard", {
          GiftOpeningCardShown: Ox
        }),
        children: [(0, fx.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Yx(rx, Hx.items)
        }), null !== Kx && (0, fx.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Kx
        }), (0, fx.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [Hx.senderName, null !== Jx && ` \xb7 ${Jx}`]
        })]
      })
    }

    function dx(xx) {
      let {
        gift: Hx
      } = xx;
      const {
        message: Ox,
        level: rx
      } = Fx(Hx);
      return (0, fx.jsxs)(fx.Fragment, {
        children: [null !== Ox && (0, fx.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${Ox}"`
        }), null !== rx && (0, fx.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: rx
        })]
      })
    }

    function Gx(xx) {
      let {
        gift: Hx,
        preview: Ox,
        analyticsValue: rx,
        onReplay: Kx,
        onClose: hx
      } = xx;
      const {
        t: Sx
      } = (0, cx.D)(), {
        gameState: Dx
      } = (0, Jx.k)(["gameState"]), Xx = !Ox && Hx.items.cosmeticPacks.length > 0 && !(0, Jx.d)(Dx);
      return (0, fx.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Ox && (0, fx.jsxs)(ox.g, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Kx,
          children: [(0, fx.jsx)(ix.e, {
            name: "rotate-right"
          }), " ", Sx("giftOpening:replay")]
        }), Xx && (0, fx.jsx)(ox.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, tx.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: rx
            }), (0, Wx.n)(), hx()
          },
          children: Sx("general:customize")
        }), (0, fx.jsx)(ox.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Xx,
          touchPressOn: "pointerup",
          onClick: hx,
          children: Sx(Ox ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var bx = Ox(38770);
    const Mx = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Qx = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      mx = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function sx(xx, Hx) {
      return "sting" === xx ? Mx[Hx] : Qx[xx]
    }

    function nx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        bx.b.play(sx(xx, Hx), mx[xx]).rate(Math.pow(2, 2 * Ox / 12))
      } catch (rx) {
        console.warn("[gift-opening] a sound failed to play", rx)
      }
    }
    const lx = "cubic-bezier(0.22, 1, 0.36, 1)";
    class ex {
      constructor(xx, Hx) {
        this.parts = xx, this.options = Hx, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(xx) {
        this.phase = xx, this.options.onPhase(xx)
      }
      at(xx, Hx) {
        this.timers.push(setTimeout(Hx, xx))
      }
      animate(xx, Hx, Ox) {
        this.animations.push(xx.animate(Hx, {
          fill: "forwards",
          ...Ox
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: xx,
          reducedMotion: Hx
        } = this.options, Ox = Hx ? [{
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
        this.animate(this.parts.body, Ox, {
          duration: Hx ? 200 : xx.arriveMs,
          fill: "none"
        }), this.at(Hx ? 200 : xx.arriveMs, (() => {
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
        }), nx("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: xx,
          tier: Hx,
          fx: Ox
        } = this.options;
        this.setPhase("charge");
        const rx = xx.wobbles,
          Kx = xx.burstAt,
          hx = (xx.chargeMs - 80) / rx.length,
          cx = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Kx
          }];
        rx.forEach(((xx, Ox) => {
          const rx = 80 + Ox * hx;
          cx.push({
            transform: `rotate(${xx}deg) translateX(${.3*xx}px)`,
            offset: (rx + .3 * hx) / Kx
          }), cx.push({
            transform: `rotate(${-xx}deg) translateX(${.3*-xx}px)`,
            offset: (rx + .75 * hx) / Kx
          }), this.at(rx, (() => {
            nx("wobble", Hx, Ox)
          }))
        })), cx.push({
          transform: "rotate(0deg)",
          offset: xx.chargeMs / Kx
        }), cx.push({
          transform: "scale(1.12, 0.84)",
          offset: (xx.chargeMs + 40) / Kx
        }), cx.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, cx, {
          duration: Kx
        });
        const Jx = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        rx.forEach(((xx, Hx) => {
          const Ox = (Hx + 1) / (rx.length + .5);
          Jx.push({
            opacity: Ox,
            transform: `translate(-50%, -50%) scale(${.7+.5*Ox})`,
            offset: (80 + (Hx + 1) * hx) / Kx
          })
        })), Jx.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Jx, {
          duration: Kx,
          easing: "linear"
        });
        const tx = this.parts.box.querySelector(".GiftBoxCracks");
        tx && this.animate(tx, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Kx,
          easing: "steps(3, end)"
        });
        const {
          x: Sx,
          y: Dx
        } = this.boxCentre();
        null === Ox || void 0 === Ox || Ox.charge(Sx, Dx, xx.chargeMs), this.at(Kx, (() => {
          this.burst(Kx)
        }))
      }
      boxCentre() {
        const xx = this.parts.box.getBoundingClientRect();
        return {
          x: xx.left + xx.width / 2,
          y: xx.top + .45 * xx.height,
          floorY: xx.bottom
        }
      }
      burst(xx) {
        const {
          timeline: Hx,
          tier: Ox,
          fx: rx
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Kx = Hx => Math.max(0, Hx - xx),
          hx = {
            duration: 620,
            easing: lx
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], hx);
        for (const Sx of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Sx, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], hx);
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
            easing: lx
          }), Hx.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Hx.flashAlpha,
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
            easing: lx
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
            easing: lx
          }), Hx.kickPx > 0) {
          const xx = Hx.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${xx}px, ${-xx}px)`
          }, {
            transform: `translate(${.7*-xx}px, ${.5*xx}px)`
          }, {
            transform: `translate(${.4*xx}px, ${.3*xx}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        nx("pop", Ox), nx("sparkle", Ox, 2);
        const {
          x: cx,
          y: Jx,
          floorY: tx
        } = this.boxCentre();
        null === rx || void 0 === rx || rx.burst(cx, Jx, Hx.burstParticles, tx), this.at(Kx(Hx.revealAt), (() => {
          this.reveal()
        })), this.at(Kx(Hx.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Kx(Hx.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: xx,
          tier: Hx,
          fx: Ox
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
          easing: lx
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
        }), nx("sting", Hx), null === Ox || void 0 === Ox || Ox.linger(this.boxCentre().x, xx.buttonsAt - xx.revealAt + 1500, xx.rain)
      }
      skip() {
        var xx;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (xx = this.options.fx) || void 0 === xx || xx.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const xx of this.animations) xx.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const xx of this.timers) clearTimeout(xx);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const px = {
      2: 500,
      3: 1200
    };
    const Ex = {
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

    function Rx(xx) {
      const Hx = Ex[xx];
      return {
        ...Hx,
        burstAt: Hx.chargeMs + Hx.hitStopMs
      }
    }
    const Ux = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function qx(xx, Hx, Ox) {
      const rx = document.createElement("canvas"),
        Kx = Math.ceil(xx * Hx);
      rx.width = Kx, rx.height = Kx;
      const hx = rx.getContext("2d");
      return hx && Ox(hx, Kx), {
        image: rx
      }
    }

    function Lx(xx, Hx) {
      return qx(16, Hx, ((Hx, Ox) => {
        Hx.fillStyle = xx, Hx.fillRect(.3 * Ox, 0, .4 * Ox, Ox)
      }))
    }

    function Vx(xx, Hx, Ox) {
      return qx(14, Ox, ((Ox, rx) => {
        Ox.fillStyle = Hx, Ox.fillRect(0, 0, rx, rx), Ox.fillStyle = xx, Ox.fillRect(0, 0, rx, .35 * rx)
      }))
    }

    function wx(xx, Hx) {
      return qx(18, Hx, ((Hx, Ox) => {
        Hx.fillStyle = xx, Hx.beginPath(), Hx.moveTo(Ox / 2, 0), Hx.lineTo(.85 * Ox, .55 * Ox), Hx.lineTo(Ox / 2, Ox), Hx.lineTo(.2 * Ox, .45 * Ox), Hx.closePath(), Hx.fill(), Hx.fillStyle = "rgba(255,255,255,0.55)", Hx.beginPath(), Hx.moveTo(Ox / 2, 0), Hx.lineTo(.6 * Ox, .5 * Ox), Hx.lineTo(.2 * Ox, .45 * Ox), Hx.closePath(), Hx.fill()
      }))
    }

    function Bx(xx, Hx) {
      return qx(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Hx, ((Hx, Ox) => {
        const rx = Ox / 2;
        Hx.fillStyle = xx, Hx.beginPath();
        for (let xx = 0; xx < 10; xx++) {
          const Ox = xx % 2 === 0 ? rx : .45 * rx,
            Kx = -Math.PI / 2 + xx * Math.PI / 5;
          Hx.lineTo(rx + Math.cos(Kx) * Ox, rx + Math.sin(Kx) * Ox)
        }
        Hx.closePath(), Hx.fill()
      }))
    }

    function Zx(xx, Hx) {
      return qx(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Hx, ((Hx, Ox) => {
        const rx = Hx.createRadialGradient(Ox / 2, Ox / 2, 0, Ox / 2, Ox / 2, Ox / 2);
        rx.addColorStop(0, "rgba(255,255,255,1)"), rx.addColorStop(.25, xx), rx.addColorStop(1, "rgba(0,0,0,0)"), Hx.fillStyle = rx, Hx.fillRect(0, 0, Ox, Ox)
      }))
    }
    const gx = {
      classic: xx => [Lx("#e63946", xx), Lx("#ffffff", xx), Lx("#ffd166", xx), Lx("#2a9d8f", xx), Bx("#ffd166", xx, 14)],
      blocks: xx => [Vx("#6abe30", "#8a5a33", xx), Vx("#8a5a33", "#6d4426", xx), Vx("#9da3a6", "#7b8083", xx), Vx("#7ff3f0", "#3fb7c0", xx)],
      gems: xx => [wx("#b673ff", xx), wx("#ff7ad9", xx), wx("#6fe0ff", xx), wx("#ffffff", xx)],
      stars: xx => [Bx("#fff6b0", xx), Bx("#ffffff", xx, 14), Bx("#9fd0ff", xx, 12), Zx("#9fd0ff", xx, 16)],
      legend: xx => [Lx("#ffc83d", xx), Lx("#ff5d8f", xx), Lx("#5ab8ff", xx), Lx("#7cf29a", xx), Bx("#ffc83d", xx), Bx("#fff4c2", xx, 14)],
      sweater: xx => [Zx("#ffffff", xx, 18), Zx("#dff3ff", xx, 12), Bx("#ffffff", xx, 12)],
      festive: xx => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Hx => function(xx, Hx) {
        return qx(26, Hx, ((Hx, Ox) => {
          Hx.font = `${Math.round(.8*Ox)}px sans-serif`, Hx.textAlign = "center", Hx.textBaseline = "middle", Hx.fillText(xx, Ox / 2, Ox / 2 + .05 * Ox)
        }))
      }(Hx, xx)))
    };
    const Cx = {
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

    function kx(xx) {
      let [Hx, Ox] = xx;
      return Hx + Math.random() * (Ox - Hx)
    }

    function yx(xx) {
      return xx[Math.floor(Math.random() * xx.length)]
    }
    class vx {
      constructor(xx, Hx) {
        var Ox, rx, Kx;
        this.canvas = xx, this.options = Hx, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.xi = xx => {
          const Hx = Math.min(xx - this.lastAt, 50);
          this.lastAt = xx, this.spawnLingering(Hx), this.step(Hx), this.draw();
          const Ox = xx < this.embersUntil || xx < this.rainUntil;
          this.frame = this.particles.length > 0 || Ox ? requestAnimationFrame(this.xi) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = xx.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Hx.phone ? 1.5 : 2), this.sprites = (Ox = Hx.wrap, rx = Ux[Hx.tier], Kx = this.scale, {
          burst: gx[Ox](Kx),
          spark: Zx(rx, Kx),
          rain: [Bx("#ffc83d", Kx, 16), Lx("#ffc83d", Kx), Lx("#fff1b8", Kx)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: xx,
          clientHeight: Hx
        } = this.canvas;
        this.canvas.width = Math.round(xx * this.scale), this.canvas.height = Math.round(Hx * this.scale)
      }
      count(xx) {
        return Math.round(this.options.phone ? xx / 2 : xx)
      }
      add(xx) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          sA: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: xx.x,
          fromY: xx.y,
          toX: xx.x,
          toY: xx.y,
          floorY: 1 / 0,
          additive: !1,
          ...xx,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(xx, Hx, Ox) {
        for (let rx = 0; rx < this.count(18 + 8 * this.options.tier); rx++) {
          const rx = Math.random() * Math.PI * 2,
            Kx = kx([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: xx,
            y: Hx,
            fromX: xx + Math.cos(rx) * Kx,
            fromY: Hx + Math.sin(rx) * Kx,
            size: kx([.5, 1]),
            lifeMs: Ox * kx([.55, 1]),
            additive: !0
          })
        }
      }
      burst(xx, Hx, Ox, rx) {
        const Kx = Cx[this.options.wrap];
        for (let hx = 0; hx < this.count(Ox); hx++) {
          const Ox = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            hx = kx(Kx.speed);
          this.add({
            sprite: yx(this.sprites.burst),
            x: xx + 30 * (Math.random() - .5),
            y: Hx,
            vx: Math.cos(Ox) * hx,
            sA: Math.sin(Ox) * hx,
            gravity: Kx.gravity,
            drag: Kx.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Kx.flutter ? kx([8, 16]) : 0,
            size: kx([.7, 1.15]),
            lifeMs: kx(Kx.lifeMs),
            floorY: Kx.bounce ? rx : 1 / 0
          })
        }
        for (let hx = 0; hx < this.count(16 + 8 * this.options.tier); hx++) {
          const Ox = Math.random() * Math.PI * 2,
            rx = kx([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: xx,
            y: Hx,
            vx: Math.cos(Ox) * rx,
            sA: Math.sin(Ox) * rx,
            gravity: 200,
            drag: .05,
            size: kx([.4, .9]),
            lifeMs: kx([350, 700]),
            additive: !0
          })
        }
      }
      linger(xx, Hx, Ox) {
        const rx = performance.now();
        this.embersX = xx, this.embersUntil = rx + Hx, this.rainUntil = Ox ? rx + Math.min(Hx, 1800) : 0, this.wake()
      }
      spawnLingering(xx) {
        const {
          clientWidth: Hx,
          clientHeight: Ox
        } = this.canvas, rx = performance.now(), Kx = (rx < this.embersUntil ? this.count(14) : 0) + (rx < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Kx * xx / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, rx < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: yx(this.sprites.rain),
          x: Math.random() * Hx,
          y: -20,
          vx: 60 * (Math.random() - .5),
          sA: kx([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: kx([6, 12]),
          size: kx([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Hx, 420),
          y: Ox * kx([.55, .8]),
          vx: 20 * (Math.random() - .5),
          sA: -kx([30, 70]),
          drag: .6,
          size: kx([.3, .6]),
          lifeMs: kx([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var xx;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (xx = this.context) || void 0 === xx || xx.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.xi), this.canvas.style.visibility = "visible")
      }
      step(xx) {
        const Hx = xx / 1e3;
        let Ox = 0;
        for (const rx of this.particles)
          if (rx.ageMs += xx, !(rx.ageMs >= rx.lifeMs)) {
            if ("converge" === rx.motion) {
              const xx = rx.ageMs / rx.lifeMs,
                Hx = xx * xx * xx;
              rx.x = rx.fromX + (rx.toX - rx.fromX) * Hx, rx.y = rx.fromY + (rx.toY - rx.fromY) * Hx
            } else {
              const xx = Math.pow(1 - rx.drag, Hx);
              rx.vx *= xx, rx.sA = rx.sA * xx + rx.gravity * Hx, rx.x += rx.vx * Hx, rx.y += rx.sA * Hx, rx.y > rx.floorY && rx.sA > 0 && (rx.y = rx.floorY, rx.sA *= -.35, rx.vx *= .6, rx.floorY = 1 / 0)
            }
            rx.rotation += rx.spin * Hx, rx.flutter += rx.flutterSpeed * Hx, this.particles[Ox++] = rx
          } this.particles.length = Ox
      }
      draw() {
        const xx = this.context;
        if (xx) {
          xx.setTransform(1, 0, 0, 1, 0, 0), xx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Hx of this.particles) {
            const Ox = Hx.ageMs / Hx.lifeMs,
              rx = "converge" === Hx.motion ? .35 + .65 * Ox : Math.min(1, 4 * (1 - Ox)),
              Kx = Hx.size,
              hx = Math.cos(Hx.rotation) * Kx,
              cx = Math.sin(Hx.rotation) * Kx,
              Jx = 0 === Hx.flutterSpeed ? 1 : Math.cos(Hx.flutter);
            xx.globalAlpha = rx, xx.globalCompositeOperation = Hx.additive ? "lighter" : "source-over", xx.setTransform(hx * Jx, cx * Jx, -cx, hx, Hx.x * this.scale, Hx.y * this.scale);
            const {
              image: tx
            } = Hx.sprite;
            xx.drawImage(tx, -tx.width / 2, -tx.height / 2)
          }
          xx.globalAlpha = 1, xx.globalCompositeOperation = "source-over"
        }
      }
    }
    var xH = Ox(3347),
      HH = Ox(1892),
      OH = Ox(1898),
      rH = Ox(3312);
    const KH = 5e3;

    function hH(xx) {
      let {
        request: Hx
      } = xx;
      const {
        t: Ox
      } = (0, cx.D)(), {
        userContext: Kx
      } = (0, Nx.b)(), {
        gift: Tx,
        preview: Wx
      } = Hx, {
        isTouchScreen: Yx
      } = (0, Jx.k)(["isTouchScreen"]), Fx = function(xx) {
        var Hx;
        const Ox = zx.o.find((Hx => Hx.id === xx));
        return null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.id) && void 0 !== Hx ? Hx : "classic"
      }(Tx.wrap), Mx = (Qx = Tx.gems) >= px[3] ? 3 : Qx >= px[2] ? 2 : 1;
      var Qx;
      const mx = `${Fx}:t${Mx}`,
        [nx] = (0, rx.useState)((() => function(xx, Hx) {
          const [Ox] = xx.cosmeticPacks;
          let rx = null;
          if ((0, xH.g)(xx) ? rx = "rank" : void 0 === Ox && xx.premiumCurrency > 0 && (rx = "gems"), void 0 === Ox) return {
            cosmetics: Hx,
            badge: rx
          };
          const Kx = (0, HH.h)(Ox),
            hx = void 0 === Kx ? void 0 : OH.d[Kx];
          if (void 0 !== hx) return {
            cosmetics: hx.cosmetics,
            badge: rx
          };
          const cx = {
              ...Hx
            },
            Jx = new Set;
          for (const tx of (0, rH.j)(Ox)) {
            const [xx, Hx] = tx.split("|");
            Jx.has(xx) || (Jx.add(xx), cx[xx] = Hx)
          }
          return {
            cosmetics: cx,
            badge: rx
          }
        }(Tx.items, {
          ...Kx.getPlayerCosmetics()
        }))),
        [lx, Ex] = (0, rx.useState)("arrive"),
        [qx, Lx] = (0, rx.useState)(0),
        [Vx, wx] = (0, rx.useState)(!1),
        [Bx, Zx] = (0, rx.useState)(!1),
        [gx, Cx] = (0, rx.useState)(!1),
        kx = (0, rx.useRef)(null),
        yx = (0, rx.useRef)(null),
        hH = {
          box: (0, rx.useRef)(null),
          body: (0, rx.useRef)(null),
          lid: (0, rx.useRef)(null),
          seam: (0, rx.useRef)(null),
          character: (0, rx.useRef)(null),
          ring: (0, rx.useRef)(null),
          beam: (0, rx.useRef)(null),
          flash: (0, rx.useRef)(null),
          shake: (0, rx.useRef)(null),
          canvas: (0, rx.useRef)(null)
        };
      (0, Ax.e)("paused"), (0, rx.useEffect)((() => {
        const xx = setTimeout((() => {
          Cx(!0)
        }), KH);
        return () => {
          clearTimeout(xx)
        }
      }), []), (0, rx.useEffect)((() => {
        const xx = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          Ox = hH.canvas.current,
          rx = Ox && !xx ? new vx(Ox, {
            wrap: Fx,
            tier: Mx,
            phone: Yx
          }) : null,
          Kx = () => {
            null === rx || void 0 === rx || rx.resize()
          };
        window.addEventListener("resize", Kx),
          function(xx) {
            for (const Hx of ["wobble", "pop", "sparkle", "sting"]) bx.b.preload(sx(Hx, xx))
          }(Mx), Ex("arrive");
        const hx = new ex({
          box: hH.box.current,
          body: hH.body.current,
          lid: hH.lid.current,
          seam: hH.seam.current,
          character: hH.character.current,
          ring: hH.ring.current,
          beam: hH.beam.current,
          flash: hH.flash.current,
          shake: hH.shake.current
        }, {
          tier: Mx,
          timeline: Rx(Mx),
          reducedMotion: xx,
          fx: rx,
          onPhase: Ex,
          onOpened: () => {
            var xx;
            Wx || ((0, tx.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: mx
            }), null === (xx = Hx.onOpened) || void 0 === xx || xx.call(Hx))
          }
        });
        return yx.current = hx, hx.arrive(), () => {
          window.removeEventListener("resize", Kx), hx.dispose(), rx && (! function(xx) {
            if (xx.frameMs.length < 10) return;
            const Hx = [...xx.frameMs].sort(((xx, Hx) => xx - Hx)),
              Ox = {
                frames: Hx.length,
                medianFps: Math.round(1e3 / Math.max(Hx[Math.floor(Hx.length / 2)], 1)),
                p95FrameMs: Math.round(Hx[Math.floor(.95 * Hx.length)])
              };
            window.giftOpeningFrames = Ox, console.info("[gift-opening] frames", Ox)
          }(rx), rx.stop())
        }
      }), [qx]);
      const cH = () => {
          (0, Px.c)(Hx)
        },
        JH = () => {
          var xx;
          Wx || (0, tx.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${mx}:${lx}`
          }), null === (xx = yx.current) || void 0 === xx || xx.skip()
        },
        tH = Vx || Bx || gx,
        SH = "arrive" === lx || "wait" === lx || "charge" === lx,
        DH = "charge" === lx || "reveal" === lx || "card" === lx || "wait" === lx && tH,
        oH = {
          "--gift-tier": Ux[Mx]
        };
      return (0, fx.jsx)(Dx.e, {
        className: "GiftOpeningScreen",
        close: "done" === lx ? cH : DH ? JH : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, fx.jsxs)("div", {
          className: hx()("GiftOpening", `GiftOpeningTier${Mx}`, `GiftOpeningPhase_${lx}`, {
            GiftOpeningDrawn: Vx
          }),
          style: oH,
          ref: hH.shake,
          children: [(0, fx.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, fx.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, fx.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, fx.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: hH.beam
            }), (0, fx.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: hH.character,
              children: [(0, fx.jsx)(rx.Suspense, {
                fallback: null,
                children: (0, fx.jsx)(Ix.b, {
                  ref: kx,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: SH ? null : Sx.b.store.yaw,
                  onNoWebGl: () => {
                    Zx(!0)
                  },
                  onReady: () => {
                    var xx, Hx;
                    null === (xx = kx.current) || void 0 === xx || xx.resetCamera(), null === (Hx = kx.current) || void 0 === Hx || Hx.setAllCosmetics(nx.cosmetics)
                  },
                  onDrawn: () => {
                    wx(!0)
                  }
                })
              }), (Bx || !SH && !Vx) && (0, fx.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, fx.jsx)(jx.b, {
                  cosmetics: nx.cosmetics
                })
              }), nx.badge && (0, fx.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === nx.badge ? (0, fx.jsx)(Xx.f, {}) : (0, fx.jsx)(ix.e, {
                  name: "bolt"
                })
              })]
            }), (0, fx.jsx)(ax, {
              wrap: Fx,
              className: hx()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === lx
              }),
              rootRef: hH.box,
              bodyRef: hH.body,
              lidRef: hH.lid,
              seamRef: hH.seam
            }), (0, fx.jsx)("div", {
              className: "GiftOpeningRing",
              ref: hH.ring
            })]
          }), (0, fx.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: hH.canvas
          }), (0, fx.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: hH.flash
          }), SH && (0, fx.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, fx.jsx)("div", {
              className: "SmallTextBold",
              children: Ox("giftOpening:sentYou", {
                name: Tx.senderName
              })
            }), (0, fx.jsx)(dx, {
              gift: Tx
            })]
          }), "wait" === lx && tH && (0, fx.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Ox("giftOpening:tapToOpen")
          }), (0, fx.jsx)(ux, {
            gift: Tx,
            shown: "card" === lx || "done" === lx
          }), "done" !== lx && (0, fx.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Ox("giftOpening:tapToOpen"),
            onClick: () => {
              var xx;
              ("wait" !== lx || tH) && (null === (xx = yx.current) || void 0 === xx || xx.tap())
            }
          }), DH && (0, fx.jsxs)(ox.h, {
            className: "GiftOpeningSkip",
            onClick: JH,
            children: [Ox("giftOpening:skip"), " ", (0, fx.jsx)(ix.e, {
              name: "arrow-right"
            })]
          }), "done" === lx && (0, fx.jsx)(Gx, {
            gift: Tx,
            preview: Wx,
            analyticsValue: mx,
            onReplay: () => {
              Lx(qx + 1)
            },
            onClose: cH
          })]
        })
      })
    }
  },
  36047: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => Kx,
      i: () => ox
    });
    var rx = Ox(1898);

    function Kx(xx) {
      var Hx;
      return {
        ...Jx.store,
        yaw: Jx.store.yaw + (null !== (Hx = rx.d[xx].previewYaw) && void 0 !== Hx ? Hx : 0)
      }
    }
    const hx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      cx = {
        ...hx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Jx = {
        player: hx,
        store: cx,
        showcase: {
          ...cx,
          target: [0, 1.9, 0]
        }
      };

    function tx(xx, Hx) {
      xx instanceof Promise ? xx.then(Hx).catch((xx => {
        console.error("Couldn't open the preview", xx)
      })) : Hx(xx)
    }
    class Sx {
      constructor(xx) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
        }))
      }
      show(xx) {
        var Hx;
        this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
      }
      resize(xx, Hx) {
        var Ox;
        this.size = {
          width: xx,
          height: Hx
        }, null === (Ox = this.opened) || void 0 === Ox || Ox.resize(xx, Hx)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    class Dx {
      constructor(xx) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), tx(xx, (xx => {
          this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
      }
      setCosmetic(xx, Hx) {
        var Ox;
        null === (Ox = this.opened) || void 0 === Ox || Ox.setCosmetic(xx, Hx)
      }
      setNametag(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setNametag(xx)
      }
      playEmote(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.playEmote(xx)
      }
      setOrbit(xx) {
        var Hx;
        null === (Hx = this.opened) || void 0 === Hx || Hx.setOrbit(xx)
      }
      resetCamera() {
        var xx;
        null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
      }
      async untilDrawn(xx) {
        var Hx;
        await this.ready, await (null === (Hx = this.opened) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
      }
      resize() {
        for (var xx, Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        this.size = Ox, null === (xx = this.opened) || void 0 === xx || xx.resize(...Ox)
      }
      close() {
        var xx;
        this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
      }
    }
    const ox = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(xx) {
        this.host = xx
      }
      setDefaultHost(xx) {
        this.makeDefault = xx
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(xx) {
        return new Sx(this.current().openMob(xx))
      }
      openPet(xx) {
        return new Sx(this.current().openPet(xx))
      }
      openMobLineup(xx) {
        return new Sx(this.current().openMobLineup(xx))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(xx, Hx) {
        return new Dx(this.current().openCharacter(xx, Hx))
      }
    }
  },
  36041: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx.e,
      d: () => rx.g,
      h: () => rx.i
    });
    var rx = Ox(36047);
    class Kx {
      constructor(xx) {
        this.load = xx, this.loaded = null, this.loading = null
      }
      run(xx) {
        return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
          throw this.loading = null, xx
        })), this.loading.then(xx))
      }
    }
    class hx {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(181)]).then((() => Ox(43679))))), this.characterScene = new Kx((() => Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(296), Ox.e(114), Ox.e(297), Ox.e(90), Ox.e(87), Ox.e(294), Ox.e(88), Ox.e(89), Ox.e(304), Ox.e(298), Ox.e(303), Ox.e(301), Ox.e(293), Ox.e(316), Ox.e(173), Ox.e(268), Ox.e(285), Ox.e(299), Ox.e(302), Ox.e(92), Ox.e(227), Ox.e(261), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(91), Ox.e(286), Ox.e(180)]).then((() => Ox(43778)))))
      }
      openMob(xx) {
        return this.mobScene.run((Hx => Hx.openMobPreview(xx)))
      }
      openPet(xx) {
        return this.mobScene.run((Hx => Hx.openPetPreview(xx)))
      }
      openMobLineup(xx) {
        return this.mobScene.run((Hx => Hx.openMobLineupPreview(xx)))
      }
      openCharacter(xx, Hx) {
        return this.characterScene.run((Ox => Ox.openCharacterPreview(xx, Hx)))
      }
    }
    rx.i.setDefaultHost((() => new hx))
  },
  38790: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      e: () => Sx,
      f: () => cx,
      g: () => Jx
    });
    var rx = Ox(730),
      Kx = Ox(2650);

    function hx(xx) {
      return xx === (0, Kx.f)().dL ? (0, Kx.f)().sL : xx
    }

    function cx(xx, Hx) {
      const Ox = hx(Hx);
      return String(Ox) === String(xx.sL) ? xx.sL : Ox
    }

    function Jx(xx) {
      return !(0, rx.O)(xx) && hx(xx) === (0, Kx.f)().sL
    }
    const tx = "gravity";

    function Sx() {
      return (0, Kx.f)().physics[tx][1]
    }
  },
  38770: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Fx
    });
    var rx = Ox(38772),
      Kx = Ox(212),
      hx = Ox(6030),
      cx = Ox(38781),
      Jx = Ox(38787),
      tx = Ox(38840),
      Sx = Ox(38790),
      Dx = Ox(422),
      ox = Ox.n(Dx),
      ix = Ox(2650),
      Xx = Ox(38831),
      Ix = Ox(21),
      jx = Ox(17),
      Nx = Ox(38795),
      Ax = Ox(38802),
      fx = Ox(38806),
      Tx = Ox(38813),
      ax = Ox(38823),
      Px = Ox(38825);
    const zx = new Set(["note"]);
    const Wx = {
      stop: () => Wx,
      fade: () => Wx,
      rate: () => Wx,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Wx,
      setPannerAttr: () => Wx,
      setPosition: () => Wx
    };
    class Yx {
      constructor(xx) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new tx.l, this._howl = (0, Jx.countDecodesAs)(new hx.Howl({
          src: [...(0, rx.v)(xx).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = this._howl.play(cx.c);
        xx && this._howl.loop(!0, Hx);
        let Ox = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Hx);
        const rx = {
          stop: () => {
            var xx;
            return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(Hx), rx
          },
          fade: (xx, Ox, Kx) => {
            var hx;
            return null === (hx = this.liveHowl()) || void 0 === hx || hx.fade(xx, Ox, Kx, Hx), rx
          },
          rate: xx => {
            var Ox;
            return null === (Ox = this.liveHowl()) || void 0 === Ox || Ox.rate(xx, Hx), rx
          },
          stopsAtOnce: () => this._howl.playing(Hx) && !this._howl._playLock,
          isAlive: () => {
            const xx = this._howl._soundById(Hx);
            return !this._loadFailed && !!xx && !xx._ended
          },
          getDurationMs: () => this._howl._soundById(Hx) ? 1e3 * this._howl.duration(Hx) / this._howl.rate(Hx) : 0,
          getVolume: () => Ox * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Ox,
          setRelativeVolume: xx => {
            var Kx;
            if (xx > 1) throw new Error("Volume should be <= 1");
            return Ox = jx.b.get("soundOnFromAd") ? xx : 0, null === (Kx = this.liveHowl()) || void 0 === Kx || Kx.volume(Math.min(1, Ox * this._volumeMultiplier.getTotalMultipliedVal()), Hx), rx
          },
          setPannerAttr: xx => {
            let {
              coneInnerAngle: Ox,
              coneOuterAngle: Kx = 360,
              coneOuterGain: hx,
              distanceModel: cx,
              maxDistance: Jx,
              panningModel: tx,
              refDistance: Sx,
              rolloffFactor: Dx
            } = xx;
            return this._setPannerAttr({
              id: Hx,
              coneInnerAngle: Ox,
              coneOuterAngle: Kx,
              coneOuterGain: hx,
              distanceModel: cx,
              maxDistance: Jx,
              panningModel: tx,
              refDistance: Sx,
              rolloffFactor: Dx
            }), rx
          },
          setPosition: xx => {
            var Ox;
            return null === (Ox = this.liveHowl()) || void 0 === Ox || Ox.pos(xx[2], xx[1], xx[0], Hx), rx
          }
        };
        return rx
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, cx.d)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(xx) {
        this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
      }
      _setPannerAttr(xx) {
        let {
          id: Hx,
          coneInnerAngle: Ox = 360,
          coneOuterAngle: rx = 360,
          coneOuterGain: Kx = 0,
          distanceModel: hx = "inverse",
          maxDistance: cx = 1e3,
          panningModel: Jx = "HRTF",
          refDistance: tx = Xx.d,
          rolloffFactor: Sx = 1
        } = xx;
        const Dx = this.liveHowl();
        if (null === Dx) return;
        Dx.pannerAttr({
          coneOuterAngle: rx
        }, Hx);
        const ox = {
          coneInnerAngle: Ox,
          coneOuterAngle: rx,
          coneOuterGain: Kx,
          distanceModel: hx,
          maxDistance: cx,
          panningModel: Jx,
          refDistance: tx,
          rolloffFactor: Sx
        };
        Dx.pannerAttr(ox, Hx)
      }
    }
    const Fx = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Nx.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ix.j.subscribe("appManagerUpdated|soundVolume", (xx => {
          const Hx = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Ox of Hx) Ox.setGlobalVolume(xx)
        }))
      }
      play(xx, Hx) {
        var Ox;
        let hx, cx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ox = (0, ix.f)()) || void 0 === Ox ? void 0 : Ox.sL,
          Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xx.c,
          tx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xx.d,
          Dx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Ix;
        (0, ix.f)() ? hx = !!Array.isArray(cx) || (0, Sx.c)(cx) !== (null === (Ix = (0, ix.f)()) || void 0 === Ix ? void 0 : Ix.sL): hx = !1;
        const jx = (0, rx.m)(xx),
          Ax = this.loadSound(hx ? this.spatialSounds : this.stereoSounds, xx);
        if (!hx) {
          const xx = Ax.play(Dx);
          return xx.setRelativeVolume(Hx), xx
        }
        const fx = (0, ix.f)(),
          Tx = Array.isArray(cx) ? cx : fx.kF.fW(cx),
          ax = fx.kF.fW(fx.sL);
        if (!Tx || ox().sqrDist(Tx, ax) > Jx * Jx) return Wx;
        let Yx;
        if (!Dx) {
          if (!this.spatialVoices.admit({
              group: zx.has(jx) ? null : (0, Nx.g)(xx),
              loudness: (0, Nx.e)(Hx, ox().Wt(Tx, ax), tx),
              startMs: performance.now(),
              getDurationMs: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.getDurationMs()) && void 0 !== xx ? xx : 0
              },
              isAlive: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.isAlive()) && void 0 !== xx && xx
              },
              canStop: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.stopsAtOnce()) && void 0 !== xx && xx
              },
              stop: () => {
                var xx;
                null === (xx = Yx) || void 0 === xx || xx.stop()
              }
            })) return Wx
        }
        return Yx = Ax.play(Dx), Yx.setRelativeVolume(Hx), Yx.setPannerAttr({
          refDistance: tx
        }), Yx.setPosition([Tx[0], Tx[1] + Kx.i.WA * Kx.i.playerEyeToHeightRatio, Tx[2]]), !Dx && (0, Px.i)() && (0, Px.g)(jx, xx, Tx[0] - ax[0], Tx[2] - ax[2]), Yx
      }
      preload(xx) {
        const Hx = (0, rx.q)(xx) ? [xx] : (0, rx.y)(xx);
        if (0 === Hx.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
        for (const Ox of Hx) this.loadSound(this.stereoSounds, Ox)
      }
      preloadAtIdle(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tx.c;
        const Ox = xx.filter((xx => !this.idlePreloads.has(xx)));
        for (const Kx of Ox) this.idlePreloads.add(Kx);
        const rx = this.idlePreloadGeneration;
        (0, fx.c)(Ox, {
          ...Hx,
          rH: () => rx !== this.idlePreloadGeneration,
          fetchFile: xx => {
            this.idlePreloads.delete(xx);
            try {
              return this.preload(xx), Promise.resolve()
            } catch (Hx) {
              return Promise.reject(Hx)
            }
          }
        })
      }
      loadSound(xx, Hx) {
        const Ox = xx[Hx];
        if (Ox) return Ox;
        const Kx = this.makeSound(xx, Hx);
        for (const cx of null !== (hx = (0, rx.t)(Hx)) && void 0 !== hx ? hx : []) {
          var hx;
          xx[cx] || this.makeSound(xx, cx)
        }
        return Kx
      }
      makeSound(xx, Hx) {
        (0, Tx.e)(Hx);
        const Ox = new Yx(Hx);
        return Ox.setGlobalVolume(jx.b.get("soundVolume")), xx[Hx] = Ox, Ox
      }
      freeSoundsAfterGame() {
        (0, ax.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const xx of [this.stereoSounds, this.spatialSounds])
          for (const [Hx, Ox] of Object.entries(xx)) !Ax.e.has((0, rx.m)(Hx)) && Ox.loaded() && (Ox.unloadOnceIdle(), delete xx[Hx])
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);