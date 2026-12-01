export const id = 79;
export const ids = [79, 191];
export const modules = {
  38839: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Zr,
      j: () => yr,
      l: () => Nr
    });
    var pr = tr(35935),
      sr = tr(3672),
      Kr = tr(3677),
      Cr = tr(10141),
      br = tr(1669),
      kr = tr(72),
      Sr = tr(88),
      Rr = tr(1423);

    function Nr() {
      var rr;
      return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
        children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function yr(rr) {
      var Lr;
      let {
        show: tr
      } = rr;
      (0, br.g)(sr.g, (0, sr.A)());
      const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
      return (0, kr.useEffect)((() => {
        var rr;
        tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
      }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
        showing: tr,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sr || void 0 === Sr ? void 0 : Sr.content
      })
    }
    const qr = new Map,
      Br = new Set;

    function ar(rr, Lr) {
      Lr ? qr.set(rr, Lr) : qr.delete(rr);
      for (const tr of Br) tr()
    }

    function er(rr) {
      let {
        placement: Lr = "bottom"
      } = rr;
      const tr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const rr = tr.current;
        return ar(Lr, rr), () => {
          qr.get(Lr) === rr && ar(Lr, null)
        }
      }), [Lr]), (0, Rr.jsx)("div", {
        ref: tr,
        id: `clientGameHud-${Lr}`,
        style: {
          display: "contents"
        }
      })
    }

    function Zr(rr) {
      let {
        children: Lr,
        placement: tr = "bottom"
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => {
        var rr;
        return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
      }));
      return (0, kr.useEffect)((() => {
        const rr = () => {
          var rr;
          sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
        };
        return Br.add(rr), rr(), () => {
          Br.delete(rr)
        }
      }), [tr]), pr ? (0, Sr.createPortal)(Lr, pr) : null
    }
  },
  38869: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ar,
      g: () => gr
    });
    tr(35899);
    var pr = tr(72),
      sr = tr(1669),
      Kr = tr(2237),
      Cr = tr(2282),
      br = tr(26),
      kr = tr(3644),
      Sr = tr(38874),
      Rr = tr(38878),
      Nr = tr(35886),
      yr = tr(35894),
      qr = tr(35908),
      Br = tr(1423);
    const ar = (0, pr.memo)((function() {
      var rr;
      const {
        isTouchScreen: Lr,
        clientEscMenuOptions: tr,
        scriptedCameraFacing: Kr,
        crosshairShownOverride: ar,
        crosshairGameView: Zr
      } = (0, br.q)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), vr = (0, kr.g)("gunshotOrigin"), wr = (0, pr.useRef)(null), xr = (0, pr.useRef)(!1), [jr, cr] = (0, pr.useState)(er);
      (0, sr.d)("cameraZoomSet", cr), (0, pr.useEffect)((() => {
        cr(er())
      }), []);
      const lr = (0, Cr.i)("heldItemAim"),
        ur = lr.gun,
        Hr = (0, qr.h)(),
        Er = (0, pr.useRef)(Hr);
      Er.current = Hr;
      const [Yr, Fr] = (0, pr.useState)(!1);
      (0, pr.useEffect)((() => (0, Rr.f)("crosshairAccuracy", gr)), []), (0, sr.d)("mouseState", (rr => {
        let {
          isDown: Lr
        } = rr;
        xr.current = Lr, wr.current && (wr.current.style.transform = (0, yr.c)(Lr, Er.current.growOnClick)), "shapes" === Er.current.style && Fr(Lr)
      }));
      const ir = (0, Nr.f)(Lr, tr.touchActionButtons);
      return (null !== (rr = (0, Sr.e)(Zr, ar)) && void 0 !== rr ? rr : (0, Sr.l)(lr, jr > 1, ir, vr)) ? "movement" === Kr || "cursor" === Kr ? null : (0, Br.jsxs)(Br.Fragment, {
        children: [ur && (0, Br.jsx)(fr, {
          custom: Hr.forGuns && "shapes" === Hr.style ? Hr : null,
          touch: Lr
        }), !ur && (0, Br.jsx)(yr.b, {
          settings: Hr,
          touch: Lr,
          pressRef: wr,
          pressed: "shapes" === Hr.style ? Yr : xr.current
        })]
      }) : null
    }));

    function er() {
      return Kr.gameBridge.lookup("cameraZoom", null)
    }
    const Zr = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      vr = {
        current: null
      },
      wr = {
        current: null
      };
    let xr = 0,
      jr = 0;

    function gr(rr) {
      jr = rr, Zr[0].current || vr.current || wr.current ? lr(rr) : xr = rr
    }

    function cr(rr) {
      return ((0, Sr.h)(rr) - (0, Sr.h)(0)) * window.innerHeight / 100
    }

    function lr(rr) {
      var Lr;
      if (null === (Lr = wr.current) || void 0 === Lr || Lr.call(wr, cr(rr)), Zr[0].current) {
        const Lr = `${(0,Sr.h)(rr)}vh`;
        Zr[0].current.style.transform = `translateX(calc(0px - ${Lr}))`, Zr[1].current.style.transform = `translateX(calc(0px + ${Lr}))`, Zr[2].current.style.transform = `translateY(calc(0px - ${Lr}))`, Zr[3].current.style.transform = `translateY(calc(0px + ${Lr}))`
      }
      vr.current && (vr.current.style.filter = `blur(${Math.round(rr/10)}px)`)
    }

    function fr(rr) {
      let {
        custom: Lr,
        touch: tr
      } = rr;
      const Kr = (0, sr.g)("aimingOverlay", "none"),
        Cr = "1.2vh",
        br = "0.3vh";
      (0, pr.useEffect)((() => {
        xr && lr(xr)
      }), []);
      const kr = (0, pr.useRef)(null !== Lr);
      return (0, pr.useLayoutEffect)((() => {
        var rr;
        Lr ? null === (rr = wr.current) || void 0 === rr || rr.call(wr, cr(jr)) : kr.current && lr(jr);
        kr.current = null !== Lr
      }), [Lr]), (0, Br.jsxs)(Br.Fragment, {
        children: ["sniper" === Kr && (0, Br.jsxs)("div", {
          ref: vr,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Br.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Br.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Br.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Br.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Br.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Kr ? 0 : 1
          },
          children: [Lr && (0, Br.jsx)(yr.b, {
            settings: Lr,
            touch: tr,
            spreadRef: wr
          }), !Lr && (0, Br.jsxs)(Br.Fragment, {
            children: [(0, Br.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Cr,
                height: br,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Zr[0]
            }), (0, Br.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Cr,
                height: br,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Zr[1]
            }), (0, Br.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: br,
                height: Cr,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Zr[2]
            }), (0, Br.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: br,
                height: Cr,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Zr[3]
            })]
          })]
        })]
      })
    }
  },
  35894: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ar,
      c: () => Br
    });
    tr(35899);
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(35892);

    function br(rr, Lr) {
      return Math.max(1, Math.round(rr * Lr))
    }

    function kr(rr, Lr) {
      const tr = Lr * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        pr = function(rr, Lr) {
          if (rr.lines) return br(rr.lineThickness, Lr) % 2;
          if (rr.dot) return br(rr.dotSize, Lr) % 2;
          return Sr(rr, Lr) % 2
        }(rr, Lr),
        sr = Rr(rr.lineThickness * tr, pr),
        Kr = br(rr.lineLength, tr),
        Cr = Math.round(rr.gap * tr),
        kr = rr.outline > 0 ? br(rr.outline, tr) : 0,
        yr = [];
      if (rr.lines && (yr.push({
          x: sr + Cr,
          y: 0,
          w: Kr,
          h: sr,
          arm: "right"
        }), yr.push({
          x: -Cr - Kr,
          y: 0,
          w: Kr,
          h: sr,
          arm: "left"
        }), yr.push({
          x: 0,
          y: sr + Cr,
          w: sr,
          h: Kr,
          arm: "down"
        }), rr.tStyle || yr.push({
          x: 0,
          y: -Cr - Kr,
          w: sr,
          h: Kr,
          arm: "up"
        }), 0 === Cr && yr.push({
          x: 0,
          y: 0,
          w: sr,
          h: sr
        })), rr.dot) {
        const Lr = Rr(rr.dotSize * tr, pr),
          Kr = rr.lines && 0 === Cr && rr.dotSize > rr.lineThickness ? Math.max(Lr, sr + 2) : Lr,
          br = (sr - Kr) / 2;
        yr.push({
          x: br,
          y: br,
          w: Kr,
          h: Kr
        })
      }
      const qr = yr.map((rr => ({
        ...rr,
        x: rr.x - kr,
        y: rr.y - kr,
        w: rr.w + 2 * kr,
        h: rr.h + 2 * kr
      })));
      let Br = null,
        ar = null;
      if (rr.circle) {
        const Lr = br(rr.circleThickness, tr),
          Kr = function(rr, Lr) {
            return rr + (rr % 2 === Lr ? 0 : 1)
          }(Sr(rr, tr), pr),
          Cr = (sr - Kr) / 2;
        Br = Nr(Cr, Kr, Lr), kr > 0 && (ar = Nr(Cr - kr, Kr + 2 * kr, Lr + 2 * kr))
      }
      return {
        cell: sr,
        fills: yr,
        outlines: kr > 0 ? qr : [],
        ring: Br,
        ringOutline: ar
      }
    }

    function Sr(rr, Lr) {
      return Math.round(rr.circleRadius * Lr * 2 + br(rr.circleThickness, Lr))
    }

    function Rr(rr, Lr) {
      return Math.max(2 - Lr, 2 * Math.round((rr - Lr) / 2) + Lr)
    }

    function Nr(rr, Lr, tr) {
      const pr = 2 * tr >= Lr - 1;
      return {
        x: rr,
        y: rr,
        size: Lr,
        border: Math.min(tr, Math.floor(Lr / 2)),
        filled: pr
      }
    }
    var yr = tr(1423);
    const qr = 1.4;

    function Br(rr, Lr) {
      return rr && Lr ? `scale(${qr})` : "scale(1)"
    }

    function ar(rr) {
      return "classic" === rr.settings.style ? (0, yr.jsx)(vr, {
        ...rr
      }) : (0, yr.jsx)(fr, {
        ...rr
      })
    }
    const er = .125;

    function Zr(rr, Lr) {
      const tr = {};
      if (rr.color !== Cr.c.color && (tr.color = (0, Cr.k)(rr.color)), rr.opacity !== Cr.c.opacity && (tr.opacity = rr.opacity / 100), rr.outline !== Cr.c.outline || rr.outlineColor !== Cr.c.outlineColor) {
        const Lr = rr.outline,
          pr = (0, Cr.k)(rr.outlineColor);
        tr.textShadow = Lr > 0 ? `-${Lr}px 0 ${pr}, 0 ${Lr}px ${pr}, ${Lr}px 0 ${pr}, 0 -${Lr}px ${pr}` : "none"
      }
      if (rr.size !== Cr.c.size) {
        const pr = rr.size / 100;
        tr.fontSize = Lr ? `calc(max(1.3rem, 18px) * ${pr})` : `calc(1.3rem * ${pr})`, tr.marginTop = `-${er}em`, tr.transformOrigin = `50% calc(50% + ${er}em)`
      }
      return tr
    }

    function vr(rr) {
      let {
        settings: Lr,
        touch: tr,
        inPreview: pr,
        inEditor: Kr,
        pressed: Cr = !1,
        pressRef: br
      } = rr;
      return (0, yr.jsx)("div", {
        className: sr()("Crosshair", {
          Touch: tr,
          CrosshairInPreview: pr,
          CrosshairInEditor: Kr || pr
        }),
        ref: br,
        style: {
          transform: Br(Cr, Lr.growOnClick),
          ...Zr(Lr, tr)
        },
        children: "+"
      })
    }

    function wr(rr, Lr) {
      return rr / Lr + "px"
    }

    function xr(rr, Lr, tr, pr) {
      return {
        ...cr(rr, Lr, tr),
        width: wr(rr.w, tr),
        height: wr(rr.h, tr),
        background: pr
      }
    }

    function jr(rr, Lr, tr) {
      return {
        left: wr(rr.x, Lr),
        top: wr(rr.y, Lr),
        width: wr(rr.size, Lr),
        height: wr(rr.size, Lr),
        borderWidth: wr(rr.border, Lr),
        borderColor: tr,
        background: rr.filled ? tr : void 0
      }
    }
    const gr = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function cr(rr, Lr, tr) {
      const [pr, sr] = rr.arm ? gr[rr.arm] : [0, 0], Kr = Math.round(Lr * tr);
      return {
        left: wr(rr.x + pr * Kr, tr),
        top: wr(rr.y + sr * Kr, tr)
      }
    }

    function lr(rr) {
      return rr.arm ? {
        "data-arm": rr.arm,
        "data-x": rr.x,
        "data-y": rr.y
      } : {}
    }

    function fr(rr) {
      let {
        settings: Lr,
        inPreview: tr,
        inEditor: pr,
        pressed: br = !1,
        spread: Sr,
        spreadRef: Rr
      } = rr;
      const Nr = (0, Kr.useRef)(null),
        {
          box: Br,
          dpr: ar
        } = function(rr) {
          const [Lr, tr] = (0, Kr.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Kr.useLayoutEffect)((() => {
            const Lr = rr.current;
            if (!Lr) return;
            const pr = () => {
              const rr = Lr.getBoundingClientRect(),
                pr = window.devicePixelRatio || 1;
              tr((Lr => Lr.dpr === pr && Lr.box.left === rr.left && Lr.box.top === rr.top && Lr.box.width === rr.width && Lr.box.height === rr.height ? Lr : {
                box: {
                  left: rr.left,
                  top: rr.top,
                  width: rr.width,
                  height: rr.height
                },
                dpr: pr
              }))
            };
            pr();
            const sr = new ResizeObserver(pr);
            return sr.observe(Lr), window.addEventListener("resize", pr), window.addEventListener("scroll", pr, !0), () => {
              sr.disconnect(), window.removeEventListener("resize", pr), window.removeEventListener("scroll", pr, !0)
            }
          }), [rr]), Lr
        }(Nr),
        er = (0, Kr.useRef)(ar);
      er.current = ar;
      const Zr = kr(Lr, ar, br && Lr.growOnClick ? qr : 1),
        vr = function(rr, Lr, tr) {
          const pr = Math.round((rr.left + rr.width / 2) * tr - Lr / 2),
            sr = Math.round((rr.top + rr.height / 2) * tr - Lr / 2);
          return {
            x: pr / tr - rr.left,
            y: sr / tr - rr.top
          }
        }(Br, Zr.cell, ar),
        wr = (0, Cr.k)(Lr.color),
        gr = (0, Cr.k)(Lr.outlineColor),
        fr = (0, Kr.useRef)(0);
      (0, Kr.useLayoutEffect)((() => {
        if (Rr) return Rr.current = rr => {
          var Lr;
          fr.current = rr, null === (Lr = Nr.current) || void 0 === Lr || Lr.querySelectorAll("[data-arm]").forEach((Lr => {
            Object.assign(Lr.style, cr(function(rr) {
              return {
                x: Number(rr.dataset.x),
                y: Number(rr.dataset.y),
                arm: rr.dataset.arm
              }
            }(Lr), rr, er.current))
          }))
        }, () => {
          Rr.current = null
        }
      }), [Rr]);
      const ur = null !== Sr && void 0 !== Sr ? Sr : fr.current;
      return (0, yr.jsx)("div", {
        ref: Nr,
        className: sr()("CrosshairShapes", {
          CrosshairInPreview: tr,
          CrosshairInEditor: pr || tr,
          CrosshairSpreads: void 0 !== Rr
        }),
        children: (0, yr.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: vr.x,
            top: vr.y,
            opacity: Lr.opacity / 100
          },
          children: (0, yr.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Zr.ringOutline && (0, yr.jsx)("div", {
              className: "CrosshairRing",
              style: jr(Zr.ringOutline, ar, gr)
            }), Zr.outlines.map(((rr, Lr) => (0, yr.jsx)("div", {
              className: "CrosshairPart",
              ...lr(rr),
              style: xr(rr, ur, ar, gr)
            }, `o${Lr}`))), Zr.ring && (0, yr.jsx)("div", {
              className: "CrosshairRing",
              style: jr(Zr.ring, ar, wr)
            }), Zr.fills.map(((rr, Lr) => (0, yr.jsx)("div", {
              className: "CrosshairPart",
              ...lr(rr),
              style: xr(rr, ur, ar, wr)
            }, `f${Lr}`)))]
          })
        })
      })
    }
  },
  35903: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => er,
      i: () => ar
    });
    var pr = tr(35892);
    const sr = "XH1-",
      Kr = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Cr = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      br = ["color", "outlineColor"],
      kr = 1 + 3 * br.length + Cr.length + 1,
      Sr = Math.ceil(8 * kr / Math.log2(62)),
      Rr = sr.length + Sr;

    function Nr(rr) {
      let Lr = 90;
      for (const tr of rr) Lr = 31 * Lr + tr & 255;
      return Lr
    }
    const yr = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      qr = BigInt(yr.length);

    function Br(rr, Lr) {
      let tr = 0n;
      for (const sr of rr) {
        const rr = yr.indexOf(sr);
        if (rr < 0) return null;
        tr = tr * qr + BigInt(rr)
      }
      if (tr >> BigInt(8 * Lr) !== 0n) return null;
      const pr = [];
      for (let sr = 0; sr < Lr; sr++) pr.unshift(Number(0xffn & tr)), tr >>= 8n;
      return pr
    }

    function ar(rr) {
      let Lr = "shapes" === rr.style ? 1 : 0;
      Kr.forEach(((tr, pr) => {
        rr[tr] && (Lr |= 1 << pr + 1)
      }));
      const tr = [Lr];
      for (const sr of br) {
        const Lr = (0, pr.g)(sr, rr[sr]);
        tr.push(Lr >> 16 & 255, Lr >> 8 & 255, 255 & Lr)
      }
      for (const sr of Cr) {
        const {
          min: Lr,
          step: Kr
        } = pr.b[sr];
        tr.push(Math.round(((0, pr.g)(sr, rr[sr]) - Lr) / Kr))
      }
      return tr.push(Nr(tr)), sr + function(rr, Lr) {
        let tr = 0n;
        for (const sr of rr) tr = tr << 8n | BigInt(sr);
        let pr = "";
        for (let sr = 0; sr < Lr; sr++) pr = yr[Number(tr % qr)] + pr, tr /= qr;
        return pr
      }(tr, Sr)
    }

    function er(rr) {
      for (const Lr of rr.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Sr}})`, "gi"))) {
        const rr = Zr(Br(Lr[1], kr));
        if (rr) return rr
      }
      return null
    }

    function Zr(rr) {
      if (!rr || rr.length !== kr || Nr(rr.slice(0, -1)) !== rr[rr.length - 1]) return null;
      const Lr = rr[0],
        tr = {
          ...pr.c,
          style: 1 & Lr ? "shapes" : "classic"
        };
      Kr.forEach(((rr, pr) => {
        tr[rr] = 0 !== (Lr & 1 << pr + 1)
      }));
      let sr = 1;
      for (const pr of br) tr[pr] = rr[sr] << 16 | rr[sr + 1] << 8 | rr[sr + 2], sr += 3;
      for (const Kr of Cr) {
        const {
          min: Lr,
          step: Cr
        } = pr.b[Kr];
        tr[Kr] = (0, pr.g)(Kr, Lr + rr[sr] * Cr), sr++
      }
      return tr
    }
  },
  35892: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      c: () => sr,
      g: () => Kr,
      k: () => Sr,
      l: () => kr,
      m: () => Rr,
      q: () => br,
      t: () => Cr
    });
    const pr = {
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
      sr = Object.freeze({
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

    function Kr(rr, Lr) {
      var tr;
      const {
        min: Kr,
        max: Cr,
        step: br
      } = pr[rr];
      if (!Number.isFinite(Lr)) return sr[rr];
      const kr = (null !== (tr = String(br).split(".")[1]) && void 0 !== tr ? tr : "").length,
        Sr = Number((Math.round(Lr / br) * br).toFixed(kr));
      return Math.min(Cr, Math.max(Kr, Sr))
    }

    function Cr(rr, Lr, tr) {
      const pr = "number" === typeof tr ? Kr(Lr, tr) : tr;
      return {
        ...rr,
        [Lr]: pr
      }
    }

    function br(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sr).every((pr => tr.includes(pr) || rr[pr] === Lr[pr]))
    }

    function kr(rr) {
      return br(rr, sr)
    }

    function Sr(rr) {
      return `#${rr.toString(16).padStart(6,"0")}`
    }

    function Rr(rr) {
      const Lr = /^#?([0-9a-f]{6})$/i.exec(rr.trim());
      return Lr ? parseInt(Lr[1], 16) : null
    }
  },
  35908: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr,
      h: () => yr
    });
    var pr = tr(72),
      sr = tr(50),
      Kr = tr(35903),
      Cr = tr(35892);
    const br = "crosshairCode";
    let kr = null;
    const Sr = new Set;

    function Rr() {
      if (null === kr) {
        var rr;
        const Lr = sr.h.getItem(br);
        kr = null !== (rr = "string" === typeof Lr ? (0, Kr.e)(Lr) : null) && void 0 !== rr ? rr : Cr.c
      }
      return kr
    }

    function Nr(rr) {
      kr = rr, (0, Cr.l)(rr) ? sr.h.removeItem(br) : sr.h.setItem(br, (0, Kr.i)(rr));
      for (const Lr of Sr) Lr()
    }

    function yr() {
      const [rr, Lr] = (0, pr.useState)(Rr);
      return (0, pr.useEffect)((() => {
        const rr = () => {
          Lr(Rr())
        };
        return rr(), tr = rr, Sr.add(tr), () => {
          Sr.delete(tr)
        };
        var tr
      }), []), rr
    }
  },
  10378: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => Cr
    });
    var pr = tr(183);
    class sr {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(rr) || this.marks.set(rr, Lr)
      }
      marked() {
        return pr.L.flatMap((rr => {
          var Lr;
          const tr = null !== (Lr = this.marks.get(rr)) && void 0 !== Lr ? Lr : Kr.marks.get(rr);
          return void 0 === tr ? [] : [
            [rr, tr]
          ]
        }))
      }
    }
    const Kr = new sr;

    function Cr(rr) {
      Kr.mark(rr)
    }
  },
  38874: (rr, Lr, tr) => {
    function pr(rr, Lr, tr, pr) {
      return !(tr && !rr.aimable) && (!Lr || rr.gun && "head" !== pr)
    }

    function sr(rr) {
      return Math.max(.1 * rr, 1)
    }

    function Kr(rr, Lr) {
      return !rr && Lr
    }
    tr.d(Lr, {
      e: () => Kr,
      h: () => sr,
      l: () => pr
    })
  },
  38878: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      f: () => Cr
    });
    let pr = null;
    const sr = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Kr = {
        crosshairAccuracy: rr => {
          const Lr = sr.crosshairAccuracy.at(-1);
          Lr ? Lr.hook(rr) : pr = rr
        },
        turnDamageIndicators: rr => {
          var Lr;
          null === (Lr = sr.turnDamageIndicators.at(-1)) || void 0 === Lr || Lr.hook(rr)
        },
        turnSoundCues: rr => {
          var Lr;
          null === (Lr = sr.turnSoundCues.at(-1)) || void 0 === Lr || Lr.hook(rr)
        }
      };

    function Cr(rr, Lr) {
      const tr = {
          hook: Lr
        },
        Cr = sr[rr];
      if (Cr.push(tr), "crosshairAccuracy" === rr && null !== pr) {
        const rr = pr;
        pr = null, Kr.crosshairAccuracy(rr)
      }
      return () => {
        const rr = Cr.indexOf(tr); - 1 !== rr && Cr.splice(rr, 1)
      }
    }

    function br() {
      return Kr
    }
  },
  35886: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      f: () => sr
    });
    var pr = tr(26);

    function sr(rr, Lr) {
      return rr && !Lr
    }

    function Kr() {
      return sr(pr.d.get("isTouchScreen"), pr.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  38581: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      e: () => Sr,
      f: () => Cr,
      i: () => br
    });
    var pr = tr(674),
      sr = tr(2600);

    function Kr(rr) {
      return rr === (0, sr.g)().BX ? (0, sr.g)().EX : rr
    }

    function Cr(rr, Lr) {
      const tr = Kr(Lr);
      return String(tr) === String(rr.EX) ? rr.EX : tr
    }

    function br(rr) {
      return !(0, pr.R)(rr) && Kr(rr) === (0, sr.g)().EX
    }
    const kr = "gravity";

    function Sr() {
      return (0, sr.g)().physics[kr][1]
    }
  },
  38678: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      InGameUi: () => fr.e,
      LobbyLeaderboard: () => Fr.b,
      loadCharacterCustomisationUI: () => ir,
      loadCharacterPreview: () => nr,
      loadGameAheadOfCode: () => Yr,
      matchmakeAndPlay: () => Wr,
      matchmakeForAhead: () => br.e,
      setUpGame: () => Dr
    });
    var pr = tr(1387),
      sr = tr(160),
      Kr = tr(26),
      Cr = tr(38682),
      br = tr(38684),
      kr = tr(2266),
      Sr = tr(38701);

    function Rr() {
      return !1 !== kr.e.get("canCustomiseChar")
    }
    let Nr = !1;
    var yr = tr(1516),
      qr = tr(5859),
      Br = tr(1389),
      ar = tr(258),
      er = tr(5139),
      Zr = tr(5850),
      vr = tr(10376);

    function wr() {
      return function(rr) {
        var Lr;
        return !0 !== (null === rr || void 0 === rr ? void 0 : rr.saveData) && !/2g$/.test(null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.effectiveType) && void 0 !== Lr ? Lr : "")
      }(navigator.connection)
    }

    function xr() {
      return {
        joinStarted: Zr.b,
        language: Br.d.get().getCurrentLanguageCode()
      }
    }

    function jr() {
      return new Promise((rr => {
        (0, qr.y)(rr)
      }))
    }

    function gr() {
      (0, Zr.b)() || (0, vr.loadWasmPlayAhead)().catch((rr => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", rr)
      }))
    }
    var cr = tr(5004),
      lr = tr(898);
    var fr = tr(38713),
      ur = tr(340),
      Hr = tr(4617);
    let Er = null;

    function Yr(rr, Lr) {
      (Er ??= (0, Hr.g)(ur.l).then((rr => !0 === rr), (() => !1)), Er).then((async tr => {
        if (!tr || !Lr()) return;
        const pr = await (0, vr.loadWasmPlay)();
        Lr() && pr.loadGameAheadOfCode(rr, Lr)
      })).catch((() => {}))
    }
    var Fr = tr(39189);

    function ir() {
      return tr.e(245).then((() => tr(54573)))
    }

    function nr() {
      return tr.e(626).then((() => tr(54576)))
    }
    async function Dr() {
      return await async function() {
        if ((0, qr.f)()) {
          if (wr()) try {
            await (0, qr.u)("wasm loads ahead");
            const rr = await (0, vr.importClientLoad)();
            await Promise.race([rr.startLoadAheadOfJoin(xr()), jr()]), await (0, qr.u)("wasm previews");
            const {
              pagePreviews: Lr
            } = await Promise.all([tr.e(177), tr.e(95), tr.e(236), tr.e(257), tr.e(160), tr.e(159), tr.e(98), tr.e(97), tr.e(235), tr.e(53), tr.e(259), tr.e(76)]).then((() => tr(54585)));
            Lr().prefetch((0, qr.f)() ? qr.u : void 0)
          } catch (rr) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", rr)
          }
          await jr()
        }
      }(), (0, vr.loadWasmPreviews)()
    }
    Nr || (Nr = !0, document.addEventListener("keydown", (rr => {
      (0, Sr.c)(rr, Rr)
    }))), wr() && (0, er.f)((() => {
      (0, Zr.b)() || (0, vr.importClientLoad)().then((async rr => {
        if ((0, Zr.b)()) return;
        const Lr = rr.startLoadAheadOfJoin(xr());
        (0, ar.b)((() => {
          (0, Zr.b)() || rr.probeWebgl2AheadOfJoin()
        })), await Lr, (0, ar.b)(gr)
      }), (rr => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", rr)
      }))
    }));
    const Tr = Kr.d.get("router");
    null === Tr ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function rr(Lr) {
      if ((0, lr.f)(Lr.state.location.pathname)) return void(0, vr.loadWasmPlay)().catch((() => {}));
      const tr = Lr.subscribe((pr => {
        (0, lr.f)(pr.location.pathname) && (tr(), (0, cr.e)().then((() => {
          rr(Lr)
        })))
      }))
    }(Tr), (0, Cr.c)();
    const Jr = (0, br.b)((async function(rr, Lr) {
      let {
        place: tr,
        userContext: Kr,
        direct: Cr,
        matchedAt: br,
        rematch: kr
      } = rr;
      const Sr = Cr ? 1 / 0 : br;
      let Rr;
      try {
        Rr = await (0, vr.loadWasmPlay)()
      } catch (Nr) {
        return console.error("The wasm client did not load:", Nr), (0, yr.o)({
          websocketUrl: null
        }), pr.b.errorWithCode(String(Nr), sr.n.CONNECT_TO_GAME_SERVER, {
          error: Nr,
          severity: Lr.aborted ? "low" : "medium",
          Dr: Lr.aborted
        })
      }
      return Rr.playWasmGame({
        userContext: Kr,
        place: tr,
        matchedAt: Sr,
        rematch: kr
      }, Lr)
    }));

    function Wr() {
      return (0, vr.loadWasmPlay)().catch((() => {})), Jr(...arguments)
    }
  },
  10376: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      importClientLoad: () => Nr,
      loadWasmPlay: () => Br,
      loadWasmPlayAhead: () => ar,
      loadWasmPreviews: () => er
    });
    var pr = tr(4712),
      sr = tr(3247),
      Kr = tr(2520),
      Cr = tr(5829),
      br = tr(5098),
      kr = tr(5850),
      Sr = tr(10378);
    let Rr = null;

    function Nr() {
      return Promise.all([tr.e(95), tr.e(112), tr.e(138), tr.e(257), tr.e(160), tr.e(159), tr.e(262), tr.e(75)]).then((() => tr(43440)))
    }

    function yr() {
      return Promise.all([tr.e(92), tr.e(95), tr.e(112), tr.e(138), tr.e(257), tr.e(160), tr.e(159), tr.e(235), tr.e(187), tr.e(259), tr.e(110), tr.e(246), tr.e(262), tr.e(80)]).then((() => tr(43469)))
    }

    function qr() {
      Promise.all([tr.e(89), tr.e(93), tr.e(90), tr.e(91), tr.e(92), tr.e(112), tr.e(109), tr.e(320), tr.e(222), tr.e(293), tr.e(260), tr.e(246), tr.e(58)]).then((() => tr(43611))).catch((() => {}))
    }

    function Br() {
      return Cr.d.cancelDownloadForJoin(), (0, br.c)(), (0, sr.f)(), (0, kr.f)(), (0, Kr.g)(), qr(), Nr().then((rr => {
        let {
          startJoinLoad: Lr
        } = rr;
        Lr()
      }), (() => {})), Rr ??= yr().then((rr => ((0, Sr.c)("phase_chunk"), rr.startWasmPlay(), (0, Sr.c)("phase_start"), rr.followPageUiPack((rr => {
        pr.c.showGamePack(rr)
      })), rr)), (rr => {
        throw Rr = null, rr
      })), Rr
    }

    function ar() {
      return qr(), tr.e(131).then((() => tr(43646))).catch((() => {})), yr().then((() => {
        (0, Sr.c)("phase_chunk")
      }))
    }

    function er() {
      return yr().then((rr => {
        rr.startWasmPreviews(), rr.prefetchWasmPreviews()
      }))
    }
  },
  38690: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      f: () => Rr,
      h: () => qr,
      i: () => Nr
    });
    var pr = tr(388),
      sr = tr(708),
      Kr = tr(719),
      Cr = tr(50);
    const br = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kr = "playSessionGameNameWithVariation",
      Sr = "wasMatchmakePlayer";

    function Rr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
      (0, Kr.m)(rr, br)
    }

    function Nr() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).setItem(Sr, !0)
    }

    function yr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
      return (0, Kr.e)(rr, br)
    }

    function qr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr.l;
      const tr = (0, Kr.e)(Lr, br),
        Rr = function(rr) {
          const Lr = rr.getItem(kr);
          return "string" !== typeof Lr ? null : Lr
        }(Lr),
        Nr = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).getItem(Sr)
        }(Lr);
      let yr;
      return yr = null !== tr && null !== Rr && (0, Kr.i)(Lr, br) && function(rr, Lr, tr) {
          const sr = (0, pr.ic)(rr),
            Kr = (0, pr.ic)(Lr),
            Cr = (0, pr.dc)(rr),
            br = (0, pr.dc)(Lr);
          return !(sr !== Kr || !tr) || sr === Kr && Cr === br
        }(Rr, rr, Nr) ? tr : (0, sr.h)(), (0, Kr.n)(Lr, br, yr), Lr.setItem(kr, rr),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).removeItem(Sr)
        }(Lr), yr
    }
  },
  38686: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => gr,
      e: () => cr
    });
    var pr = tr(1190),
      sr = tr(205),
      Kr = tr(384),
      Cr = tr(677),
      br = tr(3169),
      kr = tr(388),
      Sr = tr(1194),
      Rr = tr(693),
      Nr = tr(733),
      yr = tr(5653),
      qr = tr(107),
      Br = tr(144),
      ar = tr(1995),
      er = tr(122),
      Zr = tr(38690),
      vr = tr(50),
      wr = tr(713),
      xr = tr(679),
      jr = tr(38308);

    function gr() {
      var rr, Lr;
      return [...null !== (rr = navigator.languages) && void 0 !== rr ? rr : [null !== (Lr = navigator.language) && void 0 !== Lr ? Lr : "none"], "en-Gb"]
    }

    function cr(rr, Lr, tr, cr, lr) {
      const fr = (0, pr.g)(Lr) ? (0, pr.m)(Lr) : null,
        ur = rr.isLoggedIn() && void 0 !== (0, sr.c)(Kr.q, Br.siteUsed) ? (0, xr.e)() : null,
        Hr = {
          cookies: (0, ar.getAllCookiesForGameNameWithVariation)(Lr),
          isMobile: (0, qr.isMobile)(),
          isUsingCustomGameTexturePack: null !== fr && lr(fr),
          generalCookies: {
            joinDiscord: !!vr.h.getItem("DiscordPressed"),
            newGo: yr.e,
            ...rr.getMetricsCookies(),
            trafficCode: cr,
            compliance: qr.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, qr.getBrowserName)(),
            version: (0, qr.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, qr.getPlatformType)(),
            deviceType: (0, er.c)()
          },
          isLoggedIn: rr.isLoggedIn(),
          lobbyName: tr,
          languages: gr(),
          version: Cr.c,
          siteUsed: Br.siteUsed,
          subsiteUsed: Br.subsiteUsed,
          playSessionId: (0, Zr.h)(Lr),
          visitSessionId: (0, wr.getVisitSessionId)(),
          clientReason: Rr.v.reason,
          budgetBasis: (0, jr.h)(),
          utcOffsetMinutes: (0, br.j)(),
          ...null !== Nr.w && {
            diagClaim: Nr.w.claimId
          },
          ...null !== ur && {
            webGpuLoss: ur
          }
        };
      return null !== fr && (0, kr.ad)(fr) ? (Hr.lobbyName = (0, pr.e)(fr, (0, pr.j)(Lr), tr), {
        roomName: `classic_${Sr.d}`,
        joinOptions: Hr
      }) : {
        roomName: Lr,
        joinOptions: Hr
      }
    }
  },
  38562: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => fr
    });
    var pr = tr(38565),
      sr = tr(192),
      Kr = tr(6136),
      Cr = tr(38573),
      br = tr(38575),
      kr = tr(38640),
      Sr = tr(38581),
      Rr = tr(397),
      Nr = tr.n(Rr),
      yr = tr(2600),
      qr = tr(38635),
      Br = tr(33),
      ar = tr(26),
      er = tr(38589),
      Zr = tr(38596),
      vr = tr(38603),
      wr = tr(38612),
      xr = tr(38625),
      jr = tr(38629);
    const gr = new Set(["note"]);
    const cr = {
      stop: () => cr,
      fade: () => cr,
      rate: () => cr,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cr,
      setPannerAttr: () => cr,
      setPosition: () => cr
    };
    class lr {
      constructor(rr) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kr.k, this._howl = (0, br.countDecodesAs)(new Kr.Howl({
          src: [...(0, pr.x)(rr).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = this._howl.play(Cr.c);
        rr && this._howl.loop(!0, Lr);
        let tr = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Lr);
        const pr = {
          stop: () => {
            var rr;
            return null === (rr = this.liveHowl()) || void 0 === rr || rr.stop(Lr), pr
          },
          fade: (rr, tr, sr) => {
            var Kr;
            return null === (Kr = this.liveHowl()) || void 0 === Kr || Kr.fade(rr, tr, sr, Lr), pr
          },
          rate: rr => {
            var tr;
            return null === (tr = this.liveHowl()) || void 0 === tr || tr.rate(rr, Lr), pr
          },
          stopsAtOnce: () => this._howl.playing(Lr) && !this._howl._playLock,
          isAlive: () => {
            const rr = this._howl._soundById(Lr);
            return !this._loadFailed && !!rr && !rr._ended
          },
          getDurationMs: () => this._howl._soundById(Lr) ? 1e3 * this._howl.duration(Lr) / this._howl.rate(Lr) : 0,
          getVolume: () => tr * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => tr,
          setRelativeVolume: rr => {
            var sr;
            if (rr > 1) throw new Error("Volume should be <= 1");
            return tr = ar.d.get("soundOnFromAd") ? rr : 0, null === (sr = this.liveHowl()) || void 0 === sr || sr.volume(Math.min(1, tr * this._volumeMultiplier.getTotalMultipliedVal()), Lr), pr
          },
          setPannerAttr: rr => {
            let {
              coneInnerAngle: tr,
              coneOuterAngle: sr = 360,
              coneOuterGain: Kr,
              distanceModel: Cr,
              maxDistance: br,
              panningModel: kr,
              refDistance: Sr,
              rolloffFactor: Rr
            } = rr;
            return this._setPannerAttr({
              id: Lr,
              coneInnerAngle: tr,
              coneOuterAngle: sr,
              coneOuterGain: Kr,
              distanceModel: Cr,
              maxDistance: br,
              panningModel: kr,
              refDistance: Sr,
              rolloffFactor: Rr
            }), pr
          },
          setPosition: rr => {
            var tr;
            return null === (tr = this.liveHowl()) || void 0 === tr || tr.pos(rr[2], rr[1], rr[0], Lr), pr
          }
        };
        return pr
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Cr.d)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(rr) {
        this._volumeMultiplier.setMultiplierType("globalVolume", rr), this._howl.volume(rr)
      }
      _setPannerAttr(rr) {
        let {
          id: Lr,
          coneInnerAngle: tr = 360,
          coneOuterAngle: pr = 360,
          coneOuterGain: sr = 0,
          distanceModel: Kr = "inverse",
          maxDistance: Cr = 1e3,
          panningModel: br = "HRTF",
          refDistance: kr = qr.g,
          rolloffFactor: Sr = 1
        } = rr;
        const Rr = this.liveHowl();
        if (null === Rr) return;
        Rr.pannerAttr({
          coneOuterAngle: pr
        }, Lr);
        const Nr = {
          coneInnerAngle: tr,
          coneOuterAngle: pr,
          coneOuterGain: sr,
          distanceModel: Kr,
          maxDistance: Cr,
          panningModel: br,
          refDistance: kr,
          rolloffFactor: Sr
        };
        Rr.pannerAttr(Nr, Lr)
      }
    }
    const fr = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new er.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Br.l.subscribe("appManagerUpdated|soundVolume", (rr => {
          const Lr = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const tr of Lr) tr.setGlobalVolume(rr)
        }))
      }
      play(rr, Lr) {
        var tr;
        let Kr, Cr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (tr = (0, yr.g)()) || void 0 === tr ? void 0 : tr.EX,
          br = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qr.f,
          kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qr.g,
          Rr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Br;
        (0, yr.g)() ? Kr = !!Array.isArray(Cr) || (0, Sr.d)(Cr) !== (null === (Br = (0, yr.g)()) || void 0 === Br ? void 0 : Br.EX): Kr = !1;
        const ar = (0, pr.l)(rr),
          Zr = this.loadSound(Kr ? this.spatialSounds : this.stereoSounds, rr);
        if (!Kr) {
          const rr = Zr.play(Rr);
          return rr.setRelativeVolume(Lr), rr
        }
        const vr = (0, yr.g)(),
          wr = Array.isArray(Cr) ? Cr : vr.vY.ZH(Cr),
          xr = vr.vY.ZH(vr.EX);
        if (!wr || Nr().sqrDist(wr, xr) > br * br) return cr;
        let lr;
        if (!Rr) {
          if (!this.spatialVoices.admit({
              group: gr.has(ar) ? null : (0, er.d)(rr),
              loudness: (0, er.c)(Lr, Nr().gb(wr, xr), kr),
              startMs: performance.now(),
              getDurationMs: () => {
                var rr, Lr;
                return null !== (rr = null === (Lr = lr) || void 0 === Lr ? void 0 : Lr.getDurationMs()) && void 0 !== rr ? rr : 0
              },
              isAlive: () => {
                var rr, Lr;
                return null !== (rr = null === (Lr = lr) || void 0 === Lr ? void 0 : Lr.isAlive()) && void 0 !== rr && rr
              },
              canStop: () => {
                var rr, Lr;
                return null !== (rr = null === (Lr = lr) || void 0 === Lr ? void 0 : Lr.stopsAtOnce()) && void 0 !== rr && rr
              },
              stop: () => {
                var rr;
                null === (rr = lr) || void 0 === rr || rr.stop()
              }
            })) return cr
        }
        return lr = Zr.play(Rr), lr.setRelativeVolume(Lr), lr.setPannerAttr({
          refDistance: kr
        }), lr.setPosition([wr[0], wr[1] + sr.i.xZ * sr.i.playerEyeToHeightRatio, wr[2]]), !Rr && (0, jr.g)() && (0, jr.f)(ar, rr, wr[0] - xr[0], wr[2] - xr[2]), lr
      }
      preload(rr) {
        const Lr = (0, pr.s)(rr) ? [rr] : (0, pr.y)(rr);
        if (0 === Lr.length) throw new Error(`Invalid sound name ${rr} (no sound has it or starts with it)`);
        for (const tr of Lr) this.loadSound(this.stereoSounds, tr)
      }
      preloadAtIdle(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wr.d;
        const tr = rr.filter((rr => !this.idlePreloads.has(rr)));
        for (const sr of tr) this.idlePreloads.add(sr);
        const pr = this.idlePreloadGeneration;
        (0, vr.b)(tr, {
          ...Lr,
          Dr: () => pr !== this.idlePreloadGeneration,
          fetchFile: rr => {
            this.idlePreloads.delete(rr);
            try {
              return this.preload(rr), Promise.resolve()
            } catch (Lr) {
              return Promise.reject(Lr)
            }
          }
        })
      }
      loadSound(rr, Lr) {
        const tr = rr[Lr];
        if (tr) return tr;
        const sr = this.makeSound(rr, Lr);
        for (const Cr of null !== (Kr = (0, pr.u)(Lr)) && void 0 !== Kr ? Kr : []) {
          var Kr;
          rr[Cr] || this.makeSound(rr, Cr)
        }
        return sr
      }
      makeSound(rr, Lr) {
        (0, wr.e)(Lr);
        const tr = new lr(Lr);
        return tr.setGlobalVolume(ar.d.get("soundVolume")), rr[Lr] = tr, tr
      }
      freeSoundsAfterGame() {
        (0, xr.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const rr of [this.stereoSounds, this.spatialSounds])
          for (const [Lr, tr] of Object.entries(rr)) !Zr.e.has((0, pr.l)(Lr)) && tr.loaded() && (tr.unloadOnceIdle(), delete rr[Lr])
      }
    }
  },
  38162: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => gr,
      h: () => Hr,
      i: () => Er,
      l: () => Yr
    });
    var pr = tr(38170),
      sr = tr(8210),
      Kr = tr(8298),
      Cr = tr(38176),
      br = tr(38185),
      kr = tr(38191),
      Sr = tr(8599),
      Rr = tr(8721),
      Nr = tr(38200),
      yr = tr(8928),
      qr = tr(8069),
      Br = tr(9181),
      ar = tr(38203),
      er = tr(38210),
      Zr = tr(9208),
      vr = tr(38213),
      wr = tr(38217),
      xr = tr(388);
    const jr = {
        redTeam: Kr.d,
        blueTeam: er.e,
        greenTeam: wr.f,
        yellowTeam: Zr.i,
        cyanTeam: kr.d,
        whiteTeam: qr.faPlus,
        pinkTeam: Rr.e,
        grayTeam: Nr.g,
        blackTeam: ar.e,
        orangeTeam: vr.i,
        lilacTeam: Cr.c,
        purpleTeam: yr.g,
        magentaTeam: br.f,
        brownTeam: pr.d,
        limeTeam: sr.faBolt,
        lightGrayTeam: Sr.e,
        lightBlueTeam: Br.f
      },
      gr = Object.fromEntries(Object.values(jr).map((rr => [cr(rr), rr])));

    function cr(rr) {
      return `team-${rr.iconName}`
    }
    const lr = new Map;
    for (const [Fr, ir] of Object.entries(jr)) {
      const rr = cr(ir),
        Lr = xr.P[Fr];
      Lr && lr.set(Lr.toLowerCase(), {
        icon: rr,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let fr = !1;
    const ur = new Set;

    function Hr(rr) {
      if (rr !== fr) {
        fr = rr;
        for (const rr of ur) rr()
      }
    }

    function Er(rr) {
      var Lr;
      return "string" === typeof rr && fr && null !== (Lr = lr.get(rr.toLowerCase())) && void 0 !== Lr ? Lr : null
    }

    function Yr(rr) {
      return ur.add(rr), () => {
        ur.delete(rr)
      }
    }
  },
  38227: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => ar,
      D: () => er,
      E: () => Zr,
      G: () => wr,
      d: () => sr,
      g: () => qr,
      i: () => Cr,
      m: () => Br,
      o: () => vr,
      q: () => yr,
      t: () => xr,
      u: () => Kr,
      v: () => Rr,
      z: () => Nr
    });
    var pr = tr(2203);
    const sr = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function Kr(rr) {
      return (0, pr.u)(rr.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Cr(rr, Lr) {
      const {
        numLines: tr,
        charsPerLine: pr
      } = sr[Lr];
      return jr(rr, tr, pr, !1)
    }
    const br = 7 / 8,
      kr = .25,
      Sr = 8;

    function Rr(rr, Lr) {
      return {
        width: Math.min(rr, Sr) - 2 * kr,
        height: Math.min(Lr, Sr) - 2 * kr
      }
    }

    function Nr(rr, Lr, tr) {
      const pr = Rr(rr, Lr),
        {
          numLines: Kr,
          charsPerLine: Cr
        } = sr[tr];
      return {
        numLines: Math.max(1, Math.floor(Kr / br * pr.height)),
        charsPerLine: Math.max(1, Math.floor(Cr * pr.width))
      }
    }

    function yr(rr, Lr, tr, pr) {
      const {
        numLines: sr,
        charsPerLine: Kr
      } = Nr(tr, pr, Lr);
      return jr(rr, sr, Kr, !1)
    }
    const qr = 32e3;

    function Br(rr) {
      return rr.slice(0, qr)
    }
    const ar = 512e3,
      er = 64,
      Zr = ar;

    function vr(rr, Lr) {
      const tr = Math.max(0, Zr - Lr),
        pr = Math.min(ar, tr);
      return rr.slice(0, pr)
    }
    const wr = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      dC: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function xr(rr, Lr) {
      const {
        numLines: tr,
        charsPerLine: pr
      } = wr[Lr];
      return jr(rr, tr, pr, !1)
    }

    function jr(rr, Lr, tr, pr, sr) {
      (sr || pr) && (rr = rr.slice(0, null !== sr && void 0 !== sr ? sr : Lr * tr));
      const Kr = rr.split("\n");
      if (Kr.length > Lr && Kr.splice(Lr, Kr.length - Lr), !pr)
        for (let Cr = 0; Cr < Kr.length; Cr++) {
          const rr = Kr[Cr];
          rr.length > tr && (Kr[Cr] = rr.substring(0, tr), Kr.length < Lr && Kr.splice(Cr + 1, 0, rr.substring(tr)))
        }
      return Kr.join("\n")
    }
  },
  38991: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      var tr, pr, sr, Kr, Cr, br, kr, Sr;
      return rr.name === Lr.name && ((null === (tr = rr.attributes) || void 0 === tr || null === (pr = tr.customAttributes) || void 0 === pr ? void 0 : pr.stackKey) === (null === (sr = Lr.attributes) || void 0 === sr || null === (Kr = sr.customAttributes) || void 0 === Kr ? void 0 : Kr.stackKey) && (!0 !== (null === (Cr = rr.attributes) || void 0 === Cr || null === (br = Cr.customAttributes) || void 0 === br ? void 0 : br.unstackable) && !0 !== (null === (kr = Lr.attributes) || void 0 === kr || null === (Sr = kr.customAttributes) || void 0 === Sr ? void 0 : Sr.unstackable)))
    }
    tr.d(Lr, {
      e: () => pr
    })
  },
  10747: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Kr
    });
    var pr = tr(10699);
    const sr = "Air",
      Kr = Object.freeze(new pr.f(sr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  39108: (rr, Lr, tr) => {
    function pr(rr) {
      return rr.includes("Leaf Bed")
    }

    function sr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !pr(rr)
    }

    function Kr(rr) {
      return rr.includes(" Strongbed")
    }

    function Cr(rr) {
      return pr(rr) || sr(rr) || Kr(rr)
    }
    tr.d(Lr, {
      d: () => Cr,
      h: () => pr,
      l: () => Kr,
      o: () => sr
    })
  },
  39103: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr
    });
    var pr = tr(39108),
      sr = tr(10657);
    const Kr = [],
      Cr = [],
      br = [],
      kr = [];
    for (const Rr of Object.keys(sr.p))(0, pr.h)(Rr) ? Kr.push(Rr) : (0, pr.o)(Rr) && Cr.push(Rr), (0, pr.l)(Rr) && br.push(Rr), (Rr.includes(" Bed Head") || Rr.includes(" Strongbed Head")) && kr.push(Rr);
    const Sr = {
      leafBeds: Kr,
      woolBeds: Cr,
      strongBeds: br,
      beds: [...Kr, ...Cr, ...br],
      bedHeads: kr,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  7733: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      d: () => sr,
      f: () => kr,
      g: () => Kr,
      j: () => Sr,
      k: () => pr,
      l: () => br
    });
    let pr = function(rr) {
        return rr[rr.DEFAULT = 0] = "DEFAULT", rr[rr.BOAT = 1] = "BOAT", rr[rr.GLIDER = 2] = "GLIDER", rr[rr.BALLOON = 3] = "BALLOON", rr[rr.SLEEPING = 4] = "SLEEPING", rr[rr.RIDING_MOB = 5] = "RIDING_MOB", rr[rr.CAR = 6] = "CAR", rr[rr.HOVERCRAFT = 7] = "HOVERCRAFT", rr
      }({}),
      sr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.OBSIDIAN = 1] = "OBSIDIAN", rr[rr.SPEED = 2] = "SPEED", rr
      }({}),
      Kr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.IRON = 1] = "IRON", rr[rr.GOLD = 2] = "GOLD", rr[rr.DIAMOND = 3] = "DIAMOND", rr
      }({}),
      Cr = function(rr) {
        return rr[rr.YELLOW = 0] = "YELLOW", rr[rr.WHITE = 1] = "WHITE", rr[rr.RED = 2] = "RED", rr[rr.PURPLE = 3] = "PURPLE", rr[rr.PINK = 4] = "PINK", rr[rr.ORANGE = 5] = "ORANGE", rr[rr.MAGENTA = 6] = "MAGENTA", rr[rr.LIME = 7] = "LIME", rr[rr.LIGHT_GRAY = 8] = "LIGHT_GRAY", rr[rr.LIGHT_BLUE = 9] = "LIGHT_BLUE", rr[rr.GREEN = 10] = "GREEN", rr[rr.GRAY = 11] = "GRAY", rr[rr.CYAN = 12] = "CYAN", rr[rr.BROWN = 13] = "BROWN", rr[rr.BLUE = 14] = "BLUE", rr[rr.BLACK = 15] = "BLACK", rr
      }({}),
      br = function(rr) {
        return rr[rr.ROTATION_1 = 0] = "ROTATION_1", rr[rr.ROTATION_2 = 1] = "ROTATION_2", rr[rr.ROTATION_3 = 2] = "ROTATION_3", rr[rr.ROTATION_4 = 3] = "ROTATION_4", rr
      }({}),
      kr = function(rr) {
        return rr[rr.KART = 0] = "KART", rr[rr.OFF_ROADER = 1] = "OFF_ROADER", rr[rr.CAR = 2] = "CAR", rr[rr.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", rr[rr.ARMORED_CAR = 4] = "ARMORED_CAR", rr[rr.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", rr[rr.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", rr[rr.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", rr
      }({});
    pr.DEFAULT, pr.BOAT, sr.SPEED, pr.GLIDER, Kr.DIAMOND, pr.BALLOON, Cr.BLACK, pr.SLEEPING, br.ROTATION_4, pr.RIDING_MOB, pr.CAR, kr.MOONSTONE_MINING_DRILL, pr.HOVERCRAFT;
    let Sr = function(rr) {
      return rr[rr.NORMAL = 0] = "NORMAL", rr[rr.GLIDING = 1] = "GLIDING", rr[rr.FLOATING = 2] = "FLOATING", rr
    }({})
  },
  35899: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);