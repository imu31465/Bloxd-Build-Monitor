export const id = 197;
export const ids = [197];
export const modules = {
  11474: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Sx,
      f: () => jx,
      i: () => Yx,
      k: () => Zx,
      l: () => Px,
      m: () => hx
    });
    Hx(76);
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(759),
      Bx = Hx(3066),
      ox = Hx(1391),
      fx = Hx(4617),
      cx = Hx(11483),
      Tx = Hx(1482);

    function px(xx) {
      return (0, cx.x)(xx, vx.k, cx.f, cx.h, cx.i)
    }

    function hx(xx) {
      const Ex = [];
      for (let Kx = 0; Kx < vx.k; Kx++) {
        var Hx;
        Ex.push(null !== (Hx = xx[Kx]) && void 0 !== Hx ? Hx : null)
      }
      return Ex
    }

    function Px(xx) {
      return xx.findIndex((xx => null !== xx))
    }

    function Zx(xx) {
      let {
        closed: Ex,
        closedDrawing: Hx,
        closedHighlight: Kx,
        pad: vx = !1
      } = xx;
      return rx()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: vx,
        EmoteWheelOverlayClosed: Ex,
        EmoteWheelOverlayClosedDrawing: Ex && Hx,
        EmoteWheelOverlayClosedHighlight: Ex && Kx
      })
    }

    function jx(xx) {
      return xx.flatMap((xx => {
        const Ex = null !== xx ? (0, fx.f)("emote", xx) : null;
        return null !== Ex ? [Ex] : []
      }))
    }

    function Yx(xx, Ex, Hx) {
      const Kx = null !== Ex ? xx[Ex] : null;
      return null !== Kx ? (0, Bx.i)(Kx).displayName : Hx("emotes:pickEmote")
    }

    function Sx(xx) {
      let {
        slots: Ex,
        highlightedSlotIdx: Hx,
        centreLabel: Kx,
        onSelect: hx
      } = xx;
      const {
        t: Px
      } = (0, ox.J)();
      return (0, Tx.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * cx.u + "rem",
          height: 2 * cx.u + "rem"
        },
        children: [(0, Tx.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${cx.m} ${cx.m}`,
          children: [Ex.map(((xx, Ex) => (0, Tx.jsx)("path", {
            d: px(Ex),
            className: rx()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Ex === Hx,
              EmoteWheelWedgeDisabled: null === xx
            }),
            onClick: Ex => {
              Ex.stopPropagation(), null !== xx && (null === hx || void 0 === hx || hx(xx))
            },
            "aria-label": null !== xx ? (0, Bx.i)(xx).displayName : Px("emotes:emptySlot")
          }, Ex))), (0, Tx.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: cx.f,
            cy: cx.f,
            r: cx.i
          }), (0, Tx.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: cx.f,
            cy: cx.f,
            r: cx.h
          }), null !== Hx && (0, Tx.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: px(Hx)
          })]
        }), Ex.map(((xx, Ex) => {
          const Kx = (0, cx.C)(Ex, vx.k),
            Bx = cx.c * Math.cos(Kx),
            ox = cx.c * Math.sin(Kx);
          return (0, Tx.jsx)("div", {
            className: rx()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Ex === Hx,
              EmoteWheelSlotIconDisabled: null === xx
            }),
            style: {
              left: `calc(50% + ${Bx}rem)`,
              top: `calc(50% + ${ox}rem)`,
              backgroundImage: null !== xx ? `url(${(0,fx.f)("emote",xx)})` : void 0
            },
            "aria-hidden": !0
          }, Ex)
        })), (0, Tx.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Kx
        })]
      })
    }
  },
  11469: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Dx,
      d: () => Qx,
      f: () => nx
    });
    var Kx = Hx(76),
      rx = Hx(6404),
      vx = Hx(1326),
      Bx = Hx(1766),
      ox = Hx(30),
      fx = Hx(5884),
      cx = Hx(3066),
      Tx = Hx(759),
      px = Hx(2437),
      hx = Hx(2487),
      Px = Hx(1391),
      Zx = Hx(25),
      jx = Hx(1987),
      Yx = Hx(11474),
      Sx = Hx(11486),
      dx = Hx(11483),
      Gx = Hx(11493),
      ux = Hx(11370),
      ax = Hx(11499),
      Rx = Hx(4278),
      tx = Hx(11508),
      Ax = (Hx(11545), Hx(1482));
    let bx = null;

    function Qx() {
      return null !== bx
    }

    function nx() {
      return "pad" === bx
    }

    function wx() {
      return "inGame" === Zx.d.get("gameState") && !(0, jx.r)()
    }
    const Dx = (0, Kx.memo)((function() {
      const {
        t: xx
      } = (0, Px.J)(), {
        userContext: Ex
      } = (0, vx.c)(), [Hx, Zx] = (0, Kx.useState)(null), [nx, Dx] = (0, Kx.useState)(null), Fx = (0, Kx.useRef)(null), Xx = (0, Kx.useCallback)((xx => {
        Fx.current = xx, Dx(xx)
      }), []), qx = (0, Kx.useRef)(0), gx = (0, Kx.useRef)(null), Vx = (0, Kx.useRef)({
        x: 0,
        y: 0
      }), Ix = (0, Kx.useRef)(null), [lx, yx] = (0, Kx.useState)(0), Ux = (0, Kx.useMemo)((() => {
        const xx = (0, Rx.s)(Ex);
        return (0, Yx.m)(xx)
      }), [Ex, lx, Ex.getOwnedCosmeticPacks(), Ex.dailyDrop]), {
        keptInPlace: kx,
        closedDrawing: Mx,
        closedHighlightSlotIdx: Jx,
        faceKey: ex,
        noteOpen: mx
      } = (0, tx.i)(Ux, Qx);
      (0, hx.d)("cosmeticsUpdated", (xx => {
        xx.some((xx => xx.local && "emote" === xx.nH)) && yx((xx => xx + 1))
      }));
      const Lx = (0, Kx.useRef)(!1),
        Ox = (0, Kx.useCallback)((function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === xx && (0, Gx.f)(), Lx.current = Ex, mx(), Vx.current = {
            x: 0,
            y: 0
          }, Xx(null), Zx(xx)
        }), [Xx, mx]),
        Wx = (0, Kx.useCallback)((() => {
          Zx(null), Xx(null), Vx.current = {
            x: 0,
            y: 0
          }
        }), [Xx]),
        ix = (0, Kx.useCallback)((xx => {
          if (Date.now() < qx.current) return;
          const Ex = (0, cx.i)(xx),
            Hx = !!Ex.holdUntilMove,
            Kx = Hx ? 600 : Math.ceil(1e3 * Ex.animation.animation_length / cx.d) + 200;
          qx.current = Date.now() + Kx, gx.current = xx, px.gameBridge.send("playEmote", xx), px.gameBridge.send("applyTemporaryThirdPerson", Hx ? {} : {
            durationMs: Kx
          })
        }), []);
      (0, Bx.g)("requestToggleEmoteWheel", (() => {
        null === Hx ? wx() && Ox("click") : Wx()
      })), (0, Bx.g)("requestEmoteWheelHoldOpen", (() => {
        null === Hx && wx() && Ox((0, Sx.b)() ? "hold" : "click")
      })), (0, Bx.g)("requestEmoteWheelPadOpen", (xx => {
        null !== Hx || !wx() || (0, ux.b)() || (0, ax.m)() || Ox("pad", xx)
      })), (0, Bx.g)("requestEmoteRepeatLast", (() => {
        if (null !== Hx || !wx() || (0, ux.b)() || (0, ax.m)()) return;
        const xx = gx.current;
        null !== xx && Ux.includes(xx) ? ix(xx) : Ox("pad", !0)
      }));
      const zx = () => {
        const xx = Fx.current,
          Ex = null !== xx ? Ux[xx] : null;
        null !== Ex && "pad" === Hx && Date.now() < qx.current || (Wx(), null !== Ex && ix(Ex))
      };
      (0, Bx.g)("emoteWheelPadAim", (xx => {
        if ("pad" !== Hx) return;
        const Ex = (0, dx.G)(xx, Tx.k, Fx.current);
        Xx(null !== Ex && null !== Ux[Ex] ? Ex : null)
      })), (0, Bx.g)("requestEmoteWheelPadCommit", (xx => {
        "pad" !== Hx || xx && Lx.current || zx()
      })), (0, Bx.g)("appManagerUpdated|activeInputDevice", (xx => {
        null !== Hx && "pad" === Hx !== ("gamepad" === xx) && Wx()
      })), (0, Kx.useLayoutEffect)((() => (bx = Hx, (0, fx.t)("emoteWheel", "pad" === Hx), ox.l.ap(fx.k), () => {
        bx = null, (0, fx.t)("emoteWheel", !1), ox.l.ap(fx.k)
      })), [Hx]), (0, Bx.g)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Hx && zx()
      })), (0, Bx.g)("requestEmoteWheelClose", (() => {
        null !== Hx && Wx()
      })), (0, Bx.g)("appManagerUpdated|gameState", (xx => {
        "inGame" !== xx && Wx()
      }));
      const Nx = () => {
        (0, jx.r)() && Wx()
      };
      (0, Bx.g)("appManagerUpdated|openEverythingMenuName", Nx), (0, Bx.g)("appManagerUpdated|openInGameMenuName", Nx), (0, Bx.g)("pointerLockUpdate", (xx => {
        xx || "hold" !== Hx || Wx()
      })), (0, Kx.useEffect)((() => {
        if (null === Hx) return;
        const xx = xx => {
          "Escape" === xx.key && (xx.stopImmediatePropagation(), xx.preventDefault(), Wx())
        };
        return document.addEventListener("keydown", xx, !0), () => {
          document.removeEventListener("keydown", xx, !0)
        }
      }), [Hx, Wx]), (0, rx.b)(!0, "click" === Hx, "EmoteWheelOverlay"), (0, Kx.useEffect)((() => {
        if ("hold" === Hx) return px.gameBridge.send("holdEmoteWheel", !0), () => {
          px.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Hx]), (0, Kx.useEffect)((() => {
        if ("hold" !== Hx) return;
        const xx = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          Ex = dx.u * xx,
          Kx = dx.q * xx,
          rx = xx => {
            let Hx = Vx.current.x + xx.movementX,
              rx = Vx.current.y + xx.movementY;
            const vx = Math.hypot(Hx, rx);
            if (vx > Ex) {
              const xx = Ex / vx;
              Hx *= xx, rx *= xx
            }
            Vx.current = {
              x: Hx,
              y: rx
            }, Xx(function(xx, Ex, Hx, Kx) {
              if (Math.hypot(xx, Ex) < Hx) return null;
              const rx = (0, dx.y)(xx, Ex, Tx.k);
              return null === Kx[rx] ? null : rx
            }(Hx, rx, Kx, Ux))
          };
        return document.addEventListener("mousemove", rx), () => {
          document.removeEventListener("mousemove", rx)
        }
      }), [Hx, Ux, Xx]);
      const Cx = null === Hx,
        sx = !Cx || kx;
      if ((0, Kx.useLayoutEffect)((() => {
          var xx;
          null === (xx = Ix.current) || void 0 === xx || xx.toggleAttribute("inert", Cx)
        }), [Cx, sx]), !sx) return null;
      const xE = Cx ? Jx : "hold" === Hx || "pad" === Hx ? nx : null,
        EE = (0, Yx.i)(Ux, Cx ? Jx : nx, xx);
      return (0, Ax.jsx)("div", {
        ref: Ix,
        className: (0, Yx.k)({
          closed: Cx,
          closedDrawing: Mx,
          closedHighlight: null !== Jx,
          pad: "pad" === Hx
        }),
        "aria-hidden": !!Cx || void 0,
        onMouseDown: Cx ? void 0 : xx => {
          xx.target === xx.currentTarget && Wx()
        },
        children: (0, Ax.jsx)(Yx.d, {
          slots: Ux,
          highlightedSlotIdx: xE,
          centreLabel: EE,
          onSelect: Cx ? void 0 : xx => {
            Wx(), ix(xx)
          }
        }, ex)
      })
    }))
  },
  11421: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      f: () => vx
    });
    var Kx = Hx(2413);
    const rx = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      vx = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && rx.test(xx.keycode),
      Bx = xx => "Space" === xx ? "_" : Kx.j[xx]
  },
  11486: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    var Kx = Hx(25);

    function rx() {
      return !Kx.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11517: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => px,
      g: () => jx,
      h: () => Zx,
      l: () => Gx,
      m: () => Yx,
      q: () => dx,
      s: () => Sx
    });
    var Kx = Hx(76),
      rx = Hx(4036),
      vx = Hx(30),
      Bx = Hx(25),
      ox = Hx(11524),
      fx = Hx(11511),
      cx = Hx(891),
      Tx = Hx(11540);
    const px = 2e3,
      hx = 2,
      Px = 8;

    function Zx(xx, Ex) {
      let {
        lowPriority: Hx = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Kx = xx.map((xx => {
        const Ex = new Image;
        return Hx && (Ex.fetchPriority = "low"), Ex.src = xx, Ex.decode().catch((() => {}))
      }));
      return new Promise((xx => {
        const Hx = setTimeout((() => {
          xx("timed out")
        }), Ex);
        Promise.all(Kx).then((() => {
          clearTimeout(Hx), xx("decoded")
        }))
      }))
    }

    function jx(xx) {
      let Ex = 0,
        Hx = 0;
      const Kx = () => {
        Ex++, Ex > hx ? xx() : Hx = requestAnimationFrame(Kx)
      };
      return Hx = requestAnimationFrame(Kx), () => {
        cancelAnimationFrame(Hx)
      }
    }

    function Yx(xx) {
      let Ex = () => {};
      const Hx = () => {
        Ex = (0, cx.e)((Ex => {
          Ex.timeRemaining() < Px ? Hx() : xx()
        }))
      };
      return Hx(), () => {
        Ex()
      }
    }

    function Sx(xx, Ex) {
      let Hx = () => {},
        Kx = null;
      const rx = () => {
        Hx = xx((() => {
          const xx = (0, Tx.e)();
          null !== xx ? (Kx = xx, Ex(xx)) : Hx = (0, Tx.o)(rx)
        }))
      };
      return rx(), () => {
        var xx;
        Hx(), null === (xx = Kx) || void 0 === xx || xx()
      }
    }

    function dx(xx, Ex) {
      return Sx((Ex => function(xx, Ex) {
        let Hx, Kx = !1,
          rx = () => {};
        const vx = () => {
          if (Kx) return;
          const Bx = xx.pollMsUntilIdle();
          Bx > 0 ? Hx = setTimeout(vx, Bx) : rx = (0, cx.e)((Hx => {
            Kx || (Hx.timeRemaining() < Px || xx.pollMsUntilIdle() > 0 ? vx() : Ex())
          }))
        };
        return vx(), () => {
          Kx = !0, clearTimeout(Hx), rx()
        }
      }(xx, Ex)), Ex)
    }

    function Gx(xx, Ex) {
      let {
        drawsOnShow: Hx = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cx = (0, rx.j)(),
        [Tx, px] = (0, Kx.useState)((() => cx.shown || !Hx && Bx.d.get("isAppSkipped")));
      return (0, Kx.useEffect)((() => {
        if (Tx) return;
        let Kx, rx = !1,
          hx = () => {},
          Px = performance.now(),
          Zx = () => {},
          Yx = !Hx,
          Sx = null,
          Gx = null,
          ux = () => {};
        const ax = () => {
            var xx;
            ux(), null === (xx = Gx) || void 0 === xx || xx.stop(), Gx = null
          },
          Rx = Ex => {
            rx || (rx = !0, ax(), px(!0), (0, ox.s)(xx, Ex, performance.now() - Px))
          },
          tx = Hx ? () => {} : cx.whenShown((() => {
            Rx("cut short as the in-game UI showed")
          })),
          Ax = vx.l.subscribe("appManagerUpdated|isAppSkipped", (xx => {
            if (xx && Yx) Rx("cut short by a full-screen prompt");
            else if (!xx && null !== Sx) {
              const xx = Sx;
              Sx = null, xx()
            }
          }));
        return Yx && Bx.d.get("isAppSkipped") && Rx("cut short by a full-screen prompt"), rx || Ex({
          over: () => rx,
          afterFrames: xx => {
            hx = jx((() => {
              rx || xx()
            }))
          },
          whenShown: xx => {
            const Ex = () => {
              rx || (Yx = !0, Px = performance.now(), xx())
            };
            Zx = cx.whenShown((() => {
              Bx.d.get("isAppSkipped") ? Sx = Ex : Ex()
            }))
          },
          whenIdle: xx => {
            ux = dx(Gx ??= (0, fx.b)(), (Ex => {
              rx ? Ex() : xx(Ex)
            }))
          },
          after: (xx, Ex) => {
            Kx = setTimeout((() => {
              rx || Ex()
            }), xx)
          },
          finish: Rx
        }), () => {
          rx = !0, clearTimeout(Kx), hx(), ax(), tx(), Zx(), vx.l.unsubscribe(Ax)
        }
      }), []), !Tx
    }
  },
  11540: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx,
      e: () => Tx,
      i: () => hx,
      l: () => fx,
      m: () => ox,
      o: () => px
    });
    const Kx = new Set;
    let rx = 0,
      vx = null;
    const Bx = new Set;

    function ox(xx) {
      const Ex = rx;
      return () => {
        rx === Ex && function(xx) {
          Kx.add(xx)
        }(xx)
      }
    }

    function fx(xx) {
      return Kx.has(xx)
    }

    function cx(xx) {
      return `chat effect ${xx}`
    }

    function Tx() {
      if (null !== vx) return null;
      const xx = Symbol("prewarm look");
      return vx = xx, () => {
        if (vx === xx) {
          vx = null;
          for (const xx of [...Bx]) Bx.delete(xx), xx()
        }
      }
    }

    function px(xx) {
      const Ex = () => {
        xx()
      };
      return Bx.add(Ex), () => {
        Bx.delete(Ex)
      }
    }

    function hx() {
      Kx.clear(), rx++
    }
  },
  11483: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => Tx,
      F: () => hx,
      G: () => Px,
      c: () => vx,
      f: () => ox,
      h: () => cx,
      i: () => fx,
      m: () => Bx,
      q: () => rx,
      u: () => Kx,
      x: () => Zx,
      y: () => px
    });
    const Kx = 14,
      rx = 6,
      vx = (Kx + rx) / 2,
      Bx = 200,
      ox = Bx / 2,
      fx = Bx / 2 - 1,
      cx = rx / Kx * (Bx / 2),
      Tx = (xx, Ex) => -Math.PI / 2 + 2 * xx * Math.PI / Ex,
      px = (xx, Ex, Hx) => {
        const Kx = 2 * Math.PI / Hx;
        return (Math.round((Math.atan2(Ex, xx) + Math.PI / 2) / Kx) % Hx + Hx) % Hx
      },
      hx = .5,
      Px = (xx, Ex, Hx) => Math.hypot(xx.x, xx.y) < hx ? Hx : px(xx.x, xx.y, Ex),
      Zx = (xx, Ex, Hx, Kx, rx) => {
        const vx = Math.PI / Ex,
          Bx = Tx(xx, Ex),
          ox = Bx - vx,
          fx = Bx + vx,
          cx = (xx, Ex) => `${Hx+xx*Math.cos(Ex)} ${Hx+xx*Math.sin(Ex)}`;
        return [`M ${cx(Kx,ox)}`, `L ${cx(rx,ox)}`, `A ${rx} ${rx} 0 0 1 ${cx(rx,fx)}`, `L ${cx(Kx,fx)}`, `A ${Kx} ${Kx} 0 0 0 ${cx(Kx,ox)}`, "Z"].join(" ")
      }
  },
  11508: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => px,
      f: () => Px,
      i: () => Zx
    });
    var Kx = Hx(76),
      rx = Hx(25),
      vx = Hx(11511),
      Bx = Hx(11517),
      ox = Hx(11540),
      fx = Hx(11474),
      cx = Hx(11524),
      Tx = Hx(2888);
    const px = 150,
      hx = 1e3;

    function Px() {
      const xx = (0, Tx.p)("wheelClosedDraw");
      return "zero" === xx || "off" === xx ? xx : "nearZero"
    }

    function Zx(xx, Ex) {
      const [Hx, Tx] = (0, Kx.useState)(!1), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(null), [dx, Gx] = (0, Kx.useState)(0), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(xx);
      ax.current = xx;
      const Rx = (0, Kx.useRef)(Ex);
      Rx.current = Ex;
      const tx = (0, Kx.useCallback)((() => {
        const xx = ux.current;
        null !== xx && (xx(), Gx((xx => xx + 1))), Tx(!0)
      }), []);
      return (0, Kx.useEffect)((() => {
        const xx = Px();
        if ("off" === xx) return void(0, cx.d)();
        const Ex = "nearZero" === xx,
          Hx = (0, vx.b)(),
          Kx = performance.now();
        let Zx, Yx = !1,
          dx = () => {},
          Gx = () => {};
        const tx = () => {
            dx(), Gx(), clearTimeout(Zx)
          },
          Ax = xx => {
            Yx = !0, Hx.stop(), (0, cx.h)(xx, performance.now() - Kx, Ex ? .004 : 0)
          },
          bx = xx => {
            dx = (0, Bx.q)(Hx, (Ex => {
              if (Rx.current() || rx.d.get("isAppSkipped")) return Ex(), void(Zx = setTimeout((() => {
                bx(xx)
              }), hx));
              xx(Ex)
            }))
          },
          Qx = () => {
            bx((xx => {
              if ((0, ox.l)("emote wheel highlight")) return xx(), void Ax("its highlight drawn in the join's waits");
              const Hx = (0, fx.l)(ax.current);
              if (Hx < 0) return xx(), void Ax("with no emote to highlight");
              const Kx = () => {
                ux.current = null, Sx(null), jx(!1)
              };
              ux.current = () => {
                tx(), Kx(), Qx()
              }, jx(Ex), Sx(Hx);
              const rx = (0, ox.m)("emote wheel highlight");
              Gx = (0, Bx.g)((() => {
                Zx = setTimeout((() => {
                  Kx(), Ex && rx(), xx(), Ax("with its highlight")
                }), px)
              }))
            }))
          };
        return bx((xx => {
          Tx(!0), jx(Ex);
          const Hx = (0, ox.m)("emote wheel closed");
          Gx = (0, Bx.g)((() => {
            jx(!1), Ex && Hx(), xx(), (0, ox.l)("emote wheel highlight") ? Ax("its highlight drawn in the join's waits") : (0, Bx.h)((0, fx.f)(ax.current), Bx.d).then((() => {
              Yx || Qx()
            }))
          }))
        })), () => {
          Yx = !0, tx(), Hx.stop(), ux.current = null
        }
      }), []), {
        keptInPlace: Hx,
        closedDrawing: Zx,
        closedHighlightSlotIdx: Yx,
        faceKey: dx,
        noteOpen: tx
      }
    }
  },
  11565: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(76),
      rx = Hx(11451),
      vx = Hx(4028);

    function Bx() {
      const xx = (0, vx.l)("shopInfo"),
        [, Ex] = (0, Kx.useState)((() => (0, rx.e)(xx)));
      return (0, vx.i)("shopInfo", (xx => {
        Ex((0, rx.e)(xx))
      })), !(0, rx.e)(xx)
    }
  },
  11415: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      d: () => Bx,
      g: () => ox,
      h: () => rx
    });
    var Kx = Hx(11421);
    const rx = xx => {
        const Ex = [];
        xx.holdingGun && Ex.push({
          kind: "reload"
        }), xx.touchscreenActionButton && Ex.push({
          kind: "touchButton",
          label: xx.touchscreenActionButton
        });
        for (const vx of null !== (Hx = null === (rx = xx.customButtons) || void 0 === rx ? void 0 : rx.filter(Kx.f)) && void 0 !== Hx ? Hx : []) {
          var Hx, rx;
          Ex.push({
            kind: "customButton",
            id: vx.id,
            icon: vx.icon,
            description: vx.description
          })
        }
        return Ex
      },
      vx = xx => xx.length >= 2,
      Bx = xx => "specialAction" !== xx.kind,
      ox = (xx, Ex) => {
        if (null === xx || null === Ex) return xx === Ex;
        if (xx.kind !== Ex.kind) return !1;
        switch (xx.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return xx.action === Ex.action;
          case "customButton":
            return xx.id === Ex.id && xx.icon === Ex.icon;
          case "touchButton":
            return xx.label === Ex.label
        }
      }
  },
  11406: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      g: () => Px,
      j: () => px,
      n: () => Zx
    });
    var Kx = Hx(76),
      rx = Hx(30),
      vx = Hx(1766),
      Bx = Hx(11415),
      ox = Hx(11428);
    let fx = null;
    const cx = () => fx,
      Tx = xx => {
        (0, Bx.g)(fx, xx) || (fx = xx, rx.l.ap(ox.e, fx))
      },
      px = () => {
        const [xx, Ex] = (0, Kx.useState)(cx);
        return (0, vx.g)(ox.e, Ex), xx
      };
    let hx = !1;
    const Px = xx => {
        xx !== hx && (hx = xx, rx.l.ap(ox.f, xx))
      },
      Zx = () => {
        const [xx, Ex] = (0, Kx.useState)(hx);
        return (0, vx.g)(ox.f, Ex), xx
      }
  },
  11428: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      e: () => Kx,
      f: () => rx,
      h: () => ox,
      i: () => fx,
      k: () => cx,
      l: () => Bx
    });
    const Kx = "controllerActionHintChanged",
      rx = "controllerActionWheelHintChanged",
      vx = "controllerOpenChat",
      Bx = "controllerSneakToggledChanged",
      ox = "controllerAttackLatchedChanged",
      fx = "controllerDropStackHoldChanged",
      cx = "controllerPickBlockHintChanged"
  },
  11349: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      h: () => vx,
      i: () => fx,
      j: () => ox
    });
    var Kx = Hx(1766),
      rx = Hx(1729);
    const vx = "controllerInventoryCursorChanged",
      Bx = {
        showing: !1,
        kind: null,
        holding: !1,
        slotHasItem: !1,
        pressHints: null,
        hasCategories: !1,
        hasList: !1,
        openButtonCloses: !1,
        steppingSlots: !1,
        quickMoveToHotbar: !1,
        dropStackHold: null,
        hotbarPicking: !1
      },
      ox = () => {
        var xx, Ex;
        return (0, Kx.j)(vx, null !== (xx = null === (Ex = (0, rx.g)()) || void 0 === Ex ? void 0 : Ex.getInventoryCursorState()) && void 0 !== xx ? xx : Bx)
      },
      fx = () => {
        var xx, Ex;
        return null !== (xx = null === (Ex = (0, rx.g)()) || void 0 === Ex ? void 0 : Ex.isPadSteppingSlots()) && void 0 !== xx && xx
      }
  },
  11342: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      g: () => ox,
      j: () => fx,
      k: () => Bx,
      o: () => vx,
      r: () => Tx,
      u: () => px
    });
    let Kx = null;
    const rx = new Set,
      vx = xx => (Kx = xx, () => {
        if (Kx === xx) {
          Kx = null;
          for (const xx of rx) xx()
        }
      }),
      Bx = xx => (rx.add(xx), () => {
        rx.delete(xx)
      }),
      ox = () => Kx,
      fx = () => null !== Kx;
    let cx = null;
    const Tx = xx => {
        cx = xx
      },
      px = () => {
        const xx = cx;
        return cx = null, xx
      },
      hx = (xx, Ex) => {
        var Hx, Kx;
        return null !== (Hx = null !== (Kx = xx.find((xx => xx.element === Ex))) && void 0 !== Kx ? Kx : xx.find((xx => xx.element.contains(Ex)))) && void 0 !== Hx ? Hx : null
      }
  },
  11352: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      d: () => Bx
    });
    var Kx = Hx(76);
    const rx = new WeakMap,
      vx = xx => {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = rx.get(xx)) || void 0 === Hx ? void 0 : Hx.current) && void 0 !== Ex ? Ex : null
      },
      Bx = (xx, Ex) => {
        const Hx = (0, Kx.useRef)(Ex);
        Hx.current = Ex;
        const vx = (0, Kx.useRef)(null);
        (0, Kx.useEffect)((() => {
          const Ex = xx.current,
            Kx = vx.current;
          Ex !== Kx && (Kx && rx.get(Kx) === Hx && rx.delete(Kx), vx.current = Ex, Ex && rx.set(Ex, Hx))
        })), (0, Kx.useEffect)((() => () => {
          const xx = vx.current;
          xx && rx.get(xx) === Hx && rx.delete(xx), vx.current = null
        }), [])
      }
  },
  11554: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      g: () => fx,
      i: () => ox
    });
    Hx(30);
    var Kx = Hx(2433),
      rx = Hx(1729),
      vx = Hx(1722);
    const Bx = xx => {
        var Ex, Hx;
        return (0, vx.k)() && null !== (Ex = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.getGlyphForNoaAction(xx)) && void 0 !== Ex ? Ex : null
      },
      ox = "controllerGlyph:",
      fx = xx => xx.startsWith(ox);
    vx.d, Kx.g, Kx.d
  },
  10838: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      f: () => fx,
      h: () => vx
    });
    const Kx = (xx, Ex) => {
        var Hx, Kx;
        return null !== (Hx = xx && (null === (Kx = Object.getOwnPropertyDescriptor(xx, Ex)) || void 0 === Kx ? void 0 : Kx.get)) && void 0 !== Hx ? Hx : null
      },
      rx = xx => {
        const Ex = xx.vendorName;
        return "string" === typeof Ex ? Ex : void 0
      },
      vx = xx => {
        const Ex = xx;
        return {
          index: Ex.index,
          id: Ex.id,
          connected: Ex.connected,
          mapping: Ex.mapping,
          buttons: Array.from(Ex.buttons, (xx => ({
            pressed: xx.pressed,
            value: xx.value
          }))),
          axes: Array.from(Ex.axes),
          vendorName: rx(xx)
        }
      },
      Bx = ((xx, Ex) => {
        const Hx = Kx(xx, "index"),
          vx = Kx(xx, "id"),
          Bx = Kx(xx, "connected"),
          ox = Kx(xx, "mapping"),
          fx = Kx(xx, "buttons"),
          cx = Kx(xx, "axes"),
          Tx = Kx(Ex, "pressed"),
          px = Kx(Ex, "value");
        return Hx && vx && Bx && ox && fx && cx && Tx && px ? xx => {
          const Ex = fx.call(xx),
            Kx = cx.call(xx),
            hx = {
              index: Number(Hx.call(xx)),
              id: String(vx.call(xx)),
              connected: !0 === Bx.call(xx),
              mapping: String(ox.call(xx)),
              buttons: [],
              axes: [],
              vendorName: rx(xx)
            };
          for (let Hx = 0; Hx < Ex.length; Hx++) hx.buttons.push({
            pressed: !0 === Tx.call(Ex[Hx]),
            value: Number(px.call(Ex[Hx]))
          });
          for (let Hx = 0; Hx < Kx.length; Hx++) hx.axes.push(Number(Kx[Hx]));
          return hx
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      ox = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      fx = () => ox ? ox.call(navigator) : []
  },
  10844: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    const Kx = xx => ({
        pressed: xx,
        value: xx ? 1 : 0
      }),
      rx = xx => {
        const Ex = Ex => {
            var Hx;
            return null !== (Hx = xx.buttons[Ex]) && void 0 !== Hx ? Hx : Kx(!1)
          },
          Hx = Ex => {
            var Hx;
            return null !== (Hx = xx.axes[Ex]) && void 0 !== Hx ? Hx : 0
          },
          rx = xx.axes.length > 9,
          vx = rx ? (xx => {
            const Ex = 0 !== xx;
            return {
              up: Ex && (xx >= -1 && xx < -.7 || xx >= .95 && xx <= 1),
              right: Ex && xx >= -.75 && xx < -.1,
              down: Ex && xx >= -.2 && xx < .45,
              left: Ex && xx >= .4 && xx <= 1
            }
          })(Hx(9)) : {
            up: Hx(5) < -.5,
            down: Hx(5) > .5,
            left: Hx(4) < -.5,
            right: Hx(4) > .5
          };
        return {
          ...xx,
          mapping: "standard",
          buttons: [Ex(1), Ex(2), Ex(0), Ex(3), Ex(4), Ex(5), Ex(6), Ex(7), Ex(8), Ex(9), Ex(10), Ex(11), Kx(vx.up), Kx(vx.down), Kx(vx.left), Kx(vx.right), Ex(12)],
          axes: [Hx(0), Hx(1), Hx(2), Hx(rx ? 5 : 3)]
        }
      }
  },
  11376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx
    });
    let Kx = null;
    const rx = function(xx) {
        const Ex = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Kx = Ex, () => {
          Kx === Ex && (Kx = null)
        }
      },
      vx = () => {
        var xx;
        return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
      }
  },
  11499: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      d: () => Bx,
      f: () => vx,
      h: () => Kx,
      j: () => ox,
      m: () => cx,
      o: () => Tx
    });
    const Kx = "controllerActionWheelOpen",
      rx = "controllerActionWheelAim",
      vx = "controllerActionWheelCommit",
      Bx = "controllerActionWheelClose",
      ox = "controllerActionWheelPick";
    let fx = !1;
    const cx = () => fx,
      Tx = xx => {
        fx = xx
      }
  },
  11493: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      f: () => rx
    });
    let Kx = 0;
    const rx = () => {
        Kx++
      },
      vx = () => Kx
  },
  11370: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      d: () => rx,
      g: () => Bx,
      i: () => vx,
      k: () => Kx,
      n: () => cx
    });
    const Kx = "controllerQuickChatWheelOpen",
      rx = "controllerQuickChatWheelAim",
      vx = "controllerQuickChatWheelCommit",
      Bx = "controllerQuickChatWheelClose";
    let ox = !1;
    const fx = () => ox,
      cx = xx => {
        ox = xx
      }
  },
  11524: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      h: () => hx,
      l: () => Px,
      o: () => Zx,
      s: () => px,
      u: () => Tx
    });
    var Kx = Hx(30),
      rx = Hx(11533),
      vx = Hx(2888);
    const Bx = 40;
    let ox = !1,
      fx = 0;

    function cx() {
      let xx = 0;
      return Ex => {
        xx >= Bx || (xx++, (0, vx.m)("frame", `${Ex} at ${(0,rx.c)(performance.now())} ms${xx===Bx?" (last of these lines)":""}`))
      }
    }

    function Tx() {
      if (fx = 0, ox) return;
      ox = !0;
      const xx = cx();
      Kx.l.subscribe("cameraZoomSet", (Ex => {
        0 === fx && Ex > 0 ? xx(`zoom left first person (to ${Ex.toFixed(1)})`) : fx > 0 && 0 === Ex && xx("zoom back to first person"), fx = Ex
      }));
      const Ex = cx(),
        Hx = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [rx, vx] of Object.entries(Hx)) Kx.l.subscribe(rx, (() => {
        Ex(`emote wheel asked for (${vx})`)
      }))
    }

    function px(xx, Ex, Hx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `${xx} prewarm ${Ex} after ${Math.round(Hx)} ms, at ${(0,rx.c)(performance.now())} ms`)
    }

    function hx(xx, Ex, Hx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `emote wheel drawn closed (opacity ${Hx}) ${xx} after ${Math.round(Ex)} ms, at ${(0,rx.c)(performance.now())} ms`)
    }

    function Px(xx, Ex, Hx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `join wait prewarm ${xx} ${Ex} after ${Math.round(Hx)} ms, at ${(0,rx.c)(performance.now())} ms`)
    }

    function Zx(xx) {
      (0, vx.q)("frame") && (0, vx.m)("frame", `join wait prewarm off (${xx}), at ${(0,rx.c)(performance.now())} ms`)
    }

    function jx() {
      (0, vx.q)("frame") && (0, vx.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,rx.c)(performance.now())} ms`)
    }
  },
  11511: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx
    });
    var Kx = Hx(1513),
      rx = Hx(2192),
      vx = Hx(10838),
      Bx = Hx(1740),
      ox = Hx(10844);
    const fx = 2e3,
      cx = 300,
      Tx = .25,
      px = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function hx() {
      let xx = performance.now();
      const Ex = new Set,
        Hx = new Set,
        hx = Kx => {
          xx = performance.now(), Kx instanceof KeyboardEvent ? "keyup" === Kx.type ? ("Meta" === Kx.key && Ex.clear(), Ex.delete(Kx.code)) : Kx.metaKey || Ex.add(Kx.code) : "pointerdown" === Kx.type ? Hx.add(Kx.pointerId) : "pointerup" !== Kx.type && "pointercancel" !== Kx.type || Hx.delete(Kx.pointerId)
        },
        Px = () => {
          Ex.clear(), Hx.clear()
        };
      for (const Kx of px) window.addEventListener(Kx, hx, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", Px), {
        pollMsUntilIdle: () => {
          const px = performance.now();
          return (Ex.size > 0 || Hx.size > 0 || "visible" !== document.visibilityState || (0, rx.d)(document.activeElement) || function() {
            let xx = [];
            try {
              xx = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const Ex of xx) {
              if (!Ex) continue;
              const xx = (0, vx.h)(Ex),
                Hx = (0, Bx.d)(xx) ? (0, ox.d)(xx) : xx,
                Kx = "standard" === Hx.mapping ? Hx.axes.slice(0, 4) : [];
              if (Hx.buttons.some((xx => xx.pressed)) || Kx.some((xx => Math.abs(xx) > Tx))) return !0
            }
            return !1
          }()) && (xx = px), Math.max(0, xx + ((0, Kx.e)() ? cx : fx) - px)
        },
        stop: () => {
          for (const xx of px) window.removeEventListener(xx, hx, {
            capture: !0
          });
          window.removeEventListener("blur", Px)
        }
      }
    }
  },
  11451: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(11457),
      rx = Hx(735),
      vx = Hx(799);

    function Bx(xx) {
      var Ex, Hx;
      if ((0, rx.F)(xx)) return !0;
      const Bx = null !== (Ex = null === (Hx = vx.siteUsedData[vx.siteUsed]) || void 0 === Hx ? void 0 : Hx.adConfig.showRewardedAds) && void 0 !== Ex && Ex;
      for (const rx in xx) {
        const Ex = xx[rx];
        if (null !== Ex && void 0 !== Ex && Ex.items)
          for (const xx in Ex.items)
            if ((0, Kx.m)(Ex.items[xx], Bx)) return !1
      }
      return !0
    }
  },
  11545: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);