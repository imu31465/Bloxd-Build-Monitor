export const id = 246;
export const ids = [246];
export const modules = {
  39642: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      GiftOpening: () => pu
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1424),
      nU = FU(22),
      NU = FU(1833),
      dU = FU(36805),
      AU = FU(6043),
      oU = FU(1796),
      WU = FU(1712),
      KU = FU(3826),
      xU = FU(4220),
      LU = FU(3763),
      eU = FU(1342),
      bU = FU(5121),
      qU = FU(1548);
    const CU = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function vU(UU) {
      let {
        wrap: uU,
        className: FU,
        rootRef: tU,
        bodyRef: aU,
        lidRef: pU,
        seamRef: nU
      } = UU;
      const NU = CU[uU];
      return (0, qU.jsxs)("div", {
        className: gU()("GiftBox", `GiftBoxWrap_${uU}`, FU),
        ref: tU,
        children: [(0, qU.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, qU.jsxs)("div", {
          className: "GiftBoxBody",
          ref: aU,
          children: [(0, qU.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, qU.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [NU && (0, qU.jsx)("span", {
                className: "GiftBoxPrint",
                children: NU
              }), "blocks" === uU && (0, qU.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, qU.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, qU.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, qU.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, qU.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, qU.jsxs)("div", {
              className: "GiftBoxLid",
              ref: pU,
              children: [(0, qU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, qU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, qU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, qU.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, qU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, qU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, qU.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, qU.jsx)("div", {
            className: "GiftBoxSeam",
            ref: nU
          })]
        })]
      })
    }
    var iU = FU(5802),
      sU = FU(4984),
      GU = FU(3591);

    function PU(UU, uU) {
      const [FU] = uU.cosmeticPacks;
      return void 0 !== FU ? (0, GU.k)(FU) : uU.superDays > 0 ? UU("paymentHistory:superRankDays", {
        count: uU.superDays
      }) : uU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
        count: uU.hyperDays
      }) : UU("paymentHistory:premiumCurrency", {
        count: uU.premiumCurrency
      })
    }

    function hU(UU) {
      var uU, FU;
      const {
        t: tU
      } = (0, pU.C)(), aU = sU.p.find((uU => uU.id === UU.message));
      return {
        message: void 0 === aU ? null : tU(aU.key, {
          name: UU.recipientName,
          level: null !== (uU = UU.senderLevel) && void 0 !== uU ? uU : 1,
          tier: null !== (FU = UU.tierLabel) && void 0 !== FU ? FU : ""
        }),
        level: null === UU.senderLevel || "levelFlex" === (null === aU || void 0 === aU ? void 0 : aU.kind) ? null : tU("giftOpening:gifterLevel", {
          level: UU.senderLevel
        })
      }
    }

    function EU(UU) {
      let {
        gift: uU,
        shown: FU
      } = UU;
      const {
        t: tU
      } = (0, pU.C)(), {
        message: aU,
        level: nU
      } = hU(uU);
      return (0, qU.jsxs)("div", {
        className: gU()("GiftOpeningCard", {
          GiftOpeningCardShown: FU
        }),
        children: [(0, qU.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: PU(tU, uU.items)
        }), null !== aU && (0, qU.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: aU
        }), (0, qU.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [uU.senderName, null !== nU && ` \xb7 ${nU}`]
        })]
      })
    }

    function yU(UU) {
      let {
        gift: uU
      } = UU;
      const {
        message: FU,
        level: tU
      } = hU(uU);
      return (0, qU.jsxs)(qU.Fragment, {
        children: [null !== FU && (0, qU.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${FU}"`
        }), null !== tU && (0, qU.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: tU
        })]
      })
    }

    function cU(UU) {
      let {
        gift: uU,
        preview: FU,
        analyticsValue: tU,
        onReplay: aU,
        onClose: gU
      } = UU;
      const {
        t: dU
      } = (0, pU.C)(), {
        gameState: AU
      } = (0, nU.m)(["gameState"]), KU = !FU && uU.items.cosmeticPacks.length > 0 && !(0, nU.e)(AU);
      return (0, qU.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [FU && (0, qU.jsxs)(oU.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: aU,
          children: [(0, qU.jsx)(WU.c, {
            name: "rotate-right"
          }), " ", dU("giftOpening:replay")]
        }), KU && (0, qU.jsx)(oU.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, NU.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: tU
            }), (0, GU.o)(), gU()
          },
          children: dU("general:customize")
        }), (0, qU.jsx)(oU.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !KU,
          touchPressOn: "pointerup",
          onClick: gU,
          children: dU(FU ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var zU = FU(39648);
    const JU = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      SU = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      ZU = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function jU(UU, uU) {
      return "sting" === UU ? JU[uU] : SU[UU]
    }

    function QU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        zU.d.play(jU(UU, uU), ZU[UU]).rate(Math.pow(2, 2 * FU / 12))
      } catch (tU) {
        console.warn("[gift-opening] a sound failed to play", tU)
      }
    }
    const rU = "cubic-bezier(0.22, 1, 0.36, 1)";
    class IU {
      constructor(UU, uU) {
        this.parts = UU, this.options = uU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(UU) {
        this.phase = UU, this.options.onPhase(UU)
      }
      at(UU, uU) {
        this.timers.push(setTimeout(uU, UU))
      }
      animate(UU, uU, FU) {
        this.animations.push(UU.animate(uU, {
          fill: "forwards",
          ...FU
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: UU,
          reducedMotion: uU
        } = this.options, FU = uU ? [{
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
        this.animate(this.parts.body, FU, {
          duration: uU ? 200 : UU.arriveMs,
          fill: "none"
        }), this.at(uU ? 200 : UU.arriveMs, (() => {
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
        }), QU("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: UU,
          tier: uU,
          fx: FU
        } = this.options;
        this.setPhase("charge");
        const tU = UU.wobbles,
          aU = UU.burstAt,
          gU = (UU.chargeMs - 80) / tU.length,
          pU = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / aU
          }];
        tU.forEach(((UU, FU) => {
          const tU = 80 + FU * gU;
          pU.push({
            transform: `rotate(${UU}deg) translateX(${.3*UU}px)`,
            offset: (tU + .3 * gU) / aU
          }), pU.push({
            transform: `rotate(${-UU}deg) translateX(${.3*-UU}px)`,
            offset: (tU + .75 * gU) / aU
          }), this.at(tU, (() => {
            QU("wobble", uU, FU)
          }))
        })), pU.push({
          transform: "rotate(0deg)",
          offset: UU.chargeMs / aU
        }), pU.push({
          transform: "scale(1.12, 0.84)",
          offset: (UU.chargeMs + 40) / aU
        }), pU.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, pU, {
          duration: aU
        });
        const nU = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        tU.forEach(((UU, uU) => {
          const FU = (uU + 1) / (tU.length + .5);
          nU.push({
            opacity: FU,
            transform: `translate(-50%, -50%) scale(${.7+.5*FU})`,
            offset: (80 + (uU + 1) * gU) / aU
          })
        })), nU.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, nU, {
          duration: aU,
          easing: "linear"
        });
        const NU = this.parts.box.querySelector(".GiftBoxCracks");
        NU && this.animate(NU, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: aU,
          easing: "steps(3, end)"
        });
        const {
          x: dU,
          y: AU
        } = this.boxCentre();
        null === FU || void 0 === FU || FU.charge(dU, AU, UU.chargeMs), this.at(aU, (() => {
          this.burst(aU)
        }))
      }
      boxCentre() {
        const UU = this.parts.box.getBoundingClientRect();
        return {
          x: UU.left + UU.width / 2,
          y: UU.top + .45 * UU.height,
          floorY: UU.bottom
        }
      }
      burst(UU) {
        const {
          timeline: uU,
          tier: FU,
          fx: tU
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const aU = uU => Math.max(0, uU - UU),
          gU = {
            duration: 620,
            easing: rU
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], gU);
        for (const dU of this.parts.lid.querySelectorAll(":scope > *")) this.animate(dU, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], gU);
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
            easing: rU
          }), uU.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: uU.flashAlpha,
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
            easing: rU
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
            easing: rU
          }), uU.kickPx > 0) {
          const UU = uU.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${UU}px, ${-UU}px)`
          }, {
            transform: `translate(${.7*-UU}px, ${.5*UU}px)`
          }, {
            transform: `translate(${.4*UU}px, ${.3*UU}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        QU("pop", FU), QU("sparkle", FU, 2);
        const {
          x: pU,
          y: nU,
          floorY: NU
        } = this.boxCentre();
        null === tU || void 0 === tU || tU.burst(pU, nU, uU.burstParticles, NU), this.at(aU(uU.revealAt), (() => {
          this.reveal()
        })), this.at(aU(uU.cardAt), (() => {
          this.setPhase("card")
        })), this.at(aU(uU.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: UU,
          tier: uU,
          fx: FU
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
          easing: rU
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
        }), QU("sting", uU), null === FU || void 0 === FU || FU.linger(this.boxCentre().x, UU.buttonsAt - UU.revealAt + 1500, UU.rain)
      }
      skip() {
        var UU;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (UU = this.options.fx) || void 0 === UU || UU.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const UU of this.animations) UU.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const UU of this.timers) clearTimeout(UU);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const kU = {
      2: 500,
      3: 1200
    };
    const BU = {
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

    function MU(UU) {
      const uU = BU[UU];
      return {
        ...uU,
        burstAt: uU.chargeMs + uU.hitStopMs
      }
    }
    const XU = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function RU(UU, uU, FU) {
      const tU = document.createElement("canvas"),
        aU = Math.ceil(UU * uU);
      tU.width = aU, tU.height = aU;
      const gU = tU.getContext("2d");
      return gU && FU(gU, aU), {
        image: tU
      }
    }

    function fU(UU, uU) {
      return RU(16, uU, ((uU, FU) => {
        uU.fillStyle = UU, uU.fillRect(.3 * FU, 0, .4 * FU, FU)
      }))
    }

    function lU(UU, uU, FU) {
      return RU(14, FU, ((FU, tU) => {
        FU.fillStyle = uU, FU.fillRect(0, 0, tU, tU), FU.fillStyle = UU, FU.fillRect(0, 0, tU, .35 * tU)
      }))
    }

    function OU(UU, uU) {
      return RU(18, uU, ((uU, FU) => {
        uU.fillStyle = UU, uU.beginPath(), uU.moveTo(FU / 2, 0), uU.lineTo(.85 * FU, .55 * FU), uU.lineTo(FU / 2, FU), uU.lineTo(.2 * FU, .45 * FU), uU.closePath(), uU.fill(), uU.fillStyle = "rgba(255,255,255,0.55)", uU.beginPath(), uU.moveTo(FU / 2, 0), uU.lineTo(.6 * FU, .5 * FU), uU.lineTo(.2 * FU, .45 * FU), uU.closePath(), uU.fill()
      }))
    }

    function TU(UU, uU) {
      return RU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, uU, ((uU, FU) => {
        const tU = FU / 2;
        uU.fillStyle = UU, uU.beginPath();
        for (let UU = 0; UU < 10; UU++) {
          const FU = UU % 2 === 0 ? tU : .45 * tU,
            aU = -Math.PI / 2 + UU * Math.PI / 5;
          uU.lineTo(tU + Math.cos(aU) * FU, tU + Math.sin(aU) * FU)
        }
        uU.closePath(), uU.fill()
      }))
    }

    function HU(UU, uU) {
      return RU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, uU, ((uU, FU) => {
        const tU = uU.createRadialGradient(FU / 2, FU / 2, 0, FU / 2, FU / 2, FU / 2);
        tU.addColorStop(0, "rgba(255,255,255,1)"), tU.addColorStop(.25, UU), tU.addColorStop(1, "rgba(0,0,0,0)"), uU.fillStyle = tU, uU.fillRect(0, 0, FU, FU)
      }))
    }
    const mU = {
      classic: UU => [fU("#e63946", UU), fU("#ffffff", UU), fU("#ffd166", UU), fU("#2a9d8f", UU), TU("#ffd166", UU, 14)],
      blocks: UU => [lU("#6abe30", "#8a5a33", UU), lU("#8a5a33", "#6d4426", UU), lU("#9da3a6", "#7b8083", UU), lU("#7ff3f0", "#3fb7c0", UU)],
      gems: UU => [OU("#b673ff", UU), OU("#ff7ad9", UU), OU("#6fe0ff", UU), OU("#ffffff", UU)],
      stars: UU => [TU("#fff6b0", UU), TU("#ffffff", UU, 14), TU("#9fd0ff", UU, 12), HU("#9fd0ff", UU, 16)],
      legend: UU => [fU("#ffc83d", UU), fU("#ff5d8f", UU), fU("#5ab8ff", UU), fU("#7cf29a", UU), TU("#ffc83d", UU), TU("#fff4c2", UU, 14)],
      sweater: UU => [HU("#ffffff", UU, 18), HU("#dff3ff", UU, 12), TU("#ffffff", UU, 12)],
      festive: UU => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((uU => function(UU, uU) {
        return RU(26, uU, ((uU, FU) => {
          uU.font = `${Math.round(.8*FU)}px sans-serif`, uU.textAlign = "center", uU.textBaseline = "middle", uU.fillText(UU, FU / 2, FU / 2 + .05 * FU)
        }))
      }(uU, UU)))
    };
    const wU = {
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

    function YU(UU) {
      let [uU, FU] = UU;
      return uU + Math.random() * (FU - uU)
    }

    function VU(UU) {
      return UU[Math.floor(Math.random() * UU.length)]
    }
    class DU {
      constructor(UU, uU) {
        var FU, tU, aU;
        this.canvas = UU, this.options = uU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Bo = UU => {
          const uU = Math.min(UU - this.lastAt, 50);
          this.lastAt = UU, this.spawnLingering(uU), this.step(uU), this.draw();
          const FU = UU < this.embersUntil || UU < this.rainUntil;
          this.frame = this.particles.length > 0 || FU ? requestAnimationFrame(this.Bo) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, uU.phone ? 1.5 : 2), this.sprites = (FU = uU.wrap, tU = XU[uU.tier], aU = this.scale, {
          burst: mU[FU](aU),
          spark: HU(tU, aU),
          rain: [TU("#ffc83d", aU, 16), fU("#ffc83d", aU), fU("#fff1b8", aU)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: UU,
          clientHeight: uU
        } = this.canvas;
        this.canvas.width = Math.round(UU * this.scale), this.canvas.height = Math.round(uU * this.scale)
      }
      count(UU) {
        return Math.round(this.options.phone ? UU / 2 : UU)
      }
      add(UU) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          pT: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: UU.x,
          fromY: UU.y,
          toX: UU.x,
          toY: UU.y,
          floorY: 1 / 0,
          additive: !1,
          ...UU,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(UU, uU, FU) {
        for (let tU = 0; tU < this.count(18 + 8 * this.options.tier); tU++) {
          const tU = Math.random() * Math.PI * 2,
            aU = YU([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: UU,
            y: uU,
            fromX: UU + Math.cos(tU) * aU,
            fromY: uU + Math.sin(tU) * aU,
            size: YU([.5, 1]),
            lifeMs: FU * YU([.55, 1]),
            additive: !0
          })
        }
      }
      burst(UU, uU, FU, tU) {
        const aU = wU[this.options.wrap];
        for (let gU = 0; gU < this.count(FU); gU++) {
          const FU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            gU = YU(aU.speed);
          this.add({
            sprite: VU(this.sprites.burst),
            x: UU + 30 * (Math.random() - .5),
            y: uU,
            vx: Math.cos(FU) * gU,
            pT: Math.sin(FU) * gU,
            gravity: aU.gravity,
            drag: aU.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: aU.flutter ? YU([8, 16]) : 0,
            size: YU([.7, 1.15]),
            lifeMs: YU(aU.lifeMs),
            floorY: aU.bounce ? tU : 1 / 0
          })
        }
        for (let gU = 0; gU < this.count(16 + 8 * this.options.tier); gU++) {
          const FU = Math.random() * Math.PI * 2,
            tU = YU([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: UU,
            y: uU,
            vx: Math.cos(FU) * tU,
            pT: Math.sin(FU) * tU,
            gravity: 200,
            drag: .05,
            size: YU([.4, .9]),
            lifeMs: YU([350, 700]),
            additive: !0
          })
        }
      }
      linger(UU, uU, FU) {
        const tU = performance.now();
        this.embersX = UU, this.embersUntil = tU + uU, this.rainUntil = FU ? tU + Math.min(uU, 1800) : 0, this.wake()
      }
      spawnLingering(UU) {
        const {
          clientWidth: uU,
          clientHeight: FU
        } = this.canvas, tU = performance.now(), aU = (tU < this.embersUntil ? this.count(14) : 0) + (tU < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += aU * UU / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, tU < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: VU(this.sprites.rain),
          x: Math.random() * uU,
          y: -20,
          vx: 60 * (Math.random() - .5),
          pT: YU([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: YU([6, 12]),
          size: YU([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(uU, 420),
          y: FU * YU([.55, .8]),
          vx: 20 * (Math.random() - .5),
          pT: -YU([30, 70]),
          drag: .6,
          size: YU([.3, .6]),
          lifeMs: YU([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var UU;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (UU = this.context) || void 0 === UU || UU.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Bo), this.canvas.style.visibility = "visible")
      }
      step(UU) {
        const uU = UU / 1e3;
        let FU = 0;
        for (const tU of this.particles)
          if (tU.ageMs += UU, !(tU.ageMs >= tU.lifeMs)) {
            if ("converge" === tU.motion) {
              const UU = tU.ageMs / tU.lifeMs,
                uU = UU * UU * UU;
              tU.x = tU.fromX + (tU.toX - tU.fromX) * uU, tU.y = tU.fromY + (tU.toY - tU.fromY) * uU
            } else {
              const UU = Math.pow(1 - tU.drag, uU);
              tU.vx *= UU, tU.pT = tU.pT * UU + tU.gravity * uU, tU.x += tU.vx * uU, tU.y += tU.pT * uU, tU.y > tU.floorY && tU.pT > 0 && (tU.y = tU.floorY, tU.pT *= -.35, tU.vx *= .6, tU.floorY = 1 / 0)
            }
            tU.rotation += tU.spin * uU, tU.flutter += tU.flutterSpeed * uU, this.particles[FU++] = tU
          } this.particles.length = FU
      }
      draw() {
        const UU = this.context;
        if (UU) {
          UU.setTransform(1, 0, 0, 1, 0, 0), UU.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const uU of this.particles) {
            const FU = uU.ageMs / uU.lifeMs,
              tU = "converge" === uU.motion ? .35 + .65 * FU : Math.min(1, 4 * (1 - FU)),
              aU = uU.size,
              gU = Math.cos(uU.rotation) * aU,
              pU = Math.sin(uU.rotation) * aU,
              nU = 0 === uU.flutterSpeed ? 1 : Math.cos(uU.flutter);
            UU.globalAlpha = tU, UU.globalCompositeOperation = uU.additive ? "lighter" : "source-over", UU.setTransform(gU * nU, pU * nU, -pU, gU, uU.x * this.scale, uU.y * this.scale);
            const {
              image: NU
            } = uU.sprite;
            UU.drawImage(NU, -NU.width / 2, -NU.height / 2)
          }
          UU.globalAlpha = 1, UU.globalCompositeOperation = "source-over"
        }
      }
    }
    var Uu = FU(3732),
      uu = FU(1900),
      Fu = FU(1906),
      tu = FU(3509);
    var au = FU(5079);
    const gu = 5e3;

    function pu(UU) {
      let {
        request: uU
      } = UU;
      const {
        t: FU
      } = (0, pU.C)(), {
        userContext: aU
      } = (0, eU.b)(), {
        gift: CU,
        preview: GU
      } = uU, {
        isTouchScreen: PU
      } = (0, nU.m)(["isTouchScreen"]), hU = function(UU) {
        var uU;
        const FU = sU.q.find((uU => uU.id === UU));
        return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== uU ? uU : "classic"
      }(CU.wrap), JU = (SU = CU.gems) >= kU[3] ? 3 : SU >= kU[2] ? 2 : 1;
      var SU;
      const ZU = `${hU}:t${JU}`,
        [QU] = (0, tU.useState)((() => function(UU, uU) {
          const [FU] = UU.cosmeticPacks;
          let tU = null;
          if ((0, Uu.d)(UU) ? tU = "rank" : void 0 === FU && UU.premiumCurrency > 0 && (tU = "gems"), void 0 === FU) return {
            cosmetics: uU,
            badge: tU
          };
          const aU = (0, uu.i)(FU),
            gU = void 0 === aU ? void 0 : Fu.e[aU];
          if (void 0 !== gU) return {
            cosmetics: gU.cosmetics,
            badge: tU
          };
          const pU = {
              ...uU
            },
            nU = new Set;
          for (const NU of (0, tu.i)(FU)) {
            const [UU, uU] = NU.split("|");
            nU.has(UU) || (nU.add(UU), pU[UU] = uU)
          }
          return {
            cosmetics: pU,
            badge: tU
          }
        }(CU.items, {
          ...aU.getPlayerCosmetics()
        }))),
        [rU, BU] = (0, tU.useState)("arrive"),
        [RU, fU] = (0, tU.useState)(0),
        [lU, OU] = (0, tU.useState)(!1),
        [TU, HU] = (0, tU.useState)(!1),
        [mU, wU] = (0, tU.useState)(!1),
        YU = (0, tU.useRef)(null),
        VU = (0, tU.useRef)(null),
        pu = {
          box: (0, tU.useRef)(null),
          body: (0, tU.useRef)(null),
          lid: (0, tU.useRef)(null),
          seam: (0, tU.useRef)(null),
          character: (0, tU.useRef)(null),
          ring: (0, tU.useRef)(null),
          beam: (0, tU.useRef)(null),
          flash: (0, tU.useRef)(null),
          shake: (0, tU.useRef)(null),
          canvas: (0, tU.useRef)(null)
        };
      (0, bU.f)("paused"), (0, tU.useEffect)((() => {
        const UU = setTimeout((() => {
          wU(!0)
        }), gu);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, tU.useEffect)((() => {
        const UU = (0, au.e)(),
          FU = pu.canvas.current,
          tU = FU && !UU ? new DU(FU, {
            wrap: hU,
            tier: JU,
            phone: PU
          }) : null,
          aU = () => {
            null === tU || void 0 === tU || tU.resize()
          };
        window.addEventListener("resize", aU),
          function(UU) {
            for (const uU of ["wobble", "pop", "sparkle", "sting"]) zU.d.preload(jU(uU, UU))
          }(JU), BU("arrive");
        const gU = new IU({
          box: pu.box.current,
          body: pu.body.current,
          lid: pu.lid.current,
          seam: pu.seam.current,
          character: pu.character.current,
          ring: pu.ring.current,
          beam: pu.beam.current,
          flash: pu.flash.current,
          shake: pu.shake.current
        }, {
          tier: JU,
          timeline: MU(JU),
          reducedMotion: UU,
          fx: tU,
          onPhase: BU,
          onOpened: () => {
            var UU;
            GU || ((0, NU.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ZU
            }), null === (UU = uU.onOpened) || void 0 === UU || UU.call(uU))
          }
        });
        return VU.current = gU, gU.arrive(), () => {
          window.removeEventListener("resize", aU), gU.dispose(), tU && (! function(UU) {
            if (UU.frameMs.length < 10) return;
            const uU = [...UU.frameMs].sort(((UU, uU) => UU - uU)),
              FU = {
                frames: uU.length,
                medianFps: Math.round(1e3 / Math.max(uU[Math.floor(uU.length / 2)], 1)),
                p95FrameMs: Math.round(uU[Math.floor(.95 * uU.length)])
              };
            window.giftOpeningFrames = FU, console.info("[gift-opening] frames", FU)
          }(tU), tU.stop())
        }
      }), [RU]);
      const nu = () => {
          (0, iU.e)(uU)
        },
        Nu = () => {
          var UU;
          GU || (0, NU.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ZU}:${rU}`
          }), null === (UU = VU.current) || void 0 === UU || UU.skip()
        },
        du = lU || TU || mU,
        Au = "arrive" === rU || "wait" === rU || "charge" === rU,
        ou = "charge" === rU || "reveal" === rU || "card" === rU || "wait" === rU && du,
        Wu = {
          "--gift-tier": XU[JU]
        };
      return (0, qU.jsx)(AU.c, {
        className: "GiftOpeningScreen",
        close: "done" === rU ? nu : ou ? Nu : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, qU.jsxs)("div", {
          className: gU()("GiftOpening", `GiftOpeningTier${JU}`, `GiftOpeningPhase_${rU}`, {
            GiftOpeningDrawn: lU
          }),
          style: Wu,
          ref: pu.shake,
          children: [(0, qU.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, qU.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, qU.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, qU.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: pu.beam
            }), (0, qU.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: pu.character,
              children: [(0, qU.jsx)(tU.Suspense, {
                fallback: null,
                children: (0, qU.jsx)(xU.b, {
                  ref: YU,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: Au ? null : dU.c.store.yaw,
                  onNoWebGl: () => {
                    HU(!0)
                  },
                  onReady: () => {
                    var UU, uU;
                    null === (UU = YU.current) || void 0 === UU || UU.resetCamera(), null === (uU = YU.current) || void 0 === uU || uU.setAllCosmetics(QU.cosmetics)
                  },
                  onDrawn: () => {
                    OU(!0)
                  }
                })
              }), (TU || !Au && !lU) && (0, qU.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, qU.jsx)(LU.d, {
                  cosmetics: QU.cosmetics
                })
              }), QU.badge && (0, qU.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === QU.badge ? (0, qU.jsx)(KU.h, {}) : (0, qU.jsx)(WU.c, {
                  name: "bolt"
                })
              })]
            }), (0, qU.jsx)(vU, {
              wrap: hU,
              className: gU()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === rU
              }),
              rootRef: pu.box,
              bodyRef: pu.body,
              lidRef: pu.lid,
              seamRef: pu.seam
            }), (0, qU.jsx)("div", {
              className: "GiftOpeningRing",
              ref: pu.ring
            })]
          }), (0, qU.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: pu.canvas
          }), (0, qU.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: pu.flash
          }), Au && (0, qU.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, qU.jsx)("div", {
              className: "SmallTextBold",
              children: FU("giftOpening:sentYou", {
                name: CU.senderName
              })
            }), (0, qU.jsx)(yU, {
              gift: CU
            })]
          }), "wait" === rU && du && (0, qU.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: FU("giftOpening:tapToOpen")
          }), (0, qU.jsx)(EU, {
            gift: CU,
            shown: "card" === rU || "done" === rU
          }), "done" !== rU && (0, qU.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": FU("giftOpening:tapToOpen"),
            onClick: () => {
              var UU;
              ("wait" !== rU || du) && (null === (UU = VU.current) || void 0 === UU || UU.tap())
            }
          }), ou && (0, qU.jsxs)(oU.j, {
            className: "GiftOpeningSkip",
            onClick: Nu,
            children: [FU("giftOpening:skip"), " ", (0, qU.jsx)(WU.c, {
              name: "arrow-right"
            })]
          }), "done" === rU && (0, qU.jsx)(cU, {
            gift: CU,
            preview: GU,
            analyticsValue: ZU,
            onReplay: () => {
              fU(RU + 1)
            },
            onClose: nu
          })]
        })
      })
    }
  },
  36814: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => aU,
      i: () => oU
    });
    var tU = FU(1906);

    function aU(UU) {
      var uU;
      return {
        ...nU.store,
        yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
      }
    }
    const gU = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      pU = {
        ...gU,
        radius: 33,
        target: [0, 3.9, 0]
      },
      nU = {
        player: gU,
        store: pU,
        showcase: {
          ...pU,
          target: [0, 1.9, 0]
        }
      };

    function NU(UU, uU) {
      UU instanceof Promise ? UU.then(uU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : uU(UU)
    }
    class dU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var uU;
        this.view = UU, null === (uU = this.opened) || void 0 === uU || uU.show(UU)
      }
      resize(UU, uU) {
        var FU;
        this.size = {
          width: UU,
          height: uU
        }, null === (FU = this.opened) || void 0 === FU || FU.resize(UU, uU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class AU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, uU;
        return null !== (UU = null === (uU = this.opened) || void 0 === uU ? void 0 : uU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, uU) {
        var FU;
        null === (FU = this.opened) || void 0 === FU || FU.setCosmetic(UU, uU)
      }
      setNametag(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setNametag(UU)
      }
      playEmote(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.playEmote(UU)
      }
      setOrbit(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      async untilDrawn(UU) {
        var uU;
        await this.ready, await (null === (uU = this.opened) || void 0 === uU ? void 0 : uU.untilDrawn(UU))
      }
      resize() {
        for (var UU, uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        this.size = FU, null === (UU = this.opened) || void 0 === UU || UU.resize(...FU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const oU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new dU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new dU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new dU(this.current().openMobLineup(UU))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, uU) {
        return new AU(this.current().openCharacter(UU, uU))
      }
    }
  },
  36805: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU.e,
      g: () => tU.h,
      i: () => tU.i
    });
    var tU = FU(36814);
    class aU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class gU {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(98), FU.e(186)]).then((() => FU(44853))))), this.characterScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(176), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(242), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(269), FU.e(98), FU.e(305), FU.e(184)]).then((() => FU(44934)))))
      }
      openMob(UU) {
        return this.mobScene.run((uU => uU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((uU => uU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((uU => uU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, uU) {
        return this.characterScene.run((FU => FU.openCharacterPreview(UU, uU)))
      }
    }
    tU.i.setDefaultHost((() => new gU))
  },
  39668: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      e: () => dU,
      f: () => pU,
      i: () => nU
    });
    var tU = FU(721),
      aU = FU(2841);

    function gU(UU) {
      return UU === (0, aU.i)().FY ? (0, aU.i)().pY : UU
    }

    function pU(UU, uU) {
      const FU = gU(uU);
      return String(FU) === String(UU.pY) ? UU.pY : FU
    }

    function nU(UU) {
      return !(0, tU.Q)(UU) && gU(UU) === (0, aU.i)().pY
    }
    const NU = "gravity";

    function dU() {
      return (0, aU.i)().physics[NU][1]
    }
  },
  39648: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => hU
    });
    var tU = FU(39651),
      aU = FU(221),
      gU = FU(6491),
      pU = FU(39653),
      nU = FU(39659),
      NU = FU(39721),
      dU = FU(39668),
      AU = FU(402),
      oU = FU.n(AU),
      WU = FU(2841),
      KU = FU(39715),
      xU = FU(25),
      LU = FU(22),
      eU = FU(39672),
      bU = FU(39676),
      qU = FU(39683),
      CU = FU(39687),
      vU = FU(39698),
      iU = FU(39706);
    const sU = new Set(["note"]);
    const GU = {
      stop: () => GU,
      fade: () => GU,
      rate: () => GU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => GU,
      setPannerAttr: () => GU,
      setPosition: () => GU
    };
    class PU {
      constructor(UU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new NU.h, this._howl = (0, nU.countDecodesAs)(new gU.Howl({
          src: [...(0, tU.t)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = this._howl.play(pU.b);
        UU && this._howl.loop(!0, uU);
        let FU = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), uU);
        const tU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(uU), tU
          },
          fade: (UU, FU, aU) => {
            var gU;
            return null === (gU = this.liveHowl()) || void 0 === gU || gU.fade(UU, FU, aU, uU), tU
          },
          rate: UU => {
            var FU;
            return null === (FU = this.liveHowl()) || void 0 === FU || FU.rate(UU, uU), tU
          },
          stopsAtOnce: () => this._howl.playing(uU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(uU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(uU) ? 1e3 * this._howl.duration(uU) / this._howl.rate(uU) : 0,
          getVolume: () => FU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => FU,
          setRelativeVolume: UU => {
            var aU;
            if (UU > 1) throw new Error("Volume should be <= 1");
            return FU = LU.d.get("soundOnFromAd") ? UU : 0, null === (aU = this.liveHowl()) || void 0 === aU || aU.volume(Math.min(1, FU * this._volumeMultiplier.getTotalMultipliedVal()), uU), tU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: FU,
              coneOuterAngle: aU = 360,
              coneOuterGain: gU,
              distanceModel: pU,
              maxDistance: nU,
              panningModel: NU,
              refDistance: dU,
              rolloffFactor: AU
            } = UU;
            return this._setPannerAttr({
              id: uU,
              coneInnerAngle: FU,
              coneOuterAngle: aU,
              coneOuterGain: gU,
              distanceModel: pU,
              maxDistance: nU,
              panningModel: NU,
              refDistance: dU,
              rolloffFactor: AU
            }), tU
          },
          setPosition: UU => {
            var FU;
            return null === (FU = this.liveHowl()) || void 0 === FU || FU.pos(UU[2], UU[1], UU[0], uU), tU
          }
        };
        return tU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, pU.c)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: uU,
          coneInnerAngle: FU = 360,
          coneOuterAngle: tU = 360,
          coneOuterGain: aU = 0,
          distanceModel: gU = "inverse",
          maxDistance: pU = 1e3,
          panningModel: nU = "HRTF",
          refDistance: NU = KU.g,
          rolloffFactor: dU = 1
        } = UU;
        const AU = this.liveHowl();
        if (null === AU) return;
        AU.pannerAttr({
          coneOuterAngle: tU
        }, uU);
        const oU = {
          coneInnerAngle: FU,
          coneOuterAngle: tU,
          coneOuterGain: aU,
          distanceModel: gU,
          maxDistance: pU,
          panningModel: nU,
          refDistance: NU,
          rolloffFactor: dU
        };
        AU.pannerAttr(oU, uU)
      }
    }
    const hU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new eU.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, xU.h.subscribe("appManagerUpdated|soundVolume", (UU => {
          const uU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const FU of uU) FU.setGlobalVolume(UU)
        }))
      }
      play(UU, uU) {
        var FU;
        let gU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FU = (0, WU.i)()) || void 0 === FU ? void 0 : FU.pY,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KU.e,
          NU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : KU.g,
          AU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var xU;
        (0, WU.i)() ? gU = !!Array.isArray(pU) || (0, dU.d)(pU) !== (null === (xU = (0, WU.i)()) || void 0 === xU ? void 0 : xU.pY): gU = !1;
        const LU = (0, tU.m)(UU),
          bU = this.loadSound(gU ? this.spatialSounds : this.stereoSounds, UU);
        if (!gU) {
          const UU = bU.play(AU);
          return UU.setRelativeVolume(uU), UU
        }
        const qU = (0, WU.i)(),
          CU = Array.isArray(pU) ? pU : qU.Gy.mC(pU),
          vU = qU.Gy.mC(qU.pY);
        if (!CU || oU().sqrDist(CU, vU) > nU * nU) return GU;
        let PU;
        if (!AU) {
          if (!this.spatialVoices.admit({
              group: sU.has(LU) ? null : (0, eU.i)(UU),
              loudness: (0, eU.f)(uU, oU().Zp(CU, vU), NU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, uU;
                return null !== (UU = null === (uU = PU) || void 0 === uU ? void 0 : uU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, uU;
                return null !== (UU = null === (uU = PU) || void 0 === uU ? void 0 : uU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, uU;
                return null !== (UU = null === (uU = PU) || void 0 === uU ? void 0 : uU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = PU) || void 0 === UU || UU.stop()
              }
            })) return GU
        }
        return PU = bU.play(AU), PU.setRelativeVolume(uU), PU.setPannerAttr({
          refDistance: NU
        }), PU.setPosition([CU[0], CU[1] + aU.e.Eb * aU.e.playerEyeToHeightRatio, CU[2]]), !AU && (0, iU.k)() && (0, iU.g)(LU, UU, CU[0] - vU[0], CU[2] - vU[2]), PU
      }
      preload(UU) {
        const uU = (0, tU.q)(UU) ? [UU] : (0, tU.u)(UU);
        if (0 === uU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const FU of uU) this.loadSound(this.stereoSounds, FU)
      }
      preloadAtIdle(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CU.b;
        const FU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const aU of FU) this.idlePreloads.add(aU);
        const tU = this.idlePreloadGeneration;
        (0, qU.c)(FU, {
          ...uU,
          oU: () => tU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (uU) {
              return Promise.reject(uU)
            }
          }
        })
      }
      loadSound(UU, uU) {
        const FU = UU[uU];
        if (FU) return FU;
        const aU = this.makeSound(UU, uU);
        for (const pU of null !== (gU = (0, tU.r)(uU)) && void 0 !== gU ? gU : []) {
          var gU;
          UU[pU] || this.makeSound(UU, pU)
        }
        return aU
      }
      makeSound(UU, uU) {
        (0, CU.e)(uU);
        const FU = new PU(uU);
        return FU.setGlobalVolume(LU.d.get("soundVolume")), UU[uU] = FU, FU
      }
      freeSoundsAfterGame() {
        (0, vU.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [uU, FU] of Object.entries(UU)) !bU.c.has((0, tU.m)(uU)) && FU.loaded() && (FU.unloadOnceIdle(), delete UU[uU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);