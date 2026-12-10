export const id = 153;
export const ids = [153];
export const modules = {
  40528: (ff, tf, If) => {
    If.d(tf, {
      b: () => Cf,
      c: () => Kf
    });
    If(37340);
    var bf = If(77),
      ef = If(1761),
      Lf = If(2412),
      nf = If(2455),
      Ef = If(22),
      af = If(3952),
      df = If(40532),
      sf = If(40535),
      Df = If(37323),
      zf = If(37333),
      uf = If(37346),
      Xf = If(37343);
    var of = If(1474);
    const Cf = (0, bf.memo)((function() {
      var ff;
      const {
        isTouchScreen: tf,
        clientEscMenuOptions: If,
        scriptedCameraFacing: Lf,
        crosshairShownOverride: Cf,
        crosshairGameView: Uf
      } = (0, Ef.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Jf = (0, af.j)("gunshotOrigin"), rf = (0, bf.useRef)(null), Tf = (0, bf.useRef)(!1), [Of, kf] = (0, bf.useState)(wf);
      (0, ef.e)("cameraZoomSet", kf), (0, bf.useEffect)((() => {
        kf(wf())
      }), []);
      const lf = (0, nf.i)("heldItemAim"),
        Bf = (0, uf.l)(),
        Qf = (0, af.j)("_spectatorHud"),
        Af = null !== (ff = null === Qf || void 0 === Qf ? void 0 : Qf.watchingId) && void 0 !== ff ? ff : null,
        Sf = !0 === (null === Qf || void 0 === Qf ? void 0 : Qf.close),
        Vf = null === Qf || void 0 === Qf ? void 0 : Qf.viewedCrosshair,
        jf = null === Qf || void 0 === Qf ? void 0 : Qf.holdsGun,
        Rf = (0, bf.useMemo)((() => function(ff, tf) {
          if (null === ff || void 0 === ff || null === ff.watchingId || !ff.close) return null;
          const If = void 0 === ff.viewedCrosshair ? null : (0, Xf.f)(ff.viewedCrosshair);
          return {
            settings: null !== If && void 0 !== If ? If : tf,
            gun: !0 === ff.holdsGun
          }
        }({
          watchingId: Af,
          close: Sf,
          viewedCrosshair: Vf,
          holdsGun: jf
        }, Bf)), [Af, Sf, Vf, jf, Bf]),
        Pf = null === Rf ? lf.gun : Rf.gun,
        yf = null === Rf ? Bf : Rf.settings,
        mf = (0, bf.useRef)(yf);
      mf.current = yf;
      const hf = (0, bf.useRef)(!0);
      hf.current = null === Rf;
      const [vf, Nf] = (0, bf.useState)(!1);
      (0, bf.useEffect)((() => (0, sf.i)("crosshairAccuracy", Kf)), []), (0, ef.e)("mouseState", (ff => {
        let {
          isDown: tf
        } = ff;
        const If = tf && hf.current;
        Tf.current = If, rf.current && (rf.current.style.transform = (0, zf.g)(If, mf.current.growOnClick)), "shapes" === mf.current.style && Nf(If)
      }));
      const Gf = (0, Df.h)(tf, If.touchActionButtons),
        Zf = (0, df.c)(Uf, Cf);
      if (null !== Rf) {
        if (!1 === Zf) return null
      } else {
        if (!(null !== Zf && void 0 !== Zf ? Zf : (0, df.i)(lf, Of > 1, Gf, Jf))) return null;
        if ("movement" === Lf || "cursor" === Lf) return null
      }
      return (0, of.jsxs)(of.Fragment, {
        children: [Pf && (0, of.jsx)(Yf, {
          custom: yf.forGuns && "shapes" === yf.style ? yf : null,
          touch: tf,
          watched: null !== Rf
        }), !Pf && (0, of.jsx)(zf.e, {
          settings: yf,
          touch: tf,
          pressRef: rf,
          pressed: "shapes" === yf.style ? vf : Tf.current
        })]
      })
    }));

    function wf() {
      return Lf.gameBridge.lookup("cameraZoom", null)
    }
    const Uf = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Jf = {
        current: null
      },
      rf = {
        current: null
      };
    let Tf = 0,
      Of = 0,
      kf = !1;

    function Kf(ff) {
      Of = ff, Uf[0].current || Jf.current || rf.current ? Qf(lf()) : Tf = ff
    }

    function lf() {
      return kf ? 0 : Of
    }

    function Bf(ff) {
      return ((0, df.f)(ff) - (0, df.f)(0)) * window.innerHeight / 100
    }

    function Qf(ff) {
      var tf;
      if (null === (tf = rf.current) || void 0 === tf || tf.call(rf, Bf(ff)), Uf[0].current) {
        const tf = `${(0,df.f)(ff)}vh`;
        Uf[0].current.style.transform = `translateX(calc(0px - ${tf}))`, Uf[1].current.style.transform = `translateX(calc(0px + ${tf}))`, Uf[2].current.style.transform = `translateY(calc(0px - ${tf}))`, Uf[3].current.style.transform = `translateY(calc(0px + ${tf}))`
      }
      Jf.current && (Jf.current.style.filter = `blur(${Math.round(ff/10)}px)`)
    }

    function Yf(ff) {
      let {
        custom: tf,
        touch: If,
        watched: Lf
      } = ff;
      const nf = (0, ef.f)("aimingOverlay", "none"),
        Ef = "1.2vh",
        af = "0.3vh";
      (0, bf.useEffect)((() => {
        Tf && !kf && Qf(Tf)
      }), []);
      const df = (0, bf.useRef)(null !== tf),
        sf = (0, bf.useRef)(!1);
      return (0, bf.useLayoutEffect)((() => {
        var ff;
        (kf = Lf, tf) ? null === (ff = rf.current) || void 0 === ff || ff.call(rf, Bf(lf())): (df.current || Lf || sf.current) && Qf(lf());
        df.current = null !== tf, sf.current = Lf
      }), [tf, Lf]), (0, bf.useLayoutEffect)((() => () => {
        kf = !1
      }), []), (0, of.jsxs)(of.Fragment, {
        children: ["sniper" === nf && (0, of.jsxs)("div", {
          ref: Jf,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, of.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, of.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, of.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, of.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, of.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === nf ? 0 : 1
          },
          children: [tf && (0, of.jsx)(zf.e, {
            settings: tf,
            touch: If,
            spreadRef: rf
          }), !tf && (0, of.jsxs)(of.Fragment, {
            children: [(0, of.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ef,
                height: af,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Uf[0]
            }), (0, of.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Ef,
                height: af,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Uf[1]
            }), (0, of.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: af,
                height: Ef,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Uf[2]
            }), (0, of.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: af,
                height: Ef,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Uf[3]
            })]
          })]
        })]
      })
    }
  },
  37333: (ff, tf, If) => {
    If.d(tf, {
      e: () => of,
      g: () => Xf
    });
    If(37340);
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(37330);

    function Ef(ff, tf) {
      return Math.max(1, Math.round(ff * tf))
    }

    function af(ff, tf) {
      const If = tf * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        bf = function(ff, tf) {
          if (ff.lines) return Ef(ff.lineThickness, tf) % 2;
          if (ff.dot) return Ef(ff.dotSize, tf) % 2;
          return df(ff, tf) % 2
        }(ff, tf),
        ef = sf(ff.lineThickness * If, bf),
        Lf = Ef(ff.lineLength, If),
        nf = Math.round(ff.gap * If),
        af = ff.outline > 0 ? Ef(ff.outline, If) : 0,
        zf = [];
      if (ff.lines && (zf.push({
          x: ef + nf,
          y: 0,
          w: Lf,
          h: ef,
          arm: "right"
        }), zf.push({
          x: -nf - Lf,
          y: 0,
          w: Lf,
          h: ef,
          arm: "left"
        }), zf.push({
          x: 0,
          y: ef + nf,
          w: ef,
          h: Lf,
          arm: "down"
        }), ff.tStyle || zf.push({
          x: 0,
          y: -nf - Lf,
          w: ef,
          h: Lf,
          arm: "up"
        }), 0 === nf && zf.push({
          x: 0,
          y: 0,
          w: ef,
          h: ef
        })), ff.dot) {
        const tf = sf(ff.dotSize * If, bf),
          Lf = ff.lines && 0 === nf && ff.dotSize > ff.lineThickness ? Math.max(tf, ef + 2) : tf,
          Ef = (ef - Lf) / 2;
        zf.push({
          x: Ef,
          y: Ef,
          w: Lf,
          h: Lf
        })
      }
      const uf = zf.map((ff => ({
        ...ff,
        x: ff.x - af,
        y: ff.y - af,
        w: ff.w + 2 * af,
        h: ff.h + 2 * af
      })));
      let Xf = null,
        of = null;
      if (ff.circle) {
        const tf = Ef(ff.circleThickness, If),
          Lf = function(ff, tf) {
            return ff + (ff % 2 === tf ? 0 : 1)
          }(df(ff, If), bf),
          nf = (ef - Lf) / 2;
        Xf = Df(nf, Lf, tf), af > 0 && (of = Df(nf - af, Lf + 2 * af, tf + 2 * af))
      }
      return {
        cell: ef,
        fills: zf,
        outlines: af > 0 ? uf : [],
        ring: Xf,
        ringOutline: of
      }
    }

    function df(ff, tf) {
      return Math.round(ff.circleRadius * tf * 2 + Ef(ff.circleThickness, tf))
    }

    function sf(ff, tf) {
      return Math.max(2 - tf, 2 * Math.round((ff - tf) / 2) + tf)
    }

    function Df(ff, tf, If) {
      const bf = 2 * If >= tf - 1;
      return {
        x: ff,
        y: ff,
        size: tf,
        border: Math.min(If, Math.floor(tf / 2)),
        filled: bf
      }
    }
    var zf = If(1474);
    const uf = 1.4;

    function Xf(ff, tf) {
      return ff && tf ? `scale(${uf})` : "scale(1)"
    }

    function of(ff) {
      return "classic" === ff.settings.style ? (0, zf.jsx)(Uf, {
        ...ff
      }) : (0, zf.jsx)(lf, {
        ...ff
      })
    }
    const Cf = .125;

    function wf(ff, tf) {
      const If = {};
      if (ff.color !== nf.g.color && (If.color = (0, nf.m)(ff.color)), ff.opacity !== nf.g.opacity && (If.opacity = ff.opacity / 100), ff.outline !== nf.g.outline || ff.outlineColor !== nf.g.outlineColor) {
        const tf = ff.outline,
          bf = (0, nf.m)(ff.outlineColor);
        If.textShadow = tf > 0 ? `-${tf}px 0 ${bf}, 0 ${tf}px ${bf}, ${tf}px 0 ${bf}, 0 -${tf}px ${bf}` : "none"
      }
      if (ff.size !== nf.g.size) {
        const bf = ff.size / 100;
        If.fontSize = tf ? `calc(max(1.3rem, 18px) * ${bf})` : `calc(1.3rem * ${bf})`, If.marginTop = `-${Cf}em`, If.transformOrigin = `50% calc(50% + ${Cf}em)`
      }
      return If
    }

    function Uf(ff) {
      let {
        settings: tf,
        touch: If,
        inPreview: bf,
        inEditor: Lf,
        pressed: nf = !1,
        pressRef: Ef
      } = ff;
      return (0, zf.jsx)("div", {
        className: ef()("Crosshair", {
          Touch: If,
          CrosshairInPreview: bf,
          CrosshairInEditor: Lf || bf
        }),
        ref: Ef,
        style: {
          transform: Xf(nf, tf.growOnClick),
          ...wf(tf, If)
        },
        children: "+"
      })
    }

    function Jf(ff, tf) {
      return ff / tf + "px"
    }

    function rf(ff, tf, If, bf) {
      return {
        ...kf(ff, tf, If),
        width: Jf(ff.w, If),
        height: Jf(ff.h, If),
        background: bf
      }
    }

    function Tf(ff, tf, If) {
      return {
        left: Jf(ff.x, tf),
        top: Jf(ff.y, tf),
        width: Jf(ff.size, tf),
        height: Jf(ff.size, tf),
        borderWidth: Jf(ff.border, tf),
        borderColor: If,
        background: ff.filled ? If : void 0
      }
    }
    const Of = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function kf(ff, tf, If) {
      const [bf, ef] = ff.arm ? Of[ff.arm] : [0, 0], Lf = Math.round(tf * If);
      return {
        left: Jf(ff.x + bf * Lf, If),
        top: Jf(ff.y + ef * Lf, If)
      }
    }

    function Kf(ff) {
      return ff.arm ? {
        "data-arm": ff.arm,
        "data-x": ff.x,
        "data-y": ff.y
      } : {}
    }

    function lf(ff) {
      let {
        settings: tf,
        inPreview: If,
        inEditor: bf,
        pressed: Ef = !1,
        spread: df,
        spreadRef: sf
      } = ff;
      const Df = (0, Lf.useRef)(null),
        {
          box: Xf,
          dpr: of
        } = function(ff) {
          const [tf, If] = (0, Lf.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Lf.useLayoutEffect)((() => {
            const tf = ff.current;
            if (!tf) return;
            const bf = () => {
              const ff = tf.getBoundingClientRect(),
                bf = window.devicePixelRatio || 1;
              If((tf => tf.dpr === bf && tf.box.left === ff.left && tf.box.top === ff.top && tf.box.width === ff.width && tf.box.height === ff.height ? tf : {
                box: {
                  left: ff.left,
                  top: ff.top,
                  width: ff.width,
                  height: ff.height
                },
                dpr: bf
              }))
            };
            bf();
            const ef = new ResizeObserver(bf);
            return ef.observe(tf), window.addEventListener("resize", bf), window.addEventListener("scroll", bf, !0), () => {
              ef.disconnect(), window.removeEventListener("resize", bf), window.removeEventListener("scroll", bf, !0)
            }
          }), [ff]), tf
        }(Df),
        Cf = (0, Lf.useRef)(of);
      Cf.current = of;
      const wf = af(tf, of, Ef && tf.growOnClick ? uf : 1),
        Uf = function(ff, tf, If) {
          const bf = Math.round((ff.left + ff.width / 2) * If - tf / 2),
            ef = Math.round((ff.top + ff.height / 2) * If - tf / 2);
          return {
            x: bf / If - ff.left,
            y: ef / If - ff.top
          }
        }(Xf, wf.cell, of),
        Jf = (0, nf.m)(tf.color),
        Of = (0, nf.m)(tf.outlineColor),
        lf = (0, Lf.useRef)(0);
      (0, Lf.useLayoutEffect)((() => {
        if (sf) return sf.current = ff => {
          var tf;
          lf.current = ff, null === (tf = Df.current) || void 0 === tf || tf.querySelectorAll("[data-arm]").forEach((tf => {
            Object.assign(tf.style, kf(function(ff) {
              return {
                x: Number(ff.dataset.x),
                y: Number(ff.dataset.y),
                arm: ff.dataset.arm
              }
            }(tf), ff, Cf.current))
          }))
        }, () => {
          sf.current = null
        }
      }), [sf]);
      const Bf = null !== df && void 0 !== df ? df : lf.current;
      return (0, zf.jsx)("div", {
        ref: Df,
        className: ef()("CrosshairShapes", {
          CrosshairInPreview: If,
          CrosshairInEditor: bf || If,
          CrosshairSpreads: void 0 !== sf
        }),
        children: (0, zf.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Uf.x,
            top: Uf.y,
            opacity: tf.opacity / 100
          },
          children: (0, zf.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [wf.ringOutline && (0, zf.jsx)("div", {
              className: "CrosshairRing",
              style: Tf(wf.ringOutline, of, Of)
            }), wf.outlines.map(((ff, tf) => (0, zf.jsx)("div", {
              className: "CrosshairPart",
              ...Kf(ff),
              style: rf(ff, Bf, of, Of)
            }, `o${tf}`))), wf.ring && (0, zf.jsx)("div", {
              className: "CrosshairRing",
              style: Tf(wf.ring, of, Jf)
            }), wf.fills.map(((ff, tf) => (0, zf.jsx)("div", {
              className: "CrosshairPart",
              ...Kf(ff),
              style: rf(ff, Bf, of, Jf)
            }, `f${tf}`)))]
          })
        })
      })
    }
  },
  37343: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      f: () => Cf,
      i: () => of
    });
    var bf = If(37330);
    const ef = "XH1-",
      Lf = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      nf = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Ef = ["color", "outlineColor"],
      af = 1 + 3 * Ef.length + nf.length + 1,
      df = Math.ceil(8 * af / Math.log2(62)),
      sf = ef.length + df;

    function Df(ff) {
      let tf = 90;
      for (const If of ff) tf = 31 * tf + If & 255;
      return tf
    }
    const zf = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      uf = BigInt(zf.length);

    function Xf(ff, tf) {
      let If = 0n;
      for (const ef of ff) {
        const ff = zf.indexOf(ef);
        if (ff < 0) return null;
        If = If * uf + BigInt(ff)
      }
      if (If >> BigInt(8 * tf) !== 0n) return null;
      const bf = [];
      for (let ef = 0; ef < tf; ef++) bf.unshift(Number(0xffn & If)), If >>= 8n;
      return bf
    }

    function of(ff) {
      let tf = "shapes" === ff.style ? 1 : 0;
      Lf.forEach(((If, bf) => {
        ff[If] && (tf |= 1 << bf + 1)
      }));
      const If = [tf];
      for (const ef of Ef) {
        const tf = (0, bf.j)(ef, ff[ef]);
        If.push(tf >> 16 & 255, tf >> 8 & 255, 255 & tf)
      }
      for (const ef of nf) {
        const {
          min: tf,
          step: Lf
        } = bf.e[ef];
        If.push(Math.round(((0, bf.j)(ef, ff[ef]) - tf) / Lf))
      }
      return If.push(Df(If)), ef + function(ff, tf) {
        let If = 0n;
        for (const ef of ff) If = If << 8n | BigInt(ef);
        let bf = "";
        for (let ef = 0; ef < tf; ef++) bf = zf[Number(If % uf)] + bf, If /= uf;
        return bf
      }(If, df)
    }

    function Cf(ff) {
      for (const tf of ff.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${df}})`, "gi"))) {
        const ff = wf(Xf(tf[1], af));
        if (ff) return ff
      }
      return null
    }

    function wf(ff) {
      if (!ff || ff.length !== af || Df(ff.slice(0, -1)) !== ff[ff.length - 1]) return null;
      const tf = ff[0],
        If = {
          ...bf.g,
          style: 1 & tf ? "shapes" : "classic"
        };
      Lf.forEach(((ff, bf) => {
        If[ff] = 0 !== (tf & 1 << bf + 1)
      }));
      let ef = 1;
      for (const bf of Ef) If[bf] = ff[ef] << 16 | ff[ef + 1] << 8 | ff[ef + 2], ef += 3;
      for (const Lf of nf) {
        const {
          min: tf,
          step: nf
        } = bf.e[Lf];
        If[Lf] = (0, bf.j)(Lf, tf + ff[ef] * nf), ef++
      }
      return If
    }
  },
  37330: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf,
      g: () => ef,
      j: () => Lf,
      m: () => df,
      n: () => af,
      o: () => sf,
      q: () => Ef,
      s: () => nf
    });
    const bf = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      ef = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function Lf(ff, tf) {
      var If;
      const {
        min: Lf,
        max: nf,
        step: Ef
      } = bf[ff];
      if (!Number.isFinite(tf)) return ef[ff];
      const af = (null !== (If = String(Ef).split(".")[1]) && void 0 !== If ? If : "").length,
        df = Number((Math.round(tf / Ef) * Ef).toFixed(af));
      return Math.min(nf, Math.max(Lf, df))
    }

    function nf(ff, tf, If) {
      const bf = "number" === typeof If ? Lf(tf, If) : If;
      return {
        ...ff,
        [tf]: bf
      }
    }

    function Ef(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(ef).every((bf => If.includes(bf) || ff[bf] === tf[bf]))
    }

    function af(ff) {
      return Ef(ff, ef)
    }

    function df(ff) {
      return `#${ff.toString(16).padStart(6,"0")}`
    }

    function sf(ff) {
      const tf = /^#?([0-9a-f]{6})$/i.exec(ff.trim());
      return tf ? parseInt(tf[1], 16) : null
    }
  },
  37346: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      e: () => Df,
      i: () => zf,
      l: () => uf
    });
    var bf = If(77),
      ef = If(36),
      Lf = If(37343),
      nf = If(37330);
    const Ef = "crosshairCode";
    let af = null;
    const df = new Set;

    function sf() {
      if (null === af) {
        var ff;
        const tf = ef.l.getItem(Ef);
        af = null !== (ff = "string" === typeof tf ? (0, Lf.f)(tf) : null) && void 0 !== ff ? ff : nf.g
      }
      return af
    }

    function Df(ff) {
      af = ff, (0, nf.n)(ff) ? ef.l.removeItem(Ef) : ef.l.setItem(Ef, (0, Lf.i)(ff));
      for (const tf of df) tf()
    }

    function zf(ff) {
      return df.add(ff), () => {
        df.delete(ff)
      }
    }

    function uf() {
      const [ff, tf] = (0, bf.useState)(sf);
      return (0, bf.useEffect)((() => {
        const ff = () => {
          tf(sf())
        };
        return ff(), zf(ff)
      }), []), ff
    }
  },
  40532: (ff, tf, If) => {
    function bf(ff, tf, If, bf) {
      return !(If && !ff.aimable) && (!tf || ff.gun && "head" !== bf)
    }

    function ef(ff) {
      return Math.max(.1 * ff, 1)
    }

    function Lf(ff, tf) {
      return !ff && tf
    }
    If.d(tf, {
      c: () => Lf,
      f: () => ef,
      i: () => bf
    })
  },
  40535: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      i: () => nf
    });
    let bf = null;
    const ef = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Lf = {
        crosshairAccuracy: ff => {
          const tf = ef.crosshairAccuracy.at(-1);
          tf ? tf.hook(ff) : bf = ff
        },
        turnDamageIndicators: ff => {
          var tf;
          null === (tf = ef.turnDamageIndicators.at(-1)) || void 0 === tf || tf.hook(ff)
        },
        turnSoundCues: ff => {
          var tf;
          null === (tf = ef.turnSoundCues.at(-1)) || void 0 === tf || tf.hook(ff)
        }
      };

    function nf(ff, tf) {
      const If = {
          hook: tf
        },
        nf = ef[ff];
      if (nf.push(If), "crosshairAccuracy" === ff && null !== bf) {
        const ff = bf;
        bf = null, Lf.crosshairAccuracy(ff)
      }
      return () => {
        const ff = nf.indexOf(If); - 1 !== ff && nf.splice(ff, 1)
      }
    }

    function Ef() {
      return Lf
    }
  },
  37323: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      h: () => ef
    });
    var bf = If(22);

    function ef(ff, tf) {
      return ff && !tf
    }

    function Lf() {
      return ef(bf.c.get("isTouchScreen"), bf.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11335: (ff, tf, If) => {
    function bf(ff, tf) {
      return 0 === ff.length ? 0 : ff[Math.min(ff.length - 1, Math.floor(tf * ff.length))]
    }

    function ef(ff) {
      return ff.toFixed(1)
    }
    If.d(tf, {
      b: () => ef,
      c: () => bf
    })
  },
  40130: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    var bf = If(3082);

    function ef(ff) {
      return ff === (0, bf.i)().qP ? (0, bf.i)().Iy : ff
    }
  },
  40107: (ff, tf, If) => {
    If.d(tf, {
      c: () => Bf
    });
    var bf = If(40113),
      ef = If(876),
      Lf = If(7033),
      nf = If(40118),
      Ef = If(40122),
      af = If(40183),
      df = If(40130),
      sf = If(459),
      Df = If.n(sf),
      zf = If(3082),
      uf = If(40181),
      Xf = If(28),
      of = If(22),
      Cf = If(40138),
      wf = If(40142),
      Uf = If(40146),
      Jf = If(40153),
      rf = If(40164),
      Tf = If(40167),
      Of = If(40173);
    const kf = new Set(["note"]);
    const Kf = {
      stop: () => Kf,
      fade: () => Kf,
      rate: () => Kf,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Kf,
      setPannerAttr: () => Kf,
      setPosition: () => Kf,
      setMuffle: () => Kf
    };
    class lf {
      constructor(ff) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new af.g, this._howl = (0, Ef.countDecodesAs)(new Lf.Howl({
          src: [...(0, bf.z)(ff).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const tf = this._howl.play(nf.d);
        ff && this._howl.loop(!0, tf);
        let If = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), tf);
        const bf = {
          stop: () => {
            var ff;
            return null === (ff = this.liveHowl()) || void 0 === ff || ff.stop(tf), bf
          },
          fade: (ff, If, ef) => {
            var Lf;
            return null === (Lf = this.liveHowl()) || void 0 === Lf || Lf.fade(ff, If, ef, tf), bf
          },
          rate: ff => {
            var If;
            return null === (If = this.liveHowl()) || void 0 === If || If.rate(ff, tf), bf
          },
          stopsAtOnce: () => this._howl.playing(tf) && !this._howl._playLock,
          isAlive: () => {
            const ff = this._howl._soundById(tf);
            return !this._loadFailed && !!ff && !ff._ended
          },
          getDurationMs: () => this._howl._soundById(tf) ? 1e3 * this._howl.duration(tf) / this._howl.rate(tf) : 0,
          getVolume: () => If * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => If,
          setRelativeVolume: ff => {
            var ef;
            if (ff > 1) throw new Error("Volume should be <= 1");
            return If = of.c.get("soundOnFromAd") ? ff : 0, null === (ef = this.liveHowl()) || void 0 === ef || ef.volume(Math.min(1, If * this._volumeMultiplier.getTotalMultipliedVal()), tf), bf
          },
          setPannerAttr: ff => {
            let {
              coneInnerAngle: If,
              coneOuterAngle: ef = 360,
              coneOuterGain: Lf,
              distanceModel: nf,
              maxDistance: Ef,
              panningModel: af,
              refDistance: df,
              rolloffFactor: sf
            } = ff;
            return this._setPannerAttr({
              id: tf,
              coneInnerAngle: If,
              coneOuterAngle: ef,
              coneOuterGain: Lf,
              distanceModel: nf,
              maxDistance: Ef,
              panningModel: af,
              refDistance: df,
              rolloffFactor: sf
            }), bf
          },
          setPosition: ff => {
            var If;
            return null === (If = this.liveHowl()) || void 0 === If || If.pos(ff[2], ff[1], ff[0], tf), bf
          },
          setMuffle: ff => {
            const If = this.liveHowl();
            return If && (0, Of.c)(If, tf, ff), bf
          }
        };
        return bf
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, nf.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ff) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ff), this._howl.volume(ff)
      }
      _setPannerAttr(ff) {
        let {
          id: tf,
          coneInnerAngle: If = 360,
          coneOuterAngle: bf = 360,
          coneOuterGain: ef = 0,
          distanceModel: Lf = "inverse",
          maxDistance: nf = 1e3,
          panningModel: Ef = "HRTF",
          refDistance: af = uf.g,
          rolloffFactor: df = 1
        } = ff;
        const sf = this.liveHowl();
        if (null === sf) return;
        sf.pannerAttr({
          coneOuterAngle: bf
        }, tf);
        const Df = {
          coneInnerAngle: If,
          coneOuterAngle: bf,
          coneOuterGain: ef,
          distanceModel: Lf,
          maxDistance: nf,
          panningModel: Ef,
          refDistance: af,
          rolloffFactor: df
        };
        sf.pannerAttr(Df, tf)
      }
    }
    const Bf = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Cf.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Xf.f.subscribe("appManagerUpdated|soundVolume", (ff => {
          const tf = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const If of tf) If.setGlobalVolume(ff)
        }))
      }
      play(ff, tf) {
        var If;
        let Lf, nf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (If = (0, zf.i)()) || void 0 === If ? void 0 : If.Iy,
          Ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uf.d,
          af = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uf.g,
          sf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Xf;
        (0, zf.i)() ? Lf = !!Array.isArray(nf) || (0, df.d)(nf) !== (null === (Xf = (0, zf.i)()) || void 0 === Xf ? void 0 : Xf.Iy): Lf = !1;
        const of = (0, bf.o)(ff), wf = this.loadSound(Lf ? this.spatialSounds : this.stereoSounds, ff);
        if (!Lf) {
          const ff = wf.play(sf);
          return ff.setRelativeVolume(tf), ff
        }
        const Uf = (0, zf.i)(),
          Jf = Array.isArray(nf) ? nf : Uf.jK.PU(nf),
          rf = Uf.jK.PU(Uf.Iy);
        if (!Jf || Df().sqrDist(Jf, rf) > Ef * Ef) return Kf;
        let Of;
        if (!sf) {
          if (!this.spatialVoices.admit({
              group: kf.has(of) ? null : (0, Cf.l)(ff),
              loudness: (0, Cf.h)(tf, Df().Od(Jf, rf), af),
              startMs: performance.now(),
              getDurationMs: () => {
                var ff, tf;
                return null !== (ff = null === (tf = Of) || void 0 === tf ? void 0 : tf.getDurationMs()) && void 0 !== ff ? ff : 0
              },
              isAlive: () => {
                var ff, tf;
                return null !== (ff = null === (tf = Of) || void 0 === tf ? void 0 : tf.isAlive()) && void 0 !== ff && ff
              },
              canStop: () => {
                var ff, tf;
                return null !== (ff = null === (tf = Of) || void 0 === tf ? void 0 : tf.stopsAtOnce()) && void 0 !== ff && ff
              },
              stop: () => {
                var ff;
                null === (ff = Of) || void 0 === ff || ff.stop()
              }
            })) return Kf
        }
        return Of = wf.play(sf), Of.setRelativeVolume(tf), Of.setPannerAttr({
          refDistance: af
        }), Of.setPosition([Jf[0], Jf[1] + ef.d.Dz * ef.d.playerEyeToHeightRatio, Jf[2]]), !sf && (0, Tf.g)() && (0, Tf.f)(of, ff, Jf[0] - rf[0], Jf[2] - rf[2]), Of
      }
      preload(ff) {
        const tf = (0, bf.u)(ff) ? [ff] : (0, bf.D)(ff);
        if (0 === tf.length) throw new Error(`Invalid sound name ${ff} (no sound has it or starts with it)`);
        for (const If of tf) this.loadSound(this.stereoSounds, If)
      }
      preloadAtIdle(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jf.e;
        const If = ff.filter((ff => !this.idlePreloads.has(ff)));
        for (const ef of If) this.idlePreloads.add(ef);
        const bf = this.idlePreloadGeneration;
        (0, Uf.c)(If, {
          ...tf,
          Ht: () => bf !== this.idlePreloadGeneration,
          fetchFile: ff => {
            this.idlePreloads.delete(ff);
            try {
              return this.preload(ff), Promise.resolve()
            } catch (tf) {
              return Promise.reject(tf)
            }
          }
        })
      }
      loadSound(ff, tf) {
        const If = ff[tf];
        if (If) return If;
        const ef = this.makeSound(ff, tf);
        for (const nf of null !== (Lf = (0, bf.w)(tf)) && void 0 !== Lf ? Lf : []) {
          var Lf;
          ff[nf] || this.makeSound(ff, nf)
        }
        return ef
      }
      makeSound(ff, tf) {
        (0, Jf.i)(tf);
        const If = new lf(tf);
        return If.setGlobalVolume(of.c.get("soundVolume")), ff[tf] = If, If
      }
      freeSoundsAfterGame() {
        (0, rf.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ff of [this.stereoSounds, this.spatialSounds])
          for (const [tf, If] of Object.entries(ff)) !wf.c.has((0, bf.o)(tf)) && If.loaded() && (If.unloadOnceIdle(), delete ff[tf])
      }
    }
  },
  40642: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(125);
    const ef = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function Lf(ff) {
      return (0, bf.c)(ef, ff)
    }
  },
  40635: (ff, tf, If) => {
    function bf(ff, tf) {
      var If, bf, ef, Lf, nf, Ef, af, df;
      return ff.name === tf.name && ((null === (If = ff.attributes) || void 0 === If || null === (bf = If.customAttributes) || void 0 === bf ? void 0 : bf.stackKey) === (null === (ef = tf.attributes) || void 0 === ef || null === (Lf = ef.customAttributes) || void 0 === Lf ? void 0 : Lf.stackKey) && (!0 !== (null === (nf = ff.attributes) || void 0 === nf || null === (Ef = nf.customAttributes) || void 0 === Ef ? void 0 : Ef.unstackable) && !0 !== (null === (af = tf.attributes) || void 0 === af || null === (df = af.customAttributes) || void 0 === df ? void 0 : df.unstackable)))
    }
    If.d(tf, {
      d: () => bf
    })
  },
  40763: (ff, tf, If) => {
    function bf(ff) {
      return ff.includes("Leaf Bed")
    }

    function ef(ff) {
      return / Bed(?: Head)?(?:\||$)/.test(ff) && !bf(ff)
    }

    function Lf(ff) {
      return ff.includes(" Strongbed")
    }

    function nf(ff) {
      return bf(ff) || ef(ff) || Lf(ff)
    }
    If.d(tf, {
      c: () => nf,
      e: () => bf,
      i: () => Lf,
      j: () => ef
    })
  },
  40761: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(40763),
      ef = If(11847);
    const Lf = [],
      nf = [],
      Ef = [],
      af = [];
    for (const sf of Object.keys(ef.m))(0, bf.e)(sf) ? Lf.push(sf) : (0, bf.j)(sf) && nf.push(sf), (0, bf.i)(sf) && Ef.push(sf), (sf.includes(" Bed Head") || sf.includes(" Strongbed Head")) && af.push(sf);
    const df = {
      leafBeds: Lf,
      woolBeds: nf,
      strongBeds: Ef,
      beds: [...Lf, ...nf, ...Ef],
      bedHeads: af,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8579: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => ef,
      i: () => af,
      m: () => Lf,
      o: () => df,
      p: () => bf,
      q: () => Ef
    });
    let bf = function(ff) {
        return ff[ff.DEFAULT = 0] = "DEFAULT", ff[ff.BOAT = 1] = "BOAT", ff[ff.GLIDER = 2] = "GLIDER", ff[ff.BALLOON = 3] = "BALLOON", ff[ff.SLEEPING = 4] = "SLEEPING", ff[ff.RIDING_MOB = 5] = "RIDING_MOB", ff[ff.CAR = 6] = "CAR", ff[ff.HOVERCRAFT = 7] = "HOVERCRAFT", ff
      }({}),
      ef = function(ff) {
        return ff[ff.WOOD = 0] = "WOOD", ff[ff.OBSIDIAN = 1] = "OBSIDIAN", ff[ff.SPEED = 2] = "SPEED", ff
      }({}),
      Lf = function(ff) {
        return ff[ff.WOOD = 0] = "WOOD", ff[ff.IRON = 1] = "IRON", ff[ff.GOLD = 2] = "GOLD", ff[ff.DIAMOND = 3] = "DIAMOND", ff
      }({}),
      nf = function(ff) {
        return ff[ff.YELLOW = 0] = "YELLOW", ff[ff.WHITE = 1] = "WHITE", ff[ff.RED = 2] = "RED", ff[ff.PURPLE = 3] = "PURPLE", ff[ff.PINK = 4] = "PINK", ff[ff.ORANGE = 5] = "ORANGE", ff[ff.MAGENTA = 6] = "MAGENTA", ff[ff.LIME = 7] = "LIME", ff[ff.LIGHT_GRAY = 8] = "LIGHT_GRAY", ff[ff.LIGHT_BLUE = 9] = "LIGHT_BLUE", ff[ff.GREEN = 10] = "GREEN", ff[ff.GRAY = 11] = "GRAY", ff[ff.CYAN = 12] = "CYAN", ff[ff.BROWN = 13] = "BROWN", ff[ff.BLUE = 14] = "BLUE", ff[ff.BLACK = 15] = "BLACK", ff
      }({}),
      Ef = function(ff) {
        return ff[ff.ROTATION_1 = 0] = "ROTATION_1", ff[ff.ROTATION_2 = 1] = "ROTATION_2", ff[ff.ROTATION_3 = 2] = "ROTATION_3", ff[ff.ROTATION_4 = 3] = "ROTATION_4", ff
      }({}),
      af = function(ff) {
        return ff[ff.KART = 0] = "KART", ff[ff.OFF_ROADER = 1] = "OFF_ROADER", ff[ff.CAR = 2] = "CAR", ff[ff.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ff[ff.ARMORED_CAR = 4] = "ARMORED_CAR", ff[ff.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ff[ff.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ff[ff.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ff
      }({});
    bf.DEFAULT, bf.BOAT, ef.SPEED, bf.GLIDER, Lf.DIAMOND, bf.BALLOON, nf.BLACK, bf.SLEEPING, Ef.ROTATION_4, bf.RIDING_MOB, bf.CAR, af.MOONSTONE_MINING_DRILL, bf.HOVERCRAFT;
    let df = function(ff) {
      return ff[ff.NORMAL = 0] = "NORMAL", ff[ff.GLIDING = 1] = "GLIDING", ff[ff.FLOATING = 2] = "FLOATING", ff
    }({})
  },
  37340: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);