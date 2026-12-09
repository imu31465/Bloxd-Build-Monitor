export const id = 252;
export const ids = [252];
export const modules = {
  39968: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      GiftOpening: () => RQ
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1412),
      ne = je(20),
      Ye = je(1815),
      re = je(37185),
      oe = je(6152),
      Ke = je(1768),
      ie = je(1676),
      Ae = je(3838),
      we = je(4377),
      fe = je(3830),
      Ne = je(1333),
      Pe = je(5280),
      me = je(1515);
    const pe = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function ce(ee) {
      let {
        wrap: Qe,
        className: je,
        rootRef: le,
        bodyRef: Me,
        lidRef: Re,
        seamRef: ne
      } = ee;
      const Ye = pe[Qe];
      return (0, me.jsxs)("div", {
        className: ae()("GiftBox", `GiftBoxWrap_${Qe}`, je),
        ref: le,
        children: [(0, me.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, me.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Me,
          children: [(0, me.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, me.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Ye && (0, me.jsx)("span", {
                className: "GiftBoxPrint",
                children: Ye
              }), "blocks" === Qe && (0, me.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, me.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, me.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, me.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, me.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, me.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Re,
              children: [(0, me.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, me.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, me.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, me.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, me.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, me.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, me.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, me.jsx)("div", {
            className: "GiftBoxSeam",
            ref: ne
          })]
        })]
      })
    }
    var ve = je(5874),
      Se = je(4532),
      he = je(3681);

    function Ge(ee, Qe) {
      const [je] = Qe.cosmeticPacks;
      return void 0 !== je ? (0, he.i)(je) : Qe.superDays > 0 ? ee("paymentHistory:superRankDays", {
        count: Qe.superDays
      }) : Qe.hyperDays > 0 ? ee("paymentHistory:hyperRankDays", {
        count: Qe.hyperDays
      }) : void 0 !== Qe.seasonPassLevel ? ee("paymentHistory:seasonPassLevel", {
        level: Qe.seasonPassLevel
      }) : ee("paymentHistory:premiumCurrency", {
        count: Qe.premiumCurrency
      })
    }

    function Fe(ee) {
      var Qe, je;
      const {
        t: le
      } = (0, Re.F)(), Me = (0, Se.f)(null !== (Qe = ee.message) && void 0 !== Qe ? Qe : "");
      return null === Me ? null : le(Me.key, {
        name: ee.recipientName,
        tier: null !== (je = ee.tierLabel) && void 0 !== je ? je : ""
      })
    }

    function ge(ee) {
      let {
        gift: Qe,
        shown: je
      } = ee;
      const {
        t: le
      } = (0, Re.F)(), Me = Fe(Qe);
      return (0, me.jsxs)("div", {
        className: ae()("GiftOpeningCard", {
          GiftOpeningCardShown: je
        }),
        children: [(0, me.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Ge(le, Qe.items)
        }), null !== Me && (0, me.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Me
        }), (0, me.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Qe.senderName
        })]
      })
    }

    function te(ee) {
      let {
        gift: Qe
      } = ee;
      const je = Fe(Qe);
      return null === je ? null : (0, me.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${je}"`
      })
    }

    function Be(ee) {
      let {
        gift: Qe,
        preview: je,
        analyticsValue: le,
        onReplay: Me,
        onClose: ae
      } = ee;
      const {
        t: re
      } = (0, Re.F)(), {
        gameState: oe
      } = (0, ne.n)(["gameState"]), Ae = !je && Qe.items.cosmeticPacks.length > 0 && !(0, ne.f)(oe);
      return (0, me.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [je && (0, me.jsxs)(Ke.i, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Me,
          children: [(0, me.jsx)(ie.e, {
            name: "rotate-right"
          }), " ", re("giftOpening:replay")]
        }), Ae && (0, me.jsx)(Ke.i, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Ye.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: le
            }), (0, he.k)(), ae()
          },
          children: re("general:customize")
        }), (0, me.jsx)(Ke.i, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Ae,
          touchPressOn: "pointerup",
          onClick: ae,
          children: re(je ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var ze = je(39972);
    const Le = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Te = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Ue = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function qe(ee, Qe) {
      return "sting" === ee ? Le[Qe] : Te[ee]
    }

    function Je(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        ze.e.play(qe(ee, Qe), Ue[ee]).rate(Math.pow(2, 2 * je / 12))
      } catch (le) {
        console.warn("[gift-opening] a sound failed to play", le)
      }
    }
    const We = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Ce {
      constructor(ee, Qe) {
        this.parts = ee, this.options = Qe, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ee) {
        this.phase = ee, this.options.onPhase(ee)
      }
      at(ee, Qe) {
        this.timers.push(setTimeout(Qe, ee))
      }
      animate(ee, Qe, je) {
        this.animations.push(ee.animate(Qe, {
          fill: "forwards",
          ...je
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ee,
          reducedMotion: Qe
        } = this.options, je = Qe ? [{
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
        this.animate(this.parts.body, je, {
          duration: Qe ? 200 : ee.arriveMs,
          fill: "none"
        }), this.at(Qe ? 200 : ee.arriveMs, (() => {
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
        }), Je("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ee,
          tier: Qe,
          fx: je
        } = this.options;
        this.setPhase("charge");
        const le = ee.wobbles,
          Me = ee.burstAt,
          ae = (ee.chargeMs - 80) / le.length,
          Re = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Me
          }];
        le.forEach(((ee, je) => {
          const le = 80 + je * ae;
          Re.push({
            transform: `rotate(${ee}deg) translateX(${.3*ee}px)`,
            offset: (le + .3 * ae) / Me
          }), Re.push({
            transform: `rotate(${-ee}deg) translateX(${.3*-ee}px)`,
            offset: (le + .75 * ae) / Me
          }), this.at(le, (() => {
            Je("wobble", Qe, je)
          }))
        })), Re.push({
          transform: "rotate(0deg)",
          offset: ee.chargeMs / Me
        }), Re.push({
          transform: "scale(1.12, 0.84)",
          offset: (ee.chargeMs + 40) / Me
        }), Re.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Re, {
          duration: Me
        });
        const ne = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        le.forEach(((ee, Qe) => {
          const je = (Qe + 1) / (le.length + .5);
          ne.push({
            opacity: je,
            transform: `translate(-50%, -50%) scale(${.7+.5*je})`,
            offset: (80 + (Qe + 1) * ae) / Me
          })
        })), ne.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, ne, {
          duration: Me,
          easing: "linear"
        });
        const Ye = this.parts.box.querySelector(".GiftBoxCracks");
        Ye && this.animate(Ye, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Me,
          easing: "steps(3, end)"
        });
        const {
          x: re,
          y: oe
        } = this.boxCentre();
        null === je || void 0 === je || je.charge(re, oe, ee.chargeMs), this.at(Me, (() => {
          this.burst(Me)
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
          timeline: Qe,
          tier: je,
          fx: le
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Me = Qe => Math.max(0, Qe - ee),
          ae = {
            duration: 620,
            easing: We
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], ae);
        for (const re of this.parts.lid.querySelectorAll(":scope > *")) this.animate(re, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], ae);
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
            easing: We
          }), Qe.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Qe.flashAlpha,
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
            easing: We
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
            easing: We
          }), Qe.kickPx > 0) {
          const ee = Qe.kickPx;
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
        Je("pop", je), Je("sparkle", je, 2);
        const {
          x: Re,
          y: ne,
          floorY: Ye
        } = this.boxCentre();
        null === le || void 0 === le || le.burst(Re, ne, Qe.burstParticles, Ye), this.at(Me(Qe.revealAt), (() => {
          this.reveal()
        })), this.at(Me(Qe.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Me(Qe.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ee,
          tier: Qe,
          fx: je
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
          easing: We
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
        }), Je("sting", Qe), null === je || void 0 === je || je.linger(this.boxCentre().x, ee.buttonsAt - ee.revealAt + 1500, ee.rain)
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
    var ye = je(4534);
    const Ie = {
      2: 500,
      3: 1200
    };
    const He = {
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

    function se(ee) {
      const Qe = He[ee];
      return {
        ...Qe,
        burstAt: Qe.chargeMs + Qe.hitStopMs
      }
    }
    const be = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function de(ee, Qe, je) {
      const le = document.createElement("canvas"),
        Me = Math.ceil(ee * Qe);
      le.width = Me, le.height = Me;
      const ae = le.getContext("2d");
      return ae && je(ae, Me), {
        image: le
      }
    }

    function ke(ee, Qe) {
      return de(16, Qe, ((Qe, je) => {
        Qe.fillStyle = ee, Qe.fillRect(.3 * je, 0, .4 * je, je)
      }))
    }

    function Oe(ee, Qe, je) {
      return de(14, je, ((je, le) => {
        je.fillStyle = Qe, je.fillRect(0, 0, le, le), je.fillStyle = ee, je.fillRect(0, 0, le, .35 * le)
      }))
    }

    function Xe(ee, Qe) {
      return de(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Qe, ((Qe, je) => {
        const le = je / 2;
        Qe.fillStyle = ee, Qe.beginPath();
        for (let ee = 0; ee < 10; ee++) {
          const je = ee % 2 === 0 ? le : .45 * le,
            Me = -Math.PI / 2 + ee * Math.PI / 5;
          Qe.lineTo(le + Math.cos(Me) * je, le + Math.sin(Me) * je)
        }
        Qe.closePath(), Qe.fill()
      }))
    }

    function xe(ee, Qe) {
      return de(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Qe, ((Qe, je) => {
        const le = Qe.createRadialGradient(je / 2, je / 2, 0, je / 2, je / 2, je / 2);
        le.addColorStop(0, "rgba(255,255,255,1)"), le.addColorStop(.25, ee), le.addColorStop(1, "rgba(0,0,0,0)"), Qe.fillStyle = le, Qe.fillRect(0, 0, je, je)
      }))
    }
    const Ee = {
      classic: ee => [ke("#e63946", ee), ke("#ffffff", ee), ke("#ffd166", ee), ke("#2a9d8f", ee), Xe("#ffd166", ee, 14)],
      blocks: ee => [Oe("#6abe30", "#8a5a33", ee), Oe("#8a5a33", "#6d4426", ee), Oe("#9da3a6", "#7b8083", ee), Oe("#7ff3f0", "#3fb7c0", ee)],
      sweater: ee => [xe("#ffffff", ee, 18), xe("#dff3ff", ee, 12), Xe("#ffffff", ee, 12)],
      festive: ee => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Qe => function(ee, Qe) {
        return de(26, Qe, ((Qe, je) => {
          Qe.font = `${Math.round(.8*je)}px sans-serif`, Qe.textAlign = "center", Qe.textBaseline = "middle", Qe.fillText(ee, je / 2, je / 2 + .05 * je)
        }))
      }(Qe, ee)))
    };
    const Ve = {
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

    function ue(ee) {
      let [Qe, je] = ee;
      return Qe + Math.random() * (je - Qe)
    }

    function Ze(ee) {
      return ee[Math.floor(Math.random() * ee.length)]
    }
    class De {
      constructor(ee, Qe) {
        var je, le, Me;
        this.canvas = ee, this.options = Qe, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.IK = ee => {
          const Qe = Math.min(ee - this.lastAt, 50);
          this.lastAt = ee, this.spawnLingering(Qe), this.step(Qe), this.draw();
          const je = ee < this.embersUntil || ee < this.rainUntil;
          this.frame = this.particles.length > 0 || je ? requestAnimationFrame(this.IK) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ee.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Qe.phone ? 1.5 : 2), this.sprites = (je = Qe.wrap, le = be[Qe.tier], Me = this.scale, {
          burst: Ee[je](Me),
          spark: xe(le, Me),
          rain: [Xe("#ffc83d", Me, 16), ke("#ffc83d", Me), ke("#fff1b8", Me)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ee,
          clientHeight: Qe
        } = this.canvas;
        this.canvas.width = Math.round(ee * this.scale), this.canvas.height = Math.round(Qe * this.scale)
      }
      count(ee) {
        return Math.round(this.options.phone ? ee / 2 : ee)
      }
      add(ee) {
        this.particles.push({
          motion: "fall",
          Iy: 0,
          Fy: 0,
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
      charge(ee, Qe, je) {
        for (let le = 0; le < this.count(18 + 8 * this.options.tier); le++) {
          const le = Math.random() * Math.PI * 2,
            Me = ue([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ee,
            y: Qe,
            fromX: ee + Math.cos(le) * Me,
            fromY: Qe + Math.sin(le) * Me,
            size: ue([.5, 1]),
            lifeMs: je * ue([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ee, Qe, je, le) {
        const Me = Ve[this.options.wrap];
        for (let ae = 0; ae < this.count(je); ae++) {
          const je = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            ae = ue(Me.speed);
          this.add({
            sprite: Ze(this.sprites.burst),
            x: ee + 30 * (Math.random() - .5),
            y: Qe,
            Iy: Math.cos(je) * ae,
            Fy: Math.sin(je) * ae,
            gravity: Me.gravity,
            drag: Me.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Me.flutter ? ue([8, 16]) : 0,
            size: ue([.7, 1.15]),
            lifeMs: ue(Me.lifeMs),
            floorY: Me.bounce ? le : 1 / 0
          })
        }
        for (let ae = 0; ae < this.count(16 + 8 * this.options.tier); ae++) {
          const je = Math.random() * Math.PI * 2,
            le = ue([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ee,
            y: Qe,
            Iy: Math.cos(je) * le,
            Fy: Math.sin(je) * le,
            gravity: 200,
            drag: .05,
            size: ue([.4, .9]),
            lifeMs: ue([350, 700]),
            additive: !0
          })
        }
      }
      linger(ee, Qe, je) {
        const le = performance.now();
        this.embersX = ee, this.embersUntil = le + Qe, this.rainUntil = je ? le + Math.min(Qe, 1800) : 0, this.wake()
      }
      spawnLingering(ee) {
        const {
          clientWidth: Qe,
          clientHeight: je
        } = this.canvas, le = performance.now(), Me = (le < this.embersUntil ? this.count(14) : 0) + (le < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Me * ee / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, le < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Ze(this.sprites.rain),
          x: Math.random() * Qe,
          y: -20,
          Iy: 60 * (Math.random() - .5),
          Fy: ue([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: ue([6, 12]),
          size: ue([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Qe, 420),
          y: je * ue([.55, .8]),
          Iy: 20 * (Math.random() - .5),
          Fy: -ue([30, 70]),
          drag: .6,
          size: ue([.3, .6]),
          lifeMs: ue([1200, 2e3]),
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
        const Qe = ee / 1e3;
        let je = 0;
        for (const le of this.particles)
          if (le.ageMs += ee, !(le.ageMs >= le.lifeMs)) {
            if ("converge" === le.motion) {
              const ee = le.ageMs / le.lifeMs,
                Qe = ee * ee * ee;
              le.x = le.fromX + (le.toX - le.fromX) * Qe, le.y = le.fromY + (le.toY - le.fromY) * Qe
            } else {
              const ee = Math.pow(1 - le.drag, Qe);
              le.Iy *= ee, le.Fy = le.Fy * ee + le.gravity * Qe, le.x += le.Iy * Qe, le.y += le.Fy * Qe, le.y > le.floorY && le.Fy > 0 && (le.y = le.floorY, le.Fy *= -.35, le.Iy *= .6, le.floorY = 1 / 0)
            }
            le.rotation += le.spin * Qe, le.flutter += le.flutterSpeed * Qe, this.particles[je++] = le
          } this.particles.length = je
      }
      draw() {
        const ee = this.context;
        if (ee) {
          ee.setTransform(1, 0, 0, 1, 0, 0), ee.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Qe of this.particles) {
            const je = Qe.ageMs / Qe.lifeMs,
              le = "converge" === Qe.motion ? .35 + .65 * je : Math.min(1, 4 * (1 - je)),
              Me = Qe.size,
              ae = Math.cos(Qe.rotation) * Me,
              Re = Math.sin(Qe.rotation) * Me,
              ne = 0 === Qe.flutterSpeed ? 1 : Math.cos(Qe.flutter);
            ee.globalAlpha = le, ee.globalCompositeOperation = Qe.additive ? "lighter" : "source-over", ee.setTransform(ae * ne, Re * ne, -Re, ae, Qe.x * this.scale, Qe.y * this.scale);
            const {
              image: Ye
            } = Qe.sprite;
            ee.drawImage(Ye, -Ye.width / 2, -Ye.height / 2)
          }
          ee.globalAlpha = 1, ee.globalCompositeOperation = "source-over"
        }
      }
    }
    var eQ = je(3808),
      QQ = je(1893),
      jQ = je(1902),
      lQ = je(2906);
    var MQ = je(4476);
    const aQ = 5e3;

    function RQ(ee) {
      let {
        request: Qe
      } = ee;
      const {
        t: je
      } = (0, Re.F)(), {
        userContext: Me
      } = (0, Ne.c)(), {
        gift: pe,
        preview: Se
      } = Qe, {
        isTouchScreen: he
      } = (0, ne.n)(["isTouchScreen"]), Ge = function(ee) {
        var Qe;
        const je = ye.h.find((Qe => Qe.id === ee));
        return null !== (Qe = null === je || void 0 === je ? void 0 : je.id) && void 0 !== Qe ? Qe : "classic"
      }(pe.wrap), Fe = (Le = pe.gems) >= Ie[3] ? 3 : Le >= Ie[2] ? 2 : 1;
      var Le;
      const Te = `${Ge}:t${Fe}`,
        [Ue] = (0, le.useState)((() => function(ee, Qe) {
          const [je] = ee.cosmeticPacks;
          let le = null;
          if ((0, eQ.g)(ee) ? le = "rank" : void 0 === je && ee.premiumCurrency > 0 && (le = "gems"), void 0 === je) return {
            cosmetics: Qe,
            badge: le
          };
          const Me = (0, QQ.f)(je),
            ae = void 0 === Me ? void 0 : jQ.d[Me];
          if (void 0 !== ae) return {
            cosmetics: ae.cosmetics,
            badge: le
          };
          const Re = {
              ...Qe
            },
            ne = new Set;
          for (const Ye of (0, lQ.i)(je)) {
            const [ee, Qe] = Ye.split("|");
            ne.has(ee) || (ne.add(ee), Re[ee] = Qe)
          }
          return {
            cosmetics: Re,
            badge: le
          }
        }(pe.items, {
          ...Me.getPlayerCosmetics()
        }))),
        [Je, We] = (0, le.useState)("arrive"),
        [He, de] = (0, le.useState)(0),
        [ke, Oe] = (0, le.useState)(!1),
        [Xe, xe] = (0, le.useState)(!1),
        [Ee, Ve] = (0, le.useState)(!1),
        ue = (0, le.useRef)(null),
        Ze = (0, le.useRef)(null),
        RQ = {
          box: (0, le.useRef)(null),
          body: (0, le.useRef)(null),
          lid: (0, le.useRef)(null),
          seam: (0, le.useRef)(null),
          character: (0, le.useRef)(null),
          ring: (0, le.useRef)(null),
          beam: (0, le.useRef)(null),
          flash: (0, le.useRef)(null),
          shake: (0, le.useRef)(null),
          canvas: (0, le.useRef)(null)
        };
      (0, Pe.d)("paused"), (0, le.useEffect)((() => {
        const ee = setTimeout((() => {
          Ve(!0)
        }), aQ);
        return () => {
          clearTimeout(ee)
        }
      }), []), (0, le.useEffect)((() => {
        const ee = (0, MQ.b)(),
          je = RQ.canvas.current,
          le = je && !ee ? new De(je, {
            wrap: Ge,
            tier: Fe,
            phone: he
          }) : null,
          Me = () => {
            null === le || void 0 === le || le.resize()
          };
        window.addEventListener("resize", Me),
          function(ee) {
            for (const Qe of ["wobble", "pop", "sparkle", "sting"]) ze.e.preload(qe(Qe, ee))
          }(Fe), We("arrive");
        const ae = new Ce({
          box: RQ.box.current,
          body: RQ.body.current,
          lid: RQ.lid.current,
          seam: RQ.seam.current,
          character: RQ.character.current,
          ring: RQ.ring.current,
          beam: RQ.beam.current,
          flash: RQ.flash.current,
          shake: RQ.shake.current
        }, {
          tier: Fe,
          timeline: se(Fe),
          reducedMotion: ee,
          fx: le,
          onPhase: We,
          onOpened: () => {
            var ee;
            Se || ((0, Ye.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Te
            }), null === (ee = Qe.onOpened) || void 0 === ee || ee.call(Qe))
          }
        });
        return Ze.current = ae, ae.arrive(), () => {
          window.removeEventListener("resize", Me), ae.dispose(), le && (! function(ee) {
            if (ee.frameMs.length < 10) return;
            const Qe = [...ee.frameMs].sort(((ee, Qe) => ee - Qe)),
              je = {
                frames: Qe.length,
                medianFps: Math.round(1e3 / Math.max(Qe[Math.floor(Qe.length / 2)], 1)),
                p95FrameMs: Math.round(Qe[Math.floor(.95 * Qe.length)])
              };
            window.giftOpeningFrames = je, console.info("[gift-opening] frames", je)
          }(le), le.stop())
        }
      }), [He]);
      const nQ = () => {
          (0, ve.c)(Qe)
        },
        YQ = () => {
          var ee;
          Se || (0, Ye.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Te}:${Je}`
          }), null === (ee = Ze.current) || void 0 === ee || ee.skip()
        },
        rQ = ke || Xe || Ee,
        oQ = "arrive" === Je || "wait" === Je || "charge" === Je,
        KQ = "charge" === Je || "reveal" === Je || "card" === Je || "wait" === Je && rQ,
        iQ = {
          "--gift-tier": be[Fe]
        };
      return (0, me.jsx)(oe.d, {
        className: "GiftOpeningScreen",
        close: "done" === Je ? nQ : KQ ? YQ : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, me.jsxs)("div", {
          className: ae()("GiftOpening", `GiftOpeningTier${Fe}`, `GiftOpeningPhase_${Je}`, {
            GiftOpeningDrawn: ke
          }),
          style: iQ,
          ref: RQ.shake,
          children: [(0, me.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, me.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, me.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, me.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: RQ.beam
            }), (0, me.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: RQ.character,
              children: [(0, me.jsx)(le.Suspense, {
                fallback: null,
                children: (0, me.jsx)(we.b, {
                  ref: ue,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: oQ ? null : re.d.store.yaw,
                  onNoWebGl: () => {
                    xe(!0)
                  },
                  onReady: () => {
                    var ee, Qe;
                    null === (ee = ue.current) || void 0 === ee || ee.resetCamera(), null === (Qe = ue.current) || void 0 === Qe || Qe.setAllCosmetics(Ue.cosmetics)
                  },
                  onDrawn: () => {
                    Oe(!0)
                  }
                })
              }), (Xe || !oQ && !ke) && (0, me.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, me.jsx)(fe.d, {
                  cosmetics: Ue.cosmetics
                })
              }), Ue.badge && (0, me.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Ue.badge ? (0, me.jsx)(Ae.i, {}) : (0, me.jsx)(ie.e, {
                  name: "bolt"
                })
              })]
            }), (0, me.jsx)(ce, {
              wrap: Ge,
              className: ae()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Je
              }),
              rootRef: RQ.box,
              bodyRef: RQ.body,
              lidRef: RQ.lid,
              seamRef: RQ.seam
            }), (0, me.jsx)("div", {
              className: "GiftOpeningRing",
              ref: RQ.ring
            })]
          }), (0, me.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: RQ.canvas
          }), (0, me.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: RQ.flash
          }), oQ && (0, me.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, me.jsx)("div", {
              className: "SmallTextBold",
              children: je("giftOpening:sentYou", {
                name: pe.senderName
              })
            }), (0, me.jsx)(te, {
              gift: pe
            })]
          }), "wait" === Je && rQ && (0, me.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: je("giftOpening:tapToOpen")
          }), (0, me.jsx)(ge, {
            gift: pe,
            shown: "card" === Je || "done" === Je
          }), "done" !== Je && (0, me.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": je("giftOpening:tapToOpen"),
            onClick: () => {
              var ee;
              ("wait" !== Je || rQ) && (null === (ee = Ze.current) || void 0 === ee || ee.tap())
            }
          }), KQ && (0, me.jsxs)(Ke.m, {
            className: "GiftOpeningSkip",
            onClick: YQ,
            children: [je("giftOpening:skip"), " ", (0, me.jsx)(ie.e, {
              name: "arrow-right"
            })]
          }), "done" === Je && (0, me.jsx)(Be, {
            gift: pe,
            preview: Se,
            analyticsValue: Te,
            onReplay: () => {
              de(He + 1)
            },
            onClose: nQ
          })]
        })
      })
    }
  },
  37185: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    const le = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Me = {
        ...le,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ae = {
        player: le,
        store: Me,
        showcase: {
          ...Me,
          target: [0, 1.9, 0]
        }
      }
  },
  39995: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => re,
      j: () => Re,
      k: () => ne
    });
    var le = je(735),
      Me = je(2981);

    function ae(ee) {
      return ee === (0, Me.i)().Ix ? (0, Me.i)().TE : ee
    }

    function Re(ee, Qe) {
      const je = ae(Qe);
      return String(je) === String(ee.TE) ? ee.TE : je
    }

    function ne(ee) {
      return !(0, le.F)(ee) && ae(ee) === (0, Me.i)().TE
    }
    const Ye = "gravity";

    function re() {
      return (0, Me.i)().physics[Ye][1]
    }
  },
  39972: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ge
    });
    var le = je(39981),
      Me = je(862),
      ae = je(6908),
      Re = je(39983),
      ne = je(39989),
      Ye = je(40057),
      re = je(39995),
      oe = je(458),
      Ke = je.n(oe),
      ie = je(2981),
      Ae = je(40048),
      we = je(28),
      fe = je(20),
      Ne = je(39998),
      Pe = je(40007),
      me = je(40016),
      pe = je(40019),
      ce = je(40030),
      ve = je(40037),
      Se = je(40042);
    const he = new Set(["note"]);
    const Ge = {
      stop: () => Ge,
      fade: () => Ge,
      rate: () => Ge,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ge,
      setPannerAttr: () => Ge,
      setPosition: () => Ge,
      setMuffle: () => Ge
    };
    class Fe {
      constructor(ee) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Ye.g, this._howl = (0, ne.countDecodesAs)(new ae.Howl({
          src: [...(0, le.u)(ee).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = this._howl.play(Re.b);
        ee && this._howl.loop(!0, Qe);
        let je = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Qe);
        const le = {
          stop: () => {
            var ee;
            return null === (ee = this.liveHowl()) || void 0 === ee || ee.stop(Qe), le
          },
          fade: (ee, je, Me) => {
            var ae;
            return null === (ae = this.liveHowl()) || void 0 === ae || ae.fade(ee, je, Me, Qe), le
          },
          rate: ee => {
            var je;
            return null === (je = this.liveHowl()) || void 0 === je || je.rate(ee, Qe), le
          },
          stopsAtOnce: () => this._howl.playing(Qe) && !this._howl._playLock,
          isAlive: () => {
            const ee = this._howl._soundById(Qe);
            return !this._loadFailed && !!ee && !ee._ended
          },
          getDurationMs: () => this._howl._soundById(Qe) ? 1e3 * this._howl.duration(Qe) / this._howl.rate(Qe) : 0,
          getVolume: () => je * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => je,
          setRelativeVolume: ee => {
            var Me;
            if (ee > 1) throw new Error("Volume should be <= 1");
            return je = fe.d.get("soundOnFromAd") ? ee : 0, null === (Me = this.liveHowl()) || void 0 === Me || Me.volume(Math.min(1, je * this._volumeMultiplier.getTotalMultipliedVal()), Qe), le
          },
          setPannerAttr: ee => {
            let {
              coneInnerAngle: je,
              coneOuterAngle: Me = 360,
              coneOuterGain: ae,
              distanceModel: Re,
              maxDistance: ne,
              panningModel: Ye,
              refDistance: re,
              rolloffFactor: oe
            } = ee;
            return this._setPannerAttr({
              id: Qe,
              coneInnerAngle: je,
              coneOuterAngle: Me,
              coneOuterGain: ae,
              distanceModel: Re,
              maxDistance: ne,
              panningModel: Ye,
              refDistance: re,
              rolloffFactor: oe
            }), le
          },
          setPosition: ee => {
            var je;
            return null === (je = this.liveHowl()) || void 0 === je || je.pos(ee[2], ee[1], ee[0], Qe), le
          },
          setMuffle: ee => {
            const je = this.liveHowl();
            return je && (0, Se.c)(je, Qe, ee), le
          }
        };
        return le
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Re.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ee) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
      }
      _setPannerAttr(ee) {
        let {
          id: Qe,
          coneInnerAngle: je = 360,
          coneOuterAngle: le = 360,
          coneOuterGain: Me = 0,
          distanceModel: ae = "inverse",
          maxDistance: Re = 1e3,
          panningModel: ne = "HRTF",
          refDistance: Ye = Ae.l,
          rolloffFactor: re = 1
        } = ee;
        const oe = this.liveHowl();
        if (null === oe) return;
        oe.pannerAttr({
          coneOuterAngle: le
        }, Qe);
        const Ke = {
          coneInnerAngle: je,
          coneOuterAngle: le,
          coneOuterGain: Me,
          distanceModel: ae,
          maxDistance: Re,
          panningModel: ne,
          refDistance: Ye,
          rolloffFactor: re
        };
        oe.pannerAttr(Ke, Qe)
      }
    }
    const ge = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ne.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, we.i.subscribe("appManagerUpdated|soundVolume", (ee => {
          const Qe = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const je of Qe) je.setGlobalVolume(ee)
        }))
      }
      play(ee, Qe) {
        var je;
        let ae, Re = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (je = (0, ie.i)()) || void 0 === je ? void 0 : je.TE,
          ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ae.h,
          Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ae.l,
          oe = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var we;
        (0, ie.i)() ? ae = !!Array.isArray(Re) || (0, re.c)(Re) !== (null === (we = (0, ie.i)()) || void 0 === we ? void 0 : we.TE): ae = !1;
        const fe = (0, le.j)(ee),
          Pe = this.loadSound(ae ? this.spatialSounds : this.stereoSounds, ee);
        if (!ae) {
          const ee = Pe.play(oe);
          return ee.setRelativeVolume(Qe), ee
        }
        const me = (0, ie.i)(),
          pe = Array.isArray(Re) ? Re : me.qL.nG(Re),
          ce = me.qL.nG(me.TE);
        if (!pe || Ke().sqrDist(pe, ce) > ne * ne) return Ge;
        let Se;
        if (!oe) {
          if (!this.spatialVoices.admit({
              group: he.has(fe) ? null : (0, Ne.f)(ee),
              loudness: (0, Ne.e)(Qe, Ke().gR(pe, ce), Ye),
              startMs: performance.now(),
              getDurationMs: () => {
                var ee, Qe;
                return null !== (ee = null === (Qe = Se) || void 0 === Qe ? void 0 : Qe.getDurationMs()) && void 0 !== ee ? ee : 0
              },
              isAlive: () => {
                var ee, Qe;
                return null !== (ee = null === (Qe = Se) || void 0 === Qe ? void 0 : Qe.isAlive()) && void 0 !== ee && ee
              },
              canStop: () => {
                var ee, Qe;
                return null !== (ee = null === (Qe = Se) || void 0 === Qe ? void 0 : Qe.stopsAtOnce()) && void 0 !== ee && ee
              },
              stop: () => {
                var ee;
                null === (ee = Se) || void 0 === ee || ee.stop()
              }
            })) return Ge
        }
        return Se = Pe.play(oe), Se.setRelativeVolume(Qe), Se.setPannerAttr({
          refDistance: Ye
        }), Se.setPosition([pe[0], pe[1] + Me.h.hP * Me.h.playerEyeToHeightRatio, pe[2]]), !oe && (0, ve.h)() && (0, ve.f)(fe, ee, pe[0] - ce[0], pe[2] - ce[2]), Se
      }
      preload(ee) {
        const Qe = (0, le.m)(ee) ? [ee] : (0, le.y)(ee);
        if (0 === Qe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
        for (const je of Qe) this.loadSound(this.stereoSounds, je)
      }
      preloadAtIdle(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe.e;
        const je = ee.filter((ee => !this.idlePreloads.has(ee)));
        for (const Me of je) this.idlePreloads.add(Me);
        const le = this.idlePreloadGeneration;
        (0, me.d)(je, {
          ...Qe,
          sj: () => le !== this.idlePreloadGeneration,
          fetchFile: ee => {
            this.idlePreloads.delete(ee);
            try {
              return this.preload(ee), Promise.resolve()
            } catch (Qe) {
              return Promise.reject(Qe)
            }
          }
        })
      }
      loadSound(ee, Qe) {
        const je = ee[Qe];
        if (je) return je;
        const Me = this.makeSound(ee, Qe);
        for (const Re of null !== (ae = (0, le.q)(Qe)) && void 0 !== ae ? ae : []) {
          var ae;
          ee[Re] || this.makeSound(ee, Re)
        }
        return Me
      }
      makeSound(ee, Qe) {
        (0, pe.h)(Qe);
        const je = new Fe(Qe);
        return je.setGlobalVolume(fe.d.get("soundVolume")), ee[Qe] = je, je
      }
      freeSoundsAfterGame() {
        (0, ce.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ee of [this.stereoSounds, this.spatialSounds])
          for (const [Qe, je] of Object.entries(ee)) !Pe.d.has((0, le.j)(Qe)) && je.loaded() && (je.unloadOnceIdle(), delete ee[Qe])
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);