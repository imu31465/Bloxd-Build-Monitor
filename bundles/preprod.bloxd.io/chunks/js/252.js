export const id = 252;
export const ids = [252];
export const modules = {
  39994: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      GiftOpening: () => SJ
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1442),
      GP = RP(16),
      lP = RP(1826),
      wP = RP(37190),
      IP = RP(6166),
      gP = RP(1784),
      jP = RP(1706),
      vP = RP(3825),
      yP = RP(4400),
      zP = RP(3816),
      pP = RP(1357),
      xP = RP(5290),
      LP = RP(1536);
    const HP = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function ZP(PP) {
      let {
        wrap: JP,
        className: RP,
        rootRef: AP,
        bodyRef: fP,
        lidRef: SP,
        seamRef: GP
      } = PP;
      const lP = HP[JP];
      return (0, LP.jsxs)("div", {
        className: sP()("GiftBox", `GiftBoxWrap_${JP}`, RP),
        ref: AP,
        children: [(0, LP.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, LP.jsxs)("div", {
          className: "GiftBoxBody",
          ref: fP,
          children: [(0, LP.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, LP.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [lP && (0, LP.jsx)("span", {
                className: "GiftBoxPrint",
                children: lP
              }), "blocks" === JP && (0, LP.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, LP.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, LP.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, LP.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, LP.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, LP.jsxs)("div", {
              className: "GiftBoxLid",
              ref: SP,
              children: [(0, LP.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, LP.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, LP.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, LP.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, LP.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, LP.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, LP.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, LP.jsx)("div", {
            className: "GiftBoxSeam",
            ref: GP
          })]
        })]
      })
    }
    var nP = RP(5905),
      DP = RP(4559),
      TP = RP(3661);

    function hP(PP, JP) {
      const [RP] = JP.cosmeticPacks;
      return void 0 !== RP ? (0, TP.f)(RP) : JP.superDays > 0 ? PP("paymentHistory:superRankDays", {
        count: JP.superDays
      }) : JP.hyperDays > 0 ? PP("paymentHistory:hyperRankDays", {
        count: JP.hyperDays
      }) : void 0 !== JP.seasonPassLevel ? PP("paymentHistory:seasonPassLevel", {
        level: JP.seasonPassLevel
      }) : PP("paymentHistory:premiumCurrency", {
        count: JP.premiumCurrency
      })
    }

    function aP(PP) {
      var JP, RP;
      const {
        t: AP
      } = (0, SP.A)(), fP = (0, DP.e)(null !== (JP = PP.message) && void 0 !== JP ? JP : "");
      return null === fP ? null : AP(fP.key, {
        name: PP.recipientName,
        tier: null !== (RP = PP.tierLabel) && void 0 !== RP ? RP : ""
      })
    }

    function YP(PP) {
      let {
        gift: JP,
        shown: RP
      } = PP;
      const {
        t: AP
      } = (0, SP.A)(), fP = aP(JP);
      return (0, LP.jsxs)("div", {
        className: sP()("GiftOpeningCard", {
          GiftOpeningCardShown: RP
        }),
        children: [(0, LP.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: hP(AP, JP.items)
        }), null !== fP && (0, LP.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: fP
        }), (0, LP.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: JP.senderName
        })]
      })
    }

    function iP(PP) {
      let {
        gift: JP
      } = PP;
      const RP = aP(JP);
      return null === RP ? null : (0, LP.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${RP}"`
      })
    }

    function WP(PP) {
      let {
        gift: JP,
        preview: RP,
        analyticsValue: AP,
        onReplay: fP,
        onClose: sP
      } = PP;
      const {
        t: wP
      } = (0, SP.A)(), {
        gameState: IP
      } = (0, GP.q)(["gameState"]), vP = !RP && JP.items.cosmeticPacks.length > 0 && !(0, GP.i)(IP);
      return (0, LP.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [RP && (0, LP.jsxs)(gP.c, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: fP,
          children: [(0, LP.jsx)(jP.b, {
            name: "rotate-right"
          }), " ", wP("giftOpening:replay")]
        }), vP && (0, LP.jsx)(gP.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, lP.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: AP
            }), (0, TP.j)(), sP()
          },
          children: wP("general:customize")
        }), (0, LP.jsx)(gP.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !vP,
          touchPressOn: "pointerup",
          onClick: sP,
          children: wP(RP ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var mP = RP(4e4);
    const OP = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      rP = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      XP = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function oP(PP, JP) {
      return "sting" === PP ? OP[JP] : rP[PP]
    }

    function NP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        mP.d.play(oP(PP, JP), XP[PP]).rate(Math.pow(2, 2 * RP / 12))
      } catch (AP) {
        console.warn("[gift-opening] a sound failed to play", AP)
      }
    }
    const cP = "cubic-bezier(0.22, 1, 0.36, 1)";
    class FP {
      constructor(PP, JP) {
        this.parts = PP, this.options = JP, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(PP) {
        this.phase = PP, this.options.onPhase(PP)
      }
      at(PP, JP) {
        this.timers.push(setTimeout(JP, PP))
      }
      animate(PP, JP, RP) {
        this.animations.push(PP.animate(JP, {
          fill: "forwards",
          ...RP
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: PP,
          reducedMotion: JP
        } = this.options, RP = JP ? [{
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
        this.animate(this.parts.body, RP, {
          duration: JP ? 200 : PP.arriveMs,
          fill: "none"
        }), this.at(JP ? 200 : PP.arriveMs, (() => {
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
        }), NP("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: PP,
          tier: JP,
          fx: RP
        } = this.options;
        this.setPhase("charge");
        const AP = PP.wobbles,
          fP = PP.burstAt,
          sP = (PP.chargeMs - 80) / AP.length,
          SP = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / fP
          }];
        AP.forEach(((PP, RP) => {
          const AP = 80 + RP * sP;
          SP.push({
            transform: `rotate(${PP}deg) translateX(${.3*PP}px)`,
            offset: (AP + .3 * sP) / fP
          }), SP.push({
            transform: `rotate(${-PP}deg) translateX(${.3*-PP}px)`,
            offset: (AP + .75 * sP) / fP
          }), this.at(AP, (() => {
            NP("wobble", JP, RP)
          }))
        })), SP.push({
          transform: "rotate(0deg)",
          offset: PP.chargeMs / fP
        }), SP.push({
          transform: "scale(1.12, 0.84)",
          offset: (PP.chargeMs + 40) / fP
        }), SP.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, SP, {
          duration: fP
        });
        const GP = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        AP.forEach(((PP, JP) => {
          const RP = (JP + 1) / (AP.length + .5);
          GP.push({
            opacity: RP,
            transform: `translate(-50%, -50%) scale(${.7+.5*RP})`,
            offset: (80 + (JP + 1) * sP) / fP
          })
        })), GP.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, GP, {
          duration: fP,
          easing: "linear"
        });
        const lP = this.parts.box.querySelector(".GiftBoxCracks");
        lP && this.animate(lP, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: fP,
          easing: "steps(3, end)"
        });
        const {
          x: wP,
          y: IP
        } = this.boxCentre();
        null === RP || void 0 === RP || RP.charge(wP, IP, PP.chargeMs), this.at(fP, (() => {
          this.burst(fP)
        }))
      }
      boxCentre() {
        const PP = this.parts.box.getBoundingClientRect();
        return {
          x: PP.left + PP.width / 2,
          y: PP.top + .45 * PP.height,
          floorY: PP.bottom
        }
      }
      burst(PP) {
        const {
          timeline: JP,
          tier: RP,
          fx: AP
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const fP = JP => Math.max(0, JP - PP),
          sP = {
            duration: 620,
            easing: cP
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], sP);
        for (const wP of this.parts.lid.querySelectorAll(":scope > *")) this.animate(wP, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], sP);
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
            easing: cP
          }), JP.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: JP.flashAlpha,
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
            easing: cP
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
            easing: cP
          }), JP.kickPx > 0) {
          const PP = JP.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${PP}px, ${-PP}px)`
          }, {
            transform: `translate(${.7*-PP}px, ${.5*PP}px)`
          }, {
            transform: `translate(${.4*PP}px, ${.3*PP}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        NP("pop", RP), NP("sparkle", RP, 2);
        const {
          x: SP,
          y: GP,
          floorY: lP
        } = this.boxCentre();
        null === AP || void 0 === AP || AP.burst(SP, GP, JP.burstParticles, lP), this.at(fP(JP.revealAt), (() => {
          this.reveal()
        })), this.at(fP(JP.cardAt), (() => {
          this.setPhase("card")
        })), this.at(fP(JP.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: PP,
          tier: JP,
          fx: RP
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
          easing: cP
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
        }), NP("sting", JP), null === RP || void 0 === RP || RP.linger(this.boxCentre().x, PP.buttonsAt - PP.revealAt + 1500, PP.rain)
      }
      skip() {
        var PP;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (PP = this.options.fx) || void 0 === PP || PP.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const PP of this.animations) PP.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const PP of this.timers) clearTimeout(PP);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var kP = RP(4568);
    const qP = {
      2: 500,
      3: 1200
    };
    const eP = {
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

    function dP(PP) {
      const JP = eP[PP];
      return {
        ...JP,
        burstAt: JP.chargeMs + JP.hitStopMs
      }
    }
    const KP = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function BP(PP, JP, RP) {
      const AP = document.createElement("canvas"),
        fP = Math.ceil(PP * JP);
      AP.width = fP, AP.height = fP;
      const sP = AP.getContext("2d");
      return sP && RP(sP, fP), {
        image: AP
      }
    }

    function QP(PP, JP) {
      return BP(16, JP, ((JP, RP) => {
        JP.fillStyle = PP, JP.fillRect(.3 * RP, 0, .4 * RP, RP)
      }))
    }

    function CP(PP, JP, RP) {
      return BP(14, RP, ((RP, AP) => {
        RP.fillStyle = JP, RP.fillRect(0, 0, AP, AP), RP.fillStyle = PP, RP.fillRect(0, 0, AP, .35 * AP)
      }))
    }

    function MP(PP, JP) {
      return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JP, ((JP, RP) => {
        const AP = RP / 2;
        JP.fillStyle = PP, JP.beginPath();
        for (let PP = 0; PP < 10; PP++) {
          const RP = PP % 2 === 0 ? AP : .45 * AP,
            fP = -Math.PI / 2 + PP * Math.PI / 5;
          JP.lineTo(AP + Math.cos(fP) * RP, AP + Math.sin(fP) * RP)
        }
        JP.closePath(), JP.fill()
      }))
    }

    function UP(PP, JP) {
      return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JP, ((JP, RP) => {
        const AP = JP.createRadialGradient(RP / 2, RP / 2, 0, RP / 2, RP / 2, RP / 2);
        AP.addColorStop(0, "rgba(255,255,255,1)"), AP.addColorStop(.25, PP), AP.addColorStop(1, "rgba(0,0,0,0)"), JP.fillStyle = AP, JP.fillRect(0, 0, RP, RP)
      }))
    }
    const tP = {
      classic: PP => [QP("#e63946", PP), QP("#ffffff", PP), QP("#ffd166", PP), QP("#2a9d8f", PP), MP("#ffd166", PP, 14)],
      blocks: PP => [CP("#6abe30", "#8a5a33", PP), CP("#8a5a33", "#6d4426", PP), CP("#9da3a6", "#7b8083", PP), CP("#7ff3f0", "#3fb7c0", PP)],
      sweater: PP => [UP("#ffffff", PP, 18), UP("#dff3ff", PP, 12), MP("#ffffff", PP, 12)],
      festive: PP => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((JP => function(PP, JP) {
        return BP(26, JP, ((JP, RP) => {
          JP.font = `${Math.round(.8*RP)}px sans-serif`, JP.textAlign = "center", JP.textBaseline = "middle", JP.fillText(PP, RP / 2, RP / 2 + .05 * RP)
        }))
      }(JP, PP)))
    };
    const bP = {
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

    function VP(PP) {
      let [JP, RP] = PP;
      return JP + Math.random() * (RP - JP)
    }

    function EP(PP) {
      return PP[Math.floor(Math.random() * PP.length)]
    }
    class uP {
      constructor(PP, JP) {
        var RP, AP, fP;
        this.canvas = PP, this.options = JP, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.cg = PP => {
          const JP = Math.min(PP - this.lastAt, 50);
          this.lastAt = PP, this.spawnLingering(JP), this.step(JP), this.draw();
          const RP = PP < this.embersUntil || PP < this.rainUntil;
          this.frame = this.particles.length > 0 || RP ? requestAnimationFrame(this.cg) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = PP.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JP.phone ? 1.5 : 2), this.sprites = (RP = JP.wrap, AP = KP[JP.tier], fP = this.scale, {
          burst: tP[RP](fP),
          spark: UP(AP, fP),
          rain: [MP("#ffc83d", fP, 16), QP("#ffc83d", fP), QP("#fff1b8", fP)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: PP,
          clientHeight: JP
        } = this.canvas;
        this.canvas.width = Math.round(PP * this.scale), this.canvas.height = Math.round(JP * this.scale)
      }
      count(PP) {
        return Math.round(this.options.phone ? PP / 2 : PP)
      }
      add(PP) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: PP.x,
          fromY: PP.y,
          toX: PP.x,
          toY: PP.y,
          floorY: 1 / 0,
          additive: !1,
          ...PP,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(PP, JP, RP) {
        for (let AP = 0; AP < this.count(18 + 8 * this.options.tier); AP++) {
          const AP = Math.random() * Math.PI * 2,
            fP = VP([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: PP,
            y: JP,
            fromX: PP + Math.cos(AP) * fP,
            fromY: JP + Math.sin(AP) * fP,
            size: VP([.5, 1]),
            lifeMs: RP * VP([.55, 1]),
            additive: !0
          })
        }
      }
      burst(PP, JP, RP, AP) {
        const fP = bP[this.options.wrap];
        for (let sP = 0; sP < this.count(RP); sP++) {
          const RP = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            sP = VP(fP.speed);
          this.add({
            sprite: EP(this.sprites.burst),
            x: PP + 30 * (Math.random() - .5),
            y: JP,
            vx: Math.cos(RP) * sP,
            vy: Math.sin(RP) * sP,
            gravity: fP.gravity,
            drag: fP.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: fP.flutter ? VP([8, 16]) : 0,
            size: VP([.7, 1.15]),
            lifeMs: VP(fP.lifeMs),
            floorY: fP.bounce ? AP : 1 / 0
          })
        }
        for (let sP = 0; sP < this.count(16 + 8 * this.options.tier); sP++) {
          const RP = Math.random() * Math.PI * 2,
            AP = VP([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: PP,
            y: JP,
            vx: Math.cos(RP) * AP,
            vy: Math.sin(RP) * AP,
            gravity: 200,
            drag: .05,
            size: VP([.4, .9]),
            lifeMs: VP([350, 700]),
            additive: !0
          })
        }
      }
      linger(PP, JP, RP) {
        const AP = performance.now();
        this.embersX = PP, this.embersUntil = AP + JP, this.rainUntil = RP ? AP + Math.min(JP, 1800) : 0, this.wake()
      }
      spawnLingering(PP) {
        const {
          clientWidth: JP,
          clientHeight: RP
        } = this.canvas, AP = performance.now(), fP = (AP < this.embersUntil ? this.count(14) : 0) + (AP < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += fP * PP / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, AP < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: EP(this.sprites.rain),
          x: Math.random() * JP,
          y: -20,
          vx: 60 * (Math.random() - .5),
          vy: VP([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: VP([6, 12]),
          size: VP([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(JP, 420),
          y: RP * VP([.55, .8]),
          vx: 20 * (Math.random() - .5),
          vy: -VP([30, 70]),
          drag: .6,
          size: VP([.3, .6]),
          lifeMs: VP([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var PP;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (PP = this.context) || void 0 === PP || PP.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.cg), this.canvas.style.visibility = "visible")
      }
      step(PP) {
        const JP = PP / 1e3;
        let RP = 0;
        for (const AP of this.particles)
          if (AP.ageMs += PP, !(AP.ageMs >= AP.lifeMs)) {
            if ("converge" === AP.motion) {
              const PP = AP.ageMs / AP.lifeMs,
                JP = PP * PP * PP;
              AP.x = AP.fromX + (AP.toX - AP.fromX) * JP, AP.y = AP.fromY + (AP.toY - AP.fromY) * JP
            } else {
              const PP = Math.pow(1 - AP.drag, JP);
              AP.vx *= PP, AP.vy = AP.vy * PP + AP.gravity * JP, AP.x += AP.vx * JP, AP.y += AP.vy * JP, AP.y > AP.floorY && AP.vy > 0 && (AP.y = AP.floorY, AP.vy *= -.35, AP.vx *= .6, AP.floorY = 1 / 0)
            }
            AP.rotation += AP.spin * JP, AP.flutter += AP.flutterSpeed * JP, this.particles[RP++] = AP
          } this.particles.length = RP
      }
      draw() {
        const PP = this.context;
        if (PP) {
          PP.setTransform(1, 0, 0, 1, 0, 0), PP.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const JP of this.particles) {
            const RP = JP.ageMs / JP.lifeMs,
              AP = "converge" === JP.motion ? .35 + .65 * RP : Math.min(1, 4 * (1 - RP)),
              fP = JP.size,
              sP = Math.cos(JP.rotation) * fP,
              SP = Math.sin(JP.rotation) * fP,
              GP = 0 === JP.flutterSpeed ? 1 : Math.cos(JP.flutter);
            PP.globalAlpha = AP, PP.globalCompositeOperation = JP.additive ? "lighter" : "source-over", PP.setTransform(sP * GP, SP * GP, -SP, sP, JP.x * this.scale, JP.y * this.scale);
            const {
              image: lP
            } = JP.sprite;
            PP.drawImage(lP, -lP.width / 2, -lP.height / 2)
          }
          PP.globalAlpha = 1, PP.globalCompositeOperation = "source-over"
        }
      }
    }
    var PJ = RP(3787),
      JJ = RP(1909),
      RJ = RP(1918),
      AJ = RP(2942);
    var fJ = RP(4500);
    const sJ = 5e3;

    function SJ(PP) {
      let {
        request: JP
      } = PP;
      const {
        t: RP
      } = (0, SP.A)(), {
        userContext: fP
      } = (0, pP.e)(), {
        gift: HP,
        preview: DP
      } = JP, {
        isTouchScreen: TP
      } = (0, GP.q)(["isTouchScreen"]), hP = function(PP) {
        var JP;
        const RP = kP.j.find((JP => JP.id === PP));
        return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.id) && void 0 !== JP ? JP : "classic"
      }(HP.wrap), aP = (OP = HP.gems) >= qP[3] ? 3 : OP >= qP[2] ? 2 : 1;
      var OP;
      const rP = `${hP}:t${aP}`,
        [XP] = (0, AP.useState)((() => function(PP, JP) {
          const [RP] = PP.cosmeticPacks;
          let AP = null;
          if ((0, PJ.h)(PP) ? AP = "rank" : void 0 === RP && PP.premiumCurrency > 0 && (AP = "gems"), void 0 === RP) return {
            cosmetics: JP,
            badge: AP
          };
          const fP = (0, JJ.i)(RP),
            sP = void 0 === fP ? void 0 : RJ.c[fP];
          if (void 0 !== sP) return {
            cosmetics: sP.cosmetics,
            badge: AP
          };
          const SP = {
              ...JP
            },
            GP = new Set;
          for (const lP of (0, AJ.h)(RP)) {
            const [PP, JP] = lP.split("|");
            GP.has(PP) || (GP.add(PP), SP[PP] = JP)
          }
          return {
            cosmetics: SP,
            badge: AP
          }
        }(HP.items, {
          ...fP.getPlayerCosmetics()
        }))),
        [NP, cP] = (0, AP.useState)("arrive"),
        [eP, BP] = (0, AP.useState)(0),
        [QP, CP] = (0, AP.useState)(!1),
        [MP, UP] = (0, AP.useState)(!1),
        [tP, bP] = (0, AP.useState)(!1),
        VP = (0, AP.useRef)(null),
        EP = (0, AP.useRef)(null),
        SJ = {
          box: (0, AP.useRef)(null),
          body: (0, AP.useRef)(null),
          lid: (0, AP.useRef)(null),
          seam: (0, AP.useRef)(null),
          character: (0, AP.useRef)(null),
          ring: (0, AP.useRef)(null),
          beam: (0, AP.useRef)(null),
          flash: (0, AP.useRef)(null),
          shake: (0, AP.useRef)(null),
          canvas: (0, AP.useRef)(null)
        };
      (0, xP.f)("paused"), (0, AP.useEffect)((() => {
        const PP = setTimeout((() => {
          bP(!0)
        }), sJ);
        return () => {
          clearTimeout(PP)
        }
      }), []), (0, AP.useEffect)((() => {
        const PP = (0, fJ.b)(),
          RP = SJ.canvas.current,
          AP = RP && !PP ? new uP(RP, {
            wrap: hP,
            tier: aP,
            phone: TP
          }) : null,
          fP = () => {
            null === AP || void 0 === AP || AP.resize()
          };
        window.addEventListener("resize", fP),
          function(PP) {
            for (const JP of ["wobble", "pop", "sparkle", "sting"]) mP.d.preload(oP(JP, PP))
          }(aP), cP("arrive");
        const sP = new FP({
          box: SJ.box.current,
          body: SJ.body.current,
          lid: SJ.lid.current,
          seam: SJ.seam.current,
          character: SJ.character.current,
          ring: SJ.ring.current,
          beam: SJ.beam.current,
          flash: SJ.flash.current,
          shake: SJ.shake.current
        }, {
          tier: aP,
          timeline: dP(aP),
          reducedMotion: PP,
          fx: AP,
          onPhase: cP,
          onOpened: () => {
            var PP;
            DP || ((0, lP.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: rP
            }), null === (PP = JP.onOpened) || void 0 === PP || PP.call(JP))
          }
        });
        return EP.current = sP, sP.arrive(), () => {
          window.removeEventListener("resize", fP), sP.dispose(), AP && (! function(PP) {
            if (PP.frameMs.length < 10) return;
            const JP = [...PP.frameMs].sort(((PP, JP) => PP - JP)),
              RP = {
                frames: JP.length,
                medianFps: Math.round(1e3 / Math.max(JP[Math.floor(JP.length / 2)], 1)),
                p95FrameMs: Math.round(JP[Math.floor(.95 * JP.length)])
              };
            window.giftOpeningFrames = RP, console.info("[gift-opening] frames", RP)
          }(AP), AP.stop())
        }
      }), [eP]);
      const GJ = () => {
          (0, nP.e)(JP)
        },
        lJ = () => {
          var PP;
          DP || (0, lP.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${rP}:${NP}`
          }), null === (PP = EP.current) || void 0 === PP || PP.skip()
        },
        wJ = QP || MP || tP,
        IJ = "arrive" === NP || "wait" === NP || "charge" === NP,
        gJ = "charge" === NP || "reveal" === NP || "card" === NP || "wait" === NP && wJ,
        jJ = {
          "--gift-tier": KP[aP]
        };
      return (0, LP.jsx)(IP.e, {
        className: "GiftOpeningScreen",
        close: "done" === NP ? GJ : gJ ? lJ : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, LP.jsxs)("div", {
          className: sP()("GiftOpening", `GiftOpeningTier${aP}`, `GiftOpeningPhase_${NP}`, {
            GiftOpeningDrawn: QP
          }),
          style: jJ,
          ref: SJ.shake,
          children: [(0, LP.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, LP.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, LP.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, LP.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: SJ.beam
            }), (0, LP.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: SJ.character,
              children: [(0, LP.jsx)(AP.Suspense, {
                fallback: null,
                children: (0, LP.jsx)(yP.d, {
                  ref: VP,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: IJ ? null : wP.d.store.yaw,
                  onNoWebGl: () => {
                    UP(!0)
                  },
                  onReady: () => {
                    var PP, JP;
                    null === (PP = VP.current) || void 0 === PP || PP.resetCamera(), null === (JP = VP.current) || void 0 === JP || JP.setAllCosmetics(XP.cosmetics)
                  },
                  onDrawn: () => {
                    CP(!0)
                  }
                })
              }), (MP || !IJ && !QP) && (0, LP.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, LP.jsx)(zP.b, {
                  cosmetics: XP.cosmetics
                })
              }), XP.badge && (0, LP.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === XP.badge ? (0, LP.jsx)(vP.g, {}) : (0, LP.jsx)(jP.b, {
                  name: "bolt"
                })
              })]
            }), (0, LP.jsx)(ZP, {
              wrap: hP,
              className: sP()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === NP
              }),
              rootRef: SJ.box,
              bodyRef: SJ.body,
              lidRef: SJ.lid,
              seamRef: SJ.seam
            }), (0, LP.jsx)("div", {
              className: "GiftOpeningRing",
              ref: SJ.ring
            })]
          }), (0, LP.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: SJ.canvas
          }), (0, LP.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: SJ.flash
          }), IJ && (0, LP.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, LP.jsx)("div", {
              className: "SmallTextBold",
              children: RP("giftOpening:sentYou", {
                name: HP.senderName
              })
            }), (0, LP.jsx)(iP, {
              gift: HP
            })]
          }), "wait" === NP && wJ && (0, LP.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: RP("giftOpening:tapToOpen")
          }), (0, LP.jsx)(YP, {
            gift: HP,
            shown: "card" === NP || "done" === NP
          }), "done" !== NP && (0, LP.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": RP("giftOpening:tapToOpen"),
            onClick: () => {
              var PP;
              ("wait" !== NP || wJ) && (null === (PP = EP.current) || void 0 === PP || PP.tap())
            }
          }), gJ && (0, LP.jsxs)(gP.f, {
            className: "GiftOpeningSkip",
            onClick: lJ,
            children: [RP("giftOpening:skip"), " ", (0, LP.jsx)(jP.b, {
              name: "arrow-right"
            })]
          }), "done" === NP && (0, LP.jsx)(WP, {
            gift: HP,
            preview: DP,
            analyticsValue: rP,
            onReplay: () => {
              BP(eP + 1)
            },
            onClose: GJ
          })]
        })
      })
    }
  },
  37190: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    const AP = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      fP = {
        ...AP,
        radius: 33,
        target: [0, 3.9, 0]
      },
      sP = {
        player: AP,
        store: fP,
        showcase: {
          ...fP,
          target: [0, 1.9, 0]
        }
      }
  },
  40022: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => wP,
      e: () => SP,
      i: () => GP
    });
    var AP = RP(766),
      fP = RP(3016);

    function sP(PP) {
      return PP === (0, fP.h)().uC ? (0, fP.h)().gM : PP
    }

    function SP(PP, JP) {
      const RP = sP(JP);
      return String(RP) === String(PP.gM) ? PP.gM : RP
    }

    function GP(PP) {
      return !(0, AP.J)(PP) && sP(PP) === (0, fP.h)().gM
    }
    const lP = "gravity";

    function wP() {
      return (0, fP.h)().physics[lP][1]
    }
  },
  4e4: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => YP
    });
    var AP = RP(40004),
      fP = RP(898),
      sP = RP(6921),
      SP = RP(40009),
      GP = RP(40015),
      lP = RP(40080),
      wP = RP(40022),
      IP = RP(467),
      gP = RP.n(IP),
      jP = RP(3016),
      vP = RP(40074),
      yP = RP(23),
      zP = RP(16),
      pP = RP(40027),
      xP = RP(40031),
      LP = RP(40039),
      HP = RP(40044),
      ZP = RP(40053),
      nP = RP(40057),
      DP = RP(40065);
    const TP = new Set(["note"]);
    const hP = {
      stop: () => hP,
      fade: () => hP,
      rate: () => hP,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => hP,
      setPannerAttr: () => hP,
      setPosition: () => hP,
      setMuffle: () => hP
    };
    class aP {
      constructor(PP) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new lP.i, this._howl = (0, GP.countDecodesAs)(new sP.Howl({
          src: [...(0, AP.w)(PP).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = this._howl.play(SP.c);
        PP && this._howl.loop(!0, JP);
        let RP = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), JP);
        const AP = {
          stop: () => {
            var PP;
            return null === (PP = this.liveHowl()) || void 0 === PP || PP.stop(JP), AP
          },
          fade: (PP, RP, fP) => {
            var sP;
            return null === (sP = this.liveHowl()) || void 0 === sP || sP.fade(PP, RP, fP, JP), AP
          },
          rate: PP => {
            var RP;
            return null === (RP = this.liveHowl()) || void 0 === RP || RP.rate(PP, JP), AP
          },
          stopsAtOnce: () => this._howl.playing(JP) && !this._howl._playLock,
          isAlive: () => {
            const PP = this._howl._soundById(JP);
            return !this._loadFailed && !!PP && !PP._ended
          },
          getDurationMs: () => this._howl._soundById(JP) ? 1e3 * this._howl.duration(JP) / this._howl.rate(JP) : 0,
          getVolume: () => RP * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => RP,
          setRelativeVolume: PP => {
            var fP;
            if (PP > 1) throw new Error("Volume should be <= 1");
            return RP = zP.e.get("soundOnFromAd") ? PP : 0, null === (fP = this.liveHowl()) || void 0 === fP || fP.volume(Math.min(1, RP * this._volumeMultiplier.getTotalMultipliedVal()), JP), AP
          },
          setPannerAttr: PP => {
            let {
              coneInnerAngle: RP,
              coneOuterAngle: fP = 360,
              coneOuterGain: sP,
              distanceModel: SP,
              maxDistance: GP,
              panningModel: lP,
              refDistance: wP,
              rolloffFactor: IP
            } = PP;
            return this._setPannerAttr({
              id: JP,
              coneInnerAngle: RP,
              coneOuterAngle: fP,
              coneOuterGain: sP,
              distanceModel: SP,
              maxDistance: GP,
              panningModel: lP,
              refDistance: wP,
              rolloffFactor: IP
            }), AP
          },
          setPosition: PP => {
            var RP;
            return null === (RP = this.liveHowl()) || void 0 === RP || RP.pos(PP[2], PP[1], PP[0], JP), AP
          },
          setMuffle: PP => {
            const RP = this.liveHowl();
            return RP && (0, DP.c)(RP, JP, PP), AP
          }
        };
        return AP
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, SP.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(PP) {
        this._volumeMultiplier.setMultiplierType("globalVolume", PP), this._howl.volume(PP)
      }
      _setPannerAttr(PP) {
        let {
          id: JP,
          coneInnerAngle: RP = 360,
          coneOuterAngle: AP = 360,
          coneOuterGain: fP = 0,
          distanceModel: sP = "inverse",
          maxDistance: SP = 1e3,
          panningModel: GP = "HRTF",
          refDistance: lP = vP.f,
          rolloffFactor: wP = 1
        } = PP;
        const IP = this.liveHowl();
        if (null === IP) return;
        IP.pannerAttr({
          coneOuterAngle: AP
        }, JP);
        const gP = {
          coneInnerAngle: RP,
          coneOuterAngle: AP,
          coneOuterGain: fP,
          distanceModel: sP,
          maxDistance: SP,
          panningModel: GP,
          refDistance: lP,
          rolloffFactor: wP
        };
        IP.pannerAttr(gP, JP)
      }
    }
    const YP = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new pP.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yP.m.subscribe("appManagerUpdated|soundVolume", (PP => {
          const JP = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const RP of JP) RP.setGlobalVolume(PP)
        }))
      }
      play(PP, JP) {
        var RP;
        let sP, SP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (RP = (0, jP.h)()) || void 0 === RP ? void 0 : RP.gM,
          GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vP.c,
          lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : vP.f,
          IP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var yP;
        (0, jP.h)() ? sP = !!Array.isArray(SP) || (0, wP.b)(SP) !== (null === (yP = (0, jP.h)()) || void 0 === yP ? void 0 : yP.gM): sP = !1;
        const zP = (0, AP.n)(PP),
          xP = this.loadSound(sP ? this.spatialSounds : this.stereoSounds, PP);
        if (!sP) {
          const PP = xP.play(IP);
          return PP.setRelativeVolume(JP), PP
        }
        const LP = (0, jP.h)(),
          HP = Array.isArray(SP) ? SP : LP.pY.YH(SP),
          ZP = LP.pY.YH(LP.gM);
        if (!HP || gP().sqrDist(HP, ZP) > GP * GP) return hP;
        let DP;
        if (!IP) {
          if (!this.spatialVoices.admit({
              group: TP.has(zP) ? null : (0, pP.k)(PP),
              loudness: (0, pP.g)(JP, gP().qS(HP, ZP), lP),
              startMs: performance.now(),
              getDurationMs: () => {
                var PP, JP;
                return null !== (PP = null === (JP = DP) || void 0 === JP ? void 0 : JP.getDurationMs()) && void 0 !== PP ? PP : 0
              },
              isAlive: () => {
                var PP, JP;
                return null !== (PP = null === (JP = DP) || void 0 === JP ? void 0 : JP.isAlive()) && void 0 !== PP && PP
              },
              canStop: () => {
                var PP, JP;
                return null !== (PP = null === (JP = DP) || void 0 === JP ? void 0 : JP.stopsAtOnce()) && void 0 !== PP && PP
              },
              stop: () => {
                var PP;
                null === (PP = DP) || void 0 === PP || PP.stop()
              }
            })) return hP
        }
        return DP = xP.play(IP), DP.setRelativeVolume(JP), DP.setPannerAttr({
          refDistance: lP
        }), DP.setPosition([HP[0], HP[1] + fP.d.nx * fP.d.playerEyeToHeightRatio, HP[2]]), !IP && (0, nP.g)() && (0, nP.e)(zP, PP, HP[0] - ZP[0], HP[2] - ZP[2]), DP
      }
      preload(PP) {
        const JP = (0, AP.q)(PP) ? [PP] : (0, AP.y)(PP);
        if (0 === JP.length) throw new Error(`Invalid sound name ${PP} (no sound has it or starts with it)`);
        for (const RP of JP) this.loadSound(this.stereoSounds, RP)
      }
      preloadAtIdle(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP.b;
        const RP = PP.filter((PP => !this.idlePreloads.has(PP)));
        for (const fP of RP) this.idlePreloads.add(fP);
        const AP = this.idlePreloadGeneration;
        (0, LP.d)(RP, {
          ...JP,
          NR: () => AP !== this.idlePreloadGeneration,
          fetchFile: PP => {
            this.idlePreloads.delete(PP);
            try {
              return this.preload(PP), Promise.resolve()
            } catch (JP) {
              return Promise.reject(JP)
            }
          }
        })
      }
      loadSound(PP, JP) {
        const RP = PP[JP];
        if (RP) return RP;
        const fP = this.makeSound(PP, JP);
        for (const SP of null !== (sP = (0, AP.t)(JP)) && void 0 !== sP ? sP : []) {
          var sP;
          PP[SP] || this.makeSound(PP, SP)
        }
        return fP
      }
      makeSound(PP, JP) {
        (0, HP.c)(JP);
        const RP = new aP(JP);
        return RP.setGlobalVolume(zP.e.get("soundVolume")), PP[JP] = RP, RP
      }
      freeSoundsAfterGame() {
        (0, ZP.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const PP of [this.stereoSounds, this.spatialSounds])
          for (const [JP, RP] of Object.entries(PP)) !xP.b.has((0, AP.n)(JP)) && RP.loaded() && (RP.unloadOnceIdle(), delete PP[JP])
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);