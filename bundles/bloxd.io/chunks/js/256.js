export const id = 256;
export const ids = [255, 256];
export const modules = {
  41346: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      GiftOpening: () => qQ
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(16),
      VY = bY(1932),
      yY = bY(38525),
      pY = bY(6682),
      ZY = bY(1900),
      fY = bY(1813),
      CY = bY(4120),
      oY = bY(4710),
      FY = bY(4110),
      xY = bY(1440),
      KY = bY(5769),
      eY = bY(1418);
    const DY = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function GY(YY) {
      let {
        wrap: QY,
        className: bY,
        rootRef: lY,
        bodyRef: HY,
        lidRef: qY,
        seamRef: BY
      } = YY;
      const VY = DY[QY];
      return (0, eY.jsxs)("div", {
        className: vY()("GiftBox", `GiftBoxWrap_${QY}`, bY),
        ref: lY,
        children: [(0, eY.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, eY.jsxs)("div", {
          className: "GiftBoxBody",
          ref: HY,
          children: [(0, eY.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, eY.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [VY && (0, eY.jsx)("span", {
                className: "GiftBoxPrint",
                children: VY
              }), "blocks" === QY && (0, eY.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, eY.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, eY.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, eY.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, eY.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, eY.jsxs)("div", {
              className: "GiftBoxLid",
              ref: qY,
              children: [(0, eY.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, eY.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, eY.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, eY.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, eY.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, eY.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, eY.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, eY.jsx)("div", {
            className: "GiftBoxSeam",
            ref: BY
          })]
        })]
      })
    }
    var AY = bY(6457),
      LY = bY(4869),
      mY = bY(3928);

    function PY(YY, QY) {
      const [bY] = QY.cosmeticPacks;
      return void 0 !== bY ? (0, mY.h)(bY) : QY.superDays > 0 ? YY("paymentHistory:superRankDays", {
        count: QY.superDays
      }) : QY.hyperDays > 0 ? YY("paymentHistory:hyperRankDays", {
        count: QY.hyperDays
      }) : void 0 !== QY.seasonPassLevel ? YY("paymentHistory:seasonPassLevel", {
        level: QY.seasonPassLevel
      }) : YY("paymentHistory:premiumCurrency", {
        count: QY.premiumCurrency
      })
    }

    function rY(YY) {
      var QY, bY;
      const {
        t: lY
      } = (0, qY.B)(), HY = (0, LY.e)(null !== (QY = YY.message) && void 0 !== QY ? QY : "");
      return null === HY ? null : lY(HY.key, {
        name: YY.recipientName,
        tier: null !== (bY = YY.tierLabel) && void 0 !== bY ? bY : ""
      })
    }

    function jY(YY) {
      let {
        gift: QY,
        shown: bY
      } = YY;
      const {
        t: lY
      } = (0, qY.B)(), HY = rY(QY);
      return (0, eY.jsxs)("div", {
        className: vY()("GiftOpeningCard", {
          GiftOpeningCardShown: bY
        }),
        children: [(0, eY.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: PY(lY, QY.items)
        }), null !== HY && (0, eY.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: HY
        }), (0, eY.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: QY.senderName
        })]
      })
    }

    function cY(YY) {
      let {
        gift: QY
      } = YY;
      const bY = rY(QY);
      return null === bY ? null : (0, eY.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${bY}"`
      })
    }

    function hY(YY) {
      let {
        gift: QY,
        preview: bY,
        analyticsValue: lY,
        onReplay: HY,
        onClose: vY
      } = YY;
      const {
        t: yY
      } = (0, qY.B)(), {
        gameState: pY
      } = (0, BY.o)(["gameState"]), CY = !bY && QY.items.cosmeticPacks.length > 0 && !(0, BY.f)(pY);
      return (0, eY.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [bY && (0, eY.jsxs)(ZY.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: HY,
          children: [(0, eY.jsx)(fY.e, {
            name: "rotate-right"
          }), " ", yY("giftOpening:replay")]
        }), CY && (0, eY.jsx)(ZY.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, VY.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: lY
            }), (0, mY.o)(), vY()
          },
          children: yY("general:customize")
        }), (0, eY.jsx)(ZY.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !CY,
          touchPressOn: "pointerup",
          onClick: vY,
          children: yY(bY ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var wY = bY(37820);
    const dY = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      gY = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      zY = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function iY(YY, QY) {
      return "sting" === YY ? dY[QY] : gY[YY]
    }

    function uY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        wY.soundManager.play(iY(YY, QY), zY[YY]).rate(Math.pow(2, 2 * bY / 12))
      } catch (lY) {
        console.warn("[gift-opening] a sound failed to play", lY)
      }
    }
    const OY = "cubic-bezier(0.22, 1, 0.36, 1)";
    class WY {
      constructor(YY, QY) {
        this.parts = YY, this.options = QY, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(YY) {
        this.phase = YY, this.options.onPhase(YY)
      }
      at(YY, QY) {
        this.timers.push(setTimeout(QY, YY))
      }
      animate(YY, QY, bY) {
        this.animations.push(YY.animate(QY, {
          fill: "forwards",
          ...bY
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: YY,
          reducedMotion: QY
        } = this.options, bY = QY ? [{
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
        this.animate(this.parts.body, bY, {
          duration: QY ? 200 : YY.arriveMs,
          fill: "none"
        }), this.at(QY ? 200 : YY.arriveMs, (() => {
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
        }), uY("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: YY,
          tier: QY,
          fx: bY
        } = this.options;
        this.setPhase("charge");
        const lY = YY.wobbles,
          HY = YY.burstAt,
          vY = (YY.chargeMs - 80) / lY.length,
          qY = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / HY
          }];
        lY.forEach(((YY, bY) => {
          const lY = 80 + bY * vY;
          qY.push({
            transform: `rotate(${YY}deg) translateX(${.3*YY}px)`,
            offset: (lY + .3 * vY) / HY
          }), qY.push({
            transform: `rotate(${-YY}deg) translateX(${.3*-YY}px)`,
            offset: (lY + .75 * vY) / HY
          }), this.at(lY, (() => {
            uY("wobble", QY, bY)
          }))
        })), qY.push({
          transform: "rotate(0deg)",
          offset: YY.chargeMs / HY
        }), qY.push({
          transform: "scale(1.12, 0.84)",
          offset: (YY.chargeMs + 40) / HY
        }), qY.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, qY, {
          duration: HY
        });
        const BY = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        lY.forEach(((YY, QY) => {
          const bY = (QY + 1) / (lY.length + .5);
          BY.push({
            opacity: bY,
            transform: `translate(-50%, -50%) scale(${.7+.5*bY})`,
            offset: (80 + (QY + 1) * vY) / HY
          })
        })), BY.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, BY, {
          duration: HY,
          easing: "linear"
        });
        const VY = this.parts.box.querySelector(".GiftBoxCracks");
        VY && this.animate(VY, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: HY,
          easing: "steps(3, end)"
        });
        const {
          x: yY,
          y: pY
        } = this.boxCentre();
        null === bY || void 0 === bY || bY.charge(yY, pY, YY.chargeMs), this.at(HY, (() => {
          this.burst(HY)
        }))
      }
      boxCentre() {
        const YY = this.parts.box.getBoundingClientRect();
        return {
          x: YY.left + YY.width / 2,
          y: YY.top + .45 * YY.height,
          floorY: YY.bottom
        }
      }
      burst(YY) {
        const {
          timeline: QY,
          tier: bY,
          fx: lY
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const HY = QY => Math.max(0, QY - YY),
          vY = {
            duration: 620,
            easing: OY
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], vY);
        for (const yY of this.parts.lid.querySelectorAll(":scope > *")) this.animate(yY, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], vY);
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
            easing: OY
          }), QY.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: QY.flashAlpha,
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
            easing: OY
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
            easing: OY
          }), QY.kickPx > 0) {
          const YY = QY.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${YY}px, ${-YY}px)`
          }, {
            transform: `translate(${.7*-YY}px, ${.5*YY}px)`
          }, {
            transform: `translate(${.4*YY}px, ${.3*YY}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        uY("pop", bY), uY("sparkle", bY, 2);
        const {
          x: qY,
          y: BY,
          floorY: VY
        } = this.boxCentre();
        null === lY || void 0 === lY || lY.burst(qY, BY, QY.burstParticles, VY), this.at(HY(QY.revealAt), (() => {
          this.reveal()
        })), this.at(HY(QY.cardAt), (() => {
          this.setPhase("card")
        })), this.at(HY(QY.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: YY,
          tier: QY,
          fx: bY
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
          easing: OY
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
        }), uY("sting", QY), null === bY || void 0 === bY || bY.linger(this.boxCentre().x, YY.buttonsAt - YY.revealAt + 1500, YY.rain)
      }
      skip() {
        var YY;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (YY = this.options.fx) || void 0 === YY || YY.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const YY of this.animations) YY.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const YY of this.timers) clearTimeout(YY);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var tY = bY(4871);
    const EY = {
      2: 500,
      3: 1200
    };
    const UY = {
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

    function NY(YY) {
      const QY = UY[YY];
      return {
        ...QY,
        burstAt: QY.chargeMs + QY.hitStopMs
      }
    }
    const IY = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function sY(YY, QY, bY) {
      const lY = document.createElement("canvas"),
        HY = Math.ceil(YY * QY);
      lY.width = HY, lY.height = HY;
      const vY = lY.getContext("2d");
      return vY && bY(vY, HY), {
        image: lY
      }
    }

    function nY(YY, QY) {
      return sY(16, QY, ((QY, bY) => {
        QY.fillStyle = YY, QY.fillRect(.3 * bY, 0, .4 * bY, bY)
      }))
    }

    function MY(YY, QY, bY) {
      return sY(14, bY, ((bY, lY) => {
        bY.fillStyle = QY, bY.fillRect(0, 0, lY, lY), bY.fillStyle = YY, bY.fillRect(0, 0, lY, .35 * lY)
      }))
    }

    function aY(YY, QY) {
      return sY(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, QY, ((QY, bY) => {
        const lY = bY / 2;
        QY.fillStyle = YY, QY.beginPath();
        for (let YY = 0; YY < 10; YY++) {
          const bY = YY % 2 === 0 ? lY : .45 * lY,
            HY = -Math.PI / 2 + YY * Math.PI / 5;
          QY.lineTo(lY + Math.cos(HY) * bY, lY + Math.sin(HY) * bY)
        }
        QY.closePath(), QY.fill()
      }))
    }

    function XY(YY, QY) {
      return sY(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, QY, ((QY, bY) => {
        const lY = QY.createRadialGradient(bY / 2, bY / 2, 0, bY / 2, bY / 2, bY / 2);
        lY.addColorStop(0, "rgba(255,255,255,1)"), lY.addColorStop(.25, YY), lY.addColorStop(1, "rgba(0,0,0,0)"), QY.fillStyle = lY, QY.fillRect(0, 0, bY, bY)
      }))
    }
    const TY = {
      classic: YY => [nY("#e63946", YY), nY("#ffffff", YY), nY("#ffd166", YY), nY("#2a9d8f", YY), aY("#ffd166", YY, 14)],
      blocks: YY => [MY("#6abe30", "#8a5a33", YY), MY("#8a5a33", "#6d4426", YY), MY("#9da3a6", "#7b8083", YY), MY("#7ff3f0", "#3fb7c0", YY)],
      sweater: YY => [XY("#ffffff", YY, 18), XY("#dff3ff", YY, 12), aY("#ffffff", YY, 12)],
      festive: YY => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((QY => function(YY, QY) {
        return sY(26, QY, ((QY, bY) => {
          QY.font = `${Math.round(.8*bY)}px sans-serif`, QY.textAlign = "center", QY.textBaseline = "middle", QY.fillText(YY, bY / 2, bY / 2 + .05 * bY)
        }))
      }(QY, YY)))
    };
    const RY = {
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

    function SY(YY) {
      let [QY, bY] = YY;
      return QY + Math.random() * (bY - QY)
    }

    function JY(YY) {
      return YY[Math.floor(Math.random() * YY.length)]
    }
    class kY {
      constructor(YY, QY) {
        var bY, lY, HY;
        this.canvas = YY, this.options = QY, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.AZ = YY => {
          const QY = Math.min(YY - this.lastAt, 50);
          this.lastAt = YY, this.spawnLingering(QY), this.step(QY), this.draw();
          const bY = YY < this.embersUntil || YY < this.rainUntil;
          this.frame = this.particles.length > 0 || bY ? requestAnimationFrame(this.AZ) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = YY.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, QY.phone ? 1.5 : 2), this.sprites = (bY = QY.wrap, lY = IY[QY.tier], HY = this.scale, {
          burst: TY[bY](HY),
          spark: XY(lY, HY),
          rain: [aY("#ffc83d", HY, 16), nY("#ffc83d", HY), nY("#fff1b8", HY)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: YY,
          clientHeight: QY
        } = this.canvas;
        this.canvas.width = Math.round(YY * this.scale), this.canvas.height = Math.round(QY * this.scale)
      }
      count(YY) {
        return Math.round(this.options.phone ? YY / 2 : YY)
      }
      add(YY) {
        this.particles.push({
          motion: "fall",
          kU: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: YY.x,
          fromY: YY.y,
          toX: YY.x,
          toY: YY.y,
          floorY: 1 / 0,
          additive: !1,
          ...YY,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(YY, QY, bY) {
        for (let lY = 0; lY < this.count(18 + 8 * this.options.tier); lY++) {
          const lY = Math.random() * Math.PI * 2,
            HY = SY([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: YY,
            y: QY,
            fromX: YY + Math.cos(lY) * HY,
            fromY: QY + Math.sin(lY) * HY,
            size: SY([.5, 1]),
            lifeMs: bY * SY([.55, 1]),
            additive: !0
          })
        }
      }
      burst(YY, QY, bY, lY) {
        const HY = RY[this.options.wrap];
        for (let vY = 0; vY < this.count(bY); vY++) {
          const bY = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            vY = SY(HY.speed);
          this.add({
            sprite: JY(this.sprites.burst),
            x: YY + 30 * (Math.random() - .5),
            y: QY,
            kU: Math.cos(bY) * vY,
            vy: Math.sin(bY) * vY,
            gravity: HY.gravity,
            drag: HY.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: HY.flutter ? SY([8, 16]) : 0,
            size: SY([.7, 1.15]),
            lifeMs: SY(HY.lifeMs),
            floorY: HY.bounce ? lY : 1 / 0
          })
        }
        for (let vY = 0; vY < this.count(16 + 8 * this.options.tier); vY++) {
          const bY = Math.random() * Math.PI * 2,
            lY = SY([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: YY,
            y: QY,
            kU: Math.cos(bY) * lY,
            vy: Math.sin(bY) * lY,
            gravity: 200,
            drag: .05,
            size: SY([.4, .9]),
            lifeMs: SY([350, 700]),
            additive: !0
          })
        }
      }
      linger(YY, QY, bY) {
        const lY = performance.now();
        this.embersX = YY, this.embersUntil = lY + QY, this.rainUntil = bY ? lY + Math.min(QY, 1800) : 0, this.wake()
      }
      spawnLingering(YY) {
        const {
          clientWidth: QY,
          clientHeight: bY
        } = this.canvas, lY = performance.now(), HY = (lY < this.embersUntil ? this.count(14) : 0) + (lY < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += HY * YY / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, lY < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: JY(this.sprites.rain),
          x: Math.random() * QY,
          y: -20,
          kU: 60 * (Math.random() - .5),
          vy: SY([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: SY([6, 12]),
          size: SY([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(QY, 420),
          y: bY * SY([.55, .8]),
          kU: 20 * (Math.random() - .5),
          vy: -SY([30, 70]),
          drag: .6,
          size: SY([.3, .6]),
          lifeMs: SY([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var YY;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (YY = this.context) || void 0 === YY || YY.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.AZ), this.canvas.style.visibility = "visible")
      }
      step(YY) {
        const QY = YY / 1e3;
        let bY = 0;
        for (const lY of this.particles)
          if (lY.ageMs += YY, !(lY.ageMs >= lY.lifeMs)) {
            if ("converge" === lY.motion) {
              const YY = lY.ageMs / lY.lifeMs,
                QY = YY * YY * YY;
              lY.x = lY.fromX + (lY.toX - lY.fromX) * QY, lY.y = lY.fromY + (lY.toY - lY.fromY) * QY
            } else {
              const YY = Math.pow(1 - lY.drag, QY);
              lY.kU *= YY, lY.vy = lY.vy * YY + lY.gravity * QY, lY.x += lY.kU * QY, lY.y += lY.vy * QY, lY.y > lY.floorY && lY.vy > 0 && (lY.y = lY.floorY, lY.vy *= -.35, lY.kU *= .6, lY.floorY = 1 / 0)
            }
            lY.rotation += lY.spin * QY, lY.flutter += lY.flutterSpeed * QY, this.particles[bY++] = lY
          } this.particles.length = bY
      }
      draw() {
        const YY = this.context;
        if (YY) {
          YY.setTransform(1, 0, 0, 1, 0, 0), YY.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const QY of this.particles) {
            const bY = QY.ageMs / QY.lifeMs,
              lY = "converge" === QY.motion ? .35 + .65 * bY : Math.min(1, 4 * (1 - bY)),
              HY = QY.size,
              vY = Math.cos(QY.rotation) * HY,
              qY = Math.sin(QY.rotation) * HY,
              BY = 0 === QY.flutterSpeed ? 1 : Math.cos(QY.flutter);
            YY.globalAlpha = lY, YY.globalCompositeOperation = QY.additive ? "lighter" : "source-over", YY.setTransform(vY * BY, qY * BY, -qY, vY, QY.x * this.scale, QY.y * this.scale);
            const {
              image: VY
            } = QY.sprite;
            YY.drawImage(VY, -VY.width / 2, -VY.height / 2)
          }
          YY.globalAlpha = 1, YY.globalCompositeOperation = "source-over"
        }
      }
    }
    var YQ = bY(4087),
      QQ = bY(2001),
      bQ = bY(2004),
      lQ = bY(3140);
    var HQ = bY(4630);
    const vQ = 5e3;

    function qQ(YY) {
      let {
        request: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)(), {
        userContext: HY
      } = (0, xY.c)(), {
        gift: DY,
        preview: LY
      } = QY, {
        isTouchScreen: mY
      } = (0, BY.o)(["isTouchScreen"]), PY = function(YY) {
        var QY;
        const bY = tY.l.find((QY => QY.id === YY));
        return null !== (QY = null === bY || void 0 === bY ? void 0 : bY.id) && void 0 !== QY ? QY : "classic"
      }(DY.wrap), rY = (dY = DY.gems) >= EY[3] ? 3 : dY >= EY[2] ? 2 : 1;
      var dY;
      const gY = `${PY}:t${rY}`,
        [zY] = (0, lY.useState)((() => function(YY, QY) {
          const [bY] = YY.cosmeticPacks;
          let lY = null;
          if ((0, YQ.f)(YY) ? lY = "rank" : void 0 === bY && YY.premiumCurrency > 0 && (lY = "gems"), void 0 === bY) return {
            cosmetics: QY,
            badge: lY
          };
          const HY = (0, QQ.f)(bY),
            vY = void 0 === HY ? void 0 : bQ.e[HY];
          if (void 0 !== vY) return {
            cosmetics: vY.cosmetics,
            badge: lY
          };
          const qY = {
              ...QY
            },
            BY = new Set;
          for (const VY of (0, lQ.l)(bY)) {
            const [YY, QY] = VY.split("|");
            BY.has(YY) || (BY.add(YY), qY[YY] = QY)
          }
          return {
            cosmetics: qY,
            badge: lY
          }
        }(DY.items, {
          ...HY.getPlayerCosmetics()
        }))),
        [uY, OY] = (0, lY.useState)("arrive"),
        [UY, sY] = (0, lY.useState)(0),
        [nY, MY] = (0, lY.useState)(!1),
        [aY, XY] = (0, lY.useState)(!1),
        TY = (0, lY.useRef)(null),
        RY = (0, lY.useRef)(null),
        SY = {
          box: (0, lY.useRef)(null),
          body: (0, lY.useRef)(null),
          lid: (0, lY.useRef)(null),
          seam: (0, lY.useRef)(null),
          character: (0, lY.useRef)(null),
          ring: (0, lY.useRef)(null),
          beam: (0, lY.useRef)(null),
          flash: (0, lY.useRef)(null),
          shake: (0, lY.useRef)(null),
          canvas: (0, lY.useRef)(null)
        };
      (0, KY.h)("paused"), (0, lY.useEffect)((() => {
        const YY = setTimeout((() => {
          XY(!0)
        }), vQ);
        return () => {
          clearTimeout(YY)
        }
      }), []), (0, lY.useEffect)((() => {
        const YY = (0, HQ.e)(),
          bY = SY.canvas.current,
          lY = bY && !YY ? new kY(bY, {
            wrap: PY,
            tier: rY,
            phone: mY
          }) : null,
          HY = () => {
            null === lY || void 0 === lY || lY.resize()
          };
        window.addEventListener("resize", HY),
          function(YY) {
            for (const QY of ["wobble", "pop", "sparkle", "sting"]) wY.soundManager.preload(iY(QY, YY))
          }(rY), OY("arrive");
        const vY = new WY({
          box: SY.box.current,
          body: SY.body.current,
          lid: SY.lid.current,
          seam: SY.seam.current,
          character: SY.character.current,
          ring: SY.ring.current,
          beam: SY.beam.current,
          flash: SY.flash.current,
          shake: SY.shake.current
        }, {
          tier: rY,
          timeline: NY(rY),
          reducedMotion: YY,
          fx: lY,
          onPhase: OY,
          onOpened: () => {
            var YY;
            LY || ((0, VY.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: gY
            }), null === (YY = QY.onOpened) || void 0 === YY || YY.call(QY))
          }
        });
        return RY.current = vY, vY.arrive(), () => {
          window.removeEventListener("resize", HY), vY.dispose(), lY && (! function(YY) {
            if (YY.frameMs.length < 10) return;
            const QY = [...YY.frameMs].sort(((YY, QY) => YY - QY)),
              bY = {
                frames: QY.length,
                medianFps: Math.round(1e3 / Math.max(QY[Math.floor(QY.length / 2)], 1)),
                p95FrameMs: Math.round(QY[Math.floor(.95 * QY.length)])
              };
            window.giftOpeningFrames = bY, console.info("[gift-opening] frames", bY)
          }(lY), lY.stop())
        }
      }), [UY]);
      const JY = () => {
          (0, AY.b)(QY)
        },
        qQ = () => {
          var YY;
          LY || (0, VY.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${gY}:${uY}`
          }), null === (YY = RY.current) || void 0 === YY || YY.skip()
        },
        BQ = nY || aY,
        VQ = "arrive" === uY || "wait" === uY || "charge" === uY,
        yQ = "charge" === uY || "reveal" === uY || "card" === uY || "wait" === uY && BQ,
        pQ = {
          "--gift-tier": IY[rY]
        };
      return (0, eY.jsx)(pY.c, {
        className: "GiftOpeningScreen",
        close: "done" === uY ? JY : yQ ? qQ : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, eY.jsxs)("div", {
          className: vY()("GiftOpening", `GiftOpeningTier${rY}`, `GiftOpeningPhase_${uY}`, {
            GiftOpeningDrawn: nY
          }),
          style: pQ,
          ref: SY.shake,
          children: [(0, eY.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, eY.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, eY.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, eY.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: SY.beam
            }), (0, eY.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: SY.character,
              children: [(0, eY.jsx)(lY.Suspense, {
                fallback: null,
                children: (0, eY.jsx)(oY.e, {
                  ref: TY,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: VQ ? null : yY.b.store.yaw,
                  onReady: () => {
                    var YY, QY;
                    null === (YY = TY.current) || void 0 === YY || YY.resetCamera(), null === (QY = TY.current) || void 0 === QY || QY.setAllCosmetics(zY.cosmetics)
                  },
                  onDrawn: () => {
                    MY(!0)
                  }
                })
              }), !VQ && !nY && (0, eY.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, eY.jsx)(FY.e, {
                  cosmetics: zY.cosmetics
                })
              }), zY.badge && (0, eY.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === zY.badge ? (0, eY.jsx)(CY.g, {}) : (0, eY.jsx)(fY.e, {
                  name: "bolt"
                })
              })]
            }), (0, eY.jsx)(GY, {
              wrap: PY,
              className: vY()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === uY
              }),
              rootRef: SY.box,
              bodyRef: SY.body,
              lidRef: SY.lid,
              seamRef: SY.seam
            }), (0, eY.jsx)("div", {
              className: "GiftOpeningRing",
              ref: SY.ring
            })]
          }), (0, eY.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: SY.canvas
          }), (0, eY.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: SY.flash
          }), VQ && (0, eY.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, eY.jsx)("div", {
              className: "SmallTextBold",
              children: bY("giftOpening:sentYou", {
                name: DY.senderName
              })
            }), (0, eY.jsx)(cY, {
              gift: DY
            })]
          }), "wait" === uY && BQ && (0, eY.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: bY("giftOpening:tapToOpen")
          }), (0, eY.jsx)(jY, {
            gift: DY,
            shown: "card" === uY || "done" === uY
          }), "done" !== uY && (0, eY.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": bY("giftOpening:tapToOpen"),
            onClick: () => {
              var YY;
              ("wait" !== uY || BQ) && (null === (YY = RY.current) || void 0 === YY || YY.tap())
            }
          }), yQ && (0, eY.jsxs)(ZY.g, {
            className: "GiftOpeningSkip",
            onClick: qQ,
            children: [bY("giftOpening:skip"), " ", (0, eY.jsx)(fY.e, {
              name: "arrow-right"
            })]
          }), "done" === uY && (0, eY.jsx)(hY, {
            gift: DY,
            preview: LY,
            analyticsValue: gY,
            onReplay: () => {
              sY(UY + 1)
            },
            onClose: JY
          })]
        })
      })
    }
  },
  38525: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      HY = {
        ...lY,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vY = {
        player: lY,
        store: HY,
        showcase: {
          ...HY,
          target: [0, 1.9, 0]
        }
      }
  },
  37830: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(3213);

    function HY(YY) {
      return YY === (0, lY.d)().YM ? (0, lY.d)().pM : YY
    }
  },
  37820: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      soundManager: () => cY,
      soundVolumes: () => PY
    });
    var lY = bY(12515),
      HY = bY(912),
      vY = bY(7544),
      qY = bY(12510),
      BY = bY(37822),
      VY = bY(37895),
      yY = bY(37830),
      pY = bY(457),
      ZY = bY.n(pY),
      fY = bY(3213),
      CY = bY(37887),
      oY = bY(18),
      FY = bY(16),
      xY = bY(37837),
      KY = bY(37839),
      eY = bY(37846),
      DY = bY(37855),
      GY = bY(37868),
      AY = bY(37873),
      LY = bY(37882);
    const mY = new Set(["note"]),
      PY = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const rY = {
      stop: () => rY,
      fade: () => rY,
      rate: () => rY,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rY,
      setPannerAttr: () => rY,
      setPosition: () => rY,
      setMuffle: () => rY
    };
    class jY {
      constructor(YY, QY) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new VY.f, this._volumeMultiplier.setMultiplierType("globalVolume", QY), this._howl = (0, BY.countDecodesAs)(new vY.Howl({
          src: [...(0, lY.s)(YY).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = this._howl.play(qY.c);
        YY && this._howl.loop(!0, QY);
        let bY = 1;
        (0, qY.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), QY);
        const lY = {
          stop: () => {
            var YY;
            return null === (YY = this.liveHowl()) || void 0 === YY || YY.stop(QY), lY
          },
          fade: (YY, bY, HY) => {
            var vY;
            return null === (vY = this.liveHowl()) || void 0 === vY || vY.fade(YY, bY, HY, QY), lY
          },
          rate: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.rate(YY, QY), lY
          },
          stopsAtOnce: () => this._howl.playing(QY) && !this._howl._playLock,
          isAlive: () => {
            const YY = this._howl._soundById(QY);
            return !this._loadFailed && !!YY && !YY._ended
          },
          getDurationMs: () => this._howl._soundById(QY) ? 1e3 * this._howl.duration(QY) / this._howl.rate(QY) : 0,
          getVolume: () => bY * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => bY,
          setRelativeVolume: YY => {
            if (YY > 1) throw new Error("Volume should be <= 1");
            bY = FY.d.get("soundOnFromAd") ? YY : 0;
            const HY = this.liveHowl();
            return HY && (0, qY.d)(HY, Math.min(1, bY * this._volumeMultiplier.getTotalMultipliedVal()), QY), lY
          },
          setPannerAttr: YY => {
            let {
              coneInnerAngle: bY,
              coneOuterAngle: HY = 360,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            } = YY;
            return this._setPannerAttr({
              id: QY,
              coneInnerAngle: bY,
              coneOuterAngle: HY,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            }), lY
          },
          setPosition: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.pos(YY[2], YY[1], YY[0], QY), lY
          },
          setMuffle: YY => {
            const bY = this.liveHowl();
            return bY && (0, LY.c)(bY, QY, YY), lY
          }
        };
        return lY
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, qY.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(YY) {
        this._volumeMultiplier.setMultiplierType("globalVolume", YY), this._howl.volume(YY)
      }
      _setPannerAttr(YY) {
        let {
          id: QY,
          coneInnerAngle: bY = 360,
          coneOuterAngle: lY = 360,
          coneOuterGain: HY = 0,
          distanceModel: vY = "inverse",
          maxDistance: qY = 1e3,
          panningModel: BY = "HRTF",
          refDistance: VY = CY.f,
          rolloffFactor: yY = 1
        } = YY;
        const pY = this.liveHowl();
        if (null === pY) return;
        pY.pannerAttr({
          coneOuterAngle: lY
        }, QY);
        const ZY = {
          coneInnerAngle: bY,
          coneOuterAngle: lY,
          coneOuterGain: HY,
          distanceModel: vY,
          maxDistance: qY,
          panningModel: BY,
          refDistance: VY,
          rolloffFactor: yY
        };
        pY.pannerAttr(ZY, QY)
      }
    }
    const cY = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xY.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, oY.n.subscribe("appManagerUpdated|soundVolume", (YY => {
          const QY = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const bY of QY) bY.setGlobalVolume(YY)
        }))
      }
      play(YY, QY) {
        var bY;
        let vY, qY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (bY = (0, fY.d)()) || void 0 === bY ? void 0 : bY.pM,
          BY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CY.c,
          VY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CY.f,
          pY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var oY;
        (0, fY.d)() ? vY = !!Array.isArray(qY) || (0, yY.d)(qY) !== (null === (oY = (0, fY.d)()) || void 0 === oY ? void 0 : oY.pM): vY = !1;
        const FY = (0, lY.k)(YY),
          KY = this.loadSound(vY ? this.spatialSounds : this.stereoSounds, YY);
        if (!vY) {
          const YY = KY.play(pY);
          return YY.setRelativeVolume(QY), YY
        }
        const eY = (0, fY.d)(),
          DY = Array.isArray(qY) ? qY : eY.Xw.PD(qY),
          GY = eY.Xw.PD(eY.pM);
        if (!DY || ZY().sqrDist(DY, GY) > BY * BY) return rY;
        let LY;
        if (!pY) {
          if (!this.spatialVoices.admit({
              group: mY.has(FY) ? null : (0, xY.j)(YY),
              loudness: (0, xY.g)(QY, ZY().GV(DY, GY), VY),
              startMs: performance.now(),
              getDurationMs: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.getDurationMs()) && void 0 !== YY ? YY : 0
              },
              isAlive: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.isAlive()) && void 0 !== YY && YY
              },
              canStop: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.stopsAtOnce()) && void 0 !== YY && YY
              },
              stop: () => {
                var YY;
                null === (YY = LY) || void 0 === YY || YY.stop()
              }
            })) return rY
        }
        return LY = KY.play(pY), LY.setRelativeVolume(QY), LY.setPannerAttr({
          refDistance: VY
        }), LY.setPosition([DY[0], DY[1] + HY.f.Mf * HY.f.playerEyeToHeightRatio, DY[2]]), !pY && (0, AY.j)() && (0, AY.g)(FY, YY, DY[0] - GY[0], DY[2] - GY[2]), LY
      }
      preload(YY) {
        const QY = (0, lY.q)(YY) ? [YY] : (0, lY.w)(YY);
        if (0 === QY.length) throw new Error(`Invalid sound name ${YY} (no sound has it or starts with it)`);
        for (const bY of QY) this.loadSound(this.stereoSounds, bY)
      }
      preloadAtIdle(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DY.d;
        const bY = YY.filter((YY => !this.idlePreloads.has(YY)));
        for (const HY of bY) this.idlePreloads.add(HY);
        const lY = this.idlePreloadGeneration;
        (0, eY.e)(bY, {
          ...QY,
          iQ: () => lY !== this.idlePreloadGeneration,
          fetchFile: YY => {
            this.idlePreloads.delete(YY);
            try {
              return this.preload(YY), Promise.resolve()
            } catch (QY) {
              return Promise.reject(QY)
            }
          }
        })
      }
      loadSound(YY, QY) {
        const bY = YY[QY];
        if (bY) return bY;
        const HY = this.makeSound(YY, QY);
        for (const qY of null !== (vY = (0, lY.r)(QY)) && void 0 !== vY ? vY : []) {
          var vY;
          YY[qY] || this.makeSound(YY, qY)
        }
        return HY
      }
      makeSound(YY, QY) {
        (0, DY.e)(QY);
        const bY = new jY(QY, FY.d.get("soundVolume"));
        return YY[QY] = bY, bY
      }
      freeSoundsAfterGame() {
        (0, GY.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const YY of [this.stereoSounds, this.spatialSounds])
          for (const [QY, bY] of Object.entries(YY)) !KY.e.has((0, lY.k)(QY)) && bY.loaded() && (bY.unloadOnceIdle(), delete YY[QY])
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);