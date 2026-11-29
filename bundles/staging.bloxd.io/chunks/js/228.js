export const id = 228;
export const ids = [228];
export const modules = {
  37833: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      GiftOpening: () => nR
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1275),
      oX = CX(23),
      iX = CX(1619),
      LX = CX(35535),
      cX = CX(5233),
      dX = CX(1590),
      hX = CX(1482),
      PX = CX(3424),
      GX = CX(3717),
      NX = CX(3374),
      eX = CX(1213),
      bX = CX(4372),
      QX = CX(1373);
    const TX = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function uX(XX) {
      let {
        wrap: RX,
        className: CX,
        rootRef: fX,
        bodyRef: aX,
        lidRef: AX,
        seamRef: oX
      } = XX;
      const iX = TX[RX];
      return (0, QX.jsxs)("div", {
        className: nX()("GiftBox", `GiftBoxWrap_${RX}`, CX),
        ref: fX,
        children: [(0, QX.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, QX.jsxs)("div", {
          className: "GiftBoxBody",
          ref: aX,
          children: [(0, QX.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, QX.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [iX && (0, QX.jsx)("span", {
                className: "GiftBoxPrint",
                children: iX
              }), "blocks" === RX && (0, QX.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, QX.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, QX.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, QX.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, QX.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, QX.jsxs)("div", {
              className: "GiftBoxLid",
              ref: AX,
              children: [(0, QX.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, QX.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, QX.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, QX.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, QX.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, QX.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, QX.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, QX.jsx)("div", {
            className: "GiftBoxSeam",
            ref: oX
          })]
        })]
      })
    }
    var jX = CX(4997),
      SX = CX(4261),
      zX = CX(3091);

    function WX(XX, RX) {
      const [CX] = RX.cosmeticPacks;
      return void 0 !== CX ? (0, zX.h)(CX) : RX.superDays > 0 ? XX("paymentHistory:superRankDays", {
        count: RX.superDays
      }) : RX.hyperDays > 0 ? XX("paymentHistory:hyperRankDays", {
        count: RX.hyperDays
      }) : XX("paymentHistory:premiumCurrency", {
        count: RX.premiumCurrency
      })
    }

    function ZX(XX) {
      var RX, CX;
      const {
        t: fX
      } = (0, AX.E)(), aX = SX.l.find((RX => RX.id === XX.message));
      return {
        message: void 0 === aX ? null : fX(aX.key, {
          name: XX.recipientName,
          level: null !== (RX = XX.senderLevel) && void 0 !== RX ? RX : 1,
          tier: null !== (CX = XX.tierLabel) && void 0 !== CX ? CX : ""
        }),
        level: null === XX.senderLevel || "levelFlex" === (null === aX || void 0 === aX ? void 0 : aX.kind) ? null : fX("giftOpening:gifterLevel", {
          level: XX.senderLevel
        })
      }
    }

    function JX(XX) {
      let {
        gift: RX,
        shown: CX
      } = XX;
      const {
        t: fX
      } = (0, AX.E)(), {
        message: aX,
        level: oX
      } = ZX(RX);
      return (0, QX.jsxs)("div", {
        className: nX()("GiftOpeningCard", {
          GiftOpeningCardShown: CX
        }),
        children: [(0, QX.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: WX(fX, RX.items)
        }), null !== aX && (0, QX.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: aX
        }), (0, QX.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [RX.senderName, null !== oX && ` \xb7 ${oX}`]
        })]
      })
    }

    function pX(XX) {
      let {
        gift: RX
      } = XX;
      const {
        message: CX,
        level: fX
      } = ZX(RX);
      return (0, QX.jsxs)(QX.Fragment, {
        children: [null !== CX && (0, QX.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${CX}"`
        }), null !== fX && (0, QX.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: fX
        })]
      })
    }

    function BX(XX) {
      let {
        gift: RX,
        preview: CX,
        analyticsValue: fX,
        onReplay: aX,
        onClose: nX
      } = XX;
      const {
        t: LX
      } = (0, AX.E)(), {
        gameState: cX
      } = (0, oX.n)(["gameState"]), PX = !CX && RX.items.cosmeticPacks.length > 0 && !(0, oX.f)(cX);
      return (0, QX.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [CX && (0, QX.jsxs)(dX.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: aX,
          children: [(0, QX.jsx)(hX.c, {
            name: "rotate-right"
          }), " ", LX("giftOpening:replay")]
        }), PX && (0, QX.jsx)(dX.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, iX.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: fX
            }), (0, zX.p)(), nX()
          },
          children: LX("general:customize")
        }), (0, QX.jsx)(dX.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !PX,
          touchPressOn: "pointerup",
          onClick: nX,
          children: LX(CX ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var VX = CX(37837);
    const MX = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      UX = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      FX = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function xX(XX, RX) {
      return "sting" === XX ? MX[RX] : UX[XX]
    }

    function yX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        VX.d.play(xX(XX, RX), FX[XX]).rate(Math.pow(2, 2 * CX / 12))
      } catch (fX) {
        console.warn("[gift-opening] a sound failed to play", fX)
      }
    }
    const kX = "cubic-bezier(0.22, 1, 0.36, 1)";
    class mX {
      constructor(XX, RX) {
        this.parts = XX, this.options = RX, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(XX) {
        this.phase = XX, this.options.onPhase(XX)
      }
      at(XX, RX) {
        this.timers.push(setTimeout(RX, XX))
      }
      animate(XX, RX, CX) {
        this.animations.push(XX.animate(RX, {
          fill: "forwards",
          ...CX
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: XX,
          reducedMotion: RX
        } = this.options, CX = RX ? [{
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
        this.animate(this.parts.body, CX, {
          duration: RX ? 200 : XX.arriveMs,
          fill: "none"
        }), this.at(RX ? 200 : XX.arriveMs, (() => {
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
        }), yX("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: XX,
          tier: RX,
          fx: CX
        } = this.options;
        this.setPhase("charge");
        const fX = XX.wobbles,
          aX = XX.burstAt,
          nX = (XX.chargeMs - 80) / fX.length,
          AX = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / aX
          }];
        fX.forEach(((XX, CX) => {
          const fX = 80 + CX * nX;
          AX.push({
            transform: `rotate(${XX}deg) translateX(${.3*XX}px)`,
            offset: (fX + .3 * nX) / aX
          }), AX.push({
            transform: `rotate(${-XX}deg) translateX(${.3*-XX}px)`,
            offset: (fX + .75 * nX) / aX
          }), this.at(fX, (() => {
            yX("wobble", RX, CX)
          }))
        })), AX.push({
          transform: "rotate(0deg)",
          offset: XX.chargeMs / aX
        }), AX.push({
          transform: "scale(1.12, 0.84)",
          offset: (XX.chargeMs + 40) / aX
        }), AX.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, AX, {
          duration: aX
        });
        const oX = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        fX.forEach(((XX, RX) => {
          const CX = (RX + 1) / (fX.length + .5);
          oX.push({
            opacity: CX,
            transform: `translate(-50%, -50%) scale(${.7+.5*CX})`,
            offset: (80 + (RX + 1) * nX) / aX
          })
        })), oX.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, oX, {
          duration: aX,
          easing: "linear"
        });
        const iX = this.parts.box.querySelector(".GiftBoxCracks");
        iX && this.animate(iX, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: aX,
          easing: "steps(3, end)"
        });
        const {
          x: LX,
          y: cX
        } = this.boxCentre();
        null === CX || void 0 === CX || CX.charge(LX, cX, XX.chargeMs), this.at(aX, (() => {
          this.burst(aX)
        }))
      }
      boxCentre() {
        const XX = this.parts.box.getBoundingClientRect();
        return {
          x: XX.left + XX.width / 2,
          y: XX.top + .45 * XX.height,
          floorY: XX.bottom
        }
      }
      burst(XX) {
        const {
          timeline: RX,
          tier: CX,
          fx: fX
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const aX = RX => Math.max(0, RX - XX),
          nX = {
            duration: 620,
            easing: kX
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], nX);
        for (const LX of this.parts.lid.querySelectorAll(":scope > *")) this.animate(LX, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], nX);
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
            easing: kX
          }), RX.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: RX.flashAlpha,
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
            easing: kX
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
            easing: kX
          }), RX.kickPx > 0) {
          const XX = RX.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${XX}px, ${-XX}px)`
          }, {
            transform: `translate(${.7*-XX}px, ${.5*XX}px)`
          }, {
            transform: `translate(${.4*XX}px, ${.3*XX}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        yX("pop", CX), yX("sparkle", CX, 2);
        const {
          x: AX,
          y: oX,
          floorY: iX
        } = this.boxCentre();
        null === fX || void 0 === fX || fX.burst(AX, oX, RX.burstParticles, iX), this.at(aX(RX.revealAt), (() => {
          this.reveal()
        })), this.at(aX(RX.cardAt), (() => {
          this.setPhase("card")
        })), this.at(aX(RX.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: XX,
          tier: RX,
          fx: CX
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
          easing: kX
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
        }), yX("sting", RX), null === CX || void 0 === CX || CX.linger(this.boxCentre().x, XX.buttonsAt - XX.revealAt + 1500, XX.rain)
      }
      skip() {
        var XX;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (XX = this.options.fx) || void 0 === XX || XX.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const XX of this.animations) XX.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const XX of this.timers) clearTimeout(XX);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const vX = {
      2: 500,
      3: 1200
    };
    const KX = {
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

    function qX(XX) {
      const RX = KX[XX];
      return {
        ...RX,
        burstAt: RX.chargeMs + RX.hitStopMs
      }
    }
    const lX = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function YX(XX, RX, CX) {
      const fX = document.createElement("canvas"),
        aX = Math.ceil(XX * RX);
      fX.width = aX, fX.height = aX;
      const nX = fX.getContext("2d");
      return nX && CX(nX, aX), {
        image: fX
      }
    }

    function DX(XX, RX) {
      return YX(16, RX, ((RX, CX) => {
        RX.fillStyle = XX, RX.fillRect(.3 * CX, 0, .4 * CX, CX)
      }))
    }

    function IX(XX, RX, CX) {
      return YX(14, CX, ((CX, fX) => {
        CX.fillStyle = RX, CX.fillRect(0, 0, fX, fX), CX.fillStyle = XX, CX.fillRect(0, 0, fX, .35 * fX)
      }))
    }

    function wX(XX, RX) {
      return YX(18, RX, ((RX, CX) => {
        RX.fillStyle = XX, RX.beginPath(), RX.moveTo(CX / 2, 0), RX.lineTo(.85 * CX, .55 * CX), RX.lineTo(CX / 2, CX), RX.lineTo(.2 * CX, .45 * CX), RX.closePath(), RX.fill(), RX.fillStyle = "rgba(255,255,255,0.55)", RX.beginPath(), RX.moveTo(CX / 2, 0), RX.lineTo(.6 * CX, .5 * CX), RX.lineTo(.2 * CX, .45 * CX), RX.closePath(), RX.fill()
      }))
    }

    function HX(XX, RX) {
      return YX(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, RX, ((RX, CX) => {
        const fX = CX / 2;
        RX.fillStyle = XX, RX.beginPath();
        for (let XX = 0; XX < 10; XX++) {
          const CX = XX % 2 === 0 ? fX : .45 * fX,
            aX = -Math.PI / 2 + XX * Math.PI / 5;
          RX.lineTo(fX + Math.cos(aX) * CX, fX + Math.sin(aX) * CX)
        }
        RX.closePath(), RX.fill()
      }))
    }

    function sX(XX, RX) {
      return YX(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, RX, ((RX, CX) => {
        const fX = RX.createRadialGradient(CX / 2, CX / 2, 0, CX / 2, CX / 2, CX / 2);
        fX.addColorStop(0, "rgba(255,255,255,1)"), fX.addColorStop(.25, XX), fX.addColorStop(1, "rgba(0,0,0,0)"), RX.fillStyle = fX, RX.fillRect(0, 0, CX, CX)
      }))
    }
    const OX = {
      classic: XX => [DX("#e63946", XX), DX("#ffffff", XX), DX("#ffd166", XX), DX("#2a9d8f", XX), HX("#ffd166", XX, 14)],
      blocks: XX => [IX("#6abe30", "#8a5a33", XX), IX("#8a5a33", "#6d4426", XX), IX("#9da3a6", "#7b8083", XX), IX("#7ff3f0", "#3fb7c0", XX)],
      gems: XX => [wX("#b673ff", XX), wX("#ff7ad9", XX), wX("#6fe0ff", XX), wX("#ffffff", XX)],
      stars: XX => [HX("#fff6b0", XX), HX("#ffffff", XX, 14), HX("#9fd0ff", XX, 12), sX("#9fd0ff", XX, 16)],
      legend: XX => [DX("#ffc83d", XX), DX("#ff5d8f", XX), DX("#5ab8ff", XX), DX("#7cf29a", XX), HX("#ffc83d", XX), HX("#fff4c2", XX, 14)],
      sweater: XX => [sX("#ffffff", XX, 18), sX("#dff3ff", XX, 12), HX("#ffffff", XX, 12)],
      festive: XX => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((RX => function(XX, RX) {
        return YX(26, RX, ((RX, CX) => {
          RX.font = `${Math.round(.8*CX)}px sans-serif`, RX.textAlign = "center", RX.textBaseline = "middle", RX.fillText(XX, CX / 2, CX / 2 + .05 * CX)
        }))
      }(RX, XX)))
    };
    const gX = {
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

    function EX(XX) {
      let [RX, CX] = XX;
      return RX + Math.random() * (CX - RX)
    }

    function tX(XX) {
      return XX[Math.floor(Math.random() * XX.length)]
    }
    class rX {
      constructor(XX, RX) {
        var CX, fX, aX;
        this.canvas = XX, this.options = RX, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Id = XX => {
          const RX = Math.min(XX - this.lastAt, 50);
          this.lastAt = XX, this.spawnLingering(RX), this.step(RX), this.draw();
          const CX = XX < this.embersUntil || XX < this.rainUntil;
          this.frame = this.particles.length > 0 || CX ? requestAnimationFrame(this.Id) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = XX.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, RX.phone ? 1.5 : 2), this.sprites = (CX = RX.wrap, fX = lX[RX.tier], aX = this.scale, {
          burst: OX[CX](aX),
          spark: sX(fX, aX),
          rain: [HX("#ffc83d", aX, 16), DX("#ffc83d", aX), DX("#fff1b8", aX)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: XX,
          clientHeight: RX
        } = this.canvas;
        this.canvas.width = Math.round(XX * this.scale), this.canvas.height = Math.round(RX * this.scale)
      }
      count(XX) {
        return Math.round(this.options.phone ? XX / 2 : XX)
      }
      add(XX) {
        this.particles.push({
          motion: "fall",
          aU: 0,
          rM: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: XX.x,
          fromY: XX.y,
          toX: XX.x,
          toY: XX.y,
          floorY: 1 / 0,
          additive: !1,
          ...XX,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(XX, RX, CX) {
        for (let fX = 0; fX < this.count(18 + 8 * this.options.tier); fX++) {
          const fX = Math.random() * Math.PI * 2,
            aX = EX([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: XX,
            y: RX,
            fromX: XX + Math.cos(fX) * aX,
            fromY: RX + Math.sin(fX) * aX,
            size: EX([.5, 1]),
            lifeMs: CX * EX([.55, 1]),
            additive: !0
          })
        }
      }
      burst(XX, RX, CX, fX) {
        const aX = gX[this.options.wrap];
        for (let nX = 0; nX < this.count(CX); nX++) {
          const CX = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            nX = EX(aX.speed);
          this.add({
            sprite: tX(this.sprites.burst),
            x: XX + 30 * (Math.random() - .5),
            y: RX,
            aU: Math.cos(CX) * nX,
            rM: Math.sin(CX) * nX,
            gravity: aX.gravity,
            drag: aX.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: aX.flutter ? EX([8, 16]) : 0,
            size: EX([.7, 1.15]),
            lifeMs: EX(aX.lifeMs),
            floorY: aX.bounce ? fX : 1 / 0
          })
        }
        for (let nX = 0; nX < this.count(16 + 8 * this.options.tier); nX++) {
          const CX = Math.random() * Math.PI * 2,
            fX = EX([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: XX,
            y: RX,
            aU: Math.cos(CX) * fX,
            rM: Math.sin(CX) * fX,
            gravity: 200,
            drag: .05,
            size: EX([.4, .9]),
            lifeMs: EX([350, 700]),
            additive: !0
          })
        }
      }
      linger(XX, RX, CX) {
        const fX = performance.now();
        this.embersX = XX, this.embersUntil = fX + RX, this.rainUntil = CX ? fX + Math.min(RX, 1800) : 0, this.wake()
      }
      spawnLingering(XX) {
        const {
          clientWidth: RX,
          clientHeight: CX
        } = this.canvas, fX = performance.now(), aX = (fX < this.embersUntil ? this.count(14) : 0) + (fX < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += aX * XX / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, fX < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: tX(this.sprites.rain),
          x: Math.random() * RX,
          y: -20,
          aU: 60 * (Math.random() - .5),
          rM: EX([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: EX([6, 12]),
          size: EX([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(RX, 420),
          y: CX * EX([.55, .8]),
          aU: 20 * (Math.random() - .5),
          rM: -EX([30, 70]),
          drag: .6,
          size: EX([.3, .6]),
          lifeMs: EX([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var XX;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (XX = this.context) || void 0 === XX || XX.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Id), this.canvas.style.visibility = "visible")
      }
      step(XX) {
        const RX = XX / 1e3;
        let CX = 0;
        for (const fX of this.particles)
          if (fX.ageMs += XX, !(fX.ageMs >= fX.lifeMs)) {
            if ("converge" === fX.motion) {
              const XX = fX.ageMs / fX.lifeMs,
                RX = XX * XX * XX;
              fX.x = fX.fromX + (fX.toX - fX.fromX) * RX, fX.y = fX.fromY + (fX.toY - fX.fromY) * RX
            } else {
              const XX = Math.pow(1 - fX.drag, RX);
              fX.aU *= XX, fX.rM = fX.rM * XX + fX.gravity * RX, fX.x += fX.aU * RX, fX.y += fX.rM * RX, fX.y > fX.floorY && fX.rM > 0 && (fX.y = fX.floorY, fX.rM *= -.35, fX.aU *= .6, fX.floorY = 1 / 0)
            }
            fX.rotation += fX.spin * RX, fX.flutter += fX.flutterSpeed * RX, this.particles[CX++] = fX
          } this.particles.length = CX
      }
      draw() {
        const XX = this.context;
        if (XX) {
          XX.setTransform(1, 0, 0, 1, 0, 0), XX.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const RX of this.particles) {
            const CX = RX.ageMs / RX.lifeMs,
              fX = "converge" === RX.motion ? .35 + .65 * CX : Math.min(1, 4 * (1 - CX)),
              aX = RX.size,
              nX = Math.cos(RX.rotation) * aX,
              AX = Math.sin(RX.rotation) * aX,
              oX = 0 === RX.flutterSpeed ? 1 : Math.cos(RX.flutter);
            XX.globalAlpha = fX, XX.globalCompositeOperation = RX.additive ? "lighter" : "source-over", XX.setTransform(nX * oX, AX * oX, -AX, nX, RX.x * this.scale, RX.y * this.scale);
            const {
              image: iX
            } = RX.sprite;
            XX.drawImage(iX, -iX.width / 2, -iX.height / 2)
          }
          XX.globalAlpha = 1, XX.globalCompositeOperation = "source-over"
        }
      }
    }
    var XR = CX(3345),
      RR = CX(1711),
      CR = CX(1717),
      fR = CX(3305);
    const aR = 5e3;

    function nR(XX) {
      let {
        request: RX
      } = XX;
      const {
        t: CX
      } = (0, AX.E)(), {
        userContext: aX
      } = (0, eX.e)(), {
        gift: TX,
        preview: zX
      } = RX, {
        isTouchScreen: WX
      } = (0, oX.n)(["isTouchScreen"]), ZX = function(XX) {
        var RX;
        const CX = SX.n.find((RX => RX.id === XX));
        return null !== (RX = null === CX || void 0 === CX ? void 0 : CX.id) && void 0 !== RX ? RX : "classic"
      }(TX.wrap), MX = (UX = TX.gems) >= vX[3] ? 3 : UX >= vX[2] ? 2 : 1;
      var UX;
      const FX = `${ZX}:t${MX}`,
        [yX] = (0, fX.useState)((() => function(XX, RX) {
          const [CX] = XX.cosmeticPacks;
          let fX = null;
          if ((0, XR.h)(XX) ? fX = "rank" : void 0 === CX && XX.premiumCurrency > 0 && (fX = "gems"), void 0 === CX) return {
            cosmetics: RX,
            badge: fX
          };
          const aX = (0, RR.f)(CX),
            nX = void 0 === aX ? void 0 : CR.b[aX];
          if (void 0 !== nX) return {
            cosmetics: nX.cosmetics,
            badge: fX
          };
          const AX = {
              ...RX
            },
            oX = new Set;
          for (const iX of (0, fR.h)(CX)) {
            const [XX, RX] = iX.split("|");
            oX.has(XX) || (oX.add(XX), AX[XX] = RX)
          }
          return {
            cosmetics: AX,
            badge: fX
          }
        }(TX.items, {
          ...aX.getPlayerCosmetics()
        }))),
        [kX, KX] = (0, fX.useState)("arrive"),
        [YX, DX] = (0, fX.useState)(0),
        [IX, wX] = (0, fX.useState)(!1),
        [HX, sX] = (0, fX.useState)(!1),
        [OX, gX] = (0, fX.useState)(!1),
        EX = (0, fX.useRef)(null),
        tX = (0, fX.useRef)(null),
        nR = {
          box: (0, fX.useRef)(null),
          body: (0, fX.useRef)(null),
          lid: (0, fX.useRef)(null),
          seam: (0, fX.useRef)(null),
          character: (0, fX.useRef)(null),
          ring: (0, fX.useRef)(null),
          beam: (0, fX.useRef)(null),
          flash: (0, fX.useRef)(null),
          shake: (0, fX.useRef)(null),
          canvas: (0, fX.useRef)(null)
        };
      (0, bX.f)("paused"), (0, fX.useEffect)((() => {
        const XX = setTimeout((() => {
          gX(!0)
        }), aR);
        return () => {
          clearTimeout(XX)
        }
      }), []), (0, fX.useEffect)((() => {
        const XX = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          CX = nR.canvas.current,
          fX = CX && !XX ? new rX(CX, {
            wrap: ZX,
            tier: MX,
            phone: WX
          }) : null,
          aX = () => {
            null === fX || void 0 === fX || fX.resize()
          };
        window.addEventListener("resize", aX),
          function(XX) {
            for (const RX of ["wobble", "pop", "sparkle", "sting"]) VX.d.preload(xX(RX, XX))
          }(MX), KX("arrive");
        const nX = new mX({
          box: nR.box.current,
          body: nR.body.current,
          lid: nR.lid.current,
          seam: nR.seam.current,
          character: nR.character.current,
          ring: nR.ring.current,
          beam: nR.beam.current,
          flash: nR.flash.current,
          shake: nR.shake.current
        }, {
          tier: MX,
          timeline: qX(MX),
          reducedMotion: XX,
          fx: fX,
          onPhase: KX,
          onOpened: () => {
            var XX;
            zX || ((0, iX.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: FX
            }), null === (XX = RX.onOpened) || void 0 === XX || XX.call(RX))
          }
        });
        return tX.current = nX, nX.arrive(), () => {
          window.removeEventListener("resize", aX), nX.dispose(), fX && (! function(XX) {
            if (XX.frameMs.length < 10) return;
            const RX = [...XX.frameMs].sort(((XX, RX) => XX - RX)),
              CX = {
                frames: RX.length,
                medianFps: Math.round(1e3 / Math.max(RX[Math.floor(RX.length / 2)], 1)),
                p95FrameMs: Math.round(RX[Math.floor(.95 * RX.length)])
              };
            window.giftOpeningFrames = CX, console.info("[gift-opening] frames", CX)
          }(fX), fX.stop())
        }
      }), [YX]);
      const AR = () => {
          (0, jX.e)(RX)
        },
        oR = () => {
          var XX;
          zX || (0, iX.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${FX}:${kX}`
          }), null === (XX = tX.current) || void 0 === XX || XX.skip()
        },
        iR = IX || HX || OX,
        LR = "arrive" === kX || "wait" === kX || "charge" === kX,
        cR = "charge" === kX || "reveal" === kX || "card" === kX || "wait" === kX && iR,
        dR = {
          "--gift-tier": lX[MX]
        };
      return (0, QX.jsx)(cX.b, {
        className: "GiftOpeningScreen",
        close: "done" === kX ? AR : cR ? oR : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, QX.jsxs)("div", {
          className: nX()("GiftOpening", `GiftOpeningTier${MX}`, `GiftOpeningPhase_${kX}`, {
            GiftOpeningDrawn: IX
          }),
          style: dR,
          ref: nR.shake,
          children: [(0, QX.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, QX.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, QX.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, QX.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: nR.beam
            }), (0, QX.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: nR.character,
              children: [(0, QX.jsx)(fX.Suspense, {
                fallback: null,
                children: (0, QX.jsx)(GX.b, {
                  ref: EX,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: LR ? null : LX.b.store.yaw,
                  onNoWebGl: () => {
                    sX(!0)
                  },
                  onReady: () => {
                    var XX, RX;
                    null === (XX = EX.current) || void 0 === XX || XX.resetCamera(), null === (RX = EX.current) || void 0 === RX || RX.setAllCosmetics(yX.cosmetics)
                  },
                  onDrawn: () => {
                    wX(!0)
                  }
                })
              }), (HX || !LR && !IX) && (0, QX.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, QX.jsx)(NX.c, {
                  cosmetics: yX.cosmetics
                })
              }), yX.badge && (0, QX.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === yX.badge ? (0, QX.jsx)(PX.f, {}) : (0, QX.jsx)(hX.c, {
                  name: "bolt"
                })
              })]
            }), (0, QX.jsx)(uX, {
              wrap: ZX,
              className: nX()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === kX
              }),
              rootRef: nR.box,
              bodyRef: nR.body,
              lidRef: nR.lid,
              seamRef: nR.seam
            }), (0, QX.jsx)("div", {
              className: "GiftOpeningRing",
              ref: nR.ring
            })]
          }), (0, QX.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: nR.canvas
          }), (0, QX.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: nR.flash
          }), LR && (0, QX.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, QX.jsx)("div", {
              className: "SmallTextBold",
              children: CX("giftOpening:sentYou", {
                name: TX.senderName
              })
            }), (0, QX.jsx)(pX, {
              gift: TX
            })]
          }), "wait" === kX && iR && (0, QX.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: CX("giftOpening:tapToOpen")
          }), (0, QX.jsx)(JX, {
            gift: TX,
            shown: "card" === kX || "done" === kX
          }), "done" !== kX && (0, QX.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": CX("giftOpening:tapToOpen"),
            onClick: () => {
              var XX;
              ("wait" !== kX || iR) && (null === (XX = tX.current) || void 0 === XX || XX.tap())
            }
          }), cR && (0, QX.jsxs)(dX.h, {
            className: "GiftOpeningSkip",
            onClick: oR,
            children: [CX("giftOpening:skip"), " ", (0, QX.jsx)(hX.c, {
              name: "arrow-right"
            })]
          }), "done" === kX && (0, QX.jsx)(BX, {
            gift: TX,
            preview: zX,
            analyticsValue: FX,
            onReplay: () => {
              DX(YX + 1)
            },
            onClose: AR
          })]
        })
      })
    }
  },
  35543: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      c: () => aX,
      f: () => dX
    });
    var fX = CX(1717);

    function aX(XX) {
      var RX;
      return {
        ...oX.store,
        yaw: oX.store.yaw + (null !== (RX = fX.b[XX].previewYaw) && void 0 !== RX ? RX : 0)
      }
    }
    const nX = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AX = {
        ...nX,
        radius: 33,
        target: [0, 3.9, 0]
      },
      oX = {
        player: nX,
        store: AX,
        showcase: {
          ...AX,
          target: [0, 1.9, 0]
        }
      };

    function iX(XX, RX) {
      XX instanceof Promise ? XX.then(RX).catch((XX => {
        console.error("Couldn't open the preview", XX)
      })) : RX(XX)
    }
    class LX {
      constructor(XX) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height), null !== this.view && XX.show(this.view))
        }))
      }
      show(XX) {
        var RX;
        this.view = XX, null === (RX = this.opened) || void 0 === RX || RX.show(XX)
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    class cX {
      constructor(XX) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(XX).then((XX => XX.ready)), iX(XX, (XX => {
          this.closed ? XX.close() : (this.opened = XX, null !== this.size && XX.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var XX, RX;
        return null !== (XX = null === (RX = this.opened) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
      }
      setCosmetic(XX, RX) {
        var CX;
        null === (CX = this.opened) || void 0 === CX || CX.setCosmetic(XX, RX)
      }
      setNametag(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setNametag(XX)
      }
      playEmote(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.playEmote(XX)
      }
      setOrbit(XX) {
        var RX;
        null === (RX = this.opened) || void 0 === RX || RX.setOrbit(XX)
      }
      resetCamera() {
        var XX;
        null === (XX = this.opened) || void 0 === XX || XX.resetCamera()
      }
      async untilDrawn(XX) {
        var RX;
        await this.ready, await (null === (RX = this.opened) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
      }
      resize(XX, RX) {
        var CX;
        this.size = {
          width: XX,
          height: RX
        }, null === (CX = this.opened) || void 0 === CX || CX.resize(XX, RX)
      }
      close() {
        var XX;
        this.closed = !0, null === (XX = this.opened) || void 0 === XX || XX.close(), this.opened = null
      }
    }
    const dX = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(XX) {
        this.host = XX
      }
      setDefaultHost(XX) {
        this.makeDefault = XX
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(XX) {
        return new LX(this.current().openMob(XX))
      }
      openPet(XX) {
        return new LX(this.current().openPet(XX))
      }
      openMobLineup(XX) {
        return new LX(this.current().openMobLineup(XX))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(XX, RX) {
        return new cX(this.current().openCharacter(XX, RX))
      }
    }
  },
  35535: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.b,
      e: () => fX.c,
      g: () => fX.f
    });
    var fX = CX(35543);
    class aX {
      constructor(XX) {
        this.load = XX, this.loaded = null, this.loading = null
      }
      run(XX) {
        return null !== this.loaded ? XX(this.loaded) : (this.loading ??= this.load().then((XX => (this.loaded = XX, XX)), (XX => {
          throw this.loading = null, XX
        })), this.loading.then(XX))
      }
    }
    class nX {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(311)]).then((() => CX(43093))))), this.characterScene = new aX((() => Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(290), CX.e(113), CX.e(291), CX.e(89), CX.e(86), CX.e(288), CX.e(87), CX.e(88), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(312), CX.e(177), CX.e(261), CX.e(279), CX.e(293), CX.e(296), CX.e(91), CX.e(225), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(90), CX.e(122), CX.e(280), CX.e(184)]).then((() => CX(43201)))))
      }
      openMob(XX) {
        return this.mobScene.run((RX => RX.openMobPreview(XX)))
      }
      openPet(XX) {
        return this.mobScene.run((RX => RX.openPetPreview(XX)))
      }
      openMobLineup(XX) {
        return this.mobScene.run((RX => RX.openMobLineupPreview(XX)))
      }
      openCharacter(XX, RX) {
        return this.characterScene.run((CX => CX.openCharacterPreview(XX, RX)))
      }
    }
    fX.f.setDefaultHost((() => new nX))
  },
  37854: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => iX,
      i: () => AX
    });
    var fX = CX(685),
      aX = CX(2458);

    function nX(XX) {
      return XX === (0, aX.f)().JF ? (0, aX.f)().kF : XX
    }

    function AX(XX) {
      return !(0, fX.E)(XX) && nX(XX) === (0, aX.f)().kF
    }
    const oX = "gravity";

    function iX() {
      return (0, aX.f)().physics[oX][1]
    }
  },
  37837: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => WX
    });
    var fX = CX(37839),
      aX = CX(210),
      nX = CX(5599),
      AX = CX(37846),
      oX = CX(37849),
      iX = CX(37899),
      LX = CX(37854),
      cX = CX(408),
      dX = CX.n(cX),
      hX = CX(2458),
      PX = CX(37890),
      GX = CX(27),
      NX = CX(23),
      eX = CX(37859),
      bX = CX(37867),
      QX = CX(37872),
      TX = CX(37877),
      uX = CX(37885);
    const jX = new Set(["note"]);
    const SX = {
      stop: () => SX,
      fade: () => SX,
      rate: () => SX,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => SX,
      setPannerAttr: () => SX,
      setPosition: () => SX
    };
    class zX {
      constructor(XX) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new iX.g, this._howl = (0, oX.countDecodesAs)(new nX.Howl({
          src: [...(0, fX.u)(XX).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = this._howl.play(AX.e);
        XX && this._howl.loop(!0, RX);
        let CX = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), RX);
        const fX = {
          stop: () => {
            var XX;
            return null === (XX = this.liveHowl()) || void 0 === XX || XX.stop(RX), fX
          },
          fade: (XX, CX, aX) => {
            var nX;
            return null === (nX = this.liveHowl()) || void 0 === nX || nX.fade(XX, CX, aX, RX), fX
          },
          rate: XX => {
            var CX;
            return null === (CX = this.liveHowl()) || void 0 === CX || CX.rate(XX, RX), fX
          },
          stopsAtOnce: () => this._howl.playing(RX) && !this._howl._playLock,
          isAlive: () => {
            const XX = this._howl._soundById(RX);
            return !this._loadFailed && !!XX && !XX._ended
          },
          getDurationMs: () => this._howl._soundById(RX) ? 1e3 * this._howl.duration(RX) / this._howl.rate(RX) : 0,
          getVolume: () => CX * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => CX,
          setRelativeVolume: XX => {
            var aX;
            if (XX > 1) throw new Error("Volume should be <= 1");
            return CX = NX.d.get("soundOnFromAd") ? XX : 0, null === (aX = this.liveHowl()) || void 0 === aX || aX.volume(Math.min(1, CX * this._volumeMultiplier.getTotalMultipliedVal()), RX), fX
          },
          setPannerAttr: XX => {
            let {
              coneInnerAngle: CX,
              coneOuterAngle: aX = 360,
              coneOuterGain: nX,
              distanceModel: AX,
              maxDistance: oX,
              panningModel: iX,
              refDistance: LX,
              rolloffFactor: cX
            } = XX;
            return this._setPannerAttr({
              id: RX,
              coneInnerAngle: CX,
              coneOuterAngle: aX,
              coneOuterGain: nX,
              distanceModel: AX,
              maxDistance: oX,
              panningModel: iX,
              refDistance: LX,
              rolloffFactor: cX
            }), fX
          },
          setPosition: XX => {
            var CX;
            return null === (CX = this.liveHowl()) || void 0 === CX || CX.pos(XX[2], XX[1], XX[0], RX), fX
          }
        };
        return fX
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AX.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(XX) {
        this._volumeMultiplier.setMultiplierType("globalVolume", XX), this._howl.volume(XX)
      }
      _setPannerAttr(XX) {
        let {
          id: RX,
          coneInnerAngle: CX = 360,
          coneOuterAngle: fX = 360,
          coneOuterGain: aX = 0,
          distanceModel: nX = "inverse",
          maxDistance: AX = 1e3,
          panningModel: oX = "HRTF",
          refDistance: iX = PX.g,
          rolloffFactor: LX = 1
        } = XX;
        const cX = this.liveHowl();
        if (null === cX) return;
        cX.pannerAttr({
          coneOuterAngle: fX
        }, RX);
        const dX = {
          coneInnerAngle: CX,
          coneOuterAngle: fX,
          coneOuterGain: aX,
          distanceModel: nX,
          maxDistance: AX,
          panningModel: oX,
          refDistance: iX,
          rolloffFactor: LX
        };
        cX.pannerAttr(dX, RX)
      }
    }
    const WX = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new eX.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, GX.j.subscribe("appManagerUpdated|soundVolume", (XX => {
          const RX = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const CX of RX) CX.setGlobalVolume(XX)
        }))
      }
      play(XX, RX) {
        var CX;
        let nX, AX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (CX = (0, hX.f)()) || void 0 === CX ? void 0 : CX.kF,
          oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PX.d,
          iX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PX.g,
          cX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var GX;
        (0, hX.f)() ? nX = !!Array.isArray(AX) || (0, LX.e)(AX) !== (null === (GX = (0, hX.f)()) || void 0 === GX ? void 0 : GX.kF): nX = !1;
        const NX = (0, fX.m)(XX),
          bX = this.loadSound(nX ? this.spatialSounds : this.stereoSounds, XX);
        if (!nX) {
          const XX = bX.play(cX);
          return XX.setRelativeVolume(RX), XX
        }
        const QX = (0, hX.f)(),
          TX = Array.isArray(AX) ? AX : QX.PJ.iW(AX),
          zX = QX.PJ.iW(QX.kF);
        if (!TX || dX().sqrDist(TX, zX) > oX * oX) return SX;
        let WX;
        if (!cX) {
          if (!this.spatialVoices.admit({
              group: jX.has(NX) ? null : (0, eX.f)(XX),
              loudness: (0, eX.e)(RX, dX().FA(TX, zX), iX),
              startMs: performance.now(),
              getDurationMs: () => {
                var XX, RX;
                return null !== (XX = null === (RX = WX) || void 0 === RX ? void 0 : RX.getDurationMs()) && void 0 !== XX ? XX : 0
              },
              isAlive: () => {
                var XX, RX;
                return null !== (XX = null === (RX = WX) || void 0 === RX ? void 0 : RX.isAlive()) && void 0 !== XX && XX
              },
              canStop: () => {
                var XX, RX;
                return null !== (XX = null === (RX = WX) || void 0 === RX ? void 0 : RX.stopsAtOnce()) && void 0 !== XX && XX
              },
              stop: () => {
                var XX;
                null === (XX = WX) || void 0 === XX || XX.stop()
              }
            })) return SX
        }
        return WX = bX.play(cX), WX.setRelativeVolume(RX), WX.setPannerAttr({
          refDistance: iX
        }), WX.setPosition([TX[0], TX[1] + aX.d.Nb * aX.d.playerEyeToHeightRatio, TX[2]]), !cX && (0, uX.h)() && (0, uX.f)(NX, XX, TX[0] - zX[0], TX[2] - zX[2]), WX
      }
      preload(XX) {
        const RX = (0, fX.s)(XX) ? [XX] : (0, fX.y)(XX);
        if (0 === RX.length) throw new Error(`Invalid sound name ${XX} (no sound has it or starts with it)`);
        for (const CX of RX) this.loadSound(this.stereoSounds, CX)
      }
      preloadAtIdle(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TX.d;
        const CX = XX.filter((XX => !this.idlePreloads.has(XX)));
        for (const aX of CX) this.idlePreloads.add(aX);
        const fX = this.idlePreloadGeneration;
        (0, QX.e)(CX, {
          ...RX,
          MX: () => fX !== this.idlePreloadGeneration,
          fetchFile: XX => {
            this.idlePreloads.delete(XX);
            try {
              return this.preload(XX), Promise.resolve()
            } catch (RX) {
              return Promise.reject(RX)
            }
          }
        })
      }
      loadSound(XX, RX) {
        const CX = XX[RX];
        if (CX) return CX;
        const aX = this.makeSound(XX, RX);
        for (const AX of null !== (nX = (0, fX.t)(RX)) && void 0 !== nX ? nX : []) {
          var nX;
          XX[AX] || this.makeSound(XX, AX)
        }
        return aX
      }
      makeSound(XX, RX) {
        (0, TX.e)(RX);
        const CX = new zX(RX);
        return CX.setGlobalVolume(NX.d.get("soundVolume")), XX[RX] = CX, CX
      }
      freeSoundsAfterGame() {
        this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const XX of [this.stereoSounds, this.spatialSounds])
          for (const [RX, CX] of Object.entries(XX)) !bX.d.has((0, fX.m)(RX)) && CX.loaded() && (CX.unloadOnceIdle(), delete XX[RX])
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);