export const id = 37;
export const ids = [37];
export const modules = {
  11137: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      g: () => wx,
      k: () => ax
    });
    gx(74);
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(792),
      bx = gx(2942),
      Fx = gx(1429),
      fx = gx(4451),
      zx = gx(11144),
      kx = gx(1526);

    function sx(xx) {
      return (0, zx.t)(xx, Ux.i, zx.c, zx.g, zx.h)
    }

    function ax(xx) {
      const px = [];
      for (let Zx = 0; Zx < Ux.i; Zx++) {
        var gx;
        px.push(null !== (gx = xx[Zx]) && void 0 !== gx ? gx : null)
      }
      return px
    }

    function wx(xx, px, gx) {
      const Zx = null !== px ? xx[px] : null;
      return null !== Zx ? (0, bx.h)(Zx).displayName : gx("emotes:pickEmote")
    }

    function Nx(xx) {
      let {
        slots: px,
        highlightedSlotIdx: gx,
        centreLabel: Zx,
        onSelect: ax
      } = xx;
      const {
        t: wx
      } = (0, Fx.D)();
      return (0, kx.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * zx.q + "rem",
          height: 2 * zx.q + "rem"
        },
        children: [(0, kx.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${zx.l} ${zx.l}`,
          children: [px.map(((xx, px) => (0, kx.jsx)("path", {
            d: sx(px),
            className: Px()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: px === gx,
              EmoteWheelWedgeDisabled: null === xx
            }),
            onClick: px => {
              px.stopPropagation(), null !== xx && (null === ax || void 0 === ax || ax(xx))
            },
            "aria-label": null !== xx ? (0, bx.h)(xx).displayName : wx("emotes:emptySlot")
          }, px))), (0, kx.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: zx.c,
            cy: zx.c,
            r: zx.h
          }), (0, kx.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: zx.c,
            cy: zx.c,
            r: zx.g
          }), null !== gx && (0, kx.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: sx(gx)
          })]
        }), px.map(((xx, px) => {
          const Zx = (0, zx.y)(px, Ux.i),
            bx = zx.b * Math.cos(Zx),
            Fx = zx.b * Math.sin(Zx);
          return (0, kx.jsx)("div", {
            className: Px()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: px === gx,
              EmoteWheelSlotIconDisabled: null === xx
            }),
            style: {
              left: `calc(50% + ${bx}rem)`,
              top: `calc(50% + ${Fx}rem)`,
              backgroundImage: null !== xx ? `url(${(0,fx.e)("emote",xx)})` : void 0
            },
            "aria-hidden": !0
          }, px)
        })), (0, kx.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Zx
        })]
      })
    }
  },
  11135: (xx, px, gx) => {
    gx.d(px, {
      e: () => ex,
      i: () => Cx,
      k: () => Hx
    });
    var Zx = gx(74),
      Px = gx(6105),
      Ux = gx(1369),
      bx = gx(1764),
      Fx = gx(32),
      fx = gx(5478),
      zx = gx(2942),
      kx = gx(792),
      sx = gx(2406),
      ax = gx(2473),
      wx = gx(1429),
      Nx = gx(24),
      lx = gx(1980),
      Ix = gx(1352),
      cx = gx.n(Ix),
      vx = gx(11137),
      dx = gx(11148),
      Yx = gx(11144),
      qx = gx(11151),
      hx = gx(11051),
      nx = gx(11160),
      ox = gx(4096),
      Lx = (gx(11169), gx(1526));
    let Tx = null;

    function Cx() {
      return null !== Tx
    }

    function Hx() {
      return "pad" === Tx
    }

    function Bx() {
      return "inGame" === Nx.e.get("gameState") && !(0, lx.r)()
    }
    const ex = (0, Zx.memo)((function() {
      const {
        t: xx
      } = (0, wx.D)(), {
        userContext: px
      } = (0, Ux.c)(), [gx, Nx] = (0, Zx.useState)(null), [Ix, Cx] = (0, Zx.useState)(null), Hx = (0, Zx.useRef)(null), ex = (0, Zx.useCallback)((xx => {
        Hx.current = xx, Cx(xx)
      }), []), Xx = (0, Zx.useRef)(0), yx = (0, Zx.useRef)(null), Dx = (0, Zx.useRef)({
        x: 0,
        y: 0
      }), [Jx, Qx] = (0, Zx.useState)(0), Kx = (0, Zx.useMemo)((() => {
        const xx = (0, ox.o)(px);
        return (0, vx.k)(xx)
      }), [px, Jx, px.getOwnedCosmeticPacks(), px.dailyDrop]);
      (0, ax.e)("cosmeticsUpdated", (xx => {
        xx.some((xx => xx.local && "emote" === xx.RP)) && Qx((xx => xx + 1))
      }));
      const Wx = (0, Zx.useRef)(!1),
        tx = (0, Zx.useCallback)((function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === xx && (0, qx.g)(), Wx.current = px, Dx.current = {
            x: 0,
            y: 0
          }, ex(null), Nx(xx)
        }), [ex]),
        Ox = (0, Zx.useCallback)((() => {
          Nx(null), ex(null), Dx.current = {
            x: 0,
            y: 0
          }
        }), [ex]),
        Vx = (0, Zx.useCallback)((xx => {
          if (Date.now() < Xx.current) return;
          const px = (0, zx.h)(xx),
            gx = !!px.holdUntilMove,
            Zx = gx ? 600 : Math.ceil(1e3 * px.animation.animation_length / zx.d) + 200;
          Xx.current = Date.now() + Zx, yx.current = xx, sx.gameBridge.send("playEmote", xx), sx.gameBridge.send("applyTemporaryThirdPerson", gx ? {} : {
            durationMs: Zx
          })
        }), []);
      (0, bx.g)("requestToggleEmoteWheel", (() => {
        null === gx ? Bx() && tx("click") : Ox()
      })), (0, bx.g)("requestEmoteWheelHoldOpen", (() => {
        null === gx && Bx() && tx((0, dx.e)() ? "hold" : "click")
      })), (0, bx.g)("requestEmoteWheelPadOpen", (xx => {
        null !== gx || !Bx() || (0, hx.c)() || (0, nx.p)() || tx("pad", xx)
      })), (0, bx.g)("requestEmoteRepeatLast", (() => {
        if (null !== gx || !Bx() || (0, hx.c)() || (0, nx.p)()) return;
        const xx = yx.current;
        null !== xx && Kx.includes(xx) ? Vx(xx) : tx("pad", !0)
      }));
      const Mx = () => {
        const xx = Hx.current,
          px = null !== xx ? Kx[xx] : null;
        null !== px && "pad" === gx && Date.now() < Xx.current || (Ox(), null !== px && Vx(px))
      };
      (0, bx.g)("emoteWheelPadAim", (xx => {
        if ("pad" !== gx) return;
        const px = (0, Yx.E)(xx, kx.i, Hx.current);
        ex(null !== px && null !== Kx[px] ? px : null)
      })), (0, bx.g)("requestEmoteWheelPadCommit", (xx => {
        "pad" !== gx || xx && Wx.current || Mx()
      })), (0, bx.g)("appManagerUpdated|activeInputDevice", (xx => {
        null !== gx && "pad" === gx !== ("gamepad" === xx) && Ox()
      })), (0, Zx.useLayoutEffect)((() => (Tx = gx, (0, fx.v)("emoteWheel", "pad" === gx), Fx.m.Ak(fx.p), () => {
        Tx = null, (0, fx.v)("emoteWheel", !1), Fx.m.Ak(fx.p)
      })), [gx]), (0, bx.g)("requestEmoteWheelHoldRelease", (() => {
        "hold" === gx && Mx()
      })), (0, bx.g)("requestEmoteWheelClose", (() => {
        null !== gx && Ox()
      })), (0, bx.g)("appManagerUpdated|gameState", (xx => {
        "inGame" !== xx && Ox()
      }));
      const Gx = () => {
        (0, lx.r)() && Ox()
      };
      if ((0, bx.g)("appManagerUpdated|openEverythingMenuName", Gx), (0, bx.g)("appManagerUpdated|openInGameMenuName", Gx), (0, bx.g)("pointerLockUpdate", (xx => {
          xx || "hold" !== gx || Ox()
        })), (0, Zx.useEffect)((() => {
          if (null === gx) return;
          const xx = xx => {
            "Escape" === xx.key && (xx.stopImmediatePropagation(), xx.preventDefault(), Ox())
          };
          return document.addEventListener("keydown", xx, !0), () => {
            document.removeEventListener("keydown", xx, !0)
          }
        }), [gx, Ox]), (0, Px.b)(!0, "click" === gx, "EmoteWheelOverlay"), (0, Zx.useEffect)((() => {
          if ("hold" === gx) return sx.gameBridge.send("holdEmoteWheel", !0), () => {
            sx.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [gx]), (0, Zx.useEffect)((() => {
          if ("hold" !== gx) return;
          const xx = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            px = Yx.q * xx,
            Zx = Yx.o * xx,
            Px = xx => {
              let gx = Dx.current.x + xx.movementX,
                Px = Dx.current.y + xx.movementY;
              const Ux = Math.hypot(gx, Px);
              if (Ux > px) {
                const xx = px / Ux;
                gx *= xx, Px *= xx
              }
              Dx.current = {
                x: gx,
                y: Px
              }, ex(function(xx, px, gx, Zx) {
                if (Math.hypot(xx, px) < gx) return null;
                const Px = (0, Yx.w)(xx, px, kx.i);
                return null === Zx[Px] ? null : Px
              }(gx, Px, Zx, Kx))
            };
          return document.addEventListener("mousemove", Px), () => {
            document.removeEventListener("mousemove", Px)
          }
        }), [gx, Kx, ex]), null === gx) return null;
      const Sx = "hold" === gx || "pad" === gx,
        ux = (0, vx.g)(Kx, Ix, xx);
      return (0, Lx.jsx)("div", {
        className: cx()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === gx
        }),
        onMouseDown: xx => {
          xx.target === xx.currentTarget && Ox()
        },
        children: (0, Lx.jsx)(vx.d, {
          slots: Kx,
          highlightedSlotIdx: Sx ? Ix : null,
          centreLabel: ux,
          onSelect: xx => {
            Ox(), Vx(xx)
          }
        })
      })
    }))
  },
  7045: (xx, px, gx) => {
    gx.d(px, {
      b: () => Nx,
      f: () => Yx,
      h: () => lx,
      i: () => dx
    });
    var Zx = gx(74),
      Px = gx(7048),
      Ux = gx(5872),
      bx = gx(1662),
      Fx = gx(4507),
      fx = gx(1352),
      zx = gx.n(fx),
      kx = gx(1648),
      sx = gx(2157),
      ax = gx(7070),
      wx = gx(1526);

    function Nx(xx) {
      let {
        label: px,
        onClick: gx,
        checked: Zx,
        circleInfoText: Px,
        className: Fx,
        disabled: fx,
        note: kx
      } = xx;
      return (0, wx.jsxs)("div", {
        "aria-disabled": fx || void 0,
        "data-pad-focusable": !0,
        className: zx()("SettingBox CheckboxContainer", {
          [Fx]: Fx,
          SettingBoxDisabled: fx
        }),
        onClick: () => {
          fx || gx(!Zx)
        },
        children: [(0, wx.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, wx.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, wx.jsx)(Ux.b, {
              className: "SettingsCheckbox",
              checked: Zx,
              disabled: fx,
              onChange: () => {}
            })
          }), (0, wx.jsxs)("div", {
            className: "CheckboxText",
            children: [px, Px && (0, wx.jsx)("span", {
              onClick: xx => xx.stopPropagation(),
              children: (0, wx.jsx)(bx.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: Px
              })
            })]
          })]
        }), kx && (0, wx.jsx)("div", {
          className: "SettingNote",
          children: kx
        })]
      })
    }

    function lx(xx) {
      let {
        name: px,
        onChange: gx,
        min: Px,
        max: Ux,
        step: Fx,
        initValue: fx,
        circleInfoText: kx,
        format: sx,
        formatLabel: ax = sx,
        className: Nx,
        padStep: lx,
        disabled: Ix = !1,
        selectableMax: cx,
        cappedNote: dx,
        cappedNoteOnPush: Yx = !1,
        note: qx,
        onChangeComplete: hx,
        labelAction: nx
      } = xx;
      const [ox, Lx] = (0, Zx.useState)(fx), Tx = (0, Zx.useRef)(fx), [Cx, Hx] = (0, Zx.useState)(!1);
      (0, Zx.useEffect)((() => {
        fx !== Tx.current && Hx(!1), Tx.current = fx, Lx(fx)
      }), [fx]), (0, Zx.useEffect)((() => {
        Hx(!1)
      }), [cx]);
      const Bx = void 0 !== cx && cx < Ux,
        ex = Bx ? {
          "--slider-selectable": (cx - Px) / (Ux - Px)
        } : void 0,
        Xx = Bx && dx && (!Yx || Cx) ? dx : qx,
        yx = (0, wx.jsxs)("div", {
          className: "SliderText",
          children: [`${px}: ${ax?ax(ox):ox}`, kx && (0, wx.jsx)(bx.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: kx
          })]
        });
      return (0, wx.jsxs)("div", {
        className: zx()("SettingBox SettingsSliderDiv", {
          [Nx]: Nx,
          SettingBoxDisabled: Ix,
          SliderCapped: Bx
        }),
        style: ex,
        children: [void 0 === nx && yx, void 0 !== nx && (0, wx.jsxs)("div", {
          className: "SliderHeader",
          children: [yx, nx]
        }), (0, wx.jsx)("div", {
          className: "SliderDiv",
          children: (0, wx.jsx)(vx, {
            value: ox,
            min: Px,
            max: Ux,
            step: Fx,
            onChange: xx => {
              if (Bx && xx > cx && Hx(!0), Bx && xx >= cx && ox === cx) return;
              const px = Bx ? Math.min(xx, cx) : xx;
              Bx && px < cx && Hx(!1), Tx.current = px, Lx(px), gx(px)
            },
            onChangeComplete: hx && (() => {
              hx(Tx.current)
            }),
            format: sx,
            padStep: lx,
            disabled: Ix
          })
        }), Xx && (0, wx.jsx)("div", {
          className: "SettingNote",
          children: Xx
        })]
      })
    }
    const Ix = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function cx(xx) {
      var px;
      return (null !== (px = String(xx).split(".")[1]) && void 0 !== px ? px : "").length
    }

    function vx(xx) {
      let {
        value: px,
        min: gx,
        max: Ux,
        step: bx,
        onChange: Fx,
        orientation: fx,
        reverse: zx,
        setIsChanging: kx,
        tooltip: sx,
        labels: Nx,
        handleLabel: lx,
        format: vx,
        onChangeStart: dx,
        onChangeComplete: Yx,
        padStep: qx,
        disabled: hx = !1
      } = xx;
      const nx = (0, Zx.useRef)(null),
        ox = (0, Zx.useRef)(null);
      (0, Zx.useLayoutEffect)((() => {
        var xx, px, gx;
        const Zx = null !== (xx = null === (px = nx.current) || void 0 === px ? void 0 : px.querySelector(".rangeslider")) && void 0 !== xx ? xx : null;
        null === Zx || void 0 === Zx || Zx.setAttribute("data-pad-slider", ""), null === Zx || void 0 === Zx || Zx.setAttribute("data-pad-focusable", ""), null === Zx || void 0 === Zx || null === (gx = Zx.querySelector(".rangeslider__handle")) || void 0 === gx || gx.setAttribute("data-pad-slider-handle", ""), ox.current = Zx
      }), []), (0, Zx.useLayoutEffect)((() => {
        var xx, px;
        hx ? null === (xx = ox.current) || void 0 === xx || xx.setAttribute("aria-disabled", "true") : null === (px = ox.current) || void 0 === px || px.removeAttribute("aria-disabled")
      }), [hx]);
      const Lx = Math.max(cx(bx), cx(gx)),
        Tx = xx => {
          if (xx >= Ux) return Ux;
          if (xx <= gx) return gx;
          const px = Number((Math.round((xx - gx) / bx) * bx + gx).toFixed(Lx));
          return Math.min(Ux, Math.max(gx, px))
        },
        Cx = (0, Zx.useRef)(Yx);
      Cx.current = Yx, (0, Zx.useEffect)((() => {
        const xx = nx.current;
        if (!xx) return;
        const px = xx => {
          var px;
          Ix.has(xx.key) && (null === (px = Cx.current) || void 0 === px || px.call(Cx))
        };
        return xx.addEventListener("keyup", px), () => {
          xx.removeEventListener("keyup", px)
        }
      }), []);
      const Hx = (0, Zx.useRef)(null),
        Bx = (0, Zx.useRef)((() => {}));
      Bx.current = () => {
        null === kx || void 0 === kx || kx(!1), null === Yx || void 0 === Yx || Yx()
      }, (0, Zx.useLayoutEffect)((() => {
        const xx = Hx.current,
          px = nx.current;
        let gx = !1;
        const Zx = () => {
            xx.state.active && xx.handleEnd()
          },
          Px = xx => {
            gx = Array.from(xx.touches).some((xx => xx.target instanceof Node && px.contains(xx.target))), "touchcancel" !== xx.type || gx || Zx()
          },
          Ux = () => {
            gx || document.hasFocus() || Zx()
          },
          bx = xx => {
            gx || xx.buttons !== 1 << [0, 2, 1][xx.button] || Zx()
          };
        return px.addEventListener("touchstart", Px, !0), px.addEventListener("touchend", Px, !0), px.addEventListener("touchcancel", Px, !0), window.addEventListener("blur", Ux), document.addEventListener("mousedown", bx, !0), () => {
          px.removeEventListener("touchstart", Px, !0), px.removeEventListener("touchend", Px, !0), px.removeEventListener("touchcancel", Px, !0), window.removeEventListener("blur", Ux), document.removeEventListener("mousedown", bx, !0), document.removeEventListener("mousemove", xx.handleDrag), document.removeEventListener("mouseup", xx.handleEnd), xx.state.active && Bx.current()
        }
      }), []);
      const ex = (0, Zx.useRef)(!1);
      return (0, ax.h)(ox, {
        adjust: xx => {
          if (hx) return;
          const Zx = null !== qx && void 0 !== qx ? qx : Math.max(bx, Math.round((Ux - gx) / 20 / bx) * bx),
            Px = Tx(px + xx * Zx * (zx ? -1 : 1));
          Px !== px && (null === dx || void 0 === dx || dx(), Fx(Px), null === Yx || void 0 === Yx || Yx())
        },
        setFraction: xx => {
          if (hx) return;
          const Zx = Tx(gx + (zx ? 1 - xx : xx) * (Ux - gx));
          Zx !== px && (ex.current || (ex.current = !0, null === dx || void 0 === dx || dx()), Fx(Zx))
        },
        endDrag: () => {
          ex.current && (ex.current = !1, null === Yx || void 0 === Yx || Yx())
        }
      }), (0, wx.jsx)("div", {
        ref: nx,
        style: {
          display: "contents"
        },
        children: (0, wx.jsx)(Px.d, {
          ref: Hx,
          value: px,
          min: gx,
          max: Ux,
          step: bx,
          onChange: (xx, px) => {
            if ("keydown" !== px.type) {
              if ("mousemove" === px.type && 0 === px.buttons) return void Hx.current.handleEnd();
              if (Hx.current.state.limit <= 0) return
            }
            Fx(Tx(xx))
          },
          orientation: fx,
          reverse: zx,
          tooltip: sx,
          labels: Nx,
          handleLabel: lx,
          format: vx,
          onChangeStart: () => {
            null === dx || void 0 === dx || dx(), null === kx || void 0 === kx || kx(!0)
          },
          onChangeComplete: () => {
            Bx.current()
          }
        })
      })
    }
    async function dx() {
      const xx = kx.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await xx.getResult() && (0, sx.reloadBloxd)()
    }

    function Yx(xx) {
      let {
        label: px,
        options: gx,
        value: Zx,
        onChange: Px,
        circleInfoText: Ux
      } = xx;
      return (0, wx.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, wx.jsxs)("div", {
          className: "SliderText",
          children: [px, Ux && (0, wx.jsx)(bx.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Ux
          })]
        }), (0, wx.jsx)(Fx.e, {
          ariaLabel: px,
          options: gx,
          value: Zx,
          onChange: Px
        })]
      })
    }
  },
  11095: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      d: () => Ux
    });
    var Zx = gx(2386);
    const Px = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Ux = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && Px.test(xx.keycode),
      bx = xx => "Space" === xx ? "_" : Zx.h[xx]
  },
  11148: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = gx(24);

    function Px() {
      return !Zx.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11144: (xx, px, gx) => {
    gx.d(px, {
      B: () => ax,
      E: () => wx,
      b: () => Ux,
      c: () => Fx,
      g: () => zx,
      h: () => fx,
      l: () => bx,
      o: () => Px,
      q: () => Zx,
      t: () => Nx,
      w: () => sx,
      y: () => kx
    });
    const Zx = 14,
      Px = 6,
      Ux = (Zx + Px) / 2,
      bx = 200,
      Fx = bx / 2,
      fx = bx / 2 - 1,
      zx = Px / Zx * (bx / 2),
      kx = (xx, px) => -Math.PI / 2 + 2 * xx * Math.PI / px,
      sx = (xx, px, gx) => {
        const Zx = 2 * Math.PI / gx;
        return (Math.round((Math.atan2(px, xx) + Math.PI / 2) / Zx) % gx + gx) % gx
      },
      ax = .5,
      wx = (xx, px, gx) => Math.hypot(xx.x, xx.y) < ax ? gx : sx(xx.x, xx.y, px),
      Nx = (xx, px, gx, Zx, Px) => {
        const Ux = Math.PI / px,
          bx = kx(xx, px),
          Fx = bx - Ux,
          fx = bx + Ux,
          zx = (xx, px) => `${gx+xx*Math.cos(px)} ${gx+xx*Math.sin(px)}`;
        return [`M ${zx(Zx,Fx)}`, `L ${zx(Px,Fx)}`, `A ${Px} ${Px} 0 0 1 ${zx(Px,fx)}`, `L ${zx(Zx,fx)}`, `A ${Zx} ${Zx} 0 0 0 ${zx(Zx,Fx)}`, "Z"].join(" ")
      }
  },
  11185: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx
    });
    var Zx = gx(74),
      Px = gx(11121),
      Ux = gx(3876);

    function bx() {
      const xx = (0, Ux.p)("shopInfo"),
        [, px] = (0, Zx.useState)((() => (0, Px.b)(xx)));
      return (0, Ux.m)("shopInfo", (xx => {
        px((0, Px.b)(xx))
      })), !(0, Px.b)(xx)
    }
  },
  11072: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      f: () => Ux,
      h: () => bx,
      l: () => fx
    });
    var Zx = gx(2431);

    function Px() {
      var xx, px;
      return null !== (xx = null === (px = Zx.d.get("_spectatorHud")) || void 0 === px ? void 0 : px.watchingId) && void 0 !== xx ? xx : null
    }

    function Ux() {
      return null !== Px()
    }

    function bx(xx) {
      return function() {
        Ux() || xx(...arguments)
      }
    }

    function Fx(xx, px) {
      if (null === xx || void 0 === xx) return !1;
      const gx = Px();
      return null === gx ? px(xx) : `${xx}` === `${gx}`
    }

    function fx(xx) {
      let px = Px();
      return Zx.d.subscribe("_spectatorHud", (() => {
        const gx = Px();
        gx !== px && (px = gx, xx(gx))
      }))
    }
  },
  10503: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => Px,
      h: () => Ux,
      k: () => ax,
      l: () => sx,
      p: () => zx,
      q: () => Fx,
      s: () => Zx,
      w: () => wx,
      z: () => Nx
    });
    const Zx = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Px = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Zx
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Ux = {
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
      bx = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Fx = xx => {
        var px;
        return null !== (px = bx.find((px => px.includes(xx)))) && void 0 !== px ? px : [xx]
      },
      fx = Object.fromEntries(Px.flatMap((xx => {
        let {
          group: px,
          actions: gx
        } = xx;
        return gx.map((xx => [xx, px]))
      }))),
      zx = xx => fx[xx],
      kx = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      sx = xx => {
        var px;
        return [zx(xx), ...null !== (px = kx[xx]) && void 0 !== px ? px : []]
      },
      ax = new Set(["menu", "inventory", "keyboard"]),
      wx = {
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
      Nx = new Set(["forward", "backward", "left", "right"])
  },
  10494: (xx, px, gx) => {
    gx.d(px, {
      B: () => dx,
      D: () => Tx,
      E: () => kx,
      G: () => Lx,
      I: () => Bx,
      d: () => vx,
      f: () => qx,
      j: () => ax,
      k: () => wx,
      l: () => Xx,
      n: () => Hx,
      r: () => Cx,
      u: () => Yx,
      v: () => ex,
      x: () => ox
    });
    var Zx = gx(10503),
      Px = gx(10506),
      Ux = gx(10485),
      bx = gx(10523);
    const Fx = xx => {
        var px, gx;
        return null !== (px = null === (gx = Zx.d.find((px => {
          let [gx] = px;
          return gx === xx
        }))) || void 0 === gx ? void 0 : gx[1]) && void 0 !== px ? px : xx
      },
      fx = (xx, px) => {
        var gx;
        const Px = Fx(px);
        return null !== (gx = xx[Px]) && void 0 !== gx ? gx : Zx.h[Px]
      },
      zx = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((xx => {
        let [px, gx] = xx;
        return [
          [px, gx],
          [gx, px]
        ]
      }))),
      kx = (xx, px) => null !== xx && void 0 !== xx ? xx : "nintendo" === px,
      sx = xx => kx((0, Px.h)().swapConfirmBack, (0, Px.k)()) && zx.get(xx) || xx,
      ax = xx => fx((0, Px.h)().bindings, sx(xx)),
      wx = xx => Zx.h[Fx(sx(xx))],
      Nx = Object.keys(Zx.h),
      lx = xx => "gameplay" === (0, Zx.p)(xx) ? ["gameplay"] : (0, Zx.l)(xx),
      Ix = (xx, px) => {
        const gx = lx(px);
        return lx(xx).some((xx => gx.includes(xx)))
      },
      cx = (xx, px, gx) => {
        const Px = fx(xx, px),
          bx = new Set((0, Zx.q)(px)),
          zx = [...bx];
        for (let Zx = zx.pop(); Zx; Zx = zx.pop())
          for (const px of Nx) {
            const Ux = fx(xx, px);
            bx.has(px) || Ux !== gx && Ux !== Px || !Ix(Zx, px) || (bx.add(px), zx.push(px))
          }
        const kx = {
          ...xx
        };
        for (const sx of bx) {
          const px = fx(xx, sx) === Px ? gx : Px,
            bx = (0, Zx.l)(sx).some((xx => Zx.k.has(xx)));
          if ((0, Ux.G)(px) && bx) return null;
          kx[Fx(sx)] = px
        }
        for (const Ux of Object.keys(kx)) kx[Ux] === Zx.h[Ux] && delete kx[Ux];
        return kx
      },
      vx = (xx, px) => null !== cx((0, Px.h)().bindings, sx(xx), px),
      dx = (xx, px) => {
        if (ax(xx) === px) return !0;
        const gx = cx((0, Px.h)().bindings, sx(xx), px);
        return !!gx && ((0, Px.m)({
          bindings: gx
        }), !0)
      },
      Yx = (xx, px) => {
        const gx = (0, Zx.q)(px);
        return Nx.filter((px => Fx(px) === px && !gx.includes(px) && fx(xx, sx(px)) !== ax(px)))
      },
      qx = ["southpaw", "triggersSwapped"],
      hx = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      nx = xx => Object.keys(hx[xx]),
      ox = (xx, px) => "southpaw" === xx ? px.swapSticks : nx(xx).every((gx => fx(px.bindings, gx) === hx[xx][gx])),
      Lx = (xx, px) => {
        const gx = (0, Px.h)();
        let Ux = gx.bindings;
        for (const Px of nx(xx)) {
          const gx = px ? hx[xx][Px] : Zx.h[Px];
          if (Ux = cx(Ux, Px, gx), !Ux) return !1
        }
        return (0, Px.m)({
          swapSticks: "southpaw" === xx ? px : gx.swapSticks,
          bindings: Ux
        }), !0
      },
      Tx = () => {
        (0, Px.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Cx = () => (0, Px.h)().swapSticks ? "RightStick" : "LeftStick",
      Hx = () => (0, Px.h)().swapSticks ? "LeftStick" : "RightStick",
      Bx = xx => (0, Px.h)().swapSticks && (0, Ux.G)(xx),
      ex = xx => Bx(xx) ? Cx() : Hx(),
      Xx = xx => {
        if (Zx.z.has(xx)) return Cx();
        const px = Zx.w[xx];
        return px && ("leaderboard" !== px || (0, bx.h)(xx, (0, bx.d)())) ? ax(px) : null
      }
  },
  10469: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      ControllerCategory: () => qF,
      ControllerGlyph: () => oP,
      ControllerRoot: () => Yb,
      PadLobbyShortcuts: () => Wb,
      PadSneakChip: () => Cb,
      PadTooltip: () => Bb,
      attachPressToContinue: () => ib,
      getBoundButton: () => kx.j,
      getControllerSettings: () => ax.h,
      getGlyphForNoaAction: () => kx.l,
      getInventoryCursorState: () => nF,
      getMenuShortcutButton: () => ug,
      getPadGlyphIconName: () => ob,
      getPadGlyphIconUrl: () => Lb,
      getPadRepeatTiming: () => lx.d,
      handOverPadFocus: () => LF,
      hasActivePad: () => hF,
      isPadSteppingSlots: () => oF
    });
    const Zx = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Px = gx(1429),
      Ux = gx(1727),
      bx = gx(10477),
      Fx = gx(92),
      fx = gx(24),
      zx = gx(32),
      kx = gx(10494),
      sx = gx(10531),
      ax = gx(10506),
      wx = gx(10534),
      Nx = gx(10485),
      lx = gx(10996),
      Ix = gx(11004),
      cx = gx(2064);
    const vx = (xx, px, gx) => Math.max(px, Math.min(gx, xx)),
      dx = xx => Math.min(xx.width, xx.height) / 720,
      Yx = xx => Math.max(.15, xx);
    class qx {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(xx, px) {
        const gx = Math.hypot(xx.x, xx.y) >= (xx => Math.max(.3, xx))(px);
        return this.locked ? (this.locked = gx, !1) : gx
      }
    }
    const hx = (xx, px) => {
        const gx = vx(px.dtMs, 0, 100),
          Zx = gx / 1e3,
          Px = dx(px.viewport) * (px.cursorSpeedPercent / 100),
          Ux = (0, Nx.m)(px.stick, Yx(px.moveDeadzone)),
          bx = Math.hypot(Ux.x, Ux.y),
          Fx = ((xx, px, gx) => {
            if (px < .3) return 0;
            const Zx = gx / 350;
            return px >= .85 ? Math.min(1, xx + Zx) : Math.max(0, xx - Zx)
          })(xx.speedRamp, bx, gx);
        let fx = xx.x,
          zx = xx.y;
        if (bx > 0) {
          const xx = .45 + .55 * Fx,
            gx = px.context.overInteractive ? .45 : 1,
            kx = 1400 * (xx => {
              const px = vx(xx, 0, 1);
              return .3 * px + .7 * px * px
            })(bx) * Px * xx * gx;
          fx += Ux.x / bx * kx * Zx, zx += Ux.y / bx * kx * Zx
        }
        const kx = Math.hypot(px.dpad.x, px.dpad.y);
        if (kx > 0) {
          const xx = 500 * Px;
          fx += px.dpad.x / kx * xx * Zx, zx += px.dpad.y / kx * xx * Zx
        }
        const sx = px.context.magnetTarget;
        if (sx && bx < .3 && 0 === kx) {
          const xx = ((xx, px, gx, Zx, Px) => {
            const Ux = px.x - xx.x,
              bx = px.y - xx.y,
              Fx = Math.hypot(Ux, bx);
            if (0 === Fx) return {
              x: 0,
              y: 0
            };
            const fx = Math.min(Fx, Px * (1 - Zx / .3));
            let zx = Ux / Fx * fx,
              kx = bx / Fx * fx;
            if (Zx > 0) {
              const xx = gx.x / Zx,
                px = gx.y / Zx,
                Px = zx * xx + kx * px;
              Px < 0 && (zx -= Px * xx, kx -= Px * px)
            }
            return {
              x: zx,
              y: kx
            }
          })({
            x: fx,
            y: zx
          }, sx, Ux, bx, 120 * dx(px.viewport) * Zx);
          fx += xx.x, zx += xx.y
        }
        return {
          x: vx(fx, 0, Math.max(0, px.viewport.width - 1)),
          y: vx(zx, 0, Math.max(0, px.viewport.height - 1)),
          speedRamp: Fx
        }
      },
      nx = xx => {
        const px = (0, Nx.m)(xx, .2);
        return 0 !== px.x || 0 !== px.y
      },
      ox = (xx, px) => {
        const gx = (0, Nx.m)(xx, .2),
          Zx = Math.hypot(gx.x, gx.y);
        if (0 === Zx) return {
          x: 0,
          y: 0
        };
        const Px = Zx * Zx * 1600,
          Ux = vx(px, 0, 100) / 1e3;
        return {
          x: gx.x / Zx * Px * Ux,
          y: gx.y / Zx * Px * Ux
        }
      },
      Lx = (xx, px) => "y" === px ? xx.scrollHeight > xx.clientHeight + 1 : xx.scrollWidth > xx.clientWidth + 1,
      Tx = (xx, px) => {
        if (!Lx(xx, px)) return !1;
        const gx = getComputedStyle(xx),
          Zx = "y" === px ? gx.overflowY : gx.overflowX;
        return "auto" === Zx || "scroll" === Zx
      },
      Cx = (xx, px, gx) => {
        for (let Ux = xx instanceof HTMLElement ? xx : null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.parentElement) && void 0 !== Zx ? Zx : null; Ux; Ux = Ux.parentElement) {
          var Zx;
          if (Tx(Ux, px)) return Ux;
          if (Ux === gx) return null
        }
        if (gx) return null;
        const Px = document.scrollingElement;
        return Px instanceof HTMLElement && Lx(Px, px) ? Px : null
      },
      Hx = new WeakMap,
      Bx = (xx, px) => {
        const gx = performance.now(),
          Zx = Hx.get(xx);
        if (Zx && Zx.axis === px && gx - Zx.atMs < 500 && (!Zx.container || Zx.container.isConnected)) return Zx.container;
        const Px = ex(xx, px);
        return Hx.set(xx, {
          axis: px,
          atMs: gx,
          container: Px
        }), Px
      },
      ex = (xx, px) => {
        let gx = Tx(xx, px) ? xx : null,
          Zx = gx ? gx.clientWidth * gx.clientHeight : 0;
        for (const Px of xx.querySelectorAll("*")) {
          const xx = Px.clientWidth * Px.clientHeight;
          xx > Zx && Tx(Px, px) && (gx = Px, Zx = xx)
        }
        return gx
      },
      Xx = (xx, px, gx) => "y" === px ? gx < 0 ? xx.scrollTop > 0 : xx.scrollTop + xx.clientHeight < xx.scrollHeight - 1 : gx < 0 ? xx.scrollLeft > 0 : xx.scrollLeft + xx.clientWidth < xx.scrollWidth - 1,
      yx = (xx, px, gx) => {
        "y" === px ? xx.scrollBy({
          top: gx,
          behavior: "instant"
        }) : xx.scrollBy({
          left: gx,
          behavior: "instant"
        })
      },
      Dx = xx => {
        if (!xx || xx === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const px = xx.getBoundingClientRect(),
          gx = Math.max(0, px.left),
          Zx = Math.max(0, px.top);
        return new DOMRect(gx, Zx, Math.min(window.innerWidth, px.right) - gx, Math.min(window.innerHeight, px.bottom) - Zx)
      },
      Jx = (xx, px) => xx.left < px.right && px.left < xx.right && xx.top < px.bottom && px.top < xx.bottom;
    var Qx = gx(74),
      Kx = gx(1352),
      Wx = gx.n(Kx),
      tx = gx(1526);
    let Ox = 0,
      Vx = !1;
    class Mx {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(xx) {
        this.element = xx, this.shownKey = "", this.gap = null
      }
      show(xx) {
        const px = this.element;
        if (!px) return;
        const gx = xx ? this.keepOnScreen(px, xx) : null,
          Zx = gx ? `${gx.left},${gx.top},${gx.width},${gx.height}` : "";
        if (Zx === this.shownKey) return;
        const Px = "" === this.shownKey;
        this.shownKey = Zx, px.classList.toggle("Visible", null !== gx), gx && (px.classList.toggle("Snap", Px), px.style.width = `${gx.width}px`, px.style.height = `${gx.height}px`, px.style.transform = `translate(${gx.left}px, ${gx.top}px)`, Px && (px.offsetWidth, px.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(xx, px) {
        var gx;
        const Zx = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Vx){Vx=!0;const xx=document.createElement("div");xx.setAttribute("aria-hidden","true"),xx.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(xx),new ResizeObserver((()=>{Ox++})).observe(xx)}return String(Ox)})()}`;
        (null === (gx = this.gap) || void 0 === gx ? void 0 : gx.key) !== Zx && (this.gap = {
          px: parseFloat(getComputedStyle(xx).paddingLeft) || 0,
          key: Zx
        });
        const Px = this.gap.px + 2,
          Ux = Math.max(px.left, Px),
          bx = Math.max(px.top, Px),
          Fx = Math.min(px.left + px.width, window.innerWidth - Px),
          fx = Math.min(px.top + px.height, window.innerHeight - Px);
        return Fx <= Ux || fx <= bx ? px : {
          left: Ux,
          top: bx,
          width: Fx - Ux,
          height: fx - bx
        }
      }
    }
    const Gx = xx => {
      let {
        placer: px,
        className: gx
      } = xx;
      const Zx = (0, Qx.useCallback)((xx => {
        px.setElement(xx)
      }), [px]);
      return (0, tx.jsx)("div", {
        ref: Zx,
        className: Wx()("PadReticle", gx),
        "aria-hidden": !0
      })
    };
    var Sx = gx(11007);
    const ux = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const ix = new class {
      constructor() {
        this.state = ux, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(xx) {
        if (px = this.state, gx = xx, (px.visible || gx.visible) && (px.visible !== gx.visible || px.x !== gx.x || px.y !== gx.y || px.pressed !== gx.pressed)) {
          var px, gx;
          this.state = xx;
          for (const px of this.listeners) px(xx)
        }
      }
      hide() {
        this.set(ux)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    };
    var rx = gx(11013);
    const mx = (xx, px) => {
        let {
          kind: gx,
          holding: Zx,
          hasPress: Px,
          hasBack: Ux,
          slotHasItem: bx
        } = px;
        switch (xx) {
          case "primary":
            return "slot" === gx ? "slotPrimary" : "recipe" === gx || "button" === gx ? Px ? "pressPrimary" : "click" : "textField" === gx ? "openKeyboard" : null;
          case "secondary":
            return "slot" === gx ? "slotSecondary" : "button" !== gx && "recipe" !== gx || !Px ? null : "pressSecondary";
          case "quickMove":
            return "slot" === gx && bx ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === gx && bx && !Zx ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Zx ? "cancel" : Ux ? "pressBack" : "close"
        }
      },
      Ex = xx => {
        const px = [];
        if (xx.hotbarPicking) return px.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), px.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), px;
        if (xx.holding) "slot" === xx.kind ? (px.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), px.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === xx.kind && px.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), px.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), px.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), xx.openButtonCloses && px.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var gx;
          "slot" === xx.kind && xx.slotHasItem ? (px.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), px.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), px.push({
            actions: ["inventoryQuickMove"],
            labelKey: xx.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), px.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), px.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== xx.kind && "recipe" !== xx.kind || !xx.pressHints ? "button" === xx.kind || "recipe" === xx.kind ? px.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === xx.kind && px.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (xx.pressHints.primary && px.push({
            actions: ["inventoryPrimary"],
            labelKey: xx.pressHints.primary
          }), xx.pressHints.secondary && px.push({
            actions: ["inventorySecondary"],
            labelKey: xx.pressHints.secondary
          }));
          const Zx = null === (gx = xx.pressHints) || void 0 === gx ? void 0 : gx.back;
          Zx && px.push({
            actions: ["inventoryClose"],
            labelKey: Zx
          });
          const Px = [];
          xx.openButtonCloses && Px.push("inventory"), Zx || Px.push("inventoryClose"), Px.length > 0 && px.push({
            actions: Px,
            labelKey: "inventoryClose"
          })
        }
        return px.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), xx.hasCategories ? px.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : xx.hasList && px.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), px
      };
    var jx = gx(11016),
      Rx = gx(2810);
    class Ax {
      constructor(xx) {
        this.probes = xx, this.byContainer = new Map, this.byParent = new Map
      }
      find(xx, px) {
        const gx = Cx(xx, "y", px);
        if (!gx) return null;
        let Zx = this.byContainer.get(gx);
        return Zx || (this.probes.push({
          element: gx,
          rect: Zp(gx.getBoundingClientRect())
        }), Zx = {
          container: gx,
          box: Dx(gx),
          group: gp(gx)
        }, this.byContainer.set(gx, Zx)), Zx
      }
      findForParent(xx, px) {
        let gx = this.byParent.get(xx);
        return void 0 === gx && (gx = this.find(xx, px), this.byParent.set(xx, gx)), gx
      }
    }
    const xp = new WeakMap;
    let pp = 0;
    const gp = xx => {
        let px = xp.get(xx);
        return px || (px = "el:" + pp++, xp.set(xx, px)), px
      },
      Zp = xx => ({
        left: xx.left,
        top: xx.top,
        width: xx.width,
        height: xx.height
      }),
      Pp = xx => xx.width > 0 && xx.height > 0,
      Up = (xx, px) => Pp(xx) && xx.left + xx.width > 0 && xx.top + xx.height > 0 && xx.left < px.width && xx.top < px.height,
      bp = (xx, px, gx) => {
        const Zx = xx.top + xx.height / 2;
        return Up(xx, px) && (!gx || Zx >= gx.top && Zx <= gx.bottom)
      },
      Fp = xx => ({
        x: xx.left + xx.width / 2,
        y: xx.top + xx.height / 2
      }),
      fp = (xx, px, gx) => xx < 0 ? gx >= 0 ? 0 : px - 1 : ((xx + gx) % px + px) % px,
      zp = xx => "Left" === xx || "Right" === xx,
      kp = (xx, px, gx) => {
        const Zx = zp(gx),
          Px = Zx ? xx.top : xx.left,
          Ux = Zx ? xx.height : xx.width,
          bx = Zx ? px.top : px.left,
          Fx = Zx ? px.height : px.width,
          fx = Math.max(0, Math.max(bx - (Px + Ux), Px - (bx + Fx)));
        return Ux > 1.5 * Fx ? {
          gap: fx,
          offset: Math.max(0, bx - Px) + .1 * Math.max(0, Px - bx)
        } : {
          gap: fx,
          offset: Math.abs(bx + Fx / 2 - (Px + Ux / 2))
        }
      },
      sp = (xx, px, gx) => {
        const Zx = ((xx, px, gx) => {
          const Zx = Fp(xx),
            Px = Fp(px),
            Ux = zp(gx) ? Math.min(xx.width, px.width) / 4 : Math.min(xx.height, px.height) / 4;
          switch (gx) {
            case "Right":
              return Px.x - Zx.x >= Ux ? Math.max(0, px.left - (xx.left + xx.width)) : null;
            case "Left":
              return Zx.x - Px.x >= Ux ? Math.max(0, xx.left - (px.left + px.width)) : null;
            case "Down":
              return Px.y - Zx.y >= Ux ? Math.max(0, px.top - (xx.top + xx.height)) : null;
            case "Up":
              return Zx.y - Px.y >= Ux ? Math.max(0, xx.top - (px.top + px.height)) : null
          }
        })(xx, px, gx);
        if (null === Zx) return null;
        const Px = kp(xx, px, gx);
        return Zx + 3 * Px.gap + .5 * Px.offset
      },
      ap = (xx, px) => px.visible || null !== px.scrollGroup && px.scrollGroup === xx.scrollGroup,
      wp = (xx, px, gx, Zx) => {
        let Px = null,
          Ux = 1 / 0;
        for (const bx of px) {
          if (bx.key === xx.key || !ap(xx, bx) || !Zx(bx)) continue;
          const px = sp(xx.rect, bx.rect, gx);
          null !== px && px < Ux && (Px = bx, Ux = px)
        }
        return Px
      },
      Np = (xx, px, gx) => {
        const Zx = wp(xx, px, gx, (() => !0));
        if (!Zx || zp(gx) || null === xx.scrollGroup || Zx.scrollGroup === xx.scrollGroup) return Zx;
        const Px = wp(xx, px, gx, (px => 0 === kp(xx.rect, px.rect, gx).gap));
        return null !== Px && void 0 !== Px ? Px : Zx
      },
      lp = (xx, px, gx) => {
        let Zx = null,
          Px = 1 / 0;
        for (const Ux of px) {
          if (!Ux.visible || gx && !gx(Ux)) continue;
          const px = Fp(Ux.rect),
            bx = Math.hypot(px.x - xx.x, px.y - xx.y);
          bx < Px && (Zx = Ux, Px = bx)
        }
        return Zx
      },
      Ip = xx => {
        const {
          rect: px,
          clip: gx
        } = xx;
        if (!gx) return px;
        const Zx = Math.max(px.left, gx.left),
          Px = Math.max(px.top, gx.top);
        return {
          left: Zx,
          top: Px,
          width: Math.min(px.left + px.width, gx.left + gx.width) - Zx,
          height: Math.min(px.top + px.height, gx.top + gx.height) - Px
        }
      },
      cp = (xx, px) => px.x >= xx.left && px.x < xx.left + xx.width && px.y >= xx.top && px.y < xx.top + xx.height,
      vp = (xx, px) => {
        let gx = null,
          Zx = 1 / 0;
        for (const Px of px) {
          const px = Ip(Px);
          (Px.visible || Px.clip) && cp(px, xx) && (px.width * px.height < Zx && (gx = Px, Zx = px.width * px.height))
        }
        return gx
      },
      dp = xx => {
        let px = null;
        for (const gx of xx) {
          if (!gx.visible) continue;
          if (!px) {
            px = gx;
            continue
          }
          const xx = Math.min(px.rect.height, gx.rect.height) / 2,
            Zx = gx.rect.top - px.rect.top;
          (Zx < -xx || Math.abs(Zx) <= xx && gx.rect.left < px.rect.left) && (px = gx)
        }
        return px
      },
      Yp = (xx, px, gx, Zx, Px) => {
        const Ux = Px % px,
          bx = Math.floor(Px / px);
        return {
          left: xx.left + Ux * gx,
          top: xx.top + bx * Zx,
          width: xx.width,
          height: xx.height
        }
      },
      qp = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      hp = ".LazyLoadedItemWrapper",
      np = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      op = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Lp = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Tp = xx => xx.hasAttribute("data-inven-idx") ? "slot" : xx.hasAttribute("data-recipe-key") ? "recipe" : xx.hasAttribute("data-craft-ingredient") || (0, Rx.x)(xx) ? "info" : (0, Sx.M)(xx) ? "textField" : "button",
      Cp = (xx, px) => "slot" === px ? Number(xx.getAttribute("data-inven-idx")) : null,
      Hp = xx => xx.matches(hp) ? xx.querySelector(np) : xx,
      Bp = xx => {
        var px, gx;
        return {
          element: xx,
          recipe: null !== (px = xx && (null === (gx = Hp(xx)) || void 0 === gx ? void 0 : gx.getAttribute("data-recipe-key"))) && void 0 !== px ? px : null
        }
      },
      ep = xx => {
        const px = Hp(xx);
        if (!px) return {
          kind: "pending",
          idx: null
        };
        const gx = Tp(px);
        return {
          kind: gx,
          idx: Cp(px, gx)
        }
      },
      Xp = xx => {
        const px = [];
        for (const [gx, Zx] of op) {
          xx.matches(Zx) && px.push([gx, xx]);
          for (const Px of xx.querySelectorAll(Zx)) px.push([gx, Px])
        }
        return px
      },
      yp = (xx, px) => {
        for (const [gx, Zx] of xx)
          if (Zx.contains(px)) return gx;
        return "other"
      },
      Dp = (xx, px, gx, Zx, Px, Ux, bx, Fx) => {
        var fx;
        const zx = xx.children,
          kx = Zp(zx[0].getBoundingClientRect()),
          sx = [{
            element: zx[0],
            rect: kx
          }];
        if (Ux.push(sx[0]), 0 === kx.width || 0 === kx.height) return;
        let ax = 1;
        for (; ax < zx.length && Math.abs(zx[ax].getBoundingClientRect().top - kx.top) < 1;) ax++;
        const wx = xx => {
            const px = {
              element: zx[xx],
              rect: Zp(zx[xx].getBoundingClientRect())
            };
            return Ux.push(px), sx.push(px), px.rect
          },
          Nx = ax > 1 ? wx(1).left - kx.left : kx.width,
          lx = zx.length > ax ? wx(ax).top - kx.top : kx.height,
          Ix = bx.find(xx, px);
        let cx = null;
        if (Ix) {
          var vx;
          const {
            container: xx,
            box: px
          } = Ix;
          cx = null !== (vx = Fx.get(xx)) && void 0 !== vx ? vx : null, cx || (cx = {
            top: xx.scrollTop,
            left: xx.scrollLeft,
            box: px,
            viewport: Zx,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Fx.set(xx, cx)), cx.probes.push(...sx)
        }
        const dx = Px.length;
        for (let nx = 0; nx < zx.length; nx++) {
          var Yx, qx, hx;
          const xx = zx[nx],
            px = Yp(kx, ax, Nx, lx, nx),
            Ux = xx.firstElementChild ? xx.querySelector(np) : null,
            bx = Ux ? Tp(Ux) : "pending";
          Px.push({
            key: gp(xx),
            rect: px,
            panel: gx,
            scrollGroup: null !== (Yx = null === Ix || void 0 === Ix ? void 0 : Ix.group) && void 0 !== Yx ? Yx : null,
            visible: bp(px, Zx, null === Ix || void 0 === Ix ? void 0 : Ix.box),
            clip: null !== (qx = null === Ix || void 0 === Ix ? void 0 : Ix.box) && void 0 !== qx ? qx : null,
            element: xx,
            kind: bx,
            idx: Ux ? Cp(Ux, bx) : null,
            scrollContainer: null !== (hx = null === Ix || void 0 === Ix ? void 0 : Ix.container) && void 0 !== hx ? hx : null
          })
        }
        null === (fx = cx) || void 0 === fx || fx.targets.push(...Px.slice(dx))
      },
      Jp = xx => xx instanceof Element && null !== xx.closest(hp),
      Qp = xx => null !== xx.scrollContainer && Jp(xx.element);
    class Kp {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(xx, px, gx, Zx) {
        this.latched = {
          source: xx,
          focusKey: px,
          sinceMs: gx,
          hold: {
            id: ++this.presses,
            holdMs: Zx
          }
        }
      }
      update(xx, px, gx) {
        const Zx = this.latched;
        return Zx ? xx && px === Zx.focusKey ? gx - Zx.sinceMs < Zx.hold.holdMs ? null : (this.latched = null, Zx.source) : (this.latched = null, null) : null
      }
      getHold() {
        var xx, px;
        return null !== (xx = null === (px = this.latched) || void 0 === px ? void 0 : px.hold) && void 0 !== xx ? xx : null
      }
      reset() {
        this.latched = null
      }
    }
    var Wp = gx(11022);
    const tp = {
        kind: "none"
      },
      Op = xx => ({
        x: xx.clientX,
        y: xx.clientY
      }),
      Vp = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Mp {
      constructor() {
        this.hovered = tp, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(xx, px, gx, Zx, Px) {
        const Ux = null !== px ? {
            kind: "slot",
            idx: px
          } : gx ? {
            kind: "element",
            element: gx
          } : tp,
          bx = `${Px}|${Math.round(Zx.clientX)},${Math.round(Zx.clientY)}`,
          Fx = (fx = this.hovered, zx = Ux, "slot" === fx.kind && "slot" === zx.kind ? fx.idx === zx.idx : "element" === fx.kind && "element" === zx.kind ? fx.element === zx.element : fx.kind === zx.kind);
        var fx, zx;
        if (Fx && bx === this.signature) return;
        const kx = !Fx || Px !== this.holding || "" === this.signature;
        this.signature = bx, this.holding = Px, this.lastPoint = Zx;
        const sx = this.hovered;
        if (this.hovered = Ux, "slot" === Ux.kind) return this.leaveElement(sx, null, Zx), void(kx ? xx.hover(Ux.idx, Zx) : xx.moveTo(Zx));
        if (Fx) return void("element" === Ux.kind ? (0, Sx.o)(Ux.element, Ux.element, Op(Zx)) : xx.hover(null, Zx));
        xx.hover(null, Zx);
        const ax = "element" === Ux.kind ? Ux.element : null;
        "element" === sx.kind ? (0, Sx.o)(sx.element, ax, Op(Zx)) : ax && (0, Sx.o)(null, ax, Op(Zx))
      }
      invalidate() {
        this.signature = ""
      }
      clear(xx) {
        const px = this.hovered;
        this.hovered = tp, this.signature = "", "none" !== px.kind && (this.leaveElement(px, null, this.lastPoint), xx && "slot" === px.kind && xx.hover(null, this.lastPoint))
      }
      leaveElement(xx, px, gx) {
        "element" === xx.kind && (0, Sx.o)(xx.element, px, Op(gx))
      }
    }
    class Gp {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(xx, px) {
        nx(xx) && (this.lastTiltedMs = px)
      }
      allowsClick(xx) {
        return xx - this.lastTiltedMs > 150
      }
    }
    class Sp {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(xx) {
        return 0 !== (0, Nx.m)(xx, .2).y
      }
      step(xx, px, gx) {
        xx !== this.container && (this.container = xx, this.remainder = 0);
        const Zx = ox(px, gx).y;
        if (0 === Zx) return this.remainder = 0, !1;
        const Px = this.remainder + Zx,
          Ux = Math.trunc(Px);
        if (this.remainder = Px - Ux, 0 === Ux) return !1;
        const bx = xx.scrollTop;
        return xx.scrollTop = bx + Ux, xx.scrollTop !== bx
      }
      current() {
        var xx;
        return null !== (xx = this.container) && void 0 !== xx && xx.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var ip = gx(11031);
    const rp = "[data-pad-inventory-default]",
      mp = ".HotBarGameItemsContainer .InvenItem.Selected",
      Ep = {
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
      jp = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Rp = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Ap = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      xg = [...Rp, ...Ap],
      pg = () => {
        return xx = (0, kx.j)("inventory"), !xg.map(kx.j).includes(xx) && !(0, Nx.G)(xx);
        var xx
      },
      gg = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Zg = (xx, px) => {
        const gx = !(null === px || void 0 === px || !px.isHolding());
        return function(xx, px) {
          const gx = xx.find((xx => xx.visible && px(xx)));
          if (gx) return gx;
          for (var Zx = arguments.length, Px = new Array(Zx > 2 ? Zx - 2 : 0), Ux = 2; Ux < Zx; Ux++) Px[Ux - 2] = arguments[Ux];
          for (const bx of Px) {
            const px = dp(xx.filter(bx));
            if (px) return px
          }
          return dp(xx)
        }(xx, (xx => {
          const {
            element: px
          } = xx;
          return px.matches(rp) || null !== px.querySelector(rp) || px.matches(mp)
        }), (xx => "slot" === xx.kind ? gx || null !== xx.idx && !(null === px || void 0 === px || !px.hasItemAt(xx.idx)) : "recipe" === xx.kind || "pending" === xx.kind), (xx => "slot" === xx.kind || "button" === xx.kind))
      };
    class Pg {
      constructor() {
        this.set = null, this.observer = new MutationObserver((xx => {
          xx.some((xx => !Jp(xx.target))) && (this.set = null)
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
              px = [];
            let gx = !1;
            const Zx = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Px = new Map,
              Ux = new Ax(px);
            for (const sx of document.querySelectorAll(qp)) {
              const kx = Xp(sx);
              gx ||= null !== sx.querySelector(".CreativeCategoryTab");
              for (const gx of sx.querySelectorAll(`${hp}:first-child`)) {
                const bx = gx.parentElement;
                Dp(bx, sx, yp(kx, bx), Zx, xx, px, Ux, Px)
              }
              for (const gx of sx.querySelectorAll(np)) {
                var bx, Fx, fx, zx;
                if (gx.closest(hp) || gx.closest("[data-pad-ignore]")) continue;
                const ax = null === (bx = gx.parentElement) || void 0 === bx ? void 0 : bx.closest(np);
                if (ax && sx.contains(ax)) continue;
                const wx = Tp(gx),
                  Nx = Cp(gx, wx);
                if (-1 === Nx) continue;
                const lx = Zp(gx.getBoundingClientRect());
                px.push({
                  element: gx,
                  rect: lx
                });
                const Ix = Ux.findForParent(gx.parentElement, sx),
                  cx = Ix && !Px.has(Ix.container) ? Ix : null;
                (cx ? Pp(lx) : Up(lx, Zx)) && xx.push({
                  key: gp(gx),
                  rect: lx,
                  panel: yp(kx, gx),
                  scrollGroup: null !== (Fx = null === cx || void 0 === cx ? void 0 : cx.group) && void 0 !== Fx ? Fx : null,
                  visible: bp(lx, Zx, null === cx || void 0 === cx ? void 0 : cx.box),
                  clip: null !== (fx = null === cx || void 0 === cx ? void 0 : cx.box) && void 0 !== fx ? fx : null,
                  element: gx,
                  kind: wx,
                  idx: Nx,
                  scrollContainer: null !== (zx = null === cx || void 0 === cx ? void 0 : cx.container) && void 0 !== zx ? zx : null
                })
              }
            }
            for (const [sx, ax] of Px) ax.holdsOthers = px.some((xx => xx.element !== sx && sx.contains(xx.element) && !xx.element.closest(hp)));
            const kx = new Map;
            for (const sx of xx) kx.set(sx.element, sx);
            return {
              targets: xx,
              byElement: kx,
              hasCategories: gx,
              probes: px,
              scrollers: Px
            }
          })(), this.observer.disconnect();
          for (const xx of document.querySelectorAll(qp)) this.observer.observe(xx, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(xx) {
        !this.set || xx instanceof Element && ((xx, px) => {
          const gx = xx.scrollers.get(px);
          if (!gx || gx.holdsOthers || px.scrollLeft !== gx.left) return !1;
          const Zx = px.scrollTop - gx.top;
          if (0 === Zx) return !0;
          gx.top = px.scrollTop;
          for (const Px of gx.probes) Px.rect.top -= Zx;
          for (const Px of gx.targets) Px.rect.top -= Zx, Px.visible = bp(Px.rect, gx.viewport, gx.box);
          return !0
        })(this.set, xx) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((xx => {
          return px = xx.rect, gx = xx.element.getBoundingClientRect(), !(px.left === gx.left && px.top === gx.top && px.width === gx.width && px.height === gx.height);
          var px, gx
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Ug = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Nx.C.map((xx => [xx, (0, lx.b)(Nx.E)]))), this.stickRepeat = new Nx.c((0, lx.b)(Nx.cb)), this.pageUpTimer = (0, lx.b)(Nx._), this.pageDownTimer = (0, lx.b)(Nx._), this.stickGate = new qx, this.pointer = null, this.activePress = null, this.dropLatch = new Kp, this.scroller = new Sp, this.scrollStickClick = new Gp, this.hover = new Mp, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Mx, this.targets = new Pg, this.hasCategories = !1, this.wasShowing = !1, this.state = Wp.b, this.isActive = () => (0, jx.g)(), this.isShowing = () => "inventory" === sx.d.getActiveConsumerName() && (0, wx.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, jx.f)()), (0, jx.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var xx;
            this.reopenSlotIdx = null !== (xx = this.focused ? ep(this.focused).idx : null) && void 0 !== xx ? xx : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, jx.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = xx => {
            (0, Fx.unstable_batchedUpdates)((() => {
              this.frame(xx)
            }))
          }, this.shouldBlockRealPointer = xx => xx.isTrusted && !(0, cx.t)(xx) && this.isShowing(), this.noteRealPointer = xx => {
            xx instanceof MouseEvent && xx.isTrusted && !(0, cx.t)(xx) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = xx.clientX, this.lastRealPointer.y = xx.clientY)
          }, this.wakePressActs = xx => {
            var px;
            return xx === (0, kx.j)("inventoryClose") ? !(null !== (px = (0, jx.f)()) && void 0 !== px && px.isHolding()) : !(xx !== (0, kx.j)("inventory") || !pg()) || ((0, Nx.G)(xx) ? this.isNavButton(xx) : Ap.some((px => (0, kx.j)(px) === xx)))
          }
        }
        frame(xx) {
          var px, gx, Zx, Px, Ux;
          const bx = (0, jx.f)();
          if (!(0, wx.k)()) return void(this.wasShowing && (this.endInteraction(bx), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), xx.wokeDevice && this.focusWakePointer(!(null === bx || void 0 === bx || !bx.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, ax.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const Fx = performance.now();
          this.handleNavigation(xx, Fx), this.handlePanels(xx), this.handlePaging(xx, Fx), this.handleScroll(xx), this.handleButtons(xx, Fx, bx), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const fx = this.ensureFocus(),
            zx = this.focusContext(bx);
          this.ring.show(fx);
          const sx = "slot" === zx.kind ? zx.idx : null,
            Nx = null !== (px = null === (gx = zx.actionElement) || void 0 === gx ? void 0 : gx.querySelector(".DoCraftItem")) && void 0 !== px ? px : zx.actionElement;
          this.pointer ? (this.hover.sync(bx, sx, Nx, ((xx, px) => {
            const gx = px ? Vp() : 0;
            return {
              clientX: xx.x - gx,
              clientY: xx.y - gx
            }
          })(this.pointer, zx.holding), zx.holding), ix.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: xx.isHeld((0, kx.j)("inventoryPrimary"))
          })) : fx && this.focused && this.hover.sync(bx, sx, Nx, ((xx, px) => {
            if (!px) return {
              clientX: xx.left + xx.width - 10,
              clientY: xx.top + xx.height / 2 - 10
            };
            const gx = Vp();
            return {
              clientX: xx.left + xx.width / 2 - gx,
              clientY: xx.top + xx.height / 2 - gx
            }
          })(fx, zx.holding), zx.holding), this.publishState({
            showing: !0,
            kind: zx.kind,
            holding: zx.holding,
            slotHasItem: zx.slotHasItem,
            pressHints: null !== (Zx = null === (Px = zx.press) || void 0 === Px ? void 0 : Px.hints) && void 0 !== Zx ? Zx : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Qp(this.focusTarget),
            openButtonCloses: pg(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === zx.kind && !(null === (Ux = zx.actionElement) || void 0 === Ux || !Ux.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(xx) {
          var px;
          const gx = (0, wx.d)();
          if (!gx) return;
          this.targets.revalidate();
          const Zx = this.getTargets().targets;
          this.setFocus(null !== (px = vp(gx, Zx)) && void 0 !== px ? px : xx ? lp(gx, Zx, (xx => {
            let {
              rect: px
            } = xx;
            const Zx = Math.max(px.left - gx.x, 0, gx.x - (px.left + px.width)),
              Px = Math.max(px.top - gx.y, 0, gx.y - (px.top + px.height));
            return Math.hypot(Zx, Px) <= Math.min(px.width, px.height) / 2
          })) : null, !1), "cursor" === (0, ax.h)().inventoryNavigation && (this.pointer = {
            x: gx.x,
            y: gx.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const xx = this.lastRealPointer;
          if (!xx || "keyboardMouse" !== fx.e.get("activeInputDevice")) return;
          const px = document.elementFromPoint(xx.x, xx.y);
          px && (0, Sx.o)(null, px, xx)
        }
        endInteraction(xx) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const px of this.dpadTimers.values()) px.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(xx), this.ring.hide(), this.releasePointer(), this.publishState(Wp.b)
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
          if (null === xx || void 0 === xx || !xx.isConnected || !xx.closest(qp)) return null;
          const px = xx.getBoundingClientRect();
          return px.width > 0 && px.height > 0 ? {
            left: px.left,
            top: px.top,
            width: px.width,
            height: px.height
          } : null
        }
        ensureFocus() {
          const xx = this.readFocusRect();
          if (xx || this.pointer) return xx;
          const {
            targets: px,
            byElement: gx
          } = this.getTargets();
          let Zx = null,
            Px = !1;
          if (this.lastRect) Zx = lp(Fp(this.lastRect), px);
          else {
            var Ux, bx;
            const xx = ((xx, px) => {
                const gx = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return gx ? Zg(xx.filter((xx => gx.contains(xx.element))), px) : null
              })(px, (0, jx.f)()),
              Fx = px.find((xx => null !== xx.idx && xx.idx === this.reopenSlotIdx)),
              fx = document.querySelector(mp);
            Px = null !== xx || void 0 !== Fx, Zx = null !== (Ux = null !== (bx = null !== xx && void 0 !== xx ? xx : Fx) && void 0 !== bx ? bx : fx && gx.get(fx)) && void 0 !== Ux ? Ux : dp(px)
          }
          return this.setFocus(Zx, Px), this.lastRect
        }
        setFocus(xx) {
          let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          xx && (this.focused = xx.element, this.focusTarget = xx, this.panelMemory.set(xx.panel, xx.element), px && xx.scrollContainer && ((xx, px) => {
            const gx = xx.getBoundingClientRect(),
              Zx = Dx(px),
              Px = px.scrollTop;
            return gx.top < Zx.top ? px.scrollTop -= Zx.top - gx.top : gx.bottom > Zx.bottom && (px.scrollTop += gx.bottom - Zx.bottom), px.scrollTop !== Px
          })(xx.element, xx.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, ax.h)().inventoryNavigation) {
              if (this.lastRect) {
                const xx = Fp(this.lastRect);
                this.pointer = {
                  x: xx.x,
                  y: xx.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const xx = this.lastRect ? Fp(this.lastRect) : {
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
          this.pointer = null, ix.hide()
        }
        hoverAtPointer() {
          var xx;
          const px = vp(this.pointer, this.getTargets().targets);
          this.focusTarget = px, (null === px || void 0 === px ? void 0 : px.element) !== this.focused && (this.focused = null !== (xx = null === px || void 0 === px ? void 0 : px.element) && void 0 !== xx ? xx : null, px && (this.panelMemory.set(px.panel, px.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(xx, px) {
          const gx = this.focusTarget,
            Zx = gx && (0, ax.h)().cursorMagnetism ? Fp(Ip(gx)) : null;
          this.pointer = hx(this.pointer, {
            stick: xx.leftStick,
            moveDeadzone: (0, ax.h)().moveDeadzone,
            dpad: px,
            dtMs: xx.dtMs,
            cursorSpeedPercent: (0, ax.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Zx
            }
          })
        }
        move(xx) {
          this.targets.revalidate();
          const px = this.currentTarget();
          px && this.setFocus(Np(px, this.getTargets().targets, xx))
        }
        step(xx) {
          const px = this.pointer;
          if (px && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((xx, px, gx) => {
            var Zx;
            const Px = {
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
            return null !== (Zx = Np(Px, px, gx)) && void 0 !== Zx ? Zx : lp(xx, px)
          })(px, this.getTargets().targets, xx));
          this.move(xx)
        }
        isNavButton(xx) {
          return !Rp.some((px => (0, kx.j)(px) === xx)) && !(xx === (0, kx.j)("inventory") && pg())
        }
        handleNavigation(xx, px) {
          const gx = (0, ax.h)().inventoryNavigation,
            Zx = {
              x: 0,
              y: 0
            };
          let Px = null;
          for (const fx of Nx.C) {
            const Ux = this.isNavButton(fx) && xx.isHeld(fx);
            Ux && (Zx.x += Ep[fx].x, Zx.y += Ep[fx].y), this.dpadTimers.get(fx).update(Ux, px) && "cursor" !== gx && (Px ??= fx)
          }
          const Ux = this.stickGate.update(xx.leftStick, (0, ax.h)().moveDeadzone);
          if (Px && (this.step(Px), this.stickGate.lock()), "slot" !== gx) {
            const px = ((xx, px, gx, Zx) => "hybrid" !== xx ? "cursor" === xx : !Zx && (px || gx))(gx, null !== this.pointer, Ux, null !== Px);
            return px && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(xx, "cursor" === gx ? Zx : {
              x: 0,
              y: 0
            }))
          }
          const bx = (0, Nx.m)(xx.leftStick, (0, ax.h)().moveDeadzone),
            Fx = this.stickRepeat.update(Ux ? (0, Nx.eb)(bx) : null, px);
          Fx && this.move(Fx)
        }
        applyCategoryPlace() {
          const xx = this.placeAfterCategory;
          if (!xx) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const px = lp(Fp(xx.rect), this.getTargets().targets, (px => px.scrollGroup === xx.scrollGroup));
          this.setFocus(px, !1)
        }
        applyFocusRequest() {
          const xx = (0, jx.s)();
          xx && (this.targets.invalidate(), this.setFocus((0, jx.c)(this.getTargets().targets, xx)))
        }
        handlePanels(xx) {
          var px, gx, Zx;
          const Px = xx.wasPressed((0, kx.j)("inventoryPanelPrevious")),
            Ux = xx.wasPressed((0, kx.j)("inventoryPanelNext"));
          if (!Px && !Ux) return;
          const {
            targets: bx
          } = this.getTargets(), Fx = (fx = ((xx, px) => {
            const gx = [];
            for (const Px of xx) Px.visible && !gx.includes(Px.panel) && gx.push(Px.panel);
            const Zx = xx => {
              const Zx = px.indexOf(xx);
              return -1 === Zx ? px.length + gx.indexOf(xx) : Zx
            };
            return gx.sort(((xx, px) => Zx(xx) - Zx(px)))
          })(bx, Lp), zx = null !== (px = null === (gx = this.focusTarget) || void 0 === gx ? void 0 : gx.panel) && void 0 !== px ? px : null, sx = Ux ? 1 : -1, 0 === fx.length ? null : fx[fp(null === zx ? -1 : fx.indexOf(zx), fx.length, sx)]);
          var fx, zx, sx;
          if (null === Fx) return;
          const ax = this.panelMemory.get(Fx),
            wx = bx.filter((xx => xx.panel === Fx)),
            Nx = null !== (Zx = wx.find((xx => xx.element === ax && xx.visible))) && void 0 !== Zx ? Zx : Zg(wx, (0, jx.f)());
          this.setFocus(Nx)
        }
        handlePaging(xx, px) {
          const gx = (0, kx.j)("menuPageUp"),
            Zx = (0, kx.j)("menuPageDown"),
            Px = this.pageUpTimer.update(xx.isHeld(gx), px),
            Ux = this.pageDownTimer.update(xx.isHeld(Zx), px);
          if (!Px && !Ux) return;
          const bx = Ux ? 1 : -1;
          if (!xx.wasPressed(Ux ? Zx : gx) && this.hasCategories) return;
          if ((xx => {
              const px = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === px.length) return !1;
              const gx = px.findIndex((xx => xx.classList.contains("Selected"))),
                Zx = px[fp(gx, px.length, xx)];
              return (0, Sx.n)(Zx, (0, Sx.z)(Zx)), !0
            })(bx)) {
            var Fx, fx;
            this.targets.invalidate();
            const xx = null !== (Fx = null === (fx = this.focusTarget) || void 0 === fx ? void 0 : fx.scrollGroup) && void 0 !== Fx ? Fx : null,
              px = this.readFocusRect();
            return void(this.placeAfterCategory = null !== xx && px && !this.pointer ? {
              rect: px,
              scrollGroup: xx
            } : null)
          }
          const {
            targets: zx
          } = this.getTargets(), sx = this.currentTarget(), ax = sx && Qp(sx) ? sx : zx.find((xx => Qp(xx) && xx.visible));
          if (!ax) return;
          const wx = ((xx, px, gx, Zx) => {
            if (null === xx.scrollGroup) return null;
            const Px = Fp(xx.rect),
              Ux = Px.x,
              bx = Px.y + ("Down" === gx ? Zx : -Zx);
            let Fx = null,
              fx = 1 / 0;
            for (const zx of px) {
              if (zx.scrollGroup !== xx.scrollGroup || zx.key === xx.key) continue;
              const px = Fp(zx.rect);
              if ("Down" === gx ? px.y <= Px.y : px.y >= Px.y) continue;
              const Zx = Math.hypot(px.x - Ux, px.y - bx);
              Zx < fx && (Fx = zx, fx = Zx)
            }
            return Fx
          })(ax, zx, bx > 0 ? "Down" : "Up", ax.scrollContainer.clientHeight);
          this.setFocus(null !== wx && void 0 !== wx ? wx : ax)
        }
        handleScroll(xx) {
          var px, gx, Zx, Px, Ux, bx;
          if (!this.scroller.isScrolling(xx.rightStick)) return void this.scroller.reset();
          const {
            targets: Fx
          } = this.getTargets(), fx = this.pointer, zx = !fx && this.focusTarget && Qp(this.focusTarget) ? this.focusTarget.scrollContainer : null, kx = fx && (null === (px = Fx.find((xx => xx.clip && cp(xx.clip, fx)))) || void 0 === px ? void 0 : px.scrollContainer), sx = null !== (gx = null !== (Zx = null !== (Px = this.scroller.current()) && void 0 !== Px ? Px : kx) && void 0 !== Zx ? Zx : zx) && void 0 !== gx ? gx : null === (Ux = Fx.find(Qp)) || void 0 === Ux ? void 0 : Ux.scrollContainer;
          if (!sx || !this.scroller.step(sx, xx.rightStick, xx.dtMs)) return;
          this.targets.scrolled(sx);
          const ax = fx || (null === (bx = this.focusTarget) || void 0 === bx ? void 0 : bx.scrollContainer) !== sx ? null : this.readFocusRect();
          if (!ax) return;
          const wx = Dx(sx),
            Nx = Fp(ax);
          if (Nx.y < wx.top || Nx.y > wx.bottom) {
            const xx = this.focusTarget.scrollGroup,
              px = lp(Nx, this.getTargets().targets, (px => px.scrollGroup === xx));
            this.setFocus(px, !1)
          }
        }
        focusContext(xx) {
          const {
            kind: px,
            idx: gx
          } = this.focused ? ep(this.focused) : {
            kind: null,
            idx: null
          }, Zx = this.focused ? Hp(this.focused) : null, Px = Zx ? (0, ip.d)(Zx) : null;
          return {
            kind: px,
            idx: gx,
            actionElement: Zx,
            press: Px,
            hasPress: null !== Px,
            hasBack: !(null === Px || void 0 === Px || !Px.back),
            holding: xx.isHolding(),
            slotHasItem: null !== gx && xx.hasItemAt(gx)
          }
        }
        handleButtons(xx, px, gx) {
          var Zx, Px;
          if (!this.activePress || xx.isHeld(this.activePress.button) && (Zx = this.activePress.target, Px = this.focused, null !== Zx.recipe ? Bp(Px).recipe === Zx.recipe : Px === Zx.element) || this.releasePress(), this.scrollStickClick.update(xx.rightStick, px), !this.handleHotbarPick(xx, gx)) {
            for (const [Zx, Px] of jp) {
              const Ux = (0, kx.j)(Px);
              if (!xx.wasPressed(Ux) || "openButton" === Zx && !pg()) continue;
              if ("RS" === Ux && !this.scrollStickClick.allowsClick(px)) continue;
              const bx = this.focusContext(gx),
                Fx = mx(Zx, bx);
              Fx && this.runIntent(Fx, bx, Ux, gx)
            }
            this.handleDrop(xx, px, gx)
          }
        }
        handleHotbarPick(xx, px) {
          const gx = this.hotbarPick;
          if (!gx) return !1;
          const Zx = xx.wasPressed((0, kx.j)("inventoryPrimary")) || xx.wasPressed((0, kx.j)("inventoryHotbarSwap"));
          if (!Zx && !xx.wasPressed((0, kx.j)("inventoryClose")) && !px.isHolding()) return !(xx.wasPressed((0, kx.j)("inventory")) && pg());
          const Px = this.focusTarget;
          Zx && "hotbar" === (null === Px || void 0 === Px ? void 0 : Px.panel) && null !== Px.idx && Px.idx !== gx.idx && (px.swapWithHotbar(Px.idx, gx.idx), this.afterAction()), this.hotbarPick = null;
          const Ux = gx.element.isConnected ? this.getTargets().byElement.get(gx.element) : void 0;
          return Ux && this.setFocus(Ux), !0
        }
        startHotbarPick(xx) {
          var px;
          const {
            targets: gx,
            byElement: Zx
          } = this.getTargets(), Px = document.querySelector(mp), Ux = null !== (px = Px && Zx.get(Px)) && void 0 !== px ? px : gx.find((xx => "hotbar" === xx.panel));
          Ux && this.focused && (this.hotbarPick = {
            idx: xx,
            element: this.focused
          }, this.setFocus(Ux))
        }
        focusKey() {
          return this.focused ? gp(this.focused) : null
        }
        handleDrop(xx, px, gx) {
          const Zx = (0, kx.j)("inventoryDrop");
          if (xx.wasPressed(Zx)) {
            const xx = (Px = this.focusContext(gx)).holding ? {
              kind: "vk"
            } : "slot" === Px.kind && Px.slotHasItem && null !== Px.idx ? {
              kind: "slot",
              idx: Px.idx
            } : null;
            return void(xx && (this.dropFrom(xx, !1, gx), this.dropLatch.press(xx, this.focusKey(), px, Ix.b[(0, ax.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Px;
          const Ux = this.dropLatch.update(xx.isHeld(Zx), this.focusKey(), px);
          Ux && ((xx, px, gx) => "vk" === xx.kind ? px : !px && gx(xx.idx))(Ux, gx.isHolding(), gx.hasItemAt) && (this.dropFrom(Ux, !0, gx), this.afterAction())
        }
        dropFrom(xx, px, gx) {
          "vk" === xx.kind ? gx.dropHeld(px, this.slotPoint()) : gx.dropSlot(xx.idx, px)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (xx => {
            const px = Fp(xx);
            return {
              clientX: px.x,
              clientY: px.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(xx, px, gx, Zx) {
          const Px = px.idx,
            Ux = px.actionElement;
          switch (Ux && gg.has(xx) && (0, cx.A)(Ux), xx) {
            case "slotPrimary":
              Zx.primary(Px, this.slotPoint());
              break;
            case "slotSecondary":
              Zx.secondary(Px, this.slotPoint());
              break;
            case "slotQuickMove":
              Zx.quickMove(Px, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Px);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(px.press, "pressPrimary" === xx ? "primary" : "secondary", gx);
              break;
            case "click":
              (0, Sx.n)(Ux, (0, Sx.z)(Ux));
              break;
            case "openKeyboard":
              (0, Sx.M)(Ux) && (0, Sx.K)(Ux);
              break;
            case "pressBack":
              px.press.back();
              break;
            case "cancel":
              Zx.cancel();
              break;
            case "close":
              return this.releasePress(), void Zx.close()
          }
          this.afterAction()
        }
        startPress(xx, px, gx) {
          this.releasePress(), xx.press(px) && (this.activePress = {
            handlers: xx,
            button: gx,
            target: Bp(this.focused)
          })
        }
        releasePress() {
          var xx, px, gx;
          null === (xx = this.activePress) || void 0 === xx || null === (px = (gx = xx.handlers).release) || void 0 === px || px.call(gx), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(xx) {
          ((xx, px) => {
            var gx, Zx, Px, Ux, bx, Fx;
            return xx.showing === px.showing && xx.kind === px.kind && xx.holding === px.holding && xx.slotHasItem === px.slotHasItem && (null === (gx = xx.pressHints) || void 0 === gx ? void 0 : gx.primary) === (null === (Zx = px.pressHints) || void 0 === Zx ? void 0 : Zx.primary) && (null === (Px = xx.pressHints) || void 0 === Px ? void 0 : Px.secondary) === (null === (Ux = px.pressHints) || void 0 === Ux ? void 0 : Ux.secondary) && (null === (bx = xx.pressHints) || void 0 === bx ? void 0 : bx.back) === (null === (Fx = px.pressHints) || void 0 === Fx ? void 0 : Fx.back) && xx.hasCategories === px.hasCategories && xx.hasList === px.hasList && xx.openButtonCloses === px.openButtonCloses && xx.steppingSlots === px.steppingSlots && xx.hotbarPicking === px.hotbarPicking && xx.quickMoveToHotbar === px.quickMoveToHotbar && xx.dropStackHold === px.dropStackHold
          })(xx, this.state) || (this.state = xx, zx.m.Ak(Wp.e, xx))
        }
      },
      bg = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Fg = gx(11036),
      fg = gx(475),
      zg = gx(1980),
      kg = gx(10503);
    const sg = "[data-pad-secondary]",
      ag = xx => xx instanceof HTMLElement && (0, Rx.s)(xx) && !(0, Rx.x)(xx),
      wg = xx => {
        const px = xx.querySelector(sg);
        if (px && ag(px)) return px;
        for (const Px of null !== (gx = null === (Zx = xx.parentElement) || void 0 === Zx ? void 0 : Zx.children) && void 0 !== gx ? gx : []) {
          var gx, Zx;
          if (Px !== xx && Px.matches(sg) && ag(Px)) return Px
        }
        return null
      },
      Ng = (xx, px, gx, Zx) => Math.max(0, Math.max(xx, gx) - Math.min(px, Zx)),
      lg = (xx, px, gx, Zx) => Math.max(0, Math.min(px, Zx) - Math.max(xx, gx)),
      Ig = (xx, px, gx) => {
        const Zx = (xx.left + xx.right) / 2,
          Px = (xx.top + xx.bottom) / 2,
          Ux = (px.left + px.right) / 2,
          bx = (px.top + px.bottom) / 2;
        if ("Left" === gx || "Right" === gx) {
          const Fx = "Right" === gx ? 1 : -1;
          return {
            forwardGap: "Right" === gx ? px.left - xx.right : xx.left - px.right,
            centreForward: (Ux - Zx) * Fx,
            sidewaysGap: Ng(xx.top, xx.bottom, px.top, px.bottom),
            sidewaysOverlap: lg(xx.top, xx.bottom, px.top, px.bottom),
            centreSideways: Math.abs(bx - Px),
            startSideways: Math.abs(px.top - xx.top),
            fromSidewaysSize: xx.bottom - xx.top,
            toSidewaysSize: px.bottom - px.top,
            toLength: px.right - px.left
          }
        }
        const Fx = "Down" === gx ? 1 : -1;
        return {
          forwardGap: "Down" === gx ? px.top - xx.bottom : xx.top - px.bottom,
          centreForward: (bx - Px) * Fx,
          sidewaysGap: Ng(xx.left, xx.right, px.left, px.right),
          sidewaysOverlap: lg(xx.left, xx.right, px.left, px.right),
          centreSideways: Math.abs(Ux - Zx),
          startSideways: Math.abs(px.left - xx.left),
          fromSidewaysSize: xx.right - xx.left,
          toSidewaysSize: px.right - px.left,
          toLength: px.bottom - px.top
        }
      },
      cg = xx => xx.centreForward > .5 && xx.forwardGap >= -xx.toLength / 2,
      vg = xx => {
        const px = xx.sidewaysOverlap > 0 ? 0 : 2 * xx.fromSidewaysSize,
          gx = xx.fromSidewaysSize > 1.5 * xx.toSidewaysSize ? xx.startSideways : xx.centreSideways;
        return Math.max(0, xx.forwardGap) + 3 * xx.sidewaysGap + px + .1 * gx
      },
      dg = (xx, px) => lg(xx.top, xx.bottom, px.top, px.bottom) > 0 || px.bottom - px.top > px.right - px.left,
      Yg = (xx, px, gx, Zx, Px, Ux) => {
        const bx = Px ? hg(xx, px, gx, Px) : new Set,
          Fx = og(xx, px, gx, bx);
        return Fx < 0 && bx.size > 0 && Ux ? qg(xx, px, gx, Ux) : Zx && Fx >= 0 ? ng(xx, px, gx, Zx, Fx, bx) : Fx
      },
      qg = (xx, px, gx, Zx) => {
        const Px = new Set,
          Ux = og(xx, px, "Up", Px) >= 0,
          bx = og(xx, px, "Down", Px) >= 0,
          Fx = new Set;
        return px.forEach(((px, gx) => {
          const Px = px.top + px.bottom < xx.top + xx.bottom;
          Zx[gx] && !(Px ? Ux : bx) || Fx.add(gx)
        })), og(xx, px, gx, Fx)
      },
      hg = (xx, px, gx, Zx) => {
        const Px = new Set;
        return "Left" !== gx && "Right" !== gx || px.forEach(((px, gx) => {
          Zx[gx] && lg(xx.top, xx.bottom, px.top, px.bottom) <= 0 && Px.add(gx)
        })), Px
      },
      ng = (xx, px, gx, Zx, Px, Ux) => {
        const bx = Ig(xx, px[Px], gx).forwardGap;
        let Fx = Px,
          fx = Zx[Px],
          zx = 1 / 0;
        return px.forEach(((px, kx) => {
          const sx = Zx[kx];
          if (Ux.has(kx) || sx < fx || sx === fx && Fx === Px) return;
          const ax = Ig(xx, px, gx);
          if (!cg(ax) || ax.forwardGap < 0 || ax.forwardGap >= bx) return;
          const wx = vg(ax);
          (sx > fx || wx < zx) && (Fx = kx, fx = sx, zx = wx)
        })), Fx
      },
      og = (xx, px, gx, Zx) => {
        let Px = -1,
          Ux = 1 / 0;
        if (px.forEach(((px, bx) => {
            const Fx = ((xx, px, gx) => {
              const Zx = Ig(xx, px, gx);
              if (!cg(Zx)) return null;
              const Px = Math.max(0, Zx.forwardGap);
              return Zx.sidewaysOverlap <= 0 && Zx.sidewaysGap > 2 * (Px + 1) ? null : vg(Zx)
            })(xx, px, gx);
            null !== Fx && Fx < Ux && !Zx.has(bx) && (Ux = Fx, Px = bx)
          })), Px < 0) return -1;
        const bx = px[Px],
          Fx = Ig(xx, bx, gx).forwardGap;
        let fx = Fx,
          zx = Px;
        return px.forEach(((px, Ux) => {
          if (Ux === Px || Zx.has(Ux) || !((xx, px, gx) => {
              const Zx = "Left" === gx || "Right" === gx,
                Px = Zx ? lg(xx.top, xx.bottom, px.top, px.bottom) : lg(xx.left, xx.right, px.left, px.right),
                Ux = Zx ? Math.min(xx.bottom - xx.top, px.bottom - px.top) : Math.min(xx.right - xx.left, px.right - px.left);
              return Px > 0 && Px >= Ux / 2
            })(px, bx, gx)) return;
          const kx = Ig(xx, px, gx);
          cg(kx) && kx.forwardGap + kx.toLength <= Fx + 1 && kx.forwardGap < fx && (fx = kx.forwardGap, zx = Ux)
        })), zx
      },
      Lg = (xx, px) => {
        let gx = -1,
          Zx = 1 / 0;
        return px.forEach(((px, Px) => {
          const Ux = Math.max(px.left - xx.x, 0, xx.x - px.right),
            bx = Math.max(px.top - xx.y, 0, xx.y - px.bottom),
            Fx = Math.hypot(Ux, bx);
          Fx < Zx && (Zx = Fx, gx = Px)
        })), gx
      },
      Tg = (xx, px) => {
        const gx = Math.min(xx.bottom - xx.top, px.bottom - px.top) / 2;
        return Math.abs(xx.top - px.top) > gx ? xx.top - px.top : xx.left - px.left
      },
      Cg = xx => {
        let px = -1;
        for (let gx = 0; gx < xx.length; gx++)(px < 0 || Tg(xx[gx], xx[px]) < 0) && (px = gx);
        return px
      };
    var Hg = gx(2078),
      Bg = gx(11043),
      eg = gx(11051);
    const Xg = xx => {
        if ("death" !== xx || "inGame" !== fx.e.get("gameState") || "off" === (0, ax.h)().quickChat || null === (0, Hg.b)()) return !1;
        const px = (0, kx.j)("chat");
        return px !== (0, kx.j)("menuConfirm") && px !== (0, kx.j)("menuBack")
      },
      yg = new Bg.c;
    var Dg = gx(5735),
      Jg = gx(11056),
      Qg = gx(11065);
    const Kg = xx => {
        let px = null;
        for (const gx of xx.querySelectorAll("[data-pad-tabs]"))(0, Rx.s)(gx) && (!px || Number(gx.dataset.padTabs) < Number(px.dataset.padTabs)) && (px = gx);
        return px
      },
      Wg = (xx, px, gx, Zx) => {
        xx.focusWhenFound((() => {
          const Px = xx.pickInitial(px);
          if (Px && !gx.has(Px) && (null === Zx || void 0 === Zx || !Zx.contains(Px))) return Px;
          const Ux = ((xx, px) => {
              const gx = px => xx.getEnabledCandidates(px).filter((xx => !xx.closest("[data-pad-tabs]")));
              for (const Zx of (0, Rx.k)(px)) {
                const xx = gx(Zx);
                if (xx.length > 0) return xx
              }
              return gx(px)
            })(xx, px).filter((xx => !gx.has(xx))),
            bx = Cg(Ux.map((xx => xx.getBoundingClientRect())));
          return bx >= 0 ? Ux[bx] : null
        }), 3e3)
      },
      tg = (xx, px, gx, Zx) => {
        var Px;
        const Ux = ((xx, px) => {
          if (0 === xx.length) return null;
          const gx = xx.findIndex((xx => "true" === xx.dataset.padSelected));
          return gx < 0 ? px > 0 ? xx[0] : xx[xx.length - 1] : xx[(gx + px + xx.length) % xx.length]
        })([...gx.querySelectorAll("[data-pad-tab]")].filter((xx => (0, Rx.s)(xx) && !(0, Rx.x)(xx))), Zx);
        if (!Ux) return;
        const bx = null !== (Px = null === xx || void 0 === xx ? void 0 : xx.getFocused()) && void 0 !== Px ? Px : null,
          Fx = !(null === bx || void 0 === bx || !bx.isConnected) && gx.contains(bx),
          fx = xx && !Fx ? new Set(xx.getEnabledCandidates(px)) : null;
        (0, Sx.c)(Ux), xx && (fx ? Wg(xx, px, fx, gx) : xx.setFocus(Ux, {
          byUser: !0
        }))
      },
      Og = xx => {
        var px;
        const gx = Dx(null !== (px = Cx(xx, "x")) && void 0 !== px ? px : xx),
          Zx = (0, Rx.h)(xx).filter((xx => !(0, Rx.x)(xx))),
          Px = Zx.filter((xx => Jx(xx.getBoundingClientRect(), gx)));
        return (Px.length > 0 ? Px : Zx).sort(((xx, px) => Tg(xx.getBoundingClientRect(), px.getBoundingClientRect())))
      },
      Vg = (xx, px, gx) => {
        const Zx = [...px.querySelectorAll("[data-pad-row]")].filter(Rx.s),
          Px = xx.getFocused(),
          Ux = Px ? Zx.findIndex((xx => xx.contains(Px))) : -1;
        let bx = 0,
          Fx = gx > 0 ? 0 : Zx.length - 1;
        if (Ux >= 0 && Px) bx = Math.max(0, Og(Zx[Ux]).indexOf(Px)), Fx = Ux + gx;
        else if (Px) {
          const xx = Px.getBoundingClientRect(),
            px = Zx.map((px => {
              const Zx = px.getBoundingClientRect();
              return gx > 0 ? Zx.top >= xx.top : Zx.bottom <= xx.bottom
            }));
          Fx = gx > 0 ? px.indexOf(!0) : px.lastIndexOf(!0)
        }
        for (let fx = Fx; fx >= 0 && fx < Zx.length; fx += gx) {
          const px = Og(Zx[fx]);
          if (px.length > 0) return void xx.setFocus(px[Math.min(bx, px.length - 1)], {
            byUser: !0
          })
        }
      },
      Mg = (xx, px, gx) => {
        var Zx, Px;
        const Ux = null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.getFocused()) && void 0 !== Zx ? Zx : null,
          bx = null !== Ux && void 0 !== Ux && Ux.closest("[data-pad-row]") ? "x" : "y",
          Fx = null !== (Px = Ux ? Cx(Ux, bx, px) : null) && void 0 !== Px ? Px : Bx(px, bx);
        if (!Fx) return;
        const fx = Ux ? (0, Sx.z)(Ux) : null;
        if (yx(Fx, bx, gx * ("y" === bx ? Fx.clientHeight : Fx.clientWidth) * .85), !xx || !fx) return;
        const zx = Dx(Fx),
          kx = xx.getEnabledCandidates(px).filter((xx => Fx.contains(xx) && Jx(xx.getBoundingClientRect(), zx))),
          sx = Lg(fx, kx.map((xx => xx.getBoundingClientRect())));
        sx >= 0 && xx.setFocus(kx[sx], {
          scroll: !1,
          byUser: !0
        })
      };
    let Gg = null;
    const Sg = (xx, px) => {
        var gx, Zx;
        const Px = px.querySelector("[data-pad-friends-column]"),
          Ux = xx.getFocused();
        if (!Px || !Ux || !Px.contains(Ux)) return !1;
        const bx = xx.getEnabledCandidates(px).filter((xx => !Px.contains(xx))),
          Fx = Lg((0, Sx.z)(Ux), bx.map((xx => xx.getBoundingClientRect()))),
          fx = null === (gx = Gg) || void 0 === gx ? void 0 : gx.deref();
        return xx.setFocus(null !== fx && void 0 !== fx && fx.isConnected ? fx : null !== (Zx = bx[Fx]) && void 0 !== Zx ? Zx : null, {
          byUser: !0
        }), !0
      },
      ug = xx => {
        const px = (0, kx.j)(xx);
        return (0, Nx.G)(px) || kg.s.some((xx => (0, kx.j)(xx) === px)) ? null : px
      },
      ig = (xx, px) => {
        const gx = ug(px);
        return null !== gx && xx.wasPressed(gx)
      },
      rg = function(xx, px, gx) {
        let Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Px = (xx => {
            var px, gx;
            return null !== (px = null === (gx = Kg(xx)) || void 0 === gx ? void 0 : gx.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== px ? px : null
          })(px),
          Ux = xx && Px ? new Set(xx.getEnabledCandidates(px)) : null;
        (0, Fg.b)(), gx === fg.k.SETTINGS && (0, zg.n)(fx.e.get("openEverythingMenuName")) ? fx.e.set({
          openEverythingMenuName: gx
        }) : (0, zg.N)((0, Qg.b)("padMenuShortcut"), gx, Zx), xx && Ux && Px && Wg(xx, px, Ux, Px.closest("[data-pad-tabs]"))
      },
      mg = xx => null !== xx.closest(".Dropdown-root") || null !== xx.querySelector(".Dropdown-root.is-open"),
      Eg = xx => null !== (0, Jg.b)() && "popup" !== xx.layer.kind && !Kg(xx.root) && !mg(xx.root),
      jg = (0, lx.b)(Nx._),
      Rg = (0, lx.b)(Nx._),
      Ag = (xx, px, gx) => {
        if (((xx, px) => {
            const gx = (0, kx.j)("chat");
            return Xg(px) && xx.isHeld(gx) ? "hold" === yg.update(xx.wasPressed(gx), xx.isHeld(gx), performance.now(), Ix.b[(0, ax.h)().tapHoldTime].wheelMs) && (sx.d.consumeButton(gx), zx.m.Ak(eg.m), !0) : (yg.release(), !1)
          })(px, gx.layer.kind)) return !0;
        const Zx = gx.root;
        for (const [bx, Fx] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (px.wasPressed((0, kx.j)(bx))) {
            const px = mg(Zx) ? null : Kg(Zx);
            if (px) tg(xx, Zx, px, Fx);
            else if (Eg(gx)) {
              var Px;
              const px = xx ? new Set(xx.getEnabledCandidates(Zx)) : null;
              null !== (Px = (0, Jg.b)()) && void 0 !== Px && Px(Fx) && xx && px && Wg(xx, Zx, px, null)
            } else xx && Vg(xx, Zx, Fx);
            return !0
          } for (const [bx, Fx, fx] of [
            ["menuPageUp", -1, jg],
            ["menuPageDown", 1, Rg]
          ]) {
          const gx = (0, kx.j)(bx);
          if (px.wasPressed(gx) && fx.reset(), fx.update(px.isHeld(gx), performance.now())) return Mg(xx, Zx, Fx), !0
        }
        const Ux = "popup" === gx.layer.kind;
        return ig(px, "pause") ? (Ux || (0, zg.u)() && "menu" !== gx.layer.kind || rg(xx, Zx, (0, zg.u)() ? fg.k.SETTINGS : (0, Dg.b)()), !0) : !!ig(px, "leaderboard") && ("home" === gx.layer.kind ? (xx => {
          const px = [...xx.querySelectorAll("[data-pad-notifications]")].find(Rx.s);
          px && (0, Sx.c)(px)
        })(Zx) : Ux || rg(xx, Zx, fg.k.LOBBY_LEADERBOARD, "inGame" === fx.e.get("gameState")), !0)
      },
      xZ = (xx, px, gx) => {
        if (Ag(xx, px, gx)) return !0;
        const Zx = "home" === gx.layer.kind;
        if (px.wasPressed((0, kx.j)("menuSecondary"))) {
          const px = xx.getFocused(),
            Px = px ? wg(px) : null;
          if (Px) return (0, Sx.c)(Px), !0;
          if (Zx) {
            const px = gx.root.querySelector("[data-pad-search] input");
            return px && (0, Rx.w)(px, gx.root) ? (xx.setFocus(px, {
              byUser: !0
            }), (0, Sx.c)(px)) : fx.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Zx || !ig(px, "inventory")) && (((xx, px) => {
          var gx, Zx;
          const Px = px.querySelector("[data-pad-friends-column]");
          if (!Px || !(0, Rx.s)(Px)) return void(0, zg.N)((0, Qg.b)("padMenuShortcut"), fg.k.SOCIAL);
          if (Sg(xx, px)) return;
          const Ux = null !== (gx = null === (Zx = Px.querySelector("[data-pad-friends-start]")) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : -1 / 0,
            bx = xx.getEnabledCandidates(Px),
            Fx = bx.filter((xx => xx.getBoundingClientRect().top >= Ux)),
            fx = Fx.length > 0 ? Fx : bx,
            zx = Cg(fx.map((xx => xx.getBoundingClientRect())));
          xx.setFocus(zx >= 0 ? fx[zx] : null, {
            byUser: !0
          })
        })(xx, gx.root), !0)
      },
      pZ = xx => {
        var px, gx, Zx;
        const Px = (0, Sx.C)(xx);
        if (null !== Px) return Px;
        const Ux = (null !== (px = null !== (gx = null !== (Zx = xx.getAttribute("aria-label")) && void 0 !== Zx ? Zx : xx.getAttribute("title")) && void 0 !== gx ? gx : xx.textContent) && void 0 !== px ? px : "").replace(/\s+/g, " ").trim();
        return Ux ? `${xx.tagName}:${Ux.slice(0,100)}` : null
      };
    class gZ {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(xx) {
        const px = this.history.indexOf(xx);
        if (px >= 0) {
          for (const xx of this.history.splice(px + 1)) this.remembered.delete(xx);
          return !0
        }
        return this.remembered.delete(xx), this.history.push(xx), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(xx) {
        this.remembered.delete(xx);
        const px = this.history.indexOf(xx);
        px >= 0 && this.history.splice(px, 1)
      }
      remember(xx, px, gx, Zx) {
        const Px = pZ(px),
          Ux = (0, Sx.C)(px),
          bx = null !== Ux && ((xx, px) => {
            let gx = 0;
            for (const Zx of xx.querySelectorAll("[data-pad-key], [href]"))
              if ((Zx.getAttribute("data-pad-key") === px || Zx.getAttribute("href") === px) && (gx++, gx > 1)) return !0;
            return !1
          })(gx, Ux) ? Math.max(0, this.twins(Zx(), Ux).indexOf(px)) : 0;
        this.remembered.set(xx, {
          element: new WeakRef(px),
          identity: Px,
          ordinal: bx
        })
      }
      has(xx) {
        return this.remembered.has(xx)
      }
      recall(xx, px) {
        var gx, Zx;
        const Px = this.remembered.get(xx);
        if (!Px) return null;
        const Ux = Px.element.deref();
        if (Ux && px.includes(Ux)) return Ux;
        if (null === Px.identity) return null;
        const bx = this.twins(px, Px.identity);
        return null !== (gx = null !== (Zx = bx[Px.ordinal]) && void 0 !== Zx ? Zx : bx[0]) && void 0 !== gx ? gx : null
      }
      twins(xx, px) {
        return xx.filter((xx => pZ(xx) === px))
      }
    }
    var ZZ = gx(1511);
    const PZ = xx => {
        const px = [];
        let gx = xx;
        for (; gx && gx !== document.body;) {
          const xx = getComputedStyle(gx).zIndex;
          "auto" !== xx && px.push(Number(xx) || 0), gx = gx.parentElement
        }
        return px.reverse()
      },
      UZ = (xx, px) => {
        const gx = ((xx, px) => {
          const gx = Math.max(xx.length, px.length);
          for (let Ux = 0; Ux < gx; Ux++) {
            var Zx, Px;
            const gx = (null !== (Zx = xx[Ux]) && void 0 !== Zx ? Zx : 0) - (null !== (Px = px[Ux]) && void 0 !== Px ? Px : 0);
            if (0 !== gx) return gx
          }
          return 0
        })(PZ(xx), PZ(px));
        if (0 !== gx) return gx > 0;
        if (xx.contains(px)) return !1;
        if (px.contains(xx)) return !0;
        const Zx = xx.compareDocumentPosition(px);
        return !!(Zx & Node.DOCUMENT_POSITION_PRECEDING) || !(Zx & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      bZ = (xx, px) => {
        var gx;
        return null !== (gx = UZ(xx.root, px.root)) && void 0 !== gx ? gx : xx.order > px.order
      },
      FZ = (xx, px) => px.some((px => !px.contains(xx) && !xx.contains(px) && !0 === UZ(px, xx)));
    let fZ = null,
      zZ = null,
      kZ = -1;
    const sZ = () => {
        var xx;
        const px = null === (xx = document.timeline) || void 0 === xx ? void 0 : xx.currentTime,
          gx = "number" === typeof px ? px : null;
        if (null !== gx && gx === zZ && kZ === (0, ZZ.e)()) return fZ;
        let Zx = null;
        const Px = [],
          Ux = [...document.querySelectorAll("[data-pad-covers]")].filter(Rx.s);
        for (const bx of (0, ZZ.f)()) {
          const xx = bx.getRoot(),
            px = !!xx && (0, Rx.s)(xx) && !FZ(xx, Ux);
          if (bx.shown && !px && Px.push(bx), bx.shown = px, !xx || !px) continue;
          const gx = {
            layer: bx,
            root: xx,
            order: bx.order
          };
          Zx && !bZ(gx, Zx) || (Zx = gx)
        }
        fZ = Zx, zZ = gx, kZ = (0, ZZ.e)();
        for (const bx of Px)(0, ZZ.i)(bx);
        return fZ
      },
      aZ = () => {
        const xx = sZ();
        return !(null === xx || void 0 === xx || !xx.layer.close) && (xx.layer.close(), zZ = null, !0)
      },
      wZ = () => {
        var xx, px;
        return null !== (xx = null === (px = sZ()) || void 0 === px ? void 0 : px.root) && void 0 !== xx ? xx : null
      },
      NZ = xx => xx ? {
        ...xx,
        root: wZ()
      } : null;
    let lZ = null,
      IZ = null,
      cZ = (0, ax.h)().menuNavigation,
      vZ = null;
    const dZ = new qx;
    let YZ = null;
    zx.m.subscribe(ax.f, (() => {
      const xx = (0, ax.h)().menuNavigation;
      xx !== cZ && (cZ = xx, lZ = null, IZ = null)
    }));
    const qZ = () => {
        var xx;
        return null !== (xx = lZ) && void 0 !== xx ? xx : (0, ax.h)().menuNavigation
      },
      hZ = xx => {
        if (TZ()) {
          if (vZ = NZ(xx), "hybrid" === qZ()) return dZ.lock(), void(IZ = IZ ? null : wZ());
          lZ = "focus" === qZ() ? "cursor" : "focus"
        }
      },
      nZ = () => {
        const xx = vZ;
        return vZ = null, xx
      };
    let oZ = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const LZ = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const gx = oZ.root === xx,
          Zx = gx ? oZ.firstSeenMs : px,
          Px = oZ.has || px - Zx > 1e3;
        return (!gx || !Px || px - oZ.atMs > 250) && (oZ = {
          root: xx,
          firstSeenMs: Zx,
          atMs: px,
          has: (0, Rx.o)(xx)
        }), oZ.has
      },
      TZ = () => {
        const xx = wZ();
        return null !== xx && LZ(xx)
      },
      CZ = () => {
        const xx = sZ();
        return IZ && (null === xx || void 0 === xx ? void 0 : xx.root) !== IZ && (IZ = null), (xx => {
          let {
            mode: px,
            hasLayer: gx,
            hasCandidates: Zx,
            hybridCursorEngaged: Px
          } = xx;
          return gx ? "cursor" !== px && Zx() ? "hybrid" === px && Px ? "cursor" : "focus" : "cursor" : null
        })({
          mode: qZ(),
          hasLayer: null !== xx,
          hasCandidates: () => null !== xx && LZ(xx.root),
          hybridCursorEngaged: null !== IZ
        })
      },
      HZ = () => "hybrid" === qZ() && TZ(),
      BZ = "pad-focused";
    var eZ = gx(6112),
      XZ = gx(7070);
    const yZ = "[data-pad-destructive]",
      DZ = `${yZ}, [data-pad-back]`,
      JZ = xx => ({
        rect: xx.getBoundingClientRect(),
        destructive: xx.matches(yZ),
        closes: null !== xx.closest("[data-pad-close-button]"),
        unavailable: xx.matches("[data-pad-unavailable]")
      }),
      QZ = xx => {
        let {
          destructive: px,
          closes: gx,
          unavailable: Zx
        } = xx;
        return px ? gx ? 2 : 3 : Zx ? 1 : 0
      },
      KZ = xx => {
        let px = -1;
        for (let gx = 0; gx < xx.length; gx++) {
          if (px < 0) {
            px = gx;
            continue
          }
          const Zx = xx[gx],
            Px = xx[px];
          QZ(Zx) === QZ(Px) ? Tg(Zx.rect, Px.rect) < 0 && (px = gx) : QZ(Zx) < QZ(Px) && (px = gx)
        }
        return px
      },
      WZ = "[data-pad-tabs]",
      tZ = "[data-pad-tab]",
      OZ = (xx, px) => {
        const gx = xx.querySelector(`${tZ}[data-pad-selected='true']`);
        return gx && px.includes(gx) ? gx : null
      },
      VZ = (xx, px) => {
        let gx = px;
        for (let Zx = px.parentElement; Zx && !Zx.contains(xx); Zx = Zx.parentElement) gx = Zx;
        return gx
      };
    class MZ {
      constructor() {
        this.contentReturn = null
      }
      redirect(xx, px, gx, Zx) {
        var Px, Ux;
        const bx = xx.closest(WZ),
          Fx = px.closest(WZ);
        var fx;
        if (Fx && Fx !== bx) return bx || (this.contentReturn = new WeakRef(xx)), null !== (fx = OZ(Fx, gx)) && void 0 !== fx ? fx : px;
        if (!bx || Fx) return px;
        const zx = VZ(xx, px),
          kx = null === (Px = this.contentReturn) || void 0 === Px ? void 0 : Px.deref();
        return kx && zx.contains(kx) && gx.includes(kx) ? kx : null !== (Ux = this.pickRegionStart(zx, Cx(px, "y", Zx), gx)) && void 0 !== Ux ? Ux : px
      }
      findTabContent(xx, px, gx) {
        const Zx = xx.closest(WZ);
        if (!Zx || !xx.matches(tZ) || Zx.contains(px)) return null;
        const Px = px.closest(WZ);
        if (Px && Number(Px.dataset.padTabs) <= Number(Zx.dataset.padTabs)) return null;
        const Ux = VZ(xx, px);
        return gx.some((xx => Ux.contains(xx) && !xx.closest(DZ))) || !px.closest(DZ) ? Ux : null
      }
      pickContentStart(xx, px, gx) {
        return this.contentReturn = null, this.pickRegionStart(xx, Cx(xx, "y", gx), px)
      }
      pickReplacedContentStart(xx, px, gx, Zx) {
        if (!px.contains(xx)) return null;
        const Px = VZ(px, xx),
          Ux = gx.filter((xx => px.contains(xx) && !Px.contains(xx) && !xx.closest(DZ)));
        return 0 === Ux.length ? null : (this.contentReturn = null, this.pickRegionStart(px, Cx(Ux[0], "y", Zx), Ux))
      }
      backToStrip(xx, px, gx) {
        if (xx.closest(WZ)) return null;
        const Zx = Kg(gx);
        for (const Px of gx.querySelectorAll(WZ)) {
          if (Number(Px.dataset.padTabs) <= 1 || Px === Zx) continue;
          const Ux = OZ(Px, px),
            bx = Ux ? VZ(xx, Px).parentElement : null;
          if (Ux && bx && bx !== gx && gx.contains(bx)) return this.contentReturn = new WeakRef(xx), Ux
        }
        return null
      }
      pickRegionStart(xx, px, gx) {
        const Zx = Dx(px),
          Px = xx => {
            const px = gx.filter((px => xx.contains(px) && !px.closest(WZ) && Jx(px.getBoundingClientRect(), Zx))),
              Px = KZ(px.map(JZ));
            return Px >= 0 ? px[Px] : null
          };
        for (const Ux of (0, Rx.k)(xx)) {
          const xx = Px(Ux);
          if (xx) return xx
        }
        for (const Ux of xx.querySelectorAll(WZ)) {
          const xx = OZ(Ux, gx);
          if (xx) return xx
        }
        return Px(xx)
      }
    }
    const GZ = "[data-pad-default-focus], .Dropdown-option.is-selected",
      SZ = ".Dropdown-root.is-open > .Dropdown-menu",
      uZ = "[data-pad-no-step-in]",
      iZ = "[data-pad-tabs]",
      rZ = "[data-pad-press-area]",
      mZ = xx => {
        let px = xx;
        for (let gx = 0; px && gx <= 4; gx++, px = px.parentElement) {
          const gx = px.querySelector(".CircleInfo");
          if (gx) return px === xx || px.querySelectorAll(Rx.d).length <= 1 ? gx : null;
          if (px !== xx && px.querySelectorAll(Rx.d).length > 1) return null
        }
        return null
      },
      EZ = (xx, px, gx) => {
        (0, Sx.o)(xx, px, gx);
        const Zx = null !== xx && void 0 !== xx && xx.isConnected ? mZ(xx) : null,
          Px = mZ(px);
        Zx !== Px && (0, Sx.o)(Zx, Px, Px ? (0, Sx.z)(Px) : gx, {
          leaveBelow: xx,
          enterBelow: px
        })
      },
      jZ = xx => xx.getBoundingClientRect(),
      RZ = (xx, px, gx) => {
        const Zx = new Set(gx);
        for (let Px = xx; Px; Px = Px === px ? null : Px.parentElement)
          if (Zx.has(Px)) return Px;
        return null
      },
      AZ = (xx, px) => !xx.root || xx.root === px || px.matches(SZ) && xx.root.contains(px);
    const xP = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new gZ, this.tabStripNav = new MZ, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, lx.b)(Nx.x), this.dpadRepeats = new Map(Nx.C.map((xx => [xx, (0, lx.b)(Nx.E)]))), this.stickRepeat = new Nx.c((0, lx.b)(Nx.cb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const xx = sx.d.register({
            name: "focus",
            isActive: () => (0, wx.k)() && "focus" === CZ(),
            onFrame: xx => {
              this.onFrame(xx)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: xx => (0, sx.h)(xx) || xx === (0, kx.j)("menuConfirm") && (0, Sx.J)((0, wx.d)())
          }),
          px = (0, ZZ.m)((xx => {
            const px = (0, ZZ.p)(xx);
            null === xx.memoryKey && this.memory.forget(px), px === this.layerKey && (this.layerKey = null)
          }));
        let gx = -1 / 0;
        const Zx = bx.g.onFrame((xx => {
            (0, wx.k)() || xx.timestampMs - gx < 100 || (gx = xx.timestampMs, sZ())
          })),
          Px = xx => {
            xx.isTrusted && xx.target instanceof Element && bx.g.getActivePad() && this.noteChosenStop(xx.target)
          };
        return document.addEventListener("click", Px, !0), () => {
          xx(), px(), Zx(), document.removeEventListener("click", Px, !0), this.deactivate()
        }
      }
      noteChosenStop(xx) {
        var px, gx;
        const Zx = sZ();
        if (!Zx || !Zx.root.contains(xx)) return;
        const Px = null !== (px = null === (gx = xx.closest(".Dropdown-root")) || void 0 === gx ? void 0 : gx.querySelector(".Dropdown-control")) && void 0 !== px ? px : xx,
          Ux = RZ(Px, Zx.root, this.getEnabledCandidates(Zx.root));
        if (!Ux) return;
        const bx = (0, ZZ.p)(Zx.layer);
        bx === this.layerKey && Zx.root === this.layerRoot || this.beginLayer(Zx, bx), this.wasActive ? this.setFocus(Ux, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Ux, this.lastFocusedCentre = (0, Sx.z)(Ux), this.rememberFocus(Ux), this.notify())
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
          this.stickRepeat.reset(), null !== (xx = this.focused) && void 0 !== xx && xx.isConnected && EZ(this.focused, null, (0, Sx.z)(this.focused)), this.notify()
        }
      }
      setFocus(xx) {
        var px;
        let {
          scroll: gx = !0,
          byUser: Zx = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Zx && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), xx === this.focused) return;
        const Px = null !== (px = this.focused) && void 0 !== px && px.isConnected ? this.focused : null;
        if (this.focused = xx, xx) {
          gx && (xx.classList.add(BZ), xx.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Zx && ((xx, px) => {
            const gx = px.closest("[data-pad-friends-column]");
            gx && xx && !gx.contains(xx) && (Gg = new WeakRef(xx))
          })(Px, xx);
          const px = (0, Sx.z)(xx);
          this.lastFocusedCentre = px, this.movedInLayer && this.rememberFocus(xx), EZ(Px, xx, px), "false" === xx.getAttribute("aria-pressed") && xx.closest("[data-pad-select-on-focus]") && (0, Sx.c)(xx)
        } else Px && EZ(Px, null, (0, Sx.z)(Px));
        this.notify()
      }
      rememberFocus(xx) {
        const px = this.layerRoot;
        this.layerKey && px && this.memory.remember(this.layerKey, xx, px, (() => this.getEnabledCandidates(px)))
      }
      noteCursorActivation(xx) {
        const px = sZ();
        if (!px || !px.root.contains(xx)) return;
        const gx = this.getEnabledCandidates(px.root),
          Zx = new Set(gx);
        let Px = xx;
        for (; Px && !Zx.has(Px);) Px = Px === px.root ? null : Px.parentElement;
        if (!(Px instanceof HTMLElement)) return;
        const Ux = (0, ZZ.p)(px.layer);
        this.memory.enter(Ux), this.memory.remember(Ux, Px, px.root, (() => gx))
      }
      notePageEnteredByCursor(xx) {
        return this.memory.enter(xx)
      }
      recallStop(xx, px) {
        return this.findRemembered(xx, px)
      }
      focusWhenFound(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: xx,
          untilMs: performance.now() + px,
          holdWhile: gx
        }
      }
      getEnabledCandidates(xx) {
        return (0, Rx.h)(xx).filter((xx => !(0, Rx.x)(xx)))
      }
      onFrame(xx) {
        var px;
        const gx = sZ();
        if (!gx) return;
        const Zx = null !== (px = this.findOpenDropdown(gx)) && void 0 !== px ? px : gx,
          Px = performance.now(),
          Ux = (0, ZZ.p)(Zx.layer);
        if (Ux !== this.layerKey || Zx.root !== this.layerRoot) {
          const px = this.focused;
          if (null !== this.layerKey && Zx.root === this.layerRoot && px && (0, Rx.w)(px, Zx.root)) this.continueLayer(Ux, px), this.wasActive || this.resume(Zx.root, Px);
          else {
            const px = !this.wasActive && !xx.wokeDevice,
              bx = "death" === this.layerKind || px,
              Fx = this.enterLayer(Zx, Ux);
            "popup" !== Zx.layer.kind || Zx !== gx || Fx ? "menu" === Zx.layer.kind && bx && "inGame" === fx.e.get("gameState") && !(0, Fg.c)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Px + eZ.c) : (this.pressGuardExtends = px, this.pressGuardUntilMs = Px + (px ? eZ.c : bx ? 500 : 250))
          }
        } else this.wasActive || this.resume(Zx.root, Px);
        if (this.layerKind = Zx.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), xx.wokeDevice && this.focusPointedStop(Zx.root), this.validateFocus(Zx, Px), Px < this.pressGuardUntilMs && this.pressGuardExtends && (xx.wasPressed((0, kx.j)("menuConfirm")) || xx.wasPressed((0, kx.j)("menuBack"))) && (this.pressGuardUntilMs = Px + eZ.c), Px >= this.pressGuardUntilMs && this.handleButtons(xx, Zx)) return;
        const bx = "hybrid" === qZ();
        if (bx && (xx => {
            const px = wZ();
            return px !== YZ && (YZ = px, dZ.lock()), dZ.update(xx, (0, ax.h)().moveDeadzone)
          })(xx.leftStick)) return Fx = this.getHandoff(), vZ = NZ(Fx), IZ = wZ(), void sx.d.handOffHeldInput();
        var Fx;
        this.handleDirections(xx, Zx, Px, !bx), this.handleScroll(xx, Zx)
      }
      findOpenDropdown(xx) {
        const px = xx.root.querySelector(SZ);
        if (!px || !(0, Rx.s)(px)) return null;
        let gx = this.dropdownLayers.get(px);
        return gx || (this.dropdownLayerCounter++, gx = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: xx.layer.kind,
          getRoot: () => px,
          close: () => {
            (0, Sx.j)(px)
          },
          memoryKey: null
        }, this.dropdownLayers.set(px, gx)), {
          layer: gx,
          root: px,
          order: xx.order
        }
      }
      focusPointedStop(xx) {
        const px = (0, wx.d)(),
          gx = px ? document.elementFromPoint(px.x, px.y) : null;
        if (!gx || !xx.contains(gx)) return;
        const Zx = RZ(gx, xx, this.getEnabledCandidates(xx));
        Zx && this.setFocus(Zx, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(xx, px) {
        const gx = this.beginLayer(xx, px),
          Zx = nZ();
        return Zx && AZ(Zx, xx.root) ? (this.takeOver(xx.root, Zx, this.enteredLayerAtMs), gx) : (this.restoreLayerFocus(xx.root, gx), gx)
      }
      beginLayer(xx, px) {
        return this.layerKey = px, this.layerRoot = xx.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(px)
      }
      restoreLayerFocus(xx, px) {
        const gx = px && this.layerKey ? this.findRemembered(xx, this.layerKey) : null;
        this.restoredFromMemory = null !== gx, this.setFocus(null !== gx && void 0 !== gx ? gx : this.pickInitial(xx, {
          waitForContent: !0
        }))
      }
      continueLayer(xx, px) {
        this.layerKey = xx;
        const gx = this.memory.enter(xx);
        this.restoreOnFocusLoss = gx, this.movedInLayer && !gx && this.rememberFocus(px)
      }
      resume(xx, px) {
        var gx;
        const Zx = nZ();
        Zx && AZ(Zx, xx) ? this.takeOver(xx, Zx, px) : null !== (gx = this.focused) && void 0 !== gx && gx.isConnected && EZ(null, this.focused, (0, Sx.z)(this.focused))
      }
      pickPreferred(xx) {
        var px;
        return null !== (px = this.layerKey ? this.findRemembered(xx, this.layerKey) : null) && void 0 !== px ? px : this.pickInitial(xx, {
          waitForContent: !0
        })
      }
      findRemembered(xx, px) {
        return this.memory.has(px) ? this.memory.recall(px, this.getEnabledCandidates(xx)) : null
      }
      getHandoff() {
        var xx, px, gx;
        const Zx = null !== (xx = this.focused) && void 0 !== xx && xx.isConnected ? this.focused : null,
          Px = null !== (px = this.layerRoot) && void 0 !== px && px.isConnected ? this.layerRoot : null;
        return {
          point: Zx ? (0, Sx.z)(Zx) : null !== (gx = this.lastFocusedCentre) && void 0 !== gx ? gx : this.getLayerStartPoint(Px),
          element: Zx,
          direction: null
        }
      }
      getLayerStartPoint(xx) {
        if (!xx) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const px = this.pickInitial(xx, {
          includeDisabled: !0
        });
        return (0, Sx.z)(null !== px && void 0 !== px ? px : xx)
      }
      takeOver(xx, px, gx) {
        const {
          element: Zx,
          direction: Px,
          point: Ux
        } = px, bx = Zx instanceof HTMLElement && (0, Rx.w)(Zx, xx) ? Zx : null;
        if (!Px) {
          const px = this.focused;
          return bx ? this.setFocus(bx, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(xx, Ux), void(this.focused && this.focused === px && this.focused.isConnected && EZ(null, this.focused, (0, Sx.z)(this.focused)))
        }
        if (this.dpadRepeats.get(Px).update(!0, gx), bx) return this.setFocus(bx, {
          scroll: !1,
          byUser: !0
        }), void this.move(xx, Px, gx, !0);
        const Fx = this.getEnabledCandidates(xx),
          fx = Fx.map(jZ),
          zx = Yg(new DOMRect(Ux.x, Ux.y, 0, 0), fx, Px),
          kx = zx >= 0 ? zx : Lg(Ux, fx);
        this.setFocus(kx >= 0 ? Fx[kx] : this.pickInitial(xx), {
          byUser: !0
        })
      }
      focusNearest(xx, px) {
        const gx = this.getEnabledCandidates(xx),
          Zx = Lg(px, gx.map(jZ));
        this.setFocus(Zx >= 0 ? gx[Zx] : this.pickInitial(xx), {
          byUser: !0
        })
      }
      pickDefault(xx) {
        let {
          includeDisabled: px = !1,
          exclude: gx = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Zx = [...xx.querySelectorAll(GZ)].filter((Zx => (null === gx || void 0 === gx || !gx.has(Zx)) && (px ? (0, Rx.A)(Zx, xx) : (0, Rx.w)(Zx, xx)))),
          Px = KZ(Zx.map(JZ));
        return Px >= 0 ? Zx[Px] : null
      }
      pickNewAreaStart(xx, px) {
        const gx = [...xx.querySelectorAll(rZ)].filter(Rx.s);
        for (const Zx of [...(0, Rx.k)(xx), ...gx]) {
          if (px.has(Zx)) continue;
          const xx = this.getEnabledCandidates(Zx),
            gx = KZ(xx.map(JZ));
          if (gx >= 0) return xx[gx]
        }
        return null
      }
      pickInitial(xx) {
        let {
          includeDisabled: px = !1,
          waitForContent: gx = !1,
          enteredAtMs: Zx = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Px = this.pickDefault(xx, {
          includeDisabled: px
        });
        if (Px) return Px;
        const Ux = xx => px ? (0, Rx.h)(xx) : this.getEnabledCandidates(xx);
        let bx = [];
        for (const ax of (0, Rx.k)(xx))
          if (bx = Ux(ax), bx.length > 0) break;
        if (0 === bx.length) {
          if (gx && performance.now() - Zx < 1e4 && (0, Rx.r)(xx)) return null;
          bx = Ux(xx)
        }
        const Fx = bx.map(jZ),
          fx = Dx(null),
          zx = bx.filter(((xx, px) => Jx(Fx[px], fx))),
          kx = zx.length > 0 ? zx : bx,
          sx = KZ(kx.map(JZ));
        return sx >= 0 ? kx[sx] : null
      }
      validateFocus(xx, px) {
        if (this.pendingFocus) {
          var gx, Zx;
          const Px = this.pendingFocus.find();
          if (Px && (0, Rx.w)(Px, xx.root)) return this.pendingFocus = null, void this.setFocus(Px, {
            byUser: !0
          });
          px > this.pendingFocus.untilMs && (null === (gx = (Zx = this.pendingFocus).holdWhile) || void 0 === gx || !gx.call(Zx)) && (this.pendingFocus = null)
        }
        const Px = this.focused,
          Ux = !!Px && (0, Rx.w)(Px, xx.root);
        if (!(!Ux && Px && Px === this.lastActivated && px - this.lastActivatedAtMs < 5e3 && xx.root.contains(Px) && (0, Rx.s)(Px) && (0, Rx.x)(Px))) {
          if (!Ux && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = px, void this.restoreLayerFocus(xx.root, !0);
          if ((!Ux || !this.movedInLayer && !this.scrolledInLayer) && !(px - this.lastRefocusCheckMs < (Ux ? 200 : 50)))
            if (this.lastRefocusCheckMs = px, Ux) {
              const gx = px - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(xx.root) : null,
                Zx = null !== gx && void 0 !== gx ? gx : this.restoredFromMemory ? null : this.pickDefault(xx.root);
              Zx && Zx !== Px && this.setFocus(Zx)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const px = this.pendingFocus;
                return this.focusNearest(xx.root, this.lastFocusedCentre), void(this.pendingFocus = px)
              }
              this.setFocus(this.pickPreferred(xx.root))
            }
        }
      }
      handleButtons(xx, px) {
        if (xx.wasPressed((0, kx.j)("menuToggleCursor"))) return hZ(this.getHandoff()), !0;
        if (xx.wasPressed((0, kx.j)("menuBack"))) {
          const xx = (0, Sx.j)(px.root);
          return xx ? this.setFocus(xx, {
            byUser: !0
          }) : Sg(this, px.root) || ((0, Sx.e)(px.root) ? this.returnToOpener(px.root) : this.backToStrip(px.root) || aZ()), !0
        }
        const gx = (0, kx.j)("menuConfirm");
        var Zx, Px;
        xx.wasPressed(gx) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Zx = null === (Px = this.focused) || void 0 === Px ? void 0 : Px.getAttribute("data-pad-repeat")) && void 0 !== Zx ? Zx : null, this.confirmRepeated = xx.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (xx.wasReleased(gx)) {
          const xx = this.confirmPressedOn;
          if (this.confirmPressedOn = null, xx && !this.confirmRepeated && xx === this.focused && xx.isConnected && !(0, Rx.x)(xx)) {
            const gx = xx.matches("[data-pad-tab]") ? xx.closest(iZ) : null;
            gx ? this.enterTab(xx, gx, px.root, performance.now()) : this.activate(xx)
          }
          return !0
        }
        return this.repeatConfirm(xx, gx), xZ(this, xx, px)
      }
      repeatConfirm(xx, px) {
        const gx = this.confirmPressedOn;
        gx && null !== this.confirmRepeatKey && xx.isHeld(px) && (gx === this.focused && gx.isConnected && !(0, Rx.x)(gx) && gx.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? gx.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(gx)) : this.confirmRepeatKey = null)
      }
      backToStrip(xx) {
        const px = this.focused;
        if (!(0, ax.h)().menuBackToCategories) return !1;
        const gx = null !== px && void 0 !== px && px.isConnected ? this.tabStripNav.backToStrip(px, this.getEnabledCandidates(xx), xx) : null;
        return gx && this.setFocus(gx, {
          byUser: !0
        }), null !== gx
      }
      returnToOpener(xx) {
        const px = this.lastActivatedKey;
        px && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var gx;
          return null !== (gx = this.getEnabledCandidates(xx).find((xx => (0, Sx.C)(xx) === px))) && void 0 !== gx ? gx : null
        })))
      }
      activate(xx) {
        var px;
        if ((0, XZ.d)(xx) || (0, Sx.F)(xx)) return;
        this.lastActivatedKey = null !== (px = (0, Sx.C)(xx)) && void 0 !== px ? px : this.lastActivatedKey, this.lastActivated = xx, this.lastActivatedAtMs = performance.now(), this.rememberFocus(xx);
        const gx = this.layerRoot;
        if (gx) {
          const px = new Set(gx.querySelectorAll(GZ)),
            Zx = new Set(gx.querySelectorAll(`[data-pad-initial-area], ${rZ}`)),
            Px = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Px;
            return (0, Rx.w)(xx, gx) ? null : null !== (Px = this.pickDefault(gx, {
              exclude: px
            })) && void 0 !== Px ? Px : this.pickNewAreaStart(gx, Zx)
          }), 5e3, (() => xx.isConnected && (0, Rx.x)(xx) && performance.now() - Px < 6e4))
        }(0, Sx.c)(xx), (0, Sx.i)(xx)
      }
      handleDirections(xx, px, gx, Zx) {
        const Px = Xg(px.layer.kind) ? (0, kx.j)("chat") : null;
        for (const Fx of Nx.C) {
          this.dpadRepeats.get(Fx).update(xx.isHeld(Fx), gx) && (Fx !== Px || xx.wasPressed(Fx)) && this.move(px.root, Fx, gx, !0)
        }
        const Ux = Zx ? (0, Nx.m)(xx.leftStick, (0, ax.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          bx = this.stickRepeat.update((0, Nx.eb)(Ux), gx);
        if (bx && this.move(px.root, bx, gx, !0), this.retryMove && gx >= this.retryMove.atMs) {
          const {
            direction: xx
          } = this.retryMove;
          this.retryMove = null, this.move(px.root, xx, gx, !1)
        }
      }
      move(xx, px, gx, Zx) {
        var Px;
        let Ux = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Px = this.tabOpenWait) || void 0 === Px ? void 0 : Px.wait) && px === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const bx = this.focused;
        if (!bx || !bx.isConnected) {
          const px = this.pickInitial(xx);
          return void(px && this.setFocus(px, {
            byUser: !0
          }))
        }
        const Fx = "Left" === px || "Right" === px,
          fx = Fx ? (0, XZ.d)(bx) : null;
        if (fx) return void fx.adjust("Left" === px ? -1 : 1);
        const zx = xx => null !== xx.closest("[data-pad-friends-column]"),
          kx = zx(bx),
          sx = jZ(bx),
          ax = Fx || bx.closest(iZ) ? null : (xx => {
            const px = new Map;
            return gx => {
              const Zx = gx.closest(iZ);
              if (!Zx) return !1;
              let Px = px.get(Zx);
              if (void 0 === Px) {
                const gx = jZ(Zx);
                Px = dg(xx, gx) && (gx.right <= xx.left || gx.left >= xx.right), px.set(Zx, Px)
              }
              return Px
            }
          })(sx),
          wx = null !== bx.closest(uZ),
          Nx = this.getEnabledCandidates(xx).filter((xx => xx !== bx && (Fx || zx(xx) === kx) && !(null !== ax && void 0 !== ax && ax(xx)) && (wx || !xx.closest(uZ)))),
          lx = Nx.map(jZ),
          Ix = Cx(bx, "y", xx),
          cx = Dx(Ix);
        if (!Ux && !Jx(sx, cx)) {
          const xx = Nx.filter(((xx, px) => Jx(lx[px], cx)));
          if (xx.length > 0) {
            const px = {
              x: cx.left + cx.width / 2,
              y: cx.top + cx.height / 2
            };
            return void this.setFocus(xx[Lg(px, xx.map(jZ))], {
              byUser: !0
            })
          }
        }
        const vx = Fx ? ((xx, px, gx) => {
            const Zx = jZ(xx),
              Px = xx.closest(iZ),
              Ux = Px ? jZ(Px) : null;
            return px.map(((px, bx) => {
              const Fx = gx[bx];
              if (Fx.bottom > Zx.top && Fx.top < Zx.bottom) return !0;
              const fx = px.closest(iZ);
              if (Px && Ux) return fx !== Px && (null !== fx || Fx.bottom <= Ux.top || Fx.top >= Ux.bottom);
              if (fx) return !dg(Zx, jZ(fx));
              let zx = xx;
              for (let gx = xx.parentElement; gx && !gx.contains(px); gx = gx.parentElement) zx = gx;
              const kx = jZ(zx);
              return Fx.right > kx.left && Fx.left < kx.right
            }))
          })(bx, Nx, lx) : void 0,
          dx = Fx && !bx.closest(iZ) ? (xx => xx.map((xx => !xx.closest(DZ))))(Nx) : void 0,
          Yx = ((xx, px) => {
            const gx = [];
            for (let Px = xx; Px; Px = Px.parentElement) gx.push(Px);
            const Zx = new Map;
            return gx.forEach(((xx, px) => {
              Zx.set(xx, gx.length - 1 - px)
            })), px.map((xx => {
              for (let px = xx; px; px = px.parentElement) {
                const xx = Zx.get(px);
                if (void 0 !== xx) return xx
              }
              return -1
            }))
          })(bx, Nx),
          qx = Fx ? "x" : "y",
          hx = Cx(bx, qx, xx);
        let nx = Yg(sx, lx, px, Yx, vx, dx);
        if (nx >= 0 && hx && !hx.contains(Nx[nx])) {
          const xx = Nx.flatMap(((xx, px) => hx.contains(xx) ? [px] : [])),
            gx = px => px && xx.map((xx => px[xx])),
            Zx = Yg(sx, xx.map((xx => lx[xx])), px, xx.map((xx => Yx[xx])), gx(vx), gx(dx));
          nx = Zx >= 0 ? xx[Zx] : nx
        }
        if (nx >= 0) return void this.moveTo(bx, Nx[nx], Nx, xx, px, Ux);
        if (!Zx) return;
        const ox = "Right" === px || "Down" === px ? 1 : -1;
        if (hx && Xx(hx, qx, ox)) {
          const xx = "y" === qx ? hx.clientHeight : hx.clientWidth;
          yx(hx, qx, ox * xx * .5), this.retryMove = {
            direction: px,
            atMs: gx + 80
          }
        }
      }
      moveTo(xx, px, gx, Zx, Px, Ux) {
        const bx = this.tabStripNav.findTabContent(xx, px, gx);
        bx && "true" !== xx.dataset.padSelected ? this.openTab(xx, bx, Zx, Px) : Ux && !bx || this.setFocus(this.tabStripNav.redirect(xx, px, gx, Zx), {
          byUser: !0
        })
      }
      openTab(xx, px, gx, Zx) {
        const Px = px.parentElement;
        (0, Sx.c)(xx), this.focusWhenFound((() => "true" !== xx.dataset.padSelected ? null : px.isConnected ? this.tabStripNav.pickContentStart(px, this.getEnabledCandidates(gx), gx) : Px ? this.tabStripNav.pickReplacedContentStart(xx, Px, this.getEnabledCandidates(gx), gx) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Zx
        }
      }
      enterTab(xx, px, gx, Zx) {
        this.move(gx, (xx => {
          const px = [...xx.querySelectorAll(tZ)].filter((px => px.closest(WZ) === xx));
          if (px.length >= 2) {
            const xx = px[0].getBoundingClientRect(),
              gx = px[1].getBoundingClientRect();
            return Math.abs(gx.top - xx.top) > Math.abs(gx.left - xx.left) ? "Right" : "Down"
          }
          const gx = xx.getBoundingClientRect();
          return gx.height > gx.width ? "Right" : "Down"
        })(px), Zx, !1, !0), this.focused !== xx || this.pendingFocus || this.activate(xx)
      }
      handleScroll(xx, px) {
        const gx = (0, Nx.m)(xx.rightStick, .2);
        if (0 === gx.x && 0 === gx.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Zx = xx.dtMs / 1e3;
        for (const Ux of ["x", "y"]) {
          var Px;
          const xx = gx[Ux];
          if (0 === xx) continue;
          const bx = null !== (Px = Cx(this.focused, Ux, px.root)) && void 0 !== Px ? Px : Bx(px.root, Ux);
          if (!bx) continue;
          const Fx = Math.sign(xx) * xx * xx * 1500 * Zx + this.scrollRemainder[Ux],
            fx = Math.trunc(Fx);
          this.scrollRemainder[Ux] = Fx - fx, 0 !== fx && (yx(bx, Ux, fx), this.scrolledInLayer = !0)
        }
      }
    };
    var pP = gx(10542);
    var gP = gx(11072),
      ZP = gx(11081);
    const PP = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      UP = {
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
          ...PP,
          minIntervalMs: 1e3
        },
        preview: {
          ...PP,
          minIntervalMs: 0
        }
      };
    const bP = new class {
        constructor(xx) {
          this.deps = xx, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = xx => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", xx))
          }
        }
        play(xx, px) {
          const gx = UP[xx];
          if (!this.deps.isVibrationOn() || gx.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Zx = this.lastPlayedMs[xx];
          if (void 0 !== Zx && px - Zx < gx.minIntervalMs) return !1;
          const Px = this.deps.getActuator();
          if (!Px) return !1;
          this.lastPlayedMs[xx] = px;
          const {
            duration: Ux,
            strongMagnitude: bx,
            weakMagnitude: Fx
          } = gx;
          try {
            Px.playEffect("dual-rumble", {
              duration: Ux,
              strongMagnitude: bx,
              weakMagnitude: Fx
            }).catch(this.logFailure)
          } catch (fx) {
            this.logFailure(fx)
          }
          return !0
        }
      }({
        getActuator: () => (xx => {
          const px = null === xx || void 0 === xx ? void 0 : xx.vibrationActuator;
          return "function" === typeof(null === px || void 0 === px ? void 0 : px.playEffect) ? px : null
        })(bx.g.getActiveGamepad()),
        isVibrationOn: () => (0, ax.h)().vibration,
        isPadInUse: wx.k
      }),
      FP = xx => {
        bP.play(xx, performance.now())
      };
    var fP = gx(10550),
      zP = gx(5011),
      kP = gx(806),
      sP = gx(47),
      aP = gx(1061);
    class wP {
      constructor(xx) {
        this.deps = xx
      }
      check() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const px = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!px) return "skipped";
        const gx = xx ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === gx || this.deps.readReportedVisitId() === gx ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(gx), this.deps.Fs(px, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const NP = "controllerUsageReportedVisit";
    var lP = gx(1648),
      IP = gx(2157),
      cP = gx(1046),
      vP = gx(1764),
      dP = gx(1480);
    const YP = xx => ({
        translationKey: `controller:${xx}`
      }),
      qP = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: YP("padButtonView"),
        Menu: YP("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: YP("padButtonDpadUp"),
        Down: YP("padButtonDpadDown"),
        Left: YP("padButtonDpadLeft"),
        Right: YP("padButtonDpadRight"),
        Home: YP("padButtonHome"),
        LeftStick: YP("padButtonLeftStick"),
        RightStick: YP("padButtonRightStick")
      },
      hP = {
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
          View: YP("padButtonCreate"),
          Menu: YP("padButtonOptions")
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
      nP = (xx, px) => {
        var gx;
        const Zx = null !== (gx = hP[xx][px]) && void 0 !== gx ? gx : qP[px];
        return "string" === typeof Zx ? Zx : (0, Px.z)(dP.g.get().getCurrentLanguageCode(), Zx.translationKey)
      },
      oP = xx => {
        let {
          glyph: px,
          family: gx,
          className: Zx
        } = xx;
        const Px = (0, wx.B)(),
          Ux = null !== gx && void 0 !== gx ? gx : Px,
          bx = (0, fP.e)(Ux, px);
        return (0, tx.jsx)("span", {
          className: Wx()("ControllerGlyph", Zx),
          role: "img",
          "aria-label": nP(Ux, px),
          style: {
            "--pad-glyph-mask": `url(${bx})`,
            "--pad-glyph-aspect": (0, fP.c)(Ux, px)
          }
        })
      };
    var LP = gx(2357);
    const TP = xx => {
      let {
        action: px
      } = xx;
      const {
        t: gx
      } = (0, Px.D)();
      switch (px.kind) {
        case "reload":
          return (0, tx.jsx)("span", {
            children: gx("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, tx.jsx)(LP.e, {
            text: px.description ? [{
              icon: px.icon
            }, ` ${px.description}`] : [{
              icon: px.icon
            }]
          });
        case "touchButton":
          return (0, tx.jsx)(LP.e, {
            text: px.label
          })
      }
    };
    var CP = gx(11083);
    const HP = xx => {
      let {
        hold: px
      } = xx;
      return (0, tx.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${px.holdMs}ms`
        },
        children: (0, tx.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, px.id)
    };
    var BP = gx(11111),
      eP = gx(11114),
      XP = gx(11117),
      yP = gx(11103);
    const DP = () => {
        const {
          gameState: xx
        } = (0, fx.p)(["gameState"]), px = (0, wx.z)(), [Zx, Px] = (0, Qx.useState)(!1), [Ux, bx] = (0, Qx.useState)(!1);
        return (0, Qx.useEffect)((() => {
          "inGame" === xx && Px(!0)
        }), [xx]), (0, Qx.useEffect)((() => {
          if (!Zx) return;
          let xx = null,
            px = !1;
          return (cP.E ? Promise.all([gx.e(93), gx.e(119), gx.e(340), gx.e(341), gx.e(291), gx.e(275), gx.e(118), gx.e(144)]).then((() => gx(44632))).then((xx => xx.startWasmPadGameplay)) : Promise.all([gx.e(93), gx.e(126), gx.e(298), gx.e(297), gx.e(97), gx.e(94), gx.e(98), gx.e(95), gx.e(96), gx.e(223), gx.e(294), gx.e(314), gx.e(100), gx.e(119), gx.e(285), gx.e(124), gx.e(300), gx.e(227), gx.e(147), gx.e(145), gx.e(99), gx.e(115), gx.e(193), gx.e(194), gx.e(291), gx.e(226)]).then((() => gx(44739))).then((xx => xx.startPadGameplay))).then((gx => {
            px || (xx = gx())
          })).catch((xx => {
            console.error("Pad gameplay failed to load", xx), px || bx(!0)
          })), () => {
            var gx;
            px = !0, null === (gx = xx) || void 0 === gx || gx()
          }
        }), [Zx]), (0, Qx.useEffect)((() => {
          Ux && px && (bx(!1), lP.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((xx => {
            !0 === xx && (0, IP.reloadBloxd)()
          })))
        }), [Ux, px]), (0, tx.jsxs)(tx.Fragment, {
          children: [(0, tx.jsx)(JP, {}), (0, tx.jsx)(QP, {}), (0, tx.jsx)(KP, {})]
        })
      },
      JP = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = (0, wx.z)(), {
          gameState: gx,
          isUiHidden: Zx
        } = (0, fx.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ux
        } = (0, ax.n)(), bx = (0, CP.d)(), Fx = (0, CP.h)(), [zx, sx] = (0, Qx.useState)(XP.d);
        return (0, vP.g)(yP.l, sx), !px || Ux || Zx || "inGame" !== gx || !bx && !zx ? null : (0, tx.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [bx && (0, tx.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, tx.jsx)(oP, {
              glyph: (0, kx.j)("actionButton")
            }), (0, tx.jsx)(TP, {
              action: bx
            }), Fx && (0, tx.jsx)("span", {
              className: "PadActionHintMore",
              children: xx("controller:gameplayActionWheelHint")
            })]
          }), zx && (0, tx.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, tx.jsx)(oP, {
              glyph: (0, kx.j)("pickBlock")
            }), (0, tx.jsx)("span", {
              children: xx("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      QP = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = (0, wx.z)(), {
          gameState: gx,
          isUiHidden: Zx
        } = (0, fx.p)(["gameState", "isUiHidden"]), [Ux, bx] = (0, Qx.useState)(BP.c);
        return (0, vP.g)(yP.j, bx), px && !Zx && "inGame" === gx && Ux ? (0, tx.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, tx.jsx)("span", {
            children: xx("controller:gameplayDropStack")
          }), (0, tx.jsx)(HP, {
            hold: Ux
          })]
        }) : null
      },
      KP = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = (0, wx.z)(), {
          gameState: gx,
          isUiHidden: Zx
        } = (0, fx.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ux
        } = (0, ax.n)(), [bx, Fx] = (0, Qx.useState)(eP.e);
        return (0, vP.g)(yP.i, Fx), px && !Zx && "inGame" === gx && bx ? (0, tx.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Ux && (0, tx.jsx)(oP, {
            glyph: (0, kx.j)("attack")
          }), (0, tx.jsx)("span", {
            children: xx("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var WP = gx(11121),
      tP = gx(2431),
      OP = gx(3876),
      VP = gx(10523);
    const MP = xx => xx && !(0, WP.b)(tP.d.get("shopInfo")),
      GP = () => {
        const xx = "inGame" === (0, fx.p)(["gameState"]).gameState;
        return (0, OP.m)("shopInfo", (() => {
          (0, VP.j)(MP(xx))
        })), (0, Qx.useEffect)((() => {
          (0, VP.j)(MP(xx))
        }), [xx]), null
      },
      SP = () => {
        const {
          t: xx
        } = (0, Px.D)(), {
          hideButtonHints: px
        } = (0, ax.n)();
        (0, wx.B)();
        const gx = (0, Wp.h)();
        return (0, Qx.useEffect)((() => (() => {
          const xx = sx.d.register({
              name: "inventory",
              isActive: Ug.isActive,
              onFrame: Ug.onFrame,
              onDeactivate: Ug.onDeactivate,
              wakePressActs: Ug.wakePressActs
            }),
            px = xx => {
              Ug.noteRealPointer(xx), Ug.shouldBlockRealPointer(xx) && xx.stopPropagation()
            };
          for (const bx of bg) window.addEventListener(bx, px, !0);
          const gx = (0, jx.j)((() => {
              "inventory" !== sx.d.getActiveConsumerName() && Ug.forgetSurface()
            })),
            Zx = xx => {
              const px = xx.target;
              (0, wx.k)() && (0, rx.g)(px) && px.closest(qp) && (0, jx.g)() && (0, jx.o)(px)
            };
          document.addEventListener("focusout", Zx, !0);
          const {
            invalidate: Px,
            onScroll: Ux
          } = Ug.targets;
          return document.addEventListener("scroll", Ux, !0), window.addEventListener("resize", Px), () => {
            xx(), gx();
            for (const xx of bg) window.removeEventListener(xx, px, !0);
            document.removeEventListener("scroll", Ux, !0), document.removeEventListener("focusout", Zx, !0), window.removeEventListener("resize", Px), Ug.targets.disconnect()
          }
        })()), []), (0, tx.jsxs)(tx.Fragment, {
          children: [(0, tx.jsx)(Gx, {
            placer: Ug.ring,
            className: "InventorySlotCursorRing"
          }), gx.showing && !px && (0, tx.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Ex(gx).map((px => {
              let {
                actions: Zx,
                labelKey: Px
              } = px;
              return (0, tx.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Zx.map((xx => (0, tx.jsx)(oP, {
                  glyph: (0, kx.j)(xx)
                }, xx))), (0, tx.jsx)("span", {
                  children: xx(`controller:${Px}`)
                }), "inventoryDrop" === Px && gx.dropStackHold && (0, tx.jsx)(HP, {
                  hold: gx.dropStackHold
                })]
              }, Px)
            }))
          })]
        })
      },
      uP = [{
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
      iP = xx => Array.from(xx).map((xx => ({
        type: "char",
        char: xx,
        width: 1
      }))),
      rP = function(xx) {
        return {
          type: "command",
          command: xx,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      mP = [rP("page", 2), rP("otherPage"), rP("caretLeft"), rP("space", 3), rP("caretRight"), rP("close", 1.5), rP("submit", 1.5)],
      EP = [rP("page", 2), rP("otherPage"), rP("caretLeft"), rP("space", 2), rP("caretRight"), rP("newline"), rP("close", 1.5), rP("submit", 1.5)],
      jP = [
        [...iP("1234567890"), rP("backspace")], iP("qwertyuiop/"), iP("asdfghjkl'?"), [rP("shift", 2), ...iP("zxcvbnm,.")]
      ],
      RP = [
        [...iP("1234567890"), rP("backspace")], iP("!@#$%^&*()/"), iP('-_=+[]{};:"'), iP("~`|\\<>'\u20ac\xa3,.")
      ],
      AP = {
        letters: jP,
        accents: [
          [...iP("1234567890"), rP("backspace")], iP("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), iP("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [rP("shift", 2), ...iP("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: RP
      },
      xU = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      pU = (xx, px) => "letters" === xx ? px ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === xx ? "symbols" : "accents"
      },
      gU = function(xx, px) {
        const gx = ((xx, px) => [...AP[xx], px ? EP : mP])(xx, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === px) return gx;
        const Zx = Math.min(2, ZU(gx[0]) / px);
        return [Array.from({
          length: px
        }, ((xx, px) => ({
          type: "phrase",
          phraseIndex: px,
          width: Zx
        }))), ...gx]
      },
      ZU = xx => xx.reduce(((xx, px) => xx + px.width), 0),
      PU = xx => Math.max(...xx.map(ZU)),
      UU = (xx, px) => {
        const gx = xx[px.row];
        let Zx = (PU(xx) - ZU(gx)) / 2;
        for (let Px = 0; Px < px.col; Px++) Zx += gx[Px].width;
        return Zx + gx[px.col].width / 2
      },
      bU = (xx, px, gx) => {
        let Zx = 0,
          Px = 1 / 0;
        for (let Ux = 0; Ux < xx[px].length; Ux++) {
          const bx = Math.abs(UU(xx, {
            row: px,
            col: Ux
          }) - gx);
          bx < Px - 1e-9 && (Zx = Ux, Px = bx)
        }
        return Zx
      },
      FU = (xx, px) => {
        const gx = Math.max(0, Math.min(xx.length - 1, px.row));
        return {
          row: gx,
          col: Math.max(0, Math.min(xx[gx].length - 1, px.col))
        }
      },
      fU = (xx, px, gx) => "once" === xx && px - gx <= 400 ? "caps" : "off" === xx ? "once" : "off",
      zU = (xx, px) => "once" === xx && (xx => xx.toLowerCase() !== xx.toUpperCase())(px) ? "off" : xx,
      kU = (xx, px, gx) => {
        if ("symbols" === px || "off" === gx) return xx;
        const Zx = xx.toUpperCase();
        return 1 === Zx.length ? Zx : xx
      };
    var sU = gx(10987),
      aU = gx(11131);
    const wU = {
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
      NU = ["wk", "nameTag"],
      lU = xx => {
        const px = xx.target instanceof HTMLTextAreaElement && !NU.includes(xx.kind);
        return gU(xx.page, "chat" === xx.kind ? aU.e.length : 0, px)
      },
      IU = xx => {
        const px = xx.getBoundingClientRect(),
          gx = window.innerHeight,
          Zx = px.top + px.height / 2 < gx / 2 ? "bottom" : "top",
          Px = "bottom" === Zx ? gx - px.bottom - 6 : px.top - 6;
        return {
          placement: Zx,
          maxHeightPx: Math.min(.46 * gx, Math.max(.3 * gx, Px))
        }
      },
      cU = xx => {
        (0, Hg.g)(xx) ? (0, Hg.b)().close(): (xP.noteChosenStop(xx), xx.blur())
      };
    class vU {
      constructor(xx) {
        this.host = xx, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(xx, px) {
        this.phraseTexts = xx, this.phrasesFill = px
      }
      pressKey(xx) {
        const px = this.host.getState(),
          gx = lU(px),
          Zx = gx[xx.row][xx.col];
        this.host.setState({
          ...px,
          focus: xx,
          preferredX: UU(gx, xx)
        }), "char" === Zx.type ? this.typeChar(Zx.char) : "command" === Zx.type ? this.runCommand(Zx.command) : this.sendPhrase(Zx.phraseIndex)
      }
      runCommand(xx) {
        const px = this.host.getState();
        switch (xx) {
          case "backspace":
            (0, rx.d)(px.target);
            break;
          case "space":
            (0, rx.f)(px.target, " ");
            break;
          case "newline":
            (0, rx.f)(px.target, "\n");
            break;
          case "caretLeft":
            (0, rx.i)(px.target, -1);
            break;
          case "caretRight":
            (0, rx.i)(px.target, 1);
            break;
          case "shift": {
            const xx = performance.now();
            this.host.setState({
              ...px,
              shift: fU(px.shift, xx, this.lastShiftPressMs)
            }), this.lastShiftPressMs = xx;
            break
          }
          case "page":
          case "otherPage": {
            const gx = pU(px.page, px.accentsFirst)[xx];
            this.host.setState({
              ...px,
              page: gx,
              focus: FU(lU({
                ...px,
                page: gx
              }), px.focus)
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
            (0, Hg.g)(px.target) && (0, Hg.b)().selectNextChannel()
        }
      }
      submit() {
        var xx, px;
        const {
          target: gx
        } = this.host.getState();
        this.host.hide(), (0, Hg.g)(gx) ? (0, Hg.b)().submit() : (xP.noteChosenStop(gx), null === (xx = (px = (0, Hg.e)(gx)).submit) || void 0 === xx || xx.call(px), document.activeElement === gx && gx.blur())
      }
      close() {
        const {
          target: xx
        } = this.host.getState();
        this.host.hide(), cU(xx)
      }
      typeChar(xx) {
        const {
          target: px,
          page: gx,
          shift: Zx
        } = this.host.getState();
        (0, rx.f)(px, kU(xx, gx, Zx)), this.host.setState({
          ...this.host.getState(),
          shift: zU(Zx, xx)
        })
      }
      sendPhrase(xx) {
        if (this.phrasesFill) {
          const {
            target: px
          } = this.host.getState(), gx = this.phraseTexts[xx];
          gx && (px.setSelectionRange(0, px.value.length), (0, rx.f)(px, gx))
        } else aU.g.claim(performance.now()) && (this.host.hide(), (0, Hg.b)().sendLine(this.phraseTexts[xx]))
      }
    }
    var dU = gx(11011);
    const YU = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      qU = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class hU {
      constructor(xx, px) {
        this.host = xx, this.editor = px, this.lastDirection = null, this.navRepeat = new Nx.c((0, lx.b)(YU)), this.commandRepeats = new Map(uP.filter((xx => {
          let {
            repeats: px
          } = xx;
          return px
        })).map((xx => {
          let {
            command: px
          } = xx;
          return [px, (0, lx.b)(qU)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const xx of this.commandRepeats.values()) xx.reset()
      }
      onVisibleFrame(xx) {
        const px = performance.now();
        for (const {
            command: Px,
            action: Ux
          }
          of uP) {
          const gx = (0, kx.j)(Ux),
            Zx = this.commandRepeats.get(Px);
          if ((Zx ? Zx.update(xx.isHeld(gx), px) : xx.wasPressed(gx)) && (this.editor.runCommand(Px), !this.host.getState().visible)) return
        }
        if (xx.wasPressed((0, kx.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const gx = this.readNavDirection(xx);
        this.lastDirection = gx;
        const Zx = this.navRepeat.update(gx, px);
        Zx && this.navigate(Zx)
      }
      onHiddenFrame(xx, px) {
        var gx;
        if (xx.wasPressed((0, kx.j)("keyboardClose"))) return void cU(px);
        const Zx = (0, kx.j)("keyboardType");
        if (xx.wasPressed(Zx)) return sx.d.consumeButton(Zx), void this.host.open(px);
        const Px = this.readNavDirection(xx),
          Ux = null !== Px && Px !== this.lastDirection;
        if (this.lastDirection = Px, !Ux || (0, Hg.g)(px)) return;
        const bx = (null === (gx = sZ()) || void 0 === gx ? void 0 : gx.root.contains(px)) || null !== px.closest(".EntireInventoryWrapper");
        cU(px), bx && sx.d.handOffHeldInput()
      }
      navigate(xx) {
        const px = this.host.getState();
        if ("Up" === xx && 0 === px.focus.row && "chat" === px.kind) return (0, Hg.b)().stepHistory(), void this.host.setState({
          ...px
        });
        const gx = ((xx, px, gx, Zx) => {
          if ("Left" === gx || "Right" === gx) {
            const Zx = xx[px.row].length,
              Px = (px.col + ("Right" === gx ? 1 : -1) + Zx) % Zx,
              Ux = {
                row: px.row,
                col: Px
              };
            return {
              pos: Ux,
              preferredX: UU(xx, Ux)
            }
          }
          const Px = (px.row + ("Down" === gx ? 1 : -1) + xx.length) % xx.length;
          return {
            pos: {
              row: Px,
              col: bU(xx, Px, Zx)
            },
            preferredX: Zx
          }
        })(lU(px), px.focus, xx, px.preferredX);
        this.host.setState({
          ...px,
          focus: gx.pos,
          preferredX: gx.preferredX
        })
      }
      readNavDirection(xx) {
        for (const px of Nx.C)
          if (xx.isHeld(px)) return px;
        return (0, Nx.eb)((0, Nx.m)(xx.leftStick, (0, ax.h)().moveDeadzone))
      }
    }
    const nU = ["Up", "Down", "Left", "Right"],
      oU = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const LU = new class {
      constructor() {
        this.state = wU, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new vU(this), this.padInput = new hU(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(xx) {
        const px = xx.visible !== this.state.visible;
        this.state = xx;
        for (const gx of this.listeners) gx();
        px && zx.m.Ak(dU.b, xx.visible)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      install() {
        const xx = sx.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, rx.g)(document.activeElement),
            onFrame: xx => {
              this.onFrame(xx)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: xx => nU.includes(xx) || !this.state.visible && xx === (0, kx.j)("keyboardType")
          }),
          px = xx => {
            const px = xx.target;
            (0, rx.g)(px) && (px === this.pendingChatInput || (0, wx.k)() ? this.open(px) : this.state.visible && px !== this.state.target && (this.ownedField = null, this.hide()))
          },
          gx = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Zx = xx => {
            xx.isTrusted && this.state.visible && (xx => !xx.repeat && !oU.has(xx.key) && !(0, sU.c)(xx.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(xx.key))(xx) && this.hide()
          },
          Px = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...IU(this.state.target)
            })
          };
        document.addEventListener("focusin", px, !0), document.addEventListener("focusout", gx, !0), window.addEventListener("keydown", Zx, !0), window.addEventListener("resize", Px);
        const Ux = zx.m.subscribe(yP.e, (() => {
            this.openChat()
          })),
          bx = zx.m.subscribe(dU.c, (xx => {
            this.openForField(xx)
          }));
        return () => {
          xx(), document.removeEventListener("focusin", px, !0), document.removeEventListener("focusout", gx, !0), window.removeEventListener("keydown", Zx, !0), window.removeEventListener("resize", Px), zx.m.unsubscribe(Ux), zx.m.unsubscribe(bx), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const xx = (0, Hg.b)();
        xx ? document.activeElement !== xx.input ? (this.clearPendingChat(), this.pendingChatInput = xx.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), xx.open()) : this.open(xx.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(xx) {
        (0, rx.g)(xx) ? (document.activeElement !== xx && xx.focus(), document.activeElement === xx && this.open(xx)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", xx)
      }
      open(xx) {
        var px;
        if (this.clearPendingChat(), this.ownedField = xx, this.state.visible && this.state.target === xx) return;
        this.restoreInputMode(), (0, rx.m)(xx), this.savedInputMode = xx.getAttribute("inputmode"), xx.setAttribute("inputmode", "none");
        const gx = {
          ...wU,
          visible: !0,
          target: xx,
          kind: (0, Hg.g)(xx) ? "chat" : null !== (px = (0, Hg.e)(xx).kind) && void 0 !== px ? px : null,
          accentsFirst: (Zx = dP.g.get().getCurrentLanguageCode(), xU.has(Zx)),
          ...IU(xx)
        };
        var Zx;
        const Px = lU(gx),
          Ux = ((xx, px) => {
            for (let gx = 0; gx < xx.length; gx++) {
              const Zx = xx[gx].findIndex((xx => "char" === xx.type && xx.char === px));
              if (-1 !== Zx) return {
                row: gx,
                col: Zx
              }
            }
            return null
          })(Px, "q");
        this.padInput.reset(), this.setState({
          ...gx,
          focus: Ux,
          preferredX: UU(Px, Ux)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(wU))
      }
      onFrame(xx) {
        if (this.releaseLostField()) return;
        const px = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(xx) : (0, rx.g)(px) && this.padInput.onHiddenFrame(xx, px)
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
    var TU = gx(11133),
      CU = gx(4788);
    const HU = new Map(uP.map((xx => {
        let {
          command: px,
          action: gx
        } = xx;
        return [px, gx]
      }))),
      BU = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      eU = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        wk: "controller:keyboardTargetBookTitle"
      },
      XU = xx => {
        const px = (() => {
          const [, xx] = (0, Qx.useReducer)((xx => xx + 1), 0);
          return xx
        })();
        (0, Qx.useEffect)((() => {
          if (!xx) return;
          const gx = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Px of gx) xx.addEventListener(Px, px);
          document.addEventListener("selectionchange", px);
          const Zx = new MutationObserver(px);
          return Zx.observe(xx, {
            attributeFilter: ["placeholder"]
          }), () => {
            Zx.disconnect();
            for (const Zx of gx) xx.removeEventListener(Zx, px);
            document.removeEventListener("selectionchange", px)
          }
        }), [xx, px])
      },
      yU = xx => {
        xx.preventDefault()
      },
      DU = xx => {
        "mouse" !== xx.pointerType && xx.preventDefault()
      },
      JU = () => {
        var xx;
        const {
          t: px
        } = (0, Px.D)(), gx = (() => {
          const [xx, px] = (0, Qx.useState)(LU.getState());
          return (0, Qx.useEffect)((() => LU.subscribe((() => {
            px(LU.getState())
          }))), []), xx
        })(), Zx = (0, wx.z)(), Ux = (0, Qx.useRef)(null);
        (0, ax.n)(), (0, wx.B)(), (0, Qx.useEffect)((() => {
          const xx = LU.install(),
            px = null;
          return () => {
            xx(), null === px || void 0 === px || px()
          }
        }), []);
        const bx = (0, TU.s)(),
          Fx = gx.visible && "chat" === gx.kind ? gx.target : null;
        XU(Fx);
        const fx = null !== (xx = null === Fx || void 0 === Fx ? void 0 : Fx.value) && void 0 !== xx ? xx : "",
          zx = (0, aU.b)(fx, fx.startsWith("/") ? (0, CU.e)() : [], aU.e.length),
          sx = fx.startsWith("/"),
          Nx = sx ? aU.e.map(((xx, px) => {
            var gx;
            return null !== (gx = zx[px]) && void 0 !== gx ? gx : ""
          })) : bx;
        if ((0, Qx.useEffect)((() => {
            LU.editor.setPhraseRow(Nx, sx)
          })), (0, Qx.useEffect)((() => {
            const xx = Ux.current;
            if (xx) return xx.addEventListener("touchstart", yU, {
              passive: !1
            }), () => {
              xx.removeEventListener("touchstart", yU)
            }
          }), [gx.visible]), !gx.visible) return null;
        const lx = lU(gx),
          Ix = PU(lx),
          cx = xx => "char" === xx.type ? kU(xx.char, gx.page, gx.shift) : "phrase" === xx.type ? Nx[xx.phraseIndex] : (xx => {
            switch (xx) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === gx.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return BU[pU(gx.page, gx.accentsFirst)[xx]];
              case "space":
                return px("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return px("chat" === gx.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(xx.command),
          vx = xx => {
            LU.editor.pressKey(xx)
          };
        return (0, tx.jsxs)("div", {
          ref: Ux,
          className: Wx()(Hg.n, "top" === gx.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: gx.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": lx.length,
            "--pad-keyboard-height": `${gx.maxHeightPx}px`
          },
          onPointerDown: DU,
          onMouseDown: yU,
          children: [(0, tx.jsx)(QU, {
            target: gx.target,
            label: gx.kind ? px(eU[gx.kind]) : gx.target.placeholder || px("controller:keyboardTargetText")
          }), (0, tx.jsx)("div", {
            className: "PadKeyboardRows",
            children: lx.map(((xx, px) => (0, tx.jsx)("div", {
              className: Wx()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === xx[0].type
              }),
              children: xx.map(((xx, Px) => {
                const Ux = Zx && gx.focus.row === px && gx.focus.col === Px,
                  bx = "command" === xx.type ? HU.get(xx.command) : void 0;
                return (0, tx.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: xx.width / Ix * 100 + "%"
                  },
                  children: (0, tx.jsxs)("div", {
                    className: Wx()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Ux,
                      PadKeyboardKeyCommand: "command" === xx.type,
                      PadKeyboardKeyPhrase: "phrase" === xx.type,
                      PadKeyboardKeyActive: "command" === xx.type && "shift" === xx.command && "off" !== gx.shift,
                      PadKeyboardKeySubmit: "command" === xx.type && "submit" === xx.command
                    }),
                    role: "button",
                    onClick: () => {
                      vx({
                        row: px,
                        col: Px
                      })
                    },
                    onTouchEnd: xx => {
                      var gx, Zx;
                      xx.preventDefault(), gx = xx.changedTouches[0], Zx = xx.currentTarget.getBoundingClientRect(), gx && gx.clientX >= Zx.left && gx.clientX <= Zx.right && gx.clientY >= Zx.top && gx.clientY <= Zx.bottom && vx({
                        row: px,
                        col: Px
                      })
                    },
                    children: [(0, tx.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: cx(xx)
                    }), Zx && bx && (0, tx.jsx)(oP, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, kx.j)(bx)
                    })]
                  })
                }, Px)
              }))
            }, px)))
          })]
        })
      },
      QU = xx => {
        let {
          target: px,
          label: gx
        } = xx;
        XU(px);
        const Zx = (0, Qx.useRef)(null),
          Px = (0, Qx.useRef)(null),
          Ux = px instanceof HTMLTextAreaElement;
        (0, Qx.useLayoutEffect)((() => {
          const xx = Zx.current,
            px = Px.current;
          Ux ? xx.scrollTop = px.offsetTop - xx.clientHeight / 2 : xx.scrollLeft = px.offsetLeft - xx.clientWidth / 2
        }));
        const {
          value: bx,
          start: Fx,
          end: fx
        } = (0, rx.o)(px), zx = "password" === px.type ? "\u2022".repeat(bx.length) : bx;
        return (0, tx.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, tx.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: gx
          }), (0, tx.jsxs)("div", {
            ref: Zx,
            className: Wx()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Ux
            }),
            children: [(0, tx.jsx)("span", {
              children: zx.slice(0, Fx)
            }), (0, tx.jsx)("span", {
              ref: Px,
              className: "PadKeyboardCaret"
            }), Fx !== fx && (0, tx.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: zx.slice(Fx, fx)
            }), (0, tx.jsx)("span", {
              children: zx.slice(fx)
            }), 0 === zx.length && px.placeholder && px.placeholder !== gx && (0, tx.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: px.placeholder
            })]
          })]
        })
      };
    var KU = gx(1715),
      WU = gx(5478);
    const tU = function() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return px.map(kx.j)
      },
      OU = (xx, px) => {
        const gx = ug(xx);
        return gx ? [{
          glyphs: [gx],
          labelKey: px
        }] : []
      },
      VU = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      MU = "--pad-hint-bar-clearance",
      GU = "[data-pad-hint-bar-avoid]",
      SU = xx => {
        const px = [];
        for (const gx of xx)(0, Rx.s)(gx) && px.push(gx.getBoundingClientRect());
        return px
      },
      uU = xx => {
        if (!xx) return null;
        const px = sZ(),
          gx = px ? SU(((xx, px) => {
            const gx = xx.closest(GU);
            return gx ? [gx] : ("popup" === px ? document : xx).querySelectorAll(GU)
          })(px.root, px.layer.kind)) : [],
          Zx = !px || px.root.hasAttribute("data-pad-shows-hud");
        if (((0, WU.i)(null === px || void 0 === px ? void 0 : px.layer.kind, (0, WU.m)()) || Zx) && gx.push(...SU(document.querySelectorAll(VU.join(",")))), 0 === gx.length) return null;
        const {
          width: Px,
          height: Ux
        } = xx.getBoundingClientRect(), bx = window.innerHeight - 8, Fx = (0, WU.q)(bx, {
          width: Px,
          height: Ux
        }, window.innerWidth / 2, gx, 8);
        return Fx === bx ? null : Math.round(window.innerHeight - Fx)
      },
      iU = xx => {
        const px = document.documentElement.style,
          gx = xx ? `${Math.round(window.innerHeight-xx.getBoundingClientRect().top)}px` : "";
        px.getPropertyValue(MU) !== gx && (gx ? px.setProperty(MU, gx) : px.removeProperty(MU))
      },
      rU = () => {
        const {
          t: xx
        } = (0, Px.D)(), {
          hideButtonHints: px
        } = (0, ax.n)(), gx = (0, wx.z)(), [Zx, Ux] = (0, Qx.useState)(!1), [bx, zx] = (0, Qx.useState)([]), [lx, Ix] = (0, Qx.useState)(null), cx = (0, Qx.useRef)(null), vx = (0, Qx.useRef)(null);
        (0, vP.g)(dU.b, (xx => {
          Ux(xx)
        })), (0, vP.g)(WU.p, (() => {
          var xx;
          null === (xx = vx.current) || void 0 === xx || xx.call(vx)
        }));
        const dx = gx && !px && !Zx;
        return (0, Qx.useEffect)((() => {
          if (!dx) return;
          let xx = null;
          const px = () => {
            const px = (() => {
                var xx;
                const px = sx.d.getActiveConsumerName(),
                  gx = (0, WU.f)();
                if (gx) {
                  const xx = (0, kx.j)(gx),
                    px = "emoteWheel" === gx && "wheel" === (0, ax.h)().emoteButton || !(0, Nx.J)(sx.d.getLastFrame().values, xx) ? {
                      glyphs: tU("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [xx],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, kx.v)(xx)],
                    labelKey: "controller:wheelChoose"
                  }, px, {
                    glyphs: tU("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Zx = sZ();
                if (!Zx || "focus" !== px && "cursor" !== px) return (0, WU.b)(kx.j);
                const Px = [],
                  Ux = {
                    glyphs: tU("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  bx = (0, Sx.x)(Zx.root),
                  Fx = bx ? !(0, Rx.x)(bx) : Boolean(Zx.layer.close),
                  zx = !bx && Zx.layer.closeLabelKey ? Zx.layer.closeLabelKey : Ux.labelKey,
                  wx = Fx ? [{
                    ...Ux,
                    labelKey: zx
                  }] : [],
                  lx = Xg(Zx.layer.kind) ? [{
                    glyphs: tU("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === px) return Px.push({
                  glyphs: tU("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Px.push({
                  glyphs: tU("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Px.push(...wx), Px.push(...lx), Px.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), TZ() && Px.push({
                  glyphs: tU("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Px;
                const Ix = xP.getFocused();
                Ix && (0, XZ.d)(Ix) ? Px.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Ix && (0, Sx.F)(Ix) ? Px.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Px.push({
                  glyphs: tU("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const cx = Ix ? null === (xx = wg(Ix)) || void 0 === xx ? void 0 : xx.dataset.padSecondary : void 0;
                cx && Px.push({
                  glyphs: tU("menuSecondary"),
                  labelKey: cx
                }), Px.push(...null !== Ix && void 0 !== Ix && Ix.closest("[data-pad-friends-column]") ? [Ux] : wx), Px.push(...lx);
                const vx = "home" === Zx.layer.kind;
                mg(Zx.root) || !Kg(Zx.root) && !Eg(Zx) ? vx && Px.push({
                  glyphs: tU("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Px.push({
                  glyphs: tU("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), vx && (Px.push(...OU("inventory", "controller:menusFriends")), cx || Px.push({
                  glyphs: tU("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Px.push(...OU("pause", "controller:menusSettings")), Px.push(...OU("leaderboard", "controller:menusNotifications")));
                const dx = fx.e.get("openEverythingMenuName");
                return "inGame" === fx.e.get("gameState") && "popup" !== Zx.layer.kind && null !== dx && ((0, zg.n)(dx) ? Px.push(...OU("leaderboard", "controller:menusClose")) : dx !== fg.k.LOBBY_LEADERBOARD && Px.push(...OU("leaderboard", "controller:menusLobby"))), Px.push({
                  glyphs: tU("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Px
              })(),
              gx = uU(cx.current),
              Zx = ((xx, px) => `${xx.map((xx=>`${xx.glyphs.join("+")}:${xx.labelKey}`)).join("|")}@${px}`)(px, gx);
            Zx !== xx && (xx = Zx, (0, Fx.unstable_batchedUpdates)((() => {
              zx(px), Ix(gx)
            }))), iU(cx.current)
          };
          px(), vx.current = px;
          const gx = requestAnimationFrame(px),
            Zx = setInterval(px, 150);
          return () => {
            vx.current = null, cancelAnimationFrame(gx), clearInterval(Zx), iU(null)
          }
        }), [dx]), (0, Qx.useLayoutEffect)((() => {
          if (!dx) return;
          if (0 === bx.length) return void iU(null);
          const xx = uU(cx.current);
          xx === lx ? iU(cx.current) : Ix(xx)
        }), [dx, bx, lx]), dx && 0 !== bx.length ? (0, tx.jsx)("div", {
          ref: cx,
          className: "PadButtonHintBar SmallTextBold",
          style: null === lx ? void 0 : {
            bottom: lx
          },
          "aria-hidden": !0,
          children: bx.map((px => (0, tx.jsxs)("div", {
            className: "PadButtonHint",
            children: [px.glyphs.map((xx => (0, tx.jsx)(oP, {
              glyph: xx,
              className: "PadButtonHintGlyph"
            }, xx))), (0, tx.jsx)("span", {
              children: xx(px.labelKey)
            })]
          }, px.labelKey)))
        }) : null
      };
    var mU = gx(2166);
    const EU = [Rx.d, "label", "[data-pad-slider]"].join(","),
      jU = "data-pad-cursor-probe",
      RU = xx => {
        var px;
        const gx = (xx => {
          const px = [];
          for (let Zx = xx; Zx && Zx !== document.body && Zx !== document.documentElement && (px.push(Zx), !(px.length > 8)); Zx = Zx.parentElement);
          const gx = document.documentElement.classList.contains(wx.r) ? px[px.length - 1] : void 0;
          null === gx || void 0 === gx || gx.setAttribute(jU, "");
          try {
            return px.map((xx => ({
              element: xx,
              cursor: getComputedStyle(xx).cursor
            })))
          } finally {
            null === gx || void 0 === gx || gx.removeAttribute(jU)
          }
        })(xx);
        if ("pointer" !== (null === (px = gx[0]) || void 0 === px ? void 0 : px.cursor)) return null;
        let Zx = 0;
        for (; Zx + 1 < gx.length && "pointer" === gx[Zx + 1].cursor;) Zx++;
        return gx[Zx].element
      },
      AU = (xx, px, gx, Zx) => {
        const Px = Zx.root.contains(xx) ? Zx.root : null;
        for (let Ux = xx; Ux && Ux !== document.body && Ux !== document.documentElement; Ux = Ux.parentElement) {
          if (Ux instanceof HTMLElement && Tx(Ux, px) && Xx(Ux, px, gx)) return Ux;
          if (Ux === Px) break
        }
        return "home" === Zx.layer.kind || "gamePage" === Zx.layer.kind ? ((xx, px) => {
          const gx = document.scrollingElement;
          return gx instanceof HTMLElement && ![document.documentElement, document.body].some((px => {
            const gx = getComputedStyle(px),
              Zx = "y" === xx ? gx.overflowY : gx.overflowX;
            return "hidden" === Zx || "clip" === Zx
          })) && Xx(gx, xx, px) ? gx : null
        })(px, gx) : null
      };
    const xb = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, lx.b)(Nx.x), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const xx = sx.d.register({
              name: "cursor",
              isActive: () => "cursor" === CZ(),
              onFrame: xx => {
                this.onFrame(xx)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: xx => (0, sx.h)(xx) || xx === (0, kx.j)("menuConfirm") && (0, Sx.J)((0, wx.d)())
            }),
            px = (0, ZZ.m)((xx => {
              const px = xx.getRoot();
              px && this.layerPoints.delete(px), px === this.layerRoot && (this.layerRoot = null)
            })),
            gx = zx.m.subscribe("appManagerUpdated|activeInputDevice", (xx => {
              "gamepad" !== xx && this.active && !this.hidden && this.hide()
            }));
          return () => {
            xx(), px(), zx.m.unsubscribe(gx), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, wx.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Ak()
        }
        activate(xx) {
          this.active = !0, this.hidden = !1;
          const px = nZ();
          !px || px.root && px.root !== xx.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(xx), this.jumpTo(px.point))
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
          }, this.Ak())
        }
        onFrame(xx) {
          const px = sZ();
          if (!px) return;
          if (this.active || this.activate(px), this.followPage(px)) return;
          this.followLayer(px);
          const gx = xx.wokeDevice ? (0, wx.d)() : null;
          if (gx && this.jumpTo(gx), !(0, wx.k)()) return void this.hide();
          const Zx = (0, kx.j)("menuToggleCursor");
          if (xx.wasPressed(Zx)) return sx.d.consumeButton(Zx), void hZ(this.getHandoff(null));
          if (this.handBackToFocus(xx)) return;
          const Px = (0, kx.j)("menuConfirm"),
            Ux = (0, kx.j)("menuSecondary");
          if (xx.wasPressed((0, kx.j)("menuBack"))) return (0, Sx.j)(px.root) || (0, Sx.e)(px.root) || aZ(), void this.Ak();
          if (Ag(null, xx, px)) return xx.wasReleased(Px) && this.press && (this.updateHit(!1), this.updateConfirm(xx, Px)), void this.Ak();
          if (document.pointerLockElement) return void this.hide();
          const bx = HZ() ? {
              x: 0,
              y: 0
            } : (xx => {
              const px = (xx, px) => (xx ? 1 : 0) - (px ? 1 : 0);
              return {
                x: px(xx.isHeld("Right"), xx.isHeld("Left")),
                y: px(xx.isHeld("Down"), xx.isHeld("Up"))
              }
            })(xx),
            Fx = (0, ax.h)().moveDeadzone,
            fx = ((xx, px) => {
              const gx = (0, Nx.m)(xx, Yx(px));
              return Math.hypot(gx.x, gx.y)
            })(xx.leftStick, Fx) > 0 || 0 !== bx.x || 0 !== bx.y;
          if (this.hidden) {
            const px = xx.wasPressed(Px),
              gx = xx.wasPressed(Ux);
            if (!fx && !nx(xx.rightStick) && !px && !gx && !xx.wokeDevice) return void this.Ak();
            if (this.hidden = !1, this.updateHit(!1), px || gx) return px && (this.press = {
              kind: "ignored"
            }, xx.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Ak()
          }
          this.movePendingPageStart(fx);
          const zx = this.getPoint();
          this.state = hx(this.state, {
            stick: xx.leftStick,
            moveDeadzone: Fx,
            dpad: bx,
            dtMs: xx.dtMs,
            cursorSpeedPercent: (0, ax.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const lx = this.state.x !== zx.x || this.state.y !== zx.y,
            Ix = [Px, Ux].some((px => xx.wasPressed(px) || xx.wasReleased(px)));
          (lx || Ix || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(lx), this.updateConfirm(xx, Px), this.updateSecondary(xx, Ux), this.updateScroll(xx, px), this.Ak()
        }
        followPage(xx) {
          const px = "home" === xx.layer.kind || "gamePage" === xx.layer.kind,
            gx = this.page;
          if (this.page = px ? {
              key: (0, ZZ.p)(xx.layer),
              root: xx.root
            } : null, !this.page || !gx || gx.root !== xx.root || gx.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(xx), "hybrid" === qZ()) return vZ = null, IZ = null, dZ.lock(), !0;
          const {
            key: Zx
          } = this.page;
          return this.pendingPageStart = {
            root: xx.root,
            key: Zx,
            returning: xP.notePageEnteredByCursor(Zx),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(xx) {
          const px = this.pendingPageStart;
          if (!px) return;
          if (xx || px.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const gx = px.returning ? xP.recallStop(px.root, px.key) : null;
          if (!gx && px.returning && performance.now() - px.enteredAtMs < 1e3) return;
          const Zx = null !== gx && void 0 !== gx ? gx : xP.pickInitial(px.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: px.enteredAtMs
          });
          Zx && (this.pendingPageStart = null, this.jumpTo((0, Sx.z)(Zx)))
        }
        setLayer(xx) {
          this.layerRoot = xx.root, this.layerOrder = xx.order
        }
        followLayer(xx) {
          var px;
          if (xx.root === this.layerRoot) return;
          null !== (px = this.layerRoot) && void 0 !== px && px.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const gx = this.layerPoints.get(xx.root),
            Zx = gx && xx.order <= this.layerOrder ? gx : xP.getLayerStartPoint(xx.root);
          this.setLayer(xx), this.jumpTo(Zx)
        }
        getHandoff(xx) {
          var px;
          return {
            point: this.getPoint(),
            element: null !== (px = this.interactive) && void 0 !== px ? px : this.findDraggedSliderNearby(),
            direction: xx
          }
        }
        findDraggedSliderNearby() {
          const xx = this.draggedSlider;
          if (null === xx || void 0 === xx || !xx.isConnected) return null;
          const px = xx.getBoundingClientRect(),
            {
              y: gx
            } = this.getPoint();
          return gx >= px.top - 40 && gx <= px.bottom + 40 ? xx : null
        }
        handBackToFocus(xx) {
          if (!HZ()) return !1;
          const px = Nx.C.find((px => xx.wasPressed(px)));
          return !!px && (gx = this.getHandoff(px), vZ = NZ(gx), IZ = null, dZ.lock(), sx.d.handOffHeldInput(), !0);
          var gx
        }
        getAssistContext() {
          const xx = this.interactive;
          if (null === xx || void 0 === xx || !xx.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const px = xx.getBoundingClientRect();
          if (px.width > .4 * window.innerWidth || px.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const gx = (0, ax.h)().cursorMagnetism && !(0, mU.c)(xx) && !xx.closest("[data-pad-slider]"),
            Zx = this.magnet && this.magnet !== xx && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : px;
          return {
            overInteractive: !0,
            magnetTarget: gx ? {
              x: Zx.left + Zx.width / 2,
              y: Zx.top + Zx.height / 2
            } : null
          }
        }
        updateHit(xx) {
          this.lastHitTestMs = performance.now();
          const px = this.getPoint(),
            gx = document.elementFromPoint(px.x, px.y),
            Zx = gx && !(0, cx.s)(gx) && (xx => {
              var px;
              const gx = sZ();
              return !(gx && !gx.root.contains(xx) && !xx.closest(".tooltip-container")) || !(null !== (px = document.getElementById("root")) && void 0 !== px && px.contains(xx))
            })(gx) ? gx : null;
          if (Zx !== this.hit) return (0, Sx.o)(this.hit, Zx, px), this.hit = Zx, void this.setInteractive(Zx ? (xx => {
            const px = xx.closest(EU);
            if (px) {
              var gx, Zx;
              const xx = null !== (gx = null === (Zx = px.parentElement) || void 0 === Zx ? void 0 : Zx.closest("[data-pad-focusable]")) && void 0 !== gx ? gx : px;
              return (0, Rx.x)(xx) ? {
                element: null,
                magnet: null
              } : {
                element: xx,
                magnet: px
              }
            }
            const Px = RU(xx);
            return {
              element: Px,
              magnet: Px
            }
          })(Zx) : {
            element: null,
            magnet: null
          });
          xx && Zx && (0, Sx.o)(Zx, Zx, px)
        }
        setInteractive(xx) {
          let {
            element: px,
            magnet: gx
          } = xx;
          this.interactive = px, this.magnet = gx
        }
        clearHover() {
          this.hit && (0, Sx.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const xx = this.hit;
          if (!xx || (0, Sx.F)(xx)) return {
            kind: "ignored"
          };
          const px = (0, XZ.d)(xx),
            gx = xx.closest("[data-pad-slider]");
          return px && gx ? {
            kind: "slider",
            slider: gx,
            adjuster: px
          } : ((0, Sx.s)(xx, this.getPoint()), {
            kind: "pointer",
            target: xx
          })
        }
        applySliderFraction(xx) {
          var px;
          const gx = xx.slider.getBoundingClientRect(),
            Zx = gx.height > gx.width,
            Px = null === (px = xx.slider.querySelector("[data-pad-slider-handle]")) || void 0 === px ? void 0 : px.getBoundingClientRect(),
            Ux = Px ? Zx ? Px.height : Px.width : 0,
            bx = (Zx ? gx.height : gx.width) - Ux;
          if (bx <= 0) return;
          const Fx = Zx ? gx.bottom - Ux / 2 - this.state.y : this.state.x - gx.left - Ux / 2;
          xx.adjuster.setFraction(Math.max(0, Math.min(1, Fx / bx)))
        }
        updateConfirm(xx, px) {
          xx.wasPressed(px) && (this.press = xx.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const gx = this.press;
          if (!gx) return;
          if (xx.isHeld(px)) return "slider" === gx.kind && this.applySliderFraction(gx), void this.updateRepeat();
          this.press = null;
          const Zx = this.repeated;
          if (this.endRepeat(), !xx.wasReleased(px)) return void this.endPressWithoutClick(gx);
          const Px = this.getPoint(),
            Ux = this.hit;
          if ("slider" === gx.kind && gx.adjuster.endDrag(), "pointer" === gx.kind) {
            const xx = null !== Ux && void 0 !== Ux ? Ux : gx.target.isConnected ? gx.target : null;
            xx && (0, Sx.t)(xx, Px);
            const px = Ux && gx.target.isConnected && !Zx ? ((xx, px) => {
              for (let gx = xx; gx; gx = gx.parentElement)
                if (gx.contains(px)) return gx;
              return null
            })(gx.target, Ux) : null;
            px && (xP.noteCursorActivation(px), (0, cx.f)(px, new MouseEvent("click", (0, Sx.O)(Px, 0, 0))), (0, Sx.i)(px), (0, Sx.M)(px) && (0, Sx.K)(px))
          }
        }
        beginRepeat() {
          var xx, px, gx;
          const Zx = null !== (xx = null === (px = this.hit) || void 0 === px ? void 0 : px.closest("[data-pad-repeat]")) && void 0 !== xx ? xx : null;
          this.repeatStop = Zx, this.repeatKey = null !== (gx = null === Zx || void 0 === Zx ? void 0 : Zx.getAttribute("data-pad-repeat")) && void 0 !== gx ? gx : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const xx = this.repeatStop;
          if (!xx) return;
          const px = this.hit;
          xx.isConnected && !(0, Rx.x)(xx) && xx.getAttribute("data-pad-repeat") === this.repeatKey && px && xx.contains(px) ? xx.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, xP.noteCursorActivation(xx), (0, cx.f)(xx, new MouseEvent("click", (0, Sx.O)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(xx) {
          "slider" === xx.kind && xx.adjuster.endDrag(), "pointer" === xx.kind && xx.target.isConnected && (0, Sx.t)(xx.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(xx, px) {
          xx.wasPressed(px) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !xx.isHeld(px) && (this.secondaryArmed = !1, xx.wasReleased(px) && this.hit && (0, Sx.n)(this.hit, this.getPoint(), 2))
        }
        updateScroll(xx, px) {
          const gx = ox(xx.rightStick, xx.dtMs);
          if (0 === gx.x && 0 === gx.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + gx.x,
            y: this.scrollRemainder.y + gx.y
          };
          const Zx = Math.trunc(this.scrollRemainder.x),
            Px = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Zx,
            y: this.scrollRemainder.y - Px
          };
          const Ux = this.hit;
          if (!Ux) return;
          let bx = !1;
          if (0 !== Px) {
            const xx = AU(Ux, "y", Px > 0 ? 1 : -1, px);
            xx && (xx.scrollBy({
              top: Px,
              behavior: "instant"
            }), bx = !0)
          }
          if (0 !== Zx) {
            const xx = AU(Ux, "x", Zx > 0 ? 1 : -1, px);
            xx && (xx.scrollBy({
              left: Zx,
              behavior: "instant"
            }), bx = !0)
          }
          bx && (this.lastHitTestMs = -1 / 0)
        }
        Ak() {
          ix.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      pb = () => {
        const xx = (0, Qx.useMemo)((() => new Mx), []),
          px = (0, wx.z)();
        return (0, Qx.useEffect)((() => {
          if (!px) return;
          let gx = 0,
            Zx = {
              of: null,
              atMs: 0,
              list: []
            };
          const Px = document.getElementsByClassName(BZ),
            Ux = xx => {
              for (const px of [...Px]) px !== xx && px.classList.remove(BZ)
            },
            bx = () => {
              var px;
              gx = requestAnimationFrame(bx);
              const Px = (() => {
                const xx = xP.getFocused();
                if (xP.isActive() && null !== xx && void 0 !== xx && xx.isConnected) return xx;
                const px = xb.getHighlighted();
                return null !== px && void 0 !== px && px.isConnected ? px : null
              })();
              Ux(Px), Px && !Px.classList.contains(BZ) && Px.classList.add(BZ);
              const Fx = null !== (px = null === Px || void 0 === Px ? void 0 : Px.closest("[data-pad-reticle-box]")) && void 0 !== px ? px : Px;
              xx.show(Fx ? ((xx, px) => {
                let gx = xx.left,
                  Zx = xx.top,
                  Px = xx.right,
                  Ux = xx.bottom;
                for (const bx of px) {
                  if (!bx) continue;
                  const xx = Dx(bx);
                  gx = Math.max(gx, xx.left), Zx = Math.max(Zx, xx.top), Px = Math.min(Px, xx.right), Ux = Math.min(Ux, xx.bottom)
                }
                return Px <= gx || Ux <= Zx ? null : {
                  left: gx,
                  top: Zx,
                  width: Px - gx,
                  height: Ux - Zx
                }
              })(Fx.getBoundingClientRect(), (xx => {
                const px = performance.now();
                return (Zx.of !== xx || px - Zx.atMs > 500) && (Zx = {
                  of: xx,
                  atMs: px,
                  list: [Cx(xx, "y"), Cx(xx, "x")]
                }), Zx.list
              })(Fx)) : null)
            };
          return gx = requestAnimationFrame(bx), () => {
            cancelAnimationFrame(gx), Ux(null), xx.hide()
          }
        }), [px, xx]), (0, tx.jsx)(Gx, {
          placer: xx,
          className: "PadFocusRing"
        })
      },
      gb = (xx, px) => {
        xx.style.transform = `translate3d(${px.x}px, ${px.y}px, 0)`, xx.classList.toggle("Visible", px.visible), xx.classList.toggle("Pressed", px.pressed)
      },
      Zb = () => {
        const xx = (0, Qx.useRef)(null);
        return (0, Qx.useEffect)((() => {
          const px = ix.subscribe((px => {
            xx.current && gb(xx.current, px)
          }));
          return xx.current && gb(xx.current, ix.get()), px
        }), []), (0, tx.jsx)("div", {
          ref: xx,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, tx.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Pb = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Ub = "PadOverThirdParty",
      bb = new Set(Pb.map((xx => xx.id))),
      Fb = () => {
        const xx = Pb.map((xx => {
            let {
              id: px,
              find: gx,
              startSelectors: Zx
            } = xx;
            return (0, ZZ.n)({
              id: px,
              kind: "popup",
              getRoot: () => {
                const xx = gx(),
                  px = xx ? ((xx, px) => {
                    var gx;
                    for (const Zx of px) {
                      const px = xx.querySelector(Zx);
                      if (px) return px
                    }
                    return null !== (gx = [...xx.querySelectorAll("button")].find((xx => !xx.matches(".fc-cta-consent")))) && void 0 !== gx ? gx : null
                  })(xx, Zx) : null;
                if (xx && px && !px.hasAttribute("data-pad-default-focus")) {
                  for (const px of xx.querySelectorAll("[data-pad-default-focus]")) px.removeAttribute("data-pad-default-focus");
                  for (const px of xx.querySelectorAll("[data-pad-hint-bar-avoid]")) px.removeAttribute("data-pad-hint-bar-avoid");
                  px.setAttribute("data-pad-default-focus", ""), ((xx, px) => {
                    let gx = xx;
                    for (let Zx = xx.parentElement; Zx && px.contains(Zx) && !(Zx.getBoundingClientRect().height >= window.innerHeight / 2); Zx = Zx.parentElement) gx = Zx;
                    return gx
                  })(px, xx).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return xx
              },
              close: null,
              memoryKey: null
            })
          })),
          px = document.documentElement,
          gx = bx.g.onFrame((() => {
            const xx = (0, wx.k)() ? sZ() : null,
              gx = !!xx && (Zx = xx.layer, bb.has(Zx.id));
            var Zx;
            px.classList.contains(Ub) !== gx && px.classList.toggle(Ub, gx)
          }));
        return () => {
          for (const px of xx) px();
          gx(), px.classList.remove(Ub)
        }
      },
      fb = "PadLargePointer",
      zb = () => {
        (0, Qx.useEffect)((() => {
          const xx = (0, cx.l)(document.body),
            px = xP.install(),
            gx = xb.install(),
            Zx = Fb();
          return () => {
            xx(), px(), gx(), Zx()
          }
        }), []);
        const {
          largePointer: xx
        } = (0, ax.n)(), px = (0, KU.w)() && xx;
        return (0, Qx.useEffect)((() => {
          if (px) return document.documentElement.classList.add(fb), () => {
            document.documentElement.classList.remove(fb)
          }
        }), [px]), (0, Fx.createPortal)((0, tx.jsxs)(tx.Fragment, {
          children: [(0, tx.jsx)(rU, {}), (0, tx.jsx)(pb, {}), (0, tx.jsx)(Zb, {})]
        }), document.body)
      };
    var kb = gx(11135),
      sb = gx(11160),
      ab = gx(11144);
    gx(11169);
    const wb = (xx, px) => {
        const [gx, Zx] = (0, Qx.useState)(!1), [Px, Ux] = (0, Qx.useState)(null), bx = (0, Qx.useRef)(null), Fx = (0, Qx.useCallback)((xx => {
          bx.current = xx, Ux(xx)
        }), []), fx = (0, Qx.useCallback)((() => {
          Zx(!1), Fx(null)
        }), [Fx]), kx = (0, Qx.useCallback)((() => {
          Zx(!0)
        }), []), sx = (0, Qx.useCallback)(((xx, px) => {
          Fx((0, ab.E)(xx, px, bx.current))
        }), [Fx]);
        (0, Qx.useLayoutEffect)((() => (px(gx), (0, WU.v)(xx, gx), zx.m.Ak(WU.p), () => {
          px(!1), (0, WU.v)(xx, !1), zx.m.Ak(WU.p)
        })), [gx, xx, px]), (0, vP.g)("appManagerUpdated|activeInputDevice", (xx => {
          "gamepad" !== xx && fx()
        })), (0, vP.g)("appManagerUpdated|gameState", (xx => {
          "inGame" !== xx && fx()
        }));
        const ax = () => {
          (0, zg.r)() && fx()
        };
        return (0, vP.g)("appManagerUpdated|openEverythingMenuName", ax), (0, vP.g)("appManagerUpdated|openInGameMenuName", ax), {
          open: gx,
          picked: Px,
          pickedRef: bx,
          show: kx,
          aim: sx,
          close: fx
        }
      },
      Nb = xx => {
        let {
          className: px,
          slotCount: gx,
          picked: Zx,
          slotLabel: Px,
          renderSlot: Ux,
          centre: bx
        } = xx;
        const Fx = Array.from({
          length: gx
        }, ((xx, px) => px));
        return (0, tx.jsx)("div", {
          className: Wx()("EmoteWheelOverlay PadRadialWheel", px),
          children: (0, tx.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * ab.q + "rem",
              height: 2 * ab.q + "rem"
            },
            children: [(0, tx.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${ab.l} ${ab.l}`,
              children: [Fx.map((xx => (0, tx.jsx)("path", {
                d: (0, ab.t)(xx, gx, ab.c, ab.g, ab.h),
                className: Wx()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: xx === Zx
                }),
                "aria-label": Px(xx)
              }, xx))), (0, tx.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: ab.c,
                cy: ab.c,
                r: ab.h
              }), (0, tx.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: ab.c,
                cy: ab.c,
                r: ab.g
              }), null !== Zx && (0, tx.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, ab.t)(Zx, gx, ab.c, ab.g, ab.h)
              })]
            }), Fx.map((xx => {
              const px = (0, ab.y)(xx, gx);
              return (0, tx.jsx)("div", {
                className: Wx()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: xx === Zx
                }),
                style: {
                  left: `calc(50% + ${ab.b*Math.cos(px)}rem)`,
                  top: `calc(50% + ${ab.b*Math.sin(px)}rem)`
                },
                "aria-hidden": !0,
                children: Ux(xx)
              }, xx)
            })), (0, tx.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: bx
            })]
          })
        })
      },
      lb = aU.e.length,
      Ib = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = wb("chat", eg.q), gx = (0, TU.s)();
        return (0, vP.g)(eg.m, (() => {
          px.open || (0, kb.i)() || (0, sb.p)() || "inGame" !== fx.e.get("gameState") || (0, zg.r)() || !(0, Hg.b)() || px.show()
        })), (0, vP.g)(eg.f, (xx => {
          px.open && px.aim(xx, lb)
        })), (0, vP.g)(eg.l, (() => {
          var xx;
          if (!px.open) return;
          const Zx = px.pickedRef.current;
          null !== Zx ? aU.g.claim(performance.now()) && (px.close(), null === (xx = (0, Hg.b)()) || void 0 === xx || xx.sendLine(gx[Zx])) : px.close()
        })), (0, vP.g)(eg.j, px.close), px.open ? (0, tx.jsx)(Nb, {
          className: "QuickChatWheel",
          slotCount: lb,
          picked: px.picked,
          slotLabel: xx => gx[xx],
          renderSlot: xx => gx[xx],
          centre: null !== px.picked ? gx[px.picked] : xx("controller:quickChatPick")
        }) : null
      },
      cb = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = wb("actionButton", sb.q), [gx, Zx] = (0, Qx.useState)([]);
        if ((0, vP.g)(sb.i, (xx => {
            px.open || (0, kb.i)() || (0, eg.c)() || "inGame" !== fx.e.get("gameState") || (0, zg.r)() || (Zx(xx), px.show())
          })), (0, vP.g)(sb.e, (xx => {
            px.open && px.aim(xx, gx.length)
          })), (0, vP.g)(sb.g, (() => {
            if (!px.open) return;
            const xx = px.pickedRef.current;
            px.close(), null !== xx && zx.m.Ak(sb.m, gx[xx])
          })), (0, vP.g)(sb.f, px.close), !px.open) return null;
        const Ux = null !== px.picked ? gx[px.picked] : null;
        return (0, tx.jsx)(Nb, {
          className: "ActionWheel",
          slotCount: gx.length,
          picked: px.picked,
          slotLabel: px => {
            const Zx = gx[px];
            return "reload" === Zx.kind ? xx("controller:gameplayReload") : "customButton" === Zx.kind ? Zx.description || Zx.icon : "touchButton" === Zx.kind && "string" === typeof Zx.label ? Zx.label : ""
          },
          renderSlot: xx => (0, tx.jsx)(TP, {
            action: gx[xx]
          }),
          centre: Ux ? (0, tx.jsx)(TP, {
            action: Ux
          }) : xx("controller:actionWheelPick")
        })
      };
    var vb = gx(110);
    const db = () => ((0, Qx.useEffect)((() => {
        var xx, px;
        const gx = (0, cx.l)(document.getElementById("root")),
          Zx = (0, wx.e)(),
          Px = (() => {
            const xx = [zx.m.subscribe(ZP.f, (() => {
                FP("blockBreak")
              })), zx.m.subscribe("damagedByOtherPlayer", (0, gP.h)((() => {
                FP("damage")
              }))), zx.m.subscribe("yourAttackHit", (0, gP.h)((xx => {
                let {
                  hitSelf: px
                } = xx;
                px || FP("hit")
              })))],
              px = bx.g.onActivePadChanged((xx => {
                xx && FP("connect")
              }));
            return () => {
              for (const px of xx) zx.m.unsubscribe(px);
              px()
            }
          })(),
          Ux = (() => {
            const xx = new wP({
              getVisitId: aP.getVisitSessionId,
              peekVisitId: aP.peekVisitSessionId,
              readReportedVisitId: () => {
                const xx = sP.g.getItem(NP);
                return "string" === typeof xx ? xx : null
              },
              writeReportedVisitId: xx => {
                sP.g.setItem(NP, xx)
              },
              isPadActive: wx.k,
              getPadFamily: () => {
                var xx, px;
                return null !== (xx = null === (px = bx.g.getActivePad()) || void 0 === px ? void 0 : px.family) && void 0 !== xx ? xx : null
              },
              canReport: zP.isBloxdGa4Ready,
              getInputType: kP.d,
              Fs: zP.logControllerUsedToGtag
            });
            let px = 0,
              gx = null;
            const Zx = Px => {
                null === gx && ("notReady" !== xx.check(Px) || null !== gx || px >= 20 || (px++, gx = setTimeout((() => {
                  gx = null, Zx(!1)
                }), 3e3)))
              },
              Px = zx.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Zx(!0)
              })),
              Ux = (0, aP.onVisitStarted)((() => {
                px = 0, Zx(!0)
              }));
            return () => {
              zx.m.unsubscribe(Px), Ux(), null !== gx && clearTimeout(gx)
            }
          })(),
          Fx = bx.g.onFrame(((xx, px, gx) => {
            const Zx = (0, wx.n)(xx, gx);
            sx.d.dispatch(xx, px, Zx)
          }));
        let kx = null !== (xx = null === (px = bx.g.getActivePad()) || void 0 === px ? void 0 : px.family) && void 0 !== xx ? xx : null;
        const Nx = bx.g.onActivePadChanged((xx => {
            var px, gx;
            (sx.d.reset(), (0, wx.s)(), zx.m.Ak(bx.d, xx), (null !== (px = null === xx || void 0 === xx ? void 0 : xx.family) && void 0 !== px ? px : null) !== kx) && (kx = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.family) && void 0 !== gx ? gx : null, zx.m.Ak(ax.d, (0, ax.h)()));
            !xx && (0, wx.k)() && (0, wx.w)(fx.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          lx = () => {
            "visible" !== document.visibilityState && sx.d.clear()
          },
          Ix = () => {
            sx.d.clear()
          };
        document.addEventListener("visibilitychange", lx), window.addEventListener("blur", Ix), bx.g.start(), (0, fP.m)();
        const vx = null;
        return () => {
          gx(), Zx(), Px(), Ux(), Fx(), Nx(), document.removeEventListener("visibilitychange", lx), window.removeEventListener("blur", Ix), bx.g.stop(), null === vx || void 0 === vx || vx()
        }
      }), []), (0, tx.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, tx.jsx)(DP, {}), (0, tx.jsx)(GP, {}), (0, tx.jsx)(SP, {}), (0, tx.jsx)(JU, {}), (0, tx.jsx)(zb, {}), (0, tx.jsx)(Ib, {}), (0, tx.jsx)(cb, {})]
      })),
      Yb = () => vb.featureFlags.useControllerSupport ? (0, tx.jsx)(db, {}) : null;
    var qb = gx(10512),
      hb = gx(11177);
    const nb = new Set(fP.i),
      ob = xx => `${hb.k}${(0,ax.k)()}/${xx}`,
      Lb = xx => {
        if (!(0, hb.i)(xx)) return null;
        const [px, gx] = xx.slice(hb.k.length).split("/");
        return (0, qb.e)(px) && nb.has(gx) ? (0, fP.e)(px, gx) : null
      };
    var Tb = gx(11182);
    const Cb = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = (0, wx.z)(), {
          gameState: gx,
          isUiHidden: Zx
        } = (0, fx.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: Ux,
          sneakMode: bx
        } = (0, ax.n)(), [Fx, zx] = (0, Qx.useState)(Tb.c);
        return (0, vP.g)(yP.p, zx), px && !Zx && "inGame" === gx && Fx ? (0, tx.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Ux && (0, tx.jsx)(oP, {
            glyph: (0, kx.j)("toggle" === bx ? "sneak" : "sneakToggle")
          }), (0, tx.jsx)("span", {
            children: xx("controller:gameplaySneaking")
          })]
        }) : null
      },
      Hb = 12,
      Bb = xx => {
        let {
          trigger: px,
          className: gx,
          children: Zx
        } = xx;
        const Px = (0, Qx.useRef)(null);
        return (0, Qx.useEffect)((() => {
          let xx = 0;
          const gx = Cx(px, "y"),
            Zx = () => {
              xx = requestAnimationFrame(Zx);
              const Ux = Px.current;
              if (!Ux || null === px || void 0 === px || !px.isConnected) return;
              const {
                left: bx,
                top: Fx
              } = function(xx, px, gx) {
                let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Ux = xx.left + xx.width / 2,
                  bx = Math.max(Hb, gx.width - Hb - px.width),
                  Fx = Math.min(Math.max(Ux - px.width / 2, Hb), bx),
                  fx = gx.height - Zx;
                let zx = 0,
                  kx = fx;
                if (Px) {
                  const xx = Math.max(0, Px.top),
                    Zx = Math.min(fx, Px.bottom);
                  Zx - xx >= Math.max(gx.height / 2, px.height + 24) && (zx = xx, kx = Zx)
                }
                const sx = xx.top + xx.height / 2 < (zx + kx) / 2 ? kx - Hb - px.height : zx + Hb;
                return {
                  left: Fx,
                  top: Math.max(Hb, sx)
                }
              }(px.getBoundingClientRect(), {
                width: Ux.offsetWidth,
                height: Ux.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(MU)) || 0, null !== gx && void 0 !== gx && gx.isConnected ? gx.getBoundingClientRect() : null);
              Ux.style.transform = `translate3d(${Math.round(bx)}px, ${Math.round(Fx)}px, 0)`, Ux.style.visibility = "visible"
            };
          return Zx(), () => {
            cancelAnimationFrame(xx)
          }
        }), [px]), (0, tx.jsx)("div", {
          ref: Px,
          className: gx,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Zx
        })
      };
    var eb = gx(1693),
      Xb = gx(11185),
      yb = gx(1770),
      Db = gx(3914),
      Jb = gx(11187),
      Qb = gx(11193);
    const Kb = {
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
      Wb = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = (0, wx.z)(), gx = (0, Xb.e)(), Zx = (0, OP.p)("_tasks"), Ux = (0, OP.p)("_availableLeaderboards");
        if (!px) return null;
        const bx = (xx => {
          let {
            hasShop: px,
            hasTasksOrLeaderboards: gx,
            canInvite: Zx
          } = xx;
          const Px = [];
          return px && Px.push("shop"), gx && Px.push("tasks"), Zx && Px.push("invite"), Px.push("leave"), Px
        })({
          hasShop: gx,
          hasTasksOrLeaderboards: !(!Zx && !Ux),
          canInvite: (0, Db.b)()
        });
        return (0, tx.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: bx.map((px => {
            const {
              icon: gx,
              labelKey: Zx
            } = Kb[px], Px = "leave" === px ? yb.L : yb.g;
            return (0, tx.jsx)(Px, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (xx => {
                  switch (xx) {
                    case "shop":
                      return zx.m.Ak(Qb.i), void fx.e.set({
                        openEverythingMenuName: fg.k.SHOP
                      });
                    case "tasks":
                      return void zx.m.Ak("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, Db.h)();
                    case "leave":
                      (0, Jb.c)()
                  }
                })(px)
              },
              children: (0, tx.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, tx.jsx)(eb.b, {
                  name: gx
                }), (0, tx.jsx)("span", {
                  children: xx(Zx)
                })]
              })
            }, px)
          }))
        })
      };
    var tb = gx(2378);
    const Ob = Nx.A,
      Vb = ["forward", "backward", "left", "right", "sprint"],
      Mb = xx => xx.ctrlKey || xx.altKey || "Alt" === xx.key || "ArrowUp" === xx.key || "ArrowDown" === xx.key || "Tab" === xx.code || "/" === xx.key || "Slash" === xx.code;
    class Gb {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Nx.V).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(xx) {
        this.armed = xx
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || px ? !xx.repeat && this.swallowedKeys.delete(xx.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(xx.code),
          continues: !1
        } : "Escape" === xx.key || xx.repeat && !this.swallowedKeys.has(xx.code) ? {
          swallow: !1,
          continues: !1
        } : gx ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(xx.code), {
          swallow: !0,
          continues: (0, wx.g)(xx)
        })
      }
      onKeyUp(xx) {
        return this.swallowedKeys.delete(xx.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Px = (0, Nx.w)(xx.values, this.previousHeld),
          Ux = null === gx ? -1 : (0, Nx.p)(gx),
          bx = Ux >= 0 && Px[Ux] && !this.previousHeld[Ux],
          Fx = Px.some(((xx, px) => xx && !this.previousHeld[px] && px !== Ux)),
          fx = Math.hypot(xx.leftStick.x, xx.leftStick.y) >= Ob,
          zx = Math.hypot(xx.rightStick.x, xx.rightStick.y) >= Ob,
          kx = fx && !this.leftStickWasPressed || zx && !this.rightStickWasPressed;
        this.previousHeld = Px, this.leftStickWasPressed = fx, this.rightStickWasPressed = zx;
        let sx = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, sx = !0);
        const ax = !px && bx && !Zx,
          wx = !ax && this.armed && !px && (Fx || kx);
        return (ax || wx) && (this.consumeNextFrame = !0, this.consumeAfterContinue = wx, sx = !0), {
          continues: wx,
          back: ax,
          consumeHeld: sx
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Sb = new Set([...tb.j, ...tb.C]),
      ub = xx => ((xx, px, gx) => {
        const Zx = Object.keys(px).filter((Zx => !gx.has(Zx) && px[Zx].includes(xx)));
        return Zx.length > 0 && Zx.every((xx => Vb.includes(xx)))
      })(xx, tb.r, Sb),
      ib = (xx, px, gx) => {
        const Zx = new Gb,
          Px = xx => {
            if (!xx.isTrusted) return;
            const {
              swallow: gx,
              continues: Px
            } = Zx.onKeyDown(xx, !(0, wx.C)(xx) || (0, pP.l)() || (0, zg.r)(), ub(xx.code));
            gx && (xx.stopImmediatePropagation(), Mb(xx) && xx.preventDefault()), Px && ((0, wx.w)("keyboardMouse"), px())
          },
          Ux = xx => {
            xx.isTrusted && Zx.onKeyUp(xx) && (xx.stopImmediatePropagation(), Mb(xx) && xx.preventDefault())
          },
          Fx = () => {
            Zx.forgetKeys()
          };
        window.addEventListener("keydown", Px, !0), window.addEventListener("keyup", Ux, !0), window.addEventListener("blur", Fx);
        const fx = bx.g.onFrame((xx => {
            const Px = sx.d.getActiveConsumerName(),
              Ux = gx(),
              bx = Ux ? (0, kx.j)("menuBack") : null,
              Fx = null !== Px && "gameplay" !== Px,
              {
                continues: fx,
                back: zx,
                consumeHeld: Nx
              } = Zx.onPadFrame(xx, Fx, bx, (0, wx.l)(xx));
            if (Nx) {
              const xx = (0, ax.h)().swapSticks ? "right" : "left";
              sx.d.consumeAllHeld(Zx.consumeLeavesMoveStick() ? xx : null)
            }
            zx ? null === Ux || void 0 === Ux || Ux() : fx && px()
          })),
          zx = (0, pP.n)(`pressToContinue:${xx}`, (() => Zx.blocksGameplay()));
        return {
          setArmed: xx => {
            Zx.setArmed(xx)
          },
          dispose: () => {
            window.removeEventListener("keydown", Px, !0), window.removeEventListener("keyup", Ux, !0), window.removeEventListener("blur", Fx), fx(), zx()
          }
        }
      };
    var rb = gx(7045),
      mb = gx(5482),
      Eb = gx(5152),
      jb = gx(10519);
    const Rb = xx => {
        let {
          text: px
        } = xx;
        return (0, tx.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: px
        })
      },
      Ab = xx => {
        let {
          label: px,
          hint: gx,
          options: Zx,
          value: Ux,
          onChange: bx
        } = xx;
        const {
          t: Fx
        } = (0, Px.D)();
        return (0, tx.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, tx.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, tx.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, tx.jsx)("div", {
                className: "SliderText",
                children: px
              }), gx && (0, tx.jsx)("div", {
                className: "ControllerSettingsHint",
                children: gx
              })]
            }), (0, tx.jsx)(Eb.e, {
              options: Zx.map((xx => ({
                label: "label" in xx ? xx.label : Fx(xx.labelKey),
                value: xx.value
              }))),
              value: Ux,
              onChange: xx => {
                bx(xx.value)
              }
            })]
          })
        })
      },
      xF = xx => {
        let {
          settingKey: px,
          label: gx,
          range: Zx,
          format: Px
        } = xx;
        const Ux = (0, ax.n)();
        return (0, tx.jsx)(rb.h, {
          name: gx,
          min: Zx.min,
          max: Zx.max,
          step: Zx.step,
          padStep: Zx.step,
          initValue: Ux[px],
          format: Px,
          onChange: xx => {
            (0, ax.m)({
              [px]: (0, jb.B)(xx, Zx)
            })
          }
        })
      };
    var pF = gx(11196),
      gF = gx(11200);
    const ZF = xx => xx instanceof DOMException && ("SecurityError" === xx.name || "NotAllowedError" === xx.name),
      PF = xx => {
        const [px] = [...xx.controllers].sort(((xx, px) => gF.s[xx] - gF.s[px]));
        return gF.p[px]
      },
      UF = xx => {
        (0, pF.e)().allowPhoneMotion().catch((px => {
          xx && ZF(px) ? xx() : console.warn("Could not enable the motion sensor", px)
        }))
      },
      bF = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      FF = xx => {
        let {
          status: px
        } = xx;
        const {
          t: gx
        } = (0, Px.D)(), [Zx, Ux] = (0, Qx.useState)(null), bx = `${px.controllers.join(",")}|${px.phoneMotion}`;
        (0, Qx.useEffect)((() => {
          Ux(null)
        }), [bx]);
        const Fx = () => {
          (0, pF.e)().connectController().then((xx => {
            Ux(xx > 0 ? "openFailed" : null)
          })).catch((xx => {
            ZF(xx) ? Ux("needsClick") : console.warn("Could not connect motion controller", xx)
          }))
        };
        if (px.hidSupported) {
          let xx = gx("controller:settingsGyroConnectHint");
          return "needsClick" === Zx ? xx = gx("controller:settingsGyroConnectNeedsClick") : "openFailed" === Zx ? xx = gx("controller:settingsGyroOpenFailed") : px.controllers.length > 0 && (xx = gx("controller:settingsGyroConnected", {
            name: PF(px)
          })), (0, tx.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, tx.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, tx.jsx)("div", {
                className: "ControllerSettingsHint",
                children: xx
              }), (0, tx.jsx)(yb.g, {
                onClick: Fx,
                children: gx("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === px.phoneMotion) return (0, tx.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, tx.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Zx && (0, tx.jsx)("div", {
              className: "ControllerSettingsHint",
              children: gx("controller:settingsGyroAllowNeedsTap")
            }), (0, tx.jsx)(yb.g, {
              onClick: () => {
                UF((() => {
                  Ux("needsTap")
                }))
              },
              children: gx("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const fx = bF[px.phoneMotion];
        return fx ? (0, tx.jsx)("div", {
          className: "ControllerSettingsHint",
          children: gx(fx)
        }) : null
      },
      fF = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = (0, ax.n)(), gx = (0, pF.g)(), Zx = (0, wx.B)(), Ux = !gx.hidSupported && gx.phoneSupported && !gx.padConnected, bx = (gx.hidSupported || gx.phoneSupported) && !Ux, Fx = (0, kx.j)("pause");
        return (0, tx.jsxs)(tx.Fragment, {
          children: [(0, tx.jsx)(Rb, {
            text: xx("controller:settingsGyro")
          }), Ux && (0, tx.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsGyroPhoneNeedsController")
          }), !bx && !Ux && (0, tx.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx(gx.hidBlocked || gx.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), bx && (0, tx.jsx)(rb.b, {
            label: xx(gx.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: px.gyroAiming,
            onClick: xx => {
              var px, gx;
              (0, ax.m)({
                gyroAiming: xx
              });
              const Zx = null === (px = null === (gx = navigator.userActivation) || void 0 === gx ? void 0 : gx.isActive) || void 0 === px || px;
              if (!xx || !Zx) return;
              const Px = (0, pF.e)(),
                Ux = Px.getStatus();
              Ux.hidSupported ? Px.connectControllerIfNoneGranted().catch((xx => {
                console.warn("Motion controller picker unavailable", xx)
              })) : "needsPermission" === Ux.phoneMotion && UF()
            },
            circleInfoText: xx(gx.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), bx && gx.hidSupported && (0, tx.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsGyroSteamHint")
          }), bx && px.gyroAiming && (0, tx.jsxs)(tx.Fragment, {
            children: [(0, tx.jsx)(FF, {
              status: gx
            }), (0, tx.jsx)(xF, {
              settingKey: "gyroSensitivity",
              label: xx("controller:settingsGyroSensitivity"),
              range: jb.Q,
              format: jb.M
            }), (0, tx.jsx)(Ab, {
              label: xx("controller:settingsGyroActivation"),
              hint: "aiming" === px.gyroActivation && (0, tx.jsx)(mb.c, {
                text: xx("controller:settingsGyroAimingHint", {
                  button: mb.g
                }),
                glyph: (0, kx.j)("use")
              }),
              options: jb.O,
              value: px.gyroActivation,
              onChange: xx => {
                (0, ax.m)({
                  gyroActivation: xx
                })
              }
            }), "button" === px.gyroActivation && (0, tx.jsx)(Ab, {
              label: xx("controller:settingsGyroButton"),
              hint: xx("controller:settingsGyroButtonHint"),
              options: jb.u.filter((xx => xx !== Fx || xx === px.gyroButton)).map((xx => ({
                label: nP(Zx, xx),
                value: xx
              }))),
              value: px.gyroButton,
              onChange: xx => {
                (0, ax.m)({
                  gyroButton: xx
                })
              }
            })]
          })]
        })
      };
    var zF = gx(1994);
    const kF = () => {
      const {
        t: xx
      } = (0, Px.D)(), px = (0, ax.n)(), gx = (0, wx.B)();
      return (0, tx.jsxs)(tx.Fragment, {
        children: [(0, tx.jsx)(Rb, {
          text: xx("controller:settingsAccessibility")
        }), (0, tx.jsx)(rb.b, {
          label: xx("controller:settingsSwapConfirmBack"),
          checked: (0, kx.E)(px.swapConfirmBack, gx),
          onClick: xx => {
            (0, ax.m)({
              swapConfirmBack: xx === (0, kx.E)(null, gx) ? null : xx
            }), zF.f.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: xx("controller:settingsSwapConfirmBackInfo")
        }), (0, tx.jsx)(Ab, {
          label: xx("controller:settingsButtonRepeat"),
          hint: xx("controller:settingsButtonRepeatHint"),
          options: jb.r,
          value: px.buttonRepeat,
          onChange: xx => {
            (0, ax.m)({
              buttonRepeat: xx
            })
          }
        }), (0, tx.jsx)(Ab, {
          label: xx("controller:settingsTapHoldTime"),
          hint: xx("controller:settingsTapHoldTimeHint"),
          options: jb.ob,
          value: px.tapHoldTime,
          onChange: xx => {
            (0, ax.m)({
              tapHoldTime: xx
            })
          }
        }), (0, tx.jsx)(Ab, {
          label: xx("controller:settingsEmoteButton"),
          hint: xx("wheel" === px.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: jb.J,
          value: px.emoteButton,
          onChange: xx => {
            (0, ax.m)({
              emoteButton: xx
            })
          }
        }), (0, tx.jsx)(Ab, {
          label: xx("controller:settingsAttackMode"),
          hint: xx("toggle" === px.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: jb.n,
          value: px.attackMode,
          onChange: xx => {
            (0, ax.m)({
              attackMode: xx
            })
          }
        }), (0, tx.jsx)(rb.b, {
          label: xx("controller:settingsLargePointer"),
          checked: px.largePointer,
          onClick: xx => {
            (0, ax.m)({
              largePointer: xx
            })
          },
          circleInfoText: xx("controller:settingsLargePointerInfo")
        })]
      })
    };
    var sF = gx(11206);
    const aF = new class {
        constructor(xx) {
          this.router = xx, this.current = null
        }
        claim(xx, px) {
          const gx = this.current;
          gx && (this.current = null, gx.release(), gx.onTakenOver());
          const Zx = this.router.register({
              ...xx,
              name: "capture"
            }),
            Px = {
              release: Zx,
              onTakenOver: px
            };
          return this.current = Px, () => {
            this.current === Px && (this.current = null), Zx()
          }
        }
      }(sx.d),
      wF = xx => {
        (0, Qx.useEffect)((() => {
          if (!xx) return;
          const px = xx();
          let gx = !1;
          const Zx = () => {
              gx || (gx = !0, px.onEnd())
            },
            Px = aF.claim({
              isActive: () => !gx,
              onFrame: xx => {
                px.onFrame(xx, Zx)
              }
            }, Zx),
            Ux = void 0 === px.timeoutMs ? void 0 : window.setTimeout(Zx, px.timeoutMs),
            bx = xx => {
              "Escape" === xx.key && (xx.preventDefault(), xx.stopPropagation(), Zx())
            };
          return window.addEventListener("keydown", bx, !0), () => {
            gx = !0, Px(), window.clearTimeout(Ux), window.removeEventListener("keydown", bx, !0)
          }
        }), [xx])
      },
      NF = xx => {
        let {
          row: px,
          capturing: gx,
          onCapture: Zx,
          holdFillRef: Ux,
          onRebind: bx,
          swapped: Fx
        } = xx;
        const {
          t: fx
        } = (0, Px.D)();
        if ("fixed" === px.kind) return (0, tx.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, tx.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, tx.jsx)("div", {
              className: "ControlName",
              children: fx(px.labelKey)
            }), (0, tx.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, tx.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, tx.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, tx.jsx)(oP, {
                    glyph: "move" === px.stick ? (0, kx.r)() : (0, kx.n)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: zx
        } = px, sx = (0, kx.j)(zx), ax = (0, kx.k)(zx), wx = sx !== ax && (0, kx.d)(zx, ax);
        return (0, tx.jsxs)("div", {
          className: Wx()("ControlRow PadControlRow", {
            Capturing: gx
          }),
          children: [(0, tx.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, tx.jsx)("div", {
              className: "ControlName",
              children: fx(jb.h[zx])
            }), (0, tx.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!gx && (0, tx.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, tx.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Zx(zx)
                  },
                  children: (0, tx.jsx)(oP, {
                    glyph: sx
                  })
                }), wx && (0, tx.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: fx("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    bx(zx, ax)
                  },
                  children: (0, tx.jsx)(eb.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), gx && (0, tx.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, tx.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, tx.jsx)("span", {
                    children: fx("controller:settingsCapturePrompt")
                  }), (0, tx.jsx)("div", {
                    ref: Ux,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, tx.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Zx(null)
                  },
                  children: "\xd7"
                })]
              }), gx && (0, tx.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, tx.jsx)(mb.c, {
                  text: fx((0, kx.d)(zx, (0, kx.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: mb.g
                  }),
                  glyph: (0, kx.j)("menuBack")
                })
              })]
            })]
          }), Fx.map((xx => (0, tx.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, tx.jsx)(mb.c, {
              text: fx("controller:settingsSwapNotice", {
                action: fx(jb.h[xx]),
                button: mb.g
              }),
              glyph: (0, kx.j)(xx)
            })
          }, xx))), gx && (0, tx.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${jb.y}ms`
            }
          })]
        })
      },
      lF = [],
      IF = xx => {
        let {
          layoutSetting: px
        } = xx;
        const {
          t: gx
        } = (0, Px.D)(), Zx = (0, ax.n)();
        (0, wx.B)();
        const Ux = (0, Qx.useRef)(null),
          [bx, Fx] = (0, Qx.useState)(null),
          fx = (0, Qx.useCallback)(((xx, px) => {
            const gx = (0, ax.h)().bindings;
            (0, kx.B)(xx, px);
            const Zx = (0, kx.u)(gx, xx);
            Fx(Zx.length > 0 ? {
              action: xx,
              swapped: Zx
            } : null)
          }), []),
          [zx, lx] = ((xx, px) => {
            const [gx, Zx] = (0, Qx.useState)(null), Px = (0, Qx.useMemo)((() => gx ? () => {
              const Px = (0, kx.j)("menuBack"),
                Ux = new jb.c(Px, (0, kx.j)("menuConfirm"), (xx => (0, kx.d)(gx, xx)));
              return {
                onFrame: (Zx, bx) => {
                  var Fx;
                  const fx = Zx.frame.timestampMs,
                    zx = Ux.update({
                      ...Zx,
                      isDown: xx => (0, Nx.J)(Zx.frame.values, xx)
                    }, fx);
                  null === (Fx = xx.current) || void 0 === Fx || Fx.style.setProperty("width", 100 * Ux.getBindHoldProgress(fx) + "%"), zx && ("bind" === zx.kind ? (sx.d.consumeButton(zx.button), px(gx, zx.button)) : sx.d.consumeButton(Px), bx())
                },
                onEnd: () => {
                  Zx(null)
                },
                timeoutMs: jb.y
              }
            } : null), [gx, xx, px]);
            return wF(Px), [gx, Zx]
          })(Ux, fx),
          Ix = xx => {
            xx && Fx(null), lx(xx)
          };
        (0, Qx.useEffect)((() => {
          if (!bx) return;
          const xx = window.setTimeout((() => {
            Fx(null)
          }), jb.nb);
          return () => {
            window.clearTimeout(xx)
          }
        }), [bx]);
        const cx = !Zx.swapSticks && 0 === Object.keys(Zx.bindings).length;
        return (0, tx.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, tx.jsx)("div", {
            className: "SliderText",
            children: gx("controller:settingsRemap")
          }), (0, tx.jsx)("div", {
            className: "ControllerSettingsHint",
            children: gx("controller:settingsRemapHint")
          }), (0, tx.jsx)(yb.L, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: cx,
            onClick: () => {
              Ix(null), Fx(null), (0, kx.D)()
            },
            children: gx("controller:settingsResetAll")
          }), px, jb.eb.map(((xx, px) => (0, tx.jsx)(sF.e, {
            title: gx(xx.titleKey),
            defaultOpen: 0 === px,
            children: xx.rows.map((xx => (0, tx.jsx)(NF, {
              row: xx,
              capturing: "action" === xx.kind && xx.action === zx,
              onCapture: Ix,
              holdFillRef: Ux,
              onRebind: fx,
              swapped: "action" === xx.kind && (null === bx || void 0 === bx ? void 0 : bx.action) === xx.action ? bx.swapped : lF
            }, "action" === xx.kind ? xx.action : xx.labelKey)))
          }, xx.titleKey)))]
        })
      },
      cF = xx => {
        let {
          deadzone: px,
          dotRef: gx,
          labelKey: Zx
        } = xx;
        const {
          t: Ux
        } = (0, Px.D)();
        return (0, tx.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, tx.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, tx.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * px + "%",
                height: 100 * px + "%"
              }
            }), (0, tx.jsx)("div", {
              ref: gx,
              className: "ControllerTesterDot"
            })]
          }), (0, tx.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Ux(Zx)
          })]
        })
      },
      vF = (xx, px, gx, Zx) => {
        var Px;
        xx && (xx.style.left = 50 + 50 * Math.max(-1, Math.min(1, px.x)) + "%", xx.style.top = 50 + 50 * Math.max(-1, Math.min(1, px.y)) + "%", null === (Px = xx.parentElement) || void 0 === Px || Px.classList.toggle("Active", Zx || Math.hypot(px.x, px.y) > gx))
      },
      dF = xx => {
        const px = {
            deadzone: xx.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          gx = {
            deadzone: xx.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return xx.swapSticks ? {
          left: gx,
          right: px
        } : {
          left: px,
          right: gx
        }
      },
      YF = () => {
        const {
          t: xx
        } = (0, Px.D)(), px = (() => {
          const [xx, px] = (0, Qx.useState)((() => bx.g.getActivePad()));
          return (0, vP.g)(bx.d, (() => {
            px(bx.g.getActivePad())
          })), xx
        })(), gx = dF((0, ax.n)()), Zx = (0, Qx.useRef)(null), Ux = (0, Qx.useRef)(null), Fx = (0, Qx.useRef)([]), fx = (0, Qx.useRef)(null), zx = (0, Qx.useRef)(null), [wx, lx] = (xx => {
          const [px, gx] = (0, Qx.useState)(!1), Zx = (0, Qx.useMemo)((() => px ? () => {
            const px = (0, kx.j)("menuBack"),
              Zx = new jb.f;
            return {
              onFrame: (gx, Px) => {
                var Ux;
                const bx = Zx.update({
                  pressed: gx.wasPressed(px),
                  vk: gx.isHeld(px)
                }, gx.frame.timestampMs);
                null === (Ux = xx.current) || void 0 === Ux || Ux.style.setProperty("width", 100 * bx + "%"), bx >= 1 && (sx.d.consumeButton(px), Px())
              },
              onEnd: () => {
                gx(!1)
              }
            }
          } : null), [px, xx]);
          return wF(Zx), [px, gx]
        })(Ux);
        (0, Qx.useEffect)((() => {
          const xx = xx => {
            for (const gx of Nx.W) {
              const px = (0, Nx.p)(gx),
                Zx = Fx.current[px];
              if (!Zx) continue;
              const Px = xx.values[px];
              Zx.classList.toggle("Pressed", Px >= Nx.A), (0, Nx.M)(px) && Zx.style.setProperty("--trigger-fill", `${Math.round(100*Px)}%`)
            }
            const px = dF((0, ax.h)());
            vF(fx.current, xx.leftStick, px.left.deadzone, xx.values[(0, Nx.p)("LS")] >= Nx.A), vF(zx.current, xx.rightStick, px.right.deadzone, xx.values[(0, Nx.p)("RS")] >= Nx.A)
          };
          return px || xx((0, Nx.y)()), bx.g.onFrame(xx)
        }), [px]), (0, Qx.useEffect)((() => {
          px || lx(!1)
        }), [px, lx]), (0, Qx.useEffect)((() => {
          var xx;
          wx && (null === (xx = Zx.current) || void 0 === xx || xx.scrollIntoView({
            block: "nearest"
          }))
        }), [wx]);
        const Ix = jb.ab.find((xx => xx.value === (null === px || void 0 === px ? void 0 : px.family)));
        return (0, tx.jsxs)("div", {
          ref: Zx,
          className: Wx()("SettingBox ControllerTester", {
            Testing: wx
          }),
          children: [(0, tx.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, tx.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [px && (0, tx.jsx)("div", {
                children: xx("controller:settingsTesterFamily", {
                  family: Ix ? xx(Ix.labelKey) : px.family
                })
              }), px && (0, tx.jsx)("div", {
                className: "ControllerTesterPadId",
                children: px.id
              }), !px && (0, tx.jsx)("div", {
                children: xx("controller:settingsTesterNoPad")
              })]
            }), (px || wx) && (0, tx.jsx)(yb.g, {
              className: "ControllerTesterToggle",
              onClick: () => {
                lx(!wx)
              },
              children: xx(wx ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), px && !wx && (0, tx.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsTesterHint")
          }), wx && (0, tx.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, tx.jsx)(mb.c, {
              text: xx("controller:settingsTesterTesting", {
                button: mb.g
              }),
              glyph: (0, kx.j)("menuBack")
            }), (0, tx.jsx)("div", {
              ref: Ux,
              className: "ControllerTesterExitFill"
            })]
          }), (0, tx.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, tx.jsx)(cF, {
              deadzone: gx.left.deadzone,
              dotRef: fx,
              labelKey: gx.left.labelKey
            }), (0, tx.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Nx.W.map((xx => {
                const gx = (0, Nx.p)(xx);
                return (0, tx.jsx)("div", {
                  ref: xx => {
                    Fx.current[gx] = xx
                  },
                  className: (0, Nx.M)(gx) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, tx.jsx)(oP, {
                    glyph: xx,
                    family: null === px || void 0 === px ? void 0 : px.family
                  })
                }, xx)
              }))
            }), (0, tx.jsx)(cF, {
              deadzone: gx.right.deadzone,
              dotRef: zx,
              labelKey: gx.right.labelKey
            })]
          })]
        })
      },
      qF = (0, Qx.memo)((function() {
        const {
          t: xx
        } = (0, Px.D)(), px = (0, ax.n)(), [gx, Zx] = (0, Qx.useState)(!1);
        return (0, Qx.useEffect)((() => {
          if (!gx) return;
          const xx = window.setTimeout((() => {
            Zx(!1)
          }), jb.nb);
          return () => {
            window.clearTimeout(xx)
          }
        }), [gx]), (0, tx.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, tx.jsx)(Rb, {
            text: xx("controller:settingsLook")
          }), (0, tx.jsx)(xF, {
            settingKey: "lookSensitivityX",
            label: xx("controller:settingsLookSensitivityX"),
            range: jb.gb,
            format: jb.N
          }), (0, tx.jsx)(xF, {
            settingKey: "lookSensitivityY",
            label: xx("controller:settingsLookSensitivityY"),
            range: jb.gb,
            format: jb.N
          }), (0, tx.jsx)(xF, {
            settingKey: "aimLookSensitivity",
            label: xx("controller:settingsAimLookSensitivity"),
            range: jb.j,
            format: jb.N
          }), (0, tx.jsx)(Ab, {
            label: xx("controller:settingsLookCurve"),
            hint: xx("controller:settingsLookCurveHint"),
            options: jb.Y,
            value: px.lookCurve,
            onChange: xx => {
              (0, ax.m)({
                lookCurve: xx
              })
            }
          }), (0, tx.jsx)(rb.b, {
            label: xx("controller:settingsInvertLookX"),
            checked: px.invertLookX,
            onClick: xx => {
              (0, ax.m)({
                invertLookX: xx
              })
            }
          }), (0, tx.jsx)(rb.b, {
            label: xx("controller:settingsInvertLookY"),
            checked: px.invertLookY,
            onClick: xx => {
              (0, ax.m)({
                invertLookY: xx
              })
            }
          }), (0, tx.jsx)(xF, {
            settingKey: "lookDeadzone",
            label: xx("controller:settingsLookDeadzone"),
            range: jb.F,
            format: jb.K
          }), (0, tx.jsx)(fF, {}), (0, tx.jsx)(Rb, {
            text: xx("controller:settingsMovement")
          }), (0, tx.jsx)(xF, {
            settingKey: "moveDeadzone",
            label: xx("controller:settingsMoveDeadzone"),
            range: jb.F,
            format: jb.K
          }), (0, tx.jsx)(rb.b, {
            label: xx("controller:settingsAutoSprint"),
            checked: px.autoSprint,
            onClick: xx => {
              (0, ax.m)({
                autoSprint: xx
              })
            },
            circleInfoText: xx("controller:settingsAutoSprintInfo")
          }), (0, tx.jsx)(Ab, {
            label: xx("controller:settingsSneak"),
            options: jb.jb,
            value: px.sneakMode,
            onChange: xx => {
              (0, ax.m)({
                sneakMode: xx
              })
            }
          }), (0, tx.jsx)(Rb, {
            text: xx("controller:settingsButtons")
          }), (0, tx.jsx)(Ab, {
            label: xx("controller:settingsPromptFamily"),
            options: jb.ab,
            value: px.promptFamily,
            onChange: xx => {
              (0, ax.m)({
                promptFamily: xx
              })
            }
          }), (0, tx.jsx)(rb.b, {
            label: xx("controller:settingsHideButtonHints"),
            checked: px.hideButtonHints,
            onClick: xx => {
              (0, ax.m)({
                hideButtonHints: xx
              })
            }
          }), (0, tx.jsx)(rb.b, {
            label: xx("controller:settingsVibration"),
            checked: px.vibration,
            onClick: xx => {
              (0, ax.m)({
                vibration: xx
              }), xx && FP("preview")
            }
          }), (0, tx.jsx)(xF, {
            settingKey: "cursorSpeed",
            label: xx("controller:settingsCursorSpeed"),
            range: jb.D,
            format: jb.N
          }), (0, tx.jsx)(rb.b, {
            label: xx("controller:settingsCursorMagnetism"),
            checked: px.cursorMagnetism,
            onClick: xx => {
              (0, ax.m)({
                cursorMagnetism: xx
              })
            }
          }), (0, tx.jsx)(rb.b, {
            label: xx("controller:settingsMenuBackToCategories"),
            checked: px.menuBackToCategories,
            onClick: xx => {
              (0, ax.m)({
                menuBackToCategories: xx
              })
            }
          }), (0, tx.jsx)(IF, {
            layoutSetting: (0, tx.jsxs)(tx.Fragment, {
              children: [kx.f.map((gx => (0, tx.jsx)(rb.b, {
                label: xx(jb.U[gx]),
                checked: (0, kx.x)(gx, px),
                onClick: xx => {
                  Zx(!(0, kx.G)(gx, xx))
                }
              }, gx))), gx && (0, tx.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: xx("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, tx.jsx)(kF, {}), (0, tx.jsx)(Rb, {
            text: xx("controller:settingsAlternatives")
          }), (0, tx.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xx("controller:settingsAlternativesHint")
          }), (0, tx.jsx)(Ab, {
            label: xx("controller:settingsMenuNavigation"),
            hint: xx("controller:settingsMenuNavigationHint"),
            options: jb.Z,
            value: px.menuNavigation,
            onChange: xx => {
              (0, ax.m)({
                menuNavigation: xx
              })
            }
          }), (0, tx.jsx)(Ab, {
            label: xx("controller:settingsInventoryNavigation"),
            hint: xx("controller:settingsInventoryNavigationHint"),
            options: jb.S,
            value: px.inventoryNavigation,
            onChange: xx => {
              (0, ax.m)({
                inventoryNavigation: xx
              })
            }
          }), (0, tx.jsx)(Ab, {
            label: xx("controller:settingsQuickChat"),
            hint: xx("controller:settingsQuickChatHint"),
            options: jb.bb,
            value: px.quickChat,
            onChange: xx => {
              (0, ax.m)({
                quickChat: xx
              })
            }
          }), (0, tx.jsx)(Ab, {
            label: xx("controller:settingsLeaderboardButton"),
            hint: xx("controller:settingsLeaderboardButtonHint"),
            options: jb.W,
            value: px.leaderboardButton,
            onChange: xx => {
              (0, ax.m)({
                leaderboardButton: xx
              })
            }
          }), (0, tx.jsx)(Rb, {
            text: xx("controller:settingsTester")
          }), (0, tx.jsx)(YF, {})]
        })
      }));
    (0, Px.e)(Zx);
    for (const TF of (0, Ux.q)()) TF.connected ? bx.g.handleConnectionEvent(TF) : bx.g.handleDisconnectionEvent(TF);
    const hF = () => null !== bx.g.getActivePad(),
      nF = () => Ug.getState(),
      oF = () => Ug.isSteppingSlots(),
      LF = (xx, px) => {
        const gx = xP.getFocused();
        xP.isActive() && gx && xx.contains(gx) && xP.setFocus(px, {
          scroll: !1
        })
      }
  },
  10487: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx,
      f: () => zx
    });
    var Zx = gx(1745),
      Px = gx(1740);
    const Ux = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      bx = "28de",
      Fx = new Set(["1205"]),
      fx = (xx, px) => {
        const gx = (0, Zx.e)(xx);
        if ((null === gx || void 0 === gx ? void 0 : gx.vendor) === bx) return Fx.has(gx.product) ? "steamdeck" : "xbox";
        if (gx && Ux[gx.vendor]) return Ux[gx.vendor];
        if ((0, Px.e)(xx)) return "nintendo";
        const fx = `${xx} ${null!==px&&void 0!==px?px:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(fx) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(fx) ? "nintendo" : /steam deck/.test(fx) ? "steamdeck" : "xbox"
      },
      zx = xx => {
        var px;
        return (null === (px = (0, Zx.e)(xx)) || void 0 === px ? void 0 : px.vendor) === bx
      }
  },
  10531: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx,
      h: () => Fx
    });
    var Zx = gx(10485);
    const Px = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Ux = new Set(["capture", "gameplay"]),
      bx = ["Up", "Down", "Left", "Right"],
      Fx = xx => bx.includes(xx),
      fx = .25;
    const zx = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.vk = new Array(Zx.V).fill(!1), this.previousHeld = new Array(Zx.V).fill(!1), this.consumedButtons = new Array(Zx.V).fill(!1), this.suppressedReleases = new Array(Zx.V).fill(!1), this.wakeOwned = new Array(Zx.V).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Zx.y)()
      }
      register(xx) {
        return this.consumers.has(xx.name) && console.warn(`Controller consumer "${xx.name}" registered twice; the newer one replaces it.`), this.consumers.set(xx.name, xx), () => {
          var px;
          this.consumers.get(xx.name) === xx && (this.activeName === xx.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (px = this.peek) || void 0 === px ? void 0 : px.over) === xx.name && (this.peek = null), this.consumers.delete(xx.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(xx) {
        return this.vk[(0, Zx.p)(xx)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.vk = new Array(Zx.V).fill(!1), this.previousHeld = new Array(Zx.V).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Zx.y)()
      }
      dispatch(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = xx, this.previousHeld = this.vk, this.vk = (0, Zx.w)(xx.values, this.previousHeld);
        for (let Ux = 0; Ux < Zx.V; Ux++) this.suppressedReleases[Ux] = !this.vk[Ux] && this.consumedButtons[Ux], this.vk[Ux] || (this.consumedButtons[Ux] = !1), this.wakeOwned[Ux] && (this.vk[Ux] ? (this.consumedButtons[Ux] = !0, this.wakeOwned[Ux] = !1) : xx.values[Ux] < Zx.U && (this.wakeOwned[Ux] = !1));
        Math.hypot(xx.leftStick.x, xx.leftStick.y) < fx && (this.leftStickConsumed = !1), Math.hypot(xx.rightStick.x, xx.rightStick.y) < fx && (this.rightStickConsumed = !1);
        const Px = this.pickActive();
        if ((null === Px || void 0 === Px ? void 0 : Px.name) !== this.activeName) {
          var bx, Fx, zx, kx, sx, ax;
          const xx = this.activeName,
            px = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            gx = null !== (bx = null === Px || void 0 === Px || null === (Fx = Px.peek) || void 0 === Fx ? void 0 : Fx.call(Px)) && void 0 !== bx ? bx : null,
            Ux = null === xx && !!gx && !(null === (zx = this.consumers.get(gx.over)) || void 0 === zx || !zx.onPeekFrame),
            fx = gx && (gx.over === xx || Ux) ? gx : null,
            wx = null !== this.peek && this.peek.over === (null === Px || void 0 === Px ? void 0 : Px.name) ? this.peek : null;
          this.deactivateCurrent(null !== fx, null !== wx), this.activeName = null !== (kx = null === Px || void 0 === Px ? void 0 : Px.name) && void 0 !== kx ? kx : null, null === xx || this.handOffPending || this.consumeAllHeld();
          const Nx = null === (sx = null !== fx && void 0 !== fx ? fx : wx) || void 0 === sx ? void 0 : sx.stick;
          "left" === Nx && px.left ? this.leftStickConsumed = !1 : "right" === Nx && px.right && (this.rightStickConsumed = !1), this.peek = fx, Px || null === xx ? Px && (null === (ax = this.idleResume) || void 0 === ax ? void 0 : ax.name) === Px.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: xx,
            left: px.left && this.leftStickConsumed,
            right: px.right && this.rightStickConsumed
          }, Px && (this.idleResume = null);
          for (let Px = 0; Px < Zx.V; Px++) this.previousHeld[Px] && !this.vk[Px] && (this.suppressedReleases[Px] = !0)
        }
        var wx, Nx;
        (this.handOffPending = !1, Px) && (gx && !Ux.has(Px.name) && this.consumeWakePress(Px), Px.onFrame(this.buildInput(xx, px, gx)), this.peek && (null === (wx = this.consumers.get(this.peek.over)) || void 0 === wx || null === (Nx = wx.onPeekFrame) || void 0 === Nx || Nx.call(wx, this.buildInput(xx, px, !1, this.peek.stick))))
      }
      consumeWakePress(xx) {
        for (let Px = 0; Px < Zx.V; Px++) {
          var px, gx;
          const Ux = Zx.W[Px];
          (null !== (px = null === (gx = xx.wakePressActs) || void 0 === gx ? void 0 : gx.call(xx, Ux)) && void 0 !== px ? px : bx.includes(Ux)) || (this.vk[Px] ? this.consumedButtons[Px] = !0 : this.lastFrame.values[Px] >= Zx.Q && (this.wakeOwned[Px] = !0))
        }
      }
      pickActive() {
        for (const xx of Px) {
          const px = this.consumers.get(xx);
          if (px && px.isActive()) return px
        }
        return null
      }
      deactivateCurrent() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var gx, Zx, Px, Ux;
        this.activeName && (null === (gx = this.consumers.get(this.activeName)) || void 0 === gx || null === (Zx = gx.onDeactivate) || void 0 === Zx || Zx.call(gx, xx));
        this.peek && !px && (null === (Px = this.consumers.get(this.peek.over)) || void 0 === Px || null === (Ux = Px.onDeactivate) || void 0 === Ux || Ux.call(Px, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Px = 0; Px < Zx.V; Px++) this.vk[Px] && (this.consumedButtons[Px] = !0);
        const {
          leftStick: px,
          rightStick: gx
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== xx && (this.leftStickConsumed || Math.hypot(px.x, px.y) >= fx), this.rightStickConsumed = "right" !== xx && (this.rightStickConsumed || Math.hypot(gx.x, gx.y) >= fx)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(xx) {
        const px = (0, Zx.p)(xx);
        this.vk[px] && (this.consumedButtons[px] = !0)
      }
      buildInput(xx, px, gx, Px) {
        const Ux = this.vk,
          bx = this.previousHeld,
          Fx = Px ? new Array(Zx.V).fill(!0) : [...this.consumedButtons],
          fx = Px ? Fx : [...this.suppressedReleases],
          zx = !this.leftStickConsumed && (!Px || "left" === Px),
          kx = !this.rightStickConsumed && (!Px || "right" === Px);
        return {
          frame: xx,
          dtMs: px,
          isHeld: xx => {
            const px = (0, Zx.p)(xx);
            return Ux[px] && !Fx[px]
          },
          wasPressed: xx => {
            const px = (0, Zx.p)(xx);
            return Ux[px] && !bx[px] && !Fx[px]
          },
          wasReleased: xx => {
            const px = (0, Zx.p)(xx);
            return !Ux[px] && bx[px] && !fx[px]
          },
          value: px => {
            const gx = (0, Zx.p)(px);
            return Fx[gx] ? 0 : xx.values[gx]
          },
          leftStick: zx ? xx.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: kx ? xx.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: gx
        }
      }
    }
  },
  10506: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax.c,
      f: () => ax.d,
      h: () => Cx,
      k: () => Hx,
      m: () => Bx,
      n: () => ex
    });
    var Zx = gx(74),
      Px = gx(1100),
      Ux = gx(32),
      bx = gx(1764),
      Fx = gx(47),
      fx = gx(10512),
      zx = gx(10485),
      kx = gx(10503),
      sx = gx(10477),
      ax = gx(2404),
      wx = gx(10519);
    const Nx = {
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
      lx = "controllerSettings",
      Ix = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      cx = ["auto", ...fx.c],
      vx = xx => px => "number" === typeof px && Number.isFinite(px) ? (0, wx.B)(px, xx) : void 0,
      dx = xx => "boolean" === typeof xx ? xx : void 0,
      Yx = xx => px => (0, Px.i)(xx, px) ? px : void 0,
      qx = {
        lookSensitivityX: vx(wx.gb),
        lookSensitivityY: vx(wx.gb),
        aimLookSensitivity: vx(wx.j),
        invertLookX: dx,
        invertLookY: dx,
        lookCurve: Yx(zx.N),
        lookDeadzone: vx(wx.F),
        moveDeadzone: vx(wx.F),
        swapSticks: dx,
        autoSprint: dx,
        sneakMode: Yx(["toggle", "hold"]),
        tapHoldTime: Yx(["short", "medium", "long"]),
        attackMode: Yx(["hold", "toggle"]),
        promptFamily: Yx(cx),
        hideButtonHints: dx,
        vibration: dx,
        cursorSpeed: vx(wx.D),
        cursorMagnetism: dx,
        buttonRepeat: Yx(zx.s),
        largePointer: dx,
        menuBackToCategories: dx,
        swapConfirmBack: dx,
        menuNavigation: Yx(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Yx(["hybrid", "slot", "cursor"]),
        quickChat: Yx(["wheel", "off"]),
        leaderboardButton: Yx(["shop", "leaderboard"]),
        gyroAiming: dx,
        gyroSensitivity: vx(wx.Q),
        gyroActivation: Yx(["always", "aiming", "button"]),
        gyroButton: Yx(zx.W),
        emoteButton: Yx(["tapHold", "wheel"])
      },
      hx = [{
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
      nx = xx => {
        const px = {};
        if ("object" !== typeof xx || null === xx) return px;
        for (const [gx, Zx] of Object.entries(xx)) Object.prototype.hasOwnProperty.call(kx.h, gx) && (0, Px.i)(zx.W, Zx) && (px[gx] = Zx);
        return px
      },
      ox = xx => {
        const px = {};
        for (const gx of Object.keys(Nx))("bindings" === gx ? Object.keys(xx.bindings).length > 0 : xx[gx] !== Nx[gx]) && (px[gx] = xx[gx]);
        0 !== Object.keys(px).length ? Fx.e.setItem(lx, px) : Fx.e.removeItem(lx)
      };
    let Lx = (() => {
        const xx = Fx.e.getItem(lx),
          px = (xx => {
            const px = "object" === typeof xx && null !== xx ? xx : {},
              gx = {
                ...Nx,
                bindings: nx(px.bindings)
              };
            for (const Px of Object.keys(qx)) {
              const xx = qx[Px](px[Px]);
              void 0 !== xx && (gx[Px] = xx)
            }
            const Zx = Object.keys(px).filter((xx => !!Object.prototype.hasOwnProperty.call(Nx, xx) && ("bindings" === xx ? "object" !== typeof px.bindings || null === px.bindings || Object.keys(px.bindings).length !== Object.keys(gx.bindings).length : gx[xx] !== px[xx])));
            return Zx.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Zx.join(", ")}`), gx
          })(xx);
        return null !== xx && void 0 !== xx && ox(px), px
      })(),
      Tx = {
        ...Lx,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const xx = {},
            px = new URLSearchParams(window.location.search);
          for (const {
              param: gx,
              key: Zx
            }
            of hx) {
            const Px = qx[Zx](px.get(gx));
            void 0 !== Px && (xx[Zx] = Px)
          }
          return xx
        })()
      };
    const Cx = () => Tx,
      Hx = () => {
        var xx, px;
        const gx = Cx().promptFamily;
        return "auto" !== gx ? gx : null !== (xx = null === (px = sx.g.getActivePad()) || void 0 === px ? void 0 : px.family) && void 0 !== xx ? xx : "xbox"
      },
      Bx = xx => {
        const px = Tx;
        Lx = {
          ...Lx,
          ...xx
        }, ox(Lx), Tx = {
          ...Tx,
          ...xx
        }, (xx => {
          Ux.m.Ak(ax.d, Tx), Ix.some((px => xx[px] !== Tx[px])) && Ux.m.Ak(ax.c, Tx)
        })(px)
      },
      ex = () => {
        const [xx, px] = (0, Zx.useState)(Tx);
        return (0, bx.g)(ax.d, px), xx
      }
  },
  10987: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px
    });
    const Zx = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Px = xx => Zx.has(xx)
  },
  10477: (xx, px, gx) => {
    gx.d(px, {
      d: () => lx.b,
      g: () => dx
    });
    var Zx = gx(10485),
      Px = gx(10487);
    const Ux = .1,
      bx = .3;
    class Fx {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(xx, px) {
        const gx = null === this.lastMs ? 0 : Math.min(Math.max(0, px - this.lastMs), 100);
        this.lastMs = px;
        const Zx = Math.hypot(xx.x, xx.y);
        if (Zx >= bx) return this.anchor = null, void(this.returning = !0);
        Zx >= Ux || (this.returning = !1);
        const Px = this.anchor;
        if (!Px || Math.hypot(xx.x - Px.x, xx.y - Px.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: xx.x,
          y: xx.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += gx, this.steadyMs < 1e3) return;
        const Fx = Math.max(Zx, Math.hypot(Px.x, Px.y));
        Fx < Ux ? this.deadzone = 0 : this.returning && (this.deadzone = Fx + .05, this.anchorLearned = !0)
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
    const fx = (xx, px) => {
        var gx, Zx;
        return null !== (gx = xx && (null === (Zx = Object.getOwnPropertyDescriptor(xx, px)) || void 0 === Zx ? void 0 : Zx.get)) && void 0 !== gx ? gx : null
      },
      zx = xx => {
        const px = xx.vendorName;
        return "string" === typeof px ? px : void 0
      },
      kx = ((xx, px) => {
        const gx = fx(xx, "index"),
          Zx = fx(xx, "id"),
          Px = fx(xx, "connected"),
          Ux = fx(xx, "mapping"),
          bx = fx(xx, "buttons"),
          Fx = fx(xx, "axes"),
          kx = fx(px, "pressed"),
          sx = fx(px, "value");
        return gx && Zx && Px && Ux && bx && Fx && kx && sx ? xx => {
          const px = bx.call(xx),
            fx = Fx.call(xx),
            ax = {
              index: Number(gx.call(xx)),
              id: String(Zx.call(xx)),
              connected: !0 === Px.call(xx),
              mapping: String(Ux.call(xx)),
              buttons: [],
              axes: [],
              vendorName: zx(xx)
            };
          for (let gx = 0; gx < px.length; gx++) ax.buttons.push({
            pressed: !0 === kx.call(px[gx]),
            value: Number(sx.call(px[gx]))
          });
          for (let gx = 0; gx < fx.length; gx++) ax.axes.push(Number(fx[gx]));
          return ax
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      sx = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var ax = gx(1733),
      wx = gx(1740);
    const Nx = xx => ({
      pressed: xx,
      value: xx ? 1 : 0
    });
    var lx = gx(2404);
    const Ix = bx,
      cx = xx => {
        const px = new Array(Zx.V).fill(0);
        for (let gx = 0; gx < Zx.V && gx < xx.buttons.length; gx++) {
          const Px = xx.buttons[gx];
          px[gx] = Px.pressed && !(0, Zx.M)(gx) ? Math.max(Px.value, Zx.A) : Px.value
        }
        return px
      },
      vx = (xx, px) => {
        var gx, Zx;
        return {
          x: null !== (gx = xx.axes[px]) && void 0 !== gx ? gx : 0,
          y: null !== (Zx = xx.axes[px + 1]) && void 0 !== Zx ? Zx : 0
        }
      };
    const dx = new class {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kx;
        this.readGamepads = xx, this.requireTrustedPads = px, this.nativeReader = gx, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = xx => {
          xx.isTrusted && this.trustedIndices.add(xx.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = xx => {
          this.trustedIndices.delete(xx.gamepad.index)
        }, this.Hs = xx => {
          if (this.rafId = 0, !this.running) return;
          const px = 0 === this.lastTimestampMs ? 16 : Math.min(100, xx - this.lastTimestampMs);
          this.lastTimestampMs = xx;
          try {
            this.poll(xx, px)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Hs))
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
          px = xx ? this.readPad(xx) : null;
        return px && px.id === this.activeInfo.id ? xx : null
      }
      poll(xx, px) {
        var gx, Px;
        const Ux = this.readPads();
        let bx = null,
          fx = !1;
        const zx = [],
          kx = Math.max(Ux.length, this.slots.length);
        for (let dx = 0; dx < kx; dx++) {
          var sx;
          const px = dx < Ux.length ? Ux[dx] : null,
            gx = px ? this.readPad(px) : null;
          if (!gx || !gx.connected || !this.isUsable(gx)) {
            this.slots[dx] = null;
            continue
          }
          let Px = this.slots[dx];
          Px && Px.id === gx.id || (Px = {
            id: gx.id,
            vk: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Fx,
            rightRest: new Fx
          }, this.slots[dx] = Px);
          const kx = vx(gx, 0),
            ax = vx(gx, 2);
          !Px.leftSettled && Math.hypot(kx.x, kx.y) < Ix && (Px.leftSettled = !0), !Px.rightSettled && Math.hypot(ax.x, ax.y) < Ix && (Px.rightSettled = !0), Px.leftRest.observe(kx, xx), Px.rightRest.observe(ax, xx);
          const wx = cx(gx),
            Nx = (0, Zx.w)(wx, Px.vk),
            lx = Px.vk,
            Yx = Nx.map(((xx, px) => xx && !lx[px]));
          Px.vk = Nx;
          const qx = {
            pad: gx,
            slot: Px,
            values: wx
          };
          dx === (null === (sx = this.activeInfo) || void 0 === sx ? void 0 : sx.index) && gx.id === this.activeInfo.id ? (bx = qx, fx = Yx.includes(!0)) : Yx.includes(!0) && zx.push({
            polled: qx,
            rose: Yx
          })
        }
        const ax = this.slots.some((xx => null !== xx));
        if (ax !== this.anyPadConnected) {
          this.anyPadConnected = ax;
          for (const xx of this.connectedListeners) xx()
        }
        const wx = null !== (gx = null === (Px = bx) || void 0 === Px ? void 0 : Px.slot.vk) && void 0 !== gx ? gx : [],
          Nx = fx ? void 0 : zx.find((xx => {
            let {
              rose: px
            } = xx;
            return px.some(((xx, px) => xx && !wx[px]))
          }));
        if (Nx ? (bx = Nx.polled, this.setActive(Nx.polled.pad)) : this.activeInfo && !bx && this.setActive(null), !bx || !this.activeInfo) return;
        const lx = ((xx, px) => {
          let {
            pad: gx,
            slot: Px,
            values: Ux
          } = xx;
          const bx = (0, Zx.y)(px);
          return bx.values = Ux, Px.leftSettled && (bx.leftStick = Px.leftRest.apply(vx(gx, 0))), Px.rightSettled && (bx.rightStick = Px.rightRest.apply(vx(gx, 2))), bx
        })(bx, xx);
        for (const Zx of this.frameListeners) Zx(lx, px, this.activeInfo)
      }
      readPad(xx) {
        const px = this.readSnapshot(xx);
        return px && (0, wx.g)(px) ? (xx => {
          const px = px => {
              var gx;
              return null !== (gx = xx.buttons[px]) && void 0 !== gx ? gx : Nx(!1)
            },
            gx = px => {
              var gx;
              return null !== (gx = xx.axes[px]) && void 0 !== gx ? gx : 0
            },
            Zx = xx.axes.length > 9,
            Px = Zx ? (xx => {
              const px = 0 !== xx;
              return {
                up: px && (xx >= -1 && xx < -.7 || xx >= .95 && xx <= 1),
                right: px && xx >= -.75 && xx < -.1,
                down: px && xx >= -.2 && xx < .45,
                left: px && xx >= .4 && xx <= 1
              }
            })(gx(9)) : {
              up: gx(5) < -.5,
              down: gx(5) > .5,
              left: gx(4) < -.5,
              right: gx(4) > .5
            };
          return {
            ...xx,
            mapping: "standard",
            buttons: [px(1), px(2), px(0), px(3), px(4), px(5), px(6), px(7), px(8), px(9), px(10), px(11), Nx(Px.up), Nx(Px.down), Nx(Px.left), Nx(Px.right), px(12)],
            axes: [gx(0), gx(1), gx(2), gx(Zx ? 5 : 3)]
          }
        })(px) : px
      }
      readSnapshot(xx) {
        if (this.nativeReader) try {
          return this.nativeReader(xx)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (xx => {
          const px = xx;
          return {
            index: px.index,
            id: px.id,
            connected: px.connected,
            mapping: px.mapping,
            buttons: Array.from(px.buttons, (xx => ({
              pressed: xx.pressed,
              value: xx.value
            }))),
            axes: Array.from(px.axes),
            vendorName: zx(xx)
          }
        })(xx)
      }
      isUsable(xx) {
        return !(0, ax.g)(xx.id) && ("standard" !== xx.mapping ? (this.warnedNonStandardIds.has(xx.id) || (this.warnedNonStandardIds.add(xx.id), console.warn(`Controller "${xx.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(xx.index))
      }
      setActive(xx) {
        this.activeInfo = xx ? {
          index: xx.index,
          id: xx.id,
          family: (0, Px.e)(xx.id, xx.vendorName)
        } : null;
        for (const px of this.connectionListeners) px(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (xx) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", xx)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Hs))
      }
    }((() => sx ? sx.call(navigator) : []), !0);
    dx.listenForConnections()
  },
  11091: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      d: () => bx,
      h: () => Fx,
      j: () => Px
    });
    var Zx = gx(11095);
    const Px = xx => {
        const px = [];
        xx.holdingGun && px.push({
          kind: "reload"
        }), xx.touchscreenActionButton && px.push({
          kind: "touchButton",
          label: xx.touchscreenActionButton
        });
        for (const Ux of null !== (gx = null === (Px = xx.customButtons) || void 0 === Px ? void 0 : Px.filter(Zx.d)) && void 0 !== gx ? gx : []) {
          var gx, Px;
          px.push({
            kind: "customButton",
            id: Ux.id,
            icon: Ux.icon,
            description: Ux.description
          })
        }
        return px
      },
      Ux = xx => xx.length >= 2,
      bx = xx => "specialAction" !== xx.kind,
      Fx = (xx, px) => {
        if (null === xx || null === px) return xx === px;
        if (xx.kind !== px.kind) return !1;
        switch (xx.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return xx.action === px.action;
          case "customButton":
            return xx.id === px.id && xx.icon === px.icon;
          case "touchButton":
            return xx.label === px.label
        }
      }
  },
  11004: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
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
  11083: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      c: () => wx,
      d: () => sx,
      h: () => Nx
    });
    var Zx = gx(74),
      Px = gx(32),
      Ux = gx(1764),
      bx = gx(11091),
      Fx = gx(11103);
    let fx = null;
    const zx = () => fx,
      kx = xx => {
        (0, bx.h)(fx, xx) || (fx = xx, Px.m.Ak(Fx.f, fx))
      },
      sx = () => {
        const [xx, px] = (0, Zx.useState)(zx);
        return (0, Ux.g)(Fx.f, px), xx
      };
    let ax = !1;
    const wx = xx => {
        xx !== ax && (ax = xx, Px.m.Ak(Fx.h, xx))
      },
      Nx = () => {
        const [xx, px] = (0, Zx.useState)(ax);
        return (0, Ux.g)(Fx.h, px), xx
      }
  },
  11114: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      h: () => Fx
    });
    var Zx = gx(32),
      Px = gx(11103);
    let Ux = !1;
    const bx = () => Ux,
      Fx = xx => {
        xx !== Ux && (Ux = xx, Zx.m.Ak(Px.i, Ux))
      }
  },
  11111: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      d: () => fx
    });
    var Zx = gx(32),
      Px = gx(11103);
    let Ux = null,
      bx = 0;
    const Fx = () => Ux,
      fx = xx => {
        null === xx && null === Ux || (Ux = null === xx ? null : {
          id: ++bx,
          holdMs: xx
        }, Zx.m.Ak(Px.j, Ux))
      }
  },
  11103: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => Zx,
      h: () => Px,
      i: () => Fx,
      j: () => fx,
      l: () => zx,
      p: () => bx
    });
    const Zx = "controllerActionHintChanged",
      Px = "controllerActionWheelHintChanged",
      Ux = "controllerOpenChat",
      bx = "controllerSneakToggledChanged",
      Fx = "controllerAttackLatchedChanged",
      fx = "controllerDropStackHoldChanged",
      zx = "controllerPickBlockHintChanged"
  },
  11117: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Fx
    });
    var Zx = gx(32),
      Px = gx(11103);
    let Ux = !1;
    const bx = () => Ux,
      Fx = xx => {
        xx !== Ux && (Ux = xx, Zx.m.Ak(Px.l, Ux))
      }
  },
  11182: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      g: () => Fx
    });
    var Zx = gx(32),
      Px = gx(11103);
    let Ux = !1;
    const bx = () => Ux,
      Fx = xx => {
        xx !== Ux && (Ux = xx, Zx.m.Ak(Px.p, Ux))
      }
  },
  11043: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      constructor() {
        this.downAtMs = null
      }
      update(xx, px, gx, Zx) {
        if (xx) return this.downAtMs = gx, null;
        if (null === this.downAtMs) return null;
        const Px = gx - this.downAtMs >= Zx;
        return px ? Px ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Px ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10550: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      e: () => ax,
      i: () => Fx,
      m: () => dx,
      q: () => vx
    });
    var Zx = gx(47),
      Px = gx(10512),
      Ux = gx(10485);
    const bx = (() => {
        try {
          return gx(10555)
        } catch {
          return null
        }
      })(),
      Fx = [...Ux.W, "LeftStick", "RightStick"],
      fx = new Map,
      zx = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      kx = (new Set(Object.values(zx)), {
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
      sx = (xx, px) => {
        var gx, Zx;
        return null !== (gx = null === (Zx = kx[zx[xx]]) || void 0 === Zx ? void 0 : Zx[px]) && void 0 !== gx ? gx : 1
      },
      ax = (xx, px) => {
        const gx = `./${zx[xx]}/${px}.svg`;
        let Zx = fx.get(gx);
        return void 0 === Zx && (Zx = bx ? bx(gx) : "", fx.set(gx, Zx)), Zx
      },
      wx = new Set,
      Nx = [],
      lx = xx => {
        if (!wx.has(xx)) {
          wx.add(xx);
          for (const px of Fx) {
            const gx = ax(xx, px);
            if (gx) {
              const xx = new Image;
              xx.crossOrigin = "anonymous", xx.src = gx, Nx.push(xx)
            }
          }
        }
      },
      Ix = "controllerGlyphFamily";
    let cx = null;
    const vx = xx => {
        xx !== cx && (cx = xx, Zx.e.setItem(Ix, xx), lx(xx))
      },
      dx = () => {
        const xx = Zx.e.getItem(Ix);
        (0, Px.e)(xx) && xx !== cx && (cx = xx, lx(xx))
      }
  },
  11196: (xx, px, gx) => {
    gx.d(px, {
      e: () => Wx,
      g: () => tx
    });
    var Zx = gx(74),
      Px = gx(32),
      Ux = gx(1764),
      bx = gx(10494),
      Fx = gx(10477),
      fx = gx(10531),
      zx = gx(10506);
    const kx = {
        x: 0,
        y: 0,
        z: 0
      },
      sx = Math.PI / 180,
      ax = xx => Math.hypot(xx.x, xx.y, xx.z),
      wx = (xx, px) => ({
        x: xx.x * px,
        y: xx.y * px,
        z: xx.z * px
      }),
      Nx = (xx, px) => ({
        x: xx.x + px.x,
        y: xx.y + px.y,
        z: xx.z + px.z
      }),
      lx = (xx, px) => ({
        x: xx.x - px.x,
        y: xx.y - px.y,
        z: xx.z - px.z
      }),
      Ix = xx => {
        const px = ax(xx);
        return 0 === px ? kx : wx(xx, 1 / px)
      },
      cx = xx => ({
        min: {
          ...xx
        },
        max: {
          ...xx
        }
      }),
      vx = (xx, px) => ({
        min: {
          x: Math.min(xx.min.x, px.x),
          y: Math.min(xx.min.y, px.y),
          z: Math.min(xx.min.z, px.z)
        },
        max: {
          x: Math.max(xx.max.x, px.x),
          y: Math.max(xx.max.y, px.y),
          z: Math.max(xx.max.z, px.z)
        }
      }),
      dx = (xx, px) => xx.max.x - xx.min.x <= px && xx.max.y - xx.min.y <= px && xx.max.z - xx.min.z <= px;
    class Yx {
      constructor() {
        this.bias = kx, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = kx, this.windowSec = 0
      }
      update(xx) {
        const px = this.gyroRange ? vx(this.gyroRange, xx.gyro) : cx(xx.gyro),
          gx = xx.accel ? this.accelRange ? vx(this.accelRange, xx.accel) : cx(xx.accel) : null;
        if (!dx(px, 1) || gx && !dx(gx, .01)) return void this.restartWindow(xx);
        if (this.gyroRange = px, this.accelRange = gx, this.sum = Nx(this.sum, wx(xx.gyro, xx.dtSec)), this.windowSec += xx.dtSec, this.windowSec < 1) return;
        const Zx = wx(this.sum, 1 / this.windowSec);
        if (ax(Zx) > 5) return;
        const Px = lx(Zx, this.bias);
        let Ux = 0;
        !this.calibrated || this.windowSec >= 3 ? Ux = 1 : ax(Px) <= 1 && (Ux = Math.min(1, xx.dtSec / 1)), this.bias = Nx(this.bias, wx(Px, Ux)), this.calibrated = this.calibrated || Ux > 0
      }
      correct(xx) {
        return lx(xx, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = kx, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = kx, this.windowSec = 0
      }
      restartWindow(xx) {
        this.gyroRange = cx(xx.gyro), this.accelRange = xx.accel ? cx(xx.accel) : null, this.sum = kx, this.windowSec = 0
      }
    }
    class qx {
      constructor() {
        this.down = null
      }
      update(xx, px, gx) {
        const Zx = Ix(wx(px, -1));
        if (!this.down) return this.down = Zx, Zx;
        const Px = wx(xx, sx * gx),
          Ux = this.down,
          bx = {
            x: Ux.x - (Px.y * Ux.z - Px.z * Ux.y),
            y: Ux.y - (Px.z * Ux.x - Px.x * Ux.z),
            z: Ux.z - (Px.x * Ux.y - Px.y * Ux.x)
          },
          Fx = 0 === ax(Zx) ? 0 : Math.min(1, gx / .25);
        var fx, zx;
        return this.down = Ix((zx = Fx, Nx(fx = bx, wx(lx(Zx, fx), zx)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class hx {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(xx, px, gx) {
        const Zx = Math.hypot(xx, px),
          Px = Math.max(0, Math.min(1, (Zx - 2) / 2)),
          Ux = {
            yaw: xx * (1 - Px),
            pitch: px * (1 - Px),
            dtSec: gx
          };
        for (this.entries.push(Ux), this.windowSec += gx; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let bx = 0,
          Fx = 0;
        for (const zx of this.entries) bx += zx.yaw * zx.dtSec, Fx += zx.pitch * zx.dtSec;
        const fx = this.windowSec > 0 ? {
          yaw: bx / this.windowSec,
          pitch: Fx / this.windowSec
        } : {
          yaw: Ux.yaw,
          pitch: Ux.pitch
        };
        return {
          yaw: xx * Px + fx.yaw,
          pitch: px * Px + fx.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class nx {
      constructor() {
        this.calibrator = new Yx, this.gravity = new qx, this.smoother = new hx
      }
      process(xx, px, gx) {
        const Zx = Math.max(0, Math.min(.05, px));
        this.calibrator.update({
          ...xx,
          dtSec: Zx
        });
        const Px = this.calibrator.correct(xx.gyro);
        let Ux = Px.y;
        "player" === gx && xx.accel && (Ux = ((xx, px) => {
          const gx = xx.y * px.y + xx.z * px.z;
          return -Math.sign(gx) * Math.min(1.41 * Math.abs(gx), Math.hypot(xx.y, xx.z))
        })(Px, this.gravity.update(Px, xx.accel, Zx)));
        const bx = this.smoother.apply(Ux, Px.x, Zx),
          Fx = ((xx, px) => {
            const gx = Math.hypot(xx, px);
            if (gx >= 1) return {
              yaw: xx,
              pitch: px
            };
            const Zx = gx / 1;
            return {
              yaw: xx * Zx,
              pitch: px * Zx
            }
          })(bx.yaw, bx.pitch);
        return {
          yawDeg: Fx.yaw * Zx,
          pitchDeg: Fx.pitch * Zx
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
    const ox = (xx, px) => {
      var gx, Zx, Px;
      const Ux = px * sx,
        bx = null !== (gx = xx.beta) && void 0 !== gx ? gx : 0,
        Fx = null !== (Zx = xx.gamma) && void 0 !== Zx ? Zx : 0;
      return {
        x: bx * Math.cos(Ux) - Fx * Math.sin(Ux),
        y: bx * Math.sin(Ux) + Fx * Math.cos(Ux),
        z: null !== (Px = xx.alpha) && void 0 !== Px ? Px : 0
      }
    };
    var Lx = gx(11200);
    class Tx {
      constructor(xx, px, gx) {
        this.hid = xx, this.sink = px, this.onControllersChanged = gx, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = xx => {
          this.openController(xx.device).catch((xx => {
            console.warn("Could not open motion controller", xx)
          }))
        }, this.onDisconnect = xx => {
          this.opening.has(xx.device) && this.disconnectedWhileOpening.add(xx.device);
          const px = this.controllers.get(xx.device);
          px && (this.forget(px), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const xx = await this.hid.getDevices();
        for (const px of xx) await this.openController(px).catch((xx => {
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
          filters: Lx.l
        });
        let px = 0;
        for (const gx of xx) await this.openController(gx).catch((xx => {
          console.warn("Could not open motion controller", xx), px++
        }));
        return px
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((xx => null !== (0, Lx.f)(xx.vendorId, xx.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((xx => xx.kind))
      }
      forget(xx) {
        xx.device.removeEventListener("inputreport", xx.onReport), this.controllers.get(xx.device) === xx && this.controllers.delete(xx.device)
      }
      async openController(xx) {
        const px = (0, Lx.f)(xx.vendorId, xx.productId);
        if (!px || !this.running || this.controllers.has(xx) || this.opening.has(xx)) return;
        this.opening.add(xx);
        let gx = !1;
        try {
          xx.opened || await xx.open()
        } finally {
          this.opening.delete(xx), gx = this.disconnectedWhileOpening.delete(xx)
        }
        if (gx) return void xx.close().catch((xx => {
          console.debug("Could not close an unplugged motion controller", xx)
        }));
        if (!this.running) return;
        const Zx = {
          device: xx,
          kind: px,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: xx => {
            this.onReport(Zx, xx)
          }
        };
        this.controllers.set(xx, Zx), xx.addEventListener("inputreport", Zx.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Zx)
        } catch (Px) {
          console.warn(`Could not turn on motion for ${px}`, Px), this.controllers.get(xx) === Zx && (this.forget(Zx), this.onControllersChanged())
        }
      }
      async enableMotion(xx) {
        let {
          device: px,
          kind: gx
        } = xx;
        if ((0, Lx.j)(gx))
          for (const Zx of Lx.w[gx]) await px.receiveFeatureReport(Zx).catch((xx => {
            console.debug(`Motion controller feature report ${Zx} unavailable`, xx)
          }));
        else
          for (let Zx = 0; Zx < 2; Zx++)
            for (const {
                subcommand: xx,
                args: gx
              }
              of Lx.y) await px.sendReport(Lx.B, (0, Lx.c)(this.switchPacketCounter++, xx, gx)), await new Promise((xx => {
              setTimeout(xx, 60)
            }))
      }
      onReport(xx, px) {
        const gx = (0, Lx.t)(xx.kind, px.reportId, px.data, xx.device.productId);
        if (!gx) return;
        const Zx = null === xx.lastEventMs ? 0 : (px.timeStamp - xx.lastEventMs) / 1e3;
        xx.lastEventMs = px.timeStamp;
        let Px = gx.dtSec;
        if (null !== Px && Zx > 0 && (Px = Math.max(.001, Math.min(.017, Zx / gx.readings.length))), null === Px && null !== gx.sensorClock && (0, Lx.j)(xx.kind)) {
          const px = (0, Lx.v)(xx.kind, xx.lastClock, gx.sensorClock);
          xx.lastClock = gx.sensorClock, Px = 0 === px ? null : px
        }
        if (xx.lastReadingMs = px.timeStamp, this.isPreferred(xx, px.timeStamp))
          for (const bx of gx.readings) {
            var Ux;
            this.sink(bx, null !== (Ux = Px) && void 0 !== Ux ? Ux : Zx, `hid${xx.openedOrder}`)
          }
      }
      isPreferred(xx, px) {
        const gx = xx => 1e6 * Lx.s[xx.kind] + xx.openedOrder;
        for (const Zx of this.controllers.values())
          if (Zx !== xx && px - Zx.lastReadingMs < 500 && gx(Zx) < gx(xx)) return !1;
        return !0
      }
    }
    var Cx = gx(110);
    const Hx = () => DeviceMotionEvent,
      Bx = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Cx.isMobile)(),
      ex = () => {
        var xx;
        const px = null === (xx = window.screen.orientation) || void 0 === xx ? void 0 : xx.angle;
        return "number" === typeof px ? px : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Xx {
      constructor(xx, px) {
        this.sink = xx, this.onStateChanged = px, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((xx => {
            console.warn("Could not enable the motion sensor", xx)
          }))
        }, this.onMotion = xx => {
          const px = xx.rotationRate;
          if (!px || null === px.alpha && null === px.beta && null === px.gamma) return;
          const gx = null === this.lastEventMs ? 0 : (xx.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = xx.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: ox(px, ex()),
            accel: null
          }, gx, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Hx().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const xx = Hx().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof xx) return void this.listen();
        let px;
        this.disarmGestureRequest();
        try {
          px = await xx.call(DeviceMotionEvent)
        } catch (gx) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), gx
        }
        this.wanted && ("granted" === px ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const yx = "controllerGyroStatusChanged",
      Dx = {
        dW: 0,
        DW: 0
      },
      Jx = xx => {
        var px, gx;
        return "undefined" === typeof document || (null === (px = null === (gx = document.featurePolicy) || void 0 === gx ? void 0 : gx.allowsFeature(xx)) || void 0 === px || px)
      };
    class Qx {
      constructor() {
        this.processor = new nx, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = xx => {
          const px = xx.gyroAiming && Fx.g.hasConnectedPad();
          var gx, Zx;
          px !== this.phoneRunning && (this.phoneRunning = px, px ? null === (gx = this.phone) || void 0 === gx || gx.start() : null === (Zx = this.phone) || void 0 === Zx || Zx.stop());
          if (xx.gyroAiming !== this.running) {
            var Px, Ux;
            if (this.running = xx.gyroAiming, this.running) null === (Px = this.hid) || void 0 === Px || Px.start().catch((xx => {
              console.warn("Could not open motion controllers", xx)
            }));
            else null === (Ux = this.hid) || void 0 === Ux || Ux.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Px.m.Ak(yx, this.getStatus())
        };
        const xx = (() => {
            var xx;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (xx = navigator.hid) && void 0 !== xx ? xx : null
          })(),
          px = Jx("hid");
        this.hidBlocked = null !== xx && !px, this.hid = xx && px ? new Tx(xx, ((xx, px, gx) => {
          this.lastHidReadingMs = performance.now(), this.feed(xx, px, "player", gx)
        }), this.publishStatus) : null;
        const gx = Jx("accelerometer") && Jx("gyroscope");
        this.phoneBlocked = Bx() && !gx, this.phone = Bx() && gx ? new Xx(((xx, px, gx) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(xx, px, "local", gx)
        }), this.publishStatus) : null, Px.m.subscribe(zx.f, this.syncWithSettings), Fx.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, zx.h)()), this.publishStatus()
        })), this.syncWithSettings((0, zx.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var xx, px, gx, Zx;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (xx = null === (px = this.hid) || void 0 === px ? void 0 : px.getConnectedKinds()) && void 0 !== xx ? xx : [],
          phoneMotion: null !== (gx = null === (Zx = this.phone) || void 0 === Zx ? void 0 : Zx.getState()) && void 0 !== gx ? gx : "off",
          padConnected: Fx.g.hasConnectedPad()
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
        const px = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const gx = (0, zx.h)();
        return gx.gyroAiming && (xx => {
          let {
            activation: px,
            isHeld: gx,
            useButton: Zx,
            gyroButton: Px
          } = xx;
          return "always" === px || gx("aiming" === px ? Zx : Px)
        })({
          activation: gx.gyroActivation,
          isHeld: xx => fx.d.isButtonHeld(xx),
          useButton: (0, bx.j)("use"),
          gyroButton: gx.gyroButton
        }) ? ((xx, px) => ({
          dW: -xx.yawDeg * px * sx,
          DW: -xx.pitchDeg * px * sx
        }))(px, gx.gyroSensitivity) : Dx
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(xx, px) {
        this.feed(xx, px, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(xx, px, gx, Zx) {
        this.source !== Zx && (this.processor.reset(), this.source = Zx);
        const Px = this.processor.process(xx, px, gx);
        this.pendingYawDeg += Px.yawDeg, this.pendingPitchDeg += Px.pitchDeg
      }
    }
    let Kx = null;
    const Wx = () => (Kx || (Kx = new Qx), Kx),
      tx = () => {
        const [xx, px] = (0, Zx.useState)((() => Wx().getStatus()));
        return (0, Ux.g)(yx, px), (0, Zx.useEffect)((() => {
          px(Wx().getStatus())
        }), []), xx
      }
  },
  11200: (xx, px, gx) => {
    gx.d(px, {
      B: () => dx,
      c: () => qx,
      f: () => fx,
      j: () => Zx,
      l: () => Fx,
      p: () => zx,
      s: () => kx,
      t: () => vx,
      v: () => Ix,
      w: () => nx,
      y: () => hx
    });
    const Zx = xx => "dualShock4" === xx || "dualSense" === xx,
      Px = 1356,
      Ux = 1406,
      bx = [{
        vendorId: Px,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Px,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Px,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Px,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Px,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Ux,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Ux,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Ux,
        productId: 8199,
        kind: "joyConRight"
      }],
      Fx = bx.map((xx => {
        let {
          vendorId: px,
          productId: gx
        } = xx;
        return {
          vendorId: px,
          productId: gx
        }
      })),
      fx = (xx, px) => {
        var gx, Zx;
        return null !== (gx = null === (Zx = bx.find((gx => gx.vendorId === xx && gx.productId === px))) || void 0 === Zx ? void 0 : Zx.kind) && void 0 !== gx ? gx : null
      },
      zx = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      kx = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      sx = 2e3 / 32767,
      ax = 1 / 8192,
      wx = 936 / 13371,
      Nx = (xx, px, gx) => ({
        x: xx.getInt16(px, !0) * gx,
        y: xx.getInt16(px + 2, !0) * gx,
        z: xx.getInt16(px + 4, !0) * gx
      }),
      lx = xx => 0 === xx.x && 0 === xx.y && 0 === xx.z,
      Ix = (xx, px, gx) => null === px ? null : "dualShock4" === xx ? 16 * (gx - px & 65535) / 3 / 1e6 : (gx - px >>> 0) / 3 / 1e6,
      cx = (xx, px) => "joyConRight" === px ? {
        x: xx.y,
        y: -xx.z,
        z: -xx.x
      } : {
        x: -xx.y,
        y: xx.z,
        z: -xx.x
      },
      vx = (xx, px, gx, Px) => Zx(xx) ? ((xx, px, gx, Zx) => {
        const Px = ((xx, px, gx) => "dualShock4" === xx ? 1 === px && gx >= 63 ? 0 : 17 === px && gx >= 65 ? 2 : null : 1 === px && gx >= 62 ? 0 : 49 === px && gx >= 63 ? 1 : null)(xx, px, gx.byteLength);
        if (null === Px) return null;
        if (2976 === Zx && 1 === px && 0 !== (4 & gx.getUint8(30))) return null;
        const Ux = Px + ("dualShock4" === xx ? 12 : 15),
          bx = Nx(gx, Ux, sx),
          Fx = Nx(gx, Ux + 6, ax);
        return lx(bx) && lx(Fx) ? null : {
          readings: [{
            gyro: bx,
            accel: Fx
          }],
          dtSec: null,
          sensorClock: "dualShock4" === xx ? gx.getUint16(Px + 9, !0) : gx.getUint32(Px + 27, !0)
        }
      })(xx, px, gx, Px) : ((xx, px, gx) => {
        if (48 !== px && 49 !== px || gx.byteLength < 48) return null;
        const Zx = [];
        for (let Px = 0; Px < 3; Px++) {
          const px = Nx(gx, 12 + 12 * Px, 244e-6),
            Ux = Nx(gx, 18 + 12 * Px, wx);
          if (lx(Ux) && lx(px)) return null;
          Zx.push({
            gyro: cx(Ux, xx),
            accel: cx(px, xx)
          })
        }
        return {
          readings: Zx,
          dtSec: .005,
          sensorClock: null
        }
      })(xx, px, gx),
      dx = 1,
      Yx = [0, 1, 64, 64, 0, 1, 64, 64],
      qx = (xx, px, gx) => new Uint8Array([15 & xx, ...Yx, px, ...gx]),
      hx = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      nx = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10534: (xx, px, gx) => {
    gx.d(px, {
      d: () => Qx,
      e: () => Gx,
      g: () => hx,
      k: () => wx.j,
      l: () => tx,
      n: () => Wx,
      r: () => nx,
      s: () => Ox,
      w: () => wx.q,
      z: () => wx.w,
      B: () => Sx,
      C: () => wx.C,
      F: () => Xx
    });
    var Zx = gx(74),
      Px = gx(24),
      Ux = gx(32),
      bx = gx(1764),
      Fx = gx(1540),
      fx = gx(10506),
      zx = gx(10542),
      kx = gx(10487),
      sx = gx(10477),
      ax = gx(10550),
      wx = gx(1715),
      Nx = gx(10485),
      lx = gx(10987),
      Ix = gx(5887),
      cx = gx(806);
    class vx {
      constructor(xx) {
        this.deps = xx, this.pads = new Map
      }
      observe(xx, px, gx) {
        if (!this.deps.touchOnly) return;
        const Zx = this.pads.get(px.id);
        "proven" !== Zx && gx ? (this.pads.set(px.id, "proven"), void 0 !== Zx && this.deps.onReleased(px, xx, xx.timestampMs - Zx)) : void 0 === Zx && (this.pads.set(px.id, xx.timestampMs), this.deps.onHeld(px, xx)), this.deps.setMayHide("proven" === this.pads.get(px.id))
      }
    }
    const dx = xx => xx.values.flatMap(((xx, px) => xx >= Nx.Q ? [String(px)] : [])).join(",") || "none",
      Yx = (xx, px, Zx, Px, Ux) => {
        const bx = (0, wx.e)(),
          Fx = document.visibilityState,
          fx = document.hasFocus(),
          zx = "vk" === xx ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => gx(5011))), Promise.resolve().then((() => gx(1551))), Promise.resolve().then((() => gx(825)))]).then((gx => {
          let [{
            logControllerHudHoldToGtag: kx
          }, {
            logClientLineFromEveryPage: sx
          }, {
            siteUsed: ax
          }] = gx;
          kx(xx, px.family, null === Ux ? void 0 : Math.round(Ux / 1e3)), sx(zx, qx(px, Zx, Px, Ux, bx, Fx, fx, ax))
        }), (() => {}))
      },
      qx = (xx, px, gx, Zx, Px, Ux, bx, Fx) => {
        var fx;
        const zx = {
          pad_id: xx.id.slice(0, 120),
          pad_family: xx.family,
          pad_mapping: null !== (fx = null === gx || void 0 === gx ? void 0 : gx.mapping) && void 0 !== fx ? fx : "unread",
          pad_axes: gx ? String(gx.axes.length) : "unread",
          pad_buttons: gx ? String(gx.buttons.length) : "unread",
          pressed: dx(px),
          ms_since_touch: null === Px ? "none" : String(Math.round(px.timestampMs - Px)),
          visibility: Ux,
          focused: String(bx),
          site: Fx
        };
        return null !== Zx && (zx.held_ms = String(Math.round(Zx))), zx
      };
    const hx = xx => !xx.repeat && !(0, lx.c)(xx.key),
      nx = "PadHidesCursor";
    let ox = !1;
    const Lx = xx => {
        xx !== ox && (ox = xx, document.documentElement.classList.toggle(nx, xx))
      },
      Tx = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(xx) {
          let px = !1,
            gx = !1;
          xx.values.forEach(((xx, Zx) => {
            const Px = xx >= (this.buttonsDown[Zx] ? Nx.U : Nx.Q);
            Px && !this.buttonsDown[Zx] && (px = !0, gx = !0), this.buttonsDown[Zx] = Px
          }));
          return [xx.leftStick, xx.rightStick].forEach(((xx, Zx) => {
            const Px = this.stickAnchors[Zx];
            Math.hypot(xx.x, xx.y) < (Px ? Nx.U : .3) ? this.stickAnchors[Zx] = null : (!Px || Math.hypot(xx.x - Px.x, xx.y - Px.y) >= .3) && (this.stickAnchors[Zx] = {
              x: xx.x,
              y: xx.y
            }, px = !0, gx ||= !Px)
          })), px && (this.lastActivityMs = xx.timestampMs), this.onlyMovedOn = px && !gx, px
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
      Cx = (Hx = () => sx.g.getActiveGamepad(), new vx({
        touchOnly: "touchOnly" === (0, cx.d)(),
        setMayHide: wx.t,
        onHeld: (xx, px) => {
          Yx("vk", xx, px, Hx(), null)
        },
        onReleased: (xx, px, gx) => {
          Yx("released", xx, px, Hx(), gx)
        }
      }));
    var Hx;
    let Bx = null,
      ex = !1;
    const Xx = () => ex;
    let yx = null,
      Dx = !1,
      Jx = null;
    const Qx = () => Jx;
    let Kx = !1;
    const Wx = (xx, px) => {
        if (!Tx.observe(xx)) return !1;
        if (Cx.observe(xx, px, Tx.isStickOffRest()), Kx && Tx.wasOnlyMoveOn() && !(0, wx.j)()) return !1;
        Kx = !1, ex = !1;
        const gx = !(0, wx.j)();
        return gx && (Bx = xx, Jx = !ox && Dx && yx ? {
          ...yx
        } : null), Dx = !1, (0, wx.q)("gamepad"), Lx(!0), (0, ax.q)((0, fx.k)()), gx
      },
      tx = xx => !(0, wx.j)() || xx === Bx,
      Ox = () => {
        Tx.reset()
      },
      Vx = () => {
        const xx = Px.e.get("activeInputDevice"),
          px = "gamepad" === xx ? sx.g.getActivePad() : null;
        return {
          device: xx,
          inGame: (0, Fx.w)(),
          padMovesMouse: null !== px && (0, kx.f)(px.id)
        }
      },
      Mx = xx => {
        document.pointerLockElement ? yx = null : (yx ??= {
          x: 0,
          y: 0
        }, yx.x = xx.clientX, yx.y = xx.clientY)
      },
      Gx = () => {
        const xx = new Ix.e,
          px = px => {
            xx.reset(), Kx = !1, (0, wx.q)(px)
          },
          gx = xx => {
            if (xx.isTrusted) {
              if (xx instanceof KeyboardEvent) {
                if ((0, wx.p)(xx), !hx(xx)) return;
                ex = !0
              }
              if (xx instanceof PointerEvent && "touch" === xx.pointerType) return yx = null, void px("touch");
              xx instanceof PointerEvent && (Mx(xx), Dx = !0), ("pointerdown" !== xx.type || (xx => {
                let {
                  device: px,
                  inGame: gx,
                  padMovesMouse: Zx
                } = xx;
                return !("gamepad" === px && Zx && gx)
              })(Vx())) && px("keyboardMouse")
            }
          },
          Zx = xx => {
            xx.isTrusted && (yx = null, px("touch"))
          },
          bx = xx => {
            xx.isTrusted && "touch" !== xx.pointerType && !xx.relatedTarget && (yx = null)
          },
          Fx = gx => {
            if (!gx.isTrusted || "touch" === gx.pointerType) return;
            Mx(gx);
            const Zx = gx.movementX || 0,
              Ux = gx.movementY || 0;
            if (0 === Zx && 0 === Ux) return;
            if (Dx = !0, Lx(!1), "keyboardMouse" === Px.e.get("activeInputDevice")) return;
            const bx = Tx.isHolding(gx.timeStamp),
              Fx = Vx(),
              fx = (xx => {
                let {
                  device: px,
                  inGame: gx,
                  padMovesMouse: Zx,
                  padHolding: Px
                } = xx;
                return ("gamepad" !== px || !Zx) && "keyboardMouse" !== px && (gx || !Px)
              })({
                ...Fx,
                inGame: Fx.inGame && (0, zx.i)(),
                padHolding: bx
              });
            fx && xx.add(Zx, Ux, gx.timeStamp) && (px("keyboardMouse"), Kx = Tx.isStickOffRest())
          },
          fx = xx => {
            Lx("gamepad" === xx)
          },
          kx = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", gx, kx), window.addEventListener("pointerdown", gx, kx), window.addEventListener("wheel", gx, kx), window.addEventListener("touchstart", Zx, kx), window.addEventListener("pointermove", Fx, kx), window.addEventListener("pointerout", bx, kx);
        const sx = Ux.m.subscribe("appManagerUpdated|activeInputDevice", fx);
        return fx(Px.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", gx, kx), window.removeEventListener("pointerdown", gx, kx), window.removeEventListener("wheel", gx, kx), window.removeEventListener("touchstart", Zx, kx), window.removeEventListener("pointermove", Fx, kx), window.removeEventListener("pointerout", bx, kx), yx = null, Ux.m.unsubscribe(sx), Lx(!1)
        }
      },
      Sx = () => {
        const [xx, px] = (0, Zx.useState)(fx.k);
        return (0, bx.g)(fx.d, (() => {
          px((0, fx.k)())
        })), (0, bx.g)(sx.d, (() => {
          px((0, fx.k)())
        })), xx
      }
  },
  10512: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => Px
    });
    const Zx = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Px = xx => Zx.includes(xx)
  },
  11022: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      e: () => Ux,
      f: () => fx,
      h: () => Fx
    });
    var Zx = gx(1764),
      Px = gx(1727);
    const Ux = "controllerInventoryCursorChanged",
      bx = {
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
      Fx = () => {
        var xx, px;
        return (0, Zx.h)(Ux, null !== (xx = null === (px = (0, Px.f)()) || void 0 === px ? void 0 : px.getInventoryCursorState()) && void 0 !== xx ? xx : bx)
      },
      fx = () => {
        var xx, px;
        return null !== (xx = null === (px = (0, Px.f)()) || void 0 === px ? void 0 : px.isPadSteppingSlots()) && void 0 !== xx && xx
      }
  },
  11016: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax,
      f: () => Fx,
      g: () => fx,
      j: () => bx,
      n: () => Ux,
      o: () => kx,
      s: () => sx
    });
    let Zx = null;
    const Px = new Set,
      Ux = xx => (Zx = xx, () => {
        if (Zx === xx) {
          Zx = null;
          for (const xx of Px) xx()
        }
      }),
      bx = xx => (Px.add(xx), () => {
        Px.delete(xx)
      }),
      Fx = () => Zx,
      fx = () => null !== Zx;
    let zx = null;
    const kx = xx => {
        zx = xx
      },
      sx = () => {
        const xx = zx;
        return zx = null, xx
      },
      ax = (xx, px) => {
        var gx, Zx;
        return null !== (gx = null !== (Zx = xx.find((xx => xx.element === px))) && void 0 !== Zx ? Zx : xx.find((xx => xx.element.contains(px)))) && void 0 !== gx ? gx : null
      }
  },
  11031: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      h: () => bx
    });
    var Zx = gx(74);
    const Px = new WeakMap,
      Ux = xx => {
        var px, gx;
        return null !== (px = null === (gx = Px.get(xx)) || void 0 === gx ? void 0 : gx.current) && void 0 !== px ? px : null
      },
      bx = (xx, px) => {
        const gx = (0, Zx.useRef)(px);
        gx.current = px;
        const Ux = (0, Zx.useRef)(null);
        (0, Zx.useEffect)((() => {
          const px = xx.current,
            Zx = Ux.current;
          px !== Zx && (Zx && Px.get(Zx) === gx && Px.delete(Zx), Ux.current = px, px && Px.set(px, gx))
        })), (0, Zx.useEffect)((() => () => {
          const xx = Ux.current;
          xx && Px.get(xx) === gx && Px.delete(xx), Ux.current = null
        }), [])
      }
  },
  11177: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      g: () => zx,
      h: () => sx,
      i: () => kx,
      k: () => fx,
      l: () => wx
    });
    var Zx = gx(32),
      Px = gx(2404),
      Ux = gx(1727),
      bx = gx(1715);
    const Fx = xx => {
        var px, gx;
        return (0, bx.j)() && null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getGlyphForNoaAction(xx)) && void 0 !== px ? px : null
      },
      fx = "controllerGlyph:",
      zx = xx => {
        var px, gx;
        return null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getPadGlyphIconName(xx)) && void 0 !== px ? px : `${fx}xbox/${xx}`
      },
      kx = xx => xx.startsWith(fx),
      sx = xx => {
        var px, gx;
        return kx(xx) && null !== (px = null === (gx = (0, Ux.f)()) || void 0 === gx ? void 0 : gx.getPadGlyphIconUrl(xx)) && void 0 !== px ? px : null
      },
      ax = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bx.d, Px.c, Px.b],
      wx = xx => {
        const px = ax.map((px => Zx.m.subscribe(px, xx)));
        return () => {
          for (const xx of px) Zx.m.unsubscribe(xx)
        }
      }
  },
  10542: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      i: () => kx,
      l: () => fx,
      n: () => Fx
    });
    var Zx = gx(24),
      Px = gx(1980),
      Ux = gx(2166);
    const bx = new Map,
      Fx = (xx, px) => (bx.has(xx) && console.warn(`Gameplay blocker "${xx}" registered twice; the newer one replaces it.`), bx.set(xx, px), () => {
        bx.get(xx) === px && bx.delete(xx)
      }),
      fx = () => (0, Ux.c)(document.activeElement),
      zx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [px, gx] of bx)
          if (!xx.includes(px) && gx()) return px;
        return null
      },
      kx = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Zx.e.get("gameState") && (!(0, Px.r)() && (!fx() && null === zx(xx)))
      }
  },
  10485: (xx, px, gx) => {
    gx.d(px, {
      $: () => Cx,
      A: () => sx,
      C: () => dx,
      E: () => Bx,
      G: () => Yx,
      J: () => cx,
      M: () => Ix,
      N: () => zx,
      Q: () => ax,
      U: () => wx,
      V: () => Px,
      W: () => Zx,
      _: () => hx,
      c: () => Xx,
      cb: () => ex,
      eb: () => qx,
      f: () => Hx,
      j: () => kx,
      m: () => fx,
      p: () => Fx,
      s: () => ox,
      w: () => vx,
      x: () => nx,
      y: () => Ux
    });
    const Zx = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Px = Zx.length,
      Ux = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Px).fill(0),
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
      bx = Object.fromEntries(Zx.map(((xx, px) => [xx, px]))),
      Fx = xx => bx[xx],
      fx = function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Zx = Math.hypot(xx.x, xx.y);
        if (Zx <= px) return {
          x: 0,
          y: 0
        };
        const Px = Math.min(1, (Zx - px) / Math.max(1e-4, gx - px));
        return {
          x: xx.x / Zx * Px,
          y: xx.y / Zx * Px
        }
      },
      zx = ["exponential", "linear", "boost"],
      kx = (xx, px) => {
        const gx = Math.hypot(xx.x, xx.y);
        if (0 === gx) return {
          x: 0,
          y: 0
        };
        const Zx = ((xx, px) => {
          const gx = Math.max(0, Math.min(1, xx));
          return "linear" === px ? gx : gx * gx
        })(gx, px);
        return {
          x: xx.x / gx * Zx,
          y: xx.y / gx * Zx
        }
      },
      sx = .5,
      ax = .3,
      wx = .2,
      Nx = Fx("LT"),
      lx = Fx("RT"),
      Ix = xx => xx === Nx || xx === lx,
      cx = (xx, px) => {
        const gx = Fx(px);
        return Ix(gx) ? xx[gx] > .35 : xx[gx] >= sx
      },
      vx = (xx, px) => xx.map(((xx, gx) => Ix(gx) ? px[gx] ? xx > .35 : xx >= .55 : xx >= sx)),
      dx = ["Up", "Down", "Left", "Right"],
      Yx = xx => dx.includes(xx),
      qx = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(xx.x, xx.y) < px ? null : Math.abs(xx.x) > Math.abs(xx.y) ? xx.x > 0 ? "Right" : "Left" : xx.y > 0 ? "Down" : "Up"
      },
      hx = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      nx = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      ox = ["default", "slow", "off"],
      Lx = 800,
      Tx = 250,
      Cx = (xx, px) => "off" === px ? null : "slow" === px ? {
        initialDelayMs: Math.max(xx.initialDelayMs, Lx),
        intervalMs: Math.max(xx.intervalMs, Tx)
      } : xx;
    class Hx {
      constructor(xx) {
        this.readTiming = xx, this.vk = !1, this.timing = null, this.nextFireMs = 0
      }
      update(xx, px) {
        return xx ? this.vk ? !!(this.timing && px >= this.nextFireMs) && (this.nextFireMs = px + this.timing.intervalMs, !0) : (this.vk = !0, this.timing = this.readTiming(), this.nextFireMs = px + (null !== (gx = null === (Zx = this.timing) || void 0 === Zx ? void 0 : Zx.initialDelayMs) && void 0 !== gx ? gx : 0), !0) : (this.vk = !1, !1);
        var gx, Zx
      }
      reset() {
        this.vk = !1
      }
    }
    const Bx = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      ex = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Xx {
      constructor(xx) {
        this.timer = xx, this.direction = null
      }
      update(xx, px) {
        return xx !== this.direction && (this.timer.reset(), this.direction = xx), this.timer.update(null !== xx, px) ? xx : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11036: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      c: () => Ux
    });
    let Zx = -1 / 0;
    const Px = () => {
        Zx = performance.now()
      },
      Ux = xx => performance.now() - Zx < xx
  },
  10996: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      d: () => Ux
    });
    var Zx = gx(10506),
      Px = gx(10485);
    const Ux = xx => (0, Px.$)(xx, (0, Zx.h)().buttonRepeat),
      bx = xx => new Px.f((() => Ux(xx)))
  },
  10523: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      h: () => Ux,
      j: () => Fx
    });
    var Zx = gx(32),
      Px = gx(10506);
    const Ux = (xx, px) => "OpenShop" === xx ? "shop" === px : "OpenLobbyLeaderboard" !== xx || "leaderboard" === px;
    let bx = !1;
    const Fx = xx => {
        xx !== bx && (bx = xx, Zx.m.Ak(Px.d, (0, Px.h)()))
      },
      fx = () => ((xx, px) => "shop" === xx && px ? "shop" : "leaderboard")((0, Px.h)().leaderboardButton, bx)
  },
  10519: (xx, px, gx) => {
    gx.d(px, {
      B: () => kx,
      D: () => fx,
      F: () => Fx,
      J: () => qx,
      K: () => ax,
      M: () => wx,
      N: () => sx,
      O: () => Yx,
      Q: () => zx,
      S: () => cx,
      U: () => Tx,
      W: () => dx,
      Y: () => lx,
      Z: () => Ix,
      ab: () => Nx,
      bb: () => vx,
      c: () => Dx,
      eb: () => ex,
      f: () => Qx,
      gb: () => Ux,
      h: () => Cx,
      j: () => bx,
      jb: () => hx,
      n: () => Lx,
      nb: () => Jx,
      ob: () => ox,
      r: () => nx,
      u: () => Xx,
      y: () => yx
    });
    var Zx = gx(10503),
      Px = gx(10485);
    const Ux = {
        min: 25,
        max: 500,
        step: 5
      },
      bx = {
        min: 25,
        max: 100,
        step: 5
      },
      Fx = {
        min: 0,
        max: .4,
        step: .01
      },
      fx = {
        min: 25,
        max: 300,
        step: 5
      },
      zx = {
        min: .5,
        max: 6,
        step: .1
      },
      kx = (xx, px) => {
        if (!Number.isFinite(xx)) return px.min;
        const gx = px.min + Math.round((xx - px.min) / px.step) * px.step,
          Zx = Math.min(px.max, Math.max(px.min, gx));
        return Math.round(1e3 * Zx) / 1e3
      },
      sx = xx => `${Math.round(xx)}%`,
      ax = xx => sx(100 * xx),
      wx = xx => `${xx.toFixed(1)}\xd7`,
      Nx = [{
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
      lx = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Ix = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      cx = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      vx = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      dx = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Yx = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      qx = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      hx = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      nx = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      ox = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Lx = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Tx = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Cx = {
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
      Hx = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Bx = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      ex = Zx.e.map((xx => {
        let {
          group: px,
          actions: gx
        } = xx;
        const Zx = gx.map((xx => ({
          kind: "action",
          action: xx
        })));
        return {
          titleKey: Hx[px],
          rows: "gameplay" === px ? [...Bx, ...Zx] : Zx
        }
      })),
      Xx = Px.W.filter((xx => "Home" !== xx)),
      yx = 1e4;
    class Dx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = xx, this.openButton = px, this.accepts = gx, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(xx, px) {
        var gx;
        this.updateIgnored(xx, px);
        const Zx = px - (null !== (gx = this.startMs) && void 0 !== gx ? gx : px) >= 250;
        for (const Px of Xx)
          if (Px !== this.cancelButton && Zx && !this.ignoredUntilMs.has(Px) && xx.wasPressed(Px) && this.accepts(Px)) return {
            kind: "bind",
            button: Px
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (xx.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = px
        }
        return null === this.cancelDownAtMs ? null : xx.isHeld(this.cancelButton) && px - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : xx.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(xx) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (xx - this.cancelDownAtMs) / 700)
      }
      updateIgnored(xx, px) {
        if (null === this.startMs) {
          this.startMs = px;
          for (const px of Xx) xx.isDown(px) && this.ignoredUntilMs.set(px, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, px + 250)
        }
        for (const [gx, Zx] of this.ignoredUntilMs) {
          const Px = xx.isDown(gx);
          Zx === 1 / 0 ? Px || gx !== this.openButton ? Px || this.ignoredUntilMs.delete(gx) : this.ignoredUntilMs.set(gx, px + 250) : px >= Zx ? this.ignoredUntilMs.delete(gx) : Px && this.ignoredUntilMs.set(gx, 1 / 0)
        }
      }
    }
    const Jx = 6e3;
    class Qx {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(xx, px) {
        let {
          pressed: gx,
          vk: Zx
        } = xx;
        if (gx) {
          const xx = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== xx && px - xx < 1500 ? [...this.pressesAtMs, px] : [px], this.pressesAtMs.length >= 3) return 1
        }
        return Zx ? (this.downAtMs ??= px, Math.min(1, (px - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  7070: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      h: () => bx
    });
    var Zx = gx(74);
    const Px = new WeakMap,
      Ux = xx => {
        var px;
        const gx = xx.closest("[data-pad-slider]");
        return gx && null !== (px = Px.get(gx)) && void 0 !== px ? px : null
      },
      bx = (xx, px) => {
        const gx = (0, Zx.useRef)(px);
        gx.current = px, (0, Zx.useEffect)((() => {
          if (xx.current) return ((xx, px) => (Px.set(xx, px), () => {
            Px.get(xx) === px && Px.delete(xx)
          }))(xx.current, {
            adjust: xx => {
              gx.current.adjust(xx)
            },
            setFraction: xx => {
              gx.current.setFraction(xx)
            },
            endDrag: () => {
              gx.current.endDrag()
            }
          })
        }), [xx])
      }
  },
  11160: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      f: () => bx,
      g: () => Ux,
      i: () => Zx,
      m: () => Fx,
      p: () => zx,
      q: () => kx
    });
    const Zx = "controllerActionWheelOpen",
      Px = "controllerActionWheelAim",
      Ux = "controllerActionWheelCommit",
      bx = "controllerActionWheelClose",
      Fx = "controllerActionWheelPick";
    let fx = !1;
    const zx = () => fx,
      kx = xx => {
        fx = xx
      }
  },
  11151: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      g: () => Px
    });
    let Zx = 0;
    const Px = () => {
        Zx++
      },
      Ux = () => Zx
  },
  11051: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => Px,
      j: () => bx,
      l: () => Ux,
      m: () => Zx,
      q: () => zx
    });
    const Zx = "controllerQuickChatWheelOpen",
      Px = "controllerQuickChatWheelAim",
      Ux = "controllerQuickChatWheelCommit",
      bx = "controllerQuickChatWheelClose";
    let Fx = !1;
    const fx = () => Fx,
      zx = xx => {
        Fx = xx
      }
  },
  11081: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      f: () => Px
    });
    var Zx = gx(32);
    const Px = "localBlockBroken";

    function Ux() {
      return {
        onPlayerChangeBlock(xx, px, gx, Ux, bx, Fx) {
          "Air" === Fx && Zx.m.Ak(Px)
        }
      }
    }
  },
  11065: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(1489);

    function Px(xx, px) {
      var gx, Px;
      try {
        const gx = (0, Zx.d)();
        if ("function" === typeof gx) {
          const Zx = new gx(xx, px);
          if (Zx.type === xx) return Zx
        }
      } catch {}
      const Ux = document.createEvent("Event");
      return Ux.initEvent(xx, null !== (gx = null === px || void 0 === px ? void 0 : px.bubbles) && void 0 !== gx && gx, null !== (Px = null === px || void 0 === px ? void 0 : px.cancelable) && void 0 !== Px && Px), Ux
    }
  },
  11121: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(11123),
      Px = gx(757),
      Ux = gx(825);

    function bx(xx) {
      var px, gx;
      if ((0, Px.P)(xx)) return !0;
      const bx = null !== (px = null === (gx = Ux.siteUsedData[Ux.siteUsed]) || void 0 === gx ? void 0 : gx.adConfig.showRewardedAds) && void 0 !== px && px;
      for (const Px in xx) {
        const px = xx[Px];
        if (null !== px && void 0 !== px && px.items)
          for (const xx in px.items)
            if ((0, Zx.m)(px.items[xx], bx)) return !1
      }
      return !0
    }
  },
  11169: () => {},
  10555: (xx, px, gx) => {
    var Zx = {
      "./nintendo/A.svg": 10557,
      "./nintendo/B.svg": 10563,
      "./nintendo/Down.svg": 10565,
      "./nintendo/Home.svg": 10573,
      "./nintendo/LB.svg": 10579,
      "./nintendo/LS.svg": 10581,
      "./nintendo/LT.svg": 10587,
      "./nintendo/Left.svg": 10596,
      "./nintendo/LeftStick.svg": 10605,
      "./nintendo/Menu.svg": 10607,
      "./nintendo/RB.svg": 10609,
      "./nintendo/RS.svg": 10616,
      "./nintendo/RT.svg": 10622,
      "./nintendo/Right.svg": 10630,
      "./nintendo/RightStick.svg": 10635,
      "./nintendo/Up.svg": 10637,
      "./nintendo/View.svg": 10640,
      "./nintendo/X.svg": 10643,
      "./nintendo/Y.svg": 10651,
      "./playstation/A.svg": 10659,
      "./playstation/B.svg": 10668,
      "./playstation/Down.svg": 10677,
      "./playstation/Home.svg": 10681,
      "./playstation/LB.svg": 10685,
      "./playstation/LS.svg": 10692,
      "./playstation/LT.svg": 10696,
      "./playstation/Left.svg": 10700,
      "./playstation/LeftStick.svg": 10709,
      "./playstation/Menu.svg": 10718,
      "./playstation/RB.svg": 10723,
      "./playstation/RS.svg": 10725,
      "./playstation/RT.svg": 10728,
      "./playstation/Right.svg": 10730,
      "./playstation/RightStick.svg": 10733,
      "./playstation/Up.svg": 10742,
      "./playstation/View.svg": 10747,
      "./playstation/X.svg": 10754,
      "./playstation/Y.svg": 10761,
      "./steamdeck/A.svg": 10770,
      "./steamdeck/B.svg": 10775,
      "./steamdeck/Down.svg": 10780,
      "./steamdeck/Home.svg": 10786,
      "./steamdeck/LB.svg": 10792,
      "./steamdeck/LS.svg": 10794,
      "./steamdeck/LT.svg": 10800,
      "./steamdeck/Left.svg": 10807,
      "./steamdeck/LeftStick.svg": 10816,
      "./steamdeck/Menu.svg": 10820,
      "./steamdeck/RB.svg": 10827,
      "./steamdeck/RS.svg": 10832,
      "./steamdeck/RT.svg": 10840,
      "./steamdeck/Right.svg": 10844,
      "./steamdeck/RightStick.svg": 10851,
      "./steamdeck/Up.svg": 10858,
      "./steamdeck/View.svg": 10866,
      "./steamdeck/X.svg": 10871,
      "./steamdeck/Y.svg": 10876,
      "./xbox/A.svg": 10880,
      "./xbox/B.svg": 10885,
      "./xbox/Down.svg": 10890,
      "./xbox/Home.svg": 10892,
      "./xbox/LB.svg": 10899,
      "./xbox/LS.svg": 10904,
      "./xbox/LT.svg": 10910,
      "./xbox/Left.svg": 10918,
      "./xbox/LeftStick.svg": 10925,
      "./xbox/Menu.svg": 10933,
      "./xbox/RB.svg": 10941,
      "./xbox/RS.svg": 10946,
      "./xbox/RT.svg": 10951,
      "./xbox/Right.svg": 10959,
      "./xbox/RightStick.svg": 10962,
      "./xbox/Up.svg": 10964,
      "./xbox/View.svg": 10970,
      "./xbox/X.svg": 10977,
      "./xbox/Y.svg": 10983
    };

    function Px(xx) {
      var px = Ux(xx);
      return gx(px)
    }

    function Ux(xx) {
      if (!gx.o(Zx, xx)) {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }
      return Zx[xx]
    }
    Px.keys = function() {
      return Object.keys(Zx)
    }, Px.resolve = Ux, xx.exports = Px, Px.id = 10555
  },
  10557: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10563: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10565: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10573: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10579: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10581: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10587: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10596: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10605: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10607: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10609: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10616: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10622: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10630: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10635: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10637: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10640: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10643: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10651: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10659: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10668: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10677: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10681: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10685: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10692: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10696: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10700: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10709: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10718: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10723: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10725: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10728: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10730: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10733: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10742: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10747: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10754: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10761: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10770: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10775: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10780: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10786: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10792: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10794: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10800: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10807: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10816: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10820: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10827: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10832: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10840: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10844: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10851: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10858: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10866: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10871: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10876: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10880: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10885: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10890: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10892: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10899: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10904: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10910: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10918: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10925: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10933: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10941: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10946: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10951: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10959: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10962: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10964: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10970: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10977: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10983: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);