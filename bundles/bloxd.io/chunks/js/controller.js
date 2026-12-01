export const id = 34;
export const ids = [34];
export const modules = {
  10265: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Qx,
      f: () => dx,
      i: () => Gx
    });
    var rx = Ox(64),
      Kx = Ox(5646),
      hx = Ox(1289),
      cx = Ox(1770),
      Jx = Ox(21),
      tx = Ox(4957),
      Sx = Ox(3319),
      Dx = Ox(1419),
      ox = Ox(3807),
      ix = Ox(2318),
      Xx = Ox(2355),
      Ix = Ox(1360),
      jx = Ox(17),
      Nx = Ox(1975),
      Ax = Ox(1271),
      fx = Ox.n(Ax),
      Tx = Ox(10274),
      ax = Ox(10281),
      Px = Ox(10286),
      zx = Ox(10180),
      Wx = Ox(10291),
      Yx = Ox(4594),
      Fx = (Ox(10300), Ox(1484));
    let ux = null;

    function dx() {
      return null !== ux
    }

    function Gx() {
      return "pad" === ux
    }

    function bx() {
      return "inGame" === jx.b.get("gameState") && !(0, Nx.j)()
    }

    function Mx(xx) {
      return (0, ax.u)(xx, Dx.n, ax.e, ax.h, ax.k)
    }
    const Qx = (0, rx.memo)((function() {
      const {
        t: xx
      } = (0, Ix.D)(), {
        userContext: Hx
      } = (0, hx.b)(), [Ox, jx] = (0, rx.useState)(null), [Ax, dx] = (0, rx.useState)(null), Gx = (0, rx.useRef)(null), Qx = (0, rx.useCallback)((xx => {
        Gx.current = xx, dx(xx)
      }), []), mx = (0, rx.useRef)(0), sx = (0, rx.useRef)(null), nx = (0, rx.useRef)({
        x: 0,
        y: 0
      }), [lx, ex] = (0, rx.useState)(0), px = (0, rx.useMemo)((() => function(xx) {
        const Hx = [];
        for (let rx = 0; rx < Dx.n; rx++) {
          var Ox;
          Hx.push(null !== (Ox = xx[rx]) && void 0 !== Ox ? Ox : null)
        }
        return Hx
      }((0, ox.h)(Hx.getPlayerCosmetics().emote))), [Hx, lx]);
      (0, Xx.d)("cosmeticsUpdated", (xx => {
        xx.some((xx => xx.local && "emote" === xx.sH)) && ex((xx => xx + 1))
      }));
      const Ex = (0, rx.useRef)(!1),
        Rx = (0, rx.useCallback)((function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === xx && (0, Px.h)(), Ex.current = Hx, nx.current = {
            x: 0,
            y: 0
          }, Qx(null), jx(xx)
        }), [Qx]),
        Ux = (0, rx.useCallback)((() => {
          jx(null), Qx(null), nx.current = {
            x: 0,
            y: 0
          }
        }), [Qx]),
        qx = (0, rx.useCallback)((xx => {
          if (Date.now() < mx.current) return;
          const Hx = (0, Sx.m)(xx),
            Ox = !!Hx.holdUntilMove,
            rx = Ox ? 600 : Math.ceil(1e3 * Hx.animation.animation_length / Sx.e) + 200;
          mx.current = Date.now() + rx, sx.current = xx, ix.gameBridge.send("playEmote", xx), ix.gameBridge.send("applyTemporaryThirdPerson", Ox ? {} : {
            durationMs: rx
          })
        }), []);
      (0, cx.e)("requestToggleEmoteWheel", (() => {
        null === Ox ? bx() && Rx("click") : Ux()
      })), (0, cx.e)("requestEmoteWheelHoldOpen", (() => {
        null === Ox && bx() && Rx((0, Tx.c)() ? "hold" : "click")
      })), (0, cx.e)("requestEmoteWheelPadOpen", (xx => {
        null !== Ox || !bx() || (0, zx.e)() || (0, Wx.o)() || Rx("pad", xx)
      })), (0, cx.e)("requestEmoteRepeatLast", (() => {
        if (null !== Ox || !bx() || (0, zx.e)() || (0, Wx.o)()) return;
        const xx = sx.current;
        null !== xx && px.includes(xx) ? qx(xx) : Rx("pad", !0)
      }));
      const Lx = () => {
        const xx = Gx.current,
          Hx = null !== xx ? px[xx] : null;
        null !== Hx && "pad" === Ox && Date.now() < mx.current || (Ux(), null !== Hx && qx(Hx))
      };
      (0, cx.e)("emoteWheelPadAim", (xx => {
        if ("pad" !== Ox) return;
        const Hx = (0, ax.H)(xx, Dx.n, Gx.current);
        Qx(null !== Hx && null !== px[Hx] ? Hx : null)
      })), (0, cx.e)("requestEmoteWheelPadCommit", (xx => {
        "pad" !== Ox || xx && Ex.current || Lx()
      })), (0, cx.e)("appManagerUpdated|activeInputDevice", (xx => {
        null !== Ox && "pad" === Ox !== ("gamepad" === xx) && Ux()
      })), (0, rx.useLayoutEffect)((() => (ux = Ox, (0, tx.t)("emoteWheel", "pad" === Ox), Jx.j.ao(tx.j), () => {
        ux = null, (0, tx.t)("emoteWheel", !1), Jx.j.ao(tx.j)
      })), [Ox]), (0, cx.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Ox && Lx()
      })), (0, cx.e)("requestEmoteWheelClose", (() => {
        null !== Ox && Ux()
      })), (0, cx.e)("appManagerUpdated|gameState", (xx => {
        "inGame" !== xx && Ux()
      }));
      const Vx = () => {
        (0, Nx.j)() && Ux()
      };
      if ((0, cx.e)("appManagerUpdated|openEverythingMenuName", Vx), (0, cx.e)("appManagerUpdated|openInGameMenuName", Vx), (0, cx.e)("pointerLockUpdate", (xx => {
          xx || "hold" !== Ox || Ux()
        })), (0, rx.useEffect)((() => {
          if (null === Ox) return;
          const xx = xx => {
            "Escape" === xx.key && (xx.stopImmediatePropagation(), xx.preventDefault(), Ux())
          };
          return document.addEventListener("keydown", xx, !0), () => {
            document.removeEventListener("keydown", xx, !0)
          }
        }), [Ox, Ux]), (0, Kx.b)(!0, "click" === Ox, "EmoteWheelOverlay"), (0, rx.useEffect)((() => {
          if ("hold" === Ox) return ix.gameBridge.send("holdEmoteWheel", !0), () => {
            ix.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [Ox]), (0, rx.useEffect)((() => {
          if ("hold" !== Ox) return;
          const xx = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Hx = ax.q * xx,
            rx = ax.p * xx,
            Kx = xx => {
              let Ox = nx.current.x + xx.movementX,
                Kx = nx.current.y + xx.movementY;
              const hx = Math.hypot(Ox, Kx);
              if (hx > Hx) {
                const xx = Hx / hx;
                Ox *= xx, Kx *= xx
              }
              nx.current = {
                x: Ox,
                y: Kx
              }, Qx(function(xx, Hx, Ox, rx) {
                if (Math.hypot(xx, Hx) < Ox) return null;
                const Kx = (0, ax.y)(xx, Hx, Dx.n);
                return null === rx[Kx] ? null : Kx
              }(Ox, Kx, rx, px))
            };
          return document.addEventListener("mousemove", Kx), () => {
            document.removeEventListener("mousemove", Kx)
          }
        }), [Ox, px, Qx]), null === Ox) return null;
      const wx = "hold" === Ox || "pad" === Ox,
        Bx = null !== Ax ? px[Ax] : null,
        Zx = null !== Bx ? (0, Sx.m)(Bx).displayName : xx("emotes:pickEmote");
      return (0, Fx.jsx)("div", {
        className: fx()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === Ox
        }),
        onMouseDown: xx => {
          xx.target === xx.currentTarget && Ux()
        },
        children: (0, Fx.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * ax.q + "rem",
            height: 2 * ax.q + "rem"
          },
          children: [(0, Fx.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${ax.m} ${ax.m}`,
            children: [px.map(((Hx, Ox) => {
              const rx = null !== Hx,
                Kx = wx && Ox === Ax;
              return (0, Fx.jsx)("path", {
                d: Mx(Ox),
                className: fx()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: Kx,
                  EmoteWheelWedgeDisabled: !rx
                }),
                onClick: xx => {
                  xx.stopPropagation(), null !== Hx && (xx => {
                    Ux(), qx(xx)
                  })(Hx)
                },
                "aria-label": null !== Hx ? (0, Sx.m)(Hx).displayName : xx("emotes:emptySlot")
              }, Ox)
            })), (0, Fx.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: ax.e,
              cy: ax.e,
              r: ax.k
            }), (0, Fx.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: ax.e,
              cy: ax.e,
              r: ax.h
            }), wx && null !== Ax && (0, Fx.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: Mx(Ax)
            })]
          }), px.map(((xx, Hx) => {
            const Ox = null !== xx,
              rx = wx && Hx === Ax,
              Kx = (0, ax.A)(Hx, Dx.n),
              hx = ax.b * Math.cos(Kx),
              cx = ax.b * Math.sin(Kx);
            return (0, Fx.jsx)("div", {
              className: fx()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: rx,
                EmoteWheelSlotIconDisabled: !Ox
              }),
              style: {
                left: `calc(50% + ${hx}rem)`,
                top: `calc(50% + ${cx}rem)`,
                backgroundImage: Ox ? `url(${(0,Yx.h)("emote",xx)})` : void 0
              },
              "aria-hidden": !0
            }, Hx)
          })), (0, Fx.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: Zx
          })]
        })
      })
    }))
  },
  6192: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Ix,
      f: () => ax,
      j: () => jx,
      n: () => Tx
    });
    var rx = Ox(64),
      Kx = Ox(6198),
      hx = Ox(5416),
      cx = Ox(1672),
      Jx = Ox(4492),
      tx = Ox(1271),
      Sx = Ox.n(tx),
      Dx = Ox(1662),
      ox = Ox(2082),
      ix = Ox(6223),
      Xx = Ox(1484);

    function Ix(xx) {
      let {
        label: Hx,
        onClick: Ox,
        checked: rx,
        circleInfoText: Kx,
        className: Jx,
        disabled: tx,
        note: Dx
      } = xx;
      return (0, Xx.jsxs)("div", {
        "aria-disabled": tx || void 0,
        "data-pad-focusable": !0,
        className: Sx()("SettingBox CheckboxContainer", {
          [Jx]: Jx,
          SettingBoxDisabled: tx
        }),
        onClick: () => {
          tx || Ox(!rx)
        },
        children: [(0, Xx.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, Xx.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, Xx.jsx)(hx.c, {
              className: "SettingsCheckbox",
              checked: rx,
              disabled: tx,
              onChange: () => {}
            })
          }), (0, Xx.jsxs)("div", {
            className: "CheckboxText",
            children: [Hx, Kx && (0, Xx.jsx)("span", {
              onClick: xx => xx.stopPropagation(),
              children: (0, Xx.jsx)(cx.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Kx
              })
            })]
          })]
        }), Dx && (0, Xx.jsx)("div", {
          className: "SettingNote",
          children: Dx
        })]
      })
    }

    function jx(xx) {
      let {
        name: Hx,
        onChange: Ox,
        min: Kx,
        max: hx,
        step: Jx,
        initValue: tx,
        circleInfoText: Dx,
        format: ox,
        className: ix,
        padStep: Ix,
        disabled: jx = !1,
        selectableMax: Nx,
        cappedNote: Ax,
        note: Tx,
        onChangeComplete: ax,
        labelAction: Px
      } = xx;
      const [zx, Wx] = (0, rx.useState)(tx), Yx = (0, rx.useRef)(tx);
      (0, rx.useEffect)((() => {
        Yx.current = tx, Wx(tx)
      }), [tx]);
      const Fx = void 0 !== Nx && Nx < hx,
        ux = Fx ? {
          "--slider-selectable": (Nx - Kx) / (hx - Kx)
        } : void 0,
        dx = Fx && Ax ? Ax : Tx,
        Gx = (0, Xx.jsxs)("div", {
          className: "SliderText",
          children: [`${Hx}: ${ox?ox(zx):zx}`, Dx && (0, Xx.jsx)(cx.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Dx
          })]
        });
      return (0, Xx.jsxs)("div", {
        className: Sx()("SettingBox SettingsSliderDiv", {
          [ix]: ix,
          SettingBoxDisabled: jx,
          SliderCapped: Fx
        }),
        style: ux,
        children: [void 0 === Px && Gx, void 0 !== Px && (0, Xx.jsxs)("div", {
          className: "SliderHeader",
          children: [Gx, Px]
        }), (0, Xx.jsx)("div", {
          className: "SliderDiv",
          children: (0, Xx.jsx)(fx, {
            value: zx,
            min: Kx,
            max: hx,
            step: Jx,
            onChange: xx => {
              if (Fx && xx >= Nx && zx === Nx) return;
              const Hx = Fx ? Math.min(xx, Nx) : xx;
              Yx.current = Hx, Wx(Hx), Ox(Hx)
            },
            onChangeComplete: ax && (() => {
              ax(Yx.current)
            }),
            format: ox,
            padStep: Ix,
            disabled: jx
          })
        }), dx && (0, Xx.jsx)("div", {
          className: "SettingNote",
          children: dx
        })]
      })
    }
    const Nx = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ax(xx) {
      var Hx;
      return (null !== (Hx = String(xx).split(".")[1]) && void 0 !== Hx ? Hx : "").length
    }

    function fx(xx) {
      let {
        value: Hx,
        min: Ox,
        max: hx,
        step: cx,
        onChange: Jx,
        orientation: tx,
        reverse: Sx,
        setIsChanging: Dx,
        tooltip: ox,
        labels: Ix,
        handleLabel: jx,
        format: fx,
        onChangeStart: Tx,
        onChangeComplete: ax,
        padStep: Px,
        disabled: zx = !1
      } = xx;
      const Wx = (0, rx.useRef)(null),
        Yx = (0, rx.useRef)(null);
      (0, rx.useLayoutEffect)((() => {
        var xx, Hx, Ox;
        const rx = null !== (xx = null === (Hx = Wx.current) || void 0 === Hx ? void 0 : Hx.querySelector(".rangeslider")) && void 0 !== xx ? xx : null;
        null === rx || void 0 === rx || rx.setAttribute("data-pad-slider", ""), null === rx || void 0 === rx || rx.setAttribute("data-pad-focusable", ""), null === rx || void 0 === rx || null === (Ox = rx.querySelector(".rangeslider__handle")) || void 0 === Ox || Ox.setAttribute("data-pad-slider-handle", ""), Yx.current = rx
      }), []), (0, rx.useLayoutEffect)((() => {
        var xx, Hx;
        zx ? null === (xx = Yx.current) || void 0 === xx || xx.setAttribute("aria-disabled", "true") : null === (Hx = Yx.current) || void 0 === Hx || Hx.removeAttribute("aria-disabled")
      }), [zx]);
      const Fx = Math.max(Ax(cx), Ax(Ox)),
        ux = xx => {
          if (xx >= hx) return hx;
          if (xx <= Ox) return Ox;
          const Hx = Number((Math.round((xx - Ox) / cx) * cx + Ox).toFixed(Fx));
          return Math.min(hx, Math.max(Ox, Hx))
        },
        dx = (0, rx.useRef)(ax);
      dx.current = ax, (0, rx.useEffect)((() => {
        const xx = Wx.current;
        if (!xx) return;
        const Hx = xx => {
          var Hx;
          Nx.has(xx.key) && (null === (Hx = dx.current) || void 0 === Hx || Hx.call(dx))
        };
        return xx.addEventListener("keyup", Hx), () => {
          xx.removeEventListener("keyup", Hx)
        }
      }), []);
      const Gx = (0, rx.useRef)(null),
        bx = (0, rx.useRef)((() => {}));
      bx.current = () => {
        null === Dx || void 0 === Dx || Dx(!1), null === ax || void 0 === ax || ax()
      }, (0, rx.useLayoutEffect)((() => {
        const xx = Gx.current,
          Hx = Wx.current;
        let Ox = !1;
        const rx = () => {
            xx.state.active && xx.handleEnd()
          },
          Kx = xx => {
            Ox = Array.from(xx.touches).some((xx => xx.target instanceof Node && Hx.contains(xx.target))), "touchcancel" !== xx.type || Ox || rx()
          },
          hx = () => {
            Ox || document.hasFocus() || rx()
          },
          cx = xx => {
            Ox || xx.buttons !== 1 << [0, 2, 1][xx.button] || rx()
          };
        return Hx.addEventListener("touchstart", Kx, !0), Hx.addEventListener("touchend", Kx, !0), Hx.addEventListener("touchcancel", Kx, !0), window.addEventListener("blur", hx), document.addEventListener("mousedown", cx, !0), () => {
          Hx.removeEventListener("touchstart", Kx, !0), Hx.removeEventListener("touchend", Kx, !0), Hx.removeEventListener("touchcancel", Kx, !0), window.removeEventListener("blur", hx), document.removeEventListener("mousedown", cx, !0), document.removeEventListener("mousemove", xx.handleDrag), document.removeEventListener("mouseup", xx.handleEnd), xx.state.active && bx.current()
        }
      }), []);
      const Mx = (0, rx.useRef)(!1);
      return (0, ix.i)(Yx, {
        adjust: xx => {
          if (zx) return;
          const rx = null !== Px && void 0 !== Px ? Px : Math.max(cx, Math.round((hx - Ox) / 20 / cx) * cx),
            Kx = ux(Hx + xx * rx * (Sx ? -1 : 1));
          Kx !== Hx && (null === Tx || void 0 === Tx || Tx(), Jx(Kx), null === ax || void 0 === ax || ax())
        },
        setFraction: xx => {
          if (zx) return;
          const rx = ux(Ox + (Sx ? 1 - xx : xx) * (hx - Ox));
          rx !== Hx && (Mx.current || (Mx.current = !0, null === Tx || void 0 === Tx || Tx()), Jx(rx))
        },
        endDrag: () => {
          Mx.current && (Mx.current = !1, null === ax || void 0 === ax || ax())
        }
      }), (0, Xx.jsx)("div", {
        ref: Wx,
        style: {
          display: "contents"
        },
        children: (0, Xx.jsx)(Kx.d, {
          ref: Gx,
          value: Hx,
          min: Ox,
          max: hx,
          step: cx,
          onChange: (xx, Hx) => {
            if ("keydown" !== Hx.type) {
              if ("mousemove" === Hx.type && 0 === Hx.buttons) return void Gx.current.handleEnd();
              if (Gx.current.state.limit <= 0) return
            }
            Jx(ux(xx))
          },
          orientation: tx,
          reverse: Sx,
          tooltip: ox,
          labels: Ix,
          handleLabel: jx,
          format: fx,
          onChangeStart: () => {
            null === Tx || void 0 === Tx || Tx(), null === Dx || void 0 === Dx || Dx(!0)
          },
          onChangeComplete: () => {
            bx.current()
          }
        })
      })
    }
    async function Tx() {
      const xx = Dx.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await xx.getResult() && (0, ox.reloadBloxd)()
    }

    function ax(xx) {
      let {
        label: Hx,
        options: Ox,
        value: rx,
        onChange: Kx,
        circleInfoText: hx
      } = xx;
      return (0, Xx.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, Xx.jsxs)("div", {
          className: "SliderText",
          children: [Hx, hx && (0, Xx.jsx)(cx.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: hx
          })]
        }), (0, Xx.jsx)(Jx.b, {
          ariaLabel: Hx,
          options: Ox,
          value: rx,
          onChange: Kx
        })]
      })
    }
  },
  10215: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      c: () => hx
    });
    var rx = Ox(2389);
    const Kx = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      hx = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && Kx.test(xx.keycode),
      cx = xx => "Space" === xx ? "_" : rx.g[xx]
  },
  10274: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(17);

    function Kx() {
      return !rx.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10281: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Dx,
      E: () => ix,
      H: () => Xx,
      b: () => hx,
      e: () => Jx,
      h: () => Sx,
      k: () => tx,
      m: () => cx,
      p: () => Kx,
      q: () => rx,
      u: () => Ix,
      y: () => ox
    });
    const rx = 14,
      Kx = 6,
      hx = (rx + Kx) / 2,
      cx = 200,
      Jx = cx / 2,
      tx = cx / 2 - 1,
      Sx = Kx / rx * (cx / 2),
      Dx = (xx, Hx) => -Math.PI / 2 + 2 * xx * Math.PI / Hx,
      ox = (xx, Hx, Ox) => {
        const rx = 2 * Math.PI / Ox;
        return (Math.round((Math.atan2(Hx, xx) + Math.PI / 2) / rx) % Ox + Ox) % Ox
      },
      ix = .5,
      Xx = (xx, Hx, Ox) => Math.hypot(xx.x, xx.y) < ix ? Ox : ox(xx.x, xx.y, Hx),
      Ix = (xx, Hx, Ox, rx, Kx) => {
        const hx = Math.PI / Hx,
          cx = Dx(xx, Hx),
          Jx = cx - hx,
          tx = cx + hx,
          Sx = (xx, Hx) => `${Ox+xx*Math.cos(Hx)} ${Ox+xx*Math.sin(Hx)}`;
        return [`M ${Sx(rx,Jx)}`, `L ${Sx(Kx,Jx)}`, `A ${Kx} ${Kx} 0 0 1 ${Sx(Kx,tx)}`, `L ${Sx(rx,tx)}`, `A ${rx} ${rx} 0 0 0 ${Sx(rx,Jx)}`, "Z"].join(" ")
      }
  },
  10319: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(64),
      Kx = Ox(10235),
      hx = Ox(3633);

    function cx() {
      const xx = (0, hx.k)("shopInfo"),
        [, Hx] = (0, rx.useState)((() => (0, Kx.e)(xx)));
      return (0, hx.i)("shopInfo", (xx => {
        Hx((0, Kx.e)(xx))
      })), !(0, Kx.e)(xx)
    }
  },
  9642: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      B: () => Ix,
      d: () => cx,
      f: () => Kx,
      g: () => hx,
      i: () => ix,
      j: () => ox,
      n: () => Sx,
      q: () => Jx,
      t: () => rx,
      x: () => Xx
    });
    const rx = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Kx = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: rx
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      hx = {
        jump: "A",
        sneak: "B",
        sneakToggle: "RS",
        zoom: "RS",
        sprint: "LS",
        attack: "RT",
        use: "LT",
        hotbarPrevious: "LB",
        hotbarNext: "RB",
        inventory: "Y",
        actionButton: "X",
        perspective: "Up",
        pickBlock: "Up",
        drop: "Down",
        emoteWheel: "Left",
        chat: "Right",
        pause: "Menu",
        leaderboard: "View",
        menuConfirm: "A",
        menuBack: "B",
        menuTabPrevious: "LB",
        menuTabNext: "RB",
        menuPageUp: "LT",
        menuPageDown: "RT",
        menuSecondary: "X",
        menuToggleCursor: "LS",
        inventoryPrimary: "A",
        inventorySecondary: "X",
        inventoryQuickMove: "RS",
        inventoryClose: "B",
        inventoryPanelPrevious: "LB",
        inventoryPanelNext: "RB",
        inventoryDrop: "View",
        inventoryHotbarSwap: "LS",
        keyboardType: "A",
        keyboardBackspace: "X",
        keyboardSpace: "Y",
        keyboardCaretLeft: "LB",
        keyboardCaretRight: "RB",
        keyboardShift: "LT",
        keyboardSymbols: "RT",
        keyboardSubmit: "Menu",
        keyboardClose: "B",
        keyboardChannel: "View"
      },
      cx = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Jx = xx => {
        var Hx;
        return null !== (Hx = cx.find((Hx => Hx.includes(xx)))) && void 0 !== Hx ? Hx : [xx]
      },
      tx = Object.fromEntries(Kx.flatMap((xx => {
        let {
          group: Hx,
          actions: Ox
        } = xx;
        return Ox.map((xx => [xx, Hx]))
      }))),
      Sx = xx => tx[xx],
      Dx = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      ox = xx => {
        var Hx;
        return [Sx(xx), ...null !== (Hx = Dx[xx]) && void 0 !== Hx ? Hx : []]
      },
      ix = new Set(["menu", "inventory", "keyboard"]),
      Xx = {
        jump: "jump",
        crouch: "sneak",
        sprint: "sprint",
        "primary-fire": "attack",
        "alt-fire": "use",
        SpecialAction1: "actionButton",
        SpecialAction2: "actionButton",
        ReloadGun: "actionButton",
        DropItem: "drop",
        SwapCameraZoom: "perspective",
        Zoom: "zoom",
        "mid-fire": "pickBlock",
        OpenInventory: "inventory",
        OpenSettings: "pause",
        OpenLobbyLeaderboard: "leaderboard",
        OpenShop: "leaderboard",
        OpenEmoteWheel: "emoteWheel"
      },
      Ix = new Set(["forward", "backward", "left", "right"])
  },
  9633: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => ux,
      B: () => Dx,
      F: () => Fx,
      H: () => bx,
      d: () => fx,
      f: () => Px,
      j: () => ix,
      k: () => Xx,
      m: () => Qx,
      n: () => Gx,
      o: () => dx,
      q: () => ax,
      u: () => Mx,
      v: () => Yx,
      z: () => Tx
    });
    var rx = Ox(9642),
      Kx = Ox(9647),
      hx = Ox(9623),
      cx = Ox(9661);
    const Jx = xx => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = rx.d.find((Hx => {
          let [Ox] = Hx;
          return Ox === xx
        }))) || void 0 === Ox ? void 0 : Ox[1]) && void 0 !== Hx ? Hx : xx
      },
      tx = (xx, Hx) => {
        var Ox;
        const Kx = Jx(Hx);
        return null !== (Ox = xx[Kx]) && void 0 !== Ox ? Ox : rx.g[Kx]
      },
      Sx = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((xx => {
        let [Hx, Ox] = xx;
        return [
          [Hx, Ox],
          [Ox, Hx]
        ]
      }))),
      Dx = (xx, Hx) => null !== xx && void 0 !== xx ? xx : "nintendo" === Hx,
      ox = xx => Dx((0, Kx.h)().swapConfirmBack, (0, Kx.i)()) && Sx.get(xx) || xx,
      ix = xx => tx((0, Kx.h)().bindings, ox(xx)),
      Xx = xx => rx.g[Jx(ox(xx))],
      Ix = Object.keys(rx.g),
      jx = xx => "gameplay" === (0, rx.n)(xx) ? ["gameplay"] : (0, rx.j)(xx),
      Nx = (xx, Hx) => {
        const Ox = jx(Hx);
        return jx(xx).some((xx => Ox.includes(xx)))
      },
      Ax = (xx, Hx, Ox) => {
        const Kx = tx(xx, Hx),
          cx = new Set((0, rx.q)(Hx)),
          Sx = [...cx];
        for (let rx = Sx.pop(); rx; rx = Sx.pop())
          for (const Hx of Ix) {
            const hx = tx(xx, Hx);
            cx.has(Hx) || hx !== Ox && hx !== Kx || !Nx(rx, Hx) || (cx.add(Hx), Sx.push(Hx))
          }
        const Dx = {
          ...xx
        };
        for (const ox of cx) {
          const Hx = tx(xx, ox) === Kx ? Ox : Kx,
            cx = (0, rx.j)(ox).some((xx => rx.i.has(xx)));
          if ((0, hx.F)(Hx) && cx) return null;
          Dx[Jx(ox)] = Hx
        }
        for (const hx of Object.keys(Dx)) Dx[hx] === rx.g[hx] && delete Dx[hx];
        return Dx
      },
      fx = (xx, Hx) => null !== Ax((0, Kx.h)().bindings, ox(xx), Hx),
      Tx = (xx, Hx) => {
        if (ix(xx) === Hx) return !0;
        const Ox = Ax((0, Kx.h)().bindings, ox(xx), Hx);
        return !!Ox && ((0, Kx.j)({
          bindings: Ox
        }), !0)
      },
      ax = (xx, Hx) => {
        const Ox = (0, rx.q)(Hx);
        return Ix.filter((Hx => Jx(Hx) === Hx && !Ox.includes(Hx) && tx(xx, ox(Hx)) !== ix(Hx)))
      },
      Px = ["southpaw", "triggersSwapped"],
      zx = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Wx = xx => Object.keys(zx[xx]),
      Yx = (xx, Hx) => "southpaw" === xx ? Hx.swapSticks : Wx(xx).every((Ox => tx(Hx.bindings, Ox) === zx[xx][Ox])),
      Fx = (xx, Hx) => {
        const Ox = (0, Kx.h)();
        let hx = Ox.bindings;
        for (const Kx of Wx(xx)) {
          const Ox = Hx ? zx[xx][Kx] : rx.g[Kx];
          if (hx = Ax(hx, Kx, Ox), !hx) return !1
        }
        return (0, Kx.j)({
          swapSticks: "southpaw" === xx ? Hx : Ox.swapSticks,
          bindings: hx
        }), !0
      },
      ux = () => {
        (0, Kx.j)({
          swapSticks: !1,
          bindings: {}
        })
      },
      dx = () => (0, Kx.h)().swapSticks ? "RightStick" : "LeftStick",
      Gx = () => (0, Kx.h)().swapSticks ? "LeftStick" : "RightStick",
      bx = xx => (0, Kx.h)().swapSticks && (0, hx.F)(xx),
      Mx = xx => bx(xx) ? dx() : Gx(),
      Qx = xx => {
        if (rx.B.has(xx)) return dx();
        const Hx = rx.x[xx];
        return Hx && ("leaderboard" !== Hx || (0, cx.d)(xx, (0, cx.c)())) ? ix(Hx) : null
      }
  },
  9614: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      ControllerCategory: () => fJ,
      ControllerGlyph: () => zK,
      ControllerRoot: () => fc,
      PadLobbyShortcuts: () => nc,
      PadSneakChip: () => Fc,
      PadTooltip: () => dc,
      attachPressToContinue: () => Lc,
      getBoundButton: () => Dx.j,
      getControllerSettings: () => ix.h,
      getGlyphForNoaAction: () => Dx.m,
      getInventoryCursorState: () => aJ,
      getMenuShortcutButton: () => VO,
      getPadGlyphIconName: () => zc,
      getPadGlyphIconUrl: () => Wc,
      getPadRepeatTiming: () => jx.h,
      handOverPadFocus: () => zJ,
      hasActivePad: () => TJ,
      isPadSteppingSlots: () => PJ
    });
    const rx = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Kx = Ox(1360),
      hx = Ox(1723),
      cx = Ox(9617),
      Jx = Ox(83),
      tx = Ox(17),
      Sx = Ox(21),
      Dx = Ox(9633),
      ox = Ox(9663),
      ix = Ox(9647),
      Xx = Ox(9670),
      Ix = Ox(9623),
      jx = Ox(10118),
      Nx = Ox(10125),
      Ax = Ox(2019);
    const fx = (xx, Hx, Ox) => Math.max(Hx, Math.min(Ox, xx)),
      Tx = xx => Math.min(xx.width, xx.height) / 720,
      ax = xx => Math.max(.15, xx);
    class Px {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(xx, Hx) {
        const Ox = Math.hypot(xx.x, xx.y) >= (xx => Math.max(.3, xx))(Hx);
        return this.locked ? (this.locked = Ox, !1) : Ox
      }
    }
    const zx = (xx, Hx) => {
        const Ox = fx(Hx.dtMs, 0, 100),
          rx = Ox / 1e3,
          Kx = Tx(Hx.viewport) * (Hx.cursorSpeedPercent / 100),
          hx = (0, Ix.m)(Hx.stick, ax(Hx.moveDeadzone)),
          cx = Math.hypot(hx.x, hx.y),
          Jx = ((xx, Hx, Ox) => {
            if (Hx < .3) return 0;
            const rx = Ox / 350;
            return Hx >= .85 ? Math.min(1, xx + rx) : Math.max(0, xx - rx)
          })(xx.speedRamp, cx, Ox);
        let tx = xx.x,
          Sx = xx.y;
        if (cx > 0) {
          const xx = .45 + .55 * Jx,
            Ox = Hx.context.overInteractive ? .45 : 1,
            Dx = 1400 * (xx => {
              const Hx = fx(xx, 0, 1);
              return .3 * Hx + .7 * Hx * Hx
            })(cx) * Kx * xx * Ox;
          tx += hx.x / cx * Dx * rx, Sx += hx.y / cx * Dx * rx
        }
        const Dx = Math.hypot(Hx.dpad.x, Hx.dpad.y);
        if (Dx > 0) {
          const xx = 500 * Kx;
          tx += Hx.dpad.x / Dx * xx * rx, Sx += Hx.dpad.y / Dx * xx * rx
        }
        const ox = Hx.context.magnetTarget;
        if (ox && cx < .3 && 0 === Dx) {
          const xx = ((xx, Hx, Ox, rx, Kx) => {
            const hx = Hx.x - xx.x,
              cx = Hx.y - xx.y,
              Jx = Math.hypot(hx, cx);
            if (0 === Jx) return {
              x: 0,
              y: 0
            };
            const tx = Math.min(Jx, Kx * (1 - rx / .3));
            let Sx = hx / Jx * tx,
              Dx = cx / Jx * tx;
            if (rx > 0) {
              const xx = Ox.x / rx,
                Hx = Ox.y / rx,
                Kx = Sx * xx + Dx * Hx;
              Kx < 0 && (Sx -= Kx * xx, Dx -= Kx * Hx)
            }
            return {
              x: Sx,
              y: Dx
            }
          })({
            x: tx,
            y: Sx
          }, ox, hx, cx, 120 * Tx(Hx.viewport) * rx);
          tx += xx.x, Sx += xx.y
        }
        return {
          x: fx(tx, 0, Math.max(0, Hx.viewport.width - 1)),
          y: fx(Sx, 0, Math.max(0, Hx.viewport.height - 1)),
          speedRamp: Jx
        }
      },
      Wx = xx => {
        const Hx = (0, Ix.m)(xx, .2);
        return 0 !== Hx.x || 0 !== Hx.y
      },
      Yx = (xx, Hx) => {
        const Ox = (0, Ix.m)(xx, .2),
          rx = Math.hypot(Ox.x, Ox.y);
        if (0 === rx) return {
          x: 0,
          y: 0
        };
        const Kx = rx * rx * 1600,
          hx = fx(Hx, 0, 100) / 1e3;
        return {
          x: Ox.x / rx * Kx * hx,
          y: Ox.y / rx * Kx * hx
        }
      },
      Fx = (xx, Hx) => "y" === Hx ? xx.scrollHeight > xx.clientHeight + 1 : xx.scrollWidth > xx.clientWidth + 1,
      ux = (xx, Hx) => {
        if (!Fx(xx, Hx)) return !1;
        const Ox = getComputedStyle(xx),
          rx = "y" === Hx ? Ox.overflowY : Ox.overflowX;
        return "auto" === rx || "scroll" === rx
      },
      dx = (xx, Hx, Ox) => {
        for (let hx = xx instanceof HTMLElement ? xx : null !== (rx = null === xx || void 0 === xx ? void 0 : xx.parentElement) && void 0 !== rx ? rx : null; hx; hx = hx.parentElement) {
          var rx;
          if (ux(hx, Hx)) return hx;
          if (hx === Ox) return null
        }
        if (Ox) return null;
        const Kx = document.scrollingElement;
        return Kx instanceof HTMLElement && Fx(Kx, Hx) ? Kx : null
      },
      Gx = new WeakMap,
      bx = (xx, Hx) => {
        const Ox = performance.now(),
          rx = Gx.get(xx);
        if (rx && rx.axis === Hx && Ox - rx.atMs < 500 && (!rx.container || rx.container.isConnected)) return rx.container;
        const Kx = Mx(xx, Hx);
        return Gx.set(xx, {
          axis: Hx,
          atMs: Ox,
          container: Kx
        }), Kx
      },
      Mx = (xx, Hx) => {
        let Ox = ux(xx, Hx) ? xx : null,
          rx = Ox ? Ox.clientWidth * Ox.clientHeight : 0;
        for (const Kx of xx.querySelectorAll("*")) {
          const xx = Kx.clientWidth * Kx.clientHeight;
          xx > rx && ux(Kx, Hx) && (Ox = Kx, rx = xx)
        }
        return Ox
      },
      Qx = (xx, Hx, Ox) => "y" === Hx ? Ox < 0 ? xx.scrollTop > 0 : xx.scrollTop + xx.clientHeight < xx.scrollHeight - 1 : Ox < 0 ? xx.scrollLeft > 0 : xx.scrollLeft + xx.clientWidth < xx.scrollWidth - 1,
      mx = (xx, Hx, Ox) => {
        "y" === Hx ? xx.scrollBy({
          top: Ox,
          behavior: "instant"
        }) : xx.scrollBy({
          left: Ox,
          behavior: "instant"
        })
      },
      sx = xx => {
        if (!xx || xx === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Hx = xx.getBoundingClientRect(),
          Ox = Math.max(0, Hx.left),
          rx = Math.max(0, Hx.top);
        return new DOMRect(Ox, rx, Math.min(window.innerWidth, Hx.right) - Ox, Math.min(window.innerHeight, Hx.bottom) - rx)
      },
      nx = (xx, Hx) => xx.left < Hx.right && Hx.left < xx.right && xx.top < Hx.bottom && Hx.top < xx.bottom;
    var lx = Ox(64),
      ex = Ox(1271),
      px = Ox.n(ex),
      Ex = Ox(1484);
    let Rx = 0,
      Ux = !1;
    class qx {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(xx) {
        this.element = xx, this.shownKey = "", this.gap = null
      }
      show(xx) {
        const Hx = this.element;
        if (!Hx) return;
        const Ox = xx ? this.keepOnScreen(Hx, xx) : null,
          rx = Ox ? `${Ox.left},${Ox.top},${Ox.width},${Ox.height}` : "";
        if (rx === this.shownKey) return;
        const Kx = "" === this.shownKey;
        this.shownKey = rx, Hx.classList.toggle("Visible", null !== Ox), Ox && (Hx.classList.toggle("Snap", Kx), Hx.style.width = `${Ox.width}px`, Hx.style.height = `${Ox.height}px`, Hx.style.transform = `translate(${Ox.left}px, ${Ox.top}px)`, Kx && (Hx.offsetWidth, Hx.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(xx, Hx) {
        var Ox;
        const rx = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Ux){Ux=!0;const xx=document.createElement("div");xx.setAttribute("aria-hidden","true"),xx.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(xx),new ResizeObserver((()=>{Rx++})).observe(xx)}return String(Rx)})()}`;
        (null === (Ox = this.gap) || void 0 === Ox ? void 0 : Ox.key) !== rx && (this.gap = {
          px: parseFloat(getComputedStyle(xx).paddingLeft) || 0,
          key: rx
        });
        const Kx = this.gap.px + 2,
          hx = Math.max(Hx.left, Kx),
          cx = Math.max(Hx.top, Kx),
          Jx = Math.min(Hx.left + Hx.width, window.innerWidth - Kx),
          tx = Math.min(Hx.top + Hx.height, window.innerHeight - Kx);
        return Jx <= hx || tx <= cx ? Hx : {
          left: hx,
          top: cx,
          width: Jx - hx,
          height: tx - cx
        }
      }
    }
    const Lx = xx => {
      let {
        placer: Hx,
        className: Ox
      } = xx;
      const rx = (0, lx.useCallback)((xx => {
        Hx.setElement(xx)
      }), [Hx]);
      return (0, Ex.jsx)("div", {
        ref: rx,
        className: px()("PadReticle", Ox),
        "aria-hidden": !0
      })
    };
    var Vx = Ox(10132);
    const wx = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Bx = new class {
      constructor() {
        this.state = wx, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(xx) {
        if (Hx = this.state, Ox = xx, (Hx.visible || Ox.visible) && (Hx.visible !== Ox.visible || Hx.x !== Ox.x || Hx.y !== Ox.y || Hx.pressed !== Ox.pressed)) {
          var Hx, Ox;
          this.state = xx;
          for (const Hx of this.listeners) Hx(xx)
        }
      }
      hide() {
        this.set(wx)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    };
    var Zx = Ox(10144);
    const gx = (xx, Hx) => {
        let {
          kind: Ox,
          holding: rx,
          hasPress: Kx,
          hasBack: hx,
          slotHasItem: cx
        } = Hx;
        switch (xx) {
          case "primary":
            return "slot" === Ox ? "slotPrimary" : "recipe" === Ox || "button" === Ox ? Kx ? "pressPrimary" : "click" : "textField" === Ox ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Ox ? "slotSecondary" : "button" !== Ox && "recipe" !== Ox || !Kx ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Ox && cx ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Ox && cx && !rx ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return rx ? "cancel" : hx ? "pressBack" : "close"
        }
      },
      Cx = xx => {
        const Hx = [];
        if (xx.hotbarPicking) return Hx.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Hx.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Hx;
        if (xx.holding) "slot" === xx.kind ? (Hx.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Hx.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === xx.kind && Hx.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Hx.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Hx.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), xx.openButtonCloses && Hx.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Ox;
          "slot" === xx.kind && xx.slotHasItem ? (Hx.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Hx.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Hx.push({
            actions: ["inventoryQuickMove"],
            labelKey: xx.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Hx.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Hx.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== xx.kind && "recipe" !== xx.kind || !xx.pressHints ? "button" === xx.kind || "recipe" === xx.kind ? Hx.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === xx.kind && Hx.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (xx.pressHints.primary && Hx.push({
            actions: ["inventoryPrimary"],
            labelKey: xx.pressHints.primary
          }), xx.pressHints.secondary && Hx.push({
            actions: ["inventorySecondary"],
            labelKey: xx.pressHints.secondary
          }));
          const rx = null === (Ox = xx.pressHints) || void 0 === Ox ? void 0 : Ox.back;
          rx && Hx.push({
            actions: ["inventoryClose"],
            labelKey: rx
          });
          const Kx = [];
          xx.openButtonCloses && Kx.push("inventory"), rx || Kx.push("inventoryClose"), Kx.length > 0 && Hx.push({
            actions: Kx,
            labelKey: "inventoryClose"
          })
        }
        return Hx.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), xx.hasCategories ? Hx.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : xx.hasList && Hx.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Hx
      };
    var kx = Ox(10153),
      yx = Ox(3559);
    class vx {
      constructor(xx) {
        this.probes = xx, this.byContainer = new Map, this.byParent = new Map
      }
      find(xx, Hx) {
        const Ox = dx(xx, "y", Hx);
        if (!Ox) return null;
        let rx = this.byContainer.get(Ox);
        return rx || (this.probes.push({
          element: Ox,
          rect: rH(Ox.getBoundingClientRect())
        }), rx = {
          container: Ox,
          box: sx(Ox),
          group: OH(Ox)
        }, this.byContainer.set(Ox, rx)), rx
      }
      findForParent(xx, Hx) {
        let Ox = this.byParent.get(xx);
        return void 0 === Ox && (Ox = this.find(xx, Hx), this.byParent.set(xx, Ox)), Ox
      }
    }
    const xH = new WeakMap;
    let HH = 0;
    const OH = xx => {
        let Hx = xH.get(xx);
        return Hx || (Hx = "el:" + HH++, xH.set(xx, Hx)), Hx
      },
      rH = xx => ({
        left: xx.left,
        top: xx.top,
        width: xx.width,
        height: xx.height
      }),
      KH = xx => xx.width > 0 && xx.height > 0,
      hH = (xx, Hx) => KH(xx) && xx.left + xx.width > 0 && xx.top + xx.height > 0 && xx.left < Hx.width && xx.top < Hx.height,
      cH = (xx, Hx, Ox) => {
        const rx = xx.top + xx.height / 2;
        return hH(xx, Hx) && (!Ox || rx >= Ox.top && rx <= Ox.bottom)
      },
      JH = xx => ({
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2
      }),
      tH = (xx, Hx, Ox) => xx < 0 ? Ox >= 0 ? 0 : Hx - 1 : ((xx + Ox) % Hx + Hx) % Hx,
      SH = xx => "Left" === xx || "Right" === xx,
      DH = (xx, Hx, Ox) => {
        const rx = SH(Ox),
          Kx = rx ? xx.top : xx.left,
          hx = rx ? xx.height : xx.width,
          cx = rx ? Hx.top : Hx.left,
          Jx = rx ? Hx.height : Hx.width,
          tx = Math.max(0, Math.max(cx - (Kx + hx), Kx - (cx + Jx)));
        return hx > 1.5 * Jx ? {
          gap: tx,
          offset: Math.max(0, cx - Kx) + .1 * Math.max(0, Kx - cx)
        } : {
          gap: tx,
          offset: Math.abs(cx + Jx / 2 - (Kx + hx / 2))
        }
      },
      oH = (xx, Hx, Ox) => {
        const rx = ((xx, Hx, Ox) => {
          const rx = JH(xx),
            Kx = JH(Hx),
            hx = SH(Ox) ? Math.min(xx.width, Hx.width) / 4 : Math.min(xx.height, Hx.height) / 4;
          switch (Ox) {
            case "Right":
              return Kx.x - rx.x >= hx ? Math.max(0, Hx.left - (xx.left + xx.width)) : null;
            case "Left":
              return rx.x - Kx.x >= hx ? Math.max(0, xx.left - (Hx.left + Hx.width)) : null;
            case "Down":
              return Kx.y - rx.y >= hx ? Math.max(0, Hx.top - (xx.top + xx.height)) : null;
            case "Up":
              return rx.y - Kx.y >= hx ? Math.max(0, xx.top - (Hx.top + Hx.height)) : null
          }
        })(xx, Hx, Ox);
        if (null === rx) return null;
        const Kx = DH(xx, Hx, Ox);
        return rx + 3 * Kx.gap + .5 * Kx.offset
      },
      iH = (xx, Hx) => Hx.visible || null !== Hx.scrollGroup && Hx.scrollGroup === xx.scrollGroup,
      XH = (xx, Hx, Ox, rx) => {
        let Kx = null,
          hx = 1 / 0;
        for (const cx of Hx) {
          if (cx.key === xx.key || !iH(xx, cx) || !rx(cx)) continue;
          const Hx = oH(xx.rect, cx.rect, Ox);
          null !== Hx && Hx < hx && (Kx = cx, hx = Hx)
        }
        return Kx
      },
      IH = (xx, Hx, Ox) => {
        const rx = XH(xx, Hx, Ox, (() => !0));
        if (!rx || SH(Ox) || null === xx.scrollGroup || rx.scrollGroup === xx.scrollGroup) return rx;
        const Kx = XH(xx, Hx, Ox, (Hx => 0 === DH(xx.rect, Hx.rect, Ox).gap));
        return null !== Kx && void 0 !== Kx ? Kx : rx
      },
      jH = (xx, Hx, Ox) => {
        let rx = null,
          Kx = 1 / 0;
        for (const hx of Hx) {
          if (!hx.visible || Ox && !Ox(hx)) continue;
          const Hx = JH(hx.rect),
            cx = Math.hypot(Hx.x - xx.x, Hx.y - xx.y);
          cx < Kx && (rx = hx, Kx = cx)
        }
        return rx
      },
      NH = xx => {
        const {
          rect: Hx,
          clip: Ox
        } = xx;
        if (!Ox) return Hx;
        const rx = Math.max(Hx.left, Ox.left),
          Kx = Math.max(Hx.top, Ox.top);
        return {
          left: rx,
          top: Kx,
          width: Math.min(Hx.left + Hx.width, Ox.left + Ox.width) - rx,
          height: Math.min(Hx.top + Hx.height, Ox.top + Ox.height) - Kx
        }
      },
      AH = (xx, Hx) => Hx.x >= xx.left && Hx.x < xx.left + xx.width && Hx.y >= xx.top && Hx.y < xx.top + xx.height,
      fH = (xx, Hx) => {
        let Ox = null,
          rx = 1 / 0;
        for (const Kx of Hx) {
          const Hx = NH(Kx);
          (Kx.visible || Kx.clip) && AH(Hx, xx) && (Hx.width * Hx.height < rx && (Ox = Kx, rx = Hx.width * Hx.height))
        }
        return Ox
      },
      TH = xx => {
        let Hx = null;
        for (const Ox of xx) {
          if (!Ox.visible) continue;
          if (!Hx) {
            Hx = Ox;
            continue
          }
          const xx = Math.min(Hx.rect.height, Ox.rect.height) / 2,
            rx = Ox.rect.top - Hx.rect.top;
          (rx < -xx || Math.abs(rx) <= xx && Ox.rect.left < Hx.rect.left) && (Hx = Ox)
        }
        return Hx
      },
      aH = (xx, Hx, Ox, rx, Kx) => {
        const hx = Kx % Hx,
          cx = Math.floor(Kx / Hx);
        return {
          left: xx.left + hx * Ox,
          top: xx.top + cx * rx,
          width: xx.width,
          height: xx.height
        }
      },
      PH = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      zH = ".LazyLoadedItemWrapper",
      WH = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      YH = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      FH = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      uH = xx => xx.hasAttribute("data-inven-idx") ? "slot" : xx.hasAttribute("data-recipe-key") ? "recipe" : xx.hasAttribute("data-craft-ingredient") || (0, yx.s)(xx) ? "info" : (0, Vx.K)(xx) ? "textField" : "button",
      dH = (xx, Hx) => "slot" === Hx ? Number(xx.getAttribute("data-inven-idx")) : null,
      GH = xx => xx.matches(zH) ? xx.querySelector(WH) : xx,
      bH = xx => {
        var Hx, Ox;
        return {
          element: xx,
          recipe: null !== (Hx = xx && (null === (Ox = GH(xx)) || void 0 === Ox ? void 0 : Ox.getAttribute("data-recipe-key"))) && void 0 !== Hx ? Hx : null
        }
      },
      MH = xx => {
        const Hx = GH(xx);
        if (!Hx) return {
          kind: "pending",
          idx: null
        };
        const Ox = uH(Hx);
        return {
          kind: Ox,
          idx: dH(Hx, Ox)
        }
      },
      QH = xx => {
        const Hx = [];
        for (const [Ox, rx] of YH) {
          xx.matches(rx) && Hx.push([Ox, xx]);
          for (const Kx of xx.querySelectorAll(rx)) Hx.push([Ox, Kx])
        }
        return Hx
      },
      mH = (xx, Hx) => {
        for (const [Ox, rx] of xx)
          if (rx.contains(Hx)) return Ox;
        return "other"
      },
      sH = (xx, Hx, Ox, rx, Kx, hx, cx, Jx) => {
        var tx;
        const Sx = xx.children,
          Dx = rH(Sx[0].getBoundingClientRect()),
          ox = [{
            element: Sx[0],
            rect: Dx
          }];
        if (hx.push(ox[0]), 0 === Dx.width || 0 === Dx.height) return;
        let ix = 1;
        for (; ix < Sx.length && Math.abs(Sx[ix].getBoundingClientRect().top - Dx.top) < 1;) ix++;
        const Xx = xx => {
            const Hx = {
              element: Sx[xx],
              rect: rH(Sx[xx].getBoundingClientRect())
            };
            return hx.push(Hx), ox.push(Hx), Hx.rect
          },
          Ix = ix > 1 ? Xx(1).left - Dx.left : Dx.width,
          jx = Sx.length > ix ? Xx(ix).top - Dx.top : Dx.height,
          Nx = cx.find(xx, Hx);
        let Ax = null;
        if (Nx) {
          var fx;
          const {
            container: xx,
            box: Hx
          } = Nx;
          Ax = null !== (fx = Jx.get(xx)) && void 0 !== fx ? fx : null, Ax || (Ax = {
            top: xx.scrollTop,
            left: xx.scrollLeft,
            box: Hx,
            viewport: rx,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Jx.set(xx, Ax)), Ax.probes.push(...ox)
        }
        const Tx = Kx.length;
        for (let Wx = 0; Wx < Sx.length; Wx++) {
          var ax, Px, zx;
          const xx = Sx[Wx],
            Hx = aH(Dx, ix, Ix, jx, Wx),
            hx = xx.firstElementChild ? xx.querySelector(WH) : null,
            cx = hx ? uH(hx) : "pending";
          Kx.push({
            key: OH(xx),
            rect: Hx,
            panel: Ox,
            scrollGroup: null !== (ax = null === Nx || void 0 === Nx ? void 0 : Nx.group) && void 0 !== ax ? ax : null,
            visible: cH(Hx, rx, null === Nx || void 0 === Nx ? void 0 : Nx.box),
            clip: null !== (Px = null === Nx || void 0 === Nx ? void 0 : Nx.box) && void 0 !== Px ? Px : null,
            element: xx,
            kind: cx,
            idx: hx ? dH(hx, cx) : null,
            scrollContainer: null !== (zx = null === Nx || void 0 === Nx ? void 0 : Nx.container) && void 0 !== zx ? zx : null
          })
        }
        null === (tx = Ax) || void 0 === tx || tx.targets.push(...Kx.slice(Tx))
      },
      nH = xx => xx instanceof Element && null !== xx.closest(zH),
      lH = xx => null !== xx.scrollContainer && nH(xx.element);
    class eH {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(xx, Hx, Ox, rx) {
        this.latched = {
          source: xx,
          focusKey: Hx,
          sinceMs: Ox,
          hold: {
            id: ++this.presses,
            holdMs: rx
          }
        }
      }
      update(xx, Hx, Ox) {
        const rx = this.latched;
        return rx ? xx && Hx === rx.focusKey ? Ox - rx.sinceMs < rx.hold.holdMs ? null : (this.latched = null, rx.source) : (this.latched = null, null) : null
      }
      getHold() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.latched) || void 0 === Hx ? void 0 : Hx.hold) && void 0 !== xx ? xx : null
      }
      reset() {
        this.latched = null
      }
    }
    var pH = Ox(10158);
    const EH = {
        kind: "none"
      },
      RH = xx => ({
        x: xx.clientX,
        y: xx.clientY
      }),
      UH = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class qH {
      constructor() {
        this.hovered = EH, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(xx, Hx, Ox, rx, Kx) {
        const hx = null !== Hx ? {
            kind: "slot",
            idx: Hx
          } : Ox ? {
            kind: "element",
            element: Ox
          } : EH,
          cx = `${Kx}|${Math.round(rx.clientX)},${Math.round(rx.clientY)}`,
          Jx = (tx = this.hovered, Sx = hx, "slot" === tx.kind && "slot" === Sx.kind ? tx.idx === Sx.idx : "element" === tx.kind && "element" === Sx.kind ? tx.element === Sx.element : tx.kind === Sx.kind);
        var tx, Sx;
        if (Jx && cx === this.signature) return;
        const Dx = !Jx || Kx !== this.holding || "" === this.signature;
        this.signature = cx, this.holding = Kx, this.lastPoint = rx;
        const ox = this.hovered;
        if (this.hovered = hx, "slot" === hx.kind) return this.leaveElement(ox, null, rx), void(Dx ? xx.hover(hx.idx, rx) : xx.moveTo(rx));
        if (Jx) return void("element" === hx.kind ? (0, Vx.o)(hx.element, hx.element, RH(rx)) : xx.hover(null, rx));
        xx.hover(null, rx);
        const ix = "element" === hx.kind ? hx.element : null;
        "element" === ox.kind ? (0, Vx.o)(ox.element, ix, RH(rx)) : ix && (0, Vx.o)(null, ix, RH(rx))
      }
      invalidate() {
        this.signature = ""
      }
      clear(xx) {
        const Hx = this.hovered;
        this.hovered = EH, this.signature = "", "none" !== Hx.kind && (this.leaveElement(Hx, null, this.lastPoint), xx && "slot" === Hx.kind && xx.hover(null, this.lastPoint))
      }
      leaveElement(xx, Hx, Ox) {
        "element" === xx.kind && (0, Vx.o)(xx.element, Hx, RH(Ox))
      }
    }
    class LH {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(xx, Hx) {
        Wx(xx) && (this.lastTiltedMs = Hx)
      }
      allowsClick(xx) {
        return xx - this.lastTiltedMs > 150
      }
    }
    class VH {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(xx) {
        return 0 !== (0, Ix.m)(xx, .2).y
      }
      step(xx, Hx, Ox) {
        xx !== this.container && (this.container = xx, this.remainder = 0);
        const rx = Yx(Hx, Ox).y;
        if (0 === rx) return this.remainder = 0, !1;
        const Kx = this.remainder + rx,
          hx = Math.trunc(Kx);
        if (this.remainder = Kx - hx, 0 === hx) return !1;
        const cx = xx.scrollTop;
        return xx.scrollTop = cx + hx, xx.scrollTop !== cx
      }
      current() {
        var xx;
        return null !== (xx = this.container) && void 0 !== xx && xx.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var wH = Ox(10162);
    const BH = "[data-pad-inventory-default]",
      ZH = ".HotBarGameItemsContainer .InvenItem.Selected",
      gH = {
        Up: {
          x: 0,
          y: -1
        },
        Down: {
          x: 0,
          y: 1
        },
        Left: {
          x: -1,
          y: 0
        },
        Right: {
          x: 1,
          y: 0
        }
      },
      CH = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      kH = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      yH = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      vH = [...kH, ...yH],
      xO = () => {
        return xx = (0, Dx.j)("inventory"), !vH.map(Dx.j).includes(xx) && !(0, Ix.F)(xx);
        var xx
      },
      HO = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      OO = (xx, Hx) => {
        const Ox = !(null === Hx || void 0 === Hx || !Hx.isHolding());
        return function(xx, Hx) {
          const Ox = xx.find((xx => xx.visible && Hx(xx)));
          if (Ox) return Ox;
          for (var rx = arguments.length, Kx = new Array(rx > 2 ? rx - 2 : 0), hx = 2; hx < rx; hx++) Kx[hx - 2] = arguments[hx];
          for (const cx of Kx) {
            const Hx = TH(xx.filter(cx));
            if (Hx) return Hx
          }
          return TH(xx)
        }(xx, (xx => {
          const {
            element: Hx
          } = xx;
          return Hx.matches(BH) || null !== Hx.querySelector(BH) || Hx.matches(ZH)
        }), (xx => "slot" === xx.kind ? Ox || null !== xx.idx && !(null === Hx || void 0 === Hx || !Hx.hasItemAt(xx.idx)) : "recipe" === xx.kind || "pending" === xx.kind), (xx => "slot" === xx.kind || "button" === xx.kind))
      };
    class rO {
      constructor() {
        this.set = null, this.observer = new MutationObserver((xx => {
          xx.some((xx => !nH(xx.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = xx => {
          this.scrolled(xx.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const xx = [],
              Hx = [];
            let Ox = !1;
            const rx = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Kx = new Map,
              hx = new vx(Hx);
            for (const ox of document.querySelectorAll(PH)) {
              const Dx = QH(ox);
              Ox ||= null !== ox.querySelector(".CreativeCategoryTab");
              for (const Ox of ox.querySelectorAll(`${zH}:first-child`)) {
                const cx = Ox.parentElement;
                sH(cx, ox, mH(Dx, cx), rx, xx, Hx, hx, Kx)
              }
              for (const Ox of ox.querySelectorAll(WH)) {
                var cx, Jx, tx, Sx;
                if (Ox.closest(zH) || Ox.closest("[data-pad-ignore]")) continue;
                const ix = null === (cx = Ox.parentElement) || void 0 === cx ? void 0 : cx.closest(WH);
                if (ix && ox.contains(ix)) continue;
                const Xx = uH(Ox),
                  Ix = dH(Ox, Xx);
                if (-1 === Ix) continue;
                const jx = rH(Ox.getBoundingClientRect());
                Hx.push({
                  element: Ox,
                  rect: jx
                });
                const Nx = hx.findForParent(Ox.parentElement, ox),
                  Ax = Nx && !Kx.has(Nx.container) ? Nx : null;
                (Ax ? KH(jx) : hH(jx, rx)) && xx.push({
                  key: OH(Ox),
                  rect: jx,
                  panel: mH(Dx, Ox),
                  scrollGroup: null !== (Jx = null === Ax || void 0 === Ax ? void 0 : Ax.group) && void 0 !== Jx ? Jx : null,
                  visible: cH(jx, rx, null === Ax || void 0 === Ax ? void 0 : Ax.box),
                  clip: null !== (tx = null === Ax || void 0 === Ax ? void 0 : Ax.box) && void 0 !== tx ? tx : null,
                  element: Ox,
                  kind: Xx,
                  idx: Ix,
                  scrollContainer: null !== (Sx = null === Ax || void 0 === Ax ? void 0 : Ax.container) && void 0 !== Sx ? Sx : null
                })
              }
            }
            for (const [ox, ix] of Kx) ix.holdsOthers = Hx.some((xx => xx.element !== ox && ox.contains(xx.element) && !xx.element.closest(zH)));
            const Dx = new Map;
            for (const ox of xx) Dx.set(ox.element, ox);
            return {
              targets: xx,
              byElement: Dx,
              hasCategories: Ox,
              probes: Hx,
              scrollers: Kx
            }
          })(), this.observer.disconnect();
          for (const xx of document.querySelectorAll(PH)) this.observer.observe(xx, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(xx) {
        !this.set || xx instanceof Element && ((xx, Hx) => {
          const Ox = xx.scrollers.get(Hx);
          if (!Ox || Ox.holdsOthers || Hx.scrollLeft !== Ox.left) return !1;
          const rx = Hx.scrollTop - Ox.top;
          if (0 === rx) return !0;
          Ox.top = Hx.scrollTop;
          for (const Kx of Ox.probes) Kx.rect.top -= rx;
          for (const Kx of Ox.targets) Kx.rect.top -= rx, Kx.visible = cH(Kx.rect, Ox.viewport, Ox.box);
          return !0
        })(this.set, xx) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((xx => {
          return Hx = xx.rect, Ox = xx.element.getBoundingClientRect(), !(Hx.left === Ox.left && Hx.top === Ox.top && Hx.width === Ox.width && Hx.height === Ox.height);
          var Hx, Ox
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const KO = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Ix.C.map((xx => [xx, (0, jx.d)(Ix.D)]))), this.stickRepeat = new Ix.d((0, jx.d)(Ix.ib)), this.pageUpTimer = (0, jx.d)(Ix.db), this.pageDownTimer = (0, jx.d)(Ix.db), this.stickGate = new Px, this.pointer = null, this.activePress = null, this.dropLatch = new eH, this.scroller = new VH, this.scrollStickClick = new LH, this.hover = new qH, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new qx, this.targets = new rO, this.hasCategories = !1, this.wasShowing = !1, this.state = pH.b, this.isActive = () => (0, kx.i)(), this.isShowing = () => "inventory" === ox.b.getActiveConsumerName() && (0, Xx.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, kx.h)()), (0, kx.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var xx;
            this.reopenSlotIdx = null !== (xx = this.focused ? MH(this.focused).idx : null) && void 0 !== xx ? xx : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, kx.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = xx => {
            (0, Jx.unstable_batchedUpdates)((() => {
              this.frame(xx)
            }))
          }, this.shouldBlockRealPointer = xx => xx.isTrusted && !(0, Ax.u)(xx) && this.isShowing(), this.noteRealPointer = xx => {
            xx instanceof MouseEvent && xx.isTrusted && !(0, Ax.u)(xx) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = xx.clientX, this.lastRealPointer.y = xx.clientY)
          }, this.wakePressActs = xx => {
            var Hx;
            return xx === (0, Dx.j)("inventoryClose") ? !(null !== (Hx = (0, kx.h)()) && void 0 !== Hx && Hx.isHolding()) : !(xx !== (0, Dx.j)("inventory") || !xO()) || ((0, Ix.F)(xx) ? this.isNavButton(xx) : yH.some((Hx => (0, Dx.j)(Hx) === xx)))
          }
        }
        frame(xx) {
          var Hx, Ox, rx, Kx, hx;
          const cx = (0, kx.h)();
          if (!(0, Xx.k)()) return void(this.wasShowing && (this.endInteraction(cx), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), xx.wokeDevice && this.focusWakePointer(!(null === cx || void 0 === cx || !cx.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, ix.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const Jx = performance.now();
          this.handleNavigation(xx, Jx), this.handlePanels(xx), this.handlePaging(xx, Jx), this.handleScroll(xx), this.handleButtons(xx, Jx, cx), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const tx = this.ensureFocus(),
            Sx = this.focusContext(cx);
          this.ring.show(tx);
          const ox = "slot" === Sx.kind ? Sx.idx : null,
            Ix = null !== (Hx = null === (Ox = Sx.actionElement) || void 0 === Ox ? void 0 : Ox.querySelector(".DoCraftItem")) && void 0 !== Hx ? Hx : Sx.actionElement;
          this.pointer ? (this.hover.sync(cx, ox, Ix, ((xx, Hx) => {
            const Ox = Hx ? UH() : 0;
            return {
              clientX: xx.x - Ox,
              clientY: xx.y - Ox
            }
          })(this.pointer, Sx.holding), Sx.holding), Bx.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: xx.isHeld((0, Dx.j)("inventoryPrimary"))
          })) : tx && this.focused && this.hover.sync(cx, ox, Ix, ((xx, Hx) => {
            if (!Hx) return {
              clientX: xx.left + xx.width - 10,
              clientY: xx.top + xx.height / 2 - 10
            };
            const Ox = UH();
            return {
              clientX: xx.left + xx.width / 2 - Ox,
              clientY: xx.top + xx.height / 2 - Ox
            }
          })(tx, Sx.holding), Sx.holding), this.publishState({
            showing: !0,
            kind: Sx.kind,
            holding: Sx.holding,
            slotHasItem: Sx.slotHasItem,
            pressHints: null !== (rx = null === (Kx = Sx.press) || void 0 === Kx ? void 0 : Kx.hints) && void 0 !== rx ? rx : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && lH(this.focusTarget),
            openButtonCloses: xO(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Sx.kind && !(null === (hx = Sx.actionElement) || void 0 === hx || !hx.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(xx) {
          var Hx;
          const Ox = (0, Xx.e)();
          if (!Ox) return;
          this.targets.revalidate();
          const rx = this.getTargets().targets;
          this.setFocus(null !== (Hx = fH(Ox, rx)) && void 0 !== Hx ? Hx : xx ? jH(Ox, rx, (xx => {
            let {
              rect: Hx
            } = xx;
            const rx = Math.max(Hx.left - Ox.x, 0, Ox.x - (Hx.left + Hx.width)),
              Kx = Math.max(Hx.top - Ox.y, 0, Ox.y - (Hx.top + Hx.height));
            return Math.hypot(rx, Kx) <= Math.min(Hx.width, Hx.height) / 2
          })) : null, !1), "cursor" === (0, ix.h)().inventoryNavigation && (this.pointer = {
            x: Ox.x,
            y: Ox.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const xx = this.lastRealPointer;
          if (!xx || "keyboardMouse" !== tx.b.get("activeInputDevice")) return;
          const Hx = document.elementFromPoint(xx.x, xx.y);
          Hx && (0, Vx.o)(null, Hx, xx)
        }
        endInteraction(xx) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Hx of this.dpadTimers.values()) Hx.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(xx), this.ring.hide(), this.releasePointer(), this.publishState(pH.b)
        }
        getTargets() {
          const xx = this.targets.get();
          return this.hasCategories = xx.hasCategories, xx
        }
        currentTarget() {
          var xx;
          return this.focused && null !== (xx = this.getTargets().byElement.get(this.focused)) && void 0 !== xx ? xx : null
        }
        readFocusRect() {
          const xx = this.focused;
          if (null === xx || void 0 === xx || !xx.isConnected || !xx.closest(PH)) return null;
          const Hx = xx.getBoundingClientRect();
          return Hx.width > 0 && Hx.height > 0 ? {
            left: Hx.left,
            top: Hx.top,
            width: Hx.width,
            height: Hx.height
          } : null
        }
        ensureFocus() {
          const xx = this.readFocusRect();
          if (xx || this.pointer) return xx;
          const {
            targets: Hx,
            byElement: Ox
          } = this.getTargets();
          let rx = null,
            Kx = !1;
          if (this.lastRect) rx = jH(JH(this.lastRect), Hx);
          else {
            var hx, cx;
            const xx = ((xx, Hx) => {
                const Ox = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Ox ? OO(xx.filter((xx => Ox.contains(xx.element))), Hx) : null
              })(Hx, (0, kx.h)()),
              Jx = Hx.find((xx => null !== xx.idx && xx.idx === this.reopenSlotIdx)),
              tx = document.querySelector(ZH);
            Kx = null !== xx || void 0 !== Jx, rx = null !== (hx = null !== (cx = null !== xx && void 0 !== xx ? xx : Jx) && void 0 !== cx ? cx : tx && Ox.get(tx)) && void 0 !== hx ? hx : TH(Hx)
          }
          return this.setFocus(rx, Kx), this.lastRect
        }
        setFocus(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          xx && (this.focused = xx.element, this.focusTarget = xx, this.panelMemory.set(xx.panel, xx.element), Hx && xx.scrollContainer && ((xx, Hx) => {
            const Ox = xx.getBoundingClientRect(),
              rx = sx(Hx),
              Kx = Hx.scrollTop;
            return Ox.top < rx.top ? Hx.scrollTop -= rx.top - Ox.top : Ox.bottom > rx.bottom && (Hx.scrollTop += Ox.bottom - rx.bottom), Hx.scrollTop !== Kx
          })(xx.element, xx.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, ix.h)().inventoryNavigation) {
              if (this.lastRect) {
                const xx = JH(this.lastRect);
                this.pointer = {
                  x: xx.x,
                  y: xx.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const xx = this.lastRect ? JH(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: xx.x,
            y: xx.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Bx.hide()
        }
        hoverAtPointer() {
          var xx;
          const Hx = fH(this.pointer, this.getTargets().targets);
          this.focusTarget = Hx, (null === Hx || void 0 === Hx ? void 0 : Hx.element) !== this.focused && (this.focused = null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.element) && void 0 !== xx ? xx : null, Hx && (this.panelMemory.set(Hx.panel, Hx.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(xx, Hx) {
          const Ox = this.focusTarget,
            rx = Ox && (0, ix.h)().cursorMagnetism ? JH(NH(Ox)) : null;
          this.pointer = zx(this.pointer, {
            stick: xx.leftStick,
            moveDeadzone: (0, ix.h)().moveDeadzone,
            dpad: Hx,
            dtMs: xx.dtMs,
            cursorSpeedPercent: (0, ix.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: rx
            }
          })
        }
        move(xx) {
          this.targets.revalidate();
          const Hx = this.currentTarget();
          Hx && this.setFocus(IH(Hx, this.getTargets().targets, xx))
        }
        step(xx) {
          const Hx = this.pointer;
          if (Hx && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((xx, Hx, Ox) => {
            var rx;
            const Kx = {
              key: "",
              rect: {
                left: xx.x,
                top: xx.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (rx = IH(Kx, Hx, Ox)) && void 0 !== rx ? rx : jH(xx, Hx)
          })(Hx, this.getTargets().targets, xx));
          this.move(xx)
        }
        isNavButton(xx) {
          return !kH.some((Hx => (0, Dx.j)(Hx) === xx)) && !(xx === (0, Dx.j)("inventory") && xO())
        }
        handleNavigation(xx, Hx) {
          const Ox = (0, ix.h)().inventoryNavigation,
            rx = {
              x: 0,
              y: 0
            };
          let Kx = null;
          for (const tx of Ix.C) {
            const hx = this.isNavButton(tx) && xx.isHeld(tx);
            hx && (rx.x += gH[tx].x, rx.y += gH[tx].y), this.dpadTimers.get(tx).update(hx, Hx) && "cursor" !== Ox && (Kx ??= tx)
          }
          const hx = this.stickGate.update(xx.leftStick, (0, ix.h)().moveDeadzone);
          if (Kx && (this.step(Kx), this.stickGate.lock()), "slot" !== Ox) {
            const Hx = ((xx, Hx, Ox, rx) => "hybrid" !== xx ? "cursor" === xx : !rx && (Hx || Ox))(Ox, null !== this.pointer, hx, null !== Kx);
            return Hx && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(xx, "cursor" === Ox ? rx : {
              x: 0,
              y: 0
            }))
          }
          const cx = (0, Ix.m)(xx.leftStick, (0, ix.h)().moveDeadzone),
            Jx = this.stickRepeat.update(hx ? (0, Ix.kb)(cx) : null, Hx);
          Jx && this.move(Jx)
        }
        applyCategoryPlace() {
          const xx = this.placeAfterCategory;
          if (!xx) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Hx = jH(JH(xx.rect), this.getTargets().targets, (Hx => Hx.scrollGroup === xx.scrollGroup));
          this.setFocus(Hx, !1)
        }
        applyFocusRequest() {
          const xx = (0, kx.t)();
          xx && (this.targets.invalidate(), this.setFocus((0, kx.d)(this.getTargets().targets, xx)))
        }
        handlePanels(xx) {
          var Hx, Ox, rx;
          const Kx = xx.wasPressed((0, Dx.j)("inventoryPanelPrevious")),
            hx = xx.wasPressed((0, Dx.j)("inventoryPanelNext"));
          if (!Kx && !hx) return;
          const {
            targets: cx
          } = this.getTargets(), Jx = (tx = ((xx, Hx) => {
            const Ox = [];
            for (const Kx of xx) Kx.visible && !Ox.includes(Kx.panel) && Ox.push(Kx.panel);
            const rx = xx => {
              const rx = Hx.indexOf(xx);
              return -1 === rx ? Hx.length + Ox.indexOf(xx) : rx
            };
            return Ox.sort(((xx, Hx) => rx(xx) - rx(Hx)))
          })(cx, FH), Sx = null !== (Hx = null === (Ox = this.focusTarget) || void 0 === Ox ? void 0 : Ox.panel) && void 0 !== Hx ? Hx : null, ox = hx ? 1 : -1, 0 === tx.length ? null : tx[tH(null === Sx ? -1 : tx.indexOf(Sx), tx.length, ox)]);
          var tx, Sx, ox;
          if (null === Jx) return;
          const ix = this.panelMemory.get(Jx),
            Xx = cx.filter((xx => xx.panel === Jx)),
            Ix = null !== (rx = Xx.find((xx => xx.element === ix && xx.visible))) && void 0 !== rx ? rx : OO(Xx, (0, kx.h)());
          this.setFocus(Ix)
        }
        handlePaging(xx, Hx) {
          const Ox = (0, Dx.j)("menuPageUp"),
            rx = (0, Dx.j)("menuPageDown"),
            Kx = this.pageUpTimer.update(xx.isHeld(Ox), Hx),
            hx = this.pageDownTimer.update(xx.isHeld(rx), Hx);
          if (!Kx && !hx) return;
          const cx = hx ? 1 : -1;
          if (!xx.wasPressed(hx ? rx : Ox) && this.hasCategories) return;
          if ((xx => {
              const Hx = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Hx.length) return !1;
              const Ox = Hx.findIndex((xx => xx.classList.contains("Selected"))),
                rx = Hx[tH(Ox, Hx.length, xx)];
              return (0, Vx.l)(rx, (0, Vx.z)(rx)), !0
            })(cx)) {
            var Jx, tx;
            this.targets.invalidate();
            const xx = null !== (Jx = null === (tx = this.focusTarget) || void 0 === tx ? void 0 : tx.scrollGroup) && void 0 !== Jx ? Jx : null,
              Hx = this.readFocusRect();
            return void(this.placeAfterCategory = null !== xx && Hx && !this.pointer ? {
              rect: Hx,
              scrollGroup: xx
            } : null)
          }
          const {
            targets: Sx
          } = this.getTargets(), ox = this.currentTarget(), ix = ox && lH(ox) ? ox : Sx.find((xx => lH(xx) && xx.visible));
          if (!ix) return;
          const Xx = ((xx, Hx, Ox, rx) => {
            if (null === xx.scrollGroup) return null;
            const Kx = JH(xx.rect),
              hx = Kx.x,
              cx = Kx.y + ("Down" === Ox ? rx : -rx);
            let Jx = null,
              tx = 1 / 0;
            for (const Sx of Hx) {
              if (Sx.scrollGroup !== xx.scrollGroup || Sx.key === xx.key) continue;
              const Hx = JH(Sx.rect);
              if ("Down" === Ox ? Hx.y <= Kx.y : Hx.y >= Kx.y) continue;
              const rx = Math.hypot(Hx.x - hx, Hx.y - cx);
              rx < tx && (Jx = Sx, tx = rx)
            }
            return Jx
          })(ix, Sx, cx > 0 ? "Down" : "Up", ix.scrollContainer.clientHeight);
          this.setFocus(null !== Xx && void 0 !== Xx ? Xx : ix)
        }
        handleScroll(xx) {
          var Hx, Ox, rx, Kx, hx, cx;
          if (!this.scroller.isScrolling(xx.rightStick)) return void this.scroller.reset();
          const {
            targets: Jx
          } = this.getTargets(), tx = this.pointer, Sx = !tx && this.focusTarget && lH(this.focusTarget) ? this.focusTarget.scrollContainer : null, Dx = tx && (null === (Hx = Jx.find((xx => xx.clip && AH(xx.clip, tx)))) || void 0 === Hx ? void 0 : Hx.scrollContainer), ox = null !== (Ox = null !== (rx = null !== (Kx = this.scroller.current()) && void 0 !== Kx ? Kx : Dx) && void 0 !== rx ? rx : Sx) && void 0 !== Ox ? Ox : null === (hx = Jx.find(lH)) || void 0 === hx ? void 0 : hx.scrollContainer;
          if (!ox || !this.scroller.step(ox, xx.rightStick, xx.dtMs)) return;
          this.targets.scrolled(ox);
          const ix = tx || (null === (cx = this.focusTarget) || void 0 === cx ? void 0 : cx.scrollContainer) !== ox ? null : this.readFocusRect();
          if (!ix) return;
          const Xx = sx(ox),
            Ix = JH(ix);
          if (Ix.y < Xx.top || Ix.y > Xx.bottom) {
            const xx = this.focusTarget.scrollGroup,
              Hx = jH(Ix, this.getTargets().targets, (Hx => Hx.scrollGroup === xx));
            this.setFocus(Hx, !1)
          }
        }
        focusContext(xx) {
          const {
            kind: Hx,
            idx: Ox
          } = this.focused ? MH(this.focused) : {
            kind: null,
            idx: null
          }, rx = this.focused ? GH(this.focused) : null, Kx = rx ? (0, wH.e)(rx) : null;
          return {
            kind: Hx,
            idx: Ox,
            actionElement: rx,
            press: Kx,
            hasPress: null !== Kx,
            hasBack: !(null === Kx || void 0 === Kx || !Kx.back),
            holding: xx.isHolding(),
            slotHasItem: null !== Ox && xx.hasItemAt(Ox)
          }
        }
        handleButtons(xx, Hx, Ox) {
          var rx, Kx;
          if (!this.activePress || xx.isHeld(this.activePress.button) && (rx = this.activePress.target, Kx = this.focused, null !== rx.recipe ? bH(Kx).recipe === rx.recipe : Kx === rx.element) || this.releasePress(), this.scrollStickClick.update(xx.rightStick, Hx), !this.handleHotbarPick(xx, Ox)) {
            for (const [rx, Kx] of CH) {
              const hx = (0, Dx.j)(Kx);
              if (!xx.wasPressed(hx) || "openButton" === rx && !xO()) continue;
              if ("RS" === hx && !this.scrollStickClick.allowsClick(Hx)) continue;
              const cx = this.focusContext(Ox),
                Jx = gx(rx, cx);
              Jx && this.runIntent(Jx, cx, hx, Ox)
            }
            this.handleDrop(xx, Hx, Ox)
          }
        }
        handleHotbarPick(xx, Hx) {
          const Ox = this.hotbarPick;
          if (!Ox) return !1;
          const rx = xx.wasPressed((0, Dx.j)("inventoryPrimary")) || xx.wasPressed((0, Dx.j)("inventoryHotbarSwap"));
          if (!rx && !xx.wasPressed((0, Dx.j)("inventoryClose")) && !Hx.isHolding()) return !(xx.wasPressed((0, Dx.j)("inventory")) && xO());
          const Kx = this.focusTarget;
          rx && "hotbar" === (null === Kx || void 0 === Kx ? void 0 : Kx.panel) && null !== Kx.idx && Kx.idx !== Ox.idx && (Hx.swapWithHotbar(Kx.idx, Ox.idx), this.afterAction()), this.hotbarPick = null;
          const hx = Ox.element.isConnected ? this.getTargets().byElement.get(Ox.element) : void 0;
          return hx && this.setFocus(hx), !0
        }
        startHotbarPick(xx) {
          var Hx;
          const {
            targets: Ox,
            byElement: rx
          } = this.getTargets(), Kx = document.querySelector(ZH), hx = null !== (Hx = Kx && rx.get(Kx)) && void 0 !== Hx ? Hx : Ox.find((xx => "hotbar" === xx.panel));
          hx && this.focused && (this.hotbarPick = {
            idx: xx,
            element: this.focused
          }, this.setFocus(hx))
        }
        focusKey() {
          return this.focused ? OH(this.focused) : null
        }
        handleDrop(xx, Hx, Ox) {
          const rx = (0, Dx.j)("inventoryDrop");
          if (xx.wasPressed(rx)) {
            const xx = (Kx = this.focusContext(Ox)).holding ? {
              kind: "UJ"
            } : "slot" === Kx.kind && Kx.slotHasItem && null !== Kx.idx ? {
              kind: "slot",
              idx: Kx.idx
            } : null;
            return void(xx && (this.dropFrom(xx, !1, Ox), this.dropLatch.press(xx, this.focusKey(), Hx, Nx.d[(0, ix.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Kx;
          const hx = this.dropLatch.update(xx.isHeld(rx), this.focusKey(), Hx);
          hx && ((xx, Hx, Ox) => "UJ" === xx.kind ? Hx : !Hx && Ox(xx.idx))(hx, Ox.isHolding(), Ox.hasItemAt) && (this.dropFrom(hx, !0, Ox), this.afterAction())
        }
        dropFrom(xx, Hx, Ox) {
          "UJ" === xx.kind ? Ox.dropHeld(Hx, this.slotPoint()) : Ox.dropSlot(xx.idx, Hx)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (xx => {
            const Hx = JH(xx);
            return {
              clientX: Hx.x,
              clientY: Hx.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(xx, Hx, Ox, rx) {
          const Kx = Hx.idx,
            hx = Hx.actionElement;
          switch (hx && HO.has(xx) && (0, Ax.C)(hx), xx) {
            case "slotPrimary":
              rx.primary(Kx, this.slotPoint());
              break;
            case "slotSecondary":
              rx.secondary(Kx, this.slotPoint());
              break;
            case "slotQuickMove":
              rx.quickMove(Kx, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Kx);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Hx.press, "pressPrimary" === xx ? "primary" : "secondary", Ox);
              break;
            case "click":
              (0, Vx.l)(hx, (0, Vx.z)(hx));
              break;
            case "openKeyboard":
              (0, Vx.K)(hx) && (0, Vx.G)(hx);
              break;
            case "pressBack":
              Hx.press.back();
              break;
            case "cancel":
              rx.cancel();
              break;
            case "close":
              return this.releasePress(), void rx.close()
          }
          this.afterAction()
        }
        startPress(xx, Hx, Ox) {
          this.releasePress(), xx.press(Hx) && (this.activePress = {
            handlers: xx,
            button: Ox,
            target: bH(this.focused)
          })
        }
        releasePress() {
          var xx, Hx, Ox;
          null === (xx = this.activePress) || void 0 === xx || null === (Hx = (Ox = xx.handlers).release) || void 0 === Hx || Hx.call(Ox), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(xx) {
          ((xx, Hx) => {
            var Ox, rx, Kx, hx, cx, Jx;
            return xx.showing === Hx.showing && xx.kind === Hx.kind && xx.holding === Hx.holding && xx.slotHasItem === Hx.slotHasItem && (null === (Ox = xx.pressHints) || void 0 === Ox ? void 0 : Ox.primary) === (null === (rx = Hx.pressHints) || void 0 === rx ? void 0 : rx.primary) && (null === (Kx = xx.pressHints) || void 0 === Kx ? void 0 : Kx.secondary) === (null === (hx = Hx.pressHints) || void 0 === hx ? void 0 : hx.secondary) && (null === (cx = xx.pressHints) || void 0 === cx ? void 0 : cx.back) === (null === (Jx = Hx.pressHints) || void 0 === Jx ? void 0 : Jx.back) && xx.hasCategories === Hx.hasCategories && xx.hasList === Hx.hasList && xx.openButtonCloses === Hx.openButtonCloses && xx.steppingSlots === Hx.steppingSlots && xx.hotbarPicking === Hx.hotbarPicking && xx.quickMoveToHotbar === Hx.quickMoveToHotbar && xx.dropStackHold === Hx.dropStackHold
          })(xx, this.state) || (this.state = xx, Sx.j.ao(pH.f, xx))
        }
      },
      hO = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var cO = Ox(10170),
      JO = Ox(390),
      tO = Ox(1975),
      SO = Ox(9642);
    const DO = "[data-pad-secondary]",
      oO = xx => xx instanceof HTMLElement && (0, yx.q)(xx) && !(0, yx.s)(xx),
      iO = xx => {
        const Hx = xx.querySelector(DO);
        if (Hx && oO(Hx)) return Hx;
        for (const Kx of null !== (Ox = null === (rx = xx.parentElement) || void 0 === rx ? void 0 : rx.children) && void 0 !== Ox ? Ox : []) {
          var Ox, rx;
          if (Kx !== xx && Kx.matches(DO) && oO(Kx)) return Kx
        }
        return null
      },
      XO = (xx, Hx, Ox, rx) => Math.max(0, Math.max(xx, Ox) - Math.min(Hx, rx)),
      IO = (xx, Hx, Ox, rx) => Math.max(0, Math.min(Hx, rx) - Math.max(xx, Ox)),
      jO = (xx, Hx, Ox) => {
        const rx = (xx.left + xx.right) / 2,
          Kx = (xx.top + xx.bottom) / 2,
          hx = (Hx.left + Hx.right) / 2,
          cx = (Hx.top + Hx.bottom) / 2;
        if ("Left" === Ox || "Right" === Ox) {
          const Jx = "Right" === Ox ? 1 : -1;
          return {
            forwardGap: "Right" === Ox ? Hx.left - xx.right : xx.left - Hx.right,
            centreForward: (hx - rx) * Jx,
            sidewaysGap: XO(xx.top, xx.bottom, Hx.top, Hx.bottom),
            sidewaysOverlap: IO(xx.top, xx.bottom, Hx.top, Hx.bottom),
            centreSideways: Math.abs(cx - Kx),
            startSideways: Math.abs(Hx.top - xx.top),
            fromSidewaysSize: xx.bottom - xx.top,
            toSidewaysSize: Hx.bottom - Hx.top,
            toLength: Hx.right - Hx.left
          }
        }
        const Jx = "Down" === Ox ? 1 : -1;
        return {
          forwardGap: "Down" === Ox ? Hx.top - xx.bottom : xx.top - Hx.bottom,
          centreForward: (cx - Kx) * Jx,
          sidewaysGap: XO(xx.left, xx.right, Hx.left, Hx.right),
          sidewaysOverlap: IO(xx.left, xx.right, Hx.left, Hx.right),
          centreSideways: Math.abs(hx - rx),
          startSideways: Math.abs(Hx.left - xx.left),
          fromSidewaysSize: xx.right - xx.left,
          toSidewaysSize: Hx.right - Hx.left,
          toLength: Hx.bottom - Hx.top
        }
      },
      NO = xx => xx.centreForward > .5 && xx.forwardGap >= -xx.toLength / 2,
      AO = xx => {
        const Hx = xx.sidewaysOverlap > 0 ? 0 : 2 * xx.fromSidewaysSize,
          Ox = xx.fromSidewaysSize > 1.5 * xx.toSidewaysSize ? xx.startSideways : xx.centreSideways;
        return Math.max(0, xx.forwardGap) + 3 * xx.sidewaysGap + Hx + .1 * Ox
      },
      fO = (xx, Hx) => IO(xx.top, xx.bottom, Hx.top, Hx.bottom) > 0 || Hx.bottom - Hx.top > Hx.right - Hx.left,
      TO = (xx, Hx, Ox, rx, Kx, hx) => {
        const cx = Kx ? PO(xx, Hx, Ox, Kx) : new Set,
          Jx = WO(xx, Hx, Ox, cx);
        return Jx < 0 && cx.size > 0 && hx ? aO(xx, Hx, Ox, hx) : rx && Jx >= 0 ? zO(xx, Hx, Ox, rx, Jx, cx) : Jx
      },
      aO = (xx, Hx, Ox, rx) => {
        const Kx = new Set,
          hx = WO(xx, Hx, "Up", Kx) >= 0,
          cx = WO(xx, Hx, "Down", Kx) >= 0,
          Jx = new Set;
        return Hx.forEach(((Hx, Ox) => {
          const Kx = Hx.top + Hx.bottom < xx.top + xx.bottom;
          rx[Ox] && !(Kx ? hx : cx) || Jx.add(Ox)
        })), WO(xx, Hx, Ox, Jx)
      },
      PO = (xx, Hx, Ox, rx) => {
        const Kx = new Set;
        return "Left" !== Ox && "Right" !== Ox || Hx.forEach(((Hx, Ox) => {
          rx[Ox] && IO(xx.top, xx.bottom, Hx.top, Hx.bottom) <= 0 && Kx.add(Ox)
        })), Kx
      },
      zO = (xx, Hx, Ox, rx, Kx, hx) => {
        const cx = jO(xx, Hx[Kx], Ox).forwardGap;
        let Jx = Kx,
          tx = rx[Kx],
          Sx = 1 / 0;
        return Hx.forEach(((Hx, Dx) => {
          const ox = rx[Dx];
          if (hx.has(Dx) || ox < tx || ox === tx && Jx === Kx) return;
          const ix = jO(xx, Hx, Ox);
          if (!NO(ix) || ix.forwardGap < 0 || ix.forwardGap >= cx) return;
          const Xx = AO(ix);
          (ox > tx || Xx < Sx) && (Jx = Dx, tx = ox, Sx = Xx)
        })), Jx
      },
      WO = (xx, Hx, Ox, rx) => {
        let Kx = -1,
          hx = 1 / 0;
        if (Hx.forEach(((Hx, cx) => {
            const Jx = ((xx, Hx, Ox) => {
              const rx = jO(xx, Hx, Ox);
              if (!NO(rx)) return null;
              const Kx = Math.max(0, rx.forwardGap);
              return rx.sidewaysOverlap <= 0 && rx.sidewaysGap > 2 * (Kx + 1) ? null : AO(rx)
            })(xx, Hx, Ox);
            null !== Jx && Jx < hx && !rx.has(cx) && (hx = Jx, Kx = cx)
          })), Kx < 0) return -1;
        const cx = Hx[Kx],
          Jx = jO(xx, cx, Ox).forwardGap;
        let tx = Jx,
          Sx = Kx;
        return Hx.forEach(((Hx, hx) => {
          if (hx === Kx || rx.has(hx) || !((xx, Hx, Ox) => {
              const rx = "Left" === Ox || "Right" === Ox,
                Kx = rx ? IO(xx.top, xx.bottom, Hx.top, Hx.bottom) : IO(xx.left, xx.right, Hx.left, Hx.right),
                hx = rx ? Math.min(xx.bottom - xx.top, Hx.bottom - Hx.top) : Math.min(xx.right - xx.left, Hx.right - Hx.left);
              return Kx > 0 && Kx >= hx / 2
            })(Hx, cx, Ox)) return;
          const Dx = jO(xx, Hx, Ox);
          NO(Dx) && Dx.forwardGap + Dx.toLength <= Jx + 1 && Dx.forwardGap < tx && (tx = Dx.forwardGap, Sx = hx)
        })), Sx
      },
      YO = (xx, Hx) => {
        let Ox = -1,
          rx = 1 / 0;
        return Hx.forEach(((Hx, Kx) => {
          const hx = Math.max(Hx.left - xx.x, 0, xx.x - Hx.right),
            cx = Math.max(Hx.top - xx.y, 0, xx.y - Hx.bottom),
            Jx = Math.hypot(hx, cx);
          Jx < rx && (rx = Jx, Ox = Kx)
        })), Ox
      },
      FO = (xx, Hx) => {
        const Ox = Math.min(xx.bottom - xx.top, Hx.bottom - Hx.top) / 2;
        return Math.abs(xx.top - Hx.top) > Ox ? xx.top - Hx.top : xx.left - Hx.left
      },
      uO = xx => {
        let Hx = -1;
        for (let Ox = 0; Ox < xx.length; Ox++)(Hx < 0 || FO(xx[Ox], xx[Hx]) < 0) && (Hx = Ox);
        return Hx
      };
    var dO = Ox(2031),
      GO = Ox(10177),
      bO = Ox(10180);
    const MO = xx => {
        if ("death" !== xx || "inGame" !== tx.b.get("gameState") || "off" === (0, ix.h)().quickChat || null === (0, dO.d)()) return !1;
        const Hx = (0, Dx.j)("chat");
        return Hx !== (0, Dx.j)("menuConfirm") && Hx !== (0, Dx.j)("menuBack")
      },
      QO = new GO.c;
    var mO = Ox(5300),
      sO = Ox(10186),
      nO = Ox(10191);
    const lO = xx => {
        let Hx = null;
        for (const Ox of xx.querySelectorAll("[data-pad-tabs]"))(0, yx.q)(Ox) && (!Hx || Number(Ox.dataset.padTabs) < Number(Hx.dataset.padTabs)) && (Hx = Ox);
        return Hx
      },
      eO = (xx, Hx, Ox, rx) => {
        xx.focusWhenFound((() => {
          const Kx = xx.pickInitial(Hx);
          if (Kx && !Ox.has(Kx) && (null === rx || void 0 === rx || !rx.contains(Kx))) return Kx;
          const hx = ((xx, Hx) => {
              const Ox = Hx => xx.getEnabledCandidates(Hx).filter((xx => !xx.closest("[data-pad-tabs]")));
              for (const rx of (0, yx.j)(Hx)) {
                const xx = Ox(rx);
                if (xx.length > 0) return xx
              }
              return Ox(Hx)
            })(xx, Hx).filter((xx => !Ox.has(xx))),
            cx = uO(hx.map((xx => xx.getBoundingClientRect())));
          return cx >= 0 ? hx[cx] : null
        }), 3e3)
      },
      pO = (xx, Hx, Ox, rx) => {
        var Kx;
        const hx = ((xx, Hx) => {
          if (0 === xx.length) return null;
          const Ox = xx.findIndex((xx => "true" === xx.dataset.padSelected));
          return Ox < 0 ? Hx > 0 ? xx[0] : xx[xx.length - 1] : xx[(Ox + Hx + xx.length) % xx.length]
        })([...Ox.querySelectorAll("[data-pad-tab]")].filter((xx => (0, yx.q)(xx) && !(0, yx.s)(xx))), rx);
        if (!hx) return;
        const cx = null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.getFocused()) && void 0 !== Kx ? Kx : null,
          Jx = !(null === cx || void 0 === cx || !cx.isConnected) && Ox.contains(cx),
          tx = xx && !Jx ? new Set(xx.getEnabledCandidates(Hx)) : null;
        (0, Vx.e)(hx), xx && (tx ? eO(xx, Hx, tx, Ox) : xx.setFocus(hx, {
          byUser: !0
        }))
      },
      EO = xx => {
        var Hx;
        const Ox = sx(null !== (Hx = dx(xx, "x")) && void 0 !== Hx ? Hx : xx),
          rx = (0, yx.g)(xx).filter((xx => !(0, yx.s)(xx))),
          Kx = rx.filter((xx => nx(xx.getBoundingClientRect(), Ox)));
        return (Kx.length > 0 ? Kx : rx).sort(((xx, Hx) => FO(xx.getBoundingClientRect(), Hx.getBoundingClientRect())))
      },
      RO = (xx, Hx, Ox) => {
        const rx = [...Hx.querySelectorAll("[data-pad-row]")].filter(yx.q),
          Kx = xx.getFocused(),
          hx = Kx ? rx.findIndex((xx => xx.contains(Kx))) : -1;
        let cx = 0,
          Jx = Ox > 0 ? 0 : rx.length - 1;
        if (hx >= 0 && Kx) cx = Math.max(0, EO(rx[hx]).indexOf(Kx)), Jx = hx + Ox;
        else if (Kx) {
          const xx = Kx.getBoundingClientRect(),
            Hx = rx.map((Hx => {
              const rx = Hx.getBoundingClientRect();
              return Ox > 0 ? rx.top >= xx.top : rx.bottom <= xx.bottom
            }));
          Jx = Ox > 0 ? Hx.indexOf(!0) : Hx.lastIndexOf(!0)
        }
        for (let tx = Jx; tx >= 0 && tx < rx.length; tx += Ox) {
          const Hx = EO(rx[tx]);
          if (Hx.length > 0) return void xx.setFocus(Hx[Math.min(cx, Hx.length - 1)], {
            byUser: !0
          })
        }
      },
      UO = (xx, Hx, Ox) => {
        var rx, Kx;
        const hx = null !== (rx = null === xx || void 0 === xx ? void 0 : xx.getFocused()) && void 0 !== rx ? rx : null,
          cx = null !== hx && void 0 !== hx && hx.closest("[data-pad-row]") ? "x" : "y",
          Jx = null !== (Kx = hx ? dx(hx, cx, Hx) : null) && void 0 !== Kx ? Kx : bx(Hx, cx);
        if (!Jx) return;
        const tx = hx ? (0, Vx.z)(hx) : null;
        if (mx(Jx, cx, Ox * ("y" === cx ? Jx.clientHeight : Jx.clientWidth) * .85), !xx || !tx) return;
        const Sx = sx(Jx),
          Dx = xx.getEnabledCandidates(Hx).filter((xx => Jx.contains(xx) && nx(xx.getBoundingClientRect(), Sx))),
          ox = YO(tx, Dx.map((xx => xx.getBoundingClientRect())));
        ox >= 0 && xx.setFocus(Dx[ox], {
          scroll: !1,
          byUser: !0
        })
      };
    let qO = null;
    const LO = (xx, Hx) => {
        var Ox, rx;
        const Kx = Hx.querySelector("[data-pad-friends-column]"),
          hx = xx.getFocused();
        if (!Kx || !hx || !Kx.contains(hx)) return !1;
        const cx = xx.getEnabledCandidates(Hx).filter((xx => !Kx.contains(xx))),
          Jx = YO((0, Vx.z)(hx), cx.map((xx => xx.getBoundingClientRect()))),
          tx = null === (Ox = qO) || void 0 === Ox ? void 0 : Ox.deref();
        return xx.setFocus(null !== tx && void 0 !== tx && tx.isConnected ? tx : null !== (rx = cx[Jx]) && void 0 !== rx ? rx : null, {
          byUser: !0
        }), !0
      },
      VO = xx => {
        const Hx = (0, Dx.j)(xx);
        return (0, Ix.F)(Hx) || SO.t.some((xx => (0, Dx.j)(xx) === Hx)) ? null : Hx
      },
      wO = (xx, Hx) => {
        const Ox = VO(Hx);
        return null !== Ox && xx.wasPressed(Ox)
      },
      BO = function(xx, Hx, Ox) {
        let rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Kx = (xx => {
            var Hx, Ox;
            return null !== (Hx = null === (Ox = lO(xx)) || void 0 === Ox ? void 0 : Ox.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Hx ? Hx : null
          })(Hx),
          hx = xx && Kx ? new Set(xx.getEnabledCandidates(Hx)) : null;
        (0, cO.e)(), Ox === JO.m.SETTINGS && (0, tO.f)(tx.b.get("openEverythingMenuName")) ? tx.b.set({
          openEverythingMenuName: Ox
        }) : (0, tO.G)((0, nO.c)("padMenuShortcut"), Ox, rx), xx && hx && Kx && eO(xx, Hx, hx, Kx.closest("[data-pad-tabs]"))
      },
      ZO = xx => null !== xx.closest(".Dropdown-root") || null !== xx.querySelector(".Dropdown-root.is-open"),
      gO = xx => null !== (0, sO.c)() && "popup" !== xx.layer.kind && !lO(xx.root) && !ZO(xx.root),
      CO = (0, jx.d)(Ix.db),
      kO = (0, jx.d)(Ix.db),
      yO = (xx, Hx, Ox) => {
        if (((xx, Hx) => {
            const Ox = (0, Dx.j)("chat");
            return MO(Hx) && xx.isHeld(Ox) ? "hold" === QO.update(xx.wasPressed(Ox), xx.isHeld(Ox), performance.now(), Nx.d[(0, ix.h)().tapHoldTime].wheelMs) && (ox.b.consumeButton(Ox), Sx.j.ao(bO.q), !0) : (QO.release(), !1)
          })(Hx, Ox.layer.kind)) return !0;
        const rx = Ox.root;
        for (const [cx, Jx] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Hx.wasPressed((0, Dx.j)(cx))) {
            const Hx = ZO(rx) ? null : lO(rx);
            if (Hx) pO(xx, rx, Hx, Jx);
            else if (gO(Ox)) {
              var Kx;
              const Hx = xx ? new Set(xx.getEnabledCandidates(rx)) : null;
              null !== (Kx = (0, sO.c)()) && void 0 !== Kx && Kx(Jx) && xx && Hx && eO(xx, rx, Hx, null)
            } else xx && RO(xx, rx, Jx);
            return !0
          } for (const [cx, Jx, tx] of [
            ["menuPageUp", -1, CO],
            ["menuPageDown", 1, kO]
          ]) {
          const Ox = (0, Dx.j)(cx);
          if (Hx.wasPressed(Ox) && tx.reset(), tx.update(Hx.isHeld(Ox), performance.now())) return UO(xx, rx, Jx), !0
        }
        const hx = "popup" === Ox.layer.kind;
        return wO(Hx, "pause") ? (hx || (0, tO.n)() && "menu" !== Ox.layer.kind || BO(xx, rx, (0, tO.n)() ? JO.m.SETTINGS : (0, mO.b)()), !0) : !!wO(Hx, "leaderboard") && ("home" === Ox.layer.kind ? (xx => {
          const Hx = [...xx.querySelectorAll("[data-pad-notifications]")].find(yx.q);
          Hx && (0, Vx.e)(Hx)
        })(rx) : hx || BO(xx, rx, JO.m.LOBBY_LEADERBOARD, "inGame" === tx.b.get("gameState")), !0)
      },
      vO = (xx, Hx, Ox) => {
        if (yO(xx, Hx, Ox)) return !0;
        const rx = "home" === Ox.layer.kind;
        if (Hx.wasPressed((0, Dx.j)("menuSecondary"))) {
          const Hx = xx.getFocused(),
            Kx = Hx ? iO(Hx) : null;
          if (Kx) return (0, Vx.e)(Kx), !0;
          if (rx) {
            const Hx = Ox.root.querySelector("[data-pad-search] input");
            return Hx && (0, yx.r)(Hx, Ox.root) ? (xx.setFocus(Hx, {
              byUser: !0
            }), (0, Vx.e)(Hx)) : tx.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!rx || !wO(Hx, "inventory")) && (((xx, Hx) => {
          var Ox, rx;
          const Kx = Hx.querySelector("[data-pad-friends-column]");
          if (!Kx || !(0, yx.q)(Kx)) return void(0, tO.G)((0, nO.c)("padMenuShortcut"), JO.m.SOCIAL);
          if (LO(xx, Hx)) return;
          const hx = null !== (Ox = null === (rx = Kx.querySelector("[data-pad-friends-start]")) || void 0 === rx ? void 0 : rx.getBoundingClientRect().top) && void 0 !== Ox ? Ox : -1 / 0,
            cx = xx.getEnabledCandidates(Kx),
            Jx = cx.filter((xx => xx.getBoundingClientRect().top >= hx)),
            tx = Jx.length > 0 ? Jx : cx,
            Sx = uO(tx.map((xx => xx.getBoundingClientRect())));
          xx.setFocus(Sx >= 0 ? tx[Sx] : null, {
            byUser: !0
          })
        })(xx, Ox.root), !0)
      },
      xr = xx => {
        var Hx, Ox, rx;
        const Kx = (0, Vx.A)(xx);
        if (null !== Kx) return Kx;
        const hx = (null !== (Hx = null !== (Ox = null !== (rx = xx.getAttribute("aria-label")) && void 0 !== rx ? rx : xx.getAttribute("title")) && void 0 !== Ox ? Ox : xx.textContent) && void 0 !== Hx ? Hx : "").replace(/\s+/g, " ").trim();
        return hx ? `${xx.tagName}:${hx.slice(0,100)}` : null
      };
    class Hr {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(xx) {
        const Hx = this.history.indexOf(xx);
        if (Hx >= 0) {
          for (const xx of this.history.splice(Hx + 1)) this.remembered.delete(xx);
          return !0
        }
        return this.remembered.delete(xx), this.history.push(xx), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(xx) {
        this.remembered.delete(xx);
        const Hx = this.history.indexOf(xx);
        Hx >= 0 && this.history.splice(Hx, 1)
      }
      remember(xx, Hx, Ox, rx) {
        const Kx = xr(Hx),
          hx = (0, Vx.A)(Hx),
          cx = null !== hx && ((xx, Hx) => {
            let Ox = 0;
            for (const rx of xx.querySelectorAll("[data-pad-key], [href]"))
              if ((rx.getAttribute("data-pad-key") === Hx || rx.getAttribute("href") === Hx) && (Ox++, Ox > 1)) return !0;
            return !1
          })(Ox, hx) ? Math.max(0, this.twins(rx(), hx).indexOf(Hx)) : 0;
        this.remembered.set(xx, {
          element: new WeakRef(Hx),
          identity: Kx,
          ordinal: cx
        })
      }
      has(xx) {
        return this.remembered.has(xx)
      }
      recall(xx, Hx) {
        var Ox, rx;
        const Kx = this.remembered.get(xx);
        if (!Kx) return null;
        const hx = Kx.element.deref();
        if (hx && Hx.includes(hx)) return hx;
        if (null === Kx.identity) return null;
        const cx = this.twins(Hx, Kx.identity);
        return null !== (Ox = null !== (rx = cx[Kx.ordinal]) && void 0 !== rx ? rx : cx[0]) && void 0 !== Ox ? Ox : null
      }
      twins(xx, Hx) {
        return xx.filter((xx => xr(xx) === Hx))
      }
    }
    var Or = Ox(1468);
    const rr = xx => {
        const Hx = [];
        let Ox = xx;
        for (; Ox && Ox !== document.body;) {
          const xx = getComputedStyle(Ox).zIndex;
          "auto" !== xx && Hx.push(Number(xx) || 0), Ox = Ox.parentElement
        }
        return Hx.reverse()
      },
      Kr = (xx, Hx) => {
        const Ox = ((xx, Hx) => {
          const Ox = Math.max(xx.length, Hx.length);
          for (let hx = 0; hx < Ox; hx++) {
            var rx, Kx;
            const Ox = (null !== (rx = xx[hx]) && void 0 !== rx ? rx : 0) - (null !== (Kx = Hx[hx]) && void 0 !== Kx ? Kx : 0);
            if (0 !== Ox) return Ox
          }
          return 0
        })(rr(xx), rr(Hx));
        if (0 !== Ox) return Ox > 0;
        if (xx.contains(Hx)) return !1;
        if (Hx.contains(xx)) return !0;
        const rx = xx.compareDocumentPosition(Hx);
        return !!(rx & Node.DOCUMENT_POSITION_PRECEDING) || !(rx & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      hr = (xx, Hx) => {
        var Ox;
        return null !== (Ox = Kr(xx.root, Hx.root)) && void 0 !== Ox ? Ox : xx.order > Hx.order
      },
      cr = (xx, Hx) => Hx.some((Hx => !Hx.contains(xx) && !xx.contains(Hx) && !0 === Kr(Hx, xx)));
    let Jr = null,
      tr = null,
      Sr = -1;
    const Dr = () => {
        var xx;
        const Hx = null === (xx = document.timeline) || void 0 === xx ? void 0 : xx.currentTime,
          Ox = "number" === typeof Hx ? Hx : null;
        if (null !== Ox && Ox === tr && Sr === (0, Or.b)()) return Jr;
        let rx = null;
        const Kx = [],
          hx = [...document.querySelectorAll("[data-pad-covers]")].filter(yx.q);
        for (const cx of (0, Or.e)()) {
          const xx = cx.getRoot(),
            Hx = !!xx && (0, yx.q)(xx) && !cr(xx, hx);
          if (cx.shown && !Hx && Kx.push(cx), cx.shown = Hx, !xx || !Hx) continue;
          const Ox = {
            layer: cx,
            root: xx,
            order: cx.order
          };
          rx && !hr(Ox, rx) || (rx = Ox)
        }
        Jr = rx, tr = Ox, Sr = (0, Or.b)();
        for (const cx of Kx)(0, Or.h)(cx);
        return Jr
      },
      or = () => {
        const xx = Dr();
        return !(null === xx || void 0 === xx || !xx.layer.close) && (xx.layer.close(), tr = null, !0)
      },
      ir = () => {
        var xx, Hx;
        return null !== (xx = null === (Hx = Dr()) || void 0 === Hx ? void 0 : Hx.root) && void 0 !== xx ? xx : null
      },
      Xr = xx => xx ? {
        ...xx,
        root: ir()
      } : null;
    let Ir = null,
      jr = null,
      Nr = (0, ix.h)().menuNavigation,
      Ar = null;
    const fr = new Px;
    let Tr = null;
    Sx.j.subscribe(ix.g, (() => {
      const xx = (0, ix.h)().menuNavigation;
      xx !== Nr && (Nr = xx, Ir = null, jr = null)
    }));
    const ar = () => {
        var xx;
        return null !== (xx = Ir) && void 0 !== xx ? xx : (0, ix.h)().menuNavigation
      },
      Pr = xx => {
        if (Fr()) {
          if (Ar = Xr(xx), "hybrid" === ar()) return fr.lock(), void(jr = jr ? null : ir());
          Ir = "focus" === ar() ? "cursor" : "focus"
        }
      },
      zr = () => {
        const xx = Ar;
        return Ar = null, xx
      };
    let Wr = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Yr = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ox = Wr.root === xx,
          rx = Ox ? Wr.firstSeenMs : Hx,
          Kx = Wr.has || Hx - rx > 1e3;
        return (!Ox || !Kx || Hx - Wr.atMs > 250) && (Wr = {
          root: xx,
          firstSeenMs: rx,
          atMs: Hx,
          has: (0, yx.l)(xx)
        }), Wr.has
      },
      Fr = () => {
        const xx = ir();
        return null !== xx && Yr(xx)
      },
      ur = () => {
        const xx = Dr();
        return jr && (null === xx || void 0 === xx ? void 0 : xx.root) !== jr && (jr = null), (xx => {
          let {
            mode: Hx,
            hasLayer: Ox,
            hasCandidates: rx,
            hybridCursorEngaged: Kx
          } = xx;
          return Ox ? "cursor" !== Hx && rx() ? "hybrid" === Hx && Kx ? "cursor" : "focus" : "cursor" : null
        })({
          mode: ar(),
          hasLayer: null !== xx,
          hasCandidates: () => null !== xx && Yr(xx.root),
          hybridCursorEngaged: null !== jr
        })
      },
      dr = () => "hybrid" === ar() && Fr(),
      Gr = "pad-focused";
    var br = Ox(5649),
      Mr = Ox(6223);
    const Qr = "[data-pad-destructive]",
      mr = `${Qr}, [data-pad-back]`,
      sr = xx => ({
        rect: xx.getBoundingClientRect(),
        destructive: xx.matches(Qr),
        closes: null !== xx.closest("[data-pad-close-button]"),
        unavailable: xx.matches("[data-pad-unavailable]")
      }),
      nr = xx => {
        let {
          destructive: Hx,
          closes: Ox,
          unavailable: rx
        } = xx;
        return Hx ? Ox ? 2 : 3 : rx ? 1 : 0
      },
      lr = xx => {
        let Hx = -1;
        for (let Ox = 0; Ox < xx.length; Ox++) {
          if (Hx < 0) {
            Hx = Ox;
            continue
          }
          const rx = xx[Ox],
            Kx = xx[Hx];
          nr(rx) === nr(Kx) ? FO(rx.rect, Kx.rect) < 0 && (Hx = Ox) : nr(rx) < nr(Kx) && (Hx = Ox)
        }
        return Hx
      },
      er = "[data-pad-tabs]",
      pr = "[data-pad-tab]",
      Er = (xx, Hx) => {
        const Ox = xx.querySelector(`${pr}[data-pad-selected='true']`);
        return Ox && Hx.includes(Ox) ? Ox : null
      },
      Rr = (xx, Hx) => {
        let Ox = Hx;
        for (let rx = Hx.parentElement; rx && !rx.contains(xx); rx = rx.parentElement) Ox = rx;
        return Ox
      };
    class Ur {
      constructor() {
        this.contentReturn = null
      }
      redirect(xx, Hx, Ox, rx) {
        var Kx, hx;
        const cx = xx.closest(er),
          Jx = Hx.closest(er);
        var tx;
        if (Jx && Jx !== cx) return cx || (this.contentReturn = new WeakRef(xx)), null !== (tx = Er(Jx, Ox)) && void 0 !== tx ? tx : Hx;
        if (!cx || Jx) return Hx;
        const Sx = Rr(xx, Hx),
          Dx = null === (Kx = this.contentReturn) || void 0 === Kx ? void 0 : Kx.deref();
        return Dx && Sx.contains(Dx) && Ox.includes(Dx) ? Dx : null !== (hx = this.pickRegionStart(Sx, dx(Hx, "y", rx), Ox)) && void 0 !== hx ? hx : Hx
      }
      findTabContent(xx, Hx, Ox) {
        const rx = xx.closest(er);
        if (!rx || !xx.matches(pr) || rx.contains(Hx)) return null;
        const Kx = Hx.closest(er);
        if (Kx && Number(Kx.dataset.padTabs) <= Number(rx.dataset.padTabs)) return null;
        const hx = Rr(xx, Hx);
        return Ox.some((xx => hx.contains(xx) && !xx.closest(mr))) || !Hx.closest(mr) ? hx : null
      }
      pickContentStart(xx, Hx, Ox) {
        return this.contentReturn = null, this.pickRegionStart(xx, dx(xx, "y", Ox), Hx)
      }
      pickReplacedContentStart(xx, Hx, Ox, rx) {
        if (!Hx.contains(xx)) return null;
        const Kx = Rr(Hx, xx),
          hx = Ox.filter((xx => Hx.contains(xx) && !Kx.contains(xx) && !xx.closest(mr)));
        return 0 === hx.length ? null : (this.contentReturn = null, this.pickRegionStart(Hx, dx(hx[0], "y", rx), hx))
      }
      backToStrip(xx, Hx, Ox) {
        if (xx.closest(er)) return null;
        const rx = lO(Ox);
        for (const Kx of Ox.querySelectorAll(er)) {
          if (Number(Kx.dataset.padTabs) <= 1 || Kx === rx) continue;
          const hx = Er(Kx, Hx),
            cx = hx ? Rr(xx, Kx).parentElement : null;
          if (hx && cx && cx !== Ox && Ox.contains(cx)) return this.contentReturn = new WeakRef(xx), hx
        }
        return null
      }
      pickRegionStart(xx, Hx, Ox) {
        const rx = sx(Hx),
          Kx = xx => {
            const Hx = Ox.filter((Hx => xx.contains(Hx) && !Hx.closest(er) && nx(Hx.getBoundingClientRect(), rx))),
              Kx = lr(Hx.map(sr));
            return Kx >= 0 ? Hx[Kx] : null
          };
        for (const hx of (0, yx.j)(xx)) {
          const xx = Kx(hx);
          if (xx) return xx
        }
        for (const hx of xx.querySelectorAll(er)) {
          const xx = Er(hx, Ox);
          if (xx) return xx
        }
        return Kx(xx)
      }
    }
    const qr = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Lr = ".Dropdown-root.is-open > .Dropdown-menu",
      Vr = "[data-pad-no-step-in]",
      wr = "[data-pad-tabs]",
      Br = "[data-pad-press-area]",
      Zr = xx => {
        let Hx = xx;
        for (let Ox = 0; Hx && Ox <= 4; Ox++, Hx = Hx.parentElement) {
          const Ox = Hx.querySelector(".CircleInfo");
          if (Ox) return Hx === xx || Hx.querySelectorAll(yx.e).length <= 1 ? Ox : null;
          if (Hx !== xx && Hx.querySelectorAll(yx.e).length > 1) return null
        }
        return null
      },
      gr = (xx, Hx, Ox) => {
        (0, Vx.o)(xx, Hx, Ox);
        const rx = null !== xx && void 0 !== xx && xx.isConnected ? Zr(xx) : null,
          Kx = Zr(Hx);
        rx !== Kx && (0, Vx.o)(rx, Kx, Kx ? (0, Vx.z)(Kx) : Ox, {
          leaveBelow: xx,
          enterBelow: Hx
        })
      },
      Cr = xx => xx.getBoundingClientRect(),
      kr = (xx, Hx, Ox) => {
        const rx = new Set(Ox);
        for (let Kx = xx; Kx; Kx = Kx === Hx ? null : Kx.parentElement)
          if (rx.has(Kx)) return Kx;
        return null
      },
      yr = (xx, Hx) => !xx.root || xx.root === Hx || Hx.matches(Lr) && xx.root.contains(Hx);
    const vr = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Hr, this.tabStripNav = new Ur, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, jx.d)(Ix.v), this.dpadRepeats = new Map(Ix.C.map((xx => [xx, (0, jx.d)(Ix.D)]))), this.stickRepeat = new Ix.d((0, jx.d)(Ix.ib)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const xx = ox.b.register({
            name: "focus",
            isActive: () => (0, Xx.k)() && "focus" === ur(),
            onFrame: xx => {
              this.onFrame(xx)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: xx => (0, ox.e)(xx) || xx === (0, Dx.j)("menuConfirm") && (0, Vx.F)((0, Xx.e)())
          }),
          Hx = (0, Or.i)((xx => {
            const Hx = (0, Or.l)(xx);
            null === xx.memoryKey && this.memory.forget(Hx), Hx === this.layerKey && (this.layerKey = null)
          }));
        let Ox = -1 / 0;
        const rx = cx.f.onFrame((xx => {
            (0, Xx.k)() || xx.timestampMs - Ox < 100 || (Ox = xx.timestampMs, Dr())
          })),
          Kx = xx => {
            xx.isTrusted && xx.target instanceof Element && cx.f.getActivePad() && this.noteChosenStop(xx.target)
          };
        return document.addEventListener("click", Kx, !0), () => {
          xx(), Hx(), rx(), document.removeEventListener("click", Kx, !0), this.deactivate()
        }
      }
      noteChosenStop(xx) {
        var Hx, Ox;
        const rx = Dr();
        if (!rx || !rx.root.contains(xx)) return;
        const Kx = null !== (Hx = null === (Ox = xx.closest(".Dropdown-root")) || void 0 === Ox ? void 0 : Ox.querySelector(".Dropdown-control")) && void 0 !== Hx ? Hx : xx,
          hx = kr(Kx, rx.root, this.getEnabledCandidates(rx.root));
        if (!hx) return;
        const cx = (0, Or.l)(rx.layer);
        cx === this.layerKey && rx.root === this.layerRoot || this.beginLayer(rx, cx), this.wasActive ? this.setFocus(hx, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = hx, this.lastFocusedCentre = (0, Vx.z)(hx), this.rememberFocus(hx), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
      deactivate() {
        var xx;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const xx of this.dpadRepeats.values()) xx.reset();
          this.stickRepeat.reset(), null !== (xx = this.focused) && void 0 !== xx && xx.isConnected && gr(this.focused, null, (0, Vx.z)(this.focused)), this.notify()
        }
      }
      setFocus(xx) {
        var Hx;
        let {
          scroll: Ox = !0,
          byUser: rx = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (rx && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), xx === this.focused) return;
        const Kx = null !== (Hx = this.focused) && void 0 !== Hx && Hx.isConnected ? this.focused : null;
        if (this.focused = xx, xx) {
          Ox && (xx.classList.add(Gr), xx.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), rx && ((xx, Hx) => {
            const Ox = Hx.closest("[data-pad-friends-column]");
            Ox && xx && !Ox.contains(xx) && (qO = new WeakRef(xx))
          })(Kx, xx);
          const Hx = (0, Vx.z)(xx);
          this.lastFocusedCentre = Hx, this.movedInLayer && this.rememberFocus(xx), gr(Kx, xx, Hx), "false" === xx.getAttribute("aria-pressed") && xx.closest("[data-pad-select-on-focus]") && (0, Vx.e)(xx)
        } else Kx && gr(Kx, null, (0, Vx.z)(Kx));
        this.notify()
      }
      rememberFocus(xx) {
        const Hx = this.layerRoot;
        this.layerKey && Hx && this.memory.remember(this.layerKey, xx, Hx, (() => this.getEnabledCandidates(Hx)))
      }
      noteCursorActivation(xx) {
        const Hx = Dr();
        if (!Hx || !Hx.root.contains(xx)) return;
        const Ox = this.getEnabledCandidates(Hx.root),
          rx = new Set(Ox);
        let Kx = xx;
        for (; Kx && !rx.has(Kx);) Kx = Kx === Hx.root ? null : Kx.parentElement;
        if (!(Kx instanceof HTMLElement)) return;
        const hx = (0, Or.l)(Hx.layer);
        this.memory.enter(hx), this.memory.remember(hx, Kx, Hx.root, (() => Ox))
      }
      notePageEnteredByCursor(xx) {
        return this.memory.enter(xx)
      }
      recallStop(xx, Hx) {
        return this.findRemembered(xx, Hx)
      }
      focusWhenFound(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: xx,
          untilMs: performance.now() + Hx,
          holdWhile: Ox
        }
      }
      getEnabledCandidates(xx) {
        return (0, yx.g)(xx).filter((xx => !(0, yx.s)(xx)))
      }
      onFrame(xx) {
        var Hx;
        const Ox = Dr();
        if (!Ox) return;
        const rx = null !== (Hx = this.findOpenDropdown(Ox)) && void 0 !== Hx ? Hx : Ox,
          Kx = performance.now(),
          hx = (0, Or.l)(rx.layer);
        if (hx !== this.layerKey || rx.root !== this.layerRoot) {
          const Hx = this.focused;
          if (null !== this.layerKey && rx.root === this.layerRoot && Hx && (0, yx.r)(Hx, rx.root)) this.continueLayer(hx, Hx), this.wasActive || this.resume(rx.root, Kx);
          else {
            const Hx = !this.wasActive && !xx.wokeDevice,
              cx = "death" === this.layerKind || Hx,
              Jx = this.enterLayer(rx, hx);
            "popup" !== rx.layer.kind || rx !== Ox || Jx ? "menu" === rx.layer.kind && cx && "inGame" === tx.b.get("gameState") && !(0, cO.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Kx + br.d) : (this.pressGuardExtends = Hx, this.pressGuardUntilMs = Kx + (Hx ? br.d : cx ? 500 : 250))
          }
        } else this.wasActive || this.resume(rx.root, Kx);
        if (this.layerKind = rx.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), xx.wokeDevice && this.focusPointedStop(rx.root), this.validateFocus(rx, Kx), Kx < this.pressGuardUntilMs && this.pressGuardExtends && (xx.wasPressed((0, Dx.j)("menuConfirm")) || xx.wasPressed((0, Dx.j)("menuBack"))) && (this.pressGuardUntilMs = Kx + br.d), Kx >= this.pressGuardUntilMs && this.handleButtons(xx, rx)) return;
        const cx = "hybrid" === ar();
        if (cx && (xx => {
            const Hx = ir();
            return Hx !== Tr && (Tr = Hx, fr.lock()), fr.update(xx, (0, ix.h)().moveDeadzone)
          })(xx.leftStick)) return Jx = this.getHandoff(), Ar = Xr(Jx), jr = ir(), void ox.b.handOffHeldInput();
        var Jx;
        this.handleDirections(xx, rx, Kx, !cx), this.handleScroll(xx, rx)
      }
      findOpenDropdown(xx) {
        const Hx = xx.root.querySelector(Lr);
        if (!Hx || !(0, yx.q)(Hx)) return null;
        let Ox = this.dropdownLayers.get(Hx);
        return Ox || (this.dropdownLayerCounter++, Ox = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: xx.layer.kind,
          getRoot: () => Hx,
          close: () => {
            (0, Vx.h)(Hx)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Hx, Ox)), {
          layer: Ox,
          root: Hx,
          order: xx.order
        }
      }
      focusPointedStop(xx) {
        const Hx = (0, Xx.e)(),
          Ox = Hx ? document.elementFromPoint(Hx.x, Hx.y) : null;
        if (!Ox || !xx.contains(Ox)) return;
        const rx = kr(Ox, xx, this.getEnabledCandidates(xx));
        rx && this.setFocus(rx, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(xx, Hx) {
        const Ox = this.beginLayer(xx, Hx),
          rx = zr();
        return rx && yr(rx, xx.root) ? (this.takeOver(xx.root, rx, this.enteredLayerAtMs), Ox) : (this.restoreLayerFocus(xx.root, Ox), Ox)
      }
      beginLayer(xx, Hx) {
        return this.layerKey = Hx, this.layerRoot = xx.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Hx)
      }
      restoreLayerFocus(xx, Hx) {
        const Ox = Hx && this.layerKey ? this.findRemembered(xx, this.layerKey) : null;
        this.restoredFromMemory = null !== Ox, this.setFocus(null !== Ox && void 0 !== Ox ? Ox : this.pickInitial(xx, {
          waitForContent: !0
        }))
      }
      continueLayer(xx, Hx) {
        this.layerKey = xx;
        const Ox = this.memory.enter(xx);
        this.restoreOnFocusLoss = Ox, this.movedInLayer && !Ox && this.rememberFocus(Hx)
      }
      resume(xx, Hx) {
        var Ox;
        const rx = zr();
        rx && yr(rx, xx) ? this.takeOver(xx, rx, Hx) : null !== (Ox = this.focused) && void 0 !== Ox && Ox.isConnected && gr(null, this.focused, (0, Vx.z)(this.focused))
      }
      pickPreferred(xx) {
        var Hx;
        return null !== (Hx = this.layerKey ? this.findRemembered(xx, this.layerKey) : null) && void 0 !== Hx ? Hx : this.pickInitial(xx, {
          waitForContent: !0
        })
      }
      findRemembered(xx, Hx) {
        return this.memory.has(Hx) ? this.memory.recall(Hx, this.getEnabledCandidates(xx)) : null
      }
      getHandoff() {
        var xx, Hx, Ox;
        const rx = null !== (xx = this.focused) && void 0 !== xx && xx.isConnected ? this.focused : null,
          Kx = null !== (Hx = this.layerRoot) && void 0 !== Hx && Hx.isConnected ? this.layerRoot : null;
        return {
          point: rx ? (0, Vx.z)(rx) : null !== (Ox = this.lastFocusedCentre) && void 0 !== Ox ? Ox : this.getLayerStartPoint(Kx),
          element: rx,
          direction: null
        }
      }
      getLayerStartPoint(xx) {
        if (!xx) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Hx = this.pickInitial(xx, {
          includeDisabled: !0
        });
        return (0, Vx.z)(null !== Hx && void 0 !== Hx ? Hx : xx)
      }
      takeOver(xx, Hx, Ox) {
        const {
          element: rx,
          direction: Kx,
          point: hx
        } = Hx, cx = rx instanceof HTMLElement && (0, yx.r)(rx, xx) ? rx : null;
        if (!Kx) {
          const Hx = this.focused;
          return cx ? this.setFocus(cx, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(xx, hx), void(this.focused && this.focused === Hx && this.focused.isConnected && gr(null, this.focused, (0, Vx.z)(this.focused)))
        }
        if (this.dpadRepeats.get(Kx).update(!0, Ox), cx) return this.setFocus(cx, {
          scroll: !1,
          byUser: !0
        }), void this.move(xx, Kx, Ox, !0);
        const Jx = this.getEnabledCandidates(xx),
          tx = Jx.map(Cr),
          Sx = TO(new DOMRect(hx.x, hx.y, 0, 0), tx, Kx),
          Dx = Sx >= 0 ? Sx : YO(hx, tx);
        this.setFocus(Dx >= 0 ? Jx[Dx] : this.pickInitial(xx), {
          byUser: !0
        })
      }
      focusNearest(xx, Hx) {
        const Ox = this.getEnabledCandidates(xx),
          rx = YO(Hx, Ox.map(Cr));
        this.setFocus(rx >= 0 ? Ox[rx] : this.pickInitial(xx), {
          byUser: !0
        })
      }
      pickDefault(xx) {
        let {
          includeDisabled: Hx = !1,
          exclude: Ox = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const rx = [...xx.querySelectorAll(qr)].filter((rx => (null === Ox || void 0 === Ox || !Ox.has(rx)) && (Hx ? (0, yx.v)(rx, xx) : (0, yx.r)(rx, xx)))),
          Kx = lr(rx.map(sr));
        return Kx >= 0 ? rx[Kx] : null
      }
      pickNewAreaStart(xx, Hx) {
        const Ox = [...xx.querySelectorAll(Br)].filter(yx.q);
        for (const rx of [...(0, yx.j)(xx), ...Ox]) {
          if (Hx.has(rx)) continue;
          const xx = this.getEnabledCandidates(rx),
            Ox = lr(xx.map(sr));
          if (Ox >= 0) return xx[Ox]
        }
        return null
      }
      pickInitial(xx) {
        let {
          includeDisabled: Hx = !1,
          waitForContent: Ox = !1,
          enteredAtMs: rx = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Kx = this.pickDefault(xx, {
          includeDisabled: Hx
        });
        if (Kx) return Kx;
        const hx = xx => Hx ? (0, yx.g)(xx) : this.getEnabledCandidates(xx);
        let cx = [];
        for (const ix of (0, yx.j)(xx))
          if (cx = hx(ix), cx.length > 0) break;
        if (0 === cx.length) {
          if (Ox && performance.now() - rx < 1e4 && (0, yx.p)(xx)) return null;
          cx = hx(xx)
        }
        const Jx = cx.map(Cr),
          tx = sx(null),
          Sx = cx.filter(((xx, Hx) => nx(Jx[Hx], tx))),
          Dx = Sx.length > 0 ? Sx : cx,
          ox = lr(Dx.map(sr));
        return ox >= 0 ? Dx[ox] : null
      }
      validateFocus(xx, Hx) {
        if (this.pendingFocus) {
          var Ox, rx;
          const Kx = this.pendingFocus.find();
          if (Kx && (0, yx.r)(Kx, xx.root)) return this.pendingFocus = null, void this.setFocus(Kx, {
            byUser: !0
          });
          Hx > this.pendingFocus.untilMs && (null === (Ox = (rx = this.pendingFocus).holdWhile) || void 0 === Ox || !Ox.call(rx)) && (this.pendingFocus = null)
        }
        const Kx = this.focused,
          hx = !!Kx && (0, yx.r)(Kx, xx.root);
        if (!(!hx && Kx && Kx === this.lastActivated && Hx - this.lastActivatedAtMs < 5e3 && xx.root.contains(Kx) && (0, yx.q)(Kx) && (0, yx.s)(Kx))) {
          if (!hx && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Hx, void this.restoreLayerFocus(xx.root, !0);
          if ((!hx || !this.movedInLayer && !this.scrolledInLayer) && !(Hx - this.lastRefocusCheckMs < (hx ? 200 : 50)))
            if (this.lastRefocusCheckMs = Hx, hx) {
              const Ox = Hx - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(xx.root) : null,
                rx = null !== Ox && void 0 !== Ox ? Ox : this.restoredFromMemory ? null : this.pickDefault(xx.root);
              rx && rx !== Kx && this.setFocus(rx)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Hx = this.pendingFocus;
                return this.focusNearest(xx.root, this.lastFocusedCentre), void(this.pendingFocus = Hx)
              }
              this.setFocus(this.pickPreferred(xx.root))
            }
        }
      }
      handleButtons(xx, Hx) {
        if (xx.wasPressed((0, Dx.j)("menuToggleCursor"))) return Pr(this.getHandoff()), !0;
        if (xx.wasPressed((0, Dx.j)("menuBack"))) {
          const xx = (0, Vx.h)(Hx.root);
          return xx ? this.setFocus(xx, {
            byUser: !0
          }) : LO(this, Hx.root) || ((0, Vx.f)(Hx.root) ? this.returnToOpener(Hx.root) : this.backToStrip(Hx.root) || or()), !0
        }
        const Ox = (0, Dx.j)("menuConfirm");
        var rx, Kx;
        xx.wasPressed(Ox) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (rx = null === (Kx = this.focused) || void 0 === Kx ? void 0 : Kx.getAttribute("data-pad-repeat")) && void 0 !== rx ? rx : null, this.confirmRepeated = xx.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (xx.wasReleased(Ox)) {
          const xx = this.confirmPressedOn;
          if (this.confirmPressedOn = null, xx && !this.confirmRepeated && xx === this.focused && xx.isConnected && !(0, yx.s)(xx)) {
            const Ox = xx.matches("[data-pad-tab]") ? xx.closest(wr) : null;
            Ox ? this.enterTab(xx, Ox, Hx.root, performance.now()) : this.activate(xx)
          }
          return !0
        }
        return this.repeatConfirm(xx, Ox), vO(this, xx, Hx)
      }
      repeatConfirm(xx, Hx) {
        const Ox = this.confirmPressedOn;
        Ox && null !== this.confirmRepeatKey && xx.isHeld(Hx) && (Ox === this.focused && Ox.isConnected && !(0, yx.s)(Ox) && Ox.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Ox.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Ox)) : this.confirmRepeatKey = null)
      }
      backToStrip(xx) {
        const Hx = this.focused;
        if (!(0, ix.h)().menuBackToCategories) return !1;
        const Ox = null !== Hx && void 0 !== Hx && Hx.isConnected ? this.tabStripNav.backToStrip(Hx, this.getEnabledCandidates(xx), xx) : null;
        return Ox && this.setFocus(Ox, {
          byUser: !0
        }), null !== Ox
      }
      returnToOpener(xx) {
        const Hx = this.lastActivatedKey;
        Hx && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Ox;
          return null !== (Ox = this.getEnabledCandidates(xx).find((xx => (0, Vx.A)(xx) === Hx))) && void 0 !== Ox ? Ox : null
        })))
      }
      activate(xx) {
        var Hx;
        if ((0, Mr.e)(xx) || (0, Vx.E)(xx)) return;
        this.lastActivatedKey = null !== (Hx = (0, Vx.A)(xx)) && void 0 !== Hx ? Hx : this.lastActivatedKey, this.lastActivated = xx, this.lastActivatedAtMs = performance.now(), this.rememberFocus(xx);
        const Ox = this.layerRoot;
        if (Ox) {
          const Hx = new Set(Ox.querySelectorAll(qr)),
            rx = new Set(Ox.querySelectorAll(`[data-pad-initial-area], ${Br}`)),
            Kx = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Kx;
            return (0, yx.r)(xx, Ox) ? null : null !== (Kx = this.pickDefault(Ox, {
              exclude: Hx
            })) && void 0 !== Kx ? Kx : this.pickNewAreaStart(Ox, rx)
          }), 5e3, (() => xx.isConnected && (0, yx.s)(xx) && performance.now() - Kx < 6e4))
        }(0, Vx.e)(xx), (0, Vx.g)(xx)
      }
      handleDirections(xx, Hx, Ox, rx) {
        const Kx = MO(Hx.layer.kind) ? (0, Dx.j)("chat") : null;
        for (const Jx of Ix.C) {
          this.dpadRepeats.get(Jx).update(xx.isHeld(Jx), Ox) && (Jx !== Kx || xx.wasPressed(Jx)) && this.move(Hx.root, Jx, Ox, !0)
        }
        const hx = rx ? (0, Ix.m)(xx.leftStick, (0, ix.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          cx = this.stickRepeat.update((0, Ix.kb)(hx), Ox);
        if (cx && this.move(Hx.root, cx, Ox, !0), this.retryMove && Ox >= this.retryMove.atMs) {
          const {
            direction: xx
          } = this.retryMove;
          this.retryMove = null, this.move(Hx.root, xx, Ox, !1)
        }
      }
      move(xx, Hx, Ox, rx) {
        var Kx;
        let hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Kx = this.tabOpenWait) || void 0 === Kx ? void 0 : Kx.wait) && Hx === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const cx = this.focused;
        if (!cx || !cx.isConnected) {
          const Hx = this.pickInitial(xx);
          return void(Hx && this.setFocus(Hx, {
            byUser: !0
          }))
        }
        const Jx = "Left" === Hx || "Right" === Hx,
          tx = Jx ? (0, Mr.e)(cx) : null;
        if (tx) return void tx.adjust("Left" === Hx ? -1 : 1);
        const Sx = xx => null !== xx.closest("[data-pad-friends-column]"),
          Dx = Sx(cx),
          ox = Cr(cx),
          ix = Jx || cx.closest(wr) ? null : (xx => {
            const Hx = new Map;
            return Ox => {
              const rx = Ox.closest(wr);
              if (!rx) return !1;
              let Kx = Hx.get(rx);
              if (void 0 === Kx) {
                const Ox = Cr(rx);
                Kx = fO(xx, Ox) && (Ox.right <= xx.left || Ox.left >= xx.right), Hx.set(rx, Kx)
              }
              return Kx
            }
          })(ox),
          Xx = null !== cx.closest(Vr),
          Ix = this.getEnabledCandidates(xx).filter((xx => xx !== cx && (Jx || Sx(xx) === Dx) && !(null !== ix && void 0 !== ix && ix(xx)) && (Xx || !xx.closest(Vr)))),
          jx = Ix.map(Cr),
          Nx = dx(cx, "y", xx),
          Ax = sx(Nx);
        if (!hx && !nx(ox, Ax)) {
          const xx = Ix.filter(((xx, Hx) => nx(jx[Hx], Ax)));
          if (xx.length > 0) {
            const Hx = {
              x: Ax.left + Ax.width / 2,
              y: Ax.top + Ax.height / 2
            };
            return void this.setFocus(xx[YO(Hx, xx.map(Cr))], {
              byUser: !0
            })
          }
        }
        const fx = Jx ? ((xx, Hx, Ox) => {
            const rx = Cr(xx),
              Kx = xx.closest(wr),
              hx = Kx ? Cr(Kx) : null;
            return Hx.map(((Hx, cx) => {
              const Jx = Ox[cx];
              if (Jx.bottom > rx.top && Jx.top < rx.bottom) return !0;
              const tx = Hx.closest(wr);
              if (Kx && hx) return tx !== Kx && (null !== tx || Jx.bottom <= hx.top || Jx.top >= hx.bottom);
              if (tx) return !fO(rx, Cr(tx));
              let Sx = xx;
              for (let Ox = xx.parentElement; Ox && !Ox.contains(Hx); Ox = Ox.parentElement) Sx = Ox;
              const Dx = Cr(Sx);
              return Jx.right > Dx.left && Jx.left < Dx.right
            }))
          })(cx, Ix, jx) : void 0,
          Tx = Jx && !cx.closest(wr) ? (xx => xx.map((xx => !xx.closest(mr))))(Ix) : void 0,
          ax = ((xx, Hx) => {
            const Ox = [];
            for (let Kx = xx; Kx; Kx = Kx.parentElement) Ox.push(Kx);
            const rx = new Map;
            return Ox.forEach(((xx, Hx) => {
              rx.set(xx, Ox.length - 1 - Hx)
            })), Hx.map((xx => {
              for (let Hx = xx; Hx; Hx = Hx.parentElement) {
                const xx = rx.get(Hx);
                if (void 0 !== xx) return xx
              }
              return -1
            }))
          })(cx, Ix),
          Px = Jx ? "x" : "y",
          zx = dx(cx, Px, xx);
        let Wx = TO(ox, jx, Hx, ax, fx, Tx);
        if (Wx >= 0 && zx && !zx.contains(Ix[Wx])) {
          const xx = Ix.flatMap(((xx, Hx) => zx.contains(xx) ? [Hx] : [])),
            Ox = Hx => Hx && xx.map((xx => Hx[xx])),
            rx = TO(ox, xx.map((xx => jx[xx])), Hx, xx.map((xx => ax[xx])), Ox(fx), Ox(Tx));
          Wx = rx >= 0 ? xx[rx] : Wx
        }
        if (Wx >= 0) return void this.moveTo(cx, Ix[Wx], Ix, xx, Hx, hx);
        if (!rx) return;
        const Yx = "Right" === Hx || "Down" === Hx ? 1 : -1;
        if (zx && Qx(zx, Px, Yx)) {
          const xx = "y" === Px ? zx.clientHeight : zx.clientWidth;
          mx(zx, Px, Yx * xx * .5), this.retryMove = {
            direction: Hx,
            atMs: Ox + 80
          }
        }
      }
      moveTo(xx, Hx, Ox, rx, Kx, hx) {
        const cx = this.tabStripNav.findTabContent(xx, Hx, Ox);
        cx && "true" !== xx.dataset.padSelected ? this.openTab(xx, cx, rx, Kx) : hx && !cx || this.setFocus(this.tabStripNav.redirect(xx, Hx, Ox, rx), {
          byUser: !0
        })
      }
      openTab(xx, Hx, Ox, rx) {
        const Kx = Hx.parentElement;
        (0, Vx.e)(xx), this.focusWhenFound((() => "true" !== xx.dataset.padSelected ? null : Hx.isConnected ? this.tabStripNav.pickContentStart(Hx, this.getEnabledCandidates(Ox), Ox) : Kx ? this.tabStripNav.pickReplacedContentStart(xx, Kx, this.getEnabledCandidates(Ox), Ox) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: rx
        }
      }
      enterTab(xx, Hx, Ox, rx) {
        this.move(Ox, (xx => {
          const Hx = [...xx.querySelectorAll(pr)].filter((Hx => Hx.closest(er) === xx));
          if (Hx.length >= 2) {
            const xx = Hx[0].getBoundingClientRect(),
              Ox = Hx[1].getBoundingClientRect();
            return Math.abs(Ox.top - xx.top) > Math.abs(Ox.left - xx.left) ? "Right" : "Down"
          }
          const Ox = xx.getBoundingClientRect();
          return Ox.height > Ox.width ? "Right" : "Down"
        })(Hx), rx, !1, !0), this.focused !== xx || this.pendingFocus || this.activate(xx)
      }
      handleScroll(xx, Hx) {
        const Ox = (0, Ix.m)(xx.rightStick, .2);
        if (0 === Ox.x && 0 === Ox.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const rx = xx.dtMs / 1e3;
        for (const hx of ["x", "y"]) {
          var Kx;
          const xx = Ox[hx];
          if (0 === xx) continue;
          const cx = null !== (Kx = dx(this.focused, hx, Hx.root)) && void 0 !== Kx ? Kx : bx(Hx.root, hx);
          if (!cx) continue;
          const Jx = Math.sign(xx) * xx * xx * 1500 * rx + this.scrollRemainder[hx],
            tx = Math.trunc(Jx);
          this.scrollRemainder[hx] = Jx - tx, 0 !== tx && (mx(cx, hx, tx), this.scrolledInLayer = !0)
        }
      }
    };
    var xK = Ox(9672);
    var HK = Ox(10197);
    const OK = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      rK = {
        damage: {
          duration: 120,
          strongMagnitude: .45,
          weakMagnitude: .3,
          minIntervalMs: 250,
          needsPadInUse: !0
        },
        blockBreak: {
          duration: 40,
          strongMagnitude: 0,
          weakMagnitude: .25,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        hit: {
          duration: 50,
          strongMagnitude: .15,
          weakMagnitude: .35,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        connect: {
          ...OK,
          minIntervalMs: 1e3
        },
        preview: {
          ...OK,
          minIntervalMs: 0
        }
      };
    const KK = new class {
        constructor(xx) {
          this.deps = xx, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = xx => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", xx))
          }
        }
        play(xx, Hx) {
          const Ox = rK[xx];
          if (!this.deps.isVibrationOn() || Ox.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const rx = this.lastPlayedMs[xx];
          if (void 0 !== rx && Hx - rx < Ox.minIntervalMs) return !1;
          const Kx = this.deps.getActuator();
          if (!Kx) return !1;
          this.lastPlayedMs[xx] = Hx;
          const {
            duration: hx,
            strongMagnitude: cx,
            weakMagnitude: Jx
          } = Ox;
          try {
            Kx.playEffect("dual-rumble", {
              duration: hx,
              strongMagnitude: cx,
              weakMagnitude: Jx
            }).catch(this.logFailure)
          } catch (tx) {
            this.logFailure(tx)
          }
          return !0
        }
      }({
        getActuator: () => (xx => {
          const Hx = null === xx || void 0 === xx ? void 0 : xx.vibrationActuator;
          return "function" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.playEffect) ? Hx : null
        })(cx.f.getActiveGamepad()),
        isVibrationOn: () => (0, ix.h)().vibration,
        isPadInUse: Xx.k
      }),
      hK = xx => {
        KK.play(xx, performance.now())
      };
    var cK = Ox(9680),
      JK = Ox(4259),
      tK = Ox(111),
      SK = Ox(29),
      DK = Ox(786);
    class oK {
      constructor(xx) {
        this.deps = xx
      }
      check() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Hx = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Hx) return "skipped";
        const Ox = xx ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Ox || this.deps.readReportedVisitId() === Ox ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Ox), this.deps.bo(Hx, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const iK = "controllerUsageReportedVisit";
    var XK = Ox(1662),
      IK = Ox(2082),
      jK = Ox(769),
      NK = Ox(1770),
      AK = Ox(1430);
    const fK = xx => ({
        translationKey: `controller:${xx}`
      }),
      TK = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: fK("padButtonView"),
        Menu: fK("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: fK("padButtonDpadUp"),
        Down: fK("padButtonDpadDown"),
        Left: fK("padButtonDpadLeft"),
        Right: fK("padButtonDpadRight"),
        Home: fK("padButtonHome"),
        LeftStick: fK("padButtonLeftStick"),
        RightStick: fK("padButtonRightStick")
      },
      aK = {
        xbox: {
          LS: "LS",
          RS: "RS"
        },
        generic: {},
        steamdeck: {
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2"
        },
        playstation: {
          A: "\u2715",
          B: "\u25cb",
          X: "\u25a1",
          Y: "\u25b3",
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2",
          View: fK("padButtonCreate"),
          Menu: fK("padButtonOptions")
        },
        nintendo: {
          A: "B",
          B: "A",
          X: "Y",
          Y: "X",
          LB: "L",
          RB: "R",
          LT: "ZL",
          RT: "ZR",
          View: "\u2212",
          Menu: "+"
        }
      },
      PK = (xx, Hx) => {
        var Ox;
        const rx = null !== (Ox = aK[xx][Hx]) && void 0 !== Ox ? Ox : TK[Hx];
        return "string" === typeof rx ? rx : (0, Kx.z)(AK.f.get().getCurrentLanguageCode(), rx.translationKey)
      },
      zK = xx => {
        let {
          glyph: Hx,
          family: Ox,
          className: rx
        } = xx;
        const Kx = (0, Xx.x)(),
          hx = null !== Ox && void 0 !== Ox ? Ox : Kx,
          cx = (0, cK.i)(hx, Hx);
        return (0, Ex.jsx)("span", {
          className: px()("ControllerGlyph", rx),
          role: "img",
          "aria-label": PK(hx, Hx),
          style: {
            "--pad-glyph-mask": `url(${cx})`,
            "--pad-glyph-aspect": (0, cK.e)(hx, Hx)
          }
        })
      };
    var WK = Ox(2290);
    const YK = xx => {
      let {
        action: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Kx.D)();
      switch (Hx.kind) {
        case "reload":
          return (0, Ex.jsx)("span", {
            children: Ox("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Ex.jsx)(WK.e, {
            text: Hx.description ? [{
              icon: Hx.icon
            }, ` ${Hx.description}`] : [{
              icon: Hx.icon
            }]
          });
        case "touchButton":
          return (0, Ex.jsx)(WK.e, {
            text: Hx.label
          })
      }
    };
    var FK = Ox(10206);
    const uK = xx => {
      let {
        hold: Hx
      } = xx;
      return (0, Ex.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Hx.holdMs}ms`
        },
        children: (0, Ex.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Hx.id)
    };
    var dK = Ox(10222),
      GK = Ox(10224),
      bK = Ox(10231),
      MK = Ox(10219);
    const QK = () => {
        const {
          gameState: xx
        } = (0, tx.k)(["gameState"]), Hx = (0, Xx.w)(), [rx, Kx] = (0, lx.useState)(!1), [hx, cx] = (0, lx.useState)(!1);
        return (0, lx.useEffect)((() => {
          "inGame" === xx && Kx(!0)
        }), [xx]), (0, lx.useEffect)((() => {
          if (!rx) return;
          let xx = null,
            Hx = !1;
          return (jK.G ? Promise.all([Ox.e(86), Ox.e(106), Ox.e(313), Ox.e(216), Ox.e(264), Ox.e(252), Ox.e(105)]).then((() => Ox(43287))).then((xx => xx.startWasmPadGameplay)) : Promise.all([Ox.e(86), Ox.e(272), Ox.e(271), Ox.e(114), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(212), Ox.e(268), Ox.e(92), Ox.e(106), Ox.e(261), Ox.e(247), Ox.e(113), Ox.e(274), Ox.e(213), Ox.e(265), Ox.e(137), Ox.e(103), Ox.e(91), Ox.e(182), Ox.e(183), Ox.e(264), Ox.e(262)]).then((() => Ox(43406))).then((xx => xx.startPadGameplay))).then((Ox => {
            Hx || (xx = Ox())
          })).catch((xx => {
            console.error("Pad gameplay failed to load", xx), Hx || cx(!0)
          })), () => {
            var Ox;
            Hx = !0, null === (Ox = xx) || void 0 === Ox || Ox()
          }
        }), [rx]), (0, lx.useEffect)((() => {
          hx && Hx && (cx(!1), XK.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((xx => {
            !0 === xx && (0, IK.reloadBloxd)()
          })))
        }), [hx, Hx]), (0, Ex.jsxs)(Ex.Fragment, {
          children: [(0, Ex.jsx)(mK, {}), (0, Ex.jsx)(sK, {}), (0, Ex.jsx)(nK, {})]
        })
      },
      mK = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (0, Xx.w)(), {
          gameState: Ox,
          isUiHidden: rx
        } = (0, tx.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: hx
        } = (0, ix.m)(), cx = (0, FK.k)(), Jx = (0, FK.m)(), [Sx, ox] = (0, lx.useState)(bK.b);
        return (0, NK.e)(MK.q, ox), !Hx || hx || rx || "inGame" !== Ox || !cx && !Sx ? null : (0, Ex.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [cx && (0, Ex.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ex.jsx)(zK, {
              glyph: (0, Dx.j)("actionButton")
            }), (0, Ex.jsx)(YK, {
              action: cx
            }), Jx && (0, Ex.jsx)("span", {
              className: "PadActionHintMore",
              children: xx("controller:gameplayActionWheelHint")
            })]
          }), Sx && (0, Ex.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ex.jsx)(zK, {
              glyph: (0, Dx.j)("pickBlock")
            }), (0, Ex.jsx)("span", {
              children: xx("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      sK = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (0, Xx.w)(), {
          gameState: Ox,
          isUiHidden: rx
        } = (0, tx.k)(["gameState", "isUiHidden"]), [hx, cx] = (0, lx.useState)(dK.d);
        return (0, NK.e)(MK.o, cx), Hx && !rx && "inGame" === Ox && hx ? (0, Ex.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Ex.jsx)("span", {
            children: xx("controller:gameplayDropStack")
          }), (0, Ex.jsx)(uK, {
            hold: hx
          })]
        }) : null
      },
      nK = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (0, Xx.w)(), {
          gameState: Ox,
          isUiHidden: rx
        } = (0, tx.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: hx
        } = (0, ix.m)(), [cx, Jx] = (0, lx.useState)(GK.b);
        return (0, NK.e)(MK.k, Jx), Hx && !rx && "inGame" === Ox && cx ? (0, Ex.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!hx && (0, Ex.jsx)(zK, {
            glyph: (0, Dx.j)("attack")
          }), (0, Ex.jsx)("span", {
            children: xx("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var lK = Ox(10235),
      eK = Ox(2336),
      pK = Ox(3633),
      EK = Ox(9661);
    const RK = xx => xx && !(0, lK.e)(eK.b.get("shopInfo")),
      UK = () => {
        const xx = "inGame" === (0, tx.k)(["gameState"]).gameState;
        return (0, pK.i)("shopInfo", (() => {
          (0, EK.f)(RK(xx))
        })), (0, lx.useEffect)((() => {
          (0, EK.f)(RK(xx))
        }), [xx]), null
      },
      qK = () => {
        const {
          t: xx
        } = (0, Kx.D)(), {
          hideButtonHints: Hx
        } = (0, ix.m)();
        (0, Xx.x)();
        const Ox = (0, pH.i)();
        return (0, lx.useEffect)((() => (() => {
          const xx = ox.b.register({
              name: "inventory",
              isActive: KO.isActive,
              onFrame: KO.onFrame,
              onDeactivate: KO.onDeactivate,
              wakePressActs: KO.wakePressActs
            }),
            Hx = xx => {
              KO.noteRealPointer(xx), KO.shouldBlockRealPointer(xx) && xx.stopPropagation()
            };
          for (const cx of hO) window.addEventListener(cx, Hx, !0);
          const Ox = (0, kx.j)((() => {
              "inventory" !== ox.b.getActiveConsumerName() && KO.forgetSurface()
            })),
            rx = xx => {
              const Hx = xx.target;
              (0, Xx.k)() && (0, Zx.h)(Hx) && Hx.closest(PH) && (0, kx.i)() && (0, kx.q)(Hx)
            };
          document.addEventListener("focusout", rx, !0);
          const {
            invalidate: Kx,
            onScroll: hx
          } = KO.targets;
          return document.addEventListener("scroll", hx, !0), window.addEventListener("resize", Kx), () => {
            xx(), Ox();
            for (const xx of hO) window.removeEventListener(xx, Hx, !0);
            document.removeEventListener("scroll", hx, !0), document.removeEventListener("focusout", rx, !0), window.removeEventListener("resize", Kx), KO.targets.disconnect()
          }
        })()), []), (0, Ex.jsxs)(Ex.Fragment, {
          children: [(0, Ex.jsx)(Lx, {
            placer: KO.ring,
            className: "InventorySlotCursorRing"
          }), Ox.showing && !Hx && (0, Ex.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Cx(Ox).map((Hx => {
              let {
                actions: rx,
                labelKey: Kx
              } = Hx;
              return (0, Ex.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [rx.map((xx => (0, Ex.jsx)(zK, {
                  glyph: (0, Dx.j)(xx)
                }, xx))), (0, Ex.jsx)("span", {
                  children: xx(`controller:${Kx}`)
                }), "inventoryDrop" === Kx && Ox.dropStackHold && (0, Ex.jsx)(uK, {
                  hold: Ox.dropStackHold
                })]
              }, Kx)
            }))
          })]
        })
      },
      LK = [{
        command: "close",
        action: "keyboardClose",
        repeats: !1
      }, {
        command: "submit",
        action: "keyboardSubmit",
        repeats: !1
      }, {
        command: "backspace",
        action: "keyboardBackspace",
        repeats: !0
      }, {
        command: "space",
        action: "keyboardSpace",
        repeats: !1
      }, {
        command: "caretLeft",
        action: "keyboardCaretLeft",
        repeats: !0
      }, {
        command: "caretRight",
        action: "keyboardCaretRight",
        repeats: !0
      }, {
        command: "shift",
        action: "keyboardShift",
        repeats: !1
      }, {
        command: "page",
        action: "keyboardSymbols",
        repeats: !1
      }, {
        command: "channel",
        action: "keyboardChannel",
        repeats: !1
      }],
      VK = xx => Array.from(xx).map((xx => ({
        type: "char",
        char: xx,
        width: 1
      }))),
      wK = function(xx) {
        return {
          type: "command",
          command: xx,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      BK = [wK("page", 2), wK("otherPage"), wK("caretLeft"), wK("space", 3), wK("caretRight"), wK("close", 1.5), wK("submit", 1.5)],
      ZK = [wK("page", 2), wK("otherPage"), wK("caretLeft"), wK("space", 2), wK("caretRight"), wK("newline"), wK("close", 1.5), wK("submit", 1.5)],
      gK = [
        [...VK("1234567890"), wK("backspace")], VK("qwertyuiop/"), VK("asdfghjkl'?"), [wK("shift", 2), ...VK("zxcvbnm,.")]
      ],
      CK = [
        [...VK("1234567890"), wK("backspace")], VK("!@#$%^&*()/"), VK('-_=+[]{};:"'), VK("~`|\\<>'\u20ac\xa3,.")
      ],
      kK = {
        letters: gK,
        accents: [
          [...VK("1234567890"), wK("backspace")], VK("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), VK("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [wK("shift", 2), ...VK("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: CK
      },
      yK = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      vK = (xx, Hx) => "letters" === xx ? Hx ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === xx ? "symbols" : "accents"
      },
      xh = function(xx, Hx) {
        const Ox = ((xx, Hx) => [...kK[xx], Hx ? ZK : BK])(xx, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Hx) return Ox;
        const rx = Math.min(2, Hh(Ox[0]) / Hx);
        return [Array.from({
          length: Hx
        }, ((xx, Hx) => ({
          type: "phrase",
          phraseIndex: Hx,
          width: rx
        }))), ...Ox]
      },
      Hh = xx => xx.reduce(((xx, Hx) => xx + Hx.width), 0),
      Oh = xx => Math.max(...xx.map(Hh)),
      rh = (xx, Hx) => {
        const Ox = xx[Hx.row];
        let rx = (Oh(xx) - Hh(Ox)) / 2;
        for (let Kx = 0; Kx < Hx.col; Kx++) rx += Ox[Kx].width;
        return rx + Ox[Hx.col].width / 2
      },
      Kh = (xx, Hx, Ox) => {
        let rx = 0,
          Kx = 1 / 0;
        for (let hx = 0; hx < xx[Hx].length; hx++) {
          const cx = Math.abs(rh(xx, {
            row: Hx,
            col: hx
          }) - Ox);
          cx < Kx - 1e-9 && (rx = hx, Kx = cx)
        }
        return rx
      },
      hh = (xx, Hx) => {
        const Ox = Math.max(0, Math.min(xx.length - 1, Hx.row));
        return {
          row: Ox,
          col: Math.max(0, Math.min(xx[Ox].length - 1, Hx.col))
        }
      },
      ch = (xx, Hx, Ox) => "once" === xx && Hx - Ox <= 400 ? "caps" : "off" === xx ? "once" : "off",
      Jh = (xx, Hx) => "once" === xx && (xx => xx.toLowerCase() !== xx.toUpperCase())(Hx) ? "off" : xx,
      th = (xx, Hx, Ox) => {
        if ("symbols" === Hx || "off" === Ox) return xx;
        const rx = xx.toUpperCase();
        return 1 === rx.length ? rx : xx
      };
    var Sh = Ox(10110),
      Dh = Ox(10252);
    const oh = {
        visible: !1,
        target: null,
        kind: null,
        page: "letters",
        accentsFirst: !1,
        shift: "off",
        focus: {
          row: 0,
          col: 0
        },
        preferredX: 0,
        placement: "bottom",
        maxHeightPx: 0
      },
      ih = ["Wc", "nameTag"],
      Xh = xx => {
        const Hx = xx.target instanceof HTMLTextAreaElement && !ih.includes(xx.kind);
        return xh(xx.page, "chat" === xx.kind ? Dh.g.length : 0, Hx)
      },
      Ih = xx => {
        const Hx = xx.getBoundingClientRect(),
          Ox = window.innerHeight,
          rx = Hx.top + Hx.height / 2 < Ox / 2 ? "bottom" : "top",
          Kx = "bottom" === rx ? Ox - Hx.bottom - 6 : Hx.top - 6;
        return {
          placement: rx,
          maxHeightPx: Math.min(.46 * Ox, Math.max(.3 * Ox, Kx))
        }
      },
      jh = xx => {
        (0, dO.f)(xx) ? (0, dO.d)().close(): (vr.noteChosenStop(xx), xx.blur())
      };
    class Nh {
      constructor(xx) {
        this.host = xx, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(xx, Hx) {
        this.phraseTexts = xx, this.phrasesFill = Hx
      }
      pressKey(xx) {
        const Hx = this.host.getState(),
          Ox = Xh(Hx),
          rx = Ox[xx.row][xx.col];
        this.host.setState({
          ...Hx,
          focus: xx,
          preferredX: rh(Ox, xx)
        }), "char" === rx.type ? this.typeChar(rx.char) : "command" === rx.type ? this.runCommand(rx.command) : this.sendPhrase(rx.phraseIndex)
      }
      runCommand(xx) {
        const Hx = this.host.getState();
        switch (xx) {
          case "backspace":
            (0, Zx.c)(Hx.target);
            break;
          case "space":
            (0, Zx.f)(Hx.target, " ");
            break;
          case "newline":
            (0, Zx.f)(Hx.target, "\n");
            break;
          case "caretLeft":
            (0, Zx.l)(Hx.target, -1);
            break;
          case "caretRight":
            (0, Zx.l)(Hx.target, 1);
            break;
          case "shift": {
            const xx = performance.now();
            this.host.setState({
              ...Hx,
              shift: ch(Hx.shift, xx, this.lastShiftPressMs)
            }), this.lastShiftPressMs = xx;
            break
          }
          case "page":
          case "otherPage": {
            const Ox = vK(Hx.page, Hx.accentsFirst)[xx];
            this.host.setState({
              ...Hx,
              page: Ox,
              focus: hh(Xh({
                ...Hx,
                page: Ox
              }), Hx.focus)
            });
            break
          }
          case "submit":
            this.submit();
            break;
          case "close":
            this.close();
            break;
          case "channel":
            (0, dO.f)(Hx.target) && (0, dO.d)().selectNextChannel()
        }
      }
      submit() {
        var xx, Hx;
        const {
          target: Ox
        } = this.host.getState();
        this.host.hide(), (0, dO.f)(Ox) ? (0, dO.d)().submit() : (vr.noteChosenStop(Ox), null === (xx = (Hx = (0, dO.e)(Ox)).submit) || void 0 === xx || xx.call(Hx), document.activeElement === Ox && Ox.blur())
      }
      close() {
        const {
          target: xx
        } = this.host.getState();
        this.host.hide(), jh(xx)
      }
      typeChar(xx) {
        const {
          target: Hx,
          page: Ox,
          shift: rx
        } = this.host.getState();
        (0, Zx.f)(Hx, th(xx, Ox, rx)), this.host.setState({
          ...this.host.getState(),
          shift: Jh(rx, xx)
        })
      }
      sendPhrase(xx) {
        if (this.phrasesFill) {
          const {
            target: Hx
          } = this.host.getState(), Ox = this.phraseTexts[xx];
          Ox && (Hx.setSelectionRange(0, Hx.value.length), (0, Zx.f)(Hx, Ox))
        } else Dh.i.claim(performance.now()) && (this.host.hide(), (0, dO.d)().sendLine(this.phraseTexts[xx]))
      }
    }
    var Ah = Ox(10137);
    const fh = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Th = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class ah {
      constructor(xx, Hx) {
        this.host = xx, this.editor = Hx, this.lastDirection = null, this.navRepeat = new Ix.d((0, jx.d)(fh)), this.commandRepeats = new Map(LK.filter((xx => {
          let {
            repeats: Hx
          } = xx;
          return Hx
        })).map((xx => {
          let {
            command: Hx
          } = xx;
          return [Hx, (0, jx.d)(Th)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const xx of this.commandRepeats.values()) xx.reset()
      }
      onVisibleFrame(xx) {
        const Hx = performance.now();
        for (const {
            command: Kx,
            action: hx
          }
          of LK) {
          const Ox = (0, Dx.j)(hx),
            rx = this.commandRepeats.get(Kx);
          if ((rx ? rx.update(xx.isHeld(Ox), Hx) : xx.wasPressed(Ox)) && (this.editor.runCommand(Kx), !this.host.getState().visible)) return
        }
        if (xx.wasPressed((0, Dx.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Ox = this.readNavDirection(xx);
        this.lastDirection = Ox;
        const rx = this.navRepeat.update(Ox, Hx);
        rx && this.navigate(rx)
      }
      onHiddenFrame(xx, Hx) {
        var Ox;
        if (xx.wasPressed((0, Dx.j)("keyboardClose"))) return void jh(Hx);
        const rx = (0, Dx.j)("keyboardType");
        if (xx.wasPressed(rx)) return ox.b.consumeButton(rx), void this.host.open(Hx);
        const Kx = this.readNavDirection(xx),
          hx = null !== Kx && Kx !== this.lastDirection;
        if (this.lastDirection = Kx, !hx || (0, dO.f)(Hx)) return;
        const cx = (null === (Ox = Dr()) || void 0 === Ox ? void 0 : Ox.root.contains(Hx)) || null !== Hx.closest(".EntireInventoryWrapper");
        jh(Hx), cx && ox.b.handOffHeldInput()
      }
      navigate(xx) {
        const Hx = this.host.getState();
        if ("Up" === xx && 0 === Hx.focus.row && "chat" === Hx.kind) return (0, dO.d)().stepHistory(), void this.host.setState({
          ...Hx
        });
        const Ox = ((xx, Hx, Ox, rx) => {
          if ("Left" === Ox || "Right" === Ox) {
            const rx = xx[Hx.row].length,
              Kx = (Hx.col + ("Right" === Ox ? 1 : -1) + rx) % rx,
              hx = {
                row: Hx.row,
                col: Kx
              };
            return {
              pos: hx,
              preferredX: rh(xx, hx)
            }
          }
          const Kx = (Hx.row + ("Down" === Ox ? 1 : -1) + xx.length) % xx.length;
          return {
            pos: {
              row: Kx,
              col: Kh(xx, Kx, rx)
            },
            preferredX: rx
          }
        })(Xh(Hx), Hx.focus, xx, Hx.preferredX);
        this.host.setState({
          ...Hx,
          focus: Ox.pos,
          preferredX: Ox.preferredX
        })
      }
      readNavDirection(xx) {
        for (const Hx of Ix.C)
          if (xx.isHeld(Hx)) return Hx;
        return (0, Ix.kb)((0, Ix.m)(xx.leftStick, (0, ix.h)().moveDeadzone))
      }
    }
    const Ph = ["Up", "Down", "Left", "Right"],
      zh = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Wh = new class {
      constructor() {
        this.state = oh, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Nh(this), this.padInput = new ah(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(xx) {
        const Hx = xx.visible !== this.state.visible;
        this.state = xx;
        for (const Ox of this.listeners) Ox();
        Hx && Sx.j.ao(Ah.e, xx.visible)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      install() {
        const xx = ox.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Zx.h)(document.activeElement),
            onFrame: xx => {
              this.onFrame(xx)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: xx => Ph.includes(xx) || !this.state.visible && xx === (0, Dx.j)("keyboardType")
          }),
          Hx = xx => {
            const Hx = xx.target;
            (0, Zx.h)(Hx) && (Hx === this.pendingChatInput || (0, Xx.k)() ? this.open(Hx) : this.state.visible && Hx !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Ox = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          rx = xx => {
            xx.isTrusted && this.state.visible && (xx => !xx.repeat && !zh.has(xx.key) && !(0, Sh.b)(xx.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(xx.key))(xx) && this.hide()
          },
          Kx = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Ih(this.state.target)
            })
          };
        document.addEventListener("focusin", Hx, !0), document.addEventListener("focusout", Ox, !0), window.addEventListener("keydown", rx, !0), window.addEventListener("resize", Kx);
        const hx = Sx.j.subscribe(MK.e, (() => {
            this.openChat()
          })),
          cx = Sx.j.subscribe(Ah.g, (xx => {
            this.openForField(xx)
          }));
        return () => {
          xx(), document.removeEventListener("focusin", Hx, !0), document.removeEventListener("focusout", Ox, !0), window.removeEventListener("keydown", rx, !0), window.removeEventListener("resize", Kx), Sx.j.unsubscribe(hx), Sx.j.unsubscribe(cx), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const xx = (0, dO.d)();
        xx ? document.activeElement !== xx.input ? (this.clearPendingChat(), this.pendingChatInput = xx.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), xx.open()) : this.open(xx.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(xx) {
        (0, Zx.h)(xx) ? (document.activeElement !== xx && xx.focus(), document.activeElement === xx && this.open(xx)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", xx)
      }
      open(xx) {
        var Hx;
        if (this.clearPendingChat(), this.ownedField = xx, this.state.visible && this.state.target === xx) return;
        this.restoreInputMode(), (0, Zx.o)(xx), this.savedInputMode = xx.getAttribute("inputmode"), xx.setAttribute("inputmode", "none");
        const Ox = {
          ...oh,
          visible: !0,
          target: xx,
          kind: (0, dO.f)(xx) ? "chat" : null !== (Hx = (0, dO.e)(xx).kind) && void 0 !== Hx ? Hx : null,
          accentsFirst: (rx = AK.f.get().getCurrentLanguageCode(), yK.has(rx)),
          ...Ih(xx)
        };
        var rx;
        const Kx = Xh(Ox),
          hx = ((xx, Hx) => {
            for (let Ox = 0; Ox < xx.length; Ox++) {
              const rx = xx[Ox].findIndex((xx => "char" === xx.type && xx.char === Hx));
              if (-1 !== rx) return {
                row: Ox,
                col: rx
              }
            }
            return null
          })(Kx, "q");
        this.padInput.reset(), this.setState({
          ...Ox,
          focus: hx,
          preferredX: rh(Kx, hx)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(oh))
      }
      onFrame(xx) {
        if (this.releaseLostField()) return;
        const Hx = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(xx) : (0, Zx.h)(Hx) && this.padInput.onHiddenFrame(xx, Hx)
      }
      releaseLostField() {
        const xx = this.ownedField;
        return !(null === xx || xx.isConnected && document.activeElement === xx) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: xx
        } = this.state;
        xx && (null === this.savedInputMode ? xx.removeAttribute("inputmode") : xx.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Yh = Ox(10261),
      Fh = Ox(4066);
    const uh = new Map(LK.map((xx => {
        let {
          command: Hx,
          action: Ox
        } = xx;
        return [Hx, Ox]
      }))),
      dh = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Gh = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Wc: "controller:keyboardTargetBookTitle"
      },
      bh = xx => {
        const Hx = (() => {
          const [, xx] = (0, lx.useReducer)((xx => xx + 1), 0);
          return xx
        })();
        (0, lx.useEffect)((() => {
          if (!xx) return;
          const Ox = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Kx of Ox) xx.addEventListener(Kx, Hx);
          document.addEventListener("selectionchange", Hx);
          const rx = new MutationObserver(Hx);
          return rx.observe(xx, {
            attributeFilter: ["placeholder"]
          }), () => {
            rx.disconnect();
            for (const rx of Ox) xx.removeEventListener(rx, Hx);
            document.removeEventListener("selectionchange", Hx)
          }
        }), [xx, Hx])
      },
      Mh = xx => {
        xx.preventDefault()
      },
      Qh = xx => {
        "mouse" !== xx.pointerType && xx.preventDefault()
      },
      mh = () => {
        var xx;
        const {
          t: Hx
        } = (0, Kx.D)(), Ox = (() => {
          const [xx, Hx] = (0, lx.useState)(Wh.getState());
          return (0, lx.useEffect)((() => Wh.subscribe((() => {
            Hx(Wh.getState())
          }))), []), xx
        })(), rx = (0, Xx.w)(), hx = (0, lx.useRef)(null);
        (0, ix.m)(), (0, Xx.x)(), (0, lx.useEffect)((() => {
          const xx = Wh.install(),
            Hx = null;
          return () => {
            xx(), null === Hx || void 0 === Hx || Hx()
          }
        }), []);
        const cx = (0, Yh.s)(),
          Jx = Ox.visible && "chat" === Ox.kind ? Ox.target : null;
        bh(Jx);
        const tx = null !== (xx = null === Jx || void 0 === Jx ? void 0 : Jx.value) && void 0 !== xx ? xx : "",
          Sx = (0, Dh.d)(tx, tx.startsWith("/") ? (0, Fh.d)() : [], Dh.g.length),
          ox = tx.startsWith("/"),
          Ix = ox ? Dh.g.map(((xx, Hx) => {
            var Ox;
            return null !== (Ox = Sx[Hx]) && void 0 !== Ox ? Ox : ""
          })) : cx;
        if ((0, lx.useEffect)((() => {
            Wh.editor.setPhraseRow(Ix, ox)
          })), (0, lx.useEffect)((() => {
            const xx = hx.current;
            if (xx) return xx.addEventListener("touchstart", Mh, {
              passive: !1
            }), () => {
              xx.removeEventListener("touchstart", Mh)
            }
          }), [Ox.visible]), !Ox.visible) return null;
        const jx = Xh(Ox),
          Nx = Oh(jx),
          Ax = xx => "char" === xx.type ? th(xx.char, Ox.page, Ox.shift) : "phrase" === xx.type ? Ix[xx.phraseIndex] : (xx => {
            switch (xx) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Ox.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return dh[vK(Ox.page, Ox.accentsFirst)[xx]];
              case "space":
                return Hx("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Hx("chat" === Ox.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(xx.command),
          fx = xx => {
            Wh.editor.pressKey(xx)
          };
        return (0, Ex.jsxs)("div", {
          ref: hx,
          className: px()(dO.j, "top" === Ox.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Ox.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": jx.length,
            "--pad-keyboard-height": `${Ox.maxHeightPx}px`
          },
          onPointerDown: Qh,
          onMouseDown: Mh,
          children: [(0, Ex.jsx)(sh, {
            target: Ox.target,
            label: Ox.kind ? Hx(Gh[Ox.kind]) : Ox.target.placeholder || Hx("controller:keyboardTargetText")
          }), (0, Ex.jsx)("div", {
            className: "PadKeyboardRows",
            children: jx.map(((xx, Hx) => (0, Ex.jsx)("div", {
              className: px()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === xx[0].type
              }),
              children: xx.map(((xx, Kx) => {
                const hx = rx && Ox.focus.row === Hx && Ox.focus.col === Kx,
                  cx = "command" === xx.type ? uh.get(xx.command) : void 0;
                return (0, Ex.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: xx.width / Nx * 100 + "%"
                  },
                  children: (0, Ex.jsxs)("div", {
                    className: px()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: hx,
                      PadKeyboardKeyCommand: "command" === xx.type,
                      PadKeyboardKeyPhrase: "phrase" === xx.type,
                      PadKeyboardKeyActive: "command" === xx.type && "shift" === xx.command && "off" !== Ox.shift,
                      PadKeyboardKeySubmit: "command" === xx.type && "submit" === xx.command
                    }),
                    role: "button",
                    onClick: () => {
                      fx({
                        row: Hx,
                        col: Kx
                      })
                    },
                    onTouchEnd: xx => {
                      var Ox, rx;
                      xx.preventDefault(), Ox = xx.changedTouches[0], rx = xx.currentTarget.getBoundingClientRect(), Ox && Ox.clientX >= rx.left && Ox.clientX <= rx.right && Ox.clientY >= rx.top && Ox.clientY <= rx.bottom && fx({
                        row: Hx,
                        col: Kx
                      })
                    },
                    children: [(0, Ex.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Ax(xx)
                    }), rx && cx && (0, Ex.jsx)(zK, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Dx.j)(cx)
                    })]
                  })
                }, Kx)
              }))
            }, Hx)))
          })]
        })
      },
      sh = xx => {
        let {
          target: Hx,
          label: Ox
        } = xx;
        bh(Hx);
        const rx = (0, lx.useRef)(null),
          Kx = (0, lx.useRef)(null),
          hx = Hx instanceof HTMLTextAreaElement;
        (0, lx.useLayoutEffect)((() => {
          const xx = rx.current,
            Hx = Kx.current;
          hx ? xx.scrollTop = Hx.offsetTop - xx.clientHeight / 2 : xx.scrollLeft = Hx.offsetLeft - xx.clientWidth / 2
        }));
        const {
          value: cx,
          start: Jx,
          end: tx
        } = (0, Zx.s)(Hx), Sx = "password" === Hx.type ? "\u2022".repeat(cx.length) : cx;
        return (0, Ex.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, Ex.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Ox
          }), (0, Ex.jsxs)("div", {
            ref: rx,
            className: px()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: hx
            }),
            children: [(0, Ex.jsx)("span", {
              children: Sx.slice(0, Jx)
            }), (0, Ex.jsx)("span", {
              ref: Kx,
              className: "PadKeyboardCaret"
            }), Jx !== tx && (0, Ex.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Sx.slice(Jx, tx)
            }), (0, Ex.jsx)("span", {
              children: Sx.slice(tx)
            }), 0 === Sx.length && Hx.placeholder && Hx.placeholder !== Ox && (0, Ex.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Hx.placeholder
            })]
          })]
        })
      };
    var nh = Ox(1703),
      lh = Ox(4957);
    const eh = function() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return Hx.map(Dx.j)
      },
      ph = (xx, Hx) => {
        const Ox = VO(xx);
        return Ox ? [{
          glyphs: [Ox],
          labelKey: Hx
        }] : []
      },
      Eh = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Rh = "--pad-hint-bar-clearance",
      Uh = "[data-pad-hint-bar-avoid]",
      qh = xx => {
        const Hx = [];
        for (const Ox of xx)(0, yx.q)(Ox) && Hx.push(Ox.getBoundingClientRect());
        return Hx
      },
      Lh = xx => {
        if (!xx) return null;
        const Hx = Dr(),
          Ox = Hx ? qh(((xx, Hx) => {
            const Ox = xx.closest(Uh);
            return Ox ? [Ox] : ("popup" === Hx ? document : xx).querySelectorAll(Uh)
          })(Hx.root, Hx.layer.kind)) : [],
          rx = !Hx || Hx.root.hasAttribute("data-pad-shows-hud");
        if (((0, lh.f)(null === Hx || void 0 === Hx ? void 0 : Hx.layer.kind, (0, lh.i)()) || rx) && Ox.push(...qh(document.querySelectorAll(Eh.join(",")))), 0 === Ox.length) return null;
        const {
          width: Kx,
          height: hx
        } = xx.getBoundingClientRect(), cx = window.innerHeight - 8, Jx = (0, lh.m)(cx, {
          width: Kx,
          height: hx
        }, window.innerWidth / 2, Ox, 8);
        return Jx === cx ? null : Math.round(window.innerHeight - Jx)
      },
      Vh = xx => {
        const Hx = document.documentElement.style,
          Ox = xx ? `${Math.round(window.innerHeight-xx.getBoundingClientRect().top)}px` : "";
        Hx.getPropertyValue(Rh) !== Ox && (Ox ? Hx.setProperty(Rh, Ox) : Hx.removeProperty(Rh))
      },
      wh = () => {
        const {
          t: xx
        } = (0, Kx.D)(), {
          hideButtonHints: Hx
        } = (0, ix.m)(), Ox = (0, Xx.w)(), [rx, hx] = (0, lx.useState)(!1), [cx, Sx] = (0, lx.useState)([]), [jx, Nx] = (0, lx.useState)(null), Ax = (0, lx.useRef)(null), fx = (0, lx.useRef)(null);
        (0, NK.e)(Ah.e, (xx => {
          hx(xx)
        })), (0, NK.e)(lh.j, (() => {
          var xx;
          null === (xx = fx.current) || void 0 === xx || xx.call(fx)
        }));
        const Tx = Ox && !Hx && !rx;
        return (0, lx.useEffect)((() => {
          if (!Tx) return;
          let xx = null;
          const Hx = () => {
            const Hx = (() => {
                var xx;
                const Hx = ox.b.getActiveConsumerName(),
                  Ox = (0, lh.c)();
                if (Ox) {
                  const xx = (0, Dx.j)(Ox),
                    Hx = "emoteWheel" === Ox && "wheel" === (0, ix.h)().emoteButton || !(0, Ix.J)(ox.b.getLastFrame().values, xx) ? {
                      glyphs: eh("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [xx],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Dx.u)(xx)],
                    labelKey: "controller:wheelChoose"
                  }, Hx, {
                    glyphs: eh("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const rx = Dr();
                if (!rx || "focus" !== Hx && "cursor" !== Hx) return (0, lh.b)(Dx.j);
                const Kx = [],
                  hx = {
                    glyphs: eh("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  cx = (0, Vx.w)(rx.root),
                  Jx = cx ? !(0, yx.s)(cx) : Boolean(rx.layer.close),
                  Sx = !cx && rx.layer.closeLabelKey ? rx.layer.closeLabelKey : hx.labelKey,
                  Xx = Jx ? [{
                    ...hx,
                    labelKey: Sx
                  }] : [],
                  jx = MO(rx.layer.kind) ? [{
                    glyphs: eh("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Hx) return Kx.push({
                  glyphs: eh("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Kx.push({
                  glyphs: eh("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Kx.push(...Xx), Kx.push(...jx), Kx.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Fr() && Kx.push({
                  glyphs: eh("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Kx;
                const Nx = vr.getFocused();
                Nx && (0, Mr.e)(Nx) ? Kx.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Nx && (0, Vx.E)(Nx) ? Kx.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Kx.push({
                  glyphs: eh("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Ax = Nx ? null === (xx = iO(Nx)) || void 0 === xx ? void 0 : xx.dataset.padSecondary : void 0;
                Ax && Kx.push({
                  glyphs: eh("menuSecondary"),
                  labelKey: Ax
                }), Kx.push(...null !== Nx && void 0 !== Nx && Nx.closest("[data-pad-friends-column]") ? [hx] : Xx), Kx.push(...jx);
                const fx = "home" === rx.layer.kind;
                ZO(rx.root) || !lO(rx.root) && !gO(rx) ? fx && Kx.push({
                  glyphs: eh("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Kx.push({
                  glyphs: eh("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), fx && (Kx.push(...ph("inventory", "controller:menusFriends")), Ax || Kx.push({
                  glyphs: eh("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Kx.push(...ph("pause", "controller:menusSettings")), Kx.push(...ph("leaderboard", "controller:menusNotifications")));
                const Tx = tx.b.get("openEverythingMenuName");
                return "inGame" === tx.b.get("gameState") && "popup" !== rx.layer.kind && null !== Tx && ((0, tO.f)(Tx) ? Kx.push(...ph("leaderboard", "controller:menusClose")) : Tx !== JO.m.LOBBY_LEADERBOARD && Kx.push(...ph("leaderboard", "controller:menusLobby"))), Kx.push({
                  glyphs: eh("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Kx
              })(),
              Ox = Lh(Ax.current),
              rx = ((xx, Hx) => `${xx.map((xx=>`${xx.glyphs.join("+")}:${xx.labelKey}`)).join("|")}@${Hx}`)(Hx, Ox);
            rx !== xx && (xx = rx, (0, Jx.unstable_batchedUpdates)((() => {
              Sx(Hx), Nx(Ox)
            }))), Vh(Ax.current)
          };
          Hx(), fx.current = Hx;
          const Ox = requestAnimationFrame(Hx),
            rx = setInterval(Hx, 150);
          return () => {
            fx.current = null, cancelAnimationFrame(Ox), clearInterval(rx), Vh(null)
          }
        }), [Tx]), (0, lx.useLayoutEffect)((() => {
          if (!Tx) return;
          if (0 === cx.length) return void Vh(null);
          const xx = Lh(Ax.current);
          xx === jx ? Vh(Ax.current) : Nx(xx)
        }), [Tx, cx, jx]), Tx && 0 !== cx.length ? (0, Ex.jsx)("div", {
          ref: Ax,
          className: "PadButtonHintBar SmallTextBold",
          style: null === jx ? void 0 : {
            bottom: jx
          },
          "aria-hidden": !0,
          children: cx.map((Hx => (0, Ex.jsxs)("div", {
            className: "PadButtonHint",
            children: [Hx.glyphs.map((xx => (0, Ex.jsx)(zK, {
              glyph: xx,
              className: "PadButtonHintGlyph"
            }, xx))), (0, Ex.jsx)("span", {
              children: xx(Hx.labelKey)
            })]
          }, Hx.labelKey)))
        }) : null
      };
    var Bh = Ox(2086);
    const Zh = [yx.e, "label", "[data-pad-slider]"].join(","),
      gh = "data-pad-cursor-probe",
      Ch = xx => {
        var Hx;
        const Ox = (xx => {
          const Hx = [];
          for (let rx = xx; rx && rx !== document.body && rx !== document.documentElement && (Hx.push(rx), !(Hx.length > 8)); rx = rx.parentElement);
          const Ox = document.documentElement.classList.contains(Xx.q) ? Hx[Hx.length - 1] : void 0;
          null === Ox || void 0 === Ox || Ox.setAttribute(gh, "");
          try {
            return Hx.map((xx => ({
              element: xx,
              cursor: getComputedStyle(xx).cursor
            })))
          } finally {
            null === Ox || void 0 === Ox || Ox.removeAttribute(gh)
          }
        })(xx);
        if ("pointer" !== (null === (Hx = Ox[0]) || void 0 === Hx ? void 0 : Hx.cursor)) return null;
        let rx = 0;
        for (; rx + 1 < Ox.length && "pointer" === Ox[rx + 1].cursor;) rx++;
        return Ox[rx].element
      },
      kh = (xx, Hx, Ox, rx) => {
        const Kx = rx.root.contains(xx) ? rx.root : null;
        for (let hx = xx; hx && hx !== document.body && hx !== document.documentElement; hx = hx.parentElement) {
          if (hx instanceof HTMLElement && ux(hx, Hx) && Qx(hx, Hx, Ox)) return hx;
          if (hx === Kx) break
        }
        return "home" === rx.layer.kind || "gamePage" === rx.layer.kind ? ((xx, Hx) => {
          const Ox = document.scrollingElement;
          return Ox instanceof HTMLElement && ![document.documentElement, document.body].some((Hx => {
            const Ox = getComputedStyle(Hx),
              rx = "y" === xx ? Ox.overflowY : Ox.overflowX;
            return "hidden" === rx || "clip" === rx
          })) && Qx(Ox, xx, Hx) ? Ox : null
        })(Hx, Ox) : null
      };
    const yh = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, jx.d)(Ix.v), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const xx = ox.b.register({
              name: "cursor",
              isActive: () => "cursor" === ur(),
              onFrame: xx => {
                this.onFrame(xx)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: xx => (0, ox.e)(xx) || xx === (0, Dx.j)("menuConfirm") && (0, Vx.F)((0, Xx.e)())
            }),
            Hx = (0, Or.i)((xx => {
              const Hx = xx.getRoot();
              Hx && this.layerPoints.delete(Hx), Hx === this.layerRoot && (this.layerRoot = null)
            })),
            Ox = Sx.j.subscribe("appManagerUpdated|activeInputDevice", (xx => {
              "gamepad" !== xx && this.active && !this.hidden && this.hide()
            }));
          return () => {
            xx(), Hx(), Sx.j.unsubscribe(Ox), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Xx.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.ao()
        }
        activate(xx) {
          this.active = !0, this.hidden = !1;
          const Hx = zr();
          !Hx || Hx.root && Hx.root !== xx.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(xx), this.jumpTo(Hx.point))
        }
        jumpTo(xx) {
          this.state = {
            x: xx.x,
            y: xx.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.ao())
        }
        onFrame(xx) {
          const Hx = Dr();
          if (!Hx) return;
          if (this.active || this.activate(Hx), this.followPage(Hx)) return;
          this.followLayer(Hx);
          const Ox = xx.wokeDevice ? (0, Xx.e)() : null;
          if (Ox && this.jumpTo(Ox), !(0, Xx.k)()) return void this.hide();
          const rx = (0, Dx.j)("menuToggleCursor");
          if (xx.wasPressed(rx)) return ox.b.consumeButton(rx), void Pr(this.getHandoff(null));
          if (this.handBackToFocus(xx)) return;
          const Kx = (0, Dx.j)("menuConfirm"),
            hx = (0, Dx.j)("menuSecondary");
          if (xx.wasPressed((0, Dx.j)("menuBack"))) return (0, Vx.h)(Hx.root) || (0, Vx.f)(Hx.root) || or(), void this.ao();
          if (yO(null, xx, Hx)) return xx.wasReleased(Kx) && this.press && (this.updateHit(!1), this.updateConfirm(xx, Kx)), void this.ao();
          if (document.pointerLockElement) return void this.hide();
          const cx = dr() ? {
              x: 0,
              y: 0
            } : (xx => {
              const Hx = (xx, Hx) => (xx ? 1 : 0) - (Hx ? 1 : 0);
              return {
                x: Hx(xx.isHeld("Right"), xx.isHeld("Left")),
                y: Hx(xx.isHeld("Down"), xx.isHeld("Up"))
              }
            })(xx),
            Jx = (0, ix.h)().moveDeadzone,
            tx = ((xx, Hx) => {
              const Ox = (0, Ix.m)(xx, ax(Hx));
              return Math.hypot(Ox.x, Ox.y)
            })(xx.leftStick, Jx) > 0 || 0 !== cx.x || 0 !== cx.y;
          if (this.hidden) {
            const Hx = xx.wasPressed(Kx),
              Ox = xx.wasPressed(hx);
            if (!tx && !Wx(xx.rightStick) && !Hx && !Ox && !xx.wokeDevice) return void this.ao();
            if (this.hidden = !1, this.updateHit(!1), Hx || Ox) return Hx && (this.press = {
              kind: "ignored"
            }, xx.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.ao()
          }
          this.movePendingPageStart(tx);
          const Sx = this.getPoint();
          this.state = zx(this.state, {
            stick: xx.leftStick,
            moveDeadzone: Jx,
            dpad: cx,
            dtMs: xx.dtMs,
            cursorSpeedPercent: (0, ix.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const jx = this.state.x !== Sx.x || this.state.y !== Sx.y,
            Nx = [Kx, hx].some((Hx => xx.wasPressed(Hx) || xx.wasReleased(Hx)));
          (jx || Nx || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(jx), this.updateConfirm(xx, Kx), this.updateSecondary(xx, hx), this.updateScroll(xx, Hx), this.ao()
        }
        followPage(xx) {
          const Hx = "home" === xx.layer.kind || "gamePage" === xx.layer.kind,
            Ox = this.page;
          if (this.page = Hx ? {
              key: (0, Or.l)(xx.layer),
              root: xx.root
            } : null, !this.page || !Ox || Ox.root !== xx.root || Ox.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(xx), "hybrid" === ar()) return Ar = null, jr = null, fr.lock(), !0;
          const {
            key: rx
          } = this.page;
          return this.pendingPageStart = {
            root: xx.root,
            key: rx,
            returning: vr.notePageEnteredByCursor(rx),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(xx) {
          const Hx = this.pendingPageStart;
          if (!Hx) return;
          if (xx || Hx.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Ox = Hx.returning ? vr.recallStop(Hx.root, Hx.key) : null;
          if (!Ox && Hx.returning && performance.now() - Hx.enteredAtMs < 1e3) return;
          const rx = null !== Ox && void 0 !== Ox ? Ox : vr.pickInitial(Hx.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Hx.enteredAtMs
          });
          rx && (this.pendingPageStart = null, this.jumpTo((0, Vx.z)(rx)))
        }
        setLayer(xx) {
          this.layerRoot = xx.root, this.layerOrder = xx.order
        }
        followLayer(xx) {
          var Hx;
          if (xx.root === this.layerRoot) return;
          null !== (Hx = this.layerRoot) && void 0 !== Hx && Hx.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Ox = this.layerPoints.get(xx.root),
            rx = Ox && xx.order <= this.layerOrder ? Ox : vr.getLayerStartPoint(xx.root);
          this.setLayer(xx), this.jumpTo(rx)
        }
        getHandoff(xx) {
          var Hx;
          return {
            point: this.getPoint(),
            element: null !== (Hx = this.interactive) && void 0 !== Hx ? Hx : this.findDraggedSliderNearby(),
            direction: xx
          }
        }
        findDraggedSliderNearby() {
          const xx = this.draggedSlider;
          if (null === xx || void 0 === xx || !xx.isConnected) return null;
          const Hx = xx.getBoundingClientRect(),
            {
              y: Ox
            } = this.getPoint();
          return Ox >= Hx.top - 40 && Ox <= Hx.bottom + 40 ? xx : null
        }
        handBackToFocus(xx) {
          if (!dr()) return !1;
          const Hx = Ix.C.find((Hx => xx.wasPressed(Hx)));
          return !!Hx && (Ox = this.getHandoff(Hx), Ar = Xr(Ox), jr = null, fr.lock(), ox.b.handOffHeldInput(), !0);
          var Ox
        }
        getAssistContext() {
          const xx = this.interactive;
          if (null === xx || void 0 === xx || !xx.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Hx = xx.getBoundingClientRect();
          if (Hx.width > .4 * window.innerWidth || Hx.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Ox = (0, ix.h)().cursorMagnetism && !(0, Bh.d)(xx) && !xx.closest("[data-pad-slider]"),
            rx = this.magnet && this.magnet !== xx && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Hx;
          return {
            overInteractive: !0,
            magnetTarget: Ox ? {
              x: rx.left + rx.width / 2,
              y: rx.top + rx.height / 2
            } : null
          }
        }
        updateHit(xx) {
          this.lastHitTestMs = performance.now();
          const Hx = this.getPoint(),
            Ox = document.elementFromPoint(Hx.x, Hx.y),
            rx = Ox && !(0, Ax.t)(Ox) && (xx => {
              var Hx;
              const Ox = Dr();
              return !(Ox && !Ox.root.contains(xx) && !xx.closest(".tooltip-container")) || !(null !== (Hx = document.getElementById("root")) && void 0 !== Hx && Hx.contains(xx))
            })(Ox) ? Ox : null;
          if (rx !== this.hit) return (0, Vx.o)(this.hit, rx, Hx), this.hit = rx, void this.setInteractive(rx ? (xx => {
            const Hx = xx.closest(Zh);
            if (Hx) {
              var Ox, rx;
              const xx = null !== (Ox = null === (rx = Hx.parentElement) || void 0 === rx ? void 0 : rx.closest("[data-pad-focusable]")) && void 0 !== Ox ? Ox : Hx;
              return (0, yx.s)(xx) ? {
                element: null,
                magnet: null
              } : {
                element: xx,
                magnet: Hx
              }
            }
            const Kx = Ch(xx);
            return {
              element: Kx,
              magnet: Kx
            }
          })(rx) : {
            element: null,
            magnet: null
          });
          xx && rx && (0, Vx.o)(rx, rx, Hx)
        }
        setInteractive(xx) {
          let {
            element: Hx,
            magnet: Ox
          } = xx;
          this.interactive = Hx, this.magnet = Ox
        }
        clearHover() {
          this.hit && (0, Vx.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const xx = this.hit;
          if (!xx || (0, Vx.E)(xx)) return {
            kind: "ignored"
          };
          const Hx = (0, Mr.e)(xx),
            Ox = xx.closest("[data-pad-slider]");
          return Hx && Ox ? {
            kind: "slider",
            slider: Ox,
            adjuster: Hx
          } : ((0, Vx.q)(xx, this.getPoint()), {
            kind: "pointer",
            target: xx
          })
        }
        applySliderFraction(xx) {
          var Hx;
          const Ox = xx.slider.getBoundingClientRect(),
            rx = Ox.height > Ox.width,
            Kx = null === (Hx = xx.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect(),
            hx = Kx ? rx ? Kx.height : Kx.width : 0,
            cx = (rx ? Ox.height : Ox.width) - hx;
          if (cx <= 0) return;
          const Jx = rx ? Ox.bottom - hx / 2 - this.state.y : this.state.x - Ox.left - hx / 2;
          xx.adjuster.setFraction(Math.max(0, Math.min(1, Jx / cx)))
        }
        updateConfirm(xx, Hx) {
          xx.wasPressed(Hx) && (this.press = xx.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Ox = this.press;
          if (!Ox) return;
          if (xx.isHeld(Hx)) return "slider" === Ox.kind && this.applySliderFraction(Ox), void this.updateRepeat();
          this.press = null;
          const rx = this.repeated;
          if (this.endRepeat(), !xx.wasReleased(Hx)) return void this.endPressWithoutClick(Ox);
          const Kx = this.getPoint(),
            hx = this.hit;
          if ("slider" === Ox.kind && Ox.adjuster.endDrag(), "pointer" === Ox.kind) {
            const xx = null !== hx && void 0 !== hx ? hx : Ox.target.isConnected ? Ox.target : null;
            xx && (0, Vx.s)(xx, Kx);
            const Hx = hx && Ox.target.isConnected && !rx ? ((xx, Hx) => {
              for (let Ox = xx; Ox; Ox = Ox.parentElement)
                if (Ox.contains(Hx)) return Ox;
              return null
            })(Ox.target, hx) : null;
            Hx && (vr.noteCursorActivation(Hx), (0, Ax.f)(Hx, new MouseEvent("click", (0, Vx.N)(Kx, 0, 0))), (0, Vx.g)(Hx), (0, Vx.K)(Hx) && (0, Vx.G)(Hx))
          }
        }
        beginRepeat() {
          var xx, Hx, Ox;
          const rx = null !== (xx = null === (Hx = this.hit) || void 0 === Hx ? void 0 : Hx.closest("[data-pad-repeat]")) && void 0 !== xx ? xx : null;
          this.repeatStop = rx, this.repeatKey = null !== (Ox = null === rx || void 0 === rx ? void 0 : rx.getAttribute("data-pad-repeat")) && void 0 !== Ox ? Ox : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const xx = this.repeatStop;
          if (!xx) return;
          const Hx = this.hit;
          xx.isConnected && !(0, yx.s)(xx) && xx.getAttribute("data-pad-repeat") === this.repeatKey && Hx && xx.contains(Hx) ? xx.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, vr.noteCursorActivation(xx), (0, Ax.f)(xx, new MouseEvent("click", (0, Vx.N)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(xx) {
          "slider" === xx.kind && xx.adjuster.endDrag(), "pointer" === xx.kind && xx.target.isConnected && (0, Vx.s)(xx.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(xx, Hx) {
          xx.wasPressed(Hx) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !xx.isHeld(Hx) && (this.secondaryArmed = !1, xx.wasReleased(Hx) && this.hit && (0, Vx.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(xx, Hx) {
          const Ox = Yx(xx.rightStick, xx.dtMs);
          if (0 === Ox.x && 0 === Ox.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Ox.x,
            y: this.scrollRemainder.y + Ox.y
          };
          const rx = Math.trunc(this.scrollRemainder.x),
            Kx = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - rx,
            y: this.scrollRemainder.y - Kx
          };
          const hx = this.hit;
          if (!hx) return;
          let cx = !1;
          if (0 !== Kx) {
            const xx = kh(hx, "y", Kx > 0 ? 1 : -1, Hx);
            xx && (xx.scrollBy({
              top: Kx,
              behavior: "instant"
            }), cx = !0)
          }
          if (0 !== rx) {
            const xx = kh(hx, "x", rx > 0 ? 1 : -1, Hx);
            xx && (xx.scrollBy({
              left: rx,
              behavior: "instant"
            }), cx = !0)
          }
          cx && (this.lastHitTestMs = -1 / 0)
        }
        ao() {
          Bx.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      vh = () => {
        const xx = (0, lx.useMemo)((() => new qx), []),
          Hx = (0, Xx.w)();
        return (0, lx.useEffect)((() => {
          if (!Hx) return;
          let Ox = 0,
            rx = {
              of: null,
              atMs: 0,
              list: []
            };
          const Kx = document.getElementsByClassName(Gr),
            hx = xx => {
              for (const Hx of [...Kx]) Hx !== xx && Hx.classList.remove(Gr)
            },
            cx = () => {
              var Hx;
              Ox = requestAnimationFrame(cx);
              const Kx = (() => {
                const xx = vr.getFocused();
                if (vr.isActive() && null !== xx && void 0 !== xx && xx.isConnected) return xx;
                const Hx = yh.getHighlighted();
                return null !== Hx && void 0 !== Hx && Hx.isConnected ? Hx : null
              })();
              hx(Kx), Kx && !Kx.classList.contains(Gr) && Kx.classList.add(Gr);
              const Jx = null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.closest("[data-pad-reticle-box]")) && void 0 !== Hx ? Hx : Kx;
              xx.show(Jx ? ((xx, Hx) => {
                let Ox = xx.left,
                  rx = xx.top,
                  Kx = xx.right,
                  hx = xx.bottom;
                for (const cx of Hx) {
                  if (!cx) continue;
                  const xx = sx(cx);
                  Ox = Math.max(Ox, xx.left), rx = Math.max(rx, xx.top), Kx = Math.min(Kx, xx.right), hx = Math.min(hx, xx.bottom)
                }
                return Kx <= Ox || hx <= rx ? null : {
                  left: Ox,
                  top: rx,
                  width: Kx - Ox,
                  height: hx - rx
                }
              })(Jx.getBoundingClientRect(), (xx => {
                const Hx = performance.now();
                return (rx.of !== xx || Hx - rx.atMs > 500) && (rx = {
                  of: xx,
                  atMs: Hx,
                  list: [dx(xx, "y"), dx(xx, "x")]
                }), rx.list
              })(Jx)) : null)
            };
          return Ox = requestAnimationFrame(cx), () => {
            cancelAnimationFrame(Ox), hx(null), xx.hide()
          }
        }), [Hx, xx]), (0, Ex.jsx)(Lx, {
          placer: xx,
          className: "PadFocusRing"
        })
      },
      xc = (xx, Hx) => {
        xx.style.transform = `translate3d(${Hx.x}px, ${Hx.y}px, 0)`, xx.classList.toggle("Visible", Hx.visible), xx.classList.toggle("Pressed", Hx.pressed)
      },
      Hc = () => {
        const xx = (0, lx.useRef)(null);
        return (0, lx.useEffect)((() => {
          const Hx = Bx.subscribe((Hx => {
            xx.current && xc(xx.current, Hx)
          }));
          return xx.current && xc(xx.current, Bx.get()), Hx
        }), []), (0, Ex.jsx)("div", {
          ref: xx,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Ex.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Oc = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      rc = "PadOverThirdParty",
      Kc = new Set(Oc.map((xx => xx.id))),
      hc = () => {
        const xx = Oc.map((xx => {
            let {
              id: Hx,
              find: Ox,
              startSelectors: rx
            } = xx;
            return (0, Or.j)({
              id: Hx,
              kind: "popup",
              getRoot: () => {
                const xx = Ox(),
                  Hx = xx ? ((xx, Hx) => {
                    var Ox;
                    for (const rx of Hx) {
                      const Hx = xx.querySelector(rx);
                      if (Hx) return Hx
                    }
                    return null !== (Ox = [...xx.querySelectorAll("button")].find((xx => !xx.matches(".fc-cta-consent")))) && void 0 !== Ox ? Ox : null
                  })(xx, rx) : null;
                if (xx && Hx && !Hx.hasAttribute("data-pad-default-focus")) {
                  for (const Hx of xx.querySelectorAll("[data-pad-default-focus]")) Hx.removeAttribute("data-pad-default-focus");
                  for (const Hx of xx.querySelectorAll("[data-pad-hint-bar-avoid]")) Hx.removeAttribute("data-pad-hint-bar-avoid");
                  Hx.setAttribute("data-pad-default-focus", ""), ((xx, Hx) => {
                    let Ox = xx;
                    for (let rx = xx.parentElement; rx && Hx.contains(rx) && !(rx.getBoundingClientRect().height >= window.innerHeight / 2); rx = rx.parentElement) Ox = rx;
                    return Ox
                  })(Hx, xx).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return xx
              },
              close: null,
              memoryKey: null
            })
          })),
          Hx = document.documentElement,
          Ox = cx.f.onFrame((() => {
            const xx = (0, Xx.k)() ? Dr() : null,
              Ox = !!xx && (rx = xx.layer, Kc.has(rx.id));
            var rx;
            Hx.classList.contains(rc) !== Ox && Hx.classList.toggle(rc, Ox)
          }));
        return () => {
          for (const Hx of xx) Hx();
          Ox(), Hx.classList.remove(rc)
        }
      },
      cc = "PadLargePointer",
      Jc = () => {
        (0, lx.useEffect)((() => {
          const xx = (0, Ax.m)(document.body),
            Hx = vr.install(),
            Ox = yh.install(),
            rx = hc();
          return () => {
            xx(), Hx(), Ox(), rx()
          }
        }), []);
        const {
          largePointer: xx
        } = (0, ix.m)(), Hx = (0, nh.u)() && xx;
        return (0, lx.useEffect)((() => {
          if (Hx) return document.documentElement.classList.add(cc), () => {
            document.documentElement.classList.remove(cc)
          }
        }), [Hx]), (0, Jx.createPortal)((0, Ex.jsxs)(Ex.Fragment, {
          children: [(0, Ex.jsx)(wh, {}), (0, Ex.jsx)(vh, {}), (0, Ex.jsx)(Hc, {})]
        }), document.body)
      };
    var tc = Ox(10265),
      Sc = Ox(10291),
      Dc = Ox(10281);
    Ox(10300);
    const oc = (xx, Hx) => {
        const [Ox, rx] = (0, lx.useState)(!1), [Kx, hx] = (0, lx.useState)(null), cx = (0, lx.useRef)(null), Jx = (0, lx.useCallback)((xx => {
          cx.current = xx, hx(xx)
        }), []), tx = (0, lx.useCallback)((() => {
          rx(!1), Jx(null)
        }), [Jx]), Dx = (0, lx.useCallback)((() => {
          rx(!0)
        }), []), ox = (0, lx.useCallback)(((xx, Hx) => {
          Jx((0, Dc.H)(xx, Hx, cx.current))
        }), [Jx]);
        (0, lx.useLayoutEffect)((() => (Hx(Ox), (0, lh.t)(xx, Ox), Sx.j.ao(lh.j), () => {
          Hx(!1), (0, lh.t)(xx, !1), Sx.j.ao(lh.j)
        })), [Ox, xx, Hx]), (0, NK.e)("appManagerUpdated|activeInputDevice", (xx => {
          "gamepad" !== xx && tx()
        })), (0, NK.e)("appManagerUpdated|gameState", (xx => {
          "inGame" !== xx && tx()
        }));
        const ix = () => {
          (0, tO.j)() && tx()
        };
        return (0, NK.e)("appManagerUpdated|openEverythingMenuName", ix), (0, NK.e)("appManagerUpdated|openInGameMenuName", ix), {
          open: Ox,
          picked: Kx,
          pickedRef: cx,
          show: Dx,
          aim: ox,
          close: tx
        }
      },
      ic = xx => {
        let {
          className: Hx,
          slotCount: Ox,
          picked: rx,
          slotLabel: Kx,
          renderSlot: hx,
          centre: cx
        } = xx;
        const Jx = Array.from({
          length: Ox
        }, ((xx, Hx) => Hx));
        return (0, Ex.jsx)("div", {
          className: px()("EmoteWheelOverlay PadRadialWheel", Hx),
          children: (0, Ex.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * Dc.q + "rem",
              height: 2 * Dc.q + "rem"
            },
            children: [(0, Ex.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${Dc.m} ${Dc.m}`,
              children: [Jx.map((xx => (0, Ex.jsx)("path", {
                d: (0, Dc.u)(xx, Ox, Dc.e, Dc.h, Dc.k),
                className: px()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: xx === rx
                }),
                "aria-label": Kx(xx)
              }, xx))), (0, Ex.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: Dc.e,
                cy: Dc.e,
                r: Dc.k
              }), (0, Ex.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: Dc.e,
                cy: Dc.e,
                r: Dc.h
              }), null !== rx && (0, Ex.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, Dc.u)(rx, Ox, Dc.e, Dc.h, Dc.k)
              })]
            }), Jx.map((xx => {
              const Hx = (0, Dc.A)(xx, Ox);
              return (0, Ex.jsx)("div", {
                className: px()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: xx === rx
                }),
                style: {
                  left: `calc(50% + ${Dc.b*Math.cos(Hx)}rem)`,
                  top: `calc(50% + ${Dc.b*Math.sin(Hx)}rem)`
                },
                "aria-hidden": !0,
                children: hx(xx)
              }, xx)
            })), (0, Ex.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: cx
            })]
          })
        })
      },
      Xc = Dh.g.length,
      Ic = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = oc("chat", bO.s), Ox = (0, Yh.s)();
        return (0, NK.e)(bO.q, (() => {
          Hx.open || (0, tc.f)() || (0, Sc.o)() || "inGame" !== tx.b.get("gameState") || (0, tO.j)() || !(0, dO.d)() || Hx.show()
        })), (0, NK.e)(bO.h, (xx => {
          Hx.open && Hx.aim(xx, Xc)
        })), (0, NK.e)(bO.o, (() => {
          var xx;
          if (!Hx.open) return;
          const rx = Hx.pickedRef.current;
          null !== rx ? Dh.i.claim(performance.now()) && (Hx.close(), null === (xx = (0, dO.d)()) || void 0 === xx || xx.sendLine(Ox[rx])) : Hx.close()
        })), (0, NK.e)(bO.k, Hx.close), Hx.open ? (0, Ex.jsx)(ic, {
          className: "QuickChatWheel",
          slotCount: Xc,
          picked: Hx.picked,
          slotLabel: xx => Ox[xx],
          renderSlot: xx => Ox[xx],
          centre: null !== Hx.picked ? Ox[Hx.picked] : xx("controller:quickChatPick")
        }) : null
      },
      jc = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = oc("actionButton", Sc.p), [Ox, rx] = (0, lx.useState)([]);
        if ((0, NK.e)(Sc.i, (xx => {
            Hx.open || (0, tc.f)() || (0, bO.e)() || "inGame" !== tx.b.get("gameState") || (0, tO.j)() || (rx(xx), Hx.show())
          })), (0, NK.e)(Sc.b, (xx => {
            Hx.open && Hx.aim(xx, Ox.length)
          })), (0, NK.e)(Sc.f, (() => {
            if (!Hx.open) return;
            const xx = Hx.pickedRef.current;
            Hx.close(), null !== xx && Sx.j.ao(Sc.l, Ox[xx])
          })), (0, NK.e)(Sc.e, Hx.close), !Hx.open) return null;
        const hx = null !== Hx.picked ? Ox[Hx.picked] : null;
        return (0, Ex.jsx)(ic, {
          className: "ActionWheel",
          slotCount: Ox.length,
          picked: Hx.picked,
          slotLabel: Hx => {
            const rx = Ox[Hx];
            return "reload" === rx.kind ? xx("controller:gameplayReload") : "customButton" === rx.kind ? rx.description || rx.icon : "touchButton" === rx.kind && "string" === typeof rx.label ? rx.label : ""
          },
          renderSlot: xx => (0, Ex.jsx)(YK, {
            action: Ox[xx]
          }),
          centre: hx ? (0, Ex.jsx)(YK, {
            action: hx
          }) : xx("controller:actionWheelPick")
        })
      };
    var Nc = Ox(99);
    const Ac = () => ((0, lx.useEffect)((() => {
        var xx, Hx;
        const Ox = (0, Ax.m)(document.getElementById("root")),
          rx = (0, Xx.g)(),
          Kx = (() => {
            const xx = [Sx.j.subscribe(HK.g, (() => {
                hK("blockBreak")
              })), Sx.j.subscribe("damagedByOtherPlayer", (() => {
                hK("damage")
              })), Sx.j.subscribe("yourAttackHit", (xx => {
                let {
                  hitSelf: Hx
                } = xx;
                Hx || hK("hit")
              }))],
              Hx = cx.f.onActivePadChanged((xx => {
                xx && hK("connect")
              }));
            return () => {
              for (const Hx of xx) Sx.j.unsubscribe(Hx);
              Hx()
            }
          })(),
          hx = (() => {
            const xx = new oK({
              getVisitId: DK.getVisitSessionId,
              peekVisitId: DK.peekVisitSessionId,
              readReportedVisitId: () => {
                const xx = SK.j.getItem(iK);
                return "string" === typeof xx ? xx : null
              },
              writeReportedVisitId: xx => {
                SK.j.setItem(iK, xx)
              },
              isPadActive: Xx.k,
              getPadFamily: () => {
                var xx, Hx;
                return null !== (xx = null === (Hx = cx.f.getActivePad()) || void 0 === Hx ? void 0 : Hx.family) && void 0 !== xx ? xx : null
              },
              canReport: JK.isBloxdGa4Ready,
              getInputType: tK.d,
              bo: JK.logControllerUsedToGtag
            });
            let Hx = 0,
              Ox = null;
            const rx = Kx => {
                null === Ox && ("notReady" !== xx.check(Kx) || null !== Ox || Hx >= 20 || (Hx++, Ox = setTimeout((() => {
                  Ox = null, rx(!1)
                }), 3e3)))
              },
              Kx = Sx.j.subscribe("appManagerUpdated|activeInputDevice", (() => {
                rx(!0)
              })),
              hx = (0, DK.onVisitStarted)((() => {
                Hx = 0, rx(!0)
              }));
            return () => {
              Sx.j.unsubscribe(Kx), hx(), null !== Ox && clearTimeout(Ox)
            }
          })(),
          Jx = cx.f.onFrame(((xx, Hx, Ox) => {
            const rx = (0, Xx.p)(xx, Ox);
            ox.b.dispatch(xx, Hx, rx)
          }));
        let Dx = null !== (xx = null === (Hx = cx.f.getActivePad()) || void 0 === Hx ? void 0 : Hx.family) && void 0 !== xx ? xx : null;
        const Ix = cx.f.onActivePadChanged((xx => {
            var Hx, Ox;
            (ox.b.reset(), (0, Xx.r)(), Sx.j.ao(cx.b, xx), (null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.family) && void 0 !== Hx ? Hx : null) !== Dx) && (Dx = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.family) && void 0 !== Ox ? Ox : null, Sx.j.ao(ix.d, (0, ix.h)()));
            !xx && (0, Xx.k)() && (0, Xx.v)(tx.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          jx = () => {
            "visible" !== document.visibilityState && ox.b.clear()
          },
          Nx = () => {
            ox.b.clear()
          };
        document.addEventListener("visibilitychange", jx), window.addEventListener("blur", Nx), cx.f.start(), (0, cK.l)();
        const fx = null;
        return () => {
          Ox(), rx(), Kx(), hx(), Jx(), Ix(), document.removeEventListener("visibilitychange", jx), window.removeEventListener("blur", Nx), cx.f.stop(), null === fx || void 0 === fx || fx()
        }
      }), []), (0, Ex.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Ex.jsx)(QK, {}), (0, Ex.jsx)(UK, {}), (0, Ex.jsx)(qK, {}), (0, Ex.jsx)(mh, {}), (0, Ex.jsx)(Jc, {}), (0, Ex.jsx)(Ic, {}), (0, Ex.jsx)(jc, {})]
      })),
      fc = () => Nc.featureFlags.useControllerSupport ? (0, Ex.jsx)(Ac, {}) : null;
    var Tc = Ox(9652),
      ac = Ox(10309);
    const Pc = new Set(cK.j),
      zc = xx => `${ac.m}${(0,ix.i)()}/${xx}`,
      Wc = xx => {
        if (!(0, ac.i)(xx)) return null;
        const [Hx, Ox] = xx.slice(ac.m.length).split("/");
        return (0, Tc.e)(Hx) && Pc.has(Ox) ? (0, cK.i)(Hx, Ox) : null
      };
    var Yc = Ox(10312);
    const Fc = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (0, Xx.w)(), {
          gameState: Ox,
          isUiHidden: rx
        } = (0, tx.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: hx,
          sneakMode: cx
        } = (0, ix.m)(), [Jx, Sx] = (0, lx.useState)(Yc.d);
        return (0, NK.e)(MK.s, Sx), Hx && !rx && "inGame" === Ox && Jx ? (0, Ex.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!hx && (0, Ex.jsx)(zK, {
            glyph: (0, Dx.j)("toggle" === cx ? "sneak" : "sneakToggle")
          }), (0, Ex.jsx)("span", {
            children: xx("controller:gameplaySneaking")
          })]
        }) : null
      },
      uc = 12,
      dc = xx => {
        let {
          trigger: Hx,
          className: Ox,
          children: rx
        } = xx;
        const Kx = (0, lx.useRef)(null);
        return (0, lx.useEffect)((() => {
          let xx = 0;
          const Ox = dx(Hx, "y"),
            rx = () => {
              xx = requestAnimationFrame(rx);
              const hx = Kx.current;
              if (!hx || null === Hx || void 0 === Hx || !Hx.isConnected) return;
              const {
                left: cx,
                top: Jx
              } = function(xx, Hx, Ox) {
                let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const hx = xx.left + xx.width / 2,
                  cx = Math.max(uc, Ox.width - uc - Hx.width),
                  Jx = Math.min(Math.max(hx - Hx.width / 2, uc), cx),
                  tx = Ox.height - rx;
                let Sx = 0,
                  Dx = tx;
                if (Kx) {
                  const xx = Math.max(0, Kx.top),
                    rx = Math.min(tx, Kx.bottom);
                  rx - xx >= Math.max(Ox.height / 2, Hx.height + 24) && (Sx = xx, Dx = rx)
                }
                const ox = xx.top + xx.height / 2 < (Sx + Dx) / 2 ? Dx - uc - Hx.height : Sx + uc;
                return {
                  left: Jx,
                  top: Math.max(uc, ox)
                }
              }(Hx.getBoundingClientRect(), {
                width: hx.offsetWidth,
                height: hx.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Rh)) || 0, null !== Ox && void 0 !== Ox && Ox.isConnected ? Ox.getBoundingClientRect() : null);
              hx.style.transform = `translate3d(${Math.round(cx)}px, ${Math.round(Jx)}px, 0)`, hx.style.visibility = "visible"
            };
          return rx(), () => {
            cancelAnimationFrame(xx)
          }
        }), [Hx]), (0, Ex.jsx)("div", {
          ref: Kx,
          className: Ox,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: rx
        })
      };
    var Gc = Ox(1641),
      bc = Ox(10319),
      Mc = Ox(1778),
      Qc = Ox(10328),
      mc = Ox(10333);
    const sc = {
        shop: {
          icon: "cart-shopping",
          labelKey: "controller:menusShop"
        },
        tasks: {
          icon: "bars",
          labelKey: "controller:menusTasks"
        },
        invite: {
          icon: "user-plus",
          labelKey: "controller:menusInvite"
        },
        leave: {
          icon: "arrow-left",
          labelKey: "settingsMenu:exitGame"
        }
      },
      nc = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (0, Xx.w)(), Ox = (0, bc.c)(), rx = (0, pK.k)("_tasks"), hx = (0, pK.k)("_availableLeaderboards");
        if (!Hx) return null;
        const cx = (xx => {
          let {
            hasShop: Hx,
            hasTasksOrLeaderboards: Ox,
            canInvite: rx
          } = xx;
          const Kx = [];
          return Hx && Kx.push("shop"), Ox && Kx.push("tasks"), rx && Kx.push("invite"), Kx.push("leave"), Kx
        })({
          hasShop: Ox,
          hasTasksOrLeaderboards: !(!rx && !hx),
          canInvite: !!Nc.featureFlags.canUseInviteLinks
        });
        return (0, Ex.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: cx.map((Hx => {
            const {
              icon: Ox,
              labelKey: rx
            } = sc[Hx], Kx = "leave" === Hx ? Mc.M : Mc.g;
            return (0, Ex.jsx)(Kx, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (xx => {
                  switch (xx) {
                    case "shop":
                      return Sx.j.ao(mc.i), void tx.b.set({
                        openEverythingMenuName: JO.m.SHOP
                      });
                    case "tasks":
                      return void Sx.j.ao("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void Sx.j.ao("toggleMenu", "inviteLink");
                    case "leave":
                      (0, Qc.e)()
                  }
                })(Hx)
              },
              children: (0, Ex.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Ex.jsx)(Gc.e, {
                  name: Ox
                }), (0, Ex.jsx)("span", {
                  children: xx(rx)
                })]
              })
            }, Hx)
          }))
        })
      };
    var lc = Ox(2379);
    const ec = Ix.z,
      pc = ["forward", "backward", "left", "right", "sprint"],
      Ec = xx => xx.ctrlKey || xx.altKey || "Alt" === xx.key || "ArrowUp" === xx.key || "ArrowDown" === xx.key || "Tab" === xx.code || "/" === xx.key || "Slash" === xx.code;
    class Rc {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Ix.$).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(xx) {
        this.armed = xx
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Hx ? !xx.repeat && this.swallowedKeys.delete(xx.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(xx.code),
          continues: !1
        } : "Escape" === xx.key || xx.repeat && !this.swallowedKeys.has(xx.code) ? {
          swallow: !1,
          continues: !1
        } : Ox ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(xx.code), {
          swallow: !0,
          continues: (0, Xx.i)(xx)
        })
      }
      onKeyUp(xx) {
        return this.swallowedKeys.delete(xx.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kx = (0, Ix.s)(xx.values, this.previousHeld),
          hx = null === Ox ? -1 : (0, Ix.n)(Ox),
          cx = hx >= 0 && Kx[hx] && !this.previousHeld[hx],
          Jx = Kx.some(((xx, Hx) => xx && !this.previousHeld[Hx] && Hx !== hx)),
          tx = Math.hypot(xx.leftStick.x, xx.leftStick.y) >= ec,
          Sx = Math.hypot(xx.rightStick.x, xx.rightStick.y) >= ec,
          Dx = tx && !this.leftStickWasPressed || Sx && !this.rightStickWasPressed;
        this.previousHeld = Kx, this.leftStickWasPressed = tx, this.rightStickWasPressed = Sx;
        let ox = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, ox = !0);
        const ix = !Hx && cx && !rx,
          Xx = !ix && this.armed && !Hx && (Jx || Dx);
        return (ix || Xx) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Xx, ox = !0), {
          continues: Xx,
          back: ix,
          consumeHeld: ox
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Uc = new Set([...lc.n, ...lc.C]),
      qc = xx => ((xx, Hx, Ox) => {
        const rx = Object.keys(Hx).filter((rx => !Ox.has(rx) && Hx[rx].includes(xx)));
        return rx.length > 0 && rx.every((xx => pc.includes(xx)))
      })(xx, lc.v, Uc),
      Lc = (xx, Hx, Ox) => {
        const rx = new Rc,
          Kx = xx => {
            if (!xx.isTrusted) return;
            const {
              swallow: Ox,
              continues: Kx
            } = rx.onKeyDown(xx, !(0, Xx.A)(xx) || (0, xK.g)() || (0, tO.j)(), qc(xx.code));
            Ox && (xx.stopImmediatePropagation(), Ec(xx) && xx.preventDefault()), Kx && ((0, Xx.v)("keyboardMouse"), Hx())
          },
          hx = xx => {
            xx.isTrusted && rx.onKeyUp(xx) && (xx.stopImmediatePropagation(), Ec(xx) && xx.preventDefault())
          },
          Jx = () => {
            rx.forgetKeys()
          };
        window.addEventListener("keydown", Kx, !0), window.addEventListener("keyup", hx, !0), window.addEventListener("blur", Jx);
        const tx = cx.f.onFrame((xx => {
            const Kx = ox.b.getActiveConsumerName(),
              hx = Ox(),
              cx = hx ? (0, Dx.j)("menuBack") : null,
              Jx = null !== Kx && "gameplay" !== Kx,
              {
                continues: tx,
                back: Sx,
                consumeHeld: Ix
              } = rx.onPadFrame(xx, Jx, cx, (0, Xx.o)(xx));
            if (Ix) {
              const xx = (0, ix.h)().swapSticks ? "right" : "left";
              ox.b.consumeAllHeld(rx.consumeLeavesMoveStick() ? xx : null)
            }
            Sx ? null === hx || void 0 === hx || hx() : tx && Hx()
          })),
          Sx = (0, xK.j)(`pressToContinue:${xx}`, (() => rx.blocksGameplay()));
        return {
          setArmed: xx => {
            rx.setArmed(xx)
          },
          dispose: () => {
            window.removeEventListener("keydown", Kx, !0), window.removeEventListener("keyup", hx, !0), window.removeEventListener("blur", Jx), tx(), Sx()
          }
        }
      };
    var Vc = Ox(6192),
      wc = Ox(4964),
      Bc = Ox(4623),
      Zc = Ox(9656);
    const gc = xx => {
        let {
          text: Hx
        } = xx;
        return (0, Ex.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Hx
        })
      },
      Cc = xx => {
        let {
          label: Hx,
          hint: Ox,
          options: rx,
          value: hx,
          onChange: cx
        } = xx;
        const {
          t: Jx
        } = (0, Kx.D)();
        return (0, Ex.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ex.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Ex.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Ex.jsx)("div", {
                className: "SliderText",
                children: Hx
              }), Ox && (0, Ex.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Ox
              })]
            }), (0, Ex.jsx)(Bc.e, {
              options: rx.map((xx => ({
                label: "label" in xx ? xx.label : Jx(xx.labelKey),
                value: xx.value
              }))),
              value: hx,
              onChange: xx => {
                cx(xx.value)
              }
            })]
          })
        })
      },
      kc = xx => {
        let {
          settingKey: Hx,
          label: Ox,
          range: rx,
          format: Kx
        } = xx;
        const hx = (0, ix.m)();
        return (0, Ex.jsx)(Vc.j, {
          name: Ox,
          min: rx.min,
          max: rx.max,
          step: rx.step,
          padStep: rx.step,
          initValue: hx[Hx],
          format: Kx,
          onChange: xx => {
            (0, ix.j)({
              [Hx]: (0, Zc.q)(xx, rx)
            })
          }
        })
      };
    var yc = Ox(10338),
      vc = Ox(10340);
    const xJ = xx => xx instanceof DOMException && ("SecurityError" === xx.name || "NotAllowedError" === xx.name),
      HJ = xx => {
        const [Hx] = [...xx.controllers].sort(((xx, Hx) => vc.k[xx] - vc.k[Hx]));
        return vc.j[Hx]
      },
      OJ = xx => {
        (0, yc.b)().allowPhoneMotion().catch((Hx => {
          xx && xJ(Hx) ? xx() : console.warn("Could not enable the motion sensor", Hx)
        }))
      },
      rJ = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      KJ = xx => {
        let {
          status: Hx
        } = xx;
        const {
          t: Ox
        } = (0, Kx.D)(), [rx, hx] = (0, lx.useState)(null), cx = `${Hx.controllers.join(",")}|${Hx.phoneMotion}`;
        (0, lx.useEffect)((() => {
          hx(null)
        }), [cx]);
        const Jx = () => {
          (0, yc.b)().connectController().then((xx => {
            hx(xx > 0 ? "openFailed" : null)
          })).catch((xx => {
            xJ(xx) ? hx("needsClick") : console.warn("Could not connect motion controller", xx)
          }))
        };
        if (Hx.hidSupported) {
          let xx = Ox("controller:settingsGyroConnectHint");
          return "needsClick" === rx ? xx = Ox("controller:settingsGyroConnectNeedsClick") : "openFailed" === rx ? xx = Ox("controller:settingsGyroOpenFailed") : Hx.controllers.length > 0 && (xx = Ox("controller:settingsGyroConnected", {
            name: HJ(Hx)
          })), (0, Ex.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Ex.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Ex.jsx)("div", {
                className: "ControllerSettingsHint",
                children: xx
              }), (0, Ex.jsx)(Mc.g, {
                onClick: Jx,
                children: Ox("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Hx.phoneMotion) return (0, Ex.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ex.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === rx && (0, Ex.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Ox("controller:settingsGyroAllowNeedsTap")
            }), (0, Ex.jsx)(Mc.g, {
              onClick: () => {
                OJ((() => {
                  hx("needsTap")
                }))
              },
              children: Ox("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const tx = rJ[Hx.phoneMotion];
        return tx ? (0, Ex.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Ox(tx)
        }) : null
      },
      hJ = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (0, ix.m)(), Ox = (0, yc.c)(), rx = (0, Xx.x)(), hx = !Ox.hidSupported && Ox.phoneSupported && !Ox.padConnected, cx = (Ox.hidSupported || Ox.phoneSupported) && !hx, Jx = (0, Dx.j)("pause");
        return (0, Ex.jsxs)(Ex.Fragment, {
          children: [(0, Ex.jsx)(gc, {
            text: xx("controller:settingsGyro")
          }), hx && (0, Ex.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsGyroPhoneNeedsController")
          }), !cx && !hx && (0, Ex.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx(Ox.hidBlocked || Ox.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), cx && (0, Ex.jsx)(Vc.b, {
            label: xx(Ox.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Hx.gyroAiming,
            onClick: xx => {
              var Hx, Ox;
              (0, ix.j)({
                gyroAiming: xx
              });
              const rx = null === (Hx = null === (Ox = navigator.userActivation) || void 0 === Ox ? void 0 : Ox.isActive) || void 0 === Hx || Hx;
              if (!xx || !rx) return;
              const Kx = (0, yc.b)(),
                hx = Kx.getStatus();
              hx.hidSupported ? Kx.connectControllerIfNoneGranted().catch((xx => {
                console.warn("Motion controller picker unavailable", xx)
              })) : "needsPermission" === hx.phoneMotion && OJ()
            },
            circleInfoText: xx(Ox.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), cx && Ox.hidSupported && (0, Ex.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsGyroSteamHint")
          }), cx && Hx.gyroAiming && (0, Ex.jsxs)(Ex.Fragment, {
            children: [(0, Ex.jsx)(KJ, {
              status: Ox
            }), (0, Ex.jsx)(kc, {
              settingKey: "gyroSensitivity",
              label: xx("controller:settingsGyroSensitivity"),
              range: Zc.F,
              format: Zc.z
            }), (0, Ex.jsx)(Cc, {
              label: xx("controller:settingsGyroActivation"),
              hint: "aiming" === Hx.gyroActivation && (0, Ex.jsx)(wc.c, {
                text: xx("controller:settingsGyroAimingHint", {
                  button: wc.d
                }),
                glyph: (0, Dx.j)("use")
              }),
              options: Zc.C,
              value: Hx.gyroActivation,
              onChange: xx => {
                (0, ix.j)({
                  gyroActivation: xx
                })
              }
            }), "button" === Hx.gyroActivation && (0, Ex.jsx)(Cc, {
              label: xx("controller:settingsGyroButton"),
              hint: xx("controller:settingsGyroButtonHint"),
              options: Zc.l.filter((xx => xx !== Jx || xx === Hx.gyroButton)).map((xx => ({
                label: PK(rx, xx),
                value: xx
              }))),
              value: Hx.gyroButton,
              onChange: xx => {
                (0, ix.j)({
                  gyroButton: xx
                })
              }
            })]
          })]
        })
      };
    var cJ = Ox(2242);
    const JJ = () => {
      const {
        t: xx
      } = (0, Kx.D)(), Hx = (0, ix.m)(), Ox = (0, Xx.x)();
      return (0, Ex.jsxs)(Ex.Fragment, {
        children: [(0, Ex.jsx)(gc, {
          text: xx("controller:settingsAccessibility")
        }), (0, Ex.jsx)(Vc.b, {
          label: xx("controller:settingsSwapConfirmBack"),
          checked: (0, Dx.B)(Hx.swapConfirmBack, Ox),
          onClick: xx => {
            (0, ix.j)({
              swapConfirmBack: xx === (0, Dx.B)(null, Ox) ? null : xx
            }), cJ.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: xx("controller:settingsSwapConfirmBackInfo")
        }), (0, Ex.jsx)(Cc, {
          label: xx("controller:settingsButtonRepeat"),
          hint: xx("controller:settingsButtonRepeatHint"),
          options: Zc.k,
          value: Hx.buttonRepeat,
          onChange: xx => {
            (0, ix.j)({
              buttonRepeat: xx
            })
          }
        }), (0, Ex.jsx)(Cc, {
          label: xx("controller:settingsTapHoldTime"),
          hint: xx("controller:settingsTapHoldTimeHint"),
          options: Zc.ib,
          value: Hx.tapHoldTime,
          onChange: xx => {
            (0, ix.j)({
              tapHoldTime: xx
            })
          }
        }), (0, Ex.jsx)(Cc, {
          label: xx("controller:settingsEmoteButton"),
          hint: xx("wheel" === Hx.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Zc.u,
          value: Hx.emoteButton,
          onChange: xx => {
            (0, ix.j)({
              emoteButton: xx
            })
          }
        }), (0, Ex.jsx)(Cc, {
          label: xx("controller:settingsAttackMode"),
          hint: xx("toggle" === Hx.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Zc.i,
          value: Hx.attackMode,
          onChange: xx => {
            (0, ix.j)({
              attackMode: xx
            })
          }
        }), (0, Ex.jsx)(Vc.b, {
          label: xx("controller:settingsLargePointer"),
          checked: Hx.largePointer,
          onClick: xx => {
            (0, ix.j)({
              largePointer: xx
            })
          },
          circleInfoText: xx("controller:settingsLargePointerInfo")
        })]
      })
    };
    var tJ = Ox(10344);
    const SJ = new class {
        constructor(xx) {
          this.router = xx, this.current = null
        }
        claim(xx, Hx) {
          const Ox = this.current;
          Ox && (this.current = null, Ox.release(), Ox.onTakenOver());
          const rx = this.router.register({
              ...xx,
              name: "capture"
            }),
            Kx = {
              release: rx,
              onTakenOver: Hx
            };
          return this.current = Kx, () => {
            this.current === Kx && (this.current = null), rx()
          }
        }
      }(ox.b),
      DJ = xx => {
        (0, lx.useEffect)((() => {
          if (!xx) return;
          const Hx = xx();
          let Ox = !1;
          const rx = () => {
              Ox || (Ox = !0, Hx.onEnd())
            },
            Kx = SJ.claim({
              isActive: () => !Ox,
              onFrame: xx => {
                Hx.onFrame(xx, rx)
              }
            }, rx),
            hx = void 0 === Hx.timeoutMs ? void 0 : window.setTimeout(rx, Hx.timeoutMs),
            cx = xx => {
              "Escape" === xx.key && (xx.preventDefault(), xx.stopPropagation(), rx())
            };
          return window.addEventListener("keydown", cx, !0), () => {
            Ox = !0, Kx(), window.clearTimeout(hx), window.removeEventListener("keydown", cx, !0)
          }
        }), [xx])
      },
      oJ = xx => {
        let {
          row: Hx,
          capturing: Ox,
          onCapture: rx,
          holdFillRef: hx,
          onRebind: cx,
          swapped: Jx
        } = xx;
        const {
          t: tx
        } = (0, Kx.D)();
        if ("fixed" === Hx.kind) return (0, Ex.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Ex.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ex.jsx)("div", {
              className: "ControlName",
              children: tx(Hx.labelKey)
            }), (0, Ex.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Ex.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Ex.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Ex.jsx)(zK, {
                    glyph: "move" === Hx.stick ? (0, Dx.o)() : (0, Dx.n)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Sx
        } = Hx, ox = (0, Dx.j)(Sx), ix = (0, Dx.k)(Sx), Xx = ox !== ix && (0, Dx.d)(Sx, ix);
        return (0, Ex.jsxs)("div", {
          className: px()("ControlRow PadControlRow", {
            Capturing: Ox
          }),
          children: [(0, Ex.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ex.jsx)("div", {
              className: "ControlName",
              children: tx(Zc.d[Sx])
            }), (0, Ex.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Ox && (0, Ex.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Ex.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    rx(Sx)
                  },
                  children: (0, Ex.jsx)(zK, {
                    glyph: ox
                  })
                }), Xx && (0, Ex.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: tx("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    cx(Sx, ix)
                  },
                  children: (0, Ex.jsx)(Gc.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), Ox && (0, Ex.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Ex.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Ex.jsx)("span", {
                    children: tx("controller:settingsCapturePrompt")
                  }), (0, Ex.jsx)("div", {
                    ref: hx,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Ex.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    rx(null)
                  },
                  children: "\xd7"
                })]
              }), Ox && (0, Ex.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Ex.jsx)(wc.c, {
                  text: tx((0, Dx.d)(Sx, (0, Dx.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: wc.d
                  }),
                  glyph: (0, Dx.j)("menuBack")
                })
              })]
            })]
          }), Jx.map((xx => (0, Ex.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Ex.jsx)(wc.c, {
              text: tx("controller:settingsSwapNotice", {
                action: tx(Zc.d[xx]),
                button: wc.d
              }),
              glyph: (0, Dx.j)(xx)
            })
          }, xx))), Ox && (0, Ex.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Zc.n}ms`
            }
          })]
        })
      },
      iJ = [],
      XJ = xx => {
        let {
          layoutSetting: Hx
        } = xx;
        const {
          t: Ox
        } = (0, Kx.D)(), rx = (0, ix.m)();
        (0, Xx.x)();
        const hx = (0, lx.useRef)(null),
          [cx, Jx] = (0, lx.useState)(null),
          tx = (0, lx.useCallback)(((xx, Hx) => {
            const Ox = (0, ix.h)().bindings;
            (0, Dx.z)(xx, Hx);
            const rx = (0, Dx.q)(Ox, xx);
            Jx(rx.length > 0 ? {
              action: xx,
              swapped: rx
            } : null)
          }), []),
          [Sx, jx] = ((xx, Hx) => {
            const [Ox, rx] = (0, lx.useState)(null), Kx = (0, lx.useMemo)((() => Ox ? () => {
              const Kx = (0, Dx.j)("menuBack"),
                hx = new Zc.b(Kx, (0, Dx.j)("menuConfirm"), (xx => (0, Dx.d)(Ox, xx)));
              return {
                onFrame: (rx, cx) => {
                  var Jx;
                  const tx = rx.frame.timestampMs,
                    Sx = hx.update({
                      ...rx,
                      isDown: xx => (0, Ix.J)(rx.frame.values, xx)
                    }, tx);
                  null === (Jx = xx.current) || void 0 === Jx || Jx.style.setProperty("width", 100 * hx.getBindHoldProgress(tx) + "%"), Sx && ("bind" === Sx.kind ? (ox.b.consumeButton(Sx.button), Hx(Ox, Sx.button)) : ox.b.consumeButton(Kx), cx())
                },
                onEnd: () => {
                  rx(null)
                },
                timeoutMs: Zc.n
              }
            } : null), [Ox, xx, Hx]);
            return DJ(Kx), [Ox, rx]
          })(hx, tx),
          Nx = xx => {
            xx && Jx(null), jx(xx)
          };
        (0, lx.useEffect)((() => {
          if (!cx) return;
          const xx = window.setTimeout((() => {
            Jx(null)
          }), Zc.gb);
          return () => {
            window.clearTimeout(xx)
          }
        }), [cx]);
        const Ax = !rx.swapSticks && 0 === Object.keys(rx.bindings).length;
        return (0, Ex.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Ex.jsx)("div", {
            className: "SliderText",
            children: Ox("controller:settingsRemap")
          }), (0, Ex.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Ox("controller:settingsRemapHint")
          }), (0, Ex.jsx)(Mc.M, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Ax,
            onClick: () => {
              Nx(null), Jx(null), (0, Dx.A)()
            },
            children: Ox("controller:settingsResetAll")
          }), Hx, Zc.Z.map(((xx, Hx) => (0, Ex.jsx)(tJ.d, {
            title: Ox(xx.titleKey),
            defaultOpen: 0 === Hx,
            children: xx.rows.map((xx => (0, Ex.jsx)(oJ, {
              row: xx,
              capturing: "action" === xx.kind && xx.action === Sx,
              onCapture: Nx,
              holdFillRef: hx,
              onRebind: tx,
              swapped: "action" === xx.kind && (null === cx || void 0 === cx ? void 0 : cx.action) === xx.action ? cx.swapped : iJ
            }, "action" === xx.kind ? xx.action : xx.labelKey)))
          }, xx.titleKey)))]
        })
      },
      IJ = xx => {
        let {
          deadzone: Hx,
          dotRef: Ox,
          labelKey: rx
        } = xx;
        const {
          t: hx
        } = (0, Kx.D)();
        return (0, Ex.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Ex.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Ex.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Hx + "%",
                height: 100 * Hx + "%"
              }
            }), (0, Ex.jsx)("div", {
              ref: Ox,
              className: "ControllerTesterDot"
            })]
          }), (0, Ex.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: hx(rx)
          })]
        })
      },
      jJ = (xx, Hx, Ox, rx) => {
        var Kx;
        xx && (xx.style.left = 50 + 50 * Math.max(-1, Math.min(1, Hx.x)) + "%", xx.style.top = 50 + 50 * Math.max(-1, Math.min(1, Hx.y)) + "%", null === (Kx = xx.parentElement) || void 0 === Kx || Kx.classList.toggle("Active", rx || Math.hypot(Hx.x, Hx.y) > Ox))
      },
      NJ = xx => {
        const Hx = {
            deadzone: xx.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Ox = {
            deadzone: xx.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return xx.swapSticks ? {
          left: Ox,
          right: Hx
        } : {
          left: Hx,
          right: Ox
        }
      },
      AJ = () => {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (() => {
          const [xx, Hx] = (0, lx.useState)((() => cx.f.getActivePad()));
          return (0, NK.e)(cx.b, (() => {
            Hx(cx.f.getActivePad())
          })), xx
        })(), Ox = NJ((0, ix.m)()), rx = (0, lx.useRef)(null), hx = (0, lx.useRef)(null), Jx = (0, lx.useRef)([]), tx = (0, lx.useRef)(null), Sx = (0, lx.useRef)(null), [Xx, jx] = (xx => {
          const [Hx, Ox] = (0, lx.useState)(!1), rx = (0, lx.useMemo)((() => Hx ? () => {
            const Hx = (0, Dx.j)("menuBack"),
              rx = new Zc.c;
            return {
              onFrame: (Ox, Kx) => {
                var hx;
                const cx = rx.update({
                  pressed: Ox.wasPressed(Hx),
                  UJ: Ox.isHeld(Hx)
                }, Ox.frame.timestampMs);
                null === (hx = xx.current) || void 0 === hx || hx.style.setProperty("width", 100 * cx + "%"), cx >= 1 && (ox.b.consumeButton(Hx), Kx())
              },
              onEnd: () => {
                Ox(!1)
              }
            }
          } : null), [Hx, xx]);
          return DJ(rx), [Hx, Ox]
        })(hx);
        (0, lx.useEffect)((() => {
          const xx = xx => {
            for (const Ox of Ix.cb) {
              const Hx = (0, Ix.n)(Ox),
                rx = Jx.current[Hx];
              if (!rx) continue;
              const Kx = xx.values[Hx];
              rx.classList.toggle("Pressed", Kx >= Ix.z), (0, Ix.M)(Hx) && rx.style.setProperty("--trigger-fill", `${Math.round(100*Kx)}%`)
            }
            const Hx = NJ((0, ix.h)());
            jJ(tx.current, xx.leftStick, Hx.left.deadzone, xx.values[(0, Ix.n)("LS")] >= Ix.z), jJ(Sx.current, xx.rightStick, Hx.right.deadzone, xx.values[(0, Ix.n)("RS")] >= Ix.z)
          };
          return Hx || xx((0, Ix.w)()), cx.f.onFrame(xx)
        }), [Hx]), (0, lx.useEffect)((() => {
          Hx || jx(!1)
        }), [Hx, jx]), (0, lx.useEffect)((() => {
          var xx;
          Xx && (null === (xx = rx.current) || void 0 === xx || xx.scrollIntoView({
            block: "nearest"
          }))
        }), [Xx]);
        const Nx = Zc.U.find((xx => xx.value === (null === Hx || void 0 === Hx ? void 0 : Hx.family)));
        return (0, Ex.jsxs)("div", {
          ref: rx,
          className: px()("SettingBox ControllerTester", {
            Testing: Xx
          }),
          children: [(0, Ex.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Ex.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Hx && (0, Ex.jsx)("div", {
                children: xx("controller:settingsTesterFamily", {
                  family: Nx ? xx(Nx.labelKey) : Hx.family
                })
              }), Hx && (0, Ex.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Hx.id
              }), !Hx && (0, Ex.jsx)("div", {
                children: xx("controller:settingsTesterNoPad")
              })]
            }), (Hx || Xx) && (0, Ex.jsx)(Mc.g, {
              className: "ControllerTesterToggle",
              onClick: () => {
                jx(!Xx)
              },
              children: xx(Xx ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Hx && !Xx && (0, Ex.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsTesterHint")
          }), Xx && (0, Ex.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Ex.jsx)(wc.c, {
              text: xx("controller:settingsTesterTesting", {
                button: wc.d
              }),
              glyph: (0, Dx.j)("menuBack")
            }), (0, Ex.jsx)("div", {
              ref: hx,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Ex.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Ex.jsx)(IJ, {
              deadzone: Ox.left.deadzone,
              dotRef: tx,
              labelKey: Ox.left.labelKey
            }), (0, Ex.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Ix.cb.map((xx => {
                const Ox = (0, Ix.n)(xx);
                return (0, Ex.jsx)("div", {
                  ref: xx => {
                    Jx.current[Ox] = xx
                  },
                  className: (0, Ix.M)(Ox) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Ex.jsx)(zK, {
                    glyph: xx,
                    family: null === Hx || void 0 === Hx ? void 0 : Hx.family
                  })
                }, xx)
              }))
            }), (0, Ex.jsx)(IJ, {
              deadzone: Ox.right.deadzone,
              dotRef: Sx,
              labelKey: Ox.right.labelKey
            })]
          })]
        })
      },
      fJ = (0, lx.memo)((function() {
        const {
          t: xx
        } = (0, Kx.D)(), Hx = (0, ix.m)(), [Ox, rx] = (0, lx.useState)(!1);
        return (0, lx.useEffect)((() => {
          if (!Ox) return;
          const xx = window.setTimeout((() => {
            rx(!1)
          }), Zc.gb);
          return () => {
            window.clearTimeout(xx)
          }
        }), [Ox]), (0, Ex.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Ex.jsx)(gc, {
            text: xx("controller:settingsLook")
          }), (0, Ex.jsx)(kc, {
            settingKey: "lookSensitivityX",
            label: xx("controller:settingsLookSensitivityX"),
            range: Zc.$,
            format: Zc.B
          }), (0, Ex.jsx)(kc, {
            settingKey: "lookSensitivityY",
            label: xx("controller:settingsLookSensitivityY"),
            range: Zc.$,
            format: Zc.B
          }), (0, Ex.jsx)(kc, {
            settingKey: "aimLookSensitivity",
            label: xx("controller:settingsAimLookSensitivity"),
            range: Zc.e,
            format: Zc.B
          }), (0, Ex.jsx)(Cc, {
            label: xx("controller:settingsLookCurve"),
            hint: xx("controller:settingsLookCurveHint"),
            options: Zc.O,
            value: Hx.lookCurve,
            onChange: xx => {
              (0, ix.j)({
                lookCurve: xx
              })
            }
          }), (0, Ex.jsx)(Vc.b, {
            label: xx("controller:settingsInvertLookX"),
            checked: Hx.invertLookX,
            onClick: xx => {
              (0, ix.j)({
                invertLookX: xx
              })
            }
          }), (0, Ex.jsx)(Vc.b, {
            label: xx("controller:settingsInvertLookY"),
            checked: Hx.invertLookY,
            onClick: xx => {
              (0, ix.j)({
                invertLookY: xx
              })
            }
          }), (0, Ex.jsx)(kc, {
            settingKey: "lookDeadzone",
            label: xx("controller:settingsLookDeadzone"),
            range: Zc.t,
            format: Zc.v
          }), (0, Ex.jsx)(hJ, {}), (0, Ex.jsx)(gc, {
            text: xx("controller:settingsMovement")
          }), (0, Ex.jsx)(kc, {
            settingKey: "moveDeadzone",
            label: xx("controller:settingsMoveDeadzone"),
            range: Zc.t,
            format: Zc.v
          }), (0, Ex.jsx)(Vc.b, {
            label: xx("controller:settingsAutoSprint"),
            checked: Hx.autoSprint,
            onClick: xx => {
              (0, ix.j)({
                autoSprint: xx
              })
            },
            circleInfoText: xx("controller:settingsAutoSprintInfo")
          }), (0, Ex.jsx)(Cc, {
            label: xx("controller:settingsSneak"),
            options: Zc.db,
            value: Hx.sneakMode,
            onChange: xx => {
              (0, ix.j)({
                sneakMode: xx
              })
            }
          }), (0, Ex.jsx)(gc, {
            text: xx("controller:settingsButtons")
          }), (0, Ex.jsx)(Cc, {
            label: xx("controller:settingsPromptFamily"),
            options: Zc.U,
            value: Hx.promptFamily,
            onChange: xx => {
              (0, ix.j)({
                promptFamily: xx
              })
            }
          }), (0, Ex.jsx)(Vc.b, {
            label: xx("controller:settingsHideButtonHints"),
            checked: Hx.hideButtonHints,
            onClick: xx => {
              (0, ix.j)({
                hideButtonHints: xx
              })
            }
          }), (0, Ex.jsx)(Vc.b, {
            label: xx("controller:settingsVibration"),
            checked: Hx.vibration,
            onClick: xx => {
              (0, ix.j)({
                vibration: xx
              }), xx && hK("preview")
            }
          }), (0, Ex.jsx)(kc, {
            settingKey: "cursorSpeed",
            label: xx("controller:settingsCursorSpeed"),
            range: Zc.s,
            format: Zc.B
          }), (0, Ex.jsx)(Vc.b, {
            label: xx("controller:settingsCursorMagnetism"),
            checked: Hx.cursorMagnetism,
            onClick: xx => {
              (0, ix.j)({
                cursorMagnetism: xx
              })
            }
          }), (0, Ex.jsx)(Vc.b, {
            label: xx("controller:settingsMenuBackToCategories"),
            checked: Hx.menuBackToCategories,
            onClick: xx => {
              (0, ix.j)({
                menuBackToCategories: xx
              })
            }
          }), (0, Ex.jsx)(XJ, {
            layoutSetting: (0, Ex.jsxs)(Ex.Fragment, {
              children: [Dx.f.map((Ox => (0, Ex.jsx)(Vc.b, {
                label: xx(Zc.J[Ox]),
                checked: (0, Dx.v)(Ox, Hx),
                onClick: xx => {
                  rx(!(0, Dx.F)(Ox, xx))
                }
              }, Ox))), Ox && (0, Ex.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: xx("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Ex.jsx)(JJ, {}), (0, Ex.jsx)(gc, {
            text: xx("controller:settingsAlternatives")
          }), (0, Ex.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsAlternativesHint")
          }), (0, Ex.jsx)(Cc, {
            label: xx("controller:settingsMenuNavigation"),
            hint: xx("controller:settingsMenuNavigationHint"),
            options: Zc.S,
            value: Hx.menuNavigation,
            onChange: xx => {
              (0, ix.j)({
                menuNavigation: xx
              })
            }
          }), (0, Ex.jsx)(Cc, {
            label: xx("controller:settingsInventoryNavigation"),
            hint: xx("controller:settingsInventoryNavigationHint"),
            options: Zc.H,
            value: Hx.inventoryNavigation,
            onChange: xx => {
              (0, ix.j)({
                inventoryNavigation: xx
              })
            }
          }), (0, Ex.jsx)(Cc, {
            label: xx("controller:settingsQuickChat"),
            hint: xx("controller:settingsQuickChatHint"),
            options: Zc.W,
            value: Hx.quickChat,
            onChange: xx => {
              (0, ix.j)({
                quickChat: xx
              })
            }
          }), (0, Ex.jsx)(Cc, {
            label: xx("controller:settingsLeaderboardButton"),
            hint: xx("controller:settingsLeaderboardButtonHint"),
            options: Zc.K,
            value: Hx.leaderboardButton,
            onChange: xx => {
              (0, ix.j)({
                leaderboardButton: xx
              })
            }
          }), (0, Ex.jsx)(gc, {
            text: xx("controller:settingsTester")
          }), (0, Ex.jsx)(AJ, {})]
        })
      }));
    (0, Kx.e)(rx);
    for (const WJ of (0, hx.r)()) WJ.connected ? cx.f.handleConnectionEvent(WJ) : cx.f.handleDisconnectionEvent(WJ);
    const TJ = () => null !== cx.f.getActivePad(),
      aJ = () => KO.getState(),
      PJ = () => KO.isSteppingSlots(),
      zJ = (xx, Hx) => {
        const Ox = vr.getFocused();
        vr.isActive() && Ox && xx.contains(Ox) && vr.setFocus(Hx, {
          scroll: !1
        })
      }
  },
  9629: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      h: () => Sx
    });
    var rx = Ox(1739),
      Kx = Ox(1733);
    const hx = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      cx = "28de",
      Jx = new Set(["1205"]),
      tx = (xx, Hx) => {
        const Ox = (0, rx.e)(xx);
        if ((null === Ox || void 0 === Ox ? void 0 : Ox.vendor) === cx) return Jx.has(Ox.product) ? "steamdeck" : "xbox";
        if (Ox && hx[Ox.vendor]) return hx[Ox.vendor];
        if ((0, Kx.e)(xx)) return "nintendo";
        const tx = `${xx} ${null!==Hx&&void 0!==Hx?Hx:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(tx) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(tx) ? "nintendo" : /steam deck/.test(tx) ? "steamdeck" : "xbox"
      },
      Sx = xx => {
        var Hx;
        return (null === (Hx = (0, rx.e)(xx)) || void 0 === Hx ? void 0 : Hx.vendor) === cx
      }
  },
  9663: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx,
      e: () => Jx
    });
    var rx = Ox(9623);
    const Kx = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      hx = new Set(["capture", "gameplay"]),
      cx = ["Up", "Down", "Left", "Right"],
      Jx = xx => cx.includes(xx),
      tx = .25;
    const Sx = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.UJ = new Array(rx.$).fill(!1), this.previousHeld = new Array(rx.$).fill(!1), this.consumedButtons = new Array(rx.$).fill(!1), this.suppressedReleases = new Array(rx.$).fill(!1), this.wakeOwned = new Array(rx.$).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, rx.w)()
      }
      register(xx) {
        return this.consumers.has(xx.name) && console.warn(`Controller consumer "${xx.name}" registered twice; the newer one replaces it.`), this.consumers.set(xx.name, xx), () => {
          var Hx;
          this.consumers.get(xx.name) === xx && (this.activeName === xx.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Hx = this.peek) || void 0 === Hx ? void 0 : Hx.over) === xx.name && (this.peek = null), this.consumers.delete(xx.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(xx) {
        return this.UJ[(0, rx.n)(xx)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.UJ = new Array(rx.$).fill(!1), this.previousHeld = new Array(rx.$).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, rx.w)()
      }
      dispatch(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = xx, this.previousHeld = this.UJ, this.UJ = (0, rx.s)(xx.values, this.previousHeld);
        for (let hx = 0; hx < rx.$; hx++) this.suppressedReleases[hx] = !this.UJ[hx] && this.consumedButtons[hx], this.UJ[hx] || (this.consumedButtons[hx] = !1), this.wakeOwned[hx] && (this.UJ[hx] ? (this.consumedButtons[hx] = !0, this.wakeOwned[hx] = !1) : xx.values[hx] < rx.Y && (this.wakeOwned[hx] = !1));
        Math.hypot(xx.leftStick.x, xx.leftStick.y) < tx && (this.leftStickConsumed = !1), Math.hypot(xx.rightStick.x, xx.rightStick.y) < tx && (this.rightStickConsumed = !1);
        const Kx = this.pickActive();
        if ((null === Kx || void 0 === Kx ? void 0 : Kx.name) !== this.activeName) {
          var cx, Jx, Sx, Dx, ox, ix;
          const xx = this.activeName,
            Hx = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Ox = null !== (cx = null === Kx || void 0 === Kx || null === (Jx = Kx.peek) || void 0 === Jx ? void 0 : Jx.call(Kx)) && void 0 !== cx ? cx : null,
            hx = null === xx && !!Ox && !(null === (Sx = this.consumers.get(Ox.over)) || void 0 === Sx || !Sx.onPeekFrame),
            tx = Ox && (Ox.over === xx || hx) ? Ox : null,
            Xx = null !== this.peek && this.peek.over === (null === Kx || void 0 === Kx ? void 0 : Kx.name) ? this.peek : null;
          this.deactivateCurrent(null !== tx, null !== Xx), this.activeName = null !== (Dx = null === Kx || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Dx ? Dx : null, null === xx || this.handOffPending || this.consumeAllHeld();
          const Ix = null === (ox = null !== tx && void 0 !== tx ? tx : Xx) || void 0 === ox ? void 0 : ox.stick;
          "left" === Ix && Hx.left ? this.leftStickConsumed = !1 : "right" === Ix && Hx.right && (this.rightStickConsumed = !1), this.peek = tx, Kx || null === xx ? Kx && (null === (ix = this.idleResume) || void 0 === ix ? void 0 : ix.name) === Kx.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: xx,
            left: Hx.left && this.leftStickConsumed,
            right: Hx.right && this.rightStickConsumed
          }, Kx && (this.idleResume = null);
          for (let Kx = 0; Kx < rx.$; Kx++) this.previousHeld[Kx] && !this.UJ[Kx] && (this.suppressedReleases[Kx] = !0)
        }
        var Xx, Ix;
        (this.handOffPending = !1, Kx) && (Ox && !hx.has(Kx.name) && this.consumeWakePress(Kx), Kx.onFrame(this.buildInput(xx, Hx, Ox)), this.peek && (null === (Xx = this.consumers.get(this.peek.over)) || void 0 === Xx || null === (Ix = Xx.onPeekFrame) || void 0 === Ix || Ix.call(Xx, this.buildInput(xx, Hx, !1, this.peek.stick))))
      }
      consumeWakePress(xx) {
        for (let Kx = 0; Kx < rx.$; Kx++) {
          var Hx, Ox;
          const hx = rx.cb[Kx];
          (null !== (Hx = null === (Ox = xx.wakePressActs) || void 0 === Ox ? void 0 : Ox.call(xx, hx)) && void 0 !== Hx ? Hx : cx.includes(hx)) || (this.UJ[Kx] ? this.consumedButtons[Kx] = !0 : this.lastFrame.values[Kx] >= rx.U && (this.wakeOwned[Kx] = !0))
        }
      }
      pickActive() {
        for (const xx of Kx) {
          const Hx = this.consumers.get(xx);
          if (Hx && Hx.isActive()) return Hx
        }
        return null
      }
      deactivateCurrent() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ox, rx, Kx, hx;
        this.activeName && (null === (Ox = this.consumers.get(this.activeName)) || void 0 === Ox || null === (rx = Ox.onDeactivate) || void 0 === rx || rx.call(Ox, xx));
        this.peek && !Hx && (null === (Kx = this.consumers.get(this.peek.over)) || void 0 === Kx || null === (hx = Kx.onDeactivate) || void 0 === hx || hx.call(Kx, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Kx = 0; Kx < rx.$; Kx++) this.UJ[Kx] && (this.consumedButtons[Kx] = !0);
        const {
          leftStick: Hx,
          rightStick: Ox
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== xx && (this.leftStickConsumed || Math.hypot(Hx.x, Hx.y) >= tx), this.rightStickConsumed = "right" !== xx && (this.rightStickConsumed || Math.hypot(Ox.x, Ox.y) >= tx)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(xx) {
        const Hx = (0, rx.n)(xx);
        this.UJ[Hx] && (this.consumedButtons[Hx] = !0)
      }
      buildInput(xx, Hx, Ox, Kx) {
        const hx = this.UJ,
          cx = this.previousHeld,
          Jx = Kx ? new Array(rx.$).fill(!0) : [...this.consumedButtons],
          tx = Kx ? Jx : [...this.suppressedReleases],
          Sx = !this.leftStickConsumed && (!Kx || "left" === Kx),
          Dx = !this.rightStickConsumed && (!Kx || "right" === Kx);
        return {
          frame: xx,
          dtMs: Hx,
          isHeld: xx => {
            const Hx = (0, rx.n)(xx);
            return hx[Hx] && !Jx[Hx]
          },
          wasPressed: xx => {
            const Hx = (0, rx.n)(xx);
            return hx[Hx] && !cx[Hx] && !Jx[Hx]
          },
          wasReleased: xx => {
            const Hx = (0, rx.n)(xx);
            return !hx[Hx] && cx[Hx] && !tx[Hx]
          },
          value: Hx => {
            const Ox = (0, rx.n)(Hx);
            return Jx[Ox] ? 0 : xx.values[Ox]
          },
          leftStick: Sx ? xx.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Dx ? xx.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Ox
        }
      }
    }
  },
  9647: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ox.e,
      g: () => ox.g,
      h: () => dx,
      i: () => Gx,
      j: () => bx,
      m: () => Mx
    });
    var rx = Ox(64),
      Kx = Ox(21),
      hx = Ox(1770),
      cx = Ox(29),
      Jx = Ox(9652),
      tx = Ox(9623),
      Sx = Ox(9642),
      Dx = Ox(9617),
      ox = Ox(2407),
      ix = Ox(9656);
    const Xx = {
        lookSensitivityX: 100,
        lookSensitivityY: 100,
        aimLookSensitivity: 100,
        invertLookX: !1,
        invertLookY: !1,
        lookCurve: "exponential",
        lookDeadzone: .12,
        moveDeadzone: .15,
        swapSticks: !1,
        autoSprint: !0,
        sneakMode: "toggle",
        tapHoldTime: "short",
        attackMode: "hold",
        promptFamily: "auto",
        hideButtonHints: !1,
        vibration: !0,
        cursorSpeed: 100,
        cursorMagnetism: !1,
        buttonRepeat: "default",
        largePointer: !1,
        menuBackToCategories: !0,
        swapConfirmBack: null,
        menuNavigation: "hybrid",
        inventoryNavigation: "hybrid",
        quickChat: "wheel",
        leaderboardButton: "shop",
        gyroAiming: !1,
        gyroSensitivity: 2,
        gyroActivation: "always",
        gyroButton: "RB",
        emoteButton: "tapHold",
        bindings: {}
      },
      Ix = "controllerSettings",
      jx = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Nx = ["auto", ...Jx.b],
      Ax = (xx, Hx) => "string" === typeof Hx && xx.includes(Hx),
      fx = xx => Hx => "number" === typeof Hx && Number.isFinite(Hx) ? (0, ix.q)(Hx, xx) : void 0,
      Tx = xx => "boolean" === typeof xx ? xx : void 0,
      ax = xx => Hx => Ax(xx, Hx) ? Hx : void 0,
      Px = {
        lookSensitivityX: fx(ix.$),
        lookSensitivityY: fx(ix.$),
        aimLookSensitivity: fx(ix.e),
        invertLookX: Tx,
        invertLookY: Tx,
        lookCurve: ax(tx.Q),
        lookDeadzone: fx(ix.t),
        moveDeadzone: fx(ix.t),
        swapSticks: Tx,
        autoSprint: Tx,
        sneakMode: ax(["toggle", "hold"]),
        tapHoldTime: ax(["short", "medium", "long"]),
        attackMode: ax(["hold", "toggle"]),
        promptFamily: ax(Nx),
        hideButtonHints: Tx,
        vibration: Tx,
        cursorSpeed: fx(ix.s),
        cursorMagnetism: Tx,
        buttonRepeat: ax(tx.r),
        largePointer: Tx,
        menuBackToCategories: Tx,
        swapConfirmBack: Tx,
        menuNavigation: ax(["hybrid", "focus", "cursor"]),
        inventoryNavigation: ax(["hybrid", "slot", "cursor"]),
        quickChat: ax(["wheel", "off"]),
        leaderboardButton: ax(["shop", "leaderboard"]),
        gyroAiming: Tx,
        gyroSensitivity: fx(ix.F),
        gyroActivation: ax(["always", "aiming", "button"]),
        gyroButton: ax(tx.cb),
        emoteButton: ax(["tapHold", "wheel"])
      },
      zx = [{
        param: "padMenuNav",
        key: "menuNavigation"
      }, {
        param: "padInventoryNav",
        key: "inventoryNavigation"
      }, {
        param: "padQuickChat",
        key: "quickChat"
      }, {
        param: "padSneak",
        key: "sneakMode"
      }, {
        param: "padGyro",
        key: "gyroActivation"
      }, {
        param: "padLeaderboardButton",
        key: "leaderboardButton"
      }],
      Wx = xx => {
        const Hx = {};
        if ("object" !== typeof xx || null === xx) return Hx;
        for (const [Ox, rx] of Object.entries(xx)) Object.prototype.hasOwnProperty.call(Sx.g, Ox) && Ax(tx.cb, rx) && (Hx[Ox] = rx);
        return Hx
      },
      Yx = xx => {
        const Hx = {};
        for (const Ox of Object.keys(Xx))("bindings" === Ox ? Object.keys(xx.bindings).length > 0 : xx[Ox] !== Xx[Ox]) && (Hx[Ox] = xx[Ox]);
        0 !== Object.keys(Hx).length ? cx.g.setItem(Ix, Hx) : cx.g.removeItem(Ix)
      };
    let Fx = (() => {
        const xx = cx.g.getItem(Ix),
          Hx = (xx => {
            const Hx = "object" === typeof xx && null !== xx ? xx : {},
              Ox = {
                ...Xx,
                bindings: Wx(Hx.bindings)
              };
            for (const Kx of Object.keys(Px)) {
              const xx = Px[Kx](Hx[Kx]);
              void 0 !== xx && (Ox[Kx] = xx)
            }
            const rx = Object.keys(Hx).filter((xx => !!Object.prototype.hasOwnProperty.call(Xx, xx) && ("bindings" === xx ? "object" !== typeof Hx.bindings || null === Hx.bindings || Object.keys(Hx.bindings).length !== Object.keys(Ox.bindings).length : Ox[xx] !== Hx[xx])));
            return rx.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${rx.join(", ")}`), Ox
          })(xx);
        return null !== xx && void 0 !== xx && Yx(Hx), Hx
      })(),
      ux = {
        ...Fx,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const xx = {},
            Hx = new URLSearchParams(window.location.search);
          for (const {
              param: Ox,
              key: rx
            }
            of zx) {
            const Kx = Px[rx](Hx.get(Ox));
            void 0 !== Kx && (xx[rx] = Kx)
          }
          return xx
        })()
      };
    const dx = () => ux,
      Gx = () => {
        var xx, Hx;
        const Ox = dx().promptFamily;
        return "auto" !== Ox ? Ox : null !== (xx = null === (Hx = Dx.f.getActivePad()) || void 0 === Hx ? void 0 : Hx.family) && void 0 !== xx ? xx : "xbox"
      },
      bx = xx => {
        const Hx = ux;
        Fx = {
          ...Fx,
          ...xx
        }, Yx(Fx), ux = {
          ...ux,
          ...xx
        }, (xx => {
          Kx.j.ao(ox.g, ux), jx.some((Hx => xx[Hx] !== ux[Hx])) && Kx.j.ao(ox.e, ux)
        })(Hx)
      },
      Mx = () => {
        const [xx, Hx] = (0, rx.useState)(ux);
        return (0, hx.e)(ox.g, Hx), xx
      }
  },
  10110: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    const rx = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Kx = xx => rx.has(xx)
  },
  9617: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => jx.d,
      f: () => Tx
    });
    var rx = Ox(9623),
      Kx = Ox(9629);
    const hx = .1,
      cx = .3;
    class Jx {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(xx, Hx) {
        const Ox = null === this.lastMs ? 0 : Math.min(Math.max(0, Hx - this.lastMs), 100);
        this.lastMs = Hx;
        const rx = Math.hypot(xx.x, xx.y);
        if (rx >= cx) return this.anchor = null, void(this.returning = !0);
        rx >= hx || (this.returning = !1);
        const Kx = this.anchor;
        if (!Kx || Math.hypot(xx.x - Kx.x, xx.y - Kx.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: xx.x,
          y: xx.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Ox, this.steadyMs < 1e3) return;
        const Jx = Math.max(rx, Math.hypot(Kx.x, Kx.y));
        Jx < hx ? this.deadzone = 0 : this.returning && (this.deadzone = Jx + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(xx) {
        return Math.hypot(xx.x, xx.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : xx
      }
    }
    const tx = (xx, Hx) => {
        var Ox, rx;
        return null !== (Ox = xx && (null === (rx = Object.getOwnPropertyDescriptor(xx, Hx)) || void 0 === rx ? void 0 : rx.get)) && void 0 !== Ox ? Ox : null
      },
      Sx = xx => {
        const Hx = xx.vendorName;
        return "string" === typeof Hx ? Hx : void 0
      },
      Dx = ((xx, Hx) => {
        const Ox = tx(xx, "index"),
          rx = tx(xx, "id"),
          Kx = tx(xx, "connected"),
          hx = tx(xx, "mapping"),
          cx = tx(xx, "buttons"),
          Jx = tx(xx, "axes"),
          Dx = tx(Hx, "pressed"),
          ox = tx(Hx, "value");
        return Ox && rx && Kx && hx && cx && Jx && Dx && ox ? xx => {
          const Hx = cx.call(xx),
            tx = Jx.call(xx),
            ix = {
              index: Number(Ox.call(xx)),
              id: String(rx.call(xx)),
              connected: !0 === Kx.call(xx),
              mapping: String(hx.call(xx)),
              buttons: [],
              axes: [],
              vendorName: Sx(xx)
            };
          for (let Ox = 0; Ox < Hx.length; Ox++) ix.buttons.push({
            pressed: !0 === Dx.call(Hx[Ox]),
            value: Number(ox.call(Hx[Ox]))
          });
          for (let Ox = 0; Ox < tx.length; Ox++) ix.axes.push(Number(tx[Ox]));
          return ix
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      ox = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var ix = Ox(1731),
      Xx = Ox(1733);
    const Ix = xx => ({
      pressed: xx,
      value: xx ? 1 : 0
    });
    var jx = Ox(2407);
    const Nx = cx,
      Ax = xx => {
        const Hx = new Array(rx.$).fill(0);
        for (let Ox = 0; Ox < rx.$ && Ox < xx.buttons.length; Ox++) {
          const Kx = xx.buttons[Ox];
          Hx[Ox] = Kx.pressed && !(0, rx.M)(Ox) ? Math.max(Kx.value, rx.z) : Kx.value
        }
        return Hx
      },
      fx = (xx, Hx) => {
        var Ox, rx;
        return {
          x: null !== (Ox = xx.axes[Hx]) && void 0 !== Ox ? Ox : 0,
          y: null !== (rx = xx.axes[Hx + 1]) && void 0 !== rx ? rx : 0
        }
      };
    const Tx = new class {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dx;
        this.readGamepads = xx, this.requireTrustedPads = Hx, this.nativeReader = Ox, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = xx => {
          xx.isTrusted && this.trustedIndices.add(xx.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = xx => {
          this.trustedIndices.delete(xx.gamepad.index)
        }, this.xi = xx => {
          if (this.rafId = 0, !this.running) return;
          const Hx = 0 === this.lastTimestampMs ? 16 : Math.min(100, xx - this.lastTimestampMs);
          this.lastTimestampMs = xx;
          try {
            this.poll(xx, Hx)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.xi))
          }
        }
      }
      start() {
        this.running || "undefined" === typeof navigator || "function" !== typeof navigator.getGamepads || (this.running = !0, this.listenForConnections(), this.wake())
      }
      stop() {
        this.running = !1, cancelAnimationFrame(this.rafId), this.rafId = 0, this.listening = !1, window.removeEventListener("gamepadconnected", this.handleConnectionEvent), window.removeEventListener("gamepaddisconnected", this.handleDisconnectionEvent)
      }
      listenForConnections() {
        this.listening || "undefined" === typeof window || (this.listening = !0, window.addEventListener("gamepadconnected", this.handleConnectionEvent), window.addEventListener("gamepaddisconnected", this.handleDisconnectionEvent))
      }
      onFrame(xx) {
        return this.frameListeners.add(xx), () => {
          this.frameListeners.delete(xx)
        }
      }
      onActivePadChanged(xx) {
        return this.connectionListeners.add(xx), () => {
          this.connectionListeners.delete(xx)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(xx) {
        return this.connectedListeners.add(xx), () => {
          this.connectedListeners.delete(xx)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const xx = this.readPads()[this.activeInfo.index],
          Hx = xx ? this.readPad(xx) : null;
        return Hx && Hx.id === this.activeInfo.id ? xx : null
      }
      poll(xx, Hx) {
        var Ox, Kx;
        const hx = this.readPads();
        let cx = null,
          tx = !1;
        const Sx = [],
          Dx = Math.max(hx.length, this.slots.length);
        for (let Tx = 0; Tx < Dx; Tx++) {
          var ox;
          const Hx = Tx < hx.length ? hx[Tx] : null,
            Ox = Hx ? this.readPad(Hx) : null;
          if (!Ox || !Ox.connected || !this.isUsable(Ox)) {
            this.slots[Tx] = null;
            continue
          }
          let Kx = this.slots[Tx];
          Kx && Kx.id === Ox.id || (Kx = {
            id: Ox.id,
            UJ: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Jx,
            rightRest: new Jx
          }, this.slots[Tx] = Kx);
          const Dx = fx(Ox, 0),
            ix = fx(Ox, 2);
          !Kx.leftSettled && Math.hypot(Dx.x, Dx.y) < Nx && (Kx.leftSettled = !0), !Kx.rightSettled && Math.hypot(ix.x, ix.y) < Nx && (Kx.rightSettled = !0), Kx.leftRest.observe(Dx, xx), Kx.rightRest.observe(ix, xx);
          const Xx = Ax(Ox),
            Ix = (0, rx.s)(Xx, Kx.UJ),
            jx = Kx.UJ,
            ax = Ix.map(((xx, Hx) => xx && !jx[Hx]));
          Kx.UJ = Ix;
          const Px = {
            pad: Ox,
            slot: Kx,
            values: Xx
          };
          Tx === (null === (ox = this.activeInfo) || void 0 === ox ? void 0 : ox.index) && Ox.id === this.activeInfo.id ? (cx = Px, tx = ax.includes(!0)) : ax.includes(!0) && Sx.push({
            polled: Px,
            rose: ax
          })
        }
        const ix = this.slots.some((xx => null !== xx));
        if (ix !== this.anyPadConnected) {
          this.anyPadConnected = ix;
          for (const xx of this.connectedListeners) xx()
        }
        const Xx = null !== (Ox = null === (Kx = cx) || void 0 === Kx ? void 0 : Kx.slot.UJ) && void 0 !== Ox ? Ox : [],
          Ix = tx ? void 0 : Sx.find((xx => {
            let {
              rose: Hx
            } = xx;
            return Hx.some(((xx, Hx) => xx && !Xx[Hx]))
          }));
        if (Ix ? (cx = Ix.polled, this.setActive(Ix.polled.pad)) : this.activeInfo && !cx && this.setActive(null), !cx || !this.activeInfo) return;
        const jx = ((xx, Hx) => {
          let {
            pad: Ox,
            slot: Kx,
            values: hx
          } = xx;
          const cx = (0, rx.w)(Hx);
          return cx.values = hx, Kx.leftSettled && (cx.leftStick = Kx.leftRest.apply(fx(Ox, 0))), Kx.rightSettled && (cx.rightStick = Kx.rightRest.apply(fx(Ox, 2))), cx
        })(cx, xx);
        for (const rx of this.frameListeners) rx(jx, Hx, this.activeInfo)
      }
      readPad(xx) {
        const Hx = this.readSnapshot(xx);
        return Hx && (0, Xx.i)(Hx) ? (xx => {
          const Hx = Hx => {
              var Ox;
              return null !== (Ox = xx.buttons[Hx]) && void 0 !== Ox ? Ox : Ix(!1)
            },
            Ox = Hx => {
              var Ox;
              return null !== (Ox = xx.axes[Hx]) && void 0 !== Ox ? Ox : 0
            },
            rx = xx.axes.length > 9,
            Kx = rx ? (xx => {
              const Hx = 0 !== xx;
              return {
                up: Hx && (xx >= -1 && xx < -.7 || xx >= .95 && xx <= 1),
                right: Hx && xx >= -.75 && xx < -.1,
                down: Hx && xx >= -.2 && xx < .45,
                left: Hx && xx >= .4 && xx <= 1
              }
            })(Ox(9)) : {
              up: Ox(5) < -.5,
              down: Ox(5) > .5,
              left: Ox(4) < -.5,
              right: Ox(4) > .5
            };
          return {
            ...xx,
            mapping: "standard",
            buttons: [Hx(1), Hx(2), Hx(0), Hx(3), Hx(4), Hx(5), Hx(6), Hx(7), Hx(8), Hx(9), Hx(10), Hx(11), Ix(Kx.up), Ix(Kx.down), Ix(Kx.left), Ix(Kx.right), Hx(12)],
            axes: [Ox(0), Ox(1), Ox(2), Ox(rx ? 5 : 3)]
          }
        })(Hx) : Hx
      }
      readSnapshot(xx) {
        if (this.nativeReader) try {
          return this.nativeReader(xx)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (xx => {
          const Hx = xx;
          return {
            index: Hx.index,
            id: Hx.id,
            connected: Hx.connected,
            mapping: Hx.mapping,
            buttons: Array.from(Hx.buttons, (xx => ({
              pressed: xx.pressed,
              value: xx.value
            }))),
            axes: Array.from(Hx.axes),
            vendorName: Sx(xx)
          }
        })(xx)
      }
      isUsable(xx) {
        return !(0, ix.g)(xx.id) && ("standard" !== xx.mapping ? (this.warnedNonStandardIds.has(xx.id) || (this.warnedNonStandardIds.add(xx.id), console.warn(`Controller "${xx.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(xx.index))
      }
      setActive(xx) {
        this.activeInfo = xx ? {
          index: xx.index,
          id: xx.id,
          family: (0, Kx.d)(xx.id, xx.vendorName)
        } : null;
        for (const Hx of this.connectionListeners) Hx(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (xx) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", xx)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.xi))
      }
    }((() => ox ? ox.call(navigator) : []), !0);
    Tx.listenForConnections()
  },
  10211: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx,
      k: () => Jx,
      m: () => Kx
    });
    var rx = Ox(10215);
    const Kx = xx => {
        const Hx = [];
        xx.holdingGun && Hx.push({
          kind: "reload"
        }), xx.touchscreenActionButton && Hx.push({
          kind: "touchButton",
          label: xx.touchscreenActionButton
        });
        for (const hx of null !== (Ox = null === (Kx = xx.customButtons) || void 0 === Kx ? void 0 : Kx.filter(rx.c)) && void 0 !== Ox ? Ox : []) {
          var Ox, Kx;
          Hx.push({
            kind: "customButton",
            id: hx.id,
            icon: hx.icon,
            description: hx.description
          })
        }
        return Hx
      },
      hx = xx => xx.length >= 2,
      cx = xx => "specialAction" !== xx.kind,
      Jx = (xx, Hx) => {
        if (null === xx || null === Hx) return xx === Hx;
        if (xx.kind !== Hx.kind) return !1;
        switch (xx.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return xx.action === Hx.action;
          case "customButton":
            return xx.id === Hx.id && xx.icon === Hx.icon;
          case "touchButton":
            return xx.label === Hx.label
        }
      }
  },
  10125: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    const rx = {
      short: {
        wheelMs: 250,
        dropStackMs: 800
      },
      medium: {
        wheelMs: 500,
        dropStackMs: 1e3
      },
      long: {
        wheelMs: 800,
        dropStackMs: 1300
      }
    }
  },
  10206: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      g: () => Xx,
      k: () => ox,
      m: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(21),
      hx = Ox(1770),
      cx = Ox(10211),
      Jx = Ox(10219);
    let tx = null;
    const Sx = () => tx,
      Dx = xx => {
        (0, cx.k)(tx, xx) || (tx = xx, Kx.j.ao(Jx.h, tx))
      },
      ox = () => {
        const [xx, Hx] = (0, rx.useState)(Sx);
        return (0, hx.e)(Jx.h, Hx), xx
      };
    let ix = !1;
    const Xx = xx => {
        xx !== ix && (ix = xx, Kx.j.ao(Jx.j, xx))
      },
      Ix = () => {
        const [xx, Hx] = (0, rx.useState)(ix);
        return (0, hx.e)(Jx.j, Hx), xx
      }
  },
  10224: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      e: () => Jx
    });
    var rx = Ox(21),
      Kx = Ox(10219);
    let hx = !1;
    const cx = () => hx,
      Jx = xx => {
        xx !== hx && (hx = xx, rx.j.ao(Kx.k, hx))
      }
  },
  10222: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx,
      g: () => tx
    });
    var rx = Ox(21),
      Kx = Ox(10219);
    let hx = null,
      cx = 0;
    const Jx = () => hx,
      tx = xx => {
        null === xx && null === hx || (hx = null === xx ? null : {
          id: ++cx,
          holdMs: xx
        }, rx.j.ao(Kx.o, hx))
      }
  },
  10219: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      h: () => rx,
      j: () => Kx,
      k: () => Jx,
      o: () => tx,
      q: () => Sx,
      s: () => cx
    });
    const rx = "controllerActionHintChanged",
      Kx = "controllerActionWheelHintChanged",
      hx = "controllerOpenChat",
      cx = "controllerSneakToggledChanged",
      Jx = "controllerAttackLatchedChanged",
      tx = "controllerDropStackHoldChanged",
      Sx = "controllerPickBlockHintChanged"
  },
  10231: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      d: () => Jx
    });
    var rx = Ox(21),
      Kx = Ox(10219);
    let hx = !1;
    const cx = () => hx,
      Jx = xx => {
        xx !== hx && (hx = xx, rx.j.ao(Kx.q, hx))
      }
  },
  10312: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      h: () => Jx
    });
    var rx = Ox(21),
      Kx = Ox(10219);
    let hx = !1;
    const cx = () => hx,
      Jx = xx => {
        xx !== hx && (hx = xx, rx.j.ao(Kx.s, hx))
      }
  },
  10177: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    class rx {
      constructor() {
        this.downAtMs = null
      }
      update(xx, Hx, Ox, rx) {
        if (xx) return this.downAtMs = Ox, null;
        if (null === this.downAtMs) return null;
        const Kx = Ox - this.downAtMs >= rx;
        return Hx ? Kx ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Kx ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9680: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox,
      i: () => ix,
      j: () => Jx,
      l: () => Tx,
      n: () => fx
    });
    var rx = Ox(29),
      Kx = Ox(9652),
      hx = Ox(9623);
    const cx = (() => {
        try {
          return Ox(9683)
        } catch {
          return null
        }
      })(),
      Jx = [...hx.cb, "LeftStick", "RightStick"],
      tx = new Map,
      Sx = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Dx = (new Set(Object.values(Sx)), {
        xbox: {
          LB: 1.5,
          RB: 1.5
        },
        steamdeck: {
          Home: 2,
          Menu: 2,
          View: 2
        }
      }),
      ox = (xx, Hx) => {
        var Ox, rx;
        return null !== (Ox = null === (rx = Dx[Sx[xx]]) || void 0 === rx ? void 0 : rx[Hx]) && void 0 !== Ox ? Ox : 1
      },
      ix = (xx, Hx) => {
        const Ox = `./${Sx[xx]}/${Hx}.svg`;
        let rx = tx.get(Ox);
        return void 0 === rx && (rx = cx ? cx(Ox) : "", tx.set(Ox, rx)), rx
      },
      Xx = new Set,
      Ix = [],
      jx = xx => {
        if (!Xx.has(xx)) {
          Xx.add(xx);
          for (const Hx of Jx) {
            const Ox = ix(xx, Hx);
            if (Ox) {
              const xx = new Image;
              xx.crossOrigin = "anonymous", xx.src = Ox, Ix.push(xx)
            }
          }
        }
      },
      Nx = "controllerGlyphFamily";
    let Ax = null;
    const fx = xx => {
        xx !== Ax && (Ax = xx, rx.g.setItem(Nx, xx), jx(xx))
      },
      Tx = () => {
        const xx = rx.g.getItem(Nx);
        (0, Kx.e)(xx) && xx !== Ax && (Ax = xx, jx(xx))
      }
  },
  10338: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => px,
      c: () => Ex
    });
    var rx = Ox(64),
      Kx = Ox(21),
      hx = Ox(1770),
      cx = Ox(9633),
      Jx = Ox(9617),
      tx = Ox(9663),
      Sx = Ox(9647);
    const Dx = {
        x: 0,
        y: 0,
        z: 0
      },
      ox = Math.PI / 180,
      ix = xx => Math.hypot(xx.x, xx.y, xx.z),
      Xx = (xx, Hx) => ({
        x: xx.x * Hx,
        y: xx.y * Hx,
        z: xx.z * Hx
      }),
      Ix = (xx, Hx) => ({
        x: xx.x + Hx.x,
        y: xx.y + Hx.y,
        z: xx.z + Hx.z
      }),
      jx = (xx, Hx) => ({
        x: xx.x - Hx.x,
        y: xx.y - Hx.y,
        z: xx.z - Hx.z
      }),
      Nx = xx => {
        const Hx = ix(xx);
        return 0 === Hx ? Dx : Xx(xx, 1 / Hx)
      },
      Ax = xx => ({
        min: {
          ...xx
        },
        max: {
          ...xx
        }
      }),
      fx = (xx, Hx) => ({
        min: {
          x: Math.min(xx.min.x, Hx.x),
          y: Math.min(xx.min.y, Hx.y),
          z: Math.min(xx.min.z, Hx.z)
        },
        max: {
          x: Math.max(xx.max.x, Hx.x),
          y: Math.max(xx.max.y, Hx.y),
          z: Math.max(xx.max.z, Hx.z)
        }
      }),
      Tx = (xx, Hx) => xx.max.x - xx.min.x <= Hx && xx.max.y - xx.min.y <= Hx && xx.max.z - xx.min.z <= Hx;
    class ax {
      constructor() {
        this.bias = Dx, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Dx, this.windowSec = 0
      }
      update(xx) {
        const Hx = this.gyroRange ? fx(this.gyroRange, xx.gyro) : Ax(xx.gyro),
          Ox = xx.accel ? this.accelRange ? fx(this.accelRange, xx.accel) : Ax(xx.accel) : null;
        if (!Tx(Hx, 1) || Ox && !Tx(Ox, .01)) return void this.restartWindow(xx);
        if (this.gyroRange = Hx, this.accelRange = Ox, this.sum = Ix(this.sum, Xx(xx.gyro, xx.dtSec)), this.windowSec += xx.dtSec, this.windowSec < 1) return;
        const rx = Xx(this.sum, 1 / this.windowSec);
        if (ix(rx) > 5) return;
        const Kx = jx(rx, this.bias);
        let hx = 0;
        !this.calibrated || this.windowSec >= 3 ? hx = 1 : ix(Kx) <= 1 && (hx = Math.min(1, xx.dtSec / 1)), this.bias = Ix(this.bias, Xx(Kx, hx)), this.calibrated = this.calibrated || hx > 0
      }
      correct(xx) {
        return jx(xx, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Dx, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Dx, this.windowSec = 0
      }
      restartWindow(xx) {
        this.gyroRange = Ax(xx.gyro), this.accelRange = xx.accel ? Ax(xx.accel) : null, this.sum = Dx, this.windowSec = 0
      }
    }
    class Px {
      constructor() {
        this.down = null
      }
      update(xx, Hx, Ox) {
        const rx = Nx(Xx(Hx, -1));
        if (!this.down) return this.down = rx, rx;
        const Kx = Xx(xx, ox * Ox),
          hx = this.down,
          cx = {
            x: hx.x - (Kx.y * hx.z - Kx.z * hx.y),
            y: hx.y - (Kx.z * hx.x - Kx.x * hx.z),
            z: hx.z - (Kx.x * hx.y - Kx.y * hx.x)
          },
          Jx = 0 === ix(rx) ? 0 : Math.min(1, Ox / .25);
        var tx, Sx;
        return this.down = Nx((Sx = Jx, Ix(tx = cx, Xx(jx(rx, tx), Sx)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class zx {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(xx, Hx, Ox) {
        const rx = Math.hypot(xx, Hx),
          Kx = Math.max(0, Math.min(1, (rx - 2) / 2)),
          hx = {
            yaw: xx * (1 - Kx),
            pitch: Hx * (1 - Kx),
            dtSec: Ox
          };
        for (this.entries.push(hx), this.windowSec += Ox; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let cx = 0,
          Jx = 0;
        for (const Sx of this.entries) cx += Sx.yaw * Sx.dtSec, Jx += Sx.pitch * Sx.dtSec;
        const tx = this.windowSec > 0 ? {
          yaw: cx / this.windowSec,
          pitch: Jx / this.windowSec
        } : {
          yaw: hx.yaw,
          pitch: hx.pitch
        };
        return {
          yaw: xx * Kx + tx.yaw,
          pitch: Hx * Kx + tx.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Wx {
      constructor() {
        this.calibrator = new ax, this.gravity = new Px, this.smoother = new zx
      }
      process(xx, Hx, Ox) {
        const rx = Math.max(0, Math.min(.05, Hx));
        this.calibrator.update({
          ...xx,
          dtSec: rx
        });
        const Kx = this.calibrator.correct(xx.gyro);
        let hx = Kx.y;
        "player" === Ox && xx.accel && (hx = ((xx, Hx) => {
          const Ox = xx.y * Hx.y + xx.z * Hx.z;
          return -Math.sign(Ox) * Math.min(1.41 * Math.abs(Ox), Math.hypot(xx.y, xx.z))
        })(Kx, this.gravity.update(Kx, xx.accel, rx)));
        const cx = this.smoother.apply(hx, Kx.x, rx),
          Jx = ((xx, Hx) => {
            const Ox = Math.hypot(xx, Hx);
            if (Ox >= 1) return {
              yaw: xx,
              pitch: Hx
            };
            const rx = Ox / 1;
            return {
              yaw: xx * rx,
              pitch: Hx * rx
            }
          })(cx.yaw, cx.pitch);
        return {
          yawDeg: Jx.yaw * rx,
          pitchDeg: Jx.pitch * rx
        }
      }
      getCalibration() {
        return {
          calibrated: this.calibrator.isCalibrated(),
          bias: this.calibrator.getBias()
        }
      }
      reset() {
        this.calibrator.reset(), this.gravity.reset(), this.smoother.reset()
      }
    }
    const Yx = (xx, Hx) => {
      var Ox, rx, Kx;
      const hx = Hx * ox,
        cx = null !== (Ox = xx.beta) && void 0 !== Ox ? Ox : 0,
        Jx = null !== (rx = xx.gamma) && void 0 !== rx ? rx : 0;
      return {
        x: cx * Math.cos(hx) - Jx * Math.sin(hx),
        y: cx * Math.sin(hx) + Jx * Math.cos(hx),
        z: null !== (Kx = xx.alpha) && void 0 !== Kx ? Kx : 0
      }
    };
    var Fx = Ox(10340);
    class ux {
      constructor(xx, Hx, Ox) {
        this.hid = xx, this.sink = Hx, this.onControllersChanged = Ox, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = xx => {
          this.openController(xx.device).catch((xx => {
            console.warn("Could not open motion controller", xx)
          }))
        }, this.onDisconnect = xx => {
          this.opening.has(xx.device) && this.disconnectedWhileOpening.add(xx.device);
          const Hx = this.controllers.get(xx.device);
          Hx && (this.forget(Hx), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const xx = await this.hid.getDevices();
        for (const Hx of xx) await this.openController(Hx).catch((xx => {
          console.warn("Could not open motion controller", xx)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const xx of [...this.controllers.values()]) this.forget(xx);
        this.onControllersChanged()
      }
      async request() {
        const xx = await this.hid.requestDevice({
          filters: Fx.i
        });
        let Hx = 0;
        for (const Ox of xx) await this.openController(Ox).catch((xx => {
          console.warn("Could not open motion controller", xx), Hx++
        }));
        return Hx
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((xx => null !== (0, Fx.e)(xx.vendorId, xx.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((xx => xx.kind))
      }
      forget(xx) {
        xx.device.removeEventListener("inputreport", xx.onReport), this.controllers.get(xx.device) === xx && this.controllers.delete(xx.device)
      }
      async openController(xx) {
        const Hx = (0, Fx.e)(xx.vendorId, xx.productId);
        if (!Hx || !this.running || this.controllers.has(xx) || this.opening.has(xx)) return;
        this.opening.add(xx);
        let Ox = !1;
        try {
          xx.opened || await xx.open()
        } finally {
          this.opening.delete(xx), Ox = this.disconnectedWhileOpening.delete(xx)
        }
        if (Ox) return void xx.close().catch((xx => {
          console.debug("Could not close an unplugged motion controller", xx)
        }));
        if (!this.running) return;
        const rx = {
          device: xx,
          kind: Hx,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: xx => {
            this.onReport(rx, xx)
          }
        };
        this.controllers.set(xx, rx), xx.addEventListener("inputreport", rx.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(rx)
        } catch (Kx) {
          console.warn(`Could not turn on motion for ${Hx}`, Kx), this.controllers.get(xx) === rx && (this.forget(rx), this.onControllersChanged())
        }
      }
      async enableMotion(xx) {
        let {
          device: Hx,
          kind: Ox
        } = xx;
        if ((0, Fx.f)(Ox))
          for (const rx of Fx.p[Ox]) await Hx.receiveFeatureReport(rx).catch((xx => {
            console.debug(`Motion controller feature report ${rx} unavailable`, xx)
          }));
        else
          for (let rx = 0; rx < 2; rx++)
            for (const {
                subcommand: xx,
                args: Ox
              }
              of Fx.r) await Hx.sendReport(Fx.t, (0, Fx.d)(this.switchPacketCounter++, xx, Ox)), await new Promise((xx => {
              setTimeout(xx, 60)
            }))
      }
      onReport(xx, Hx) {
        const Ox = (0, Fx.m)(xx.kind, Hx.reportId, Hx.data, xx.device.productId);
        if (!Ox) return;
        const rx = null === xx.lastEventMs ? 0 : (Hx.timeStamp - xx.lastEventMs) / 1e3;
        xx.lastEventMs = Hx.timeStamp;
        let Kx = Ox.dtSec;
        if (null !== Kx && rx > 0 && (Kx = Math.max(.001, Math.min(.017, rx / Ox.readings.length))), null === Kx && null !== Ox.sensorClock && (0, Fx.f)(xx.kind)) {
          const Hx = (0, Fx.n)(xx.kind, xx.lastClock, Ox.sensorClock);
          xx.lastClock = Ox.sensorClock, Kx = 0 === Hx ? null : Hx
        }
        if (xx.lastReadingMs = Hx.timeStamp, this.isPreferred(xx, Hx.timeStamp))
          for (const cx of Ox.readings) {
            var hx;
            this.sink(cx, null !== (hx = Kx) && void 0 !== hx ? hx : rx, `hid${xx.openedOrder}`)
          }
      }
      isPreferred(xx, Hx) {
        const Ox = xx => 1e6 * Fx.k[xx.kind] + xx.openedOrder;
        for (const rx of this.controllers.values())
          if (rx !== xx && Hx - rx.lastReadingMs < 500 && Ox(rx) < Ox(xx)) return !1;
        return !0
      }
    }
    var dx = Ox(99);
    const Gx = () => DeviceMotionEvent,
      bx = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, dx.isMobile)(),
      Mx = () => {
        var xx;
        const Hx = null === (xx = window.screen.orientation) || void 0 === xx ? void 0 : xx.angle;
        return "number" === typeof Hx ? Hx : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Qx {
      constructor(xx, Hx) {
        this.sink = xx, this.onStateChanged = Hx, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((xx => {
            console.warn("Could not enable the motion sensor", xx)
          }))
        }, this.onMotion = xx => {
          const Hx = xx.rotationRate;
          if (!Hx || null === Hx.alpha && null === Hx.beta && null === Hx.gamma) return;
          const Ox = null === this.lastEventMs ? 0 : (xx.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = xx.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Yx(Hx, Mx()),
            accel: null
          }, Ox, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Gx().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const xx = Gx().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof xx) return void this.listen();
        let Hx;
        this.disarmGestureRequest();
        try {
          Hx = await xx.call(DeviceMotionEvent)
        } catch (Ox) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Ox
        }
        this.wanted && ("granted" === Hx ? (this.granted = !0, this.listen()) : this.setState("denied"))
      }
      stop() {
        this.wanted = !1, this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), this.clearNoSensorTimer(), this.lastEventMs = null, this.setState("off")
      }
      armGestureRequest() {
        window.addEventListener("touchend", this.onGesture), window.addEventListener("click", this.onGesture)
      }
      disarmGestureRequest() {
        window.removeEventListener("touchend", this.onGesture), window.removeEventListener("click", this.onGesture)
      }
      listen() {
        this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), window.addEventListener("devicemotion", this.onMotion), this.setState("waiting"), this.clearNoSensorTimer(), this.noSensorTimer = setTimeout((() => {
          this.noSensorTimer = null, "waiting" === this.state && this.setState("noSensor")
        }), 3e3)
      }
      clearNoSensorTimer() {
        null !== this.noSensorTimer && (clearTimeout(this.noSensorTimer), this.noSensorTimer = null)
      }
      setState(xx) {
        this.state !== xx && (this.state = xx, this.onStateChanged())
      }
    }
    const mx = "controllerGyroStatusChanged",
      sx = {
        vU: 0,
        hq: 0
      },
      nx = xx => {
        var Hx, Ox;
        return "undefined" === typeof document || (null === (Hx = null === (Ox = document.featurePolicy) || void 0 === Ox ? void 0 : Ox.allowsFeature(xx)) || void 0 === Hx || Hx)
      };
    class lx {
      constructor() {
        this.processor = new Wx, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = xx => {
          const Hx = xx.gyroAiming && Jx.f.hasConnectedPad();
          var Ox, rx;
          Hx !== this.phoneRunning && (this.phoneRunning = Hx, Hx ? null === (Ox = this.phone) || void 0 === Ox || Ox.start() : null === (rx = this.phone) || void 0 === rx || rx.stop());
          if (xx.gyroAiming !== this.running) {
            var Kx, hx;
            if (this.running = xx.gyroAiming, this.running) null === (Kx = this.hid) || void 0 === Kx || Kx.start().catch((xx => {
              console.warn("Could not open motion controllers", xx)
            }));
            else null === (hx = this.hid) || void 0 === hx || hx.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Kx.j.ao(mx, this.getStatus())
        };
        const xx = (() => {
            var xx;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (xx = navigator.hid) && void 0 !== xx ? xx : null
          })(),
          Hx = nx("hid");
        this.hidBlocked = null !== xx && !Hx, this.hid = xx && Hx ? new ux(xx, ((xx, Hx, Ox) => {
          this.lastHidReadingMs = performance.now(), this.feed(xx, Hx, "player", Ox)
        }), this.publishStatus) : null;
        const Ox = nx("accelerometer") && nx("gyroscope");
        this.phoneBlocked = bx() && !Ox, this.phone = bx() && Ox ? new Qx(((xx, Hx, Ox) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(xx, Hx, "local", Ox)
        }), this.publishStatus) : null, Kx.j.subscribe(Sx.g, this.syncWithSettings), Jx.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Sx.h)()), this.publishStatus()
        })), this.syncWithSettings((0, Sx.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var xx, Hx, Ox, rx;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (xx = null === (Hx = this.hid) || void 0 === Hx ? void 0 : Hx.getConnectedKinds()) && void 0 !== xx ? xx : [],
          phoneMotion: null !== (Ox = null === (rx = this.phone) || void 0 === rx ? void 0 : rx.getState()) && void 0 !== Ox ? Ox : "off",
          padConnected: Jx.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var xx;
        await (null === (xx = this.phone) || void 0 === xx ? void 0 : xx.requestPermission())
      }
      drainLookDelta() {
        const xx = performance.now();
        xx - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = xx;
        const Hx = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Ox = (0, Sx.h)();
        return Ox.gyroAiming && (xx => {
          let {
            activation: Hx,
            isHeld: Ox,
            useButton: rx,
            gyroButton: Kx
          } = xx;
          return "always" === Hx || Ox("aiming" === Hx ? rx : Kx)
        })({
          activation: Ox.gyroActivation,
          isHeld: xx => tx.b.isButtonHeld(xx),
          useButton: (0, cx.j)("use"),
          gyroButton: Ox.gyroButton
        }) ? ((xx, Hx) => ({
          vU: -xx.yawDeg * Hx * ox,
          hq: -xx.pitchDeg * Hx * ox
        }))(Hx, Ox.gyroSensitivity) : sx
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(xx, Hx) {
        this.feed(xx, Hx, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(xx, Hx, Ox, rx) {
        this.source !== rx && (this.processor.reset(), this.source = rx);
        const Kx = this.processor.process(xx, Hx, Ox);
        this.pendingYawDeg += Kx.yawDeg, this.pendingPitchDeg += Kx.pitchDeg
      }
    }
    let ex = null;
    const px = () => (ex || (ex = new lx), ex),
      Ex = () => {
        const [xx, Hx] = (0, rx.useState)((() => px().getStatus()));
        return (0, hx.e)(mx, Hx), (0, rx.useEffect)((() => {
          Hx(px().getStatus())
        }), []), xx
      }
  },
  10340: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Px,
      e: () => tx,
      f: () => rx,
      i: () => Jx,
      j: () => Sx,
      k: () => Dx,
      m: () => fx,
      n: () => Nx,
      p: () => Wx,
      r: () => zx,
      t: () => Tx
    });
    const rx = xx => "dualShock4" === xx || "dualSense" === xx,
      Kx = 1356,
      hx = 1406,
      cx = [{
        vendorId: Kx,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Kx,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Kx,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Kx,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Kx,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: hx,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: hx,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: hx,
        productId: 8199,
        kind: "joyConRight"
      }],
      Jx = cx.map((xx => {
        let {
          vendorId: Hx,
          productId: Ox
        } = xx;
        return {
          vendorId: Hx,
          productId: Ox
        }
      })),
      tx = (xx, Hx) => {
        var Ox, rx;
        return null !== (Ox = null === (rx = cx.find((Ox => Ox.vendorId === xx && Ox.productId === Hx))) || void 0 === rx ? void 0 : rx.kind) && void 0 !== Ox ? Ox : null
      },
      Sx = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Dx = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      ox = 2e3 / 32767,
      ix = 1 / 8192,
      Xx = 936 / 13371,
      Ix = (xx, Hx, Ox) => ({
        x: xx.getInt16(Hx, !0) * Ox,
        y: xx.getInt16(Hx + 2, !0) * Ox,
        z: xx.getInt16(Hx + 4, !0) * Ox
      }),
      jx = xx => 0 === xx.x && 0 === xx.y && 0 === xx.z,
      Nx = (xx, Hx, Ox) => null === Hx ? null : "dualShock4" === xx ? 16 * (Ox - Hx & 65535) / 3 / 1e6 : (Ox - Hx >>> 0) / 3 / 1e6,
      Ax = (xx, Hx) => "joyConRight" === Hx ? {
        x: xx.y,
        y: -xx.z,
        z: -xx.x
      } : {
        x: -xx.y,
        y: xx.z,
        z: -xx.x
      },
      fx = (xx, Hx, Ox, Kx) => rx(xx) ? ((xx, Hx, Ox, rx) => {
        const Kx = ((xx, Hx, Ox) => "dualShock4" === xx ? 1 === Hx && Ox >= 63 ? 0 : 17 === Hx && Ox >= 65 ? 2 : null : 1 === Hx && Ox >= 62 ? 0 : 49 === Hx && Ox >= 63 ? 1 : null)(xx, Hx, Ox.byteLength);
        if (null === Kx) return null;
        if (2976 === rx && 1 === Hx && 0 !== (4 & Ox.getUint8(30))) return null;
        const hx = Kx + ("dualShock4" === xx ? 12 : 15),
          cx = Ix(Ox, hx, ox),
          Jx = Ix(Ox, hx + 6, ix);
        return jx(cx) && jx(Jx) ? null : {
          readings: [{
            gyro: cx,
            accel: Jx
          }],
          dtSec: null,
          sensorClock: "dualShock4" === xx ? Ox.getUint16(Kx + 9, !0) : Ox.getUint32(Kx + 27, !0)
        }
      })(xx, Hx, Ox, Kx) : ((xx, Hx, Ox) => {
        if (48 !== Hx && 49 !== Hx || Ox.byteLength < 48) return null;
        const rx = [];
        for (let Kx = 0; Kx < 3; Kx++) {
          const Hx = Ix(Ox, 12 + 12 * Kx, 244e-6),
            hx = Ix(Ox, 18 + 12 * Kx, Xx);
          if (jx(hx) && jx(Hx)) return null;
          rx.push({
            gyro: Ax(hx, xx),
            accel: Ax(Hx, xx)
          })
        }
        return {
          readings: rx,
          dtSec: .005,
          sensorClock: null
        }
      })(xx, Hx, Ox),
      Tx = 1,
      ax = [0, 1, 64, 64, 0, 1, 64, 64],
      Px = (xx, Hx, Ox) => new Uint8Array([15 & xx, ...ax, Hx, ...Ox]),
      zx = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Wx = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9670: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => lx,
      g: () => Lx,
      i: () => zx,
      k: () => Xx.j,
      o: () => Ex,
      p: () => px,
      q: () => Wx,
      r: () => Rx,
      v: () => Xx.p,
      w: () => Xx.u,
      x: () => Vx,
      A: () => Xx.B,
      C: () => Qx
    });
    var rx = Ox(64),
      Kx = Ox(17),
      hx = Ox(21),
      cx = Ox(1770),
      Jx = Ox(1499),
      tx = Ox(9647),
      Sx = Ox(9672),
      Dx = Ox(9629),
      ox = Ox(9617),
      ix = Ox(9680),
      Xx = Ox(1703),
      Ix = Ox(9623),
      jx = Ox(10110),
      Nx = Ox(5430),
      Ax = Ox(111);
    class fx {
      constructor(xx) {
        this.deps = xx, this.pads = new Map
      }
      observe(xx, Hx, Ox) {
        if (!this.deps.touchOnly) return;
        const rx = this.pads.get(Hx.id);
        "proven" !== rx && Ox ? (this.pads.set(Hx.id, "proven"), void 0 !== rx && this.deps.onReleased(Hx, xx, xx.timestampMs - rx)) : void 0 === rx && (this.pads.set(Hx.id, xx.timestampMs), this.deps.onHeld(Hx, xx)), this.deps.setMayHide("proven" === this.pads.get(Hx.id))
      }
    }
    const Tx = xx => xx.values.flatMap(((xx, Hx) => xx >= Ix.U ? [String(Hx)] : [])).join(",") || "none",
      ax = (xx, Hx, rx, Kx, hx) => {
        const cx = (0, Xx.g)(),
          Jx = document.visibilityState,
          tx = document.hasFocus(),
          Sx = "UJ" === xx ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Ox(4259))), Promise.resolve().then((() => Ox(1518))), Promise.resolve().then((() => Ox(142)))]).then((Ox => {
          let [{
            logControllerHudHoldToGtag: Dx
          }, {
            logClientLineFromEveryPage: ox
          }, {
            siteUsed: ix
          }] = Ox;
          Dx(xx, Hx.family, null === hx ? void 0 : Math.round(hx / 1e3)), ox(Sx, Px(Hx, rx, Kx, hx, cx, Jx, tx, ix))
        }), (() => {}))
      },
      Px = (xx, Hx, Ox, rx, Kx, hx, cx, Jx) => {
        var tx;
        const Sx = {
          pad_id: xx.id.slice(0, 120),
          pad_family: xx.family,
          pad_mapping: null !== (tx = null === Ox || void 0 === Ox ? void 0 : Ox.mapping) && void 0 !== tx ? tx : "unread",
          pad_axes: Ox ? String(Ox.axes.length) : "unread",
          pad_buttons: Ox ? String(Ox.buttons.length) : "unread",
          pressed: Tx(Hx),
          ms_since_touch: null === Kx ? "none" : String(Math.round(Hx.timestampMs - Kx)),
          visibility: hx,
          focused: String(cx),
          site: Jx
        };
        return null !== rx && (Sx.held_ms = String(Math.round(rx))), Sx
      };
    const zx = xx => !xx.repeat && !(0, jx.b)(xx.key),
      Wx = "PadHidesCursor";
    let Yx = !1;
    const Fx = xx => {
        xx !== Yx && (Yx = xx, document.documentElement.classList.toggle(Wx, xx))
      },
      ux = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(xx) {
          let Hx = !1,
            Ox = !1;
          xx.values.forEach(((xx, rx) => {
            const Kx = xx >= (this.buttonsDown[rx] ? Ix.Y : Ix.U);
            Kx && !this.buttonsDown[rx] && (Hx = !0, Ox = !0), this.buttonsDown[rx] = Kx
          }));
          return [xx.leftStick, xx.rightStick].forEach(((xx, rx) => {
            const Kx = this.stickAnchors[rx];
            Math.hypot(xx.x, xx.y) < (Kx ? Ix.Y : .3) ? this.stickAnchors[rx] = null : (!Kx || Math.hypot(xx.x - Kx.x, xx.y - Kx.y) >= .3) && (this.stickAnchors[rx] = {
              x: xx.x,
              y: xx.y
            }, Hx = !0, Ox ||= !Kx)
          })), Hx && (this.lastActivityMs = xx.timestampMs), this.onlyMovedOn = Hx && !Ox, Hx
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(xx) {
          return !(xx - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((xx => xx)) || this.stickAnchors.some((xx => null !== xx)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((xx => null !== xx))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      dx = (Gx = () => ox.f.getActiveGamepad(), new fx({
        touchOnly: "touchOnly" === (0, Ax.d)(),
        setMayHide: Xx.t,
        onHeld: (xx, Hx) => {
          ax("UJ", xx, Hx, Gx(), null)
        },
        onReleased: (xx, Hx, Ox) => {
          ax("released", xx, Hx, Gx(), Ox)
        }
      }));
    var Gx;
    let bx = null,
      Mx = !1;
    const Qx = () => Mx;
    let mx = null,
      sx = !1,
      nx = null;
    const lx = () => nx;
    let ex = !1;
    const px = (xx, Hx) => {
        if (!ux.observe(xx)) return !1;
        if (dx.observe(xx, Hx, ux.isStickOffRest()), ex && ux.wasOnlyMoveOn() && !(0, Xx.j)()) return !1;
        ex = !1, Mx = !1;
        const Ox = !(0, Xx.j)();
        return Ox && (bx = xx, nx = !Yx && sx && mx ? {
          ...mx
        } : null), sx = !1, (0, Xx.p)("gamepad"), Fx(!0), (0, ix.n)((0, tx.i)()), Ox
      },
      Ex = xx => !(0, Xx.j)() || xx === bx,
      Rx = () => {
        ux.reset()
      },
      Ux = () => {
        const xx = Kx.b.get("activeInputDevice"),
          Hx = "gamepad" === xx ? ox.f.getActivePad() : null;
        return {
          device: xx,
          inGame: (0, Jx.z)(),
          padMovesMouse: null !== Hx && (0, Dx.h)(Hx.id)
        }
      },
      qx = xx => {
        document.pointerLockElement ? mx = null : (mx ??= {
          x: 0,
          y: 0
        }, mx.x = xx.clientX, mx.y = xx.clientY)
      },
      Lx = () => {
        const xx = new Nx.e,
          Hx = Hx => {
            xx.reset(), ex = !1, (0, Xx.p)(Hx)
          },
          Ox = xx => {
            if (xx.isTrusted) {
              if (xx instanceof KeyboardEvent) {
                if ((0, Xx.n)(xx), !zx(xx)) return;
                Mx = !0
              }
              if (xx instanceof PointerEvent && "touch" === xx.pointerType) return mx = null, void Hx("touch");
              xx instanceof PointerEvent && (qx(xx), sx = !0), ("pointerdown" !== xx.type || (xx => {
                let {
                  device: Hx,
                  inGame: Ox,
                  padMovesMouse: rx
                } = xx;
                return !("gamepad" === Hx && rx && Ox)
              })(Ux())) && Hx("keyboardMouse")
            }
          },
          rx = xx => {
            xx.isTrusted && (mx = null, Hx("touch"))
          },
          cx = xx => {
            xx.isTrusted && "touch" !== xx.pointerType && !xx.relatedTarget && (mx = null)
          },
          Jx = Ox => {
            if (!Ox.isTrusted || "touch" === Ox.pointerType) return;
            qx(Ox);
            const rx = Ox.movementX || 0,
              hx = Ox.movementY || 0;
            if (0 === rx && 0 === hx) return;
            if (sx = !0, Fx(!1), "keyboardMouse" === Kx.b.get("activeInputDevice")) return;
            const cx = ux.isHolding(Ox.timeStamp),
              Jx = Ux(),
              tx = (xx => {
                let {
                  device: Hx,
                  inGame: Ox,
                  padMovesMouse: rx,
                  padHolding: Kx
                } = xx;
                return ("gamepad" !== Hx || !rx) && "keyboardMouse" !== Hx && (Ox || !Kx)
              })({
                ...Jx,
                inGame: Jx.inGame && (0, Sx.f)(),
                padHolding: cx
              });
            tx && xx.add(rx, hx, Ox.timeStamp) && (Hx("keyboardMouse"), ex = ux.isStickOffRest())
          },
          tx = xx => {
            Fx("gamepad" === xx)
          },
          Dx = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Ox, Dx), window.addEventListener("pointerdown", Ox, Dx), window.addEventListener("wheel", Ox, Dx), window.addEventListener("touchstart", rx, Dx), window.addEventListener("pointermove", Jx, Dx), window.addEventListener("pointerout", cx, Dx);
        const ox = hx.j.subscribe("appManagerUpdated|activeInputDevice", tx);
        return tx(Kx.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Ox, Dx), window.removeEventListener("pointerdown", Ox, Dx), window.removeEventListener("wheel", Ox, Dx), window.removeEventListener("touchstart", rx, Dx), window.removeEventListener("pointermove", Jx, Dx), window.removeEventListener("pointerout", cx, Dx), mx = null, hx.j.unsubscribe(ox), Fx(!1)
        }
      },
      Vx = () => {
        const [xx, Hx] = (0, rx.useState)(tx.i);
        return (0, cx.e)(tx.d, (() => {
          Hx((0, tx.i)())
        })), (0, cx.e)(ox.b, (() => {
          Hx((0, tx.i)())
        })), xx
      }
  },
  9652: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      e: () => Kx
    });
    const rx = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Kx = xx => rx.includes(xx)
  },
  10158: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => hx,
      g: () => tx,
      i: () => Jx
    });
    var rx = Ox(1770),
      Kx = Ox(1723);
    const hx = "controllerInventoryCursorChanged",
      cx = {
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
      Jx = () => {
        var xx, Hx;
        return (0, rx.i)(hx, null !== (xx = null === (Hx = (0, Kx.h)()) || void 0 === Hx ? void 0 : Hx.getInventoryCursorState()) && void 0 !== xx ? xx : cx)
      },
      tx = () => {
        var xx, Hx;
        return null !== (xx = null === (Hx = (0, Kx.h)()) || void 0 === Hx ? void 0 : Hx.isPadSteppingSlots()) && void 0 !== xx && xx
      }
  },
  10153: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix,
      h: () => Jx,
      i: () => tx,
      j: () => cx,
      m: () => hx,
      q: () => Dx,
      t: () => ox
    });
    let rx = null;
    const Kx = new Set,
      hx = xx => (rx = xx, () => {
        if (rx === xx) {
          rx = null;
          for (const xx of Kx) xx()
        }
      }),
      cx = xx => (Kx.add(xx), () => {
        Kx.delete(xx)
      }),
      Jx = () => rx,
      tx = () => null !== rx;
    let Sx = null;
    const Dx = xx => {
        Sx = xx
      },
      ox = () => {
        const xx = Sx;
        return Sx = null, xx
      },
      ix = (xx, Hx) => {
        var Ox, rx;
        return null !== (Ox = null !== (rx = xx.find((xx => xx.element === Hx))) && void 0 !== rx ? rx : xx.find((xx => xx.element.contains(Hx)))) && void 0 !== Ox ? Ox : null
      }
  },
  10162: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx
    });
    var rx = Ox(64);
    const Kx = new WeakMap,
      hx = xx => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = Kx.get(xx)) || void 0 === Ox ? void 0 : Ox.current) && void 0 !== Hx ? Hx : null
      },
      cx = (xx, Hx) => {
        const Ox = (0, rx.useRef)(Hx);
        Ox.current = Hx;
        const hx = (0, rx.useRef)(null);
        (0, rx.useEffect)((() => {
          const Hx = xx.current,
            rx = hx.current;
          Hx !== rx && (rx && Kx.get(rx) === Ox && Kx.delete(rx), hx.current = Hx, Hx && Kx.set(Hx, Ox))
        })), (0, rx.useEffect)((() => () => {
          const xx = hx.current;
          xx && Kx.get(xx) === Ox && Kx.delete(xx), hx.current = null
        }), [])
      }
  },
  10309: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      d: () => Sx,
      g: () => ox,
      i: () => Dx,
      m: () => tx,
      o: () => Xx
    });
    var rx = Ox(21),
      Kx = Ox(2407),
      hx = Ox(1723),
      cx = Ox(1703);
    const Jx = xx => {
        var Hx, Ox;
        return (0, cx.j)() && null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getGlyphForNoaAction(xx)) && void 0 !== Hx ? Hx : null
      },
      tx = "controllerGlyph:",
      Sx = xx => {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getPadGlyphIconName(xx)) && void 0 !== Hx ? Hx : `${tx}xbox/${xx}`
      },
      Dx = xx => xx.startsWith(tx),
      ox = xx => {
        var Hx, Ox;
        return Dx(xx) && null !== (Hx = null === (Ox = (0, hx.h)()) || void 0 === Ox ? void 0 : Ox.getPadGlyphIconUrl(xx)) && void 0 !== Hx ? Hx : null
      },
      ix = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", cx.d, Kx.e, Kx.d],
      Xx = xx => {
        const Hx = ix.map((Hx => rx.j.subscribe(Hx, xx)));
        return () => {
          for (const xx of Hx) rx.j.unsubscribe(xx)
        }
      }
  },
  9672: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      f: () => Dx,
      g: () => tx,
      j: () => Jx
    });
    var rx = Ox(17),
      Kx = Ox(1975),
      hx = Ox(2086);
    const cx = new Map,
      Jx = (xx, Hx) => (cx.has(xx) && console.warn(`Gameplay blocker "${xx}" registered twice; the newer one replaces it.`), cx.set(xx, Hx), () => {
        cx.get(xx) === Hx && cx.delete(xx)
      }),
      tx = () => (0, hx.d)(document.activeElement),
      Sx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Hx, Ox] of cx)
          if (!xx.includes(Hx) && Ox()) return Hx;
        return null
      },
      Dx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === rx.b.get("gameState") && (!(0, Kx.j)() && (!tx() && null === Sx(xx)))
      }
  },
  9623: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      $: () => Kx,
      C: () => Tx,
      D: () => bx,
      F: () => ax,
      J: () => Ax,
      M: () => Nx,
      Q: () => Sx,
      U: () => ix,
      Y: () => Xx,
      cb: () => rx,
      d: () => Qx,
      db: () => zx,
      eb: () => dx,
      h: () => Gx,
      ib: () => Mx,
      j: () => Dx,
      kb: () => Px,
      m: () => tx,
      n: () => Jx,
      r: () => Yx,
      s: () => fx,
      v: () => Wx,
      w: () => hx,
      z: () => ox
    });
    const rx = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Kx = rx.length,
      hx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Kx).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: xx
        }
      },
      cx = Object.fromEntries(rx.map(((xx, Hx) => [xx, Hx]))),
      Jx = xx => cx[xx],
      tx = function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const rx = Math.hypot(xx.x, xx.y);
        if (rx <= Hx) return {
          x: 0,
          y: 0
        };
        const Kx = Math.min(1, (rx - Hx) / Math.max(1e-4, Ox - Hx));
        return {
          x: xx.x / rx * Kx,
          y: xx.y / rx * Kx
        }
      },
      Sx = ["exponential", "linear", "boost"],
      Dx = (xx, Hx) => {
        const Ox = Math.hypot(xx.x, xx.y);
        if (0 === Ox) return {
          x: 0,
          y: 0
        };
        const rx = ((xx, Hx) => {
          const Ox = Math.max(0, Math.min(1, xx));
          return "linear" === Hx ? Ox : Ox * Ox
        })(Ox, Hx);
        return {
          x: xx.x / Ox * rx,
          y: xx.y / Ox * rx
        }
      },
      ox = .5,
      ix = .3,
      Xx = .2,
      Ix = Jx("LT"),
      jx = Jx("RT"),
      Nx = xx => xx === Ix || xx === jx,
      Ax = (xx, Hx) => {
        const Ox = Jx(Hx);
        return Nx(Ox) ? xx[Ox] > .35 : xx[Ox] >= ox
      },
      fx = (xx, Hx) => xx.map(((xx, Ox) => Nx(Ox) ? Hx[Ox] ? xx > .35 : xx >= .55 : xx >= ox)),
      Tx = ["Up", "Down", "Left", "Right"],
      ax = xx => Tx.includes(xx),
      Px = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(xx.x, xx.y) < Hx ? null : Math.abs(xx.x) > Math.abs(xx.y) ? xx.x > 0 ? "Right" : "Left" : xx.y > 0 ? "Down" : "Up"
      },
      zx = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Wx = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Yx = ["default", "slow", "off"],
      Fx = 800,
      ux = 250,
      dx = (xx, Hx) => "off" === Hx ? null : "slow" === Hx ? {
        initialDelayMs: Math.max(xx.initialDelayMs, Fx),
        intervalMs: Math.max(xx.intervalMs, ux)
      } : xx;
    class Gx {
      constructor(xx) {
        this.readTiming = xx, this.UJ = !1, this.timing = null, this.nextFireMs = 0
      }
      update(xx, Hx) {
        return xx ? this.UJ ? !!(this.timing && Hx >= this.nextFireMs) && (this.nextFireMs = Hx + this.timing.intervalMs, !0) : (this.UJ = !0, this.timing = this.readTiming(), this.nextFireMs = Hx + (null !== (Ox = null === (rx = this.timing) || void 0 === rx ? void 0 : rx.initialDelayMs) && void 0 !== Ox ? Ox : 0), !0) : (this.UJ = !1, !1);
        var Ox, rx
      }
      reset() {
        this.UJ = !1
      }
    }
    const bx = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Mx = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Qx {
      constructor(xx) {
        this.timer = xx, this.direction = null
      }
      update(xx, Hx) {
        return xx !== this.direction && (this.timer.reset(), this.direction = xx), this.timer.update(null !== xx, Hx) ? xx : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10170: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      f: () => hx
    });
    let rx = -1 / 0;
    const Kx = () => {
        rx = performance.now()
      },
      hx = xx => performance.now() - rx < xx
  },
  10118: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      h: () => hx
    });
    var rx = Ox(9647),
      Kx = Ox(9623);
    const hx = xx => (0, Kx.eb)(xx, (0, rx.h)().buttonRepeat),
      cx = xx => new Kx.h((() => hx(xx)))
  },
  9661: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx,
      d: () => hx,
      f: () => Jx
    });
    var rx = Ox(21),
      Kx = Ox(9647);
    const hx = (xx, Hx) => "OpenShop" === xx ? "shop" === Hx : "OpenLobbyLeaderboard" !== xx || "leaderboard" === Hx;
    let cx = !1;
    const Jx = xx => {
        xx !== cx && (cx = xx, rx.j.ao(Kx.d, (0, Kx.h)()))
      },
      tx = () => ((xx, Hx) => "shop" === xx && Hx ? "shop" : "leaderboard")((0, Kx.h)().leaderboardButton, cx)
  },
  9656: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      $: () => hx,
      B: () => ox,
      C: () => ax,
      F: () => Sx,
      H: () => Ax,
      J: () => ux,
      K: () => Tx,
      O: () => jx,
      S: () => Nx,
      U: () => Ix,
      W: () => fx,
      Z: () => Mx,
      b: () => sx,
      c: () => lx,
      d: () => dx,
      db: () => zx,
      e: () => cx,
      gb: () => nx,
      i: () => Fx,
      ib: () => Yx,
      k: () => Wx,
      l: () => Qx,
      n: () => mx,
      q: () => Dx,
      s: () => tx,
      t: () => Jx,
      u: () => Px,
      v: () => ix,
      z: () => Xx
    });
    var rx = Ox(9642),
      Kx = Ox(9623);
    const hx = {
        min: 25,
        max: 500,
        step: 5
      },
      cx = {
        min: 25,
        max: 100,
        step: 5
      },
      Jx = {
        min: 0,
        max: .4,
        step: .01
      },
      tx = {
        min: 25,
        max: 300,
        step: 5
      },
      Sx = {
        min: .5,
        max: 6,
        step: .1
      },
      Dx = (xx, Hx) => {
        if (!Number.isFinite(xx)) return Hx.min;
        const Ox = Hx.min + Math.round((xx - Hx.min) / Hx.step) * Hx.step,
          rx = Math.min(Hx.max, Math.max(Hx.min, Ox));
        return Math.round(1e3 * rx) / 1e3
      },
      ox = xx => `${Math.round(xx)}%`,
      ix = xx => ox(100 * xx),
      Xx = xx => `${xx.toFixed(1)}\xd7`,
      Ix = [{
        value: "auto",
        labelKey: "controller:settingsPromptAuto"
      }, {
        value: "xbox",
        labelKey: "controller:settingsPromptXbox"
      }, {
        value: "playstation",
        labelKey: "controller:settingsPromptPlayStation"
      }, {
        value: "nintendo",
        labelKey: "controller:settingsPromptNintendo"
      }, {
        value: "steamdeck",
        labelKey: "controller:settingsPromptSteamDeck"
      }, {
        value: "generic",
        labelKey: "controller:settingsPromptGeneric"
      }],
      jx = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Nx = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Ax = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      fx = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Tx = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      ax = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Px = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      zx = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Wx = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Yx = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Fx = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      ux = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      dx = {
        jump: "controller:settingsActionJump",
        sneak: "controller:settingsActionSneak",
        sneakToggle: "controller:settingsActionSneakToggle",
        zoom: "controller:settingsActionZoom",
        sprint: "controller:settingsActionSprint",
        attack: "controller:settingsActionAttack",
        use: "controller:settingsActionUse",
        hotbarPrevious: "controller:settingsActionHotbarPrevious",
        hotbarNext: "controller:settingsActionHotbarNext",
        inventory: "controller:settingsActionInventory",
        actionButton: "controller:settingsActionActionButton",
        perspective: "controller:settingsActionPerspective",
        pickBlock: "controller:settingsActionPickBlock",
        drop: "controller:settingsActionDrop",
        emoteWheel: "controller:settingsActionEmoteWheel",
        chat: "controller:settingsActionChat",
        pause: "controller:settingsActionPause",
        leaderboard: "controller:settingsActionLeaderboard",
        menuConfirm: "controller:settingsActionMenuConfirm",
        menuBack: "controller:settingsActionMenuBack",
        menuTabPrevious: "controller:settingsActionMenuTabPrevious",
        menuTabNext: "controller:settingsActionMenuTabNext",
        menuPageUp: "controller:settingsActionMenuPageUp",
        menuPageDown: "controller:settingsActionMenuPageDown",
        menuSecondary: "controller:settingsActionMenuSecondary",
        menuToggleCursor: "controller:settingsActionMenuToggleCursor",
        inventoryPrimary: "controller:settingsActionInventoryPrimary",
        inventorySecondary: "controller:settingsActionInventorySecondary",
        inventoryQuickMove: "controller:settingsActionInventoryQuickMove",
        inventoryClose: "controller:settingsActionInventoryClose",
        inventoryPanelPrevious: "controller:settingsActionInventoryPanelPrevious",
        inventoryPanelNext: "controller:settingsActionInventoryPanelNext",
        inventoryDrop: "controller:settingsActionInventoryDrop",
        inventoryHotbarSwap: "controller:settingsActionInventoryHotbarSwap",
        keyboardType: "controller:settingsActionKeyboardType",
        keyboardBackspace: "controller:settingsActionKeyboardBackspace",
        keyboardSpace: "controller:settingsActionKeyboardSpace",
        keyboardCaretLeft: "controller:settingsActionKeyboardCaretLeft",
        keyboardCaretRight: "controller:settingsActionKeyboardCaretRight",
        keyboardShift: "controller:settingsActionKeyboardShift",
        keyboardSymbols: "controller:settingsActionKeyboardSymbols",
        keyboardSubmit: "controller:settingsActionKeyboardSubmit",
        keyboardClose: "controller:settingsActionKeyboardClose",
        keyboardChannel: "controller:settingsActionKeyboardChannel"
      },
      Gx = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      bx = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Mx = rx.f.map((xx => {
        let {
          group: Hx,
          actions: Ox
        } = xx;
        const rx = Ox.map((xx => ({
          kind: "action",
          action: xx
        })));
        return {
          titleKey: Gx[Hx],
          rows: "gameplay" === Hx ? [...bx, ...rx] : rx
        }
      })),
      Qx = Kx.cb.filter((xx => "Home" !== xx)),
      mx = 1e4;
    class sx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = xx, this.openButton = Hx, this.accepts = Ox, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(xx, Hx) {
        var Ox;
        this.updateIgnored(xx, Hx);
        const rx = Hx - (null !== (Ox = this.startMs) && void 0 !== Ox ? Ox : Hx) >= 250;
        for (const Kx of Qx)
          if (Kx !== this.cancelButton && rx && !this.ignoredUntilMs.has(Kx) && xx.wasPressed(Kx) && this.accepts(Kx)) return {
            kind: "bind",
            button: Kx
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (xx.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Hx
        }
        return null === this.cancelDownAtMs ? null : xx.isHeld(this.cancelButton) && Hx - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : xx.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(xx) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (xx - this.cancelDownAtMs) / 700)
      }
      updateIgnored(xx, Hx) {
        if (null === this.startMs) {
          this.startMs = Hx;
          for (const Hx of Qx) xx.isDown(Hx) && this.ignoredUntilMs.set(Hx, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Hx + 250)
        }
        for (const [Ox, rx] of this.ignoredUntilMs) {
          const Kx = xx.isDown(Ox);
          rx === 1 / 0 ? Kx || Ox !== this.openButton ? Kx || this.ignoredUntilMs.delete(Ox) : this.ignoredUntilMs.set(Ox, Hx + 250) : Hx >= rx ? this.ignoredUntilMs.delete(Ox) : Kx && this.ignoredUntilMs.set(Ox, 1 / 0)
        }
      }
    }
    const nx = 6e3;
    class lx {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(xx, Hx) {
        let {
          pressed: Ox,
          UJ: rx
        } = xx;
        if (Ox) {
          const xx = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== xx && Hx - xx < 1500 ? [...this.pressesAtMs, Hx] : [Hx], this.pressesAtMs.length >= 3) return 1
        }
        return rx ? (this.downAtMs ??= Hx, Math.min(1, (Hx - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    let rx = null;
    const Kx = function(xx) {
        const Hx = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rx = Hx, () => {
          rx === Hx && (rx = null)
        }
      },
      hx = () => {
        var xx;
        return null !== (xx = rx) && void 0 !== xx && xx.canCycle() ? rx.cycle : null
      }
  },
  6223: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx
    });
    var rx = Ox(64);
    const Kx = new WeakMap,
      hx = xx => {
        var Hx;
        const Ox = xx.closest("[data-pad-slider]");
        return Ox && null !== (Hx = Kx.get(Ox)) && void 0 !== Hx ? Hx : null
      },
      cx = (xx, Hx) => {
        const Ox = (0, rx.useRef)(Hx);
        Ox.current = Hx, (0, rx.useEffect)((() => {
          if (xx.current) return ((xx, Hx) => (Kx.set(xx, Hx), () => {
            Kx.get(xx) === Hx && Kx.delete(xx)
          }))(xx.current, {
            adjust: xx => {
              Ox.current.adjust(xx)
            },
            setFraction: xx => {
              Ox.current.setFraction(xx)
            },
            endDrag: () => {
              Ox.current.endDrag()
            }
          })
        }), [xx])
      }
  },
  10291: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      e: () => cx,
      f: () => hx,
      i: () => rx,
      l: () => Jx,
      o: () => Sx,
      p: () => Dx
    });
    const rx = "controllerActionWheelOpen",
      Kx = "controllerActionWheelAim",
      hx = "controllerActionWheelCommit",
      cx = "controllerActionWheelClose",
      Jx = "controllerActionWheelPick";
    let tx = !1;
    const Sx = () => tx,
      Dx = xx => {
        tx = xx
      }
  },
  10286: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      h: () => Kx
    });
    let rx = 0;
    const Kx = () => {
        rx++
      },
      hx = () => rx
  },
  10180: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      h: () => Kx,
      k: () => cx,
      o: () => hx,
      q: () => rx,
      s: () => Sx
    });
    const rx = "controllerQuickChatWheelOpen",
      Kx = "controllerQuickChatWheelAim",
      hx = "controllerQuickChatWheelCommit",
      cx = "controllerQuickChatWheelClose";
    let Jx = !1;
    const tx = () => Jx,
      Sx = xx => {
        Jx = xx
      }
  },
  10197: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      g: () => Kx
    });
    var rx = Ox(21);
    const Kx = "localBlockBroken";

    function hx() {
      return {
        onPlayerChangeBlock(xx, Hx, Ox, hx, cx, Jx) {
          "Air" === Jx && rx.j.ao(Kx)
        }
      }
    }
  },
  10191: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(1438);

    function Kx(xx, Hx) {
      var Ox, Kx;
      try {
        const Ox = (0, rx.c)();
        if ("function" === typeof Ox) {
          const rx = new Ox(xx, Hx);
          if (rx.type === xx) return rx
        }
      } catch {}
      const hx = document.createEvent("Event");
      return hx.initEvent(xx, null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.bubbles) && void 0 !== Ox && Ox, null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.cancelable) && void 0 !== Kx && Kx), hx
    }
  },
  10235: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(10243),
      Kx = Ox(730),
      hx = Ox(142);

    function cx(xx) {
      var Hx, Ox;
      if ((0, Kx.O)(xx)) return !0;
      const cx = null !== (Hx = null === (Ox = hx.siteUsedData[hx.siteUsed]) || void 0 === Ox ? void 0 : Ox.adConfig.showRewardedAds) && void 0 !== Hx && Hx;
      for (const Kx in xx) {
        const Hx = xx[Kx];
        if (null !== Hx && void 0 !== Hx && Hx.items)
          for (const xx in Hx.items)
            if ((0, rx.i)(Hx.items[xx], cx)) return !1
      }
      return !0
    }
  },
  10300: () => {},
  9683: (xx, Hx, Ox) => {
    var rx = {
      "./nintendo/A.svg": 9692,
      "./nintendo/B.svg": 9701,
      "./nintendo/Down.svg": 9707,
      "./nintendo/Home.svg": 9711,
      "./nintendo/LB.svg": 9714,
      "./nintendo/LS.svg": 9717,
      "./nintendo/LT.svg": 9726,
      "./nintendo/Left.svg": 9732,
      "./nintendo/LeftStick.svg": 9737,
      "./nintendo/Menu.svg": 9740,
      "./nintendo/RB.svg": 9748,
      "./nintendo/RS.svg": 9756,
      "./nintendo/RT.svg": 9762,
      "./nintendo/Right.svg": 9771,
      "./nintendo/RightStick.svg": 9778,
      "./nintendo/Up.svg": 9781,
      "./nintendo/View.svg": 9787,
      "./nintendo/X.svg": 9792,
      "./nintendo/Y.svg": 9796,
      "./playstation/A.svg": 9803,
      "./playstation/B.svg": 9808,
      "./playstation/Down.svg": 9810,
      "./playstation/Home.svg": 9812,
      "./playstation/LB.svg": 9818,
      "./playstation/LS.svg": 9822,
      "./playstation/LT.svg": 9824,
      "./playstation/Left.svg": 9833,
      "./playstation/LeftStick.svg": 9835,
      "./playstation/Menu.svg": 9840,
      "./playstation/RB.svg": 9847,
      "./playstation/RS.svg": 9855,
      "./playstation/RT.svg": 9864,
      "./playstation/Right.svg": 9870,
      "./playstation/RightStick.svg": 9877,
      "./playstation/Up.svg": 9885,
      "./playstation/View.svg": 9894,
      "./playstation/X.svg": 9903,
      "./playstation/Y.svg": 9906,
      "./steamdeck/A.svg": 9913,
      "./steamdeck/B.svg": 9915,
      "./steamdeck/Down.svg": 9917,
      "./steamdeck/Home.svg": 9919,
      "./steamdeck/LB.svg": 9927,
      "./steamdeck/LS.svg": 9935,
      "./steamdeck/LT.svg": 9943,
      "./steamdeck/Left.svg": 9949,
      "./steamdeck/LeftStick.svg": 9958,
      "./steamdeck/Menu.svg": 9962,
      "./steamdeck/RB.svg": 9965,
      "./steamdeck/RS.svg": 9968,
      "./steamdeck/RT.svg": 9976,
      "./steamdeck/Right.svg": 9984,
      "./steamdeck/RightStick.svg": 9986,
      "./steamdeck/Up.svg": 9991,
      "./steamdeck/View.svg": 9999,
      "./steamdeck/X.svg": 10005,
      "./steamdeck/Y.svg": 10014,
      "./xbox/A.svg": 10016,
      "./xbox/B.svg": 10021,
      "./xbox/Down.svg": 10028,
      "./xbox/Home.svg": 10034,
      "./xbox/LB.svg": 10040,
      "./xbox/LS.svg": 10046,
      "./xbox/LT.svg": 10053,
      "./xbox/Left.svg": 10059,
      "./xbox/LeftStick.svg": 10065,
      "./xbox/Menu.svg": 10067,
      "./xbox/RB.svg": 10075,
      "./xbox/RS.svg": 10078,
      "./xbox/RT.svg": 10081,
      "./xbox/Right.svg": 10085,
      "./xbox/RightStick.svg": 10090,
      "./xbox/Up.svg": 10096,
      "./xbox/View.svg": 10098,
      "./xbox/X.svg": 10102,
      "./xbox/Y.svg": 10105
    };

    function Kx(xx) {
      var Hx = hx(xx);
      return Ox(Hx)
    }

    function hx(xx) {
      if (!Ox.o(rx, xx)) {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }
      return rx[xx]
    }
    Kx.keys = function() {
      return Object.keys(rx)
    }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 9683
  },
  9692: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9701: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9707: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9711: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9714: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9717: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9726: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9732: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9737: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9740: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9748: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9756: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9762: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9771: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9778: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9781: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9787: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9792: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9796: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9803: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9808: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9810: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9812: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9818: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9822: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9824: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9833: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9835: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9840: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9847: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9855: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9864: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9870: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9877: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9885: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9894: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9903: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9906: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9913: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9915: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9917: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9919: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9927: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9935: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9943: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9949: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9958: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9962: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9965: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9968: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9976: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9984: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9986: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9991: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9999: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10005: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10014: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10016: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10021: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10028: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10034: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10040: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10046: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10053: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10059: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10065: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10067: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10075: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10078: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10081: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10085: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10090: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10096: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10098: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10102: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10105: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);