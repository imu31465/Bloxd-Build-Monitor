export const id = 21;
export const ids = [21];
export const modules = {
  40495: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      i: () => Uf,
      j: () => uf,
      k: () => rf,
      o: () => zf,
      q: () => Jf,
      s: () => wf
    });
    var bf = If(37375),
      ef = If(3982),
      Lf = If(3984),
      nf = If(11211),
      Ef = If(1761),
      af = If(40070),
      df = If(77),
      sf = If(88),
      Df = If(1474);

    function zf() {
      var ff;
      return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
        children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
      })
    }

    function uf(ff) {
      var tf;
      let {
        show: If
      } = ff;
      (0, Ef.f)(ef.h, (0, ef.D)());
      const af = null === (tf = (0, ef.D)()) || void 0 === tf ? void 0 : tf.menu;
      return (0, df.useEffect)((() => {
        var ff;
        If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
      }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
        showing: If,
        globallyUniqueKey: "clientGameMenu",
        children: null === af || void 0 === af ? void 0 : af.content
      })
    }
    const Xf = new Map;

    function of(ff) {
      let tf = Xf.get(ff);
      return tf || (tf = new af.d, Xf.set(ff, tf)), tf
    }

    function Cf(ff) {
      let {
        placement: tf = "bottom"
      } = ff;
      const If = (0, df.useRef)(null);
      return (0, df.useLayoutEffect)((() => of(tf).claim(If.current)), [tf]), (0, Df.jsx)("div", {
        ref: If,
        id: `clientGameHud-${tf}`,
        style: {
          display: "contents"
        }
      })
    }

    function wf(ff) {
      return (0, af.g)(of(ff))
    }

    function Uf(ff) {
      let {
        children: tf,
        placement: If = "bottom"
      } = ff;
      const bf = wf(If);
      return bf ? (0, sf.createPortal)(tf, bf) : null
    }
    const Jf = new af.d;

    function rf() {
      const ff = (0, af.g)(Jf);
      return (0, Df.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ff ? void 0 : {
          "--top-hud-floor": `${ff}px`
        },
        children: (0, Df.jsx)(Cf, {
          placement: "topCentre"
        })
      })
    }
  },
  40519: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => ef,
      f: () => Lf
    });
    var bf = If(77);

    function ef(ff) {
      return Ef(ff, af)
    }

    function Lf(ff) {
      return Ef(ff, df)
    }

    function nf(ff) {
      return `${Math.floor(ff/60)}:${String(ff%60).padStart(2,"0")}`
    }

    function Ef(ff, tf) {
      const [, If] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        if (0 === ff) return;
        const bf = window.setInterval((() => {
          const bf = tf(ff);
          If((tf => (null === tf || void 0 === tf ? void 0 : tf.endsAt) === ff && tf.value === bf ? tf : {
            endsAt: ff,
            value: bf
          }))
        }), 250);
        return () => {
          window.clearInterval(bf)
        }
      }), [ff, tf]), tf(ff)
    }

    function af(ff) {
      return (ff - performance.now()) / 1e3
    }

    function df(ff) {
      return Math.max(0, Math.ceil(af(ff)))
    }
  },
  40546: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    const bf = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function ef(ff, tf, If) {
      const ef = Math.abs(ff - tf),
        Lf = Date.now() - If;
      for (const nf of bf)
        if (ff < nf.maxDist) return ef >= nf.hardUpdateDist || Lf > nf.timeBetweenSoftChecks && ef >= nf.softUpdateDist;
      return !1
    }
  },
  11211: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      e: () => ef
    });
    let bf = null;
    const ef = function(ff) {
        const tf = {
          cycle: ff,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return bf = tf, () => {
          bf === tf && (bf = null)
        }
      },
      Lf = () => {
        var ff;
        return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
      }
  },
  64530: (ff, tf, If) => {
    function bf(ff, tf, If) {
      var bf;
      const {
        width: ef,
        height: Lf
      } = If, nf = null !== (bf = ff.text) && void 0 !== bf ? bf : ff, Ef = (nf.x / 100 - .5) * ef, af = (nf.y / 100 - .5) * Lf, df = ef / 2 - tf.x;
      if (null !== ff.text && Math.abs(Ef) <= df && af >= tf.top - Lf / 2 && af <= Lf / 2 - tf.bottom) return {
        x: nf.x,
        y: nf.y
      };
      const sf = Math.min(0 === Ef ? 1 / 0 : df / Math.abs(Ef), af > 0 ? (Lf / 2 - tf.bottom) / af : af < 0 ? (tf.top - Lf / 2) / af : 1 / 0);
      return !Number.isFinite(sf) || sf < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Ef * sf / ef * 100,
        y: 50 + af * sf / Lf * 100
      }
    }
    If.d(tf, {
      c: () => bf
    })
  },
  64191: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    const bf = 1e3;

    function ef(ff, tf) {
      const If = performance.now() + ff;
      return 0 !== tf && Math.abs(If - tf) < bf ? tf : If
    }
  },
  64527: (ff, tf, If) => {
    If.d(tf, {
      e: () => af
    });
    var bf = If(40546),
      ef = If(1379),
      Lf = If(1431),
      nf = If(64294),
      Ef = If(64530);
    class af {
      constructor(ff, tf) {
        var If;
        this.classes = ff, this.distanceKey = tf, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Cz = !1, this.Iw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Iw), null === (If = window.visualViewport) || void 0 === If || If.addEventListener("resize", this.Iw)
      }
      bindMarker(ff) {
        const tf = this.refs.get(ff);
        if (tf) return tf;
        const If = tf => {
          var bf;
          null === (bf = this.markers.get(ff)) || void 0 === bf || bf.stopObserving(), this.markers.delete(ff), tf && !this.Cz ? (this.markers.set(ff, this.mount(tf)), this.refs.set(ff, If)) : this.refs.delete(ff)
        };
        return this.refs.set(ff, If), If
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ff) {
        this.render = ff
      }
      update(ff, tf, If, bf, ef) {
        const Lf = this.markers.get(ff);
        Lf && (Lf.target ??= [0, 0, 0], Lf.target[0] = tf, Lf.target[1] = If, Lf.target[2] = bf, this.place(Lf), this.xI(Lf, ef && Math.hypot(tf - ef[0], If - ef[1], bf - ef[2])))
      }
      toggleClass(ff, tf, If) {
        var bf;
        null === (bf = this.markers.get(ff)) || void 0 === bf || bf.root.classList.toggle(tf, If)
      }
      dispose() {
        var ff;
        this.Cz = !0, window.removeEventListener("resize", this.Iw), null === (ff = window.visualViewport) || void 0 === ff || ff.removeEventListener("resize", this.Iw);
        for (const tf of this.markers.values()) tf.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ff) {
        const {
          render: tf,
          viewport: If
        } = this;
        if (!tf || !ff.target) return;
        const bf = (50 - tf.screenBandPct.y) / 100 * If.height,
          ef = {
            x: ff.halfSize.width + 8,
            top: ff.halfSize.height + 8,
            bottom: ff.halfSize.height + ff.labelsBelow + bf
          },
          Lf = tf.projectWorldPosToViewport(ff.target),
          af = null !== Lf && void 0 !== Lf ? Lf : tf.projectWorldPosToScreenPos(ff.target),
          df = (0, Ef.c)({
            x: af.x,
            y: af.y,
            text: Lf
          }, ef, If);
        (0, nf.b)(ff.root, Math.round(100 * df.x) / 100, Math.round(100 * df.y) / 100)
      }
      xI(ff, tf) {
        if (null === tf) return void(null !== ff.metres && (ff.metres = null, ff.UD.textContent = ""));
        const If = Date.now();
        (null === ff.metres || (0, bf.d)(tf, ff.metres, ff.metresShownAt)) && (ff.metres = Math.round(tf), ff.metresShownAt = If, ff.UD.textContent = (0, ef.w)(Lf.f.get().getCurrentLanguageCode(), this.distanceKey, {
          UD: String(ff.metres)
        }))
      }
      mount(ff) {
        const tf = {
            root: ff,
            UD: ff.querySelector(`.${this.classes.UD}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          If = ff.querySelector(`.${this.classes.labels}`),
          bf = new ResizeObserver((() => {
            tf.halfSize = {
              width: Math.max(ff.offsetWidth, If.offsetWidth) / 2,
              height: ff.offsetHeight / 2
            }, tf.labelsBelow = If.offsetTop + If.offsetHeight - ff.offsetHeight, this.place(tf)
          }));
        return bf.observe(ff, {
          box: "border-box"
        }), bf.observe(If, {
          box: "border-box"
        }), tf.stopObserving = () => {
          bf.disconnect()
        }, tf
      }
    }
  },
  64506: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Dt
    });
    const bf = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var ef = If(77),
      Lf = If(3982),
      nf = If(64515),
      Ef = If(41059),
      af = If(40532),
      df = If(2142),
      sf = If(28);
    const Df = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const zf = 32;

    function uf(ff, tf, If, bf) {
      return {
        tag: "line",
        attrs: {
          x1: ff,
          y1: tf,
          x2: If,
          y2: bf,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Xf(ff) {
      return {
        tag: "circle",
        attrs: {
          cx: zf,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zf,
          r: ff,
          class: "Fill"
        }
      }
    }

    function of(ff, tf) {
      return {
        tag: "path",
        attrs: {
          d: ff,
          "stroke-width": tf
        }
      }
    }

    function Cf(ff, tf, If) {
      return {
        tag: "circle",
        attrs: {
          cx: zf,
          cy: zf,
          r: ff,
          "stroke-width": tf,
          class: If
        }
      }
    }

    function wf(ff, tf, If) {
      return {
        tag: "text",
        attrs: {
          x: ff,
          y: tf,
          class: "Fill Label"
        },
        text: If
      }
    }
    const Uf = {
      pistol: ff => [uf(zf, zf - ff - 5, zf, zf - ff), uf(zf - ff - 5, zf, zf - ff, zf), uf(zf + ff, zf, zf + ff + 5, zf), Xf(1.4)],
      rifle: ff => [uf(zf, zf - ff - 8, zf, zf - ff), uf(zf, zf + ff, zf, zf + ff + 8), uf(zf - ff - 8, zf, zf - ff, zf), uf(zf + ff, zf, zf + ff + 8, zf), Xf(1)],
      smg: ff => {
        const tf = Math.PI / 2,
          If = [];
        for (let nf = 0; nf < 4; nf++) If.push((ef = nf * tf + .35, Lf = (nf + 1) * tf - .35, of(`M${zf+(bf=6+ff)*Math.cos(ef)} ${zf+bf*Math.sin(ef)} A${bf} ${bf} 0 0 1 ${zf+bf*Math.cos(Lf)} ${zf+bf*Math.sin(Lf)}`, 2)));
        var bf, ef, Lf;
        return [...If, Xf(1.4)]
      },
      shotgun: ff => [Cf(ff, 3, "Ring Outline"), Cf(ff, 1.5, "Ring")],
      marksman: ff => [of(`M${26-ff/2} ${39+ff/2} L32 33 L${38+ff/2} ${39+ff/2}`, 2), uf(14 - ff, zf, 24 - ff, zf, 1.5), uf(40 + ff, zf, 50 + ff, zf, 1.5), uf(14 - ff, 30, 14 - ff, 34, 1.5), uf(50 + ff, 30, 50 + ff, 34, 1.5)],
      machineGun: ff => {
        const tf = 10 + ff,
          If = [];
        for (const [bf, ef] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) If.push(of(`M${zf+bf*tf} ${zf+ef*(tf-5)} L${zf+bf*tf} ${zf+ef*tf} L${zf+bf*(tf-5)} ${zf+ef*tf}`, 2));
        return [...If, uf(zf, 28, zf, 36, 1.5), uf(28, zf, 36, zf, 1.5)]
      },
      launcher: () => [uf(14, 30, 50, 30, 1.5), uf(zf, 24, zf, 52, 1.5), uf(28, 38, 36, 38, 1.5), uf(29, 44, 35, 44, 1.5), uf(30, 50, 34, 50, 1.5), wf(38, 40, "100"), wf(37, 46, "200"), Xf(1.4, 30)],
      melee: () => [of("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Xf(1.2)],
      throwable: () => [Xf(1.6)]
    };

    function Jf(ff) {
      let {
        tag: tf,
        attrs: If,
        text: bf
      } = ff, ef = `<${tf}`;
      for (const [Lf, nf] of Object.entries(If)) ef += ` ${Lf}="${nf}"`;
      return void 0 === bf ? `${ef}/>` : `${ef}>${bf}</${tf}>`
    }
    class rf {
      constructor(ff, tf) {
        this.api = ff, this.localPlayerId = tf, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ff => {
          this.element = ff, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ff && !this.enabled && (ff.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, df.getRemInPx)()))
        }, this.tokens = [sf.f.subscribe("aimingOverlay", (ff => {
          this.sniperOverlay = "sniper" === ff
        })), sf.f.subscribe("mouseState", (ff => {
          let {
            isDown: tf
          } = ff;
          this.mouseDown = tf
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      XT(ff) {
        ff !== this.enabled && (this.enabled = ff, this.drawnVisible = null, ff || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ff, tf) {
        var If, bf;
        if (!this.enabled) return;
        const {
          api: ef
        } = this, Lf = ef.isAlive(this.localPlayerId) && null !== (If = null === (bf = ef.Tm(this.localPlayerId)) || void 0 === bf ? void 0 : bf.name) && void 0 !== If ? If : null, nf = (Ef = Lf) && Df[Ef] || null;
        var Ef;
        if (this.setOwnsCrosshair(null !== nf), !this.element) return;
        const af = ef.getHeldGunInaccuracy(),
          df = null !== af,
          sf = null !== nf && !this.sniperOverlay && ef.isCrosshairShown();
        if (sf !== this.drawnVisible && (this.drawnVisible = sf, this.element.style.display = sf ? "block" : "none"), !sf) return;
        const zf = df ? function(ff) {
            return "launcher" === ff || "melee" === ff || "throwable" === ff ? "none" : "shotgun" === ff ? "cone" : "offset"
          }(nf) : "none",
          uf = null !== af && void 0 !== af ? af : 0;
        "cone" === zf ? this.drawCone(nf, this.coneRadiusVh(uf, tf) * this.gapPerVh, ff) : (this.coneDrawn = !1, this.draw(nf, "none" === zf ? 2 : this.offsetGap(uf)));
        const Xf = !df && this.mouseDown;
        Xf !== this.drawnPressed && (this.drawnPressed = Xf, this.element.classList.toggle("Pressed", Xf))
      }
      dispose() {
        for (const ff of this.tokens) sf.f.unsubscribe(ff);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ff, tf) {
        var If, bf;
        ff !== this.drawnFamily ? (this.drawnFamily = ff, this.drawnGap = tf, this.element.innerHTML = function(ff, tf) {
          return `<svg viewBox="0 0 64 64">${Uf[ff](tf).map(Jf).join("")}</svg>`
        }(ff, tf), this.shapes = Array.from(null !== (If = null === (bf = this.element.firstElementChild) || void 0 === bf ? void 0 : bf.children) && void 0 !== If ? If : [])) : tf !== this.drawnGap && (this.drawnGap = tf, function(ff, tf, If) {
          const bf = Uf[tf](If);
          for (let ef = 0; ef < bf.length; ef++)
            for (const [tf, If] of Object.entries(bf[ef].attrs)) {
              const bf = String(If);
              ff[ef].getAttribute(tf) !== bf && ff[ef].setAttribute(tf, bf)
            }
        }(this.shapes, ff, tf))
      }
      drawCone(ff, tf, If) {
        ff === this.drawnFamily && this.coneDrawn ? this.shownRadius += (tf - this.shownRadius) * (1 - Math.exp(-If / 80)) : this.shownRadius = tf, this.coneDrawn = !0, this.draw(ff, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ff, tf) {
        if (!(tf > 0)) return 1;
        const If = ff * Ef.g / 2;
        return Math.max(50 * Math.tan(If) / tf, 1)
      }
      offsetGap(ff) {
        const tf = 2 + ((0, af.f)(ff) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * tf) / 2)
      }
      setOwnsCrosshair(ff) {
        ff !== this.ownsCrosshair && (this.ownsCrosshair = ff, document.body.classList.toggle("FrontlineCustomCrosshair", ff))
      }
    }
    var Tf = If(1293),
      Of = If.n(Tf),
      kf = If(40495),
      Kf = If(37571),
      lf = If(1379),
      Bf = If(1761),
      Qf = If(40519),
      Yf = If(64523),
      Af = If(64191);
    const Sf = "frontlineHudChanged",
      Vf = "frontlineScoreboardChanged";
    class jf {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      Fs(ff) {
        this.wire = ff, sf.f.Os(Sf, ff, !0)
      }
      receiveScoreboard(ff) {
        const tf = "scoreboard" === ff[0] ? (0, Af.c)(ff[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ff,
          endsAt: tf
        }, sf.f.Os(Vf, this.scoreboard, !0)
      }
    }
    var Rf = If(1474);
    const Pf = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function yf(ff) {
      let {
        className: tf,
        point: If
      } = ff;
      const [bf, ef, Lf, nf, Ef, af] = If;
      return (0, Rf.jsxs)("div", {
        className: Of()(tf, `Owner-${ef||"None"}`, `Leader-${nf||"None"}`, {
          Contested: Ef,
          Here: af
        }),
        children: [(0, Rf.jsx)("span", {
          className: "FrontlinePointLetter",
          children: bf
        }), (0, Rf.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Lf}%`
          }
        })]
      })
    }
    const mf = (0, ef.memo)((function(ff) {
        let {
          points: tf,
          markers: If
        } = ff;
        const {
          t: bf
        } = (0, lf.B)();
        return tf ? (0, Rf.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: tf.map((ff => {
            const [tf, , , , , , , ef] = ff;
            return (0, Rf.jsxs)("div", {
              ref: If.points.bindMarker(tf),
              className: "FrontlinePointMarker",
              children: [(0, Rf.jsx)(yf, {
                className: "FrontlinePointMarkerTile",
                point: ff
              }), (0, Rf.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [ef && (0, Rf.jsx)("span", {
                  className: Of()("FrontlinePointMarkerHomeTurf", `Team-${ef}`),
                  children: bf("frontlineHud:homeTurf", {
                    team: bf(Pf[ef])
                  })
                }), (0, Rf.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, tf)
          }))
        }) : null
      })),
      hf = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      vf = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Nf(ff) {
      let {
        hud: tf,
        crosshair: If,
        damage: bf,
        markers: ef
      } = ff;
      const Lf = (0, Bf.f)(Sf, tf.getWire()),
        nf = (0, Bf.f)(Vf, tf.getScoreboard());
      return (0, Rf.jsxs)(Rf.Fragment, {
        children: [(0, Rf.jsx)(Yf.e, {
          controller: bf
        }), (0, Rf.jsx)(mf, {
          points: "scoreboard" === nf.wire[0] ? nf.wire[6] : null,
          markers: ef
        }), (0, Rf.jsx)(Zf, {
          view: nf
        }), (0, Rf.jsx)("div", {
          className: "FrontlineReticle",
          ref: If.bindElement
        }), (0, Rf.jsx)(kf.i, {
          children: (0, Rf.jsx)(Gf, {
            wire: Lf
          })
        })]
      })
    }
    const Gf = (0, ef.memo)((function(ff) {
        let {
          wire: tf
        } = ff;
        const {
          t: If
        } = (0, lf.B)();
        if ("capture" === tf[0]) {
          const [, ff, bf, ef, Lf, nf, Ef] = tf, af = Math.round(ef / 100 * 24);
          return (0, Rf.jsxs)("div", {
            className: Of()("FrontlinePlate", `Status-${bf}`, `Leader-${Lf||"None"}`),
            children: [(0, Rf.jsx)(qf, {}), (0, Rf.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Rf.jsx)("span", {
                className: "FrontlineObjective",
                children: ff
              }), (0, Rf.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Rf.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: If("frontlineHud:objective", {
                    point: ff,
                    friendly: nf,
                    enemy: Ef
                  })
                }), (0, Rf.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: If(hf[bf])
                })]
              }), (0, Rf.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(ef).padStart(3, "0"), (0, Rf.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Rf.jsx)(Mf, {
              segments: 24,
              lit: af
            })]
          })
        }
        if ("alert" === tf[0]) {
          const [, ff, bf, ef] = tf;
          return (0, Rf.jsxs)("div", {
            className: Of()("FrontlinePlate", "FrontlineAlert", `Tone-${ef}`),
            children: [(0, Rf.jsx)(qf, {}), (0, Rf.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: If(vf[ff])
            }), (0, Rf.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: bf
            })]
          })
        }
        return null
      })),
      Zf = (0, ef.memo)((function(ff) {
        let {
          view: tf
        } = ff;
        const {
          t: If
        } = (0, lf.B)(), bf = (0, ef.useRef)(null), Lf = function(ff, tf) {
          const [If, bf] = (0, ef.useState)(!1);
          return (0, ef.useLayoutEffect)((() => {
            const tf = ff.current;
            if (!tf) return;
            const If = document.querySelector(`.${Kf.n}`),
              ef = document.querySelector(`.${Kf.q}`),
              Lf = () => {
                var ff;
                const Lf = tf.querySelector(".FrontlineTeamTrack"),
                  nf = (0, df.getRemInPx)(),
                  Ef = tf.getBoundingClientRect().width - 2 * (null !== (ff = null === Lf || void 0 === Lf ? void 0 : Lf.getBoundingClientRect().width) && void 0 !== ff ? ff : 0),
                  af = window.innerWidth / 2,
                  sf = If ? If.getBoundingClientRect().right : 0,
                  Df = ef ? ef.getBoundingClientRect().left : window.innerWidth,
                  zf = Math.min(af - sf, Df - af) - Kf.m - Ef / 2,
                  uf = zf < 6 * nf,
                  Xf = uf ? (window.innerWidth - Ef) / 2 - Kf.m : zf;
                tf.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Xf,14*nf)))}px`), bf(uf)
              };
            Lf();
            const nf = new ResizeObserver(Lf);
            for (const ff of [tf, If, ef]) ff && nf.observe(ff);
            return window.addEventListener("resize", Lf), () => {
              nf.disconnect(), window.removeEventListener("resize", Lf)
            }
          }), [ff, tf]), If
        }(bf, "scoreboard" === tf.wire[0]);
        if ("scoreboard" !== tf.wire[0]) return null;
        const [, nf, Ef, af, sf, , Df] = tf.wire, zf = "Red" === nf ? "Blue" : "Red";
        return (0, Rf.jsxs)("div", {
          className: Of()("FrontlineScoreboardContainer", {
            Below: Lf
          }),
          children: [(0, Rf.jsxs)("div", {
            ref: bf,
            className: "FrontlineScoreboard",
            children: [(0, Rf.jsx)(qf, {}), (0, Rf.jsx)(xf, {
              team: nf,
              tickets: Ef,
              goal: sf,
              side: "Friendly"
            }), (0, Rf.jsx)("div", {
              className: "FrontlinePoints",
              children: Df.map((ff => (0, Rf.jsx)(yf, {
                className: "FrontlinePoint",
                point: ff
              }, ff[0])))
            }), (0, Rf.jsx)(xf, {
              team: zf,
              tickets: af,
              goal: sf,
              side: "Enemy"
            })]
          }), (0, Rf.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Rf.jsx)(Wf, {
              endsAt: tf.endsAt
            }), (0, Rf.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: If("frontlineHud:ticketGoal", {
                goal: sf
              })
            })]
          })]
        })
      }));

    function xf(ff) {
      let {
        team: tf,
        tickets: If,
        goal: bf,
        side: ef
      } = ff;
      const {
        t: Lf
      } = (0, lf.B)(), nf = String(If).padStart(3, "0"), Ef = nf.search(/[1-9]/), af = -1 === Ef ? nf : nf.slice(0, Ef), df = Math.min(20, Math.floor(If / bf * 20));
      return (0, Rf.jsxs)("div", {
        className: Of()("FrontlineTeamScore", ef, `Team-${tf}`),
        children: [(0, Rf.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Rf.jsx)("span", {
            className: "Lead",
            children: af
          }), -1 !== Ef && nf.slice(Ef)]
        }), (0, Rf.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Rf.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Lf(Pf[tf])
          }), (0, Rf.jsx)(Mf, {
            segments: 20,
            lit: df
          })]
        })]
      })
    }

    function Mf(ff) {
      let {
        segments: tf,
        lit: If
      } = ff;
      return (0, Rf.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: tf
        }, ((ff, tf) => (0, Rf.jsx)("i", {
          className: Of()({
            Lit: tf < If
          })
        }, tf)))
      })
    }

    function Wf(ff) {
      let {
        endsAt: tf
      } = ff;
      const If = (0, Qf.f)(tf);
      return (0, Rf.jsx)("div", {
        className: Of()("FrontlineClock", {
          Urgent: If <= 60
        }),
        children: (0, Qf.b)(If)
      })
    }

    function qf() {
      return (0, Rf.jsxs)(Rf.Fragment, {
        children: [(0, Rf.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Rf.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var gf = If(64527);
    class pf {
      constructor(ff) {
        this.hud = ff, this.points = new gf.e({
          labels: "FrontlinePointMarkerLabels",
          UD: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ff, tf) {
        this.points.setRender(ff);
        const If = this.hud.getScoreboard().wire;
        if ("scoreboard" === If[0] && this.points.hasMarkers())
          for (const [bf, , , , , , ef] of If[6]) ef && this.points.update(bf, ef[0], ef[1] + 2.5, ef[2], tf)
      }
    }
    var Ff = If(8556),
      Hf = If(4465);
    const ft = "frontlineRoundEndChanged";
    class tt {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      Fs(ff) {
        const tf = "roundEnd" === ff[0] ? performance.now() + ff[5] : 0;
        this.view = {
          wire: ff,
          key: this.view.key + 1,
          endsAt: tf
        }, sf.f.Os(ft, this.view, !0)
      }
    }
    var It = If(3716);
    const bt = (0, ef.lazy)((() => (0, Hf.b)(Promise.all([If.e(287), If.e(255)]).then((() => If(66660))), (ff => ff.FrontlineMvpLineup)))),
      et = [4800, 4e3, 3200],
      Lt = [1, 0, 2],
      nt = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Et = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function dt(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, Bf.f)(ft, tf.getView()),
        bf = (0, Qf.e)(If.endsAt);
      return "roundEnd" !== If.wire[0] || 1e3 * bf < -2e3 ? null : (0, Rf.jsx)(ct, {
        wire: If.wire,
        secondsLeft: Math.max(0, Math.ceil(bf))
      }, If.key)
    }
    const ct = (0, ef.memo)((function(ff) {
      let {
        wire: tf,
        secondsLeft: If
      } = ff;
      const {
        t: Lf
      } = (0, lf.B)();
      (0, ef.useEffect)((() => (0, It.e)()), []);
      const [, nf, Ef, af, df, , sf, Df] = tf, zf = (0, ef.useMemo)((() => Lt.filter((ff => ff < Df.length))), [Df]), uf = (0, ef.useMemo)((() => zf.map((ff => {
        const [, , , , , tf, If] = Df[ff];
        return {
          cosmetics: bf.map(((ff, If) => [ff, tf[If]])),
          size: 0 === ff ? 1.15 : .85,
          heldGun: {
            name: If,
            aimed: 0 === ff
          },
          showAfterMs: et[ff]
        }
      }))), [Df, zf]);
      return (0, Rf.jsxs)("div", {
        className: Of()("FrontlineRoundEnd", `Result-${nf}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Rf.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Rf.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Rf.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Rf.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Rf.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Xf = Lf(nt[nf]), /\p{Script=Arabic}/u.test(Xf) ? [Xf] : (0, Ff.b)(Xf)).map(((ff, tf) => (0, Rf.jsx)("span", {
              style: {
                "--letter": tf
              },
              children: ff
            }, tf)))]
          }), (0, Rf.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Ef && "victory" === nf && (0, Rf.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Lf("frontlineRoundEnd:comeback")
            }), (0, Rf.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Rf.jsx)("b", {
                className: "Friendly",
                children: af
              }), " \u2013 ", (0, Rf.jsx)("b", {
                className: "Enemy",
                children: df
              })]
            })]
          })]
        }), zf.length > 0 && (0, Rf.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": zf.length
          },
          children: [(0, Rf.jsx)(ef.Suspense, {
            fallback: null,
            children: (0, Rf.jsx)(bt, {
              className: "FrontlineRoundEndLineup",
              players: uf
            })
          }), zf.map((ff => (0, Rf.jsx)(st, {
            mvp: Df[ff],
            place: ff
          }, ff)))]
        }), (0, Rf.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Lf("frontlineRoundEnd:nextFront", {
            map: sf,
            seconds: String(If)
          })
        })]
      });
      var Xf
    }));

    function st(ff) {
      let {
        mvp: tf,
        place: If
      } = ff;
      const {
        t: bf
      } = (0, lf.B)(), [ef, Lf, nf, Ef, af] = tf, [df, sf] = bf(function(ff, tf) {
        return 1 === tf && "damage" !== ff ? `frontlineRoundEnd:${ff}One` : `frontlineRoundEnd:${ff}`
      }(nf, Ef), {
        name: "\0",
        count: Ef.toLocaleString()
      }).split("\0");
      return (0, Rf.jsxs)("div", {
        className: Of()("FrontlineMvpCard", `Place-${If+1}`, `Team-${Lf}`),
        style: {
          "--revealMs": `${et[If]}ms`
        },
        children: [(0, Rf.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Rf.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Rf.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: bf(Et[If])
        }), (0, Rf.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [df, (0, Rf.jsx)("span", {
            className: "FrontlineMvpName",
            children: ef
          }), sf]
        }), (0, Rf.jsx)("div", {
          className: "FrontlineMvpKit",
          children: af
        })]
      })
    }
    const Dt = function(ff, tf, If, bf) {
      let {
        localPlayerId: Ef
      } = bf;
      const af = new jf,
        df = new tt;
      let sf = null,
        Df = null,
        zf = null,
        uf = null,
        Xf = null,
        of = [!1, !1];
      const Cf = () => {
        var ff, tf;
        const [If, bf] = of;
        null === (ff = Df) || void 0 === ff || ff.XT(!If), null === (tf = zf) || void 0 === tf || tf.XT(!bf)
      };
      return {
        onCreate: ff => {
          sf = ff, Df = new rf(ff, Ef), zf = new nf.d(ff, Ef), uf = new pf(af), Cf(), Xf = (0, Lf.R)((0, ef.createElement)(ef.Fragment, null, (0, ef.createElement)(Nf, {
            hud: af,
            crosshair: Df,
            damage: zf,
            markers: uf
          }), (0, ef.createElement)(dt, {
            controller: df
          })))
        },
        onClose: () => {
          var ff, tf, If, bf;
          null === (ff = Xf) || void 0 === ff || ff(), null === (tf = Df) || void 0 === tf || tf.dispose(), Df = null, null === (If = zf) || void 0 === If || If.dispose(), zf = null, null === (bf = uf) || void 0 === bf || bf.points.dispose(), uf = null, sf = null
        },
        onAfterRender: (ff, tf) => {
          var If, bf, ef, Lf, nf;
          null === (If = Df) || void 0 === If || If.frame(ff, tf.tanHalfFovY), null === (bf = zf) || void 0 === bf || bf.frame(tf.cameraHeading), null === (ef = uf) || void 0 === ef || ef.frame(tf, null !== (Lf = null === (nf = sf) || void 0 === nf ? void 0 : nf.getPositionView(Ef)) && void 0 !== Lf ? Lf : null)
        },
        onReceivedMessageFromServer: (ff, tf) => {
          "frontlineHud" === ff ? af.Fs(tf) : "frontlineScoreboard" === ff ? af.receiveScoreboard(tf) : "frontlineRoundEnd" === ff ? df.Fs(tf) : "frontlinePrefs" === ff && (of = tf, Cf())
        }
      }
    }
  },
  40070: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => Lf
    });
    var bf = If(77);
    class ef {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ff) {
        if (ff !== this.value) {
          this.value = ff;
          for (const ff of this.listeners) ff()
        }
      }
      claim(ff) {
        return this.set(ff), () => {
          this.value === ff && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Lf(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }
  },
  8556: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef
    });
    const bf = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function ef(ff) {
      return null === bf ? Array.from(ff) : Array.from(bf.segment(ff), (ff => {
        let {
          segment: tf
        } = ff;
        return tf
      }))
    }
  },
  64294: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff) {
      let tf = bf.get(ff);
      return tf || (tf = {
        hidden: ff.hidden,
        x: NaN,
        y: NaN
      }, bf.set(ff, tf)), tf
    }

    function Lf(ff, tf) {
      const If = ef(ff);
      If.hidden !== tf && (If.hidden = tf, ff.hidden = tf)
    }

    function nf(ff, tf, If) {
      const bf = ef(ff);
      bf.x === tf && bf.y === If || (bf.x = tf, bf.y = If, ff.style.translate = `${tf}vw ${If}vh`)
    }
  },
  41094: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    const bf = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);