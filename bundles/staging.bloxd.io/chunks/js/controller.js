export const id = 34;
export const ids = [34];
export const modules = {
  9949: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => st,
      i: () => St,
      l: () => Mt
    });
    var dt = bt(44),
      qt = bt(5289),
      Kt = bt(1136),
      Wt = bt(1539),
      Dt = bt(19),
      Qt = bt(4672),
      Ct = bt(3108),
      Jt = bt(1261),
      Vt = bt(3611),
      pt = bt(2063),
      It = bt(2098),
      Tt = bt(1204),
      nt = bt(16),
      ot = bt(1745),
      rt = bt(1116),
      it = bt.n(rt),
      Rt = bt(9954),
      zt = bt(9962),
      lt = bt(9970),
      Bt = bt(9861),
      Yt = bt(9975),
      Nt = bt(4324),
      vt = (bt(9980), bt(1317));
    let Ot = null;

    function St() {
      return null !== Ot
    }

    function Mt() {
      return "pad" === Ot
    }

    function Ht() {
      return "inGame" === nt.e.get("gameState") && !(0, ot.u)()
    }

    function ct(tt) {
      return (0, zt.q)(tt, Jt.l, zt.f, zt.h, zt.i)
    }
    const st = (0, dt.memo)((function() {
      const {
        t: tt
      } = (0, Tt.J)(), {
        userContext: jt
      } = (0, Kt.d)(), [bt, nt] = (0, dt.useState)(null), [rt, St] = (0, dt.useState)(null), Mt = (0, dt.useRef)(null), st = (0, dt.useCallback)((tt => {
        Mt.current = tt, St(tt)
      }), []), mt = (0, dt.useRef)(0), et = (0, dt.useRef)(null), Ut = (0, dt.useRef)({
        x: 0,
        y: 0
      }), [Gt, xt] = (0, dt.useState)(0), ht = (0, dt.useMemo)((() => function(tt) {
        const jt = [];
        for (let dt = 0; dt < Jt.l; dt++) {
          var bt;
          jt.push(null !== (bt = tt[dt]) && void 0 !== bt ? bt : null)
        }
        return jt
      }((0, Vt.h)(jt.getPlayerCosmetics().emote))), [jt, Gt]);
      (0, It.d)("cosmeticsUpdated", (tt => {
        tt.some((tt => tt.local && "emote" === tt.aq)) && xt((tt => tt + 1))
      }));
      const Zt = (0, dt.useRef)(!1),
        Pt = (0, dt.useCallback)((function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === tt && (0, lt.g)(), Zt.current = jt, Ut.current = {
            x: 0,
            y: 0
          }, st(null), nt(tt)
        }), [st]),
        ut = (0, dt.useCallback)((() => {
          nt(null), st(null), Ut.current = {
            x: 0,
            y: 0
          }
        }), [st]),
        gt = (0, dt.useCallback)((tt => {
          if (Date.now() < mt.current) return;
          const jt = (0, Ct.h)(tt),
            bt = !!jt.holdUntilMove,
            dt = bt ? 600 : Math.ceil(1e3 * jt.animation.animation_length / Ct.e) + 200;
          mt.current = Date.now() + dt, et.current = tt, pt.gameBridge.send("playEmote", tt), pt.gameBridge.send("applyTemporaryThirdPerson", bt ? {} : {
            durationMs: dt
          })
        }), []);
      (0, Wt.g)("requestToggleEmoteWheel", (() => {
        null === bt ? Ht() && Pt("click") : ut()
      })), (0, Wt.g)("requestEmoteWheelHoldOpen", (() => {
        null === bt && Ht() && Pt((0, Rt.b)() ? "hold" : "click")
      })), (0, Wt.g)("requestEmoteWheelPadOpen", (tt => {
        null !== bt || !Ht() || (0, Bt.e)() || (0, Yt.q)() || Pt("pad", tt)
      })), (0, Wt.g)("requestEmoteRepeatLast", (() => {
        if (null !== bt || !Ht() || (0, Bt.e)() || (0, Yt.q)()) return;
        const tt = et.current;
        null !== tt && ht.includes(tt) ? gt(tt) : Pt("pad", !0)
      }));
      const Xt = () => {
        const tt = Mt.current,
          jt = null !== tt ? ht[tt] : null;
        null !== jt && "pad" === bt && Date.now() < mt.current || (ut(), null !== jt && gt(jt))
      };
      (0, Wt.g)("emoteWheelPadAim", (tt => {
        if ("pad" !== bt) return;
        const jt = (0, zt.E)(tt, Jt.l, Mt.current);
        st(null !== jt && null !== ht[jt] ? jt : null)
      })), (0, Wt.g)("requestEmoteWheelPadCommit", (tt => {
        "pad" !== bt || tt && Zt.current || Xt()
      })), (0, Wt.g)("appManagerUpdated|activeInputDevice", (tt => {
        null !== bt && "pad" === bt !== ("gamepad" === tt) && ut()
      })), (0, dt.useLayoutEffect)((() => (Ot = bt, (0, Qt.z)("emoteWheel", "pad" === bt), Dt.k.kC(Qt.r), () => {
        Ot = null, (0, Qt.z)("emoteWheel", !1), Dt.k.kC(Qt.r)
      })), [bt]), (0, Wt.g)("requestEmoteWheelHoldRelease", (() => {
        "hold" === bt && Xt()
      })), (0, Wt.g)("requestEmoteWheelClose", (() => {
        null !== bt && ut()
      })), (0, Wt.g)("appManagerUpdated|gameState", (tt => {
        "inGame" !== tt && ut()
      }));
      const Et = () => {
        (0, ot.u)() && ut()
      };
      if ((0, Wt.g)("appManagerUpdated|openEverythingMenuName", Et), (0, Wt.g)("appManagerUpdated|openInGameMenuName", Et), (0, Wt.g)("pointerLockUpdate", (tt => {
          tt || "hold" !== bt || ut()
        })), (0, dt.useEffect)((() => {
          if (null === bt) return;
          const tt = tt => {
            "Escape" === tt.key && (tt.stopImmediatePropagation(), tt.preventDefault(), ut())
          };
          return document.addEventListener("keydown", tt, !0), () => {
            document.removeEventListener("keydown", tt, !0)
          }
        }), [bt, ut]), (0, qt.c)(!0, "click" === bt, "EmoteWheelOverlay"), (0, dt.useEffect)((() => {
          if ("hold" === bt) return pt.gameBridge.send("holdEmoteWheel", !0), () => {
            pt.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [bt]), (0, dt.useEffect)((() => {
          if ("hold" !== bt) return;
          const tt = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            jt = zt.n * tt,
            dt = zt.m * tt,
            qt = tt => {
              let bt = Ut.current.x + tt.movementX,
                qt = Ut.current.y + tt.movementY;
              const Kt = Math.hypot(bt, qt);
              if (Kt > jt) {
                const tt = jt / Kt;
                bt *= tt, qt *= tt
              }
              Ut.current = {
                x: bt,
                y: qt
              }, st(function(tt, jt, bt, dt) {
                if (Math.hypot(tt, jt) < bt) return null;
                const qt = (0, zt.t)(tt, jt, Jt.l);
                return null === dt[qt] ? null : qt
              }(bt, qt, dt, ht))
            };
          return document.addEventListener("mousemove", qt), () => {
            document.removeEventListener("mousemove", qt)
          }
        }), [bt, ht, st]), null === bt) return null;
      const Ft = "hold" === bt || "pad" === bt,
        yt = null !== rt ? ht[rt] : null,
        Lt = null !== yt ? (0, Ct.h)(yt).displayName : tt("emotes:pickEmote");
      return (0, vt.jsx)("div", {
        className: it()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === bt
        }),
        onMouseDown: tt => {
          tt.target === tt.currentTarget && ut()
        },
        children: (0, vt.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * zt.n + "rem",
            height: 2 * zt.n + "rem"
          },
          children: [(0, vt.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${zt.l} ${zt.l}`,
            children: [ht.map(((jt, bt) => {
              const dt = null !== jt,
                qt = Ft && bt === rt;
              return (0, vt.jsx)("path", {
                d: ct(bt),
                className: it()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: qt,
                  EmoteWheelWedgeDisabled: !dt
                }),
                onClick: tt => {
                  tt.stopPropagation(), null !== jt && (tt => {
                    ut(), gt(tt)
                  })(jt)
                },
                "aria-label": null !== jt ? (0, Ct.h)(jt).displayName : tt("emotes:emptySlot")
              }, bt)
            })), (0, vt.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: zt.f,
              cy: zt.f,
              r: zt.i
            }), (0, vt.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: zt.f,
              cy: zt.f,
              r: zt.h
            }), Ft && null !== rt && (0, vt.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: ct(rt)
            })]
          }), ht.map(((tt, jt) => {
            const bt = null !== tt,
              dt = Ft && jt === rt,
              qt = (0, zt.w)(jt, Jt.l),
              Kt = zt.b * Math.cos(qt),
              Wt = zt.b * Math.sin(qt);
            return (0, vt.jsx)("div", {
              className: it()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: dt,
                EmoteWheelSlotIconDisabled: !bt
              }),
              style: {
                left: `calc(50% + ${Kt}rem)`,
                top: `calc(50% + ${Wt}rem)`,
                backgroundImage: bt ? `url(${(0,Nt.c)("emote",tt)})` : void 0
              },
              "aria-hidden": !0
            }, jt)
          })), (0, vt.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: Lt
          })]
        })
      })
    }))
  },
  5922: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Tt,
      g: () => zt,
      j: () => nt,
      m: () => Rt
    });
    var dt = bt(44),
      qt = bt(5927),
      Kt = bt(5088),
      Wt = bt(1473),
      Dt = bt(4216),
      Qt = bt(1116),
      Ct = bt.n(Qt),
      Jt = bt(1461),
      Vt = bt(1880),
      pt = bt(5949),
      It = bt(1317);

    function Tt(tt) {
      let {
        label: jt,
        onClick: bt,
        checked: dt,
        circleInfoText: qt,
        className: Dt,
        disabled: Qt,
        note: Jt
      } = tt;
      return (0, It.jsxs)("div", {
        "aria-disabled": Qt || void 0,
        "data-pad-focusable": !0,
        className: Ct()("SettingBox CheckboxContainer", {
          [Dt]: Dt,
          SettingBoxDisabled: Qt
        }),
        onClick: () => {
          Qt || bt(!dt)
        },
        children: [(0, It.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, It.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, It.jsx)(Kt.e, {
              className: "SettingsCheckbox",
              checked: dt,
              disabled: Qt,
              onChange: () => {}
            })
          }), (0, It.jsxs)("div", {
            className: "CheckboxText",
            children: [jt, qt && (0, It.jsx)("span", {
              onClick: tt => tt.stopPropagation(),
              children: (0, It.jsx)(Wt.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: qt
              })
            })]
          })]
        }), Jt && (0, It.jsx)("div", {
          className: "SettingNote",
          children: Jt
        })]
      })
    }

    function nt(tt) {
      let {
        name: jt,
        onChange: bt,
        min: qt,
        max: Kt,
        step: Dt,
        initValue: Qt,
        circleInfoText: Jt,
        format: Vt,
        className: pt,
        padStep: Tt,
        disabled: nt = !1,
        selectableMax: ot,
        cappedNote: rt,
        note: Rt,
        onChangeComplete: zt
      } = tt;
      const [lt, Bt] = (0, dt.useState)(Qt), Yt = (0, dt.useRef)(Qt);
      (0, dt.useEffect)((() => {
        Yt.current = Qt, Bt(Qt)
      }), [Qt]);
      const Nt = void 0 !== ot && ot < Kt,
        vt = Nt ? {
          "--slider-selectable": (ot - qt) / (Kt - qt)
        } : void 0,
        Ot = Nt && rt ? rt : Rt;
      return (0, It.jsxs)("div", {
        className: Ct()("SettingBox SettingsSliderDiv", {
          [pt]: pt,
          SettingBoxDisabled: nt,
          SliderCapped: Nt
        }),
        style: vt,
        children: [(0, It.jsxs)("div", {
          className: "SliderText",
          children: [`${jt}: ${Vt?Vt(lt):lt}`, Jt && (0, It.jsx)(Wt.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Jt
          })]
        }), (0, It.jsx)("div", {
          className: "SliderDiv",
          children: (0, It.jsx)(it, {
            value: lt,
            min: qt,
            max: Kt,
            step: Dt,
            onChange: tt => {
              if (Nt && tt >= ot && lt === ot) return;
              const jt = Nt ? Math.min(tt, ot) : tt;
              Yt.current = jt, Bt(jt), bt(jt)
            },
            onChangeComplete: zt && (() => {
              zt(Yt.current)
            }),
            format: Vt,
            padStep: Tt,
            disabled: nt
          })
        }), Ot && (0, It.jsx)("div", {
          className: "SettingNote",
          children: Ot
        })]
      })
    }
    const ot = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function rt(tt) {
      var jt;
      return (null !== (jt = String(tt).split(".")[1]) && void 0 !== jt ? jt : "").length
    }

    function it(tt) {
      let {
        value: jt,
        min: bt,
        max: Kt,
        step: Wt,
        onChange: Dt,
        orientation: Qt,
        reverse: Ct,
        setIsChanging: Jt,
        tooltip: Vt,
        labels: Tt,
        handleLabel: nt,
        format: it,
        onChangeStart: Rt,
        onChangeComplete: zt,
        padStep: lt,
        disabled: Bt = !1
      } = tt;
      const Yt = (0, dt.useRef)(null),
        Nt = (0, dt.useRef)(null);
      (0, dt.useLayoutEffect)((() => {
        var tt, jt, bt;
        const dt = null !== (tt = null === (jt = Yt.current) || void 0 === jt ? void 0 : jt.querySelector(".rangeslider")) && void 0 !== tt ? tt : null;
        null === dt || void 0 === dt || dt.setAttribute("data-pad-slider", ""), null === dt || void 0 === dt || dt.setAttribute("data-pad-focusable", ""), null === dt || void 0 === dt || null === (bt = dt.querySelector(".rangeslider__handle")) || void 0 === bt || bt.setAttribute("data-pad-slider-handle", ""), Nt.current = dt
      }), []), (0, dt.useLayoutEffect)((() => {
        var tt, jt;
        Bt ? null === (tt = Nt.current) || void 0 === tt || tt.setAttribute("aria-disabled", "true") : null === (jt = Nt.current) || void 0 === jt || jt.removeAttribute("aria-disabled")
      }), [Bt]);
      const vt = Math.max(rt(Wt), rt(bt)),
        Ot = tt => {
          if (tt >= Kt) return Kt;
          if (tt <= bt) return bt;
          const jt = Number((Math.round((tt - bt) / Wt) * Wt + bt).toFixed(vt));
          return Math.min(Kt, Math.max(bt, jt))
        },
        St = (0, dt.useRef)(zt);
      St.current = zt, (0, dt.useEffect)((() => {
        const tt = Yt.current;
        if (!tt) return;
        const jt = tt => {
          var jt;
          ot.has(tt.key) && (null === (jt = St.current) || void 0 === jt || jt.call(St))
        };
        return tt.addEventListener("keyup", jt), () => {
          tt.removeEventListener("keyup", jt)
        }
      }), []);
      const Mt = (0, dt.useRef)(!1);
      return (0, pt.f)(Nt, {
        adjust: tt => {
          if (Bt) return;
          const dt = null !== lt && void 0 !== lt ? lt : Math.max(Wt, Math.round((Kt - bt) / 20 / Wt) * Wt),
            qt = Ot(jt + tt * dt * (Ct ? -1 : 1));
          qt !== jt && (null === Rt || void 0 === Rt || Rt(), Dt(qt), null === zt || void 0 === zt || zt())
        },
        setFraction: tt => {
          if (Bt) return;
          const dt = Ot(bt + (Ct ? 1 - tt : tt) * (Kt - bt));
          dt !== jt && (Mt.current || (Mt.current = !0, null === Rt || void 0 === Rt || Rt()), Dt(dt))
        },
        endDrag: () => {
          Mt.current && (Mt.current = !1, null === zt || void 0 === zt || zt())
        }
      }), (0, It.jsx)("div", {
        ref: Yt,
        style: {
          display: "contents"
        },
        children: (0, It.jsx)(qt.d, {
          value: jt,
          min: bt,
          max: Kt,
          step: Wt,
          onChange: tt => {
            Dt(Ot(tt))
          },
          orientation: Qt,
          reverse: Ct,
          tooltip: Vt,
          labels: Tt,
          handleLabel: nt,
          format: it,
          onChangeStart: () => {
            null === Rt || void 0 === Rt || Rt(), null === Jt || void 0 === Jt || Jt(!0)
          },
          onChangeComplete: () => {
            null === Jt || void 0 === Jt || Jt(!1), null === zt || void 0 === zt || zt()
          }
        })
      })
    }
    async function Rt() {
      const tt = Jt.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await tt.getResult() && (0, Vt.reloadBloxd)()
    }

    function zt(tt) {
      let {
        label: jt,
        options: bt,
        value: dt,
        onChange: qt,
        circleInfoText: Kt
      } = tt;
      return (0, It.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, It.jsxs)("div", {
          className: "SliderText",
          children: [jt, Kt && (0, It.jsx)(Wt.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kt
          })]
        }), (0, It.jsx)(Dt.d, {
          ariaLabel: jt,
          options: bt,
          value: dt,
          onChange: qt
        })]
      })
    }
  },
  9901: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Kt
    });
    var dt = bt(2123);
    const qt = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Kt = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && qt.test(tt.keycode),
      Wt = tt => "Space" === tt ? "_" : dt.j[tt]
  },
  9954: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt
    });
    var dt = bt(16);

    function qt() {
      return !dt.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  9962: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => pt,
      E: () => It,
      b: () => Kt,
      f: () => Dt,
      h: () => Ct,
      i: () => Qt,
      l: () => Wt,
      m: () => qt,
      n: () => dt,
      q: () => Tt,
      t: () => Vt,
      w: () => Jt
    });
    const dt = 14,
      qt = 6,
      Kt = (dt + qt) / 2,
      Wt = 200,
      Dt = Wt / 2,
      Qt = Wt / 2 - 1,
      Ct = qt / dt * (Wt / 2),
      Jt = (tt, jt) => -Math.PI / 2 + 2 * tt * Math.PI / jt,
      Vt = (tt, jt, bt) => {
        const dt = 2 * Math.PI / bt;
        return (Math.round((Math.atan2(jt, tt) + Math.PI / 2) / dt) % bt + bt) % bt
      },
      pt = .5,
      It = (tt, jt, bt) => Math.hypot(tt.x, tt.y) < pt ? bt : Vt(tt.x, tt.y, jt),
      Tt = (tt, jt, bt, dt, qt) => {
        const Kt = Math.PI / jt,
          Wt = Jt(tt, jt),
          Dt = Wt - Kt,
          Qt = Wt + Kt,
          Ct = (tt, jt) => `${bt+tt*Math.cos(jt)} ${bt+tt*Math.sin(jt)}`;
        return [`M ${Ct(dt,Dt)}`, `L ${Ct(qt,Dt)}`, `A ${qt} ${qt} 0 0 1 ${Ct(qt,Qt)}`, `L ${Ct(dt,Qt)}`, `A ${dt} ${dt} 0 0 0 ${Ct(dt,Dt)}`, "Z"].join(" ")
      }
  },
  9998: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(44),
      qt = bt(9931),
      Kt = bt(3364);

    function Wt() {
      const tt = (0, Kt.h)("shopInfo"),
        [, jt] = (0, dt.useState)((() => (0, qt.d)(tt)));
      return (0, Kt.g)("shopInfo", (tt => {
        jt((0, qt.d)(tt))
      })), !(0, qt.d)(tt)
    }
  },
  9312: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Tt,
      e: () => Wt,
      h: () => qt,
      j: () => Kt,
      m: () => pt,
      o: () => Vt,
      s: () => Ct,
      t: () => Dt,
      w: () => dt,
      x: () => It
    });
    const dt = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      qt = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: dt
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Kt = {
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
      Wt = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Dt = tt => {
        var jt;
        return null !== (jt = Wt.find((jt => jt.includes(tt)))) && void 0 !== jt ? jt : [tt]
      },
      Qt = Object.fromEntries(qt.flatMap((tt => {
        let {
          group: jt,
          actions: bt
        } = tt;
        return bt.map((tt => [tt, jt]))
      }))),
      Ct = tt => Qt[tt],
      Jt = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Vt = tt => {
        var jt;
        return [Ct(tt), ...null !== (jt = Jt[tt]) && void 0 !== jt ? jt : []]
      },
      pt = new Set(["menu", "inventory", "keyboard"]),
      It = {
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
      Tt = new Set(["forward", "backward", "left", "right"])
  },
  9310: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Jt,
      C: () => vt,
      E: () => Ht,
      b: () => it,
      c: () => lt,
      e: () => pt,
      h: () => It,
      j: () => st,
      m: () => Mt,
      p: () => St,
      q: () => zt,
      r: () => ct,
      s: () => Nt,
      w: () => Rt,
      x: () => Ot
    });
    var dt = bt(9312),
      qt = bt(9314),
      Kt = bt(9304),
      Wt = bt(9333);
    const Dt = tt => {
        var jt, bt;
        return null !== (jt = null === (bt = dt.e.find((jt => {
          let [bt] = jt;
          return bt === tt
        }))) || void 0 === bt ? void 0 : bt[1]) && void 0 !== jt ? jt : tt
      },
      Qt = (tt, jt) => {
        var bt;
        const qt = Dt(jt);
        return null !== (bt = tt[qt]) && void 0 !== bt ? bt : dt.j[qt]
      },
      Ct = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((tt => {
        let [jt, bt] = tt;
        return [
          [jt, bt],
          [bt, jt]
        ]
      }))),
      Jt = (tt, jt) => null !== tt && void 0 !== tt ? tt : "nintendo" === jt,
      Vt = tt => Jt((0, qt.g)().swapConfirmBack, (0, qt.i)()) && Ct.get(tt) || tt,
      pt = tt => Qt((0, qt.g)().bindings, Vt(tt)),
      It = tt => dt.j[Dt(Vt(tt))],
      Tt = Object.keys(dt.j),
      nt = tt => "gameplay" === (0, dt.s)(tt) ? ["gameplay"] : (0, dt.o)(tt),
      ot = (tt, jt) => {
        const bt = nt(jt);
        return nt(tt).some((tt => bt.includes(tt)))
      },
      rt = (tt, jt, bt) => {
        const qt = Qt(tt, jt),
          Wt = new Set((0, dt.t)(jt)),
          Ct = [...Wt];
        for (let dt = Ct.pop(); dt; dt = Ct.pop())
          for (const jt of Tt) {
            const Kt = Qt(tt, jt);
            Wt.has(jt) || Kt !== bt && Kt !== qt || !ot(dt, jt) || (Wt.add(jt), Ct.push(jt))
          }
        const Jt = {
          ...tt
        };
        for (const Vt of Wt) {
          const jt = Qt(tt, Vt) === qt ? bt : qt,
            Wt = (0, dt.o)(Vt).some((tt => dt.m.has(tt)));
          if ((0, Kt.y)(jt) && Wt) return null;
          Jt[Dt(Vt)] = jt
        }
        for (const Kt of Object.keys(Jt)) Jt[Kt] === dt.j[Kt] && delete Jt[Kt];
        return Jt
      },
      it = (tt, jt) => null !== rt((0, qt.g)().bindings, Vt(tt), jt),
      Rt = (tt, jt) => {
        if (pt(tt) === jt) return !0;
        const bt = rt((0, qt.g)().bindings, Vt(tt), jt);
        return !!bt && ((0, qt.k)({
          bindings: bt
        }), !0)
      },
      zt = (tt, jt) => {
        const bt = (0, dt.t)(jt);
        return Tt.filter((jt => Dt(jt) === jt && !bt.includes(jt) && Qt(tt, Vt(jt)) !== pt(jt)))
      },
      lt = ["southpaw", "triggersSwapped"],
      Bt = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Yt = tt => Object.keys(Bt[tt]),
      Nt = (tt, jt) => "southpaw" === tt ? jt.swapSticks : Yt(tt).every((bt => Qt(jt.bindings, bt) === Bt[tt][bt])),
      vt = (tt, jt) => {
        const bt = (0, qt.g)();
        let Kt = bt.bindings;
        for (const qt of Yt(tt)) {
          const bt = jt ? Bt[tt][qt] : dt.j[qt];
          if (Kt = rt(Kt, qt, bt), !Kt) return !1
        }
        return (0, qt.k)({
          swapSticks: "southpaw" === tt ? jt : bt.swapSticks,
          bindings: Kt
        }), !0
      },
      Ot = () => {
        (0, qt.k)({
          swapSticks: !1,
          bindings: {}
        })
      },
      St = () => (0, qt.g)().swapSticks ? "RightStick" : "LeftStick",
      Mt = () => (0, qt.g)().swapSticks ? "LeftStick" : "RightStick",
      Ht = tt => (0, qt.g)().swapSticks && (0, Kt.y)(tt),
      ct = tt => Ht(tt) ? St() : Mt(),
      st = tt => {
        if (dt.A.has(tt)) return St();
        const jt = dt.x[tt];
        return jt && ("leaderboard" !== jt || (0, Wt.f)(tt, (0, Wt.d)())) ? pt(jt) : null
      }
  },
  9295: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      ControllerCategory: () => zD,
      ControllerGlyph: () => Nq,
      ControllerRoot: () => zW,
      PadLobbyShortcuts: () => xW,
      PadSneakChip: () => SW,
      PadTooltip: () => HW,
      attachPressToContinue: () => FW,
      getBoundButton: () => Jt.e,
      getControllerSettings: () => pt.g,
      getGlyphForNoaAction: () => Jt.j,
      getInventoryCursorState: () => BD,
      getMenuShortcutButton: () => Eb,
      getPadGlyphIconName: () => NW,
      getPadGlyphIconUrl: () => vW,
      getPadRepeatTiming: () => nt.d,
      handOverPadFocus: () => ND,
      hasActivePad: () => lD,
      isPadSteppingSlots: () => YD
    });
    const dt = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var qt = bt(1204),
      Kt = bt(1511),
      Wt = bt(9300),
      Dt = bt(64),
      Qt = bt(16),
      Ct = bt(19),
      Jt = bt(9310),
      Vt = bt(9342),
      pt = bt(9314),
      It = bt(9349),
      Tt = bt(9304),
      nt = bt(9805),
      ot = bt(9812),
      rt = bt(1799);
    const it = (tt, jt, bt) => Math.max(jt, Math.min(bt, tt)),
      Rt = tt => Math.min(tt.width, tt.height) / 720,
      zt = tt => Math.max(.15, tt);
    class lt {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(tt, jt) {
        const bt = Math.hypot(tt.x, tt.y) >= (tt => Math.max(.3, tt))(jt);
        return this.locked ? (this.locked = bt, !1) : bt
      }
    }
    const Bt = (tt, jt) => {
        const bt = it(jt.dtMs, 0, 100),
          dt = bt / 1e3,
          qt = Rt(jt.viewport) * (jt.cursorSpeedPercent / 100),
          Kt = (0, Tt.f)(jt.stick, zt(jt.moveDeadzone)),
          Wt = Math.hypot(Kt.x, Kt.y),
          Dt = ((tt, jt, bt) => {
            if (jt < .3) return 0;
            const dt = bt / 350;
            return jt >= .85 ? Math.min(1, tt + dt) : Math.max(0, tt - dt)
          })(tt.speedRamp, Wt, bt);
        let Qt = tt.x,
          Ct = tt.y;
        if (Wt > 0) {
          const tt = .45 + .55 * Dt,
            bt = jt.context.overInteractive ? .45 : 1,
            Jt = 1400 * (tt => {
              const jt = it(tt, 0, 1);
              return .3 * jt + .7 * jt * jt
            })(Wt) * qt * tt * bt;
          Qt += Kt.x / Wt * Jt * dt, Ct += Kt.y / Wt * Jt * dt
        }
        const Jt = Math.hypot(jt.dpad.x, jt.dpad.y);
        if (Jt > 0) {
          const tt = 500 * qt;
          Qt += jt.dpad.x / Jt * tt * dt, Ct += jt.dpad.y / Jt * tt * dt
        }
        const Vt = jt.context.magnetTarget;
        if (Vt && Wt < .3 && 0 === Jt) {
          const tt = ((tt, jt, bt, dt, qt) => {
            const Kt = jt.x - tt.x,
              Wt = jt.y - tt.y,
              Dt = Math.hypot(Kt, Wt);
            if (0 === Dt) return {
              x: 0,
              y: 0
            };
            const Qt = Math.min(Dt, qt * (1 - dt / .3));
            let Ct = Kt / Dt * Qt,
              Jt = Wt / Dt * Qt;
            if (dt > 0) {
              const tt = bt.x / dt,
                jt = bt.y / dt,
                qt = Ct * tt + Jt * jt;
              qt < 0 && (Ct -= qt * tt, Jt -= qt * jt)
            }
            return {
              x: Ct,
              y: Jt
            }
          })({
            x: Qt,
            y: Ct
          }, Vt, Kt, Wt, 120 * Rt(jt.viewport) * dt);
          Qt += tt.x, Ct += tt.y
        }
        return {
          x: it(Qt, 0, Math.max(0, jt.viewport.width - 1)),
          y: it(Ct, 0, Math.max(0, jt.viewport.height - 1)),
          speedRamp: Dt
        }
      },
      Yt = tt => {
        const jt = (0, Tt.f)(tt, .2);
        return 0 !== jt.x || 0 !== jt.y
      },
      Nt = (tt, jt) => {
        const bt = (0, Tt.f)(tt, .2),
          dt = Math.hypot(bt.x, bt.y);
        if (0 === dt) return {
          x: 0,
          y: 0
        };
        const qt = dt * dt * 1600,
          Kt = it(jt, 0, 100) / 1e3;
        return {
          x: bt.x / dt * qt * Kt,
          y: bt.y / dt * qt * Kt
        }
      },
      vt = (tt, jt) => "y" === jt ? tt.scrollHeight > tt.clientHeight + 1 : tt.scrollWidth > tt.clientWidth + 1,
      Ot = (tt, jt) => {
        if (!vt(tt, jt)) return !1;
        const bt = getComputedStyle(tt),
          dt = "y" === jt ? bt.overflowY : bt.overflowX;
        return "auto" === dt || "scroll" === dt
      },
      St = (tt, jt, bt) => {
        for (let Kt = tt instanceof HTMLElement ? tt : null !== (dt = null === tt || void 0 === tt ? void 0 : tt.parentElement) && void 0 !== dt ? dt : null; Kt; Kt = Kt.parentElement) {
          var dt;
          if (Ot(Kt, jt)) return Kt;
          if (Kt === bt) return null
        }
        if (bt) return null;
        const qt = document.scrollingElement;
        return qt instanceof HTMLElement && vt(qt, jt) ? qt : null
      },
      Mt = new WeakMap,
      Ht = (tt, jt) => {
        const bt = performance.now(),
          dt = Mt.get(tt);
        if (dt && dt.axis === jt && bt - dt.atMs < 500 && (!dt.container || dt.container.isConnected)) return dt.container;
        const qt = ct(tt, jt);
        return Mt.set(tt, {
          axis: jt,
          atMs: bt,
          container: qt
        }), qt
      },
      ct = (tt, jt) => {
        let bt = Ot(tt, jt) ? tt : null,
          dt = bt ? bt.clientWidth * bt.clientHeight : 0;
        for (const qt of tt.querySelectorAll("*")) {
          const tt = qt.clientWidth * qt.clientHeight;
          tt > dt && Ot(qt, jt) && (bt = qt, dt = tt)
        }
        return bt
      },
      st = (tt, jt, bt) => "y" === jt ? bt < 0 ? tt.scrollTop > 0 : tt.scrollTop + tt.clientHeight < tt.scrollHeight - 1 : bt < 0 ? tt.scrollLeft > 0 : tt.scrollLeft + tt.clientWidth < tt.scrollWidth - 1,
      mt = (tt, jt, bt) => {
        "y" === jt ? tt.scrollBy({
          top: bt,
          behavior: "instant"
        }) : tt.scrollBy({
          left: bt,
          behavior: "instant"
        })
      },
      et = tt => {
        if (!tt || tt === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const jt = tt.getBoundingClientRect(),
          bt = Math.max(0, jt.left),
          dt = Math.max(0, jt.top);
        return new DOMRect(bt, dt, Math.min(window.innerWidth, jt.right) - bt, Math.min(window.innerHeight, jt.bottom) - dt)
      },
      Ut = (tt, jt) => tt.left < jt.right && jt.left < tt.right && tt.top < jt.bottom && jt.top < tt.bottom;
    var Gt = bt(44),
      xt = bt(1116),
      ht = bt.n(xt),
      Zt = bt(1317);
    let Pt = 0,
      ut = !1;
    class gt {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(tt) {
        this.element = tt, this.shownKey = "", this.gap = null
      }
      show(tt) {
        const jt = this.element;
        if (!jt) return;
        const bt = tt ? this.keepOnScreen(jt, tt) : null,
          dt = bt ? `${bt.left},${bt.top},${bt.width},${bt.height}` : "";
        if (dt === this.shownKey) return;
        const qt = "" === this.shownKey;
        this.shownKey = dt, jt.classList.toggle("Visible", null !== bt), bt && (jt.classList.toggle("Snap", qt), jt.style.width = `${bt.width}px`, jt.style.height = `${bt.height}px`, jt.style.transform = `translate(${bt.left}px, ${bt.top}px)`, qt && (jt.offsetWidth, jt.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(tt, jt) {
        var bt;
        const dt = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!ut){ut=!0;const tt=document.createElement("div");tt.setAttribute("aria-hidden","true"),tt.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(tt),new ResizeObserver((()=>{Pt++})).observe(tt)}return String(Pt)})()}`;
        (null === (bt = this.gap) || void 0 === bt ? void 0 : bt.key) !== dt && (this.gap = {
          px: parseFloat(getComputedStyle(tt).paddingLeft) || 0,
          key: dt
        });
        const qt = this.gap.px + 2,
          Kt = Math.max(jt.left, qt),
          Wt = Math.max(jt.top, qt),
          Dt = Math.min(jt.left + jt.width, window.innerWidth - qt),
          Qt = Math.min(jt.top + jt.height, window.innerHeight - qt);
        return Dt <= Kt || Qt <= Wt ? jt : {
          left: Kt,
          top: Wt,
          width: Dt - Kt,
          height: Qt - Wt
        }
      }
    }
    const Xt = tt => {
      let {
        placer: jt,
        className: bt
      } = tt;
      const dt = (0, Gt.useCallback)((tt => {
        jt.setElement(tt)
      }), [jt]);
      return (0, Zt.jsx)("div", {
        ref: dt,
        className: ht()("PadReticle", bt),
        "aria-hidden": !0
      })
    };
    var Et = bt(9816);
    const Ft = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const yt = new class {
      constructor() {
        this.state = Ft, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(tt) {
        if (jt = this.state, bt = tt, (jt.visible || bt.visible) && (jt.visible !== bt.visible || jt.x !== bt.x || jt.y !== bt.y || jt.pressed !== bt.pressed)) {
          var jt, bt;
          this.state = tt;
          for (const jt of this.listeners) jt(tt)
        }
      }
      hide() {
        this.set(Ft)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    };
    var Lt = bt(9826);
    const kt = (tt, jt) => {
        let {
          kind: bt,
          holding: dt,
          hasPress: qt,
          hasBack: Kt,
          slotHasItem: Wt
        } = jt;
        switch (tt) {
          case "primary":
            return "slot" === bt ? "slotPrimary" : "recipe" === bt || "button" === bt ? qt ? "pressPrimary" : "click" : "textField" === bt ? "openKeyboard" : null;
          case "secondary":
            return "slot" === bt ? "slotSecondary" : "button" !== bt && "recipe" !== bt || !qt ? null : "pressSecondary";
          case "quickMove":
            return "slot" === bt && Wt ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === bt && Wt && !dt ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return dt ? "cancel" : Kt ? "pressBack" : "close"
        }
      },
      ft = tt => {
        const jt = [];
        if (tt.hotbarPicking) return jt.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), jt.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), jt;
        if (tt.holding) "slot" === tt.kind ? (jt.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), jt.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === tt.kind && jt.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), jt.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), jt.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), tt.openButtonCloses && jt.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var bt;
          "slot" === tt.kind && tt.slotHasItem ? (jt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), jt.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), jt.push({
            actions: ["inventoryQuickMove"],
            labelKey: tt.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), jt.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), jt.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== tt.kind && "recipe" !== tt.kind || !tt.pressHints ? "button" === tt.kind || "recipe" === tt.kind ? jt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === tt.kind && jt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (tt.pressHints.primary && jt.push({
            actions: ["inventoryPrimary"],
            labelKey: tt.pressHints.primary
          }), tt.pressHints.secondary && jt.push({
            actions: ["inventorySecondary"],
            labelKey: tt.pressHints.secondary
          }));
          const dt = null === (bt = tt.pressHints) || void 0 === bt ? void 0 : bt.back;
          dt && jt.push({
            actions: ["inventoryClose"],
            labelKey: dt
          });
          const qt = [];
          tt.openButtonCloses && qt.push("inventory"), dt || qt.push("inventoryClose"), qt.length > 0 && jt.push({
            actions: qt,
            labelKey: "inventoryClose"
          })
        }
        return jt.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), tt.hasCategories ? jt.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : tt.hasList && jt.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), jt
      };
    var wt = bt(9830),
      At = bt(3283);
    class tj {
      constructor(tt) {
        this.probes = tt, this.byContainer = new Map, this.byParent = new Map
      }
      find(tt, jt) {
        const bt = St(tt, "y", jt);
        if (!bt) return null;
        let dt = this.byContainer.get(bt);
        return dt || (this.probes.push({
          element: bt,
          rect: qj(bt.getBoundingClientRect())
        }), dt = {
          container: bt,
          box: et(bt),
          group: dj(bt)
        }, this.byContainer.set(bt, dt)), dt
      }
      findForParent(tt, jt) {
        let bt = this.byParent.get(tt);
        return void 0 === bt && (bt = this.find(tt, jt), this.byParent.set(tt, bt)), bt
      }
    }
    const jj = new WeakMap;
    let bj = 0;
    const dj = tt => {
        let jt = jj.get(tt);
        return jt || (jt = "el:" + bj++, jj.set(tt, jt)), jt
      },
      qj = tt => ({
        left: tt.left,
        top: tt.top,
        width: tt.width,
        height: tt.height
      }),
      Kj = tt => tt.width > 0 && tt.height > 0,
      Wj = (tt, jt) => Kj(tt) && tt.left + tt.width > 0 && tt.top + tt.height > 0 && tt.left < jt.width && tt.top < jt.height,
      Dj = (tt, jt, bt) => {
        const dt = tt.top + tt.height / 2;
        return Wj(tt, jt) && (!bt || dt >= bt.top && dt <= bt.bottom)
      },
      aj = tt => ({
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2
      }),
      Qj = (tt, jt, bt) => tt < 0 ? bt >= 0 ? 0 : jt - 1 : ((tt + bt) % jt + jt) % jt,
      Cj = tt => "Left" === tt || "Right" === tt,
      Jj = (tt, jt, bt) => {
        const dt = Cj(bt),
          qt = dt ? tt.top : tt.left,
          Kt = dt ? tt.height : tt.width,
          Wt = dt ? jt.top : jt.left,
          Dt = dt ? jt.height : jt.width,
          Qt = Math.max(0, Math.max(Wt - (qt + Kt), qt - (Wt + Dt)));
        return Kt > 1.5 * Dt ? {
          gap: Qt,
          offset: Math.max(0, Wt - qt) + .1 * Math.max(0, qt - Wt)
        } : {
          gap: Qt,
          offset: Math.abs(Wt + Dt / 2 - (qt + Kt / 2))
        }
      },
      Vj = (tt, jt, bt) => {
        const dt = ((tt, jt, bt) => {
          const dt = aj(tt),
            qt = aj(jt),
            Kt = Cj(bt) ? Math.min(tt.width, jt.width) / 4 : Math.min(tt.height, jt.height) / 4;
          switch (bt) {
            case "Right":
              return qt.x - dt.x >= Kt ? Math.max(0, jt.left - (tt.left + tt.width)) : null;
            case "Left":
              return dt.x - qt.x >= Kt ? Math.max(0, tt.left - (jt.left + jt.width)) : null;
            case "Down":
              return qt.y - dt.y >= Kt ? Math.max(0, jt.top - (tt.top + tt.height)) : null;
            case "Up":
              return dt.y - qt.y >= Kt ? Math.max(0, tt.top - (jt.top + jt.height)) : null
          }
        })(tt, jt, bt);
        if (null === dt) return null;
        const qt = Jj(tt, jt, bt);
        return dt + 3 * qt.gap + .5 * qt.offset
      },
      pj = (tt, jt) => jt.visible || null !== jt.scrollGroup && jt.scrollGroup === tt.scrollGroup,
      Ij = (tt, jt, bt, dt) => {
        let qt = null,
          Kt = 1 / 0;
        for (const Wt of jt) {
          if (Wt.key === tt.key || !pj(tt, Wt) || !dt(Wt)) continue;
          const jt = Vj(tt.rect, Wt.rect, bt);
          null !== jt && jt < Kt && (qt = Wt, Kt = jt)
        }
        return qt
      },
      Tj = (tt, jt, bt) => {
        const dt = Ij(tt, jt, bt, (() => !0));
        if (!dt || Cj(bt) || null === tt.scrollGroup || dt.scrollGroup === tt.scrollGroup) return dt;
        const qt = Ij(tt, jt, bt, (jt => 0 === Jj(tt.rect, jt.rect, bt).gap));
        return null !== qt && void 0 !== qt ? qt : dt
      },
      nj = (tt, jt, bt) => {
        let dt = null,
          qt = 1 / 0;
        for (const Kt of jt) {
          if (!Kt.visible || bt && !bt(Kt)) continue;
          const jt = aj(Kt.rect),
            Wt = Math.hypot(jt.x - tt.x, jt.y - tt.y);
          Wt < qt && (dt = Kt, qt = Wt)
        }
        return dt
      },
      oj = tt => {
        const {
          rect: jt,
          clip: bt
        } = tt;
        if (!bt) return jt;
        const dt = Math.max(jt.left, bt.left),
          qt = Math.max(jt.top, bt.top);
        return {
          left: dt,
          top: qt,
          width: Math.min(jt.left + jt.width, bt.left + bt.width) - dt,
          height: Math.min(jt.top + jt.height, bt.top + bt.height) - qt
        }
      },
      rj = (tt, jt) => jt.x >= tt.left && jt.x < tt.left + tt.width && jt.y >= tt.top && jt.y < tt.top + tt.height,
      ij = (tt, jt) => {
        let bt = null,
          dt = 1 / 0;
        for (const qt of jt) {
          const jt = oj(qt);
          (qt.visible || qt.clip) && rj(jt, tt) && (jt.width * jt.height < dt && (bt = qt, dt = jt.width * jt.height))
        }
        return bt
      },
      Rj = tt => {
        let jt = null;
        for (const bt of tt) {
          if (!bt.visible) continue;
          if (!jt) {
            jt = bt;
            continue
          }
          const tt = Math.min(jt.rect.height, bt.rect.height) / 2,
            dt = bt.rect.top - jt.rect.top;
          (dt < -tt || Math.abs(dt) <= tt && bt.rect.left < jt.rect.left) && (jt = bt)
        }
        return jt
      },
      zj = (tt, jt, bt, dt, qt) => {
        const Kt = qt % jt,
          Wt = Math.floor(qt / jt);
        return {
          left: tt.left + Kt * bt,
          top: tt.top + Wt * dt,
          width: tt.width,
          height: tt.height
        }
      },
      lj = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Bj = ".LazyLoadedItemWrapper",
      Yj = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Nj = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      vj = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Oj = tt => tt.hasAttribute("data-inven-idx") ? "slot" : tt.hasAttribute("data-recipe-key") ? "recipe" : tt.hasAttribute("data-craft-ingredient") || (0, At.z)(tt) ? "info" : (0, Et.F)(tt) ? "textField" : "button",
      Sj = (tt, jt) => "slot" === jt ? Number(tt.getAttribute("data-inven-idx")) : null,
      Mj = tt => tt.matches(Bj) ? tt.querySelector(Yj) : tt,
      Hj = tt => {
        var jt, bt;
        return {
          element: tt,
          recipe: null !== (jt = tt && (null === (bt = Mj(tt)) || void 0 === bt ? void 0 : bt.getAttribute("data-recipe-key"))) && void 0 !== jt ? jt : null
        }
      },
      cj = tt => {
        const jt = Mj(tt);
        if (!jt) return {
          kind: "pending",
          idx: null
        };
        const bt = Oj(jt);
        return {
          kind: bt,
          idx: Sj(jt, bt)
        }
      },
      sj = tt => {
        const jt = [];
        for (const [bt, dt] of Nj) {
          tt.matches(dt) && jt.push([bt, tt]);
          for (const qt of tt.querySelectorAll(dt)) jt.push([bt, qt])
        }
        return jt
      },
      mj = (tt, jt) => {
        for (const [bt, dt] of tt)
          if (dt.contains(jt)) return bt;
        return "other"
      },
      ej = (tt, jt, bt, dt, qt, Kt, Wt, Dt) => {
        var Qt;
        const Ct = tt.children,
          Jt = qj(Ct[0].getBoundingClientRect()),
          Vt = [{
            element: Ct[0],
            rect: Jt
          }];
        if (Kt.push(Vt[0]), 0 === Jt.width || 0 === Jt.height) return;
        let pt = 1;
        for (; pt < Ct.length && Math.abs(Ct[pt].getBoundingClientRect().top - Jt.top) < 1;) pt++;
        const It = tt => {
            const jt = {
              element: Ct[tt],
              rect: qj(Ct[tt].getBoundingClientRect())
            };
            return Kt.push(jt), Vt.push(jt), jt.rect
          },
          Tt = pt > 1 ? It(1).left - Jt.left : Jt.width,
          nt = Ct.length > pt ? It(pt).top - Jt.top : Jt.height,
          ot = Wt.find(tt, jt);
        let rt = null;
        if (ot) {
          var it;
          const {
            container: tt,
            box: jt
          } = ot;
          rt = null !== (it = Dt.get(tt)) && void 0 !== it ? it : null, rt || (rt = {
            top: tt.scrollTop,
            left: tt.scrollLeft,
            box: jt,
            viewport: dt,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Dt.set(tt, rt)), rt.probes.push(...Vt)
        }
        const Rt = qt.length;
        for (let Yt = 0; Yt < Ct.length; Yt++) {
          var zt, lt, Bt;
          const tt = Ct[Yt],
            jt = zj(Jt, pt, Tt, nt, Yt),
            Kt = tt.firstElementChild ? tt.querySelector(Yj) : null,
            Wt = Kt ? Oj(Kt) : "pending";
          qt.push({
            key: dj(tt),
            rect: jt,
            panel: bt,
            scrollGroup: null !== (zt = null === ot || void 0 === ot ? void 0 : ot.group) && void 0 !== zt ? zt : null,
            visible: Dj(jt, dt, null === ot || void 0 === ot ? void 0 : ot.box),
            clip: null !== (lt = null === ot || void 0 === ot ? void 0 : ot.box) && void 0 !== lt ? lt : null,
            element: tt,
            kind: Wt,
            idx: Kt ? Sj(Kt, Wt) : null,
            scrollContainer: null !== (Bt = null === ot || void 0 === ot ? void 0 : ot.container) && void 0 !== Bt ? Bt : null
          })
        }
        null === (Qt = rt) || void 0 === Qt || Qt.targets.push(...qt.slice(Rt))
      },
      Uj = tt => tt instanceof Element && null !== tt.closest(Bj),
      Gj = tt => null !== tt.scrollContainer && Uj(tt.element);
    class xj {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(tt, jt, bt, dt) {
        this.latched = {
          source: tt,
          focusKey: jt,
          sinceMs: bt,
          hold: {
            id: ++this.presses,
            holdMs: dt
          }
        }
      }
      update(tt, jt, bt) {
        const dt = this.latched;
        return dt ? tt && jt === dt.focusKey ? bt - dt.sinceMs < dt.hold.holdMs ? null : (this.latched = null, dt.source) : (this.latched = null, null) : null
      }
      getHold() {
        var tt, jt;
        return null !== (tt = null === (jt = this.latched) || void 0 === jt ? void 0 : jt.hold) && void 0 !== tt ? tt : null
      }
      reset() {
        this.latched = null
      }
    }
    var hj = bt(9839);
    const Zj = {
        kind: "none"
      },
      Pj = tt => ({
        x: tt.clientX,
        y: tt.clientY
      }),
      uj = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class gj {
      constructor() {
        this.hovered = Zj, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(tt, jt, bt, dt, qt) {
        const Kt = null !== jt ? {
            kind: "slot",
            idx: jt
          } : bt ? {
            kind: "element",
            element: bt
          } : Zj,
          Wt = `${qt}|${Math.round(dt.clientX)},${Math.round(dt.clientY)}`,
          Dt = (Qt = this.hovered, Ct = Kt, "slot" === Qt.kind && "slot" === Ct.kind ? Qt.idx === Ct.idx : "element" === Qt.kind && "element" === Ct.kind ? Qt.element === Ct.element : Qt.kind === Ct.kind);
        var Qt, Ct;
        if (Dt && Wt === this.signature) return;
        const Jt = !Dt || qt !== this.holding || "" === this.signature;
        this.signature = Wt, this.holding = qt, this.lastPoint = dt;
        const Vt = this.hovered;
        if (this.hovered = Kt, "slot" === Kt.kind) return this.leaveElement(Vt, null, dt), void(Jt ? tt.hover(Kt.idx, dt) : tt.moveTo(dt));
        if (Dt) return void("element" === Kt.kind ? (0, Et.m)(Kt.element, Kt.element, Pj(dt)) : tt.hover(null, dt));
        tt.hover(null, dt);
        const pt = "element" === Kt.kind ? Kt.element : null;
        "element" === Vt.kind ? (0, Et.m)(Vt.element, pt, Pj(dt)) : pt && (0, Et.m)(null, pt, Pj(dt))
      }
      invalidate() {
        this.signature = ""
      }
      clear(tt) {
        const jt = this.hovered;
        this.hovered = Zj, this.signature = "", "none" !== jt.kind && (this.leaveElement(jt, null, this.lastPoint), tt && "slot" === jt.kind && tt.hover(null, this.lastPoint))
      }
      leaveElement(tt, jt, bt) {
        "element" === tt.kind && (0, Et.m)(tt.element, jt, Pj(bt))
      }
    }
    class Xj {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(tt, jt) {
        Yt(tt) && (this.lastTiltedMs = jt)
      }
      allowsClick(tt) {
        return tt - this.lastTiltedMs > 150
      }
    }
    class Ej {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(tt) {
        return 0 !== (0, Tt.f)(tt, .2).y
      }
      step(tt, jt, bt) {
        tt !== this.container && (this.container = tt, this.remainder = 0);
        const dt = Nt(jt, bt).y;
        if (0 === dt) return this.remainder = 0, !1;
        const qt = this.remainder + dt,
          Kt = Math.trunc(qt);
        if (this.remainder = qt - Kt, 0 === Kt) return !1;
        const Wt = tt.scrollTop;
        return tt.scrollTop = Wt + Kt, tt.scrollTop !== Wt
      }
      current() {
        var tt;
        return null !== (tt = this.container) && void 0 !== tt && tt.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Fj = bt(9842);
    const yj = "[data-pad-inventory-default]",
      Lj = ".HotBarGameItemsContainer .InvenItem.Selected",
      kj = {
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
      fj = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      wj = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Aj = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      tb = [...wj, ...Aj],
      jb = () => {
        return tt = (0, Jt.e)("inventory"), !tb.map(Jt.e).includes(tt) && !(0, Tt.y)(tt);
        var tt
      },
      bb = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      db = (tt, jt) => {
        const bt = !(null === jt || void 0 === jt || !jt.isHolding());
        return function(tt, jt) {
          const bt = tt.find((tt => tt.visible && jt(tt)));
          if (bt) return bt;
          for (var dt = arguments.length, qt = new Array(dt > 2 ? dt - 2 : 0), Kt = 2; Kt < dt; Kt++) qt[Kt - 2] = arguments[Kt];
          for (const Wt of qt) {
            const jt = Rj(tt.filter(Wt));
            if (jt) return jt
          }
          return Rj(tt)
        }(tt, (tt => {
          const {
            element: jt
          } = tt;
          return jt.matches(yj) || null !== jt.querySelector(yj) || jt.matches(Lj)
        }), (tt => "slot" === tt.kind ? bt || null !== tt.idx && !(null === jt || void 0 === jt || !jt.hasItemAt(tt.idx)) : "recipe" === tt.kind || "pending" === tt.kind), (tt => "slot" === tt.kind || "button" === tt.kind))
      };
    class qb {
      constructor() {
        this.set = null, this.observer = new MutationObserver((tt => {
          tt.some((tt => !Uj(tt.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = tt => {
          this.scrolled(tt.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const tt = [],
              jt = [];
            let bt = !1;
            const dt = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              qt = new Map,
              Kt = new tj(jt);
            for (const Vt of document.querySelectorAll(lj)) {
              const Jt = sj(Vt);
              bt ||= null !== Vt.querySelector(".CreativeCategoryTab");
              for (const bt of Vt.querySelectorAll(`${Bj}:first-child`)) {
                const Wt = bt.parentElement;
                ej(Wt, Vt, mj(Jt, Wt), dt, tt, jt, Kt, qt)
              }
              for (const bt of Vt.querySelectorAll(Yj)) {
                var Wt, Dt, Qt, Ct;
                if (bt.closest(Bj) || bt.closest("[data-pad-ignore]")) continue;
                const pt = null === (Wt = bt.parentElement) || void 0 === Wt ? void 0 : Wt.closest(Yj);
                if (pt && Vt.contains(pt)) continue;
                const It = Oj(bt),
                  Tt = Sj(bt, It);
                if (-1 === Tt) continue;
                const nt = qj(bt.getBoundingClientRect());
                jt.push({
                  element: bt,
                  rect: nt
                });
                const ot = Kt.findForParent(bt.parentElement, Vt),
                  rt = ot && !qt.has(ot.container) ? ot : null;
                (rt ? Kj(nt) : Wj(nt, dt)) && tt.push({
                  key: dj(bt),
                  rect: nt,
                  panel: mj(Jt, bt),
                  scrollGroup: null !== (Dt = null === rt || void 0 === rt ? void 0 : rt.group) && void 0 !== Dt ? Dt : null,
                  visible: Dj(nt, dt, null === rt || void 0 === rt ? void 0 : rt.box),
                  clip: null !== (Qt = null === rt || void 0 === rt ? void 0 : rt.box) && void 0 !== Qt ? Qt : null,
                  element: bt,
                  kind: It,
                  idx: Tt,
                  scrollContainer: null !== (Ct = null === rt || void 0 === rt ? void 0 : rt.container) && void 0 !== Ct ? Ct : null
                })
              }
            }
            for (const [Vt, pt] of qt) pt.holdsOthers = jt.some((tt => tt.element !== Vt && Vt.contains(tt.element) && !tt.element.closest(Bj)));
            const Jt = new Map;
            for (const Vt of tt) Jt.set(Vt.element, Vt);
            return {
              targets: tt,
              byElement: Jt,
              hasCategories: bt,
              probes: jt,
              scrollers: qt
            }
          })(), this.observer.disconnect();
          for (const tt of document.querySelectorAll(lj)) this.observer.observe(tt, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(tt) {
        !this.set || tt instanceof Element && ((tt, jt) => {
          const bt = tt.scrollers.get(jt);
          if (!bt || bt.holdsOthers || jt.scrollLeft !== bt.left) return !1;
          const dt = jt.scrollTop - bt.top;
          if (0 === dt) return !0;
          bt.top = jt.scrollTop;
          for (const qt of bt.probes) qt.rect.top -= dt;
          for (const qt of bt.targets) qt.rect.top -= dt, qt.visible = Dj(qt.rect, bt.viewport, bt.box);
          return !0
        })(this.set, tt) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((tt => {
          return jt = tt.rect, bt = tt.element.getBoundingClientRect(), !(jt.left === bt.left && jt.top === bt.top && jt.width === bt.width && jt.height === bt.height);
          var jt, bt
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Kb = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Tt.q.map((tt => [tt, (0, nt.b)(Tt.u)]))), this.stickRepeat = new Tt.c((0, nt.b)(Tt.Z)), this.pageUpTimer = (0, nt.b)(Tt.U), this.pageDownTimer = (0, nt.b)(Tt.U), this.stickGate = new lt, this.pointer = null, this.activePress = null, this.dropLatch = new xj, this.scroller = new Ej, this.scrollStickClick = new Xj, this.hover = new gj, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new gt, this.targets = new qb, this.hasCategories = !1, this.wasShowing = !1, this.state = hj.d, this.isActive = () => (0, wt.k)(), this.isShowing = () => "inventory" === Vt.d.getActiveConsumerName() && (0, It.g)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, wt.g)()), (0, wt.k)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var tt;
            this.reopenSlotIdx = null !== (tt = this.focused ? cj(this.focused).idx : null) && void 0 !== tt ? tt : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, wt.w)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = tt => {
            (0, Dt.unstable_batchedUpdates)((() => {
              this.frame(tt)
            }))
          }, this.shouldBlockRealPointer = tt => tt.isTrusted && !(0, rt.w)(tt) && this.isShowing(), this.noteRealPointer = tt => {
            tt instanceof MouseEvent && tt.isTrusted && !(0, rt.w)(tt) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = tt.clientX, this.lastRealPointer.y = tt.clientY)
          }, this.wakePressActs = tt => {
            var jt;
            return tt === (0, Jt.e)("inventoryClose") ? !(null !== (jt = (0, wt.g)()) && void 0 !== jt && jt.isHolding()) : !(tt !== (0, Jt.e)("inventory") || !jb()) || ((0, Tt.y)(tt) ? this.isNavButton(tt) : Aj.some((jt => (0, Jt.e)(jt) === tt)))
          }
        }
        frame(tt) {
          var jt, bt, dt, qt, Kt;
          const Wt = (0, wt.g)();
          if (!(0, It.g)()) return void(this.wasShowing && (this.endInteraction(Wt), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), tt.wokeDevice && this.focusWakePointer(!(null === Wt || void 0 === Wt || !Wt.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, pt.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const Dt = performance.now();
          this.handleNavigation(tt, Dt), this.handlePanels(tt), this.handlePaging(tt, Dt), this.handleScroll(tt), this.handleButtons(tt, Dt, Wt), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Qt = this.ensureFocus(),
            Ct = this.focusContext(Wt);
          this.ring.show(Qt);
          const Vt = "slot" === Ct.kind ? Ct.idx : null,
            Tt = null !== (jt = null === (bt = Ct.actionElement) || void 0 === bt ? void 0 : bt.querySelector(".DoCraftItem")) && void 0 !== jt ? jt : Ct.actionElement;
          this.pointer ? (this.hover.sync(Wt, Vt, Tt, ((tt, jt) => {
            const bt = jt ? uj() : 0;
            return {
              clientX: tt.x - bt,
              clientY: tt.y - bt
            }
          })(this.pointer, Ct.holding), Ct.holding), yt.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: tt.isHeld((0, Jt.e)("inventoryPrimary"))
          })) : Qt && this.focused && this.hover.sync(Wt, Vt, Tt, ((tt, jt) => {
            if (!jt) return {
              clientX: tt.left + tt.width - 10,
              clientY: tt.top + tt.height / 2 - 10
            };
            const bt = uj();
            return {
              clientX: tt.left + tt.width / 2 - bt,
              clientY: tt.top + tt.height / 2 - bt
            }
          })(Qt, Ct.holding), Ct.holding), this.publishState({
            showing: !0,
            kind: Ct.kind,
            holding: Ct.holding,
            slotHasItem: Ct.slotHasItem,
            pressHints: null !== (dt = null === (qt = Ct.press) || void 0 === qt ? void 0 : qt.hints) && void 0 !== dt ? dt : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Gj(this.focusTarget),
            openButtonCloses: jb(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Ct.kind && !(null === (Kt = Ct.actionElement) || void 0 === Kt || !Kt.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(tt) {
          var jt;
          const bt = (0, It.c)();
          if (!bt) return;
          this.targets.revalidate();
          const dt = this.getTargets().targets;
          this.setFocus(null !== (jt = ij(bt, dt)) && void 0 !== jt ? jt : tt ? nj(bt, dt, (tt => {
            let {
              rect: jt
            } = tt;
            const dt = Math.max(jt.left - bt.x, 0, bt.x - (jt.left + jt.width)),
              qt = Math.max(jt.top - bt.y, 0, bt.y - (jt.top + jt.height));
            return Math.hypot(dt, qt) <= Math.min(jt.width, jt.height) / 2
          })) : null, !1), "cursor" === (0, pt.g)().inventoryNavigation && (this.pointer = {
            x: bt.x,
            y: bt.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const tt = this.lastRealPointer;
          if (!tt || "keyboardMouse" !== Qt.e.get("activeInputDevice")) return;
          const jt = document.elementFromPoint(tt.x, tt.y);
          jt && (0, Et.m)(null, jt, tt)
        }
        endInteraction(tt) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const jt of this.dpadTimers.values()) jt.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(tt), this.ring.hide(), this.releasePointer(), this.publishState(hj.d)
        }
        getTargets() {
          const tt = this.targets.get();
          return this.hasCategories = tt.hasCategories, tt
        }
        currentTarget() {
          var tt;
          return this.focused && null !== (tt = this.getTargets().byElement.get(this.focused)) && void 0 !== tt ? tt : null
        }
        readFocusRect() {
          const tt = this.focused;
          if (null === tt || void 0 === tt || !tt.isConnected || !tt.closest(lj)) return null;
          const jt = tt.getBoundingClientRect();
          return jt.width > 0 && jt.height > 0 ? {
            left: jt.left,
            top: jt.top,
            width: jt.width,
            height: jt.height
          } : null
        }
        ensureFocus() {
          const tt = this.readFocusRect();
          if (tt || this.pointer) return tt;
          const {
            targets: jt,
            byElement: bt
          } = this.getTargets();
          let dt = null,
            qt = !1;
          if (this.lastRect) dt = nj(aj(this.lastRect), jt);
          else {
            var Kt, Wt;
            const tt = ((tt, jt) => {
                const bt = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return bt ? db(tt.filter((tt => bt.contains(tt.element))), jt) : null
              })(jt, (0, wt.g)()),
              Dt = jt.find((tt => null !== tt.idx && tt.idx === this.reopenSlotIdx)),
              Qt = document.querySelector(Lj);
            qt = null !== tt || void 0 !== Dt, dt = null !== (Kt = null !== (Wt = null !== tt && void 0 !== tt ? tt : Dt) && void 0 !== Wt ? Wt : Qt && bt.get(Qt)) && void 0 !== Kt ? Kt : Rj(jt)
          }
          return this.setFocus(dt, qt), this.lastRect
        }
        setFocus(tt) {
          let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          tt && (this.focused = tt.element, this.focusTarget = tt, this.panelMemory.set(tt.panel, tt.element), jt && tt.scrollContainer && ((tt, jt) => {
            const bt = tt.getBoundingClientRect(),
              dt = et(jt),
              qt = jt.scrollTop;
            return bt.top < dt.top ? jt.scrollTop -= dt.top - bt.top : bt.bottom > dt.bottom && (jt.scrollTop += bt.bottom - dt.bottom), jt.scrollTop !== qt
          })(tt.element, tt.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, pt.g)().inventoryNavigation) {
              if (this.lastRect) {
                const tt = aj(this.lastRect);
                this.pointer = {
                  x: tt.x,
                  y: tt.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const tt = this.lastRect ? aj(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: tt.x,
            y: tt.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, yt.hide()
        }
        hoverAtPointer() {
          var tt;
          const jt = ij(this.pointer, this.getTargets().targets);
          this.focusTarget = jt, (null === jt || void 0 === jt ? void 0 : jt.element) !== this.focused && (this.focused = null !== (tt = null === jt || void 0 === jt ? void 0 : jt.element) && void 0 !== tt ? tt : null, jt && (this.panelMemory.set(jt.panel, jt.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(tt, jt) {
          const bt = this.focusTarget,
            dt = bt && (0, pt.g)().cursorMagnetism ? aj(oj(bt)) : null;
          this.pointer = Bt(this.pointer, {
            stick: tt.leftStick,
            moveDeadzone: (0, pt.g)().moveDeadzone,
            dpad: jt,
            dtMs: tt.dtMs,
            cursorSpeedPercent: (0, pt.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: dt
            }
          })
        }
        move(tt) {
          this.targets.revalidate();
          const jt = this.currentTarget();
          jt && this.setFocus(Tj(jt, this.getTargets().targets, tt))
        }
        step(tt) {
          const jt = this.pointer;
          if (jt && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((tt, jt, bt) => {
            var dt;
            const qt = {
              key: "",
              rect: {
                left: tt.x,
                top: tt.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (dt = Tj(qt, jt, bt)) && void 0 !== dt ? dt : nj(tt, jt)
          })(jt, this.getTargets().targets, tt));
          this.move(tt)
        }
        isNavButton(tt) {
          return !wj.some((jt => (0, Jt.e)(jt) === tt)) && !(tt === (0, Jt.e)("inventory") && jb())
        }
        handleNavigation(tt, jt) {
          const bt = (0, pt.g)().inventoryNavigation,
            dt = {
              x: 0,
              y: 0
            };
          let qt = null;
          for (const Qt of Tt.q) {
            const Kt = this.isNavButton(Qt) && tt.isHeld(Qt);
            Kt && (dt.x += kj[Qt].x, dt.y += kj[Qt].y), this.dpadTimers.get(Qt).update(Kt, jt) && "cursor" !== bt && (qt ??= Qt)
          }
          const Kt = this.stickGate.update(tt.leftStick, (0, pt.g)().moveDeadzone);
          if (qt && (this.step(qt), this.stickGate.lock()), "slot" !== bt) {
            const jt = ((tt, jt, bt, dt) => "hybrid" !== tt ? "cursor" === tt : !dt && (jt || bt))(bt, null !== this.pointer, Kt, null !== qt);
            return jt && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(tt, "cursor" === bt ? dt : {
              x: 0,
              y: 0
            }))
          }
          const Wt = (0, Tt.f)(tt.leftStick, (0, pt.g)().moveDeadzone),
            Dt = this.stickRepeat.update(Kt ? (0, Tt.ab)(Wt) : null, jt);
          Dt && this.move(Dt)
        }
        applyCategoryPlace() {
          const tt = this.placeAfterCategory;
          if (!tt) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const jt = nj(aj(tt.rect), this.getTargets().targets, (jt => jt.scrollGroup === tt.scrollGroup));
          this.setFocus(jt, !1)
        }
        applyFocusRequest() {
          const tt = (0, wt.w)();
          tt && (this.targets.invalidate(), this.setFocus((0, wt.d)(this.getTargets().targets, tt)))
        }
        handlePanels(tt) {
          var jt, bt, dt;
          const qt = tt.wasPressed((0, Jt.e)("inventoryPanelPrevious")),
            Kt = tt.wasPressed((0, Jt.e)("inventoryPanelNext"));
          if (!qt && !Kt) return;
          const {
            targets: Wt
          } = this.getTargets(), Dt = (Qt = ((tt, jt) => {
            const bt = [];
            for (const qt of tt) qt.visible && !bt.includes(qt.panel) && bt.push(qt.panel);
            const dt = tt => {
              const dt = jt.indexOf(tt);
              return -1 === dt ? jt.length + bt.indexOf(tt) : dt
            };
            return bt.sort(((tt, jt) => dt(tt) - dt(jt)))
          })(Wt, vj), Ct = null !== (jt = null === (bt = this.focusTarget) || void 0 === bt ? void 0 : bt.panel) && void 0 !== jt ? jt : null, Vt = Kt ? 1 : -1, 0 === Qt.length ? null : Qt[Qj(null === Ct ? -1 : Qt.indexOf(Ct), Qt.length, Vt)]);
          var Qt, Ct, Vt;
          if (null === Dt) return;
          const pt = this.panelMemory.get(Dt),
            It = Wt.filter((tt => tt.panel === Dt)),
            Tt = null !== (dt = It.find((tt => tt.element === pt && tt.visible))) && void 0 !== dt ? dt : db(It, (0, wt.g)());
          this.setFocus(Tt)
        }
        handlePaging(tt, jt) {
          const bt = (0, Jt.e)("menuPageUp"),
            dt = (0, Jt.e)("menuPageDown"),
            qt = this.pageUpTimer.update(tt.isHeld(bt), jt),
            Kt = this.pageDownTimer.update(tt.isHeld(dt), jt);
          if (!qt && !Kt) return;
          const Wt = Kt ? 1 : -1;
          if (!tt.wasPressed(Kt ? dt : bt) && this.hasCategories) return;
          if ((tt => {
              const jt = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === jt.length) return !1;
              const bt = jt.findIndex((tt => tt.classList.contains("Selected"))),
                dt = jt[Qj(bt, jt.length, tt)];
              return (0, Et.k)(dt, (0, Et.u)(dt)), !0
            })(Wt)) {
            var Dt, Qt;
            this.targets.invalidate();
            const tt = null !== (Dt = null === (Qt = this.focusTarget) || void 0 === Qt ? void 0 : Qt.scrollGroup) && void 0 !== Dt ? Dt : null,
              jt = this.readFocusRect();
            return void(this.placeAfterCategory = null !== tt && jt && !this.pointer ? {
              rect: jt,
              scrollGroup: tt
            } : null)
          }
          const {
            targets: Ct
          } = this.getTargets(), Vt = this.currentTarget(), pt = Vt && Gj(Vt) ? Vt : Ct.find((tt => Gj(tt) && tt.visible));
          if (!pt) return;
          const It = ((tt, jt, bt, dt) => {
            if (null === tt.scrollGroup) return null;
            const qt = aj(tt.rect),
              Kt = qt.x,
              Wt = qt.y + ("Down" === bt ? dt : -dt);
            let Dt = null,
              Qt = 1 / 0;
            for (const Ct of jt) {
              if (Ct.scrollGroup !== tt.scrollGroup || Ct.key === tt.key) continue;
              const jt = aj(Ct.rect);
              if ("Down" === bt ? jt.y <= qt.y : jt.y >= qt.y) continue;
              const dt = Math.hypot(jt.x - Kt, jt.y - Wt);
              dt < Qt && (Dt = Ct, Qt = dt)
            }
            return Dt
          })(pt, Ct, Wt > 0 ? "Down" : "Up", pt.scrollContainer.clientHeight);
          this.setFocus(null !== It && void 0 !== It ? It : pt)
        }
        handleScroll(tt) {
          var jt, bt, dt, qt, Kt, Wt;
          if (!this.scroller.isScrolling(tt.rightStick)) return void this.scroller.reset();
          const {
            targets: Dt
          } = this.getTargets(), Qt = this.pointer, Ct = !Qt && this.focusTarget && Gj(this.focusTarget) ? this.focusTarget.scrollContainer : null, Jt = Qt && (null === (jt = Dt.find((tt => tt.clip && rj(tt.clip, Qt)))) || void 0 === jt ? void 0 : jt.scrollContainer), Vt = null !== (bt = null !== (dt = null !== (qt = this.scroller.current()) && void 0 !== qt ? qt : Jt) && void 0 !== dt ? dt : Ct) && void 0 !== bt ? bt : null === (Kt = Dt.find(Gj)) || void 0 === Kt ? void 0 : Kt.scrollContainer;
          if (!Vt || !this.scroller.step(Vt, tt.rightStick, tt.dtMs)) return;
          this.targets.scrolled(Vt);
          const pt = Qt || (null === (Wt = this.focusTarget) || void 0 === Wt ? void 0 : Wt.scrollContainer) !== Vt ? null : this.readFocusRect();
          if (!pt) return;
          const It = et(Vt),
            Tt = aj(pt);
          if (Tt.y < It.top || Tt.y > It.bottom) {
            const tt = this.focusTarget.scrollGroup,
              jt = nj(Tt, this.getTargets().targets, (jt => jt.scrollGroup === tt));
            this.setFocus(jt, !1)
          }
        }
        focusContext(tt) {
          const {
            kind: jt,
            idx: bt
          } = this.focused ? cj(this.focused) : {
            kind: null,
            idx: null
          }, dt = this.focused ? Mj(this.focused) : null, qt = dt ? (0, Fj.b)(dt) : null;
          return {
            kind: jt,
            idx: bt,
            actionElement: dt,
            press: qt,
            hasPress: null !== qt,
            hasBack: !(null === qt || void 0 === qt || !qt.back),
            holding: tt.isHolding(),
            slotHasItem: null !== bt && tt.hasItemAt(bt)
          }
        }
        handleButtons(tt, jt, bt) {
          var dt, qt;
          if (!this.activePress || tt.isHeld(this.activePress.button) && (dt = this.activePress.target, qt = this.focused, null !== dt.recipe ? Hj(qt).recipe === dt.recipe : qt === dt.element) || this.releasePress(), this.scrollStickClick.update(tt.rightStick, jt), !this.handleHotbarPick(tt, bt)) {
            for (const [dt, qt] of fj) {
              const Kt = (0, Jt.e)(qt);
              if (!tt.wasPressed(Kt) || "openButton" === dt && !jb()) continue;
              if ("RS" === Kt && !this.scrollStickClick.allowsClick(jt)) continue;
              const Wt = this.focusContext(bt),
                Dt = kt(dt, Wt);
              Dt && this.runIntent(Dt, Wt, Kt, bt)
            }
            this.handleDrop(tt, jt, bt)
          }
        }
        handleHotbarPick(tt, jt) {
          const bt = this.hotbarPick;
          if (!bt) return !1;
          const dt = tt.wasPressed((0, Jt.e)("inventoryPrimary")) || tt.wasPressed((0, Jt.e)("inventoryHotbarSwap"));
          if (!dt && !tt.wasPressed((0, Jt.e)("inventoryClose")) && !jt.isHolding()) return !(tt.wasPressed((0, Jt.e)("inventory")) && jb());
          const qt = this.focusTarget;
          dt && "hotbar" === (null === qt || void 0 === qt ? void 0 : qt.panel) && null !== qt.idx && qt.idx !== bt.idx && (jt.swapWithHotbar(qt.idx, bt.idx), this.afterAction()), this.hotbarPick = null;
          const Kt = bt.element.isConnected ? this.getTargets().byElement.get(bt.element) : void 0;
          return Kt && this.setFocus(Kt), !0
        }
        startHotbarPick(tt) {
          var jt;
          const {
            targets: bt,
            byElement: dt
          } = this.getTargets(), qt = document.querySelector(Lj), Kt = null !== (jt = qt && dt.get(qt)) && void 0 !== jt ? jt : bt.find((tt => "hotbar" === tt.panel));
          Kt && this.focused && (this.hotbarPick = {
            idx: tt,
            element: this.focused
          }, this.setFocus(Kt))
        }
        focusKey() {
          return this.focused ? dj(this.focused) : null
        }
        handleDrop(tt, jt, bt) {
          const dt = (0, Jt.e)("inventoryDrop");
          if (tt.wasPressed(dt)) {
            const tt = (qt = this.focusContext(bt)).holding ? {
              kind: "ED"
            } : "slot" === qt.kind && qt.slotHasItem && null !== qt.idx ? {
              kind: "slot",
              idx: qt.idx
            } : null;
            return void(tt && (this.dropFrom(tt, !1, bt), this.dropLatch.press(tt, this.focusKey(), jt, ot.e[(0, pt.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var qt;
          const Kt = this.dropLatch.update(tt.isHeld(dt), this.focusKey(), jt);
          Kt && ((tt, jt, bt) => "ED" === tt.kind ? jt : !jt && bt(tt.idx))(Kt, bt.isHolding(), bt.hasItemAt) && (this.dropFrom(Kt, !0, bt), this.afterAction())
        }
        dropFrom(tt, jt, bt) {
          "ED" === tt.kind ? bt.dropHeld(jt, this.slotPoint()) : bt.dropSlot(tt.idx, jt)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (tt => {
            const jt = aj(tt);
            return {
              clientX: jt.x,
              clientY: jt.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(tt, jt, bt, dt) {
          const qt = jt.idx,
            Kt = jt.actionElement;
          switch (Kt && bb.has(tt) && (0, rt.A)(Kt), tt) {
            case "slotPrimary":
              dt.primary(qt, this.slotPoint());
              break;
            case "slotSecondary":
              dt.secondary(qt, this.slotPoint());
              break;
            case "slotQuickMove":
              dt.quickMove(qt, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(qt);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(jt.press, "pressPrimary" === tt ? "primary" : "secondary", bt);
              break;
            case "click":
              (0, Et.k)(Kt, (0, Et.u)(Kt));
              break;
            case "openKeyboard":
              (0, Et.F)(Kt) && (0, Et.E)(Kt);
              break;
            case "pressBack":
              jt.press.back();
              break;
            case "cancel":
              dt.cancel();
              break;
            case "close":
              return this.releasePress(), void dt.close()
          }
          this.afterAction()
        }
        startPress(tt, jt, bt) {
          this.releasePress(), tt.press(jt) && (this.activePress = {
            handlers: tt,
            button: bt,
            target: Hj(this.focused)
          })
        }
        releasePress() {
          var tt, jt, bt;
          null === (tt = this.activePress) || void 0 === tt || null === (jt = (bt = tt.handlers).release) || void 0 === jt || jt.call(bt), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(tt) {
          ((tt, jt) => {
            var bt, dt, qt, Kt, Wt, Dt;
            return tt.showing === jt.showing && tt.kind === jt.kind && tt.holding === jt.holding && tt.slotHasItem === jt.slotHasItem && (null === (bt = tt.pressHints) || void 0 === bt ? void 0 : bt.primary) === (null === (dt = jt.pressHints) || void 0 === dt ? void 0 : dt.primary) && (null === (qt = tt.pressHints) || void 0 === qt ? void 0 : qt.secondary) === (null === (Kt = jt.pressHints) || void 0 === Kt ? void 0 : Kt.secondary) && (null === (Wt = tt.pressHints) || void 0 === Wt ? void 0 : Wt.back) === (null === (Dt = jt.pressHints) || void 0 === Dt ? void 0 : Dt.back) && tt.hasCategories === jt.hasCategories && tt.hasList === jt.hasList && tt.openButtonCloses === jt.openButtonCloses && tt.steppingSlots === jt.steppingSlots && tt.hotbarPicking === jt.hotbarPicking && tt.quickMoveToHotbar === jt.quickMoveToHotbar && tt.dropStackHold === jt.dropStackHold
          })(tt, this.state) || (this.state = tt, Ct.k.kC(hj.h, tt))
        }
      },
      Wb = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Db = bt(9850),
      ab = bt(331),
      Qb = bt(1745),
      Cb = bt(9312);
    const Jb = "[data-pad-secondary]",
      Vb = tt => tt instanceof HTMLElement && (0, At.r)(tt) && !(0, At.z)(tt),
      pb = tt => {
        const jt = tt.querySelector(Jb);
        if (jt && Vb(jt)) return jt;
        for (const qt of null !== (bt = null === (dt = tt.parentElement) || void 0 === dt ? void 0 : dt.children) && void 0 !== bt ? bt : []) {
          var bt, dt;
          if (qt !== tt && qt.matches(Jb) && Vb(qt)) return qt
        }
        return null
      },
      Ib = (tt, jt, bt, dt) => Math.max(0, Math.max(tt, bt) - Math.min(jt, dt)),
      Tb = (tt, jt, bt, dt) => Math.max(0, Math.min(jt, dt) - Math.max(tt, bt)),
      nb = (tt, jt, bt) => {
        const dt = (tt.left + tt.right) / 2,
          qt = (tt.top + tt.bottom) / 2,
          Kt = (jt.left + jt.right) / 2,
          Wt = (jt.top + jt.bottom) / 2;
        if ("Left" === bt || "Right" === bt) {
          const Dt = "Right" === bt ? 1 : -1;
          return {
            forwardGap: "Right" === bt ? jt.left - tt.right : tt.left - jt.right,
            centreForward: (Kt - dt) * Dt,
            sidewaysGap: Ib(tt.top, tt.bottom, jt.top, jt.bottom),
            sidewaysOverlap: Tb(tt.top, tt.bottom, jt.top, jt.bottom),
            centreSideways: Math.abs(Wt - qt),
            startSideways: Math.abs(jt.top - tt.top),
            fromSidewaysSize: tt.bottom - tt.top,
            toSidewaysSize: jt.bottom - jt.top,
            toLength: jt.right - jt.left
          }
        }
        const Dt = "Down" === bt ? 1 : -1;
        return {
          forwardGap: "Down" === bt ? jt.top - tt.bottom : tt.top - jt.bottom,
          centreForward: (Wt - qt) * Dt,
          sidewaysGap: Ib(tt.left, tt.right, jt.left, jt.right),
          sidewaysOverlap: Tb(tt.left, tt.right, jt.left, jt.right),
          centreSideways: Math.abs(Kt - dt),
          startSideways: Math.abs(jt.left - tt.left),
          fromSidewaysSize: tt.right - tt.left,
          toSidewaysSize: jt.right - jt.left,
          toLength: jt.bottom - jt.top
        }
      },
      ob = tt => tt.centreForward > .5 && tt.forwardGap >= -tt.toLength / 2,
      rb = tt => {
        const jt = tt.sidewaysOverlap > 0 ? 0 : 2 * tt.fromSidewaysSize,
          bt = tt.fromSidewaysSize > 1.5 * tt.toSidewaysSize ? tt.startSideways : tt.centreSideways;
        return Math.max(0, tt.forwardGap) + 3 * tt.sidewaysGap + jt + .1 * bt
      },
      ib = (tt, jt) => Tb(tt.top, tt.bottom, jt.top, jt.bottom) > 0 || jt.bottom - jt.top > jt.right - jt.left,
      Rb = (tt, jt, bt, dt, qt, Kt) => {
        const Wt = qt ? lb(tt, jt, bt, qt) : new Set,
          Dt = Yb(tt, jt, bt, Wt);
        return Dt < 0 && Wt.size > 0 && Kt ? zb(tt, jt, bt, Kt) : dt && Dt >= 0 ? Bb(tt, jt, bt, dt, Dt, Wt) : Dt
      },
      zb = (tt, jt, bt, dt) => {
        const qt = new Set,
          Kt = Yb(tt, jt, "Up", qt) >= 0,
          Wt = Yb(tt, jt, "Down", qt) >= 0,
          Dt = new Set;
        return jt.forEach(((jt, bt) => {
          const qt = jt.top + jt.bottom < tt.top + tt.bottom;
          dt[bt] && !(qt ? Kt : Wt) || Dt.add(bt)
        })), Yb(tt, jt, bt, Dt)
      },
      lb = (tt, jt, bt, dt) => {
        const qt = new Set;
        return "Left" !== bt && "Right" !== bt || jt.forEach(((jt, bt) => {
          dt[bt] && Tb(tt.top, tt.bottom, jt.top, jt.bottom) <= 0 && qt.add(bt)
        })), qt
      },
      Bb = (tt, jt, bt, dt, qt, Kt) => {
        const Wt = nb(tt, jt[qt], bt).forwardGap;
        let Dt = qt,
          Qt = dt[qt],
          Ct = 1 / 0;
        return jt.forEach(((jt, Jt) => {
          const Vt = dt[Jt];
          if (Kt.has(Jt) || Vt < Qt || Vt === Qt && Dt === qt) return;
          const pt = nb(tt, jt, bt);
          if (!ob(pt) || pt.forwardGap < 0 || pt.forwardGap >= Wt) return;
          const It = rb(pt);
          (Vt > Qt || It < Ct) && (Dt = Jt, Qt = Vt, Ct = It)
        })), Dt
      },
      Yb = (tt, jt, bt, dt) => {
        let qt = -1,
          Kt = 1 / 0;
        if (jt.forEach(((jt, Wt) => {
            const Dt = ((tt, jt, bt) => {
              const dt = nb(tt, jt, bt);
              if (!ob(dt)) return null;
              const qt = Math.max(0, dt.forwardGap);
              return dt.sidewaysOverlap <= 0 && dt.sidewaysGap > 2 * (qt + 1) ? null : rb(dt)
            })(tt, jt, bt);
            null !== Dt && Dt < Kt && !dt.has(Wt) && (Kt = Dt, qt = Wt)
          })), qt < 0) return -1;
        const Wt = jt[qt],
          Dt = nb(tt, Wt, bt).forwardGap;
        let Qt = Dt,
          Ct = qt;
        return jt.forEach(((jt, Kt) => {
          if (Kt === qt || dt.has(Kt) || !((tt, jt, bt) => {
              const dt = "Left" === bt || "Right" === bt,
                qt = dt ? Tb(tt.top, tt.bottom, jt.top, jt.bottom) : Tb(tt.left, tt.right, jt.left, jt.right),
                Kt = dt ? Math.min(tt.bottom - tt.top, jt.bottom - jt.top) : Math.min(tt.right - tt.left, jt.right - jt.left);
              return qt > 0 && qt >= Kt / 2
            })(jt, Wt, bt)) return;
          const Jt = nb(tt, jt, bt);
          ob(Jt) && Jt.forwardGap + Jt.toLength <= Dt + 1 && Jt.forwardGap < Qt && (Qt = Jt.forwardGap, Ct = Kt)
        })), Ct
      },
      Nb = (tt, jt) => {
        let bt = -1,
          dt = 1 / 0;
        return jt.forEach(((jt, qt) => {
          const Kt = Math.max(jt.left - tt.x, 0, tt.x - jt.right),
            Wt = Math.max(jt.top - tt.y, 0, tt.y - jt.bottom),
            Dt = Math.hypot(Kt, Wt);
          Dt < dt && (dt = Dt, bt = qt)
        })), bt
      },
      vb = (tt, jt) => {
        const bt = Math.min(tt.bottom - tt.top, jt.bottom - jt.top) / 2;
        return Math.abs(tt.top - jt.top) > bt ? tt.top - jt.top : tt.left - jt.left
      },
      Ob = tt => {
        let jt = -1;
        for (let bt = 0; bt < tt.length; bt++)(jt < 0 || vb(tt[bt], tt[jt]) < 0) && (jt = bt);
        return jt
      };
    var Sb = bt(1817),
      Mb = bt(9855),
      Hb = bt(9861);
    const cb = tt => {
        if ("death" !== tt || "inGame" !== Qt.e.get("gameState") || "off" === (0, pt.g)().quickChat || null === (0, Sb.d)()) return !1;
        const jt = (0, Jt.e)("chat");
        return jt !== (0, Jt.e)("menuConfirm") && jt !== (0, Jt.e)("menuBack")
      },
      sb = new Mb.c;
    var mb = bt(4969),
      eb = bt(9865),
      Ub = bt(9870);
    const Gb = tt => {
        let jt = null;
        for (const bt of tt.querySelectorAll("[data-pad-tabs]"))(0, At.r)(bt) && (!jt || Number(bt.dataset.padTabs) < Number(jt.dataset.padTabs)) && (jt = bt);
        return jt
      },
      xb = (tt, jt, bt, dt) => {
        tt.focusWhenFound((() => {
          const qt = tt.pickInitial(jt);
          if (qt && !bt.has(qt) && (null === dt || void 0 === dt || !dt.contains(qt))) return qt;
          const Kt = ((tt, jt) => {
              const bt = jt => tt.getEnabledCandidates(jt).filter((tt => !tt.closest("[data-pad-tabs]")));
              for (const dt of (0, At.k)(jt)) {
                const tt = bt(dt);
                if (tt.length > 0) return tt
              }
              return bt(jt)
            })(tt, jt).filter((tt => !bt.has(tt))),
            Wt = Ob(Kt.map((tt => tt.getBoundingClientRect())));
          return Wt >= 0 ? Kt[Wt] : null
        }), 3e3)
      },
      hb = (tt, jt, bt, dt) => {
        var qt;
        const Kt = ((tt, jt) => {
          if (0 === tt.length) return null;
          const bt = tt.findIndex((tt => "true" === tt.dataset.padSelected));
          return bt < 0 ? jt > 0 ? tt[0] : tt[tt.length - 1] : tt[(bt + jt + tt.length) % tt.length]
        })([...bt.querySelectorAll("[data-pad-tab]")].filter((tt => (0, At.r)(tt) && !(0, At.z)(tt))), dt);
        if (!Kt) return;
        const Wt = null !== (qt = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== qt ? qt : null,
          Dt = !(null === Wt || void 0 === Wt || !Wt.isConnected) && bt.contains(Wt),
          Qt = tt && !Dt ? new Set(tt.getEnabledCandidates(jt)) : null;
        (0, Et.b)(Kt), tt && (Qt ? xb(tt, jt, Qt, bt) : tt.setFocus(Kt, {
          byUser: !0
        }))
      },
      Zb = tt => {
        var jt;
        const bt = et(null !== (jt = St(tt, "x")) && void 0 !== jt ? jt : tt),
          dt = (0, At.g)(tt).filter((tt => !(0, At.z)(tt))),
          qt = dt.filter((tt => Ut(tt.getBoundingClientRect(), bt)));
        return (qt.length > 0 ? qt : dt).sort(((tt, jt) => vb(tt.getBoundingClientRect(), jt.getBoundingClientRect())))
      },
      Pb = (tt, jt, bt) => {
        const dt = [...jt.querySelectorAll("[data-pad-row]")].filter(At.r),
          qt = tt.getFocused(),
          Kt = qt ? dt.findIndex((tt => tt.contains(qt))) : -1;
        let Wt = 0,
          Dt = bt > 0 ? 0 : dt.length - 1;
        if (Kt >= 0 && qt) Wt = Math.max(0, Zb(dt[Kt]).indexOf(qt)), Dt = Kt + bt;
        else if (qt) {
          const tt = qt.getBoundingClientRect(),
            jt = dt.map((jt => {
              const dt = jt.getBoundingClientRect();
              return bt > 0 ? dt.top >= tt.top : dt.bottom <= tt.bottom
            }));
          Dt = bt > 0 ? jt.indexOf(!0) : jt.lastIndexOf(!0)
        }
        for (let Qt = Dt; Qt >= 0 && Qt < dt.length; Qt += bt) {
          const jt = Zb(dt[Qt]);
          if (jt.length > 0) return void tt.setFocus(jt[Math.min(Wt, jt.length - 1)], {
            byUser: !0
          })
        }
      },
      ub = (tt, jt, bt) => {
        var dt, qt;
        const Kt = null !== (dt = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== dt ? dt : null,
          Wt = null !== Kt && void 0 !== Kt && Kt.closest("[data-pad-row]") ? "x" : "y",
          Dt = null !== (qt = Kt ? St(Kt, Wt, jt) : null) && void 0 !== qt ? qt : Ht(jt, Wt);
        if (!Dt) return;
        const Qt = Kt ? (0, Et.u)(Kt) : null;
        if (mt(Dt, Wt, bt * ("y" === Wt ? Dt.clientHeight : Dt.clientWidth) * .85), !tt || !Qt) return;
        const Ct = et(Dt),
          Jt = tt.getEnabledCandidates(jt).filter((tt => Dt.contains(tt) && Ut(tt.getBoundingClientRect(), Ct))),
          Vt = Nb(Qt, Jt.map((tt => tt.getBoundingClientRect())));
        Vt >= 0 && tt.setFocus(Jt[Vt], {
          scroll: !1,
          byUser: !0
        })
      };
    let gb = null;
    const Xb = (tt, jt) => {
        var bt, dt;
        const qt = jt.querySelector("[data-pad-friends-column]"),
          Kt = tt.getFocused();
        if (!qt || !Kt || !qt.contains(Kt)) return !1;
        const Wt = tt.getEnabledCandidates(jt).filter((tt => !qt.contains(tt))),
          Dt = Nb((0, Et.u)(Kt), Wt.map((tt => tt.getBoundingClientRect()))),
          Qt = null === (bt = gb) || void 0 === bt ? void 0 : bt.deref();
        return tt.setFocus(null !== Qt && void 0 !== Qt && Qt.isConnected ? Qt : null !== (dt = Wt[Dt]) && void 0 !== dt ? dt : null, {
          byUser: !0
        }), !0
      },
      Eb = tt => {
        const jt = (0, Jt.e)(tt);
        return (0, Tt.y)(jt) || Cb.w.some((tt => (0, Jt.e)(tt) === jt)) ? null : jt
      },
      Fb = (tt, jt) => {
        const bt = Eb(jt);
        return null !== bt && tt.wasPressed(bt)
      },
      yb = function(tt, jt, bt) {
        let dt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const qt = (tt => {
            var jt, bt;
            return null !== (jt = null === (bt = Gb(tt)) || void 0 === bt ? void 0 : bt.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== jt ? jt : null
          })(jt),
          Kt = tt && qt ? new Set(tt.getEnabledCandidates(jt)) : null;
        (0, Db.b)(), bt === ab.t.SETTINGS && (0, Qb.o)(Qt.e.get("openEverythingMenuName")) ? Qt.e.set({
          openEverythingMenuName: bt
        }) : (0, Qb.z)((0, Ub.e)("padMenuShortcut"), bt, dt), tt && Kt && qt && xb(tt, jt, Kt, qt.closest("[data-pad-tabs]"))
      },
      Lb = tt => null !== tt.closest(".Dropdown-root") || null !== tt.querySelector(".Dropdown-root.is-open"),
      kb = tt => null !== (0, eb.d)() && "popup" !== tt.layer.kind && !Gb(tt.root) && !Lb(tt.root),
      fb = (0, nt.b)(Tt.U),
      wb = (0, nt.b)(Tt.U),
      Ab = (tt, jt, bt) => {
        if (((tt, jt) => {
            const bt = (0, Jt.e)("chat");
            return cb(jt) && tt.isHeld(bt) ? "hold" === sb.update(tt.wasPressed(bt), tt.isHeld(bt), performance.now(), ot.e[(0, pt.g)().tapHoldTime].wheelMs) && (Vt.d.consumeButton(bt), Ct.k.kC(Hb.p), !0) : (sb.release(), !1)
          })(jt, bt.layer.kind)) return !0;
        const dt = bt.root;
        for (const [Wt, Dt] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (jt.wasPressed((0, Jt.e)(Wt))) {
            const jt = Lb(dt) ? null : Gb(dt);
            if (jt) hb(tt, dt, jt, Dt);
            else if (kb(bt)) {
              var qt;
              const jt = tt ? new Set(tt.getEnabledCandidates(dt)) : null;
              null !== (qt = (0, eb.d)()) && void 0 !== qt && qt(Dt) && tt && jt && xb(tt, dt, jt, null)
            } else tt && Pb(tt, dt, Dt);
            return !0
          } for (const [Wt, Dt, Qt] of [
            ["menuPageUp", -1, fb],
            ["menuPageDown", 1, wb]
          ]) {
          const bt = (0, Jt.e)(Wt);
          if (jt.wasPressed(bt) && Qt.reset(), Qt.update(jt.isHeld(bt), performance.now())) return ub(tt, dt, Dt), !0
        }
        const Kt = "popup" === bt.layer.kind;
        return Fb(jt, "pause") ? (Kt || (0, Qb.v)() && "menu" !== bt.layer.kind || yb(tt, dt, (0, Qb.v)() ? ab.t.SETTINGS : (0, mb.d)()), !0) : !!Fb(jt, "leaderboard") && ("home" === bt.layer.kind ? (tt => {
          const jt = [...tt.querySelectorAll("[data-pad-notifications]")].find(At.r);
          jt && (0, Et.b)(jt)
        })(dt) : Kt || yb(tt, dt, ab.t.LOBBY_LEADERBOARD, "inGame" === Qt.e.get("gameState")), !0)
      },
      td = (tt, jt, bt) => {
        if (Ab(tt, jt, bt)) return !0;
        const dt = "home" === bt.layer.kind;
        if (jt.wasPressed((0, Jt.e)("menuSecondary"))) {
          const jt = tt.getFocused(),
            qt = jt ? pb(jt) : null;
          if (qt) return (0, Et.b)(qt), !0;
          if (dt) {
            const jt = bt.root.querySelector("[data-pad-search] input");
            return jt && (0, At.v)(jt, bt.root) ? (tt.setFocus(jt, {
              byUser: !0
            }), (0, Et.b)(jt)) : Qt.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!dt || !Fb(jt, "inventory")) && (((tt, jt) => {
          var bt, dt;
          const qt = jt.querySelector("[data-pad-friends-column]");
          if (!qt || !(0, At.r)(qt)) return void(0, Qb.z)((0, Ub.e)("padMenuShortcut"), ab.t.SOCIAL);
          if (Xb(tt, jt)) return;
          const Kt = null !== (bt = null === (dt = qt.querySelector("[data-pad-friends-start]")) || void 0 === dt ? void 0 : dt.getBoundingClientRect().top) && void 0 !== bt ? bt : -1 / 0,
            Wt = tt.getEnabledCandidates(qt),
            Dt = Wt.filter((tt => tt.getBoundingClientRect().top >= Kt)),
            Qt = Dt.length > 0 ? Dt : Wt,
            Ct = Ob(Qt.map((tt => tt.getBoundingClientRect())));
          tt.setFocus(Ct >= 0 ? Qt[Ct] : null, {
            byUser: !0
          })
        })(tt, bt.root), !0)
      },
      jd = tt => {
        var jt, bt, dt;
        const qt = (0, Et.x)(tt);
        if (null !== qt) return qt;
        const Kt = (null !== (jt = null !== (bt = null !== (dt = tt.getAttribute("aria-label")) && void 0 !== dt ? dt : tt.getAttribute("title")) && void 0 !== bt ? bt : tt.textContent) && void 0 !== jt ? jt : "").replace(/\s+/g, " ").trim();
        return Kt ? `${tt.tagName}:${Kt.slice(0,100)}` : null
      };
    class bd {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(tt) {
        const jt = this.history.indexOf(tt);
        if (jt >= 0) {
          for (const tt of this.history.splice(jt + 1)) this.remembered.delete(tt);
          return !0
        }
        return this.remembered.delete(tt), this.history.push(tt), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(tt) {
        this.remembered.delete(tt);
        const jt = this.history.indexOf(tt);
        jt >= 0 && this.history.splice(jt, 1)
      }
      remember(tt, jt, bt, dt) {
        const qt = jd(jt),
          Kt = (0, Et.x)(jt),
          Wt = null !== Kt && ((tt, jt) => {
            let bt = 0;
            for (const dt of tt.querySelectorAll("[data-pad-key], [href]"))
              if ((dt.getAttribute("data-pad-key") === jt || dt.getAttribute("href") === jt) && (bt++, bt > 1)) return !0;
            return !1
          })(bt, Kt) ? Math.max(0, this.twins(dt(), Kt).indexOf(jt)) : 0;
        this.remembered.set(tt, {
          element: new WeakRef(jt),
          identity: qt,
          ordinal: Wt
        })
      }
      has(tt) {
        return this.remembered.has(tt)
      }
      recall(tt, jt) {
        var bt, dt;
        const qt = this.remembered.get(tt);
        if (!qt) return null;
        const Kt = qt.element.deref();
        if (Kt && jt.includes(Kt)) return Kt;
        if (null === qt.identity) return null;
        const Wt = this.twins(jt, qt.identity);
        return null !== (bt = null !== (dt = Wt[qt.ordinal]) && void 0 !== dt ? dt : Wt[0]) && void 0 !== bt ? bt : null
      }
      twins(tt, jt) {
        return tt.filter((tt => jd(tt) === jt))
      }
    }
    var dd = bt(1308);
    const qd = tt => {
        const jt = [];
        let bt = tt;
        for (; bt && bt !== document.body;) {
          const tt = getComputedStyle(bt).zIndex;
          "auto" !== tt && jt.push(Number(tt) || 0), bt = bt.parentElement
        }
        return jt.reverse()
      },
      Kd = (tt, jt) => {
        const bt = ((tt, jt) => {
          const bt = Math.max(tt.length, jt.length);
          for (let Kt = 0; Kt < bt; Kt++) {
            var dt, qt;
            const bt = (null !== (dt = tt[Kt]) && void 0 !== dt ? dt : 0) - (null !== (qt = jt[Kt]) && void 0 !== qt ? qt : 0);
            if (0 !== bt) return bt
          }
          return 0
        })(qd(tt), qd(jt));
        if (0 !== bt) return bt > 0;
        if (tt.contains(jt)) return !1;
        if (jt.contains(tt)) return !0;
        const dt = tt.compareDocumentPosition(jt);
        return !!(dt & Node.DOCUMENT_POSITION_PRECEDING) || !(dt & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Wd = (tt, jt) => {
        var bt;
        return null !== (bt = Kd(tt.root, jt.root)) && void 0 !== bt ? bt : tt.order > jt.order
      },
      Dd = (tt, jt) => jt.some((jt => !jt.contains(tt) && !tt.contains(jt) && !0 === Kd(jt, tt)));
    let Qd = null,
      Cd = null,
      Jd = -1;
    const Vd = () => {
        var tt;
        const jt = null === (tt = document.timeline) || void 0 === tt ? void 0 : tt.currentTime,
          bt = "number" === typeof jt ? jt : null;
        if (null !== bt && bt === Cd && Jd === (0, dd.c)()) return Qd;
        let dt = null;
        const qt = [],
          Kt = [...document.querySelectorAll("[data-pad-covers]")].filter(At.r);
        for (const Wt of (0, dd.g)()) {
          const tt = Wt.getRoot(),
            jt = !!tt && (0, At.r)(tt) && !Dd(tt, Kt);
          if (Wt.shown && !jt && qt.push(Wt), Wt.shown = jt, !tt || !jt) continue;
          const bt = {
            layer: Wt,
            root: tt,
            order: Wt.order
          };
          dt && !Wd(bt, dt) || (dt = bt)
        }
        Qd = dt, Cd = bt, Jd = (0, dd.c)();
        for (const Wt of qt)(0, dd.h)(Wt);
        return Qd
      },
      pd = () => {
        const tt = Vd();
        return !(null === tt || void 0 === tt || !tt.layer.close) && (tt.layer.close(), Cd = null, !0)
      },
      Id = () => {
        var tt, jt;
        return null !== (tt = null === (jt = Vd()) || void 0 === jt ? void 0 : jt.root) && void 0 !== tt ? tt : null
      },
      Td = tt => tt ? {
        ...tt,
        root: Id()
      } : null;
    let nd = null,
      od = null,
      rd = (0, pt.g)().menuNavigation,
      Rd = null;
    const zd = new lt;
    let ld = null;
    Ct.k.subscribe(pt.f, (() => {
      const tt = (0, pt.g)().menuNavigation;
      tt !== rd && (rd = tt, nd = null, od = null)
    }));
    const Bd = () => {
        var tt;
        return null !== (tt = nd) && void 0 !== tt ? tt : (0, pt.g)().menuNavigation
      },
      Yd = tt => {
        if (Sd()) {
          if (Rd = Td(tt), "hybrid" === Bd()) return zd.lock(), void(od = od ? null : Id());
          nd = "focus" === Bd() ? "cursor" : "focus"
        }
      },
      Nd = () => {
        const tt = Rd;
        return Rd = null, tt
      };
    let vd = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Od = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const bt = vd.root === tt,
          dt = bt ? vd.firstSeenMs : jt,
          qt = vd.has || jt - dt > 1e3;
        return (!bt || !qt || jt - vd.atMs > 250) && (vd = {
          root: tt,
          firstSeenMs: dt,
          atMs: jt,
          has: (0, At.m)(tt)
        }), vd.has
      },
      Sd = () => {
        const tt = Id();
        return null !== tt && Od(tt)
      },
      Md = () => {
        const tt = Vd();
        return od && (null === tt || void 0 === tt ? void 0 : tt.root) !== od && (od = null), (tt => {
          let {
            mode: jt,
            hasLayer: bt,
            hasCandidates: dt,
            hybridCursorEngaged: qt
          } = tt;
          return bt ? "cursor" !== jt && dt() ? "hybrid" === jt && qt ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Bd(),
          hasLayer: null !== tt,
          hasCandidates: () => null !== tt && Od(tt.root),
          hybridCursorEngaged: null !== od
        })
      },
      Hd = () => "hybrid" === Bd() && Sd(),
      cd = "pad-focused";
    var sd = bt(5291),
      md = bt(5949);
    const ed = "[data-pad-destructive]",
      Ud = `${ed}, [data-pad-back]`,
      Gd = tt => ({
        rect: tt.getBoundingClientRect(),
        destructive: tt.matches(ed),
        closes: null !== tt.closest("[data-pad-close-button]"),
        unavailable: tt.matches("[data-pad-unavailable]")
      }),
      xd = tt => {
        let {
          destructive: jt,
          closes: bt,
          unavailable: dt
        } = tt;
        return jt ? bt ? 2 : 3 : dt ? 1 : 0
      },
      hd = tt => {
        let jt = -1;
        for (let bt = 0; bt < tt.length; bt++) {
          if (jt < 0) {
            jt = bt;
            continue
          }
          const dt = tt[bt],
            qt = tt[jt];
          xd(dt) === xd(qt) ? vb(dt.rect, qt.rect) < 0 && (jt = bt) : xd(dt) < xd(qt) && (jt = bt)
        }
        return jt
      },
      Zd = "[data-pad-tabs]",
      Pd = "[data-pad-tab]",
      ud = (tt, jt) => {
        const bt = tt.querySelector(`${Pd}[data-pad-selected='true']`);
        return bt && jt.includes(bt) ? bt : null
      },
      gd = (tt, jt) => {
        let bt = jt;
        for (let dt = jt.parentElement; dt && !dt.contains(tt); dt = dt.parentElement) bt = dt;
        return bt
      };
    class Xd {
      constructor() {
        this.contentReturn = null
      }
      redirect(tt, jt, bt, dt) {
        var qt, Kt;
        const Wt = tt.closest(Zd),
          Dt = jt.closest(Zd);
        var Qt;
        if (Dt && Dt !== Wt) return Wt || (this.contentReturn = new WeakRef(tt)), null !== (Qt = ud(Dt, bt)) && void 0 !== Qt ? Qt : jt;
        if (!Wt || Dt) return jt;
        const Ct = gd(tt, jt),
          Jt = null === (qt = this.contentReturn) || void 0 === qt ? void 0 : qt.deref();
        return Jt && Ct.contains(Jt) && bt.includes(Jt) ? Jt : null !== (Kt = this.pickRegionStart(Ct, St(jt, "y", dt), bt)) && void 0 !== Kt ? Kt : jt
      }
      findTabContent(tt, jt, bt) {
        const dt = tt.closest(Zd);
        if (!dt || !tt.matches(Pd) || dt.contains(jt)) return null;
        const qt = jt.closest(Zd);
        if (qt && Number(qt.dataset.padTabs) <= Number(dt.dataset.padTabs)) return null;
        const Kt = gd(tt, jt);
        return bt.some((tt => Kt.contains(tt) && !tt.closest(Ud))) || !jt.closest(Ud) ? Kt : null
      }
      pickContentStart(tt, jt, bt) {
        return this.contentReturn = null, this.pickRegionStart(tt, St(tt, "y", bt), jt)
      }
      pickReplacedContentStart(tt, jt, bt, dt) {
        if (!jt.contains(tt)) return null;
        const qt = gd(jt, tt),
          Kt = bt.filter((tt => jt.contains(tt) && !qt.contains(tt) && !tt.closest(Ud)));
        return 0 === Kt.length ? null : (this.contentReturn = null, this.pickRegionStart(jt, St(Kt[0], "y", dt), Kt))
      }
      backToStrip(tt, jt, bt) {
        if (tt.closest(Zd)) return null;
        const dt = Gb(bt);
        for (const qt of bt.querySelectorAll(Zd)) {
          if (Number(qt.dataset.padTabs) <= 1 || qt === dt) continue;
          const Kt = ud(qt, jt),
            Wt = Kt ? gd(tt, qt).parentElement : null;
          if (Kt && Wt && Wt !== bt && bt.contains(Wt)) return this.contentReturn = new WeakRef(tt), Kt
        }
        return null
      }
      pickRegionStart(tt, jt, bt) {
        const dt = et(jt),
          qt = tt => {
            const jt = bt.filter((jt => tt.contains(jt) && !jt.closest(Zd) && Ut(jt.getBoundingClientRect(), dt))),
              qt = hd(jt.map(Gd));
            return qt >= 0 ? jt[qt] : null
          };
        for (const Kt of (0, At.k)(tt)) {
          const tt = qt(Kt);
          if (tt) return tt
        }
        for (const Kt of tt.querySelectorAll(Zd)) {
          const tt = ud(Kt, bt);
          if (tt) return tt
        }
        return qt(tt)
      }
    }
    const Ed = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Fd = ".Dropdown-root.is-open > .Dropdown-menu",
      yd = "[data-pad-no-step-in]",
      Ld = "[data-pad-tabs]",
      kd = "[data-pad-press-area]",
      fd = tt => {
        let jt = tt;
        for (let bt = 0; jt && bt <= 4; bt++, jt = jt.parentElement) {
          const bt = jt.querySelector(".CircleInfo");
          if (bt) return jt === tt || jt.querySelectorAll(At.d).length <= 1 ? bt : null;
          if (jt !== tt && jt.querySelectorAll(At.d).length > 1) return null
        }
        return null
      },
      wd = (tt, jt, bt) => {
        (0, Et.m)(tt, jt, bt);
        const dt = null !== tt && void 0 !== tt && tt.isConnected ? fd(tt) : null,
          qt = fd(jt);
        dt !== qt && (0, Et.m)(dt, qt, qt ? (0, Et.u)(qt) : bt, {
          leaveBelow: tt,
          enterBelow: jt
        })
      },
      Ad = tt => tt.getBoundingClientRect(),
      tq = (tt, jt, bt) => {
        const dt = new Set(bt);
        for (let qt = tt; qt; qt = qt === jt ? null : qt.parentElement)
          if (dt.has(qt)) return qt;
        return null
      },
      jq = (tt, jt) => !tt.root || tt.root === jt || jt.matches(Fd) && tt.root.contains(jt);
    const bq = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new bd, this.tabStripNav = new Xd, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, nt.b)(Tt.l), this.dpadRepeats = new Map(Tt.q.map((tt => [tt, (0, nt.b)(Tt.u)]))), this.stickRepeat = new Tt.c((0, nt.b)(Tt.Z)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const tt = Vt.d.register({
            name: "focus",
            isActive: () => (0, It.g)() && "focus" === Md(),
            onFrame: tt => {
              this.onFrame(tt)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: tt => (0, Vt.h)(tt) || tt === (0, Jt.e)("menuConfirm") && (0, Et.B)((0, It.c)())
          }),
          jt = (0, dd.i)((tt => {
            const jt = (0, dd.l)(tt);
            null === tt.memoryKey && this.memory.forget(jt), jt === this.layerKey && (this.layerKey = null)
          }));
        let bt = -1 / 0;
        const dt = Wt.f.onFrame((tt => {
            (0, It.g)() || tt.timestampMs - bt < 100 || (bt = tt.timestampMs, Vd())
          })),
          qt = tt => {
            tt.isTrusted && tt.target instanceof Element && Wt.f.getActivePad() && this.noteChosenStop(tt.target)
          };
        return document.addEventListener("click", qt, !0), () => {
          tt(), jt(), dt(), document.removeEventListener("click", qt, !0), this.deactivate()
        }
      }
      noteChosenStop(tt) {
        var jt, bt;
        const dt = Vd();
        if (!dt || !dt.root.contains(tt)) return;
        const qt = null !== (jt = null === (bt = tt.closest(".Dropdown-root")) || void 0 === bt ? void 0 : bt.querySelector(".Dropdown-control")) && void 0 !== jt ? jt : tt,
          Kt = tq(qt, dt.root, this.getEnabledCandidates(dt.root));
        if (!Kt) return;
        const Wt = (0, dd.l)(dt.layer);
        Wt === this.layerKey && dt.root === this.layerRoot || this.beginLayer(dt, Wt), this.wasActive ? this.setFocus(Kt, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Kt, this.lastFocusedCentre = (0, Et.u)(Kt), this.rememberFocus(Kt), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      deactivate() {
        var tt;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const tt of this.dpadRepeats.values()) tt.reset();
          this.stickRepeat.reset(), null !== (tt = this.focused) && void 0 !== tt && tt.isConnected && wd(this.focused, null, (0, Et.u)(this.focused)), this.notify()
        }
      }
      setFocus(tt) {
        var jt;
        let {
          scroll: bt = !0,
          byUser: dt = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (dt && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), tt === this.focused) return;
        const qt = null !== (jt = this.focused) && void 0 !== jt && jt.isConnected ? this.focused : null;
        if (this.focused = tt, tt) {
          bt && (tt.classList.add(cd), tt.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), dt && ((tt, jt) => {
            const bt = jt.closest("[data-pad-friends-column]");
            bt && tt && !bt.contains(tt) && (gb = new WeakRef(tt))
          })(qt, tt);
          const jt = (0, Et.u)(tt);
          this.lastFocusedCentre = jt, this.movedInLayer && this.rememberFocus(tt), wd(qt, tt, jt), "false" === tt.getAttribute("aria-pressed") && tt.closest("[data-pad-select-on-focus]") && (0, Et.b)(tt)
        } else qt && wd(qt, null, (0, Et.u)(qt));
        this.notify()
      }
      rememberFocus(tt) {
        const jt = this.layerRoot;
        this.layerKey && jt && this.memory.remember(this.layerKey, tt, jt, (() => this.getEnabledCandidates(jt)))
      }
      noteCursorActivation(tt) {
        const jt = Vd();
        if (!jt || !jt.root.contains(tt)) return;
        const bt = this.getEnabledCandidates(jt.root),
          dt = new Set(bt);
        let qt = tt;
        for (; qt && !dt.has(qt);) qt = qt === jt.root ? null : qt.parentElement;
        if (!(qt instanceof HTMLElement)) return;
        const Kt = (0, dd.l)(jt.layer);
        this.memory.enter(Kt), this.memory.remember(Kt, qt, jt.root, (() => bt))
      }
      notePageEnteredByCursor(tt) {
        return this.memory.enter(tt)
      }
      recallStop(tt, jt) {
        return this.findRemembered(tt, jt)
      }
      focusWhenFound(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: tt,
          untilMs: performance.now() + jt,
          holdWhile: bt
        }
      }
      getEnabledCandidates(tt) {
        return (0, At.g)(tt).filter((tt => !(0, At.z)(tt)))
      }
      onFrame(tt) {
        var jt;
        const bt = Vd();
        if (!bt) return;
        const dt = null !== (jt = this.findOpenDropdown(bt)) && void 0 !== jt ? jt : bt,
          qt = performance.now(),
          Kt = (0, dd.l)(dt.layer);
        if (Kt !== this.layerKey || dt.root !== this.layerRoot) {
          const jt = this.focused;
          if (null !== this.layerKey && dt.root === this.layerRoot && jt && (0, At.v)(jt, dt.root)) this.continueLayer(Kt, jt), this.wasActive || this.resume(dt.root, qt);
          else {
            const jt = !this.wasActive && !tt.wokeDevice,
              Wt = "death" === this.layerKind || jt,
              Dt = this.enterLayer(dt, Kt);
            "popup" !== dt.layer.kind || dt !== bt || Dt ? "menu" === dt.layer.kind && Wt && "inGame" === Qt.e.get("gameState") && !(0, Db.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = qt + sd.b) : (this.pressGuardExtends = jt, this.pressGuardUntilMs = qt + (jt ? sd.b : Wt ? 500 : 250))
          }
        } else this.wasActive || this.resume(dt.root, qt);
        if (this.layerKind = dt.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), tt.wokeDevice && this.focusPointedStop(dt.root), this.validateFocus(dt, qt), qt < this.pressGuardUntilMs && this.pressGuardExtends && (tt.wasPressed((0, Jt.e)("menuConfirm")) || tt.wasPressed((0, Jt.e)("menuBack"))) && (this.pressGuardUntilMs = qt + sd.b), qt >= this.pressGuardUntilMs && this.handleButtons(tt, dt)) return;
        const Wt = "hybrid" === Bd();
        if (Wt && (tt => {
            const jt = Id();
            return jt !== ld && (ld = jt, zd.lock()), zd.update(tt, (0, pt.g)().moveDeadzone)
          })(tt.leftStick)) return Dt = this.getHandoff(), Rd = Td(Dt), od = Id(), void Vt.d.handOffHeldInput();
        var Dt;
        this.handleDirections(tt, dt, qt, !Wt), this.handleScroll(tt, dt)
      }
      findOpenDropdown(tt) {
        const jt = tt.root.querySelector(Fd);
        if (!jt || !(0, At.r)(jt)) return null;
        let bt = this.dropdownLayers.get(jt);
        return bt || (this.dropdownLayerCounter++, bt = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: tt.layer.kind,
          getRoot: () => jt,
          close: () => {
            (0, Et.j)(jt)
          },
          memoryKey: null
        }, this.dropdownLayers.set(jt, bt)), {
          layer: bt,
          root: jt,
          order: tt.order
        }
      }
      focusPointedStop(tt) {
        const jt = (0, It.c)(),
          bt = jt ? document.elementFromPoint(jt.x, jt.y) : null;
        if (!bt || !tt.contains(bt)) return;
        const dt = tq(bt, tt, this.getEnabledCandidates(tt));
        dt && this.setFocus(dt, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(tt, jt) {
        const bt = this.beginLayer(tt, jt),
          dt = Nd();
        return dt && jq(dt, tt.root) ? (this.takeOver(tt.root, dt, this.enteredLayerAtMs), bt) : (this.restoreLayerFocus(tt.root, bt), bt)
      }
      beginLayer(tt, jt) {
        return this.layerKey = jt, this.layerRoot = tt.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(jt)
      }
      restoreLayerFocus(tt, jt) {
        const bt = jt && this.layerKey ? this.findRemembered(tt, this.layerKey) : null;
        this.restoredFromMemory = null !== bt, this.setFocus(null !== bt && void 0 !== bt ? bt : this.pickInitial(tt, {
          waitForContent: !0
        }))
      }
      continueLayer(tt, jt) {
        this.layerKey = tt;
        const bt = this.memory.enter(tt);
        this.restoreOnFocusLoss = bt, this.movedInLayer && !bt && this.rememberFocus(jt)
      }
      resume(tt, jt) {
        var bt;
        const dt = Nd();
        dt && jq(dt, tt) ? this.takeOver(tt, dt, jt) : null !== (bt = this.focused) && void 0 !== bt && bt.isConnected && wd(null, this.focused, (0, Et.u)(this.focused))
      }
      pickPreferred(tt) {
        var jt;
        return null !== (jt = this.layerKey ? this.findRemembered(tt, this.layerKey) : null) && void 0 !== jt ? jt : this.pickInitial(tt, {
          waitForContent: !0
        })
      }
      findRemembered(tt, jt) {
        return this.memory.has(jt) ? this.memory.recall(jt, this.getEnabledCandidates(tt)) : null
      }
      getHandoff() {
        var tt, jt, bt;
        const dt = null !== (tt = this.focused) && void 0 !== tt && tt.isConnected ? this.focused : null,
          qt = null !== (jt = this.layerRoot) && void 0 !== jt && jt.isConnected ? this.layerRoot : null;
        return {
          point: dt ? (0, Et.u)(dt) : null !== (bt = this.lastFocusedCentre) && void 0 !== bt ? bt : this.getLayerStartPoint(qt),
          element: dt,
          direction: null
        }
      }
      getLayerStartPoint(tt) {
        if (!tt) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const jt = this.pickInitial(tt, {
          includeDisabled: !0
        });
        return (0, Et.u)(null !== jt && void 0 !== jt ? jt : tt)
      }
      takeOver(tt, jt, bt) {
        const {
          element: dt,
          direction: qt,
          point: Kt
        } = jt, Wt = dt instanceof HTMLElement && (0, At.v)(dt, tt) ? dt : null;
        if (!qt) {
          const jt = this.focused;
          return Wt ? this.setFocus(Wt, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(tt, Kt), void(this.focused && this.focused === jt && this.focused.isConnected && wd(null, this.focused, (0, Et.u)(this.focused)))
        }
        if (this.dpadRepeats.get(qt).update(!0, bt), Wt) return this.setFocus(Wt, {
          scroll: !1,
          byUser: !0
        }), void this.move(tt, qt, bt, !0);
        const Dt = this.getEnabledCandidates(tt),
          Qt = Dt.map(Ad),
          Ct = Rb(new DOMRect(Kt.x, Kt.y, 0, 0), Qt, qt),
          Jt = Ct >= 0 ? Ct : Nb(Kt, Qt);
        this.setFocus(Jt >= 0 ? Dt[Jt] : this.pickInitial(tt), {
          byUser: !0
        })
      }
      focusNearest(tt, jt) {
        const bt = this.getEnabledCandidates(tt),
          dt = Nb(jt, bt.map(Ad));
        this.setFocus(dt >= 0 ? bt[dt] : this.pickInitial(tt), {
          byUser: !0
        })
      }
      pickDefault(tt) {
        let {
          includeDisabled: jt = !1,
          exclude: bt = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const dt = [...tt.querySelectorAll(Ed)].filter((dt => (null === bt || void 0 === bt || !bt.has(dt)) && (jt ? (0, At.A)(dt, tt) : (0, At.v)(dt, tt)))),
          qt = hd(dt.map(Gd));
        return qt >= 0 ? dt[qt] : null
      }
      pickNewAreaStart(tt, jt) {
        const bt = [...tt.querySelectorAll(kd)].filter(At.r);
        for (const dt of [...(0, At.k)(tt), ...bt]) {
          if (jt.has(dt)) continue;
          const tt = this.getEnabledCandidates(dt),
            bt = hd(tt.map(Gd));
          if (bt >= 0) return tt[bt]
        }
        return null
      }
      pickInitial(tt) {
        let {
          includeDisabled: jt = !1,
          waitForContent: bt = !1,
          enteredAtMs: dt = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qt = this.pickDefault(tt, {
          includeDisabled: jt
        });
        if (qt) return qt;
        const Kt = tt => jt ? (0, At.g)(tt) : this.getEnabledCandidates(tt);
        let Wt = [];
        for (const pt of (0, At.k)(tt))
          if (Wt = Kt(pt), Wt.length > 0) break;
        if (0 === Wt.length) {
          if (bt && performance.now() - dt < 1e4 && (0, At.p)(tt)) return null;
          Wt = Kt(tt)
        }
        const Dt = Wt.map(Ad),
          Qt = et(null),
          Ct = Wt.filter(((tt, jt) => Ut(Dt[jt], Qt))),
          Jt = Ct.length > 0 ? Ct : Wt,
          Vt = hd(Jt.map(Gd));
        return Vt >= 0 ? Jt[Vt] : null
      }
      validateFocus(tt, jt) {
        if (this.pendingFocus) {
          var bt, dt;
          const qt = this.pendingFocus.find();
          if (qt && (0, At.v)(qt, tt.root)) return this.pendingFocus = null, void this.setFocus(qt, {
            byUser: !0
          });
          jt > this.pendingFocus.untilMs && (null === (bt = (dt = this.pendingFocus).holdWhile) || void 0 === bt || !bt.call(dt)) && (this.pendingFocus = null)
        }
        const qt = this.focused,
          Kt = !!qt && (0, At.v)(qt, tt.root);
        if (!(!Kt && qt && qt === this.lastActivated && jt - this.lastActivatedAtMs < 5e3 && tt.root.contains(qt) && (0, At.r)(qt) && (0, At.z)(qt))) {
          if (!Kt && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = jt, void this.restoreLayerFocus(tt.root, !0);
          if ((!Kt || !this.movedInLayer && !this.scrolledInLayer) && !(jt - this.lastRefocusCheckMs < (Kt ? 200 : 50)))
            if (this.lastRefocusCheckMs = jt, Kt) {
              const bt = jt - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(tt.root) : null,
                dt = null !== bt && void 0 !== bt ? bt : this.restoredFromMemory ? null : this.pickDefault(tt.root);
              dt && dt !== qt && this.setFocus(dt)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const jt = this.pendingFocus;
                return this.focusNearest(tt.root, this.lastFocusedCentre), void(this.pendingFocus = jt)
              }
              this.setFocus(this.pickPreferred(tt.root))
            }
        }
      }
      handleButtons(tt, jt) {
        if (tt.wasPressed((0, Jt.e)("menuToggleCursor"))) return Yd(this.getHandoff()), !0;
        if (tt.wasPressed((0, Jt.e)("menuBack"))) {
          const tt = (0, Et.j)(jt.root);
          return tt ? this.setFocus(tt, {
            byUser: !0
          }) : Xb(this, jt.root) || ((0, Et.e)(jt.root) ? this.returnToOpener(jt.root) : this.backToStrip(jt.root) || pd()), !0
        }
        const bt = (0, Jt.e)("menuConfirm");
        var dt, qt;
        tt.wasPressed(bt) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (dt = null === (qt = this.focused) || void 0 === qt ? void 0 : qt.getAttribute("data-pad-repeat")) && void 0 !== dt ? dt : null, this.confirmRepeated = tt.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (tt.wasReleased(bt)) {
          const tt = this.confirmPressedOn;
          if (this.confirmPressedOn = null, tt && !this.confirmRepeated && tt === this.focused && tt.isConnected && !(0, At.z)(tt)) {
            const bt = tt.matches("[data-pad-tab]") ? tt.closest(Ld) : null;
            bt ? this.enterTab(tt, bt, jt.root, performance.now()) : this.activate(tt)
          }
          return !0
        }
        return this.repeatConfirm(tt, bt), td(this, tt, jt)
      }
      repeatConfirm(tt, jt) {
        const bt = this.confirmPressedOn;
        bt && null !== this.confirmRepeatKey && tt.isHeld(jt) && (bt === this.focused && bt.isConnected && !(0, At.z)(bt) && bt.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? bt.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(bt)) : this.confirmRepeatKey = null)
      }
      backToStrip(tt) {
        const jt = this.focused;
        if (!(0, pt.g)().menuBackToCategories) return !1;
        const bt = null !== jt && void 0 !== jt && jt.isConnected ? this.tabStripNav.backToStrip(jt, this.getEnabledCandidates(tt), tt) : null;
        return bt && this.setFocus(bt, {
          byUser: !0
        }), null !== bt
      }
      returnToOpener(tt) {
        const jt = this.lastActivatedKey;
        jt && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var bt;
          return null !== (bt = this.getEnabledCandidates(tt).find((tt => (0, Et.x)(tt) === jt))) && void 0 !== bt ? bt : null
        })))
      }
      activate(tt) {
        var jt;
        if ((0, md.c)(tt) || (0, Et.A)(tt)) return;
        this.lastActivatedKey = null !== (jt = (0, Et.x)(tt)) && void 0 !== jt ? jt : this.lastActivatedKey, this.lastActivated = tt, this.lastActivatedAtMs = performance.now(), this.rememberFocus(tt);
        const bt = this.layerRoot;
        if (bt) {
          const jt = new Set(bt.querySelectorAll(Ed)),
            dt = new Set(bt.querySelectorAll(`[data-pad-initial-area], ${kd}`)),
            qt = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var qt;
            return (0, At.v)(tt, bt) ? null : null !== (qt = this.pickDefault(bt, {
              exclude: jt
            })) && void 0 !== qt ? qt : this.pickNewAreaStart(bt, dt)
          }), 5e3, (() => tt.isConnected && (0, At.z)(tt) && performance.now() - qt < 6e4))
        }(0, Et.b)(tt), (0, Et.f)(tt)
      }
      handleDirections(tt, jt, bt, dt) {
        const qt = cb(jt.layer.kind) ? (0, Jt.e)("chat") : null;
        for (const Dt of Tt.q) {
          this.dpadRepeats.get(Dt).update(tt.isHeld(Dt), bt) && (Dt !== qt || tt.wasPressed(Dt)) && this.move(jt.root, Dt, bt, !0)
        }
        const Kt = dt ? (0, Tt.f)(tt.leftStick, (0, pt.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Wt = this.stickRepeat.update((0, Tt.ab)(Kt), bt);
        if (Wt && this.move(jt.root, Wt, bt, !0), this.retryMove && bt >= this.retryMove.atMs) {
          const {
            direction: tt
          } = this.retryMove;
          this.retryMove = null, this.move(jt.root, tt, bt, !1)
        }
      }
      move(tt, jt, bt, dt) {
        var qt;
        let Kt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (qt = this.tabOpenWait) || void 0 === qt ? void 0 : qt.wait) && jt === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Wt = this.focused;
        if (!Wt || !Wt.isConnected) {
          const jt = this.pickInitial(tt);
          return void(jt && this.setFocus(jt, {
            byUser: !0
          }))
        }
        const Dt = "Left" === jt || "Right" === jt,
          Qt = Dt ? (0, md.c)(Wt) : null;
        if (Qt) return void Qt.adjust("Left" === jt ? -1 : 1);
        const Ct = tt => null !== tt.closest("[data-pad-friends-column]"),
          Jt = Ct(Wt),
          Vt = Ad(Wt),
          pt = Dt || Wt.closest(Ld) ? null : (tt => {
            const jt = new Map;
            return bt => {
              const dt = bt.closest(Ld);
              if (!dt) return !1;
              let qt = jt.get(dt);
              if (void 0 === qt) {
                const bt = Ad(dt);
                qt = ib(tt, bt) && (bt.right <= tt.left || bt.left >= tt.right), jt.set(dt, qt)
              }
              return qt
            }
          })(Vt),
          It = null !== Wt.closest(yd),
          Tt = this.getEnabledCandidates(tt).filter((tt => tt !== Wt && (Dt || Ct(tt) === Jt) && !(null !== pt && void 0 !== pt && pt(tt)) && (It || !tt.closest(yd)))),
          nt = Tt.map(Ad),
          ot = St(Wt, "y", tt),
          rt = et(ot);
        if (!Kt && !Ut(Vt, rt)) {
          const tt = Tt.filter(((tt, jt) => Ut(nt[jt], rt)));
          if (tt.length > 0) {
            const jt = {
              x: rt.left + rt.width / 2,
              y: rt.top + rt.height / 2
            };
            return void this.setFocus(tt[Nb(jt, tt.map(Ad))], {
              byUser: !0
            })
          }
        }
        const it = Dt ? ((tt, jt, bt) => {
            const dt = Ad(tt),
              qt = tt.closest(Ld),
              Kt = qt ? Ad(qt) : null;
            return jt.map(((jt, Wt) => {
              const Dt = bt[Wt];
              if (Dt.bottom > dt.top && Dt.top < dt.bottom) return !0;
              const Qt = jt.closest(Ld);
              if (qt && Kt) return Qt !== qt && (null !== Qt || Dt.bottom <= Kt.top || Dt.top >= Kt.bottom);
              if (Qt) return !ib(dt, Ad(Qt));
              let Ct = tt;
              for (let bt = tt.parentElement; bt && !bt.contains(jt); bt = bt.parentElement) Ct = bt;
              const Jt = Ad(Ct);
              return Dt.right > Jt.left && Dt.left < Jt.right
            }))
          })(Wt, Tt, nt) : void 0,
          Rt = Dt && !Wt.closest(Ld) ? (tt => tt.map((tt => !tt.closest(Ud))))(Tt) : void 0,
          zt = ((tt, jt) => {
            const bt = [];
            for (let qt = tt; qt; qt = qt.parentElement) bt.push(qt);
            const dt = new Map;
            return bt.forEach(((tt, jt) => {
              dt.set(tt, bt.length - 1 - jt)
            })), jt.map((tt => {
              for (let jt = tt; jt; jt = jt.parentElement) {
                const tt = dt.get(jt);
                if (void 0 !== tt) return tt
              }
              return -1
            }))
          })(Wt, Tt),
          lt = Dt ? "x" : "y",
          Bt = St(Wt, lt, tt);
        let Yt = Rb(Vt, nt, jt, zt, it, Rt);
        if (Yt >= 0 && Bt && !Bt.contains(Tt[Yt])) {
          const tt = Tt.flatMap(((tt, jt) => Bt.contains(tt) ? [jt] : [])),
            bt = jt => jt && tt.map((tt => jt[tt])),
            dt = Rb(Vt, tt.map((tt => nt[tt])), jt, tt.map((tt => zt[tt])), bt(it), bt(Rt));
          Yt = dt >= 0 ? tt[dt] : Yt
        }
        if (Yt >= 0) return void this.moveTo(Wt, Tt[Yt], Tt, tt, jt, Kt);
        if (!dt) return;
        const Nt = "Right" === jt || "Down" === jt ? 1 : -1;
        if (Bt && st(Bt, lt, Nt)) {
          const tt = "y" === lt ? Bt.clientHeight : Bt.clientWidth;
          mt(Bt, lt, Nt * tt * .5), this.retryMove = {
            direction: jt,
            atMs: bt + 80
          }
        }
      }
      moveTo(tt, jt, bt, dt, qt, Kt) {
        const Wt = this.tabStripNav.findTabContent(tt, jt, bt);
        Wt && "true" !== tt.dataset.padSelected ? this.openTab(tt, Wt, dt, qt) : Kt && !Wt || this.setFocus(this.tabStripNav.redirect(tt, jt, bt, dt), {
          byUser: !0
        })
      }
      openTab(tt, jt, bt, dt) {
        const qt = jt.parentElement;
        (0, Et.b)(tt), this.focusWhenFound((() => "true" !== tt.dataset.padSelected ? null : jt.isConnected ? this.tabStripNav.pickContentStart(jt, this.getEnabledCandidates(bt), bt) : qt ? this.tabStripNav.pickReplacedContentStart(tt, qt, this.getEnabledCandidates(bt), bt) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: dt
        }
      }
      enterTab(tt, jt, bt, dt) {
        this.move(bt, (tt => {
          const jt = [...tt.querySelectorAll(Pd)].filter((jt => jt.closest(Zd) === tt));
          if (jt.length >= 2) {
            const tt = jt[0].getBoundingClientRect(),
              bt = jt[1].getBoundingClientRect();
            return Math.abs(bt.top - tt.top) > Math.abs(bt.left - tt.left) ? "Right" : "Down"
          }
          const bt = tt.getBoundingClientRect();
          return bt.height > bt.width ? "Right" : "Down"
        })(jt), dt, !1, !0), this.focused !== tt || this.pendingFocus || this.activate(tt)
      }
      handleScroll(tt, jt) {
        const bt = (0, Tt.f)(tt.rightStick, .2);
        if (0 === bt.x && 0 === bt.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const dt = tt.dtMs / 1e3;
        for (const Kt of ["x", "y"]) {
          var qt;
          const tt = bt[Kt];
          if (0 === tt) continue;
          const Wt = null !== (qt = St(this.focused, Kt, jt.root)) && void 0 !== qt ? qt : Ht(jt.root, Kt);
          if (!Wt) continue;
          const Dt = Math.sign(tt) * tt * tt * 1500 * dt + this.scrollRemainder[Kt],
            Qt = Math.trunc(Dt);
          this.scrollRemainder[Kt] = Dt - Qt, 0 !== Qt && (mt(Wt, Kt, Qt), this.scrolledInLayer = !0)
        }
      }
    };
    var dq = bt(9354);
    var qq = bt(9876);
    const Kq = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Wq = {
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
          ...Kq,
          minIntervalMs: 1e3
        },
        preview: {
          ...Kq,
          minIntervalMs: 0
        }
      };
    const Dq = new class {
        constructor(tt) {
          this.deps = tt, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = tt => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", tt))
          }
        }
        play(tt, jt) {
          const bt = Wq[tt];
          if (!this.deps.isVibrationOn() || bt.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const dt = this.lastPlayedMs[tt];
          if (void 0 !== dt && jt - dt < bt.minIntervalMs) return !1;
          const qt = this.deps.getActuator();
          if (!qt) return !1;
          this.lastPlayedMs[tt] = jt;
          const {
            duration: Kt,
            strongMagnitude: Wt,
            weakMagnitude: Dt
          } = bt;
          try {
            qt.playEffect("dual-rumble", {
              duration: Kt,
              strongMagnitude: Wt,
              weakMagnitude: Dt
            }).catch(this.logFailure)
          } catch (Qt) {
            this.logFailure(Qt)
          }
          return !0
        }
      }({
        getActuator: () => (tt => {
          const jt = null === tt || void 0 === tt ? void 0 : tt.vibrationActuator;
          return "function" === typeof(null === jt || void 0 === jt ? void 0 : jt.playEffect) ? jt : null
        })(Wt.f.getActiveGamepad()),
        isVibrationOn: () => (0, pt.g)().vibration,
        isPadInUse: It.g
      }),
      aq = tt => {
        Dq.play(tt, performance.now())
      };
    var Qq = bt(9361),
      Cq = bt(4024),
      Jq = bt(92),
      Vq = bt(27),
      pq = bt(684);
    class Iq {
      constructor(tt) {
        this.deps = tt
      }
      check() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const jt = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!jt) return "skipped";
        const bt = tt ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === bt || this.deps.readReportedVisitId() === bt ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(bt), this.deps.KJ(jt, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Tq = "controllerUsageReportedVisit";
    var nq = bt(1461),
      oq = bt(1880),
      rq = bt(670),
      iq = bt(1539),
      Rq = bt(1274);
    const zq = tt => ({
        translationKey: `controller:${tt}`
      }),
      lq = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: zq("padButtonView"),
        Menu: zq("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: zq("padButtonDpadUp"),
        Down: zq("padButtonDpadDown"),
        Left: zq("padButtonDpadLeft"),
        Right: zq("padButtonDpadRight"),
        Home: zq("padButtonHome"),
        LeftStick: zq("padButtonLeftStick"),
        RightStick: zq("padButtonRightStick")
      },
      Bq = {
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
          View: zq("padButtonCreate"),
          Menu: zq("padButtonOptions")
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
      Yq = (tt, jt) => {
        var bt;
        const dt = null !== (bt = Bq[tt][jt]) && void 0 !== bt ? bt : lq[jt];
        return "string" === typeof dt ? dt : (0, qt.D)(Rq.g.get().getCurrentLanguageCode(), dt.translationKey)
      },
      Nq = tt => {
        let {
          glyph: jt,
          family: bt,
          className: dt
        } = tt;
        const qt = (0, It.x)(),
          Kt = null !== bt && void 0 !== bt ? bt : qt,
          Wt = (0, Qq.d)(Kt, jt);
        return (0, Zt.jsx)("span", {
          className: ht()("ControllerGlyph", dt),
          role: "img",
          "aria-label": Yq(Kt, jt),
          style: {
            "--pad-glyph-mask": `url(${Wt})`,
            "--pad-glyph-aspect": (0, Qq.b)(Kt, jt)
          }
        })
      };
    var vq = bt(2037);
    const Oq = tt => {
      let {
        action: jt
      } = tt;
      const {
        t: bt
      } = (0, qt.J)();
      switch (jt.kind) {
        case "reload":
          return (0, Zt.jsx)("span", {
            children: bt("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Zt.jsx)(vq.b, {
            text: jt.description ? [{
              icon: jt.icon
            }, ` ${jt.description}`] : [{
              icon: jt.icon
            }]
          });
        case "touchButton":
          return (0, Zt.jsx)(vq.b, {
            text: jt.label
          })
      }
    };
    var Sq = bt(9883);
    const Mq = tt => {
      let {
        hold: jt
      } = tt;
      return (0, Zt.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${jt.holdMs}ms`
        },
        children: (0, Zt.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, jt.id)
    };
    var Hq = bt(9917),
      cq = bt(9921),
      sq = bt(9928),
      mq = bt(9910);
    const eq = () => {
        const {
          gameState: tt
        } = (0, Qt.m)(["gameState"]), jt = (0, It.t)(), [dt, qt] = (0, Gt.useState)(!1), [Kt, Wt] = (0, Gt.useState)(!1);
        return (0, Gt.useEffect)((() => {
          "inGame" === tt && qt(!0)
        }), [tt]), (0, Gt.useEffect)((() => {
          if (!dt) return;
          let tt = null,
            jt = !1;
          return (rq.C ? Promise.all([bt.e(85), bt.e(105), bt.e(307), bt.e(127), bt.e(257), bt.e(255), bt.e(104)]).then((() => bt(42387))).then((tt => tt.startWasmPadGameplay)) : Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(113), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(213), bt.e(261), bt.e(91), bt.e(105), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(241), bt.e(102), bt.e(90), bt.e(251), bt.e(185), bt.e(257), bt.e(123)]).then((() => bt(42515))).then((tt => tt.startPadGameplay))).then((bt => {
            jt || (tt = bt())
          })).catch((tt => {
            console.error("Pad gameplay failed to load", tt), jt || Wt(!0)
          })), () => {
            var bt;
            jt = !0, null === (bt = tt) || void 0 === bt || bt()
          }
        }), [dt]), (0, Gt.useEffect)((() => {
          Kt && jt && (Wt(!1), nq.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((tt => {
            !0 === tt && (0, oq.reloadBloxd)()
          })))
        }), [Kt, jt]), (0, Zt.jsxs)(Zt.Fragment, {
          children: [(0, Zt.jsx)(Uq, {}), (0, Zt.jsx)(Gq, {}), (0, Zt.jsx)(xq, {})]
        })
      },
      Uq = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = (0, It.t)(), {
          gameState: bt,
          isUiHidden: dt
        } = (0, Qt.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Kt
        } = (0, pt.o)(), Wt = (0, Sq.h)(), Dt = (0, Sq.l)(), [Ct, Vt] = (0, Gt.useState)(sq.c);
        return (0, iq.g)(mq.l, Vt), !jt || Kt || dt || "inGame" !== bt || !Wt && !Ct ? null : (0, Zt.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Wt && (0, Zt.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Zt.jsx)(Nq, {
              glyph: (0, Jt.e)("actionButton")
            }), (0, Zt.jsx)(Oq, {
              action: Wt
            }), Dt && (0, Zt.jsx)("span", {
              className: "PadActionHintMore",
              children: tt("controller:gameplayActionWheelHint")
            })]
          }), Ct && (0, Zt.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Zt.jsx)(Nq, {
              glyph: (0, Jt.e)("pickBlock")
            }), (0, Zt.jsx)("span", {
              children: tt("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Gq = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = (0, It.t)(), {
          gameState: bt,
          isUiHidden: dt
        } = (0, Qt.m)(["gameState", "isUiHidden"]), [Kt, Wt] = (0, Gt.useState)(Hq.c);
        return (0, iq.g)(mq.k, Wt), jt && !dt && "inGame" === bt && Kt ? (0, Zt.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Zt.jsx)("span", {
            children: tt("controller:gameplayDropStack")
          }), (0, Zt.jsx)(Mq, {
            hold: Kt
          })]
        }) : null
      },
      xq = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = (0, It.t)(), {
          gameState: bt,
          isUiHidden: dt
        } = (0, Qt.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Kt
        } = (0, pt.o)(), [Wt, Dt] = (0, Gt.useState)(cq.c);
        return (0, iq.g)(mq.i, Dt), jt && !dt && "inGame" === bt && Wt ? (0, Zt.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Kt && (0, Zt.jsx)(Nq, {
            glyph: (0, Jt.e)("attack")
          }), (0, Zt.jsx)("span", {
            children: tt("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var hq = bt(9931),
      Zq = bt(2085),
      Pq = bt(3364),
      uq = bt(9333);
    const gq = tt => tt && !(0, hq.d)(Zq.e.get("shopInfo")),
      Xq = () => {
        const tt = "inGame" === (0, Qt.m)(["gameState"]).gameState;
        return (0, Pq.g)("shopInfo", (() => {
          (0, uq.i)(gq(tt))
        })), (0, Gt.useEffect)((() => {
          (0, uq.i)(gq(tt))
        }), [tt]), null
      },
      Eq = () => {
        const {
          t: tt
        } = (0, qt.J)(), {
          hideButtonHints: jt
        } = (0, pt.o)();
        (0, It.x)();
        const bt = (0, hj.o)();
        return (0, Gt.useEffect)((() => (() => {
          const tt = Vt.d.register({
              name: "inventory",
              isActive: Kb.isActive,
              onFrame: Kb.onFrame,
              onDeactivate: Kb.onDeactivate,
              wakePressActs: Kb.wakePressActs
            }),
            jt = tt => {
              Kb.noteRealPointer(tt), Kb.shouldBlockRealPointer(tt) && tt.stopPropagation()
            };
          for (const Wt of Wb) window.addEventListener(Wt, jt, !0);
          const bt = (0, wt.m)((() => {
              "inventory" !== Vt.d.getActiveConsumerName() && Kb.forgetSurface()
            })),
            dt = tt => {
              const jt = tt.target;
              (0, It.g)() && (0, Lt.j)(jt) && jt.closest(lj) && (0, wt.k)() && (0, wt.s)(jt)
            };
          document.addEventListener("focusout", dt, !0);
          const {
            invalidate: qt,
            onScroll: Kt
          } = Kb.targets;
          return document.addEventListener("scroll", Kt, !0), window.addEventListener("resize", qt), () => {
            tt(), bt();
            for (const tt of Wb) window.removeEventListener(tt, jt, !0);
            document.removeEventListener("scroll", Kt, !0), document.removeEventListener("focusout", dt, !0), window.removeEventListener("resize", qt), Kb.targets.disconnect()
          }
        })()), []), (0, Zt.jsxs)(Zt.Fragment, {
          children: [(0, Zt.jsx)(Xt, {
            placer: Kb.ring,
            className: "InventorySlotCursorRing"
          }), bt.showing && !jt && (0, Zt.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: ft(bt).map((jt => {
              let {
                actions: dt,
                labelKey: qt
              } = jt;
              return (0, Zt.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [dt.map((tt => (0, Zt.jsx)(Nq, {
                  glyph: (0, Jt.e)(tt)
                }, tt))), (0, Zt.jsx)("span", {
                  children: tt(`controller:${qt}`)
                }), "inventoryDrop" === qt && bt.dropStackHold && (0, Zt.jsx)(Mq, {
                  hold: bt.dropStackHold
                })]
              }, qt)
            }))
          })]
        })
      },
      Fq = [{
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
      yq = tt => Array.from(tt).map((tt => ({
        type: "char",
        char: tt,
        width: 1
      }))),
      Lq = function(tt) {
        return {
          type: "command",
          command: tt,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      kq = [Lq("page", 2), Lq("otherPage"), Lq("caretLeft"), Lq("space", 3), Lq("caretRight"), Lq("close", 1.5), Lq("submit", 1.5)],
      fq = [Lq("page", 2), Lq("otherPage"), Lq("caretLeft"), Lq("space", 2), Lq("caretRight"), Lq("newline"), Lq("close", 1.5), Lq("submit", 1.5)],
      wq = [
        [...yq("1234567890"), Lq("backspace")], yq("qwertyuiop/"), yq("asdfghjkl'?"), [Lq("shift", 2), ...yq("zxcvbnm,.")]
      ],
      Aq = [
        [...yq("1234567890"), Lq("backspace")], yq("!@#$%^&*()/"), yq('-_=+[]{};:"'), yq("~`|\\<>'\u20ac\xa3,.")
      ],
      tK = {
        letters: wq,
        accents: [
          [...yq("1234567890"), Lq("backspace")], yq("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), yq("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Lq("shift", 2), ...yq("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Aq
      },
      jK = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      bK = (tt, jt) => "letters" === tt ? jt ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === tt ? "symbols" : "accents"
      },
      dK = function(tt, jt) {
        const bt = ((tt, jt) => [...tK[tt], jt ? fq : kq])(tt, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === jt) return bt;
        const dt = Math.min(2, qK(bt[0]) / jt);
        return [Array.from({
          length: jt
        }, ((tt, jt) => ({
          type: "phrase",
          phraseIndex: jt,
          width: dt
        }))), ...bt]
      },
      qK = tt => tt.reduce(((tt, jt) => tt + jt.width), 0),
      KK = tt => Math.max(...tt.map(qK)),
      WK = (tt, jt) => {
        const bt = tt[jt.row];
        let dt = (KK(tt) - qK(bt)) / 2;
        for (let qt = 0; qt < jt.col; qt++) dt += bt[qt].width;
        return dt + bt[jt.col].width / 2
      },
      DK = (tt, jt, bt) => {
        let dt = 0,
          qt = 1 / 0;
        for (let Kt = 0; Kt < tt[jt].length; Kt++) {
          const Wt = Math.abs(WK(tt, {
            row: jt,
            col: Kt
          }) - bt);
          Wt < qt - 1e-9 && (dt = Kt, qt = Wt)
        }
        return dt
      },
      aK = (tt, jt) => {
        const bt = Math.max(0, Math.min(tt.length - 1, jt.row));
        return {
          row: bt,
          col: Math.max(0, Math.min(tt[bt].length - 1, jt.col))
        }
      },
      QK = (tt, jt, bt) => "once" === tt && jt - bt <= 400 ? "caps" : "off" === tt ? "once" : "off",
      CK = (tt, jt) => "once" === tt && (tt => tt.toLowerCase() !== tt.toUpperCase())(jt) ? "off" : tt,
      JK = (tt, jt, bt) => {
        if ("symbols" === jt || "off" === bt) return tt;
        const dt = tt.toUpperCase();
        return 1 === dt.length ? dt : tt
      };
    var VK = bt(9797),
      pK = bt(9940);
    const IK = {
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
      TK = ["IC", "nameTag"],
      nK = tt => {
        const jt = tt.target instanceof HTMLTextAreaElement && !TK.includes(tt.kind);
        return dK(tt.page, "chat" === tt.kind ? pK.i.length : 0, jt)
      },
      oK = tt => {
        const jt = tt.getBoundingClientRect(),
          bt = window.innerHeight,
          dt = jt.top + jt.height / 2 < bt / 2 ? "bottom" : "top",
          qt = "bottom" === dt ? bt - jt.bottom - 6 : jt.top - 6;
        return {
          placement: dt,
          maxHeightPx: Math.min(.46 * bt, Math.max(.3 * bt, qt))
        }
      },
      rK = tt => {
        (0, Sb.j)(tt) ? (0, Sb.d)().close(): (bq.noteChosenStop(tt), tt.blur())
      };
    class iK {
      constructor(tt) {
        this.host = tt, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(tt, jt) {
        this.phraseTexts = tt, this.phrasesFill = jt
      }
      pressKey(tt) {
        const jt = this.host.getState(),
          bt = nK(jt),
          dt = bt[tt.row][tt.col];
        this.host.setState({
          ...jt,
          focus: tt,
          preferredX: WK(bt, tt)
        }), "char" === dt.type ? this.typeChar(dt.char) : "command" === dt.type ? this.runCommand(dt.command) : this.sendPhrase(dt.phraseIndex)
      }
      runCommand(tt) {
        const jt = this.host.getState();
        switch (tt) {
          case "backspace":
            (0, Lt.e)(jt.target);
            break;
          case "space":
            (0, Lt.i)(jt.target, " ");
            break;
          case "newline":
            (0, Lt.i)(jt.target, "\n");
            break;
          case "caretLeft":
            (0, Lt.m)(jt.target, -1);
            break;
          case "caretRight":
            (0, Lt.m)(jt.target, 1);
            break;
          case "shift": {
            const tt = performance.now();
            this.host.setState({
              ...jt,
              shift: QK(jt.shift, tt, this.lastShiftPressMs)
            }), this.lastShiftPressMs = tt;
            break
          }
          case "page":
          case "otherPage": {
            const bt = bK(jt.page, jt.accentsFirst)[tt];
            this.host.setState({
              ...jt,
              page: bt,
              focus: aK(nK({
                ...jt,
                page: bt
              }), jt.focus)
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
            (0, Sb.j)(jt.target) && (0, Sb.d)().selectNextChannel()
        }
      }
      submit() {
        var tt, jt;
        const {
          target: bt
        } = this.host.getState();
        this.host.hide(), (0, Sb.j)(bt) ? (0, Sb.d)().submit() : (bq.noteChosenStop(bt), null === (tt = (jt = (0, Sb.h)(bt)).submit) || void 0 === tt || tt.call(jt), document.activeElement === bt && bt.blur())
      }
      close() {
        const {
          target: tt
        } = this.host.getState();
        this.host.hide(), rK(tt)
      }
      typeChar(tt) {
        const {
          target: jt,
          page: bt,
          shift: dt
        } = this.host.getState();
        (0, Lt.i)(jt, JK(tt, bt, dt)), this.host.setState({
          ...this.host.getState(),
          shift: CK(dt, tt)
        })
      }
      sendPhrase(tt) {
        if (this.phrasesFill) {
          const {
            target: jt
          } = this.host.getState(), bt = this.phraseTexts[tt];
          bt && (jt.setSelectionRange(0, jt.value.length), (0, Lt.i)(jt, bt))
        } else pK.l.claim(performance.now()) && (this.host.hide(), (0, Sb.d)().sendLine(this.phraseTexts[tt]))
      }
    }
    var RK = bt(9820);
    const zK = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      lK = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class BK {
      constructor(tt, jt) {
        this.host = tt, this.editor = jt, this.lastDirection = null, this.navRepeat = new Tt.c((0, nt.b)(zK)), this.commandRepeats = new Map(Fq.filter((tt => {
          let {
            repeats: jt
          } = tt;
          return jt
        })).map((tt => {
          let {
            command: jt
          } = tt;
          return [jt, (0, nt.b)(lK)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const tt of this.commandRepeats.values()) tt.reset()
      }
      onVisibleFrame(tt) {
        const jt = performance.now();
        for (const {
            command: qt,
            action: Kt
          }
          of Fq) {
          const bt = (0, Jt.e)(Kt),
            dt = this.commandRepeats.get(qt);
          if ((dt ? dt.update(tt.isHeld(bt), jt) : tt.wasPressed(bt)) && (this.editor.runCommand(qt), !this.host.getState().visible)) return
        }
        if (tt.wasPressed((0, Jt.e)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const bt = this.readNavDirection(tt);
        this.lastDirection = bt;
        const dt = this.navRepeat.update(bt, jt);
        dt && this.navigate(dt)
      }
      onHiddenFrame(tt, jt) {
        var bt;
        if (tt.wasPressed((0, Jt.e)("keyboardClose"))) return void rK(jt);
        const dt = (0, Jt.e)("keyboardType");
        if (tt.wasPressed(dt)) return Vt.d.consumeButton(dt), void this.host.open(jt);
        const qt = this.readNavDirection(tt),
          Kt = null !== qt && qt !== this.lastDirection;
        if (this.lastDirection = qt, !Kt || (0, Sb.j)(jt)) return;
        const Wt = (null === (bt = Vd()) || void 0 === bt ? void 0 : bt.root.contains(jt)) || null !== jt.closest(".EntireInventoryWrapper");
        rK(jt), Wt && Vt.d.handOffHeldInput()
      }
      navigate(tt) {
        const jt = this.host.getState();
        if ("Up" === tt && 0 === jt.focus.row && "chat" === jt.kind) return (0, Sb.d)().stepHistory(), void this.host.setState({
          ...jt
        });
        const bt = ((tt, jt, bt, dt) => {
          if ("Left" === bt || "Right" === bt) {
            const dt = tt[jt.row].length,
              qt = (jt.col + ("Right" === bt ? 1 : -1) + dt) % dt,
              Kt = {
                row: jt.row,
                col: qt
              };
            return {
              pos: Kt,
              preferredX: WK(tt, Kt)
            }
          }
          const qt = (jt.row + ("Down" === bt ? 1 : -1) + tt.length) % tt.length;
          return {
            pos: {
              row: qt,
              col: DK(tt, qt, dt)
            },
            preferredX: dt
          }
        })(nK(jt), jt.focus, tt, jt.preferredX);
        this.host.setState({
          ...jt,
          focus: bt.pos,
          preferredX: bt.preferredX
        })
      }
      readNavDirection(tt) {
        for (const jt of Tt.q)
          if (tt.isHeld(jt)) return jt;
        return (0, Tt.ab)((0, Tt.f)(tt.leftStick, (0, pt.g)().moveDeadzone))
      }
    }
    const YK = ["Up", "Down", "Left", "Right"],
      NK = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const vK = new class {
      constructor() {
        this.state = IK, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new iK(this), this.padInput = new BK(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(tt) {
        const jt = tt.visible !== this.state.visible;
        this.state = tt;
        for (const bt of this.listeners) bt();
        jt && Ct.k.kC(RK.c, tt.visible)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      install() {
        const tt = Vt.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Lt.j)(document.activeElement),
            onFrame: tt => {
              this.onFrame(tt)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: tt => YK.includes(tt) || !this.state.visible && tt === (0, Jt.e)("keyboardType")
          }),
          jt = tt => {
            const jt = tt.target;
            (0, Lt.j)(jt) && (jt === this.pendingChatInput || (0, It.g)() ? this.open(jt) : this.state.visible && jt !== this.state.target && (this.ownedField = null, this.hide()))
          },
          bt = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          dt = tt => {
            tt.isTrusted && this.state.visible && (tt => !tt.repeat && !NK.has(tt.key) && !(0, VK.e)(tt.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(tt.key))(tt) && this.hide()
          },
          qt = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...oK(this.state.target)
            })
          };
        document.addEventListener("focusin", jt, !0), document.addEventListener("focusout", bt, !0), window.addEventListener("keydown", dt, !0), window.addEventListener("resize", qt);
        const Kt = Ct.k.subscribe(mq.d, (() => {
            this.openChat()
          })),
          Wt = Ct.k.subscribe(RK.f, (tt => {
            this.openForField(tt)
          }));
        return () => {
          tt(), document.removeEventListener("focusin", jt, !0), document.removeEventListener("focusout", bt, !0), window.removeEventListener("keydown", dt, !0), window.removeEventListener("resize", qt), Ct.k.unsubscribe(Kt), Ct.k.unsubscribe(Wt), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const tt = (0, Sb.d)();
        tt ? document.activeElement !== tt.input ? (this.clearPendingChat(), this.pendingChatInput = tt.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), tt.open()) : this.open(tt.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(tt) {
        (0, Lt.j)(tt) ? (document.activeElement !== tt && tt.focus(), document.activeElement === tt && this.open(tt)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", tt)
      }
      open(tt) {
        var jt;
        if (this.clearPendingChat(), this.ownedField = tt, this.state.visible && this.state.target === tt) return;
        this.restoreInputMode(), (0, Lt.n)(tt), this.savedInputMode = tt.getAttribute("inputmode"), tt.setAttribute("inputmode", "none");
        const bt = {
          ...IK,
          visible: !0,
          target: tt,
          kind: (0, Sb.j)(tt) ? "chat" : null !== (jt = (0, Sb.h)(tt).kind) && void 0 !== jt ? jt : null,
          accentsFirst: (dt = Rq.g.get().getCurrentLanguageCode(), jK.has(dt)),
          ...oK(tt)
        };
        var dt;
        const qt = nK(bt),
          Kt = ((tt, jt) => {
            for (let bt = 0; bt < tt.length; bt++) {
              const dt = tt[bt].findIndex((tt => "char" === tt.type && tt.char === jt));
              if (-1 !== dt) return {
                row: bt,
                col: dt
              }
            }
            return null
          })(qt, "q");
        this.padInput.reset(), this.setState({
          ...bt,
          focus: Kt,
          preferredX: WK(qt, Kt)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(IK))
      }
      onFrame(tt) {
        if (this.releaseLostField()) return;
        const jt = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(tt) : (0, Lt.j)(jt) && this.padInput.onHiddenFrame(tt, jt)
      }
      releaseLostField() {
        const tt = this.ownedField;
        return !(null === tt || tt.isConnected && document.activeElement === tt) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: tt
        } = this.state;
        tt && (null === this.savedInputMode ? tt.removeAttribute("inputmode") : tt.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var OK = bt(9947),
      SK = bt(3856);
    const MK = new Map(Fq.map((tt => {
        let {
          command: jt,
          action: bt
        } = tt;
        return [jt, bt]
      }))),
      HK = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      cK = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        IC: "controller:keyboardTargetBookTitle"
      },
      sK = tt => {
        const jt = (() => {
          const [, tt] = (0, Gt.useReducer)((tt => tt + 1), 0);
          return tt
        })();
        (0, Gt.useEffect)((() => {
          if (!tt) return;
          const bt = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const qt of bt) tt.addEventListener(qt, jt);
          document.addEventListener("selectionchange", jt);
          const dt = new MutationObserver(jt);
          return dt.observe(tt, {
            attributeFilter: ["placeholder"]
          }), () => {
            dt.disconnect();
            for (const dt of bt) tt.removeEventListener(dt, jt);
            document.removeEventListener("selectionchange", jt)
          }
        }), [tt, jt])
      },
      mK = tt => {
        tt.preventDefault()
      },
      eK = tt => {
        "mouse" !== tt.pointerType && tt.preventDefault()
      },
      UK = () => {
        var tt;
        const {
          t: jt
        } = (0, qt.J)(), bt = (() => {
          const [tt, jt] = (0, Gt.useState)(vK.getState());
          return (0, Gt.useEffect)((() => vK.subscribe((() => {
            jt(vK.getState())
          }))), []), tt
        })(), dt = (0, It.t)(), Kt = (0, Gt.useRef)(null);
        (0, pt.o)(), (0, It.x)(), (0, Gt.useEffect)((() => {
          const tt = vK.install(),
            jt = null;
          return () => {
            tt(), null === jt || void 0 === jt || jt()
          }
        }), []);
        const Wt = (0, OK.t)(),
          Dt = bt.visible && "chat" === bt.kind ? bt.target : null;
        sK(Dt);
        const Qt = null !== (tt = null === Dt || void 0 === Dt ? void 0 : Dt.value) && void 0 !== tt ? tt : "",
          Ct = (0, pK.e)(Qt, Qt.startsWith("/") ? (0, SK.d)() : [], pK.i.length),
          Vt = Qt.startsWith("/"),
          Tt = Vt ? pK.i.map(((tt, jt) => {
            var bt;
            return null !== (bt = Ct[jt]) && void 0 !== bt ? bt : ""
          })) : Wt;
        if ((0, Gt.useEffect)((() => {
            vK.editor.setPhraseRow(Tt, Vt)
          })), (0, Gt.useEffect)((() => {
            const tt = Kt.current;
            if (tt) return tt.addEventListener("touchstart", mK, {
              passive: !1
            }), () => {
              tt.removeEventListener("touchstart", mK)
            }
          }), [bt.visible]), !bt.visible) return null;
        const nt = nK(bt),
          ot = KK(nt),
          rt = tt => "char" === tt.type ? JK(tt.char, bt.page, bt.shift) : "phrase" === tt.type ? Tt[tt.phraseIndex] : (tt => {
            switch (tt) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === bt.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return HK[bK(bt.page, bt.accentsFirst)[tt]];
              case "space":
                return jt("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return jt("chat" === bt.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(tt.command),
          it = tt => {
            vK.editor.pressKey(tt)
          };
        return (0, Zt.jsxs)("div", {
          ref: Kt,
          className: ht()(Sb.m, "top" === bt.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: bt.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": nt.length,
            "--pad-keyboard-height": `${bt.maxHeightPx}px`
          },
          onPointerDown: eK,
          onMouseDown: mK,
          children: [(0, Zt.jsx)(GK, {
            target: bt.target,
            label: bt.kind ? jt(cK[bt.kind]) : bt.target.placeholder || jt("controller:keyboardTargetText")
          }), (0, Zt.jsx)("div", {
            className: "PadKeyboardRows",
            children: nt.map(((tt, jt) => (0, Zt.jsx)("div", {
              className: ht()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === tt[0].type
              }),
              children: tt.map(((tt, qt) => {
                const Kt = dt && bt.focus.row === jt && bt.focus.col === qt,
                  Wt = "command" === tt.type ? MK.get(tt.command) : void 0;
                return (0, Zt.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: tt.width / ot * 100 + "%"
                  },
                  children: (0, Zt.jsxs)("div", {
                    className: ht()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Kt,
                      PadKeyboardKeyCommand: "command" === tt.type,
                      PadKeyboardKeyPhrase: "phrase" === tt.type,
                      PadKeyboardKeyActive: "command" === tt.type && "shift" === tt.command && "off" !== bt.shift,
                      PadKeyboardKeySubmit: "command" === tt.type && "submit" === tt.command
                    }),
                    role: "button",
                    onClick: () => {
                      it({
                        row: jt,
                        col: qt
                      })
                    },
                    onTouchEnd: tt => {
                      var bt, dt;
                      tt.preventDefault(), bt = tt.changedTouches[0], dt = tt.currentTarget.getBoundingClientRect(), bt && bt.clientX >= dt.left && bt.clientX <= dt.right && bt.clientY >= dt.top && bt.clientY <= dt.bottom && it({
                        row: jt,
                        col: qt
                      })
                    },
                    children: [(0, Zt.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: rt(tt)
                    }), dt && Wt && (0, Zt.jsx)(Nq, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Jt.e)(Wt)
                    })]
                  })
                }, qt)
              }))
            }, jt)))
          })]
        })
      },
      GK = tt => {
        let {
          target: jt,
          label: bt
        } = tt;
        sK(jt);
        const dt = (0, Gt.useRef)(null),
          qt = (0, Gt.useRef)(null),
          Kt = jt instanceof HTMLTextAreaElement;
        (0, Gt.useLayoutEffect)((() => {
          const tt = dt.current,
            jt = qt.current;
          Kt ? tt.scrollTop = jt.offsetTop - tt.clientHeight / 2 : tt.scrollLeft = jt.offsetLeft - tt.clientWidth / 2
        }));
        const {
          value: Wt,
          start: Dt,
          end: Qt
        } = (0, Lt.q)(jt), Ct = "password" === jt.type ? "\u2022".repeat(Wt.length) : Wt;
        return (0, Zt.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, Zt.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: bt
          }), (0, Zt.jsxs)("div", {
            ref: dt,
            className: ht()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Kt
            }),
            children: [(0, Zt.jsx)("span", {
              children: Ct.slice(0, Dt)
            }), (0, Zt.jsx)("span", {
              ref: qt,
              className: "PadKeyboardCaret"
            }), Dt !== Qt && (0, Zt.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Ct.slice(Dt, Qt)
            }), (0, Zt.jsx)("span", {
              children: Ct.slice(Qt)
            }), 0 === Ct.length && jt.placeholder && jt.placeholder !== bt && (0, Zt.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: jt.placeholder
            })]
          })]
        })
      };
    var xK = bt(1490),
      hK = bt(4672);
    const ZK = function() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return jt.map(Jt.e)
      },
      PK = (tt, jt) => {
        const bt = Eb(tt);
        return bt ? [{
          glyphs: [bt],
          labelKey: jt
        }] : []
      },
      uK = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      gK = "--pad-hint-bar-clearance",
      XK = "[data-pad-hint-bar-avoid]",
      EK = tt => {
        const jt = [];
        for (const bt of tt)(0, At.r)(bt) && jt.push(bt.getBoundingClientRect());
        return jt
      },
      FK = tt => {
        if (!tt) return null;
        const jt = Vd(),
          bt = jt ? EK(((tt, jt) => {
            const bt = tt.closest(XK);
            return bt ? [bt] : ("popup" === jt ? document : tt).querySelectorAll(XK)
          })(jt.root, jt.layer.kind)) : [],
          dt = !jt || jt.root.hasAttribute("data-pad-shows-hud");
        if (((0, hK.l)(null === jt || void 0 === jt ? void 0 : jt.layer.kind, (0, hK.n)()) || dt) && bt.push(...EK(document.querySelectorAll(uK.join(",")))), 0 === bt.length) return null;
        const {
          width: qt,
          height: Kt
        } = tt.getBoundingClientRect(), Wt = window.innerHeight - 8, Dt = (0, hK.s)(Wt, {
          width: qt,
          height: Kt
        }, window.innerWidth / 2, bt, 8);
        return Dt === Wt ? null : Math.round(window.innerHeight - Dt)
      },
      yK = tt => {
        const jt = document.documentElement.style,
          bt = tt ? `${Math.round(window.innerHeight-tt.getBoundingClientRect().top)}px` : "";
        jt.getPropertyValue(gK) !== bt && (bt ? jt.setProperty(gK, bt) : jt.removeProperty(gK))
      },
      LK = () => {
        const {
          t: tt
        } = (0, qt.J)(), {
          hideButtonHints: jt
        } = (0, pt.o)(), bt = (0, It.t)(), [dt, Kt] = (0, Gt.useState)(!1), [Wt, Ct] = (0, Gt.useState)([]), [nt, ot] = (0, Gt.useState)(null), rt = (0, Gt.useRef)(null), it = (0, Gt.useRef)(null);
        (0, iq.g)(RK.c, (tt => {
          Kt(tt)
        })), (0, iq.g)(hK.r, (() => {
          var tt;
          null === (tt = it.current) || void 0 === tt || tt.call(it)
        }));
        const Rt = bt && !jt && !dt;
        return (0, Gt.useEffect)((() => {
          if (!Rt) return;
          let tt = null;
          const jt = () => {
            const jt = (() => {
                var tt;
                const jt = Vt.d.getActiveConsumerName(),
                  bt = (0, hK.h)();
                if (bt) {
                  const tt = (0, Jt.e)(bt),
                    jt = "emoteWheel" === bt && "wheel" === (0, pt.g)().emoteButton || !(0, Tt.z)(Vt.d.getLastFrame().values, tt) ? {
                      glyphs: ZK("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [tt],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Jt.r)(tt)],
                    labelKey: "controller:wheelChoose"
                  }, jt, {
                    glyphs: ZK("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const dt = Vd();
                if (!dt || "focus" !== jt && "cursor" !== jt) return (0, hK.e)(Jt.e);
                const qt = [],
                  Kt = {
                    glyphs: ZK("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Wt = (0, Et.s)(dt.root),
                  Dt = Wt ? !(0, At.z)(Wt) : Boolean(dt.layer.close),
                  Ct = !Wt && dt.layer.closeLabelKey ? dt.layer.closeLabelKey : Kt.labelKey,
                  It = Dt ? [{
                    ...Kt,
                    labelKey: Ct
                  }] : [],
                  nt = cb(dt.layer.kind) ? [{
                    glyphs: ZK("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === jt) return qt.push({
                  glyphs: ZK("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), qt.push({
                  glyphs: ZK("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), qt.push(...It), qt.push(...nt), qt.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Sd() && qt.push({
                  glyphs: ZK("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), qt;
                const ot = bq.getFocused();
                ot && (0, md.c)(ot) ? qt.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : ot && (0, Et.A)(ot) ? qt.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : qt.push({
                  glyphs: ZK("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const rt = ot ? null === (tt = pb(ot)) || void 0 === tt ? void 0 : tt.dataset.padSecondary : void 0;
                rt && qt.push({
                  glyphs: ZK("menuSecondary"),
                  labelKey: rt
                }), qt.push(...null !== ot && void 0 !== ot && ot.closest("[data-pad-friends-column]") ? [Kt] : It), qt.push(...nt);
                const it = "home" === dt.layer.kind;
                Lb(dt.root) || !Gb(dt.root) && !kb(dt) ? it && qt.push({
                  glyphs: ZK("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : qt.push({
                  glyphs: ZK("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), it && (qt.push(...PK("inventory", "controller:menusFriends")), rt || qt.push({
                  glyphs: ZK("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), qt.push(...PK("pause", "controller:menusSettings")), qt.push(...PK("leaderboard", "controller:menusNotifications")));
                const Rt = Qt.e.get("openEverythingMenuName");
                return "inGame" === Qt.e.get("gameState") && "popup" !== dt.layer.kind && null !== Rt && ((0, Qb.o)(Rt) ? qt.push(...PK("leaderboard", "controller:menusClose")) : Rt !== ab.t.LOBBY_LEADERBOARD && qt.push(...PK("leaderboard", "controller:menusLobby"))), qt.push({
                  glyphs: ZK("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), qt
              })(),
              bt = FK(rt.current),
              dt = ((tt, jt) => `${tt.map((tt=>`${tt.glyphs.join("+")}:${tt.labelKey}`)).join("|")}@${jt}`)(jt, bt);
            dt !== tt && (tt = dt, (0, Dt.unstable_batchedUpdates)((() => {
              Ct(jt), ot(bt)
            }))), yK(rt.current)
          };
          jt(), it.current = jt;
          const bt = requestAnimationFrame(jt),
            dt = setInterval(jt, 150);
          return () => {
            it.current = null, cancelAnimationFrame(bt), clearInterval(dt), yK(null)
          }
        }), [Rt]), (0, Gt.useLayoutEffect)((() => {
          if (!Rt) return;
          if (0 === Wt.length) return void yK(null);
          const tt = FK(rt.current);
          tt === nt ? yK(rt.current) : ot(tt)
        }), [Rt, Wt, nt]), Rt && 0 !== Wt.length ? (0, Zt.jsx)("div", {
          ref: rt,
          className: "PadButtonHintBar SmallTextBold",
          style: null === nt ? void 0 : {
            bottom: nt
          },
          "aria-hidden": !0,
          children: Wt.map((jt => (0, Zt.jsxs)("div", {
            className: "PadButtonHint",
            children: [jt.glyphs.map((tt => (0, Zt.jsx)(Nq, {
              glyph: tt,
              className: "PadButtonHintGlyph"
            }, tt))), (0, Zt.jsx)("span", {
              children: tt(jt.labelKey)
            })]
          }, jt.labelKey)))
        }) : null
      };
    var kK = bt(1882);
    const fK = [At.d, "label", "[data-pad-slider]"].join(","),
      wK = "data-pad-cursor-probe",
      AK = tt => {
        var jt;
        const bt = (tt => {
          const jt = [];
          for (let dt = tt; dt && dt !== document.body && dt !== document.documentElement && (jt.push(dt), !(jt.length > 8)); dt = dt.parentElement);
          const bt = document.documentElement.classList.contains(It.n) ? jt[jt.length - 1] : void 0;
          null === bt || void 0 === bt || bt.setAttribute(wK, "");
          try {
            return jt.map((tt => ({
              element: tt,
              cursor: getComputedStyle(tt).cursor
            })))
          } finally {
            null === bt || void 0 === bt || bt.removeAttribute(wK)
          }
        })(tt);
        if ("pointer" !== (null === (jt = bt[0]) || void 0 === jt ? void 0 : jt.cursor)) return null;
        let dt = 0;
        for (; dt + 1 < bt.length && "pointer" === bt[dt + 1].cursor;) dt++;
        return bt[dt].element
      },
      tW = (tt, jt, bt, dt) => {
        const qt = dt.root.contains(tt) ? dt.root : null;
        for (let Kt = tt; Kt && Kt !== document.body && Kt !== document.documentElement; Kt = Kt.parentElement) {
          if (Kt instanceof HTMLElement && Ot(Kt, jt) && st(Kt, jt, bt)) return Kt;
          if (Kt === qt) break
        }
        return "home" === dt.layer.kind || "gamePage" === dt.layer.kind ? ((tt, jt) => {
          const bt = document.scrollingElement;
          return bt instanceof HTMLElement && ![document.documentElement, document.body].some((jt => {
            const bt = getComputedStyle(jt),
              dt = "y" === tt ? bt.overflowY : bt.overflowX;
            return "hidden" === dt || "clip" === dt
          })) && st(bt, tt, jt) ? bt : null
        })(jt, bt) : null
      };
    const jW = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, nt.b)(Tt.l), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const tt = Vt.d.register({
              name: "cursor",
              isActive: () => "cursor" === Md(),
              onFrame: tt => {
                this.onFrame(tt)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: tt => (0, Vt.h)(tt) || tt === (0, Jt.e)("menuConfirm") && (0, Et.B)((0, It.c)())
            }),
            jt = (0, dd.i)((tt => {
              const jt = tt.getRoot();
              jt && this.layerPoints.delete(jt), jt === this.layerRoot && (this.layerRoot = null)
            })),
            bt = Ct.k.subscribe("appManagerUpdated|activeInputDevice", (tt => {
              "gamepad" !== tt && this.active && !this.hidden && this.hide()
            }));
          return () => {
            tt(), jt(), Ct.k.unsubscribe(bt), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, It.g)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.kC()
        }
        activate(tt) {
          this.active = !0, this.hidden = !1;
          const jt = Nd();
          !jt || jt.root && jt.root !== tt.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(tt), this.jumpTo(jt.point))
        }
        jumpTo(tt) {
          this.state = {
            x: tt.x,
            y: tt.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.kC())
        }
        onFrame(tt) {
          const jt = Vd();
          if (!jt) return;
          if (this.active || this.activate(jt), this.followPage(jt)) return;
          this.followLayer(jt);
          const bt = tt.wokeDevice ? (0, It.c)() : null;
          if (bt && this.jumpTo(bt), !(0, It.g)()) return void this.hide();
          const dt = (0, Jt.e)("menuToggleCursor");
          if (tt.wasPressed(dt)) return Vt.d.consumeButton(dt), void Yd(this.getHandoff(null));
          if (this.handBackToFocus(tt)) return;
          const qt = (0, Jt.e)("menuConfirm"),
            Kt = (0, Jt.e)("menuSecondary");
          if (tt.wasPressed((0, Jt.e)("menuBack"))) return (0, Et.j)(jt.root) || (0, Et.e)(jt.root) || pd(), void this.kC();
          if (Ab(null, tt, jt)) return tt.wasReleased(qt) && this.press && (this.updateHit(!1), this.updateConfirm(tt, qt)), void this.kC();
          if (document.pointerLockElement) return void this.hide();
          const Wt = Hd() ? {
              x: 0,
              y: 0
            } : (tt => {
              const jt = (tt, jt) => (tt ? 1 : 0) - (jt ? 1 : 0);
              return {
                x: jt(tt.isHeld("Right"), tt.isHeld("Left")),
                y: jt(tt.isHeld("Down"), tt.isHeld("Up"))
              }
            })(tt),
            Dt = (0, pt.g)().moveDeadzone,
            Qt = ((tt, jt) => {
              const bt = (0, Tt.f)(tt, zt(jt));
              return Math.hypot(bt.x, bt.y)
            })(tt.leftStick, Dt) > 0 || 0 !== Wt.x || 0 !== Wt.y;
          if (this.hidden) {
            const jt = tt.wasPressed(qt),
              bt = tt.wasPressed(Kt);
            if (!Qt && !Yt(tt.rightStick) && !jt && !bt && !tt.wokeDevice) return void this.kC();
            if (this.hidden = !1, this.updateHit(!1), jt || bt) return jt && (this.press = {
              kind: "ignored"
            }, tt.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.kC()
          }
          this.movePendingPageStart(Qt);
          const Ct = this.getPoint();
          this.state = Bt(this.state, {
            stick: tt.leftStick,
            moveDeadzone: Dt,
            dpad: Wt,
            dtMs: tt.dtMs,
            cursorSpeedPercent: (0, pt.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const nt = this.state.x !== Ct.x || this.state.y !== Ct.y,
            ot = [qt, Kt].some((jt => tt.wasPressed(jt) || tt.wasReleased(jt)));
          (nt || ot || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(nt), this.updateConfirm(tt, qt), this.updateSecondary(tt, Kt), this.updateScroll(tt, jt), this.kC()
        }
        followPage(tt) {
          const jt = "home" === tt.layer.kind || "gamePage" === tt.layer.kind,
            bt = this.page;
          if (this.page = jt ? {
              key: (0, dd.l)(tt.layer),
              root: tt.root
            } : null, !this.page || !bt || bt.root !== tt.root || bt.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(tt), "hybrid" === Bd()) return Rd = null, od = null, zd.lock(), !0;
          const {
            key: dt
          } = this.page;
          return this.pendingPageStart = {
            root: tt.root,
            key: dt,
            returning: bq.notePageEnteredByCursor(dt),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(tt) {
          const jt = this.pendingPageStart;
          if (!jt) return;
          if (tt || jt.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const bt = jt.returning ? bq.recallStop(jt.root, jt.key) : null;
          if (!bt && jt.returning && performance.now() - jt.enteredAtMs < 1e3) return;
          const dt = null !== bt && void 0 !== bt ? bt : bq.pickInitial(jt.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: jt.enteredAtMs
          });
          dt && (this.pendingPageStart = null, this.jumpTo((0, Et.u)(dt)))
        }
        setLayer(tt) {
          this.layerRoot = tt.root, this.layerOrder = tt.order
        }
        followLayer(tt) {
          var jt;
          if (tt.root === this.layerRoot) return;
          null !== (jt = this.layerRoot) && void 0 !== jt && jt.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const bt = this.layerPoints.get(tt.root),
            dt = bt && tt.order <= this.layerOrder ? bt : bq.getLayerStartPoint(tt.root);
          this.setLayer(tt), this.jumpTo(dt)
        }
        getHandoff(tt) {
          var jt;
          return {
            point: this.getPoint(),
            element: null !== (jt = this.interactive) && void 0 !== jt ? jt : this.findDraggedSliderNearby(),
            direction: tt
          }
        }
        findDraggedSliderNearby() {
          const tt = this.draggedSlider;
          if (null === tt || void 0 === tt || !tt.isConnected) return null;
          const jt = tt.getBoundingClientRect(),
            {
              y: bt
            } = this.getPoint();
          return bt >= jt.top - 40 && bt <= jt.bottom + 40 ? tt : null
        }
        handBackToFocus(tt) {
          if (!Hd()) return !1;
          const jt = Tt.q.find((jt => tt.wasPressed(jt)));
          return !!jt && (bt = this.getHandoff(jt), Rd = Td(bt), od = null, zd.lock(), Vt.d.handOffHeldInput(), !0);
          var bt
        }
        getAssistContext() {
          const tt = this.interactive;
          if (null === tt || void 0 === tt || !tt.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const jt = tt.getBoundingClientRect();
          if (jt.width > .4 * window.innerWidth || jt.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const bt = (0, pt.g)().cursorMagnetism && !(0, kK.d)(tt) && !tt.closest("[data-pad-slider]"),
            dt = this.magnet && this.magnet !== tt && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : jt;
          return {
            overInteractive: !0,
            magnetTarget: bt ? {
              x: dt.left + dt.width / 2,
              y: dt.top + dt.height / 2
            } : null
          }
        }
        updateHit(tt) {
          this.lastHitTestMs = performance.now();
          const jt = this.getPoint(),
            bt = document.elementFromPoint(jt.x, jt.y),
            dt = bt && !(0, rt.t)(bt) && (tt => {
              var jt;
              const bt = Vd();
              return !(bt && !bt.root.contains(tt) && !tt.closest(".tooltip-container")) || !(null !== (jt = document.getElementById("root")) && void 0 !== jt && jt.contains(tt))
            })(bt) ? bt : null;
          if (dt !== this.hit) return (0, Et.m)(this.hit, dt, jt), this.hit = dt, void this.setInteractive(dt ? (tt => {
            const jt = tt.closest(fK);
            if (jt) {
              var bt, dt;
              const tt = null !== (bt = null === (dt = jt.parentElement) || void 0 === dt ? void 0 : dt.closest("[data-pad-focusable]")) && void 0 !== bt ? bt : jt;
              return (0, At.z)(tt) ? {
                element: null,
                magnet: null
              } : {
                element: tt,
                magnet: jt
              }
            }
            const qt = AK(tt);
            return {
              element: qt,
              magnet: qt
            }
          })(dt) : {
            element: null,
            magnet: null
          });
          tt && dt && (0, Et.m)(dt, dt, jt)
        }
        setInteractive(tt) {
          let {
            element: jt,
            magnet: bt
          } = tt;
          this.interactive = jt, this.magnet = bt
        }
        clearHover() {
          this.hit && (0, Et.m)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const tt = this.hit;
          if (!tt || (0, Et.A)(tt)) return {
            kind: "ignored"
          };
          const jt = (0, md.c)(tt),
            bt = tt.closest("[data-pad-slider]");
          return jt && bt ? {
            kind: "slider",
            slider: bt,
            adjuster: jt
          } : ((0, Et.n)(tt, this.getPoint()), {
            kind: "pointer",
            target: tt
          })
        }
        applySliderFraction(tt) {
          var jt;
          const bt = tt.slider.getBoundingClientRect(),
            dt = bt.height > bt.width,
            qt = null === (jt = tt.slider.querySelector("[data-pad-slider-handle]")) || void 0 === jt ? void 0 : jt.getBoundingClientRect(),
            Kt = qt ? dt ? qt.height : qt.width : 0,
            Wt = (dt ? bt.height : bt.width) - Kt;
          if (Wt <= 0) return;
          const Dt = dt ? bt.bottom - Kt / 2 - this.state.y : this.state.x - bt.left - Kt / 2;
          tt.adjuster.setFraction(Math.max(0, Math.min(1, Dt / Wt)))
        }
        updateConfirm(tt, jt) {
          tt.wasPressed(jt) && (this.press = tt.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const bt = this.press;
          if (!bt) return;
          if (tt.isHeld(jt)) return "slider" === bt.kind && this.applySliderFraction(bt), void this.updateRepeat();
          this.press = null;
          const dt = this.repeated;
          if (this.endRepeat(), !tt.wasReleased(jt)) return void this.endPressWithoutClick(bt);
          const qt = this.getPoint(),
            Kt = this.hit;
          if ("slider" === bt.kind && bt.adjuster.endDrag(), "pointer" === bt.kind) {
            const tt = null !== Kt && void 0 !== Kt ? Kt : bt.target.isConnected ? bt.target : null;
            tt && (0, Et.p)(tt, qt);
            const jt = Kt && bt.target.isConnected && !dt ? ((tt, jt) => {
              for (let bt = tt; bt; bt = bt.parentElement)
                if (bt.contains(jt)) return bt;
              return null
            })(bt.target, Kt) : null;
            jt && (bq.noteCursorActivation(jt), (0, rt.h)(jt, new MouseEvent("click", (0, Et.I)(qt, 0, 0))), (0, Et.f)(jt), (0, Et.F)(jt) && (0, Et.E)(jt))
          }
        }
        beginRepeat() {
          var tt, jt, bt;
          const dt = null !== (tt = null === (jt = this.hit) || void 0 === jt ? void 0 : jt.closest("[data-pad-repeat]")) && void 0 !== tt ? tt : null;
          this.repeatStop = dt, this.repeatKey = null !== (bt = null === dt || void 0 === dt ? void 0 : dt.getAttribute("data-pad-repeat")) && void 0 !== bt ? bt : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const tt = this.repeatStop;
          if (!tt) return;
          const jt = this.hit;
          tt.isConnected && !(0, At.z)(tt) && tt.getAttribute("data-pad-repeat") === this.repeatKey && jt && tt.contains(jt) ? tt.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, bq.noteCursorActivation(tt), (0, rt.h)(tt, new MouseEvent("click", (0, Et.I)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(tt) {
          "slider" === tt.kind && tt.adjuster.endDrag(), "pointer" === tt.kind && tt.target.isConnected && (0, Et.p)(tt.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(tt, jt) {
          tt.wasPressed(jt) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !tt.isHeld(jt) && (this.secondaryArmed = !1, tt.wasReleased(jt) && this.hit && (0, Et.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(tt, jt) {
          const bt = Nt(tt.rightStick, tt.dtMs);
          if (0 === bt.x && 0 === bt.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + bt.x,
            y: this.scrollRemainder.y + bt.y
          };
          const dt = Math.trunc(this.scrollRemainder.x),
            qt = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - dt,
            y: this.scrollRemainder.y - qt
          };
          const Kt = this.hit;
          if (!Kt) return;
          let Wt = !1;
          if (0 !== qt) {
            const tt = tW(Kt, "y", qt > 0 ? 1 : -1, jt);
            tt && (tt.scrollBy({
              top: qt,
              behavior: "instant"
            }), Wt = !0)
          }
          if (0 !== dt) {
            const tt = tW(Kt, "x", dt > 0 ? 1 : -1, jt);
            tt && (tt.scrollBy({
              left: dt,
              behavior: "instant"
            }), Wt = !0)
          }
          Wt && (this.lastHitTestMs = -1 / 0)
        }
        kC() {
          yt.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      bW = () => {
        const tt = (0, Gt.useMemo)((() => new gt), []),
          jt = (0, It.t)();
        return (0, Gt.useEffect)((() => {
          if (!jt) return;
          let bt = 0,
            dt = {
              of: null,
              atMs: 0,
              list: []
            };
          const qt = document.getElementsByClassName(cd),
            Kt = tt => {
              for (const jt of [...qt]) jt !== tt && jt.classList.remove(cd)
            },
            Wt = () => {
              var jt;
              bt = requestAnimationFrame(Wt);
              const qt = (() => {
                const tt = bq.getFocused();
                if (bq.isActive() && null !== tt && void 0 !== tt && tt.isConnected) return tt;
                const jt = jW.getHighlighted();
                return null !== jt && void 0 !== jt && jt.isConnected ? jt : null
              })();
              Kt(qt), qt && !qt.classList.contains(cd) && qt.classList.add(cd);
              const Dt = null !== (jt = null === qt || void 0 === qt ? void 0 : qt.closest("[data-pad-reticle-box]")) && void 0 !== jt ? jt : qt;
              tt.show(Dt ? ((tt, jt) => {
                let bt = tt.left,
                  dt = tt.top,
                  qt = tt.right,
                  Kt = tt.bottom;
                for (const Wt of jt) {
                  if (!Wt) continue;
                  const tt = et(Wt);
                  bt = Math.max(bt, tt.left), dt = Math.max(dt, tt.top), qt = Math.min(qt, tt.right), Kt = Math.min(Kt, tt.bottom)
                }
                return qt <= bt || Kt <= dt ? null : {
                  left: bt,
                  top: dt,
                  width: qt - bt,
                  height: Kt - dt
                }
              })(Dt.getBoundingClientRect(), (tt => {
                const jt = performance.now();
                return (dt.of !== tt || jt - dt.atMs > 500) && (dt = {
                  of: tt,
                  atMs: jt,
                  list: [St(tt, "y"), St(tt, "x")]
                }), dt.list
              })(Dt)) : null)
            };
          return bt = requestAnimationFrame(Wt), () => {
            cancelAnimationFrame(bt), Kt(null), tt.hide()
          }
        }), [jt, tt]), (0, Zt.jsx)(Xt, {
          placer: tt,
          className: "PadFocusRing"
        })
      },
      dW = (tt, jt) => {
        tt.style.transform = `translate3d(${jt.x}px, ${jt.y}px, 0)`, tt.classList.toggle("Visible", jt.visible), tt.classList.toggle("Pressed", jt.pressed)
      },
      qW = () => {
        const tt = (0, Gt.useRef)(null);
        return (0, Gt.useEffect)((() => {
          const jt = yt.subscribe((jt => {
            tt.current && dW(tt.current, jt)
          }));
          return tt.current && dW(tt.current, yt.get()), jt
        }), []), (0, Zt.jsx)("div", {
          ref: tt,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Zt.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      KW = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      WW = "PadOverThirdParty",
      DW = new Set(KW.map((tt => tt.id))),
      aW = () => {
        const tt = KW.map((tt => {
            let {
              id: jt,
              find: bt,
              startSelectors: dt
            } = tt;
            return (0, dd.k)({
              id: jt,
              kind: "popup",
              getRoot: () => {
                const tt = bt(),
                  jt = tt ? ((tt, jt) => {
                    var bt;
                    for (const dt of jt) {
                      const jt = tt.querySelector(dt);
                      if (jt) return jt
                    }
                    return null !== (bt = [...tt.querySelectorAll("button")].find((tt => !tt.matches(".fc-cta-consent")))) && void 0 !== bt ? bt : null
                  })(tt, dt) : null;
                if (tt && jt && !jt.hasAttribute("data-pad-default-focus")) {
                  for (const jt of tt.querySelectorAll("[data-pad-default-focus]")) jt.removeAttribute("data-pad-default-focus");
                  for (const jt of tt.querySelectorAll("[data-pad-hint-bar-avoid]")) jt.removeAttribute("data-pad-hint-bar-avoid");
                  jt.setAttribute("data-pad-default-focus", ""), ((tt, jt) => {
                    let bt = tt;
                    for (let dt = tt.parentElement; dt && jt.contains(dt) && !(dt.getBoundingClientRect().height >= window.innerHeight / 2); dt = dt.parentElement) bt = dt;
                    return bt
                  })(jt, tt).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return tt
              },
              close: null,
              memoryKey: null
            })
          })),
          jt = document.documentElement,
          bt = Wt.f.onFrame((() => {
            const tt = (0, It.g)() ? Vd() : null,
              bt = !!tt && (dt = tt.layer, DW.has(dt.id));
            var dt;
            jt.classList.contains(WW) !== bt && jt.classList.toggle(WW, bt)
          }));
        return () => {
          for (const jt of tt) jt();
          bt(), jt.classList.remove(WW)
        }
      },
      QW = "PadLargePointer",
      CW = () => {
        (0, Gt.useEffect)((() => {
          const tt = (0, rt.m)(document.body),
            jt = bq.install(),
            bt = jW.install(),
            dt = aW();
          return () => {
            tt(), jt(), bt(), dt()
          }
        }), []);
        const {
          largePointer: tt
        } = (0, pt.o)(), jt = (0, xK.v)() && tt;
        return (0, Gt.useEffect)((() => {
          if (jt) return document.documentElement.classList.add(QW), () => {
            document.documentElement.classList.remove(QW)
          }
        }), [jt]), (0, Dt.createPortal)((0, Zt.jsxs)(Zt.Fragment, {
          children: [(0, Zt.jsx)(LK, {}), (0, Zt.jsx)(bW, {}), (0, Zt.jsx)(qW, {})]
        }), document.body)
      };
    var JW = bt(9949),
      VW = bt(9975),
      pW = bt(9962);
    bt(9980);
    const IW = (tt, jt) => {
        const [bt, dt] = (0, Gt.useState)(!1), [qt, Kt] = (0, Gt.useState)(null), Wt = (0, Gt.useRef)(null), Dt = (0, Gt.useCallback)((tt => {
          Wt.current = tt, Kt(tt)
        }), []), Qt = (0, Gt.useCallback)((() => {
          dt(!1), Dt(null)
        }), [Dt]), Jt = (0, Gt.useCallback)((() => {
          dt(!0)
        }), []), Vt = (0, Gt.useCallback)(((tt, jt) => {
          Dt((0, pW.E)(tt, jt, Wt.current))
        }), [Dt]);
        (0, Gt.useLayoutEffect)((() => (jt(bt), (0, hK.z)(tt, bt), Ct.k.kC(hK.r), () => {
          jt(!1), (0, hK.z)(tt, !1), Ct.k.kC(hK.r)
        })), [bt, tt, jt]), (0, iq.g)("appManagerUpdated|activeInputDevice", (tt => {
          "gamepad" !== tt && Qt()
        })), (0, iq.g)("appManagerUpdated|gameState", (tt => {
          "inGame" !== tt && Qt()
        }));
        const pt = () => {
          (0, Qb.u)() && Qt()
        };
        return (0, iq.g)("appManagerUpdated|openEverythingMenuName", pt), (0, iq.g)("appManagerUpdated|openInGameMenuName", pt), {
          open: bt,
          picked: qt,
          pickedRef: Wt,
          show: Jt,
          aim: Vt,
          close: Qt
        }
      },
      TW = tt => {
        let {
          className: jt,
          slotCount: bt,
          picked: dt,
          slotLabel: qt,
          renderSlot: Kt,
          centre: Wt
        } = tt;
        const Dt = Array.from({
          length: bt
        }, ((tt, jt) => jt));
        return (0, Zt.jsx)("div", {
          className: ht()("EmoteWheelOverlay PadRadialWheel", jt),
          children: (0, Zt.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * pW.n + "rem",
              height: 2 * pW.n + "rem"
            },
            children: [(0, Zt.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${pW.l} ${pW.l}`,
              children: [Dt.map((tt => (0, Zt.jsx)("path", {
                d: (0, pW.q)(tt, bt, pW.f, pW.h, pW.i),
                className: ht()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: tt === dt
                }),
                "aria-label": qt(tt)
              }, tt))), (0, Zt.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: pW.f,
                cy: pW.f,
                r: pW.i
              }), (0, Zt.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: pW.f,
                cy: pW.f,
                r: pW.h
              }), null !== dt && (0, Zt.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, pW.q)(dt, bt, pW.f, pW.h, pW.i)
              })]
            }), Dt.map((tt => {
              const jt = (0, pW.w)(tt, bt);
              return (0, Zt.jsx)("div", {
                className: ht()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: tt === dt
                }),
                style: {
                  left: `calc(50% + ${pW.b*Math.cos(jt)}rem)`,
                  top: `calc(50% + ${pW.b*Math.sin(jt)}rem)`
                },
                "aria-hidden": !0,
                children: Kt(tt)
              }, tt)
            })), (0, Zt.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Wt
            })]
          })
        })
      },
      nW = pK.i.length,
      oW = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = IW("chat", Hb.t), bt = (0, OK.t)();
        return (0, iq.g)(Hb.p, (() => {
          jt.open || (0, JW.i)() || (0, VW.q)() || "inGame" !== Qt.e.get("gameState") || (0, Qb.u)() || !(0, Sb.d)() || jt.show()
        })), (0, iq.g)(Hb.h, (tt => {
          jt.open && jt.aim(tt, nW)
        })), (0, iq.g)(Hb.n, (() => {
          var tt;
          if (!jt.open) return;
          const dt = jt.pickedRef.current;
          null !== dt ? pK.l.claim(performance.now()) && (jt.close(), null === (tt = (0, Sb.d)()) || void 0 === tt || tt.sendLine(bt[dt])) : jt.close()
        })), (0, iq.g)(Hb.l, jt.close), jt.open ? (0, Zt.jsx)(TW, {
          className: "QuickChatWheel",
          slotCount: nW,
          picked: jt.picked,
          slotLabel: tt => bt[tt],
          renderSlot: tt => bt[tt],
          centre: null !== jt.picked ? bt[jt.picked] : tt("controller:quickChatPick")
        }) : null
      },
      rW = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = IW("actionButton", VW.u), [bt, dt] = (0, Gt.useState)([]);
        if ((0, iq.g)(VW.j, (tt => {
            jt.open || (0, JW.i)() || (0, Hb.e)() || "inGame" !== Qt.e.get("gameState") || (0, Qb.u)() || (dt(tt), jt.show())
          })), (0, iq.g)(VW.d, (tt => {
            jt.open && jt.aim(tt, bt.length)
          })), (0, iq.g)(VW.h, (() => {
            if (!jt.open) return;
            const tt = jt.pickedRef.current;
            jt.close(), null !== tt && Ct.k.kC(VW.m, bt[tt])
          })), (0, iq.g)(VW.f, jt.close), !jt.open) return null;
        const Kt = null !== jt.picked ? bt[jt.picked] : null;
        return (0, Zt.jsx)(TW, {
          className: "ActionWheel",
          slotCount: bt.length,
          picked: jt.picked,
          slotLabel: jt => {
            const dt = bt[jt];
            return "reload" === dt.kind ? tt("controller:gameplayReload") : "customButton" === dt.kind ? dt.description || dt.icon : "touchButton" === dt.kind && "string" === typeof dt.label ? dt.label : ""
          },
          renderSlot: tt => (0, Zt.jsx)(Oq, {
            action: bt[tt]
          }),
          centre: Kt ? (0, Zt.jsx)(Oq, {
            action: Kt
          }) : tt("controller:actionWheelPick")
        })
      };
    var iW = bt(75);
    const RW = () => ((0, Gt.useEffect)((() => {
        var tt, jt;
        const bt = (0, rt.m)(document.getElementById("root")),
          dt = (0, It.d)(),
          qt = (() => {
            const tt = [Ct.k.subscribe(qq.c, (() => {
                aq("blockBreak")
              })), Ct.k.subscribe("damagedByOtherPlayer", (() => {
                aq("damage")
              })), Ct.k.subscribe("yourAttackHit", (tt => {
                let {
                  hitSelf: jt
                } = tt;
                jt || aq("hit")
              }))],
              jt = Wt.f.onActivePadChanged((tt => {
                tt && aq("connect")
              }));
            return () => {
              for (const jt of tt) Ct.k.unsubscribe(jt);
              jt()
            }
          })(),
          Kt = (() => {
            const tt = new Iq({
              getVisitId: pq.getVisitSessionId,
              peekVisitId: pq.peekVisitSessionId,
              readReportedVisitId: () => {
                const tt = Vq.j.getItem(Tq);
                return "string" === typeof tt ? tt : null
              },
              writeReportedVisitId: tt => {
                Vq.j.setItem(Tq, tt)
              },
              isPadActive: It.g,
              getPadFamily: () => {
                var tt, jt;
                return null !== (tt = null === (jt = Wt.f.getActivePad()) || void 0 === jt ? void 0 : jt.family) && void 0 !== tt ? tt : null
              },
              canReport: Cq.isBloxdGa4Ready,
              getInputType: Jq.b,
              KJ: Cq.logControllerUsedToGtag
            });
            let jt = 0,
              bt = null;
            const dt = qt => {
                null === bt && ("notReady" !== tt.check(qt) || null !== bt || jt >= 20 || (jt++, bt = setTimeout((() => {
                  bt = null, dt(!1)
                }), 3e3)))
              },
              qt = Ct.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                dt(!0)
              })),
              Kt = (0, pq.onVisitStarted)((() => {
                jt = 0, dt(!0)
              }));
            return () => {
              Ct.k.unsubscribe(qt), Kt(), null !== bt && clearTimeout(bt)
            }
          })(),
          Dt = Wt.f.onFrame(((tt, jt, bt) => {
            const dt = (0, It.k)(tt, bt);
            Vt.d.dispatch(tt, jt, dt)
          }));
        let Jt = null !== (tt = null === (jt = Wt.f.getActivePad()) || void 0 === jt ? void 0 : jt.family) && void 0 !== tt ? tt : null;
        const Tt = Wt.f.onActivePadChanged((tt => {
            var jt, bt;
            (Vt.d.reset(), (0, It.r)(), Ct.k.kC(Wt.e, tt), (null !== (jt = null === tt || void 0 === tt ? void 0 : tt.family) && void 0 !== jt ? jt : null) !== Jt) && (Jt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.family) && void 0 !== bt ? bt : null, Ct.k.kC(pt.e, (0, pt.g)()));
            !tt && (0, It.g)() && (0, It.s)(Qt.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          nt = () => {
            "visible" !== document.visibilityState && Vt.d.clear()
          },
          ot = () => {
            Vt.d.clear()
          };
        document.addEventListener("visibilitychange", nt), window.addEventListener("blur", ot), Wt.f.start(), (0, Qq.i)();
        const it = null;
        return () => {
          bt(), dt(), qt(), Kt(), Dt(), Tt(), document.removeEventListener("visibilitychange", nt), window.removeEventListener("blur", ot), Wt.f.stop(), null === it || void 0 === it || it()
        }
      }), []), (0, Zt.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Zt.jsx)(eq, {}), (0, Zt.jsx)(Xq, {}), (0, Zt.jsx)(Eq, {}), (0, Zt.jsx)(UK, {}), (0, Zt.jsx)(CW, {}), (0, Zt.jsx)(oW, {}), (0, Zt.jsx)(rW, {})]
      })),
      zW = () => iW.featureFlags.useControllerSupport ? (0, Zt.jsx)(RW, {}) : null;
    var lW = bt(9321),
      BW = bt(9989);
    const YW = new Set(Qq.g),
      NW = tt => `${BW.l}${(0,pt.i)()}/${tt}`,
      vW = tt => {
        if (!(0, BW.j)(tt)) return null;
        const [jt, bt] = tt.slice(BW.l.length).split("/");
        return (0, lW.g)(jt) && YW.has(bt) ? (0, Qq.d)(jt, bt) : null
      };
    var OW = bt(9993);
    const SW = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = (0, It.t)(), {
          gameState: bt,
          isUiHidden: dt
        } = (0, Qt.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Kt,
          sneakMode: Wt
        } = (0, pt.o)(), [Dt, Ct] = (0, Gt.useState)(OW.b);
        return (0, iq.g)(mq.o, Ct), jt && !dt && "inGame" === bt && Dt ? (0, Zt.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Kt && (0, Zt.jsx)(Nq, {
            glyph: (0, Jt.e)("toggle" === Wt ? "sneak" : "sneakToggle")
          }), (0, Zt.jsx)("span", {
            children: tt("controller:gameplaySneaking")
          })]
        }) : null
      },
      MW = 12,
      HW = tt => {
        let {
          trigger: jt,
          className: bt,
          children: dt
        } = tt;
        const qt = (0, Gt.useRef)(null);
        return (0, Gt.useEffect)((() => {
          let tt = 0;
          const bt = St(jt, "y"),
            dt = () => {
              tt = requestAnimationFrame(dt);
              const Kt = qt.current;
              if (!Kt || null === jt || void 0 === jt || !jt.isConnected) return;
              const {
                left: Wt,
                top: Dt
              } = function(tt, jt, bt) {
                let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Kt = tt.left + tt.width / 2,
                  Wt = Math.max(MW, bt.width - MW - jt.width),
                  Dt = Math.min(Math.max(Kt - jt.width / 2, MW), Wt),
                  Qt = bt.height - dt;
                let Ct = 0,
                  Jt = Qt;
                if (qt) {
                  const tt = Math.max(0, qt.top),
                    dt = Math.min(Qt, qt.bottom);
                  dt - tt >= Math.max(bt.height / 2, jt.height + 24) && (Ct = tt, Jt = dt)
                }
                const Vt = tt.top + tt.height / 2 < (Ct + Jt) / 2 ? Jt - MW - jt.height : Ct + MW;
                return {
                  left: Dt,
                  top: Math.max(MW, Vt)
                }
              }(jt.getBoundingClientRect(), {
                width: Kt.offsetWidth,
                height: Kt.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(gK)) || 0, null !== bt && void 0 !== bt && bt.isConnected ? bt.getBoundingClientRect() : null);
              Kt.style.transform = `translate3d(${Math.round(Wt)}px, ${Math.round(Dt)}px, 0)`, Kt.style.visibility = "visible"
            };
          return dt(), () => {
            cancelAnimationFrame(tt)
          }
        }), [jt]), (0, Zt.jsx)("div", {
          ref: qt,
          className: bt,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: dt
        })
      };
    var cW = bt(1434),
      sW = bt(9998),
      mW = bt(1545),
      eW = bt(10002),
      UW = bt(10004);
    const GW = {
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
      xW = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = (0, It.t)(), bt = (0, sW.b)(), dt = (0, Pq.h)("_tasks"), Kt = (0, Pq.h)("_availableLeaderboards");
        if (!jt) return null;
        const Wt = (tt => {
          let {
            hasShop: jt,
            hasTasksOrLeaderboards: bt,
            canInvite: dt
          } = tt;
          const qt = [];
          return jt && qt.push("shop"), bt && qt.push("tasks"), dt && qt.push("invite"), qt.push("leave"), qt
        })({
          hasShop: bt,
          hasTasksOrLeaderboards: !(!dt && !Kt),
          canInvite: !!iW.featureFlags.canUseInviteLinks
        });
        return (0, Zt.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Wt.map((jt => {
            const {
              icon: bt,
              labelKey: dt
            } = GW[jt], qt = "leave" === jt ? mW.H : mW.f;
            return (0, Zt.jsx)(qt, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (tt => {
                  switch (tt) {
                    case "shop":
                      return Ct.k.kC(UW.j), void Qt.e.set({
                        openEverythingMenuName: ab.t.SHOP
                      });
                    case "tasks":
                      return void Ct.k.kC("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void Ct.k.kC("toggleMenu", "inviteLink");
                    case "leave":
                      (0, eW.c)()
                  }
                })(jt)
              },
              children: (0, Zt.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Zt.jsx)(cW.d, {
                  name: bt
                }), (0, Zt.jsx)("span", {
                  children: tt(dt)
                })]
              })
            }, jt)
          }))
        })
      };
    var hW = bt(2116);
    const ZW = Tt.p,
      PW = ["forward", "backward", "left", "right", "sprint"],
      uW = tt => tt.ctrlKey || tt.altKey || "Alt" === tt.key || "ArrowUp" === tt.key || "ArrowDown" === tt.key || "Tab" === tt.code || "/" === tt.key || "Slash" === tt.code;
    class gW {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Tt.O).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(tt) {
        this.armed = tt
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || jt ? !tt.repeat && this.swallowedKeys.delete(tt.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(tt.code),
          continues: !1
        } : "Escape" === tt.key || tt.repeat && !this.swallowedKeys.has(tt.code) ? {
          swallow: !1,
          continues: !1
        } : bt ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(tt.code), {
          swallow: !0,
          continues: (0, It.f)(tt)
        })
      }
      onKeyUp(tt) {
        return this.swallowedKeys.delete(tt.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const qt = (0, Tt.i)(tt.values, this.previousHeld),
          Kt = null === bt ? -1 : (0, Tt.g)(bt),
          Wt = Kt >= 0 && qt[Kt] && !this.previousHeld[Kt],
          Dt = qt.some(((tt, jt) => tt && !this.previousHeld[jt] && jt !== Kt)),
          Qt = Math.hypot(tt.leftStick.x, tt.leftStick.y) >= ZW,
          Ct = Math.hypot(tt.rightStick.x, tt.rightStick.y) >= ZW,
          Jt = Qt && !this.leftStickWasPressed || Ct && !this.rightStickWasPressed;
        this.previousHeld = qt, this.leftStickWasPressed = Qt, this.rightStickWasPressed = Ct;
        let Vt = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Vt = !0);
        const pt = !jt && Wt && !dt,
          It = !pt && this.armed && !jt && (Dt || Jt);
        return (pt || It) && (this.consumeNextFrame = !0, this.consumeAfterContinue = It, Vt = !0), {
          continues: It,
          back: pt,
          consumeHeld: Vt
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const XW = new Set([...hW.o, ...hW.G]),
      EW = tt => ((tt, jt, bt) => {
        const dt = Object.keys(jt).filter((dt => !bt.has(dt) && jt[dt].includes(tt)));
        return dt.length > 0 && dt.every((tt => PW.includes(tt)))
      })(tt, hW.y, XW),
      FW = (tt, jt, bt) => {
        const dt = new gW,
          qt = tt => {
            if (!tt.isTrusted) return;
            const {
              swallow: bt,
              continues: qt
            } = dt.onKeyDown(tt, !(0, It.y)(tt) || (0, dq.j)() || (0, Qb.u)(), EW(tt.code));
            bt && (tt.stopImmediatePropagation(), uW(tt) && tt.preventDefault()), qt && ((0, It.s)("keyboardMouse"), jt())
          },
          Kt = tt => {
            tt.isTrusted && dt.onKeyUp(tt) && (tt.stopImmediatePropagation(), uW(tt) && tt.preventDefault())
          },
          Dt = () => {
            dt.forgetKeys()
          };
        window.addEventListener("keydown", qt, !0), window.addEventListener("keyup", Kt, !0), window.addEventListener("blur", Dt);
        const Qt = Wt.f.onFrame((tt => {
            const qt = Vt.d.getActiveConsumerName(),
              Kt = bt(),
              Wt = Kt ? (0, Jt.e)("menuBack") : null,
              Dt = null !== qt && "gameplay" !== qt,
              {
                continues: Qt,
                back: Ct,
                consumeHeld: Tt
              } = dt.onPadFrame(tt, Dt, Wt, (0, It.i)(tt));
            if (Tt) {
              const tt = (0, pt.g)().swapSticks ? "right" : "left";
              Vt.d.consumeAllHeld(dt.consumeLeavesMoveStick() ? tt : null)
            }
            Ct ? null === Kt || void 0 === Kt || Kt() : Qt && jt()
          })),
          Ct = (0, dq.m)(`pressToContinue:${tt}`, (() => dt.blocksGameplay()));
        return {
          setArmed: tt => {
            dt.setArmed(tt)
          },
          dispose: () => {
            window.removeEventListener("keydown", qt, !0), window.removeEventListener("keyup", Kt, !0), window.removeEventListener("blur", Dt), Qt(), Ct()
          }
        }
      };
    var yW = bt(5922),
      LW = bt(4680),
      kW = bt(4357),
      fW = bt(9325);
    const wW = tt => {
        let {
          text: jt
        } = tt;
        return (0, Zt.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: jt
        })
      },
      AW = tt => {
        let {
          label: jt,
          hint: bt,
          options: dt,
          value: Kt,
          onChange: Wt
        } = tt;
        const {
          t: Dt
        } = (0, qt.J)();
        return (0, Zt.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Zt.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Zt.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Zt.jsx)("div", {
                className: "SliderText",
                children: jt
              }), bt && (0, Zt.jsx)("div", {
                className: "ControllerSettingsHint",
                children: bt
              })]
            }), (0, Zt.jsx)(kW.e, {
              options: dt.map((tt => ({
                label: "label" in tt ? tt.label : Dt(tt.labelKey),
                value: tt.value
              }))),
              value: Kt,
              onChange: tt => {
                Wt(tt.value)
              }
            })]
          })
        })
      },
      tD = tt => {
        let {
          settingKey: jt,
          label: bt,
          range: dt,
          format: qt
        } = tt;
        const Kt = (0, pt.o)();
        return (0, Zt.jsx)(yW.j, {
          name: bt,
          min: dt.min,
          max: dt.max,
          step: dt.step,
          padStep: dt.step,
          initValue: Kt[jt],
          format: qt,
          onChange: tt => {
            (0, pt.k)({
              [jt]: (0, fW.r)(tt, dt)
            })
          }
        })
      };
    var jD = bt(10008),
      bD = bt(10017);
    const dD = tt => tt instanceof DOMException && ("SecurityError" === tt.name || "NotAllowedError" === tt.name),
      qD = tt => {
        const [jt] = [...tt.controllers].sort(((tt, jt) => bD.r[tt] - bD.r[jt]));
        return bD.n[jt]
      },
      KD = tt => {
        (0, jD.d)().allowPhoneMotion().catch((jt => {
          tt && dD(jt) ? tt() : console.warn("Could not enable the motion sensor", jt)
        }))
      },
      WD = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      DD = tt => {
        let {
          status: jt
        } = tt;
        const {
          t: bt
        } = (0, qt.J)(), [dt, Kt] = (0, Gt.useState)(null), Wt = `${jt.controllers.join(",")}|${jt.phoneMotion}`;
        (0, Gt.useEffect)((() => {
          Kt(null)
        }), [Wt]);
        const Dt = () => {
          (0, jD.d)().connectController().then((tt => {
            Kt(tt > 0 ? "openFailed" : null)
          })).catch((tt => {
            dD(tt) ? Kt("needsClick") : console.warn("Could not connect motion controller", tt)
          }))
        };
        if (jt.hidSupported) {
          let tt = bt("controller:settingsGyroConnectHint");
          return "needsClick" === dt ? tt = bt("controller:settingsGyroConnectNeedsClick") : "openFailed" === dt ? tt = bt("controller:settingsGyroOpenFailed") : jt.controllers.length > 0 && (tt = bt("controller:settingsGyroConnected", {
            name: qD(jt)
          })), (0, Zt.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Zt.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Zt.jsx)("div", {
                className: "ControllerSettingsHint",
                children: tt
              }), (0, Zt.jsx)(mW.f, {
                onClick: Dt,
                children: bt("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === jt.phoneMotion) return (0, Zt.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Zt.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === dt && (0, Zt.jsx)("div", {
              className: "ControllerSettingsHint",
              children: bt("controller:settingsGyroAllowNeedsTap")
            }), (0, Zt.jsx)(mW.f, {
              onClick: () => {
                KD((() => {
                  Kt("needsTap")
                }))
              },
              children: bt("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Qt = WD[jt.phoneMotion];
        return Qt ? (0, Zt.jsx)("div", {
          className: "ControllerSettingsHint",
          children: bt(Qt)
        }) : null
      },
      aD = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = (0, pt.o)(), bt = (0, jD.f)(), dt = (0, It.x)(), Kt = !bt.hidSupported && bt.phoneSupported && !bt.padConnected, Wt = (bt.hidSupported || bt.phoneSupported) && !Kt, Dt = (0, Jt.e)("pause");
        return (0, Zt.jsxs)(Zt.Fragment, {
          children: [(0, Zt.jsx)(wW, {
            text: tt("controller:settingsGyro")
          }), Kt && (0, Zt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsGyroPhoneNeedsController")
          }), !Wt && !Kt && (0, Zt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt(bt.hidBlocked || bt.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Wt && (0, Zt.jsx)(yW.e, {
            label: tt(bt.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: jt.gyroAiming,
            onClick: tt => {
              var jt, bt;
              (0, pt.k)({
                gyroAiming: tt
              });
              const dt = null === (jt = null === (bt = navigator.userActivation) || void 0 === bt ? void 0 : bt.isActive) || void 0 === jt || jt;
              if (!tt || !dt) return;
              const qt = (0, jD.d)(),
                Kt = qt.getStatus();
              Kt.hidSupported ? qt.connectControllerIfNoneGranted().catch((tt => {
                console.warn("Motion controller picker unavailable", tt)
              })) : "needsPermission" === Kt.phoneMotion && KD()
            },
            circleInfoText: tt(bt.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Wt && bt.hidSupported && (0, Zt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsGyroSteamHint")
          }), Wt && jt.gyroAiming && (0, Zt.jsxs)(Zt.Fragment, {
            children: [(0, Zt.jsx)(DD, {
              status: bt
            }), (0, Zt.jsx)(tD, {
              settingKey: "gyroSensitivity",
              label: tt("controller:settingsGyroSensitivity"),
              range: fW.Q,
              format: fW.H
            }), (0, Zt.jsx)(AW, {
              label: tt("controller:settingsGyroActivation"),
              hint: "aiming" === jt.gyroActivation && (0, Zt.jsx)(LW.d, {
                text: tt("controller:settingsGyroAimingHint", {
                  button: LW.f
                }),
                glyph: (0, Jt.e)("use")
              }),
              options: fW.M,
              value: jt.gyroActivation,
              onChange: tt => {
                (0, pt.k)({
                  gyroActivation: tt
                })
              }
            }), "button" === jt.gyroActivation && (0, Zt.jsx)(AW, {
              label: tt("controller:settingsGyroButton"),
              hint: tt("controller:settingsGyroButtonHint"),
              options: fW.l.filter((tt => tt !== Dt || tt === jt.gyroButton)).map((tt => ({
                label: Yq(dt, tt),
                value: tt
              }))),
              value: jt.gyroButton,
              onChange: tt => {
                (0, pt.k)({
                  gyroButton: tt
                })
              }
            })]
          })]
        })
      };
    var QD = bt(2001);
    const CD = () => {
      const {
        t: tt
      } = (0, qt.J)(), jt = (0, pt.o)(), bt = (0, It.x)();
      return (0, Zt.jsxs)(Zt.Fragment, {
        children: [(0, Zt.jsx)(wW, {
          text: tt("controller:settingsAccessibility")
        }), (0, Zt.jsx)(yW.e, {
          label: tt("controller:settingsSwapConfirmBack"),
          checked: (0, Jt.A)(jt.swapConfirmBack, bt),
          onClick: tt => {
            (0, pt.k)({
              swapConfirmBack: tt === (0, Jt.A)(null, bt) ? null : tt
            }), QD.l.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: tt("controller:settingsSwapConfirmBackInfo")
        }), (0, Zt.jsx)(AW, {
          label: tt("controller:settingsButtonRepeat"),
          hint: tt("controller:settingsButtonRepeatHint"),
          options: fW.h,
          value: jt.buttonRepeat,
          onChange: tt => {
            (0, pt.k)({
              buttonRepeat: tt
            })
          }
        }), (0, Zt.jsx)(AW, {
          label: tt("controller:settingsTapHoldTime"),
          hint: tt("controller:settingsTapHoldTimeHint"),
          options: fW.vb,
          value: jt.tapHoldTime,
          onChange: tt => {
            (0, pt.k)({
              tapHoldTime: tt
            })
          }
        }), (0, Zt.jsx)(AW, {
          label: tt("controller:settingsEmoteButton"),
          hint: tt("wheel" === jt.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: fW.C,
          value: jt.emoteButton,
          onChange: tt => {
            (0, pt.k)({
              emoteButton: tt
            })
          }
        }), (0, Zt.jsx)(AW, {
          label: tt("controller:settingsAttackMode"),
          hint: tt("toggle" === jt.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: fW.g,
          value: jt.attackMode,
          onChange: tt => {
            (0, pt.k)({
              attackMode: tt
            })
          }
        }), (0, Zt.jsx)(yW.e, {
          label: tt("controller:settingsLargePointer"),
          checked: jt.largePointer,
          onClick: tt => {
            (0, pt.k)({
              largePointer: tt
            })
          },
          circleInfoText: tt("controller:settingsLargePointerInfo")
        })]
      })
    };
    var JD = bt(10019);
    const VD = new class {
        constructor(tt) {
          this.router = tt, this.current = null
        }
        claim(tt, jt) {
          const bt = this.current;
          bt && (this.current = null, bt.release(), bt.onTakenOver());
          const dt = this.router.register({
              ...tt,
              name: "capture"
            }),
            qt = {
              release: dt,
              onTakenOver: jt
            };
          return this.current = qt, () => {
            this.current === qt && (this.current = null), dt()
          }
        }
      }(Vt.d),
      pD = tt => {
        (0, Gt.useEffect)((() => {
          if (!tt) return;
          const jt = tt();
          let bt = !1;
          const dt = () => {
              bt || (bt = !0, jt.onEnd())
            },
            qt = VD.claim({
              isActive: () => !bt,
              onFrame: tt => {
                jt.onFrame(tt, dt)
              }
            }, dt),
            Kt = void 0 === jt.timeoutMs ? void 0 : window.setTimeout(dt, jt.timeoutMs),
            Wt = tt => {
              "Escape" === tt.key && (tt.preventDefault(), tt.stopPropagation(), dt())
            };
          return window.addEventListener("keydown", Wt, !0), () => {
            bt = !0, qt(), window.clearTimeout(Kt), window.removeEventListener("keydown", Wt, !0)
          }
        }), [tt])
      },
      ID = tt => {
        let {
          row: jt,
          capturing: bt,
          onCapture: dt,
          holdFillRef: Kt,
          onRebind: Wt,
          swapped: Dt
        } = tt;
        const {
          t: Qt
        } = (0, qt.J)();
        if ("fixed" === jt.kind) return (0, Zt.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Zt.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Zt.jsx)("div", {
              className: "ControlName",
              children: Qt(jt.labelKey)
            }), (0, Zt.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Zt.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Zt.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Zt.jsx)(Nq, {
                    glyph: "move" === jt.stick ? (0, Jt.p)() : (0, Jt.m)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Ct
        } = jt, Vt = (0, Jt.e)(Ct), pt = (0, Jt.h)(Ct), It = Vt !== pt && (0, Jt.b)(Ct, pt);
        return (0, Zt.jsxs)("div", {
          className: ht()("ControlRow PadControlRow", {
            Capturing: bt
          }),
          children: [(0, Zt.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Zt.jsx)("div", {
              className: "ControlName",
              children: Qt(fW.e[Ct])
            }), (0, Zt.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!bt && (0, Zt.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Zt.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    dt(Ct)
                  },
                  children: (0, Zt.jsx)(Nq, {
                    glyph: Vt
                  })
                }), It && (0, Zt.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Qt("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Wt(Ct, pt)
                  },
                  children: (0, Zt.jsx)(cW.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), bt && (0, Zt.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Zt.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Zt.jsx)("span", {
                    children: Qt("controller:settingsCapturePrompt")
                  }), (0, Zt.jsx)("div", {
                    ref: Kt,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Zt.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    dt(null)
                  },
                  children: "\xd7"
                })]
              }), bt && (0, Zt.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Zt.jsx)(LW.d, {
                  text: Qt((0, Jt.b)(Ct, (0, Jt.e)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: LW.f
                  }),
                  glyph: (0, Jt.e)("menuBack")
                })
              })]
            })]
          }), Dt.map((tt => (0, Zt.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Zt.jsx)(LW.d, {
              text: Qt("controller:settingsSwapNotice", {
                action: Qt(fW.e[tt]),
                button: LW.f
              }),
              glyph: (0, Jt.e)(tt)
            })
          }, tt))), bt && (0, Zt.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${fW.p}ms`
            }
          })]
        })
      },
      TD = [],
      nD = tt => {
        let {
          layoutSetting: jt
        } = tt;
        const {
          t: bt
        } = (0, qt.J)(), dt = (0, pt.o)();
        (0, It.x)();
        const Kt = (0, Gt.useRef)(null),
          [Wt, Dt] = (0, Gt.useState)(null),
          Qt = (0, Gt.useCallback)(((tt, jt) => {
            const bt = (0, pt.g)().bindings;
            (0, Jt.w)(tt, jt);
            const dt = (0, Jt.q)(bt, tt);
            Dt(dt.length > 0 ? {
              action: tt,
              swapped: dt
            } : null)
          }), []),
          [Ct, nt] = ((tt, jt) => {
            const [bt, dt] = (0, Gt.useState)(null), qt = (0, Gt.useMemo)((() => bt ? () => {
              const qt = (0, Jt.e)("menuBack"),
                Kt = new fW.b(qt, (0, Jt.e)("menuConfirm"), (tt => (0, Jt.b)(bt, tt)));
              return {
                onFrame: (dt, Wt) => {
                  var Dt;
                  const Qt = dt.frame.timestampMs,
                    Ct = Kt.update({
                      ...dt,
                      isDown: tt => (0, Tt.z)(dt.frame.values, tt)
                    }, Qt);
                  null === (Dt = tt.current) || void 0 === Dt || Dt.style.setProperty("width", 100 * Kt.getBindHoldProgress(Qt) + "%"), Ct && ("bind" === Ct.kind ? (Vt.d.consumeButton(Ct.button), jt(bt, Ct.button)) : Vt.d.consumeButton(qt), Wt())
                },
                onEnd: () => {
                  dt(null)
                },
                timeoutMs: fW.p
              }
            } : null), [bt, tt, jt]);
            return pD(qt), [bt, dt]
          })(Kt, Qt),
          ot = tt => {
            tt && Dt(null), nt(tt)
          };
        (0, Gt.useEffect)((() => {
          if (!Wt) return;
          const tt = window.setTimeout((() => {
            Dt(null)
          }), fW.rb);
          return () => {
            window.clearTimeout(tt)
          }
        }), [Wt]);
        const rt = !dt.swapSticks && 0 === Object.keys(dt.bindings).length;
        return (0, Zt.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Zt.jsx)("div", {
            className: "SliderText",
            children: bt("controller:settingsRemap")
          }), (0, Zt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: bt("controller:settingsRemapHint")
          }), (0, Zt.jsx)(mW.H, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: rt,
            onClick: () => {
              ot(null), Dt(null), (0, Jt.x)()
            },
            children: bt("controller:settingsResetAll")
          }), jt, fW.gb.map(((tt, jt) => (0, Zt.jsx)(JD.e, {
            title: bt(tt.titleKey),
            defaultOpen: 0 === jt,
            children: tt.rows.map((tt => (0, Zt.jsx)(ID, {
              row: tt,
              capturing: "action" === tt.kind && tt.action === Ct,
              onCapture: ot,
              holdFillRef: Kt,
              onRebind: Qt,
              swapped: "action" === tt.kind && (null === Wt || void 0 === Wt ? void 0 : Wt.action) === tt.action ? Wt.swapped : TD
            }, "action" === tt.kind ? tt.action : tt.labelKey)))
          }, tt.titleKey)))]
        })
      },
      oD = tt => {
        let {
          deadzone: jt,
          dotRef: bt,
          labelKey: dt
        } = tt;
        const {
          t: Kt
        } = (0, qt.J)();
        return (0, Zt.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Zt.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Zt.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * jt + "%",
                height: 100 * jt + "%"
              }
            }), (0, Zt.jsx)("div", {
              ref: bt,
              className: "ControllerTesterDot"
            })]
          }), (0, Zt.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Kt(dt)
          })]
        })
      },
      rD = (tt, jt, bt, dt) => {
        var qt;
        tt && (tt.style.left = 50 + 50 * Math.max(-1, Math.min(1, jt.x)) + "%", tt.style.top = 50 + 50 * Math.max(-1, Math.min(1, jt.y)) + "%", null === (qt = tt.parentElement) || void 0 === qt || qt.classList.toggle("Active", dt || Math.hypot(jt.x, jt.y) > bt))
      },
      iD = tt => {
        const jt = {
            deadzone: tt.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          bt = {
            deadzone: tt.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return tt.swapSticks ? {
          left: bt,
          right: jt
        } : {
          left: jt,
          right: bt
        }
      },
      RD = () => {
        const {
          t: tt
        } = (0, qt.J)(), jt = (() => {
          const [tt, jt] = (0, Gt.useState)((() => Wt.f.getActivePad()));
          return (0, iq.g)(Wt.e, (() => {
            jt(Wt.f.getActivePad())
          })), tt
        })(), bt = iD((0, pt.o)()), dt = (0, Gt.useRef)(null), Kt = (0, Gt.useRef)(null), Dt = (0, Gt.useRef)([]), Qt = (0, Gt.useRef)(null), Ct = (0, Gt.useRef)(null), [It, nt] = (tt => {
          const [jt, bt] = (0, Gt.useState)(!1), dt = (0, Gt.useMemo)((() => jt ? () => {
            const jt = (0, Jt.e)("menuBack"),
              dt = new fW.c;
            return {
              onFrame: (bt, qt) => {
                var Kt;
                const Wt = dt.update({
                  pressed: bt.wasPressed(jt),
                  ED: bt.isHeld(jt)
                }, bt.frame.timestampMs);
                null === (Kt = tt.current) || void 0 === Kt || Kt.style.setProperty("width", 100 * Wt + "%"), Wt >= 1 && (Vt.d.consumeButton(jt), qt())
              },
              onEnd: () => {
                bt(!1)
              }
            }
          } : null), [jt, tt]);
          return pD(dt), [jt, bt]
        })(Kt);
        (0, Gt.useEffect)((() => {
          const tt = tt => {
            for (const bt of Tt.R) {
              const jt = (0, Tt.g)(bt),
                dt = Dt.current[jt];
              if (!dt) continue;
              const qt = tt.values[jt];
              dt.classList.toggle("Pressed", qt >= Tt.p), (0, Tt.B)(jt) && dt.style.setProperty("--trigger-fill", `${Math.round(100*qt)}%`)
            }
            const jt = iD((0, pt.g)());
            rD(Qt.current, tt.leftStick, jt.left.deadzone, tt.values[(0, Tt.g)("LS")] >= Tt.p), rD(Ct.current, tt.rightStick, jt.right.deadzone, tt.values[(0, Tt.g)("RS")] >= Tt.p)
          };
          return jt || tt((0, Tt.m)()), Wt.f.onFrame(tt)
        }), [jt]), (0, Gt.useEffect)((() => {
          jt || nt(!1)
        }), [jt, nt]), (0, Gt.useEffect)((() => {
          var tt;
          It && (null === (tt = dt.current) || void 0 === tt || tt.scrollIntoView({
            block: "nearest"
          }))
        }), [It]);
        const ot = fW.bb.find((tt => tt.value === (null === jt || void 0 === jt ? void 0 : jt.family)));
        return (0, Zt.jsxs)("div", {
          ref: dt,
          className: ht()("SettingBox ControllerTester", {
            Testing: It
          }),
          children: [(0, Zt.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Zt.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [jt && (0, Zt.jsx)("div", {
                children: tt("controller:settingsTesterFamily", {
                  family: ot ? tt(ot.labelKey) : jt.family
                })
              }), jt && (0, Zt.jsx)("div", {
                className: "ControllerTesterPadId",
                children: jt.id
              }), !jt && (0, Zt.jsx)("div", {
                children: tt("controller:settingsTesterNoPad")
              })]
            }), (jt || It) && (0, Zt.jsx)(mW.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                nt(!It)
              },
              children: tt(It ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), jt && !It && (0, Zt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsTesterHint")
          }), It && (0, Zt.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Zt.jsx)(LW.d, {
              text: tt("controller:settingsTesterTesting", {
                button: LW.f
              }),
              glyph: (0, Jt.e)("menuBack")
            }), (0, Zt.jsx)("div", {
              ref: Kt,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Zt.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Zt.jsx)(oD, {
              deadzone: bt.left.deadzone,
              dotRef: Qt,
              labelKey: bt.left.labelKey
            }), (0, Zt.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Tt.R.map((tt => {
                const bt = (0, Tt.g)(tt);
                return (0, Zt.jsx)("div", {
                  ref: tt => {
                    Dt.current[bt] = tt
                  },
                  className: (0, Tt.B)(bt) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Zt.jsx)(Nq, {
                    glyph: tt,
                    family: null === jt || void 0 === jt ? void 0 : jt.family
                  })
                }, tt)
              }))
            }), (0, Zt.jsx)(oD, {
              deadzone: bt.right.deadzone,
              dotRef: Ct,
              labelKey: bt.right.labelKey
            })]
          })]
        })
      },
      zD = (0, Gt.memo)((function() {
        const {
          t: tt
        } = (0, qt.J)(), jt = (0, pt.o)(), [bt, dt] = (0, Gt.useState)(!1);
        return (0, Gt.useEffect)((() => {
          if (!bt) return;
          const tt = window.setTimeout((() => {
            dt(!1)
          }), fW.rb);
          return () => {
            window.clearTimeout(tt)
          }
        }), [bt]), (0, Zt.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Zt.jsx)(wW, {
            text: tt("controller:settingsLook")
          }), (0, Zt.jsx)(tD, {
            settingKey: "lookSensitivityX",
            label: tt("controller:settingsLookSensitivityX"),
            range: fW.jb,
            format: fW.I
          }), (0, Zt.jsx)(tD, {
            settingKey: "lookSensitivityY",
            label: tt("controller:settingsLookSensitivityY"),
            range: fW.jb,
            format: fW.I
          }), (0, Zt.jsx)(tD, {
            settingKey: "aimLookSensitivity",
            label: tt("controller:settingsAimLookSensitivity"),
            range: fW.f,
            format: fW.I
          }), (0, Zt.jsx)(AW, {
            label: tt("controller:settingsLookCurve"),
            hint: tt("controller:settingsLookCurveHint"),
            options: fW._,
            value: jt.lookCurve,
            onChange: tt => {
              (0, pt.k)({
                lookCurve: tt
              })
            }
          }), (0, Zt.jsx)(yW.e, {
            label: tt("controller:settingsInvertLookX"),
            checked: jt.invertLookX,
            onClick: tt => {
              (0, pt.k)({
                invertLookX: tt
              })
            }
          }), (0, Zt.jsx)(yW.e, {
            label: tt("controller:settingsInvertLookY"),
            checked: jt.invertLookY,
            onClick: tt => {
              (0, pt.k)({
                invertLookY: tt
              })
            }
          }), (0, Zt.jsx)(tD, {
            settingKey: "lookDeadzone",
            label: tt("controller:settingsLookDeadzone"),
            range: fW.y,
            format: fW.F
          }), (0, Zt.jsx)(aD, {}), (0, Zt.jsx)(wW, {
            text: tt("controller:settingsMovement")
          }), (0, Zt.jsx)(tD, {
            settingKey: "moveDeadzone",
            label: tt("controller:settingsMoveDeadzone"),
            range: fW.y,
            format: fW.F
          }), (0, Zt.jsx)(yW.e, {
            label: tt("controller:settingsAutoSprint"),
            checked: jt.autoSprint,
            onClick: tt => {
              (0, pt.k)({
                autoSprint: tt
              })
            },
            circleInfoText: tt("controller:settingsAutoSprintInfo")
          }), (0, Zt.jsx)(AW, {
            label: tt("controller:settingsSneak"),
            options: fW.nb,
            value: jt.sneakMode,
            onChange: tt => {
              (0, pt.k)({
                sneakMode: tt
              })
            }
          }), (0, Zt.jsx)(wW, {
            text: tt("controller:settingsButtons")
          }), (0, Zt.jsx)(AW, {
            label: tt("controller:settingsPromptFamily"),
            options: fW.bb,
            value: jt.promptFamily,
            onChange: tt => {
              (0, pt.k)({
                promptFamily: tt
              })
            }
          }), (0, Zt.jsx)(yW.e, {
            label: tt("controller:settingsHideButtonHints"),
            checked: jt.hideButtonHints,
            onClick: tt => {
              (0, pt.k)({
                hideButtonHints: tt
              })
            }
          }), (0, Zt.jsx)(yW.e, {
            label: tt("controller:settingsVibration"),
            checked: jt.vibration,
            onClick: tt => {
              (0, pt.k)({
                vibration: tt
              }), tt && aq("preview")
            }
          }), (0, Zt.jsx)(tD, {
            settingKey: "cursorSpeed",
            label: tt("controller:settingsCursorSpeed"),
            range: fW.u,
            format: fW.I
          }), (0, Zt.jsx)(yW.e, {
            label: tt("controller:settingsCursorMagnetism"),
            checked: jt.cursorMagnetism,
            onClick: tt => {
              (0, pt.k)({
                cursorMagnetism: tt
              })
            }
          }), (0, Zt.jsx)(yW.e, {
            label: tt("controller:settingsMenuBackToCategories"),
            checked: jt.menuBackToCategories,
            onClick: tt => {
              (0, pt.k)({
                menuBackToCategories: tt
              })
            }
          }), (0, Zt.jsx)(nD, {
            layoutSetting: (0, Zt.jsxs)(Zt.Fragment, {
              children: [Jt.c.map((bt => (0, Zt.jsx)(yW.e, {
                label: tt(fW.U[bt]),
                checked: (0, Jt.s)(bt, jt),
                onClick: tt => {
                  dt(!(0, Jt.C)(bt, tt))
                }
              }, bt))), bt && (0, Zt.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: tt("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Zt.jsx)(CD, {}), (0, Zt.jsx)(wW, {
            text: tt("controller:settingsAlternatives")
          }), (0, Zt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsAlternativesHint")
          }), (0, Zt.jsx)(AW, {
            label: tt("controller:settingsMenuNavigation"),
            hint: tt("controller:settingsMenuNavigationHint"),
            options: fW.$,
            value: jt.menuNavigation,
            onChange: tt => {
              (0, pt.k)({
                menuNavigation: tt
              })
            }
          }), (0, Zt.jsx)(AW, {
            label: tt("controller:settingsInventoryNavigation"),
            hint: tt("controller:settingsInventoryNavigationHint"),
            options: fW.T,
            value: jt.inventoryNavigation,
            onChange: tt => {
              (0, pt.k)({
                inventoryNavigation: tt
              })
            }
          }), (0, Zt.jsx)(AW, {
            label: tt("controller:settingsQuickChat"),
            hint: tt("controller:settingsQuickChatHint"),
            options: fW.cb,
            value: jt.quickChat,
            onChange: tt => {
              (0, pt.k)({
                quickChat: tt
              })
            }
          }), (0, Zt.jsx)(AW, {
            label: tt("controller:settingsLeaderboardButton"),
            hint: tt("controller:settingsLeaderboardButtonHint"),
            options: fW.X,
            value: jt.leaderboardButton,
            onChange: tt => {
              (0, pt.k)({
                leaderboardButton: tt
              })
            }
          }), (0, Zt.jsx)(wW, {
            text: tt("controller:settingsTester")
          }), (0, Zt.jsx)(RD, {})]
        })
      }));
    (0, qt.e)(dt);
    for (const vD of (0, Kt.s)()) vD.connected ? Wt.f.handleConnectionEvent(vD) : Wt.f.handleDisconnectionEvent(vD);
    const lD = () => null !== Wt.f.getActivePad(),
      BD = () => Kb.getState(),
      YD = () => Kb.isSteppingSlots(),
      ND = (tt, jt) => {
        const bt = bq.getFocused();
        bq.isActive() && bt && tt.contains(bt) && bq.setFocus(jt, {
          scroll: !1
        })
      }
  },
  9306: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt,
      f: () => Ct
    });
    var dt = bt(1525),
      qt = bt(1522);
    const Kt = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Wt = "28de",
      Dt = new Set(["1205"]),
      Qt = (tt, jt) => {
        const bt = (0, dt.d)(tt);
        if ((null === bt || void 0 === bt ? void 0 : bt.vendor) === Wt) return Dt.has(bt.product) ? "steamdeck" : "xbox";
        if (bt && Kt[bt.vendor]) return Kt[bt.vendor];
        if ((0, qt.d)(tt)) return "nintendo";
        const Qt = `${tt} ${null!==jt&&void 0!==jt?jt:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Qt) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Qt) ? "nintendo" : /steam deck/.test(Qt) ? "steamdeck" : "xbox"
      },
      Ct = tt => {
        var jt;
        return (null === (jt = (0, dt.d)(tt)) || void 0 === jt ? void 0 : jt.vendor) === Wt
      }
  },
  9342: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      h: () => Dt
    });
    var dt = bt(9304);
    const qt = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Kt = new Set(["capture", "gameplay"]),
      Wt = ["Up", "Down", "Left", "Right"],
      Dt = tt => Wt.includes(tt),
      Qt = .25;
    const Ct = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.ED = new Array(dt.O).fill(!1), this.previousHeld = new Array(dt.O).fill(!1), this.consumedButtons = new Array(dt.O).fill(!1), this.suppressedReleases = new Array(dt.O).fill(!1), this.wakeOwned = new Array(dt.O).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, dt.m)()
      }
      register(tt) {
        return this.consumers.has(tt.name) && console.warn(`Controller consumer "${tt.name}" registered twice; the newer one replaces it.`), this.consumers.set(tt.name, tt), () => {
          var jt;
          this.consumers.get(tt.name) === tt && (this.activeName === tt.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (jt = this.peek) || void 0 === jt ? void 0 : jt.over) === tt.name && (this.peek = null), this.consumers.delete(tt.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(tt) {
        return this.ED[(0, dt.g)(tt)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.ED = new Array(dt.O).fill(!1), this.previousHeld = new Array(dt.O).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, dt.m)()
      }
      dispatch(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = tt, this.previousHeld = this.ED, this.ED = (0, dt.i)(tt.values, this.previousHeld);
        for (let Kt = 0; Kt < dt.O; Kt++) this.suppressedReleases[Kt] = !this.ED[Kt] && this.consumedButtons[Kt], this.ED[Kt] || (this.consumedButtons[Kt] = !1), this.wakeOwned[Kt] && (this.ED[Kt] ? (this.consumedButtons[Kt] = !0, this.wakeOwned[Kt] = !1) : tt.values[Kt] < dt.K && (this.wakeOwned[Kt] = !1));
        Math.hypot(tt.leftStick.x, tt.leftStick.y) < Qt && (this.leftStickConsumed = !1), Math.hypot(tt.rightStick.x, tt.rightStick.y) < Qt && (this.rightStickConsumed = !1);
        const qt = this.pickActive();
        if ((null === qt || void 0 === qt ? void 0 : qt.name) !== this.activeName) {
          var Wt, Dt, Ct, Jt, Vt, pt;
          const tt = this.activeName,
            jt = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            bt = null !== (Wt = null === qt || void 0 === qt || null === (Dt = qt.peek) || void 0 === Dt ? void 0 : Dt.call(qt)) && void 0 !== Wt ? Wt : null,
            Kt = null === tt && !!bt && !(null === (Ct = this.consumers.get(bt.over)) || void 0 === Ct || !Ct.onPeekFrame),
            Qt = bt && (bt.over === tt || Kt) ? bt : null,
            It = null !== this.peek && this.peek.over === (null === qt || void 0 === qt ? void 0 : qt.name) ? this.peek : null;
          this.deactivateCurrent(null !== Qt, null !== It), this.activeName = null !== (Jt = null === qt || void 0 === qt ? void 0 : qt.name) && void 0 !== Jt ? Jt : null, null === tt || this.handOffPending || this.consumeAllHeld();
          const Tt = null === (Vt = null !== Qt && void 0 !== Qt ? Qt : It) || void 0 === Vt ? void 0 : Vt.stick;
          "left" === Tt && jt.left ? this.leftStickConsumed = !1 : "right" === Tt && jt.right && (this.rightStickConsumed = !1), this.peek = Qt, qt || null === tt ? qt && (null === (pt = this.idleResume) || void 0 === pt ? void 0 : pt.name) === qt.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: tt,
            left: jt.left && this.leftStickConsumed,
            right: jt.right && this.rightStickConsumed
          }, qt && (this.idleResume = null);
          for (let qt = 0; qt < dt.O; qt++) this.previousHeld[qt] && !this.ED[qt] && (this.suppressedReleases[qt] = !0)
        }
        var It, Tt;
        (this.handOffPending = !1, qt) && (bt && !Kt.has(qt.name) && this.consumeWakePress(qt), qt.onFrame(this.buildInput(tt, jt, bt)), this.peek && (null === (It = this.consumers.get(this.peek.over)) || void 0 === It || null === (Tt = It.onPeekFrame) || void 0 === Tt || Tt.call(It, this.buildInput(tt, jt, !1, this.peek.stick))))
      }
      consumeWakePress(tt) {
        for (let qt = 0; qt < dt.O; qt++) {
          var jt, bt;
          const Kt = dt.R[qt];
          (null !== (jt = null === (bt = tt.wakePressActs) || void 0 === bt ? void 0 : bt.call(tt, Kt)) && void 0 !== jt ? jt : Wt.includes(Kt)) || (this.ED[qt] ? this.consumedButtons[qt] = !0 : this.lastFrame.values[qt] >= dt.G && (this.wakeOwned[qt] = !0))
        }
      }
      pickActive() {
        for (const tt of qt) {
          const jt = this.consumers.get(tt);
          if (jt && jt.isActive()) return jt
        }
        return null
      }
      deactivateCurrent() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var bt, dt, qt, Kt;
        this.activeName && (null === (bt = this.consumers.get(this.activeName)) || void 0 === bt || null === (dt = bt.onDeactivate) || void 0 === dt || dt.call(bt, tt));
        this.peek && !jt && (null === (qt = this.consumers.get(this.peek.over)) || void 0 === qt || null === (Kt = qt.onDeactivate) || void 0 === Kt || Kt.call(qt, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let qt = 0; qt < dt.O; qt++) this.ED[qt] && (this.consumedButtons[qt] = !0);
        const {
          leftStick: jt,
          rightStick: bt
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== tt && (this.leftStickConsumed || Math.hypot(jt.x, jt.y) >= Qt), this.rightStickConsumed = "right" !== tt && (this.rightStickConsumed || Math.hypot(bt.x, bt.y) >= Qt)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(tt) {
        const jt = (0, dt.g)(tt);
        this.ED[jt] && (this.consumedButtons[jt] = !0)
      }
      buildInput(tt, jt, bt, qt) {
        const Kt = this.ED,
          Wt = this.previousHeld,
          Dt = qt ? new Array(dt.O).fill(!0) : [...this.consumedButtons],
          Qt = qt ? Dt : [...this.suppressedReleases],
          Ct = !this.leftStickConsumed && (!qt || "left" === qt),
          Jt = !this.rightStickConsumed && (!qt || "right" === qt);
        return {
          frame: tt,
          dtMs: jt,
          isHeld: tt => {
            const jt = (0, dt.g)(tt);
            return Kt[jt] && !Dt[jt]
          },
          wasPressed: tt => {
            const jt = (0, dt.g)(tt);
            return Kt[jt] && !Wt[jt] && !Dt[jt]
          },
          wasReleased: tt => {
            const jt = (0, dt.g)(tt);
            return !Kt[jt] && Wt[jt] && !Qt[jt]
          },
          value: jt => {
            const bt = (0, dt.g)(jt);
            return Dt[bt] ? 0 : tt.values[bt]
          },
          leftStick: Ct ? tt.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Jt ? tt.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: bt
        }
      }
    }
  },
  9314: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Vt.d,
      f: () => Vt.h,
      g: () => St,
      i: () => Mt,
      k: () => Ht,
      o: () => ct
    });
    var dt = bt(44),
      qt = bt(19),
      Kt = bt(1539),
      Wt = bt(27),
      Dt = bt(9321),
      Qt = bt(9304),
      Ct = bt(9312),
      Jt = bt(9300),
      Vt = bt(2141),
      pt = bt(9325);
    const It = {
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
      Tt = "controllerSettings",
      nt = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      ot = ["auto", ...Dt.c],
      rt = (tt, jt) => "string" === typeof jt && tt.includes(jt),
      it = tt => jt => "number" === typeof jt && Number.isFinite(jt) ? (0, pt.r)(jt, tt) : void 0,
      Rt = tt => "boolean" === typeof tt ? tt : void 0,
      zt = tt => jt => rt(tt, jt) ? jt : void 0,
      lt = {
        lookSensitivityX: it(pt.jb),
        lookSensitivityY: it(pt.jb),
        aimLookSensitivity: it(pt.f),
        invertLookX: Rt,
        invertLookY: Rt,
        lookCurve: zt(Qt.E),
        lookDeadzone: it(pt.y),
        moveDeadzone: it(pt.y),
        swapSticks: Rt,
        autoSprint: Rt,
        sneakMode: zt(["toggle", "hold"]),
        tapHoldTime: zt(["short", "medium", "long"]),
        attackMode: zt(["hold", "toggle"]),
        promptFamily: zt(ot),
        hideButtonHints: Rt,
        vibration: Rt,
        cursorSpeed: it(pt.u),
        cursorMagnetism: Rt,
        buttonRepeat: zt(Qt.h),
        largePointer: Rt,
        menuBackToCategories: Rt,
        swapConfirmBack: Rt,
        menuNavigation: zt(["hybrid", "focus", "cursor"]),
        inventoryNavigation: zt(["hybrid", "slot", "cursor"]),
        quickChat: zt(["wheel", "off"]),
        leaderboardButton: zt(["shop", "leaderboard"]),
        gyroAiming: Rt,
        gyroSensitivity: it(pt.Q),
        gyroActivation: zt(["always", "aiming", "button"]),
        gyroButton: zt(Qt.R),
        emoteButton: zt(["tapHold", "wheel"])
      },
      Bt = [{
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
      Yt = tt => {
        const jt = {};
        if ("object" !== typeof tt || null === tt) return jt;
        for (const [bt, dt] of Object.entries(tt)) Object.prototype.hasOwnProperty.call(Ct.j, bt) && rt(Qt.R, dt) && (jt[bt] = dt);
        return jt
      },
      Nt = tt => {
        const jt = {};
        for (const bt of Object.keys(It))("bindings" === bt ? Object.keys(tt.bindings).length > 0 : tt[bt] !== It[bt]) && (jt[bt] = tt[bt]);
        0 !== Object.keys(jt).length ? Wt.f.setItem(Tt, jt) : Wt.f.removeItem(Tt)
      };
    let vt = (() => {
        const tt = Wt.f.getItem(Tt),
          jt = (tt => {
            const jt = "object" === typeof tt && null !== tt ? tt : {},
              bt = {
                ...It,
                bindings: Yt(jt.bindings)
              };
            for (const qt of Object.keys(lt)) {
              const tt = lt[qt](jt[qt]);
              void 0 !== tt && (bt[qt] = tt)
            }
            const dt = Object.keys(jt).filter((tt => !!Object.prototype.hasOwnProperty.call(It, tt) && ("bindings" === tt ? "object" !== typeof jt.bindings || null === jt.bindings || Object.keys(jt.bindings).length !== Object.keys(bt.bindings).length : bt[tt] !== jt[tt])));
            return dt.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${dt.join(", ")}`), bt
          })(tt);
        return null !== tt && void 0 !== tt && Nt(jt), jt
      })(),
      Ot = {
        ...vt,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const tt = {},
            jt = new URLSearchParams(window.location.search);
          for (const {
              param: bt,
              key: dt
            }
            of Bt) {
            const qt = lt[dt](jt.get(bt));
            void 0 !== qt && (tt[dt] = qt)
          }
          return tt
        })()
      };
    const St = () => Ot,
      Mt = () => {
        var tt, jt;
        const bt = St().promptFamily;
        return "auto" !== bt ? bt : null !== (tt = null === (jt = Jt.f.getActivePad()) || void 0 === jt ? void 0 : jt.family) && void 0 !== tt ? tt : "xbox"
      },
      Ht = tt => {
        const jt = Ot;
        vt = {
          ...vt,
          ...tt
        }, Nt(vt), Ot = {
          ...Ot,
          ...tt
        }, (tt => {
          qt.k.kC(Vt.h, Ot), nt.some((jt => tt[jt] !== Ot[jt])) && qt.k.kC(Vt.d, Ot)
        })(jt)
      },
      ct = () => {
        const [tt, jt] = (0, dt.useState)(Ot);
        return (0, Kt.g)(Vt.h, jt), tt
      }
  },
  9797: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    const dt = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      qt = tt => dt.has(tt)
  },
  9300: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => nt.b,
      f: () => Rt
    });
    var dt = bt(9304),
      qt = bt(9306);
    const Kt = .1,
      Wt = .3;
    class Dt {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(tt, jt) {
        const bt = null === this.lastMs ? 0 : Math.min(Math.max(0, jt - this.lastMs), 100);
        this.lastMs = jt;
        const dt = Math.hypot(tt.x, tt.y);
        if (dt >= Wt) return this.anchor = null, void(this.returning = !0);
        dt >= Kt || (this.returning = !1);
        const qt = this.anchor;
        if (!qt || Math.hypot(tt.x - qt.x, tt.y - qt.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: tt.x,
          y: tt.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += bt, this.steadyMs < 1e3) return;
        const Dt = Math.max(dt, Math.hypot(qt.x, qt.y));
        Dt < Kt ? this.deadzone = 0 : this.returning && (this.deadzone = Dt + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(tt) {
        return Math.hypot(tt.x, tt.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : tt
      }
    }
    const Qt = (tt, jt) => {
        var bt, dt;
        return null !== (bt = tt && (null === (dt = Object.getOwnPropertyDescriptor(tt, jt)) || void 0 === dt ? void 0 : dt.get)) && void 0 !== bt ? bt : null
      },
      Ct = tt => {
        const jt = tt.vendorName;
        return "string" === typeof jt ? jt : void 0
      },
      Jt = ((tt, jt) => {
        const bt = Qt(tt, "index"),
          dt = Qt(tt, "id"),
          qt = Qt(tt, "connected"),
          Kt = Qt(tt, "mapping"),
          Wt = Qt(tt, "buttons"),
          Dt = Qt(tt, "axes"),
          Jt = Qt(jt, "pressed"),
          Vt = Qt(jt, "value");
        return bt && dt && qt && Kt && Wt && Dt && Jt && Vt ? tt => {
          const jt = Wt.call(tt),
            Qt = Dt.call(tt),
            pt = {
              index: Number(bt.call(tt)),
              id: String(dt.call(tt)),
              connected: !0 === qt.call(tt),
              mapping: String(Kt.call(tt)),
              buttons: [],
              axes: [],
              vendorName: Ct(tt)
            };
          for (let bt = 0; bt < jt.length; bt++) pt.buttons.push({
            pressed: !0 === Jt.call(jt[bt]),
            value: Number(Vt.call(jt[bt]))
          });
          for (let bt = 0; bt < Qt.length; bt++) pt.axes.push(Number(Qt[bt]));
          return pt
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Vt = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var pt = bt(1520),
      It = bt(1522);
    const Tt = tt => ({
      pressed: tt,
      value: tt ? 1 : 0
    });
    var nt = bt(2141);
    const ot = Wt,
      rt = tt => {
        const jt = new Array(dt.O).fill(0);
        for (let bt = 0; bt < dt.O && bt < tt.buttons.length; bt++) {
          const qt = tt.buttons[bt];
          jt[bt] = qt.pressed && !(0, dt.B)(bt) ? Math.max(qt.value, dt.p) : qt.value
        }
        return jt
      },
      it = (tt, jt) => {
        var bt, dt;
        return {
          x: null !== (bt = tt.axes[jt]) && void 0 !== bt ? bt : 0,
          y: null !== (dt = tt.axes[jt + 1]) && void 0 !== dt ? dt : 0
        }
      };
    const Rt = new class {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Jt;
        this.readGamepads = tt, this.requireTrustedPads = jt, this.nativeReader = bt, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = tt => {
          tt.isTrusted && this.trustedIndices.add(tt.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = tt => {
          this.trustedIndices.delete(tt.gamepad.index)
        }, this.BJ = tt => {
          if (this.rafId = 0, !this.running) return;
          const jt = 0 === this.lastTimestampMs ? 16 : Math.min(100, tt - this.lastTimestampMs);
          this.lastTimestampMs = tt;
          try {
            this.poll(tt, jt)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.BJ))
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
      onFrame(tt) {
        return this.frameListeners.add(tt), () => {
          this.frameListeners.delete(tt)
        }
      }
      onActivePadChanged(tt) {
        return this.connectionListeners.add(tt), () => {
          this.connectionListeners.delete(tt)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(tt) {
        return this.connectedListeners.add(tt), () => {
          this.connectedListeners.delete(tt)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const tt = this.readPads()[this.activeInfo.index],
          jt = tt ? this.readPad(tt) : null;
        return jt && jt.id === this.activeInfo.id ? tt : null
      }
      poll(tt, jt) {
        var bt, qt;
        const Kt = this.readPads();
        let Wt = null,
          Qt = !1;
        const Ct = [],
          Jt = Math.max(Kt.length, this.slots.length);
        for (let Rt = 0; Rt < Jt; Rt++) {
          var Vt;
          const jt = Rt < Kt.length ? Kt[Rt] : null,
            bt = jt ? this.readPad(jt) : null;
          if (!bt || !bt.connected || !this.isUsable(bt)) {
            this.slots[Rt] = null;
            continue
          }
          let qt = this.slots[Rt];
          qt && qt.id === bt.id || (qt = {
            id: bt.id,
            ED: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Dt,
            rightRest: new Dt
          }, this.slots[Rt] = qt);
          const Jt = it(bt, 0),
            pt = it(bt, 2);
          !qt.leftSettled && Math.hypot(Jt.x, Jt.y) < ot && (qt.leftSettled = !0), !qt.rightSettled && Math.hypot(pt.x, pt.y) < ot && (qt.rightSettled = !0), qt.leftRest.observe(Jt, tt), qt.rightRest.observe(pt, tt);
          const It = rt(bt),
            Tt = (0, dt.i)(It, qt.ED),
            nt = qt.ED,
            zt = Tt.map(((tt, jt) => tt && !nt[jt]));
          qt.ED = Tt;
          const lt = {
            pad: bt,
            slot: qt,
            values: It
          };
          Rt === (null === (Vt = this.activeInfo) || void 0 === Vt ? void 0 : Vt.index) && bt.id === this.activeInfo.id ? (Wt = lt, Qt = zt.includes(!0)) : zt.includes(!0) && Ct.push({
            polled: lt,
            rose: zt
          })
        }
        const pt = this.slots.some((tt => null !== tt));
        if (pt !== this.anyPadConnected) {
          this.anyPadConnected = pt;
          for (const tt of this.connectedListeners) tt()
        }
        const It = null !== (bt = null === (qt = Wt) || void 0 === qt ? void 0 : qt.slot.ED) && void 0 !== bt ? bt : [],
          Tt = Qt ? void 0 : Ct.find((tt => {
            let {
              rose: jt
            } = tt;
            return jt.some(((tt, jt) => tt && !It[jt]))
          }));
        if (Tt ? (Wt = Tt.polled, this.setActive(Tt.polled.pad)) : this.activeInfo && !Wt && this.setActive(null), !Wt || !this.activeInfo) return;
        const nt = ((tt, jt) => {
          let {
            pad: bt,
            slot: qt,
            values: Kt
          } = tt;
          const Wt = (0, dt.m)(jt);
          return Wt.values = Kt, qt.leftSettled && (Wt.leftStick = qt.leftRest.apply(it(bt, 0))), qt.rightSettled && (Wt.rightStick = qt.rightRest.apply(it(bt, 2))), Wt
        })(Wt, tt);
        for (const dt of this.frameListeners) dt(nt, jt, this.activeInfo)
      }
      readPad(tt) {
        const jt = this.readSnapshot(tt);
        return jt && (0, It.g)(jt) ? (tt => {
          const jt = jt => {
              var bt;
              return null !== (bt = tt.buttons[jt]) && void 0 !== bt ? bt : Tt(!1)
            },
            bt = jt => {
              var bt;
              return null !== (bt = tt.axes[jt]) && void 0 !== bt ? bt : 0
            },
            dt = tt.axes.length > 9,
            qt = dt ? (tt => {
              const jt = 0 !== tt;
              return {
                up: jt && (tt >= -1 && tt < -.7 || tt >= .95 && tt <= 1),
                right: jt && tt >= -.75 && tt < -.1,
                down: jt && tt >= -.2 && tt < .45,
                left: jt && tt >= .4 && tt <= 1
              }
            })(bt(9)) : {
              up: bt(5) < -.5,
              down: bt(5) > .5,
              left: bt(4) < -.5,
              right: bt(4) > .5
            };
          return {
            ...tt,
            mapping: "standard",
            buttons: [jt(1), jt(2), jt(0), jt(3), jt(4), jt(5), jt(6), jt(7), jt(8), jt(9), jt(10), jt(11), Tt(qt.up), Tt(qt.down), Tt(qt.left), Tt(qt.right), jt(12)],
            axes: [bt(0), bt(1), bt(2), bt(dt ? 5 : 3)]
          }
        })(jt) : jt
      }
      readSnapshot(tt) {
        if (this.nativeReader) try {
          return this.nativeReader(tt)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (tt => {
          const jt = tt;
          return {
            index: jt.index,
            id: jt.id,
            connected: jt.connected,
            mapping: jt.mapping,
            buttons: Array.from(jt.buttons, (tt => ({
              pressed: tt.pressed,
              value: tt.value
            }))),
            axes: Array.from(jt.axes),
            vendorName: Ct(tt)
          }
        })(tt)
      }
      isUsable(tt) {
        return !(0, pt.h)(tt.id) && ("standard" !== tt.mapping ? (this.warnedNonStandardIds.has(tt.id) || (this.warnedNonStandardIds.add(tt.id), console.warn(`Controller "${tt.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(tt.index))
      }
      setActive(tt) {
        this.activeInfo = tt ? {
          index: tt.index,
          id: tt.id,
          family: (0, qt.d)(tt.id, tt.vendorName)
        } : null;
        for (const jt of this.connectionListeners) jt(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (tt) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", tt)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.BJ))
      }
    }((() => Vt ? Vt.call(navigator) : []), !0);
    Rt.listenForConnections()
  },
  9892: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => Wt,
      g: () => Dt,
      j: () => qt
    });
    var dt = bt(9901);
    const qt = tt => {
        const jt = [];
        tt.holdingGun && jt.push({
          kind: "reload"
        }), tt.touchscreenActionButton && jt.push({
          kind: "touchButton",
          label: tt.touchscreenActionButton
        });
        for (const Kt of null !== (bt = null === (qt = tt.customButtons) || void 0 === qt ? void 0 : qt.filter(dt.f)) && void 0 !== bt ? bt : []) {
          var bt, qt;
          jt.push({
            kind: "customButton",
            id: Kt.id,
            icon: Kt.icon,
            description: Kt.description
          })
        }
        return jt
      },
      Kt = tt => tt.length >= 2,
      Wt = tt => "specialAction" !== tt.kind,
      Dt = (tt, jt) => {
        if (null === tt || null === jt) return tt === jt;
        if (tt.kind !== jt.kind) return !1;
        switch (tt.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return tt.action === jt.action;
          case "customButton":
            return tt.id === jt.id && tt.icon === jt.icon;
          case "touchButton":
            return tt.label === jt.label
        }
      }
  },
  9812: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    const dt = {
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
  9883: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Jt,
      f: () => It,
      h: () => Vt,
      l: () => Tt
    });
    var dt = bt(44),
      qt = bt(19),
      Kt = bt(1539),
      Wt = bt(9892),
      Dt = bt(9910);
    let Qt = null;
    const Ct = () => Qt,
      Jt = tt => {
        (0, Wt.g)(Qt, tt) || (Qt = tt, qt.k.kC(Dt.f, Qt))
      },
      Vt = () => {
        const [tt, jt] = (0, dt.useState)(Ct);
        return (0, Kt.g)(Dt.f, jt), tt
      };
    let pt = !1;
    const It = tt => {
        tt !== pt && (pt = tt, qt.k.kC(Dt.g, tt))
      },
      Tt = () => {
        const [tt, jt] = (0, dt.useState)(pt);
        return (0, Kt.g)(Dt.g, jt), tt
      }
  },
  9921: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      f: () => Dt
    });
    var dt = bt(19),
      qt = bt(9910);
    let Kt = !1;
    const Wt = () => Kt,
      Dt = tt => {
        tt !== Kt && (Kt = tt, dt.k.kC(qt.i, Kt))
      }
  },
  9917: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      f: () => Qt
    });
    var dt = bt(19),
      qt = bt(9910);
    let Kt = null,
      Wt = 0;
    const Dt = () => Kt,
      Qt = tt => {
        null === tt && null === Kt || (Kt = null === tt ? null : {
          id: ++Wt,
          holdMs: tt
        }, dt.k.kC(qt.k, Kt))
      }
  },
  9910: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      f: () => dt,
      g: () => qt,
      i: () => Dt,
      k: () => Qt,
      l: () => Ct,
      o: () => Wt
    });
    const dt = "controllerActionHintChanged",
      qt = "controllerActionWheelHintChanged",
      Kt = "controllerOpenChat",
      Wt = "controllerSneakToggledChanged",
      Dt = "controllerAttackLatchedChanged",
      Qt = "controllerDropStackHoldChanged",
      Ct = "controllerPickBlockHintChanged"
  },
  9928: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      g: () => Dt
    });
    var dt = bt(19),
      qt = bt(9910);
    let Kt = !1;
    const Wt = () => Kt,
      Dt = tt => {
        tt !== Kt && (Kt = tt, dt.k.kC(qt.l, Kt))
      }
  },
  9993: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      e: () => Dt
    });
    var dt = bt(19),
      qt = bt(9910);
    let Kt = !1;
    const Wt = () => Kt,
      Dt = tt => {
        tt !== Kt && (Kt = tt, dt.k.kC(qt.o, Kt))
      }
  },
  9855: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    class dt {
      constructor() {
        this.downAtMs = null
      }
      update(tt, jt, bt, dt) {
        if (tt) return this.downAtMs = bt, null;
        if (null === this.downAtMs) return null;
        const qt = bt - this.downAtMs >= dt;
        return jt ? qt ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, qt ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9361: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt,
      d: () => pt,
      g: () => Dt,
      i: () => Rt,
      j: () => it
    });
    var dt = bt(27),
      qt = bt(9321),
      Kt = bt(9304);
    const Wt = (() => {
        try {
          return bt(9365)
        } catch {
          return null
        }
      })(),
      Dt = [...Kt.R, "LeftStick", "RightStick"],
      Qt = new Map,
      Ct = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Jt = (new Set(Object.values(Ct)), {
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
      Vt = (tt, jt) => {
        var bt, dt;
        return null !== (bt = null === (dt = Jt[Ct[tt]]) || void 0 === dt ? void 0 : dt[jt]) && void 0 !== bt ? bt : 1
      },
      pt = (tt, jt) => {
        const bt = `./${Ct[tt]}/${jt}.svg`;
        let dt = Qt.get(bt);
        return void 0 === dt && (dt = Wt ? Wt(bt) : "", Qt.set(bt, dt)), dt
      },
      It = new Set,
      Tt = [],
      nt = tt => {
        if (!It.has(tt)) {
          It.add(tt);
          for (const jt of Dt) {
            const bt = pt(tt, jt);
            if (bt) {
              const tt = new Image;
              tt.crossOrigin = "anonymous", tt.src = bt, Tt.push(tt)
            }
          }
        }
      },
      ot = "controllerGlyphFamily";
    let rt = null;
    const it = tt => {
        tt !== rt && (rt = tt, dt.f.setItem(ot, tt), nt(tt))
      },
      Rt = () => {
        const tt = dt.f.getItem(ot);
        (0, qt.g)(tt) && tt !== rt && (rt = tt, nt(tt))
      }
  },
  10008: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ht,
      f: () => Zt
    });
    var dt = bt(44),
      qt = bt(19),
      Kt = bt(1539),
      Wt = bt(9310),
      Dt = bt(9300),
      Qt = bt(9342),
      Ct = bt(9314);
    const Jt = {
        x: 0,
        y: 0,
        z: 0
      },
      Vt = Math.PI / 180,
      pt = tt => Math.hypot(tt.x, tt.y, tt.z),
      It = (tt, jt) => ({
        x: tt.x * jt,
        y: tt.y * jt,
        z: tt.z * jt
      }),
      Tt = (tt, jt) => ({
        x: tt.x + jt.x,
        y: tt.y + jt.y,
        z: tt.z + jt.z
      }),
      nt = (tt, jt) => ({
        x: tt.x - jt.x,
        y: tt.y - jt.y,
        z: tt.z - jt.z
      }),
      ot = tt => {
        const jt = pt(tt);
        return 0 === jt ? Jt : It(tt, 1 / jt)
      },
      rt = tt => ({
        min: {
          ...tt
        },
        max: {
          ...tt
        }
      }),
      it = (tt, jt) => ({
        min: {
          x: Math.min(tt.min.x, jt.x),
          y: Math.min(tt.min.y, jt.y),
          z: Math.min(tt.min.z, jt.z)
        },
        max: {
          x: Math.max(tt.max.x, jt.x),
          y: Math.max(tt.max.y, jt.y),
          z: Math.max(tt.max.z, jt.z)
        }
      }),
      Rt = (tt, jt) => tt.max.x - tt.min.x <= jt && tt.max.y - tt.min.y <= jt && tt.max.z - tt.min.z <= jt;
    class zt {
      constructor() {
        this.bias = Jt, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Jt, this.windowSec = 0
      }
      update(tt) {
        const jt = this.gyroRange ? it(this.gyroRange, tt.gyro) : rt(tt.gyro),
          bt = tt.accel ? this.accelRange ? it(this.accelRange, tt.accel) : rt(tt.accel) : null;
        if (!Rt(jt, 1) || bt && !Rt(bt, .01)) return void this.restartWindow(tt);
        if (this.gyroRange = jt, this.accelRange = bt, this.sum = Tt(this.sum, It(tt.gyro, tt.dtSec)), this.windowSec += tt.dtSec, this.windowSec < 1) return;
        const dt = It(this.sum, 1 / this.windowSec);
        if (pt(dt) > 5) return;
        const qt = nt(dt, this.bias);
        let Kt = 0;
        !this.calibrated || this.windowSec >= 3 ? Kt = 1 : pt(qt) <= 1 && (Kt = Math.min(1, tt.dtSec / 1)), this.bias = Tt(this.bias, It(qt, Kt)), this.calibrated = this.calibrated || Kt > 0
      }
      correct(tt) {
        return nt(tt, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Jt, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Jt, this.windowSec = 0
      }
      restartWindow(tt) {
        this.gyroRange = rt(tt.gyro), this.accelRange = tt.accel ? rt(tt.accel) : null, this.sum = Jt, this.windowSec = 0
      }
    }
    class lt {
      constructor() {
        this.down = null
      }
      update(tt, jt, bt) {
        const dt = ot(It(jt, -1));
        if (!this.down) return this.down = dt, dt;
        const qt = It(tt, Vt * bt),
          Kt = this.down,
          Wt = {
            x: Kt.x - (qt.y * Kt.z - qt.z * Kt.y),
            y: Kt.y - (qt.z * Kt.x - qt.x * Kt.z),
            z: Kt.z - (qt.x * Kt.y - qt.y * Kt.x)
          },
          Dt = 0 === pt(dt) ? 0 : Math.min(1, bt / .25);
        var Qt, Ct;
        return this.down = ot((Ct = Dt, Tt(Qt = Wt, It(nt(dt, Qt), Ct)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Bt {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(tt, jt, bt) {
        const dt = Math.hypot(tt, jt),
          qt = Math.max(0, Math.min(1, (dt - 2) / 2)),
          Kt = {
            yaw: tt * (1 - qt),
            pitch: jt * (1 - qt),
            dtSec: bt
          };
        for (this.entries.push(Kt), this.windowSec += bt; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Wt = 0,
          Dt = 0;
        for (const Ct of this.entries) Wt += Ct.yaw * Ct.dtSec, Dt += Ct.pitch * Ct.dtSec;
        const Qt = this.windowSec > 0 ? {
          yaw: Wt / this.windowSec,
          pitch: Dt / this.windowSec
        } : {
          yaw: Kt.yaw,
          pitch: Kt.pitch
        };
        return {
          yaw: tt * qt + Qt.yaw,
          pitch: jt * qt + Qt.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Yt {
      constructor() {
        this.calibrator = new zt, this.gravity = new lt, this.smoother = new Bt
      }
      process(tt, jt, bt) {
        const dt = Math.max(0, Math.min(.05, jt));
        this.calibrator.update({
          ...tt,
          dtSec: dt
        });
        const qt = this.calibrator.correct(tt.gyro);
        let Kt = qt.y;
        "player" === bt && tt.accel && (Kt = ((tt, jt) => {
          const bt = tt.y * jt.y + tt.z * jt.z;
          return -Math.sign(bt) * Math.min(1.41 * Math.abs(bt), Math.hypot(tt.y, tt.z))
        })(qt, this.gravity.update(qt, tt.accel, dt)));
        const Wt = this.smoother.apply(Kt, qt.x, dt),
          Dt = ((tt, jt) => {
            const bt = Math.hypot(tt, jt);
            if (bt >= 1) return {
              yaw: tt,
              pitch: jt
            };
            const dt = bt / 1;
            return {
              yaw: tt * dt,
              pitch: jt * dt
            }
          })(Wt.yaw, Wt.pitch);
        return {
          yawDeg: Dt.yaw * dt,
          pitchDeg: Dt.pitch * dt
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
    const Nt = (tt, jt) => {
      var bt, dt, qt;
      const Kt = jt * Vt,
        Wt = null !== (bt = tt.beta) && void 0 !== bt ? bt : 0,
        Dt = null !== (dt = tt.gamma) && void 0 !== dt ? dt : 0;
      return {
        x: Wt * Math.cos(Kt) - Dt * Math.sin(Kt),
        y: Wt * Math.sin(Kt) + Dt * Math.cos(Kt),
        z: null !== (qt = tt.alpha) && void 0 !== qt ? qt : 0
      }
    };
    var vt = bt(10017);
    class Ot {
      constructor(tt, jt, bt) {
        this.hid = tt, this.sink = jt, this.onControllersChanged = bt, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = tt => {
          this.openController(tt.device).catch((tt => {
            console.warn("Could not open motion controller", tt)
          }))
        }, this.onDisconnect = tt => {
          this.opening.has(tt.device) && this.disconnectedWhileOpening.add(tt.device);
          const jt = this.controllers.get(tt.device);
          jt && (this.forget(jt), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const tt = await this.hid.getDevices();
        for (const jt of tt) await this.openController(jt).catch((tt => {
          console.warn("Could not open motion controller", tt)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const tt of [...this.controllers.values()]) this.forget(tt);
        this.onControllersChanged()
      }
      async request() {
        const tt = await this.hid.requestDevice({
          filters: vt.j
        });
        let jt = 0;
        for (const bt of tt) await this.openController(bt).catch((tt => {
          console.warn("Could not open motion controller", tt), jt++
        }));
        return jt
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((tt => null !== (0, vt.c)(tt.vendorId, tt.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((tt => tt.kind))
      }
      forget(tt) {
        tt.device.removeEventListener("inputreport", tt.onReport), this.controllers.get(tt.device) === tt && this.controllers.delete(tt.device)
      }
      async openController(tt) {
        const jt = (0, vt.c)(tt.vendorId, tt.productId);
        if (!jt || !this.running || this.controllers.has(tt) || this.opening.has(tt)) return;
        this.opening.add(tt);
        let bt = !1;
        try {
          tt.opened || await tt.open()
        } finally {
          this.opening.delete(tt), bt = this.disconnectedWhileOpening.delete(tt)
        }
        if (bt) return void tt.close().catch((tt => {
          console.debug("Could not close an unplugged motion controller", tt)
        }));
        if (!this.running) return;
        const dt = {
          device: tt,
          kind: jt,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: tt => {
            this.onReport(dt, tt)
          }
        };
        this.controllers.set(tt, dt), tt.addEventListener("inputreport", dt.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(dt)
        } catch (qt) {
          console.warn(`Could not turn on motion for ${jt}`, qt), this.controllers.get(tt) === dt && (this.forget(dt), this.onControllersChanged())
        }
      }
      async enableMotion(tt) {
        let {
          device: jt,
          kind: bt
        } = tt;
        if ((0, vt.f)(bt))
          for (const dt of vt.x[bt]) await jt.receiveFeatureReport(dt).catch((tt => {
            console.debug(`Motion controller feature report ${dt} unavailable`, tt)
          }));
        else
          for (let dt = 0; dt < 2; dt++)
            for (const {
                subcommand: tt,
                args: bt
              }
              of vt.y) await jt.sendReport(vt.C, (0, vt.b)(this.switchPacketCounter++, tt, bt)), await new Promise((tt => {
              setTimeout(tt, 60)
            }))
      }
      onReport(tt, jt) {
        const bt = (0, vt.t)(tt.kind, jt.reportId, jt.data, tt.device.productId);
        if (!bt) return;
        const dt = null === tt.lastEventMs ? 0 : (jt.timeStamp - tt.lastEventMs) / 1e3;
        tt.lastEventMs = jt.timeStamp;
        let qt = bt.dtSec;
        if (null !== qt && dt > 0 && (qt = Math.max(.001, Math.min(.017, dt / bt.readings.length))), null === qt && null !== bt.sensorClock && (0, vt.f)(tt.kind)) {
          const jt = (0, vt.v)(tt.kind, tt.lastClock, bt.sensorClock);
          tt.lastClock = bt.sensorClock, qt = 0 === jt ? null : jt
        }
        if (tt.lastReadingMs = jt.timeStamp, this.isPreferred(tt, jt.timeStamp))
          for (const Wt of bt.readings) {
            var Kt;
            this.sink(Wt, null !== (Kt = qt) && void 0 !== Kt ? Kt : dt, `hid${tt.openedOrder}`)
          }
      }
      isPreferred(tt, jt) {
        const bt = tt => 1e6 * vt.r[tt.kind] + tt.openedOrder;
        for (const dt of this.controllers.values())
          if (dt !== tt && jt - dt.lastReadingMs < 500 && bt(dt) < bt(tt)) return !1;
        return !0
      }
    }
    var St = bt(75);
    const Mt = () => DeviceMotionEvent,
      Ht = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, St.isMobile)(),
      ct = () => {
        var tt;
        const jt = null === (tt = window.screen.orientation) || void 0 === tt ? void 0 : tt.angle;
        return "number" === typeof jt ? jt : "number" === typeof window.orientation ? window.orientation : 0
      };
    class st {
      constructor(tt, jt) {
        this.sink = tt, this.onStateChanged = jt, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((tt => {
            console.warn("Could not enable the motion sensor", tt)
          }))
        }, this.onMotion = tt => {
          const jt = tt.rotationRate;
          if (!jt || null === jt.alpha && null === jt.beta && null === jt.gamma) return;
          const bt = null === this.lastEventMs ? 0 : (tt.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = tt.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Nt(jt, ct()),
            accel: null
          }, bt, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Mt().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const tt = Mt().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof tt) return void this.listen();
        let jt;
        this.disarmGestureRequest();
        try {
          jt = await tt.call(DeviceMotionEvent)
        } catch (bt) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), bt
        }
        this.wanted && ("granted" === jt ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(tt) {
        this.state !== tt && (this.state = tt, this.onStateChanged())
      }
    }
    const mt = "controllerGyroStatusChanged",
      et = {
        QG: 0,
        JG: 0
      },
      Ut = tt => {
        var jt, bt;
        return "undefined" === typeof document || (null === (jt = null === (bt = document.featurePolicy) || void 0 === bt ? void 0 : bt.allowsFeature(tt)) || void 0 === jt || jt)
      };
    class Gt {
      constructor() {
        this.processor = new Yt, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = tt => {
          const jt = tt.gyroAiming && Dt.f.hasConnectedPad();
          var bt, dt;
          jt !== this.phoneRunning && (this.phoneRunning = jt, jt ? null === (bt = this.phone) || void 0 === bt || bt.start() : null === (dt = this.phone) || void 0 === dt || dt.stop());
          if (tt.gyroAiming !== this.running) {
            var qt, Kt;
            if (this.running = tt.gyroAiming, this.running) null === (qt = this.hid) || void 0 === qt || qt.start().catch((tt => {
              console.warn("Could not open motion controllers", tt)
            }));
            else null === (Kt = this.hid) || void 0 === Kt || Kt.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          qt.k.kC(mt, this.getStatus())
        };
        const tt = (() => {
            var tt;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (tt = navigator.hid) && void 0 !== tt ? tt : null
          })(),
          jt = Ut("hid");
        this.hidBlocked = null !== tt && !jt, this.hid = tt && jt ? new Ot(tt, ((tt, jt, bt) => {
          this.lastHidReadingMs = performance.now(), this.feed(tt, jt, "player", bt)
        }), this.publishStatus) : null;
        const bt = Ut("accelerometer") && Ut("gyroscope");
        this.phoneBlocked = Ht() && !bt, this.phone = Ht() && bt ? new st(((tt, jt, bt) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(tt, jt, "local", bt)
        }), this.publishStatus) : null, qt.k.subscribe(Ct.f, this.syncWithSettings), Dt.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Ct.g)()), this.publishStatus()
        })), this.syncWithSettings((0, Ct.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var tt, jt, bt, dt;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (tt = null === (jt = this.hid) || void 0 === jt ? void 0 : jt.getConnectedKinds()) && void 0 !== tt ? tt : [],
          phoneMotion: null !== (bt = null === (dt = this.phone) || void 0 === dt ? void 0 : dt.getState()) && void 0 !== bt ? bt : "off",
          padConnected: Dt.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var tt;
        await (null === (tt = this.phone) || void 0 === tt ? void 0 : tt.requestPermission())
      }
      drainLookDelta() {
        const tt = performance.now();
        tt - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = tt;
        const jt = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const bt = (0, Ct.g)();
        return bt.gyroAiming && (tt => {
          let {
            activation: jt,
            isHeld: bt,
            useButton: dt,
            gyroButton: qt
          } = tt;
          return "always" === jt || bt("aiming" === jt ? dt : qt)
        })({
          activation: bt.gyroActivation,
          isHeld: tt => Qt.d.isButtonHeld(tt),
          useButton: (0, Wt.e)("use"),
          gyroButton: bt.gyroButton
        }) ? ((tt, jt) => ({
          QG: -tt.yawDeg * jt * Vt,
          JG: -tt.pitchDeg * jt * Vt
        }))(jt, bt.gyroSensitivity) : et
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(tt, jt) {
        this.feed(tt, jt, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(tt, jt, bt, dt) {
        this.source !== dt && (this.processor.reset(), this.source = dt);
        const qt = this.processor.process(tt, jt, bt);
        this.pendingYawDeg += qt.yawDeg, this.pendingPitchDeg += qt.pitchDeg
      }
    }
    let xt = null;
    const ht = () => (xt || (xt = new Gt), xt),
      Zt = () => {
        const [tt, jt] = (0, dt.useState)((() => ht().getStatus()));
        return (0, Kt.g)(mt, jt), (0, dt.useEffect)((() => {
          jt(ht().getStatus())
        }), []), tt
      }
  },
  10017: (tt, jt, bt) => {
    bt.d(jt, {
      C: () => Rt,
      b: () => lt,
      c: () => Qt,
      f: () => dt,
      j: () => Dt,
      n: () => Ct,
      r: () => Jt,
      t: () => it,
      v: () => ot,
      x: () => Yt,
      y: () => Bt
    });
    const dt = tt => "dualShock4" === tt || "dualSense" === tt,
      qt = 1356,
      Kt = 1406,
      Wt = [{
        vendorId: qt,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: qt,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: qt,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: qt,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: qt,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Kt,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Kt,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Kt,
        productId: 8199,
        kind: "joyConRight"
      }],
      Dt = Wt.map((tt => {
        let {
          vendorId: jt,
          productId: bt
        } = tt;
        return {
          vendorId: jt,
          productId: bt
        }
      })),
      Qt = (tt, jt) => {
        var bt, dt;
        return null !== (bt = null === (dt = Wt.find((bt => bt.vendorId === tt && bt.productId === jt))) || void 0 === dt ? void 0 : dt.kind) && void 0 !== bt ? bt : null
      },
      Ct = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Jt = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Vt = 2e3 / 32767,
      pt = 1 / 8192,
      It = 936 / 13371,
      Tt = (tt, jt, bt) => ({
        x: tt.getInt16(jt, !0) * bt,
        y: tt.getInt16(jt + 2, !0) * bt,
        z: tt.getInt16(jt + 4, !0) * bt
      }),
      nt = tt => 0 === tt.x && 0 === tt.y && 0 === tt.z,
      ot = (tt, jt, bt) => null === jt ? null : "dualShock4" === tt ? 16 * (bt - jt & 65535) / 3 / 1e6 : (bt - jt >>> 0) / 3 / 1e6,
      rt = (tt, jt) => "joyConRight" === jt ? {
        x: tt.y,
        y: -tt.z,
        z: -tt.x
      } : {
        x: -tt.y,
        y: tt.z,
        z: -tt.x
      },
      it = (tt, jt, bt, qt) => dt(tt) ? ((tt, jt, bt, dt) => {
        const qt = ((tt, jt, bt) => "dualShock4" === tt ? 1 === jt && bt >= 63 ? 0 : 17 === jt && bt >= 65 ? 2 : null : 1 === jt && bt >= 62 ? 0 : 49 === jt && bt >= 63 ? 1 : null)(tt, jt, bt.byteLength);
        if (null === qt) return null;
        if (2976 === dt && 1 === jt && 0 !== (4 & bt.getUint8(30))) return null;
        const Kt = qt + ("dualShock4" === tt ? 12 : 15),
          Wt = Tt(bt, Kt, Vt),
          Dt = Tt(bt, Kt + 6, pt);
        return nt(Wt) && nt(Dt) ? null : {
          readings: [{
            gyro: Wt,
            accel: Dt
          }],
          dtSec: null,
          sensorClock: "dualShock4" === tt ? bt.getUint16(qt + 9, !0) : bt.getUint32(qt + 27, !0)
        }
      })(tt, jt, bt, qt) : ((tt, jt, bt) => {
        if (48 !== jt && 49 !== jt || bt.byteLength < 48) return null;
        const dt = [];
        for (let qt = 0; qt < 3; qt++) {
          const jt = Tt(bt, 12 + 12 * qt, 244e-6),
            Kt = Tt(bt, 18 + 12 * qt, It);
          if (nt(Kt) && nt(jt)) return null;
          dt.push({
            gyro: rt(Kt, tt),
            accel: rt(jt, tt)
          })
        }
        return {
          readings: dt,
          dtSec: .005,
          sensorClock: null
        }
      })(tt, jt, bt),
      Rt = 1,
      zt = [0, 1, 64, 64, 0, 1, 64, 64],
      lt = (tt, jt, bt) => new Uint8Array([15 & tt, ...zt, jt, ...bt]),
      Bt = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Yt = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9349: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Gt,
      d: () => Xt,
      f: () => Bt,
      g: () => It.i,
      i: () => Zt,
      k: () => ht,
      n: () => Yt,
      r: () => Pt,
      s: () => It.o,
      t: () => It.v,
      x: () => Et,
      y: () => It.C,
      B: () => st
    });
    var dt = bt(44),
      qt = bt(16),
      Kt = bt(19),
      Wt = bt(1539),
      Dt = bt(1328),
      Qt = bt(9314),
      Ct = bt(9354),
      Jt = bt(9306),
      Vt = bt(9300),
      pt = bt(9361),
      It = bt(1490),
      Tt = bt(9304),
      nt = bt(9797),
      ot = bt(5094),
      rt = bt(92);
    class it {
      constructor(tt) {
        this.deps = tt, this.pads = new Map
      }
      observe(tt, jt, bt) {
        if (!this.deps.touchOnly) return;
        const dt = this.pads.get(jt.id);
        "proven" !== dt && bt ? (this.pads.set(jt.id, "proven"), void 0 !== dt && this.deps.onReleased(jt, tt, tt.timestampMs - dt)) : void 0 === dt && (this.pads.set(jt.id, tt.timestampMs), this.deps.onHeld(jt, tt)), this.deps.setMayHide("proven" === this.pads.get(jt.id))
      }
    }
    const Rt = tt => tt.values.flatMap(((tt, jt) => tt >= Tt.G ? [String(jt)] : [])).join(",") || "none",
      zt = (tt, jt, dt, qt, Kt) => {
        const Wt = (0, It.e)(),
          Dt = document.visibilityState,
          Qt = document.hasFocus(),
          Ct = "ED" === tt ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => bt(4024))), Promise.resolve().then((() => bt(1344))), Promise.resolve().then((() => bt(111)))]).then((bt => {
          let [{
            logControllerHudHoldToGtag: Jt
          }, {
            logClientLineFromEveryPage: Vt
          }, {
            siteUsed: pt
          }] = bt;
          Jt(tt, jt.family, null === Kt ? void 0 : Math.round(Kt / 1e3)), Vt(Ct, lt(jt, dt, qt, Kt, Wt, Dt, Qt, pt))
        }), (() => {}))
      },
      lt = (tt, jt, bt, dt, qt, Kt, Wt, Dt) => {
        var Qt;
        const Ct = {
          pad_id: tt.id.slice(0, 120),
          pad_family: tt.family,
          pad_mapping: null !== (Qt = null === bt || void 0 === bt ? void 0 : bt.mapping) && void 0 !== Qt ? Qt : "unread",
          pad_axes: bt ? String(bt.axes.length) : "unread",
          pad_buttons: bt ? String(bt.buttons.length) : "unread",
          pressed: Rt(jt),
          ms_since_touch: null === qt ? "none" : String(Math.round(jt.timestampMs - qt)),
          visibility: Kt,
          focused: String(Wt),
          site: Dt
        };
        return null !== dt && (Ct.held_ms = String(Math.round(dt))), Ct
      };
    const Bt = tt => !tt.repeat && !(0, nt.e)(tt.key),
      Yt = "PadHidesCursor";
    let Nt = !1;
    const vt = tt => {
        tt !== Nt && (Nt = tt, document.documentElement.classList.toggle(Yt, tt))
      },
      Ot = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(tt) {
          let jt = !1,
            bt = !1;
          tt.values.forEach(((tt, dt) => {
            const qt = tt >= (this.buttonsDown[dt] ? Tt.K : Tt.G);
            qt && !this.buttonsDown[dt] && (jt = !0, bt = !0), this.buttonsDown[dt] = qt
          }));
          return [tt.leftStick, tt.rightStick].forEach(((tt, dt) => {
            const qt = this.stickAnchors[dt];
            Math.hypot(tt.x, tt.y) < (qt ? Tt.K : .3) ? this.stickAnchors[dt] = null : (!qt || Math.hypot(tt.x - qt.x, tt.y - qt.y) >= .3) && (this.stickAnchors[dt] = {
              x: tt.x,
              y: tt.y
            }, jt = !0, bt ||= !qt)
          })), jt && (this.lastActivityMs = tt.timestampMs), this.onlyMovedOn = jt && !bt, jt
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(tt) {
          return !(tt - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((tt => tt)) || this.stickAnchors.some((tt => null !== tt)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((tt => null !== tt))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      St = (Mt = () => Vt.f.getActiveGamepad(), new it({
        touchOnly: "touchOnly" === (0, rt.b)(),
        setMayHide: It.s,
        onHeld: (tt, jt) => {
          zt("ED", tt, jt, Mt(), null)
        },
        onReleased: (tt, jt, bt) => {
          zt("released", tt, jt, Mt(), bt)
        }
      }));
    var Mt;
    let Ht = null,
      ct = !1;
    const st = () => ct;
    let mt = null,
      et = !1,
      Ut = null;
    const Gt = () => Ut;
    let xt = !1;
    const ht = (tt, jt) => {
        if (!Ot.observe(tt)) return !1;
        if (St.observe(tt, jt, Ot.isStickOffRest()), xt && Ot.wasOnlyMoveOn() && !(0, It.i)()) return !1;
        xt = !1, ct = !1;
        const bt = !(0, It.i)();
        return bt && (Ht = tt, Ut = !Nt && et && mt ? {
          ...mt
        } : null), et = !1, (0, It.o)("gamepad"), vt(!0), (0, pt.j)((0, Qt.i)()), bt
      },
      Zt = tt => !(0, It.i)() || tt === Ht,
      Pt = () => {
        Ot.reset()
      },
      ut = () => {
        const tt = qt.e.get("activeInputDevice"),
          jt = "gamepad" === tt ? Vt.f.getActivePad() : null;
        return {
          device: tt,
          inGame: (0, Dt.z)(),
          padMovesMouse: null !== jt && (0, Jt.f)(jt.id)
        }
      },
      gt = tt => {
        document.pointerLockElement ? mt = null : (mt ??= {
          x: 0,
          y: 0
        }, mt.x = tt.clientX, mt.y = tt.clientY)
      },
      Xt = () => {
        const tt = new ot.b,
          jt = jt => {
            tt.reset(), xt = !1, (0, It.o)(jt)
          },
          bt = tt => {
            if (tt.isTrusted) {
              if (tt instanceof KeyboardEvent) {
                if ((0, It.n)(tt), !Bt(tt)) return;
                ct = !0
              }
              if (tt instanceof PointerEvent && "touch" === tt.pointerType) return mt = null, void jt("touch");
              tt instanceof PointerEvent && (gt(tt), et = !0), ("pointerdown" !== tt.type || (tt => {
                let {
                  device: jt,
                  inGame: bt,
                  padMovesMouse: dt
                } = tt;
                return !("gamepad" === jt && dt && bt)
              })(ut())) && jt("keyboardMouse")
            }
          },
          dt = tt => {
            tt.isTrusted && (mt = null, jt("touch"))
          },
          Wt = tt => {
            tt.isTrusted && "touch" !== tt.pointerType && !tt.relatedTarget && (mt = null)
          },
          Dt = bt => {
            if (!bt.isTrusted || "touch" === bt.pointerType) return;
            gt(bt);
            const dt = bt.movementX || 0,
              Kt = bt.movementY || 0;
            if (0 === dt && 0 === Kt) return;
            if (et = !0, vt(!1), "keyboardMouse" === qt.e.get("activeInputDevice")) return;
            const Wt = Ot.isHolding(bt.timeStamp),
              Dt = ut(),
              Qt = (tt => {
                let {
                  device: jt,
                  inGame: bt,
                  padMovesMouse: dt,
                  padHolding: qt
                } = tt;
                return ("gamepad" !== jt || !dt) && "keyboardMouse" !== jt && (bt || !qt)
              })({
                ...Dt,
                inGame: Dt.inGame && (0, Ct.h)(),
                padHolding: Wt
              });
            Qt && tt.add(dt, Kt, bt.timeStamp) && (jt("keyboardMouse"), xt = Ot.isStickOffRest())
          },
          Qt = tt => {
            vt("gamepad" === tt)
          },
          Jt = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", bt, Jt), window.addEventListener("pointerdown", bt, Jt), window.addEventListener("wheel", bt, Jt), window.addEventListener("touchstart", dt, Jt), window.addEventListener("pointermove", Dt, Jt), window.addEventListener("pointerout", Wt, Jt);
        const Vt = Kt.k.subscribe("appManagerUpdated|activeInputDevice", Qt);
        return Qt(qt.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", bt, Jt), window.removeEventListener("pointerdown", bt, Jt), window.removeEventListener("wheel", bt, Jt), window.removeEventListener("touchstart", dt, Jt), window.removeEventListener("pointermove", Dt, Jt), window.removeEventListener("pointerout", Wt, Jt), mt = null, Kt.k.unsubscribe(Vt), vt(!1)
        }
      },
      Et = () => {
        const [tt, jt] = (0, dt.useState)(Qt.i);
        return (0, Wt.g)(Qt.e, (() => {
          jt((0, Qt.i)())
        })), (0, Wt.g)(Vt.e, (() => {
          jt((0, Qt.i)())
        })), tt
      }
  },
  9321: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      g: () => qt
    });
    const dt = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      qt = tt => dt.includes(tt)
  },
  9839: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      h: () => Kt,
      k: () => Qt,
      o: () => Dt
    });
    var dt = bt(1539),
      qt = bt(1511);
    const Kt = "controllerInventoryCursorChanged",
      Wt = {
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
      Dt = () => {
        var tt, jt;
        return (0, dt.j)(Kt, null !== (tt = null === (jt = (0, qt.g)()) || void 0 === jt ? void 0 : jt.getInventoryCursorState()) && void 0 !== tt ? tt : Wt)
      },
      Qt = () => {
        var tt, jt;
        return null !== (tt = null === (jt = (0, qt.g)()) || void 0 === jt ? void 0 : jt.isPadSteppingSlots()) && void 0 !== tt && tt
      }
  },
  9830: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt,
      g: () => Dt,
      k: () => Qt,
      m: () => Wt,
      q: () => Kt,
      s: () => Jt,
      w: () => Vt
    });
    let dt = null;
    const qt = new Set,
      Kt = tt => (dt = tt, () => {
        if (dt === tt) {
          dt = null;
          for (const tt of qt) tt()
        }
      }),
      Wt = tt => (qt.add(tt), () => {
        qt.delete(tt)
      }),
      Dt = () => dt,
      Qt = () => null !== dt;
    let Ct = null;
    const Jt = tt => {
        Ct = tt
      },
      Vt = () => {
        const tt = Ct;
        return Ct = null, tt
      },
      pt = (tt, jt) => {
        var bt, dt;
        return null !== (bt = null !== (dt = tt.find((tt => tt.element === jt))) && void 0 !== dt ? dt : tt.find((tt => tt.element.contains(jt)))) && void 0 !== bt ? bt : null
      }
  },
  9842: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => Wt
    });
    var dt = bt(44);
    const qt = new WeakMap,
      Kt = tt => {
        var jt, bt;
        return null !== (jt = null === (bt = qt.get(tt)) || void 0 === bt ? void 0 : bt.current) && void 0 !== jt ? jt : null
      },
      Wt = (tt, jt) => {
        const bt = (0, dt.useRef)(jt);
        bt.current = jt;
        const Kt = (0, dt.useRef)(null);
        (0, dt.useEffect)((() => {
          const jt = tt.current,
            dt = Kt.current;
          jt !== dt && (dt && qt.get(dt) === bt && qt.delete(dt), Kt.current = jt, jt && qt.set(jt, bt))
        })), (0, dt.useEffect)((() => () => {
          const tt = Kt.current;
          tt && qt.get(tt) === bt && qt.delete(tt), Kt.current = null
        }), [])
      }
  },
  9989: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      f: () => Ct,
      h: () => Vt,
      j: () => Jt,
      l: () => Qt,
      n: () => It
    });
    var dt = bt(19),
      qt = bt(2141),
      Kt = bt(1511),
      Wt = bt(1490);
    const Dt = tt => {
        var jt, bt;
        return (0, Wt.i)() && null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getGlyphForNoaAction(tt)) && void 0 !== jt ? jt : null
      },
      Qt = "controllerGlyph:",
      Ct = tt => {
        var jt, bt;
        return null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getPadGlyphIconName(tt)) && void 0 !== jt ? jt : `${Qt}xbox/${tt}`
      },
      Jt = tt => tt.startsWith(Qt),
      Vt = tt => {
        var jt, bt;
        return Jt(tt) && null !== (jt = null === (bt = (0, Kt.g)()) || void 0 === bt ? void 0 : bt.getPadGlyphIconUrl(tt)) && void 0 !== jt ? jt : null
      },
      pt = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Wt.d, qt.d, qt.b],
      It = tt => {
        const jt = pt.map((jt => dt.k.subscribe(jt, tt)));
        return () => {
          for (const tt of jt) dt.k.unsubscribe(tt)
        }
      }
  },
  9354: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      h: () => Jt,
      j: () => Qt,
      m: () => Dt
    });
    var dt = bt(16),
      qt = bt(1745),
      Kt = bt(1882);
    const Wt = new Map,
      Dt = (tt, jt) => (Wt.has(tt) && console.warn(`Gameplay blocker "${tt}" registered twice; the newer one replaces it.`), Wt.set(tt, jt), () => {
        Wt.get(tt) === jt && Wt.delete(tt)
      }),
      Qt = () => (0, Kt.d)(document.activeElement),
      Ct = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [jt, bt] of Wt)
          if (!tt.includes(jt) && bt()) return jt;
        return null
      },
      Jt = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === dt.e.get("gameState") && (!(0, qt.u)() && (!Qt() && null === Ct(tt)))
      }
  },
  9304: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => ot,
      E: () => Ct,
      G: () => pt,
      K: () => It,
      O: () => qt,
      R: () => dt,
      U: () => Bt,
      V: () => St,
      Z: () => ct,
      ab: () => lt,
      c: () => st,
      d: () => Mt,
      e: () => Jt,
      f: () => Qt,
      g: () => Dt,
      h: () => Nt,
      i: () => it,
      l: () => Yt,
      m: () => Kt,
      p: () => Vt,
      q: () => Rt,
      u: () => Ht,
      y: () => zt,
      z: () => rt
    });
    const dt = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      qt = dt.length,
      Kt = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(qt).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: tt
        }
      },
      Wt = Object.fromEntries(dt.map(((tt, jt) => [tt, jt]))),
      Dt = tt => Wt[tt],
      Qt = function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const dt = Math.hypot(tt.x, tt.y);
        if (dt <= jt) return {
          x: 0,
          y: 0
        };
        const qt = Math.min(1, (dt - jt) / Math.max(1e-4, bt - jt));
        return {
          x: tt.x / dt * qt,
          y: tt.y / dt * qt
        }
      },
      Ct = ["exponential", "linear", "boost"],
      Jt = (tt, jt) => {
        const bt = Math.hypot(tt.x, tt.y);
        if (0 === bt) return {
          x: 0,
          y: 0
        };
        const dt = ((tt, jt) => {
          const bt = Math.max(0, Math.min(1, tt));
          return "linear" === jt ? bt : bt * bt
        })(bt, jt);
        return {
          x: tt.x / bt * dt,
          y: tt.y / bt * dt
        }
      },
      Vt = .5,
      pt = .3,
      It = .2,
      Tt = Dt("LT"),
      nt = Dt("RT"),
      ot = tt => tt === Tt || tt === nt,
      rt = (tt, jt) => {
        const bt = Dt(jt);
        return ot(bt) ? tt[bt] > .35 : tt[bt] >= Vt
      },
      it = (tt, jt) => tt.map(((tt, bt) => ot(bt) ? jt[bt] ? tt > .35 : tt >= .55 : tt >= Vt)),
      Rt = ["Up", "Down", "Left", "Right"],
      zt = tt => Rt.includes(tt),
      lt = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(tt.x, tt.y) < jt ? null : Math.abs(tt.x) > Math.abs(tt.y) ? tt.x > 0 ? "Right" : "Left" : tt.y > 0 ? "Down" : "Up"
      },
      Bt = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Yt = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Nt = ["default", "slow", "off"],
      vt = 800,
      Ot = 250,
      St = (tt, jt) => "off" === jt ? null : "slow" === jt ? {
        initialDelayMs: Math.max(tt.initialDelayMs, vt),
        intervalMs: Math.max(tt.intervalMs, Ot)
      } : tt;
    class Mt {
      constructor(tt) {
        this.readTiming = tt, this.ED = !1, this.timing = null, this.nextFireMs = 0
      }
      update(tt, jt) {
        return tt ? this.ED ? !!(this.timing && jt >= this.nextFireMs) && (this.nextFireMs = jt + this.timing.intervalMs, !0) : (this.ED = !0, this.timing = this.readTiming(), this.nextFireMs = jt + (null !== (bt = null === (dt = this.timing) || void 0 === dt ? void 0 : dt.initialDelayMs) && void 0 !== bt ? bt : 0), !0) : (this.ED = !1, !1);
        var bt, dt
      }
      reset() {
        this.ED = !1
      }
    }
    const Ht = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      ct = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class st {
      constructor(tt) {
        this.timer = tt, this.direction = null
      }
      update(tt, jt) {
        return tt !== this.direction && (this.timer.reset(), this.direction = tt), this.timer.update(null !== tt, jt) ? tt : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  9850: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      f: () => Kt
    });
    let dt = -1 / 0;
    const qt = () => {
        dt = performance.now()
      },
      Kt = tt => performance.now() - dt < tt
  },
  9805: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      d: () => Kt
    });
    var dt = bt(9314),
      qt = bt(9304);
    const Kt = tt => (0, qt.V)(tt, (0, dt.g)().buttonRepeat),
      Wt = tt => new qt.d((() => Kt(tt)))
  },
  9333: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt,
      f: () => Kt,
      i: () => Dt
    });
    var dt = bt(19),
      qt = bt(9314);
    const Kt = (tt, jt) => "OpenShop" === tt ? "shop" === jt : "OpenLobbyLeaderboard" !== tt || "leaderboard" === jt;
    let Wt = !1;
    const Dt = tt => {
        tt !== Wt && (Wt = tt, dt.k.kC(qt.e, (0, qt.g)()))
      },
      Qt = () => ((tt, jt) => "shop" === tt && jt ? "shop" : "leaderboard")((0, qt.g)().leaderboardButton, Wt)
  },
  9325: (tt, jt, bt) => {
    bt.d(jt, {
      $: () => ot,
      C: () => lt,
      F: () => pt,
      H: () => It,
      I: () => Vt,
      M: () => zt,
      Q: () => Ct,
      T: () => rt,
      U: () => Ot,
      X: () => Rt,
      _: () => nt,
      b: () => et,
      bb: () => Tt,
      c: () => Gt,
      cb: () => it,
      e: () => St,
      f: () => Wt,
      g: () => vt,
      gb: () => ct,
      h: () => Yt,
      jb: () => Kt,
      l: () => st,
      nb: () => Bt,
      p: () => mt,
      r: () => Jt,
      rb: () => Ut,
      u: () => Qt,
      vb: () => Nt,
      y: () => Dt
    });
    var dt = bt(9312),
      qt = bt(9304);
    const Kt = {
        min: 25,
        max: 500,
        step: 5
      },
      Wt = {
        min: 25,
        max: 100,
        step: 5
      },
      Dt = {
        min: 0,
        max: .4,
        step: .01
      },
      Qt = {
        min: 25,
        max: 300,
        step: 5
      },
      Ct = {
        min: .5,
        max: 6,
        step: .1
      },
      Jt = (tt, jt) => {
        if (!Number.isFinite(tt)) return jt.min;
        const bt = jt.min + Math.round((tt - jt.min) / jt.step) * jt.step,
          dt = Math.min(jt.max, Math.max(jt.min, bt));
        return Math.round(1e3 * dt) / 1e3
      },
      Vt = tt => `${Math.round(tt)}%`,
      pt = tt => Vt(100 * tt),
      It = tt => `${tt.toFixed(1)}\xd7`,
      Tt = [{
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
      nt = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      ot = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      rt = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      it = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Rt = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      zt = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      lt = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Bt = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Yt = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Nt = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      vt = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Ot = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      St = {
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
      Mt = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Ht = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      ct = dt.h.map((tt => {
        let {
          group: jt,
          actions: bt
        } = tt;
        const dt = bt.map((tt => ({
          kind: "action",
          action: tt
        })));
        return {
          titleKey: Mt[jt],
          rows: "gameplay" === jt ? [...Ht, ...dt] : dt
        }
      })),
      st = qt.R.filter((tt => "Home" !== tt)),
      mt = 1e4;
    class et {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = tt, this.openButton = jt, this.accepts = bt, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(tt, jt) {
        var bt;
        this.updateIgnored(tt, jt);
        const dt = jt - (null !== (bt = this.startMs) && void 0 !== bt ? bt : jt) >= 250;
        for (const qt of st)
          if (qt !== this.cancelButton && dt && !this.ignoredUntilMs.has(qt) && tt.wasPressed(qt) && this.accepts(qt)) return {
            kind: "bind",
            button: qt
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (tt.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = jt
        }
        return null === this.cancelDownAtMs ? null : tt.isHeld(this.cancelButton) && jt - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : tt.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(tt) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (tt - this.cancelDownAtMs) / 700)
      }
      updateIgnored(tt, jt) {
        if (null === this.startMs) {
          this.startMs = jt;
          for (const jt of st) tt.isDown(jt) && this.ignoredUntilMs.set(jt, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, jt + 250)
        }
        for (const [bt, dt] of this.ignoredUntilMs) {
          const qt = tt.isDown(bt);
          dt === 1 / 0 ? qt || bt !== this.openButton ? qt || this.ignoredUntilMs.delete(bt) : this.ignoredUntilMs.set(bt, jt + 250) : jt >= dt ? this.ignoredUntilMs.delete(bt) : qt && this.ignoredUntilMs.set(bt, 1 / 0)
        }
      }
    }
    const Ut = 6e3;
    class Gt {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(tt, jt) {
        let {
          pressed: bt,
          ED: dt
        } = tt;
        if (bt) {
          const tt = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== tt && jt - tt < 1500 ? [...this.pressesAtMs, jt] : [jt], this.pressesAtMs.length >= 3) return 1
        }
        return dt ? (this.downAtMs ??= jt, Math.min(1, (jt - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  5949: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => Wt
    });
    var dt = bt(44);
    const qt = new WeakMap,
      Kt = tt => {
        var jt;
        const bt = tt.closest("[data-pad-slider]");
        return bt && null !== (jt = qt.get(bt)) && void 0 !== jt ? jt : null
      },
      Wt = (tt, jt) => {
        const bt = (0, dt.useRef)(jt);
        bt.current = jt, (0, dt.useEffect)((() => {
          if (tt.current) return ((tt, jt) => (qt.set(tt, jt), () => {
            qt.get(tt) === jt && qt.delete(tt)
          }))(tt.current, {
            adjust: tt => {
              bt.current.adjust(tt)
            },
            setFraction: tt => {
              bt.current.setFraction(tt)
            },
            endDrag: () => {
              bt.current.endDrag()
            }
          })
        }), [tt])
      }
  },
  9975: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      f: () => Wt,
      h: () => Kt,
      j: () => dt,
      m: () => Dt,
      q: () => Ct,
      u: () => Jt
    });
    const dt = "controllerActionWheelOpen",
      qt = "controllerActionWheelAim",
      Kt = "controllerActionWheelCommit",
      Wt = "controllerActionWheelClose",
      Dt = "controllerActionWheelPick";
    let Qt = !1;
    const Ct = () => Qt,
      Jt = tt => {
        Qt = tt
      }
  },
  9970: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      g: () => qt
    });
    let dt = 0;
    const qt = () => {
        dt++
      },
      Kt = () => dt
  },
  9861: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt,
      h: () => qt,
      l: () => Wt,
      n: () => Kt,
      p: () => dt,
      t: () => Ct
    });
    const dt = "controllerQuickChatWheelOpen",
      qt = "controllerQuickChatWheelAim",
      Kt = "controllerQuickChatWheelCommit",
      Wt = "controllerQuickChatWheelClose";
    let Dt = !1;
    const Qt = () => Dt,
      Ct = tt => {
        Dt = tt
      }
  },
  9876: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => qt
    });
    var dt = bt(19);
    const qt = "localBlockBroken";

    function Kt() {
      return {
        onPlayerChangeBlock(tt, jt, bt, Kt, Wt, Dt) {
          "Air" === Dt && dt.k.kC(qt)
        }
      }
    }
  },
  9870: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(1283);

    function qt(tt, jt) {
      var bt, qt;
      try {
        const bt = (0, dt.d)();
        if ("function" === typeof bt) {
          const dt = new bt(tt, jt);
          if (dt.type === tt) return dt
        }
      } catch {}
      const Kt = document.createEvent("Event");
      return Kt.initEvent(tt, null !== (bt = null === jt || void 0 === jt ? void 0 : jt.bubbles) && void 0 !== bt && bt, null !== (qt = null === jt || void 0 === jt ? void 0 : jt.cancelable) && void 0 !== qt && qt), Kt
    }
  },
  9931: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(9935),
      qt = bt(645),
      Kt = bt(111);

    function Wt(tt) {
      var jt, bt;
      if ((0, qt.C)(tt)) return !0;
      const Wt = null !== (jt = null === (bt = Kt.siteUsedData[Kt.siteUsed]) || void 0 === bt ? void 0 : bt.adConfig.showRewardedAds) && void 0 !== jt && jt;
      for (const qt in tt) {
        const jt = tt[qt];
        if (null !== jt && void 0 !== jt && jt.items)
          for (const tt in jt.items)
            if ((0, dt.l)(jt.items[tt], Wt)) return !1
      }
      return !0
    }
  },
  9980: () => {},
  9365: (tt, jt, bt) => {
    var dt = {
      "./nintendo/A.svg": 9373,
      "./nintendo/B.svg": 9377,
      "./nintendo/Down.svg": 9380,
      "./nintendo/Home.svg": 9385,
      "./nintendo/LB.svg": 9390,
      "./nintendo/LS.svg": 9393,
      "./nintendo/LT.svg": 9397,
      "./nintendo/Left.svg": 9403,
      "./nintendo/LeftStick.svg": 9410,
      "./nintendo/Menu.svg": 9414,
      "./nintendo/RB.svg": 9418,
      "./nintendo/RS.svg": 9420,
      "./nintendo/RT.svg": 9428,
      "./nintendo/Right.svg": 9432,
      "./nintendo/RightStick.svg": 9438,
      "./nintendo/Up.svg": 9443,
      "./nintendo/View.svg": 9449,
      "./nintendo/X.svg": 9457,
      "./nintendo/Y.svg": 9465,
      "./playstation/A.svg": 9474,
      "./playstation/B.svg": 9480,
      "./playstation/Down.svg": 9486,
      "./playstation/Home.svg": 9488,
      "./playstation/LB.svg": 9491,
      "./playstation/LS.svg": 9494,
      "./playstation/LT.svg": 9498,
      "./playstation/Left.svg": 9505,
      "./playstation/LeftStick.svg": 9511,
      "./playstation/Menu.svg": 9514,
      "./playstation/RB.svg": 9522,
      "./playstation/RS.svg": 9531,
      "./playstation/RT.svg": 9535,
      "./playstation/Right.svg": 9540,
      "./playstation/RightStick.svg": 9544,
      "./playstation/Up.svg": 9551,
      "./playstation/View.svg": 9558,
      "./playstation/X.svg": 9561,
      "./playstation/Y.svg": 9566,
      "./steamdeck/A.svg": 9574,
      "./steamdeck/B.svg": 9583,
      "./steamdeck/Down.svg": 9588,
      "./steamdeck/Home.svg": 9591,
      "./steamdeck/LB.svg": 9597,
      "./steamdeck/LS.svg": 9602,
      "./steamdeck/LT.svg": 9610,
      "./steamdeck/Left.svg": 9614,
      "./steamdeck/LeftStick.svg": 9622,
      "./steamdeck/Menu.svg": 9624,
      "./steamdeck/RB.svg": 9631,
      "./steamdeck/RS.svg": 9636,
      "./steamdeck/RT.svg": 9641,
      "./steamdeck/Right.svg": 9649,
      "./steamdeck/RightStick.svg": 9652,
      "./steamdeck/Up.svg": 9655,
      "./steamdeck/View.svg": 9663,
      "./steamdeck/X.svg": 9670,
      "./steamdeck/Y.svg": 9673,
      "./xbox/A.svg": 9679,
      "./xbox/B.svg": 9686,
      "./xbox/Down.svg": 9692,
      "./xbox/Home.svg": 9701,
      "./xbox/LB.svg": 9704,
      "./xbox/LS.svg": 9711,
      "./xbox/LT.svg": 9719,
      "./xbox/Left.svg": 9728,
      "./xbox/LeftStick.svg": 9735,
      "./xbox/Menu.svg": 9743,
      "./xbox/RB.svg": 9748,
      "./xbox/RS.svg": 9750,
      "./xbox/RT.svg": 9752,
      "./xbox/Right.svg": 9759,
      "./xbox/RightStick.svg": 9768,
      "./xbox/Up.svg": 9773,
      "./xbox/View.svg": 9779,
      "./xbox/X.svg": 9785,
      "./xbox/Y.svg": 9792
    };

    function qt(tt) {
      var jt = Kt(tt);
      return bt(jt)
    }

    function Kt(tt) {
      if (!bt.o(dt, tt)) {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }
      return dt[tt]
    }
    qt.keys = function() {
      return Object.keys(dt)
    }, qt.resolve = Kt, tt.exports = qt, qt.id = 9365
  },
  9373: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9377: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9380: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9385: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9390: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9393: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9397: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9403: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9410: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9414: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9418: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9420: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9428: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9432: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9438: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9443: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9449: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9457: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9465: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9474: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9480: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9486: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9488: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9491: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9494: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9498: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9505: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9511: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9514: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9522: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9531: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9535: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9540: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9544: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9551: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9558: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9561: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9566: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9574: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9583: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9588: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9591: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9597: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9602: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9610: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9614: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9622: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9624: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9631: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9636: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9641: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9649: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9652: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9655: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9663: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  9670: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9673: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  9679: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9686: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9692: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9701: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  9704: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  9711: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9719: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  9728: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9735: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9743: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  9748: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  9750: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9752: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  9759: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9768: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9773: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9779: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  9785: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9792: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);