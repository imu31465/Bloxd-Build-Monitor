export const id = 279;
export const ids = [278, 279];
export const modules = {
  41666: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      GiftOpening: () => YP
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(23),
      le = Ne(1993),
      se = Ne(4885),
      Qe = Ne(7031),
      xe = Ne(1974),
      Re = Ne(1874),
      Le = Ne(4217),
      me = Ne(4875),
      he = Ne(4205),
      ue = Ne(1458),
      He = Ne(6147),
      Xe = Ne(1411);
    const de = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Ve(ee) {
      let {
        wrap: Pe,
        className: Ne,
        rootRef: Me,
        bodyRef: qe,
        lidRef: Ye,
        seamRef: te
      } = ee;
      const le = de[Pe];
      return (0, Xe.jsxs)("div", {
        className: ye()("GiftBox", `GiftBoxWrap_${Pe}`, Ne),
        ref: Me,
        children: [(0, Xe.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Xe.jsxs)("div", {
          className: "GiftBoxBody",
          ref: qe,
          children: [(0, Xe.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Xe.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [le && (0, Xe.jsx)("span", {
                className: "GiftBoxPrint",
                children: le
              }), "blocks" === Pe && (0, Xe.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Xe.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Xe.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Xe.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Xe.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Xe.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Ye,
              children: [(0, Xe.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Xe.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Xe.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Xe.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Xe.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Xe.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Xe.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Xe.jsx)("div", {
            className: "GiftBoxSeam",
            ref: te
          })]
        })]
      })
    }
    var Fe = Ne(6814),
      Se = Ne(5072),
      Ze = Ne(4036);

    function je(ee, Pe) {
      const [Ne] = Pe.cosmeticPacks;
      return void 0 !== Ne ? (0, Ze.j)(Ne) : Pe.superDays > 0 ? ee("paymentHistory:superRankDays", {
        count: Pe.superDays
      }) : Pe.hyperDays > 0 ? ee("paymentHistory:hyperRankDays", {
        count: Pe.hyperDays
      }) : void 0 !== Pe.seasonPassLevel ? ee("paymentHistory:seasonPassLevel", {
        level: Pe.seasonPassLevel
      }) : ee("paymentHistory:premiumCurrency", {
        count: Pe.premiumCurrency
      })
    }

    function Ke(ee) {
      var Pe, Ne;
      const {
        t: Me
      } = (0, Ye.D)(), qe = (0, Se.i)(null !== (Pe = ee.message) && void 0 !== Pe ? Pe : "");
      return null === qe ? null : Me(qe.key, {
        name: ee.recipientName,
        tier: null !== (Ne = ee.tierLabel) && void 0 !== Ne ? Ne : ""
      })
    }

    function ze(ee) {
      let {
        gift: Pe,
        shown: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ye.D)(), qe = Ke(Pe);
      return (0, Xe.jsxs)("div", {
        className: ye()("GiftOpeningCard", {
          GiftOpeningCardShown: Ne
        }),
        children: [(0, Xe.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: je(Me, Pe.items)
        }), null !== qe && (0, Xe.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: qe
        }), (0, Xe.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Pe.senderName
        })]
      })
    }

    function We(ee) {
      let {
        gift: Pe
      } = ee;
      const Ne = Ke(Pe);
      return null === Ne ? null : (0, Xe.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Ne}"`
      })
    }

    function ke(ee) {
      let {
        gift: Pe,
        preview: Ne,
        analyticsValue: Me,
        onReplay: qe,
        onClose: ye
      } = ee;
      const {
        t: se
      } = (0, Ye.D)(), {
        gameState: Qe
      } = (0, te.m)(["gameState"]), Le = !Ne && Pe.items.cosmeticPacks.length > 0 && !(0, te.h)(Qe);
      return (0, Xe.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Ne && (0, Xe.jsxs)(xe.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: qe,
          children: [(0, Xe.jsx)(Re.b, {
            name: "rotate-right"
          }), " ", se("giftOpening:replay")]
        }), Le && (0, Xe.jsx)(xe.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, le.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Me
            }), (0, Ze.o)(), ye()
          },
          children: se("general:customize")
        }), (0, Xe.jsx)(xe.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Le,
          touchPressOn: "pointerup",
          onClick: ye,
          children: se(Ne ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var De = Ne(38478);
    const Je = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      ve = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      pe = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Ae(ee, Pe) {
      return "sting" === ee ? Je[Pe] : ve[ee]
    }

    function ne(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        De.soundManager.play(Ae(ee, Pe), pe[ee]).rate(Math.pow(2, 2 * Ne / 12))
      } catch (Me) {
        console.warn("[gift-opening] a sound failed to play", Me)
      }
    }
    const Ue = "cubic-bezier(0.22, 1, 0.36, 1)";
    class we {
      constructor(ee, Pe) {
        this.parts = ee, this.options = Pe, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ee) {
        this.phase = ee, this.options.onPhase(ee)
      }
      at(ee, Pe) {
        this.timers.push(setTimeout(Pe, ee))
      }
      animate(ee, Pe, Ne) {
        this.animations.push(ee.animate(Pe, {
          fill: "forwards",
          ...Ne
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ee,
          reducedMotion: Pe
        } = this.options, Ne = Pe ? [{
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
        this.animate(this.parts.body, Ne, {
          duration: Pe ? 200 : ee.arriveMs,
          fill: "none"
        }), this.at(Pe ? 200 : ee.arriveMs, (() => {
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
        }), ne("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ee,
          tier: Pe,
          fx: Ne
        } = this.options;
        this.setPhase("charge");
        const Me = ee.wobbles,
          qe = ee.burstAt,
          ye = (ee.chargeMs - 80) / Me.length,
          Ye = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / qe
          }];
        Me.forEach(((ee, Ne) => {
          const Me = 80 + Ne * ye;
          Ye.push({
            transform: `rotate(${ee}deg) translateX(${.3*ee}px)`,
            offset: (Me + .3 * ye) / qe
          }), Ye.push({
            transform: `rotate(${-ee}deg) translateX(${.3*-ee}px)`,
            offset: (Me + .75 * ye) / qe
          }), this.at(Me, (() => {
            ne("wobble", Pe, Ne)
          }))
        })), Ye.push({
          transform: "rotate(0deg)",
          offset: ee.chargeMs / qe
        }), Ye.push({
          transform: "scale(1.12, 0.84)",
          offset: (ee.chargeMs + 40) / qe
        }), Ye.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Ye, {
          duration: qe
        });
        const te = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Me.forEach(((ee, Pe) => {
          const Ne = (Pe + 1) / (Me.length + .5);
          te.push({
            opacity: Ne,
            transform: `translate(-50%, -50%) scale(${.7+.5*Ne})`,
            offset: (80 + (Pe + 1) * ye) / qe
          })
        })), te.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, te, {
          duration: qe,
          easing: "linear"
        });
        const le = this.parts.box.querySelector(".GiftBoxCracks");
        le && this.animate(le, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: qe,
          easing: "steps(3, end)"
        });
        const {
          x: se,
          y: Qe
        } = this.boxCentre();
        null === Ne || void 0 === Ne || Ne.charge(se, Qe, ee.chargeMs), this.at(qe, (() => {
          this.burst(qe)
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
          timeline: Pe,
          tier: Ne,
          fx: Me
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const qe = Pe => Math.max(0, Pe - ee),
          ye = {
            duration: 620,
            easing: Ue
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], ye);
        for (const se of this.parts.lid.querySelectorAll(":scope > *")) this.animate(se, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], ye);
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
            easing: Ue
          }), Pe.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Pe.flashAlpha,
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
            easing: Ue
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
            easing: Ue
          }), Pe.kickPx > 0) {
          const ee = Pe.kickPx;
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
        ne("pop", Ne), ne("sparkle", Ne, 2);
        const {
          x: Ye,
          y: te,
          floorY: le
        } = this.boxCentre();
        null === Me || void 0 === Me || Me.burst(Ye, te, Pe.burstParticles, le), this.at(qe(Pe.revealAt), (() => {
          this.reveal()
        })), this.at(qe(Pe.cardAt), (() => {
          this.setPhase("card")
        })), this.at(qe(Pe.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ee,
          tier: Pe,
          fx: Ne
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
          easing: Ue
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
        }), ne("sting", Pe), null === Ne || void 0 === Ne || Ne.linger(this.boxCentre().x, ee.buttonsAt - ee.revealAt + 1500, ee.rain)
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
    var Ee = Ne(5079);
    const Te = {
      2: 500,
      3: 1200
    };
    const oe = {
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

    function ge(ee) {
      const Pe = oe[ee];
      return {
        ...Pe,
        burstAt: Pe.chargeMs + Pe.hitStopMs
      }
    }
    const Ge = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function re(ee, Pe, Ne) {
      const Me = document.createElement("canvas"),
        qe = Math.ceil(ee * Pe);
      Me.width = qe, Me.height = qe;
      const ye = Me.getContext("2d");
      return ye && Ne(ye, qe), {
        image: Me
      }
    }

    function Be(ee, Pe) {
      return re(16, Pe, ((Pe, Ne) => {
        Pe.fillStyle = ee, Pe.fillRect(.3 * Ne, 0, .4 * Ne, Ne)
      }))
    }

    function Ce(ee, Pe, Ne) {
      return re(14, Ne, ((Ne, Me) => {
        Ne.fillStyle = Pe, Ne.fillRect(0, 0, Me, Me), Ne.fillStyle = ee, Ne.fillRect(0, 0, Me, .35 * Me)
      }))
    }

    function fe(ee, Pe) {
      return re(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Pe, ((Pe, Ne) => {
        const Me = Ne / 2;
        Pe.fillStyle = ee, Pe.beginPath();
        for (let ee = 0; ee < 10; ee++) {
          const Ne = ee % 2 === 0 ? Me : .45 * Me,
            qe = -Math.PI / 2 + ee * Math.PI / 5;
          Pe.lineTo(Me + Math.cos(qe) * Ne, Me + Math.sin(qe) * Ne)
        }
        Pe.closePath(), Pe.fill()
      }))
    }

    function Ie(ee, Pe) {
      return re(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Pe, ((Pe, Ne) => {
        const Me = Pe.createRadialGradient(Ne / 2, Ne / 2, 0, Ne / 2, Ne / 2, Ne / 2);
        Me.addColorStop(0, "rgba(255,255,255,1)"), Me.addColorStop(.25, ee), Me.addColorStop(1, "rgba(0,0,0,0)"), Pe.fillStyle = Me, Pe.fillRect(0, 0, Ne, Ne)
      }))
    }
    const ie = {
      classic: ee => [Be("#e63946", ee), Be("#ffffff", ee), Be("#ffd166", ee), Be("#2a9d8f", ee), fe("#ffd166", ee, 14)],
      blocks: ee => [Ce("#6abe30", "#8a5a33", ee), Ce("#8a5a33", "#6d4426", ee), Ce("#9da3a6", "#7b8083", ee), Ce("#7ff3f0", "#3fb7c0", ee)],
      sweater: ee => [Ie("#ffffff", ee, 18), Ie("#dff3ff", ee, 12), fe("#ffffff", ee, 12)],
      festive: ee => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Pe => function(ee, Pe) {
        return re(26, Pe, ((Pe, Ne) => {
          Pe.font = `${Math.round(.8*Ne)}px sans-serif`, Pe.textAlign = "center", Pe.textBaseline = "middle", Pe.fillText(ee, Ne / 2, Ne / 2 + .05 * Ne)
        }))
      }(Pe, ee)))
    };
    const Oe = {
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

    function ce(ee) {
      let [Pe, Ne] = ee;
      return Pe + Math.random() * (Ne - Pe)
    }

    function ae(ee) {
      return ee[Math.floor(Math.random() * ee.length)]
    }
    class be {
      constructor(ee, Pe) {
        var Ne, Me, qe;
        this.canvas = ee, this.options = Pe, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.tR = ee => {
          const Pe = Math.min(ee - this.lastAt, 50);
          this.lastAt = ee, this.spawnLingering(Pe), this.step(Pe), this.draw();
          const Ne = ee < this.embersUntil || ee < this.rainUntil;
          this.frame = this.particles.length > 0 || Ne ? requestAnimationFrame(this.tR) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ee.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Pe.phone ? 1.5 : 2), this.sprites = (Ne = Pe.wrap, Me = Ge[Pe.tier], qe = this.scale, {
          burst: ie[Ne](qe),
          spark: Ie(Me, qe),
          rain: [fe("#ffc83d", qe, 16), Be("#ffc83d", qe), Be("#fff1b8", qe)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ee,
          clientHeight: Pe
        } = this.canvas;
        this.canvas.width = Math.round(ee * this.scale), this.canvas.height = Math.round(Pe * this.scale)
      }
      count(ee) {
        return Math.round(this.options.phone ? ee / 2 : ee)
      }
      add(ee) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          vy: 0,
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
      charge(ee, Pe, Ne) {
        for (let Me = 0; Me < this.count(18 + 8 * this.options.tier); Me++) {
          const Me = Math.random() * Math.PI * 2,
            qe = ce([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ee,
            y: Pe,
            fromX: ee + Math.cos(Me) * qe,
            fromY: Pe + Math.sin(Me) * qe,
            size: ce([.5, 1]),
            lifeMs: Ne * ce([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ee, Pe, Ne, Me) {
        const qe = Oe[this.options.wrap];
        for (let ye = 0; ye < this.count(Ne); ye++) {
          const Ne = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            ye = ce(qe.speed);
          this.add({
            sprite: ae(this.sprites.burst),
            x: ee + 30 * (Math.random() - .5),
            y: Pe,
            vx: Math.cos(Ne) * ye,
            vy: Math.sin(Ne) * ye,
            gravity: qe.gravity,
            drag: qe.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: qe.flutter ? ce([8, 16]) : 0,
            size: ce([.7, 1.15]),
            lifeMs: ce(qe.lifeMs),
            floorY: qe.bounce ? Me : 1 / 0
          })
        }
        for (let ye = 0; ye < this.count(16 + 8 * this.options.tier); ye++) {
          const Ne = Math.random() * Math.PI * 2,
            Me = ce([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ee,
            y: Pe,
            vx: Math.cos(Ne) * Me,
            vy: Math.sin(Ne) * Me,
            gravity: 200,
            drag: .05,
            size: ce([.4, .9]),
            lifeMs: ce([350, 700]),
            additive: !0
          })
        }
      }
      linger(ee, Pe, Ne) {
        const Me = performance.now();
        this.embersX = ee, this.embersUntil = Me + Pe, this.rainUntil = Ne ? Me + Math.min(Pe, 1800) : 0, this.wake()
      }
      spawnLingering(ee) {
        const {
          clientWidth: Pe,
          clientHeight: Ne
        } = this.canvas, Me = performance.now(), qe = (Me < this.embersUntil ? this.count(14) : 0) + (Me < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += qe * ee / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Me < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: ae(this.sprites.rain),
          x: Math.random() * Pe,
          y: -20,
          vx: 60 * (Math.random() - .5),
          vy: ce([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: ce([6, 12]),
          size: ce([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Pe, 420),
          y: Ne * ce([.55, .8]),
          vx: 20 * (Math.random() - .5),
          vy: -ce([30, 70]),
          drag: .6,
          size: ce([.3, .6]),
          lifeMs: ce([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.tR), this.canvas.style.visibility = "visible")
      }
      step(ee) {
        const Pe = ee / 1e3;
        let Ne = 0;
        for (const Me of this.particles)
          if (Me.ageMs += ee, !(Me.ageMs >= Me.lifeMs)) {
            if ("converge" === Me.motion) {
              const ee = Me.ageMs / Me.lifeMs,
                Pe = ee * ee * ee;
              Me.x = Me.fromX + (Me.toX - Me.fromX) * Pe, Me.y = Me.fromY + (Me.toY - Me.fromY) * Pe
            } else {
              const ee = Math.pow(1 - Me.drag, Pe);
              Me.vx *= ee, Me.vy = Me.vy * ee + Me.gravity * Pe, Me.x += Me.vx * Pe, Me.y += Me.vy * Pe, Me.y > Me.floorY && Me.vy > 0 && (Me.y = Me.floorY, Me.vy *= -.35, Me.vx *= .6, Me.floorY = 1 / 0)
            }
            Me.rotation += Me.spin * Pe, Me.flutter += Me.flutterSpeed * Pe, this.particles[Ne++] = Me
          } this.particles.length = Ne
      }
      draw() {
        const ee = this.context;
        if (ee) {
          ee.setTransform(1, 0, 0, 1, 0, 0), ee.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Pe of this.particles) {
            const Ne = Pe.ageMs / Pe.lifeMs,
              Me = "converge" === Pe.motion ? .35 + .65 * Ne : Math.min(1, 4 * (1 - Ne)),
              qe = Pe.size,
              ye = Math.cos(Pe.rotation) * qe,
              Ye = Math.sin(Pe.rotation) * qe,
              te = 0 === Pe.flutterSpeed ? 1 : Math.cos(Pe.flutter);
            ee.globalAlpha = Me, ee.globalCompositeOperation = Pe.additive ? "lighter" : "source-over", ee.setTransform(ye * te, Ye * te, -Ye, ye, Pe.x * this.scale, Pe.y * this.scale);
            const {
              image: le
            } = Pe.sprite;
            ee.drawImage(le, -le.width / 2, -le.height / 2)
          }
          ee.globalAlpha = 1, ee.globalCompositeOperation = "source-over"
        }
      }
    }
    var eP = Ne(4159),
      PP = Ne(2077),
      NP = Ne(2080),
      MP = Ne(3300);
    var qP = Ne(4803);
    const yP = 5e3;

    function YP(ee) {
      let {
        request: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)(), {
        userContext: qe
      } = (0, ue.d)(), {
        gift: de,
        preview: Se
      } = Pe, {
        isTouchScreen: Ze
      } = (0, te.m)(["isTouchScreen"]), je = function(ee) {
        var Pe;
        const Ne = Ee.i.find((Pe => Pe.id === ee));
        return null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : "classic"
      }(de.wrap), Ke = (Je = de.gems) >= Te[3] ? 3 : Je >= Te[2] ? 2 : 1;
      var Je;
      const ve = `${je}:t${Ke}`,
        [pe] = (0, Me.useState)((() => function(ee, Pe) {
          const [Ne] = ee.cosmeticPacks;
          let Me = null;
          if ((0, eP.g)(ee) ? Me = "rank" : void 0 === Ne && ee.premiumCurrency > 0 && (Me = "gems"), void 0 === Ne) return {
            cosmetics: Pe,
            badge: Me
          };
          const qe = (0, PP.e)(Ne),
            ye = void 0 === qe ? void 0 : NP.e[qe];
          if (void 0 !== ye) return {
            cosmetics: ye.cosmetics,
            badge: Me
          };
          const Ye = {
              ...Pe
            },
            te = new Set;
          for (const le of (0, MP.h)(Ne)) {
            const [ee, Pe] = le.split("|");
            te.has(ee) || (te.add(ee), Ye[ee] = Pe)
          }
          return {
            cosmetics: Ye,
            badge: Me
          }
        }(de.items, {
          ...qe.getPlayerCosmetics()
        }))),
        [ne, Ue] = (0, Me.useState)("arrive"),
        [oe, re] = (0, Me.useState)(0),
        [Be, Ce] = (0, Me.useState)(!1),
        [fe, Ie] = (0, Me.useState)(!1),
        [ie, Oe] = (0, Me.useState)(!1),
        ce = (0, Me.useRef)(null),
        ae = (0, Me.useRef)(null),
        YP = {
          box: (0, Me.useRef)(null),
          body: (0, Me.useRef)(null),
          lid: (0, Me.useRef)(null),
          seam: (0, Me.useRef)(null),
          character: (0, Me.useRef)(null),
          ring: (0, Me.useRef)(null),
          beam: (0, Me.useRef)(null),
          flash: (0, Me.useRef)(null),
          shake: (0, Me.useRef)(null),
          canvas: (0, Me.useRef)(null)
        };
      (0, He.h)("paused"), (0, Me.useEffect)((() => {
        const ee = setTimeout((() => {
          Oe(!0)
        }), yP);
        return () => {
          clearTimeout(ee)
        }
      }), []), (0, Me.useEffect)((() => {
        const ee = (0, qP.b)(),
          Ne = YP.canvas.current,
          Me = Ne && !ee ? new be(Ne, {
            wrap: je,
            tier: Ke,
            phone: Ze
          }) : null,
          qe = () => {
            null === Me || void 0 === Me || Me.resize()
          };
        window.addEventListener("resize", qe),
          function(ee) {
            for (const Pe of ["wobble", "pop", "sparkle", "sting"]) De.soundManager.preload(Ae(Pe, ee))
          }(Ke), Ue("arrive");
        const ye = new we({
          box: YP.box.current,
          body: YP.body.current,
          lid: YP.lid.current,
          seam: YP.seam.current,
          character: YP.character.current,
          ring: YP.ring.current,
          beam: YP.beam.current,
          flash: YP.flash.current,
          shake: YP.shake.current
        }, {
          tier: Ke,
          timeline: ge(Ke),
          reducedMotion: ee,
          fx: Me,
          onPhase: Ue,
          onOpened: () => {
            var ee;
            Se || ((0, le.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ve
            }), null === (ee = Pe.onOpened) || void 0 === ee || ee.call(Pe))
          }
        });
        return ae.current = ye, ye.arrive(), () => {
          window.removeEventListener("resize", qe), ye.dispose(), Me && (! function(ee) {
            if (ee.frameMs.length < 10) return;
            const Pe = [...ee.frameMs].sort(((ee, Pe) => ee - Pe)),
              Ne = {
                frames: Pe.length,
                medianFps: Math.round(1e3 / Math.max(Pe[Math.floor(Pe.length / 2)], 1)),
                p95FrameMs: Math.round(Pe[Math.floor(.95 * Pe.length)])
              };
            window.giftOpeningFrames = Ne, console.info("[gift-opening] frames", Ne)
          }(Me), Me.stop())
        }
      }), [oe]);
      const tP = () => {
          (0, Fe.b)(Pe)
        },
        lP = () => {
          var ee;
          Se || (0, le.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ve}:${ne}`
          }), null === (ee = ae.current) || void 0 === ee || ee.skip()
        },
        sP = Be || ie,
        QP = "arrive" === ne || "wait" === ne || "charge" === ne,
        xP = "charge" === ne || "reveal" === ne || "card" === ne || "wait" === ne && sP,
        RP = {
          "--gift-tier": Ge[Ke]
        };
      return (0, Xe.jsx)(Qe.c, {
        className: "GiftOpeningScreen",
        close: "done" === ne ? tP : xP ? lP : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Xe.jsxs)("div", {
          className: ye()("GiftOpening", `GiftOpeningTier${Ke}`, `GiftOpeningPhase_${ne}`),
          style: RP,
          ref: YP.shake,
          children: [(0, Xe.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Xe.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Xe.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Xe.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: YP.beam
            }), (0, Xe.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: YP.character,
              children: [(0, Xe.jsx)(me.d, {
                ref: ce,
                framing: "store",
                owner: "other",
                turntableFromYaw: QP ? null : se.d.store.yaw,
                onReady: () => {
                  var ee, Pe;
                  null === (ee = ce.current) || void 0 === ee || ee.resetCamera(), null === (Pe = ce.current) || void 0 === Pe || Pe.setAllCosmetics(pe.cosmetics)
                },
                onDrawn: () => {
                  Ce(!0)
                },
                onSetupFailed: () => {
                  Ie(!0)
                }
              }), !QP && fe && (0, Xe.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Xe.jsx)(he.e, {
                  cosmetics: pe.cosmetics
                })
              }), pe.badge && (0, Xe.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === pe.badge ? (0, Xe.jsx)(Le.h, {}) : (0, Xe.jsx)(Re.b, {
                  name: "bolt"
                })
              })]
            }), (0, Xe.jsx)(Ve, {
              wrap: je,
              className: ye()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === ne
              }),
              rootRef: YP.box,
              bodyRef: YP.body,
              lidRef: YP.lid,
              seamRef: YP.seam
            }), (0, Xe.jsx)("div", {
              className: "GiftOpeningRing",
              ref: YP.ring
            })]
          }), (0, Xe.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: YP.canvas
          }), (0, Xe.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: YP.flash
          }), QP && (0, Xe.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Xe.jsx)("div", {
              className: "SmallTextBold",
              children: Ne("giftOpening:sentYou", {
                name: de.senderName
              })
            }), (0, Xe.jsx)(We, {
              gift: de
            })]
          }), "wait" === ne && sP && (0, Xe.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Ne("giftOpening:tapToOpen")
          }), (0, Xe.jsx)(ze, {
            gift: de,
            shown: "card" === ne || "done" === ne
          }), "done" !== ne && (0, Xe.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Ne("giftOpening:tapToOpen"),
            onClick: () => {
              var ee;
              ("wait" !== ne || sP) && (null === (ee = ae.current) || void 0 === ee || ee.tap())
            }
          }), xP && (0, Xe.jsxs)(xe.i, {
            className: "GiftOpeningSkip",
            onClick: lP,
            children: [Ne("giftOpening:skip"), " ", (0, Xe.jsx)(Re.b, {
              name: "arrow-right"
            })]
          }), "done" === ne && (0, Xe.jsx)(ke, {
            gift: de,
            preview: Se,
            analyticsValue: ve,
            onReplay: () => {
              re(oe + 1)
            },
            onClose: tP
          })]
        })
      })
    }
  },
  38488: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(3377);

    function qe(ee) {
      return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
    }
  },
  38478: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      soundManager: () => ke,
      soundVolumes: () => Ke
    });
    var Me = Ne(13351),
      qe = Ne(923),
      ye = Ne(7918),
      Ye = Ne(13347),
      te = Ne(38486),
      le = Ne(38541),
      se = Ne(38488),
      Qe = Ne(468),
      xe = Ne.n(Qe),
      Re = Ne(3377),
      Le = Ne(38536),
      me = Ne(29),
      he = Ne(23),
      ue = Ne(38493),
      He = Ne(38495),
      Xe = Ne(38500),
      de = Ne(38505),
      Ve = Ne(38507),
      Fe = Ne(38517),
      Se = Ne(38526),
      Ze = Ne(38529);
    const je = new Set(["note"]),
      Ke = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ze = {
      stop: () => ze,
      fade: () => ze,
      rate: () => ze,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ze,
      setPannerAttr: () => ze,
      setPosition: () => ze,
      setMuffle: () => ze
    };
    class We {
      constructor(ee, Pe) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new le.g, this._volumeMultiplier.setMultiplierType("globalVolume", Pe), this._howl = (0, te.countDecodesAs)(new ye.Howl({
          src: [...(0, Me.q)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = this._howl.play(Ye.d);
        ee && this._howl.loop(!0, Pe);
        let Ne = 1;
        (0, Ye.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pe);
        const Me = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Pe), Me
          },
          fade: (ee, Ne, qe) => {
            var ye;
            return null === (ye = this.liveHowl()) || void 0 === ye || ye.fade(ee, Ne, qe, Pe), Me
          },
          rate: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.rate(ee, Pe), Me
          },
          stopsAtOnce: () => this._howl.playing(Pe) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Pe);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Pe) ? 1e3 * this._howl.duration(Pe) / this._howl.rate(Pe) : 0,
          getVolume: () => Ne * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Ne,
          setRelativeVolume: ee => {
            if (ee > 1) throw new Error("Volume should be <= 1");
            Ne = he.d.get("soundOnFromAd") ? ee : 0;
            const qe = this.liveHowl();
            return qe && (0, Ye.f)(qe, Math.min(1, Ne * this._volumeMultiplier.getTotalMultipliedVal()), Pe), Me
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: Ne,
              coneOuterAngle: qe = 360,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            } = ee;
            return this._setPannerAttr({
              id: Pe,
              coneInnerAngle: Ne,
              coneOuterAngle: qe,
              coneOuterGain: ye,
              distanceModel: Ye,
              maxDistance: te,
              panningModel: le,
              refDistance: se,
              rolloffFactor: Qe
            }), Me
          },
          setPosition: ee => {
            var Ne;
            return null === (Ne = this.liveHowl()) || void 0 === Ne || Ne.pos(ee[2], ee[1], ee[0], Pe), Me
          },
          setMuffle: ee => {
            const Ne = this.liveHowl();
            return Ne && (0, Ze.c)(Ne, Pe, ee), Me
          }
        };
        return Me
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ye.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Pe,
          coneInnerAngle: Ne = 360,
          coneOuterAngle: Me = 360,
          coneOuterGain: qe = 0,
          distanceModel: ye = "inverse",
          maxDistance: Ye = 1e3,
          panningModel: te = "HRTF",
          refDistance: le = Le.f,
          rolloffFactor: se = 1
        } = ee;
        const Qe = this.liveHowl();
        if (null === Qe) return;
        Qe.pannerAttr({
          coneOuterAngle: Me
        }, Pe);
        const xe = {
          coneInnerAngle: Ne,
          coneOuterAngle: Me,
          coneOuterGain: qe,
          distanceModel: ye,
          maxDistance: Ye,
          panningModel: te,
          refDistance: le,
          rolloffFactor: se
        };
        Qe.pannerAttr(xe, Pe)
      }
    }
    const ke = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ue.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, me.l.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Pe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Ne of Pe) Ne.setGlobalVolume(ee)
        }))
      }
      play(ee, Pe) {
        var Ne;
        let ye, Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ne = (0, Re.g)()) || void 0 === Ne ? void 0 : Ne.Ip,
          te = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Le.d,
          le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Le.f,
          Qe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var me;
        (0, Re.g)() ? ye = !!Array.isArray(Ye) || (0, se.d)(Ye) !== (null === (me = (0, Re.g)()) || void 0 === me ? void 0 : me.Ip): ye = !1;
        const he = (0, Me.i)(ee),
          He = this.loadSound(ye ? this.spatialSounds : this.stereoSounds, ee);
        if (!ye) {
          const ee = He.play(Qe);
          return ee.setRelativeVolume(Pe), ee
        }
        const Xe = (0, Re.g)(),
          de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
          Ve = Xe.pW.oV(Xe.Ip);
        if (!de || xe().sqrDist(de, Ve) > te * te) return ze;
        let Fe;
        if (!Qe) {
          if (!this.spatialVoices.admit({
              group: je.has(he) ? null : (0, ue.j)(ee),
              loudness: (0, ue.h)(Pe, xe().sl(de, Ve), le),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = Fe) || void 0 === ee || ee.stop()
              }
            })) return ze
        }
        return Fe = He.play(Qe), Fe.setRelativeVolume(Pe), Fe.setPannerAttr({
          refDistance: le
        }), Fe.setPosition([de[0], de[1] + qe.d.jL * qe.d.playerEyeToHeightRatio, de[2]]), !Qe && (0, Se.f)() && (0, Se.e)(he, ee, de[0] - Ve[0], de[2] - Ve[2]), Fe
      }
      preload(ee) {
        const Pe = (0, Me.k)(ee) ? [ee] : (0, Me.s)(ee);
        if (0 === Pe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const Ne of Pe) this.loadSound(this.stereoSounds, Ne)
      }
      preloadAtIdle(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de.f;
        const Ne = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const qe of Ne) this.idlePreloads.add(qe);
        const Me = this.idlePreloadGeneration;
        (0, Xe.b)(Ne, {
          ...Pe,
          fN: () => Me !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Pe) {
              return Promise.reject(Pe)
            }
          }
        })
      }
      loadSound(ee, Pe) {
        const Ne = ee[Pe];
        if (Ne) return Ne;
        const qe = this.makeSound(ee, Pe);
        for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
          var ye;
          ee[Ye] || this.makeSound(ee, Ye)
        }
        return qe
      }
      makeSound(ee, Pe) {
        (0, Ve.b)(Pe);
        const Ne = new We(Pe, he.d.get("soundVolume"));
        return ee[Pe] = Ne, Ne
      }
      freeSoundsAfterGame() {
        (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);