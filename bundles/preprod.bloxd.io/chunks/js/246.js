export const id = 246;
export const ids = [246];
export const modules = {
  39478: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      GiftOpening: () => Yj
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1418),
      Xs = xs(16),
      rs = xs(1807),
      Es = xs(36740),
      qs = xs(5944),
      Ns = xs(1774),
      Ks = xs(1676),
      ws = xs(3808),
      Ls = xs(4145),
      Vs = xs(3745),
      Fs = xs(1331),
      is = xs(5029),
      Os = xs(1518);
    const ps = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function us(ss) {
      let {
        wrap: ds,
        className: xs,
        rootRef: fs,
        bodyRef: Bs,
        lidRef: Ys,
        seamRef: Xs
      } = ss;
      const rs = ps[ds];
      return (0, Os.jsxs)("div", {
        className: Gs()("GiftBox", `GiftBoxWrap_${ds}`, xs),
        ref: fs,
        children: [(0, Os.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Os.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Bs,
          children: [(0, Os.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Os.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [rs && (0, Os.jsx)("span", {
                className: "GiftBoxPrint",
                children: rs
              }), "blocks" === ds && (0, Os.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Os.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Os.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Os.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Os.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Os.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Ys,
              children: [(0, Os.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Os.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Os.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Os.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Os.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Os.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Os.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Os.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Xs
          })]
        })]
      })
    }
    var gs = xs(5661),
      es = xs(4874),
      Rs = xs(3577);

    function Ss(ss, ds) {
      const [xs] = ds.cosmeticPacks;
      return void 0 !== xs ? (0, Rs.g)(xs) : ds.superDays > 0 ? ss("paymentHistory:superRankDays", {
        count: ds.superDays
      }) : ds.hyperDays > 0 ? ss("paymentHistory:hyperRankDays", {
        count: ds.hyperDays
      }) : ss("paymentHistory:premiumCurrency", {
        count: ds.premiumCurrency
      })
    }

    function bs(ss) {
      var ds, xs;
      const {
        t: fs
      } = (0, Ys.I)(), Bs = es.n.find((ds => ds.id === ss.message));
      return {
        message: void 0 === Bs ? null : fs(Bs.key, {
          name: ss.recipientName,
          level: null !== (ds = ss.senderLevel) && void 0 !== ds ? ds : 1,
          tier: null !== (xs = ss.tierLabel) && void 0 !== xs ? xs : ""
        }),
        level: null === ss.senderLevel || "levelFlex" === (null === Bs || void 0 === Bs ? void 0 : Bs.kind) ? null : fs("giftOpening:gifterLevel", {
          level: ss.senderLevel
        })
      }
    }

    function Ws(ss) {
      let {
        gift: ds,
        shown: xs
      } = ss;
      const {
        t: fs
      } = (0, Ys.I)(), {
        message: Bs,
        level: Xs
      } = bs(ds);
      return (0, Os.jsxs)("div", {
        className: Gs()("GiftOpeningCard", {
          GiftOpeningCardShown: xs
        }),
        children: [(0, Os.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Ss(fs, ds.items)
        }), null !== Bs && (0, Os.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Bs
        }), (0, Os.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [ds.senderName, null !== Xs && ` \xb7 ${Xs}`]
        })]
      })
    }

    function cs(ss) {
      let {
        gift: ds
      } = ss;
      const {
        message: xs,
        level: fs
      } = bs(ds);
      return (0, Os.jsxs)(Os.Fragment, {
        children: [null !== xs && (0, Os.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${xs}"`
        }), null !== fs && (0, Os.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: fs
        })]
      })
    }

    function Hs(ss) {
      let {
        gift: ds,
        preview: xs,
        analyticsValue: fs,
        onReplay: Bs,
        onClose: Gs
      } = ss;
      const {
        t: Es
      } = (0, Ys.I)(), {
        gameState: qs
      } = (0, Xs.o)(["gameState"]), ws = !xs && ds.items.cosmeticPacks.length > 0 && !(0, Xs.f)(qs);
      return (0, Os.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [xs && (0, Os.jsxs)(Ns.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Bs,
          children: [(0, Os.jsx)(Ks.e, {
            name: "rotate-right"
          }), " ", Es("giftOpening:replay")]
        }), ws && (0, Os.jsx)(Ns.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, rs.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: fs
            }), (0, Rs.m)(), Gs()
          },
          children: Es("general:customize")
        }), (0, Os.jsx)(Ns.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !ws,
          touchPressOn: "pointerup",
          onClick: Gs,
          children: Es(xs ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var vs = xs(39486);
    const Us = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Ts = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      ys = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Zs(ss, ds) {
      return "sting" === ss ? Us[ds] : Ts[ss]
    }

    function Cs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        vs.b.play(Zs(ss, ds), ys[ss]).rate(Math.pow(2, 2 * xs / 12))
      } catch (fs) {
        console.warn("[gift-opening] a sound failed to play", fs)
      }
    }
    const As = "cubic-bezier(0.22, 1, 0.36, 1)";
    class zs {
      constructor(ss, ds) {
        this.parts = ss, this.options = ds, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ss) {
        this.phase = ss, this.options.onPhase(ss)
      }
      at(ss, ds) {
        this.timers.push(setTimeout(ds, ss))
      }
      animate(ss, ds, xs) {
        this.animations.push(ss.animate(ds, {
          fill: "forwards",
          ...xs
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ss,
          reducedMotion: ds
        } = this.options, xs = ds ? [{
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
        this.animate(this.parts.body, xs, {
          duration: ds ? 200 : ss.arriveMs,
          fill: "none"
        }), this.at(ds ? 200 : ss.arriveMs, (() => {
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
        }), Cs("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ss,
          tier: ds,
          fx: xs
        } = this.options;
        this.setPhase("charge");
        const fs = ss.wobbles,
          Bs = ss.burstAt,
          Gs = (ss.chargeMs - 80) / fs.length,
          Ys = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Bs
          }];
        fs.forEach(((ss, xs) => {
          const fs = 80 + xs * Gs;
          Ys.push({
            transform: `rotate(${ss}deg) translateX(${.3*ss}px)`,
            offset: (fs + .3 * Gs) / Bs
          }), Ys.push({
            transform: `rotate(${-ss}deg) translateX(${.3*-ss}px)`,
            offset: (fs + .75 * Gs) / Bs
          }), this.at(fs, (() => {
            Cs("wobble", ds, xs)
          }))
        })), Ys.push({
          transform: "rotate(0deg)",
          offset: ss.chargeMs / Bs
        }), Ys.push({
          transform: "scale(1.12, 0.84)",
          offset: (ss.chargeMs + 40) / Bs
        }), Ys.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Ys, {
          duration: Bs
        });
        const Xs = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        fs.forEach(((ss, ds) => {
          const xs = (ds + 1) / (fs.length + .5);
          Xs.push({
            opacity: xs,
            transform: `translate(-50%, -50%) scale(${.7+.5*xs})`,
            offset: (80 + (ds + 1) * Gs) / Bs
          })
        })), Xs.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Xs, {
          duration: Bs,
          easing: "linear"
        });
        const rs = this.parts.box.querySelector(".GiftBoxCracks");
        rs && this.animate(rs, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Bs,
          easing: "steps(3, end)"
        });
        const {
          x: Es,
          y: qs
        } = this.boxCentre();
        null === xs || void 0 === xs || xs.charge(Es, qs, ss.chargeMs), this.at(Bs, (() => {
          this.burst(Bs)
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
          timeline: ds,
          tier: xs,
          fx: fs
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Bs = ds => Math.max(0, ds - ss),
          Gs = {
            duration: 620,
            easing: As
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Gs);
        for (const Es of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Es, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Gs);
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
            easing: As
          }), ds.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: ds.flashAlpha,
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
            easing: As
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
            easing: As
          }), ds.kickPx > 0) {
          const ss = ds.kickPx;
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
        Cs("pop", xs), Cs("sparkle", xs, 2);
        const {
          x: Ys,
          y: Xs,
          floorY: rs
        } = this.boxCentre();
        null === fs || void 0 === fs || fs.burst(Ys, Xs, ds.burstParticles, rs), this.at(Bs(ds.revealAt), (() => {
          this.reveal()
        })), this.at(Bs(ds.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Bs(ds.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ss,
          tier: ds,
          fx: xs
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
          easing: As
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
        }), Cs("sting", ds), null === xs || void 0 === xs || xs.linger(this.boxCentre().x, ss.buttonsAt - ss.revealAt + 1500, ss.rain)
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
    const as = {
      2: 500,
      3: 1200
    };
    const ls = {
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

    function os(ss) {
      const ds = ls[ss];
      return {
        ...ds,
        burstAt: ds.chargeMs + ds.hitStopMs
      }
    }
    const ms = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Is(ss, ds, xs) {
      const fs = document.createElement("canvas"),
        Bs = Math.ceil(ss * ds);
      fs.width = Bs, fs.height = Bs;
      const Gs = fs.getContext("2d");
      return Gs && xs(Gs, Bs), {
        image: fs
      }
    }

    function Qs(ss, ds) {
      return Is(16, ds, ((ds, xs) => {
        ds.fillStyle = ss, ds.fillRect(.3 * xs, 0, .4 * xs, xs)
      }))
    }

    function ks(ss, ds, xs) {
      return Is(14, xs, ((xs, fs) => {
        xs.fillStyle = ds, xs.fillRect(0, 0, fs, fs), xs.fillStyle = ss, xs.fillRect(0, 0, fs, .35 * fs)
      }))
    }

    function Ps(ss, ds) {
      return Is(18, ds, ((ds, xs) => {
        ds.fillStyle = ss, ds.beginPath(), ds.moveTo(xs / 2, 0), ds.lineTo(.85 * xs, .55 * xs), ds.lineTo(xs / 2, xs), ds.lineTo(.2 * xs, .45 * xs), ds.closePath(), ds.fill(), ds.fillStyle = "rgba(255,255,255,0.55)", ds.beginPath(), ds.moveTo(xs / 2, 0), ds.lineTo(.6 * xs, .5 * xs), ds.lineTo(.2 * xs, .45 * xs), ds.closePath(), ds.fill()
      }))
    }

    function ns(ss, ds) {
      return Is(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ds, ((ds, xs) => {
        const fs = xs / 2;
        ds.fillStyle = ss, ds.beginPath();
        for (let ss = 0; ss < 10; ss++) {
          const xs = ss % 2 === 0 ? fs : .45 * fs,
            Bs = -Math.PI / 2 + ss * Math.PI / 5;
          ds.lineTo(fs + Math.cos(Bs) * xs, fs + Math.sin(Bs) * xs)
        }
        ds.closePath(), ds.fill()
      }))
    }

    function Ms(ss, ds) {
      return Is(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ds, ((ds, xs) => {
        const fs = ds.createRadialGradient(xs / 2, xs / 2, 0, xs / 2, xs / 2, xs / 2);
        fs.addColorStop(0, "rgba(255,255,255,1)"), fs.addColorStop(.25, ss), fs.addColorStop(1, "rgba(0,0,0,0)"), ds.fillStyle = fs, ds.fillRect(0, 0, xs, xs)
      }))
    }
    const ts = {
      classic: ss => [Qs("#e63946", ss), Qs("#ffffff", ss), Qs("#ffd166", ss), Qs("#2a9d8f", ss), ns("#ffd166", ss, 14)],
      blocks: ss => [ks("#6abe30", "#8a5a33", ss), ks("#8a5a33", "#6d4426", ss), ks("#9da3a6", "#7b8083", ss), ks("#7ff3f0", "#3fb7c0", ss)],
      gems: ss => [Ps("#b673ff", ss), Ps("#ff7ad9", ss), Ps("#6fe0ff", ss), Ps("#ffffff", ss)],
      stars: ss => [ns("#fff6b0", ss), ns("#ffffff", ss, 14), ns("#9fd0ff", ss, 12), Ms("#9fd0ff", ss, 16)],
      legend: ss => [Qs("#ffc83d", ss), Qs("#ff5d8f", ss), Qs("#5ab8ff", ss), Qs("#7cf29a", ss), ns("#ffc83d", ss), ns("#fff4c2", ss, 14)],
      sweater: ss => [Ms("#ffffff", ss, 18), Ms("#dff3ff", ss, 12), ns("#ffffff", ss, 12)],
      festive: ss => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ds => function(ss, ds) {
        return Is(26, ds, ((ds, xs) => {
          ds.font = `${Math.round(.8*xs)}px sans-serif`, ds.textAlign = "center", ds.textBaseline = "middle", ds.fillText(ss, xs / 2, xs / 2 + .05 * xs)
        }))
      }(ds, ss)))
    };
    const hs = {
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

    function Ds(ss) {
      let [ds, xs] = ss;
      return ds + Math.random() * (xs - ds)
    }

    function sj(ss) {
      return ss[Math.floor(Math.random() * ss.length)]
    }
    class jj {
      constructor(ss, ds) {
        var xs, fs, Bs;
        this.canvas = ss, this.options = ds, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.zE = ss => {
          const ds = Math.min(ss - this.lastAt, 50);
          this.lastAt = ss, this.spawnLingering(ds), this.step(ds), this.draw();
          const xs = ss < this.embersUntil || ss < this.rainUntil;
          this.frame = this.particles.length > 0 || xs ? requestAnimationFrame(this.zE) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ss.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, ds.phone ? 1.5 : 2), this.sprites = (xs = ds.wrap, fs = ms[ds.tier], Bs = this.scale, {
          burst: ts[xs](Bs),
          spark: Ms(fs, Bs),
          rain: [ns("#ffc83d", Bs, 16), Qs("#ffc83d", Bs), Qs("#fff1b8", Bs)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ss,
          clientHeight: ds
        } = this.canvas;
        this.canvas.width = Math.round(ss * this.scale), this.canvas.height = Math.round(ds * this.scale)
      }
      count(ss) {
        return Math.round(this.options.phone ? ss / 2 : ss)
      }
      add(ss) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          rM: 0,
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
      charge(ss, ds, xs) {
        for (let fs = 0; fs < this.count(18 + 8 * this.options.tier); fs++) {
          const fs = Math.random() * Math.PI * 2,
            Bs = Ds([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ss,
            y: ds,
            fromX: ss + Math.cos(fs) * Bs,
            fromY: ds + Math.sin(fs) * Bs,
            size: Ds([.5, 1]),
            lifeMs: xs * Ds([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ss, ds, xs, fs) {
        const Bs = hs[this.options.wrap];
        for (let Gs = 0; Gs < this.count(xs); Gs++) {
          const xs = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Gs = Ds(Bs.speed);
          this.add({
            sprite: sj(this.sprites.burst),
            x: ss + 30 * (Math.random() - .5),
            y: ds,
            vx: Math.cos(xs) * Gs,
            rM: Math.sin(xs) * Gs,
            gravity: Bs.gravity,
            drag: Bs.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Bs.flutter ? Ds([8, 16]) : 0,
            size: Ds([.7, 1.15]),
            lifeMs: Ds(Bs.lifeMs),
            floorY: Bs.bounce ? fs : 1 / 0
          })
        }
        for (let Gs = 0; Gs < this.count(16 + 8 * this.options.tier); Gs++) {
          const xs = Math.random() * Math.PI * 2,
            fs = Ds([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ss,
            y: ds,
            vx: Math.cos(xs) * fs,
            rM: Math.sin(xs) * fs,
            gravity: 200,
            drag: .05,
            size: Ds([.4, .9]),
            lifeMs: Ds([350, 700]),
            additive: !0
          })
        }
      }
      linger(ss, ds, xs) {
        const fs = performance.now();
        this.embersX = ss, this.embersUntil = fs + ds, this.rainUntil = xs ? fs + Math.min(ds, 1800) : 0, this.wake()
      }
      spawnLingering(ss) {
        const {
          clientWidth: ds,
          clientHeight: xs
        } = this.canvas, fs = performance.now(), Bs = (fs < this.embersUntil ? this.count(14) : 0) + (fs < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Bs * ss / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, fs < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: sj(this.sprites.rain),
          x: Math.random() * ds,
          y: -20,
          vx: 60 * (Math.random() - .5),
          rM: Ds([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Ds([6, 12]),
          size: Ds([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(ds, 420),
          y: xs * Ds([.55, .8]),
          vx: 20 * (Math.random() - .5),
          rM: -Ds([30, 70]),
          drag: .6,
          size: Ds([.3, .6]),
          lifeMs: Ds([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.zE), this.canvas.style.visibility = "visible")
      }
      step(ss) {
        const ds = ss / 1e3;
        let xs = 0;
        for (const fs of this.particles)
          if (fs.ageMs += ss, !(fs.ageMs >= fs.lifeMs)) {
            if ("converge" === fs.motion) {
              const ss = fs.ageMs / fs.lifeMs,
                ds = ss * ss * ss;
              fs.x = fs.fromX + (fs.toX - fs.fromX) * ds, fs.y = fs.fromY + (fs.toY - fs.fromY) * ds
            } else {
              const ss = Math.pow(1 - fs.drag, ds);
              fs.vx *= ss, fs.rM = fs.rM * ss + fs.gravity * ds, fs.x += fs.vx * ds, fs.y += fs.rM * ds, fs.y > fs.floorY && fs.rM > 0 && (fs.y = fs.floorY, fs.rM *= -.35, fs.vx *= .6, fs.floorY = 1 / 0)
            }
            fs.rotation += fs.spin * ds, fs.flutter += fs.flutterSpeed * ds, this.particles[xs++] = fs
          } this.particles.length = xs
      }
      draw() {
        const ss = this.context;
        if (ss) {
          ss.setTransform(1, 0, 0, 1, 0, 0), ss.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const ds of this.particles) {
            const xs = ds.ageMs / ds.lifeMs,
              fs = "converge" === ds.motion ? .35 + .65 * xs : Math.min(1, 4 * (1 - xs)),
              Bs = ds.size,
              Gs = Math.cos(ds.rotation) * Bs,
              Ys = Math.sin(ds.rotation) * Bs,
              Xs = 0 === ds.flutterSpeed ? 1 : Math.cos(ds.flutter);
            ss.globalAlpha = fs, ss.globalCompositeOperation = ds.additive ? "lighter" : "source-over", ss.setTransform(Gs * Xs, Ys * Xs, -Ys, Gs, ds.x * this.scale, ds.y * this.scale);
            const {
              image: rs
            } = ds.sprite;
            ss.drawImage(rs, -rs.width / 2, -rs.height / 2)
          }
          ss.globalAlpha = 1, ss.globalCompositeOperation = "source-over"
        }
      }
    }
    var dj = xs(3710),
      xj = xs(1886),
      fj = xs(1890),
      Jj = xs(3491);
    var Bj = xs(4989);
    const Gj = 5e3;

    function Yj(ss) {
      let {
        request: ds
      } = ss;
      const {
        t: xs
      } = (0, Ys.I)(), {
        userContext: Bs
      } = (0, Fs.d)(), {
        gift: ps,
        preview: Rs
      } = ds, {
        isTouchScreen: Ss
      } = (0, Xs.o)(["isTouchScreen"]), bs = function(ss) {
        var ds;
        const xs = es.o.find((ds => ds.id === ss));
        return null !== (ds = null === xs || void 0 === xs ? void 0 : xs.id) && void 0 !== ds ? ds : "classic"
      }(ps.wrap), Us = (Ts = ps.gems) >= as[3] ? 3 : Ts >= as[2] ? 2 : 1;
      var Ts;
      const ys = `${bs}:t${Us}`,
        [Cs] = (0, fs.useState)((() => function(ss, ds) {
          const [xs] = ss.cosmeticPacks;
          let fs = null;
          if ((0, dj.e)(ss) ? fs = "rank" : void 0 === xs && ss.premiumCurrency > 0 && (fs = "gems"), void 0 === xs) return {
            cosmetics: ds,
            badge: fs
          };
          const Bs = (0, xj.d)(xs),
            Gs = void 0 === Bs ? void 0 : fj.d[Bs];
          if (void 0 !== Gs) return {
            cosmetics: Gs.cosmetics,
            badge: fs
          };
          const Ys = {
              ...ds
            },
            Xs = new Set;
          for (const rs of (0, Jj.i)(xs)) {
            const [ss, ds] = rs.split("|");
            Xs.has(ss) || (Xs.add(ss), Ys[ss] = ds)
          }
          return {
            cosmetics: Ys,
            badge: fs
          }
        }(ps.items, {
          ...Bs.getPlayerCosmetics()
        }))),
        [As, ls] = (0, fs.useState)("arrive"),
        [Is, Qs] = (0, fs.useState)(0),
        [ks, Ps] = (0, fs.useState)(!1),
        [ns, Ms] = (0, fs.useState)(!1),
        [ts, hs] = (0, fs.useState)(!1),
        Ds = (0, fs.useRef)(null),
        sj = (0, fs.useRef)(null),
        Yj = {
          box: (0, fs.useRef)(null),
          body: (0, fs.useRef)(null),
          lid: (0, fs.useRef)(null),
          seam: (0, fs.useRef)(null),
          character: (0, fs.useRef)(null),
          ring: (0, fs.useRef)(null),
          beam: (0, fs.useRef)(null),
          flash: (0, fs.useRef)(null),
          shake: (0, fs.useRef)(null),
          canvas: (0, fs.useRef)(null)
        };
      (0, is.i)("paused"), (0, fs.useEffect)((() => {
        const ss = setTimeout((() => {
          hs(!0)
        }), Gj);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, fs.useEffect)((() => {
        const ss = (0, Bj.c)(),
          xs = Yj.canvas.current,
          fs = xs && !ss ? new jj(xs, {
            wrap: bs,
            tier: Us,
            phone: Ss
          }) : null,
          Bs = () => {
            null === fs || void 0 === fs || fs.resize()
          };
        window.addEventListener("resize", Bs),
          function(ss) {
            for (const ds of ["wobble", "pop", "sparkle", "sting"]) vs.b.preload(Zs(ds, ss))
          }(Us), ls("arrive");
        const Gs = new zs({
          box: Yj.box.current,
          body: Yj.body.current,
          lid: Yj.lid.current,
          seam: Yj.seam.current,
          character: Yj.character.current,
          ring: Yj.ring.current,
          beam: Yj.beam.current,
          flash: Yj.flash.current,
          shake: Yj.shake.current
        }, {
          tier: Us,
          timeline: os(Us),
          reducedMotion: ss,
          fx: fs,
          onPhase: ls,
          onOpened: () => {
            var ss;
            Rs || ((0, rs.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ys
            }), null === (ss = ds.onOpened) || void 0 === ss || ss.call(ds))
          }
        });
        return sj.current = Gs, Gs.arrive(), () => {
          window.removeEventListener("resize", Bs), Gs.dispose(), fs && (! function(ss) {
            if (ss.frameMs.length < 10) return;
            const ds = [...ss.frameMs].sort(((ss, ds) => ss - ds)),
              xs = {
                frames: ds.length,
                medianFps: Math.round(1e3 / Math.max(ds[Math.floor(ds.length / 2)], 1)),
                p95FrameMs: Math.round(ds[Math.floor(.95 * ds.length)])
              };
            window.giftOpeningFrames = xs, console.info("[gift-opening] frames", xs)
          }(fs), fs.stop())
        }
      }), [Is]);
      const Xj = () => {
          (0, gs.b)(ds)
        },
        rj = () => {
          var ss;
          Rs || (0, rs.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ys}:${As}`
          }), null === (ss = sj.current) || void 0 === ss || ss.skip()
        },
        Ej = ks || ns || ts,
        qj = "arrive" === As || "wait" === As || "charge" === As,
        Nj = "charge" === As || "reveal" === As || "card" === As || "wait" === As && Ej,
        Kj = {
          "--gift-tier": ms[Us]
        };
      return (0, Os.jsx)(qs.e, {
        className: "GiftOpeningScreen",
        close: "done" === As ? Xj : Nj ? rj : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Os.jsxs)("div", {
          className: Gs()("GiftOpening", `GiftOpeningTier${Us}`, `GiftOpeningPhase_${As}`, {
            GiftOpeningDrawn: ks
          }),
          style: Kj,
          ref: Yj.shake,
          children: [(0, Os.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Os.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Os.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Os.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Yj.beam
            }), (0, Os.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Yj.character,
              children: [(0, Os.jsx)(fs.Suspense, {
                fallback: null,
                children: (0, Os.jsx)(Ls.d, {
                  ref: Ds,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: qj ? null : Es.b.store.yaw,
                  onNoWebGl: () => {
                    Ms(!0)
                  },
                  onReady: () => {
                    var ss, ds;
                    null === (ss = Ds.current) || void 0 === ss || ss.resetCamera(), null === (ds = Ds.current) || void 0 === ds || ds.setAllCosmetics(Cs.cosmetics)
                  },
                  onDrawn: () => {
                    Ps(!0)
                  }
                })
              }), (ns || !qj && !ks) && (0, Os.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Os.jsx)(Vs.e, {
                  cosmetics: Cs.cosmetics
                })
              }), Cs.badge && (0, Os.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Cs.badge ? (0, Os.jsx)(ws.e, {}) : (0, Os.jsx)(Ks.e, {
                  name: "bolt"
                })
              })]
            }), (0, Os.jsx)(us, {
              wrap: bs,
              className: Gs()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === As
              }),
              rootRef: Yj.box,
              bodyRef: Yj.body,
              lidRef: Yj.lid,
              seamRef: Yj.seam
            }), (0, Os.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Yj.ring
            })]
          }), (0, Os.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Yj.canvas
          }), (0, Os.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Yj.flash
          }), qj && (0, Os.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Os.jsx)("div", {
              className: "SmallTextBold",
              children: xs("giftOpening:sentYou", {
                name: ps.senderName
              })
            }), (0, Os.jsx)(cs, {
              gift: ps
            })]
          }), "wait" === As && Ej && (0, Os.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: xs("giftOpening:tapToOpen")
          }), (0, Os.jsx)(Ws, {
            gift: ps,
            shown: "card" === As || "done" === As
          }), "done" !== As && (0, Os.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": xs("giftOpening:tapToOpen"),
            onClick: () => {
              var ss;
              ("wait" !== As || Ej) && (null === (ss = sj.current) || void 0 === ss || ss.tap())
            }
          }), Nj && (0, Os.jsxs)(Ns.g, {
            className: "GiftOpeningSkip",
            onClick: rj,
            children: [xs("giftOpening:skip"), " ", (0, Os.jsx)(Ks.e, {
              name: "arrow-right"
            })]
          }), "done" === As && (0, Os.jsx)(Hs, {
            gift: ps,
            preview: Rs,
            analyticsValue: ys,
            onReplay: () => {
              Qs(Is + 1)
            },
            onClose: Xj
          })]
        })
      })
    }
  },
  36745: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    const fs = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Bs = {
        ...fs,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Gs = {
        player: fs,
        store: Bs,
        showcase: {
          ...Bs,
          target: [0, 1.9, 0]
        }
      }
  },
  36742: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs.d,
      f: () => Gs,
      h: () => Es
    });
    var fs = xs(1890),
      Bs = xs(36745);

    function Gs(ss) {
      var ds;
      return {
        ...Bs.d.store,
        yaw: Bs.d.store.yaw + (null !== (ds = fs.d[ss].previewYaw) && void 0 !== ds ? ds : 0)
      }
    }

    function Ys(ss, ds) {
      ss instanceof Promise ? ss.then(ds).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ds(ss)
    }
    class Xs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ds;
        this.view = ss, null === (ds = this.opened) || void 0 === ds || ds.show(ss)
      }
      resize(ss, ds) {
        var xs;
        this.size = {
          width: ss,
          height: ds
        }, null === (xs = this.opened) || void 0 === xs || xs.resize(ss, ds)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class rs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ds;
        return null !== (ss = null === (ds = this.opened) || void 0 === ds ? void 0 : ds.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ds) {
        var xs;
        null === (xs = this.opened) || void 0 === xs || xs.setCosmetic(ss, ds)
      }
      setNametag(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setNametag(ss)
      }
      playEmote(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.playEmote(ss)
      }
      setOrbit(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ds;
        await this.ready, await (null === (ds = this.opened) || void 0 === ds ? void 0 : ds.untilDrawn(ss))
      }
      resize() {
        for (var ss, ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        this.size = xs, null === (ss = this.opened) || void 0 === ss || ss.resize(...xs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Es = new class {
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
        return new Xs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Xs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Xs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ds) {
        return new rs(this.current().openCharacter(ss, ds))
      }
    }
  },
  36740: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs.e,
      f: () => fs.f,
      j: () => fs.h
    });
    var fs = xs(36742);
    class Bs {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Gs {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(98), xs.e(186)]).then((() => xs(44802))))), this.characterScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(176), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(242), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(269), xs.e(98), xs.e(305), xs.e(184)]).then((() => xs(44916)))))
      }
      openMob(ss) {
        return this.mobScene.run((ds => ds.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((ds => ds.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((ds => ds.openMobLineupPreview(ss)))
      }
      openCharacter(ss, ds) {
        return this.characterScene.run((xs => xs.openCharacterPreview(ss, ds)))
      }
    }
    fs.h.setDefaultHost((() => new Gs))
  },
  39501: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      f: () => Es,
      j: () => Ys,
      k: () => Xs
    });
    var fs = xs(744),
      Bs = xs(2807);

    function Gs(ss) {
      return ss === (0, Bs.e)().B5 ? (0, Bs.e)().I5 : ss
    }

    function Ys(ss, ds) {
      const xs = Gs(ds);
      return String(xs) === String(ss.I5) ? ss.I5 : xs
    }

    function Xs(ss) {
      return !(0, fs.P)(ss) && Gs(ss) === (0, Bs.e)().I5
    }
    const rs = "gravity";

    function Es() {
      return (0, Bs.e)().physics[rs][1]
    }
  },
  39486: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ws
    });
    var fs = xs(39488),
      Bs = xs(856),
      Gs = xs(6668),
      Ys = xs(39493),
      Xs = xs(39499),
      rs = xs(39551),
      Es = xs(39501),
      qs = xs(467),
      Ns = xs.n(qs),
      Ks = xs(2807),
      ws = xs(39542),
      Ls = xs(19),
      Vs = xs(16),
      Fs = xs(39508),
      is = xs(39512),
      Os = xs(39517),
      ps = xs(39523),
      us = xs(39531),
      gs = xs(39538),
      es = xs(39540);
    const Rs = new Set(["note"]);
    const Ss = {
      stop: () => Ss,
      fade: () => Ss,
      rate: () => Ss,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ss,
      setPannerAttr: () => Ss,
      setPosition: () => Ss,
      setMuffle: () => Ss
    };
    class bs {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new rs.k, this._howl = (0, Xs.countDecodesAs)(new Gs.Howl({
          src: [...(0, fs.w)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = this._howl.play(Ys.d);
        ss && this._howl.loop(!0, ds);
        let xs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), ds);
        const fs = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(ds), fs
          },
          fade: (ss, xs, Bs) => {
            var Gs;
            return null === (Gs = this.liveHowl()) || void 0 === Gs || Gs.fade(ss, xs, Bs, ds), fs
          },
          rate: ss => {
            var xs;
            return null === (xs = this.liveHowl()) || void 0 === xs || xs.rate(ss, ds), fs
          },
          stopsAtOnce: () => this._howl.playing(ds) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(ds);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(ds) ? 1e3 * this._howl.duration(ds) / this._howl.rate(ds) : 0,
          getVolume: () => xs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => xs,
          setRelativeVolume: ss => {
            var Bs;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return xs = Vs.c.get("soundOnFromAd") ? ss : 0, null === (Bs = this.liveHowl()) || void 0 === Bs || Bs.volume(Math.min(1, xs * this._volumeMultiplier.getTotalMultipliedVal()), ds), fs
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: xs,
              coneOuterAngle: Bs = 360,
              coneOuterGain: Gs,
              distanceModel: Ys,
              maxDistance: Xs,
              panningModel: rs,
              refDistance: Es,
              rolloffFactor: qs
            } = ss;
            return this._setPannerAttr({
              id: ds,
              coneInnerAngle: xs,
              coneOuterAngle: Bs,
              coneOuterGain: Gs,
              distanceModel: Ys,
              maxDistance: Xs,
              panningModel: rs,
              refDistance: Es,
              rolloffFactor: qs
            }), fs
          },
          setPosition: ss => {
            var xs;
            return null === (xs = this.liveHowl()) || void 0 === xs || xs.pos(ss[2], ss[1], ss[0], ds), fs
          },
          setMuffle: ss => {
            const xs = this.liveHowl();
            return xs && (0, es.b)(xs, ds, ss), fs
          }
        };
        return fs
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Ys.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: ds,
          coneInnerAngle: xs = 360,
          coneOuterAngle: fs = 360,
          coneOuterGain: Bs = 0,
          distanceModel: Gs = "inverse",
          maxDistance: Ys = 1e3,
          panningModel: Xs = "HRTF",
          refDistance: rs = ws.g,
          rolloffFactor: Es = 1
        } = ss;
        const qs = this.liveHowl();
        if (null === qs) return;
        qs.pannerAttr({
          coneOuterAngle: fs
        }, ds);
        const Ns = {
          coneInnerAngle: xs,
          coneOuterAngle: fs,
          coneOuterGain: Bs,
          distanceModel: Gs,
          maxDistance: Ys,
          panningModel: Xs,
          refDistance: rs,
          rolloffFactor: Es
        };
        qs.pannerAttr(Ns, ds)
      }
    }
    const Ws = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Fs.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ls.k.subscribe("appManagerUpdated|soundVolume", (ss => {
          const ds = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const xs of ds) xs.setGlobalVolume(ss)
        }))
      }
      play(ss, ds) {
        var xs;
        let Gs, Ys = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (xs = (0, Ks.e)()) || void 0 === xs ? void 0 : xs.I5,
          Xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ws.f,
          rs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ws.g,
          qs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Ls;
        (0, Ks.e)() ? Gs = !!Array.isArray(Ys) || (0, Es.c)(Ys) !== (null === (Ls = (0, Ks.e)()) || void 0 === Ls ? void 0 : Ls.I5): Gs = !1;
        const Vs = (0, fs.l)(ss),
          is = this.loadSound(Gs ? this.spatialSounds : this.stereoSounds, ss);
        if (!Gs) {
          const ss = is.play(qs);
          return ss.setRelativeVolume(ds), ss
        }
        const Os = (0, Ks.e)(),
          ps = Array.isArray(Ys) ? Ys : Os.uH.JR(Ys),
          us = Os.uH.JR(Os.I5);
        if (!ps || Ns().sqrDist(ps, us) > Xs * Xs) return Ss;
        let es;
        if (!qs) {
          if (!this.spatialVoices.admit({
              group: Rs.has(Vs) ? null : (0, Fs.f)(ss),
              loudness: (0, Fs.e)(ds, Ns().FX(ps, us), rs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, ds;
                return null !== (ss = null === (ds = es) || void 0 === ds ? void 0 : ds.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, ds;
                return null !== (ss = null === (ds = es) || void 0 === ds ? void 0 : ds.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, ds;
                return null !== (ss = null === (ds = es) || void 0 === ds ? void 0 : ds.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = es) || void 0 === ss || ss.stop()
              }
            })) return Ss
        }
        return es = is.play(qs), es.setRelativeVolume(ds), es.setPannerAttr({
          refDistance: rs
        }), es.setPosition([ps[0], ps[1] + Bs.e.gV * Bs.e.playerEyeToHeightRatio, ps[2]]), !qs && (0, gs.f)() && (0, gs.e)(Vs, ss, ps[0] - us[0], ps[2] - us[2]), es
      }
      preload(ss) {
        const ds = (0, fs.q)(ss) ? [ss] : (0, fs.z)(ss);
        if (0 === ds.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const xs of ds) this.loadSound(this.stereoSounds, xs)
      }
      preloadAtIdle(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ps.c;
        const xs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const Bs of xs) this.idlePreloads.add(Bs);
        const fs = this.idlePreloadGeneration;
        (0, Os.c)(xs, {
          ...ds,
          Wj: () => fs !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (ds) {
              return Promise.reject(ds)
            }
          }
        })
      }
      loadSound(ss, ds) {
        const xs = ss[ds];
        if (xs) return xs;
        const Bs = this.makeSound(ss, ds);
        for (const Ys of null !== (Gs = (0, fs.t)(ds)) && void 0 !== Gs ? Gs : []) {
          var Gs;
          ss[Ys] || this.makeSound(ss, Ys)
        }
        return Bs
      }
      makeSound(ss, ds) {
        (0, ps.e)(ds);
        const xs = new bs(ds);
        return xs.setGlobalVolume(Vs.c.get("soundVolume")), ss[ds] = xs, xs
      }
      freeSoundsAfterGame() {
        (0, us.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [ds, xs] of Object.entries(ss)) !is.e.has((0, fs.l)(ds)) && xs.loaded() && (xs.unloadOnceIdle(), delete ss[ds])
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);