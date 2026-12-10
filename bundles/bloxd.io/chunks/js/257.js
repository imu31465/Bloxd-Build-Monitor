export const id = 257;
export const ids = [257];
export const modules = {
  40307: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      GiftOpening: () => un
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1441),
      KN = eN(21),
      HN = eN(1842),
      FN = eN(37495),
      fN = eN(6488),
      rN = eN(1797),
      dN = eN(1709),
      LN = eN(3964),
      BN = eN(4529),
      jN = eN(3953),
      TN = eN(1373),
      hN = eN(5592),
      RN = eN(1521);
    const XN = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function YN(NN) {
      let {
        wrap: nN,
        className: eN,
        rootRef: tN,
        bodyRef: ON,
        lidRef: uN,
        seamRef: KN
      } = NN;
      const HN = XN[nN];
      return (0, RN.jsxs)("div", {
        className: VN()("GiftBox", `GiftBoxWrap_${nN}`, eN),
        ref: tN,
        children: [(0, RN.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, RN.jsxs)("div", {
          className: "GiftBoxBody",
          ref: ON,
          children: [(0, RN.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, RN.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [HN && (0, RN.jsx)("span", {
                className: "GiftBoxPrint",
                children: HN
              }), "blocks" === nN && (0, RN.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, RN.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, RN.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, RN.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, RN.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, RN.jsxs)("div", {
              className: "GiftBoxLid",
              ref: uN,
              children: [(0, RN.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, RN.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, RN.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, RN.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, RN.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, RN.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, RN.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, RN.jsx)("div", {
            className: "GiftBoxSeam",
            ref: KN
          })]
        })]
      })
    }
    var gN = eN(6241),
      JN = eN(4709),
      iN = eN(3793);

    function wN(NN, nN) {
      const [eN] = nN.cosmeticPacks;
      return void 0 !== eN ? (0, iN.j)(eN) : nN.superDays > 0 ? NN("paymentHistory:superRankDays", {
        count: nN.superDays
      }) : nN.hyperDays > 0 ? NN("paymentHistory:hyperRankDays", {
        count: nN.hyperDays
      }) : void 0 !== nN.seasonPassLevel ? NN("paymentHistory:seasonPassLevel", {
        level: nN.seasonPassLevel
      }) : NN("paymentHistory:premiumCurrency", {
        count: nN.premiumCurrency
      })
    }

    function ZN(NN) {
      var nN, eN;
      const {
        t: tN
      } = (0, uN.D)(), ON = (0, JN.e)(null !== (nN = NN.message) && void 0 !== nN ? nN : "");
      return null === ON ? null : tN(ON.key, {
        name: NN.recipientName,
        tier: null !== (eN = NN.tierLabel) && void 0 !== eN ? eN : ""
      })
    }

    function bN(NN) {
      let {
        gift: nN,
        shown: eN
      } = NN;
      const {
        t: tN
      } = (0, uN.D)(), ON = ZN(nN);
      return (0, RN.jsxs)("div", {
        className: VN()("GiftOpeningCard", {
          GiftOpeningCardShown: eN
        }),
        children: [(0, RN.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: wN(tN, nN.items)
        }), null !== ON && (0, RN.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: ON
        }), (0, RN.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: nN.senderName
        })]
      })
    }

    function GN(NN) {
      let {
        gift: nN
      } = NN;
      const eN = ZN(nN);
      return null === eN ? null : (0, RN.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${eN}"`
      })
    }

    function sN(NN) {
      let {
        gift: nN,
        preview: eN,
        analyticsValue: tN,
        onReplay: ON,
        onClose: VN
      } = NN;
      const {
        t: FN
      } = (0, uN.D)(), {
        gameState: fN
      } = (0, KN.s)(["gameState"]), LN = !eN && nN.items.cosmeticPacks.length > 0 && !(0, KN.h)(fN);
      return (0, RN.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [eN && (0, RN.jsxs)(rN.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: ON,
          children: [(0, RN.jsx)(dN.d, {
            name: "rotate-right"
          }), " ", FN("giftOpening:replay")]
        }), LN && (0, RN.jsx)(rN.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, HN.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: tN
            }), (0, iN.n)(), VN()
          },
          children: FN("general:customize")
        }), (0, RN.jsx)(rN.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !LN,
          touchPressOn: "pointerup",
          onClick: VN,
          children: FN(eN ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var cN = eN(40316);
    const oN = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      yN = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      CN = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function MN(NN, nN) {
      return "sting" === NN ? oN[nN] : yN[NN]
    }

    function DN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        cN.e.play(MN(NN, nN), CN[NN]).rate(Math.pow(2, 2 * eN / 12))
      } catch (tN) {
        console.warn("[gift-opening] a sound failed to play", tN)
      }
    }
    const pN = "cubic-bezier(0.22, 1, 0.36, 1)";
    class vN {
      constructor(NN, nN) {
        this.parts = NN, this.options = nN, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(NN) {
        this.phase = NN, this.options.onPhase(NN)
      }
      at(NN, nN) {
        this.timers.push(setTimeout(nN, NN))
      }
      animate(NN, nN, eN) {
        this.animations.push(NN.animate(nN, {
          fill: "forwards",
          ...eN
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: NN,
          reducedMotion: nN
        } = this.options, eN = nN ? [{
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
        this.animate(this.parts.body, eN, {
          duration: nN ? 200 : NN.arriveMs,
          fill: "none"
        }), this.at(nN ? 200 : NN.arriveMs, (() => {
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
        }), DN("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: NN,
          tier: nN,
          fx: eN
        } = this.options;
        this.setPhase("charge");
        const tN = NN.wobbles,
          ON = NN.burstAt,
          VN = (NN.chargeMs - 80) / tN.length,
          uN = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / ON
          }];
        tN.forEach(((NN, eN) => {
          const tN = 80 + eN * VN;
          uN.push({
            transform: `rotate(${NN}deg) translateX(${.3*NN}px)`,
            offset: (tN + .3 * VN) / ON
          }), uN.push({
            transform: `rotate(${-NN}deg) translateX(${.3*-NN}px)`,
            offset: (tN + .75 * VN) / ON
          }), this.at(tN, (() => {
            DN("wobble", nN, eN)
          }))
        })), uN.push({
          transform: "rotate(0deg)",
          offset: NN.chargeMs / ON
        }), uN.push({
          transform: "scale(1.12, 0.84)",
          offset: (NN.chargeMs + 40) / ON
        }), uN.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, uN, {
          duration: ON
        });
        const KN = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        tN.forEach(((NN, nN) => {
          const eN = (nN + 1) / (tN.length + .5);
          KN.push({
            opacity: eN,
            transform: `translate(-50%, -50%) scale(${.7+.5*eN})`,
            offset: (80 + (nN + 1) * VN) / ON
          })
        })), KN.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, KN, {
          duration: ON,
          easing: "linear"
        });
        const HN = this.parts.box.querySelector(".GiftBoxCracks");
        HN && this.animate(HN, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: ON,
          easing: "steps(3, end)"
        });
        const {
          x: FN,
          y: fN
        } = this.boxCentre();
        null === eN || void 0 === eN || eN.charge(FN, fN, NN.chargeMs), this.at(ON, (() => {
          this.burst(ON)
        }))
      }
      boxCentre() {
        const NN = this.parts.box.getBoundingClientRect();
        return {
          x: NN.left + NN.width / 2,
          y: NN.top + .45 * NN.height,
          floorY: NN.bottom
        }
      }
      burst(NN) {
        const {
          timeline: nN,
          tier: eN,
          fx: tN
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const ON = nN => Math.max(0, nN - NN),
          VN = {
            duration: 620,
            easing: pN
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], VN);
        for (const FN of this.parts.lid.querySelectorAll(":scope > *")) this.animate(FN, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], VN);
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
            easing: pN
          }), nN.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: nN.flashAlpha,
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
            easing: pN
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
            easing: pN
          }), nN.kickPx > 0) {
          const NN = nN.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${NN}px, ${-NN}px)`
          }, {
            transform: `translate(${.7*-NN}px, ${.5*NN}px)`
          }, {
            transform: `translate(${.4*NN}px, ${.3*NN}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        DN("pop", eN), DN("sparkle", eN, 2);
        const {
          x: uN,
          y: KN,
          floorY: HN
        } = this.boxCentre();
        null === tN || void 0 === tN || tN.burst(uN, KN, nN.burstParticles, HN), this.at(ON(nN.revealAt), (() => {
          this.reveal()
        })), this.at(ON(nN.cardAt), (() => {
          this.setPhase("card")
        })), this.at(ON(nN.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: NN,
          tier: nN,
          fx: eN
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
          easing: pN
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
        }), DN("sting", nN), null === eN || void 0 === eN || eN.linger(this.boxCentre().x, NN.buttonsAt - NN.revealAt + 1500, NN.rain)
      }
      skip() {
        var NN;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (NN = this.options.fx) || void 0 === NN || NN.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const NN of this.animations) NN.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const NN of this.timers) clearTimeout(NN);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var IN = eN(4715);
    const SN = {
      2: 500,
      3: 1200
    };
    const kN = {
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

    function UN(NN) {
      const nN = kN[NN];
      return {
        ...nN,
        burstAt: nN.chargeMs + nN.hitStopMs
      }
    }
    const QN = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function lN(NN, nN, eN) {
      const tN = document.createElement("canvas"),
        ON = Math.ceil(NN * nN);
      tN.width = ON, tN.height = ON;
      const VN = tN.getContext("2d");
      return VN && eN(VN, ON), {
        image: tN
      }
    }

    function xN(NN, nN) {
      return lN(16, nN, ((nN, eN) => {
        nN.fillStyle = NN, nN.fillRect(.3 * eN, 0, .4 * eN, eN)
      }))
    }

    function aN(NN, nN, eN) {
      return lN(14, eN, ((eN, tN) => {
        eN.fillStyle = nN, eN.fillRect(0, 0, tN, tN), eN.fillStyle = NN, eN.fillRect(0, 0, tN, .35 * tN)
      }))
    }

    function PN(NN, nN) {
      return lN(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, nN, ((nN, eN) => {
        const tN = eN / 2;
        nN.fillStyle = NN, nN.beginPath();
        for (let NN = 0; NN < 10; NN++) {
          const eN = NN % 2 === 0 ? tN : .45 * tN,
            ON = -Math.PI / 2 + NN * Math.PI / 5;
          nN.lineTo(tN + Math.cos(ON) * eN, tN + Math.sin(ON) * eN)
        }
        nN.closePath(), nN.fill()
      }))
    }

    function EN(NN, nN) {
      return lN(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, nN, ((nN, eN) => {
        const tN = nN.createRadialGradient(eN / 2, eN / 2, 0, eN / 2, eN / 2, eN / 2);
        tN.addColorStop(0, "rgba(255,255,255,1)"), tN.addColorStop(.25, NN), tN.addColorStop(1, "rgba(0,0,0,0)"), nN.fillStyle = tN, nN.fillRect(0, 0, eN, eN)
      }))
    }
    const mN = {
      classic: NN => [xN("#e63946", NN), xN("#ffffff", NN), xN("#ffd166", NN), xN("#2a9d8f", NN), PN("#ffd166", NN, 14)],
      blocks: NN => [aN("#6abe30", "#8a5a33", NN), aN("#8a5a33", "#6d4426", NN), aN("#9da3a6", "#7b8083", NN), aN("#7ff3f0", "#3fb7c0", NN)],
      sweater: NN => [EN("#ffffff", NN, 18), EN("#dff3ff", NN, 12), PN("#ffffff", NN, 12)],
      festive: NN => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((nN => function(NN, nN) {
        return lN(26, nN, ((nN, eN) => {
          nN.font = `${Math.round(.8*eN)}px sans-serif`, nN.textAlign = "center", nN.textBaseline = "middle", nN.fillText(NN, eN / 2, eN / 2 + .05 * eN)
        }))
      }(nN, NN)))
    };
    const WN = {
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

    function zN(NN) {
      let [nN, eN] = NN;
      return nN + Math.random() * (eN - nN)
    }

    function qN(NN) {
      return NN[Math.floor(Math.random() * NN.length)]
    }
    class AN {
      constructor(NN, nN) {
        var eN, tN, ON;
        this.canvas = NN, this.options = nN, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.kr = NN => {
          const nN = Math.min(NN - this.lastAt, 50);
          this.lastAt = NN, this.spawnLingering(nN), this.step(nN), this.draw();
          const eN = NN < this.embersUntil || NN < this.rainUntil;
          this.frame = this.particles.length > 0 || eN ? requestAnimationFrame(this.kr) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = NN.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, nN.phone ? 1.5 : 2), this.sprites = (eN = nN.wrap, tN = QN[nN.tier], ON = this.scale, {
          burst: mN[eN](ON),
          spark: EN(tN, ON),
          rain: [PN("#ffc83d", ON, 16), xN("#ffc83d", ON), xN("#fff1b8", ON)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: NN,
          clientHeight: nN
        } = this.canvas;
        this.canvas.width = Math.round(NN * this.scale), this.canvas.height = Math.round(nN * this.scale)
      }
      count(NN) {
        return Math.round(this.options.phone ? NN / 2 : NN)
      }
      add(NN) {
        this.particles.push({
          motion: "fall",
          aU: 0,
          jU: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: NN.x,
          fromY: NN.y,
          toX: NN.x,
          toY: NN.y,
          floorY: 1 / 0,
          additive: !1,
          ...NN,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(NN, nN, eN) {
        for (let tN = 0; tN < this.count(18 + 8 * this.options.tier); tN++) {
          const tN = Math.random() * Math.PI * 2,
            ON = zN([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: NN,
            y: nN,
            fromX: NN + Math.cos(tN) * ON,
            fromY: nN + Math.sin(tN) * ON,
            size: zN([.5, 1]),
            lifeMs: eN * zN([.55, 1]),
            additive: !0
          })
        }
      }
      burst(NN, nN, eN, tN) {
        const ON = WN[this.options.wrap];
        for (let VN = 0; VN < this.count(eN); VN++) {
          const eN = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            VN = zN(ON.speed);
          this.add({
            sprite: qN(this.sprites.burst),
            x: NN + 30 * (Math.random() - .5),
            y: nN,
            aU: Math.cos(eN) * VN,
            jU: Math.sin(eN) * VN,
            gravity: ON.gravity,
            drag: ON.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: ON.flutter ? zN([8, 16]) : 0,
            size: zN([.7, 1.15]),
            lifeMs: zN(ON.lifeMs),
            floorY: ON.bounce ? tN : 1 / 0
          })
        }
        for (let VN = 0; VN < this.count(16 + 8 * this.options.tier); VN++) {
          const eN = Math.random() * Math.PI * 2,
            tN = zN([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: NN,
            y: nN,
            aU: Math.cos(eN) * tN,
            jU: Math.sin(eN) * tN,
            gravity: 200,
            drag: .05,
            size: zN([.4, .9]),
            lifeMs: zN([350, 700]),
            additive: !0
          })
        }
      }
      linger(NN, nN, eN) {
        const tN = performance.now();
        this.embersX = NN, this.embersUntil = tN + nN, this.rainUntil = eN ? tN + Math.min(nN, 1800) : 0, this.wake()
      }
      spawnLingering(NN) {
        const {
          clientWidth: nN,
          clientHeight: eN
        } = this.canvas, tN = performance.now(), ON = (tN < this.embersUntil ? this.count(14) : 0) + (tN < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += ON * NN / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, tN < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: qN(this.sprites.rain),
          x: Math.random() * nN,
          y: -20,
          aU: 60 * (Math.random() - .5),
          jU: zN([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: zN([6, 12]),
          size: zN([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(nN, 420),
          y: eN * zN([.55, .8]),
          aU: 20 * (Math.random() - .5),
          jU: -zN([30, 70]),
          drag: .6,
          size: zN([.3, .6]),
          lifeMs: zN([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var NN;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (NN = this.context) || void 0 === NN || NN.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.kr), this.canvas.style.visibility = "visible")
      }
      step(NN) {
        const nN = NN / 1e3;
        let eN = 0;
        for (const tN of this.particles)
          if (tN.ageMs += NN, !(tN.ageMs >= tN.lifeMs)) {
            if ("converge" === tN.motion) {
              const NN = tN.ageMs / tN.lifeMs,
                nN = NN * NN * NN;
              tN.x = tN.fromX + (tN.toX - tN.fromX) * nN, tN.y = tN.fromY + (tN.toY - tN.fromY) * nN
            } else {
              const NN = Math.pow(1 - tN.drag, nN);
              tN.aU *= NN, tN.jU = tN.jU * NN + tN.gravity * nN, tN.x += tN.aU * nN, tN.y += tN.jU * nN, tN.y > tN.floorY && tN.jU > 0 && (tN.y = tN.floorY, tN.jU *= -.35, tN.aU *= .6, tN.floorY = 1 / 0)
            }
            tN.rotation += tN.spin * nN, tN.flutter += tN.flutterSpeed * nN, this.particles[eN++] = tN
          } this.particles.length = eN
      }
      draw() {
        const NN = this.context;
        if (NN) {
          NN.setTransform(1, 0, 0, 1, 0, 0), NN.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const nN of this.particles) {
            const eN = nN.ageMs / nN.lifeMs,
              tN = "converge" === nN.motion ? .35 + .65 * eN : Math.min(1, 4 * (1 - eN)),
              ON = nN.size,
              VN = Math.cos(nN.rotation) * ON,
              uN = Math.sin(nN.rotation) * ON,
              KN = 0 === nN.flutterSpeed ? 1 : Math.cos(nN.flutter);
            NN.globalAlpha = tN, NN.globalCompositeOperation = nN.additive ? "lighter" : "source-over", NN.setTransform(VN * KN, uN * KN, -uN, VN, nN.x * this.scale, nN.y * this.scale);
            const {
              image: HN
            } = nN.sprite;
            NN.drawImage(HN, -HN.width / 2, -HN.height / 2)
          }
          NN.globalAlpha = 1, NN.globalCompositeOperation = "source-over"
        }
      }
    }
    var Nn = eN(3932),
      nn = eN(1916),
      en = eN(1918),
      tn = eN(3060);
    var On = eN(4658);
    const Vn = 5e3;

    function un(NN) {
      let {
        request: nN
      } = NN;
      const {
        t: eN
      } = (0, uN.D)(), {
        userContext: ON
      } = (0, TN.b)(), {
        gift: XN,
        preview: JN
      } = nN, {
        isTouchScreen: iN
      } = (0, KN.s)(["isTouchScreen"]), wN = function(NN) {
        var nN;
        const eN = IN.h.find((nN => nN.id === NN));
        return null !== (nN = null === eN || void 0 === eN ? void 0 : eN.id) && void 0 !== nN ? nN : "classic"
      }(XN.wrap), ZN = (oN = XN.gems) >= SN[3] ? 3 : oN >= SN[2] ? 2 : 1;
      var oN;
      const yN = `${wN}:t${ZN}`,
        [CN] = (0, tN.useState)((() => function(NN, nN) {
          const [eN] = NN.cosmeticPacks;
          let tN = null;
          if ((0, Nn.e)(NN) ? tN = "rank" : void 0 === eN && NN.premiumCurrency > 0 && (tN = "gems"), void 0 === eN) return {
            cosmetics: nN,
            badge: tN
          };
          const ON = (0, nn.d)(eN),
            VN = void 0 === ON ? void 0 : en.c[ON];
          if (void 0 !== VN) return {
            cosmetics: VN.cosmetics,
            badge: tN
          };
          const uN = {
              ...nN
            },
            KN = new Set;
          for (const HN of (0, tn.l)(eN)) {
            const [NN, nN] = HN.split("|");
            KN.has(NN) || (KN.add(NN), uN[NN] = nN)
          }
          return {
            cosmetics: uN,
            badge: tN
          }
        }(XN.items, {
          ...ON.getPlayerCosmetics()
        }))),
        [DN, pN] = (0, tN.useState)("arrive"),
        [kN, lN] = (0, tN.useState)(0),
        [xN, aN] = (0, tN.useState)(!1),
        [PN, EN] = (0, tN.useState)(!1),
        [mN, WN] = (0, tN.useState)(!1),
        zN = (0, tN.useRef)(null),
        qN = (0, tN.useRef)(null),
        un = {
          box: (0, tN.useRef)(null),
          body: (0, tN.useRef)(null),
          lid: (0, tN.useRef)(null),
          seam: (0, tN.useRef)(null),
          character: (0, tN.useRef)(null),
          ring: (0, tN.useRef)(null),
          beam: (0, tN.useRef)(null),
          flash: (0, tN.useRef)(null),
          shake: (0, tN.useRef)(null),
          canvas: (0, tN.useRef)(null)
        };
      (0, hN.e)("paused"), (0, tN.useEffect)((() => {
        const NN = setTimeout((() => {
          WN(!0)
        }), Vn);
        return () => {
          clearTimeout(NN)
        }
      }), []), (0, tN.useEffect)((() => {
        const NN = (0, On.b)(),
          eN = un.canvas.current,
          tN = eN && !NN ? new AN(eN, {
            wrap: wN,
            tier: ZN,
            phone: iN
          }) : null,
          ON = () => {
            null === tN || void 0 === tN || tN.resize()
          };
        window.addEventListener("resize", ON),
          function(NN) {
            for (const nN of ["wobble", "pop", "sparkle", "sting"]) cN.e.preload(MN(nN, NN))
          }(ZN), pN("arrive");
        const VN = new vN({
          box: un.box.current,
          body: un.body.current,
          lid: un.lid.current,
          seam: un.seam.current,
          character: un.character.current,
          ring: un.ring.current,
          beam: un.beam.current,
          flash: un.flash.current,
          shake: un.shake.current
        }, {
          tier: ZN,
          timeline: UN(ZN),
          reducedMotion: NN,
          fx: tN,
          onPhase: pN,
          onOpened: () => {
            var NN;
            JN || ((0, HN.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: yN
            }), null === (NN = nN.onOpened) || void 0 === NN || NN.call(nN))
          }
        });
        return qN.current = VN, VN.arrive(), () => {
          window.removeEventListener("resize", ON), VN.dispose(), tN && (! function(NN) {
            if (NN.frameMs.length < 10) return;
            const nN = [...NN.frameMs].sort(((NN, nN) => NN - nN)),
              eN = {
                frames: nN.length,
                medianFps: Math.round(1e3 / Math.max(nN[Math.floor(nN.length / 2)], 1)),
                p95FrameMs: Math.round(nN[Math.floor(.95 * nN.length)])
              };
            window.giftOpeningFrames = eN, console.info("[gift-opening] frames", eN)
          }(tN), tN.stop())
        }
      }), [kN]);
      const Kn = () => {
          (0, gN.e)(nN)
        },
        Hn = () => {
          var NN;
          JN || (0, HN.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${yN}:${DN}`
          }), null === (NN = qN.current) || void 0 === NN || NN.skip()
        },
        Fn = xN || PN || mN,
        fn = "arrive" === DN || "wait" === DN || "charge" === DN,
        rn = "charge" === DN || "reveal" === DN || "card" === DN || "wait" === DN && Fn,
        dn = {
          "--gift-tier": QN[ZN]
        };
      return (0, RN.jsx)(fN.c, {
        className: "GiftOpeningScreen",
        close: "done" === DN ? Kn : rn ? Hn : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, RN.jsxs)("div", {
          className: VN()("GiftOpening", `GiftOpeningTier${ZN}`, `GiftOpeningPhase_${DN}`, {
            GiftOpeningDrawn: xN
          }),
          style: dn,
          ref: un.shake,
          children: [(0, RN.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, RN.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, RN.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, RN.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: un.beam
            }), (0, RN.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: un.character,
              children: [(0, RN.jsx)(tN.Suspense, {
                fallback: null,
                children: (0, RN.jsx)(BN.b, {
                  ref: zN,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: fn ? null : FN.e.store.yaw,
                  onNoWebGl: () => {
                    EN(!0)
                  },
                  onReady: () => {
                    var NN, nN;
                    null === (NN = zN.current) || void 0 === NN || NN.resetCamera(), null === (nN = zN.current) || void 0 === nN || nN.setAllCosmetics(CN.cosmetics)
                  },
                  onDrawn: () => {
                    aN(!0)
                  }
                })
              }), (PN || !fn && !xN) && (0, RN.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, RN.jsx)(jN.e, {
                  cosmetics: CN.cosmetics
                })
              }), CN.badge && (0, RN.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === CN.badge ? (0, RN.jsx)(LN.h, {}) : (0, RN.jsx)(dN.d, {
                  name: "bolt"
                })
              })]
            }), (0, RN.jsx)(YN, {
              wrap: wN,
              className: VN()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === DN
              }),
              rootRef: un.box,
              bodyRef: un.body,
              lidRef: un.lid,
              seamRef: un.seam
            }), (0, RN.jsx)("div", {
              className: "GiftOpeningRing",
              ref: un.ring
            })]
          }), (0, RN.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: un.canvas
          }), (0, RN.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: un.flash
          }), fn && (0, RN.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, RN.jsx)("div", {
              className: "SmallTextBold",
              children: eN("giftOpening:sentYou", {
                name: XN.senderName
              })
            }), (0, RN.jsx)(GN, {
              gift: XN
            })]
          }), "wait" === DN && Fn && (0, RN.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: eN("giftOpening:tapToOpen")
          }), (0, RN.jsx)(bN, {
            gift: XN,
            shown: "card" === DN || "done" === DN
          }), "done" !== DN && (0, RN.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": eN("giftOpening:tapToOpen"),
            onClick: () => {
              var NN;
              ("wait" !== DN || Fn) && (null === (NN = qN.current) || void 0 === NN || NN.tap())
            }
          }), rn && (0, RN.jsxs)(rN.h, {
            className: "GiftOpeningSkip",
            onClick: Hn,
            children: [eN("giftOpening:skip"), " ", (0, RN.jsx)(dN.d, {
              name: "arrow-right"
            })]
          }), "done" === DN && (0, RN.jsx)(sN, {
            gift: XN,
            preview: JN,
            analyticsValue: yN,
            onReplay: () => {
              lN(kN + 1)
            },
            onClose: Kn
          })]
        })
      })
    }
  },
  37495: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    const tN = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ON = {
        ...tN,
        radius: 33,
        target: [0, 3.9, 0]
      },
      VN = {
        player: tN,
        store: ON,
        showcase: {
          ...ON,
          target: [0, 1.9, 0]
        }
      }
  },
  40340: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => FN,
      h: () => uN,
      j: () => KN
    });
    var tN = eN(742),
      ON = eN(3125);

    function VN(NN) {
      return NN === (0, ON.g)().wW ? (0, ON.g)().cW : NN
    }

    function uN(NN, nN) {
      const eN = VN(nN);
      return String(eN) === String(NN.cW) ? NN.cW : eN
    }

    function KN(NN) {
      return !(0, tN.G)(NN) && VN(NN) === (0, ON.g)().cW
    }
    const HN = "gravity";

    function FN() {
      return (0, ON.g)().physics[HN][1]
    }
  },
  40316: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => bN
    });
    var tN = eN(40324),
      ON = eN(888),
      VN = eN(7287),
      uN = eN(40327),
      KN = eN(40333),
      HN = eN(40394),
      FN = eN(40340),
      fN = eN(456),
      rN = eN.n(fN),
      dN = eN(3125),
      LN = eN(40391),
      BN = eN(27),
      jN = eN(21),
      TN = eN(40342),
      hN = eN(40344),
      RN = eN(40352),
      XN = eN(40355),
      YN = eN(40369),
      gN = eN(40378),
      JN = eN(40387);
    const iN = new Set(["note"]);
    const wN = {
      stop: () => wN,
      fade: () => wN,
      rate: () => wN,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => wN,
      setPannerAttr: () => wN,
      setPosition: () => wN,
      setMuffle: () => wN
    };
    class ZN {
      constructor(NN) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new HN.h, this._howl = (0, KN.countDecodesAs)(new VN.Howl({
          src: [...(0, tN.q)(NN).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = this._howl.play(uN.b);
        NN && this._howl.loop(!0, nN);
        let eN = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), nN);
        const tN = {
          stop: () => {
            var NN;
            return null === (NN = this.liveHowl()) || void 0 === NN || NN.stop(nN), tN
          },
          fade: (NN, eN, ON) => {
            var VN;
            return null === (VN = this.liveHowl()) || void 0 === VN || VN.fade(NN, eN, ON, nN), tN
          },
          rate: NN => {
            var eN;
            return null === (eN = this.liveHowl()) || void 0 === eN || eN.rate(NN, nN), tN
          },
          stopsAtOnce: () => this._howl.playing(nN) && !this._howl._playLock,
          isAlive: () => {
            const NN = this._howl._soundById(nN);
            return !this._loadFailed && !!NN && !NN._ended
          },
          getDurationMs: () => this._howl._soundById(nN) ? 1e3 * this._howl.duration(nN) / this._howl.rate(nN) : 0,
          getVolume: () => eN * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => eN,
          setRelativeVolume: NN => {
            var ON;
            if (NN > 1) throw new Error("Volume should be <= 1");
            return eN = jN.d.get("soundOnFromAd") ? NN : 0, null === (ON = this.liveHowl()) || void 0 === ON || ON.volume(Math.min(1, eN * this._volumeMultiplier.getTotalMultipliedVal()), nN), tN
          },
          setPannerAttr: NN => {
            let {
              coneInnerAngle: eN,
              coneOuterAngle: ON = 360,
              coneOuterGain: VN,
              distanceModel: uN,
              maxDistance: KN,
              panningModel: HN,
              refDistance: FN,
              rolloffFactor: fN
            } = NN;
            return this._setPannerAttr({
              id: nN,
              coneInnerAngle: eN,
              coneOuterAngle: ON,
              coneOuterGain: VN,
              distanceModel: uN,
              maxDistance: KN,
              panningModel: HN,
              refDistance: FN,
              rolloffFactor: fN
            }), tN
          },
          setPosition: NN => {
            var eN;
            return null === (eN = this.liveHowl()) || void 0 === eN || eN.pos(NN[2], NN[1], NN[0], nN), tN
          },
          setMuffle: NN => {
            const eN = this.liveHowl();
            return eN && (0, JN.e)(eN, nN, NN), tN
          }
        };
        return tN
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, uN.c)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(NN) {
        this._volumeMultiplier.setMultiplierType("globalVolume", NN), this._howl.volume(NN)
      }
      _setPannerAttr(NN) {
        let {
          id: nN,
          coneInnerAngle: eN = 360,
          coneOuterAngle: tN = 360,
          coneOuterGain: ON = 0,
          distanceModel: VN = "inverse",
          maxDistance: uN = 1e3,
          panningModel: KN = "HRTF",
          refDistance: HN = LN.g,
          rolloffFactor: FN = 1
        } = NN;
        const fN = this.liveHowl();
        if (null === fN) return;
        fN.pannerAttr({
          coneOuterAngle: tN
        }, nN);
        const rN = {
          coneInnerAngle: eN,
          coneOuterAngle: tN,
          coneOuterGain: ON,
          distanceModel: VN,
          maxDistance: uN,
          panningModel: KN,
          refDistance: HN,
          rolloffFactor: FN
        };
        fN.pannerAttr(rN, nN)
      }
    }
    const bN = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new TN.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BN.k.subscribe("appManagerUpdated|soundVolume", (NN => {
          const nN = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const eN of nN) eN.setGlobalVolume(NN)
        }))
      }
      play(NN, nN) {
        var eN;
        let VN, uN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eN = (0, dN.g)()) || void 0 === eN ? void 0 : eN.cW,
          KN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LN.f,
          HN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LN.g,
          fN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var BN;
        (0, dN.g)() ? VN = !!Array.isArray(uN) || (0, FN.c)(uN) !== (null === (BN = (0, dN.g)()) || void 0 === BN ? void 0 : BN.cW): VN = !1;
        const jN = (0, tN.i)(NN),
          hN = this.loadSound(VN ? this.spatialSounds : this.stereoSounds, NN);
        if (!VN) {
          const NN = hN.play(fN);
          return NN.setRelativeVolume(nN), NN
        }
        const RN = (0, dN.g)(),
          XN = Array.isArray(uN) ? uN : RN.pG.EY(uN),
          YN = RN.pG.EY(RN.cW);
        if (!XN || rN().sqrDist(XN, YN) > KN * KN) return wN;
        let JN;
        if (!fN) {
          if (!this.spatialVoices.admit({
              group: iN.has(jN) ? null : (0, TN.h)(NN),
              loudness: (0, TN.g)(nN, rN().Uu(XN, YN), HN),
              startMs: performance.now(),
              getDurationMs: () => {
                var NN, nN;
                return null !== (NN = null === (nN = JN) || void 0 === nN ? void 0 : nN.getDurationMs()) && void 0 !== NN ? NN : 0
              },
              isAlive: () => {
                var NN, nN;
                return null !== (NN = null === (nN = JN) || void 0 === nN ? void 0 : nN.isAlive()) && void 0 !== NN && NN
              },
              canStop: () => {
                var NN, nN;
                return null !== (NN = null === (nN = JN) || void 0 === nN ? void 0 : nN.stopsAtOnce()) && void 0 !== NN && NN
              },
              stop: () => {
                var NN;
                null === (NN = JN) || void 0 === NN || NN.stop()
              }
            })) return wN
        }
        return JN = hN.play(fN), JN.setRelativeVolume(nN), JN.setPannerAttr({
          refDistance: HN
        }), JN.setPosition([XN[0], XN[1] + ON.d.Xh * ON.d.playerEyeToHeightRatio, XN[2]]), !fN && (0, gN.g)() && (0, gN.f)(jN, NN, XN[0] - YN[0], XN[2] - YN[2]), JN
      }
      preload(NN) {
        const nN = (0, tN.l)(NN) ? [NN] : (0, tN.u)(NN);
        if (0 === nN.length) throw new Error(`Invalid sound name ${NN} (no sound has it or starts with it)`);
        for (const eN of nN) this.loadSound(this.stereoSounds, eN)
      }
      preloadAtIdle(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XN.e;
        const eN = NN.filter((NN => !this.idlePreloads.has(NN)));
        for (const ON of eN) this.idlePreloads.add(ON);
        const tN = this.idlePreloadGeneration;
        (0, RN.c)(eN, {
          ...nN,
          HV: () => tN !== this.idlePreloadGeneration,
          fetchFile: NN => {
            this.idlePreloads.delete(NN);
            try {
              return this.preload(NN), Promise.resolve()
            } catch (nN) {
              return Promise.reject(nN)
            }
          }
        })
      }
      loadSound(NN, nN) {
        const eN = NN[nN];
        if (eN) return eN;
        const ON = this.makeSound(NN, nN);
        for (const uN of null !== (VN = (0, tN.o)(nN)) && void 0 !== VN ? VN : []) {
          var VN;
          NN[uN] || this.makeSound(NN, uN)
        }
        return ON
      }
      makeSound(NN, nN) {
        (0, XN.h)(nN);
        const eN = new ZN(nN);
        return eN.setGlobalVolume(jN.d.get("soundVolume")), NN[nN] = eN, eN
      }
      freeSoundsAfterGame() {
        (0, YN.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const NN of [this.stereoSounds, this.spatialSounds])
          for (const [nN, eN] of Object.entries(NN)) !hN.e.has((0, tN.i)(nN)) && eN.loaded() && (eN.unloadOnceIdle(), delete NN[nN])
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);