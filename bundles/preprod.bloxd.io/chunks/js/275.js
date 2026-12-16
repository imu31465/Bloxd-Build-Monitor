export const id = 275;
export const ids = [274, 275];
export const modules = {
  42114: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      GiftOpening: () => EJ
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(12),
      wI = iI(2048),
      MI = iI(4984),
      uI = iI(7080),
      xI = iI(2008),
      kI = iI(1908),
      eI = iI(4334),
      PI = iI(4975),
      DI = iI(4325),
      LI = iI(1481),
      XI = iI(6143),
      HI = iI(1453);
    const qI = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function hI(II) {
      let {
        wrap: JI,
        className: iI,
        rootRef: pI,
        bodyRef: rI,
        lidRef: EI,
        seamRef: gI
      } = II;
      const wI = qI[JI];
      return (0, HI.jsxs)("div", {
        className: mI()("GiftBox", `GiftBoxWrap_${JI}`, iI),
        ref: pI,
        children: [(0, HI.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, HI.jsxs)("div", {
          className: "GiftBoxBody",
          ref: rI,
          children: [(0, HI.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, HI.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [wI && (0, HI.jsx)("span", {
                className: "GiftBoxPrint",
                children: wI
              }), "blocks" === JI && (0, HI.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, HI.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, HI.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, HI.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, HI.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, HI.jsxs)("div", {
              className: "GiftBoxLid",
              ref: EI,
              children: [(0, HI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, HI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, HI.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, HI.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, HI.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, HI.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, HI.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, HI.jsx)("div", {
            className: "GiftBoxSeam",
            ref: gI
          })]
        })]
      })
    }
    var ZI = iI(6828),
      KI = iI(5173),
      yI = iI(4115);

    function cI(II, JI) {
      const [iI] = JI.cosmeticPacks;
      return void 0 !== iI ? (0, yI.h)(iI) : JI.superDays > 0 ? II("paymentHistory:superRankDays", {
        count: JI.superDays
      }) : JI.hyperDays > 0 ? II("paymentHistory:hyperRankDays", {
        count: JI.hyperDays
      }) : void 0 !== JI.seasonPassLevel ? II("paymentHistory:seasonPassLevel", {
        level: JI.seasonPassLevel
      }) : II("paymentHistory:premiumCurrency", {
        count: JI.premiumCurrency
      })
    }

    function nI(II) {
      var JI, iI;
      const {
        t: pI
      } = (0, EI.D)(), rI = (0, KI.e)(null !== (JI = II.message) && void 0 !== JI ? JI : "");
      return null === rI ? null : pI(rI.key, {
        name: II.recipientName,
        tier: null !== (iI = II.tierLabel) && void 0 !== iI ? iI : ""
      })
    }

    function CI(II) {
      let {
        gift: JI,
        shown: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)(), rI = nI(JI);
      return (0, HI.jsxs)("div", {
        className: mI()("GiftOpeningCard", {
          GiftOpeningCardShown: iI
        }),
        children: [(0, HI.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: cI(pI, JI.items)
        }), null !== rI && (0, HI.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: rI
        }), (0, HI.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: JI.senderName
        })]
      })
    }

    function FI(II) {
      let {
        gift: JI
      } = II;
      const iI = nI(JI);
      return null === iI ? null : (0, HI.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${iI}"`
      })
    }

    function NI(II) {
      let {
        gift: JI,
        preview: iI,
        analyticsValue: pI,
        onReplay: rI,
        onClose: mI
      } = II;
      const {
        t: MI
      } = (0, EI.D)(), {
        gameState: uI
      } = (0, gI.o)(["gameState"]), eI = !iI && JI.items.cosmeticPacks.length > 0 && !(0, gI.e)(uI);
      return (0, HI.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [iI && (0, HI.jsxs)(xI.g, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: rI,
          children: [(0, HI.jsx)(kI.d, {
            name: "rotate-right"
          }), " ", MI("giftOpening:replay")]
        }), eI && (0, HI.jsx)(xI.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, wI.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: pI
            }), (0, yI.n)(), mI()
          },
          children: MI("general:customize")
        }), (0, HI.jsx)(xI.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !eI,
          touchPressOn: "pointerup",
          onClick: mI,
          children: MI(iI ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var AI = iI(38398);
    const VI = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      bI = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      WI = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function GI(II, JI) {
      return "sting" === II ? VI[JI] : bI[II]
    }

    function jI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        AI.soundManager.play(GI(II, JI), WI[II]).rate(Math.pow(2, 2 * iI / 12))
      } catch (pI) {
        console.warn("[gift-opening] a sound failed to play", pI)
      }
    }
    const oI = "cubic-bezier(0.22, 1, 0.36, 1)";
    class fI {
      constructor(II, JI) {
        this.parts = II, this.options = JI, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(II) {
        this.phase = II, this.options.onPhase(II)
      }
      at(II, JI) {
        this.timers.push(setTimeout(JI, II))
      }
      animate(II, JI, iI) {
        this.animations.push(II.animate(JI, {
          fill: "forwards",
          ...iI
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: II,
          reducedMotion: JI
        } = this.options, iI = JI ? [{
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
        this.animate(this.parts.body, iI, {
          duration: JI ? 200 : II.arriveMs,
          fill: "none"
        }), this.at(JI ? 200 : II.arriveMs, (() => {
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
        }), jI("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: II,
          tier: JI,
          fx: iI
        } = this.options;
        this.setPhase("charge");
        const pI = II.wobbles,
          rI = II.burstAt,
          mI = (II.chargeMs - 80) / pI.length,
          EI = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / rI
          }];
        pI.forEach(((II, iI) => {
          const pI = 80 + iI * mI;
          EI.push({
            transform: `rotate(${II}deg) translateX(${.3*II}px)`,
            offset: (pI + .3 * mI) / rI
          }), EI.push({
            transform: `rotate(${-II}deg) translateX(${.3*-II}px)`,
            offset: (pI + .75 * mI) / rI
          }), this.at(pI, (() => {
            jI("wobble", JI, iI)
          }))
        })), EI.push({
          transform: "rotate(0deg)",
          offset: II.chargeMs / rI
        }), EI.push({
          transform: "scale(1.12, 0.84)",
          offset: (II.chargeMs + 40) / rI
        }), EI.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, EI, {
          duration: rI
        });
        const gI = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        pI.forEach(((II, JI) => {
          const iI = (JI + 1) / (pI.length + .5);
          gI.push({
            opacity: iI,
            transform: `translate(-50%, -50%) scale(${.7+.5*iI})`,
            offset: (80 + (JI + 1) * mI) / rI
          })
        })), gI.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, gI, {
          duration: rI,
          easing: "linear"
        });
        const wI = this.parts.box.querySelector(".GiftBoxCracks");
        wI && this.animate(wI, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: rI,
          easing: "steps(3, end)"
        });
        const {
          x: MI,
          y: uI
        } = this.boxCentre();
        null === iI || void 0 === iI || iI.charge(MI, uI, II.chargeMs), this.at(rI, (() => {
          this.burst(rI)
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
          timeline: JI,
          tier: iI,
          fx: pI
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const rI = JI => Math.max(0, JI - II),
          mI = {
            duration: 620,
            easing: oI
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], mI);
        for (const MI of this.parts.lid.querySelectorAll(":scope > *")) this.animate(MI, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], mI);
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
            easing: oI
          }), JI.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: JI.flashAlpha,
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
            easing: oI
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
            easing: oI
          }), JI.kickPx > 0) {
          const II = JI.kickPx;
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
        jI("pop", iI), jI("sparkle", iI, 2);
        const {
          x: EI,
          y: gI,
          floorY: wI
        } = this.boxCentre();
        null === pI || void 0 === pI || pI.burst(EI, gI, JI.burstParticles, wI), this.at(rI(JI.revealAt), (() => {
          this.reveal()
        })), this.at(rI(JI.cardAt), (() => {
          this.setPhase("card")
        })), this.at(rI(JI.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: II,
          tier: JI,
          fx: iI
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
          easing: oI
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
        }), jI("sting", JI), null === iI || void 0 === iI || iI.linger(this.boxCentre().x, II.buttonsAt - II.revealAt + 1500, II.rain)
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
    var sI = iI(5181);
    const tI = {
      2: 500,
      3: 1200
    };
    const SI = {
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

    function TI(II) {
      const JI = SI[II];
      return {
        ...JI,
        burstAt: JI.chargeMs + JI.hitStopMs
      }
    }
    const dI = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function aI(II, JI, iI) {
      const pI = document.createElement("canvas"),
        rI = Math.ceil(II * JI);
      pI.width = rI, pI.height = rI;
      const mI = pI.getContext("2d");
      return mI && iI(mI, rI), {
        image: pI
      }
    }

    function OI(II, JI) {
      return aI(16, JI, ((JI, iI) => {
        JI.fillStyle = II, JI.fillRect(.3 * iI, 0, .4 * iI, iI)
      }))
    }

    function YI(II, JI, iI) {
      return aI(14, iI, ((iI, pI) => {
        iI.fillStyle = JI, iI.fillRect(0, 0, pI, pI), iI.fillStyle = II, iI.fillRect(0, 0, pI, .35 * pI)
      }))
    }

    function RI(II, JI) {
      return aI(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JI, ((JI, iI) => {
        const pI = iI / 2;
        JI.fillStyle = II, JI.beginPath();
        for (let II = 0; II < 10; II++) {
          const iI = II % 2 === 0 ? pI : .45 * pI,
            rI = -Math.PI / 2 + II * Math.PI / 5;
          JI.lineTo(pI + Math.cos(rI) * iI, pI + Math.sin(rI) * iI)
        }
        JI.closePath(), JI.fill()
      }))
    }

    function QI(II, JI) {
      return aI(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JI, ((JI, iI) => {
        const pI = JI.createRadialGradient(iI / 2, iI / 2, 0, iI / 2, iI / 2, iI / 2);
        pI.addColorStop(0, "rgba(255,255,255,1)"), pI.addColorStop(.25, II), pI.addColorStop(1, "rgba(0,0,0,0)"), JI.fillStyle = pI, JI.fillRect(0, 0, iI, iI)
      }))
    }
    const UI = {
      classic: II => [OI("#e63946", II), OI("#ffffff", II), OI("#ffd166", II), OI("#2a9d8f", II), RI("#ffd166", II, 14)],
      blocks: II => [YI("#6abe30", "#8a5a33", II), YI("#8a5a33", "#6d4426", II), YI("#9da3a6", "#7b8083", II), YI("#7ff3f0", "#3fb7c0", II)],
      sweater: II => [QI("#ffffff", II, 18), QI("#dff3ff", II, 12), RI("#ffffff", II, 12)],
      festive: II => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((JI => function(II, JI) {
        return aI(26, JI, ((JI, iI) => {
          JI.font = `${Math.round(.8*iI)}px sans-serif`, JI.textAlign = "center", JI.textBaseline = "middle", JI.fillText(II, iI / 2, iI / 2 + .05 * iI)
        }))
      }(JI, II)))
    };
    const lI = {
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

    function vI(II) {
      let [JI, iI] = II;
      return JI + Math.random() * (iI - JI)
    }

    function zI(II) {
      return II[Math.floor(Math.random() * II.length)]
    }
    class BI {
      constructor(II, JI) {
        var iI, pI, rI;
        this.canvas = II, this.options = JI, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Tx = II => {
          const JI = Math.min(II - this.lastAt, 50);
          this.lastAt = II, this.spawnLingering(JI), this.step(JI), this.draw();
          const iI = II < this.embersUntil || II < this.rainUntil;
          this.frame = this.particles.length > 0 || iI ? requestAnimationFrame(this.Tx) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = II.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JI.phone ? 1.5 : 2), this.sprites = (iI = JI.wrap, pI = dI[JI.tier], rI = this.scale, {
          burst: UI[iI](rI),
          spark: QI(pI, rI),
          rain: [RI("#ffc83d", rI, 16), OI("#ffc83d", rI), OI("#fff1b8", rI)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: II,
          clientHeight: JI
        } = this.canvas;
        this.canvas.width = Math.round(II * this.scale), this.canvas.height = Math.round(JI * this.scale)
      }
      count(II) {
        return Math.round(this.options.phone ? II / 2 : II)
      }
      add(II) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          jV: 0,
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
      charge(II, JI, iI) {
        for (let pI = 0; pI < this.count(18 + 8 * this.options.tier); pI++) {
          const pI = Math.random() * Math.PI * 2,
            rI = vI([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: II,
            y: JI,
            fromX: II + Math.cos(pI) * rI,
            fromY: JI + Math.sin(pI) * rI,
            size: vI([.5, 1]),
            lifeMs: iI * vI([.55, 1]),
            additive: !0
          })
        }
      }
      burst(II, JI, iI, pI) {
        const rI = lI[this.options.wrap];
        for (let mI = 0; mI < this.count(iI); mI++) {
          const iI = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            mI = vI(rI.speed);
          this.add({
            sprite: zI(this.sprites.burst),
            x: II + 30 * (Math.random() - .5),
            y: JI,
            vx: Math.cos(iI) * mI,
            jV: Math.sin(iI) * mI,
            gravity: rI.gravity,
            drag: rI.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: rI.flutter ? vI([8, 16]) : 0,
            size: vI([.7, 1.15]),
            lifeMs: vI(rI.lifeMs),
            floorY: rI.bounce ? pI : 1 / 0
          })
        }
        for (let mI = 0; mI < this.count(16 + 8 * this.options.tier); mI++) {
          const iI = Math.random() * Math.PI * 2,
            pI = vI([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: II,
            y: JI,
            vx: Math.cos(iI) * pI,
            jV: Math.sin(iI) * pI,
            gravity: 200,
            drag: .05,
            size: vI([.4, .9]),
            lifeMs: vI([350, 700]),
            additive: !0
          })
        }
      }
      linger(II, JI, iI) {
        const pI = performance.now();
        this.embersX = II, this.embersUntil = pI + JI, this.rainUntil = iI ? pI + Math.min(JI, 1800) : 0, this.wake()
      }
      spawnLingering(II) {
        const {
          clientWidth: JI,
          clientHeight: iI
        } = this.canvas, pI = performance.now(), rI = (pI < this.embersUntil ? this.count(14) : 0) + (pI < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += rI * II / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, pI < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: zI(this.sprites.rain),
          x: Math.random() * JI,
          y: -20,
          vx: 60 * (Math.random() - .5),
          jV: vI([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: vI([6, 12]),
          size: vI([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(JI, 420),
          y: iI * vI([.55, .8]),
          vx: 20 * (Math.random() - .5),
          jV: -vI([30, 70]),
          drag: .6,
          size: vI([.3, .6]),
          lifeMs: vI([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Tx), this.canvas.style.visibility = "visible")
      }
      step(II) {
        const JI = II / 1e3;
        let iI = 0;
        for (const pI of this.particles)
          if (pI.ageMs += II, !(pI.ageMs >= pI.lifeMs)) {
            if ("converge" === pI.motion) {
              const II = pI.ageMs / pI.lifeMs,
                JI = II * II * II;
              pI.x = pI.fromX + (pI.toX - pI.fromX) * JI, pI.y = pI.fromY + (pI.toY - pI.fromY) * JI
            } else {
              const II = Math.pow(1 - pI.drag, JI);
              pI.vx *= II, pI.jV = pI.jV * II + pI.gravity * JI, pI.x += pI.vx * JI, pI.y += pI.jV * JI, pI.y > pI.floorY && pI.jV > 0 && (pI.y = pI.floorY, pI.jV *= -.35, pI.vx *= .6, pI.floorY = 1 / 0)
            }
            pI.rotation += pI.spin * JI, pI.flutter += pI.flutterSpeed * JI, this.particles[iI++] = pI
          } this.particles.length = iI
      }
      draw() {
        const II = this.context;
        if (II) {
          II.setTransform(1, 0, 0, 1, 0, 0), II.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const JI of this.particles) {
            const iI = JI.ageMs / JI.lifeMs,
              pI = "converge" === JI.motion ? .35 + .65 * iI : Math.min(1, 4 * (1 - iI)),
              rI = JI.size,
              mI = Math.cos(JI.rotation) * rI,
              EI = Math.sin(JI.rotation) * rI,
              gI = 0 === JI.flutterSpeed ? 1 : Math.cos(JI.flutter);
            II.globalAlpha = pI, II.globalCompositeOperation = JI.additive ? "lighter" : "source-over", II.setTransform(mI * gI, EI * gI, -EI, mI, JI.x * this.scale, JI.y * this.scale);
            const {
              image: wI
            } = JI.sprite;
            II.drawImage(wI, -wI.width / 2, -wI.height / 2)
          }
          II.globalAlpha = 1, II.globalCompositeOperation = "source-over"
        }
      }
    }
    var IJ = iI(4274),
      JJ = iI(2123),
      iJ = iI(2129),
      pJ = iI(3360);
    var rJ = iI(4891);
    const mJ = 5e3;

    function EJ(II) {
      let {
        request: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)(), {
        userContext: rI
      } = (0, LI.b)(), {
        gift: qI,
        preview: KI
      } = JI, {
        isTouchScreen: yI
      } = (0, gI.o)(["isTouchScreen"]), cI = function(II) {
        var JI;
        const iI = sI.i.find((JI => JI.id === II));
        return null !== (JI = null === iI || void 0 === iI ? void 0 : iI.id) && void 0 !== JI ? JI : "classic"
      }(qI.wrap), nI = (VI = qI.gems) >= tI[3] ? 3 : VI >= tI[2] ? 2 : 1;
      var VI;
      const bI = `${cI}:t${nI}`,
        [WI] = (0, pI.useState)((() => function(II, JI) {
          const [iI] = II.cosmeticPacks;
          let pI = null;
          if ((0, IJ.e)(II) ? pI = "rank" : void 0 === iI && II.premiumCurrency > 0 && (pI = "gems"), void 0 === iI) return {
            cosmetics: JI,
            badge: pI
          };
          const rI = (0, JJ.f)(iI),
            mI = void 0 === rI ? void 0 : iJ.d[rI];
          if (void 0 !== mI) return {
            cosmetics: mI.cosmetics,
            badge: pI
          };
          const EI = {
              ...JI
            },
            gI = new Set;
          for (const wI of (0, pJ.g)(iI)) {
            const [II, JI] = wI.split("|");
            gI.has(II) || (gI.add(II), EI[II] = JI)
          }
          return {
            cosmetics: EI,
            badge: pI
          }
        }(qI.items, {
          ...rI.getPlayerCosmetics()
        }))),
        [jI, oI] = (0, pI.useState)("arrive"),
        [SI, aI] = (0, pI.useState)(0),
        [OI, YI] = (0, pI.useState)(!1),
        [RI, QI] = (0, pI.useState)(!1),
        [UI, lI] = (0, pI.useState)(!1),
        vI = (0, pI.useRef)(null),
        zI = (0, pI.useRef)(null),
        EJ = {
          box: (0, pI.useRef)(null),
          body: (0, pI.useRef)(null),
          lid: (0, pI.useRef)(null),
          seam: (0, pI.useRef)(null),
          character: (0, pI.useRef)(null),
          ring: (0, pI.useRef)(null),
          beam: (0, pI.useRef)(null),
          flash: (0, pI.useRef)(null),
          shake: (0, pI.useRef)(null),
          canvas: (0, pI.useRef)(null)
        };
      (0, XI.d)("paused"), (0, pI.useEffect)((() => {
        const II = setTimeout((() => {
          lI(!0)
        }), mJ);
        return () => {
          clearTimeout(II)
        }
      }), []), (0, pI.useEffect)((() => {
        const II = (0, rJ.b)(),
          iI = EJ.canvas.current,
          pI = iI && !II ? new BI(iI, {
            wrap: cI,
            tier: nI,
            phone: yI
          }) : null,
          rI = () => {
            null === pI || void 0 === pI || pI.resize()
          };
        window.addEventListener("resize", rI),
          function(II) {
            for (const JI of ["wobble", "pop", "sparkle", "sting"]) AI.soundManager.preload(GI(JI, II))
          }(nI), oI("arrive");
        const mI = new fI({
          box: EJ.box.current,
          body: EJ.body.current,
          lid: EJ.lid.current,
          seam: EJ.seam.current,
          character: EJ.character.current,
          ring: EJ.ring.current,
          beam: EJ.beam.current,
          flash: EJ.flash.current,
          shake: EJ.shake.current
        }, {
          tier: nI,
          timeline: TI(nI),
          reducedMotion: II,
          fx: pI,
          onPhase: oI,
          onOpened: () => {
            var II;
            KI || ((0, wI.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: bI
            }), null === (II = JI.onOpened) || void 0 === II || II.call(JI))
          }
        });
        return zI.current = mI, mI.arrive(), () => {
          window.removeEventListener("resize", rI), mI.dispose(), pI && (! function(II) {
            if (II.frameMs.length < 10) return;
            const JI = [...II.frameMs].sort(((II, JI) => II - JI)),
              iI = {
                frames: JI.length,
                medianFps: Math.round(1e3 / Math.max(JI[Math.floor(JI.length / 2)], 1)),
                p95FrameMs: Math.round(JI[Math.floor(.95 * JI.length)])
              };
            window.giftOpeningFrames = iI, console.info("[gift-opening] frames", iI)
          }(pI), pI.stop())
        }
      }), [SI]);
      const gJ = () => {
          (0, ZI.d)(JI)
        },
        wJ = () => {
          var II;
          KI || (0, wI.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${bI}:${jI}`
          }), null === (II = zI.current) || void 0 === II || II.skip()
        },
        MJ = OI || UI,
        uJ = "arrive" === jI || "wait" === jI || "charge" === jI,
        xJ = "charge" === jI || "reveal" === jI || "card" === jI || "wait" === jI && MJ,
        kJ = {
          "--gift-tier": dI[nI]
        };
      return (0, HI.jsx)(uI.c, {
        className: "GiftOpeningScreen",
        close: "done" === jI ? gJ : xJ ? wJ : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, HI.jsxs)("div", {
          className: mI()("GiftOpening", `GiftOpeningTier${nI}`, `GiftOpeningPhase_${jI}`),
          style: kJ,
          ref: EJ.shake,
          children: [(0, HI.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, HI.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, HI.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, HI.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: EJ.beam
            }), (0, HI.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: EJ.character,
              children: [(0, HI.jsx)(PI.d, {
                ref: vI,
                framing: "store",
                owner: "other",
                turntableFromYaw: uJ ? null : MI.e.store.yaw,
                onReady: () => {
                  var II, JI;
                  null === (II = vI.current) || void 0 === II || II.resetCamera(), null === (JI = vI.current) || void 0 === JI || JI.setAllCosmetics(WI.cosmetics)
                },
                onDrawn: () => {
                  YI(!0)
                },
                onSetupFailed: () => {
                  QI(!0)
                }
              }), !uJ && RI && (0, HI.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, HI.jsx)(DI.b, {
                  cosmetics: WI.cosmetics
                })
              }), WI.badge && (0, HI.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === WI.badge ? (0, HI.jsx)(eI.f, {}) : (0, HI.jsx)(kI.d, {
                  name: "bolt"
                })
              })]
            }), (0, HI.jsx)(hI, {
              wrap: cI,
              className: mI()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === jI
              }),
              rootRef: EJ.box,
              bodyRef: EJ.body,
              lidRef: EJ.lid,
              seamRef: EJ.seam
            }), (0, HI.jsx)("div", {
              className: "GiftOpeningRing",
              ref: EJ.ring
            })]
          }), (0, HI.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: EJ.canvas
          }), (0, HI.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: EJ.flash
          }), uJ && (0, HI.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, HI.jsx)("div", {
              className: "SmallTextBold",
              children: iI("giftOpening:sentYou", {
                name: qI.senderName
              })
            }), (0, HI.jsx)(FI, {
              gift: qI
            })]
          }), "wait" === jI && MJ && (0, HI.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: iI("giftOpening:tapToOpen")
          }), (0, HI.jsx)(CI, {
            gift: qI,
            shown: "card" === jI || "done" === jI
          }), "done" !== jI && (0, HI.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": iI("giftOpening:tapToOpen"),
            onClick: () => {
              var II;
              ("wait" !== jI || MJ) && (null === (II = zI.current) || void 0 === II || II.tap())
            }
          }), xJ && (0, HI.jsxs)(xI.k, {
            className: "GiftOpeningSkip",
            onClick: wJ,
            children: [iI("giftOpening:skip"), " ", (0, HI.jsx)(kI.d, {
              name: "arrow-right"
            })]
          }), "done" === jI && (0, HI.jsx)(NI, {
            gift: qI,
            preview: KI,
            analyticsValue: bI,
            onReplay: () => {
              aI(SI + 1)
            },
            onClose: gJ
          })]
        })
      })
    }
  },
  38404: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(3445);

    function rI(II) {
      return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
    }
  },
  38398: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      soundManager: () => FI,
      soundVolumes: () => cI
    });
    var pI = iI(12961),
      rI = iI(955),
      mI = iI(7927),
      EI = iI(12952),
      gI = iI(38402),
      wI = iI(38469),
      MI = iI(38404),
      uI = iI(485),
      xI = iI.n(uI),
      kI = iI(3445),
      eI = iI(38461),
      PI = iI(19),
      DI = iI(12),
      LI = iI(38413),
      XI = iI(38419),
      HI = iI(38428),
      qI = iI(38432),
      hI = iI(38443),
      ZI = iI(38449),
      KI = iI(38453);
    const yI = new Set(["note"]),
      cI = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const nI = {
      stop: () => nI,
      fade: () => nI,
      rate: () => nI,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => nI,
      setPannerAttr: () => nI,
      setPosition: () => nI,
      setMuffle: () => nI
    };
    class CI {
      constructor(II, JI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new wI.g, this._volumeMultiplier.setMultiplierType("globalVolume", JI), this._howl = (0, gI.countDecodesAs)(new mI.Howl({
          src: [...(0, pI.w)(II).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JI = this._howl.play(EI.c);
        II && this._howl.loop(!0, JI);
        let iI = 1;
        (0, EI.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JI);
        const pI = {
          stop: () => {
            var II;
            return null === (II = this.liveHowl()) || void 0 === II || II.stop(JI), pI
          },
          fade: (II, iI, rI) => {
            var mI;
            return null === (mI = this.liveHowl()) || void 0 === mI || mI.fade(II, iI, rI, JI), pI
          },
          rate: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.rate(II, JI), pI
          },
          stopsAtOnce: () => this._howl.playing(JI) && !this._howl._playLock,
          isAlive: () => {
            const II = this._howl._soundById(JI);
            return !this._loadFailed && !!II && !II._ended
          },
          getDurationMs: () => this._howl._soundById(JI) ? 1e3 * this._howl.duration(JI) / this._howl.rate(JI) : 0,
          getVolume: () => iI * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => iI,
          setRelativeVolume: II => {
            if (II > 1) throw new Error("Volume should be <= 1");
            iI = DI.d.get("soundOnFromAd") ? II : 0;
            const rI = this.liveHowl();
            return rI && (0, EI.g)(rI, Math.min(1, iI * this._volumeMultiplier.getTotalMultipliedVal()), JI), pI
          },
          setPannerAttr: II => {
            let {
              coneInnerAngle: iI,
              coneOuterAngle: rI = 360,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            } = II;
            return this._setPannerAttr({
              id: JI,
              coneInnerAngle: iI,
              coneOuterAngle: rI,
              coneOuterGain: mI,
              distanceModel: EI,
              maxDistance: gI,
              panningModel: wI,
              refDistance: MI,
              rolloffFactor: uI
            }), pI
          },
          setPosition: II => {
            var iI;
            return null === (iI = this.liveHowl()) || void 0 === iI || iI.pos(II[2], II[1], II[0], JI), pI
          },
          setMuffle: II => {
            const iI = this.liveHowl();
            return iI && (0, KI.b)(iI, JI, II), pI
          }
        };
        return pI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, EI.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
      _setPannerAttr(II) {
        let {
          id: JI,
          coneInnerAngle: iI = 360,
          coneOuterAngle: pI = 360,
          coneOuterGain: rI = 0,
          distanceModel: mI = "inverse",
          maxDistance: EI = 1e3,
          panningModel: gI = "HRTF",
          refDistance: wI = eI.h,
          rolloffFactor: MI = 1
        } = II;
        const uI = this.liveHowl();
        if (null === uI) return;
        uI.pannerAttr({
          coneOuterAngle: pI
        }, JI);
        const xI = {
          coneInnerAngle: iI,
          coneOuterAngle: pI,
          coneOuterGain: rI,
          distanceModel: mI,
          maxDistance: EI,
          panningModel: gI,
          refDistance: wI,
          rolloffFactor: MI
        };
        uI.pannerAttr(xI, JI)
      }
    }
    const FI = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new LI.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, PI.p.subscribe("appManagerUpdated|soundVolume", (II => {
          const JI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const iI of JI) iI.setGlobalVolume(II)
        }))
      }
      play(II, JI) {
        var iI;
        let mI, EI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (iI = (0, kI.h)()) || void 0 === iI ? void 0 : iI.rG,
          gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eI.e,
          wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eI.h,
          uI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var PI;
        (0, kI.h)() ? mI = !!Array.isArray(EI) || (0, MI.c)(EI) !== (null === (PI = (0, kI.h)()) || void 0 === PI ? void 0 : PI.rG): mI = !1;
        const DI = (0, pI.l)(II),
          XI = this.loadSound(mI ? this.spatialSounds : this.stereoSounds, II);
        if (!mI) {
          const II = XI.play(uI);
          return II.setRelativeVolume(JI), II
        }
        const HI = (0, kI.h)(),
          qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
          hI = HI.nC.wZ(HI.rG);
        if (!qI || xI().sqrDist(qI, hI) > gI * gI) return nI;
        let KI;
        if (!uI) {
          if (!this.spatialVoices.admit({
              group: yI.has(DI) ? null : (0, LI.l)(II),
              loudness: (0, LI.h)(JI, xI().Ru(qI, hI), wI),
              startMs: performance.now(),
              getDurationMs: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.getDurationMs()) && void 0 !== II ? II : 0
              },
              isAlive: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.isAlive()) && void 0 !== II && II
              },
              canStop: () => {
                var II, JI;
                return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.stopsAtOnce()) && void 0 !== II && II
              },
              stop: () => {
                var II;
                null === (II = KI) || void 0 === II || II.stop()
              }
            })) return nI
        }
        return KI = XI.play(uI), KI.setRelativeVolume(JI), KI.setPannerAttr({
          refDistance: wI
        }), KI.setPosition([qI[0], qI[1] + rI.g.ue * rI.g.playerEyeToHeightRatio, qI[2]]), !uI && (0, ZI.g)() && (0, ZI.e)(DI, II, qI[0] - hI[0], qI[2] - hI[2]), KI
      }
      preload(II) {
        const JI = (0, pI.q)(II) ? [II] : (0, pI.z)(II);
        if (0 === JI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const iI of JI) this.loadSound(this.stereoSounds, iI)
      }
      preloadAtIdle(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI.c;
        const iI = II.filter((II => !this.idlePreloads.has(II)));
        for (const rI of iI) this.idlePreloads.add(rI);
        const pI = this.idlePreloadGeneration;
        (0, HI.e)(iI, {
          ...JI,
          lJ: () => pI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (JI) {
              return Promise.reject(JI)
            }
          }
        })
      }
      loadSound(II, JI) {
        const iI = II[JI];
        if (iI) return iI;
        const rI = this.makeSound(II, JI);
        for (const EI of null !== (mI = (0, pI.u)(JI)) && void 0 !== mI ? mI : []) {
          var mI;
          II[EI] || this.makeSound(II, EI)
        }
        return rI
      }
      makeSound(II, JI) {
        (0, qI.f)(JI);
        const iI = new CI(JI, DI.d.get("soundVolume"));
        return II[JI] = iI, iI
      }
      freeSoundsAfterGame() {
        (0, hI.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const II of [this.stereoSounds, this.spatialSounds])
          for (const [JI, iI] of Object.entries(II)) !XI.b.has((0, pI.l)(JI)) && iI.loaded() && (iI.unloadOnceIdle(), delete II[JI])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);