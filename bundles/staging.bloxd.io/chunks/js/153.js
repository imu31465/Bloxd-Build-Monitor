export const id = 153;
export const ids = [153];
export const modules = {
  40521: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Ur,
      i: () => Fr
    });
    or(37337);
    var mr = or(68),
      xr = or(1725),
      Vr = or(2321),
      Zr = or(2376),
      dr = or(20),
      Rr = or(3951),
      gr = or(40527),
      Xr = or(40530),
      nr = or(37320),
      Sr = or(37328),
      Er = or(37346),
      Br = or(37342);
    var Nr = or(1425);
    const Ur = (0, mr.memo)((function() {
      var rr;
      const {
        isTouchScreen: Wr,
        clientEscMenuOptions: or,
        scriptedCameraFacing: Vr,
        crosshairShownOverride: Ur,
        crosshairGameView: Dr
      } = (0, dr.s)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), pr = (0, Rr.n)("gunshotOrigin"), Kr = (0, mr.useRef)(null), Lr = (0, mr.useRef)(!1), [lr, Qr] = (0, mr.useState)(zr);
      (0, xr.e)("cameraZoomSet", Qr), (0, mr.useEffect)((() => {
        Qr(zr())
      }), []);
      const ar = (0, Zr.j)("heldItemAim"),
        Cr = (0, Er.m)(),
        Ar = (0, Rr.n)("_spectatorHud"),
        wr = null !== (rr = null === Ar || void 0 === Ar ? void 0 : Ar.watchingId) && void 0 !== rr ? rr : null,
        Or = !0 === (null === Ar || void 0 === Ar ? void 0 : Ar.close),
        kr = null === Ar || void 0 === Ar ? void 0 : Ar.viewedCrosshair,
        hr = null === Ar || void 0 === Ar ? void 0 : Ar.holdsGun,
        cr = (0, mr.useMemo)((() => function(rr, Wr) {
          if (null === rr || void 0 === rr || null === rr.watchingId || !rr.close) return null;
          const or = void 0 === rr.viewedCrosshair ? null : (0, Br.g)(rr.viewedCrosshair);
          return {
            settings: null !== or && void 0 !== or ? or : Wr,
            gun: !0 === rr.holdsGun
          }
        }({
          watchingId: wr,
          close: Or,
          viewedCrosshair: kr,
          holdsGun: hr
        }, Cr)), [wr, Or, kr, hr, Cr]),
        br = null === cr ? ar.gun : cr.gun,
        Gr = null === cr ? Cr : cr.settings,
        tr = (0, mr.useRef)(Gr);
      tr.current = Gr;
      const er = (0, mr.useRef)(!0);
      er.current = null === cr;
      const [Ir, vr] = (0, mr.useState)(!1);
      (0, mr.useEffect)((() => (0, Xr.f)("crosshairAccuracy", Fr)), []), (0, xr.e)("mouseState", (rr => {
        let {
          isDown: Wr
        } = rr;
        const or = Wr && er.current;
        Lr.current = or, Kr.current && (Kr.current.style.transform = (0, Sr.e)(or, tr.current.growOnClick)), "shapes" === tr.current.style && vr(or)
      }));
      const Mr = (0, nr.d)(Wr, or.touchActionButtons),
        Jr = (0, gr.c)(Dr, Ur);
      if (null !== cr) {
        if (!1 === Jr) return null
      } else {
        if (!(null !== Jr && void 0 !== Jr ? Jr : (0, gr.g)(ar, lr > 1, Mr, pr))) return null;
        if ("movement" === Vr || "cursor" === Vr) return null
      }
      return (0, Nr.jsxs)(Nr.Fragment, {
        children: [br && (0, Nr.jsx)(fr, {
          custom: Gr.forGuns && "shapes" === Gr.style ? Gr : null,
          touch: Wr,
          watched: null !== cr
        }), !br && (0, Nr.jsx)(Sr.c, {
          settings: Gr,
          touch: Wr,
          pressRef: Kr,
          pressed: "shapes" === Gr.style ? Ir : Lr.current
        })]
      })
    }));

    function zr() {
      return Vr.gameBridge.lookup("cameraZoom", null)
    }
    const Dr = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      pr = {
        current: null
      },
      Kr = {
        current: null
      };
    let Lr = 0,
      lr = 0,
      Qr = !1;

    function Fr(rr) {
      lr = rr, Dr[0].current || pr.current || Kr.current ? Ar(ar()) : Lr = rr
    }

    function ar() {
      return Qr ? 0 : lr
    }

    function Cr(rr) {
      return ((0, gr.d)(rr) - (0, gr.d)(0)) * window.innerHeight / 100
    }

    function Ar(rr) {
      var Wr;
      if (null === (Wr = Kr.current) || void 0 === Wr || Wr.call(Kr, Cr(rr)), Dr[0].current) {
        const Wr = `${(0,gr.d)(rr)}vh`;
        Dr[0].current.style.transform = `translateX(calc(0px - ${Wr}))`, Dr[1].current.style.transform = `translateX(calc(0px + ${Wr}))`, Dr[2].current.style.transform = `translateY(calc(0px - ${Wr}))`, Dr[3].current.style.transform = `translateY(calc(0px + ${Wr}))`
      }
      pr.current && (pr.current.style.filter = `blur(${Math.round(rr/10)}px)`)
    }

    function fr(rr) {
      let {
        custom: Wr,
        touch: or,
        watched: Vr
      } = rr;
      const Zr = (0, xr.i)("aimingOverlay", "none"),
        dr = "1.2vh",
        Rr = "0.3vh";
      (0, mr.useEffect)((() => {
        Lr && !Qr && Ar(Lr)
      }), []);
      const gr = (0, mr.useRef)(null !== Wr),
        Xr = (0, mr.useRef)(!1);
      return (0, mr.useLayoutEffect)((() => {
        var rr;
        (Qr = Vr, Wr) ? null === (rr = Kr.current) || void 0 === rr || rr.call(Kr, Cr(ar())): (gr.current || Vr || Xr.current) && Ar(ar());
        gr.current = null !== Wr, Xr.current = Vr
      }), [Wr, Vr]), (0, mr.useLayoutEffect)((() => () => {
        Qr = !1
      }), []), (0, Nr.jsxs)(Nr.Fragment, {
        children: ["sniper" === Zr && (0, Nr.jsxs)("div", {
          ref: pr,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, Nr.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, Nr.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, Nr.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, Nr.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, Nr.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Zr ? 0 : 1
          },
          children: [Wr && (0, Nr.jsx)(Sr.c, {
            settings: Wr,
            touch: or,
            spreadRef: Kr
          }), !Wr && (0, Nr.jsxs)(Nr.Fragment, {
            children: [(0, Nr.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dr,
                height: Rr,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Dr[0]
            }), (0, Nr.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: dr,
                height: Rr,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: Dr[1]
            }), (0, Nr.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Rr,
                height: dr,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Dr[2]
            }), (0, Nr.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: Rr,
                height: dr,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: Dr[3]
            })]
          })]
        })]
      })
    }
  },
  37328: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Nr,
      e: () => Br
    });
    or(37337);
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(37326);

    function dr(rr, Wr) {
      return Math.max(1, Math.round(rr * Wr))
    }

    function Rr(rr, Wr) {
      const or = Wr * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        mr = function(rr, Wr) {
          if (rr.lines) return dr(rr.lineThickness, Wr) % 2;
          if (rr.dot) return dr(rr.dotSize, Wr) % 2;
          return gr(rr, Wr) % 2
        }(rr, Wr),
        xr = Xr(rr.lineThickness * or, mr),
        Vr = dr(rr.lineLength, or),
        Zr = Math.round(rr.gap * or),
        Rr = rr.outline > 0 ? dr(rr.outline, or) : 0,
        Sr = [];
      if (rr.lines && (Sr.push({
          x: xr + Zr,
          y: 0,
          w: Vr,
          h: xr,
          arm: "right"
        }), Sr.push({
          x: -Zr - Vr,
          y: 0,
          w: Vr,
          h: xr,
          arm: "left"
        }), Sr.push({
          x: 0,
          y: xr + Zr,
          w: xr,
          h: Vr,
          arm: "down"
        }), rr.tStyle || Sr.push({
          x: 0,
          y: -Zr - Vr,
          w: xr,
          h: Vr,
          arm: "up"
        }), 0 === Zr && Sr.push({
          x: 0,
          y: 0,
          w: xr,
          h: xr
        })), rr.dot) {
        const Wr = Xr(rr.dotSize * or, mr),
          Vr = rr.lines && 0 === Zr && rr.dotSize > rr.lineThickness ? Math.max(Wr, xr + 2) : Wr,
          dr = (xr - Vr) / 2;
        Sr.push({
          x: dr,
          y: dr,
          w: Vr,
          h: Vr
        })
      }
      const Er = Sr.map((rr => ({
        ...rr,
        x: rr.x - Rr,
        y: rr.y - Rr,
        w: rr.w + 2 * Rr,
        h: rr.h + 2 * Rr
      })));
      let Br = null,
        Nr = null;
      if (rr.circle) {
        const Wr = dr(rr.circleThickness, or),
          Vr = function(rr, Wr) {
            return rr + (rr % 2 === Wr ? 0 : 1)
          }(gr(rr, or), mr),
          Zr = (xr - Vr) / 2;
        Br = nr(Zr, Vr, Wr), Rr > 0 && (Nr = nr(Zr - Rr, Vr + 2 * Rr, Wr + 2 * Rr))
      }
      return {
        cell: xr,
        fills: Sr,
        outlines: Rr > 0 ? Er : [],
        ring: Br,
        ringOutline: Nr
      }
    }

    function gr(rr, Wr) {
      return Math.round(rr.circleRadius * Wr * 2 + dr(rr.circleThickness, Wr))
    }

    function Xr(rr, Wr) {
      return Math.max(2 - Wr, 2 * Math.round((rr - Wr) / 2) + Wr)
    }

    function nr(rr, Wr, or) {
      const mr = 2 * or >= Wr - 1;
      return {
        x: rr,
        y: rr,
        size: Wr,
        border: Math.min(or, Math.floor(Wr / 2)),
        filled: mr
      }
    }
    var Sr = or(1425);
    const Er = 1.4;

    function Br(rr, Wr) {
      return rr && Wr ? `scale(${Er})` : "scale(1)"
    }

    function Nr(rr) {
      return "classic" === rr.settings.style ? (0, Sr.jsx)(Dr, {
        ...rr
      }) : (0, Sr.jsx)(ar, {
        ...rr
      })
    }
    const Ur = .125;

    function zr(rr, Wr) {
      const or = {};
      if (rr.color !== Zr.h.color && (or.color = (0, Zr.j)(rr.color)), rr.opacity !== Zr.h.opacity && (or.opacity = rr.opacity / 100), rr.outline !== Zr.h.outline || rr.outlineColor !== Zr.h.outlineColor) {
        const Wr = rr.outline,
          mr = (0, Zr.j)(rr.outlineColor);
        or.textShadow = Wr > 0 ? `-${Wr}px 0 ${mr}, 0 ${Wr}px ${mr}, ${Wr}px 0 ${mr}, 0 -${Wr}px ${mr}` : "none"
      }
      if (rr.size !== Zr.h.size) {
        const mr = rr.size / 100;
        or.fontSize = Wr ? `calc(max(1.3rem, 18px) * ${mr})` : `calc(1.3rem * ${mr})`, or.marginTop = `-${Ur}em`, or.transformOrigin = `50% calc(50% + ${Ur}em)`
      }
      return or
    }

    function Dr(rr) {
      let {
        settings: Wr,
        touch: or,
        inPreview: mr,
        inEditor: Vr,
        pressed: Zr = !1,
        pressRef: dr
      } = rr;
      return (0, Sr.jsx)("div", {
        className: xr()("Crosshair", {
          Touch: or,
          CrosshairInPreview: mr,
          CrosshairInEditor: Vr || mr
        }),
        ref: dr,
        style: {
          transform: Br(Zr, Wr.growOnClick),
          ...zr(Wr, or)
        },
        children: "+"
      })
    }

    function pr(rr, Wr) {
      return rr / Wr + "px"
    }

    function Kr(rr, Wr, or, mr) {
      return {
        ...Qr(rr, Wr, or),
        width: pr(rr.w, or),
        height: pr(rr.h, or),
        background: mr
      }
    }

    function Lr(rr, Wr, or) {
      return {
        left: pr(rr.x, Wr),
        top: pr(rr.y, Wr),
        width: pr(rr.size, Wr),
        height: pr(rr.size, Wr),
        borderWidth: pr(rr.border, Wr),
        borderColor: or,
        background: rr.filled ? or : void 0
      }
    }
    const lr = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Qr(rr, Wr, or) {
      const [mr, xr] = rr.arm ? lr[rr.arm] : [0, 0], Vr = Math.round(Wr * or);
      return {
        left: pr(rr.x + mr * Vr, or),
        top: pr(rr.y + xr * Vr, or)
      }
    }

    function Fr(rr) {
      return rr.arm ? {
        "data-arm": rr.arm,
        "data-x": rr.x,
        "data-y": rr.y
      } : {}
    }

    function ar(rr) {
      let {
        settings: Wr,
        inPreview: or,
        inEditor: mr,
        pressed: dr = !1,
        spread: gr,
        spreadRef: Xr
      } = rr;
      const nr = (0, Vr.useRef)(null),
        {
          box: Br,
          dpr: Nr
        } = function(rr) {
          const [Wr, or] = (0, Vr.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Vr.useLayoutEffect)((() => {
            const Wr = rr.current;
            if (!Wr) return;
            const mr = () => {
              const rr = Wr.getBoundingClientRect(),
                mr = window.devicePixelRatio || 1;
              or((Wr => Wr.dpr === mr && Wr.box.left === rr.left && Wr.box.top === rr.top && Wr.box.width === rr.width && Wr.box.height === rr.height ? Wr : {
                box: {
                  left: rr.left,
                  top: rr.top,
                  width: rr.width,
                  height: rr.height
                },
                dpr: mr
              }))
            };
            mr();
            const xr = new ResizeObserver(mr);
            return xr.observe(Wr), window.addEventListener("resize", mr), window.addEventListener("scroll", mr, !0), () => {
              xr.disconnect(), window.removeEventListener("resize", mr), window.removeEventListener("scroll", mr, !0)
            }
          }), [rr]), Wr
        }(nr),
        Ur = (0, Vr.useRef)(Nr);
      Ur.current = Nr;
      const zr = Rr(Wr, Nr, dr && Wr.growOnClick ? Er : 1),
        Dr = function(rr, Wr, or) {
          const mr = Math.round((rr.left + rr.width / 2) * or - Wr / 2),
            xr = Math.round((rr.top + rr.height / 2) * or - Wr / 2);
          return {
            x: mr / or - rr.left,
            y: xr / or - rr.top
          }
        }(Br, zr.cell, Nr),
        pr = (0, Zr.j)(Wr.color),
        lr = (0, Zr.j)(Wr.outlineColor),
        ar = (0, Vr.useRef)(0);
      (0, Vr.useLayoutEffect)((() => {
        if (Xr) return Xr.current = rr => {
          var Wr;
          ar.current = rr, null === (Wr = nr.current) || void 0 === Wr || Wr.querySelectorAll("[data-arm]").forEach((Wr => {
            Object.assign(Wr.style, Qr(function(rr) {
              return {
                x: Number(rr.dataset.x),
                y: Number(rr.dataset.y),
                arm: rr.dataset.arm
              }
            }(Wr), rr, Ur.current))
          }))
        }, () => {
          Xr.current = null
        }
      }), [Xr]);
      const Cr = null !== gr && void 0 !== gr ? gr : ar.current;
      return (0, Sr.jsx)("div", {
        ref: nr,
        className: xr()("CrosshairShapes", {
          CrosshairInPreview: or,
          CrosshairInEditor: mr || or,
          CrosshairSpreads: void 0 !== Xr
        }),
        children: (0, Sr.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Dr.x,
            top: Dr.y,
            opacity: Wr.opacity / 100
          },
          children: (0, Sr.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [zr.ringOutline && (0, Sr.jsx)("div", {
              className: "CrosshairRing",
              style: Lr(zr.ringOutline, Nr, lr)
            }), zr.outlines.map(((rr, Wr) => (0, Sr.jsx)("div", {
              className: "CrosshairPart",
              ...Fr(rr),
              style: Kr(rr, Cr, Nr, lr)
            }, `o${Wr}`))), zr.ring && (0, Sr.jsx)("div", {
              className: "CrosshairRing",
              style: Lr(zr.ring, Nr, pr)
            }), zr.fills.map(((rr, Wr) => (0, Sr.jsx)("div", {
              className: "CrosshairPart",
              ...Fr(rr),
              style: Kr(rr, Cr, Nr, pr)
            }, `f${Wr}`)))]
          })
        })
      })
    }
  },
  37342: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr,
      g: () => Ur,
      j: () => Nr
    });
    var mr = or(37326);
    const xr = "XH1-",
      Vr = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Zr = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      dr = ["color", "outlineColor"],
      Rr = 1 + 3 * dr.length + Zr.length + 1,
      gr = Math.ceil(8 * Rr / Math.log2(62)),
      Xr = xr.length + gr;

    function nr(rr) {
      let Wr = 90;
      for (const or of rr) Wr = 31 * Wr + or & 255;
      return Wr
    }
    const Sr = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Er = BigInt(Sr.length);

    function Br(rr, Wr) {
      let or = 0n;
      for (const xr of rr) {
        const rr = Sr.indexOf(xr);
        if (rr < 0) return null;
        or = or * Er + BigInt(rr)
      }
      if (or >> BigInt(8 * Wr) !== 0n) return null;
      const mr = [];
      for (let xr = 0; xr < Wr; xr++) mr.unshift(Number(0xffn & or)), or >>= 8n;
      return mr
    }

    function Nr(rr) {
      let Wr = "shapes" === rr.style ? 1 : 0;
      Vr.forEach(((or, mr) => {
        rr[or] && (Wr |= 1 << mr + 1)
      }));
      const or = [Wr];
      for (const xr of dr) {
        const Wr = (0, mr.i)(xr, rr[xr]);
        or.push(Wr >> 16 & 255, Wr >> 8 & 255, 255 & Wr)
      }
      for (const xr of Zr) {
        const {
          min: Wr,
          step: Vr
        } = mr.d[xr];
        or.push(Math.round(((0, mr.i)(xr, rr[xr]) - Wr) / Vr))
      }
      return or.push(nr(or)), xr + function(rr, Wr) {
        let or = 0n;
        for (const xr of rr) or = or << 8n | BigInt(xr);
        let mr = "";
        for (let xr = 0; xr < Wr; xr++) mr = Sr[Number(or % Er)] + mr, or /= Er;
        return mr
      }(or, gr)
    }

    function Ur(rr) {
      for (const Wr of rr.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${gr}})`, "gi"))) {
        const rr = zr(Br(Wr[1], Rr));
        if (rr) return rr
      }
      return null
    }

    function zr(rr) {
      if (!rr || rr.length !== Rr || nr(rr.slice(0, -1)) !== rr[rr.length - 1]) return null;
      const Wr = rr[0],
        or = {
          ...mr.h,
          style: 1 & Wr ? "shapes" : "classic"
        };
      Vr.forEach(((rr, mr) => {
        or[rr] = 0 !== (Wr & 1 << mr + 1)
      }));
      let xr = 1;
      for (const mr of dr) or[mr] = rr[xr] << 16 | rr[xr + 1] << 8 | rr[xr + 2], xr += 3;
      for (const Vr of Zr) {
        const {
          min: Wr,
          step: Zr
        } = mr.d[Vr];
        or[Vr] = (0, mr.i)(Vr, Wr + rr[xr] * Zr), xr++
      }
      return or
    }
  },
  37326: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr,
      h: () => xr,
      i: () => Vr,
      j: () => gr,
      m: () => Rr,
      o: () => Xr,
      s: () => dr,
      v: () => Zr
    });
    const mr = {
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
      xr = Object.freeze({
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

    function Vr(rr, Wr) {
      var or;
      const {
        min: Vr,
        max: Zr,
        step: dr
      } = mr[rr];
      if (!Number.isFinite(Wr)) return xr[rr];
      const Rr = (null !== (or = String(dr).split(".")[1]) && void 0 !== or ? or : "").length,
        gr = Number((Math.round(Wr / dr) * dr).toFixed(Rr));
      return Math.min(Zr, Math.max(Vr, gr))
    }

    function Zr(rr, Wr, or) {
      const mr = "number" === typeof or ? Vr(Wr, or) : or;
      return {
        ...rr,
        [Wr]: mr
      }
    }

    function dr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(xr).every((mr => or.includes(mr) || rr[mr] === Wr[mr]))
    }

    function Rr(rr) {
      return dr(rr, xr)
    }

    function gr(rr) {
      return `#${rr.toString(16).padStart(6,"0")}`
    }

    function Xr(rr) {
      const Wr = /^#?([0-9a-f]{6})$/i.exec(rr.trim());
      return Wr ? parseInt(Wr[1], 16) : null
    }
  },
  37346: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      f: () => nr,
      i: () => Sr,
      m: () => Er
    });
    var mr = or(68),
      xr = or(37),
      Vr = or(37342),
      Zr = or(37326);
    const dr = "crosshairCode";
    let Rr = null;
    const gr = new Set;

    function Xr() {
      if (null === Rr) {
        var rr;
        const Wr = xr.g.getItem(dr);
        Rr = null !== (rr = "string" === typeof Wr ? (0, Vr.g)(Wr) : null) && void 0 !== rr ? rr : Zr.h
      }
      return Rr
    }

    function nr(rr) {
      Rr = rr, (0, Zr.m)(rr) ? xr.g.removeItem(dr) : xr.g.setItem(dr, (0, Vr.j)(rr));
      for (const Wr of gr) Wr()
    }

    function Sr(rr) {
      return gr.add(rr), () => {
        gr.delete(rr)
      }
    }

    function Er() {
      const [rr, Wr] = (0, mr.useState)(Xr);
      return (0, mr.useEffect)((() => {
        const rr = () => {
          Wr(Xr())
        };
        return rr(), Sr(rr)
      }), []), rr
    }
  },
  40527: (rr, Wr, or) => {
    function mr(rr, Wr, or, mr) {
      return !(or && !rr.aimable) && (!Wr || rr.gun && "head" !== mr)
    }

    function xr(rr) {
      return Math.max(.1 * rr, 1)
    }

    function Vr(rr, Wr) {
      return !rr && Wr
    }
    or.d(Wr, {
      c: () => Vr,
      d: () => xr,
      g: () => mr
    })
  },
  40530: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      f: () => Zr
    });
    let mr = null;
    const xr = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Vr = {
        crosshairAccuracy: rr => {
          const Wr = xr.crosshairAccuracy.at(-1);
          Wr ? Wr.hook(rr) : mr = rr
        },
        turnDamageIndicators: rr => {
          var Wr;
          null === (Wr = xr.turnDamageIndicators.at(-1)) || void 0 === Wr || Wr.hook(rr)
        },
        turnSoundCues: rr => {
          var Wr;
          null === (Wr = xr.turnSoundCues.at(-1)) || void 0 === Wr || Wr.hook(rr)
        }
      };

    function Zr(rr, Wr) {
      const or = {
          hook: Wr
        },
        Zr = xr[rr];
      if (Zr.push(or), "crosshairAccuracy" === rr && null !== mr) {
        const rr = mr;
        mr = null, Vr.crosshairAccuracy(rr)
      }
      return () => {
        const rr = Zr.indexOf(or); - 1 !== rr && Zr.splice(rr, 1)
      }
    }

    function dr() {
      return Vr
    }
  },
  37320: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(20);

    function xr(rr, Wr) {
      return rr && !Wr
    }

    function Vr() {
      return xr(mr.d.get("isTouchScreen"), mr.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  11352: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return 0 === rr.length ? 0 : rr[Math.min(rr.length - 1, Math.floor(Wr * rr.length))]
    }

    function xr(rr) {
      return rr.toFixed(1)
    }
    or.d(Wr, {
      d: () => xr,
      f: () => mr
    })
  },
  40112: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    var mr = or(3030);

    function xr(rr) {
      return rr === (0, mr.f)().WH ? (0, mr.f)().ZH : rr
    }
  },
  40089: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Cr
    });
    var mr = or(40094),
      xr = or(860),
      Vr = or(7071),
      Zr = or(40100),
      dr = or(40105),
      Rr = or(40157),
      gr = or(40112),
      Xr = or(440),
      nr = or.n(Xr),
      Sr = or(3030),
      Er = or(40151),
      Br = or(25),
      Nr = or(20),
      Ur = or(40118),
      zr = or(40123),
      Dr = or(40129),
      pr = or(40132),
      Kr = or(40139),
      Lr = or(40141),
      lr = or(40149);
    const Qr = new Set(["note"]);
    const Fr = {
      stop: () => Fr,
      fade: () => Fr,
      rate: () => Fr,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Fr,
      setPannerAttr: () => Fr,
      setPosition: () => Fr,
      setMuffle: () => Fr
    };
    class ar {
      constructor(rr) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Rr.f, this._howl = (0, dr.countDecodesAs)(new Vr.Howl({
          src: [...(0, mr.u)(rr).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Wr = this._howl.play(Zr.e);
        rr && this._howl.loop(!0, Wr);
        let or = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Wr);
        const mr = {
          stop: () => {
            var rr;
            return null === (rr = this.liveHowl()) || void 0 === rr || rr.stop(Wr), mr
          },
          fade: (rr, or, xr) => {
            var Vr;
            return null === (Vr = this.liveHowl()) || void 0 === Vr || Vr.fade(rr, or, xr, Wr), mr
          },
          rate: rr => {
            var or;
            return null === (or = this.liveHowl()) || void 0 === or || or.rate(rr, Wr), mr
          },
          stopsAtOnce: () => this._howl.playing(Wr) && !this._howl._playLock,
          isAlive: () => {
            const rr = this._howl._soundById(Wr);
            return !this._loadFailed && !!rr && !rr._ended
          },
          getDurationMs: () => this._howl._soundById(Wr) ? 1e3 * this._howl.duration(Wr) / this._howl.rate(Wr) : 0,
          getVolume: () => or * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => or,
          setRelativeVolume: rr => {
            var xr;
            if (rr > 1) throw new Error("Volume should be <= 1");
            return or = Nr.d.get("soundOnFromAd") ? rr : 0, null === (xr = this.liveHowl()) || void 0 === xr || xr.volume(Math.min(1, or * this._volumeMultiplier.getTotalMultipliedVal()), Wr), mr
          },
          setPannerAttr: rr => {
            let {
              coneInnerAngle: or,
              coneOuterAngle: xr = 360,
              coneOuterGain: Vr,
              distanceModel: Zr,
              maxDistance: dr,
              panningModel: Rr,
              refDistance: gr,
              rolloffFactor: Xr
            } = rr;
            return this._setPannerAttr({
              id: Wr,
              coneInnerAngle: or,
              coneOuterAngle: xr,
              coneOuterGain: Vr,
              distanceModel: Zr,
              maxDistance: dr,
              panningModel: Rr,
              refDistance: gr,
              rolloffFactor: Xr
            }), mr
          },
          setPosition: rr => {
            var or;
            return null === (or = this.liveHowl()) || void 0 === or || or.pos(rr[2], rr[1], rr[0], Wr), mr
          },
          setMuffle: rr => {
            const or = this.liveHowl();
            return or && (0, lr.c)(or, Wr, rr), mr
          }
        };
        return mr
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Zr.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(rr) {
        this._volumeMultiplier.setMultiplierType("globalVolume", rr), this._howl.volume(rr)
      }
      _setPannerAttr(rr) {
        let {
          id: Wr,
          coneInnerAngle: or = 360,
          coneOuterAngle: mr = 360,
          coneOuterGain: xr = 0,
          distanceModel: Vr = "inverse",
          maxDistance: Zr = 1e3,
          panningModel: dr = "HRTF",
          refDistance: Rr = Er.i,
          rolloffFactor: gr = 1
        } = rr;
        const Xr = this.liveHowl();
        if (null === Xr) return;
        Xr.pannerAttr({
          coneOuterAngle: mr
        }, Wr);
        const nr = {
          coneInnerAngle: or,
          coneOuterAngle: mr,
          coneOuterGain: xr,
          distanceModel: Vr,
          maxDistance: Zr,
          panningModel: dr,
          refDistance: Rr,
          rolloffFactor: gr
        };
        Xr.pannerAttr(nr, Wr)
      }
    }
    const Cr = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ur.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Br.l.subscribe("appManagerUpdated|soundVolume", (rr => {
          const Wr = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const or of Wr) or.setGlobalVolume(rr)
        }))
      }
      play(rr, Wr) {
        var or;
        let Vr, Zr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (or = (0, Sr.f)()) || void 0 === or ? void 0 : or.ZH,
          dr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Er.e,
          Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Er.i,
          Xr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Br;
        (0, Sr.f)() ? Vr = !!Array.isArray(Zr) || (0, gr.d)(Zr) !== (null === (Br = (0, Sr.f)()) || void 0 === Br ? void 0 : Br.ZH): Vr = !1;
        const Nr = (0, mr.l)(rr),
          zr = this.loadSound(Vr ? this.spatialSounds : this.stereoSounds, rr);
        if (!Vr) {
          const rr = zr.play(Xr);
          return rr.setRelativeVolume(Wr), rr
        }
        const Dr = (0, Sr.f)(),
          pr = Array.isArray(Zr) ? Zr : Dr.Vk.GK(Zr),
          Kr = Dr.Vk.GK(Dr.ZH);
        if (!pr || nr().sqrDist(pr, Kr) > dr * dr) return Fr;
        let lr;
        if (!Xr) {
          if (!this.spatialVoices.admit({
              group: Qr.has(Nr) ? null : (0, Ur.h)(rr),
              loudness: (0, Ur.g)(Wr, nr().Cg(pr, Kr), Rr),
              startMs: performance.now(),
              getDurationMs: () => {
                var rr, Wr;
                return null !== (rr = null === (Wr = lr) || void 0 === Wr ? void 0 : Wr.getDurationMs()) && void 0 !== rr ? rr : 0
              },
              isAlive: () => {
                var rr, Wr;
                return null !== (rr = null === (Wr = lr) || void 0 === Wr ? void 0 : Wr.isAlive()) && void 0 !== rr && rr
              },
              canStop: () => {
                var rr, Wr;
                return null !== (rr = null === (Wr = lr) || void 0 === Wr ? void 0 : Wr.stopsAtOnce()) && void 0 !== rr && rr
              },
              stop: () => {
                var rr;
                null === (rr = lr) || void 0 === rr || rr.stop()
              }
            })) return Fr
        }
        return lr = zr.play(Xr), lr.setRelativeVolume(Wr), lr.setPannerAttr({
          refDistance: Rr
        }), lr.setPosition([pr[0], pr[1] + xr.c.QE * xr.c.playerEyeToHeightRatio, pr[2]]), !Xr && (0, Lr.k)() && (0, Lr.i)(Nr, rr, pr[0] - Kr[0], pr[2] - Kr[2]), lr
      }
      preload(rr) {
        const Wr = (0, mr.q)(rr) ? [rr] : (0, mr.v)(rr);
        if (0 === Wr.length) throw new Error(`Invalid sound name ${rr} (no sound has it or starts with it)`);
        for (const or of Wr) this.loadSound(this.stereoSounds, or)
      }
      preloadAtIdle(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
        const or = rr.filter((rr => !this.idlePreloads.has(rr)));
        for (const xr of or) this.idlePreloads.add(xr);
        const mr = this.idlePreloadGeneration;
        (0, Dr.c)(or, {
          ...Wr,
          uW: () => mr !== this.idlePreloadGeneration,
          fetchFile: rr => {
            this.idlePreloads.delete(rr);
            try {
              return this.preload(rr), Promise.resolve()
            } catch (Wr) {
              return Promise.reject(Wr)
            }
          }
        })
      }
      loadSound(rr, Wr) {
        const or = rr[Wr];
        if (or) return or;
        const xr = this.makeSound(rr, Wr);
        for (const Zr of null !== (Vr = (0, mr.t)(Wr)) && void 0 !== Vr ? Vr : []) {
          var Vr;
          rr[Zr] || this.makeSound(rr, Zr)
        }
        return xr
      }
      makeSound(rr, Wr) {
        (0, pr.e)(Wr);
        const or = new ar(Wr);
        return or.setGlobalVolume(Nr.d.get("soundVolume")), rr[Wr] = or, or
      }
      freeSoundsAfterGame() {
        (0, Kr.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const rr of [this.stereoSounds, this.spatialSounds])
          for (const [Wr, or] of Object.entries(rr)) !zr.c.has((0, mr.l)(Wr)) && or.loaded() && (or.unloadOnceIdle(), delete rr[Wr])
      }
    }
  },
  40637: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr
    });
    var mr = or(128);
    const xr = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function Vr(rr) {
      return (0, mr.d)(xr, rr)
    }
  },
  40632: (rr, Wr, or) => {
    function mr(rr, Wr) {
      var or, mr, xr, Vr, Zr, dr, Rr, gr;
      return rr.name === Wr.name && ((null === (or = rr.attributes) || void 0 === or || null === (mr = or.customAttributes) || void 0 === mr ? void 0 : mr.stackKey) === (null === (xr = Wr.attributes) || void 0 === xr || null === (Vr = xr.customAttributes) || void 0 === Vr ? void 0 : Vr.stackKey) && (!0 !== (null === (Zr = rr.attributes) || void 0 === Zr || null === (dr = Zr.customAttributes) || void 0 === dr ? void 0 : dr.unstackable) && !0 !== (null === (Rr = Wr.attributes) || void 0 === Rr || null === (gr = Rr.customAttributes) || void 0 === gr ? void 0 : gr.unstackable)))
    }
    or.d(Wr, {
      d: () => mr
    })
  },
  40756: (rr, Wr, or) => {
    function mr(rr) {
      return rr.includes("Leaf Bed")
    }

    function xr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !mr(rr)
    }

    function Vr(rr) {
      return rr.includes(" Strongbed")
    }

    function Zr(rr) {
      return mr(rr) || xr(rr) || Vr(rr)
    }
    or.d(Wr, {
      e: () => Zr,
      h: () => mr,
      l: () => Vr,
      n: () => xr
    })
  },
  40753: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(40756),
      xr = or(11845);
    const Vr = [],
      Zr = [],
      dr = [],
      Rr = [];
    for (const Xr of Object.keys(xr.k))(0, mr.h)(Xr) ? Vr.push(Xr) : (0, mr.n)(Xr) && Zr.push(Xr), (0, mr.l)(Xr) && dr.push(Xr), (Xr.includes(" Bed Head") || Xr.includes(" Strongbed Head")) && Rr.push(Xr);
    const gr = {
      leafBeds: Vr,
      woolBeds: Zr,
      strongBeds: dr,
      beds: [...Vr, ...Zr, ...dr],
      bedHeads: Rr,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8664: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      e: () => xr,
      i: () => Rr,
      j: () => Vr,
      m: () => gr,
      q: () => mr,
      r: () => dr
    });
    let mr = function(rr) {
        return rr[rr.DEFAULT = 0] = "DEFAULT", rr[rr.BOAT = 1] = "BOAT", rr[rr.GLIDER = 2] = "GLIDER", rr[rr.BALLOON = 3] = "BALLOON", rr[rr.SLEEPING = 4] = "SLEEPING", rr[rr.RIDING_MOB = 5] = "RIDING_MOB", rr[rr.CAR = 6] = "CAR", rr[rr.HOVERCRAFT = 7] = "HOVERCRAFT", rr
      }({}),
      xr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.OBSIDIAN = 1] = "OBSIDIAN", rr[rr.SPEED = 2] = "SPEED", rr
      }({}),
      Vr = function(rr) {
        return rr[rr.WOOD = 0] = "WOOD", rr[rr.IRON = 1] = "IRON", rr[rr.GOLD = 2] = "GOLD", rr[rr.DIAMOND = 3] = "DIAMOND", rr
      }({}),
      Zr = function(rr) {
        return rr[rr.YELLOW = 0] = "YELLOW", rr[rr.WHITE = 1] = "WHITE", rr[rr.RED = 2] = "RED", rr[rr.PURPLE = 3] = "PURPLE", rr[rr.PINK = 4] = "PINK", rr[rr.ORANGE = 5] = "ORANGE", rr[rr.MAGENTA = 6] = "MAGENTA", rr[rr.LIME = 7] = "LIME", rr[rr.LIGHT_GRAY = 8] = "LIGHT_GRAY", rr[rr.LIGHT_BLUE = 9] = "LIGHT_BLUE", rr[rr.GREEN = 10] = "GREEN", rr[rr.GRAY = 11] = "GRAY", rr[rr.CYAN = 12] = "CYAN", rr[rr.BROWN = 13] = "BROWN", rr[rr.BLUE = 14] = "BLUE", rr[rr.BLACK = 15] = "BLACK", rr
      }({}),
      dr = function(rr) {
        return rr[rr.ROTATION_1 = 0] = "ROTATION_1", rr[rr.ROTATION_2 = 1] = "ROTATION_2", rr[rr.ROTATION_3 = 2] = "ROTATION_3", rr[rr.ROTATION_4 = 3] = "ROTATION_4", rr
      }({}),
      Rr = function(rr) {
        return rr[rr.KART = 0] = "KART", rr[rr.OFF_ROADER = 1] = "OFF_ROADER", rr[rr.CAR = 2] = "CAR", rr[rr.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", rr[rr.ARMORED_CAR = 4] = "ARMORED_CAR", rr[rr.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", rr[rr.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", rr[rr.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", rr
      }({});
    mr.DEFAULT, mr.BOAT, xr.SPEED, mr.GLIDER, Vr.DIAMOND, mr.BALLOON, Zr.BLACK, mr.SLEEPING, dr.ROTATION_4, mr.RIDING_MOB, mr.CAR, Rr.MOONSTONE_MINING_DRILL, mr.HOVERCRAFT;
    let gr = function(rr) {
      return rr[rr.NORMAL = 0] = "NORMAL", rr[rr.GLIDING = 1] = "GLIDING", rr[rr.FLOATING = 2] = "FLOATING", rr
    }({})
  },
  37337: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);