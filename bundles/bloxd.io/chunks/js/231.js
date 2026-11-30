export const id = 231;
export const ids = [231];
export const modules = {
  38463: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      GiftOpening: () => PD
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1312),
      KC = lC(22),
      LC = lC(1727),
      vC = lC(35897),
      bC = lC(5584),
      cC = lC(1700),
      hC = lC(1581),
      kC = lC(3511),
      QC = lC(3894),
      rC = lC(3468),
      yC = lC(1228),
      iC = lC(4576),
      XC = lC(1431);
    const RC = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function EC(CC) {
      let {
        wrap: DC,
        className: lC,
        rootRef: oC,
        bodyRef: aC,
        lidRef: AC,
        seamRef: KC
      } = CC;
      const LC = RC[DC];
      return (0, XC.jsxs)("div", {
        className: PC()("GiftBox", `GiftBoxWrap_${DC}`, lC),
        ref: oC,
        children: [(0, XC.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, XC.jsxs)("div", {
          className: "GiftBoxBody",
          ref: aC,
          children: [(0, XC.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, XC.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [LC && (0, XC.jsx)("span", {
                className: "GiftBoxPrint",
                children: LC
              }), "blocks" === DC && (0, XC.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, XC.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, XC.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, XC.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, XC.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, XC.jsxs)("div", {
              className: "GiftBoxLid",
              ref: AC,
              children: [(0, XC.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, XC.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, XC.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, XC.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, XC.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, XC.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, XC.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, XC.jsx)("div", {
            className: "GiftBoxSeam",
            ref: KC
          })]
        })]
      })
    }
    var xC = lC(5346),
      nC = lC(4456),
      wC = lC(3355);

    function uC(CC, DC) {
      const [lC] = DC.cosmeticPacks;
      return void 0 !== lC ? (0, wC.m)(lC) : DC.superDays > 0 ? CC("paymentHistory:superRankDays", {
        count: DC.superDays
      }) : DC.hyperDays > 0 ? CC("paymentHistory:hyperRankDays", {
        count: DC.hyperDays
      }) : CC("paymentHistory:premiumCurrency", {
        count: DC.premiumCurrency
      })
    }

    function jC(CC) {
      var DC, lC;
      const {
        t: oC
      } = (0, AC.E)(), aC = nC.m.find((DC => DC.id === CC.message));
      return {
        message: void 0 === aC ? null : oC(aC.key, {
          name: CC.recipientName,
          level: null !== (DC = CC.senderLevel) && void 0 !== DC ? DC : 1,
          tier: null !== (lC = CC.tierLabel) && void 0 !== lC ? lC : ""
        }),
        level: null === CC.senderLevel || "levelFlex" === (null === aC || void 0 === aC ? void 0 : aC.kind) ? null : oC("giftOpening:gifterLevel", {
          level: CC.senderLevel
        })
      }
    }

    function SC(CC) {
      let {
        gift: DC,
        shown: lC
      } = CC;
      const {
        t: oC
      } = (0, AC.E)(), {
        message: aC,
        level: KC
      } = jC(DC);
      return (0, XC.jsxs)("div", {
        className: PC()("GiftOpeningCard", {
          GiftOpeningCardShown: lC
        }),
        children: [(0, XC.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: uC(oC, DC.items)
        }), null !== aC && (0, XC.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: aC
        }), (0, XC.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [DC.senderName, null !== KC && ` \xb7 ${KC}`]
        })]
      })
    }

    function BC(CC) {
      let {
        gift: DC
      } = CC;
      const {
        message: lC,
        level: oC
      } = jC(DC);
      return (0, XC.jsxs)(XC.Fragment, {
        children: [null !== lC && (0, XC.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${lC}"`
        }), null !== oC && (0, XC.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: oC
        })]
      })
    }

    function sC(CC) {
      let {
        gift: DC,
        preview: lC,
        analyticsValue: oC,
        onReplay: aC,
        onClose: PC
      } = CC;
      const {
        t: vC
      } = (0, AC.E)(), {
        gameState: bC
      } = (0, KC.n)(["gameState"]), kC = !lC && DC.items.cosmeticPacks.length > 0 && !(0, KC.f)(bC);
      return (0, XC.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [lC && (0, XC.jsxs)(cC.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: aC,
          children: [(0, XC.jsx)(hC.b, {
            name: "rotate-right"
          }), " ", vC("giftOpening:replay")]
        }), kC && (0, XC.jsx)(cC.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, LC.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: oC
            }), (0, wC.s)(), PC()
          },
          children: vC("general:customize")
        }), (0, XC.jsx)(cC.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !kC,
          touchPressOn: "pointerup",
          onClick: PC,
          children: vC(lC ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var ZC = lC(38471);
    const UC = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      TC = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      dC = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function MC(CC, DC) {
      return "sting" === CC ? UC[DC] : TC[CC]
    }

    function IC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        ZC.e.play(MC(CC, DC), dC[CC]).rate(Math.pow(2, 2 * lC / 12))
      } catch (oC) {
        console.warn("[gift-opening] a sound failed to play", oC)
      }
    }
    const eC = "cubic-bezier(0.22, 1, 0.36, 1)";
    class qC {
      constructor(CC, DC) {
        this.parts = CC, this.options = DC, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(CC) {
        this.phase = CC, this.options.onPhase(CC)
      }
      at(CC, DC) {
        this.timers.push(setTimeout(DC, CC))
      }
      animate(CC, DC, lC) {
        this.animations.push(CC.animate(DC, {
          fill: "forwards",
          ...lC
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: CC,
          reducedMotion: DC
        } = this.options, lC = DC ? [{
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
        this.animate(this.parts.body, lC, {
          duration: DC ? 200 : CC.arriveMs,
          fill: "none"
        }), this.at(DC ? 200 : CC.arriveMs, (() => {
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
        }), IC("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: CC,
          tier: DC,
          fx: lC
        } = this.options;
        this.setPhase("charge");
        const oC = CC.wobbles,
          aC = CC.burstAt,
          PC = (CC.chargeMs - 80) / oC.length,
          AC = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / aC
          }];
        oC.forEach(((CC, lC) => {
          const oC = 80 + lC * PC;
          AC.push({
            transform: `rotate(${CC}deg) translateX(${.3*CC}px)`,
            offset: (oC + .3 * PC) / aC
          }), AC.push({
            transform: `rotate(${-CC}deg) translateX(${.3*-CC}px)`,
            offset: (oC + .75 * PC) / aC
          }), this.at(oC, (() => {
            IC("wobble", DC, lC)
          }))
        })), AC.push({
          transform: "rotate(0deg)",
          offset: CC.chargeMs / aC
        }), AC.push({
          transform: "scale(1.12, 0.84)",
          offset: (CC.chargeMs + 40) / aC
        }), AC.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, AC, {
          duration: aC
        });
        const KC = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        oC.forEach(((CC, DC) => {
          const lC = (DC + 1) / (oC.length + .5);
          KC.push({
            opacity: lC,
            transform: `translate(-50%, -50%) scale(${.7+.5*lC})`,
            offset: (80 + (DC + 1) * PC) / aC
          })
        })), KC.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, KC, {
          duration: aC,
          easing: "linear"
        });
        const LC = this.parts.box.querySelector(".GiftBoxCracks");
        LC && this.animate(LC, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: aC,
          easing: "steps(3, end)"
        });
        const {
          x: vC,
          y: bC
        } = this.boxCentre();
        null === lC || void 0 === lC || lC.charge(vC, bC, CC.chargeMs), this.at(aC, (() => {
          this.burst(aC)
        }))
      }
      boxCentre() {
        const CC = this.parts.box.getBoundingClientRect();
        return {
          x: CC.left + CC.width / 2,
          y: CC.top + .45 * CC.height,
          floorY: CC.bottom
        }
      }
      burst(CC) {
        const {
          timeline: DC,
          tier: lC,
          fx: oC
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const aC = DC => Math.max(0, DC - CC),
          PC = {
            duration: 620,
            easing: eC
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], PC);
        for (const vC of this.parts.lid.querySelectorAll(":scope > *")) this.animate(vC, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], PC);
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
            easing: eC
          }), DC.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: DC.flashAlpha,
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
            easing: eC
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
            easing: eC
          }), DC.kickPx > 0) {
          const CC = DC.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${CC}px, ${-CC}px)`
          }, {
            transform: `translate(${.7*-CC}px, ${.5*CC}px)`
          }, {
            transform: `translate(${.4*CC}px, ${.3*CC}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        IC("pop", lC), IC("sparkle", lC, 2);
        const {
          x: AC,
          y: KC,
          floorY: LC
        } = this.boxCentre();
        null === oC || void 0 === oC || oC.burst(AC, KC, DC.burstParticles, LC), this.at(aC(DC.revealAt), (() => {
          this.reveal()
        })), this.at(aC(DC.cardAt), (() => {
          this.setPhase("card")
        })), this.at(aC(DC.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: CC,
          tier: DC,
          fx: lC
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
          easing: eC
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
        }), IC("sting", DC), null === lC || void 0 === lC || lC.linger(this.boxCentre().x, CC.buttonsAt - CC.revealAt + 1500, CC.rain)
      }
      skip() {
        var CC;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (CC = this.options.fx) || void 0 === CC || CC.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const CC of this.animations) CC.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const CC of this.timers) clearTimeout(CC);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const tC = {
      2: 500,
      3: 1200
    };
    const FC = {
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

    function JC(CC) {
      const DC = FC[CC];
      return {
        ...DC,
        burstAt: DC.chargeMs + DC.hitStopMs
      }
    }
    const OC = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function VC(CC, DC, lC) {
      const oC = document.createElement("canvas"),
        aC = Math.ceil(CC * DC);
      oC.width = aC, oC.height = aC;
      const PC = oC.getContext("2d");
      return PC && lC(PC, aC), {
        image: oC
      }
    }

    function HC(CC, DC) {
      return VC(16, DC, ((DC, lC) => {
        DC.fillStyle = CC, DC.fillRect(.3 * lC, 0, .4 * lC, lC)
      }))
    }

    function WC(CC, DC, lC) {
      return VC(14, lC, ((lC, oC) => {
        lC.fillStyle = DC, lC.fillRect(0, 0, oC, oC), lC.fillStyle = CC, lC.fillRect(0, 0, oC, .35 * oC)
      }))
    }

    function mC(CC, DC) {
      return VC(18, DC, ((DC, lC) => {
        DC.fillStyle = CC, DC.beginPath(), DC.moveTo(lC / 2, 0), DC.lineTo(.85 * lC, .55 * lC), DC.lineTo(lC / 2, lC), DC.lineTo(.2 * lC, .45 * lC), DC.closePath(), DC.fill(), DC.fillStyle = "rgba(255,255,255,0.55)", DC.beginPath(), DC.moveTo(lC / 2, 0), DC.lineTo(.6 * lC, .5 * lC), DC.lineTo(.2 * lC, .45 * lC), DC.closePath(), DC.fill()
      }))
    }

    function fC(CC, DC) {
      return VC(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, DC, ((DC, lC) => {
        const oC = lC / 2;
        DC.fillStyle = CC, DC.beginPath();
        for (let CC = 0; CC < 10; CC++) {
          const lC = CC % 2 === 0 ? oC : .45 * oC,
            aC = -Math.PI / 2 + CC * Math.PI / 5;
          DC.lineTo(oC + Math.cos(aC) * lC, oC + Math.sin(aC) * lC)
        }
        DC.closePath(), DC.fill()
      }))
    }

    function GC(CC, DC) {
      return VC(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, DC, ((DC, lC) => {
        const oC = DC.createRadialGradient(lC / 2, lC / 2, 0, lC / 2, lC / 2, lC / 2);
        oC.addColorStop(0, "rgba(255,255,255,1)"), oC.addColorStop(.25, CC), oC.addColorStop(1, "rgba(0,0,0,0)"), DC.fillStyle = oC, DC.fillRect(0, 0, lC, lC)
      }))
    }
    const gC = {
      classic: CC => [HC("#e63946", CC), HC("#ffffff", CC), HC("#ffd166", CC), HC("#2a9d8f", CC), fC("#ffd166", CC, 14)],
      blocks: CC => [WC("#6abe30", "#8a5a33", CC), WC("#8a5a33", "#6d4426", CC), WC("#9da3a6", "#7b8083", CC), WC("#7ff3f0", "#3fb7c0", CC)],
      gems: CC => [mC("#b673ff", CC), mC("#ff7ad9", CC), mC("#6fe0ff", CC), mC("#ffffff", CC)],
      stars: CC => [fC("#fff6b0", CC), fC("#ffffff", CC, 14), fC("#9fd0ff", CC, 12), GC("#9fd0ff", CC, 16)],
      legend: CC => [HC("#ffc83d", CC), HC("#ff5d8f", CC), HC("#5ab8ff", CC), HC("#7cf29a", CC), fC("#ffc83d", CC), fC("#fff4c2", CC, 14)],
      sweater: CC => [GC("#ffffff", CC, 18), GC("#dff3ff", CC, 12), fC("#ffffff", CC, 12)],
      festive: CC => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((DC => function(CC, DC) {
        return VC(26, DC, ((DC, lC) => {
          DC.font = `${Math.round(.8*lC)}px sans-serif`, DC.textAlign = "center", DC.textBaseline = "middle", DC.fillText(CC, lC / 2, lC / 2 + .05 * lC)
        }))
      }(DC, CC)))
    };
    const zC = {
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

    function YC(CC) {
      let [DC, lC] = CC;
      return DC + Math.random() * (lC - DC)
    }

    function NC(CC) {
      return CC[Math.floor(Math.random() * CC.length)]
    }
    class pC {
      constructor(CC, DC) {
        var lC, oC, aC;
        this.canvas = CC, this.options = DC, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.jc = CC => {
          const DC = Math.min(CC - this.lastAt, 50);
          this.lastAt = CC, this.spawnLingering(DC), this.step(DC), this.draw();
          const lC = CC < this.embersUntil || CC < this.rainUntil;
          this.frame = this.particles.length > 0 || lC ? requestAnimationFrame(this.jc) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = CC.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, DC.phone ? 1.5 : 2), this.sprites = (lC = DC.wrap, oC = OC[DC.tier], aC = this.scale, {
          burst: gC[lC](aC),
          spark: GC(oC, aC),
          rain: [fC("#ffc83d", aC, 16), HC("#ffc83d", aC), HC("#fff1b8", aC)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: CC,
          clientHeight: DC
        } = this.canvas;
        this.canvas.width = Math.round(CC * this.scale), this.canvas.height = Math.round(DC * this.scale)
      }
      count(CC) {
        return Math.round(this.options.phone ? CC / 2 : CC)
      }
      add(CC) {
        this.particles.push({
          motion: "fall",
          qJ: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: CC.x,
          fromY: CC.y,
          toX: CC.x,
          toY: CC.y,
          floorY: 1 / 0,
          additive: !1,
          ...CC,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(CC, DC, lC) {
        for (let oC = 0; oC < this.count(18 + 8 * this.options.tier); oC++) {
          const oC = Math.random() * Math.PI * 2,
            aC = YC([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: CC,
            y: DC,
            fromX: CC + Math.cos(oC) * aC,
            fromY: DC + Math.sin(oC) * aC,
            size: YC([.5, 1]),
            lifeMs: lC * YC([.55, 1]),
            additive: !0
          })
        }
      }
      burst(CC, DC, lC, oC) {
        const aC = zC[this.options.wrap];
        for (let PC = 0; PC < this.count(lC); PC++) {
          const lC = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            PC = YC(aC.speed);
          this.add({
            sprite: NC(this.sprites.burst),
            x: CC + 30 * (Math.random() - .5),
            y: DC,
            qJ: Math.cos(lC) * PC,
            vy: Math.sin(lC) * PC,
            gravity: aC.gravity,
            drag: aC.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: aC.flutter ? YC([8, 16]) : 0,
            size: YC([.7, 1.15]),
            lifeMs: YC(aC.lifeMs),
            floorY: aC.bounce ? oC : 1 / 0
          })
        }
        for (let PC = 0; PC < this.count(16 + 8 * this.options.tier); PC++) {
          const lC = Math.random() * Math.PI * 2,
            oC = YC([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: CC,
            y: DC,
            qJ: Math.cos(lC) * oC,
            vy: Math.sin(lC) * oC,
            gravity: 200,
            drag: .05,
            size: YC([.4, .9]),
            lifeMs: YC([350, 700]),
            additive: !0
          })
        }
      }
      linger(CC, DC, lC) {
        const oC = performance.now();
        this.embersX = CC, this.embersUntil = oC + DC, this.rainUntil = lC ? oC + Math.min(DC, 1800) : 0, this.wake()
      }
      spawnLingering(CC) {
        const {
          clientWidth: DC,
          clientHeight: lC
        } = this.canvas, oC = performance.now(), aC = (oC < this.embersUntil ? this.count(14) : 0) + (oC < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += aC * CC / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, oC < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: NC(this.sprites.rain),
          x: Math.random() * DC,
          y: -20,
          qJ: 60 * (Math.random() - .5),
          vy: YC([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: YC([6, 12]),
          size: YC([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(DC, 420),
          y: lC * YC([.55, .8]),
          qJ: 20 * (Math.random() - .5),
          vy: -YC([30, 70]),
          drag: .6,
          size: YC([.3, .6]),
          lifeMs: YC([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var CC;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (CC = this.context) || void 0 === CC || CC.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.jc), this.canvas.style.visibility = "visible")
      }
      step(CC) {
        const DC = CC / 1e3;
        let lC = 0;
        for (const oC of this.particles)
          if (oC.ageMs += CC, !(oC.ageMs >= oC.lifeMs)) {
            if ("converge" === oC.motion) {
              const CC = oC.ageMs / oC.lifeMs,
                DC = CC * CC * CC;
              oC.x = oC.fromX + (oC.toX - oC.fromX) * DC, oC.y = oC.fromY + (oC.toY - oC.fromY) * DC
            } else {
              const CC = Math.pow(1 - oC.drag, DC);
              oC.qJ *= CC, oC.vy = oC.vy * CC + oC.gravity * DC, oC.x += oC.qJ * DC, oC.y += oC.vy * DC, oC.y > oC.floorY && oC.vy > 0 && (oC.y = oC.floorY, oC.vy *= -.35, oC.qJ *= .6, oC.floorY = 1 / 0)
            }
            oC.rotation += oC.spin * DC, oC.flutter += oC.flutterSpeed * DC, this.particles[lC++] = oC
          } this.particles.length = lC
      }
      draw() {
        const CC = this.context;
        if (CC) {
          CC.setTransform(1, 0, 0, 1, 0, 0), CC.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const DC of this.particles) {
            const lC = DC.ageMs / DC.lifeMs,
              oC = "converge" === DC.motion ? .35 + .65 * lC : Math.min(1, 4 * (1 - lC)),
              aC = DC.size,
              PC = Math.cos(DC.rotation) * aC,
              AC = Math.sin(DC.rotation) * aC,
              KC = 0 === DC.flutterSpeed ? 1 : Math.cos(DC.flutter);
            CC.globalAlpha = oC, CC.globalCompositeOperation = DC.additive ? "lighter" : "source-over", CC.setTransform(PC * KC, AC * KC, -AC, PC, DC.x * this.scale, DC.y * this.scale);
            const {
              image: LC
            } = DC.sprite;
            CC.drawImage(LC, -LC.width / 2, -LC.height / 2)
          }
          CC.globalAlpha = 1, CC.globalCompositeOperation = "source-over"
        }
      }
    }
    var CD = lC(3298),
      DD = lC(1803),
      lD = lC(1811),
      oD = lC(3268);
    const aD = 5e3;

    function PD(CC) {
      let {
        request: DC
      } = CC;
      const {
        t: lC
      } = (0, AC.E)(), {
        userContext: aC
      } = (0, yC.b)(), {
        gift: RC,
        preview: wC
      } = DC, {
        isTouchScreen: uC
      } = (0, KC.n)(["isTouchScreen"]), jC = function(CC) {
        var DC;
        const lC = nC.p.find((DC => DC.id === CC));
        return null !== (DC = null === lC || void 0 === lC ? void 0 : lC.id) && void 0 !== DC ? DC : "classic"
      }(RC.wrap), UC = (TC = RC.gems) >= tC[3] ? 3 : TC >= tC[2] ? 2 : 1;
      var TC;
      const dC = `${jC}:t${UC}`,
        [IC] = (0, oC.useState)((() => function(CC, DC) {
          const [lC] = CC.cosmeticPacks;
          let oC = null;
          if ((0, CD.g)(CC) ? oC = "rank" : void 0 === lC && CC.premiumCurrency > 0 && (oC = "gems"), void 0 === lC) return {
            cosmetics: DC,
            badge: oC
          };
          const aC = (0, DD.g)(lC),
            PC = void 0 === aC ? void 0 : lD.d[aC];
          if (void 0 !== PC) return {
            cosmetics: PC.cosmetics,
            badge: oC
          };
          const AC = {
              ...DC
            },
            KC = new Set;
          for (const LC of (0, oD.i)(lC)) {
            const [CC, DC] = LC.split("|");
            KC.has(CC) || (KC.add(CC), AC[CC] = DC)
          }
          return {
            cosmetics: AC,
            badge: oC
          }
        }(RC.items, {
          ...aC.getPlayerCosmetics()
        }))),
        [eC, FC] = (0, oC.useState)("arrive"),
        [VC, HC] = (0, oC.useState)(0),
        [WC, mC] = (0, oC.useState)(!1),
        [fC, GC] = (0, oC.useState)(!1),
        [gC, zC] = (0, oC.useState)(!1),
        YC = (0, oC.useRef)(null),
        NC = (0, oC.useRef)(null),
        PD = {
          box: (0, oC.useRef)(null),
          body: (0, oC.useRef)(null),
          lid: (0, oC.useRef)(null),
          seam: (0, oC.useRef)(null),
          character: (0, oC.useRef)(null),
          ring: (0, oC.useRef)(null),
          beam: (0, oC.useRef)(null),
          flash: (0, oC.useRef)(null),
          shake: (0, oC.useRef)(null),
          canvas: (0, oC.useRef)(null)
        };
      (0, iC.f)("paused"), (0, oC.useEffect)((() => {
        const CC = setTimeout((() => {
          zC(!0)
        }), aD);
        return () => {
          clearTimeout(CC)
        }
      }), []), (0, oC.useEffect)((() => {
        const CC = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          lC = PD.canvas.current,
          oC = lC && !CC ? new pC(lC, {
            wrap: jC,
            tier: UC,
            phone: uC
          }) : null,
          aC = () => {
            null === oC || void 0 === oC || oC.resize()
          };
        window.addEventListener("resize", aC),
          function(CC) {
            for (const DC of ["wobble", "pop", "sparkle", "sting"]) ZC.e.preload(MC(DC, CC))
          }(UC), FC("arrive");
        const PC = new qC({
          box: PD.box.current,
          body: PD.body.current,
          lid: PD.lid.current,
          seam: PD.seam.current,
          character: PD.character.current,
          ring: PD.ring.current,
          beam: PD.beam.current,
          flash: PD.flash.current,
          shake: PD.shake.current
        }, {
          tier: UC,
          timeline: JC(UC),
          reducedMotion: CC,
          fx: oC,
          onPhase: FC,
          onOpened: () => {
            var CC;
            wC || ((0, LC.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: dC
            }), null === (CC = DC.onOpened) || void 0 === CC || CC.call(DC))
          }
        });
        return NC.current = PC, PC.arrive(), () => {
          window.removeEventListener("resize", aC), PC.dispose(), oC && (! function(CC) {
            if (CC.frameMs.length < 10) return;
            const DC = [...CC.frameMs].sort(((CC, DC) => CC - DC)),
              lC = {
                frames: DC.length,
                medianFps: Math.round(1e3 / Math.max(DC[Math.floor(DC.length / 2)], 1)),
                p95FrameMs: Math.round(DC[Math.floor(.95 * DC.length)])
              };
            window.giftOpeningFrames = lC, console.info("[gift-opening] frames", lC)
          }(oC), oC.stop())
        }
      }), [VC]);
      const AD = () => {
          (0, xC.b)(DC)
        },
        KD = () => {
          var CC;
          wC || (0, LC.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${dC}:${eC}`
          }), null === (CC = NC.current) || void 0 === CC || CC.skip()
        },
        LD = WC || fC || gC,
        vD = "arrive" === eC || "wait" === eC || "charge" === eC,
        bD = "charge" === eC || "reveal" === eC || "card" === eC || "wait" === eC && LD,
        cD = {
          "--gift-tier": OC[UC]
        };
      return (0, XC.jsx)(bC.e, {
        className: "GiftOpeningScreen",
        close: "done" === eC ? AD : bD ? KD : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, XC.jsxs)("div", {
          className: PC()("GiftOpening", `GiftOpeningTier${UC}`, `GiftOpeningPhase_${eC}`, {
            GiftOpeningDrawn: WC
          }),
          style: cD,
          ref: PD.shake,
          children: [(0, XC.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, XC.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, XC.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, XC.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: PD.beam
            }), (0, XC.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: PD.character,
              children: [(0, XC.jsx)(oC.Suspense, {
                fallback: null,
                children: (0, XC.jsx)(QC.e, {
                  ref: YC,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: vD ? null : vC.e.store.yaw,
                  onNoWebGl: () => {
                    GC(!0)
                  },
                  onReady: () => {
                    var CC, DC;
                    null === (CC = YC.current) || void 0 === CC || CC.resetCamera(), null === (DC = YC.current) || void 0 === DC || DC.setAllCosmetics(IC.cosmetics)
                  },
                  onDrawn: () => {
                    mC(!0)
                  }
                })
              }), (fC || !vD && !WC) && (0, XC.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, XC.jsx)(rC.c, {
                  cosmetics: IC.cosmetics
                })
              }), IC.badge && (0, XC.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === IC.badge ? (0, XC.jsx)(kC.e, {}) : (0, XC.jsx)(hC.b, {
                  name: "bolt"
                })
              })]
            }), (0, XC.jsx)(EC, {
              wrap: jC,
              className: PC()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === eC
              }),
              rootRef: PD.box,
              bodyRef: PD.body,
              lidRef: PD.lid,
              seamRef: PD.seam
            }), (0, XC.jsx)("div", {
              className: "GiftOpeningRing",
              ref: PD.ring
            })]
          }), (0, XC.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: PD.canvas
          }), (0, XC.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: PD.flash
          }), vD && (0, XC.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, XC.jsx)("div", {
              className: "SmallTextBold",
              children: lC("giftOpening:sentYou", {
                name: RC.senderName
              })
            }), (0, XC.jsx)(BC, {
              gift: RC
            })]
          }), "wait" === eC && LD && (0, XC.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: lC("giftOpening:tapToOpen")
          }), (0, XC.jsx)(SC, {
            gift: RC,
            shown: "card" === eC || "done" === eC
          }), "done" !== eC && (0, XC.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": lC("giftOpening:tapToOpen"),
            onClick: () => {
              var CC;
              ("wait" !== eC || LD) && (null === (CC = NC.current) || void 0 === CC || CC.tap())
            }
          }), bD && (0, XC.jsxs)(cC.h, {
            className: "GiftOpeningSkip",
            onClick: KD,
            children: [lC("giftOpening:skip"), " ", (0, XC.jsx)(hC.b, {
              name: "arrow-right"
            })]
          }), "done" === eC && (0, XC.jsx)(sC, {
            gift: RC,
            preview: wC,
            analyticsValue: dC,
            onReplay: () => {
              HC(VC + 1)
            },
            onClose: AD
          })]
        })
      })
    }
  },
  35903: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => aC,
      h: () => cC
    });
    var oC = lC(1811);

    function aC(CC) {
      var DC;
      return {
        ...KC.store,
        yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
      }
    }
    const PC = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AC = {
        ...PC,
        radius: 33,
        target: [0, 3.9, 0]
      },
      KC = {
        player: PC,
        store: AC,
        showcase: {
          ...AC,
          target: [0, 1.9, 0]
        }
      };

    function LC(CC, DC) {
      CC instanceof Promise ? CC.then(DC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : DC(CC)
    }
    class vC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var DC;
        this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
      }
      resize(CC, DC) {
        var lC;
        this.size = {
          width: CC,
          height: DC
        }, null === (lC = this.opened) || void 0 === lC || lC.resize(CC, DC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class bC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, DC;
        return null !== (CC = null === (DC = this.opened) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, DC) {
        var lC;
        null === (lC = this.opened) || void 0 === lC || lC.setCosmetic(CC, DC)
      }
      setNametag(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setNametag(CC)
      }
      playEmote(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.playEmote(CC)
      }
      setOrbit(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      async untilDrawn(CC) {
        var DC;
        await this.ready, await (null === (DC = this.opened) || void 0 === DC ? void 0 : DC.untilDrawn(CC))
      }
      resize() {
        for (var CC, DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        this.size = lC, null === (CC = this.opened) || void 0 === CC || CC.resize(...lC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const cC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new vC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new vC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new vC(this.current().openMobLineup(CC))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(CC, DC) {
        return new bC(this.current().openCharacter(CC, DC))
      }
    }
  },
  35897: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.c,
      g: () => oC.d,
      i: () => oC.h
    });
    var oC = lC(35903);
    class aC {
      constructor(CC) {
        this.load = CC, this.loaded = null, this.loading = null
      }
      run(CC) {
        return null !== this.loaded ? CC(this.loaded) : (this.loading ??= this.load().then((CC => (this.loaded = CC, CC)), (CC => {
          throw this.loading = null, CC
        })), this.loading.then(CC))
      }
    }
    class PC {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(181)]).then((() => lC(43420))))), this.characterScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(173), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(227), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(286), lC.e(180)]).then((() => lC(43520)))))
      }
      openMob(CC) {
        return this.mobScene.run((DC => DC.openMobPreview(CC)))
      }
      openPet(CC) {
        return this.mobScene.run((DC => DC.openPetPreview(CC)))
      }
      openMobLineup(CC) {
        return this.mobScene.run((DC => DC.openMobLineupPreview(CC)))
      }
      openCharacter(CC, DC) {
        return this.characterScene.run((lC => lC.openCharacterPreview(CC, DC)))
      }
    }
    oC.h.setDefaultHost((() => new PC))
  },
  38498: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      f: () => vC,
      i: () => AC,
      j: () => KC
    });
    var oC = lC(702),
      aC = lC(2551);

    function PC(CC) {
      return CC === (0, aC.e)().HV ? (0, aC.e)().GV : CC
    }

    function AC(CC, DC) {
      const lC = PC(DC);
      return String(lC) === String(CC.GV) ? CC.GV : lC
    }

    function KC(CC) {
      return !(0, oC.O)(CC) && PC(CC) === (0, aC.e)().GV
    }
    const LC = "gravity";

    function vC() {
      return (0, aC.e)().physics[LC][1]
    }
  },
  38471: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => jC
    });
    var oC = lC(38480),
      aC = lC(226),
      PC = lC(5990),
      AC = lC(38488),
      KC = lC(38491),
      LC = lC(38541),
      vC = lC(38498),
      bC = lC(393),
      cC = lC.n(bC),
      hC = lC(2551),
      kC = lC(38534),
      QC = lC(29),
      rC = lC(22),
      yC = lC(38500),
      iC = lC(38504),
      XC = lC(38512),
      RC = lC(38521),
      EC = lC(38527),
      xC = lC(38529);
    const nC = new Set(["note"]);
    const wC = {
      stop: () => wC,
      fade: () => wC,
      rate: () => wC,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => wC,
      setPannerAttr: () => wC,
      setPosition: () => wC
    };
    class uC {
      constructor(CC) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new LC.j, this._howl = (0, KC.countDecodesAs)(new PC.Howl({
          src: [...(0, oC.y)(CC).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = this._howl.play(AC.c);
        CC && this._howl.loop(!0, DC);
        let lC = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), DC);
        const oC = {
          stop: () => {
            var CC;
            return null === (CC = this.liveHowl()) || void 0 === CC || CC.stop(DC), oC
          },
          fade: (CC, lC, aC) => {
            var PC;
            return null === (PC = this.liveHowl()) || void 0 === PC || PC.fade(CC, lC, aC, DC), oC
          },
          rate: CC => {
            var lC;
            return null === (lC = this.liveHowl()) || void 0 === lC || lC.rate(CC, DC), oC
          },
          stopsAtOnce: () => this._howl.playing(DC) && !this._howl._playLock,
          isAlive: () => {
            const CC = this._howl._soundById(DC);
            return !this._loadFailed && !!CC && !CC._ended
          },
          getDurationMs: () => this._howl._soundById(DC) ? 1e3 * this._howl.duration(DC) / this._howl.rate(DC) : 0,
          getVolume: () => lC * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => lC,
          setRelativeVolume: CC => {
            var aC;
            if (CC > 1) throw new Error("Volume should be <= 1");
            return lC = rC.e.get("soundOnFromAd") ? CC : 0, null === (aC = this.liveHowl()) || void 0 === aC || aC.volume(Math.min(1, lC * this._volumeMultiplier.getTotalMultipliedVal()), DC), oC
          },
          setPannerAttr: CC => {
            let {
              coneInnerAngle: lC,
              coneOuterAngle: aC = 360,
              coneOuterGain: PC,
              distanceModel: AC,
              maxDistance: KC,
              panningModel: LC,
              refDistance: vC,
              rolloffFactor: bC
            } = CC;
            return this._setPannerAttr({
              id: DC,
              coneInnerAngle: lC,
              coneOuterAngle: aC,
              coneOuterGain: PC,
              distanceModel: AC,
              maxDistance: KC,
              panningModel: LC,
              refDistance: vC,
              rolloffFactor: bC
            }), oC
          },
          setPosition: CC => {
            var lC;
            return null === (lC = this.liveHowl()) || void 0 === lC || lC.pos(CC[2], CC[1], CC[0], DC), oC
          }
        };
        return oC
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AC.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(CC) {
        this._volumeMultiplier.setMultiplierType("globalVolume", CC), this._howl.volume(CC)
      }
      _setPannerAttr(CC) {
        let {
          id: DC,
          coneInnerAngle: lC = 360,
          coneOuterAngle: oC = 360,
          coneOuterGain: aC = 0,
          distanceModel: PC = "inverse",
          maxDistance: AC = 1e3,
          panningModel: KC = "HRTF",
          refDistance: LC = kC.i,
          rolloffFactor: vC = 1
        } = CC;
        const bC = this.liveHowl();
        if (null === bC) return;
        bC.pannerAttr({
          coneOuterAngle: oC
        }, DC);
        const cC = {
          coneInnerAngle: lC,
          coneOuterAngle: oC,
          coneOuterGain: aC,
          distanceModel: PC,
          maxDistance: AC,
          panningModel: KC,
          refDistance: LC,
          rolloffFactor: vC
        };
        bC.pannerAttr(cC, DC)
      }
    }
    const jC = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new yC.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, QC.h.subscribe("appManagerUpdated|soundVolume", (CC => {
          const DC = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const lC of DC) lC.setGlobalVolume(CC)
        }))
      }
      play(CC, DC) {
        var lC;
        let PC, AC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (lC = (0, hC.e)()) || void 0 === lC ? void 0 : lC.GV,
          KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kC.f,
          LC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kC.i,
          bC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var QC;
        (0, hC.e)() ? PC = !!Array.isArray(AC) || (0, vC.c)(AC) !== (null === (QC = (0, hC.e)()) || void 0 === QC ? void 0 : QC.GV): PC = !1;
        const rC = (0, oC.l)(CC),
          iC = this.loadSound(PC ? this.spatialSounds : this.stereoSounds, CC);
        if (!PC) {
          const CC = iC.play(bC);
          return CC.setRelativeVolume(DC), CC
        }
        const XC = (0, hC.e)(),
          RC = Array.isArray(AC) ? AC : XC.iZ.ZE(AC),
          EC = XC.iZ.ZE(XC.GV);
        if (!RC || cC().sqrDist(RC, EC) > KC * KC) return wC;
        let uC;
        if (!bC) {
          if (!this.spatialVoices.admit({
              group: nC.has(rC) ? null : (0, yC.m)(CC),
              loudness: (0, yC.i)(DC, cC().rL(RC, EC), LC),
              startMs: performance.now(),
              getDurationMs: () => {
                var CC, DC;
                return null !== (CC = null === (DC = uC) || void 0 === DC ? void 0 : DC.getDurationMs()) && void 0 !== CC ? CC : 0
              },
              isAlive: () => {
                var CC, DC;
                return null !== (CC = null === (DC = uC) || void 0 === DC ? void 0 : DC.isAlive()) && void 0 !== CC && CC
              },
              canStop: () => {
                var CC, DC;
                return null !== (CC = null === (DC = uC) || void 0 === DC ? void 0 : DC.stopsAtOnce()) && void 0 !== CC && CC
              },
              stop: () => {
                var CC;
                null === (CC = uC) || void 0 === CC || CC.stop()
              }
            })) return wC
        }
        return uC = iC.play(bC), uC.setRelativeVolume(DC), uC.setPannerAttr({
          refDistance: LC
        }), uC.setPosition([RC[0], RC[1] + aC.c.Xi * aC.c.playerEyeToHeightRatio, RC[2]]), !bC && (0, xC.i)() && (0, xC.f)(rC, CC, RC[0] - EC[0], RC[2] - EC[2]), uC
      }
      preload(CC) {
        const DC = (0, oC.q)(CC) ? [CC] : (0, oC.B)(CC);
        if (0 === DC.length) throw new Error(`Invalid sound name ${CC} (no sound has it or starts with it)`);
        for (const lC of DC) this.loadSound(this.stereoSounds, lC)
      }
      preloadAtIdle(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RC.b;
        const lC = CC.filter((CC => !this.idlePreloads.has(CC)));
        for (const aC of lC) this.idlePreloads.add(aC);
        const oC = this.idlePreloadGeneration;
        (0, XC.b)(lC, {
          ...DC,
          NC: () => oC !== this.idlePreloadGeneration,
          fetchFile: CC => {
            this.idlePreloads.delete(CC);
            try {
              return this.preload(CC), Promise.resolve()
            } catch (DC) {
              return Promise.reject(DC)
            }
          }
        })
      }
      loadSound(CC, DC) {
        const lC = CC[DC];
        if (lC) return lC;
        const aC = this.makeSound(CC, DC);
        for (const AC of null !== (PC = (0, oC.u)(DC)) && void 0 !== PC ? PC : []) {
          var PC;
          CC[AC] || this.makeSound(CC, AC)
        }
        return aC
      }
      makeSound(CC, DC) {
        (0, RC.d)(DC);
        const lC = new uC(DC);
        return lC.setGlobalVolume(rC.e.get("soundVolume")), CC[DC] = lC, lC
      }
      freeSoundsAfterGame() {
        (0, EC.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const CC of [this.stereoSounds, this.spatialSounds])
          for (const [DC, lC] of Object.entries(CC)) !iC.e.has((0, oC.l)(DC)) && lC.loaded() && (lC.unloadOnceIdle(), delete CC[DC])
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);