export const id = 257;
export const ids = [257];
export const modules = {
  40172: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      GiftOpening: () => jw
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1389),
      Ks = Gs(22),
      bs = Gs(1781),
      os = Gs(37408),
      Zs = Gs(6336),
      Us = Gs(1733),
      Ps = Gs(1656),
      xs = Gs(3850),
      qs = Gs(4416),
      ks = Gs(3841),
      Qs = Gs(1311),
      Ms = Gs(5465),
      ls = Gs(1481);
    const Cs = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function ms(ss) {
      let {
        wrap: ws,
        className: Gs,
        rootRef: us,
        bodyRef: ns,
        lidRef: Es,
        seamRef: Ks
      } = ss;
      const bs = Cs[ws];
      return (0, ls.jsxs)("div", {
        className: cs()("GiftBox", `GiftBoxWrap_${ws}`, Gs),
        ref: us,
        children: [(0, ls.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, ls.jsxs)("div", {
          className: "GiftBoxBody",
          ref: ns,
          children: [(0, ls.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, ls.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [bs && (0, ls.jsx)("span", {
                className: "GiftBoxPrint",
                children: bs
              }), "blocks" === ws && (0, ls.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, ls.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, ls.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, ls.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, ls.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, ls.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Es,
              children: [(0, ls.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, ls.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, ls.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, ls.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, ls.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, ls.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, ls.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, ls.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Ks
          })]
        })]
      })
    }
    var gs = Gs(6069),
      rs = Gs(4562),
      Ds = Gs(3674);

    function ys(ss, ws) {
      const [Gs] = ws.cosmeticPacks;
      return void 0 !== Gs ? (0, Ds.j)(Gs) : ws.superDays > 0 ? ss("paymentHistory:superRankDays", {
        count: ws.superDays
      }) : ws.hyperDays > 0 ? ss("paymentHistory:hyperRankDays", {
        count: ws.hyperDays
      }) : void 0 !== ws.seasonPassLevel ? ss("paymentHistory:seasonPassLevel", {
        level: ws.seasonPassLevel
      }) : ss("paymentHistory:premiumCurrency", {
        count: ws.premiumCurrency
      })
    }

    function Fs(ss) {
      var ws, Gs;
      const {
        t: us
      } = (0, Es.B)(), ns = (0, rs.e)(null !== (ws = ss.message) && void 0 !== ws ? ws : "");
      return null === ns ? null : us(ns.key, {
        name: ss.recipientName,
        tier: null !== (Gs = ss.tierLabel) && void 0 !== Gs ? Gs : ""
      })
    }

    function zs(ss) {
      let {
        gift: ws,
        shown: Gs
      } = ss;
      const {
        t: us
      } = (0, Es.B)(), ns = Fs(ws);
      return (0, ls.jsxs)("div", {
        className: cs()("GiftOpeningCard", {
          GiftOpeningCardShown: Gs
        }),
        children: [(0, ls.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: ys(us, ws.items)
        }), null !== ns && (0, ls.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: ns
        }), (0, ls.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: ws.senderName
        })]
      })
    }

    function Os(ss) {
      let {
        gift: ws
      } = ss;
      const Gs = Fs(ws);
      return null === Gs ? null : (0, ls.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Gs}"`
      })
    }

    function Is(ss) {
      let {
        gift: ws,
        preview: Gs,
        analyticsValue: us,
        onReplay: ns,
        onClose: cs
      } = ss;
      const {
        t: os
      } = (0, Es.B)(), {
        gameState: Zs
      } = (0, Ks.t)(["gameState"]), xs = !Gs && ws.items.cosmeticPacks.length > 0 && !(0, Ks.i)(Zs);
      return (0, ls.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Gs && (0, ls.jsxs)(Us.h, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: ns,
          children: [(0, ls.jsx)(Ps.e, {
            name: "rotate-right"
          }), " ", os("giftOpening:replay")]
        }), xs && (0, ls.jsx)(Us.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, bs.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: us
            }), (0, Ds.p)(), cs()
          },
          children: os("general:customize")
        }), (0, ls.jsx)(Us.h, {
          className: "GiftOpeningButton",
          padDefaultFocus: !xs,
          touchPressOn: "pointerup",
          onClick: cs,
          children: os(Gs ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var es = Gs(40176);
    const Bs = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Hs = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Ts = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function hs(ss, ws) {
      return "sting" === ss ? Bs[ws] : Hs[ss]
    }

    function Ss(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        es.c.play(hs(ss, ws), Ts[ss]).rate(Math.pow(2, 2 * Gs / 12))
      } catch (us) {
        console.warn("[gift-opening] a sound failed to play", us)
      }
    }
    const ts = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Rs {
      constructor(ss, ws) {
        this.parts = ss, this.options = ws, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ss) {
        this.phase = ss, this.options.onPhase(ss)
      }
      at(ss, ws) {
        this.timers.push(setTimeout(ws, ss))
      }
      animate(ss, ws, Gs) {
        this.animations.push(ss.animate(ws, {
          fill: "forwards",
          ...Gs
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ss,
          reducedMotion: ws
        } = this.options, Gs = ws ? [{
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
        this.animate(this.parts.body, Gs, {
          duration: ws ? 200 : ss.arriveMs,
          fill: "none"
        }), this.at(ws ? 200 : ss.arriveMs, (() => {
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
        }), Ss("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ss,
          tier: ws,
          fx: Gs
        } = this.options;
        this.setPhase("charge");
        const us = ss.wobbles,
          ns = ss.burstAt,
          cs = (ss.chargeMs - 80) / us.length,
          Es = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / ns
          }];
        us.forEach(((ss, Gs) => {
          const us = 80 + Gs * cs;
          Es.push({
            transform: `rotate(${ss}deg) translateX(${.3*ss}px)`,
            offset: (us + .3 * cs) / ns
          }), Es.push({
            transform: `rotate(${-ss}deg) translateX(${.3*-ss}px)`,
            offset: (us + .75 * cs) / ns
          }), this.at(us, (() => {
            Ss("wobble", ws, Gs)
          }))
        })), Es.push({
          transform: "rotate(0deg)",
          offset: ss.chargeMs / ns
        }), Es.push({
          transform: "scale(1.12, 0.84)",
          offset: (ss.chargeMs + 40) / ns
        }), Es.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Es, {
          duration: ns
        });
        const Ks = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        us.forEach(((ss, ws) => {
          const Gs = (ws + 1) / (us.length + .5);
          Ks.push({
            opacity: Gs,
            transform: `translate(-50%, -50%) scale(${.7+.5*Gs})`,
            offset: (80 + (ws + 1) * cs) / ns
          })
        })), Ks.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Ks, {
          duration: ns,
          easing: "linear"
        });
        const bs = this.parts.box.querySelector(".GiftBoxCracks");
        bs && this.animate(bs, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: ns,
          easing: "steps(3, end)"
        });
        const {
          x: os,
          y: Zs
        } = this.boxCentre();
        null === Gs || void 0 === Gs || Gs.charge(os, Zs, ss.chargeMs), this.at(ns, (() => {
          this.burst(ns)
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
          timeline: ws,
          tier: Gs,
          fx: us
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const ns = ws => Math.max(0, ws - ss),
          cs = {
            duration: 620,
            easing: ts
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], cs);
        for (const os of this.parts.lid.querySelectorAll(":scope > *")) this.animate(os, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], cs);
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
            easing: ts
          }), ws.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: ws.flashAlpha,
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
            easing: ts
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
            easing: ts
          }), ws.kickPx > 0) {
          const ss = ws.kickPx;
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
        Ss("pop", Gs), Ss("sparkle", Gs, 2);
        const {
          x: Es,
          y: Ks,
          floorY: bs
        } = this.boxCentre();
        null === us || void 0 === us || us.burst(Es, Ks, ws.burstParticles, bs), this.at(ns(ws.revealAt), (() => {
          this.reveal()
        })), this.at(ns(ws.cardAt), (() => {
          this.setPhase("card")
        })), this.at(ns(ws.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ss,
          tier: ws,
          fx: Gs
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
          easing: ts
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
        }), Ss("sting", ws), null === Gs || void 0 === Gs || Gs.linger(this.boxCentre().x, ss.buttonsAt - ss.revealAt + 1500, ss.rain)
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
    var Ws = Gs(4566);
    const Vs = {
      2: 500,
      3: 1200
    };
    const Ls = {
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

    function ps(ss) {
      const ws = Ls[ss];
      return {
        ...ws,
        burstAt: ws.chargeMs + ws.hitStopMs
      }
    }
    const vs = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Ys(ss, ws, Gs) {
      const us = document.createElement("canvas"),
        ns = Math.ceil(ss * ws);
      us.width = ns, us.height = ns;
      const cs = us.getContext("2d");
      return cs && Gs(cs, ns), {
        image: us
      }
    }

    function as(ss, ws) {
      return Ys(16, ws, ((ws, Gs) => {
        ws.fillStyle = ss, ws.fillRect(.3 * Gs, 0, .4 * Gs, Gs)
      }))
    }

    function fs(ss, ws, Gs) {
      return Ys(14, Gs, ((Gs, us) => {
        Gs.fillStyle = ws, Gs.fillRect(0, 0, us, us), Gs.fillStyle = ss, Gs.fillRect(0, 0, us, .35 * us)
      }))
    }

    function Ns(ss, ws) {
      return Ys(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ws, ((ws, Gs) => {
        const us = Gs / 2;
        ws.fillStyle = ss, ws.beginPath();
        for (let ss = 0; ss < 10; ss++) {
          const Gs = ss % 2 === 0 ? us : .45 * us,
            ns = -Math.PI / 2 + ss * Math.PI / 5;
          ws.lineTo(us + Math.cos(ns) * Gs, us + Math.sin(ns) * Gs)
        }
        ws.closePath(), ws.fill()
      }))
    }

    function Xs(ss, ws) {
      return Ys(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ws, ((ws, Gs) => {
        const us = ws.createRadialGradient(Gs / 2, Gs / 2, 0, Gs / 2, Gs / 2, Gs / 2);
        us.addColorStop(0, "rgba(255,255,255,1)"), us.addColorStop(.25, ss), us.addColorStop(1, "rgba(0,0,0,0)"), ws.fillStyle = us, ws.fillRect(0, 0, Gs, Gs)
      }))
    }
    const As = {
      classic: ss => [as("#e63946", ss), as("#ffffff", ss), as("#ffd166", ss), as("#2a9d8f", ss), Ns("#ffd166", ss, 14)],
      blocks: ss => [fs("#6abe30", "#8a5a33", ss), fs("#8a5a33", "#6d4426", ss), fs("#9da3a6", "#7b8083", ss), fs("#7ff3f0", "#3fb7c0", ss)],
      sweater: ss => [Xs("#ffffff", ss, 18), Xs("#dff3ff", ss, 12), Ns("#ffffff", ss, 12)],
      festive: ss => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ws => function(ss, ws) {
        return Ys(26, ws, ((ws, Gs) => {
          ws.font = `${Math.round(.8*Gs)}px sans-serif`, ws.textAlign = "center", ws.textBaseline = "middle", ws.fillText(ss, Gs / 2, Gs / 2 + .05 * Gs)
        }))
      }(ws, ss)))
    };
    const ds = {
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

    function is(ss) {
      let [ws, Gs] = ss;
      return ws + Math.random() * (Gs - ws)
    }

    function sw(ss) {
      return ss[Math.floor(Math.random() * ss.length)]
    }
    class ww {
      constructor(ss, ws) {
        var Gs, us, ns;
        this.canvas = ss, this.options = ws, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.vo = ss => {
          const ws = Math.min(ss - this.lastAt, 50);
          this.lastAt = ss, this.spawnLingering(ws), this.step(ws), this.draw();
          const Gs = ss < this.embersUntil || ss < this.rainUntil;
          this.frame = this.particles.length > 0 || Gs ? requestAnimationFrame(this.vo) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ss.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, ws.phone ? 1.5 : 2), this.sprites = (Gs = ws.wrap, us = vs[ws.tier], ns = this.scale, {
          burst: As[Gs](ns),
          spark: Xs(us, ns),
          rain: [Ns("#ffc83d", ns, 16), as("#ffc83d", ns), as("#fff1b8", ns)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ss,
          clientHeight: ws
        } = this.canvas;
        this.canvas.width = Math.round(ss * this.scale), this.canvas.height = Math.round(ws * this.scale)
      }
      count(ss) {
        return Math.round(this.options.phone ? ss / 2 : ss)
      }
      add(ss) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          VV: 0,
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
      charge(ss, ws, Gs) {
        for (let us = 0; us < this.count(18 + 8 * this.options.tier); us++) {
          const us = Math.random() * Math.PI * 2,
            ns = is([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ss,
            y: ws,
            fromX: ss + Math.cos(us) * ns,
            fromY: ws + Math.sin(us) * ns,
            size: is([.5, 1]),
            lifeMs: Gs * is([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ss, ws, Gs, us) {
        const ns = ds[this.options.wrap];
        for (let cs = 0; cs < this.count(Gs); cs++) {
          const Gs = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            cs = is(ns.speed);
          this.add({
            sprite: sw(this.sprites.burst),
            x: ss + 30 * (Math.random() - .5),
            y: ws,
            vx: Math.cos(Gs) * cs,
            VV: Math.sin(Gs) * cs,
            gravity: ns.gravity,
            drag: ns.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: ns.flutter ? is([8, 16]) : 0,
            size: is([.7, 1.15]),
            lifeMs: is(ns.lifeMs),
            floorY: ns.bounce ? us : 1 / 0
          })
        }
        for (let cs = 0; cs < this.count(16 + 8 * this.options.tier); cs++) {
          const Gs = Math.random() * Math.PI * 2,
            us = is([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ss,
            y: ws,
            vx: Math.cos(Gs) * us,
            VV: Math.sin(Gs) * us,
            gravity: 200,
            drag: .05,
            size: is([.4, .9]),
            lifeMs: is([350, 700]),
            additive: !0
          })
        }
      }
      linger(ss, ws, Gs) {
        const us = performance.now();
        this.embersX = ss, this.embersUntil = us + ws, this.rainUntil = Gs ? us + Math.min(ws, 1800) : 0, this.wake()
      }
      spawnLingering(ss) {
        const {
          clientWidth: ws,
          clientHeight: Gs
        } = this.canvas, us = performance.now(), ns = (us < this.embersUntil ? this.count(14) : 0) + (us < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += ns * ss / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, us < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: sw(this.sprites.rain),
          x: Math.random() * ws,
          y: -20,
          vx: 60 * (Math.random() - .5),
          VV: is([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: is([6, 12]),
          size: is([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(ws, 420),
          y: Gs * is([.55, .8]),
          vx: 20 * (Math.random() - .5),
          VV: -is([30, 70]),
          drag: .6,
          size: is([.3, .6]),
          lifeMs: is([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.vo), this.canvas.style.visibility = "visible")
      }
      step(ss) {
        const ws = ss / 1e3;
        let Gs = 0;
        for (const us of this.particles)
          if (us.ageMs += ss, !(us.ageMs >= us.lifeMs)) {
            if ("converge" === us.motion) {
              const ss = us.ageMs / us.lifeMs,
                ws = ss * ss * ss;
              us.x = us.fromX + (us.toX - us.fromX) * ws, us.y = us.fromY + (us.toY - us.fromY) * ws
            } else {
              const ss = Math.pow(1 - us.drag, ws);
              us.vx *= ss, us.VV = us.VV * ss + us.gravity * ws, us.x += us.vx * ws, us.y += us.VV * ws, us.y > us.floorY && us.VV > 0 && (us.y = us.floorY, us.VV *= -.35, us.vx *= .6, us.floorY = 1 / 0)
            }
            us.rotation += us.spin * ws, us.flutter += us.flutterSpeed * ws, this.particles[Gs++] = us
          } this.particles.length = Gs
      }
      draw() {
        const ss = this.context;
        if (ss) {
          ss.setTransform(1, 0, 0, 1, 0, 0), ss.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const ws of this.particles) {
            const Gs = ws.ageMs / ws.lifeMs,
              us = "converge" === ws.motion ? .35 + .65 * Gs : Math.min(1, 4 * (1 - Gs)),
              ns = ws.size,
              cs = Math.cos(ws.rotation) * ns,
              Es = Math.sin(ws.rotation) * ns,
              Ks = 0 === ws.flutterSpeed ? 1 : Math.cos(ws.flutter);
            ss.globalAlpha = us, ss.globalCompositeOperation = ws.additive ? "lighter" : "source-over", ss.setTransform(cs * Ks, Es * Ks, -Es, cs, ws.x * this.scale, ws.y * this.scale);
            const {
              image: bs
            } = ws.sprite;
            ss.drawImage(bs, -bs.width / 2, -bs.height / 2)
          }
          ss.globalAlpha = 1, ss.globalCompositeOperation = "source-over"
        }
      }
    }
    var Gw = Gs(3817),
      uw = Gs(1852),
      nw = Gs(1860),
      Ew = Gs(2921);
    var Jw = Gs(4507);
    const Kw = 5e3;

    function jw(ss) {
      let {
        request: ws
      } = ss;
      const {
        t: Gs
      } = (0, Es.B)(), {
        userContext: ns
      } = (0, Qs.d)(), {
        gift: Cs,
        preview: rs
      } = ws, {
        isTouchScreen: Ds
      } = (0, Ks.t)(["isTouchScreen"]), ys = function(ss) {
        var ws;
        const Gs = Ws.f.find((ws => ws.id === ss));
        return null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.id) && void 0 !== ws ? ws : "classic"
      }(Cs.wrap), Fs = (Bs = Cs.gems) >= Vs[3] ? 3 : Bs >= Vs[2] ? 2 : 1;
      var Bs;
      const Hs = `${ys}:t${Fs}`,
        [Ts] = (0, us.useState)((() => function(ss, ws) {
          const [Gs] = ss.cosmeticPacks;
          let us = null;
          if ((0, Gw.c)(ss) ? us = "rank" : void 0 === Gs && ss.premiumCurrency > 0 && (us = "gems"), void 0 === Gs) return {
            cosmetics: ws,
            badge: us
          };
          const ns = (0, uw.e)(Gs),
            cs = void 0 === ns ? void 0 : nw.d[ns];
          if (void 0 !== cs) return {
            cosmetics: cs.cosmetics,
            badge: us
          };
          const Es = {
              ...ws
            },
            Ks = new Set;
          for (const bs of (0, Ew.l)(Gs)) {
            const [ss, ws] = bs.split("|");
            Ks.has(ss) || (Ks.add(ss), Es[ss] = ws)
          }
          return {
            cosmetics: Es,
            badge: us
          }
        }(Cs.items, {
          ...ns.getPlayerCosmetics()
        }))),
        [Ss, ts] = (0, us.useState)("arrive"),
        [Ls, Ys] = (0, us.useState)(0),
        [as, fs] = (0, us.useState)(!1),
        [Ns, Xs] = (0, us.useState)(!1),
        [As, ds] = (0, us.useState)(!1),
        is = (0, us.useRef)(null),
        sw = (0, us.useRef)(null),
        jw = {
          box: (0, us.useRef)(null),
          body: (0, us.useRef)(null),
          lid: (0, us.useRef)(null),
          seam: (0, us.useRef)(null),
          character: (0, us.useRef)(null),
          ring: (0, us.useRef)(null),
          beam: (0, us.useRef)(null),
          flash: (0, us.useRef)(null),
          shake: (0, us.useRef)(null),
          canvas: (0, us.useRef)(null)
        };
      (0, Ms.d)("paused"), (0, us.useEffect)((() => {
        const ss = setTimeout((() => {
          ds(!0)
        }), Kw);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, us.useEffect)((() => {
        const ss = (0, Jw.b)(),
          Gs = jw.canvas.current,
          us = Gs && !ss ? new ww(Gs, {
            wrap: ys,
            tier: Fs,
            phone: Ds
          }) : null,
          ns = () => {
            null === us || void 0 === us || us.resize()
          };
        window.addEventListener("resize", ns),
          function(ss) {
            for (const ws of ["wobble", "pop", "sparkle", "sting"]) es.c.preload(hs(ws, ss))
          }(Fs), ts("arrive");
        const cs = new Rs({
          box: jw.box.current,
          body: jw.body.current,
          lid: jw.lid.current,
          seam: jw.seam.current,
          character: jw.character.current,
          ring: jw.ring.current,
          beam: jw.beam.current,
          flash: jw.flash.current,
          shake: jw.shake.current
        }, {
          tier: Fs,
          timeline: ps(Fs),
          reducedMotion: ss,
          fx: us,
          onPhase: ts,
          onOpened: () => {
            var ss;
            rs || ((0, bs.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Hs
            }), null === (ss = ws.onOpened) || void 0 === ss || ss.call(ws))
          }
        });
        return sw.current = cs, cs.arrive(), () => {
          window.removeEventListener("resize", ns), cs.dispose(), us && (! function(ss) {
            if (ss.frameMs.length < 10) return;
            const ws = [...ss.frameMs].sort(((ss, ws) => ss - ws)),
              Gs = {
                frames: ws.length,
                medianFps: Math.round(1e3 / Math.max(ws[Math.floor(ws.length / 2)], 1)),
                p95FrameMs: Math.round(ws[Math.floor(.95 * ws.length)])
              };
            window.giftOpeningFrames = Gs, console.info("[gift-opening] frames", Gs)
          }(us), us.stop())
        }
      }), [Ls]);
      const bw = () => {
          (0, gs.d)(ws)
        },
        ow = () => {
          var ss;
          rs || (0, bs.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Hs}:${Ss}`
          }), null === (ss = sw.current) || void 0 === ss || ss.skip()
        },
        Zw = as || Ns || As,
        Uw = "arrive" === Ss || "wait" === Ss || "charge" === Ss,
        Pw = "charge" === Ss || "reveal" === Ss || "card" === Ss || "wait" === Ss && Zw,
        xw = {
          "--gift-tier": vs[Fs]
        };
      return (0, ls.jsx)(Zs.b, {
        className: "GiftOpeningScreen",
        close: "done" === Ss ? bw : Pw ? ow : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, ls.jsxs)("div", {
          className: cs()("GiftOpening", `GiftOpeningTier${Fs}`, `GiftOpeningPhase_${Ss}`, {
            GiftOpeningDrawn: as
          }),
          style: xw,
          ref: jw.shake,
          children: [(0, ls.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, ls.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, ls.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, ls.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: jw.beam
            }), (0, ls.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: jw.character,
              children: [(0, ls.jsx)(us.Suspense, {
                fallback: null,
                children: (0, ls.jsx)(qs.e, {
                  ref: is,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: Uw ? null : os.e.store.yaw,
                  onNoWebGl: () => {
                    Xs(!0)
                  },
                  onReady: () => {
                    var ss, ws;
                    null === (ss = is.current) || void 0 === ss || ss.resetCamera(), null === (ws = is.current) || void 0 === ws || ws.setAllCosmetics(Ts.cosmetics)
                  },
                  onDrawn: () => {
                    fs(!0)
                  }
                })
              }), (Ns || !Uw && !as) && (0, ls.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, ls.jsx)(ks.e, {
                  cosmetics: Ts.cosmetics
                })
              }), Ts.badge && (0, ls.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Ts.badge ? (0, ls.jsx)(xs.e, {}) : (0, ls.jsx)(Ps.e, {
                  name: "bolt"
                })
              })]
            }), (0, ls.jsx)(ms, {
              wrap: ys,
              className: cs()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Ss
              }),
              rootRef: jw.box,
              bodyRef: jw.body,
              lidRef: jw.lid,
              seamRef: jw.seam
            }), (0, ls.jsx)("div", {
              className: "GiftOpeningRing",
              ref: jw.ring
            })]
          }), (0, ls.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: jw.canvas
          }), (0, ls.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: jw.flash
          }), Uw && (0, ls.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, ls.jsx)("div", {
              className: "SmallTextBold",
              children: Gs("giftOpening:sentYou", {
                name: Cs.senderName
              })
            }), (0, ls.jsx)(Os, {
              gift: Cs
            })]
          }), "wait" === Ss && Zw && (0, ls.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Gs("giftOpening:tapToOpen")
          }), (0, ls.jsx)(zs, {
            gift: Cs,
            shown: "card" === Ss || "done" === Ss
          }), "done" !== Ss && (0, ls.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Gs("giftOpening:tapToOpen"),
            onClick: () => {
              var ss;
              ("wait" !== Ss || Zw) && (null === (ss = sw.current) || void 0 === ss || ss.tap())
            }
          }), Pw && (0, ls.jsxs)(Us.k, {
            className: "GiftOpeningSkip",
            onClick: ow,
            children: [Gs("giftOpening:skip"), " ", (0, ls.jsx)(Ps.e, {
              name: "arrow-right"
            })]
          }), "done" === Ss && (0, ls.jsx)(Is, {
            gift: Cs,
            preview: rs,
            analyticsValue: Hs,
            onReplay: () => {
              Ys(Ls + 1)
            },
            onClose: bw
          })]
        })
      })
    }
  },
  37408: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    const us = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ns = {
        ...us,
        radius: 33,
        target: [0, 3.9, 0]
      },
      cs = {
        player: us,
        store: ns,
        showcase: {
          ...ns,
          target: [0, 1.9, 0]
        }
      }
  },
  40192: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => os,
      g: () => Es,
      h: () => Ks
    });
    var us = Gs(701),
      ns = Gs(2998);

    function cs(ss) {
      return ss === (0, ns.i)().mY ? (0, ns.i)().FY : ss
    }

    function Es(ss, ws) {
      const Gs = cs(ws);
      return String(Gs) === String(ss.FY) ? ss.FY : Gs
    }

    function Ks(ss) {
      return !(0, us.H)(ss) && cs(ss) === (0, ns.i)().FY
    }
    const bs = "gravity";

    function os() {
      return (0, ns.i)().physics[bs][1]
    }
  },
  40176: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => zs
    });
    var us = Gs(40179),
      ns = Gs(838),
      cs = Gs(7143),
      Es = Gs(40181),
      Ks = Gs(40187),
      bs = Gs(40251),
      os = Gs(40192),
      Zs = Gs(431),
      Us = Gs.n(Zs),
      Ps = Gs(2998),
      xs = Gs(40245),
      qs = Gs(25),
      ks = Gs(22),
      Qs = Gs(40200),
      Ms = Gs(40206),
      ls = Gs(40213),
      Cs = Gs(40221),
      ms = Gs(40235),
      gs = Gs(40238),
      rs = Gs(40242);
    const Ds = new Set(["note"]);
    const ys = {
      stop: () => ys,
      fade: () => ys,
      rate: () => ys,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ys,
      setPannerAttr: () => ys,
      setPosition: () => ys,
      setMuffle: () => ys
    };
    class Fs {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new bs.i, this._howl = (0, Ks.countDecodesAs)(new cs.Howl({
          src: [...(0, us.r)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = this._howl.play(Es.e);
        ss && this._howl.loop(!0, ws);
        let Gs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), ws);
        const us = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(ws), us
          },
          fade: (ss, Gs, ns) => {
            var cs;
            return null === (cs = this.liveHowl()) || void 0 === cs || cs.fade(ss, Gs, ns, ws), us
          },
          rate: ss => {
            var Gs;
            return null === (Gs = this.liveHowl()) || void 0 === Gs || Gs.rate(ss, ws), us
          },
          stopsAtOnce: () => this._howl.playing(ws) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(ws);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(ws) ? 1e3 * this._howl.duration(ws) / this._howl.rate(ws) : 0,
          getVolume: () => Gs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Gs,
          setRelativeVolume: ss => {
            var ns;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return Gs = ks.e.get("soundOnFromAd") ? ss : 0, null === (ns = this.liveHowl()) || void 0 === ns || ns.volume(Math.min(1, Gs * this._volumeMultiplier.getTotalMultipliedVal()), ws), us
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: Gs,
              coneOuterAngle: ns = 360,
              coneOuterGain: cs,
              distanceModel: Es,
              maxDistance: Ks,
              panningModel: bs,
              refDistance: os,
              rolloffFactor: Zs
            } = ss;
            return this._setPannerAttr({
              id: ws,
              coneInnerAngle: Gs,
              coneOuterAngle: ns,
              coneOuterGain: cs,
              distanceModel: Es,
              maxDistance: Ks,
              panningModel: bs,
              refDistance: os,
              rolloffFactor: Zs
            }), us
          },
          setPosition: ss => {
            var Gs;
            return null === (Gs = this.liveHowl()) || void 0 === Gs || Gs.pos(ss[2], ss[1], ss[0], ws), us
          },
          setMuffle: ss => {
            const Gs = this.liveHowl();
            return Gs && (0, rs.b)(Gs, ws, ss), us
          }
        };
        return us
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Es.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: ws,
          coneInnerAngle: Gs = 360,
          coneOuterAngle: us = 360,
          coneOuterGain: ns = 0,
          distanceModel: cs = "inverse",
          maxDistance: Es = 1e3,
          panningModel: Ks = "HRTF",
          refDistance: bs = xs.j,
          rolloffFactor: os = 1
        } = ss;
        const Zs = this.liveHowl();
        if (null === Zs) return;
        Zs.pannerAttr({
          coneOuterAngle: us
        }, ws);
        const Us = {
          coneInnerAngle: Gs,
          coneOuterAngle: us,
          coneOuterGain: ns,
          distanceModel: cs,
          maxDistance: Es,
          panningModel: Ks,
          refDistance: bs,
          rolloffFactor: os
        };
        Zs.pannerAttr(Us, ws)
      }
    }
    const zs = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Qs.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qs.j.subscribe("appManagerUpdated|soundVolume", (ss => {
          const ws = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Gs of ws) Gs.setGlobalVolume(ss)
        }))
      }
      play(ss, ws) {
        var Gs;
        let cs, Es = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Gs = (0, Ps.i)()) || void 0 === Gs ? void 0 : Gs.FY,
          Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xs.f,
          bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xs.j,
          Zs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var qs;
        (0, Ps.i)() ? cs = !!Array.isArray(Es) || (0, os.b)(Es) !== (null === (qs = (0, Ps.i)()) || void 0 === qs ? void 0 : qs.FY): cs = !1;
        const ks = (0, us.j)(ss),
          Ms = this.loadSound(cs ? this.spatialSounds : this.stereoSounds, ss);
        if (!cs) {
          const ss = Ms.play(Zs);
          return ss.setRelativeVolume(ws), ss
        }
        const ls = (0, Ps.i)(),
          Cs = Array.isArray(Es) ? Es : ls.JF.zC(Es),
          ms = ls.JF.zC(ls.FY);
        if (!Cs || Us().sqrDist(Cs, ms) > Ks * Ks) return ys;
        let rs;
        if (!Zs) {
          if (!this.spatialVoices.admit({
              group: Ds.has(ks) ? null : (0, Qs.h)(ss),
              loudness: (0, Qs.d)(ws, Us().YE(Cs, ms), bs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, ws;
                return null !== (ss = null === (ws = rs) || void 0 === ws ? void 0 : ws.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, ws;
                return null !== (ss = null === (ws = rs) || void 0 === ws ? void 0 : ws.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, ws;
                return null !== (ss = null === (ws = rs) || void 0 === ws ? void 0 : ws.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = rs) || void 0 === ss || ss.stop()
              }
            })) return ys
        }
        return rs = Ms.play(Zs), rs.setRelativeVolume(ws), rs.setPannerAttr({
          refDistance: bs
        }), rs.setPosition([Cs[0], Cs[1] + ns.i.ek * ns.i.playerEyeToHeightRatio, Cs[2]]), !Zs && (0, gs.f)() && (0, gs.c)(ks, ss, Cs[0] - ms[0], Cs[2] - ms[2]), rs
      }
      preload(ss) {
        const ws = (0, us.n)(ss) ? [ss] : (0, us.t)(ss);
        if (0 === ws.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const Gs of ws) this.loadSound(this.stereoSounds, Gs)
      }
      preloadAtIdle(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cs.c;
        const Gs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const ns of Gs) this.idlePreloads.add(ns);
        const us = this.idlePreloadGeneration;
        (0, ls.e)(Gs, {
          ...ws,
          Kc: () => us !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (ws) {
              return Promise.reject(ws)
            }
          }
        })
      }
      loadSound(ss, ws) {
        const Gs = ss[ws];
        if (Gs) return Gs;
        const ns = this.makeSound(ss, ws);
        for (const Es of null !== (cs = (0, us.p)(ws)) && void 0 !== cs ? cs : []) {
          var cs;
          ss[Es] || this.makeSound(ss, Es)
        }
        return ns
      }
      makeSound(ss, ws) {
        (0, Cs.e)(ws);
        const Gs = new Fs(ws);
        return Gs.setGlobalVolume(ks.e.get("soundVolume")), ss[ws] = Gs, Gs
      }
      freeSoundsAfterGame() {
        (0, ms.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [ws, Gs] of Object.entries(ss)) !Ms.b.has((0, us.j)(ws)) && Gs.loaded() && (Gs.unloadOnceIdle(), delete ss[ws])
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);