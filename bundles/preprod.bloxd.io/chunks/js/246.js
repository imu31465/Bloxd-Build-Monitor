export const id = 246;
export const ids = [246];
export const modules = {
  39440: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      GiftOpening: () => eR
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1468),
      gI = sI(30),
      MI = sI(1872),
      OI = sI(36667),
      lI = sI(6030),
      AI = sI(1829),
      cI = sI(1747),
      zI = sI(3807),
      JI = sI(4177),
      qI = sI(3742),
      XI = sI(1388),
      wI = sI(5082),
      EI = sI(1575);
    const kI = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function bI(II) {
      let {
        wrap: RI,
        className: sI,
        rootRef: WI,
        bodyRef: QI,
        lidRef: eI,
        seamRef: gI
      } = II;
      const MI = kI[RI];
      return (0, EI.jsxs)("div", {
        className: TI()("GiftBox", `GiftBoxWrap_${RI}`, sI),
        ref: WI,
        children: [(0, EI.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, EI.jsxs)("div", {
          className: "GiftBoxBody",
          ref: QI,
          children: [(0, EI.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, EI.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [MI && (0, EI.jsx)("span", {
                className: "GiftBoxPrint",
                children: MI
              }), "blocks" === RI && (0, EI.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, EI.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, EI.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, EI.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, EI.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, EI.jsxs)("div", {
              className: "GiftBoxLid",
              ref: eI,
              children: [(0, EI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, EI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, EI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, EI.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, EI.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, EI.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, EI.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, EI.jsx)("div", {
            className: "GiftBoxSeam",
            ref: gI
          })]
        })]
      })
    }
    var xI = sI(5749),
      SI = sI(4920),
      HI = sI(3579);

    function pI(II, RI) {
      const [sI] = RI.cosmeticPacks;
      return void 0 !== sI ? (0, HI.h)(sI) : RI.superDays > 0 ? II("paymentHistory:superRankDays", {
        count: RI.superDays
      }) : RI.hyperDays > 0 ? II("paymentHistory:hyperRankDays", {
        count: RI.hyperDays
      }) : II("paymentHistory:premiumCurrency", {
        count: RI.premiumCurrency
      })
    }

    function vI(II) {
      var RI, sI;
      const {
        t: WI
      } = (0, eI.H)(), QI = SI.m.find((RI => RI.id === II.message));
      return {
        message: void 0 === QI ? null : WI(QI.key, {
          name: II.recipientName,
          level: null !== (RI = II.senderLevel) && void 0 !== RI ? RI : 1,
          tier: null !== (sI = II.tierLabel) && void 0 !== sI ? sI : ""
        }),
        level: null === II.senderLevel || "levelFlex" === (null === QI || void 0 === QI ? void 0 : QI.kind) ? null : WI("giftOpening:gifterLevel", {
          level: II.senderLevel
        })
      }
    }

    function KI(II) {
      let {
        gift: RI,
        shown: sI
      } = II;
      const {
        t: WI
      } = (0, eI.H)(), {
        message: QI,
        level: gI
      } = vI(RI);
      return (0, EI.jsxs)("div", {
        className: TI()("GiftOpeningCard", {
          GiftOpeningCardShown: sI
        }),
        children: [(0, EI.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: pI(WI, RI.items)
        }), null !== QI && (0, EI.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: QI
        }), (0, EI.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [RI.senderName, null !== gI && ` \xb7 ${gI}`]
        })]
      })
    }

    function rI(II) {
      let {
        gift: RI
      } = II;
      const {
        message: sI,
        level: WI
      } = vI(RI);
      return (0, EI.jsxs)(EI.Fragment, {
        children: [null !== sI && (0, EI.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${sI}"`
        }), null !== WI && (0, EI.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: WI
        })]
      })
    }

    function dI(II) {
      let {
        gift: RI,
        preview: sI,
        analyticsValue: WI,
        onReplay: QI,
        onClose: TI
      } = II;
      const {
        t: OI
      } = (0, eI.H)(), {
        gameState: lI
      } = (0, gI.n)(["gameState"]), zI = !sI && RI.items.cosmeticPacks.length > 0 && !(0, gI.d)(lI);
      return (0, EI.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [sI && (0, EI.jsxs)(AI.g, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: QI,
          children: [(0, EI.jsx)(cI.b, {
            name: "rotate-right"
          }), " ", OI("giftOpening:replay")]
        }), zI && (0, EI.jsx)(AI.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, MI.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: WI
            }), (0, HI.l)(), TI()
          },
          children: OI("general:customize")
        }), (0, EI.jsx)(AI.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !zI,
          touchPressOn: "pointerup",
          onClick: TI,
          children: OI(sI ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var jI = sI(39442);
    const nI = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      ZI = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      LI = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function CI(II, RI) {
      return "sting" === II ? nI[RI] : ZI[II]
    }

    function FI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        jI.e.play(CI(II, RI), LI[II]).rate(Math.pow(2, 2 * sI / 12))
      } catch (WI) {
        console.warn("[gift-opening] a sound failed to play", WI)
      }
    }
    const iI = "cubic-bezier(0.22, 1, 0.36, 1)";
    class mI {
      constructor(II, RI) {
        this.parts = II, this.options = RI, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(II) {
        this.phase = II, this.options.onPhase(II)
      }
      at(II, RI) {
        this.timers.push(setTimeout(RI, II))
      }
      animate(II, RI, sI) {
        this.animations.push(II.animate(RI, {
          fill: "forwards",
          ...sI
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: II,
          reducedMotion: RI
        } = this.options, sI = RI ? [{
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
        this.animate(this.parts.body, sI, {
          duration: RI ? 200 : II.arriveMs,
          fill: "none"
        }), this.at(RI ? 200 : II.arriveMs, (() => {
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
        }), FI("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: II,
          tier: RI,
          fx: sI
        } = this.options;
        this.setPhase("charge");
        const WI = II.wobbles,
          QI = II.burstAt,
          TI = (II.chargeMs - 80) / WI.length,
          eI = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / QI
          }];
        WI.forEach(((II, sI) => {
          const WI = 80 + sI * TI;
          eI.push({
            transform: `rotate(${II}deg) translateX(${.3*II}px)`,
            offset: (WI + .3 * TI) / QI
          }), eI.push({
            transform: `rotate(${-II}deg) translateX(${.3*-II}px)`,
            offset: (WI + .75 * TI) / QI
          }), this.at(WI, (() => {
            FI("wobble", RI, sI)
          }))
        })), eI.push({
          transform: "rotate(0deg)",
          offset: II.chargeMs / QI
        }), eI.push({
          transform: "scale(1.12, 0.84)",
          offset: (II.chargeMs + 40) / QI
        }), eI.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, eI, {
          duration: QI
        });
        const gI = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        WI.forEach(((II, RI) => {
          const sI = (RI + 1) / (WI.length + .5);
          gI.push({
            opacity: sI,
            transform: `translate(-50%, -50%) scale(${.7+.5*sI})`,
            offset: (80 + (RI + 1) * TI) / QI
          })
        })), gI.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, gI, {
          duration: QI,
          easing: "linear"
        });
        const MI = this.parts.box.querySelector(".GiftBoxCracks");
        MI && this.animate(MI, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: QI,
          easing: "steps(3, end)"
        });
        const {
          x: OI,
          y: lI
        } = this.boxCentre();
        null === sI || void 0 === sI || sI.charge(OI, lI, II.chargeMs), this.at(QI, (() => {
          this.burst(QI)
        }))
      }
      boxCentre() {
        const II = this.parts.box.getBoundingClientRect();
        return {
          x: II.left + II.width / 2,
          y: II.top + .45 * II.height,
          floorY: II.bottom
        }
      }
      burst(II) {
        const {
          timeline: RI,
          tier: sI,
          fx: WI
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const QI = RI => Math.max(0, RI - II),
          TI = {
            duration: 620,
            easing: iI
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], TI);
        for (const OI of this.parts.lid.querySelectorAll(":scope > *")) this.animate(OI, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], TI);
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
            easing: iI
          }), RI.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: RI.flashAlpha,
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
            easing: iI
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
            easing: iI
          }), RI.kickPx > 0) {
          const II = RI.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${II}px, ${-II}px)`
          }, {
            transform: `translate(${.7*-II}px, ${.5*II}px)`
          }, {
            transform: `translate(${.4*II}px, ${.3*II}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        FI("pop", sI), FI("sparkle", sI, 2);
        const {
          x: eI,
          y: gI,
          floorY: MI
        } = this.boxCentre();
        null === WI || void 0 === WI || WI.burst(eI, gI, RI.burstParticles, MI), this.at(QI(RI.revealAt), (() => {
          this.reveal()
        })), this.at(QI(RI.cardAt), (() => {
          this.setPhase("card")
        })), this.at(QI(RI.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: II,
          tier: RI,
          fx: sI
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
          easing: iI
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
        }), FI("sting", RI), null === sI || void 0 === sI || sI.linger(this.boxCentre().x, II.buttonsAt - II.revealAt + 1500, II.rain)
      }
      skip() {
        var II;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (II = this.options.fx) || void 0 === II || II.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const II of this.animations) II.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const II of this.timers) clearTimeout(II);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const VI = {
      2: 500,
      3: 1200
    };
    const DI = {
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

    function BI(II) {
      const RI = DI[II];
      return {
        ...RI,
        burstAt: RI.chargeMs + RI.hitStopMs
      }
    }
    const tI = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function fI(II, RI, sI) {
      const WI = document.createElement("canvas"),
        QI = Math.ceil(II * RI);
      WI.width = QI, WI.height = QI;
      const TI = WI.getContext("2d");
      return TI && sI(TI, QI), {
        image: WI
      }
    }

    function YI(II, RI) {
      return fI(16, RI, ((RI, sI) => {
        RI.fillStyle = II, RI.fillRect(.3 * sI, 0, .4 * sI, sI)
      }))
    }

    function UI(II, RI, sI) {
      return fI(14, sI, ((sI, WI) => {
        sI.fillStyle = RI, sI.fillRect(0, 0, WI, WI), sI.fillStyle = II, sI.fillRect(0, 0, WI, .35 * WI)
      }))
    }

    function GI(II, RI) {
      return fI(18, RI, ((RI, sI) => {
        RI.fillStyle = II, RI.beginPath(), RI.moveTo(sI / 2, 0), RI.lineTo(.85 * sI, .55 * sI), RI.lineTo(sI / 2, sI), RI.lineTo(.2 * sI, .45 * sI), RI.closePath(), RI.fill(), RI.fillStyle = "rgba(255,255,255,0.55)", RI.beginPath(), RI.moveTo(sI / 2, 0), RI.lineTo(.6 * sI, .5 * sI), RI.lineTo(.2 * sI, .45 * sI), RI.closePath(), RI.fill()
      }))
    }

    function uI(II, RI) {
      return fI(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, RI, ((RI, sI) => {
        const WI = sI / 2;
        RI.fillStyle = II, RI.beginPath();
        for (let II = 0; II < 10; II++) {
          const sI = II % 2 === 0 ? WI : .45 * WI,
            QI = -Math.PI / 2 + II * Math.PI / 5;
          RI.lineTo(WI + Math.cos(QI) * sI, WI + Math.sin(QI) * sI)
        }
        RI.closePath(), RI.fill()
      }))
    }

    function NI(II, RI) {
      return fI(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, RI, ((RI, sI) => {
        const WI = RI.createRadialGradient(sI / 2, sI / 2, 0, sI / 2, sI / 2, sI / 2);
        WI.addColorStop(0, "rgba(255,255,255,1)"), WI.addColorStop(.25, II), WI.addColorStop(1, "rgba(0,0,0,0)"), RI.fillStyle = WI, RI.fillRect(0, 0, sI, sI)
      }))
    }
    const aI = {
      classic: II => [YI("#e63946", II), YI("#ffffff", II), YI("#ffd166", II), YI("#2a9d8f", II), uI("#ffd166", II, 14)],
      blocks: II => [UI("#6abe30", "#8a5a33", II), UI("#8a5a33", "#6d4426", II), UI("#9da3a6", "#7b8083", II), UI("#7ff3f0", "#3fb7c0", II)],
      gems: II => [GI("#b673ff", II), GI("#ff7ad9", II), GI("#6fe0ff", II), GI("#ffffff", II)],
      stars: II => [uI("#fff6b0", II), uI("#ffffff", II, 14), uI("#9fd0ff", II, 12), NI("#9fd0ff", II, 16)],
      legend: II => [YI("#ffc83d", II), YI("#ff5d8f", II), YI("#5ab8ff", II), YI("#7cf29a", II), uI("#ffc83d", II), uI("#fff4c2", II, 14)],
      sweater: II => [NI("#ffffff", II, 18), NI("#dff3ff", II, 12), uI("#ffffff", II, 12)],
      festive: II => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((RI => function(II, RI) {
        return fI(26, RI, ((RI, sI) => {
          RI.font = `${Math.round(.8*sI)}px sans-serif`, RI.textAlign = "center", RI.textBaseline = "middle", RI.fillText(II, sI / 2, sI / 2 + .05 * sI)
        }))
      }(RI, II)))
    };
    const oI = {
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

    function PI(II) {
      let [RI, sI] = II;
      return RI + Math.random() * (sI - RI)
    }

    function yI(II) {
      return II[Math.floor(Math.random() * II.length)]
    }
    class hI {
      constructor(II, RI) {
        var sI, WI, QI;
        this.canvas = II, this.options = RI, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.nA = II => {
          const RI = Math.min(II - this.lastAt, 50);
          this.lastAt = II, this.spawnLingering(RI), this.step(RI), this.draw();
          const sI = II < this.embersUntil || II < this.rainUntil;
          this.frame = this.particles.length > 0 || sI ? requestAnimationFrame(this.nA) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = II.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, RI.phone ? 1.5 : 2), this.sprites = (sI = RI.wrap, WI = tI[RI.tier], QI = this.scale, {
          burst: aI[sI](QI),
          spark: NI(WI, QI),
          rain: [uI("#ffc83d", QI, 16), YI("#ffc83d", QI), YI("#fff1b8", QI)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: II,
          clientHeight: RI
        } = this.canvas;
        this.canvas.width = Math.round(II * this.scale), this.canvas.height = Math.round(RI * this.scale)
      }
      count(II) {
        return Math.round(this.options.phone ? II / 2 : II)
      }
      add(II) {
        this.particles.push({
          motion: "fall",
          mD: 0,
          dD: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: II.x,
          fromY: II.y,
          toX: II.x,
          toY: II.y,
          floorY: 1 / 0,
          additive: !1,
          ...II,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(II, RI, sI) {
        for (let WI = 0; WI < this.count(18 + 8 * this.options.tier); WI++) {
          const WI = Math.random() * Math.PI * 2,
            QI = PI([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: II,
            y: RI,
            fromX: II + Math.cos(WI) * QI,
            fromY: RI + Math.sin(WI) * QI,
            size: PI([.5, 1]),
            lifeMs: sI * PI([.55, 1]),
            additive: !0
          })
        }
      }
      burst(II, RI, sI, WI) {
        const QI = oI[this.options.wrap];
        for (let TI = 0; TI < this.count(sI); TI++) {
          const sI = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            TI = PI(QI.speed);
          this.add({
            sprite: yI(this.sprites.burst),
            x: II + 30 * (Math.random() - .5),
            y: RI,
            mD: Math.cos(sI) * TI,
            dD: Math.sin(sI) * TI,
            gravity: QI.gravity,
            drag: QI.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: QI.flutter ? PI([8, 16]) : 0,
            size: PI([.7, 1.15]),
            lifeMs: PI(QI.lifeMs),
            floorY: QI.bounce ? WI : 1 / 0
          })
        }
        for (let TI = 0; TI < this.count(16 + 8 * this.options.tier); TI++) {
          const sI = Math.random() * Math.PI * 2,
            WI = PI([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: II,
            y: RI,
            mD: Math.cos(sI) * WI,
            dD: Math.sin(sI) * WI,
            gravity: 200,
            drag: .05,
            size: PI([.4, .9]),
            lifeMs: PI([350, 700]),
            additive: !0
          })
        }
      }
      linger(II, RI, sI) {
        const WI = performance.now();
        this.embersX = II, this.embersUntil = WI + RI, this.rainUntil = sI ? WI + Math.min(RI, 1800) : 0, this.wake()
      }
      spawnLingering(II) {
        const {
          clientWidth: RI,
          clientHeight: sI
        } = this.canvas, WI = performance.now(), QI = (WI < this.embersUntil ? this.count(14) : 0) + (WI < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += QI * II / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, WI < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: yI(this.sprites.rain),
          x: Math.random() * RI,
          y: -20,
          mD: 60 * (Math.random() - .5),
          dD: PI([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: PI([6, 12]),
          size: PI([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(RI, 420),
          y: sI * PI([.55, .8]),
          mD: 20 * (Math.random() - .5),
          dD: -PI([30, 70]),
          drag: .6,
          size: PI([.3, .6]),
          lifeMs: PI([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var II;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (II = this.context) || void 0 === II || II.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.nA), this.canvas.style.visibility = "visible")
      }
      step(II) {
        const RI = II / 1e3;
        let sI = 0;
        for (const WI of this.particles)
          if (WI.ageMs += II, !(WI.ageMs >= WI.lifeMs)) {
            if ("converge" === WI.motion) {
              const II = WI.ageMs / WI.lifeMs,
                RI = II * II * II;
              WI.x = WI.fromX + (WI.toX - WI.fromX) * RI, WI.y = WI.fromY + (WI.toY - WI.fromY) * RI
            } else {
              const II = Math.pow(1 - WI.drag, RI);
              WI.mD *= II, WI.dD = WI.dD * II + WI.gravity * RI, WI.x += WI.mD * RI, WI.y += WI.dD * RI, WI.y > WI.floorY && WI.dD > 0 && (WI.y = WI.floorY, WI.dD *= -.35, WI.mD *= .6, WI.floorY = 1 / 0)
            }
            WI.rotation += WI.spin * RI, WI.flutter += WI.flutterSpeed * RI, this.particles[sI++] = WI
          } this.particles.length = sI
      }
      draw() {
        const II = this.context;
        if (II) {
          II.setTransform(1, 0, 0, 1, 0, 0), II.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const RI of this.particles) {
            const sI = RI.ageMs / RI.lifeMs,
              WI = "converge" === RI.motion ? .35 + .65 * sI : Math.min(1, 4 * (1 - sI)),
              QI = RI.size,
              TI = Math.cos(RI.rotation) * QI,
              eI = Math.sin(RI.rotation) * QI,
              gI = 0 === RI.flutterSpeed ? 1 : Math.cos(RI.flutter);
            II.globalAlpha = WI, II.globalCompositeOperation = RI.additive ? "lighter" : "source-over", II.setTransform(TI * gI, eI * gI, -eI, TI, RI.x * this.scale, RI.y * this.scale);
            const {
              image: MI
            } = RI.sprite;
            II.drawImage(MI, -MI.width / 2, -MI.height / 2)
          }
          II.globalAlpha = 1, II.globalCompositeOperation = "source-over"
        }
      }
    }
    var IR = sI(3719),
      RR = sI(1969),
      sR = sI(1976),
      WR = sI(3503);
    var QR = sI(5038);
    const TR = 5e3;

    function eR(II) {
      let {
        request: RI
      } = II;
      const {
        t: sI
      } = (0, eI.H)(), {
        userContext: QI
      } = (0, XI.b)(), {
        gift: kI,
        preview: HI
      } = RI, {
        isTouchScreen: pI
      } = (0, gI.n)(["isTouchScreen"]), vI = function(II) {
        var RI;
        const sI = SI.p.find((RI => RI.id === II));
        return null !== (RI = null === sI || void 0 === sI ? void 0 : sI.id) && void 0 !== RI ? RI : "classic"
      }(kI.wrap), nI = (ZI = kI.gems) >= VI[3] ? 3 : ZI >= VI[2] ? 2 : 1;
      var ZI;
      const LI = `${vI}:t${nI}`,
        [FI] = (0, WI.useState)((() => function(II, RI) {
          const [sI] = II.cosmeticPacks;
          let WI = null;
          if ((0, IR.e)(II) ? WI = "rank" : void 0 === sI && II.premiumCurrency > 0 && (WI = "gems"), void 0 === sI) return {
            cosmetics: RI,
            badge: WI
          };
          const QI = (0, RR.h)(sI),
            TI = void 0 === QI ? void 0 : sR.d[QI];
          if (void 0 !== TI) return {
            cosmetics: TI.cosmetics,
            badge: WI
          };
          const eI = {
              ...RI
            },
            gI = new Set;
          for (const MI of (0, WR.g)(sI)) {
            const [II, RI] = MI.split("|");
            gI.has(II) || (gI.add(II), eI[II] = RI)
          }
          return {
            cosmetics: eI,
            badge: WI
          }
        }(kI.items, {
          ...QI.getPlayerCosmetics()
        }))),
        [iI, DI] = (0, WI.useState)("arrive"),
        [fI, YI] = (0, WI.useState)(0),
        [UI, GI] = (0, WI.useState)(!1),
        [uI, NI] = (0, WI.useState)(!1),
        [aI, oI] = (0, WI.useState)(!1),
        PI = (0, WI.useRef)(null),
        yI = (0, WI.useRef)(null),
        eR = {
          box: (0, WI.useRef)(null),
          body: (0, WI.useRef)(null),
          lid: (0, WI.useRef)(null),
          seam: (0, WI.useRef)(null),
          character: (0, WI.useRef)(null),
          ring: (0, WI.useRef)(null),
          beam: (0, WI.useRef)(null),
          flash: (0, WI.useRef)(null),
          shake: (0, WI.useRef)(null),
          canvas: (0, WI.useRef)(null)
        };
      (0, wI.h)("paused"), (0, WI.useEffect)((() => {
        const II = setTimeout((() => {
          oI(!0)
        }), TR);
        return () => {
          clearTimeout(II)
        }
      }), []), (0, WI.useEffect)((() => {
        const II = (0, QR.e)(),
          sI = eR.canvas.current,
          WI = sI && !II ? new hI(sI, {
            wrap: vI,
            tier: nI,
            phone: pI
          }) : null,
          QI = () => {
            null === WI || void 0 === WI || WI.resize()
          };
        window.addEventListener("resize", QI),
          function(II) {
            for (const RI of ["wobble", "pop", "sparkle", "sting"]) jI.e.preload(CI(RI, II))
          }(nI), DI("arrive");
        const TI = new mI({
          box: eR.box.current,
          body: eR.body.current,
          lid: eR.lid.current,
          seam: eR.seam.current,
          character: eR.character.current,
          ring: eR.ring.current,
          beam: eR.beam.current,
          flash: eR.flash.current,
          shake: eR.shake.current
        }, {
          tier: nI,
          timeline: BI(nI),
          reducedMotion: II,
          fx: WI,
          onPhase: DI,
          onOpened: () => {
            var II;
            HI || ((0, MI.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: LI
            }), null === (II = RI.onOpened) || void 0 === II || II.call(RI))
          }
        });
        return yI.current = TI, TI.arrive(), () => {
          window.removeEventListener("resize", QI), TI.dispose(), WI && (! function(II) {
            if (II.frameMs.length < 10) return;
            const RI = [...II.frameMs].sort(((II, RI) => II - RI)),
              sI = {
                frames: RI.length,
                medianFps: Math.round(1e3 / Math.max(RI[Math.floor(RI.length / 2)], 1)),
                p95FrameMs: Math.round(RI[Math.floor(.95 * RI.length)])
              };
            window.giftOpeningFrames = sI, console.info("[gift-opening] frames", sI)
          }(WI), WI.stop())
        }
      }), [fI]);
      const gR = () => {
          (0, xI.b)(RI)
        },
        MR = () => {
          var II;
          HI || (0, MI.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${LI}:${iI}`
          }), null === (II = yI.current) || void 0 === II || II.skip()
        },
        OR = UI || uI || aI,
        lR = "arrive" === iI || "wait" === iI || "charge" === iI,
        AR = "charge" === iI || "reveal" === iI || "card" === iI || "wait" === iI && OR,
        cR = {
          "--gift-tier": tI[nI]
        };
      return (0, EI.jsx)(lI.c, {
        className: "GiftOpeningScreen",
        close: "done" === iI ? gR : AR ? MR : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, EI.jsxs)("div", {
          className: TI()("GiftOpening", `GiftOpeningTier${nI}`, `GiftOpeningPhase_${iI}`, {
            GiftOpeningDrawn: UI
          }),
          style: cR,
          ref: eR.shake,
          children: [(0, EI.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, EI.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, EI.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, EI.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: eR.beam
            }), (0, EI.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: eR.character,
              children: [(0, EI.jsx)(WI.Suspense, {
                fallback: null,
                children: (0, EI.jsx)(JI.c, {
                  ref: PI,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: lR ? null : OI.c.store.yaw,
                  onNoWebGl: () => {
                    NI(!0)
                  },
                  onReady: () => {
                    var II, RI;
                    null === (II = PI.current) || void 0 === II || II.resetCamera(), null === (RI = PI.current) || void 0 === RI || RI.setAllCosmetics(FI.cosmetics)
                  },
                  onDrawn: () => {
                    GI(!0)
                  }
                })
              }), (uI || !lR && !UI) && (0, EI.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, EI.jsx)(qI.d, {
                  cosmetics: FI.cosmetics
                })
              }), FI.badge && (0, EI.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === FI.badge ? (0, EI.jsx)(zI.e, {}) : (0, EI.jsx)(cI.b, {
                  name: "bolt"
                })
              })]
            }), (0, EI.jsx)(bI, {
              wrap: vI,
              className: TI()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === iI
              }),
              rootRef: eR.box,
              bodyRef: eR.body,
              lidRef: eR.lid,
              seamRef: eR.seam
            }), (0, EI.jsx)("div", {
              className: "GiftOpeningRing",
              ref: eR.ring
            })]
          }), (0, EI.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: eR.canvas
          }), (0, EI.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: eR.flash
          }), lR && (0, EI.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, EI.jsx)("div", {
              className: "SmallTextBold",
              children: sI("giftOpening:sentYou", {
                name: kI.senderName
              })
            }), (0, EI.jsx)(rI, {
              gift: kI
            })]
          }), "wait" === iI && OR && (0, EI.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: sI("giftOpening:tapToOpen")
          }), (0, EI.jsx)(KI, {
            gift: kI,
            shown: "card" === iI || "done" === iI
          }), "done" !== iI && (0, EI.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": sI("giftOpening:tapToOpen"),
            onClick: () => {
              var II;
              ("wait" !== iI || OR) && (null === (II = yI.current) || void 0 === II || II.tap())
            }
          }), AR && (0, EI.jsxs)(AI.k, {
            className: "GiftOpeningSkip",
            onClick: MR,
            children: [sI("giftOpening:skip"), " ", (0, EI.jsx)(cI.b, {
              name: "arrow-right"
            })]
          }), "done" === iI && (0, EI.jsx)(dI, {
            gift: kI,
            preview: HI,
            analyticsValue: LI,
            onReplay: () => {
              YI(fI + 1)
            },
            onClose: gR
          })]
        })
      })
    }
  },
  36669: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => QI,
      j: () => AI
    });
    var WI = sI(1976);

    function QI(II) {
      var RI;
      return {
        ...gI.store,
        yaw: gI.store.yaw + (null !== (RI = WI.d[II].previewYaw) && void 0 !== RI ? RI : 0)
      }
    }
    const TI = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      eI = {
        ...TI,
        radius: 33,
        target: [0, 3.9, 0]
      },
      gI = {
        player: TI,
        store: eI,
        showcase: {
          ...eI,
          target: [0, 1.9, 0]
        }
      };

    function MI(II, RI) {
      II instanceof Promise ? II.then(RI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : RI(II)
    }
    class OI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var RI;
        this.view = II, null === (RI = this.opened) || void 0 === RI || RI.show(II)
      }
      resize(II, RI) {
        var sI;
        this.size = {
          width: II,
          height: RI
        }, null === (sI = this.opened) || void 0 === sI || sI.resize(II, RI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class lI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, RI;
        return null !== (II = null === (RI = this.opened) || void 0 === RI ? void 0 : RI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, RI) {
        var sI;
        null === (sI = this.opened) || void 0 === sI || sI.setCosmetic(II, RI)
      }
      setNametag(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setNametag(II)
      }
      playEmote(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.playEmote(II)
      }
      setOrbit(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      async untilDrawn(II) {
        var RI;
        await this.ready, await (null === (RI = this.opened) || void 0 === RI ? void 0 : RI.untilDrawn(II))
      }
      resize() {
        for (var II, RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        this.size = sI, null === (II = this.opened) || void 0 === II || II.resize(...sI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const AI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new OI(this.current().openMob(II))
      }
      openPet(II) {
        return new OI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new OI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, RI) {
        return new lI(this.current().openCharacter(II, RI))
      }
    }
  },
  36667: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.d,
      e: () => WI.h,
      i: () => WI.j
    });
    var WI = sI(36669);
    class QI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class TI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(98), sI.e(186)]).then((() => sI(44679))))), this.characterScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(176), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(242), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(269), sI.e(98), sI.e(305), sI.e(184)]).then((() => sI(44795)))))
      }
      openMob(II) {
        return this.mobScene.run((RI => RI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((RI => RI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((RI => RI.openMobLineupPreview(II)))
      }
      openCharacter(II, RI) {
        return this.characterScene.run((sI => sI.openCharacterPreview(II, RI)))
      }
    }
    WI.j.setDefaultHost((() => new TI))
  },
  39459: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => OI,
      j: () => eI,
      n: () => gI
    });
    var WI = sI(744),
      QI = sI(2854);

    function TI(II) {
      return II === (0, QI.h)().WU ? (0, QI.h)().pU : II
    }

    function eI(II, RI) {
      const sI = TI(RI);
      return String(sI) === String(II.pU) ? II.pU : sI
    }

    function gI(II) {
      return !(0, WI.L)(II) && TI(II) === (0, QI.h)().pU
    }
    const MI = "gravity";

    function OI() {
      return (0, QI.h)().physics[MI][1]
    }
  },
  39442: (II, RI, sI) => {
    sI.d(RI, {
      e: () => vI
    });
    var WI = sI(39444),
      QI = sI(237),
      TI = sI(6515),
      eI = sI(39450),
      gI = sI(39456),
      MI = sI(39504),
      OI = sI(39459),
      lI = sI(437),
      AI = sI.n(lI),
      cI = sI(2854),
      zI = sI(39498),
      JI = sI(35),
      qI = sI(30),
      XI = sI(39461),
      wI = sI(39464),
      EI = sI(39469),
      kI = sI(39474),
      bI = sI(39491),
      xI = sI(39494);
    const SI = new Set(["note"]);
    const HI = {
      stop: () => HI,
      fade: () => HI,
      rate: () => HI,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => HI,
      setPannerAttr: () => HI,
      setPosition: () => HI
    };
    class pI {
      constructor(II) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new MI.g, this._howl = (0, gI.countDecodesAs)(new TI.Howl({
          src: [...(0, WI.y)(II).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = this._howl.play(eI.c);
        II && this._howl.loop(!0, RI);
        let sI = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), RI);
        const WI = {
          stop: () => {
            var II;
            return null === (II = this.liveHowl()) || void 0 === II || II.stop(RI), WI
          },
          fade: (II, sI, QI) => {
            var TI;
            return null === (TI = this.liveHowl()) || void 0 === TI || TI.fade(II, sI, QI, RI), WI
          },
          rate: II => {
            var sI;
            return null === (sI = this.liveHowl()) || void 0 === sI || sI.rate(II, RI), WI
          },
          stopsAtOnce: () => this._howl.playing(RI) && !this._howl._playLock,
          isAlive: () => {
            const II = this._howl._soundById(RI);
            return !this._loadFailed && !!II && !II._ended
          },
          getDurationMs: () => this._howl._soundById(RI) ? 1e3 * this._howl.duration(RI) / this._howl.rate(RI) : 0,
          getVolume: () => sI * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => sI,
          setRelativeVolume: II => {
            var QI;
            if (II > 1) throw new Error("Volume should be <= 1");
            return sI = qI.b.get("soundOnFromAd") ? II : 0, null === (QI = this.liveHowl()) || void 0 === QI || QI.volume(Math.min(1, sI * this._volumeMultiplier.getTotalMultipliedVal()), RI), WI
          },
          setPannerAttr: II => {
            let {
              coneInnerAngle: sI,
              coneOuterAngle: QI = 360,
              coneOuterGain: TI,
              distanceModel: eI,
              maxDistance: gI,
              panningModel: MI,
              refDistance: OI,
              rolloffFactor: lI
            } = II;
            return this._setPannerAttr({
              id: RI,
              coneInnerAngle: sI,
              coneOuterAngle: QI,
              coneOuterGain: TI,
              distanceModel: eI,
              maxDistance: gI,
              panningModel: MI,
              refDistance: OI,
              rolloffFactor: lI
            }), WI
          },
          setPosition: II => {
            var sI;
            return null === (sI = this.liveHowl()) || void 0 === sI || sI.pos(II[2], II[1], II[0], RI), WI
          }
        };
        return WI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, eI.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
      _setPannerAttr(II) {
        let {
          id: RI,
          coneInnerAngle: sI = 360,
          coneOuterAngle: WI = 360,
          coneOuterGain: QI = 0,
          distanceModel: TI = "inverse",
          maxDistance: eI = 1e3,
          panningModel: gI = "HRTF",
          refDistance: MI = zI.g,
          rolloffFactor: OI = 1
        } = II;
        const lI = this.liveHowl();
        if (null === lI) return;
        lI.pannerAttr({
          coneOuterAngle: WI
        }, RI);
        const AI = {
          coneInnerAngle: sI,
          coneOuterAngle: WI,
          coneOuterGain: QI,
          distanceModel: TI,
          maxDistance: eI,
          panningModel: gI,
          refDistance: MI,
          rolloffFactor: OI
        };
        lI.pannerAttr(AI, RI)
      }
    }
    const vI = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new XI.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JI.m.subscribe("appManagerUpdated|soundVolume", (II => {
          const RI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const sI of RI) sI.setGlobalVolume(II)
        }))
      }
      play(II, RI) {
        var sI;
        let TI, eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (sI = (0, cI.h)()) || void 0 === sI ? void 0 : sI.pU,
          gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zI.e,
          MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zI.g,
          lI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var JI;
        (0, cI.h)() ? TI = !!Array.isArray(eI) || (0, OI.d)(eI) !== (null === (JI = (0, cI.h)()) || void 0 === JI ? void 0 : JI.pU): TI = !1;
        const qI = (0, WI.n)(II),
          wI = this.loadSound(TI ? this.spatialSounds : this.stereoSounds, II);
        if (!TI) {
          const II = wI.play(lI);
          return II.setRelativeVolume(RI), II
        }
        const EI = (0, cI.h)(),
          kI = Array.isArray(eI) ? eI : EI.zK.Fk(eI),
          bI = EI.zK.Fk(EI.pU);
        if (!kI || AI().sqrDist(kI, bI) > gI * gI) return HI;
        let pI;
        if (!lI) {
          if (!this.spatialVoices.admit({
              group: SI.has(qI) ? null : (0, XI.f)(II),
              loudness: (0, XI.e)(RI, AI().Ge(kI, bI), MI),
              startMs: performance.now(),
              getDurationMs: () => {
                var II, RI;
                return null !== (II = null === (RI = pI) || void 0 === RI ? void 0 : RI.getDurationMs()) && void 0 !== II ? II : 0
              },
              isAlive: () => {
                var II, RI;
                return null !== (II = null === (RI = pI) || void 0 === RI ? void 0 : RI.isAlive()) && void 0 !== II && II
              },
              canStop: () => {
                var II, RI;
                return null !== (II = null === (RI = pI) || void 0 === RI ? void 0 : RI.stopsAtOnce()) && void 0 !== II && II
              },
              stop: () => {
                var II;
                null === (II = pI) || void 0 === II || II.stop()
              }
            })) return HI
        }
        return pI = wI.play(lI), pI.setRelativeVolume(RI), pI.setPannerAttr({
          refDistance: MI
        }), pI.setPosition([kI[0], kI[1] + QI.i.gw * QI.i.playerEyeToHeightRatio, kI[2]]), !lI && (0, xI.i)() && (0, xI.f)(qI, II, kI[0] - bI[0], kI[2] - bI[2]), pI
      }
      preload(II) {
        const RI = (0, WI.r)(II) ? [II] : (0, WI.A)(II);
        if (0 === RI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const sI of RI) this.loadSound(this.stereoSounds, sI)
      }
      preloadAtIdle(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kI.e;
        const sI = II.filter((II => !this.idlePreloads.has(II)));
        for (const QI of sI) this.idlePreloads.add(QI);
        const WI = this.idlePreloadGeneration;
        (0, EI.b)(sI, {
          ...RI,
          AI: () => WI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (RI) {
              return Promise.reject(RI)
            }
          }
        })
      }
      loadSound(II, RI) {
        const sI = II[RI];
        if (sI) return sI;
        const QI = this.makeSound(II, RI);
        for (const eI of null !== (TI = (0, WI.v)(RI)) && void 0 !== TI ? TI : []) {
          var TI;
          II[eI] || this.makeSound(II, eI)
        }
        return QI
      }
      makeSound(II, RI) {
        (0, kI.f)(RI);
        const sI = new pI(RI);
        return sI.setGlobalVolume(qI.b.get("soundVolume")), II[RI] = sI, sI
      }
      freeSoundsAfterGame() {
        (0, bI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const II of [this.stereoSounds, this.spatialSounds])
          for (const [RI, sI] of Object.entries(II)) !wI.b.has((0, WI.n)(RI)) && sI.loaded() && (sI.unloadOnceIdle(), delete II[RI])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);