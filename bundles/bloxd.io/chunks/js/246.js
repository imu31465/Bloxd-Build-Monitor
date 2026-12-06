export const id = 246;
export const ids = [246];
export const modules = {
  39372: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      GiftOpening: () => zC
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1428),
      Os = ts(12),
      zs = ts(1803),
      hs = ts(36597),
      ps = ts(5972),
      xs = ts(1766),
      Ds = ts(1679),
      qs = ts(3790),
      fs = ts(4182),
      Hs = ts(3733),
      Ts = ts(1343),
      Ms = ts(5078),
      ws = ts(1516);
    const Xs = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function As(ss) {
      let {
        wrap: Cs,
        className: ts,
        rootRef: ks,
        bodyRef: os,
        lidRef: Ps,
        seamRef: Os
      } = ss;
      const zs = Xs[Cs];
      return (0, ws.jsxs)("div", {
        className: Es()("GiftBox", `GiftBoxWrap_${Cs}`, ts),
        ref: ks,
        children: [(0, ws.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, ws.jsxs)("div", {
          className: "GiftBoxBody",
          ref: os,
          children: [(0, ws.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, ws.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [zs && (0, ws.jsx)("span", {
                className: "GiftBoxPrint",
                children: zs
              }), "blocks" === Cs && (0, ws.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, ws.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, ws.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, ws.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, ws.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, ws.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Ps,
              children: [(0, ws.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, ws.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, ws.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, ws.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, ws.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, ws.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, ws.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, ws.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Os
          })]
        })]
      })
    }
    var Ss = ts(5710),
      us = ts(4938),
      ns = ts(3571);

    function vs(ss, Cs) {
      const [ts] = Cs.cosmeticPacks;
      return void 0 !== ts ? (0, ns.h)(ts) : Cs.superDays > 0 ? ss("paymentHistory:superRankDays", {
        count: Cs.superDays
      }) : Cs.hyperDays > 0 ? ss("paymentHistory:hyperRankDays", {
        count: Cs.hyperDays
      }) : ss("paymentHistory:premiumCurrency", {
        count: Cs.premiumCurrency
      })
    }

    function ls(ss) {
      var Cs, ts;
      const {
        t: ks
      } = (0, Ps.F)(), os = us.j.find((Cs => Cs.id === ss.message));
      return {
        message: void 0 === os ? null : ks(os.key, {
          name: ss.recipientName,
          level: null !== (Cs = ss.senderLevel) && void 0 !== Cs ? Cs : 1,
          tier: null !== (ts = ss.tierLabel) && void 0 !== ts ? ts : ""
        }),
        level: null === ss.senderLevel || "levelFlex" === (null === os || void 0 === os ? void 0 : os.kind) ? null : ks("giftOpening:gifterLevel", {
          level: ss.senderLevel
        })
      }
    }

    function Vs(ss) {
      let {
        gift: Cs,
        shown: ts
      } = ss;
      const {
        t: ks
      } = (0, Ps.F)(), {
        message: os,
        level: Os
      } = ls(Cs);
      return (0, ws.jsxs)("div", {
        className: Es()("GiftOpeningCard", {
          GiftOpeningCardShown: ts
        }),
        children: [(0, ws.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: vs(ks, Cs.items)
        }), null !== os && (0, ws.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: os
        }), (0, ws.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [Cs.senderName, null !== Os && ` \xb7 ${Os}`]
        })]
      })
    }

    function Gs(ss) {
      let {
        gift: Cs
      } = ss;
      const {
        message: ts,
        level: ks
      } = ls(Cs);
      return (0, ws.jsxs)(ws.Fragment, {
        children: [null !== ts && (0, ws.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${ts}"`
        }), null !== ks && (0, ws.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: ks
        })]
      })
    }

    function as(ss) {
      let {
        gift: Cs,
        preview: ts,
        analyticsValue: ks,
        onReplay: os,
        onClose: Es
      } = ss;
      const {
        t: hs
      } = (0, Ps.F)(), {
        gameState: ps
      } = (0, Os.j)(["gameState"]), qs = !ts && Cs.items.cosmeticPacks.length > 0 && !(0, Os.d)(ps);
      return (0, ws.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [ts && (0, ws.jsxs)(xs.c, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: os,
          children: [(0, ws.jsx)(Ds.c, {
            name: "rotate-right"
          }), " ", hs("giftOpening:replay")]
        }), qs && (0, ws.jsx)(xs.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, zs.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: ks
            }), (0, ns.k)(), Es()
          },
          children: hs("general:customize")
        }), (0, ws.jsx)(xs.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !qs,
          touchPressOn: "pointerup",
          onClick: Es,
          children: hs(ts ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Fs = ts(39378);
    const Bs = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      bs = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      cs = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Ks(ss, Cs) {
      return "sting" === ss ? Bs[Cs] : bs[ss]
    }

    function Rs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Fs.e.play(Ks(ss, Cs), cs[ss]).rate(Math.pow(2, 2 * ts / 12))
      } catch (ks) {
        console.warn("[gift-opening] a sound failed to play", ks)
      }
    }
    const Ls = "cubic-bezier(0.22, 1, 0.36, 1)";
    class gs {
      constructor(ss, Cs) {
        this.parts = ss, this.options = Cs, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ss) {
        this.phase = ss, this.options.onPhase(ss)
      }
      at(ss, Cs) {
        this.timers.push(setTimeout(Cs, ss))
      }
      animate(ss, Cs, ts) {
        this.animations.push(ss.animate(Cs, {
          fill: "forwards",
          ...ts
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ss,
          reducedMotion: Cs
        } = this.options, ts = Cs ? [{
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
        this.animate(this.parts.body, ts, {
          duration: Cs ? 200 : ss.arriveMs,
          fill: "none"
        }), this.at(Cs ? 200 : ss.arriveMs, (() => {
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
        }), Rs("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ss,
          tier: Cs,
          fx: ts
        } = this.options;
        this.setPhase("charge");
        const ks = ss.wobbles,
          os = ss.burstAt,
          Es = (ss.chargeMs - 80) / ks.length,
          Ps = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / os
          }];
        ks.forEach(((ss, ts) => {
          const ks = 80 + ts * Es;
          Ps.push({
            transform: `rotate(${ss}deg) translateX(${.3*ss}px)`,
            offset: (ks + .3 * Es) / os
          }), Ps.push({
            transform: `rotate(${-ss}deg) translateX(${.3*-ss}px)`,
            offset: (ks + .75 * Es) / os
          }), this.at(ks, (() => {
            Rs("wobble", Cs, ts)
          }))
        })), Ps.push({
          transform: "rotate(0deg)",
          offset: ss.chargeMs / os
        }), Ps.push({
          transform: "scale(1.12, 0.84)",
          offset: (ss.chargeMs + 40) / os
        }), Ps.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Ps, {
          duration: os
        });
        const Os = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        ks.forEach(((ss, Cs) => {
          const ts = (Cs + 1) / (ks.length + .5);
          Os.push({
            opacity: ts,
            transform: `translate(-50%, -50%) scale(${.7+.5*ts})`,
            offset: (80 + (Cs + 1) * Es) / os
          })
        })), Os.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Os, {
          duration: os,
          easing: "linear"
        });
        const zs = this.parts.box.querySelector(".GiftBoxCracks");
        zs && this.animate(zs, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: os,
          easing: "steps(3, end)"
        });
        const {
          x: hs,
          y: ps
        } = this.boxCentre();
        null === ts || void 0 === ts || ts.charge(hs, ps, ss.chargeMs), this.at(os, (() => {
          this.burst(os)
        }))
      }
      boxCentre() {
        const ss = this.parts.box.getBoundingClientRect();
        return {
          x: ss.left + ss.width / 2,
          y: ss.top + .45 * ss.height,
          floorY: ss.bottom
        }
      }
      burst(ss) {
        const {
          timeline: Cs,
          tier: ts,
          fx: ks
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const os = Cs => Math.max(0, Cs - ss),
          Es = {
            duration: 620,
            easing: Ls
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Es);
        for (const hs of this.parts.lid.querySelectorAll(":scope > *")) this.animate(hs, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Es);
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
            easing: Ls
          }), Cs.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Cs.flashAlpha,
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
            easing: Ls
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
            easing: Ls
          }), Cs.kickPx > 0) {
          const ss = Cs.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ss}px, ${-ss}px)`
          }, {
            transform: `translate(${.7*-ss}px, ${.5*ss}px)`
          }, {
            transform: `translate(${.4*ss}px, ${.3*ss}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Rs("pop", ts), Rs("sparkle", ts, 2);
        const {
          x: Ps,
          y: Os,
          floorY: zs
        } = this.boxCentre();
        null === ks || void 0 === ks || ks.burst(Ps, Os, Cs.burstParticles, zs), this.at(os(Cs.revealAt), (() => {
          this.reveal()
        })), this.at(os(Cs.cardAt), (() => {
          this.setPhase("card")
        })), this.at(os(Cs.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ss,
          tier: Cs,
          fx: ts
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
          easing: Ls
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
        }), Rs("sting", Cs), null === ts || void 0 === ts || ts.linger(this.boxCentre().x, ss.buttonsAt - ss.revealAt + 1500, ss.rain)
      }
      skip() {
        var ss;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ss = this.options.fx) || void 0 === ss || ss.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ss of this.animations) ss.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const Us = {
      2: 500,
      3: 1200
    };
    const ys = {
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

    function Ws(ss) {
      const Cs = ys[ss];
      return {
        ...Cs,
        burstAt: Cs.chargeMs + Cs.hitStopMs
      }
    }
    const is = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function rs(ss, Cs, ts) {
      const ks = document.createElement("canvas"),
        os = Math.ceil(ss * Cs);
      ks.width = os, ks.height = os;
      const Es = ks.getContext("2d");
      return Es && ts(Es, os), {
        image: ks
      }
    }

    function Zs(ss, Cs) {
      return rs(16, Cs, ((Cs, ts) => {
        Cs.fillStyle = ss, Cs.fillRect(.3 * ts, 0, .4 * ts, ts)
      }))
    }

    function Qs(ss, Cs, ts) {
      return rs(14, ts, ((ts, ks) => {
        ts.fillStyle = Cs, ts.fillRect(0, 0, ks, ks), ts.fillStyle = ss, ts.fillRect(0, 0, ks, .35 * ks)
      }))
    }

    function Is(ss, Cs) {
      return rs(18, Cs, ((Cs, ts) => {
        Cs.fillStyle = ss, Cs.beginPath(), Cs.moveTo(ts / 2, 0), Cs.lineTo(.85 * ts, .55 * ts), Cs.lineTo(ts / 2, ts), Cs.lineTo(.2 * ts, .45 * ts), Cs.closePath(), Cs.fill(), Cs.fillStyle = "rgba(255,255,255,0.55)", Cs.beginPath(), Cs.moveTo(ts / 2, 0), Cs.lineTo(.6 * ts, .5 * ts), Cs.lineTo(.2 * ts, .45 * ts), Cs.closePath(), Cs.fill()
      }))
    }

    function Ys(ss, Cs) {
      return rs(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Cs, ((Cs, ts) => {
        const ks = ts / 2;
        Cs.fillStyle = ss, Cs.beginPath();
        for (let ss = 0; ss < 10; ss++) {
          const ts = ss % 2 === 0 ? ks : .45 * ks,
            os = -Math.PI / 2 + ss * Math.PI / 5;
          Cs.lineTo(ks + Math.cos(os) * ts, ks + Math.sin(os) * ts)
        }
        Cs.closePath(), Cs.fill()
      }))
    }

    function ds(ss, Cs) {
      return rs(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Cs, ((Cs, ts) => {
        const ks = Cs.createRadialGradient(ts / 2, ts / 2, 0, ts / 2, ts / 2, ts / 2);
        ks.addColorStop(0, "rgba(255,255,255,1)"), ks.addColorStop(.25, ss), ks.addColorStop(1, "rgba(0,0,0,0)"), Cs.fillStyle = ks, Cs.fillRect(0, 0, ts, ts)
      }))
    }
    const es = {
      classic: ss => [Zs("#e63946", ss), Zs("#ffffff", ss), Zs("#ffd166", ss), Zs("#2a9d8f", ss), Ys("#ffd166", ss, 14)],
      blocks: ss => [Qs("#6abe30", "#8a5a33", ss), Qs("#8a5a33", "#6d4426", ss), Qs("#9da3a6", "#7b8083", ss), Qs("#7ff3f0", "#3fb7c0", ss)],
      gems: ss => [Is("#b673ff", ss), Is("#ff7ad9", ss), Is("#6fe0ff", ss), Is("#ffffff", ss)],
      stars: ss => [Ys("#fff6b0", ss), Ys("#ffffff", ss, 14), Ys("#9fd0ff", ss, 12), ds("#9fd0ff", ss, 16)],
      legend: ss => [Zs("#ffc83d", ss), Zs("#ff5d8f", ss), Zs("#5ab8ff", ss), Zs("#7cf29a", ss), Ys("#ffc83d", ss), Ys("#fff4c2", ss, 14)],
      sweater: ss => [ds("#ffffff", ss, 18), ds("#dff3ff", ss, 12), Ys("#ffffff", ss, 12)],
      festive: ss => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Cs => function(ss, Cs) {
        return rs(26, Cs, ((Cs, ts) => {
          Cs.font = `${Math.round(.8*ts)}px sans-serif`, Cs.textAlign = "center", Cs.textBaseline = "middle", Cs.fillText(ss, ts / 2, ts / 2 + .05 * ts)
        }))
      }(Cs, ss)))
    };
    const Ns = {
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

    function ms(ss) {
      let [Cs, ts] = ss;
      return Cs + Math.random() * (ts - Cs)
    }

    function sC(ss) {
      return ss[Math.floor(Math.random() * ss.length)]
    }
    class CC {
      constructor(ss, Cs) {
        var ts, ks, os;
        this.canvas = ss, this.options = Cs, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.kD = ss => {
          const Cs = Math.min(ss - this.lastAt, 50);
          this.lastAt = ss, this.spawnLingering(Cs), this.step(Cs), this.draw();
          const ts = ss < this.embersUntil || ss < this.rainUntil;
          this.frame = this.particles.length > 0 || ts ? requestAnimationFrame(this.kD) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ss.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Cs.phone ? 1.5 : 2), this.sprites = (ts = Cs.wrap, ks = is[Cs.tier], os = this.scale, {
          burst: es[ts](os),
          spark: ds(ks, os),
          rain: [Ys("#ffc83d", os, 16), Zs("#ffc83d", os), Zs("#fff1b8", os)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ss,
          clientHeight: Cs
        } = this.canvas;
        this.canvas.width = Math.round(ss * this.scale), this.canvas.height = Math.round(Cs * this.scale)
      }
      count(ss) {
        return Math.round(this.options.phone ? ss / 2 : ss)
      }
      add(ss) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          YM: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ss.x,
          fromY: ss.y,
          toX: ss.x,
          toY: ss.y,
          floorY: 1 / 0,
          additive: !1,
          ...ss,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ss, Cs, ts) {
        for (let ks = 0; ks < this.count(18 + 8 * this.options.tier); ks++) {
          const ks = Math.random() * Math.PI * 2,
            os = ms([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ss,
            y: Cs,
            fromX: ss + Math.cos(ks) * os,
            fromY: Cs + Math.sin(ks) * os,
            size: ms([.5, 1]),
            lifeMs: ts * ms([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ss, Cs, ts, ks) {
        const os = Ns[this.options.wrap];
        for (let Es = 0; Es < this.count(ts); Es++) {
          const ts = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Es = ms(os.speed);
          this.add({
            sprite: sC(this.sprites.burst),
            x: ss + 30 * (Math.random() - .5),
            y: Cs,
            vx: Math.cos(ts) * Es,
            YM: Math.sin(ts) * Es,
            gravity: os.gravity,
            drag: os.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: os.flutter ? ms([8, 16]) : 0,
            size: ms([.7, 1.15]),
            lifeMs: ms(os.lifeMs),
            floorY: os.bounce ? ks : 1 / 0
          })
        }
        for (let Es = 0; Es < this.count(16 + 8 * this.options.tier); Es++) {
          const ts = Math.random() * Math.PI * 2,
            ks = ms([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ss,
            y: Cs,
            vx: Math.cos(ts) * ks,
            YM: Math.sin(ts) * ks,
            gravity: 200,
            drag: .05,
            size: ms([.4, .9]),
            lifeMs: ms([350, 700]),
            additive: !0
          })
        }
      }
      linger(ss, Cs, ts) {
        const ks = performance.now();
        this.embersX = ss, this.embersUntil = ks + Cs, this.rainUntil = ts ? ks + Math.min(Cs, 1800) : 0, this.wake()
      }
      spawnLingering(ss) {
        const {
          clientWidth: Cs,
          clientHeight: ts
        } = this.canvas, ks = performance.now(), os = (ks < this.embersUntil ? this.count(14) : 0) + (ks < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += os * ss / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, ks < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: sC(this.sprites.rain),
          x: Math.random() * Cs,
          y: -20,
          vx: 60 * (Math.random() - .5),
          YM: ms([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: ms([6, 12]),
          size: ms([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Cs, 420),
          y: ts * ms([.55, .8]),
          vx: 20 * (Math.random() - .5),
          YM: -ms([30, 70]),
          drag: .6,
          size: ms([.3, .6]),
          lifeMs: ms([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ss;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ss = this.context) || void 0 === ss || ss.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.kD), this.canvas.style.visibility = "visible")
      }
      step(ss) {
        const Cs = ss / 1e3;
        let ts = 0;
        for (const ks of this.particles)
          if (ks.ageMs += ss, !(ks.ageMs >= ks.lifeMs)) {
            if ("converge" === ks.motion) {
              const ss = ks.ageMs / ks.lifeMs,
                Cs = ss * ss * ss;
              ks.x = ks.fromX + (ks.toX - ks.fromX) * Cs, ks.y = ks.fromY + (ks.toY - ks.fromY) * Cs
            } else {
              const ss = Math.pow(1 - ks.drag, Cs);
              ks.vx *= ss, ks.YM = ks.YM * ss + ks.gravity * Cs, ks.x += ks.vx * Cs, ks.y += ks.YM * Cs, ks.y > ks.floorY && ks.YM > 0 && (ks.y = ks.floorY, ks.YM *= -.35, ks.vx *= .6, ks.floorY = 1 / 0)
            }
            ks.rotation += ks.spin * Cs, ks.flutter += ks.flutterSpeed * Cs, this.particles[ts++] = ks
          } this.particles.length = ts
      }
      draw() {
        const ss = this.context;
        if (ss) {
          ss.setTransform(1, 0, 0, 1, 0, 0), ss.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Cs of this.particles) {
            const ts = Cs.ageMs / Cs.lifeMs,
              ks = "converge" === Cs.motion ? .35 + .65 * ts : Math.min(1, 4 * (1 - ts)),
              os = Cs.size,
              Es = Math.cos(Cs.rotation) * os,
              Ps = Math.sin(Cs.rotation) * os,
              Os = 0 === Cs.flutterSpeed ? 1 : Math.cos(Cs.flutter);
            ss.globalAlpha = ks, ss.globalCompositeOperation = Cs.additive ? "lighter" : "source-over", ss.setTransform(Es * Os, Ps * Os, -Ps, Es, Cs.x * this.scale, Cs.y * this.scale);
            const {
              image: zs
            } = Cs.sprite;
            ss.drawImage(zs, -zs.width / 2, -zs.height / 2)
          }
          ss.globalAlpha = 1, ss.globalCompositeOperation = "source-over"
        }
      }
    }
    var tC = ts(3712),
      kC = ts(1893),
      oC = ts(1902),
      EC = ts(3505);
    var PC = ts(5040);
    const OC = 5e3;

    function zC(ss) {
      let {
        request: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ps.F)(), {
        userContext: os
      } = (0, Ts.b)(), {
        gift: Xs,
        preview: ns
      } = Cs, {
        isTouchScreen: vs
      } = (0, Os.j)(["isTouchScreen"]), ls = function(ss) {
        var Cs;
        const ts = us.k.find((Cs => Cs.id === ss));
        return null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.id) && void 0 !== Cs ? Cs : "classic"
      }(Xs.wrap), Bs = (bs = Xs.gems) >= Us[3] ? 3 : bs >= Us[2] ? 2 : 1;
      var bs;
      const cs = `${ls}:t${Bs}`,
        [Rs] = (0, ks.useState)((() => function(ss, Cs) {
          const [ts] = ss.cosmeticPacks;
          let ks = null;
          if ((0, tC.h)(ss) ? ks = "rank" : void 0 === ts && ss.premiumCurrency > 0 && (ks = "gems"), void 0 === ts) return {
            cosmetics: Cs,
            badge: ks
          };
          const os = (0, kC.e)(ts),
            Es = void 0 === os ? void 0 : oC.d[os];
          if (void 0 !== Es) return {
            cosmetics: Es.cosmetics,
            badge: ks
          };
          const Ps = {
              ...Cs
            },
            Os = new Set;
          for (const zs of (0, EC.j)(ts)) {
            const [ss, Cs] = zs.split("|");
            Os.has(ss) || (Os.add(ss), Ps[ss] = Cs)
          }
          return {
            cosmetics: Ps,
            badge: ks
          }
        }(Xs.items, {
          ...os.getPlayerCosmetics()
        }))),
        [Ls, ys] = (0, ks.useState)("arrive"),
        [rs, Zs] = (0, ks.useState)(0),
        [Qs, Is] = (0, ks.useState)(!1),
        [Ys, ds] = (0, ks.useState)(!1),
        [es, Ns] = (0, ks.useState)(!1),
        ms = (0, ks.useRef)(null),
        sC = (0, ks.useRef)(null),
        zC = {
          box: (0, ks.useRef)(null),
          body: (0, ks.useRef)(null),
          lid: (0, ks.useRef)(null),
          seam: (0, ks.useRef)(null),
          character: (0, ks.useRef)(null),
          ring: (0, ks.useRef)(null),
          beam: (0, ks.useRef)(null),
          flash: (0, ks.useRef)(null),
          shake: (0, ks.useRef)(null),
          canvas: (0, ks.useRef)(null)
        };
      (0, Ms.f)("paused"), (0, ks.useEffect)((() => {
        const ss = setTimeout((() => {
          Ns(!0)
        }), OC);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, ks.useEffect)((() => {
        const ss = (0, PC.b)(),
          ts = zC.canvas.current,
          ks = ts && !ss ? new CC(ts, {
            wrap: ls,
            tier: Bs,
            phone: vs
          }) : null,
          os = () => {
            null === ks || void 0 === ks || ks.resize()
          };
        window.addEventListener("resize", os),
          function(ss) {
            for (const Cs of ["wobble", "pop", "sparkle", "sting"]) Fs.e.preload(Ks(Cs, ss))
          }(Bs), ys("arrive");
        const Es = new gs({
          box: zC.box.current,
          body: zC.body.current,
          lid: zC.lid.current,
          seam: zC.seam.current,
          character: zC.character.current,
          ring: zC.ring.current,
          beam: zC.beam.current,
          flash: zC.flash.current,
          shake: zC.shake.current
        }, {
          tier: Bs,
          timeline: Ws(Bs),
          reducedMotion: ss,
          fx: ks,
          onPhase: ys,
          onOpened: () => {
            var ss;
            ns || ((0, zs.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: cs
            }), null === (ss = Cs.onOpened) || void 0 === ss || ss.call(Cs))
          }
        });
        return sC.current = Es, Es.arrive(), () => {
          window.removeEventListener("resize", os), Es.dispose(), ks && (! function(ss) {
            if (ss.frameMs.length < 10) return;
            const Cs = [...ss.frameMs].sort(((ss, Cs) => ss - Cs)),
              ts = {
                frames: Cs.length,
                medianFps: Math.round(1e3 / Math.max(Cs[Math.floor(Cs.length / 2)], 1)),
                p95FrameMs: Math.round(Cs[Math.floor(.95 * Cs.length)])
              };
            window.giftOpeningFrames = ts, console.info("[gift-opening] frames", ts)
          }(ks), ks.stop())
        }
      }), [rs]);
      const hC = () => {
          (0, Ss.e)(Cs)
        },
        pC = () => {
          var ss;
          ns || (0, zs.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${cs}:${Ls}`
          }), null === (ss = sC.current) || void 0 === ss || ss.skip()
        },
        xC = Qs || Ys || es,
        DC = "arrive" === Ls || "wait" === Ls || "charge" === Ls,
        qC = "charge" === Ls || "reveal" === Ls || "card" === Ls || "wait" === Ls && xC,
        fC = {
          "--gift-tier": is[Bs]
        };
      return (0, ws.jsx)(ps.c, {
        className: "GiftOpeningScreen",
        close: "done" === Ls ? hC : qC ? pC : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, ws.jsxs)("div", {
          className: Es()("GiftOpening", `GiftOpeningTier${Bs}`, `GiftOpeningPhase_${Ls}`, {
            GiftOpeningDrawn: Qs
          }),
          style: fC,
          ref: zC.shake,
          children: [(0, ws.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, ws.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, ws.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, ws.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: zC.beam
            }), (0, ws.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: zC.character,
              children: [(0, ws.jsx)(ks.Suspense, {
                fallback: null,
                children: (0, ws.jsx)(fs.c, {
                  ref: ms,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: DC ? null : hs.d.store.yaw,
                  onNoWebGl: () => {
                    ds(!0)
                  },
                  onReady: () => {
                    var ss, Cs;
                    null === (ss = ms.current) || void 0 === ss || ss.resetCamera(), null === (Cs = ms.current) || void 0 === Cs || Cs.setAllCosmetics(Rs.cosmetics)
                  },
                  onDrawn: () => {
                    Is(!0)
                  }
                })
              }), (Ys || !DC && !Qs) && (0, ws.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, ws.jsx)(Hs.b, {
                  cosmetics: Rs.cosmetics
                })
              }), Rs.badge && (0, ws.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Rs.badge ? (0, ws.jsx)(qs.c, {}) : (0, ws.jsx)(Ds.c, {
                  name: "bolt"
                })
              })]
            }), (0, ws.jsx)(As, {
              wrap: ls,
              className: Es()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Ls
              }),
              rootRef: zC.box,
              bodyRef: zC.body,
              lidRef: zC.lid,
              seamRef: zC.seam
            }), (0, ws.jsx)("div", {
              className: "GiftOpeningRing",
              ref: zC.ring
            })]
          }), (0, ws.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: zC.canvas
          }), (0, ws.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: zC.flash
          }), DC && (0, ws.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, ws.jsx)("div", {
              className: "SmallTextBold",
              children: ts("giftOpening:sentYou", {
                name: Xs.senderName
              })
            }), (0, ws.jsx)(Gs, {
              gift: Xs
            })]
          }), "wait" === Ls && xC && (0, ws.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: ts("giftOpening:tapToOpen")
          }), (0, ws.jsx)(Vs, {
            gift: Xs,
            shown: "card" === Ls || "done" === Ls
          }), "done" !== Ls && (0, ws.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": ts("giftOpening:tapToOpen"),
            onClick: () => {
              var ss;
              ("wait" !== Ls || xC) && (null === (ss = sC.current) || void 0 === ss || ss.tap())
            }
          }), qC && (0, ws.jsxs)(xs.d, {
            className: "GiftOpeningSkip",
            onClick: pC,
            children: [ts("giftOpening:skip"), " ", (0, ws.jsx)(Ds.c, {
              name: "arrow-right"
            })]
          }), "done" === Ls && (0, ws.jsx)(as, {
            gift: Xs,
            preview: ns,
            analyticsValue: cs,
            onReplay: () => {
              Zs(rs + 1)
            },
            onClose: hC
          })]
        })
      })
    }
  },
  36610: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    const ks = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      os = {
        ...ks,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Es = {
        player: ks,
        store: os,
        showcase: {
          ...os,
          target: [0, 1.9, 0]
        }
      }
  },
  36605: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os.d,
      d: () => Es,
      e: () => hs
    });
    var ks = ts(1902),
      os = ts(36610);

    function Es(ss) {
      var Cs;
      return {
        ...os.d.store,
        yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
      }
    }

    function Ps(ss, Cs) {
      ss instanceof Promise ? ss.then(Cs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Cs(ss)
    }
    class Os {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Cs;
        this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
      }
      resize(ss, Cs) {
        var ts;
        this.size = {
          width: ss,
          height: Cs
        }, null === (ts = this.opened) || void 0 === ts || ts.resize(ss, Cs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class zs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Cs) {
        var ts;
        null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
      }
      setNametag(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
      }
      playEmote(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.playEmote(ss)
      }
      setOrbit(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Cs;
        await this.ready, await (null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        this.size = ts, null === (ss = this.opened) || void 0 === ss || ss.resize(...ts)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const hs = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new Os(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Os(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Os(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Cs) {
        return new zs(this.current().openCharacter(ss, Cs))
      }
    }
  },
  36597: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.b,
      f: () => ks.d,
      g: () => ks.e
    });
    var ks = ts(36605);
    class os {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Es {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(98), ts.e(186)]).then((() => ts(44609))))), this.characterScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(176), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(242), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(269), ts.e(98), ts.e(304), ts.e(184)]).then((() => ts(44712)))))
      }
      openMob(ss) {
        return this.mobScene.run((Cs => Cs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Cs => Cs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Cs => Cs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Cs) {
        return this.characterScene.run((ts => ts.openCharacterPreview(ss, Cs)))
      }
    }
    ks.e.setDefaultHost((() => new Es))
  },
  39407: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      d: () => hs,
      f: () => Ps,
      h: () => Os
    });
    var ks = ts(707),
      os = ts(2808);

    function Es(ss) {
      return ss === (0, os.e)().bY ? (0, os.e)().RY : ss
    }

    function Ps(ss, Cs) {
      const ts = Es(Cs);
      return String(ts) === String(ss.RY) ? ss.RY : ts
    }

    function Os(ss) {
      return !(0, ks.N)(ss) && Es(ss) === (0, os.e)().RY
    }
    const zs = "gravity";

    function hs() {
      return (0, os.e)().physics[zs][1]
    }
  },
  39378: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Vs
    });
    var ks = ts(39381),
      os = ts(831),
      Es = ts(6727),
      Ps = ts(39390),
      Os = ts(39399),
      zs = ts(39471),
      hs = ts(39407),
      ps = ts(416),
      xs = ts.n(ps),
      Ds = ts(2808),
      qs = ts(39467),
      fs = ts(14),
      Hs = ts(12),
      Ts = ts(39414),
      Ms = ts(39421),
      ws = ts(39427),
      Xs = ts(39432),
      As = ts(39447),
      Ss = ts(39456),
      us = ts(39462);
    const ns = new Set(["note"]);
    const vs = {
      stop: () => vs,
      fade: () => vs,
      rate: () => vs,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => vs,
      setPannerAttr: () => vs,
      setPosition: () => vs,
      setMuffle: () => vs
    };
    class ls {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new zs.h, this._howl = (0, Os.countDecodesAs)(new Es.Howl({
          src: [...(0, ks.q)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = this._howl.play(Ps.b);
        ss && this._howl.loop(!0, Cs);
        let ts = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Cs);
        const ks = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(Cs), ks
          },
          fade: (ss, ts, os) => {
            var Es;
            return null === (Es = this.liveHowl()) || void 0 === Es || Es.fade(ss, ts, os, Cs), ks
          },
          rate: ss => {
            var ts;
            return null === (ts = this.liveHowl()) || void 0 === ts || ts.rate(ss, Cs), ks
          },
          stopsAtOnce: () => this._howl.playing(Cs) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(Cs);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(Cs) ? 1e3 * this._howl.duration(Cs) / this._howl.rate(Cs) : 0,
          getVolume: () => ts * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => ts,
          setRelativeVolume: ss => {
            var os;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return ts = Hs.c.get("soundOnFromAd") ? ss : 0, null === (os = this.liveHowl()) || void 0 === os || os.volume(Math.min(1, ts * this._volumeMultiplier.getTotalMultipliedVal()), Cs), ks
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: ts,
              coneOuterAngle: os = 360,
              coneOuterGain: Es,
              distanceModel: Ps,
              maxDistance: Os,
              panningModel: zs,
              refDistance: hs,
              rolloffFactor: ps
            } = ss;
            return this._setPannerAttr({
              id: Cs,
              coneInnerAngle: ts,
              coneOuterAngle: os,
              coneOuterGain: Es,
              distanceModel: Ps,
              maxDistance: Os,
              panningModel: zs,
              refDistance: hs,
              rolloffFactor: ps
            }), ks
          },
          setPosition: ss => {
            var ts;
            return null === (ts = this.liveHowl()) || void 0 === ts || ts.pos(ss[2], ss[1], ss[0], Cs), ks
          },
          setMuffle: ss => {
            const ts = this.liveHowl();
            return ts && (0, us.c)(ts, Cs, ss), ks
          }
        };
        return ks
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ps.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: Cs,
          coneInnerAngle: ts = 360,
          coneOuterAngle: ks = 360,
          coneOuterGain: os = 0,
          distanceModel: Es = "inverse",
          maxDistance: Ps = 1e3,
          panningModel: Os = "HRTF",
          refDistance: zs = qs.j,
          rolloffFactor: hs = 1
        } = ss;
        const ps = this.liveHowl();
        if (null === ps) return;
        ps.pannerAttr({
          coneOuterAngle: ks
        }, Cs);
        const xs = {
          coneInnerAngle: ts,
          coneOuterAngle: ks,
          coneOuterGain: os,
          distanceModel: Es,
          maxDistance: Ps,
          panningModel: Os,
          refDistance: zs,
          rolloffFactor: hs
        };
        ps.pannerAttr(xs, Cs)
      }
    }
    const Vs = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ts.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fs.j.subscribe("appManagerUpdated|soundVolume", (ss => {
          const Cs = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const ts of Cs) ts.setGlobalVolume(ss)
        }))
      }
      play(ss, Cs) {
        var ts;
        let Es, Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (ts = (0, Ds.e)()) || void 0 === ts ? void 0 : ts.RY,
          Os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qs.f,
          zs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qs.j,
          ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var fs;
        (0, Ds.e)() ? Es = !!Array.isArray(Ps) || (0, hs.b)(Ps) !== (null === (fs = (0, Ds.e)()) || void 0 === fs ? void 0 : fs.RY): Es = !1;
        const Hs = (0, ks.i)(ss),
          Ms = this.loadSound(Es ? this.spatialSounds : this.stereoSounds, ss);
        if (!Es) {
          const ss = Ms.play(ps);
          return ss.setRelativeVolume(Cs), ss
        }
        const ws = (0, Ds.e)(),
          Xs = Array.isArray(Ps) ? Ps : ws.jF.cV(Ps),
          As = ws.jF.cV(ws.RY);
        if (!Xs || xs().sqrDist(Xs, As) > Os * Os) return vs;
        let us;
        if (!ps) {
          if (!this.spatialVoices.admit({
              group: ns.has(Hs) ? null : (0, Ts.g)(ss),
              loudness: (0, Ts.f)(Cs, xs().kx(Xs, As), zs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, Cs;
                return null !== (ss = null === (Cs = us) || void 0 === Cs ? void 0 : Cs.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, Cs;
                return null !== (ss = null === (Cs = us) || void 0 === Cs ? void 0 : Cs.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, Cs;
                return null !== (ss = null === (Cs = us) || void 0 === Cs ? void 0 : Cs.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = us) || void 0 === ss || ss.stop()
              }
            })) return vs
        }
        return us = Ms.play(ps), us.setRelativeVolume(Cs), us.setPannerAttr({
          refDistance: zs
        }), us.setPosition([Xs[0], Xs[1] + os.f.yM * os.f.playerEyeToHeightRatio, Xs[2]]), !ps && (0, Ss.h)() && (0, Ss.f)(Hs, ss, Xs[0] - As[0], Xs[2] - As[2]), us
      }
      preload(ss) {
        const Cs = (0, ks.m)(ss) ? [ss] : (0, ks.t)(ss);
        if (0 === Cs.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const ts of Cs) this.loadSound(this.stereoSounds, ts)
      }
      preloadAtIdle(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs.b;
        const ts = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const os of ts) this.idlePreloads.add(os);
        const ks = this.idlePreloadGeneration;
        (0, ws.c)(ts, {
          ...Cs,
          kC: () => ks !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (Cs) {
              return Promise.reject(Cs)
            }
          }
        })
      }
      loadSound(ss, Cs) {
        const ts = ss[Cs];
        if (ts) return ts;
        const os = this.makeSound(ss, Cs);
        for (const Ps of null !== (Es = (0, ks.n)(Cs)) && void 0 !== Es ? Es : []) {
          var Es;
          ss[Ps] || this.makeSound(ss, Ps)
        }
        return os
      }
      makeSound(ss, Cs) {
        (0, Xs.d)(Cs);
        const ts = new ls(Cs);
        return ts.setGlobalVolume(Hs.c.get("soundVolume")), ss[Cs] = ts, ts
      }
      freeSoundsAfterGame() {
        (0, As.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [Cs, ts] of Object.entries(ss)) !Ms.d.has((0, ks.i)(Cs)) && ts.loaded() && (ts.unloadOnceIdle(), delete ss[Cs])
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);