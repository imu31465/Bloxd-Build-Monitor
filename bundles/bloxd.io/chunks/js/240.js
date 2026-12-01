export const id = 240;
export const ids = [240];
export const modules = {
  38848: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      GiftOpening: () => NM
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1355),
      Qe = Pe(24),
      Fe = Pe(1729),
      ge = Pe(36198),
      Ue = Pe(5522),
      Ke = Pe(1702),
      ke = Pe(1585),
      ie = Pe(3491),
      de = Pe(3832),
      me = Pe(3448),
      Oe = Pe(1272),
      Re = Pe(4578),
      ue = Pe(1456);
    const Ze = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Se(ee) {
      let {
        wrap: Me,
        className: Pe,
        rootRef: Be,
        bodyRef: fe,
        lidRef: Ne,
        seamRef: Qe
      } = ee;
      const Fe = Ze[Me];
      return (0, ue.jsxs)("div", {
        className: Ee()("GiftBox", `GiftBoxWrap_${Me}`, Pe),
        ref: Be,
        children: [(0, ue.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, ue.jsxs)("div", {
          className: "GiftBoxBody",
          ref: fe,
          children: [(0, ue.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, ue.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Fe && (0, ue.jsx)("span", {
                className: "GiftBoxPrint",
                children: Fe
              }), "blocks" === Me && (0, ue.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, ue.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, ue.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, ue.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, ue.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, ue.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Ne,
              children: [(0, ue.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, ue.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, ue.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, ue.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, ue.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, ue.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, ue.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, ue.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Qe
          })]
        })]
      })
    }
    var re = Pe(5264),
      Ie = Pe(4443),
      De = Pe(3306);

    function be(ee, Me) {
      const [Pe] = Me.cosmeticPacks;
      return void 0 !== Pe ? (0, De.g)(Pe) : Me.superDays > 0 ? ee("paymentHistory:superRankDays", {
        count: Me.superDays
      }) : Me.hyperDays > 0 ? ee("paymentHistory:hyperRankDays", {
        count: Me.hyperDays
      }) : ee("paymentHistory:premiumCurrency", {
        count: Me.premiumCurrency
      })
    }

    function ve(ee) {
      var Me, Pe;
      const {
        t: Be
      } = (0, Ne.A)(), fe = Ie.n.find((Me => Me.id === ee.message));
      return {
        message: void 0 === fe ? null : Be(fe.key, {
          name: ee.recipientName,
          level: null !== (Me = ee.senderLevel) && void 0 !== Me ? Me : 1,
          tier: null !== (Pe = ee.tierLabel) && void 0 !== Pe ? Pe : ""
        }),
        level: null === ee.senderLevel || "levelFlex" === (null === fe || void 0 === fe ? void 0 : fe.kind) ? null : Be("giftOpening:gifterLevel", {
          level: ee.senderLevel
        })
      }
    }

    function ne(ee) {
      let {
        gift: Me,
        shown: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ne.A)(), {
        message: fe,
        level: Qe
      } = ve(Me);
      return (0, ue.jsxs)("div", {
        className: Ee()("GiftOpeningCard", {
          GiftOpeningCardShown: Pe
        }),
        children: [(0, ue.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: be(Be, Me.items)
        }), null !== fe && (0, ue.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: fe
        }), (0, ue.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [Me.senderName, null !== Qe && ` \xb7 ${Qe}`]
        })]
      })
    }

    function Ae(ee) {
      let {
        gift: Me
      } = ee;
      const {
        message: Pe,
        level: Be
      } = ve(Me);
      return (0, ue.jsxs)(ue.Fragment, {
        children: [null !== Pe && (0, ue.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${Pe}"`
        }), null !== Be && (0, ue.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: Be
        })]
      })
    }

    function ae(ee) {
      let {
        gift: Me,
        preview: Pe,
        analyticsValue: Be,
        onReplay: fe,
        onClose: Ee
      } = ee;
      const {
        t: ge
      } = (0, Ne.A)(), {
        gameState: Ue
      } = (0, Qe.o)(["gameState"]), ie = !Pe && Me.items.cosmeticPacks.length > 0 && !(0, Qe.f)(Ue);
      return (0, ue.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Pe && (0, ue.jsxs)(Ke.h, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: fe,
          children: [(0, ue.jsx)(ke.c, {
            name: "rotate-right"
          }), " ", ge("giftOpening:replay")]
        }), ie && (0, ue.jsx)(Ke.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Fe.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Be
            }), (0, De.n)(), Ee()
          },
          children: ge("general:customize")
        }), (0, ue.jsx)(Ke.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !ie,
          touchPressOn: "pointerup",
          onClick: Ee,
          children: ge(Pe ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var oe = Pe(38853);
    const we = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Je = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Xe = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function le(ee, Me) {
      return "sting" === ee ? we[Me] : Je[ee]
    }

    function Ge(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        oe.b.play(le(ee, Me), Xe[ee]).rate(Math.pow(2, 2 * Pe / 12))
      } catch (Be) {
        console.warn("[gift-opening] a sound failed to play", Be)
      }
    }
    const Ve = "cubic-bezier(0.22, 1, 0.36, 1)";
    class ye {
      constructor(ee, Me) {
        this.parts = ee, this.options = Me, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ee) {
        this.phase = ee, this.options.onPhase(ee)
      }
      at(ee, Me) {
        this.timers.push(setTimeout(Me, ee))
      }
      animate(ee, Me, Pe) {
        this.animations.push(ee.animate(Me, {
          fill: "forwards",
          ...Pe
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ee,
          reducedMotion: Me
        } = this.options, Pe = Me ? [{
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
        this.animate(this.parts.body, Pe, {
          duration: Me ? 200 : ee.arriveMs,
          fill: "none"
        }), this.at(Me ? 200 : ee.arriveMs, (() => {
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
        }), Ge("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ee,
          tier: Me,
          fx: Pe
        } = this.options;
        this.setPhase("charge");
        const Be = ee.wobbles,
          fe = ee.burstAt,
          Ee = (ee.chargeMs - 80) / Be.length,
          Ne = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / fe
          }];
        Be.forEach(((ee, Pe) => {
          const Be = 80 + Pe * Ee;
          Ne.push({
            transform: `rotate(${ee}deg) translateX(${.3*ee}px)`,
            offset: (Be + .3 * Ee) / fe
          }), Ne.push({
            transform: `rotate(${-ee}deg) translateX(${.3*-ee}px)`,
            offset: (Be + .75 * Ee) / fe
          }), this.at(Be, (() => {
            Ge("wobble", Me, Pe)
          }))
        })), Ne.push({
          transform: "rotate(0deg)",
          offset: ee.chargeMs / fe
        }), Ne.push({
          transform: "scale(1.12, 0.84)",
          offset: (ee.chargeMs + 40) / fe
        }), Ne.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Ne, {
          duration: fe
        });
        const Qe = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Be.forEach(((ee, Me) => {
          const Pe = (Me + 1) / (Be.length + .5);
          Qe.push({
            opacity: Pe,
            transform: `translate(-50%, -50%) scale(${.7+.5*Pe})`,
            offset: (80 + (Me + 1) * Ee) / fe
          })
        })), Qe.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Qe, {
          duration: fe,
          easing: "linear"
        });
        const Fe = this.parts.box.querySelector(".GiftBoxCracks");
        Fe && this.animate(Fe, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: fe,
          easing: "steps(3, end)"
        });
        const {
          x: ge,
          y: Ue
        } = this.boxCentre();
        null === Pe || void 0 === Pe || Pe.charge(ge, Ue, ee.chargeMs), this.at(fe, (() => {
          this.burst(fe)
        }))
      }
      boxCentre() {
        const ee = this.parts.box.getBoundingClientRect();
        return {
          x: ee.left + ee.width / 2,
          y: ee.top + .45 * ee.height,
          floorY: ee.bottom
        }
      }
      burst(ee) {
        const {
          timeline: Me,
          tier: Pe,
          fx: Be
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const fe = Me => Math.max(0, Me - ee),
          Ee = {
            duration: 620,
            easing: Ve
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Ee);
        for (const ge of this.parts.lid.querySelectorAll(":scope > *")) this.animate(ge, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Ee);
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
            easing: Ve
          }), Me.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Me.flashAlpha,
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
            easing: Ve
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
            easing: Ve
          }), Me.kickPx > 0) {
          const ee = Me.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ee}px, ${-ee}px)`
          }, {
            transform: `translate(${.7*-ee}px, ${.5*ee}px)`
          }, {
            transform: `translate(${.4*ee}px, ${.3*ee}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Ge("pop", Pe), Ge("sparkle", Pe, 2);
        const {
          x: Ne,
          y: Qe,
          floorY: Fe
        } = this.boxCentre();
        null === Be || void 0 === Be || Be.burst(Ne, Qe, Me.burstParticles, Fe), this.at(fe(Me.revealAt), (() => {
          this.reveal()
        })), this.at(fe(Me.cardAt), (() => {
          this.setPhase("card")
        })), this.at(fe(Me.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ee,
          tier: Me,
          fx: Pe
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
          easing: Ve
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
        }), Ge("sting", Me), null === Pe || void 0 === Pe || Pe.linger(this.boxCentre().x, ee.buttonsAt - ee.revealAt + 1500, ee.rain)
      }
      skip() {
        var ee;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ee = this.options.fx) || void 0 === ee || ee.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ee of this.animations) ee.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ee of this.timers) clearTimeout(ee);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const Le = {
      2: 500,
      3: 1200
    };
    const Ce = {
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

    function We(ee) {
      const Me = Ce[ee];
      return {
        ...Me,
        burstAt: Me.chargeMs + Me.hitStopMs
      }
    }
    const Ye = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Te(ee, Me, Pe) {
      const Be = document.createElement("canvas"),
        fe = Math.ceil(ee * Me);
      Be.width = fe, Be.height = fe;
      const Ee = Be.getContext("2d");
      return Ee && Pe(Ee, fe), {
        image: Be
      }
    }

    function xe(ee, Me) {
      return Te(16, Me, ((Me, Pe) => {
        Me.fillStyle = ee, Me.fillRect(.3 * Pe, 0, .4 * Pe, Pe)
      }))
    }

    function He(ee, Me, Pe) {
      return Te(14, Pe, ((Pe, Be) => {
        Pe.fillStyle = Me, Pe.fillRect(0, 0, Be, Be), Pe.fillStyle = ee, Pe.fillRect(0, 0, Be, .35 * Be)
      }))
    }

    function qe(ee, Me) {
      return Te(18, Me, ((Me, Pe) => {
        Me.fillStyle = ee, Me.beginPath(), Me.moveTo(Pe / 2, 0), Me.lineTo(.85 * Pe, .55 * Pe), Me.lineTo(Pe / 2, Pe), Me.lineTo(.2 * Pe, .45 * Pe), Me.closePath(), Me.fill(), Me.fillStyle = "rgba(255,255,255,0.55)", Me.beginPath(), Me.moveTo(Pe / 2, 0), Me.lineTo(.6 * Pe, .5 * Pe), Me.lineTo(.2 * Pe, .45 * Pe), Me.closePath(), Me.fill()
      }))
    }

    function ze(ee, Me) {
      return Te(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Me, ((Me, Pe) => {
        const Be = Pe / 2;
        Me.fillStyle = ee, Me.beginPath();
        for (let ee = 0; ee < 10; ee++) {
          const Pe = ee % 2 === 0 ? Be : .45 * Be,
            fe = -Math.PI / 2 + ee * Math.PI / 5;
          Me.lineTo(Be + Math.cos(fe) * Pe, Be + Math.sin(fe) * Pe)
        }
        Me.closePath(), Me.fill()
      }))
    }

    function pe(ee, Me) {
      return Te(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Me, ((Me, Pe) => {
        const Be = Me.createRadialGradient(Pe / 2, Pe / 2, 0, Pe / 2, Pe / 2, Pe / 2);
        Be.addColorStop(0, "rgba(255,255,255,1)"), Be.addColorStop(.25, ee), Be.addColorStop(1, "rgba(0,0,0,0)"), Me.fillStyle = Be, Me.fillRect(0, 0, Pe, Pe)
      }))
    }
    const ce = {
      classic: ee => [xe("#e63946", ee), xe("#ffffff", ee), xe("#ffd166", ee), xe("#2a9d8f", ee), ze("#ffd166", ee, 14)],
      blocks: ee => [He("#6abe30", "#8a5a33", ee), He("#8a5a33", "#6d4426", ee), He("#9da3a6", "#7b8083", ee), He("#7ff3f0", "#3fb7c0", ee)],
      gems: ee => [qe("#b673ff", ee), qe("#ff7ad9", ee), qe("#6fe0ff", ee), qe("#ffffff", ee)],
      stars: ee => [ze("#fff6b0", ee), ze("#ffffff", ee, 14), ze("#9fd0ff", ee, 12), pe("#9fd0ff", ee, 16)],
      legend: ee => [xe("#ffc83d", ee), xe("#ff5d8f", ee), xe("#5ab8ff", ee), xe("#7cf29a", ee), ze("#ffc83d", ee), ze("#fff4c2", ee, 14)],
      sweater: ee => [pe("#ffffff", ee, 18), pe("#dff3ff", ee, 12), ze("#ffffff", ee, 12)],
      festive: ee => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Me => function(ee, Me) {
        return Te(26, Me, ((Me, Pe) => {
          Me.font = `${Math.round(.8*Pe)}px sans-serif`, Me.textAlign = "center", Me.textBaseline = "middle", Me.fillText(ee, Pe / 2, Pe / 2 + .05 * Pe)
        }))
      }(Me, ee)))
    };
    const je = {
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

    function se(ee) {
      let [Me, Pe] = ee;
      return Me + Math.random() * (Pe - Me)
    }

    function he(ee) {
      return ee[Math.floor(Math.random() * ee.length)]
    }
    class te {
      constructor(ee, Me) {
        var Pe, Be, fe;
        this.canvas = ee, this.options = Me, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.IK = ee => {
          const Me = Math.min(ee - this.lastAt, 50);
          this.lastAt = ee, this.spawnLingering(Me), this.step(Me), this.draw();
          const Pe = ee < this.embersUntil || ee < this.rainUntil;
          this.frame = this.particles.length > 0 || Pe ? requestAnimationFrame(this.IK) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ee.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Me.phone ? 1.5 : 2), this.sprites = (Pe = Me.wrap, Be = Ye[Me.tier], fe = this.scale, {
          burst: ce[Pe](fe),
          spark: pe(Be, fe),
          rain: [ze("#ffc83d", fe, 16), xe("#ffc83d", fe), xe("#fff1b8", fe)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ee,
          clientHeight: Me
        } = this.canvas;
        this.canvas.width = Math.round(ee * this.scale), this.canvas.height = Math.round(Me * this.scale)
      }
      count(ee) {
        return Math.round(this.options.phone ? ee / 2 : ee)
      }
      add(ee) {
        this.particles.push({
          motion: "fall",
          oR: 0,
          uR: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ee.x,
          fromY: ee.y,
          toX: ee.x,
          toY: ee.y,
          floorY: 1 / 0,
          additive: !1,
          ...ee,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ee, Me, Pe) {
        for (let Be = 0; Be < this.count(18 + 8 * this.options.tier); Be++) {
          const Be = Math.random() * Math.PI * 2,
            fe = se([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ee,
            y: Me,
            fromX: ee + Math.cos(Be) * fe,
            fromY: Me + Math.sin(Be) * fe,
            size: se([.5, 1]),
            lifeMs: Pe * se([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ee, Me, Pe, Be) {
        const fe = je[this.options.wrap];
        for (let Ee = 0; Ee < this.count(Pe); Ee++) {
          const Pe = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Ee = se(fe.speed);
          this.add({
            sprite: he(this.sprites.burst),
            x: ee + 30 * (Math.random() - .5),
            y: Me,
            oR: Math.cos(Pe) * Ee,
            uR: Math.sin(Pe) * Ee,
            gravity: fe.gravity,
            drag: fe.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: fe.flutter ? se([8, 16]) : 0,
            size: se([.7, 1.15]),
            lifeMs: se(fe.lifeMs),
            floorY: fe.bounce ? Be : 1 / 0
          })
        }
        for (let Ee = 0; Ee < this.count(16 + 8 * this.options.tier); Ee++) {
          const Pe = Math.random() * Math.PI * 2,
            Be = se([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ee,
            y: Me,
            oR: Math.cos(Pe) * Be,
            uR: Math.sin(Pe) * Be,
            gravity: 200,
            drag: .05,
            size: se([.4, .9]),
            lifeMs: se([350, 700]),
            additive: !0
          })
        }
      }
      linger(ee, Me, Pe) {
        const Be = performance.now();
        this.embersX = ee, this.embersUntil = Be + Me, this.rainUntil = Pe ? Be + Math.min(Me, 1800) : 0, this.wake()
      }
      spawnLingering(ee) {
        const {
          clientWidth: Me,
          clientHeight: Pe
        } = this.canvas, Be = performance.now(), fe = (Be < this.embersUntil ? this.count(14) : 0) + (Be < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += fe * ee / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Be < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: he(this.sprites.rain),
          x: Math.random() * Me,
          y: -20,
          oR: 60 * (Math.random() - .5),
          uR: se([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: se([6, 12]),
          size: se([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Me, 420),
          y: Pe * se([.55, .8]),
          oR: 20 * (Math.random() - .5),
          uR: -se([30, 70]),
          drag: .6,
          size: se([.3, .6]),
          lifeMs: se([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ee;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ee = this.context) || void 0 === ee || ee.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.IK), this.canvas.style.visibility = "visible")
      }
      step(ee) {
        const Me = ee / 1e3;
        let Pe = 0;
        for (const Be of this.particles)
          if (Be.ageMs += ee, !(Be.ageMs >= Be.lifeMs)) {
            if ("converge" === Be.motion) {
              const ee = Be.ageMs / Be.lifeMs,
                Me = ee * ee * ee;
              Be.x = Be.fromX + (Be.toX - Be.fromX) * Me, Be.y = Be.fromY + (Be.toY - Be.fromY) * Me
            } else {
              const ee = Math.pow(1 - Be.drag, Me);
              Be.oR *= ee, Be.uR = Be.uR * ee + Be.gravity * Me, Be.x += Be.oR * Me, Be.y += Be.uR * Me, Be.y > Be.floorY && Be.uR > 0 && (Be.y = Be.floorY, Be.uR *= -.35, Be.oR *= .6, Be.floorY = 1 / 0)
            }
            Be.rotation += Be.spin * Me, Be.flutter += Be.flutterSpeed * Me, this.particles[Pe++] = Be
          } this.particles.length = Pe
      }
      draw() {
        const ee = this.context;
        if (ee) {
          ee.setTransform(1, 0, 0, 1, 0, 0), ee.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Me of this.particles) {
            const Pe = Me.ageMs / Me.lifeMs,
              Be = "converge" === Me.motion ? .35 + .65 * Pe : Math.min(1, 4 * (1 - Pe)),
              fe = Me.size,
              Ee = Math.cos(Me.rotation) * fe,
              Ne = Math.sin(Me.rotation) * fe,
              Qe = 0 === Me.flutterSpeed ? 1 : Math.cos(Me.flutter);
            ee.globalAlpha = Be, ee.globalCompositeOperation = Me.additive ? "lighter" : "source-over", ee.setTransform(Ee * Qe, Ne * Qe, -Ne, Ee, Me.x * this.scale, Me.y * this.scale);
            const {
              image: Fe
            } = Me.sprite;
            ee.drawImage(Fe, -Fe.width / 2, -Fe.height / 2)
          }
          ee.globalAlpha = 1, ee.globalCompositeOperation = "source-over"
        }
      }
    }
    var eM = Pe(3423),
      MM = Pe(1814),
      PM = Pe(1820),
      BM = Pe(3239);
    var fM = Pe(4545);
    const EM = 5e3;

    function NM(ee) {
      let {
        request: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ne.A)(), {
        userContext: fe
      } = (0, Oe.c)(), {
        gift: Ze,
        preview: De
      } = Me, {
        isTouchScreen: be
      } = (0, Qe.o)(["isTouchScreen"]), ve = function(ee) {
        var Me;
        const Pe = Ie.p.find((Me => Me.id === ee));
        return null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.id) && void 0 !== Me ? Me : "classic"
      }(Ze.wrap), we = (Je = Ze.gems) >= Le[3] ? 3 : Je >= Le[2] ? 2 : 1;
      var Je;
      const Xe = `${ve}:t${we}`,
        [Ge] = (0, Be.useState)((() => function(ee, Me) {
          const [Pe] = ee.cosmeticPacks;
          let Be = null;
          if ((0, eM.c)(ee) ? Be = "rank" : void 0 === Pe && ee.premiumCurrency > 0 && (Be = "gems"), void 0 === Pe) return {
            cosmetics: Me,
            badge: Be
          };
          const fe = (0, MM.h)(Pe),
            Ee = void 0 === fe ? void 0 : PM.e[fe];
          if (void 0 !== Ee) return {
            cosmetics: Ee.cosmetics,
            badge: Be
          };
          const Ne = {
              ...Me
            },
            Qe = new Set;
          for (const Fe of (0, BM.e)(Pe)) {
            const [ee, Me] = Fe.split("|");
            Qe.has(ee) || (Qe.add(ee), Ne[ee] = Me)
          }
          return {
            cosmetics: Ne,
            badge: Be
          }
        }(Ze.items, {
          ...fe.getPlayerCosmetics()
        }))),
        [Ve, Ce] = (0, Be.useState)("arrive"),
        [Te, xe] = (0, Be.useState)(0),
        [He, qe] = (0, Be.useState)(!1),
        [ze, pe] = (0, Be.useState)(!1),
        [ce, je] = (0, Be.useState)(!1),
        se = (0, Be.useRef)(null),
        he = (0, Be.useRef)(null),
        NM = {
          box: (0, Be.useRef)(null),
          body: (0, Be.useRef)(null),
          lid: (0, Be.useRef)(null),
          seam: (0, Be.useRef)(null),
          character: (0, Be.useRef)(null),
          ring: (0, Be.useRef)(null),
          beam: (0, Be.useRef)(null),
          flash: (0, Be.useRef)(null),
          shake: (0, Be.useRef)(null),
          canvas: (0, Be.useRef)(null)
        };
      (0, Re.f)("paused"), (0, Be.useEffect)((() => {
        const ee = setTimeout((() => {
          je(!0)
        }), EM);
        return () => {
          clearTimeout(ee)
        }
      }), []), (0, Be.useEffect)((() => {
        const ee = (0, fM.d)(),
          Pe = NM.canvas.current,
          Be = Pe && !ee ? new te(Pe, {
            wrap: ve,
            tier: we,
            phone: be
          }) : null,
          fe = () => {
            null === Be || void 0 === Be || Be.resize()
          };
        window.addEventListener("resize", fe),
          function(ee) {
            for (const Me of ["wobble", "pop", "sparkle", "sting"]) oe.b.preload(le(Me, ee))
          }(we), Ce("arrive");
        const Ee = new ye({
          box: NM.box.current,
          body: NM.body.current,
          lid: NM.lid.current,
          seam: NM.seam.current,
          character: NM.character.current,
          ring: NM.ring.current,
          beam: NM.beam.current,
          flash: NM.flash.current,
          shake: NM.shake.current
        }, {
          tier: we,
          timeline: We(we),
          reducedMotion: ee,
          fx: Be,
          onPhase: Ce,
          onOpened: () => {
            var ee;
            De || ((0, Fe.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Xe
            }), null === (ee = Me.onOpened) || void 0 === ee || ee.call(Me))
          }
        });
        return he.current = Ee, Ee.arrive(), () => {
          window.removeEventListener("resize", fe), Ee.dispose(), Be && (! function(ee) {
            if (ee.frameMs.length < 10) return;
            const Me = [...ee.frameMs].sort(((ee, Me) => ee - Me)),
              Pe = {
                frames: Me.length,
                medianFps: Math.round(1e3 / Math.max(Me[Math.floor(Me.length / 2)], 1)),
                p95FrameMs: Math.round(Me[Math.floor(.95 * Me.length)])
              };
            window.giftOpeningFrames = Pe, console.info("[gift-opening] frames", Pe)
          }(Be), Be.stop())
        }
      }), [Te]);
      const QM = () => {
          (0, re.d)(Me)
        },
        FM = () => {
          var ee;
          De || (0, Fe.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Xe}:${Ve}`
          }), null === (ee = he.current) || void 0 === ee || ee.skip()
        },
        gM = He || ze || ce,
        UM = "arrive" === Ve || "wait" === Ve || "charge" === Ve,
        KM = "charge" === Ve || "reveal" === Ve || "card" === Ve || "wait" === Ve && gM,
        kM = {
          "--gift-tier": Ye[we]
        };
      return (0, ue.jsx)(Ue.c, {
        className: "GiftOpeningScreen",
        close: "done" === Ve ? QM : KM ? FM : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, ue.jsxs)("div", {
          className: Ee()("GiftOpening", `GiftOpeningTier${we}`, `GiftOpeningPhase_${Ve}`, {
            GiftOpeningDrawn: He
          }),
          style: kM,
          ref: NM.shake,
          children: [(0, ue.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, ue.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, ue.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, ue.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: NM.beam
            }), (0, ue.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: NM.character,
              children: [(0, ue.jsx)(Be.Suspense, {
                fallback: null,
                children: (0, ue.jsx)(de.b, {
                  ref: se,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: UM ? null : ge.d.store.yaw,
                  onNoWebGl: () => {
                    pe(!0)
                  },
                  onReady: () => {
                    var ee, Me;
                    null === (ee = se.current) || void 0 === ee || ee.resetCamera(), null === (Me = se.current) || void 0 === Me || Me.setAllCosmetics(Ge.cosmetics)
                  },
                  onDrawn: () => {
                    qe(!0)
                  }
                })
              }), (ze || !UM && !He) && (0, ue.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, ue.jsx)(me.c, {
                  cosmetics: Ge.cosmetics
                })
              }), Ge.badge && (0, ue.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Ge.badge ? (0, ue.jsx)(ie.e, {}) : (0, ue.jsx)(ke.c, {
                  name: "bolt"
                })
              })]
            }), (0, ue.jsx)(Se, {
              wrap: ve,
              className: Ee()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Ve
              }),
              rootRef: NM.box,
              bodyRef: NM.body,
              lidRef: NM.lid,
              seamRef: NM.seam
            }), (0, ue.jsx)("div", {
              className: "GiftOpeningRing",
              ref: NM.ring
            })]
          }), (0, ue.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: NM.canvas
          }), (0, ue.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: NM.flash
          }), UM && (0, ue.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, ue.jsx)("div", {
              className: "SmallTextBold",
              children: Pe("giftOpening:sentYou", {
                name: Ze.senderName
              })
            }), (0, ue.jsx)(Ae, {
              gift: Ze
            })]
          }), "wait" === Ve && gM && (0, ue.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Pe("giftOpening:tapToOpen")
          }), (0, ue.jsx)(ne, {
            gift: Ze,
            shown: "card" === Ve || "done" === Ve
          }), "done" !== Ve && (0, ue.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Pe("giftOpening:tapToOpen"),
            onClick: () => {
              var ee;
              ("wait" !== Ve || gM) && (null === (ee = he.current) || void 0 === ee || ee.tap())
            }
          }), KM && (0, ue.jsxs)(Ke.k, {
            className: "GiftOpeningSkip",
            onClick: FM,
            children: [Pe("giftOpening:skip"), " ", (0, ue.jsx)(ke.c, {
              name: "arrow-right"
            })]
          }), "done" === Ve && (0, ue.jsx)(ae, {
            gift: Ze,
            preview: De,
            analyticsValue: Xe,
            onReplay: () => {
              xe(Te + 1)
            },
            onClose: QM
          })]
        })
      })
    }
  },
  36202: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      f: () => fe,
      j: () => Ke
    });
    var Be = Pe(1820);

    function fe(ee) {
      var Me;
      return {
        ...Qe.store,
        yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
      }
    }
    const Ee = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ne = {
        ...Ee,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Qe = {
        player: Ee,
        store: Ne,
        showcase: {
          ...Ne,
          target: [0, 1.9, 0]
        }
      };

    function Fe(ee, Me) {
      ee instanceof Promise ? ee.then(Me).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Me(ee)
    }
    class ge {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Me;
        this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
      }
      resize(ee, Me) {
        var Pe;
        this.size = {
          width: ee,
          height: Me
        }, null === (Pe = this.opened) || void 0 === Pe || Pe.resize(ee, Me)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ue {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Me;
        return null !== (ee = null === (Me = this.opened) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Me) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setCosmetic(ee, Me)
      }
      setNametag(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setNametag(ee)
      }
      playEmote(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.playEmote(ee)
      }
      setOrbit(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Me;
        await this.ready, await (null === (Me = this.opened) || void 0 === Me ? void 0 : Me.untilDrawn(ee))
      }
      resize() {
        for (var ee, Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        this.size = Pe, null === (ee = this.opened) || void 0 === ee || ee.resize(...Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Ke = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new ge(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ge(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ge(this.current().openMobLineup(ee))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Me) {
        return new Ue(this.current().openCharacter(ee, Me))
      }
    }
  },
  36198: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.e,
      g: () => Be.f,
      i: () => Be.j
    });
    var Be = Pe(36202);
    class fe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class Ee {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(186)]).then((() => Pe(43880))))), this.characterScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(177), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(291), Pe.e(185)]).then((() => Pe(43973)))))
      }
      openMob(ee) {
        return this.mobScene.run((Me => Me.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Me => Me.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Me => Me.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Me) {
        return this.characterScene.run((Pe => Pe.openCharacterPreview(ee, Me)))
      }
    }
    Be.j.setDefaultHost((() => new Ee))
  },
  38867: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => ge,
      i: () => Ne,
      m: () => Qe
    });
    var Be = Pe(666),
      fe = Pe(2595);

    function Ee(ee) {
      return ee === (0, fe.h)().OW ? (0, fe.h)().rW : ee
    }

    function Ne(ee, Me) {
      const Pe = Ee(Me);
      return String(Pe) === String(ee.rW) ? ee.rW : Pe
    }

    function Qe(ee) {
      return !(0, Be.M)(ee) && Ee(ee) === (0, fe.h)().rW
    }
    const Fe = "gravity";

    function ge() {
      return (0, fe.h)().physics[Fe][1]
    }
  },
  38853: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ve
    });
    var Be = Pe(38855),
      fe = Pe(219),
      Ee = Pe(6016),
      Ne = Pe(38859),
      Qe = Pe(38862),
      Fe = Pe(38921),
      ge = Pe(38867),
      Ue = Pe(359),
      Ke = Pe.n(Ue),
      ke = Pe(2595),
      ie = Pe(38919),
      de = Pe(26),
      me = Pe(24),
      Oe = Pe(38875),
      Re = Pe(38883),
      ue = Pe(38885),
      Ze = Pe(38894),
      Se = Pe(38903),
      re = Pe(38910);
    const Ie = new Set(["note"]);
    const De = {
      stop: () => De,
      fade: () => De,
      rate: () => De,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => De,
      setPannerAttr: () => De,
      setPosition: () => De
    };
    class be {
      constructor(ee) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Fe.j, this._howl = (0, Qe.countDecodesAs)(new Ee.Howl({
          src: [...(0, Be.y)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = this._howl.play(Ne.b);
        ee && this._howl.loop(!0, Me);
        let Pe = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Me);
        const Be = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Me), Be
          },
          fade: (ee, Pe, fe) => {
            var Ee;
            return null === (Ee = this.liveHowl()) || void 0 === Ee || Ee.fade(ee, Pe, fe, Me), Be
          },
          rate: ee => {
            var Pe;
            return null === (Pe = this.liveHowl()) || void 0 === Pe || Pe.rate(ee, Me), Be
          },
          stopsAtOnce: () => this._howl.playing(Me) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Me);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Me) ? 1e3 * this._howl.duration(Me) / this._howl.rate(Me) : 0,
          getVolume: () => Pe * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Pe,
          setRelativeVolume: ee => {
            var fe;
            if (ee > 1) throw new Error("Volume should be <= 1");
            return Pe = me.d.get("soundOnFromAd") ? ee : 0, null === (fe = this.liveHowl()) || void 0 === fe || fe.volume(Math.min(1, Pe * this._volumeMultiplier.getTotalMultipliedVal()), Me), Be
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: Pe,
              coneOuterAngle: fe = 360,
              coneOuterGain: Ee,
              distanceModel: Ne,
              maxDistance: Qe,
              panningModel: Fe,
              refDistance: ge,
              rolloffFactor: Ue
            } = ee;
            return this._setPannerAttr({
              id: Me,
              coneInnerAngle: Pe,
              coneOuterAngle: fe,
              coneOuterGain: Ee,
              distanceModel: Ne,
              maxDistance: Qe,
              panningModel: Fe,
              refDistance: ge,
              rolloffFactor: Ue
            }), Be
          },
          setPosition: ee => {
            var Pe;
            return null === (Pe = this.liveHowl()) || void 0 === Pe || Pe.pos(ee[2], ee[1], ee[0], Me), Be
          }
        };
        return Be
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ne.c)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Me,
          coneInnerAngle: Pe = 360,
          coneOuterAngle: Be = 360,
          coneOuterGain: fe = 0,
          distanceModel: Ee = "inverse",
          maxDistance: Ne = 1e3,
          panningModel: Qe = "HRTF",
          refDistance: Fe = ie.h,
          rolloffFactor: ge = 1
        } = ee;
        const Ue = this.liveHowl();
        if (null === Ue) return;
        Ue.pannerAttr({
          coneOuterAngle: Be
        }, Me);
        const Ke = {
          coneInnerAngle: Pe,
          coneOuterAngle: Be,
          coneOuterGain: fe,
          distanceModel: Ee,
          maxDistance: Ne,
          panningModel: Qe,
          refDistance: Fe,
          rolloffFactor: ge
        };
        Ue.pannerAttr(Ke, Me)
      }
    }
    const ve = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Oe.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, de.i.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Me = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Pe of Me) Pe.setGlobalVolume(ee)
        }))
      }
      play(ee, Me) {
        var Pe;
        let Ee, Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Pe = (0, ke.h)()) || void 0 === Pe ? void 0 : Pe.rW,
          Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ie.g,
          Fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ie.h,
          Ue = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var de;
        (0, ke.h)() ? Ee = !!Array.isArray(Ne) || (0, ge.e)(Ne) !== (null === (de = (0, ke.h)()) || void 0 === de ? void 0 : de.rW): Ee = !1;
        const me = (0, Be.i)(ee),
          Re = this.loadSound(Ee ? this.spatialSounds : this.stereoSounds, ee);
        if (!Ee) {
          const ee = Re.play(Ue);
          return ee.setRelativeVolume(Me), ee
        }
        const ue = (0, ke.h)(),
          Ze = Array.isArray(Ne) ? Ne : ue.KJ.pI(Ne),
          Se = ue.KJ.pI(ue.rW);
        if (!Ze || Ke().sqrDist(Ze, Se) > Qe * Qe) return De;
        let be;
        if (!Ue) {
          if (!this.spatialVoices.admit({
              group: Ie.has(me) ? null : (0, Oe.j)(ee),
              loudness: (0, Oe.f)(Me, Ke().KQ(Ze, Se), Fe),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Me;
                return null !== (ee = null === (Me = be) || void 0 === Me ? void 0 : Me.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Me;
                return null !== (ee = null === (Me = be) || void 0 === Me ? void 0 : Me.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Me;
                return null !== (ee = null === (Me = be) || void 0 === Me ? void 0 : Me.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = be) || void 0 === ee || ee.stop()
              }
            })) return De
        }
        return be = Re.play(Ue), be.setRelativeVolume(Me), be.setPannerAttr({
          refDistance: Fe
        }), be.setPosition([Ze[0], Ze[1] + fe.e.UR * fe.e.playerEyeToHeightRatio, Ze[2]]), !Ue && (0, re.e)() && (0, re.d)(me, ee, Ze[0] - Se[0], Ze[2] - Se[2]), be
      }
      preload(ee) {
        const Me = (0, Be.q)(ee) ? [ee] : (0, Be.C)(ee);
        if (0 === Me.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const Pe of Me) this.loadSound(this.stereoSounds, Pe)
      }
      preloadAtIdle(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ze.d;
        const Pe = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const fe of Pe) this.idlePreloads.add(fe);
        const Be = this.idlePreloadGeneration;
        (0, ue.c)(Pe, {
          ...Me,
          Le: () => Be !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Me) {
              return Promise.reject(Me)
            }
          }
        })
      }
      loadSound(ee, Me) {
        const Pe = ee[Me];
        if (Pe) return Pe;
        const fe = this.makeSound(ee, Me);
        for (const Ne of null !== (Ee = (0, Be.u)(Me)) && void 0 !== Ee ? Ee : []) {
          var Ee;
          ee[Ne] || this.makeSound(ee, Ne)
        }
        return fe
      }
      makeSound(ee, Me) {
        (0, Ze.f)(Me);
        const Pe = new be(Me);
        return Pe.setGlobalVolume(me.d.get("soundVolume")), ee[Me] = Pe, Pe
      }
      freeSoundsAfterGame() {
        (0, Se.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Me, Pe] of Object.entries(ee)) !Re.c.has((0, Be.i)(Me)) && Pe.loaded() && (Pe.unloadOnceIdle(), delete ee[Me])
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);