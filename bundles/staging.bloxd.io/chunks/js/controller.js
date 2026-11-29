export const id = 34;
export const ids = [34];
export const modules = {
  9978: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => UX,
      f: () => pX,
      h: () => BX
    });
    var fX = CX(58),
      aX = CX(5241),
      nX = CX(1213),
      AX = CX(1585),
      oX = CX(27),
      iX = CX(4656),
      LX = CX(3194),
      cX = CX(1329),
      dX = CX(3643),
      hX = CX(2140),
      PX = CX(2188),
      GX = CX(1275),
      NX = CX(23),
      eX = CX(1803),
      bX = CX(1189),
      QX = CX.n(bX),
      TX = CX(9985),
      uX = CX(9994),
      jX = CX(10002),
      SX = CX(9889),
      zX = CX(10006),
      WX = CX(4327),
      ZX = (CX(10012), CX(1373));
    let JX = null;

    function pX() {
      return null !== JX
    }

    function BX() {
      return "pad" === JX
    }

    function VX() {
      return "inGame" === NX.d.get("gameState") && !(0, eX.p)()
    }

    function MX(XX) {
      return (0, uX.q)(XX, cX.m, uX.f, uX.g, uX.i)
    }
    const UX = (0, fX.memo)((function() {
      const {
        t: XX
      } = (0, GX.E)(), {
        userContext: RX
      } = (0, nX.e)(), [CX, NX] = (0, fX.useState)(null), [bX, pX] = (0, fX.useState)(null), BX = (0, fX.useRef)(null), UX = (0, fX.useCallback)((XX => {
        BX.current = XX, pX(XX)
      }), []), FX = (0, fX.useRef)(0), xX = (0, fX.useRef)(null), yX = (0, fX.useRef)({
        x: 0,
        y: 0
      }), [kX, mX] = (0, fX.useState)(0), vX = (0, fX.useMemo)((() => function(XX) {
        const RX = [];
        for (let fX = 0; fX < cX.m; fX++) {
          var CX;
          RX.push(null !== (CX = XX[fX]) && void 0 !== CX ? CX : null)
        }
        return RX
      }((0, dX.g)(RX.getPlayerCosmetics().emote))), [RX, kX]);
      (0, PX.d)("cosmeticsUpdated", (XX => {
        XX.some((XX => XX.local && "emote" === XX.Aa)) && mX((XX => XX + 1))
      }));
      const KX = (0, fX.useRef)(!1),
        qX = (0, fX.useCallback)((function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === XX && (0, jX.g)(), KX.current = RX, yX.current = {
            x: 0,
            y: 0
          }, UX(null), NX(XX)
        }), [UX]),
        lX = (0, fX.useCallback)((() => {
          NX(null), UX(null), yX.current = {
            x: 0,
            y: 0
          }
        }), [UX]),
        YX = (0, fX.useCallback)((XX => {
          if (Date.now() < FX.current) return;
          const RX = (0, LX.h)(XX),
            CX = !!RX.holdUntilMove,
            fX = CX ? 600 : Math.ceil(1e3 * RX.animation.animation_length / LX.c) + 200;
          FX.current = Date.now() + fX, xX.current = XX, hX.gameBridge.send("playEmote", XX), hX.gameBridge.send("applyTemporaryThirdPerson", CX ? {} : {
            durationMs: fX
          })
        }), []);
      (0, AX.c)("requestToggleEmoteWheel", (() => {
        null === CX ? VX() && qX("click") : lX()
      })), (0, AX.c)("requestEmoteWheelHoldOpen", (() => {
        null === CX && VX() && qX((0, TX.e)() ? "hold" : "click")
      })), (0, AX.c)("requestEmoteWheelPadOpen", (XX => {
        null !== CX || !VX() || (0, SX.b)() || (0, zX.p)() || qX("pad", XX)
      })), (0, AX.c)("requestEmoteRepeatLast", (() => {
        if (null !== CX || !VX() || (0, SX.b)() || (0, zX.p)()) return;
        const XX = xX.current;
        null !== XX && vX.includes(XX) ? YX(XX) : qX("pad", !0)
      }));
      const DX = () => {
        const XX = BX.current,
          RX = null !== XX ? vX[XX] : null;
        null !== RX && "pad" === CX && Date.now() < FX.current || (lX(), null !== RX && YX(RX))
      };
      (0, AX.c)("emoteWheelPadAim", (XX => {
        if ("pad" !== CX) return;
        const RX = (0, uX.w)(XX, cX.m, BX.current);
        UX(null !== RX && null !== vX[RX] ? RX : null)
      })), (0, AX.c)("requestEmoteWheelPadCommit", (XX => {
        "pad" !== CX || XX && KX.current || DX()
      })), (0, AX.c)("appManagerUpdated|activeInputDevice", (XX => {
        null !== CX && "pad" === CX !== ("gamepad" === XX) && lX()
      })), (0, fX.useLayoutEffect)((() => (JX = CX, (0, iX.x)("emoteWheel", "pad" === CX), oX.j.ed(iX.p), () => {
        JX = null, (0, iX.x)("emoteWheel", !1), oX.j.ed(iX.p)
      })), [CX]), (0, AX.c)("requestEmoteWheelHoldRelease", (() => {
        "hold" === CX && DX()
      })), (0, AX.c)("requestEmoteWheelClose", (() => {
        null !== CX && lX()
      })), (0, AX.c)("appManagerUpdated|gameState", (XX => {
        "inGame" !== XX && lX()
      }));
      const IX = () => {
        (0, eX.p)() && lX()
      };
      if ((0, AX.c)("appManagerUpdated|openEverythingMenuName", IX), (0, AX.c)("appManagerUpdated|openInGameMenuName", IX), (0, AX.c)("pointerLockUpdate", (XX => {
          XX || "hold" !== CX || lX()
        })), (0, fX.useEffect)((() => {
          if (null === CX) return;
          const XX = XX => {
            "Escape" === XX.key && (XX.stopImmediatePropagation(), XX.preventDefault(), lX())
          };
          return document.addEventListener("keydown", XX, !0), () => {
            document.removeEventListener("keydown", XX, !0)
          }
        }), [CX, lX]), (0, aX.d)(!0, "click" === CX, "EmoteWheelOverlay"), (0, fX.useEffect)((() => {
          if ("hold" === CX) return hX.gameBridge.send("holdEmoteWheel", !0), () => {
            hX.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [CX]), (0, fX.useEffect)((() => {
          if ("hold" !== CX) return;
          const XX = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            RX = uX.p * XX,
            fX = uX.m * XX,
            aX = XX => {
              let CX = yX.current.x + XX.movementX,
                aX = yX.current.y + XX.movementY;
              const nX = Math.hypot(CX, aX);
              if (nX > RX) {
                const XX = RX / nX;
                CX *= XX, aX *= XX
              }
              yX.current = {
                x: CX,
                y: aX
              }, UX(function(XX, RX, CX, fX) {
                if (Math.hypot(XX, RX) < CX) return null;
                const aX = (0, uX.s)(XX, RX, cX.m);
                return null === fX[aX] ? null : aX
              }(CX, aX, fX, vX))
            };
          return document.addEventListener("mousemove", aX), () => {
            document.removeEventListener("mousemove", aX)
          }
        }), [CX, vX, UX]), null === CX) return null;
      const wX = "hold" === CX || "pad" === CX,
        HX = null !== bX ? vX[bX] : null,
        sX = null !== HX ? (0, LX.h)(HX).displayName : XX("emotes:pickEmote");
      return (0, ZX.jsx)("div", {
        className: QX()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === CX
        }),
        onMouseDown: XX => {
          XX.target === XX.currentTarget && lX()
        },
        children: (0, ZX.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * uX.p + "rem",
            height: 2 * uX.p + "rem"
          },
          children: [(0, ZX.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${uX.j} ${uX.j}`,
            children: [vX.map(((RX, CX) => {
              const fX = null !== RX,
                aX = wX && CX === bX;
              return (0, ZX.jsx)("path", {
                d: MX(CX),
                className: QX()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: aX,
                  EmoteWheelWedgeDisabled: !fX
                }),
                onClick: XX => {
                  XX.stopPropagation(), null !== RX && (XX => {
                    lX(), YX(XX)
                  })(RX)
                },
                "aria-label": null !== RX ? (0, LX.h)(RX).displayName : XX("emotes:emptySlot")
              }, CX)
            })), (0, ZX.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: uX.f,
              cy: uX.f,
              r: uX.i
            }), (0, ZX.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: uX.f,
              cy: uX.f,
              r: uX.g
            }), wX && null !== bX && (0, ZX.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: MX(bX)
            })]
          }), vX.map(((XX, RX) => {
            const CX = null !== XX,
              fX = wX && RX === bX,
              aX = (0, uX.t)(RX, cX.m),
              nX = uX.e * Math.cos(aX),
              AX = uX.e * Math.sin(aX);
            return (0, ZX.jsx)("div", {
              className: QX()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: fX,
                EmoteWheelSlotIconDisabled: !CX
              }),
              style: {
                left: `calc(50% + ${nX}rem)`,
                top: `calc(50% + ${AX}rem)`,
                backgroundImage: CX ? `url(${(0,WX.e)("emote",XX)})` : void 0
              },
              "aria-hidden": !0
            }, RX)
          })), (0, ZX.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: sX
          })]
        })
      })
    }))
  },
  5869: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => GX,
      i: () => uX,
      k: () => NX,
      l: () => TX
    });
    var fX = CX(58),
      aX = CX(5878),
      nX = CX(5026),
      AX = CX(1517),
      oX = CX(4226),
      iX = CX(1189),
      LX = CX.n(iX),
      cX = CX(1503),
      dX = CX(1926),
      hX = CX(5903),
      PX = CX(1373);

    function GX(XX) {
      let {
        label: RX,
        onClick: CX,
        checked: fX,
        circleInfoText: aX,
        className: oX,
        disabled: iX,
        note: cX
      } = XX;
      return (0, PX.jsxs)("div", {
        "aria-disabled": iX || void 0,
        "data-pad-focusable": !0,
        className: LX()("SettingBox CheckboxContainer", {
          [oX]: oX,
          SettingBoxDisabled: iX
        }),
        onClick: () => {
          iX || CX(!fX)
        },
        children: [(0, PX.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, PX.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, PX.jsx)(nX.c, {
              className: "SettingsCheckbox",
              checked: fX,
              disabled: iX,
              onChange: () => {}
            })
          }), (0, PX.jsxs)("div", {
            className: "CheckboxText",
            children: [RX, aX && (0, PX.jsx)("span", {
              onClick: XX => XX.stopPropagation(),
              children: (0, PX.jsx)(AX.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aX
              })
            })]
          })]
        }), cX && (0, PX.jsx)("div", {
          className: "SettingNote",
          children: cX
        })]
      })
    }

    function NX(XX) {
      let {
        name: RX,
        onChange: CX,
        min: aX,
        max: nX,
        step: oX,
        initValue: iX,
        circleInfoText: cX,
        format: dX,
        className: hX,
        padStep: GX,
        disabled: NX = !1,
        selectableMax: eX,
        cappedNote: bX,
        note: TX,
        onChangeComplete: uX
      } = XX;
      const [jX, SX] = (0, fX.useState)(iX), zX = (0, fX.useRef)(iX);
      (0, fX.useEffect)((() => {
        zX.current = iX, SX(iX)
      }), [iX]);
      const WX = void 0 !== eX && eX < nX,
        ZX = WX ? {
          "--slider-selectable": (eX - aX) / (nX - aX)
        } : void 0,
        JX = WX && bX ? bX : TX;
      return (0, PX.jsxs)("div", {
        className: LX()("SettingBox SettingsSliderDiv", {
          [hX]: hX,
          SettingBoxDisabled: NX,
          SliderCapped: WX
        }),
        style: ZX,
        children: [(0, PX.jsxs)("div", {
          className: "SliderText",
          children: [`${RX}: ${dX?dX(jX):jX}`, cX && (0, PX.jsx)(AX.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: cX
          })]
        }), (0, PX.jsx)("div", {
          className: "SliderDiv",
          children: (0, PX.jsx)(QX, {
            value: jX,
            min: aX,
            max: nX,
            step: oX,
            onChange: XX => {
              if (WX && XX >= eX && jX === eX) return;
              const RX = WX ? Math.min(XX, eX) : XX;
              zX.current = RX, SX(RX), CX(RX)
            },
            onChangeComplete: uX && (() => {
              uX(zX.current)
            }),
            format: dX,
            padStep: GX,
            disabled: NX
          })
        }), JX && (0, PX.jsx)("div", {
          className: "SettingNote",
          children: JX
        })]
      })
    }
    const eX = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function bX(XX) {
      var RX;
      return (null !== (RX = String(XX).split(".")[1]) && void 0 !== RX ? RX : "").length
    }

    function QX(XX) {
      let {
        value: RX,
        min: CX,
        max: nX,
        step: AX,
        onChange: oX,
        orientation: iX,
        reverse: LX,
        setIsChanging: cX,
        tooltip: dX,
        labels: GX,
        handleLabel: NX,
        format: QX,
        onChangeStart: TX,
        onChangeComplete: uX,
        padStep: jX,
        disabled: SX = !1
      } = XX;
      const zX = (0, fX.useRef)(null),
        WX = (0, fX.useRef)(null);
      (0, fX.useLayoutEffect)((() => {
        var XX, RX, CX;
        const fX = null !== (XX = null === (RX = zX.current) || void 0 === RX ? void 0 : RX.querySelector(".rangeslider")) && void 0 !== XX ? XX : null;
        null === fX || void 0 === fX || fX.setAttribute("data-pad-slider", ""), null === fX || void 0 === fX || fX.setAttribute("data-pad-focusable", ""), null === fX || void 0 === fX || null === (CX = fX.querySelector(".rangeslider__handle")) || void 0 === CX || CX.setAttribute("data-pad-slider-handle", ""), WX.current = fX
      }), []), (0, fX.useLayoutEffect)((() => {
        var XX, RX;
        SX ? null === (XX = WX.current) || void 0 === XX || XX.setAttribute("aria-disabled", "true") : null === (RX = WX.current) || void 0 === RX || RX.removeAttribute("aria-disabled")
      }), [SX]);
      const ZX = Math.max(bX(AX), bX(CX)),
        JX = XX => {
          if (XX >= nX) return nX;
          if (XX <= CX) return CX;
          const RX = Number((Math.round((XX - CX) / AX) * AX + CX).toFixed(ZX));
          return Math.min(nX, Math.max(CX, RX))
        },
        pX = (0, fX.useRef)(uX);
      pX.current = uX, (0, fX.useEffect)((() => {
        const XX = zX.current;
        if (!XX) return;
        const RX = XX => {
          var RX;
          eX.has(XX.key) && (null === (RX = pX.current) || void 0 === RX || RX.call(pX))
        };
        return XX.addEventListener("keyup", RX), () => {
          XX.removeEventListener("keyup", RX)
        }
      }), []);
      const BX = (0, fX.useRef)(!1);
      return (0, hX.e)(WX, {
        adjust: XX => {
          if (SX) return;
          const fX = null !== jX && void 0 !== jX ? jX : Math.max(AX, Math.round((nX - CX) / 20 / AX) * AX),
            aX = JX(RX + XX * fX * (LX ? -1 : 1));
          aX !== RX && (null === TX || void 0 === TX || TX(), oX(aX), null === uX || void 0 === uX || uX())
        },
        setFraction: XX => {
          if (SX) return;
          const fX = JX(CX + (LX ? 1 - XX : XX) * (nX - CX));
          fX !== RX && (BX.current || (BX.current = !0, null === TX || void 0 === TX || TX()), oX(fX))
        },
        endDrag: () => {
          BX.current && (BX.current = !1, null === uX || void 0 === uX || uX())
        }
      }), (0, PX.jsx)("div", {
        ref: zX,
        style: {
          display: "contents"
        },
        children: (0, PX.jsx)(aX.c, {
          value: RX,
          min: CX,
          max: nX,
          step: AX,
          onChange: XX => {
            oX(JX(XX))
          },
          orientation: iX,
          reverse: LX,
          tooltip: dX,
          labels: GX,
          handleLabel: NX,
          format: QX,
          onChangeStart: () => {
            null === TX || void 0 === TX || TX(), null === cX || void 0 === cX || cX(!0)
          },
          onChangeComplete: () => {
            null === cX || void 0 === cX || cX(!1), null === uX || void 0 === uX || uX()
          }
        })
      })
    }
    async function TX() {
      const XX = cX.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await XX.getResult() && (0, dX.reloadBloxd)()
    }

    function uX(XX) {
      let {
        label: RX,
        options: CX,
        value: fX,
        onChange: aX,
        circleInfoText: nX
      } = XX;
      return (0, PX.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, PX.jsxs)("div", {
          className: "SliderText",
          children: [RX, nX && (0, PX.jsx)(AX.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nX
          })]
        }), (0, PX.jsx)(oX.c, {
          ariaLabel: RX,
          options: CX,
          value: fX,
          onChange: aX
        })]
      })
    }
  },
  9916: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => nX
    });
    var fX = CX(2214);
    const aX = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      nX = XX => "string" === typeof XX.icon && "" !== XX.icon && "string" === typeof XX.keycode && aX.test(XX.keycode),
      AX = XX => "Space" === XX ? "_" : fX.g[XX]
  },
  9985: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(23);

    function aX() {
      return !fX.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  9994: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => oX,
      g: () => LX,
      i: () => iX,
      j: () => AX,
      m: () => aX,
      p: () => fX,
      q: () => GX,
      s: () => dX,
      t: () => cX,
      u: () => hX,
      w: () => PX
    });
    const fX = 14,
      aX = 6,
      nX = (fX + aX) / 2,
      AX = 200,
      oX = AX / 2,
      iX = AX / 2 - 1,
      LX = aX / fX * (AX / 2),
      cX = (XX, RX) => -Math.PI / 2 + 2 * XX * Math.PI / RX,
      dX = (XX, RX, CX) => {
        const fX = 2 * Math.PI / CX;
        return (Math.round((Math.atan2(RX, XX) + Math.PI / 2) / fX) % CX + CX) % CX
      },
      hX = .5,
      PX = (XX, RX, CX) => Math.hypot(XX.x, XX.y) < hX ? CX : dX(XX.x, XX.y, RX),
      GX = (XX, RX, CX, fX, aX) => {
        const nX = Math.PI / RX,
          AX = cX(XX, RX),
          oX = AX - nX,
          iX = AX + nX,
          LX = (XX, RX) => `${CX+XX*Math.cos(RX)} ${CX+XX*Math.sin(RX)}`;
        return [`M ${LX(fX,oX)}`, `L ${LX(aX,oX)}`, `A ${aX} ${aX} 0 0 1 ${LX(aX,iX)}`, `L ${LX(fX,iX)}`, `A ${fX} ${fX} 0 0 0 ${LX(fX,oX)}`, "Z"].join(" ")
      }
  },
  10030: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(58),
      aX = CX(9951),
      nX = CX(3460);

    function AX() {
      const XX = (0, nX.k)("shopInfo"),
        [, RX] = (0, fX.useState)((() => (0, aX.e)(XX)));
      return (0, nX.h)("shopInfo", (XX => {
        RX((0, aX.e)(XX))
      })), !(0, aX.e)(XX)
    }
  },
  9376: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => GX,
      b: () => AX,
      d: () => aX,
      h: () => nX,
      l: () => hX,
      o: () => dX,
      r: () => LX,
      u: () => oX,
      x: () => fX,
      z: () => PX
    });
    const fX = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      aX = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: fX
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      nX = {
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
      AX = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      oX = XX => {
        var RX;
        return null !== (RX = AX.find((RX => RX.includes(XX)))) && void 0 !== RX ? RX : [XX]
      },
      iX = Object.fromEntries(aX.flatMap((XX => {
        let {
          group: RX,
          actions: CX
        } = XX;
        return CX.map((XX => [XX, RX]))
      }))),
      LX = XX => iX[XX],
      cX = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      dX = XX => {
        var RX;
        return [LX(XX), ...null !== (RX = cX[XX]) && void 0 !== RX ? RX : []]
      },
      hX = new Set(["menu", "inventory", "keyboard"]),
      PX = {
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
      GX = new Set(["forward", "backward", "left", "right"])
  },
  9368: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => TX,
      E: () => JX,
      H: () => cX,
      J: () => ZX,
      K: () => VX,
      d: () => QX,
      f: () => jX,
      g: () => hX,
      j: () => PX,
      k: () => UX,
      m: () => BX,
      q: () => pX,
      u: () => uX,
      v: () => MX,
      z: () => WX
    });
    var fX = CX(9376),
      aX = CX(9381),
      nX = CX(9352),
      AX = CX(9394);
    const oX = XX => {
        var RX, CX;
        return null !== (RX = null === (CX = fX.b.find((RX => {
          let [CX] = RX;
          return CX === XX
        }))) || void 0 === CX ? void 0 : CX[1]) && void 0 !== RX ? RX : XX
      },
      iX = (XX, RX) => {
        var CX;
        const aX = oX(RX);
        return null !== (CX = XX[aX]) && void 0 !== CX ? CX : fX.h[aX]
      },
      LX = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((XX => {
        let [RX, CX] = XX;
        return [
          [RX, CX],
          [CX, RX]
        ]
      }))),
      cX = (XX, RX) => null !== XX && void 0 !== XX ? XX : "nintendo" === RX,
      dX = XX => cX((0, aX.i)().swapConfirmBack, (0, aX.l)()) && LX.get(XX) || XX,
      hX = XX => iX((0, aX.i)().bindings, dX(XX)),
      PX = XX => fX.h[oX(dX(XX))],
      GX = Object.keys(fX.h),
      NX = XX => "gameplay" === (0, fX.r)(XX) ? ["gameplay"] : (0, fX.o)(XX),
      eX = (XX, RX) => {
        const CX = NX(RX);
        return NX(XX).some((XX => CX.includes(XX)))
      },
      bX = (XX, RX, CX) => {
        const aX = iX(XX, RX),
          AX = new Set((0, fX.u)(RX)),
          LX = [...AX];
        for (let fX = LX.pop(); fX; fX = LX.pop())
          for (const RX of GX) {
            const nX = iX(XX, RX);
            AX.has(RX) || nX !== CX && nX !== aX || !eX(fX, RX) || (AX.add(RX), LX.push(RX))
          }
        const cX = {
          ...XX
        };
        for (const dX of AX) {
          const RX = iX(XX, dX) === aX ? CX : aX,
            AX = (0, fX.o)(dX).some((XX => fX.l.has(XX)));
          if ((0, nX.G)(RX) && AX) return null;
          cX[oX(dX)] = RX
        }
        for (const nX of Object.keys(cX)) cX[nX] === fX.h[nX] && delete cX[nX];
        return cX
      },
      QX = (XX, RX) => null !== bX((0, aX.i)().bindings, dX(XX), RX),
      TX = (XX, RX) => {
        if (hX(XX) === RX) return !0;
        const CX = bX((0, aX.i)().bindings, dX(XX), RX);
        return !!CX && ((0, aX.m)({
          bindings: CX
        }), !0)
      },
      uX = (XX, RX) => {
        const CX = (0, fX.u)(RX);
        return GX.filter((RX => oX(RX) === RX && !CX.includes(RX) && iX(XX, dX(RX)) !== hX(RX)))
      },
      jX = ["southpaw", "triggersSwapped"],
      SX = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      zX = XX => Object.keys(SX[XX]),
      WX = (XX, RX) => "southpaw" === XX ? RX.swapSticks : zX(XX).every((CX => iX(RX.bindings, CX) === SX[XX][CX])),
      ZX = (XX, RX) => {
        const CX = (0, aX.i)();
        let nX = CX.bindings;
        for (const aX of zX(XX)) {
          const CX = RX ? SX[XX][aX] : fX.h[aX];
          if (nX = bX(nX, aX, CX), !nX) return !1
        }
        return (0, aX.m)({
          swapSticks: "southpaw" === XX ? RX : CX.swapSticks,
          bindings: nX
        }), !0
      },
      JX = () => {
        (0, aX.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      pX = () => (0, aX.i)().swapSticks ? "RightStick" : "LeftStick",
      BX = () => (0, aX.i)().swapSticks ? "LeftStick" : "RightStick",
      VX = XX => (0, aX.i)().swapSticks && (0, nX.G)(XX),
      MX = XX => VX(XX) ? pX() : BX(),
      UX = XX => {
        if (fX.C.has(XX)) return pX();
        const RX = fX.z[XX];
        return RX && ("leaderboard" !== RX || (0, AX.e)(XX, (0, AX.c)())) ? hX(RX) : null
      }
  },
  9346: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      ControllerCategory: () => Wo,
      ControllerGlyph: () => Wa,
      ControllerRoot: () => zA,
      PadLobbyShortcuts: () => qA,
      PadSneakChip: () => MA,
      PadTooltip: () => FA,
      attachPressToContinue: () => OA,
      getBoundButton: () => cX.g,
      getControllerSettings: () => hX.i,
      getGlyphForNoaAction: () => cX.k,
      getInventoryCursorState: () => Jo,
      getMenuShortcutButton: () => IC,
      getPadGlyphIconName: () => pA,
      getPadGlyphIconUrl: () => BA,
      getPadRepeatTiming: () => NX.g,
      handOverPadFocus: () => Bo,
      hasActivePad: () => Zo,
      isPadSteppingSlots: () => po
    });
    const fX = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var aX = CX(1275),
      nX = CX(1549),
      AX = CX(9348),
      oX = CX(82),
      iX = CX(23),
      LX = CX(27),
      cX = CX(9368),
      dX = CX(9398),
      hX = CX(9381),
      PX = CX(9404),
      GX = CX(9352),
      NX = CX(9841),
      eX = CX(9845),
      bX = CX(1851);
    const QX = (XX, RX, CX) => Math.max(RX, Math.min(CX, XX)),
      TX = XX => Math.min(XX.width, XX.height) / 720,
      uX = XX => Math.max(.15, XX);
    class jX {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(XX, RX) {
        const CX = Math.hypot(XX.x, XX.y) >= (XX => Math.max(.3, XX))(RX);
        return this.locked ? (this.locked = CX, !1) : CX
      }
    }
    const SX = (XX, RX) => {
        const CX = QX(RX.dtMs, 0, 100),
          fX = CX / 1e3,
          aX = TX(RX.viewport) * (RX.cursorSpeedPercent / 100),
          nX = (0, GX.j)(RX.stick, uX(RX.moveDeadzone)),
          AX = Math.hypot(nX.x, nX.y),
          oX = ((XX, RX, CX) => {
            if (RX < .3) return 0;
            const fX = CX / 350;
            return RX >= .85 ? Math.min(1, XX + fX) : Math.max(0, XX - fX)
          })(XX.speedRamp, AX, CX);
        let iX = XX.x,
          LX = XX.y;
        if (AX > 0) {
          const XX = .45 + .55 * oX,
            CX = RX.context.overInteractive ? .45 : 1,
            cX = 1400 * (XX => {
              const RX = QX(XX, 0, 1);
              return .3 * RX + .7 * RX * RX
            })(AX) * aX * XX * CX;
          iX += nX.x / AX * cX * fX, LX += nX.y / AX * cX * fX
        }
        const cX = Math.hypot(RX.dpad.x, RX.dpad.y);
        if (cX > 0) {
          const XX = 500 * aX;
          iX += RX.dpad.x / cX * XX * fX, LX += RX.dpad.y / cX * XX * fX
        }
        const dX = RX.context.magnetTarget;
        if (dX && AX < .3 && 0 === cX) {
          const XX = ((XX, RX, CX, fX, aX) => {
            const nX = RX.x - XX.x,
              AX = RX.y - XX.y,
              oX = Math.hypot(nX, AX);
            if (0 === oX) return {
              x: 0,
              y: 0
            };
            const iX = Math.min(oX, aX * (1 - fX / .3));
            let LX = nX / oX * iX,
              cX = AX / oX * iX;
            if (fX > 0) {
              const XX = CX.x / fX,
                RX = CX.y / fX,
                aX = LX * XX + cX * RX;
              aX < 0 && (LX -= aX * XX, cX -= aX * RX)
            }
            return {
              x: LX,
              y: cX
            }
          })({
            x: iX,
            y: LX
          }, dX, nX, AX, 120 * TX(RX.viewport) * fX);
          iX += XX.x, LX += XX.y
        }
        return {
          x: QX(iX, 0, Math.max(0, RX.viewport.width - 1)),
          y: QX(LX, 0, Math.max(0, RX.viewport.height - 1)),
          speedRamp: oX
        }
      },
      zX = XX => {
        const RX = (0, GX.j)(XX, .2);
        return 0 !== RX.x || 0 !== RX.y
      },
      WX = (XX, RX) => {
        const CX = (0, GX.j)(XX, .2),
          fX = Math.hypot(CX.x, CX.y);
        if (0 === fX) return {
          x: 0,
          y: 0
        };
        const aX = fX * fX * 1600,
          nX = QX(RX, 0, 100) / 1e3;
        return {
          x: CX.x / fX * aX * nX,
          y: CX.y / fX * aX * nX
        }
      },
      ZX = (XX, RX) => "y" === RX ? XX.scrollHeight > XX.clientHeight + 1 : XX.scrollWidth > XX.clientWidth + 1,
      JX = (XX, RX) => {
        if (!ZX(XX, RX)) return !1;
        const CX = getComputedStyle(XX),
          fX = "y" === RX ? CX.overflowY : CX.overflowX;
        return "auto" === fX || "scroll" === fX
      },
      pX = (XX, RX, CX) => {
        for (let nX = XX instanceof HTMLElement ? XX : null !== (fX = null === XX || void 0 === XX ? void 0 : XX.parentElement) && void 0 !== fX ? fX : null; nX; nX = nX.parentElement) {
          var fX;
          if (JX(nX, RX)) return nX;
          if (nX === CX) return null
        }
        if (CX) return null;
        const aX = document.scrollingElement;
        return aX instanceof HTMLElement && ZX(aX, RX) ? aX : null
      },
      BX = new WeakMap,
      VX = (XX, RX) => {
        const CX = performance.now(),
          fX = BX.get(XX);
        if (fX && fX.axis === RX && CX - fX.atMs < 500 && (!fX.container || fX.container.isConnected)) return fX.container;
        const aX = MX(XX, RX);
        return BX.set(XX, {
          axis: RX,
          atMs: CX,
          container: aX
        }), aX
      },
      MX = (XX, RX) => {
        let CX = JX(XX, RX) ? XX : null,
          fX = CX ? CX.clientWidth * CX.clientHeight : 0;
        for (const aX of XX.querySelectorAll("*")) {
          const XX = aX.clientWidth * aX.clientHeight;
          XX > fX && JX(aX, RX) && (CX = aX, fX = XX)
        }
        return CX
      },
      UX = (XX, RX, CX) => "y" === RX ? CX < 0 ? XX.scrollTop > 0 : XX.scrollTop + XX.clientHeight < XX.scrollHeight - 1 : CX < 0 ? XX.scrollLeft > 0 : XX.scrollLeft + XX.clientWidth < XX.scrollWidth - 1,
      FX = (XX, RX, CX) => {
        "y" === RX ? XX.scrollBy({
          top: CX,
          behavior: "instant"
        }) : XX.scrollBy({
          left: CX,
          behavior: "instant"
        })
      },
      xX = XX => {
        if (!XX || XX === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const RX = XX.getBoundingClientRect(),
          CX = Math.max(0, RX.left),
          fX = Math.max(0, RX.top);
        return new DOMRect(CX, fX, Math.min(window.innerWidth, RX.right) - CX, Math.min(window.innerHeight, RX.bottom) - fX)
      },
      yX = (XX, RX) => XX.left < RX.right && RX.left < XX.right && XX.top < RX.bottom && RX.top < XX.bottom;
    var kX = CX(58),
      mX = CX(1189),
      vX = CX.n(mX),
      KX = CX(1373);
    let qX = 0,
      lX = !1;
    class YX {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(XX) {
        this.element = XX, this.shownKey = "", this.gap = null
      }
      show(XX) {
        const RX = this.element;
        if (!RX) return;
        const CX = XX ? this.keepOnScreen(RX, XX) : null,
          fX = CX ? `${CX.left},${CX.top},${CX.width},${CX.height}` : "";
        if (fX === this.shownKey) return;
        const aX = "" === this.shownKey;
        this.shownKey = fX, RX.classList.toggle("Visible", null !== CX), CX && (RX.classList.toggle("Snap", aX), RX.style.width = `${CX.width}px`, RX.style.height = `${CX.height}px`, RX.style.transform = `translate(${CX.left}px, ${CX.top}px)`, aX && (RX.offsetWidth, RX.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(XX, RX) {
        var CX;
        const fX = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!lX){lX=!0;const XX=document.createElement("div");XX.setAttribute("aria-hidden","true"),XX.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(XX),new ResizeObserver((()=>{qX++})).observe(XX)}return String(qX)})()}`;
        (null === (CX = this.gap) || void 0 === CX ? void 0 : CX.key) !== fX && (this.gap = {
          px: parseFloat(getComputedStyle(XX).paddingLeft) || 0,
          key: fX
        });
        const aX = this.gap.px + 2,
          nX = Math.max(RX.left, aX),
          AX = Math.max(RX.top, aX),
          oX = Math.min(RX.left + RX.width, window.innerWidth - aX),
          iX = Math.min(RX.top + RX.height, window.innerHeight - aX);
        return oX <= nX || iX <= AX ? RX : {
          left: nX,
          top: AX,
          width: oX - nX,
          height: iX - AX
        }
      }
    }
    const DX = XX => {
      let {
        placer: RX,
        className: CX
      } = XX;
      const fX = (0, kX.useCallback)((XX => {
        RX.setElement(XX)
      }), [RX]);
      return (0, KX.jsx)("div", {
        ref: fX,
        className: vX()("PadReticle", CX),
        "aria-hidden": !0
      })
    };
    var IX = CX(9852);
    const wX = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const HX = new class {
      constructor() {
        this.state = wX, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(XX) {
        if (RX = this.state, CX = XX, (RX.visible || CX.visible) && (RX.visible !== CX.visible || RX.x !== CX.x || RX.y !== CX.y || RX.pressed !== CX.pressed)) {
          var RX, CX;
          this.state = XX;
          for (const RX of this.listeners) RX(XX)
        }
      }
      hide() {
        this.set(wX)
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
    };
    var sX = CX(9857);
    const OX = (XX, RX) => {
        let {
          kind: CX,
          holding: fX,
          hasPress: aX,
          hasBack: nX,
          slotHasItem: AX
        } = RX;
        switch (XX) {
          case "primary":
            return "slot" === CX ? "slotPrimary" : "recipe" === CX || "button" === CX ? aX ? "pressPrimary" : "click" : "textField" === CX ? "openKeyboard" : null;
          case "secondary":
            return "slot" === CX ? "slotSecondary" : "button" !== CX && "recipe" !== CX || !aX ? null : "pressSecondary";
          case "quickMove":
            return "slot" === CX && AX ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === CX && AX && !fX ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return fX ? "cancel" : nX ? "pressBack" : "close"
        }
      },
      gX = XX => {
        const RX = [];
        if (XX.hotbarPicking) return RX.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), RX.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), RX;
        if (XX.holding) "slot" === XX.kind ? (RX.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), RX.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === XX.kind && RX.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), RX.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), RX.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), XX.openButtonCloses && RX.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var CX;
          "slot" === XX.kind && XX.slotHasItem ? (RX.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), RX.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), RX.push({
            actions: ["inventoryQuickMove"],
            labelKey: XX.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), RX.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), RX.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== XX.kind && "recipe" !== XX.kind || !XX.pressHints ? "button" === XX.kind || "recipe" === XX.kind ? RX.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === XX.kind && RX.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (XX.pressHints.primary && RX.push({
            actions: ["inventoryPrimary"],
            labelKey: XX.pressHints.primary
          }), XX.pressHints.secondary && RX.push({
            actions: ["inventorySecondary"],
            labelKey: XX.pressHints.secondary
          }));
          const fX = null === (CX = XX.pressHints) || void 0 === CX ? void 0 : CX.back;
          fX && RX.push({
            actions: ["inventoryClose"],
            labelKey: fX
          });
          const aX = [];
          XX.openButtonCloses && aX.push("inventory"), fX || aX.push("inventoryClose"), aX.length > 0 && RX.push({
            actions: aX,
            labelKey: "inventoryClose"
          })
        }
        return RX.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), XX.hasCategories ? RX.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : XX.hasList && RX.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), RX
      };
    var EX = CX(9859),
      tX = CX(3403);
    class rX {
      constructor(XX) {
        this.probes = XX, this.byContainer = new Map, this.byParent = new Map
      }
      find(XX, RX) {
        const CX = pX(XX, "y", RX);
        if (!CX) return null;
        let fX = this.byContainer.get(CX);
        return fX || (this.probes.push({
          element: CX,
          rect: fR(CX.getBoundingClientRect())
        }), fX = {
          container: CX,
          box: xX(CX),
          group: CR(CX)
        }, this.byContainer.set(CX, fX)), fX
      }
      findForParent(XX, RX) {
        let CX = this.byParent.get(XX);
        return void 0 === CX && (CX = this.find(XX, RX), this.byParent.set(XX, CX)), CX
      }
    }
    const XR = new WeakMap;
    let RR = 0;
    const CR = XX => {
        let RX = XR.get(XX);
        return RX || (RX = "el:" + RR++, XR.set(XX, RX)), RX
      },
      fR = XX => ({
        left: XX.left,
        top: XX.top,
        width: XX.width,
        height: XX.height
      }),
      aR = XX => XX.width > 0 && XX.height > 0,
      nR = (XX, RX) => aR(XX) && XX.left + XX.width > 0 && XX.top + XX.height > 0 && XX.left < RX.width && XX.top < RX.height,
      AR = (XX, RX, CX) => {
        const fX = XX.top + XX.height / 2;
        return nR(XX, RX) && (!CX || fX >= CX.top && fX <= CX.bottom)
      },
      oR = XX => ({
        x: XX.left + XX.width / 2,
        y: XX.top + XX.height / 2
      }),
      iR = (XX, RX, CX) => XX < 0 ? CX >= 0 ? 0 : RX - 1 : ((XX + CX) % RX + RX) % RX,
      LR = XX => "Left" === XX || "Right" === XX,
      cR = (XX, RX, CX) => {
        const fX = LR(CX),
          aX = fX ? XX.top : XX.left,
          nX = fX ? XX.height : XX.width,
          AX = fX ? RX.top : RX.left,
          oX = fX ? RX.height : RX.width,
          iX = Math.max(0, Math.max(AX - (aX + nX), aX - (AX + oX)));
        return nX > 1.5 * oX ? {
          gap: iX,
          offset: Math.max(0, AX - aX) + .1 * Math.max(0, aX - AX)
        } : {
          gap: iX,
          offset: Math.abs(AX + oX / 2 - (aX + nX / 2))
        }
      },
      dR = (XX, RX, CX) => {
        const fX = ((XX, RX, CX) => {
          const fX = oR(XX),
            aX = oR(RX),
            nX = LR(CX) ? Math.min(XX.width, RX.width) / 4 : Math.min(XX.height, RX.height) / 4;
          switch (CX) {
            case "Right":
              return aX.x - fX.x >= nX ? Math.max(0, RX.left - (XX.left + XX.width)) : null;
            case "Left":
              return fX.x - aX.x >= nX ? Math.max(0, XX.left - (RX.left + RX.width)) : null;
            case "Down":
              return aX.y - fX.y >= nX ? Math.max(0, RX.top - (XX.top + XX.height)) : null;
            case "Up":
              return fX.y - aX.y >= nX ? Math.max(0, XX.top - (RX.top + RX.height)) : null
          }
        })(XX, RX, CX);
        if (null === fX) return null;
        const aX = cR(XX, RX, CX);
        return fX + 3 * aX.gap + .5 * aX.offset
      },
      hR = (XX, RX) => RX.visible || null !== RX.scrollGroup && RX.scrollGroup === XX.scrollGroup,
      PR = (XX, RX, CX, fX) => {
        let aX = null,
          nX = 1 / 0;
        for (const AX of RX) {
          if (AX.key === XX.key || !hR(XX, AX) || !fX(AX)) continue;
          const RX = dR(XX.rect, AX.rect, CX);
          null !== RX && RX < nX && (aX = AX, nX = RX)
        }
        return aX
      },
      GR = (XX, RX, CX) => {
        const fX = PR(XX, RX, CX, (() => !0));
        if (!fX || LR(CX) || null === XX.scrollGroup || fX.scrollGroup === XX.scrollGroup) return fX;
        const aX = PR(XX, RX, CX, (RX => 0 === cR(XX.rect, RX.rect, CX).gap));
        return null !== aX && void 0 !== aX ? aX : fX
      },
      NR = (XX, RX, CX) => {
        let fX = null,
          aX = 1 / 0;
        for (const nX of RX) {
          if (!nX.visible || CX && !CX(nX)) continue;
          const RX = oR(nX.rect),
            AX = Math.hypot(RX.x - XX.x, RX.y - XX.y);
          AX < aX && (fX = nX, aX = AX)
        }
        return fX
      },
      eR = XX => {
        const {
          rect: RX,
          clip: CX
        } = XX;
        if (!CX) return RX;
        const fX = Math.max(RX.left, CX.left),
          aX = Math.max(RX.top, CX.top);
        return {
          left: fX,
          top: aX,
          width: Math.min(RX.left + RX.width, CX.left + CX.width) - fX,
          height: Math.min(RX.top + RX.height, CX.top + CX.height) - aX
        }
      },
      bR = (XX, RX) => RX.x >= XX.left && RX.x < XX.left + XX.width && RX.y >= XX.top && RX.y < XX.top + XX.height,
      QR = (XX, RX) => {
        let CX = null,
          fX = 1 / 0;
        for (const aX of RX) {
          const RX = eR(aX);
          (aX.visible || aX.clip) && bR(RX, XX) && (RX.width * RX.height < fX && (CX = aX, fX = RX.width * RX.height))
        }
        return CX
      },
      TR = XX => {
        let RX = null;
        for (const CX of XX) {
          if (!CX.visible) continue;
          if (!RX) {
            RX = CX;
            continue
          }
          const XX = Math.min(RX.rect.height, CX.rect.height) / 2,
            fX = CX.rect.top - RX.rect.top;
          (fX < -XX || Math.abs(fX) <= XX && CX.rect.left < RX.rect.left) && (RX = CX)
        }
        return RX
      },
      uR = (XX, RX, CX, fX, aX) => {
        const nX = aX % RX,
          AX = Math.floor(aX / RX);
        return {
          left: XX.left + nX * CX,
          top: XX.top + AX * fX,
          width: XX.width,
          height: XX.height
        }
      },
      jR = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      SR = ".LazyLoadedItemWrapper",
      zR = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      WR = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      ZR = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      JR = XX => XX.hasAttribute("data-inven-idx") ? "slot" : XX.hasAttribute("data-recipe-key") ? "recipe" : XX.hasAttribute("data-craft-ingredient") || (0, tX.w)(XX) ? "info" : (0, IX.L)(XX) ? "textField" : "button",
      pR = (XX, RX) => "slot" === RX ? Number(XX.getAttribute("data-inven-idx")) : null,
      BR = XX => XX.matches(SR) ? XX.querySelector(zR) : XX,
      VR = XX => {
        var RX, CX;
        return {
          element: XX,
          recipe: null !== (RX = XX && (null === (CX = BR(XX)) || void 0 === CX ? void 0 : CX.getAttribute("data-recipe-key"))) && void 0 !== RX ? RX : null
        }
      },
      MR = XX => {
        const RX = BR(XX);
        if (!RX) return {
          kind: "pending",
          idx: null
        };
        const CX = JR(RX);
        return {
          kind: CX,
          idx: pR(RX, CX)
        }
      },
      UR = XX => {
        const RX = [];
        for (const [CX, fX] of WR) {
          XX.matches(fX) && RX.push([CX, XX]);
          for (const aX of XX.querySelectorAll(fX)) RX.push([CX, aX])
        }
        return RX
      },
      FR = (XX, RX) => {
        for (const [CX, fX] of XX)
          if (fX.contains(RX)) return CX;
        return "other"
      },
      xR = (XX, RX, CX, fX, aX, nX, AX, oX) => {
        var iX;
        const LX = XX.children,
          cX = fR(LX[0].getBoundingClientRect()),
          dX = [{
            element: LX[0],
            rect: cX
          }];
        if (nX.push(dX[0]), 0 === cX.width || 0 === cX.height) return;
        let hX = 1;
        for (; hX < LX.length && Math.abs(LX[hX].getBoundingClientRect().top - cX.top) < 1;) hX++;
        const PX = XX => {
            const RX = {
              element: LX[XX],
              rect: fR(LX[XX].getBoundingClientRect())
            };
            return nX.push(RX), dX.push(RX), RX.rect
          },
          GX = hX > 1 ? PX(1).left - cX.left : cX.width,
          NX = LX.length > hX ? PX(hX).top - cX.top : cX.height,
          eX = AX.find(XX, RX);
        let bX = null;
        if (eX) {
          var QX;
          const {
            container: XX,
            box: RX
          } = eX;
          bX = null !== (QX = oX.get(XX)) && void 0 !== QX ? QX : null, bX || (bX = {
            top: XX.scrollTop,
            left: XX.scrollLeft,
            box: RX,
            viewport: fX,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, oX.set(XX, bX)), bX.probes.push(...dX)
        }
        const TX = aX.length;
        for (let zX = 0; zX < LX.length; zX++) {
          var uX, jX, SX;
          const XX = LX[zX],
            RX = uR(cX, hX, GX, NX, zX),
            nX = XX.firstElementChild ? XX.querySelector(zR) : null,
            AX = nX ? JR(nX) : "pending";
          aX.push({
            key: CR(XX),
            rect: RX,
            panel: CX,
            scrollGroup: null !== (uX = null === eX || void 0 === eX ? void 0 : eX.group) && void 0 !== uX ? uX : null,
            visible: AR(RX, fX, null === eX || void 0 === eX ? void 0 : eX.box),
            clip: null !== (jX = null === eX || void 0 === eX ? void 0 : eX.box) && void 0 !== jX ? jX : null,
            element: XX,
            kind: AX,
            idx: nX ? pR(nX, AX) : null,
            scrollContainer: null !== (SX = null === eX || void 0 === eX ? void 0 : eX.container) && void 0 !== SX ? SX : null
          })
        }
        null === (iX = bX) || void 0 === iX || iX.targets.push(...aX.slice(TX))
      },
      yR = XX => XX instanceof Element && null !== XX.closest(SR),
      kR = XX => null !== XX.scrollContainer && yR(XX.element);
    class mR {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(XX, RX, CX, fX) {
        this.latched = {
          source: XX,
          focusKey: RX,
          sinceMs: CX,
          hold: {
            id: ++this.presses,
            holdMs: fX
          }
        }
      }
      update(XX, RX, CX) {
        const fX = this.latched;
        return fX ? XX && RX === fX.focusKey ? CX - fX.sinceMs < fX.hold.holdMs ? null : (this.latched = null, fX.source) : (this.latched = null, null) : null
      }
      getHold() {
        var XX, RX;
        return null !== (XX = null === (RX = this.latched) || void 0 === RX ? void 0 : RX.hold) && void 0 !== XX ? XX : null
      }
      reset() {
        this.latched = null
      }
    }
    var vR = CX(9864);
    const KR = {
        kind: "none"
      },
      qR = XX => ({
        x: XX.clientX,
        y: XX.clientY
      }),
      lR = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class YR {
      constructor() {
        this.hovered = KR, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(XX, RX, CX, fX, aX) {
        const nX = null !== RX ? {
            kind: "slot",
            idx: RX
          } : CX ? {
            kind: "element",
            element: CX
          } : KR,
          AX = `${aX}|${Math.round(fX.clientX)},${Math.round(fX.clientY)}`,
          oX = (iX = this.hovered, LX = nX, "slot" === iX.kind && "slot" === LX.kind ? iX.idx === LX.idx : "element" === iX.kind && "element" === LX.kind ? iX.element === LX.element : iX.kind === LX.kind);
        var iX, LX;
        if (oX && AX === this.signature) return;
        const cX = !oX || aX !== this.holding || "" === this.signature;
        this.signature = AX, this.holding = aX, this.lastPoint = fX;
        const dX = this.hovered;
        if (this.hovered = nX, "slot" === nX.kind) return this.leaveElement(dX, null, fX), void(cX ? XX.hover(nX.idx, fX) : XX.moveTo(fX));
        if (oX) return void("element" === nX.kind ? (0, IX.s)(nX.element, nX.element, qR(fX)) : XX.hover(null, fX));
        XX.hover(null, fX);
        const hX = "element" === nX.kind ? nX.element : null;
        "element" === dX.kind ? (0, IX.s)(dX.element, hX, qR(fX)) : hX && (0, IX.s)(null, hX, qR(fX))
      }
      invalidate() {
        this.signature = ""
      }
      clear(XX) {
        const RX = this.hovered;
        this.hovered = KR, this.signature = "", "none" !== RX.kind && (this.leaveElement(RX, null, this.lastPoint), XX && "slot" === RX.kind && XX.hover(null, this.lastPoint))
      }
      leaveElement(XX, RX, CX) {
        "element" === XX.kind && (0, IX.s)(XX.element, RX, qR(CX))
      }
    }
    class DR {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(XX, RX) {
        zX(XX) && (this.lastTiltedMs = RX)
      }
      allowsClick(XX) {
        return XX - this.lastTiltedMs > 150
      }
    }
    class IR {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(XX) {
        return 0 !== (0, GX.j)(XX, .2).y
      }
      step(XX, RX, CX) {
        XX !== this.container && (this.container = XX, this.remainder = 0);
        const fX = WX(RX, CX).y;
        if (0 === fX) return this.remainder = 0, !1;
        const aX = this.remainder + fX,
          nX = Math.trunc(aX);
        if (this.remainder = aX - nX, 0 === nX) return !1;
        const AX = XX.scrollTop;
        return XX.scrollTop = AX + nX, XX.scrollTop !== AX
      }
      current() {
        var XX;
        return null !== (XX = this.container) && void 0 !== XX && XX.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var wR = CX(9871);
    const HR = "[data-pad-inventory-default]",
      sR = ".HotBarGameItemsContainer .InvenItem.Selected",
      OR = {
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
      gR = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      ER = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      tR = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      rR = [...ER, ...tR],
      XC = () => {
        return XX = (0, cX.g)("inventory"), !rR.map(cX.g).includes(XX) && !(0, GX.G)(XX);
        var XX
      },
      RC = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      CC = (XX, RX) => {
        const CX = !(null === RX || void 0 === RX || !RX.isHolding());
        return function(XX, RX) {
          const CX = XX.find((XX => XX.visible && RX(XX)));
          if (CX) return CX;
          for (var fX = arguments.length, aX = new Array(fX > 2 ? fX - 2 : 0), nX = 2; nX < fX; nX++) aX[nX - 2] = arguments[nX];
          for (const AX of aX) {
            const RX = TR(XX.filter(AX));
            if (RX) return RX
          }
          return TR(XX)
        }(XX, (XX => {
          const {
            element: RX
          } = XX;
          return RX.matches(HR) || null !== RX.querySelector(HR) || RX.matches(sR)
        }), (XX => "slot" === XX.kind ? CX || null !== XX.idx && !(null === RX || void 0 === RX || !RX.hasItemAt(XX.idx)) : "recipe" === XX.kind || "pending" === XX.kind), (XX => "slot" === XX.kind || "button" === XX.kind))
      };
    class fC {
      constructor() {
        this.set = null, this.observer = new MutationObserver((XX => {
          XX.some((XX => !yR(XX.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = XX => {
          this.scrolled(XX.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const XX = [],
              RX = [];
            let CX = !1;
            const fX = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              aX = new Map,
              nX = new rX(RX);
            for (const dX of document.querySelectorAll(jR)) {
              const cX = UR(dX);
              CX ||= null !== dX.querySelector(".CreativeCategoryTab");
              for (const CX of dX.querySelectorAll(`${SR}:first-child`)) {
                const AX = CX.parentElement;
                xR(AX, dX, FR(cX, AX), fX, XX, RX, nX, aX)
              }
              for (const CX of dX.querySelectorAll(zR)) {
                var AX, oX, iX, LX;
                if (CX.closest(SR) || CX.closest("[data-pad-ignore]")) continue;
                const hX = null === (AX = CX.parentElement) || void 0 === AX ? void 0 : AX.closest(zR);
                if (hX && dX.contains(hX)) continue;
                const PX = JR(CX),
                  GX = pR(CX, PX);
                if (-1 === GX) continue;
                const NX = fR(CX.getBoundingClientRect());
                RX.push({
                  element: CX,
                  rect: NX
                });
                const eX = nX.findForParent(CX.parentElement, dX),
                  bX = eX && !aX.has(eX.container) ? eX : null;
                (bX ? aR(NX) : nR(NX, fX)) && XX.push({
                  key: CR(CX),
                  rect: NX,
                  panel: FR(cX, CX),
                  scrollGroup: null !== (oX = null === bX || void 0 === bX ? void 0 : bX.group) && void 0 !== oX ? oX : null,
                  visible: AR(NX, fX, null === bX || void 0 === bX ? void 0 : bX.box),
                  clip: null !== (iX = null === bX || void 0 === bX ? void 0 : bX.box) && void 0 !== iX ? iX : null,
                  element: CX,
                  kind: PX,
                  idx: GX,
                  scrollContainer: null !== (LX = null === bX || void 0 === bX ? void 0 : bX.container) && void 0 !== LX ? LX : null
                })
              }
            }
            for (const [dX, hX] of aX) hX.holdsOthers = RX.some((XX => XX.element !== dX && dX.contains(XX.element) && !XX.element.closest(SR)));
            const cX = new Map;
            for (const dX of XX) cX.set(dX.element, dX);
            return {
              targets: XX,
              byElement: cX,
              hasCategories: CX,
              probes: RX,
              scrollers: aX
            }
          })(), this.observer.disconnect();
          for (const XX of document.querySelectorAll(jR)) this.observer.observe(XX, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(XX) {
        !this.set || XX instanceof Element && ((XX, RX) => {
          const CX = XX.scrollers.get(RX);
          if (!CX || CX.holdsOthers || RX.scrollLeft !== CX.left) return !1;
          const fX = RX.scrollTop - CX.top;
          if (0 === fX) return !0;
          CX.top = RX.scrollTop;
          for (const aX of CX.probes) aX.rect.top -= fX;
          for (const aX of CX.targets) aX.rect.top -= fX, aX.visible = AR(aX.rect, CX.viewport, CX.box);
          return !0
        })(this.set, XX) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((XX => {
          return RX = XX.rect, CX = XX.element.getBoundingClientRect(), !(RX.left === CX.left && RX.top === CX.top && RX.width === CX.width && RX.height === CX.height);
          var RX, CX
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const aC = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(GX.A.map((XX => [XX, (0, NX.c)(GX.C)]))), this.stickRepeat = new GX.b((0, NX.c)(GX.bb)), this.pageUpTimer = (0, NX.c)(GX.X), this.pageDownTimer = (0, NX.c)(GX.X), this.stickGate = new jX, this.pointer = null, this.activePress = null, this.dropLatch = new mR, this.scroller = new IR, this.scrollStickClick = new DR, this.hover = new YR, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new YX, this.targets = new fC, this.hasCategories = !1, this.wasShowing = !1, this.state = vR.d, this.isActive = () => (0, EX.i)(), this.isShowing = () => "inventory" === dX.b.getActiveConsumerName() && (0, PX.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, EX.f)()), (0, EX.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var XX;
            this.reopenSlotIdx = null !== (XX = this.focused ? MR(this.focused).idx : null) && void 0 !== XX ? XX : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, EX.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = XX => {
            (0, oX.unstable_batchedUpdates)((() => {
              this.frame(XX)
            }))
          }, this.shouldBlockRealPointer = XX => XX.isTrusted && !(0, bX.p)(XX) && this.isShowing(), this.noteRealPointer = XX => {
            XX instanceof MouseEvent && XX.isTrusted && !(0, bX.p)(XX) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = XX.clientX, this.lastRealPointer.y = XX.clientY)
          }, this.wakePressActs = XX => {
            var RX;
            return XX === (0, cX.g)("inventoryClose") ? !(null !== (RX = (0, EX.f)()) && void 0 !== RX && RX.isHolding()) : !(XX !== (0, cX.g)("inventory") || !XC()) || ((0, GX.G)(XX) ? this.isNavButton(XX) : tR.some((RX => (0, cX.g)(RX) === XX)))
          }
        }
        frame(XX) {
          var RX, CX, fX, aX, nX;
          const AX = (0, EX.f)();
          if (!(0, PX.l)()) return void(this.wasShowing && (this.endInteraction(AX), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), XX.wokeDevice && this.focusWakePointer(!(null === AX || void 0 === AX || !AX.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, hX.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const oX = performance.now();
          this.handleNavigation(XX, oX), this.handlePanels(XX), this.handlePaging(XX, oX), this.handleScroll(XX), this.handleButtons(XX, oX, AX), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const iX = this.ensureFocus(),
            LX = this.focusContext(AX);
          this.ring.show(iX);
          const dX = "slot" === LX.kind ? LX.idx : null,
            GX = null !== (RX = null === (CX = LX.actionElement) || void 0 === CX ? void 0 : CX.querySelector(".DoCraftItem")) && void 0 !== RX ? RX : LX.actionElement;
          this.pointer ? (this.hover.sync(AX, dX, GX, ((XX, RX) => {
            const CX = RX ? lR() : 0;
            return {
              clientX: XX.x - CX,
              clientY: XX.y - CX
            }
          })(this.pointer, LX.holding), LX.holding), HX.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: XX.isHeld((0, cX.g)("inventoryPrimary"))
          })) : iX && this.focused && this.hover.sync(AX, dX, GX, ((XX, RX) => {
            if (!RX) return {
              clientX: XX.left + XX.width - 10,
              clientY: XX.top + XX.height / 2 - 10
            };
            const CX = lR();
            return {
              clientX: XX.left + XX.width / 2 - CX,
              clientY: XX.top + XX.height / 2 - CX
            }
          })(iX, LX.holding), LX.holding), this.publishState({
            showing: !0,
            kind: LX.kind,
            holding: LX.holding,
            slotHasItem: LX.slotHasItem,
            pressHints: null !== (fX = null === (aX = LX.press) || void 0 === aX ? void 0 : aX.hints) && void 0 !== fX ? fX : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && kR(this.focusTarget),
            openButtonCloses: XC(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === LX.kind && !(null === (nX = LX.actionElement) || void 0 === nX || !nX.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(XX) {
          var RX;
          const CX = (0, PX.e)();
          if (!CX) return;
          this.targets.revalidate();
          const fX = this.getTargets().targets;
          this.setFocus(null !== (RX = QR(CX, fX)) && void 0 !== RX ? RX : XX ? NR(CX, fX, (XX => {
            let {
              rect: RX
            } = XX;
            const fX = Math.max(RX.left - CX.x, 0, CX.x - (RX.left + RX.width)),
              aX = Math.max(RX.top - CX.y, 0, CX.y - (RX.top + RX.height));
            return Math.hypot(fX, aX) <= Math.min(RX.width, RX.height) / 2
          })) : null, !1), "cursor" === (0, hX.i)().inventoryNavigation && (this.pointer = {
            x: CX.x,
            y: CX.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const XX = this.lastRealPointer;
          if (!XX || "keyboardMouse" !== iX.d.get("activeInputDevice")) return;
          const RX = document.elementFromPoint(XX.x, XX.y);
          RX && (0, IX.s)(null, RX, XX)
        }
        endInteraction(XX) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const RX of this.dpadTimers.values()) RX.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(XX), this.ring.hide(), this.releasePointer(), this.publishState(vR.d)
        }
        getTargets() {
          const XX = this.targets.get();
          return this.hasCategories = XX.hasCategories, XX
        }
        currentTarget() {
          var XX;
          return this.focused && null !== (XX = this.getTargets().byElement.get(this.focused)) && void 0 !== XX ? XX : null
        }
        readFocusRect() {
          const XX = this.focused;
          if (null === XX || void 0 === XX || !XX.isConnected || !XX.closest(jR)) return null;
          const RX = XX.getBoundingClientRect();
          return RX.width > 0 && RX.height > 0 ? {
            left: RX.left,
            top: RX.top,
            width: RX.width,
            height: RX.height
          } : null
        }
        ensureFocus() {
          const XX = this.readFocusRect();
          if (XX || this.pointer) return XX;
          const {
            targets: RX,
            byElement: CX
          } = this.getTargets();
          let fX = null,
            aX = !1;
          if (this.lastRect) fX = NR(oR(this.lastRect), RX);
          else {
            var nX, AX;
            const XX = ((XX, RX) => {
                const CX = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return CX ? CC(XX.filter((XX => CX.contains(XX.element))), RX) : null
              })(RX, (0, EX.f)()),
              oX = RX.find((XX => null !== XX.idx && XX.idx === this.reopenSlotIdx)),
              iX = document.querySelector(sR);
            aX = null !== XX || void 0 !== oX, fX = null !== (nX = null !== (AX = null !== XX && void 0 !== XX ? XX : oX) && void 0 !== AX ? AX : iX && CX.get(iX)) && void 0 !== nX ? nX : TR(RX)
          }
          return this.setFocus(fX, aX), this.lastRect
        }
        setFocus(XX) {
          let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          XX && (this.focused = XX.element, this.focusTarget = XX, this.panelMemory.set(XX.panel, XX.element), RX && XX.scrollContainer && ((XX, RX) => {
            const CX = XX.getBoundingClientRect(),
              fX = xX(RX),
              aX = RX.scrollTop;
            return CX.top < fX.top ? RX.scrollTop -= fX.top - CX.top : CX.bottom > fX.bottom && (RX.scrollTop += CX.bottom - fX.bottom), RX.scrollTop !== aX
          })(XX.element, XX.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, hX.i)().inventoryNavigation) {
              if (this.lastRect) {
                const XX = oR(this.lastRect);
                this.pointer = {
                  x: XX.x,
                  y: XX.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const XX = this.lastRect ? oR(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: XX.x,
            y: XX.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, HX.hide()
        }
        hoverAtPointer() {
          var XX;
          const RX = QR(this.pointer, this.getTargets().targets);
          this.focusTarget = RX, (null === RX || void 0 === RX ? void 0 : RX.element) !== this.focused && (this.focused = null !== (XX = null === RX || void 0 === RX ? void 0 : RX.element) && void 0 !== XX ? XX : null, RX && (this.panelMemory.set(RX.panel, RX.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(XX, RX) {
          const CX = this.focusTarget,
            fX = CX && (0, hX.i)().cursorMagnetism ? oR(eR(CX)) : null;
          this.pointer = SX(this.pointer, {
            stick: XX.leftStick,
            moveDeadzone: (0, hX.i)().moveDeadzone,
            dpad: RX,
            dtMs: XX.dtMs,
            cursorSpeedPercent: (0, hX.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: fX
            }
          })
        }
        move(XX) {
          this.targets.revalidate();
          const RX = this.currentTarget();
          RX && this.setFocus(GR(RX, this.getTargets().targets, XX))
        }
        step(XX) {
          const RX = this.pointer;
          if (RX && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((XX, RX, CX) => {
            var fX;
            const aX = {
              key: "",
              rect: {
                left: XX.x,
                top: XX.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (fX = GR(aX, RX, CX)) && void 0 !== fX ? fX : NR(XX, RX)
          })(RX, this.getTargets().targets, XX));
          this.move(XX)
        }
        isNavButton(XX) {
          return !ER.some((RX => (0, cX.g)(RX) === XX)) && !(XX === (0, cX.g)("inventory") && XC())
        }
        handleNavigation(XX, RX) {
          const CX = (0, hX.i)().inventoryNavigation,
            fX = {
              x: 0,
              y: 0
            };
          let aX = null;
          for (const iX of GX.A) {
            const nX = this.isNavButton(iX) && XX.isHeld(iX);
            nX && (fX.x += OR[iX].x, fX.y += OR[iX].y), this.dpadTimers.get(iX).update(nX, RX) && "cursor" !== CX && (aX ??= iX)
          }
          const nX = this.stickGate.update(XX.leftStick, (0, hX.i)().moveDeadzone);
          if (aX && (this.step(aX), this.stickGate.lock()), "slot" !== CX) {
            const RX = ((XX, RX, CX, fX) => "hybrid" !== XX ? "cursor" === XX : !fX && (RX || CX))(CX, null !== this.pointer, nX, null !== aX);
            return RX && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(XX, "cursor" === CX ? fX : {
              x: 0,
              y: 0
            }))
          }
          const AX = (0, GX.j)(XX.leftStick, (0, hX.i)().moveDeadzone),
            oX = this.stickRepeat.update(nX ? (0, GX.cb)(AX) : null, RX);
          oX && this.move(oX)
        }
        applyCategoryPlace() {
          const XX = this.placeAfterCategory;
          if (!XX) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const RX = NR(oR(XX.rect), this.getTargets().targets, (RX => RX.scrollGroup === XX.scrollGroup));
          this.setFocus(RX, !1)
        }
        applyFocusRequest() {
          const XX = (0, EX.p)();
          XX && (this.targets.invalidate(), this.setFocus((0, EX.b)(this.getTargets().targets, XX)))
        }
        handlePanels(XX) {
          var RX, CX, fX;
          const aX = XX.wasPressed((0, cX.g)("inventoryPanelPrevious")),
            nX = XX.wasPressed((0, cX.g)("inventoryPanelNext"));
          if (!aX && !nX) return;
          const {
            targets: AX
          } = this.getTargets(), oX = (iX = ((XX, RX) => {
            const CX = [];
            for (const aX of XX) aX.visible && !CX.includes(aX.panel) && CX.push(aX.panel);
            const fX = XX => {
              const fX = RX.indexOf(XX);
              return -1 === fX ? RX.length + CX.indexOf(XX) : fX
            };
            return CX.sort(((XX, RX) => fX(XX) - fX(RX)))
          })(AX, ZR), LX = null !== (RX = null === (CX = this.focusTarget) || void 0 === CX ? void 0 : CX.panel) && void 0 !== RX ? RX : null, dX = nX ? 1 : -1, 0 === iX.length ? null : iX[iR(null === LX ? -1 : iX.indexOf(LX), iX.length, dX)]);
          var iX, LX, dX;
          if (null === oX) return;
          const hX = this.panelMemory.get(oX),
            PX = AX.filter((XX => XX.panel === oX)),
            GX = null !== (fX = PX.find((XX => XX.element === hX && XX.visible))) && void 0 !== fX ? fX : CC(PX, (0, EX.f)());
          this.setFocus(GX)
        }
        handlePaging(XX, RX) {
          const CX = (0, cX.g)("menuPageUp"),
            fX = (0, cX.g)("menuPageDown"),
            aX = this.pageUpTimer.update(XX.isHeld(CX), RX),
            nX = this.pageDownTimer.update(XX.isHeld(fX), RX);
          if (!aX && !nX) return;
          const AX = nX ? 1 : -1;
          if (!XX.wasPressed(nX ? fX : CX) && this.hasCategories) return;
          if ((XX => {
              const RX = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === RX.length) return !1;
              const CX = RX.findIndex((XX => XX.classList.contains("Selected"))),
                fX = RX[iR(CX, RX.length, XX)];
              return (0, IX.p)(fX, (0, IX.C)(fX)), !0
            })(AX)) {
            var oX, iX;
            this.targets.invalidate();
            const XX = null !== (oX = null === (iX = this.focusTarget) || void 0 === iX ? void 0 : iX.scrollGroup) && void 0 !== oX ? oX : null,
              RX = this.readFocusRect();
            return void(this.placeAfterCategory = null !== XX && RX && !this.pointer ? {
              rect: RX,
              scrollGroup: XX
            } : null)
          }
          const {
            targets: LX
          } = this.getTargets(), dX = this.currentTarget(), hX = dX && kR(dX) ? dX : LX.find((XX => kR(XX) && XX.visible));
          if (!hX) return;
          const PX = ((XX, RX, CX, fX) => {
            if (null === XX.scrollGroup) return null;
            const aX = oR(XX.rect),
              nX = aX.x,
              AX = aX.y + ("Down" === CX ? fX : -fX);
            let oX = null,
              iX = 1 / 0;
            for (const LX of RX) {
              if (LX.scrollGroup !== XX.scrollGroup || LX.key === XX.key) continue;
              const RX = oR(LX.rect);
              if ("Down" === CX ? RX.y <= aX.y : RX.y >= aX.y) continue;
              const fX = Math.hypot(RX.x - nX, RX.y - AX);
              fX < iX && (oX = LX, iX = fX)
            }
            return oX
          })(hX, LX, AX > 0 ? "Down" : "Up", hX.scrollContainer.clientHeight);
          this.setFocus(null !== PX && void 0 !== PX ? PX : hX)
        }
        handleScroll(XX) {
          var RX, CX, fX, aX, nX, AX;
          if (!this.scroller.isScrolling(XX.rightStick)) return void this.scroller.reset();
          const {
            targets: oX
          } = this.getTargets(), iX = this.pointer, LX = !iX && this.focusTarget && kR(this.focusTarget) ? this.focusTarget.scrollContainer : null, cX = iX && (null === (RX = oX.find((XX => XX.clip && bR(XX.clip, iX)))) || void 0 === RX ? void 0 : RX.scrollContainer), dX = null !== (CX = null !== (fX = null !== (aX = this.scroller.current()) && void 0 !== aX ? aX : cX) && void 0 !== fX ? fX : LX) && void 0 !== CX ? CX : null === (nX = oX.find(kR)) || void 0 === nX ? void 0 : nX.scrollContainer;
          if (!dX || !this.scroller.step(dX, XX.rightStick, XX.dtMs)) return;
          this.targets.scrolled(dX);
          const hX = iX || (null === (AX = this.focusTarget) || void 0 === AX ? void 0 : AX.scrollContainer) !== dX ? null : this.readFocusRect();
          if (!hX) return;
          const PX = xX(dX),
            GX = oR(hX);
          if (GX.y < PX.top || GX.y > PX.bottom) {
            const XX = this.focusTarget.scrollGroup,
              RX = NR(GX, this.getTargets().targets, (RX => RX.scrollGroup === XX));
            this.setFocus(RX, !1)
          }
        }
        focusContext(XX) {
          const {
            kind: RX,
            idx: CX
          } = this.focused ? MR(this.focused) : {
            kind: null,
            idx: null
          }, fX = this.focused ? BR(this.focused) : null, aX = fX ? (0, wR.b)(fX) : null;
          return {
            kind: RX,
            idx: CX,
            actionElement: fX,
            press: aX,
            hasPress: null !== aX,
            hasBack: !(null === aX || void 0 === aX || !aX.back),
            holding: XX.isHolding(),
            slotHasItem: null !== CX && XX.hasItemAt(CX)
          }
        }
        handleButtons(XX, RX, CX) {
          var fX, aX;
          if (!this.activePress || XX.isHeld(this.activePress.button) && (fX = this.activePress.target, aX = this.focused, null !== fX.recipe ? VR(aX).recipe === fX.recipe : aX === fX.element) || this.releasePress(), this.scrollStickClick.update(XX.rightStick, RX), !this.handleHotbarPick(XX, CX)) {
            for (const [fX, aX] of gR) {
              const nX = (0, cX.g)(aX);
              if (!XX.wasPressed(nX) || "openButton" === fX && !XC()) continue;
              if ("RS" === nX && !this.scrollStickClick.allowsClick(RX)) continue;
              const AX = this.focusContext(CX),
                oX = OX(fX, AX);
              oX && this.runIntent(oX, AX, nX, CX)
            }
            this.handleDrop(XX, RX, CX)
          }
        }
        handleHotbarPick(XX, RX) {
          const CX = this.hotbarPick;
          if (!CX) return !1;
          const fX = XX.wasPressed((0, cX.g)("inventoryPrimary")) || XX.wasPressed((0, cX.g)("inventoryHotbarSwap"));
          if (!fX && !XX.wasPressed((0, cX.g)("inventoryClose")) && !RX.isHolding()) return !(XX.wasPressed((0, cX.g)("inventory")) && XC());
          const aX = this.focusTarget;
          fX && "hotbar" === (null === aX || void 0 === aX ? void 0 : aX.panel) && null !== aX.idx && aX.idx !== CX.idx && (RX.swapWithHotbar(aX.idx, CX.idx), this.afterAction()), this.hotbarPick = null;
          const nX = CX.element.isConnected ? this.getTargets().byElement.get(CX.element) : void 0;
          return nX && this.setFocus(nX), !0
        }
        startHotbarPick(XX) {
          var RX;
          const {
            targets: CX,
            byElement: fX
          } = this.getTargets(), aX = document.querySelector(sR), nX = null !== (RX = aX && fX.get(aX)) && void 0 !== RX ? RX : CX.find((XX => "hotbar" === XX.panel));
          nX && this.focused && (this.hotbarPick = {
            idx: XX,
            element: this.focused
          }, this.setFocus(nX))
        }
        focusKey() {
          return this.focused ? CR(this.focused) : null
        }
        handleDrop(XX, RX, CX) {
          const fX = (0, cX.g)("inventoryDrop");
          if (XX.wasPressed(fX)) {
            const XX = (aX = this.focusContext(CX)).holding ? {
              kind: "ii"
            } : "slot" === aX.kind && aX.slotHasItem && null !== aX.idx ? {
              kind: "slot",
              idx: aX.idx
            } : null;
            return void(XX && (this.dropFrom(XX, !1, CX), this.dropLatch.press(XX, this.focusKey(), RX, eX.b[(0, hX.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var aX;
          const nX = this.dropLatch.update(XX.isHeld(fX), this.focusKey(), RX);
          nX && ((XX, RX, CX) => "ii" === XX.kind ? RX : !RX && CX(XX.idx))(nX, CX.isHolding(), CX.hasItemAt) && (this.dropFrom(nX, !0, CX), this.afterAction())
        }
        dropFrom(XX, RX, CX) {
          "ii" === XX.kind ? CX.dropHeld(RX, this.slotPoint()) : CX.dropSlot(XX.idx, RX)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (XX => {
            const RX = oR(XX);
            return {
              clientX: RX.x,
              clientY: RX.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(XX, RX, CX, fX) {
          const aX = RX.idx,
            nX = RX.actionElement;
          switch (nX && RC.has(XX) && (0, bX.s)(nX), XX) {
            case "slotPrimary":
              fX.primary(aX, this.slotPoint());
              break;
            case "slotSecondary":
              fX.secondary(aX, this.slotPoint());
              break;
            case "slotQuickMove":
              fX.quickMove(aX, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(aX);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(RX.press, "pressPrimary" === XX ? "primary" : "secondary", CX);
              break;
            case "click":
              (0, IX.p)(nX, (0, IX.C)(nX));
              break;
            case "openKeyboard":
              (0, IX.L)(nX) && (0, IX.I)(nX);
              break;
            case "pressBack":
              RX.press.back();
              break;
            case "cancel":
              fX.cancel();
              break;
            case "close":
              return this.releasePress(), void fX.close()
          }
          this.afterAction()
        }
        startPress(XX, RX, CX) {
          this.releasePress(), XX.press(RX) && (this.activePress = {
            handlers: XX,
            button: CX,
            target: VR(this.focused)
          })
        }
        releasePress() {
          var XX, RX, CX;
          null === (XX = this.activePress) || void 0 === XX || null === (RX = (CX = XX.handlers).release) || void 0 === RX || RX.call(CX), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(XX) {
          ((XX, RX) => {
            var CX, fX, aX, nX, AX, oX;
            return XX.showing === RX.showing && XX.kind === RX.kind && XX.holding === RX.holding && XX.slotHasItem === RX.slotHasItem && (null === (CX = XX.pressHints) || void 0 === CX ? void 0 : CX.primary) === (null === (fX = RX.pressHints) || void 0 === fX ? void 0 : fX.primary) && (null === (aX = XX.pressHints) || void 0 === aX ? void 0 : aX.secondary) === (null === (nX = RX.pressHints) || void 0 === nX ? void 0 : nX.secondary) && (null === (AX = XX.pressHints) || void 0 === AX ? void 0 : AX.back) === (null === (oX = RX.pressHints) || void 0 === oX ? void 0 : oX.back) && XX.hasCategories === RX.hasCategories && XX.hasList === RX.hasList && XX.openButtonCloses === RX.openButtonCloses && XX.steppingSlots === RX.steppingSlots && XX.hotbarPicking === RX.hotbarPicking && XX.quickMoveToHotbar === RX.quickMoveToHotbar && XX.dropStackHold === RX.dropStackHold
          })(XX, this.state) || (this.state = XX, LX.j.ed(vR.h, XX))
        }
      },
      nC = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var AC = CX(9874),
      oC = CX(381),
      iC = CX(1803),
      LC = CX(9376);
    const cC = "[data-pad-secondary]",
      dC = XX => XX instanceof HTMLElement && (0, tX.r)(XX) && !(0, tX.w)(XX),
      hC = XX => {
        const RX = XX.querySelector(cC);
        if (RX && dC(RX)) return RX;
        for (const aX of null !== (CX = null === (fX = XX.parentElement) || void 0 === fX ? void 0 : fX.children) && void 0 !== CX ? CX : []) {
          var CX, fX;
          if (aX !== XX && aX.matches(cC) && dC(aX)) return aX
        }
        return null
      },
      PC = (XX, RX, CX, fX) => Math.max(0, Math.max(XX, CX) - Math.min(RX, fX)),
      GC = (XX, RX, CX, fX) => Math.max(0, Math.min(RX, fX) - Math.max(XX, CX)),
      NC = (XX, RX, CX) => {
        const fX = (XX.left + XX.right) / 2,
          aX = (XX.top + XX.bottom) / 2,
          nX = (RX.left + RX.right) / 2,
          AX = (RX.top + RX.bottom) / 2;
        if ("Left" === CX || "Right" === CX) {
          const oX = "Right" === CX ? 1 : -1;
          return {
            forwardGap: "Right" === CX ? RX.left - XX.right : XX.left - RX.right,
            centreForward: (nX - fX) * oX,
            sidewaysGap: PC(XX.top, XX.bottom, RX.top, RX.bottom),
            sidewaysOverlap: GC(XX.top, XX.bottom, RX.top, RX.bottom),
            centreSideways: Math.abs(AX - aX),
            startSideways: Math.abs(RX.top - XX.top),
            fromSidewaysSize: XX.bottom - XX.top,
            toSidewaysSize: RX.bottom - RX.top,
            toLength: RX.right - RX.left
          }
        }
        const oX = "Down" === CX ? 1 : -1;
        return {
          forwardGap: "Down" === CX ? RX.top - XX.bottom : XX.top - RX.bottom,
          centreForward: (AX - aX) * oX,
          sidewaysGap: PC(XX.left, XX.right, RX.left, RX.right),
          sidewaysOverlap: GC(XX.left, XX.right, RX.left, RX.right),
          centreSideways: Math.abs(nX - fX),
          startSideways: Math.abs(RX.left - XX.left),
          fromSidewaysSize: XX.right - XX.left,
          toSidewaysSize: RX.right - RX.left,
          toLength: RX.bottom - RX.top
        }
      },
      eC = XX => XX.centreForward > .5 && XX.forwardGap >= -XX.toLength / 2,
      bC = XX => {
        const RX = XX.sidewaysOverlap > 0 ? 0 : 2 * XX.fromSidewaysSize,
          CX = XX.fromSidewaysSize > 1.5 * XX.toSidewaysSize ? XX.startSideways : XX.centreSideways;
        return Math.max(0, XX.forwardGap) + 3 * XX.sidewaysGap + RX + .1 * CX
      },
      QC = (XX, RX) => GC(XX.top, XX.bottom, RX.top, RX.bottom) > 0 || RX.bottom - RX.top > RX.right - RX.left,
      TC = (XX, RX, CX, fX, aX, nX) => {
        const AX = aX ? jC(XX, RX, CX, aX) : new Set,
          oX = zC(XX, RX, CX, AX);
        return oX < 0 && AX.size > 0 && nX ? uC(XX, RX, CX, nX) : fX && oX >= 0 ? SC(XX, RX, CX, fX, oX, AX) : oX
      },
      uC = (XX, RX, CX, fX) => {
        const aX = new Set,
          nX = zC(XX, RX, "Up", aX) >= 0,
          AX = zC(XX, RX, "Down", aX) >= 0,
          oX = new Set;
        return RX.forEach(((RX, CX) => {
          const aX = RX.top + RX.bottom < XX.top + XX.bottom;
          fX[CX] && !(aX ? nX : AX) || oX.add(CX)
        })), zC(XX, RX, CX, oX)
      },
      jC = (XX, RX, CX, fX) => {
        const aX = new Set;
        return "Left" !== CX && "Right" !== CX || RX.forEach(((RX, CX) => {
          fX[CX] && GC(XX.top, XX.bottom, RX.top, RX.bottom) <= 0 && aX.add(CX)
        })), aX
      },
      SC = (XX, RX, CX, fX, aX, nX) => {
        const AX = NC(XX, RX[aX], CX).forwardGap;
        let oX = aX,
          iX = fX[aX],
          LX = 1 / 0;
        return RX.forEach(((RX, cX) => {
          const dX = fX[cX];
          if (nX.has(cX) || dX < iX || dX === iX && oX === aX) return;
          const hX = NC(XX, RX, CX);
          if (!eC(hX) || hX.forwardGap < 0 || hX.forwardGap >= AX) return;
          const PX = bC(hX);
          (dX > iX || PX < LX) && (oX = cX, iX = dX, LX = PX)
        })), oX
      },
      zC = (XX, RX, CX, fX) => {
        let aX = -1,
          nX = 1 / 0;
        if (RX.forEach(((RX, AX) => {
            const oX = ((XX, RX, CX) => {
              const fX = NC(XX, RX, CX);
              if (!eC(fX)) return null;
              const aX = Math.max(0, fX.forwardGap);
              return fX.sidewaysOverlap <= 0 && fX.sidewaysGap > 2 * (aX + 1) ? null : bC(fX)
            })(XX, RX, CX);
            null !== oX && oX < nX && !fX.has(AX) && (nX = oX, aX = AX)
          })), aX < 0) return -1;
        const AX = RX[aX],
          oX = NC(XX, AX, CX).forwardGap;
        let iX = oX,
          LX = aX;
        return RX.forEach(((RX, nX) => {
          if (nX === aX || fX.has(nX) || !((XX, RX, CX) => {
              const fX = "Left" === CX || "Right" === CX,
                aX = fX ? GC(XX.top, XX.bottom, RX.top, RX.bottom) : GC(XX.left, XX.right, RX.left, RX.right),
                nX = fX ? Math.min(XX.bottom - XX.top, RX.bottom - RX.top) : Math.min(XX.right - XX.left, RX.right - RX.left);
              return aX > 0 && aX >= nX / 2
            })(RX, AX, CX)) return;
          const cX = NC(XX, RX, CX);
          eC(cX) && cX.forwardGap + cX.toLength <= oX + 1 && cX.forwardGap < iX && (iX = cX.forwardGap, LX = nX)
        })), LX
      },
      WC = (XX, RX) => {
        let CX = -1,
          fX = 1 / 0;
        return RX.forEach(((RX, aX) => {
          const nX = Math.max(RX.left - XX.x, 0, XX.x - RX.right),
            AX = Math.max(RX.top - XX.y, 0, XX.y - RX.bottom),
            oX = Math.hypot(nX, AX);
          oX < fX && (fX = oX, CX = aX)
        })), CX
      },
      ZC = (XX, RX) => {
        const CX = Math.min(XX.bottom - XX.top, RX.bottom - RX.top) / 2;
        return Math.abs(XX.top - RX.top) > CX ? XX.top - RX.top : XX.left - RX.left
      },
      JC = XX => {
        let RX = -1;
        for (let CX = 0; CX < XX.length; CX++)(RX < 0 || ZC(XX[CX], XX[RX]) < 0) && (RX = CX);
        return RX
      };
    var pC = CX(1862),
      BC = CX(9882),
      VC = CX(9889);
    const MC = XX => {
        if ("death" !== XX || "inGame" !== iX.d.get("gameState") || "off" === (0, hX.i)().quickChat || null === (0, pC.e)()) return !1;
        const RX = (0, cX.g)("chat");
        return RX !== (0, cX.g)("menuConfirm") && RX !== (0, cX.g)("menuBack")
      },
      UC = new BC.b;
    var FC = CX(4929),
      xC = CX(9891),
      yC = CX(9893);
    const kC = XX => {
        let RX = null;
        for (const CX of XX.querySelectorAll("[data-pad-tabs]"))(0, tX.r)(CX) && (!RX || Number(CX.dataset.padTabs) < Number(RX.dataset.padTabs)) && (RX = CX);
        return RX
      },
      mC = (XX, RX, CX, fX) => {
        XX.focusWhenFound((() => {
          const aX = XX.pickInitial(RX);
          if (aX && !CX.has(aX) && (null === fX || void 0 === fX || !fX.contains(aX))) return aX;
          const nX = ((XX, RX) => {
              const CX = RX => XX.getEnabledCandidates(RX).filter((XX => !XX.closest("[data-pad-tabs]")));
              for (const fX of (0, tX.i)(RX)) {
                const XX = CX(fX);
                if (XX.length > 0) return XX
              }
              return CX(RX)
            })(XX, RX).filter((XX => !CX.has(XX))),
            AX = JC(nX.map((XX => XX.getBoundingClientRect())));
          return AX >= 0 ? nX[AX] : null
        }), 3e3)
      },
      vC = (XX, RX, CX, fX) => {
        var aX;
        const nX = ((XX, RX) => {
          if (0 === XX.length) return null;
          const CX = XX.findIndex((XX => "true" === XX.dataset.padSelected));
          return CX < 0 ? RX > 0 ? XX[0] : XX[XX.length - 1] : XX[(CX + RX + XX.length) % XX.length]
        })([...CX.querySelectorAll("[data-pad-tab]")].filter((XX => (0, tX.r)(XX) && !(0, tX.w)(XX))), fX);
        if (!nX) return;
        const AX = null !== (aX = null === XX || void 0 === XX ? void 0 : XX.getFocused()) && void 0 !== aX ? aX : null,
          oX = !(null === AX || void 0 === AX || !AX.isConnected) && CX.contains(AX),
          iX = XX && !oX ? new Set(XX.getEnabledCandidates(RX)) : null;
        (0, IX.b)(nX), XX && (iX ? mC(XX, RX, iX, CX) : XX.setFocus(nX, {
          byUser: !0
        }))
      },
      KC = XX => {
        var RX;
        const CX = xX(null !== (RX = pX(XX, "x")) && void 0 !== RX ? RX : XX),
          fX = (0, tX.g)(XX).filter((XX => !(0, tX.w)(XX))),
          aX = fX.filter((XX => yX(XX.getBoundingClientRect(), CX)));
        return (aX.length > 0 ? aX : fX).sort(((XX, RX) => ZC(XX.getBoundingClientRect(), RX.getBoundingClientRect())))
      },
      qC = (XX, RX, CX) => {
        const fX = [...RX.querySelectorAll("[data-pad-row]")].filter(tX.r),
          aX = XX.getFocused(),
          nX = aX ? fX.findIndex((XX => XX.contains(aX))) : -1;
        let AX = 0,
          oX = CX > 0 ? 0 : fX.length - 1;
        if (nX >= 0 && aX) AX = Math.max(0, KC(fX[nX]).indexOf(aX)), oX = nX + CX;
        else if (aX) {
          const XX = aX.getBoundingClientRect(),
            RX = fX.map((RX => {
              const fX = RX.getBoundingClientRect();
              return CX > 0 ? fX.top >= XX.top : fX.bottom <= XX.bottom
            }));
          oX = CX > 0 ? RX.indexOf(!0) : RX.lastIndexOf(!0)
        }
        for (let iX = oX; iX >= 0 && iX < fX.length; iX += CX) {
          const RX = KC(fX[iX]);
          if (RX.length > 0) return void XX.setFocus(RX[Math.min(AX, RX.length - 1)], {
            byUser: !0
          })
        }
      },
      lC = (XX, RX, CX) => {
        var fX, aX;
        const nX = null !== (fX = null === XX || void 0 === XX ? void 0 : XX.getFocused()) && void 0 !== fX ? fX : null,
          AX = null !== nX && void 0 !== nX && nX.closest("[data-pad-row]") ? "x" : "y",
          oX = null !== (aX = nX ? pX(nX, AX, RX) : null) && void 0 !== aX ? aX : VX(RX, AX);
        if (!oX) return;
        const iX = nX ? (0, IX.C)(nX) : null;
        if (FX(oX, AX, CX * ("y" === AX ? oX.clientHeight : oX.clientWidth) * .85), !XX || !iX) return;
        const LX = xX(oX),
          cX = XX.getEnabledCandidates(RX).filter((XX => oX.contains(XX) && yX(XX.getBoundingClientRect(), LX))),
          dX = WC(iX, cX.map((XX => XX.getBoundingClientRect())));
        dX >= 0 && XX.setFocus(cX[dX], {
          scroll: !1,
          byUser: !0
        })
      };
    let YC = null;
    const DC = (XX, RX) => {
        var CX, fX;
        const aX = RX.querySelector("[data-pad-friends-column]"),
          nX = XX.getFocused();
        if (!aX || !nX || !aX.contains(nX)) return !1;
        const AX = XX.getEnabledCandidates(RX).filter((XX => !aX.contains(XX))),
          oX = WC((0, IX.C)(nX), AX.map((XX => XX.getBoundingClientRect()))),
          iX = null === (CX = YC) || void 0 === CX ? void 0 : CX.deref();
        return XX.setFocus(null !== iX && void 0 !== iX && iX.isConnected ? iX : null !== (fX = AX[oX]) && void 0 !== fX ? fX : null, {
          byUser: !0
        }), !0
      },
      IC = XX => {
        const RX = (0, cX.g)(XX);
        return (0, GX.G)(RX) || LC.x.some((XX => (0, cX.g)(XX) === RX)) ? null : RX
      },
      wC = (XX, RX) => {
        const CX = IC(RX);
        return null !== CX && XX.wasPressed(CX)
      },
      HC = function(XX, RX, CX) {
        let fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const aX = (XX => {
            var RX, CX;
            return null !== (RX = null === (CX = kC(XX)) || void 0 === CX ? void 0 : CX.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== RX ? RX : null
          })(RX),
          nX = XX && aX ? new Set(XX.getEnabledCandidates(RX)) : null;
        (0, AC.e)(), CX === oC.p.SETTINGS && (0, iC.k)(iX.d.get("openEverythingMenuName")) ? iX.d.set({
          openEverythingMenuName: CX
        }) : (0, iC.y)((0, yC.c)("padMenuShortcut"), CX, fX), XX && nX && aX && mC(XX, RX, nX, aX.closest("[data-pad-tabs]"))
      },
      sC = XX => null !== XX.closest(".Dropdown-root") || null !== XX.querySelector(".Dropdown-root.is-open"),
      OC = XX => null !== (0, xC.c)() && "popup" !== XX.layer.kind && !kC(XX.root) && !sC(XX.root),
      gC = (0, NX.c)(GX.X),
      EC = (0, NX.c)(GX.X),
      tC = (XX, RX, CX) => {
        if (((XX, RX) => {
            const CX = (0, cX.g)("chat");
            return MC(RX) && XX.isHeld(CX) ? "hold" === UC.update(XX.wasPressed(CX), XX.isHeld(CX), performance.now(), eX.b[(0, hX.i)().tapHoldTime].wheelMs) && (dX.b.consumeButton(CX), LX.j.ed(VC.k), !0) : (UC.release(), !1)
          })(RX, CX.layer.kind)) return !0;
        const fX = CX.root;
        for (const [AX, oX] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (RX.wasPressed((0, cX.g)(AX))) {
            const RX = sC(fX) ? null : kC(fX);
            if (RX) vC(XX, fX, RX, oX);
            else if (OC(CX)) {
              var aX;
              const RX = XX ? new Set(XX.getEnabledCandidates(fX)) : null;
              null !== (aX = (0, xC.c)()) && void 0 !== aX && aX(oX) && XX && RX && mC(XX, fX, RX, null)
            } else XX && qC(XX, fX, oX);
            return !0
          } for (const [AX, oX, iX] of [
            ["menuPageUp", -1, gC],
            ["menuPageDown", 1, EC]
          ]) {
          const CX = (0, cX.g)(AX);
          if (RX.wasPressed(CX) && iX.reset(), iX.update(RX.isHeld(CX), performance.now())) return lC(XX, fX, oX), !0
        }
        const nX = "popup" === CX.layer.kind;
        return wC(RX, "pause") ? (nX || (0, iC.s)() && "menu" !== CX.layer.kind || HC(XX, fX, (0, iC.s)() ? oC.p.SETTINGS : (0, FC.b)()), !0) : !!wC(RX, "leaderboard") && ("home" === CX.layer.kind ? (XX => {
          const RX = [...XX.querySelectorAll("[data-pad-notifications]")].find(tX.r);
          RX && (0, IX.b)(RX)
        })(fX) : nX || HC(XX, fX, oC.p.LOBBY_LEADERBOARD, "inGame" === iX.d.get("gameState")), !0)
      },
      rC = (XX, RX, CX) => {
        if (tC(XX, RX, CX)) return !0;
        const fX = "home" === CX.layer.kind;
        if (RX.wasPressed((0, cX.g)("menuSecondary"))) {
          const RX = XX.getFocused(),
            aX = RX ? hC(RX) : null;
          if (aX) return (0, IX.b)(aX), !0;
          if (fX) {
            const RX = CX.root.querySelector("[data-pad-search] input");
            return RX && (0, tX.t)(RX, CX.root) ? (XX.setFocus(RX, {
              byUser: !0
            }), (0, IX.b)(RX)) : iX.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!fX || !wC(RX, "inventory")) && (((XX, RX) => {
          var CX, fX;
          const aX = RX.querySelector("[data-pad-friends-column]");
          if (!aX || !(0, tX.r)(aX)) return void(0, iC.y)((0, yC.c)("padMenuShortcut"), oC.p.SOCIAL);
          if (DC(XX, RX)) return;
          const nX = null !== (CX = null === (fX = aX.querySelector("[data-pad-friends-start]")) || void 0 === fX ? void 0 : fX.getBoundingClientRect().top) && void 0 !== CX ? CX : -1 / 0,
            AX = XX.getEnabledCandidates(aX),
            oX = AX.filter((XX => XX.getBoundingClientRect().top >= nX)),
            iX = oX.length > 0 ? oX : AX,
            LX = JC(iX.map((XX => XX.getBoundingClientRect())));
          XX.setFocus(LX >= 0 ? iX[LX] : null, {
            byUser: !0
          })
        })(XX, CX.root), !0)
      },
      Xf = XX => {
        var RX, CX, fX;
        const aX = (0, IX.D)(XX);
        if (null !== aX) return aX;
        const nX = (null !== (RX = null !== (CX = null !== (fX = XX.getAttribute("aria-label")) && void 0 !== fX ? fX : XX.getAttribute("title")) && void 0 !== CX ? CX : XX.textContent) && void 0 !== RX ? RX : "").replace(/\s+/g, " ").trim();
        return nX ? `${XX.tagName}:${nX.slice(0,100)}` : null
      };
    class Rf {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(XX) {
        const RX = this.history.indexOf(XX);
        if (RX >= 0) {
          for (const XX of this.history.splice(RX + 1)) this.remembered.delete(XX);
          return !0
        }
        return this.remembered.delete(XX), this.history.push(XX), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(XX) {
        this.remembered.delete(XX);
        const RX = this.history.indexOf(XX);
        RX >= 0 && this.history.splice(RX, 1)
      }
      remember(XX, RX, CX, fX) {
        const aX = Xf(RX),
          nX = (0, IX.D)(RX),
          AX = null !== nX && ((XX, RX) => {
            let CX = 0;
            for (const fX of XX.querySelectorAll("[data-pad-key], [href]"))
              if ((fX.getAttribute("data-pad-key") === RX || fX.getAttribute("href") === RX) && (CX++, CX > 1)) return !0;
            return !1
          })(CX, nX) ? Math.max(0, this.twins(fX(), nX).indexOf(RX)) : 0;
        this.remembered.set(XX, {
          element: new WeakRef(RX),
          identity: aX,
          ordinal: AX
        })
      }
      has(XX) {
        return this.remembered.has(XX)
      }
      recall(XX, RX) {
        var CX, fX;
        const aX = this.remembered.get(XX);
        if (!aX) return null;
        const nX = aX.element.deref();
        if (nX && RX.includes(nX)) return nX;
        if (null === aX.identity) return null;
        const AX = this.twins(RX, aX.identity);
        return null !== (CX = null !== (fX = AX[aX.ordinal]) && void 0 !== fX ? fX : AX[0]) && void 0 !== CX ? CX : null
      }
      twins(XX, RX) {
        return XX.filter((XX => Xf(XX) === RX))
      }
    }
    var Cf = CX(1356);
    const ff = XX => {
        const RX = [];
        let CX = XX;
        for (; CX && CX !== document.body;) {
          const XX = getComputedStyle(CX).zIndex;
          "auto" !== XX && RX.push(Number(XX) || 0), CX = CX.parentElement
        }
        return RX.reverse()
      },
      af = (XX, RX) => {
        const CX = ((XX, RX) => {
          const CX = Math.max(XX.length, RX.length);
          for (let nX = 0; nX < CX; nX++) {
            var fX, aX;
            const CX = (null !== (fX = XX[nX]) && void 0 !== fX ? fX : 0) - (null !== (aX = RX[nX]) && void 0 !== aX ? aX : 0);
            if (0 !== CX) return CX
          }
          return 0
        })(ff(XX), ff(RX));
        if (0 !== CX) return CX > 0;
        if (XX.contains(RX)) return !1;
        if (RX.contains(XX)) return !0;
        const fX = XX.compareDocumentPosition(RX);
        return !!(fX & Node.DOCUMENT_POSITION_PRECEDING) || !(fX & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      nf = (XX, RX) => {
        var CX;
        return null !== (CX = af(XX.root, RX.root)) && void 0 !== CX ? CX : XX.order > RX.order
      },
      Af = (XX, RX) => RX.some((RX => !RX.contains(XX) && !XX.contains(RX) && !0 === af(RX, XX)));
    let of = null, Lf = null, df = -1;
    const hf = () => {
        var XX;
        const RX = null === (XX = document.timeline) || void 0 === XX ? void 0 : XX.currentTime,
          CX = "number" === typeof RX ? RX : null;
        if (null !== CX && CX === Lf && df === (0, Cf.b)()) return of;
        let fX = null;
        const aX = [],
          nX = [...document.querySelectorAll("[data-pad-covers]")].filter(tX.r);
        for (const AX of (0, Cf.f)()) {
          const XX = AX.getRoot(),
            RX = !!XX && (0, tX.r)(XX) && !Af(XX, nX);
          if (AX.shown && !RX && aX.push(AX), AX.shown = RX, !XX || !RX) continue;
          const CX = {
            layer: AX,
            root: XX,
            order: AX.order
          };
          fX && !nf(CX, fX) || (fX = CX)
        }
        of = fX, Lf = CX, df = (0, Cf.b)();
        for (const AX of aX)(0, Cf.h)(AX);
        return of
      },
      Pf = () => {
        const XX = hf();
        return !(null === XX || void 0 === XX || !XX.layer.close) && (XX.layer.close(), Lf = null, !0)
      },
      Gf = () => {
        var XX, RX;
        return null !== (XX = null === (RX = hf()) || void 0 === RX ? void 0 : RX.root) && void 0 !== XX ? XX : null
      },
      Nf = XX => XX ? {
        ...XX,
        root: Gf()
      } : null;
    let ef = null,
      bf = null,
      Qf = (0, hX.i)().menuNavigation,
      Tf = null;
    const uf = new jX;
    let jf = null;
    LX.j.subscribe(hX.f, (() => {
      const XX = (0, hX.i)().menuNavigation;
      XX !== Qf && (Qf = XX, ef = null, bf = null)
    }));
    const Sf = () => {
        var XX;
        return null !== (XX = ef) && void 0 !== XX ? XX : (0, hX.i)().menuNavigation
      },
      zf = XX => {
        if (pf()) {
          if (Tf = Nf(XX), "hybrid" === Sf()) return uf.lock(), void(bf = bf ? null : Gf());
          ef = "focus" === Sf() ? "cursor" : "focus"
        }
      },
      Wf = () => {
        const XX = Tf;
        return Tf = null, XX
      };
    let Zf = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Jf = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const CX = Zf.root === XX,
          fX = CX ? Zf.firstSeenMs : RX,
          aX = Zf.has || RX - fX > 1e3;
        return (!CX || !aX || RX - Zf.atMs > 250) && (Zf = {
          root: XX,
          firstSeenMs: fX,
          atMs: RX,
          has: (0, tX.m)(XX)
        }), Zf.has
      },
      pf = () => {
        const XX = Gf();
        return null !== XX && Jf(XX)
      },
      Bf = () => {
        const XX = hf();
        return bf && (null === XX || void 0 === XX ? void 0 : XX.root) !== bf && (bf = null), (XX => {
          let {
            mode: RX,
            hasLayer: CX,
            hasCandidates: fX,
            hybridCursorEngaged: aX
          } = XX;
          return CX ? "cursor" !== RX && fX() ? "hybrid" === RX && aX ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Sf(),
          hasLayer: null !== XX,
          hasCandidates: () => null !== XX && Jf(XX.root),
          hybridCursorEngaged: null !== bf
        })
      },
      Vf = () => "hybrid" === Sf() && pf(),
      Mf = "pad-focused";
    var Uf = CX(5243),
      Ff = CX(5903);
    const xf = "[data-pad-destructive]",
      yf = `${xf}, [data-pad-back]`,
      kf = XX => ({
        rect: XX.getBoundingClientRect(),
        destructive: XX.matches(xf),
        closes: null !== XX.closest("[data-pad-close-button]"),
        unavailable: XX.matches("[data-pad-unavailable]")
      }),
      mf = XX => {
        let {
          destructive: RX,
          closes: CX,
          unavailable: fX
        } = XX;
        return RX ? CX ? 2 : 3 : fX ? 1 : 0
      },
      vf = XX => {
        let RX = -1;
        for (let CX = 0; CX < XX.length; CX++) {
          if (RX < 0) {
            RX = CX;
            continue
          }
          const fX = XX[CX],
            aX = XX[RX];
          mf(fX) === mf(aX) ? ZC(fX.rect, aX.rect) < 0 && (RX = CX) : mf(fX) < mf(aX) && (RX = CX)
        }
        return RX
      },
      Kf = "[data-pad-tabs]",
      qf = "[data-pad-tab]",
      lf = (XX, RX) => {
        const CX = XX.querySelector(`${qf}[data-pad-selected='true']`);
        return CX && RX.includes(CX) ? CX : null
      },
      Yf = (XX, RX) => {
        let CX = RX;
        for (let fX = RX.parentElement; fX && !fX.contains(XX); fX = fX.parentElement) CX = fX;
        return CX
      };
    class Df {
      constructor() {
        this.contentReturn = null
      }
      redirect(XX, RX, CX, fX) {
        var aX, nX;
        const AX = XX.closest(Kf),
          oX = RX.closest(Kf);
        var iX;
        if (oX && oX !== AX) return AX || (this.contentReturn = new WeakRef(XX)), null !== (iX = lf(oX, CX)) && void 0 !== iX ? iX : RX;
        if (!AX || oX) return RX;
        const LX = Yf(XX, RX),
          cX = null === (aX = this.contentReturn) || void 0 === aX ? void 0 : aX.deref();
        return cX && LX.contains(cX) && CX.includes(cX) ? cX : null !== (nX = this.pickRegionStart(LX, pX(RX, "y", fX), CX)) && void 0 !== nX ? nX : RX
      }
      findTabContent(XX, RX, CX) {
        const fX = XX.closest(Kf);
        if (!fX || !XX.matches(qf) || fX.contains(RX)) return null;
        const aX = RX.closest(Kf);
        if (aX && Number(aX.dataset.padTabs) <= Number(fX.dataset.padTabs)) return null;
        const nX = Yf(XX, RX);
        return CX.some((XX => nX.contains(XX) && !XX.closest(yf))) || !RX.closest(yf) ? nX : null
      }
      pickContentStart(XX, RX, CX) {
        return this.contentReturn = null, this.pickRegionStart(XX, pX(XX, "y", CX), RX)
      }
      pickReplacedContentStart(XX, RX, CX, fX) {
        if (!RX.contains(XX)) return null;
        const aX = Yf(RX, XX),
          nX = CX.filter((XX => RX.contains(XX) && !aX.contains(XX) && !XX.closest(yf)));
        return 0 === nX.length ? null : (this.contentReturn = null, this.pickRegionStart(RX, pX(nX[0], "y", fX), nX))
      }
      backToStrip(XX, RX, CX) {
        if (XX.closest(Kf)) return null;
        const fX = kC(CX);
        for (const aX of CX.querySelectorAll(Kf)) {
          if (Number(aX.dataset.padTabs) <= 1 || aX === fX) continue;
          const nX = lf(aX, RX),
            AX = nX ? Yf(XX, aX).parentElement : null;
          if (nX && AX && AX !== CX && CX.contains(AX)) return this.contentReturn = new WeakRef(XX), nX
        }
        return null
      }
      pickRegionStart(XX, RX, CX) {
        const fX = xX(RX),
          aX = XX => {
            const RX = CX.filter((RX => XX.contains(RX) && !RX.closest(Kf) && yX(RX.getBoundingClientRect(), fX))),
              aX = vf(RX.map(kf));
            return aX >= 0 ? RX[aX] : null
          };
        for (const nX of (0, tX.i)(XX)) {
          const XX = aX(nX);
          if (XX) return XX
        }
        for (const nX of XX.querySelectorAll(Kf)) {
          const XX = lf(nX, CX);
          if (XX) return XX
        }
        return aX(XX)
      }
    }
    const If = "[data-pad-default-focus], .Dropdown-option.is-selected",
      wf = ".Dropdown-root.is-open > .Dropdown-menu",
      Hf = "[data-pad-no-step-in]",
      sf = "[data-pad-tabs]",
      Of = "[data-pad-press-area]",
      gf = XX => {
        let RX = XX;
        for (let CX = 0; RX && CX <= 4; CX++, RX = RX.parentElement) {
          const CX = RX.querySelector(".CircleInfo");
          if (CX) return RX === XX || RX.querySelectorAll(tX.d).length <= 1 ? CX : null;
          if (RX !== XX && RX.querySelectorAll(tX.d).length > 1) return null
        }
        return null
      },
      Ef = (XX, RX, CX) => {
        (0, IX.s)(XX, RX, CX);
        const fX = null !== XX && void 0 !== XX && XX.isConnected ? gf(XX) : null,
          aX = gf(RX);
        fX !== aX && (0, IX.s)(fX, aX, aX ? (0, IX.C)(aX) : CX, {
          leaveBelow: XX,
          enterBelow: RX
        })
      },
      tf = XX => XX.getBoundingClientRect(),
      rf = (XX, RX, CX) => {
        const fX = new Set(CX);
        for (let aX = XX; aX; aX = aX === RX ? null : aX.parentElement)
          if (fX.has(aX)) return aX;
        return null
      },
      Xa = (XX, RX) => !XX.root || XX.root === RX || RX.matches(wf) && XX.root.contains(RX);
    const Ra = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Rf, this.tabStripNav = new Df, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, NX.c)(GX.s), this.dpadRepeats = new Map(GX.A.map((XX => [XX, (0, NX.c)(GX.C)]))), this.stickRepeat = new GX.b((0, NX.c)(GX.bb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const XX = dX.b.register({
            name: "focus",
            isActive: () => (0, PX.l)() && "focus" === Bf(),
            onFrame: XX => {
              this.onFrame(XX)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: XX => (0, dX.f)(XX) || XX === (0, cX.g)("menuConfirm") && (0, IX.G)((0, PX.e)())
          }),
          RX = (0, Cf.i)((XX => {
            const RX = (0, Cf.p)(XX);
            null === XX.memoryKey && this.memory.forget(RX), RX === this.layerKey && (this.layerKey = null)
          }));
        let CX = -1 / 0;
        const fX = AX.g.onFrame((XX => {
            (0, PX.l)() || XX.timestampMs - CX < 100 || (CX = XX.timestampMs, hf())
          })),
          aX = XX => {
            XX.isTrusted && XX.target instanceof Element && AX.g.getActivePad() && this.noteChosenStop(XX.target)
          };
        return document.addEventListener("click", aX, !0), () => {
          XX(), RX(), fX(), document.removeEventListener("click", aX, !0), this.deactivate()
        }
      }
      noteChosenStop(XX) {
        var RX, CX;
        const fX = hf();
        if (!fX || !fX.root.contains(XX)) return;
        const aX = null !== (RX = null === (CX = XX.closest(".Dropdown-root")) || void 0 === CX ? void 0 : CX.querySelector(".Dropdown-control")) && void 0 !== RX ? RX : XX,
          nX = rf(aX, fX.root, this.getEnabledCandidates(fX.root));
        if (!nX) return;
        const AX = (0, Cf.p)(fX.layer);
        AX === this.layerKey && fX.root === this.layerRoot || this.beginLayer(fX, AX), this.wasActive ? this.setFocus(nX, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = nX, this.lastFocusedCentre = (0, IX.C)(nX), this.rememberFocus(nX), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
      deactivate() {
        var XX;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const XX of this.dpadRepeats.values()) XX.reset();
          this.stickRepeat.reset(), null !== (XX = this.focused) && void 0 !== XX && XX.isConnected && Ef(this.focused, null, (0, IX.C)(this.focused)), this.notify()
        }
      }
      setFocus(XX) {
        var RX;
        let {
          scroll: CX = !0,
          byUser: fX = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (fX && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), XX === this.focused) return;
        const aX = null !== (RX = this.focused) && void 0 !== RX && RX.isConnected ? this.focused : null;
        if (this.focused = XX, XX) {
          CX && (XX.classList.add(Mf), XX.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), fX && ((XX, RX) => {
            const CX = RX.closest("[data-pad-friends-column]");
            CX && XX && !CX.contains(XX) && (YC = new WeakRef(XX))
          })(aX, XX);
          const RX = (0, IX.C)(XX);
          this.lastFocusedCentre = RX, this.movedInLayer && this.rememberFocus(XX), Ef(aX, XX, RX), "false" === XX.getAttribute("aria-pressed") && XX.closest("[data-pad-select-on-focus]") && (0, IX.b)(XX)
        } else aX && Ef(aX, null, (0, IX.C)(aX));
        this.notify()
      }
      rememberFocus(XX) {
        const RX = this.layerRoot;
        this.layerKey && RX && this.memory.remember(this.layerKey, XX, RX, (() => this.getEnabledCandidates(RX)))
      }
      noteCursorActivation(XX) {
        const RX = hf();
        if (!RX || !RX.root.contains(XX)) return;
        const CX = this.getEnabledCandidates(RX.root),
          fX = new Set(CX);
        let aX = XX;
        for (; aX && !fX.has(aX);) aX = aX === RX.root ? null : aX.parentElement;
        if (!(aX instanceof HTMLElement)) return;
        const nX = (0, Cf.p)(RX.layer);
        this.memory.enter(nX), this.memory.remember(nX, aX, RX.root, (() => CX))
      }
      notePageEnteredByCursor(XX) {
        return this.memory.enter(XX)
      }
      recallStop(XX, RX) {
        return this.findRemembered(XX, RX)
      }
      focusWhenFound(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: XX,
          untilMs: performance.now() + RX,
          holdWhile: CX
        }
      }
      getEnabledCandidates(XX) {
        return (0, tX.g)(XX).filter((XX => !(0, tX.w)(XX)))
      }
      onFrame(XX) {
        var RX;
        const CX = hf();
        if (!CX) return;
        const fX = null !== (RX = this.findOpenDropdown(CX)) && void 0 !== RX ? RX : CX,
          aX = performance.now(),
          nX = (0, Cf.p)(fX.layer);
        if (nX !== this.layerKey || fX.root !== this.layerRoot) {
          const RX = this.focused;
          if (null !== this.layerKey && fX.root === this.layerRoot && RX && (0, tX.t)(RX, fX.root)) this.continueLayer(nX, RX), this.wasActive || this.resume(fX.root, aX);
          else {
            const RX = !this.wasActive && !XX.wokeDevice,
              AX = "death" === this.layerKind || RX,
              oX = this.enterLayer(fX, nX);
            "popup" !== fX.layer.kind || fX !== CX || oX ? "menu" === fX.layer.kind && AX && "inGame" === iX.d.get("gameState") && !(0, AC.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = aX + Uf.b) : (this.pressGuardExtends = RX, this.pressGuardUntilMs = aX + (RX ? Uf.b : AX ? 500 : 250))
          }
        } else this.wasActive || this.resume(fX.root, aX);
        if (this.layerKind = fX.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), XX.wokeDevice && this.focusPointedStop(fX.root), this.validateFocus(fX, aX), aX < this.pressGuardUntilMs && this.pressGuardExtends && (XX.wasPressed((0, cX.g)("menuConfirm")) || XX.wasPressed((0, cX.g)("menuBack"))) && (this.pressGuardUntilMs = aX + Uf.b), aX >= this.pressGuardUntilMs && this.handleButtons(XX, fX)) return;
        const AX = "hybrid" === Sf();
        if (AX && (XX => {
            const RX = Gf();
            return RX !== jf && (jf = RX, uf.lock()), uf.update(XX, (0, hX.i)().moveDeadzone)
          })(XX.leftStick)) return oX = this.getHandoff(), Tf = Nf(oX), bf = Gf(), void dX.b.handOffHeldInput();
        var oX;
        this.handleDirections(XX, fX, aX, !AX), this.handleScroll(XX, fX)
      }
      findOpenDropdown(XX) {
        const RX = XX.root.querySelector(wf);
        if (!RX || !(0, tX.r)(RX)) return null;
        let CX = this.dropdownLayers.get(RX);
        return CX || (this.dropdownLayerCounter++, CX = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: XX.layer.kind,
          getRoot: () => RX,
          close: () => {
            (0, IX.l)(RX)
          },
          memoryKey: null
        }, this.dropdownLayers.set(RX, CX)), {
          layer: CX,
          root: RX,
          order: XX.order
        }
      }
      focusPointedStop(XX) {
        const RX = (0, PX.e)(),
          CX = RX ? document.elementFromPoint(RX.x, RX.y) : null;
        if (!CX || !XX.contains(CX)) return;
        const fX = rf(CX, XX, this.getEnabledCandidates(XX));
        fX && this.setFocus(fX, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(XX, RX) {
        const CX = this.beginLayer(XX, RX),
          fX = Wf();
        return fX && Xa(fX, XX.root) ? (this.takeOver(XX.root, fX, this.enteredLayerAtMs), CX) : (this.restoreLayerFocus(XX.root, CX), CX)
      }
      beginLayer(XX, RX) {
        return this.layerKey = RX, this.layerRoot = XX.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(RX)
      }
      restoreLayerFocus(XX, RX) {
        const CX = RX && this.layerKey ? this.findRemembered(XX, this.layerKey) : null;
        this.restoredFromMemory = null !== CX, this.setFocus(null !== CX && void 0 !== CX ? CX : this.pickInitial(XX, {
          waitForContent: !0
        }))
      }
      continueLayer(XX, RX) {
        this.layerKey = XX;
        const CX = this.memory.enter(XX);
        this.restoreOnFocusLoss = CX, this.movedInLayer && !CX && this.rememberFocus(RX)
      }
      resume(XX, RX) {
        var CX;
        const fX = Wf();
        fX && Xa(fX, XX) ? this.takeOver(XX, fX, RX) : null !== (CX = this.focused) && void 0 !== CX && CX.isConnected && Ef(null, this.focused, (0, IX.C)(this.focused))
      }
      pickPreferred(XX) {
        var RX;
        return null !== (RX = this.layerKey ? this.findRemembered(XX, this.layerKey) : null) && void 0 !== RX ? RX : this.pickInitial(XX, {
          waitForContent: !0
        })
      }
      findRemembered(XX, RX) {
        return this.memory.has(RX) ? this.memory.recall(RX, this.getEnabledCandidates(XX)) : null
      }
      getHandoff() {
        var XX, RX, CX;
        const fX = null !== (XX = this.focused) && void 0 !== XX && XX.isConnected ? this.focused : null,
          aX = null !== (RX = this.layerRoot) && void 0 !== RX && RX.isConnected ? this.layerRoot : null;
        return {
          point: fX ? (0, IX.C)(fX) : null !== (CX = this.lastFocusedCentre) && void 0 !== CX ? CX : this.getLayerStartPoint(aX),
          element: fX,
          direction: null
        }
      }
      getLayerStartPoint(XX) {
        if (!XX) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const RX = this.pickInitial(XX, {
          includeDisabled: !0
        });
        return (0, IX.C)(null !== RX && void 0 !== RX ? RX : XX)
      }
      takeOver(XX, RX, CX) {
        const {
          element: fX,
          direction: aX,
          point: nX
        } = RX, AX = fX instanceof HTMLElement && (0, tX.t)(fX, XX) ? fX : null;
        if (!aX) {
          const RX = this.focused;
          return AX ? this.setFocus(AX, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(XX, nX), void(this.focused && this.focused === RX && this.focused.isConnected && Ef(null, this.focused, (0, IX.C)(this.focused)))
        }
        if (this.dpadRepeats.get(aX).update(!0, CX), AX) return this.setFocus(AX, {
          scroll: !1,
          byUser: !0
        }), void this.move(XX, aX, CX, !0);
        const oX = this.getEnabledCandidates(XX),
          iX = oX.map(tf),
          LX = TC(new DOMRect(nX.x, nX.y, 0, 0), iX, aX),
          cX = LX >= 0 ? LX : WC(nX, iX);
        this.setFocus(cX >= 0 ? oX[cX] : this.pickInitial(XX), {
          byUser: !0
        })
      }
      focusNearest(XX, RX) {
        const CX = this.getEnabledCandidates(XX),
          fX = WC(RX, CX.map(tf));
        this.setFocus(fX >= 0 ? CX[fX] : this.pickInitial(XX), {
          byUser: !0
        })
      }
      pickDefault(XX) {
        let {
          includeDisabled: RX = !1,
          exclude: CX = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fX = [...XX.querySelectorAll(If)].filter((fX => (null === CX || void 0 === CX || !CX.has(fX)) && (RX ? (0, tX.A)(fX, XX) : (0, tX.t)(fX, XX)))),
          aX = vf(fX.map(kf));
        return aX >= 0 ? fX[aX] : null
      }
      pickNewAreaStart(XX, RX) {
        const CX = [...XX.querySelectorAll(Of)].filter(tX.r);
        for (const fX of [...(0, tX.i)(XX), ...CX]) {
          if (RX.has(fX)) continue;
          const XX = this.getEnabledCandidates(fX),
            CX = vf(XX.map(kf));
          if (CX >= 0) return XX[CX]
        }
        return null
      }
      pickInitial(XX) {
        let {
          includeDisabled: RX = !1,
          waitForContent: CX = !1,
          enteredAtMs: fX = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aX = this.pickDefault(XX, {
          includeDisabled: RX
        });
        if (aX) return aX;
        const nX = XX => RX ? (0, tX.g)(XX) : this.getEnabledCandidates(XX);
        let AX = [];
        for (const hX of (0, tX.i)(XX))
          if (AX = nX(hX), AX.length > 0) break;
        if (0 === AX.length) {
          if (CX && performance.now() - fX < 1e4 && (0, tX.n)(XX)) return null;
          AX = nX(XX)
        }
        const oX = AX.map(tf),
          iX = xX(null),
          LX = AX.filter(((XX, RX) => yX(oX[RX], iX))),
          cX = LX.length > 0 ? LX : AX,
          dX = vf(cX.map(kf));
        return dX >= 0 ? cX[dX] : null
      }
      validateFocus(XX, RX) {
        if (this.pendingFocus) {
          var CX, fX;
          const aX = this.pendingFocus.find();
          if (aX && (0, tX.t)(aX, XX.root)) return this.pendingFocus = null, void this.setFocus(aX, {
            byUser: !0
          });
          RX > this.pendingFocus.untilMs && (null === (CX = (fX = this.pendingFocus).holdWhile) || void 0 === CX || !CX.call(fX)) && (this.pendingFocus = null)
        }
        const aX = this.focused,
          nX = !!aX && (0, tX.t)(aX, XX.root);
        if (!(!nX && aX && aX === this.lastActivated && RX - this.lastActivatedAtMs < 5e3 && XX.root.contains(aX) && (0, tX.r)(aX) && (0, tX.w)(aX))) {
          if (!nX && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = RX, void this.restoreLayerFocus(XX.root, !0);
          if ((!nX || !this.movedInLayer && !this.scrolledInLayer) && !(RX - this.lastRefocusCheckMs < (nX ? 200 : 50)))
            if (this.lastRefocusCheckMs = RX, nX) {
              const CX = RX - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(XX.root) : null,
                fX = null !== CX && void 0 !== CX ? CX : this.restoredFromMemory ? null : this.pickDefault(XX.root);
              fX && fX !== aX && this.setFocus(fX)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const RX = this.pendingFocus;
                return this.focusNearest(XX.root, this.lastFocusedCentre), void(this.pendingFocus = RX)
              }
              this.setFocus(this.pickPreferred(XX.root))
            }
        }
      }
      handleButtons(XX, RX) {
        if (XX.wasPressed((0, cX.g)("menuToggleCursor"))) return zf(this.getHandoff()), !0;
        if (XX.wasPressed((0, cX.g)("menuBack"))) {
          const XX = (0, IX.l)(RX.root);
          return XX ? this.setFocus(XX, {
            byUser: !0
          }) : DC(this, RX.root) || ((0, IX.f)(RX.root) ? this.returnToOpener(RX.root) : this.backToStrip(RX.root) || Pf()), !0
        }
        const CX = (0, cX.g)("menuConfirm");
        var fX, aX;
        XX.wasPressed(CX) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (fX = null === (aX = this.focused) || void 0 === aX ? void 0 : aX.getAttribute("data-pad-repeat")) && void 0 !== fX ? fX : null, this.confirmRepeated = XX.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (XX.wasReleased(CX)) {
          const XX = this.confirmPressedOn;
          if (this.confirmPressedOn = null, XX && !this.confirmRepeated && XX === this.focused && XX.isConnected && !(0, tX.w)(XX)) {
            const CX = XX.matches("[data-pad-tab]") ? XX.closest(sf) : null;
            CX ? this.enterTab(XX, CX, RX.root, performance.now()) : this.activate(XX)
          }
          return !0
        }
        return this.repeatConfirm(XX, CX), rC(this, XX, RX)
      }
      repeatConfirm(XX, RX) {
        const CX = this.confirmPressedOn;
        CX && null !== this.confirmRepeatKey && XX.isHeld(RX) && (CX === this.focused && CX.isConnected && !(0, tX.w)(CX) && CX.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? CX.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(CX)) : this.confirmRepeatKey = null)
      }
      backToStrip(XX) {
        const RX = this.focused;
        if (!(0, hX.i)().menuBackToCategories) return !1;
        const CX = null !== RX && void 0 !== RX && RX.isConnected ? this.tabStripNav.backToStrip(RX, this.getEnabledCandidates(XX), XX) : null;
        return CX && this.setFocus(CX, {
          byUser: !0
        }), null !== CX
      }
      returnToOpener(XX) {
        const RX = this.lastActivatedKey;
        RX && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var CX;
          return null !== (CX = this.getEnabledCandidates(XX).find((XX => (0, IX.D)(XX) === RX))) && void 0 !== CX ? CX : null
        })))
      }
      activate(XX) {
        var RX;
        if ((0, Ff.d)(XX) || (0, IX.E)(XX)) return;
        this.lastActivatedKey = null !== (RX = (0, IX.D)(XX)) && void 0 !== RX ? RX : this.lastActivatedKey, this.lastActivated = XX, this.lastActivatedAtMs = performance.now(), this.rememberFocus(XX);
        const CX = this.layerRoot;
        if (CX) {
          const RX = new Set(CX.querySelectorAll(If)),
            fX = new Set(CX.querySelectorAll(`[data-pad-initial-area], ${Of}`)),
            aX = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var aX;
            return (0, tX.t)(XX, CX) ? null : null !== (aX = this.pickDefault(CX, {
              exclude: RX
            })) && void 0 !== aX ? aX : this.pickNewAreaStart(CX, fX)
          }), 5e3, (() => XX.isConnected && (0, tX.w)(XX) && performance.now() - aX < 6e4))
        }(0, IX.b)(XX), (0, IX.h)(XX)
      }
      handleDirections(XX, RX, CX, fX) {
        const aX = MC(RX.layer.kind) ? (0, cX.g)("chat") : null;
        for (const oX of GX.A) {
          this.dpadRepeats.get(oX).update(XX.isHeld(oX), CX) && (oX !== aX || XX.wasPressed(oX)) && this.move(RX.root, oX, CX, !0)
        }
        const nX = fX ? (0, GX.j)(XX.leftStick, (0, hX.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          AX = this.stickRepeat.update((0, GX.cb)(nX), CX);
        if (AX && this.move(RX.root, AX, CX, !0), this.retryMove && CX >= this.retryMove.atMs) {
          const {
            direction: XX
          } = this.retryMove;
          this.retryMove = null, this.move(RX.root, XX, CX, !1)
        }
      }
      move(XX, RX, CX, fX) {
        var aX;
        let nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (aX = this.tabOpenWait) || void 0 === aX ? void 0 : aX.wait) && RX === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const AX = this.focused;
        if (!AX || !AX.isConnected) {
          const RX = this.pickInitial(XX);
          return void(RX && this.setFocus(RX, {
            byUser: !0
          }))
        }
        const oX = "Left" === RX || "Right" === RX,
          iX = oX ? (0, Ff.d)(AX) : null;
        if (iX) return void iX.adjust("Left" === RX ? -1 : 1);
        const LX = XX => null !== XX.closest("[data-pad-friends-column]"),
          cX = LX(AX),
          dX = tf(AX),
          hX = oX || AX.closest(sf) ? null : (XX => {
            const RX = new Map;
            return CX => {
              const fX = CX.closest(sf);
              if (!fX) return !1;
              let aX = RX.get(fX);
              if (void 0 === aX) {
                const CX = tf(fX);
                aX = QC(XX, CX) && (CX.right <= XX.left || CX.left >= XX.right), RX.set(fX, aX)
              }
              return aX
            }
          })(dX),
          PX = null !== AX.closest(Hf),
          GX = this.getEnabledCandidates(XX).filter((XX => XX !== AX && (oX || LX(XX) === cX) && !(null !== hX && void 0 !== hX && hX(XX)) && (PX || !XX.closest(Hf)))),
          NX = GX.map(tf),
          eX = pX(AX, "y", XX),
          bX = xX(eX);
        if (!nX && !yX(dX, bX)) {
          const XX = GX.filter(((XX, RX) => yX(NX[RX], bX)));
          if (XX.length > 0) {
            const RX = {
              x: bX.left + bX.width / 2,
              y: bX.top + bX.height / 2
            };
            return void this.setFocus(XX[WC(RX, XX.map(tf))], {
              byUser: !0
            })
          }
        }
        const QX = oX ? ((XX, RX, CX) => {
            const fX = tf(XX),
              aX = XX.closest(sf),
              nX = aX ? tf(aX) : null;
            return RX.map(((RX, AX) => {
              const oX = CX[AX];
              if (oX.bottom > fX.top && oX.top < fX.bottom) return !0;
              const iX = RX.closest(sf);
              if (aX && nX) return iX !== aX && (null !== iX || oX.bottom <= nX.top || oX.top >= nX.bottom);
              if (iX) return !QC(fX, tf(iX));
              let LX = XX;
              for (let CX = XX.parentElement; CX && !CX.contains(RX); CX = CX.parentElement) LX = CX;
              const cX = tf(LX);
              return oX.right > cX.left && oX.left < cX.right
            }))
          })(AX, GX, NX) : void 0,
          TX = oX && !AX.closest(sf) ? (XX => XX.map((XX => !XX.closest(yf))))(GX) : void 0,
          uX = ((XX, RX) => {
            const CX = [];
            for (let aX = XX; aX; aX = aX.parentElement) CX.push(aX);
            const fX = new Map;
            return CX.forEach(((XX, RX) => {
              fX.set(XX, CX.length - 1 - RX)
            })), RX.map((XX => {
              for (let RX = XX; RX; RX = RX.parentElement) {
                const XX = fX.get(RX);
                if (void 0 !== XX) return XX
              }
              return -1
            }))
          })(AX, GX),
          jX = oX ? "x" : "y",
          SX = pX(AX, jX, XX);
        let zX = TC(dX, NX, RX, uX, QX, TX);
        if (zX >= 0 && SX && !SX.contains(GX[zX])) {
          const XX = GX.flatMap(((XX, RX) => SX.contains(XX) ? [RX] : [])),
            CX = RX => RX && XX.map((XX => RX[XX])),
            fX = TC(dX, XX.map((XX => NX[XX])), RX, XX.map((XX => uX[XX])), CX(QX), CX(TX));
          zX = fX >= 0 ? XX[fX] : zX
        }
        if (zX >= 0) return void this.moveTo(AX, GX[zX], GX, XX, RX, nX);
        if (!fX) return;
        const WX = "Right" === RX || "Down" === RX ? 1 : -1;
        if (SX && UX(SX, jX, WX)) {
          const XX = "y" === jX ? SX.clientHeight : SX.clientWidth;
          FX(SX, jX, WX * XX * .5), this.retryMove = {
            direction: RX,
            atMs: CX + 80
          }
        }
      }
      moveTo(XX, RX, CX, fX, aX, nX) {
        const AX = this.tabStripNav.findTabContent(XX, RX, CX);
        AX && "true" !== XX.dataset.padSelected ? this.openTab(XX, AX, fX, aX) : nX && !AX || this.setFocus(this.tabStripNav.redirect(XX, RX, CX, fX), {
          byUser: !0
        })
      }
      openTab(XX, RX, CX, fX) {
        const aX = RX.parentElement;
        (0, IX.b)(XX), this.focusWhenFound((() => "true" !== XX.dataset.padSelected ? null : RX.isConnected ? this.tabStripNav.pickContentStart(RX, this.getEnabledCandidates(CX), CX) : aX ? this.tabStripNav.pickReplacedContentStart(XX, aX, this.getEnabledCandidates(CX), CX) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: fX
        }
      }
      enterTab(XX, RX, CX, fX) {
        this.move(CX, (XX => {
          const RX = [...XX.querySelectorAll(qf)].filter((RX => RX.closest(Kf) === XX));
          if (RX.length >= 2) {
            const XX = RX[0].getBoundingClientRect(),
              CX = RX[1].getBoundingClientRect();
            return Math.abs(CX.top - XX.top) > Math.abs(CX.left - XX.left) ? "Right" : "Down"
          }
          const CX = XX.getBoundingClientRect();
          return CX.height > CX.width ? "Right" : "Down"
        })(RX), fX, !1, !0), this.focused !== XX || this.pendingFocus || this.activate(XX)
      }
      handleScroll(XX, RX) {
        const CX = (0, GX.j)(XX.rightStick, .2);
        if (0 === CX.x && 0 === CX.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const fX = XX.dtMs / 1e3;
        for (const nX of ["x", "y"]) {
          var aX;
          const XX = CX[nX];
          if (0 === XX) continue;
          const AX = null !== (aX = pX(this.focused, nX, RX.root)) && void 0 !== aX ? aX : VX(RX.root, nX);
          if (!AX) continue;
          const oX = Math.sign(XX) * XX * XX * 1500 * fX + this.scrollRemainder[nX],
            iX = Math.trunc(oX);
          this.scrollRemainder[nX] = oX - iX, 0 !== iX && (FX(AX, nX, iX), this.scrolledInLayer = !0)
        }
      }
    };
    var Ca = CX(9409);
    var fa = CX(9895);
    const aa = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      na = {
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
          ...aa,
          minIntervalMs: 1e3
        },
        preview: {
          ...aa,
          minIntervalMs: 0
        }
      };
    const Aa = new class {
        constructor(XX) {
          this.deps = XX, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = XX => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", XX))
          }
        }
        play(XX, RX) {
          const CX = na[XX];
          if (!this.deps.isVibrationOn() || CX.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const fX = this.lastPlayedMs[XX];
          if (void 0 !== fX && RX - fX < CX.minIntervalMs) return !1;
          const aX = this.deps.getActuator();
          if (!aX) return !1;
          this.lastPlayedMs[XX] = RX;
          const {
            duration: nX,
            strongMagnitude: AX,
            weakMagnitude: oX
          } = CX;
          try {
            aX.playEffect("dual-rumble", {
              duration: nX,
              strongMagnitude: AX,
              weakMagnitude: oX
            }).catch(this.logFailure)
          } catch (iX) {
            this.logFailure(iX)
          }
          return !0
        }
      }({
        getActuator: () => (XX => {
          const RX = null === XX || void 0 === XX ? void 0 : XX.vibrationActuator;
          return "function" === typeof(null === RX || void 0 === RX ? void 0 : RX.playEffect) ? RX : null
        })(AX.g.getActiveGamepad()),
        isVibrationOn: () => (0, hX.i)().vibration,
        isPadInUse: PX.l
      }),
      oa = XX => {
        Aa.play(XX, performance.now())
      };
    var ia = CX(9418),
      La = CX(4035),
      ca = CX(123),
      da = CX(34),
      ha = CX(723);
    class Pa {
      constructor(XX) {
        this.deps = XX
      }
      check() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const RX = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!RX) return "skipped";
        const CX = XX ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === CX || this.deps.readReportedVisitId() === CX ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(CX), this.deps.Wd(RX, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Ga = "controllerUsageReportedVisit";
    var Na = CX(1503),
      ea = CX(1926),
      ba = CX(710),
      Qa = CX(1585),
      Ta = CX(1335);
    const ua = XX => ({
        translationKey: `controller:${XX}`
      }),
      ja = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: ua("padButtonView"),
        Menu: ua("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: ua("padButtonDpadUp"),
        Down: ua("padButtonDpadDown"),
        Left: ua("padButtonDpadLeft"),
        Right: ua("padButtonDpadRight"),
        Home: ua("padButtonHome"),
        LeftStick: ua("padButtonLeftStick"),
        RightStick: ua("padButtonRightStick")
      },
      Sa = {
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
          View: ua("padButtonCreate"),
          Menu: ua("padButtonOptions")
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
      za = (XX, RX) => {
        var CX;
        const fX = null !== (CX = Sa[XX][RX]) && void 0 !== CX ? CX : ja[RX];
        return "string" === typeof fX ? fX : (0, aX.z)(Ta.d.get().getCurrentLanguageCode(), fX.translationKey)
      },
      Wa = XX => {
        let {
          glyph: RX,
          family: CX,
          className: fX
        } = XX;
        const aX = (0, PX.z)(),
          nX = null !== CX && void 0 !== CX ? CX : aX,
          AX = (0, ia.g)(nX, RX);
        return (0, KX.jsx)("span", {
          className: vX()("ControllerGlyph", fX),
          role: "img",
          "aria-label": za(nX, RX),
          style: {
            "--pad-glyph-mask": `url(${AX})`,
            "--pad-glyph-aspect": (0, ia.d)(nX, RX)
          }
        })
      };
    var Za = CX(2113);
    const Ja = XX => {
      let {
        action: RX
      } = XX;
      const {
        t: CX
      } = (0, aX.E)();
      switch (RX.kind) {
        case "reload":
          return (0, KX.jsx)("span", {
            children: CX("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, KX.jsx)(Za.e, {
            text: RX.description ? [{
              icon: RX.icon
            }, ` ${RX.description}`] : [{
              icon: RX.icon
            }]
          });
        case "touchButton":
          return (0, KX.jsx)(Za.e, {
            text: RX.label
          })
      }
    };
    var pa = CX(9902);
    const Ba = XX => {
      let {
        hold: RX
      } = XX;
      return (0, KX.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${RX.holdMs}ms`
        },
        children: (0, KX.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, RX.id)
    };
    var Va = CX(9932),
      Ma = CX(9940),
      Ua = CX(9949),
      Fa = CX(9924);
    const xa = () => {
        const {
          gameState: XX
        } = (0, iX.n)(["gameState"]), RX = (0, PX.x)(), [fX, aX] = (0, kX.useState)(!1), [nX, AX] = (0, kX.useState)(!1);
        return (0, kX.useEffect)((() => {
          "inGame" === XX && aX(!0)
        }), [XX]), (0, kX.useEffect)((() => {
          if (!fX) return;
          let XX = null,
            RX = !1;
          return (ba.I ? Promise.all([CX.e(85), CX.e(105), CX.e(307), CX.e(127), CX.e(257), CX.e(255), CX.e(104)]).then((() => CX(42511))).then((XX => XX.startWasmPadGameplay)) : Promise.all([CX.e(85), CX.e(265), CX.e(264), CX.e(113), CX.e(89), CX.e(86), CX.e(87), CX.e(88), CX.e(213), CX.e(261), CX.e(91), CX.e(105), CX.e(253), CX.e(267), CX.e(112), CX.e(124), CX.e(258), CX.e(142), CX.e(241), CX.e(102), CX.e(90), CX.e(251), CX.e(185), CX.e(257), CX.e(123)]).then((() => CX(42655))).then((XX => XX.startPadGameplay))).then((CX => {
            RX || (XX = CX())
          })).catch((XX => {
            console.error("Pad gameplay failed to load", XX), RX || AX(!0)
          })), () => {
            var CX;
            RX = !0, null === (CX = XX) || void 0 === CX || CX()
          }
        }), [fX]), (0, kX.useEffect)((() => {
          nX && RX && (AX(!1), Na.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((XX => {
            !0 === XX && (0, ea.reloadBloxd)()
          })))
        }), [nX, RX]), (0, KX.jsxs)(KX.Fragment, {
          children: [(0, KX.jsx)(ya, {}), (0, KX.jsx)(ka, {}), (0, KX.jsx)(ma, {})]
        })
      },
      ya = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = (0, PX.x)(), {
          gameState: CX,
          isUiHidden: fX
        } = (0, iX.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: nX
        } = (0, hX.o)(), AX = (0, pa.j)(), oX = (0, pa.m)(), [LX, dX] = (0, kX.useState)(Ua.c);
        return (0, Qa.c)(Fa.o, dX), !RX || nX || fX || "inGame" !== CX || !AX && !LX ? null : (0, KX.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [AX && (0, KX.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, KX.jsx)(Wa, {
              glyph: (0, cX.g)("actionButton")
            }), (0, KX.jsx)(Ja, {
              action: AX
            }), oX && (0, KX.jsx)("span", {
              className: "PadActionHintMore",
              children: XX("controller:gameplayActionWheelHint")
            })]
          }), LX && (0, KX.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, KX.jsx)(Wa, {
              glyph: (0, cX.g)("pickBlock")
            }), (0, KX.jsx)("span", {
              children: XX("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      ka = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = (0, PX.x)(), {
          gameState: CX,
          isUiHidden: fX
        } = (0, iX.n)(["gameState", "isUiHidden"]), [nX, AX] = (0, kX.useState)(Va.e);
        return (0, Qa.c)(Fa.m, AX), RX && !fX && "inGame" === CX && nX ? (0, KX.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, KX.jsx)("span", {
            children: XX("controller:gameplayDropStack")
          }), (0, KX.jsx)(Ba, {
            hold: nX
          })]
        }) : null
      },
      ma = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = (0, PX.x)(), {
          gameState: CX,
          isUiHidden: fX
        } = (0, iX.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: nX
        } = (0, hX.o)(), [AX, oX] = (0, kX.useState)(Ma.c);
        return (0, Qa.c)(Fa.i, oX), RX && !fX && "inGame" === CX && AX ? (0, KX.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!nX && (0, KX.jsx)(Wa, {
            glyph: (0, cX.g)("attack")
          }), (0, KX.jsx)("span", {
            children: XX("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var va = CX(9951),
      Ka = CX(2165),
      qa = CX(3460),
      la = CX(9394);
    const Ya = XX => XX && !(0, va.e)(Ka.d.get("shopInfo")),
      Da = () => {
        const XX = "inGame" === (0, iX.n)(["gameState"]).gameState;
        return (0, qa.h)("shopInfo", (() => {
          (0, la.g)(Ya(XX))
        })), (0, kX.useEffect)((() => {
          (0, la.g)(Ya(XX))
        }), [XX]), null
      },
      Ia = () => {
        const {
          t: XX
        } = (0, aX.E)(), {
          hideButtonHints: RX
        } = (0, hX.o)();
        (0, PX.z)();
        const CX = (0, vR.l)();
        return (0, kX.useEffect)((() => (() => {
          const XX = dX.b.register({
              name: "inventory",
              isActive: aC.isActive,
              onFrame: aC.onFrame,
              onDeactivate: aC.onDeactivate,
              wakePressActs: aC.wakePressActs
            }),
            RX = XX => {
              aC.noteRealPointer(XX), aC.shouldBlockRealPointer(XX) && XX.stopPropagation()
            };
          for (const AX of nC) window.addEventListener(AX, RX, !0);
          const CX = (0, EX.j)((() => {
              "inventory" !== dX.b.getActiveConsumerName() && aC.forgetSurface()
            })),
            fX = XX => {
              const RX = XX.target;
              (0, PX.l)() && (0, sX.i)(RX) && RX.closest(jR) && (0, EX.i)() && (0, EX.n)(RX)
            };
          document.addEventListener("focusout", fX, !0);
          const {
            invalidate: aX,
            onScroll: nX
          } = aC.targets;
          return document.addEventListener("scroll", nX, !0), window.addEventListener("resize", aX), () => {
            XX(), CX();
            for (const XX of nC) window.removeEventListener(XX, RX, !0);
            document.removeEventListener("scroll", nX, !0), document.removeEventListener("focusout", fX, !0), window.removeEventListener("resize", aX), aC.targets.disconnect()
          }
        })()), []), (0, KX.jsxs)(KX.Fragment, {
          children: [(0, KX.jsx)(DX, {
            placer: aC.ring,
            className: "InventorySlotCursorRing"
          }), CX.showing && !RX && (0, KX.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: gX(CX).map((RX => {
              let {
                actions: fX,
                labelKey: aX
              } = RX;
              return (0, KX.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [fX.map((XX => (0, KX.jsx)(Wa, {
                  glyph: (0, cX.g)(XX)
                }, XX))), (0, KX.jsx)("span", {
                  children: XX(`controller:${aX}`)
                }), "inventoryDrop" === aX && CX.dropStackHold && (0, KX.jsx)(Ba, {
                  hold: CX.dropStackHold
                })]
              }, aX)
            }))
          })]
        })
      },
      wa = [{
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
      Ha = XX => Array.from(XX).map((XX => ({
        type: "char",
        char: XX,
        width: 1
      }))),
      sa = function(XX) {
        return {
          type: "command",
          command: XX,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Oa = [sa("page", 2), sa("otherPage"), sa("caretLeft"), sa("space", 3), sa("caretRight"), sa("close", 1.5), sa("submit", 1.5)],
      ga = [sa("page", 2), sa("otherPage"), sa("caretLeft"), sa("space", 2), sa("caretRight"), sa("newline"), sa("close", 1.5), sa("submit", 1.5)],
      Ea = [
        [...Ha("1234567890"), sa("backspace")], Ha("qwertyuiop/"), Ha("asdfghjkl'?"), [sa("shift", 2), ...Ha("zxcvbnm,.")]
      ],
      ta = [
        [...Ha("1234567890"), sa("backspace")], Ha("!@#$%^&*()/"), Ha('-_=+[]{};:"'), Ha("~`|\\<>'\u20ac\xa3,.")
      ],
      ra = {
        letters: Ea,
        accents: [
          [...Ha("1234567890"), sa("backspace")], Ha("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Ha("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [sa("shift", 2), ...Ha("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: ta
      },
      Xn = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Rn = (XX, RX) => "letters" === XX ? RX ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === XX ? "symbols" : "accents"
      },
      Cn = function(XX, RX) {
        const CX = ((XX, RX) => [...ra[XX], RX ? ga : Oa])(XX, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === RX) return CX;
        const fX = Math.min(2, fn(CX[0]) / RX);
        return [Array.from({
          length: RX
        }, ((XX, RX) => ({
          type: "phrase",
          phraseIndex: RX,
          width: fX
        }))), ...CX]
      },
      fn = XX => XX.reduce(((XX, RX) => XX + RX.width), 0),
      an = XX => Math.max(...XX.map(fn)),
      nn = (XX, RX) => {
        const CX = XX[RX.row];
        let fX = (an(XX) - fn(CX)) / 2;
        for (let aX = 0; aX < RX.col; aX++) fX += CX[aX].width;
        return fX + CX[RX.col].width / 2
      },
      An = (XX, RX, CX) => {
        let fX = 0,
          aX = 1 / 0;
        for (let nX = 0; nX < XX[RX].length; nX++) {
          const AX = Math.abs(nn(XX, {
            row: RX,
            col: nX
          }) - CX);
          AX < aX - 1e-9 && (fX = nX, aX = AX)
        }
        return fX
      },
      Ln = (XX, RX) => {
        const CX = Math.max(0, Math.min(XX.length - 1, RX.row));
        return {
          row: CX,
          col: Math.max(0, Math.min(XX[CX].length - 1, RX.col))
        }
      },
      cn = (XX, RX, CX) => "once" === XX && RX - CX <= 400 ? "caps" : "off" === XX ? "once" : "off",
      dn = (XX, RX) => "once" === XX && (XX => XX.toLowerCase() !== XX.toUpperCase())(RX) ? "off" : XX,
      hn = (XX, RX, CX) => {
        if ("symbols" === RX || "off" === CX) return XX;
        const fX = XX.toUpperCase();
        return 1 === fX.length ? fX : XX
      };
    var Pn = CX(9833),
      Gn = CX(9963);
    const Nn = {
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
      en = ["yc", "nameTag"],
      bn = XX => {
        const RX = XX.target instanceof HTMLTextAreaElement && !en.includes(XX.kind);
        return Cn(XX.page, "chat" === XX.kind ? Gn.h.length : 0, RX)
      },
      Qn = XX => {
        const RX = XX.getBoundingClientRect(),
          CX = window.innerHeight,
          fX = RX.top + RX.height / 2 < CX / 2 ? "bottom" : "top",
          aX = "bottom" === fX ? CX - RX.bottom - 6 : RX.top - 6;
        return {
          placement: fX,
          maxHeightPx: Math.min(.46 * CX, Math.max(.3 * CX, aX))
        }
      },
      Tn = XX => {
        (0, pC.j)(XX) ? (0, pC.e)().close(): (Ra.noteChosenStop(XX), XX.blur())
      };
    class un {
      constructor(XX) {
        this.host = XX, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(XX, RX) {
        this.phraseTexts = XX, this.phrasesFill = RX
      }
      pressKey(XX) {
        const RX = this.host.getState(),
          CX = bn(RX),
          fX = CX[XX.row][XX.col];
        this.host.setState({
          ...RX,
          focus: XX,
          preferredX: nn(CX, XX)
        }), "char" === fX.type ? this.typeChar(fX.char) : "command" === fX.type ? this.runCommand(fX.command) : this.sendPhrase(fX.phraseIndex)
      }
      runCommand(XX) {
        const RX = this.host.getState();
        switch (XX) {
          case "backspace":
            (0, sX.e)(RX.target);
            break;
          case "space":
            (0, sX.g)(RX.target, " ");
            break;
          case "newline":
            (0, sX.g)(RX.target, "\n");
            break;
          case "caretLeft":
            (0, sX.j)(RX.target, -1);
            break;
          case "caretRight":
            (0, sX.j)(RX.target, 1);
            break;
          case "shift": {
            const XX = performance.now();
            this.host.setState({
              ...RX,
              shift: cn(RX.shift, XX, this.lastShiftPressMs)
            }), this.lastShiftPressMs = XX;
            break
          }
          case "page":
          case "otherPage": {
            const CX = Rn(RX.page, RX.accentsFirst)[XX];
            this.host.setState({
              ...RX,
              page: CX,
              focus: Ln(bn({
                ...RX,
                page: CX
              }), RX.focus)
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
            (0, pC.j)(RX.target) && (0, pC.e)().selectNextChannel()
        }
      }
      submit() {
        var XX, RX;
        const {
          target: CX
        } = this.host.getState();
        this.host.hide(), (0, pC.j)(CX) ? (0, pC.e)().submit() : (Ra.noteChosenStop(CX), null === (XX = (RX = (0, pC.i)(CX)).submit) || void 0 === XX || XX.call(RX), document.activeElement === CX && CX.blur())
      }
      close() {
        const {
          target: XX
        } = this.host.getState();
        this.host.hide(), Tn(XX)
      }
      typeChar(XX) {
        const {
          target: RX,
          page: CX,
          shift: fX
        } = this.host.getState();
        (0, sX.g)(RX, hn(XX, CX, fX)), this.host.setState({
          ...this.host.getState(),
          shift: dn(fX, XX)
        })
      }
      sendPhrase(XX) {
        if (this.phrasesFill) {
          const {
            target: RX
          } = this.host.getState(), CX = this.phraseTexts[XX];
          CX && (RX.setSelectionRange(0, RX.value.length), (0, sX.g)(RX, CX))
        } else Gn.k.claim(performance.now()) && (this.host.hide(), (0, pC.e)().sendLine(this.phraseTexts[XX]))
      }
    }
    var jn = CX(9854);
    const Sn = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      zn = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Wn {
      constructor(XX, RX) {
        this.host = XX, this.editor = RX, this.lastDirection = null, this.navRepeat = new GX.b((0, NX.c)(Sn)), this.commandRepeats = new Map(wa.filter((XX => {
          let {
            repeats: RX
          } = XX;
          return RX
        })).map((XX => {
          let {
            command: RX
          } = XX;
          return [RX, (0, NX.c)(zn)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const XX of this.commandRepeats.values()) XX.reset()
      }
      onVisibleFrame(XX) {
        const RX = performance.now();
        for (const {
            command: aX,
            action: nX
          }
          of wa) {
          const CX = (0, cX.g)(nX),
            fX = this.commandRepeats.get(aX);
          if ((fX ? fX.update(XX.isHeld(CX), RX) : XX.wasPressed(CX)) && (this.editor.runCommand(aX), !this.host.getState().visible)) return
        }
        if (XX.wasPressed((0, cX.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const CX = this.readNavDirection(XX);
        this.lastDirection = CX;
        const fX = this.navRepeat.update(CX, RX);
        fX && this.navigate(fX)
      }
      onHiddenFrame(XX, RX) {
        var CX;
        if (XX.wasPressed((0, cX.g)("keyboardClose"))) return void Tn(RX);
        const fX = (0, cX.g)("keyboardType");
        if (XX.wasPressed(fX)) return dX.b.consumeButton(fX), void this.host.open(RX);
        const aX = this.readNavDirection(XX),
          nX = null !== aX && aX !== this.lastDirection;
        if (this.lastDirection = aX, !nX || (0, pC.j)(RX)) return;
        const AX = (null === (CX = hf()) || void 0 === CX ? void 0 : CX.root.contains(RX)) || null !== RX.closest(".EntireInventoryWrapper");
        Tn(RX), AX && dX.b.handOffHeldInput()
      }
      navigate(XX) {
        const RX = this.host.getState();
        if ("Up" === XX && 0 === RX.focus.row && "chat" === RX.kind) return (0, pC.e)().stepHistory(), void this.host.setState({
          ...RX
        });
        const CX = ((XX, RX, CX, fX) => {
          if ("Left" === CX || "Right" === CX) {
            const fX = XX[RX.row].length,
              aX = (RX.col + ("Right" === CX ? 1 : -1) + fX) % fX,
              nX = {
                row: RX.row,
                col: aX
              };
            return {
              pos: nX,
              preferredX: nn(XX, nX)
            }
          }
          const aX = (RX.row + ("Down" === CX ? 1 : -1) + XX.length) % XX.length;
          return {
            pos: {
              row: aX,
              col: An(XX, aX, fX)
            },
            preferredX: fX
          }
        })(bn(RX), RX.focus, XX, RX.preferredX);
        this.host.setState({
          ...RX,
          focus: CX.pos,
          preferredX: CX.preferredX
        })
      }
      readNavDirection(XX) {
        for (const RX of GX.A)
          if (XX.isHeld(RX)) return RX;
        return (0, GX.cb)((0, GX.j)(XX.leftStick, (0, hX.i)().moveDeadzone))
      }
    }
    const Zn = ["Up", "Down", "Left", "Right"],
      Jn = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const pn = new class {
      constructor() {
        this.state = Nn, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new un(this), this.padInput = new Wn(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(XX) {
        const RX = XX.visible !== this.state.visible;
        this.state = XX;
        for (const CX of this.listeners) CX();
        RX && LX.j.ed(jn.e, XX.visible)
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      install() {
        const XX = dX.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, sX.i)(document.activeElement),
            onFrame: XX => {
              this.onFrame(XX)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: XX => Zn.includes(XX) || !this.state.visible && XX === (0, cX.g)("keyboardType")
          }),
          RX = XX => {
            const RX = XX.target;
            (0, sX.i)(RX) && (RX === this.pendingChatInput || (0, PX.l)() ? this.open(RX) : this.state.visible && RX !== this.state.target && (this.ownedField = null, this.hide()))
          },
          CX = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          fX = XX => {
            XX.isTrusted && this.state.visible && (XX => !XX.repeat && !Jn.has(XX.key) && !(0, Pn.b)(XX.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(XX.key))(XX) && this.hide()
          },
          aX = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Qn(this.state.target)
            })
          };
        document.addEventListener("focusin", RX, !0), document.addEventListener("focusout", CX, !0), window.addEventListener("keydown", fX, !0), window.addEventListener("resize", aX);
        const nX = LX.j.subscribe(Fa.d, (() => {
            this.openChat()
          })),
          AX = LX.j.subscribe(jn.h, (XX => {
            this.openForField(XX)
          }));
        return () => {
          XX(), document.removeEventListener("focusin", RX, !0), document.removeEventListener("focusout", CX, !0), window.removeEventListener("keydown", fX, !0), window.removeEventListener("resize", aX), LX.j.unsubscribe(nX), LX.j.unsubscribe(AX), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const XX = (0, pC.e)();
        XX ? document.activeElement !== XX.input ? (this.clearPendingChat(), this.pendingChatInput = XX.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), XX.open()) : this.open(XX.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(XX) {
        (0, sX.i)(XX) ? (document.activeElement !== XX && XX.focus(), document.activeElement === XX && this.open(XX)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", XX)
      }
      open(XX) {
        var RX;
        if (this.clearPendingChat(), this.ownedField = XX, this.state.visible && this.state.target === XX) return;
        this.restoreInputMode(), (0, sX.n)(XX), this.savedInputMode = XX.getAttribute("inputmode"), XX.setAttribute("inputmode", "none");
        const CX = {
          ...Nn,
          visible: !0,
          target: XX,
          kind: (0, pC.j)(XX) ? "chat" : null !== (RX = (0, pC.i)(XX).kind) && void 0 !== RX ? RX : null,
          accentsFirst: (fX = Ta.d.get().getCurrentLanguageCode(), Xn.has(fX)),
          ...Qn(XX)
        };
        var fX;
        const aX = bn(CX),
          nX = ((XX, RX) => {
            for (let CX = 0; CX < XX.length; CX++) {
              const fX = XX[CX].findIndex((XX => "char" === XX.type && XX.char === RX));
              if (-1 !== fX) return {
                row: CX,
                col: fX
              }
            }
            return null
          })(aX, "q");
        this.padInput.reset(), this.setState({
          ...CX,
          focus: nX,
          preferredX: nn(aX, nX)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Nn))
      }
      onFrame(XX) {
        if (this.releaseLostField()) return;
        const RX = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(XX) : (0, sX.i)(RX) && this.padInput.onHiddenFrame(XX, RX)
      }
      releaseLostField() {
        const XX = this.ownedField;
        return !(null === XX || XX.isConnected && document.activeElement === XX) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: XX
        } = this.state;
        XX && (null === this.savedInputMode ? XX.removeAttribute("inputmode") : XX.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Bn = CX(9970),
      Vn = CX(3859);
    const Mn = new Map(wa.map((XX => {
        let {
          command: RX,
          action: CX
        } = XX;
        return [RX, CX]
      }))),
      Un = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Fn = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        yc: "controller:keyboardTargetBookTitle"
      },
      xn = XX => {
        const RX = (() => {
          const [, XX] = (0, kX.useReducer)((XX => XX + 1), 0);
          return XX
        })();
        (0, kX.useEffect)((() => {
          if (!XX) return;
          const CX = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const aX of CX) XX.addEventListener(aX, RX);
          document.addEventListener("selectionchange", RX);
          const fX = new MutationObserver(RX);
          return fX.observe(XX, {
            attributeFilter: ["placeholder"]
          }), () => {
            fX.disconnect();
            for (const fX of CX) XX.removeEventListener(fX, RX);
            document.removeEventListener("selectionchange", RX)
          }
        }), [XX, RX])
      },
      yn = XX => {
        XX.preventDefault()
      },
      kn = XX => {
        "mouse" !== XX.pointerType && XX.preventDefault()
      },
      mn = () => {
        var XX;
        const {
          t: RX
        } = (0, aX.E)(), CX = (() => {
          const [XX, RX] = (0, kX.useState)(pn.getState());
          return (0, kX.useEffect)((() => pn.subscribe((() => {
            RX(pn.getState())
          }))), []), XX
        })(), fX = (0, PX.x)(), nX = (0, kX.useRef)(null);
        (0, hX.o)(), (0, PX.z)(), (0, kX.useEffect)((() => {
          const XX = pn.install(),
            RX = null;
          return () => {
            XX(), null === RX || void 0 === RX || RX()
          }
        }), []);
        const AX = (0, Bn.l)(),
          oX = CX.visible && "chat" === CX.kind ? CX.target : null;
        xn(oX);
        const iX = null !== (XX = null === oX || void 0 === oX ? void 0 : oX.value) && void 0 !== XX ? XX : "",
          LX = (0, Gn.d)(iX, iX.startsWith("/") ? (0, Vn.e)() : [], Gn.h.length),
          dX = iX.startsWith("/"),
          GX = dX ? Gn.h.map(((XX, RX) => {
            var CX;
            return null !== (CX = LX[RX]) && void 0 !== CX ? CX : ""
          })) : AX;
        if ((0, kX.useEffect)((() => {
            pn.editor.setPhraseRow(GX, dX)
          })), (0, kX.useEffect)((() => {
            const XX = nX.current;
            if (XX) return XX.addEventListener("touchstart", yn, {
              passive: !1
            }), () => {
              XX.removeEventListener("touchstart", yn)
            }
          }), [CX.visible]), !CX.visible) return null;
        const NX = bn(CX),
          eX = an(NX),
          bX = XX => "char" === XX.type ? hn(XX.char, CX.page, CX.shift) : "phrase" === XX.type ? GX[XX.phraseIndex] : (XX => {
            switch (XX) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === CX.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Un[Rn(CX.page, CX.accentsFirst)[XX]];
              case "space":
                return RX("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return RX("chat" === CX.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(XX.command),
          QX = XX => {
            pn.editor.pressKey(XX)
          };
        return (0, KX.jsxs)("div", {
          ref: nX,
          className: vX()(pC.o, "top" === CX.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: CX.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": NX.length,
            "--pad-keyboard-height": `${CX.maxHeightPx}px`
          },
          onPointerDown: kn,
          onMouseDown: yn,
          children: [(0, KX.jsx)(vn, {
            target: CX.target,
            label: CX.kind ? RX(Fn[CX.kind]) : CX.target.placeholder || RX("controller:keyboardTargetText")
          }), (0, KX.jsx)("div", {
            className: "PadKeyboardRows",
            children: NX.map(((XX, RX) => (0, KX.jsx)("div", {
              className: vX()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === XX[0].type
              }),
              children: XX.map(((XX, aX) => {
                const nX = fX && CX.focus.row === RX && CX.focus.col === aX,
                  AX = "command" === XX.type ? Mn.get(XX.command) : void 0;
                return (0, KX.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: XX.width / eX * 100 + "%"
                  },
                  children: (0, KX.jsxs)("div", {
                    className: vX()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: nX,
                      PadKeyboardKeyCommand: "command" === XX.type,
                      PadKeyboardKeyPhrase: "phrase" === XX.type,
                      PadKeyboardKeyActive: "command" === XX.type && "shift" === XX.command && "off" !== CX.shift,
                      PadKeyboardKeySubmit: "command" === XX.type && "submit" === XX.command
                    }),
                    role: "button",
                    onClick: () => {
                      QX({
                        row: RX,
                        col: aX
                      })
                    },
                    onTouchEnd: XX => {
                      var CX, fX;
                      XX.preventDefault(), CX = XX.changedTouches[0], fX = XX.currentTarget.getBoundingClientRect(), CX && CX.clientX >= fX.left && CX.clientX <= fX.right && CX.clientY >= fX.top && CX.clientY <= fX.bottom && QX({
                        row: RX,
                        col: aX
                      })
                    },
                    children: [(0, KX.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: bX(XX)
                    }), fX && AX && (0, KX.jsx)(Wa, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, cX.g)(AX)
                    })]
                  })
                }, aX)
              }))
            }, RX)))
          })]
        })
      },
      vn = XX => {
        let {
          target: RX,
          label: CX
        } = XX;
        xn(RX);
        const fX = (0, kX.useRef)(null),
          aX = (0, kX.useRef)(null),
          nX = RX instanceof HTMLTextAreaElement;
        (0, kX.useLayoutEffect)((() => {
          const XX = fX.current,
            RX = aX.current;
          nX ? XX.scrollTop = RX.offsetTop - XX.clientHeight / 2 : XX.scrollLeft = RX.offsetLeft - XX.clientWidth / 2
        }));
        const {
          value: AX,
          start: oX,
          end: iX
        } = (0, sX.p)(RX), LX = "password" === RX.type ? "\u2022".repeat(AX.length) : AX;
        return (0, KX.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, KX.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: CX
          }), (0, KX.jsxs)("div", {
            ref: fX,
            className: vX()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: nX
            }),
            children: [(0, KX.jsx)("span", {
              children: LX.slice(0, oX)
            }), (0, KX.jsx)("span", {
              ref: aX,
              className: "PadKeyboardCaret"
            }), oX !== iX && (0, KX.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: LX.slice(oX, iX)
            }), (0, KX.jsx)("span", {
              children: LX.slice(iX)
            }), 0 === LX.length && RX.placeholder && RX.placeholder !== CX && (0, KX.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: RX.placeholder
            })]
          })]
        })
      };
    var Kn = CX(1539),
      qn = CX(4656);
    const Yn = function() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return RX.map(cX.g)
      },
      Dn = (XX, RX) => {
        const CX = IC(XX);
        return CX ? [{
          glyphs: [CX],
          labelKey: RX
        }] : []
      },
      In = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      wn = "--pad-hint-bar-clearance",
      Hn = "[data-pad-hint-bar-avoid]",
      sn = XX => {
        const RX = [];
        for (const CX of XX)(0, tX.r)(CX) && RX.push(CX.getBoundingClientRect());
        return RX
      },
      On = XX => {
        if (!XX) return null;
        const RX = hf(),
          CX = RX ? sn(((XX, RX) => {
            const CX = XX.closest(Hn);
            return CX ? [CX] : ("popup" === RX ? document : XX).querySelectorAll(Hn)
          })(RX.root, RX.layer.kind)) : [],
          fX = !RX || RX.root.hasAttribute("data-pad-shows-hud");
        if (((0, qn.j)(null === RX || void 0 === RX ? void 0 : RX.layer.kind, (0, qn.m)()) || fX) && CX.push(...sn(document.querySelectorAll(In.join(",")))), 0 === CX.length) return null;
        const {
          width: aX,
          height: nX
        } = XX.getBoundingClientRect(), AX = window.innerHeight - 8, oX = (0, qn.t)(AX, {
          width: aX,
          height: nX
        }, window.innerWidth / 2, CX, 8);
        return oX === AX ? null : Math.round(window.innerHeight - oX)
      },
      gn = XX => {
        const RX = document.documentElement.style,
          CX = XX ? `${Math.round(window.innerHeight-XX.getBoundingClientRect().top)}px` : "";
        RX.getPropertyValue(wn) !== CX && (CX ? RX.setProperty(wn, CX) : RX.removeProperty(wn))
      },
      En = () => {
        const {
          t: XX
        } = (0, aX.E)(), {
          hideButtonHints: RX
        } = (0, hX.o)(), CX = (0, PX.x)(), [fX, nX] = (0, kX.useState)(!1), [AX, LX] = (0, kX.useState)([]), [NX, eX] = (0, kX.useState)(null), bX = (0, kX.useRef)(null), QX = (0, kX.useRef)(null);
        (0, Qa.c)(jn.e, (XX => {
          nX(XX)
        })), (0, Qa.c)(qn.p, (() => {
          var XX;
          null === (XX = QX.current) || void 0 === XX || XX.call(QX)
        }));
        const TX = CX && !RX && !fX;
        return (0, kX.useEffect)((() => {
          if (!TX) return;
          let XX = null;
          const RX = () => {
            const RX = (() => {
                var XX;
                const RX = dX.b.getActiveConsumerName(),
                  CX = (0, qn.f)();
                if (CX) {
                  const XX = (0, cX.g)(CX),
                    RX = "emoteWheel" === CX && "wheel" === (0, hX.i)().emoteButton || !(0, GX.K)(dX.b.getLastFrame().values, XX) ? {
                      glyphs: Yn("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [XX],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, cX.v)(XX)],
                    labelKey: "controller:wheelChoose"
                  }, RX, {
                    glyphs: Yn("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const fX = hf();
                if (!fX || "focus" !== RX && "cursor" !== RX) return (0, qn.d)(cX.g);
                const aX = [],
                  nX = {
                    glyphs: Yn("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  AX = (0, IX.A)(fX.root),
                  oX = AX ? !(0, tX.w)(AX) : Boolean(fX.layer.close),
                  LX = !AX && fX.layer.closeLabelKey ? fX.layer.closeLabelKey : nX.labelKey,
                  PX = oX ? [{
                    ...nX,
                    labelKey: LX
                  }] : [],
                  NX = MC(fX.layer.kind) ? [{
                    glyphs: Yn("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === RX) return aX.push({
                  glyphs: Yn("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), aX.push({
                  glyphs: Yn("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), aX.push(...PX), aX.push(...NX), aX.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), pf() && aX.push({
                  glyphs: Yn("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), aX;
                const eX = Ra.getFocused();
                eX && (0, Ff.d)(eX) ? aX.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : eX && (0, IX.E)(eX) ? aX.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : aX.push({
                  glyphs: Yn("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const bX = eX ? null === (XX = hC(eX)) || void 0 === XX ? void 0 : XX.dataset.padSecondary : void 0;
                bX && aX.push({
                  glyphs: Yn("menuSecondary"),
                  labelKey: bX
                }), aX.push(...null !== eX && void 0 !== eX && eX.closest("[data-pad-friends-column]") ? [nX] : PX), aX.push(...NX);
                const QX = "home" === fX.layer.kind;
                sC(fX.root) || !kC(fX.root) && !OC(fX) ? QX && aX.push({
                  glyphs: Yn("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : aX.push({
                  glyphs: Yn("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), QX && (aX.push(...Dn("inventory", "controller:menusFriends")), bX || aX.push({
                  glyphs: Yn("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), aX.push(...Dn("pause", "controller:menusSettings")), aX.push(...Dn("leaderboard", "controller:menusNotifications")));
                const TX = iX.d.get("openEverythingMenuName");
                return "inGame" === iX.d.get("gameState") && "popup" !== fX.layer.kind && null !== TX && ((0, iC.k)(TX) ? aX.push(...Dn("leaderboard", "controller:menusClose")) : TX !== oC.p.LOBBY_LEADERBOARD && aX.push(...Dn("leaderboard", "controller:menusLobby"))), aX.push({
                  glyphs: Yn("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), aX
              })(),
              CX = On(bX.current),
              fX = ((XX, RX) => `${XX.map((XX=>`${XX.glyphs.join("+")}:${XX.labelKey}`)).join("|")}@${RX}`)(RX, CX);
            fX !== XX && (XX = fX, (0, oX.unstable_batchedUpdates)((() => {
              LX(RX), eX(CX)
            }))), gn(bX.current)
          };
          RX(), QX.current = RX;
          const CX = requestAnimationFrame(RX),
            fX = setInterval(RX, 150);
          return () => {
            QX.current = null, cancelAnimationFrame(CX), clearInterval(fX), gn(null)
          }
        }), [TX]), (0, kX.useLayoutEffect)((() => {
          if (!TX) return;
          if (0 === AX.length) return void gn(null);
          const XX = On(bX.current);
          XX === NX ? gn(bX.current) : eX(XX)
        }), [TX, AX, NX]), TX && 0 !== AX.length ? (0, KX.jsx)("div", {
          ref: bX,
          className: "PadButtonHintBar SmallTextBold",
          style: null === NX ? void 0 : {
            bottom: NX
          },
          "aria-hidden": !0,
          children: AX.map((RX => (0, KX.jsxs)("div", {
            className: "PadButtonHint",
            children: [RX.glyphs.map((XX => (0, KX.jsx)(Wa, {
              glyph: XX,
              className: "PadButtonHintGlyph"
            }, XX))), (0, KX.jsx)("span", {
              children: XX(RX.labelKey)
            })]
          }, RX.labelKey)))
        }) : null
      };
    var tn = CX(1931);
    const rn = [tX.d, "label", "[data-pad-slider]"].join(","),
      XA = "data-pad-cursor-probe",
      RA = XX => {
        var RX;
        const CX = (XX => {
          const RX = [];
          for (let fX = XX; fX && fX !== document.body && fX !== document.documentElement && (RX.push(fX), !(RX.length > 8)); fX = fX.parentElement);
          const CX = document.documentElement.classList.contains(PX.s) ? RX[RX.length - 1] : void 0;
          null === CX || void 0 === CX || CX.setAttribute(XA, "");
          try {
            return RX.map((XX => ({
              element: XX,
              cursor: getComputedStyle(XX).cursor
            })))
          } finally {
            null === CX || void 0 === CX || CX.removeAttribute(XA)
          }
        })(XX);
        if ("pointer" !== (null === (RX = CX[0]) || void 0 === RX ? void 0 : RX.cursor)) return null;
        let fX = 0;
        for (; fX + 1 < CX.length && "pointer" === CX[fX + 1].cursor;) fX++;
        return CX[fX].element
      },
      CA = (XX, RX, CX, fX) => {
        const aX = fX.root.contains(XX) ? fX.root : null;
        for (let nX = XX; nX && nX !== document.body && nX !== document.documentElement; nX = nX.parentElement) {
          if (nX instanceof HTMLElement && JX(nX, RX) && UX(nX, RX, CX)) return nX;
          if (nX === aX) break
        }
        return "home" === fX.layer.kind || "gamePage" === fX.layer.kind ? ((XX, RX) => {
          const CX = document.scrollingElement;
          return CX instanceof HTMLElement && ![document.documentElement, document.body].some((RX => {
            const CX = getComputedStyle(RX),
              fX = "y" === XX ? CX.overflowY : CX.overflowX;
            return "hidden" === fX || "clip" === fX
          })) && UX(CX, XX, RX) ? CX : null
        })(RX, CX) : null
      };
    const fA = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, NX.c)(GX.s), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const XX = dX.b.register({
              name: "cursor",
              isActive: () => "cursor" === Bf(),
              onFrame: XX => {
                this.onFrame(XX)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: XX => (0, dX.f)(XX) || XX === (0, cX.g)("menuConfirm") && (0, IX.G)((0, PX.e)())
            }),
            RX = (0, Cf.i)((XX => {
              const RX = XX.getRoot();
              RX && this.layerPoints.delete(RX), RX === this.layerRoot && (this.layerRoot = null)
            })),
            CX = LX.j.subscribe("appManagerUpdated|activeInputDevice", (XX => {
              "gamepad" !== XX && this.active && !this.hidden && this.hide()
            }));
          return () => {
            XX(), RX(), LX.j.unsubscribe(CX), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, PX.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.ed()
        }
        activate(XX) {
          this.active = !0, this.hidden = !1;
          const RX = Wf();
          !RX || RX.root && RX.root !== XX.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(XX), this.jumpTo(RX.point))
        }
        jumpTo(XX) {
          this.state = {
            x: XX.x,
            y: XX.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.ed())
        }
        onFrame(XX) {
          const RX = hf();
          if (!RX) return;
          if (this.active || this.activate(RX), this.followPage(RX)) return;
          this.followLayer(RX);
          const CX = XX.wokeDevice ? (0, PX.e)() : null;
          if (CX && this.jumpTo(CX), !(0, PX.l)()) return void this.hide();
          const fX = (0, cX.g)("menuToggleCursor");
          if (XX.wasPressed(fX)) return dX.b.consumeButton(fX), void zf(this.getHandoff(null));
          if (this.handBackToFocus(XX)) return;
          const aX = (0, cX.g)("menuConfirm"),
            nX = (0, cX.g)("menuSecondary");
          if (XX.wasPressed((0, cX.g)("menuBack"))) return (0, IX.l)(RX.root) || (0, IX.f)(RX.root) || Pf(), void this.ed();
          if (tC(null, XX, RX)) return XX.wasReleased(aX) && this.press && (this.updateHit(!1), this.updateConfirm(XX, aX)), void this.ed();
          if (document.pointerLockElement) return void this.hide();
          const AX = Vf() ? {
              x: 0,
              y: 0
            } : (XX => {
              const RX = (XX, RX) => (XX ? 1 : 0) - (RX ? 1 : 0);
              return {
                x: RX(XX.isHeld("Right"), XX.isHeld("Left")),
                y: RX(XX.isHeld("Down"), XX.isHeld("Up"))
              }
            })(XX),
            oX = (0, hX.i)().moveDeadzone,
            iX = ((XX, RX) => {
              const CX = (0, GX.j)(XX, uX(RX));
              return Math.hypot(CX.x, CX.y)
            })(XX.leftStick, oX) > 0 || 0 !== AX.x || 0 !== AX.y;
          if (this.hidden) {
            const RX = XX.wasPressed(aX),
              CX = XX.wasPressed(nX);
            if (!iX && !zX(XX.rightStick) && !RX && !CX && !XX.wokeDevice) return void this.ed();
            if (this.hidden = !1, this.updateHit(!1), RX || CX) return RX && (this.press = {
              kind: "ignored"
            }, XX.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.ed()
          }
          this.movePendingPageStart(iX);
          const LX = this.getPoint();
          this.state = SX(this.state, {
            stick: XX.leftStick,
            moveDeadzone: oX,
            dpad: AX,
            dtMs: XX.dtMs,
            cursorSpeedPercent: (0, hX.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const NX = this.state.x !== LX.x || this.state.y !== LX.y,
            eX = [aX, nX].some((RX => XX.wasPressed(RX) || XX.wasReleased(RX)));
          (NX || eX || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(NX), this.updateConfirm(XX, aX), this.updateSecondary(XX, nX), this.updateScroll(XX, RX), this.ed()
        }
        followPage(XX) {
          const RX = "home" === XX.layer.kind || "gamePage" === XX.layer.kind,
            CX = this.page;
          if (this.page = RX ? {
              key: (0, Cf.p)(XX.layer),
              root: XX.root
            } : null, !this.page || !CX || CX.root !== XX.root || CX.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(XX), "hybrid" === Sf()) return Tf = null, bf = null, uf.lock(), !0;
          const {
            key: fX
          } = this.page;
          return this.pendingPageStart = {
            root: XX.root,
            key: fX,
            returning: Ra.notePageEnteredByCursor(fX),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(XX) {
          const RX = this.pendingPageStart;
          if (!RX) return;
          if (XX || RX.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const CX = RX.returning ? Ra.recallStop(RX.root, RX.key) : null;
          if (!CX && RX.returning && performance.now() - RX.enteredAtMs < 1e3) return;
          const fX = null !== CX && void 0 !== CX ? CX : Ra.pickInitial(RX.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: RX.enteredAtMs
          });
          fX && (this.pendingPageStart = null, this.jumpTo((0, IX.C)(fX)))
        }
        setLayer(XX) {
          this.layerRoot = XX.root, this.layerOrder = XX.order
        }
        followLayer(XX) {
          var RX;
          if (XX.root === this.layerRoot) return;
          null !== (RX = this.layerRoot) && void 0 !== RX && RX.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const CX = this.layerPoints.get(XX.root),
            fX = CX && XX.order <= this.layerOrder ? CX : Ra.getLayerStartPoint(XX.root);
          this.setLayer(XX), this.jumpTo(fX)
        }
        getHandoff(XX) {
          var RX;
          return {
            point: this.getPoint(),
            element: null !== (RX = this.interactive) && void 0 !== RX ? RX : this.findDraggedSliderNearby(),
            direction: XX
          }
        }
        findDraggedSliderNearby() {
          const XX = this.draggedSlider;
          if (null === XX || void 0 === XX || !XX.isConnected) return null;
          const RX = XX.getBoundingClientRect(),
            {
              y: CX
            } = this.getPoint();
          return CX >= RX.top - 40 && CX <= RX.bottom + 40 ? XX : null
        }
        handBackToFocus(XX) {
          if (!Vf()) return !1;
          const RX = GX.A.find((RX => XX.wasPressed(RX)));
          return !!RX && (CX = this.getHandoff(RX), Tf = Nf(CX), bf = null, uf.lock(), dX.b.handOffHeldInput(), !0);
          var CX
        }
        getAssistContext() {
          const XX = this.interactive;
          if (null === XX || void 0 === XX || !XX.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const RX = XX.getBoundingClientRect();
          if (RX.width > .4 * window.innerWidth || RX.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const CX = (0, hX.i)().cursorMagnetism && !(0, tn.b)(XX) && !XX.closest("[data-pad-slider]"),
            fX = this.magnet && this.magnet !== XX && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : RX;
          return {
            overInteractive: !0,
            magnetTarget: CX ? {
              x: fX.left + fX.width / 2,
              y: fX.top + fX.height / 2
            } : null
          }
        }
        updateHit(XX) {
          this.lastHitTestMs = performance.now();
          const RX = this.getPoint(),
            CX = document.elementFromPoint(RX.x, RX.y),
            fX = CX && !(0, bX.m)(CX) && (XX => {
              var RX;
              const CX = hf();
              return !(CX && !CX.root.contains(XX) && !XX.closest(".tooltip-container")) || !(null !== (RX = document.getElementById("root")) && void 0 !== RX && RX.contains(XX))
            })(CX) ? CX : null;
          if (fX !== this.hit) return (0, IX.s)(this.hit, fX, RX), this.hit = fX, void this.setInteractive(fX ? (XX => {
            const RX = XX.closest(rn);
            if (RX) {
              var CX, fX;
              const XX = null !== (CX = null === (fX = RX.parentElement) || void 0 === fX ? void 0 : fX.closest("[data-pad-focusable]")) && void 0 !== CX ? CX : RX;
              return (0, tX.w)(XX) ? {
                element: null,
                magnet: null
              } : {
                element: XX,
                magnet: RX
              }
            }
            const aX = RA(XX);
            return {
              element: aX,
              magnet: aX
            }
          })(fX) : {
            element: null,
            magnet: null
          });
          XX && fX && (0, IX.s)(fX, fX, RX)
        }
        setInteractive(XX) {
          let {
            element: RX,
            magnet: CX
          } = XX;
          this.interactive = RX, this.magnet = CX
        }
        clearHover() {
          this.hit && (0, IX.s)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const XX = this.hit;
          if (!XX || (0, IX.E)(XX)) return {
            kind: "ignored"
          };
          const RX = (0, Ff.d)(XX),
            CX = XX.closest("[data-pad-slider]");
          return RX && CX ? {
            kind: "slider",
            slider: CX,
            adjuster: RX
          } : ((0, IX.u)(XX, this.getPoint()), {
            kind: "pointer",
            target: XX
          })
        }
        applySliderFraction(XX) {
          var RX;
          const CX = XX.slider.getBoundingClientRect(),
            fX = CX.height > CX.width,
            aX = null === (RX = XX.slider.querySelector("[data-pad-slider-handle]")) || void 0 === RX ? void 0 : RX.getBoundingClientRect(),
            nX = aX ? fX ? aX.height : aX.width : 0,
            AX = (fX ? CX.height : CX.width) - nX;
          if (AX <= 0) return;
          const oX = fX ? CX.bottom - nX / 2 - this.state.y : this.state.x - CX.left - nX / 2;
          XX.adjuster.setFraction(Math.max(0, Math.min(1, oX / AX)))
        }
        updateConfirm(XX, RX) {
          XX.wasPressed(RX) && (this.press = XX.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const CX = this.press;
          if (!CX) return;
          if (XX.isHeld(RX)) return "slider" === CX.kind && this.applySliderFraction(CX), void this.updateRepeat();
          this.press = null;
          const fX = this.repeated;
          if (this.endRepeat(), !XX.wasReleased(RX)) return void this.endPressWithoutClick(CX);
          const aX = this.getPoint(),
            nX = this.hit;
          if ("slider" === CX.kind && CX.adjuster.endDrag(), "pointer" === CX.kind) {
            const XX = null !== nX && void 0 !== nX ? nX : CX.target.isConnected ? CX.target : null;
            XX && (0, IX.y)(XX, aX);
            const RX = nX && CX.target.isConnected && !fX ? ((XX, RX) => {
              for (let CX = XX; CX; CX = CX.parentElement)
                if (CX.contains(RX)) return CX;
              return null
            })(CX.target, nX) : null;
            RX && (Ra.noteCursorActivation(RX), (0, bX.d)(RX, new MouseEvent("click", (0, IX.N)(aX, 0, 0))), (0, IX.h)(RX), (0, IX.L)(RX) && (0, IX.I)(RX))
          }
        }
        beginRepeat() {
          var XX, RX, CX;
          const fX = null !== (XX = null === (RX = this.hit) || void 0 === RX ? void 0 : RX.closest("[data-pad-repeat]")) && void 0 !== XX ? XX : null;
          this.repeatStop = fX, this.repeatKey = null !== (CX = null === fX || void 0 === fX ? void 0 : fX.getAttribute("data-pad-repeat")) && void 0 !== CX ? CX : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const XX = this.repeatStop;
          if (!XX) return;
          const RX = this.hit;
          XX.isConnected && !(0, tX.w)(XX) && XX.getAttribute("data-pad-repeat") === this.repeatKey && RX && XX.contains(RX) ? XX.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ra.noteCursorActivation(XX), (0, bX.d)(XX, new MouseEvent("click", (0, IX.N)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(XX) {
          "slider" === XX.kind && XX.adjuster.endDrag(), "pointer" === XX.kind && XX.target.isConnected && (0, IX.y)(XX.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(XX, RX) {
          XX.wasPressed(RX) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !XX.isHeld(RX) && (this.secondaryArmed = !1, XX.wasReleased(RX) && this.hit && (0, IX.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(XX, RX) {
          const CX = WX(XX.rightStick, XX.dtMs);
          if (0 === CX.x && 0 === CX.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + CX.x,
            y: this.scrollRemainder.y + CX.y
          };
          const fX = Math.trunc(this.scrollRemainder.x),
            aX = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - fX,
            y: this.scrollRemainder.y - aX
          };
          const nX = this.hit;
          if (!nX) return;
          let AX = !1;
          if (0 !== aX) {
            const XX = CA(nX, "y", aX > 0 ? 1 : -1, RX);
            XX && (XX.scrollBy({
              top: aX,
              behavior: "instant"
            }), AX = !0)
          }
          if (0 !== fX) {
            const XX = CA(nX, "x", fX > 0 ? 1 : -1, RX);
            XX && (XX.scrollBy({
              left: fX,
              behavior: "instant"
            }), AX = !0)
          }
          AX && (this.lastHitTestMs = -1 / 0)
        }
        ed() {
          HX.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      aA = () => {
        const XX = (0, kX.useMemo)((() => new YX), []),
          RX = (0, PX.x)();
        return (0, kX.useEffect)((() => {
          if (!RX) return;
          let CX = 0,
            fX = {
              of: null,
              atMs: 0,
              list: []
            };
          const aX = document.getElementsByClassName(Mf),
            nX = XX => {
              for (const RX of [...aX]) RX !== XX && RX.classList.remove(Mf)
            },
            AX = () => {
              var RX;
              CX = requestAnimationFrame(AX);
              const aX = (() => {
                const XX = Ra.getFocused();
                if (Ra.isActive() && null !== XX && void 0 !== XX && XX.isConnected) return XX;
                const RX = fA.getHighlighted();
                return null !== RX && void 0 !== RX && RX.isConnected ? RX : null
              })();
              nX(aX), aX && !aX.classList.contains(Mf) && aX.classList.add(Mf);
              const oX = null !== (RX = null === aX || void 0 === aX ? void 0 : aX.closest("[data-pad-reticle-box]")) && void 0 !== RX ? RX : aX;
              XX.show(oX ? ((XX, RX) => {
                let CX = XX.left,
                  fX = XX.top,
                  aX = XX.right,
                  nX = XX.bottom;
                for (const AX of RX) {
                  if (!AX) continue;
                  const XX = xX(AX);
                  CX = Math.max(CX, XX.left), fX = Math.max(fX, XX.top), aX = Math.min(aX, XX.right), nX = Math.min(nX, XX.bottom)
                }
                return aX <= CX || nX <= fX ? null : {
                  left: CX,
                  top: fX,
                  width: aX - CX,
                  height: nX - fX
                }
              })(oX.getBoundingClientRect(), (XX => {
                const RX = performance.now();
                return (fX.of !== XX || RX - fX.atMs > 500) && (fX = {
                  of: XX,
                  atMs: RX,
                  list: [pX(XX, "y"), pX(XX, "x")]
                }), fX.list
              })(oX)) : null)
            };
          return CX = requestAnimationFrame(AX), () => {
            cancelAnimationFrame(CX), nX(null), XX.hide()
          }
        }), [RX, XX]), (0, KX.jsx)(DX, {
          placer: XX,
          className: "PadFocusRing"
        })
      },
      nA = (XX, RX) => {
        XX.style.transform = `translate3d(${RX.x}px, ${RX.y}px, 0)`, XX.classList.toggle("Visible", RX.visible), XX.classList.toggle("Pressed", RX.pressed)
      },
      AA = () => {
        const XX = (0, kX.useRef)(null);
        return (0, kX.useEffect)((() => {
          const RX = HX.subscribe((RX => {
            XX.current && nA(XX.current, RX)
          }));
          return XX.current && nA(XX.current, HX.get()), RX
        }), []), (0, KX.jsx)("div", {
          ref: XX,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, KX.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      oA = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      iA = "PadOverThirdParty",
      LA = new Set(oA.map((XX => XX.id))),
      cA = () => {
        const XX = oA.map((XX => {
            let {
              id: RX,
              find: CX,
              startSelectors: fX
            } = XX;
            return (0, Cf.m)({
              id: RX,
              kind: "popup",
              getRoot: () => {
                const XX = CX(),
                  RX = XX ? ((XX, RX) => {
                    var CX;
                    for (const fX of RX) {
                      const RX = XX.querySelector(fX);
                      if (RX) return RX
                    }
                    return null !== (CX = [...XX.querySelectorAll("button")].find((XX => !XX.matches(".fc-cta-consent")))) && void 0 !== CX ? CX : null
                  })(XX, fX) : null;
                if (XX && RX && !RX.hasAttribute("data-pad-default-focus")) {
                  for (const RX of XX.querySelectorAll("[data-pad-default-focus]")) RX.removeAttribute("data-pad-default-focus");
                  for (const RX of XX.querySelectorAll("[data-pad-hint-bar-avoid]")) RX.removeAttribute("data-pad-hint-bar-avoid");
                  RX.setAttribute("data-pad-default-focus", ""), ((XX, RX) => {
                    let CX = XX;
                    for (let fX = XX.parentElement; fX && RX.contains(fX) && !(fX.getBoundingClientRect().height >= window.innerHeight / 2); fX = fX.parentElement) CX = fX;
                    return CX
                  })(RX, XX).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return XX
              },
              close: null,
              memoryKey: null
            })
          })),
          RX = document.documentElement,
          CX = AX.g.onFrame((() => {
            const XX = (0, PX.l)() ? hf() : null,
              CX = !!XX && (fX = XX.layer, LA.has(fX.id));
            var fX;
            RX.classList.contains(iA) !== CX && RX.classList.toggle(iA, CX)
          }));
        return () => {
          for (const RX of XX) RX();
          CX(), RX.classList.remove(iA)
        }
      },
      dA = "PadLargePointer",
      hA = () => {
        (0, kX.useEffect)((() => {
          const XX = (0, bX.i)(document.body),
            RX = Ra.install(),
            CX = fA.install(),
            fX = cA();
          return () => {
            XX(), RX(), CX(), fX()
          }
        }), []);
        const {
          largePointer: XX
        } = (0, hX.o)(), RX = (0, Kn.D)() && XX;
        return (0, kX.useEffect)((() => {
          if (RX) return document.documentElement.classList.add(dA), () => {
            document.documentElement.classList.remove(dA)
          }
        }), [RX]), (0, oX.createPortal)((0, KX.jsxs)(KX.Fragment, {
          children: [(0, KX.jsx)(En, {}), (0, KX.jsx)(aA, {}), (0, KX.jsx)(AA, {})]
        }), document.body)
      };
    var PA = CX(9978),
      GA = CX(10006),
      NA = CX(9994);
    CX(10012);
    const eA = (XX, RX) => {
        const [CX, fX] = (0, kX.useState)(!1), [aX, nX] = (0, kX.useState)(null), AX = (0, kX.useRef)(null), oX = (0, kX.useCallback)((XX => {
          AX.current = XX, nX(XX)
        }), []), iX = (0, kX.useCallback)((() => {
          fX(!1), oX(null)
        }), [oX]), cX = (0, kX.useCallback)((() => {
          fX(!0)
        }), []), dX = (0, kX.useCallback)(((XX, RX) => {
          oX((0, NA.w)(XX, RX, AX.current))
        }), [oX]);
        (0, kX.useLayoutEffect)((() => (RX(CX), (0, qn.x)(XX, CX), LX.j.ed(qn.p), () => {
          RX(!1), (0, qn.x)(XX, !1), LX.j.ed(qn.p)
        })), [CX, XX, RX]), (0, Qa.c)("appManagerUpdated|activeInputDevice", (XX => {
          "gamepad" !== XX && iX()
        })), (0, Qa.c)("appManagerUpdated|gameState", (XX => {
          "inGame" !== XX && iX()
        }));
        const hX = () => {
          (0, iC.p)() && iX()
        };
        return (0, Qa.c)("appManagerUpdated|openEverythingMenuName", hX), (0, Qa.c)("appManagerUpdated|openInGameMenuName", hX), {
          open: CX,
          picked: aX,
          pickedRef: AX,
          show: cX,
          aim: dX,
          close: iX
        }
      },
      bA = XX => {
        let {
          className: RX,
          slotCount: CX,
          picked: fX,
          slotLabel: aX,
          renderSlot: nX,
          centre: AX
        } = XX;
        const oX = Array.from({
          length: CX
        }, ((XX, RX) => RX));
        return (0, KX.jsx)("div", {
          className: vX()("EmoteWheelOverlay PadRadialWheel", RX),
          children: (0, KX.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * NA.p + "rem",
              height: 2 * NA.p + "rem"
            },
            children: [(0, KX.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${NA.j} ${NA.j}`,
              children: [oX.map((XX => (0, KX.jsx)("path", {
                d: (0, NA.q)(XX, CX, NA.f, NA.g, NA.i),
                className: vX()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: XX === fX
                }),
                "aria-label": aX(XX)
              }, XX))), (0, KX.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: NA.f,
                cy: NA.f,
                r: NA.i
              }), (0, KX.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: NA.f,
                cy: NA.f,
                r: NA.g
              }), null !== fX && (0, KX.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, NA.q)(fX, CX, NA.f, NA.g, NA.i)
              })]
            }), oX.map((XX => {
              const RX = (0, NA.t)(XX, CX);
              return (0, KX.jsx)("div", {
                className: vX()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: XX === fX
                }),
                style: {
                  left: `calc(50% + ${NA.e*Math.cos(RX)}rem)`,
                  top: `calc(50% + ${NA.e*Math.sin(RX)}rem)`
                },
                "aria-hidden": !0,
                children: nX(XX)
              }, XX)
            })), (0, KX.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: AX
            })]
          })
        })
      },
      QA = Gn.h.length,
      TA = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = eA("chat", VC.l), CX = (0, Bn.l)();
        return (0, Qa.c)(VC.k, (() => {
          RX.open || (0, PA.f)() || (0, GA.p)() || "inGame" !== iX.d.get("gameState") || (0, iC.p)() || !(0, pC.e)() || RX.show()
        })), (0, Qa.c)(VC.e, (XX => {
          RX.open && RX.aim(XX, QA)
        })), (0, Qa.c)(VC.j, (() => {
          var XX;
          if (!RX.open) return;
          const fX = RX.pickedRef.current;
          null !== fX ? Gn.k.claim(performance.now()) && (RX.close(), null === (XX = (0, pC.e)()) || void 0 === XX || XX.sendLine(CX[fX])) : RX.close()
        })), (0, Qa.c)(VC.g, RX.close), RX.open ? (0, KX.jsx)(bA, {
          className: "QuickChatWheel",
          slotCount: QA,
          picked: RX.picked,
          slotLabel: XX => CX[XX],
          renderSlot: XX => CX[XX],
          centre: null !== RX.picked ? CX[RX.picked] : XX("controller:quickChatPick")
        }) : null
      },
      uA = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = eA("actionButton", GA.t), [CX, fX] = (0, kX.useState)([]);
        if ((0, Qa.c)(GA.k, (XX => {
            RX.open || (0, PA.f)() || (0, VC.b)() || "inGame" !== iX.d.get("gameState") || (0, iC.p)() || (fX(XX), RX.show())
          })), (0, Qa.c)(GA.e, (XX => {
            RX.open && RX.aim(XX, CX.length)
          })), (0, Qa.c)(GA.h, (() => {
            if (!RX.open) return;
            const XX = RX.pickedRef.current;
            RX.close(), null !== XX && LX.j.ed(GA.n, CX[XX])
          })), (0, Qa.c)(GA.f, RX.close), !RX.open) return null;
        const nX = null !== RX.picked ? CX[RX.picked] : null;
        return (0, KX.jsx)(bA, {
          className: "ActionWheel",
          slotCount: CX.length,
          picked: RX.picked,
          slotLabel: RX => {
            const fX = CX[RX];
            return "reload" === fX.kind ? XX("controller:gameplayReload") : "customButton" === fX.kind ? fX.description || fX.icon : "touchButton" === fX.kind && "string" === typeof fX.label ? fX.label : ""
          },
          renderSlot: XX => (0, KX.jsx)(Ja, {
            action: CX[XX]
          }),
          centre: nX ? (0, KX.jsx)(Ja, {
            action: nX
          }) : XX("controller:actionWheelPick")
        })
      };
    var jA = CX(104);
    const SA = () => ((0, kX.useEffect)((() => {
        var XX, RX;
        const CX = (0, bX.i)(document.getElementById("root")),
          fX = (0, PX.g)(),
          aX = (() => {
            const XX = [LX.j.subscribe(fa.g, (() => {
                oa("blockBreak")
              })), LX.j.subscribe("damagedByOtherPlayer", (() => {
                oa("damage")
              })), LX.j.subscribe("yourAttackHit", (XX => {
                let {
                  hitSelf: RX
                } = XX;
                RX || oa("hit")
              }))],
              RX = AX.g.onActivePadChanged((XX => {
                XX && oa("connect")
              }));
            return () => {
              for (const RX of XX) LX.j.unsubscribe(RX);
              RX()
            }
          })(),
          nX = (() => {
            const XX = new Pa({
              getVisitId: ha.getVisitSessionId,
              peekVisitId: ha.peekVisitSessionId,
              readReportedVisitId: () => {
                const XX = da.m.getItem(Ga);
                return "string" === typeof XX ? XX : null
              },
              writeReportedVisitId: XX => {
                da.m.setItem(Ga, XX)
              },
              isPadActive: PX.l,
              getPadFamily: () => {
                var XX, RX;
                return null !== (XX = null === (RX = AX.g.getActivePad()) || void 0 === RX ? void 0 : RX.family) && void 0 !== XX ? XX : null
              },
              canReport: La.isBloxdGa4Ready,
              getInputType: ca.c,
              Wd: La.logControllerUsedToGtag
            });
            let RX = 0,
              CX = null;
            const fX = aX => {
                null === CX && ("notReady" !== XX.check(aX) || null !== CX || RX >= 20 || (RX++, CX = setTimeout((() => {
                  CX = null, fX(!1)
                }), 3e3)))
              },
              aX = LX.j.subscribe("appManagerUpdated|activeInputDevice", (() => {
                fX(!0)
              })),
              nX = (0, ha.onVisitStarted)((() => {
                RX = 0, fX(!0)
              }));
            return () => {
              LX.j.unsubscribe(aX), nX(), null !== CX && clearTimeout(CX)
            }
          })(),
          oX = AX.g.onFrame(((XX, RX, CX) => {
            const fX = (0, PX.p)(XX, CX);
            dX.b.dispatch(XX, RX, fX)
          }));
        let cX = null !== (XX = null === (RX = AX.g.getActivePad()) || void 0 === RX ? void 0 : RX.family) && void 0 !== XX ? XX : null;
        const GX = AX.g.onActivePadChanged((XX => {
            var RX, CX;
            (dX.b.reset(), (0, PX.u)(), LX.j.ed(AX.e, XX), (null !== (RX = null === XX || void 0 === XX ? void 0 : XX.family) && void 0 !== RX ? RX : null) !== cX) && (cX = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.family) && void 0 !== CX ? CX : null, LX.j.ed(hX.d, (0, hX.i)()));
            !XX && (0, PX.l)() && (0, PX.v)(iX.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          NX = () => {
            "visible" !== document.visibilityState && dX.b.clear()
          },
          eX = () => {
            dX.b.clear()
          };
        document.addEventListener("visibilitychange", NX), window.addEventListener("blur", eX), AX.g.start(), (0, ia.i)();
        const QX = null;
        return () => {
          CX(), fX(), aX(), nX(), oX(), GX(), document.removeEventListener("visibilitychange", NX), window.removeEventListener("blur", eX), AX.g.stop(), null === QX || void 0 === QX || QX()
        }
      }), []), (0, KX.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, KX.jsx)(xa, {}), (0, KX.jsx)(Da, {}), (0, KX.jsx)(Ia, {}), (0, KX.jsx)(mn, {}), (0, KX.jsx)(hA, {}), (0, KX.jsx)(TA, {}), (0, KX.jsx)(uA, {})]
      })),
      zA = () => jA.featureFlags.useControllerSupport ? (0, KX.jsx)(SA, {}) : null;
    var WA = CX(9385),
      ZA = CX(10016);
    const JA = new Set(ia.h),
      pA = XX => `${ZA.k}${(0,hX.l)()}/${XX}`,
      BA = XX => {
        if (!(0, ZA.j)(XX)) return null;
        const [RX, CX] = XX.slice(ZA.k.length).split("/");
        return (0, WA.e)(RX) && JA.has(CX) ? (0, ia.g)(RX, CX) : null
      };
    var VA = CX(10021);
    const MA = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = (0, PX.x)(), {
          gameState: CX,
          isUiHidden: fX
        } = (0, iX.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: nX,
          sneakMode: AX
        } = (0, hX.o)(), [oX, LX] = (0, kX.useState)(VA.e);
        return (0, Qa.c)(Fa.r, LX), RX && !fX && "inGame" === CX && oX ? (0, KX.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!nX && (0, KX.jsx)(Wa, {
            glyph: (0, cX.g)("toggle" === AX ? "sneak" : "sneakToggle")
          }), (0, KX.jsx)("span", {
            children: XX("controller:gameplaySneaking")
          })]
        }) : null
      },
      UA = 12,
      FA = XX => {
        let {
          trigger: RX,
          className: CX,
          children: fX
        } = XX;
        const aX = (0, kX.useRef)(null);
        return (0, kX.useEffect)((() => {
          let XX = 0;
          const CX = pX(RX, "y"),
            fX = () => {
              XX = requestAnimationFrame(fX);
              const nX = aX.current;
              if (!nX || null === RX || void 0 === RX || !RX.isConnected) return;
              const {
                left: AX,
                top: oX
              } = function(XX, RX, CX) {
                let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const nX = XX.left + XX.width / 2,
                  AX = Math.max(UA, CX.width - UA - RX.width),
                  oX = Math.min(Math.max(nX - RX.width / 2, UA), AX),
                  iX = CX.height - fX;
                let LX = 0,
                  cX = iX;
                if (aX) {
                  const XX = Math.max(0, aX.top),
                    fX = Math.min(iX, aX.bottom);
                  fX - XX >= Math.max(CX.height / 2, RX.height + 24) && (LX = XX, cX = fX)
                }
                const dX = XX.top + XX.height / 2 < (LX + cX) / 2 ? cX - UA - RX.height : LX + UA;
                return {
                  left: oX,
                  top: Math.max(UA, dX)
                }
              }(RX.getBoundingClientRect(), {
                width: nX.offsetWidth,
                height: nX.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(wn)) || 0, null !== CX && void 0 !== CX && CX.isConnected ? CX.getBoundingClientRect() : null);
              nX.style.transform = `translate3d(${Math.round(AX)}px, ${Math.round(oX)}px, 0)`, nX.style.visibility = "visible"
            };
          return fX(), () => {
            cancelAnimationFrame(XX)
          }
        }), [RX]), (0, KX.jsx)("div", {
          ref: aX,
          className: CX,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: fX
        })
      };
    var xA = CX(1482),
      yA = CX(10030),
      kA = CX(1590),
      mA = CX(10032),
      vA = CX(10039);
    const KA = {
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
      qA = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = (0, PX.x)(), CX = (0, yA.c)(), fX = (0, qa.k)("_tasks"), nX = (0, qa.k)("_availableLeaderboards");
        if (!RX) return null;
        const AX = (XX => {
          let {
            hasShop: RX,
            hasTasksOrLeaderboards: CX,
            canInvite: fX
          } = XX;
          const aX = [];
          return RX && aX.push("shop"), CX && aX.push("tasks"), fX && aX.push("invite"), aX.push("leave"), aX
        })({
          hasShop: CX,
          hasTasksOrLeaderboards: !(!fX && !nX),
          canInvite: !!jA.featureFlags.canUseInviteLinks
        });
        return (0, KX.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: AX.map((RX => {
            const {
              icon: CX,
              labelKey: fX
            } = KA[RX], aX = "leave" === RX ? kA.I : kA.d;
            return (0, KX.jsx)(aX, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (XX => {
                  switch (XX) {
                    case "shop":
                      return LX.j.ed(vA.i), void iX.d.set({
                        openEverythingMenuName: oC.p.SHOP
                      });
                    case "tasks":
                      return void LX.j.ed("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void LX.j.ed("toggleMenu", "inviteLink");
                    case "leave":
                      (0, mA.c)()
                  }
                })(RX)
              },
              children: (0, KX.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, KX.jsx)(xA.c, {
                  name: CX
                }), (0, KX.jsx)("span", {
                  children: XX(fX)
                })]
              })
            }, RX)
          }))
        })
      };
    var lA = CX(2206);
    const YA = GX.y,
      DA = ["forward", "backward", "left", "right", "sprint"],
      IA = XX => XX.ctrlKey || XX.altKey || "Alt" === XX.key || "ArrowUp" === XX.key || "ArrowDown" === XX.key || "Tab" === XX.code || "/" === XX.key || "Slash" === XX.code;
    class wA {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(GX.V).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(XX) {
        this.armed = XX
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || RX ? !XX.repeat && this.swallowedKeys.delete(XX.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(XX.code),
          continues: !1
        } : "Escape" === XX.key || XX.repeat && !this.swallowedKeys.has(XX.code) ? {
          swallow: !1,
          continues: !1
        } : CX ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(XX.code), {
          swallow: !0,
          continues: (0, PX.i)(XX)
        })
      }
      onKeyUp(XX) {
        return this.swallowedKeys.delete(XX.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aX = (0, GX.p)(XX.values, this.previousHeld),
          nX = null === CX ? -1 : (0, GX.k)(CX),
          AX = nX >= 0 && aX[nX] && !this.previousHeld[nX],
          oX = aX.some(((XX, RX) => XX && !this.previousHeld[RX] && RX !== nX)),
          iX = Math.hypot(XX.leftStick.x, XX.leftStick.y) >= YA,
          LX = Math.hypot(XX.rightStick.x, XX.rightStick.y) >= YA,
          cX = iX && !this.leftStickWasPressed || LX && !this.rightStickWasPressed;
        this.previousHeld = aX, this.leftStickWasPressed = iX, this.rightStickWasPressed = LX;
        let dX = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, dX = !0);
        const hX = !RX && AX && !fX,
          PX = !hX && this.armed && !RX && (oX || cX);
        return (hX || PX) && (this.consumeNextFrame = !0, this.consumeAfterContinue = PX, dX = !0), {
          continues: PX,
          back: hX,
          consumeHeld: dX
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const HA = new Set([...lA.o, ...lA.F]),
      sA = XX => ((XX, RX, CX) => {
        const fX = Object.keys(RX).filter((fX => !CX.has(fX) && RX[fX].includes(XX)));
        return fX.length > 0 && fX.every((XX => DA.includes(XX)))
      })(XX, lA.A, HA),
      OA = (XX, RX, CX) => {
        const fX = new wA,
          aX = XX => {
            if (!XX.isTrusted) return;
            const {
              swallow: CX,
              continues: aX
            } = fX.onKeyDown(XX, !(0, PX.C)(XX) || (0, Ca.i)() || (0, iC.p)(), sA(XX.code));
            CX && (XX.stopImmediatePropagation(), IA(XX) && XX.preventDefault()), aX && ((0, PX.v)("keyboardMouse"), RX())
          },
          nX = XX => {
            XX.isTrusted && fX.onKeyUp(XX) && (XX.stopImmediatePropagation(), IA(XX) && XX.preventDefault())
          },
          oX = () => {
            fX.forgetKeys()
          };
        window.addEventListener("keydown", aX, !0), window.addEventListener("keyup", nX, !0), window.addEventListener("blur", oX);
        const iX = AX.g.onFrame((XX => {
            const aX = dX.b.getActiveConsumerName(),
              nX = CX(),
              AX = nX ? (0, cX.g)("menuBack") : null,
              oX = null !== aX && "gameplay" !== aX,
              {
                continues: iX,
                back: LX,
                consumeHeld: GX
              } = fX.onPadFrame(XX, oX, AX, (0, PX.m)(XX));
            if (GX) {
              const XX = (0, hX.i)().swapSticks ? "right" : "left";
              dX.b.consumeAllHeld(fX.consumeLeavesMoveStick() ? XX : null)
            }
            LX ? null === nX || void 0 === nX || nX() : iX && RX()
          })),
          LX = (0, Ca.k)(`pressToContinue:${XX}`, (() => fX.blocksGameplay()));
        return {
          setArmed: XX => {
            fX.setArmed(XX)
          },
          dispose: () => {
            window.removeEventListener("keydown", aX, !0), window.removeEventListener("keyup", nX, !0), window.removeEventListener("blur", oX), iX(), LX()
          }
        }
      };
    var gA = CX(5869),
      EA = CX(4662),
      tA = CX(4354),
      rA = CX(9387);
    const Xo = XX => {
        let {
          text: RX
        } = XX;
        return (0, KX.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: RX
        })
      },
      Ro = XX => {
        let {
          label: RX,
          hint: CX,
          options: fX,
          value: nX,
          onChange: AX
        } = XX;
        const {
          t: oX
        } = (0, aX.E)();
        return (0, KX.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, KX.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, KX.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, KX.jsx)("div", {
                className: "SliderText",
                children: RX
              }), CX && (0, KX.jsx)("div", {
                className: "ControllerSettingsHint",
                children: CX
              })]
            }), (0, KX.jsx)(tA.d, {
              options: fX.map((XX => ({
                label: "label" in XX ? XX.label : oX(XX.labelKey),
                value: XX.value
              }))),
              value: nX,
              onChange: XX => {
                AX(XX.value)
              }
            })]
          })
        })
      },
      Co = XX => {
        let {
          settingKey: RX,
          label: CX,
          range: fX,
          format: aX
        } = XX;
        const nX = (0, hX.o)();
        return (0, KX.jsx)(gA.k, {
          name: CX,
          min: fX.min,
          max: fX.max,
          step: fX.step,
          padStep: fX.step,
          initValue: nX[RX],
          format: aX,
          onChange: XX => {
            (0, hX.m)({
              [RX]: (0, rA.x)(XX, fX)
            })
          }
        })
      };
    var fo = CX(10042),
      ao = CX(10045);
    const no = XX => XX instanceof DOMException && ("SecurityError" === XX.name || "NotAllowedError" === XX.name),
      Ao = XX => {
        const [RX] = [...XX.controllers].sort(((XX, RX) => ao.t[XX] - ao.t[RX]));
        return ao.p[RX]
      },
      oo = XX => {
        (0, fo.b)().allowPhoneMotion().catch((RX => {
          XX && no(RX) ? XX() : console.warn("Could not enable the motion sensor", RX)
        }))
      },
      io = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Lo = XX => {
        let {
          status: RX
        } = XX;
        const {
          t: CX
        } = (0, aX.E)(), [fX, nX] = (0, kX.useState)(null), AX = `${RX.controllers.join(",")}|${RX.phoneMotion}`;
        (0, kX.useEffect)((() => {
          nX(null)
        }), [AX]);
        const oX = () => {
          (0, fo.b)().connectController().then((XX => {
            nX(XX > 0 ? "openFailed" : null)
          })).catch((XX => {
            no(XX) ? nX("needsClick") : console.warn("Could not connect motion controller", XX)
          }))
        };
        if (RX.hidSupported) {
          let XX = CX("controller:settingsGyroConnectHint");
          return "needsClick" === fX ? XX = CX("controller:settingsGyroConnectNeedsClick") : "openFailed" === fX ? XX = CX("controller:settingsGyroOpenFailed") : RX.controllers.length > 0 && (XX = CX("controller:settingsGyroConnected", {
            name: Ao(RX)
          })), (0, KX.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, KX.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, KX.jsx)("div", {
                className: "ControllerSettingsHint",
                children: XX
              }), (0, KX.jsx)(kA.d, {
                onClick: oX,
                children: CX("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === RX.phoneMotion) return (0, KX.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, KX.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === fX && (0, KX.jsx)("div", {
              className: "ControllerSettingsHint",
              children: CX("controller:settingsGyroAllowNeedsTap")
            }), (0, KX.jsx)(kA.d, {
              onClick: () => {
                oo((() => {
                  nX("needsTap")
                }))
              },
              children: CX("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const iX = io[RX.phoneMotion];
        return iX ? (0, KX.jsx)("div", {
          className: "ControllerSettingsHint",
          children: CX(iX)
        }) : null
      },
      co = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = (0, hX.o)(), CX = (0, fo.e)(), fX = (0, PX.z)(), nX = !CX.hidSupported && CX.phoneSupported && !CX.padConnected, AX = (CX.hidSupported || CX.phoneSupported) && !nX, oX = (0, cX.g)("pause");
        return (0, KX.jsxs)(KX.Fragment, {
          children: [(0, KX.jsx)(Xo, {
            text: XX("controller:settingsGyro")
          }), nX && (0, KX.jsx)("div", {
            className: "ControllerSettingsHint",
            children: XX("controller:settingsGyroPhoneNeedsController")
          }), !AX && !nX && (0, KX.jsx)("div", {
            className: "ControllerSettingsHint",
            children: XX(CX.hidBlocked || CX.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), AX && (0, KX.jsx)(gA.e, {
            label: XX(CX.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: RX.gyroAiming,
            onClick: XX => {
              var RX, CX;
              (0, hX.m)({
                gyroAiming: XX
              });
              const fX = null === (RX = null === (CX = navigator.userActivation) || void 0 === CX ? void 0 : CX.isActive) || void 0 === RX || RX;
              if (!XX || !fX) return;
              const aX = (0, fo.b)(),
                nX = aX.getStatus();
              nX.hidSupported ? aX.connectControllerIfNoneGranted().catch((XX => {
                console.warn("Motion controller picker unavailable", XX)
              })) : "needsPermission" === nX.phoneMotion && oo()
            },
            circleInfoText: XX(CX.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), AX && CX.hidSupported && (0, KX.jsx)("div", {
            className: "ControllerSettingsHint",
            children: XX("controller:settingsGyroSteamHint")
          }), AX && RX.gyroAiming && (0, KX.jsxs)(KX.Fragment, {
            children: [(0, KX.jsx)(Lo, {
              status: CX
            }), (0, KX.jsx)(Co, {
              settingKey: "gyroSensitivity",
              label: XX("controller:settingsGyroSensitivity"),
              range: rA.P,
              format: rA.J
            }), (0, KX.jsx)(Ro, {
              label: XX("controller:settingsGyroActivation"),
              hint: "aiming" === RX.gyroActivation && (0, KX.jsx)(EA.d, {
                text: XX("controller:settingsGyroAimingHint", {
                  button: EA.g
                }),
                glyph: (0, cX.g)("use")
              }),
              options: rA.O,
              value: RX.gyroActivation,
              onChange: XX => {
                (0, hX.m)({
                  gyroActivation: XX
                })
              }
            }), "button" === RX.gyroActivation && (0, KX.jsx)(Ro, {
              label: XX("controller:settingsGyroButton"),
              hint: XX("controller:settingsGyroButtonHint"),
              options: rA.q.filter((XX => XX !== oX || XX === RX.gyroButton)).map((XX => ({
                label: za(fX, XX),
                value: XX
              }))),
              value: RX.gyroButton,
              onChange: XX => {
                (0, hX.m)({
                  gyroButton: XX
                })
              }
            })]
          })]
        })
      };
    var ho = CX(2070);
    const Po = () => {
      const {
        t: XX
      } = (0, aX.E)(), RX = (0, hX.o)(), CX = (0, PX.z)();
      return (0, KX.jsxs)(KX.Fragment, {
        children: [(0, KX.jsx)(Xo, {
          text: XX("controller:settingsAccessibility")
        }), (0, KX.jsx)(gA.e, {
          label: XX("controller:settingsSwapConfirmBack"),
          checked: (0, cX.H)(RX.swapConfirmBack, CX),
          onClick: XX => {
            (0, hX.m)({
              swapConfirmBack: XX === (0, cX.H)(null, CX) ? null : XX
            }), ho.j.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: XX("controller:settingsSwapConfirmBackInfo")
        }), (0, KX.jsx)(Ro, {
          label: XX("controller:settingsButtonRepeat"),
          hint: XX("controller:settingsButtonRepeatHint"),
          options: rA.o,
          value: RX.buttonRepeat,
          onChange: XX => {
            (0, hX.m)({
              buttonRepeat: XX
            })
          }
        }), (0, KX.jsx)(Ro, {
          label: XX("controller:settingsTapHoldTime"),
          hint: XX("controller:settingsTapHoldTimeHint"),
          options: rA.rb,
          value: RX.tapHoldTime,
          onChange: XX => {
            (0, hX.m)({
              tapHoldTime: XX
            })
          }
        }), (0, KX.jsx)(Ro, {
          label: XX("controller:settingsEmoteButton"),
          hint: XX("wheel" === RX.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: rA.C,
          value: RX.emoteButton,
          onChange: XX => {
            (0, hX.m)({
              emoteButton: XX
            })
          }
        }), (0, KX.jsx)(Ro, {
          label: XX("controller:settingsAttackMode"),
          hint: XX("toggle" === RX.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: rA.k,
          value: RX.attackMode,
          onChange: XX => {
            (0, hX.m)({
              attackMode: XX
            })
          }
        }), (0, KX.jsx)(gA.e, {
          label: XX("controller:settingsLargePointer"),
          checked: RX.largePointer,
          onClick: XX => {
            (0, hX.m)({
              largePointer: XX
            })
          },
          circleInfoText: XX("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Go = CX(10047);
    const No = new class {
        constructor(XX) {
          this.router = XX, this.current = null
        }
        claim(XX, RX) {
          const CX = this.current;
          CX && (this.current = null, CX.release(), CX.onTakenOver());
          const fX = this.router.register({
              ...XX,
              name: "capture"
            }),
            aX = {
              release: fX,
              onTakenOver: RX
            };
          return this.current = aX, () => {
            this.current === aX && (this.current = null), fX()
          }
        }
      }(dX.b),
      eo = XX => {
        (0, kX.useEffect)((() => {
          if (!XX) return;
          const RX = XX();
          let CX = !1;
          const fX = () => {
              CX || (CX = !0, RX.onEnd())
            },
            aX = No.claim({
              isActive: () => !CX,
              onFrame: XX => {
                RX.onFrame(XX, fX)
              }
            }, fX),
            nX = void 0 === RX.timeoutMs ? void 0 : window.setTimeout(fX, RX.timeoutMs),
            AX = XX => {
              "Escape" === XX.key && (XX.preventDefault(), XX.stopPropagation(), fX())
            };
          return window.addEventListener("keydown", AX, !0), () => {
            CX = !0, aX(), window.clearTimeout(nX), window.removeEventListener("keydown", AX, !0)
          }
        }), [XX])
      },
      bo = XX => {
        let {
          row: RX,
          capturing: CX,
          onCapture: fX,
          holdFillRef: nX,
          onRebind: AX,
          swapped: oX
        } = XX;
        const {
          t: iX
        } = (0, aX.E)();
        if ("fixed" === RX.kind) return (0, KX.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, KX.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, KX.jsx)("div", {
              className: "ControlName",
              children: iX(RX.labelKey)
            }), (0, KX.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, KX.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, KX.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, KX.jsx)(Wa, {
                    glyph: "move" === RX.stick ? (0, cX.q)() : (0, cX.m)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: LX
        } = RX, dX = (0, cX.g)(LX), hX = (0, cX.j)(LX), PX = dX !== hX && (0, cX.d)(LX, hX);
        return (0, KX.jsxs)("div", {
          className: vX()("ControlRow PadControlRow", {
            Capturing: CX
          }),
          children: [(0, KX.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, KX.jsx)("div", {
              className: "ControlName",
              children: iX(rA.f[LX])
            }), (0, KX.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!CX && (0, KX.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, KX.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    fX(LX)
                  },
                  children: (0, KX.jsx)(Wa, {
                    glyph: dX
                  })
                }), PX && (0, KX.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: iX("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    AX(LX, hX)
                  },
                  children: (0, KX.jsx)(xA.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), CX && (0, KX.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, KX.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, KX.jsx)("span", {
                    children: iX("controller:settingsCapturePrompt")
                  }), (0, KX.jsx)("div", {
                    ref: nX,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, KX.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    fX(null)
                  },
                  children: "\xd7"
                })]
              }), CX && (0, KX.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, KX.jsx)(EA.d, {
                  text: iX((0, cX.d)(LX, (0, cX.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: EA.g
                  }),
                  glyph: (0, cX.g)("menuBack")
                })
              })]
            })]
          }), oX.map((XX => (0, KX.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, KX.jsx)(EA.d, {
              text: iX("controller:settingsSwapNotice", {
                action: iX(rA.f[XX]),
                button: EA.g
              }),
              glyph: (0, cX.g)(XX)
            })
          }, XX))), CX && (0, KX.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${rA.u}ms`
            }
          })]
        })
      },
      Qo = [],
      To = XX => {
        let {
          layoutSetting: RX
        } = XX;
        const {
          t: CX
        } = (0, aX.E)(), fX = (0, hX.o)();
        (0, PX.z)();
        const nX = (0, kX.useRef)(null),
          [AX, oX] = (0, kX.useState)(null),
          iX = (0, kX.useCallback)(((XX, RX) => {
            const CX = (0, hX.i)().bindings;
            (0, cX.A)(XX, RX);
            const fX = (0, cX.u)(CX, XX);
            oX(fX.length > 0 ? {
              action: XX,
              swapped: fX
            } : null)
          }), []),
          [LX, NX] = ((XX, RX) => {
            const [CX, fX] = (0, kX.useState)(null), aX = (0, kX.useMemo)((() => CX ? () => {
              const aX = (0, cX.g)("menuBack"),
                nX = new rA.d(aX, (0, cX.g)("menuConfirm"), (XX => (0, cX.d)(CX, XX)));
              return {
                onFrame: (fX, AX) => {
                  var oX;
                  const iX = fX.frame.timestampMs,
                    LX = nX.update({
                      ...fX,
                      isDown: XX => (0, GX.K)(fX.frame.values, XX)
                    }, iX);
                  null === (oX = XX.current) || void 0 === oX || oX.style.setProperty("width", 100 * nX.getBindHoldProgress(iX) + "%"), LX && ("bind" === LX.kind ? (dX.b.consumeButton(LX.button), RX(CX, LX.button)) : dX.b.consumeButton(aX), AX())
                },
                onEnd: () => {
                  fX(null)
                },
                timeoutMs: rA.u
              }
            } : null), [CX, XX, RX]);
            return eo(aX), [CX, fX]
          })(nX, iX),
          eX = XX => {
            XX && oX(null), NX(XX)
          };
        (0, kX.useEffect)((() => {
          if (!AX) return;
          const XX = window.setTimeout((() => {
            oX(null)
          }), rA.ob);
          return () => {
            window.clearTimeout(XX)
          }
        }), [AX]);
        const bX = !fX.swapSticks && 0 === Object.keys(fX.bindings).length;
        return (0, KX.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, KX.jsx)("div", {
            className: "SliderText",
            children: CX("controller:settingsRemap")
          }), (0, KX.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CX("controller:settingsRemapHint")
          }), (0, KX.jsx)(kA.I, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: bX,
            onClick: () => {
              eX(null), oX(null), (0, cX.E)()
            },
            children: CX("controller:settingsResetAll")
          }), RX, rA.fb.map(((XX, RX) => (0, KX.jsx)(Go.e, {
            title: CX(XX.titleKey),
            defaultOpen: 0 === RX,
            children: XX.rows.map((XX => (0, KX.jsx)(bo, {
              row: XX,
              capturing: "action" === XX.kind && XX.action === LX,
              onCapture: eX,
              holdFillRef: nX,
              onRebind: iX,
              swapped: "action" === XX.kind && (null === AX || void 0 === AX ? void 0 : AX.action) === XX.action ? AX.swapped : Qo
            }, "action" === XX.kind ? XX.action : XX.labelKey)))
          }, XX.titleKey)))]
        })
      },
      uo = XX => {
        let {
          deadzone: RX,
          dotRef: CX,
          labelKey: fX
        } = XX;
        const {
          t: nX
        } = (0, aX.E)();
        return (0, KX.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, KX.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, KX.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * RX + "%",
                height: 100 * RX + "%"
              }
            }), (0, KX.jsx)("div", {
              ref: CX,
              className: "ControllerTesterDot"
            })]
          }), (0, KX.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: nX(fX)
          })]
        })
      },
      jo = (XX, RX, CX, fX) => {
        var aX;
        XX && (XX.style.left = 50 + 50 * Math.max(-1, Math.min(1, RX.x)) + "%", XX.style.top = 50 + 50 * Math.max(-1, Math.min(1, RX.y)) + "%", null === (aX = XX.parentElement) || void 0 === aX || aX.classList.toggle("Active", fX || Math.hypot(RX.x, RX.y) > CX))
      },
      So = XX => {
        const RX = {
            deadzone: XX.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          CX = {
            deadzone: XX.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return XX.swapSticks ? {
          left: CX,
          right: RX
        } : {
          left: RX,
          right: CX
        }
      },
      zo = () => {
        const {
          t: XX
        } = (0, aX.E)(), RX = (() => {
          const [XX, RX] = (0, kX.useState)((() => AX.g.getActivePad()));
          return (0, Qa.c)(AX.e, (() => {
            RX(AX.g.getActivePad())
          })), XX
        })(), CX = So((0, hX.o)()), fX = (0, kX.useRef)(null), nX = (0, kX.useRef)(null), oX = (0, kX.useRef)([]), iX = (0, kX.useRef)(null), LX = (0, kX.useRef)(null), [PX, NX] = (XX => {
          const [RX, CX] = (0, kX.useState)(!1), fX = (0, kX.useMemo)((() => RX ? () => {
            const RX = (0, cX.g)("menuBack"),
              fX = new rA.e;
            return {
              onFrame: (CX, aX) => {
                var nX;
                const AX = fX.update({
                  pressed: CX.wasPressed(RX),
                  ii: CX.isHeld(RX)
                }, CX.frame.timestampMs);
                null === (nX = XX.current) || void 0 === nX || nX.style.setProperty("width", 100 * AX + "%"), AX >= 1 && (dX.b.consumeButton(RX), aX())
              },
              onEnd: () => {
                CX(!1)
              }
            }
          } : null), [RX, XX]);
          return eo(fX), [RX, CX]
        })(nX);
        (0, kX.useEffect)((() => {
          const XX = XX => {
            for (const CX of GX.W) {
              const RX = (0, GX.k)(CX),
                fX = oX.current[RX];
              if (!fX) continue;
              const aX = XX.values[RX];
              fX.classList.toggle("Pressed", aX >= GX.y), (0, GX.N)(RX) && fX.style.setProperty("--trigger-fill", `${Math.round(100*aX)}%`)
            }
            const RX = So((0, hX.i)());
            jo(iX.current, XX.leftStick, RX.left.deadzone, XX.values[(0, GX.k)("LS")] >= GX.y), jo(LX.current, XX.rightStick, RX.right.deadzone, XX.values[(0, GX.k)("RS")] >= GX.y)
          };
          return RX || XX((0, GX.v)()), AX.g.onFrame(XX)
        }), [RX]), (0, kX.useEffect)((() => {
          RX || NX(!1)
        }), [RX, NX]), (0, kX.useEffect)((() => {
          var XX;
          PX && (null === (XX = fX.current) || void 0 === XX || XX.scrollIntoView({
            block: "nearest"
          }))
        }), [PX]);
        const eX = rA.ab.find((XX => XX.value === (null === RX || void 0 === RX ? void 0 : RX.family)));
        return (0, KX.jsxs)("div", {
          ref: fX,
          className: vX()("SettingBox ControllerTester", {
            Testing: PX
          }),
          children: [(0, KX.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, KX.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [RX && (0, KX.jsx)("div", {
                children: XX("controller:settingsTesterFamily", {
                  family: eX ? XX(eX.labelKey) : RX.family
                })
              }), RX && (0, KX.jsx)("div", {
                className: "ControllerTesterPadId",
                children: RX.id
              }), !RX && (0, KX.jsx)("div", {
                children: XX("controller:settingsTesterNoPad")
              })]
            }), (RX || PX) && (0, KX.jsx)(kA.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                NX(!PX)
              },
              children: XX(PX ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), RX && !PX && (0, KX.jsx)("div", {
            className: "ControllerSettingsHint",
            children: XX("controller:settingsTesterHint")
          }), PX && (0, KX.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, KX.jsx)(EA.d, {
              text: XX("controller:settingsTesterTesting", {
                button: EA.g
              }),
              glyph: (0, cX.g)("menuBack")
            }), (0, KX.jsx)("div", {
              ref: nX,
              className: "ControllerTesterExitFill"
            })]
          }), (0, KX.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, KX.jsx)(uo, {
              deadzone: CX.left.deadzone,
              dotRef: iX,
              labelKey: CX.left.labelKey
            }), (0, KX.jsx)("div", {
              className: "ControllerTesterButtons",
              children: GX.W.map((XX => {
                const CX = (0, GX.k)(XX);
                return (0, KX.jsx)("div", {
                  ref: XX => {
                    oX.current[CX] = XX
                  },
                  className: (0, GX.N)(CX) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, KX.jsx)(Wa, {
                    glyph: XX,
                    family: null === RX || void 0 === RX ? void 0 : RX.family
                  })
                }, XX)
              }))
            }), (0, KX.jsx)(uo, {
              deadzone: CX.right.deadzone,
              dotRef: LX,
              labelKey: CX.right.labelKey
            })]
          })]
        })
      },
      Wo = (0, kX.memo)((function() {
        const {
          t: XX
        } = (0, aX.E)(), RX = (0, hX.o)(), [CX, fX] = (0, kX.useState)(!1);
        return (0, kX.useEffect)((() => {
          if (!CX) return;
          const XX = window.setTimeout((() => {
            fX(!1)
          }), rA.ob);
          return () => {
            window.clearTimeout(XX)
          }
        }), [CX]), (0, KX.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, KX.jsx)(Xo, {
            text: XX("controller:settingsLook")
          }), (0, KX.jsx)(Co, {
            settingKey: "lookSensitivityX",
            label: XX("controller:settingsLookSensitivityX"),
            range: rA.hb,
            format: rA.N
          }), (0, KX.jsx)(Co, {
            settingKey: "lookSensitivityY",
            label: XX("controller:settingsLookSensitivityY"),
            range: rA.hb,
            format: rA.N
          }), (0, KX.jsx)(Co, {
            settingKey: "aimLookSensitivity",
            label: XX("controller:settingsAimLookSensitivity"),
            range: rA.g,
            format: rA.N
          }), (0, KX.jsx)(Ro, {
            label: XX("controller:settingsLookCurve"),
            hint: XX("controller:settingsLookCurveHint"),
            options: rA.X,
            value: RX.lookCurve,
            onChange: XX => {
              (0, hX.m)({
                lookCurve: XX
              })
            }
          }), (0, KX.jsx)(gA.e, {
            label: XX("controller:settingsInvertLookX"),
            checked: RX.invertLookX,
            onClick: XX => {
              (0, hX.m)({
                invertLookX: XX
              })
            }
          }), (0, KX.jsx)(gA.e, {
            label: XX("controller:settingsInvertLookY"),
            checked: RX.invertLookY,
            onClick: XX => {
              (0, hX.m)({
                invertLookY: XX
              })
            }
          }), (0, KX.jsx)(Co, {
            settingKey: "lookDeadzone",
            label: XX("controller:settingsLookDeadzone"),
            range: rA.A,
            format: rA.G
          }), (0, KX.jsx)(co, {}), (0, KX.jsx)(Xo, {
            text: XX("controller:settingsMovement")
          }), (0, KX.jsx)(Co, {
            settingKey: "moveDeadzone",
            label: XX("controller:settingsMoveDeadzone"),
            range: rA.A,
            format: rA.G
          }), (0, KX.jsx)(gA.e, {
            label: XX("controller:settingsAutoSprint"),
            checked: RX.autoSprint,
            onClick: XX => {
              (0, hX.m)({
                autoSprint: XX
              })
            },
            circleInfoText: XX("controller:settingsAutoSprintInfo")
          }), (0, KX.jsx)(Ro, {
            label: XX("controller:settingsSneak"),
            options: rA.kb,
            value: RX.sneakMode,
            onChange: XX => {
              (0, hX.m)({
                sneakMode: XX
              })
            }
          }), (0, KX.jsx)(Xo, {
            text: XX("controller:settingsButtons")
          }), (0, KX.jsx)(Ro, {
            label: XX("controller:settingsPromptFamily"),
            options: rA.ab,
            value: RX.promptFamily,
            onChange: XX => {
              (0, hX.m)({
                promptFamily: XX
              })
            }
          }), (0, KX.jsx)(gA.e, {
            label: XX("controller:settingsHideButtonHints"),
            checked: RX.hideButtonHints,
            onClick: XX => {
              (0, hX.m)({
                hideButtonHints: XX
              })
            }
          }), (0, KX.jsx)(gA.e, {
            label: XX("controller:settingsVibration"),
            checked: RX.vibration,
            onClick: XX => {
              (0, hX.m)({
                vibration: XX
              }), XX && oa("preview")
            }
          }), (0, KX.jsx)(Co, {
            settingKey: "cursorSpeed",
            label: XX("controller:settingsCursorSpeed"),
            range: rA.y,
            format: rA.N
          }), (0, KX.jsx)(gA.e, {
            label: XX("controller:settingsCursorMagnetism"),
            checked: RX.cursorMagnetism,
            onClick: XX => {
              (0, hX.m)({
                cursorMagnetism: XX
              })
            }
          }), (0, KX.jsx)(gA.e, {
            label: XX("controller:settingsMenuBackToCategories"),
            checked: RX.menuBackToCategories,
            onClick: XX => {
              (0, hX.m)({
                menuBackToCategories: XX
              })
            }
          }), (0, KX.jsx)(To, {
            layoutSetting: (0, KX.jsxs)(KX.Fragment, {
              children: [cX.f.map((CX => (0, KX.jsx)(gA.e, {
                label: XX(rA.T[CX]),
                checked: (0, cX.z)(CX, RX),
                onClick: XX => {
                  fX(!(0, cX.J)(CX, XX))
                }
              }, CX))), CX && (0, KX.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: XX("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, KX.jsx)(Po, {}), (0, KX.jsx)(Xo, {
            text: XX("controller:settingsAlternatives")
          }), (0, KX.jsx)("div", {
            className: "ControllerSettingsHint",
            children: XX("controller:settingsAlternativesHint")
          }), (0, KX.jsx)(Ro, {
            label: XX("controller:settingsMenuNavigation"),
            hint: XX("controller:settingsMenuNavigationHint"),
            options: rA._,
            value: RX.menuNavigation,
            onChange: XX => {
              (0, hX.m)({
                menuNavigation: XX
              })
            }
          }), (0, KX.jsx)(Ro, {
            label: XX("controller:settingsInventoryNavigation"),
            hint: XX("controller:settingsInventoryNavigationHint"),
            options: rA.S,
            value: RX.inventoryNavigation,
            onChange: XX => {
              (0, hX.m)({
                inventoryNavigation: XX
              })
            }
          }), (0, KX.jsx)(Ro, {
            label: XX("controller:settingsQuickChat"),
            hint: XX("controller:settingsQuickChatHint"),
            options: rA.cb,
            value: RX.quickChat,
            onChange: XX => {
              (0, hX.m)({
                quickChat: XX
              })
            }
          }), (0, KX.jsx)(Ro, {
            label: XX("controller:settingsLeaderboardButton"),
            hint: XX("controller:settingsLeaderboardButtonHint"),
            options: rA.U,
            value: RX.leaderboardButton,
            onChange: XX => {
              (0, hX.m)({
                leaderboardButton: XX
              })
            }
          }), (0, KX.jsx)(Xo, {
            text: XX("controller:settingsTester")
          }), (0, KX.jsx)(zo, {})]
        })
      }));
    (0, aX.d)(fX);
    for (const Vo of (0, nX.o)()) Vo.connected ? AX.g.handleConnectionEvent(Vo) : AX.g.handleDisconnectionEvent(Vo);
    const Zo = () => null !== AX.g.getActivePad(),
      Jo = () => aC.getState(),
      po = () => aC.isSteppingSlots(),
      Bo = (XX, RX) => {
        const CX = Ra.getFocused();
        Ra.isActive() && CX && XX.contains(CX) && Ra.setFocus(RX, {
          scroll: !1
        })
      }
  },
  9360: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX,
      g: () => LX
    });
    var fX = CX(1565),
      aX = CX(1562);
    const nX = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      AX = "28de",
      oX = new Set(["1205"]),
      iX = (XX, RX) => {
        const CX = (0, fX.d)(XX);
        if ((null === CX || void 0 === CX ? void 0 : CX.vendor) === AX) return oX.has(CX.product) ? "steamdeck" : "xbox";
        if (CX && nX[CX.vendor]) return nX[CX.vendor];
        if ((0, aX.c)(XX)) return "nintendo";
        const iX = `${XX} ${null!==RX&&void 0!==RX?RX:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(iX) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(iX) ? "nintendo" : /steam deck/.test(iX) ? "steamdeck" : "xbox"
      },
      LX = XX => {
        var RX;
        return (null === (RX = (0, fX.d)(XX)) || void 0 === RX ? void 0 : RX.vendor) === AX
      }
  },
  9398: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      f: () => oX
    });
    var fX = CX(9352);
    const aX = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      nX = new Set(["capture", "gameplay"]),
      AX = ["Up", "Down", "Left", "Right"],
      oX = XX => AX.includes(XX),
      iX = .25;
    const LX = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.ii = new Array(fX.V).fill(!1), this.previousHeld = new Array(fX.V).fill(!1), this.consumedButtons = new Array(fX.V).fill(!1), this.suppressedReleases = new Array(fX.V).fill(!1), this.wakeOwned = new Array(fX.V).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, fX.v)()
      }
      register(XX) {
        return this.consumers.has(XX.name) && console.warn(`Controller consumer "${XX.name}" registered twice; the newer one replaces it.`), this.consumers.set(XX.name, XX), () => {
          var RX;
          this.consumers.get(XX.name) === XX && (this.activeName === XX.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (RX = this.peek) || void 0 === RX ? void 0 : RX.over) === XX.name && (this.peek = null), this.consumers.delete(XX.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(XX) {
        return this.ii[(0, fX.k)(XX)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.ii = new Array(fX.V).fill(!1), this.previousHeld = new Array(fX.V).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, fX.v)()
      }
      dispatch(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = XX, this.previousHeld = this.ii, this.ii = (0, fX.p)(XX.values, this.previousHeld);
        for (let nX = 0; nX < fX.V; nX++) this.suppressedReleases[nX] = !this.ii[nX] && this.consumedButtons[nX], this.ii[nX] || (this.consumedButtons[nX] = !1), this.wakeOwned[nX] && (this.ii[nX] ? (this.consumedButtons[nX] = !0, this.wakeOwned[nX] = !1) : XX.values[nX] < fX.S && (this.wakeOwned[nX] = !1));
        Math.hypot(XX.leftStick.x, XX.leftStick.y) < iX && (this.leftStickConsumed = !1), Math.hypot(XX.rightStick.x, XX.rightStick.y) < iX && (this.rightStickConsumed = !1);
        const aX = this.pickActive();
        if ((null === aX || void 0 === aX ? void 0 : aX.name) !== this.activeName) {
          var AX, oX, LX, cX, dX, hX;
          const XX = this.activeName,
            RX = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            CX = null !== (AX = null === aX || void 0 === aX || null === (oX = aX.peek) || void 0 === oX ? void 0 : oX.call(aX)) && void 0 !== AX ? AX : null,
            nX = null === XX && !!CX && !(null === (LX = this.consumers.get(CX.over)) || void 0 === LX || !LX.onPeekFrame),
            iX = CX && (CX.over === XX || nX) ? CX : null,
            PX = null !== this.peek && this.peek.over === (null === aX || void 0 === aX ? void 0 : aX.name) ? this.peek : null;
          this.deactivateCurrent(null !== iX, null !== PX), this.activeName = null !== (cX = null === aX || void 0 === aX ? void 0 : aX.name) && void 0 !== cX ? cX : null, null === XX || this.handOffPending || this.consumeAllHeld();
          const GX = null === (dX = null !== iX && void 0 !== iX ? iX : PX) || void 0 === dX ? void 0 : dX.stick;
          "left" === GX && RX.left ? this.leftStickConsumed = !1 : "right" === GX && RX.right && (this.rightStickConsumed = !1), this.peek = iX, aX || null === XX ? aX && (null === (hX = this.idleResume) || void 0 === hX ? void 0 : hX.name) === aX.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: XX,
            left: RX.left && this.leftStickConsumed,
            right: RX.right && this.rightStickConsumed
          }, aX && (this.idleResume = null);
          for (let aX = 0; aX < fX.V; aX++) this.previousHeld[aX] && !this.ii[aX] && (this.suppressedReleases[aX] = !0)
        }
        var PX, GX;
        (this.handOffPending = !1, aX) && (CX && !nX.has(aX.name) && this.consumeWakePress(aX), aX.onFrame(this.buildInput(XX, RX, CX)), this.peek && (null === (PX = this.consumers.get(this.peek.over)) || void 0 === PX || null === (GX = PX.onPeekFrame) || void 0 === GX || GX.call(PX, this.buildInput(XX, RX, !1, this.peek.stick))))
      }
      consumeWakePress(XX) {
        for (let aX = 0; aX < fX.V; aX++) {
          var RX, CX;
          const nX = fX.W[aX];
          (null !== (RX = null === (CX = XX.wakePressActs) || void 0 === CX ? void 0 : CX.call(XX, nX)) && void 0 !== RX ? RX : AX.includes(nX)) || (this.ii[aX] ? this.consumedButtons[aX] = !0 : this.lastFrame.values[aX] >= fX.R && (this.wakeOwned[aX] = !0))
        }
      }
      pickActive() {
        for (const XX of aX) {
          const RX = this.consumers.get(XX);
          if (RX && RX.isActive()) return RX
        }
        return null
      }
      deactivateCurrent() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var CX, fX, aX, nX;
        this.activeName && (null === (CX = this.consumers.get(this.activeName)) || void 0 === CX || null === (fX = CX.onDeactivate) || void 0 === fX || fX.call(CX, XX));
        this.peek && !RX && (null === (aX = this.consumers.get(this.peek.over)) || void 0 === aX || null === (nX = aX.onDeactivate) || void 0 === nX || nX.call(aX, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let aX = 0; aX < fX.V; aX++) this.ii[aX] && (this.consumedButtons[aX] = !0);
        const {
          leftStick: RX,
          rightStick: CX
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== XX && (this.leftStickConsumed || Math.hypot(RX.x, RX.y) >= iX), this.rightStickConsumed = "right" !== XX && (this.rightStickConsumed || Math.hypot(CX.x, CX.y) >= iX)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(XX) {
        const RX = (0, fX.k)(XX);
        this.ii[RX] && (this.consumedButtons[RX] = !0)
      }
      buildInput(XX, RX, CX, aX) {
        const nX = this.ii,
          AX = this.previousHeld,
          oX = aX ? new Array(fX.V).fill(!0) : [...this.consumedButtons],
          iX = aX ? oX : [...this.suppressedReleases],
          LX = !this.leftStickConsumed && (!aX || "left" === aX),
          cX = !this.rightStickConsumed && (!aX || "right" === aX);
        return {
          frame: XX,
          dtMs: RX,
          isHeld: XX => {
            const RX = (0, fX.k)(XX);
            return nX[RX] && !oX[RX]
          },
          wasPressed: XX => {
            const RX = (0, fX.k)(XX);
            return nX[RX] && !AX[RX] && !oX[RX]
          },
          wasReleased: XX => {
            const RX = (0, fX.k)(XX);
            return !nX[RX] && AX[RX] && !iX[RX]
          },
          value: RX => {
            const CX = (0, fX.k)(RX);
            return oX[CX] ? 0 : XX.values[CX]
          },
          leftStick: LX ? XX.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: cX ? XX.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: CX
        }
      }
    }
  },
  9381: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX.d,
      f: () => dX.f,
      i: () => pX,
      l: () => BX,
      m: () => VX,
      o: () => MX
    });
    var fX = CX(58),
      aX = CX(27),
      nX = CX(1585),
      AX = CX(34),
      oX = CX(9385),
      iX = CX(9352),
      LX = CX(9376),
      cX = CX(9348),
      dX = CX(2234),
      hX = CX(9387);
    const PX = {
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
      GX = "controllerSettings",
      NX = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      eX = ["auto", ...oX.c],
      bX = (XX, RX) => "string" === typeof RX && XX.includes(RX),
      QX = XX => RX => "number" === typeof RX && Number.isFinite(RX) ? (0, hX.x)(RX, XX) : void 0,
      TX = XX => "boolean" === typeof XX ? XX : void 0,
      uX = XX => RX => bX(XX, RX) ? RX : void 0,
      jX = {
        lookSensitivityX: QX(hX.hb),
        lookSensitivityY: QX(hX.hb),
        aimLookSensitivity: QX(hX.g),
        invertLookX: TX,
        invertLookY: TX,
        lookCurve: uX(iX.O),
        lookDeadzone: QX(hX.A),
        moveDeadzone: QX(hX.A),
        swapSticks: TX,
        autoSprint: TX,
        sneakMode: uX(["toggle", "hold"]),
        tapHoldTime: uX(["short", "medium", "long"]),
        attackMode: uX(["hold", "toggle"]),
        promptFamily: uX(eX),
        hideButtonHints: TX,
        vibration: TX,
        cursorSpeed: QX(hX.y),
        cursorMagnetism: TX,
        buttonRepeat: uX(iX.n),
        largePointer: TX,
        menuBackToCategories: TX,
        swapConfirmBack: TX,
        menuNavigation: uX(["hybrid", "focus", "cursor"]),
        inventoryNavigation: uX(["hybrid", "slot", "cursor"]),
        quickChat: uX(["wheel", "off"]),
        leaderboardButton: uX(["shop", "leaderboard"]),
        gyroAiming: TX,
        gyroSensitivity: QX(hX.P),
        gyroActivation: uX(["always", "aiming", "button"]),
        gyroButton: uX(iX.W),
        emoteButton: uX(["tapHold", "wheel"])
      },
      SX = [{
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
      zX = XX => {
        const RX = {};
        if ("object" !== typeof XX || null === XX) return RX;
        for (const [CX, fX] of Object.entries(XX)) Object.prototype.hasOwnProperty.call(LX.h, CX) && bX(iX.W, fX) && (RX[CX] = fX);
        return RX
      },
      WX = XX => {
        const RX = {};
        for (const CX of Object.keys(PX))("bindings" === CX ? Object.keys(XX.bindings).length > 0 : XX[CX] !== PX[CX]) && (RX[CX] = XX[CX]);
        0 !== Object.keys(RX).length ? AX.k.setItem(GX, RX) : AX.k.removeItem(GX)
      };
    let ZX = (() => {
        const XX = AX.k.getItem(GX),
          RX = (XX => {
            const RX = "object" === typeof XX && null !== XX ? XX : {},
              CX = {
                ...PX,
                bindings: zX(RX.bindings)
              };
            for (const aX of Object.keys(jX)) {
              const XX = jX[aX](RX[aX]);
              void 0 !== XX && (CX[aX] = XX)
            }
            const fX = Object.keys(RX).filter((XX => !!Object.prototype.hasOwnProperty.call(PX, XX) && ("bindings" === XX ? "object" !== typeof RX.bindings || null === RX.bindings || Object.keys(RX.bindings).length !== Object.keys(CX.bindings).length : CX[XX] !== RX[XX])));
            return fX.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${fX.join(", ")}`), CX
          })(XX);
        return null !== XX && void 0 !== XX && WX(RX), RX
      })(),
      JX = {
        ...ZX,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const XX = {},
            RX = new URLSearchParams(window.location.search);
          for (const {
              param: CX,
              key: fX
            }
            of SX) {
            const aX = jX[fX](RX.get(CX));
            void 0 !== aX && (XX[fX] = aX)
          }
          return XX
        })()
      };
    const pX = () => JX,
      BX = () => {
        var XX, RX;
        const CX = pX().promptFamily;
        return "auto" !== CX ? CX : null !== (XX = null === (RX = cX.g.getActivePad()) || void 0 === RX ? void 0 : RX.family) && void 0 !== XX ? XX : "xbox"
      },
      VX = XX => {
        const RX = JX;
        ZX = {
          ...ZX,
          ...XX
        }, WX(ZX), JX = {
          ...JX,
          ...XX
        }, (XX => {
          aX.j.ed(dX.f, JX), NX.some((RX => XX[RX] !== JX[RX])) && aX.j.ed(dX.d, JX)
        })(RX)
      },
      MX = () => {
        const [XX, RX] = (0, fX.useState)(JX);
        return (0, nX.c)(dX.f, RX), XX
      }
  },
  9833: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    const fX = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      aX = XX => fX.has(XX)
  },
  9348: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => NX.b,
      g: () => TX
    });
    var fX = CX(9352),
      aX = CX(9360);
    const nX = .1,
      AX = .3;
    class oX {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(XX, RX) {
        const CX = null === this.lastMs ? 0 : Math.min(Math.max(0, RX - this.lastMs), 100);
        this.lastMs = RX;
        const fX = Math.hypot(XX.x, XX.y);
        if (fX >= AX) return this.anchor = null, void(this.returning = !0);
        fX >= nX || (this.returning = !1);
        const aX = this.anchor;
        if (!aX || Math.hypot(XX.x - aX.x, XX.y - aX.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: XX.x,
          y: XX.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += CX, this.steadyMs < 1e3) return;
        const oX = Math.max(fX, Math.hypot(aX.x, aX.y));
        oX < nX ? this.deadzone = 0 : this.returning && (this.deadzone = oX + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(XX) {
        return Math.hypot(XX.x, XX.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : XX
      }
    }
    const iX = (XX, RX) => {
        var CX, fX;
        return null !== (CX = XX && (null === (fX = Object.getOwnPropertyDescriptor(XX, RX)) || void 0 === fX ? void 0 : fX.get)) && void 0 !== CX ? CX : null
      },
      LX = XX => {
        const RX = XX.vendorName;
        return "string" === typeof RX ? RX : void 0
      },
      cX = ((XX, RX) => {
        const CX = iX(XX, "index"),
          fX = iX(XX, "id"),
          aX = iX(XX, "connected"),
          nX = iX(XX, "mapping"),
          AX = iX(XX, "buttons"),
          oX = iX(XX, "axes"),
          cX = iX(RX, "pressed"),
          dX = iX(RX, "value");
        return CX && fX && aX && nX && AX && oX && cX && dX ? XX => {
          const RX = AX.call(XX),
            iX = oX.call(XX),
            hX = {
              index: Number(CX.call(XX)),
              id: String(fX.call(XX)),
              connected: !0 === aX.call(XX),
              mapping: String(nX.call(XX)),
              buttons: [],
              axes: [],
              vendorName: LX(XX)
            };
          for (let CX = 0; CX < RX.length; CX++) hX.buttons.push({
            pressed: !0 === cX.call(RX[CX]),
            value: Number(dX.call(RX[CX]))
          });
          for (let CX = 0; CX < iX.length; CX++) hX.axes.push(Number(iX[CX]));
          return hX
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      dX = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var hX = CX(1558),
      PX = CX(1562);
    const GX = XX => ({
      pressed: XX,
      value: XX ? 1 : 0
    });
    var NX = CX(2234);
    const eX = AX,
      bX = XX => {
        const RX = new Array(fX.V).fill(0);
        for (let CX = 0; CX < fX.V && CX < XX.buttons.length; CX++) {
          const aX = XX.buttons[CX];
          RX[CX] = aX.pressed && !(0, fX.N)(CX) ? Math.max(aX.value, fX.y) : aX.value
        }
        return RX
      },
      QX = (XX, RX) => {
        var CX, fX;
        return {
          x: null !== (CX = XX.axes[RX]) && void 0 !== CX ? CX : 0,
          y: null !== (fX = XX.axes[RX + 1]) && void 0 !== fX ? fX : 0
        }
      };
    const TX = new class {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cX;
        this.readGamepads = XX, this.requireTrustedPads = RX, this.nativeReader = CX, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = XX => {
          XX.isTrusted && this.trustedIndices.add(XX.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = XX => {
          this.trustedIndices.delete(XX.gamepad.index)
        }, this.Id = XX => {
          if (this.rafId = 0, !this.running) return;
          const RX = 0 === this.lastTimestampMs ? 16 : Math.min(100, XX - this.lastTimestampMs);
          this.lastTimestampMs = XX;
          try {
            this.poll(XX, RX)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Id))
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
      onFrame(XX) {
        return this.frameListeners.add(XX), () => {
          this.frameListeners.delete(XX)
        }
      }
      onActivePadChanged(XX) {
        return this.connectionListeners.add(XX), () => {
          this.connectionListeners.delete(XX)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(XX) {
        return this.connectedListeners.add(XX), () => {
          this.connectedListeners.delete(XX)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const XX = this.readPads()[this.activeInfo.index],
          RX = XX ? this.readPad(XX) : null;
        return RX && RX.id === this.activeInfo.id ? XX : null
      }
      poll(XX, RX) {
        var CX, aX;
        const nX = this.readPads();
        let AX = null,
          iX = !1;
        const LX = [],
          cX = Math.max(nX.length, this.slots.length);
        for (let TX = 0; TX < cX; TX++) {
          var dX;
          const RX = TX < nX.length ? nX[TX] : null,
            CX = RX ? this.readPad(RX) : null;
          if (!CX || !CX.connected || !this.isUsable(CX)) {
            this.slots[TX] = null;
            continue
          }
          let aX = this.slots[TX];
          aX && aX.id === CX.id || (aX = {
            id: CX.id,
            ii: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new oX,
            rightRest: new oX
          }, this.slots[TX] = aX);
          const cX = QX(CX, 0),
            hX = QX(CX, 2);
          !aX.leftSettled && Math.hypot(cX.x, cX.y) < eX && (aX.leftSettled = !0), !aX.rightSettled && Math.hypot(hX.x, hX.y) < eX && (aX.rightSettled = !0), aX.leftRest.observe(cX, XX), aX.rightRest.observe(hX, XX);
          const PX = bX(CX),
            GX = (0, fX.p)(PX, aX.ii),
            NX = aX.ii,
            uX = GX.map(((XX, RX) => XX && !NX[RX]));
          aX.ii = GX;
          const jX = {
            pad: CX,
            slot: aX,
            values: PX
          };
          TX === (null === (dX = this.activeInfo) || void 0 === dX ? void 0 : dX.index) && CX.id === this.activeInfo.id ? (AX = jX, iX = uX.includes(!0)) : uX.includes(!0) && LX.push({
            polled: jX,
            rose: uX
          })
        }
        const hX = this.slots.some((XX => null !== XX));
        if (hX !== this.anyPadConnected) {
          this.anyPadConnected = hX;
          for (const XX of this.connectedListeners) XX()
        }
        const PX = null !== (CX = null === (aX = AX) || void 0 === aX ? void 0 : aX.slot.ii) && void 0 !== CX ? CX : [],
          GX = iX ? void 0 : LX.find((XX => {
            let {
              rose: RX
            } = XX;
            return RX.some(((XX, RX) => XX && !PX[RX]))
          }));
        if (GX ? (AX = GX.polled, this.setActive(GX.polled.pad)) : this.activeInfo && !AX && this.setActive(null), !AX || !this.activeInfo) return;
        const NX = ((XX, RX) => {
          let {
            pad: CX,
            slot: aX,
            values: nX
          } = XX;
          const AX = (0, fX.v)(RX);
          return AX.values = nX, aX.leftSettled && (AX.leftStick = aX.leftRest.apply(QX(CX, 0))), aX.rightSettled && (AX.rightStick = aX.rightRest.apply(QX(CX, 2))), AX
        })(AX, XX);
        for (const fX of this.frameListeners) fX(NX, RX, this.activeInfo)
      }
      readPad(XX) {
        const RX = this.readSnapshot(XX);
        return RX && (0, PX.d)(RX) ? (XX => {
          const RX = RX => {
              var CX;
              return null !== (CX = XX.buttons[RX]) && void 0 !== CX ? CX : GX(!1)
            },
            CX = RX => {
              var CX;
              return null !== (CX = XX.axes[RX]) && void 0 !== CX ? CX : 0
            },
            fX = XX.axes.length > 9,
            aX = fX ? (XX => {
              const RX = 0 !== XX;
              return {
                up: RX && (XX >= -1 && XX < -.7 || XX >= .95 && XX <= 1),
                right: RX && XX >= -.75 && XX < -.1,
                down: RX && XX >= -.2 && XX < .45,
                left: RX && XX >= .4 && XX <= 1
              }
            })(CX(9)) : {
              up: CX(5) < -.5,
              down: CX(5) > .5,
              left: CX(4) < -.5,
              right: CX(4) > .5
            };
          return {
            ...XX,
            mapping: "standard",
            buttons: [RX(1), RX(2), RX(0), RX(3), RX(4), RX(5), RX(6), RX(7), RX(8), RX(9), RX(10), RX(11), GX(aX.up), GX(aX.down), GX(aX.left), GX(aX.right), RX(12)],
            axes: [CX(0), CX(1), CX(2), CX(fX ? 5 : 3)]
          }
        })(RX) : RX
      }
      readSnapshot(XX) {
        if (this.nativeReader) try {
          return this.nativeReader(XX)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (XX => {
          const RX = XX;
          return {
            index: RX.index,
            id: RX.id,
            connected: RX.connected,
            mapping: RX.mapping,
            buttons: Array.from(RX.buttons, (XX => ({
              pressed: XX.pressed,
              value: XX.value
            }))),
            axes: Array.from(RX.axes),
            vendorName: LX(XX)
          }
        })(XX)
      }
      isUsable(XX) {
        return !(0, hX.f)(XX.id) && ("standard" !== XX.mapping ? (this.warnedNonStandardIds.has(XX.id) || (this.warnedNonStandardIds.add(XX.id), console.warn(`Controller "${XX.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(XX.index))
      }
      setActive(XX) {
        this.activeInfo = XX ? {
          index: XX.index,
          id: XX.id,
          family: (0, aX.c)(XX.id, XX.vendorName)
        } : null;
        for (const RX of this.connectionListeners) RX(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (XX) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", XX)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Id))
      }
    }((() => dX ? dX.call(navigator) : []), !0);
    TX.listenForConnections()
  },
  9907: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => AX,
      j: () => oX,
      n: () => aX
    });
    var fX = CX(9916);
    const aX = XX => {
        const RX = [];
        XX.holdingGun && RX.push({
          kind: "reload"
        }), XX.touchscreenActionButton && RX.push({
          kind: "touchButton",
          label: XX.touchscreenActionButton
        });
        for (const nX of null !== (CX = null === (aX = XX.customButtons) || void 0 === aX ? void 0 : aX.filter(fX.e)) && void 0 !== CX ? CX : []) {
          var CX, aX;
          RX.push({
            kind: "customButton",
            id: nX.id,
            icon: nX.icon,
            description: nX.description
          })
        }
        return RX
      },
      nX = XX => XX.length >= 2,
      AX = XX => "specialAction" !== XX.kind,
      oX = (XX, RX) => {
        if (null === XX || null === RX) return XX === RX;
        if (XX.kind !== RX.kind) return !1;
        switch (XX.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return XX.action === RX.action;
          case "customButton":
            return XX.id === RX.id && XX.icon === RX.icon;
          case "touchButton":
            return XX.label === RX.label
        }
      }
  },
  9845: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    const fX = {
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
  9902: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      h: () => PX,
      j: () => dX,
      m: () => GX
    });
    var fX = CX(58),
      aX = CX(27),
      nX = CX(1585),
      AX = CX(9907),
      oX = CX(9924);
    let iX = null;
    const LX = () => iX,
      cX = XX => {
        (0, AX.j)(iX, XX) || (iX = XX, aX.j.ed(oX.e, iX))
      },
      dX = () => {
        const [XX, RX] = (0, fX.useState)(LX);
        return (0, nX.c)(oX.e, RX), XX
      };
    let hX = !1;
    const PX = XX => {
        XX !== hX && (hX = XX, aX.j.ed(oX.h, XX))
      },
      GX = () => {
        const [XX, RX] = (0, fX.useState)(hX);
        return (0, nX.c)(oX.h, RX), XX
      }
  },
  9940: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => oX
    });
    var fX = CX(27),
      aX = CX(9924);
    let nX = !1;
    const AX = () => nX,
      oX = XX => {
        XX !== nX && (nX = XX, fX.j.ed(aX.i, nX))
      }
  },
  9932: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      g: () => iX
    });
    var fX = CX(27),
      aX = CX(9924);
    let nX = null,
      AX = 0;
    const oX = () => nX,
      iX = XX => {
        null === XX && null === nX || (nX = null === XX ? null : {
          id: ++AX,
          holdMs: XX
        }, fX.j.ed(aX.m, nX))
      }
  },
  9924: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      e: () => fX,
      h: () => aX,
      i: () => oX,
      m: () => iX,
      o: () => LX,
      r: () => AX
    });
    const fX = "controllerActionHintChanged",
      aX = "controllerActionWheelHintChanged",
      nX = "controllerOpenChat",
      AX = "controllerSneakToggledChanged",
      oX = "controllerAttackLatchedChanged",
      iX = "controllerDropStackHoldChanged",
      LX = "controllerPickBlockHintChanged"
  },
  9949: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      f: () => oX
    });
    var fX = CX(27),
      aX = CX(9924);
    let nX = !1;
    const AX = () => nX,
      oX = XX => {
        XX !== nX && (nX = XX, fX.j.ed(aX.o, nX))
      }
  },
  10021: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      g: () => oX
    });
    var fX = CX(27),
      aX = CX(9924);
    let nX = !1;
    const AX = () => nX,
      oX = XX => {
        XX !== nX && (nX = XX, fX.j.ed(aX.r, nX))
      }
  },
  9882: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX
    });
    class fX {
      constructor() {
        this.downAtMs = null
      }
      update(XX, RX, CX, fX) {
        if (XX) return this.downAtMs = CX, null;
        if (null === this.downAtMs) return null;
        const aX = CX - this.downAtMs >= fX;
        return RX ? aX ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, aX ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9418: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX,
      g: () => hX,
      h: () => oX,
      i: () => TX,
      l: () => QX
    });
    var fX = CX(34),
      aX = CX(9385),
      nX = CX(9352);
    const AX = (() => {
        try {
          return CX(9427)
        } catch {
          return null
        }
      })(),
      oX = [...nX.W, "LeftStick", "RightStick"],
      iX = new Map,
      LX = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      cX = (new Set(Object.values(LX)), {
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
      dX = (XX, RX) => {
        var CX, fX;
        return null !== (CX = null === (fX = cX[LX[XX]]) || void 0 === fX ? void 0 : fX[RX]) && void 0 !== CX ? CX : 1
      },
      hX = (XX, RX) => {
        const CX = `./${LX[XX]}/${RX}.svg`;
        let fX = iX.get(CX);
        return void 0 === fX && (fX = AX ? AX(CX) : "", iX.set(CX, fX)), fX
      },
      PX = new Set,
      GX = [],
      NX = XX => {
        if (!PX.has(XX)) {
          PX.add(XX);
          for (const RX of oX) {
            const CX = hX(XX, RX);
            if (CX) {
              const XX = new Image;
              XX.crossOrigin = "anonymous", XX.src = CX, GX.push(XX)
            }
          }
        }
      },
      eX = "controllerGlyphFamily";
    let bX = null;
    const QX = XX => {
        XX !== bX && (bX = XX, fX.k.setItem(eX, XX), NX(XX))
      },
      TX = () => {
        const XX = fX.k.getItem(eX);
        (0, aX.e)(XX) && XX !== bX && (bX = XX, NX(XX))
      }
  },
  10042: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => vX,
      e: () => KX
    });
    var fX = CX(58),
      aX = CX(27),
      nX = CX(1585),
      AX = CX(9368),
      oX = CX(9348),
      iX = CX(9398),
      LX = CX(9381);
    const cX = {
        x: 0,
        y: 0,
        z: 0
      },
      dX = Math.PI / 180,
      hX = XX => Math.hypot(XX.x, XX.y, XX.z),
      PX = (XX, RX) => ({
        x: XX.x * RX,
        y: XX.y * RX,
        z: XX.z * RX
      }),
      GX = (XX, RX) => ({
        x: XX.x + RX.x,
        y: XX.y + RX.y,
        z: XX.z + RX.z
      }),
      NX = (XX, RX) => ({
        x: XX.x - RX.x,
        y: XX.y - RX.y,
        z: XX.z - RX.z
      }),
      eX = XX => {
        const RX = hX(XX);
        return 0 === RX ? cX : PX(XX, 1 / RX)
      },
      bX = XX => ({
        min: {
          ...XX
        },
        max: {
          ...XX
        }
      }),
      QX = (XX, RX) => ({
        min: {
          x: Math.min(XX.min.x, RX.x),
          y: Math.min(XX.min.y, RX.y),
          z: Math.min(XX.min.z, RX.z)
        },
        max: {
          x: Math.max(XX.max.x, RX.x),
          y: Math.max(XX.max.y, RX.y),
          z: Math.max(XX.max.z, RX.z)
        }
      }),
      TX = (XX, RX) => XX.max.x - XX.min.x <= RX && XX.max.y - XX.min.y <= RX && XX.max.z - XX.min.z <= RX;
    class uX {
      constructor() {
        this.bias = cX, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = cX, this.windowSec = 0
      }
      update(XX) {
        const RX = this.gyroRange ? QX(this.gyroRange, XX.gyro) : bX(XX.gyro),
          CX = XX.accel ? this.accelRange ? QX(this.accelRange, XX.accel) : bX(XX.accel) : null;
        if (!TX(RX, 1) || CX && !TX(CX, .01)) return void this.restartWindow(XX);
        if (this.gyroRange = RX, this.accelRange = CX, this.sum = GX(this.sum, PX(XX.gyro, XX.dtSec)), this.windowSec += XX.dtSec, this.windowSec < 1) return;
        const fX = PX(this.sum, 1 / this.windowSec);
        if (hX(fX) > 5) return;
        const aX = NX(fX, this.bias);
        let nX = 0;
        !this.calibrated || this.windowSec >= 3 ? nX = 1 : hX(aX) <= 1 && (nX = Math.min(1, XX.dtSec / 1)), this.bias = GX(this.bias, PX(aX, nX)), this.calibrated = this.calibrated || nX > 0
      }
      correct(XX) {
        return NX(XX, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = cX, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = cX, this.windowSec = 0
      }
      restartWindow(XX) {
        this.gyroRange = bX(XX.gyro), this.accelRange = XX.accel ? bX(XX.accel) : null, this.sum = cX, this.windowSec = 0
      }
    }
    class jX {
      constructor() {
        this.down = null
      }
      update(XX, RX, CX) {
        const fX = eX(PX(RX, -1));
        if (!this.down) return this.down = fX, fX;
        const aX = PX(XX, dX * CX),
          nX = this.down,
          AX = {
            x: nX.x - (aX.y * nX.z - aX.z * nX.y),
            y: nX.y - (aX.z * nX.x - aX.x * nX.z),
            z: nX.z - (aX.x * nX.y - aX.y * nX.x)
          },
          oX = 0 === hX(fX) ? 0 : Math.min(1, CX / .25);
        var iX, LX;
        return this.down = eX((LX = oX, GX(iX = AX, PX(NX(fX, iX), LX)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class SX {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(XX, RX, CX) {
        const fX = Math.hypot(XX, RX),
          aX = Math.max(0, Math.min(1, (fX - 2) / 2)),
          nX = {
            yaw: XX * (1 - aX),
            pitch: RX * (1 - aX),
            dtSec: CX
          };
        for (this.entries.push(nX), this.windowSec += CX; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let AX = 0,
          oX = 0;
        for (const LX of this.entries) AX += LX.yaw * LX.dtSec, oX += LX.pitch * LX.dtSec;
        const iX = this.windowSec > 0 ? {
          yaw: AX / this.windowSec,
          pitch: oX / this.windowSec
        } : {
          yaw: nX.yaw,
          pitch: nX.pitch
        };
        return {
          yaw: XX * aX + iX.yaw,
          pitch: RX * aX + iX.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class zX {
      constructor() {
        this.calibrator = new uX, this.gravity = new jX, this.smoother = new SX
      }
      process(XX, RX, CX) {
        const fX = Math.max(0, Math.min(.05, RX));
        this.calibrator.update({
          ...XX,
          dtSec: fX
        });
        const aX = this.calibrator.correct(XX.gyro);
        let nX = aX.y;
        "player" === CX && XX.accel && (nX = ((XX, RX) => {
          const CX = XX.y * RX.y + XX.z * RX.z;
          return -Math.sign(CX) * Math.min(1.41 * Math.abs(CX), Math.hypot(XX.y, XX.z))
        })(aX, this.gravity.update(aX, XX.accel, fX)));
        const AX = this.smoother.apply(nX, aX.x, fX),
          oX = ((XX, RX) => {
            const CX = Math.hypot(XX, RX);
            if (CX >= 1) return {
              yaw: XX,
              pitch: RX
            };
            const fX = CX / 1;
            return {
              yaw: XX * fX,
              pitch: RX * fX
            }
          })(AX.yaw, AX.pitch);
        return {
          yawDeg: oX.yaw * fX,
          pitchDeg: oX.pitch * fX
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
    const WX = (XX, RX) => {
      var CX, fX, aX;
      const nX = RX * dX,
        AX = null !== (CX = XX.beta) && void 0 !== CX ? CX : 0,
        oX = null !== (fX = XX.gamma) && void 0 !== fX ? fX : 0;
      return {
        x: AX * Math.cos(nX) - oX * Math.sin(nX),
        y: AX * Math.sin(nX) + oX * Math.cos(nX),
        z: null !== (aX = XX.alpha) && void 0 !== aX ? aX : 0
      }
    };
    var ZX = CX(10045);
    class JX {
      constructor(XX, RX, CX) {
        this.hid = XX, this.sink = RX, this.onControllersChanged = CX, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = XX => {
          this.openController(XX.device).catch((XX => {
            console.warn("Could not open motion controller", XX)
          }))
        }, this.onDisconnect = XX => {
          this.opening.has(XX.device) && this.disconnectedWhileOpening.add(XX.device);
          const RX = this.controllers.get(XX.device);
          RX && (this.forget(RX), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const XX = await this.hid.getDevices();
        for (const RX of XX) await this.openController(RX).catch((XX => {
          console.warn("Could not open motion controller", XX)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const XX of [...this.controllers.values()]) this.forget(XX);
        this.onControllersChanged()
      }
      async request() {
        const XX = await this.hid.requestDevice({
          filters: ZX.n
        });
        let RX = 0;
        for (const CX of XX) await this.openController(CX).catch((XX => {
          console.warn("Could not open motion controller", XX), RX++
        }));
        return RX
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((XX => null !== (0, ZX.g)(XX.vendorId, XX.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((XX => XX.kind))
      }
      forget(XX) {
        XX.device.removeEventListener("inputreport", XX.onReport), this.controllers.get(XX.device) === XX && this.controllers.delete(XX.device)
      }
      async openController(XX) {
        const RX = (0, ZX.g)(XX.vendorId, XX.productId);
        if (!RX || !this.running || this.controllers.has(XX) || this.opening.has(XX)) return;
        this.opening.add(XX);
        let CX = !1;
        try {
          XX.opened || await XX.open()
        } finally {
          this.opening.delete(XX), CX = this.disconnectedWhileOpening.delete(XX)
        }
        if (CX) return void XX.close().catch((XX => {
          console.debug("Could not close an unplugged motion controller", XX)
        }));
        if (!this.running) return;
        const fX = {
          device: XX,
          kind: RX,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: XX => {
            this.onReport(fX, XX)
          }
        };
        this.controllers.set(XX, fX), XX.addEventListener("inputreport", fX.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(fX)
        } catch (aX) {
          console.warn(`Could not turn on motion for ${RX}`, aX), this.controllers.get(XX) === fX && (this.forget(fX), this.onControllersChanged())
        }
      }
      async enableMotion(XX) {
        let {
          device: RX,
          kind: CX
        } = XX;
        if ((0, ZX.k)(CX))
          for (const fX of ZX.B[CX]) await RX.receiveFeatureReport(fX).catch((XX => {
            console.debug(`Motion controller feature report ${fX} unavailable`, XX)
          }));
        else
          for (let fX = 0; fX < 2; fX++)
            for (const {
                subcommand: XX,
                args: CX
              }
              of ZX.C) await RX.sendReport(ZX.F, (0, ZX.d)(this.switchPacketCounter++, XX, CX)), await new Promise((XX => {
              setTimeout(XX, 60)
            }))
      }
      onReport(XX, RX) {
        const CX = (0, ZX.x)(XX.kind, RX.reportId, RX.data, XX.device.productId);
        if (!CX) return;
        const fX = null === XX.lastEventMs ? 0 : (RX.timeStamp - XX.lastEventMs) / 1e3;
        XX.lastEventMs = RX.timeStamp;
        let aX = CX.dtSec;
        if (null !== aX && fX > 0 && (aX = Math.max(.001, Math.min(.017, fX / CX.readings.length))), null === aX && null !== CX.sensorClock && (0, ZX.k)(XX.kind)) {
          const RX = (0, ZX.y)(XX.kind, XX.lastClock, CX.sensorClock);
          XX.lastClock = CX.sensorClock, aX = 0 === RX ? null : RX
        }
        if (XX.lastReadingMs = RX.timeStamp, this.isPreferred(XX, RX.timeStamp))
          for (const AX of CX.readings) {
            var nX;
            this.sink(AX, null !== (nX = aX) && void 0 !== nX ? nX : fX, `hid${XX.openedOrder}`)
          }
      }
      isPreferred(XX, RX) {
        const CX = XX => 1e6 * ZX.t[XX.kind] + XX.openedOrder;
        for (const fX of this.controllers.values())
          if (fX !== XX && RX - fX.lastReadingMs < 500 && CX(fX) < CX(XX)) return !1;
        return !0
      }
    }
    var pX = CX(104);
    const BX = () => DeviceMotionEvent,
      VX = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, pX.isMobile)(),
      MX = () => {
        var XX;
        const RX = null === (XX = window.screen.orientation) || void 0 === XX ? void 0 : XX.angle;
        return "number" === typeof RX ? RX : "number" === typeof window.orientation ? window.orientation : 0
      };
    class UX {
      constructor(XX, RX) {
        this.sink = XX, this.onStateChanged = RX, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((XX => {
            console.warn("Could not enable the motion sensor", XX)
          }))
        }, this.onMotion = XX => {
          const RX = XX.rotationRate;
          if (!RX || null === RX.alpha && null === RX.beta && null === RX.gamma) return;
          const CX = null === this.lastEventMs ? 0 : (XX.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = XX.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: WX(RX, MX()),
            accel: null
          }, CX, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof BX().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const XX = BX().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof XX) return void this.listen();
        let RX;
        this.disarmGestureRequest();
        try {
          RX = await XX.call(DeviceMotionEvent)
        } catch (CX) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), CX
        }
        this.wanted && ("granted" === RX ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(XX) {
        this.state !== XX && (this.state = XX, this.onStateChanged())
      }
    }
    const FX = "controllerGyroStatusChanged",
      xX = {
        pU: 0,
        kU: 0
      },
      yX = XX => {
        var RX, CX;
        return "undefined" === typeof document || (null === (RX = null === (CX = document.featurePolicy) || void 0 === CX ? void 0 : CX.allowsFeature(XX)) || void 0 === RX || RX)
      };
    class kX {
      constructor() {
        this.processor = new zX, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = XX => {
          const RX = XX.gyroAiming && oX.g.hasConnectedPad();
          var CX, fX;
          RX !== this.phoneRunning && (this.phoneRunning = RX, RX ? null === (CX = this.phone) || void 0 === CX || CX.start() : null === (fX = this.phone) || void 0 === fX || fX.stop());
          if (XX.gyroAiming !== this.running) {
            var aX, nX;
            if (this.running = XX.gyroAiming, this.running) null === (aX = this.hid) || void 0 === aX || aX.start().catch((XX => {
              console.warn("Could not open motion controllers", XX)
            }));
            else null === (nX = this.hid) || void 0 === nX || nX.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          aX.j.ed(FX, this.getStatus())
        };
        const XX = (() => {
            var XX;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (XX = navigator.hid) && void 0 !== XX ? XX : null
          })(),
          RX = yX("hid");
        this.hidBlocked = null !== XX && !RX, this.hid = XX && RX ? new JX(XX, ((XX, RX, CX) => {
          this.lastHidReadingMs = performance.now(), this.feed(XX, RX, "player", CX)
        }), this.publishStatus) : null;
        const CX = yX("accelerometer") && yX("gyroscope");
        this.phoneBlocked = VX() && !CX, this.phone = VX() && CX ? new UX(((XX, RX, CX) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(XX, RX, "local", CX)
        }), this.publishStatus) : null, aX.j.subscribe(LX.f, this.syncWithSettings), oX.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, LX.i)()), this.publishStatus()
        })), this.syncWithSettings((0, LX.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var XX, RX, CX, fX;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (XX = null === (RX = this.hid) || void 0 === RX ? void 0 : RX.getConnectedKinds()) && void 0 !== XX ? XX : [],
          phoneMotion: null !== (CX = null === (fX = this.phone) || void 0 === fX ? void 0 : fX.getState()) && void 0 !== CX ? CX : "off",
          padConnected: oX.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var XX;
        await (null === (XX = this.phone) || void 0 === XX ? void 0 : XX.requestPermission())
      }
      drainLookDelta() {
        const XX = performance.now();
        XX - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = XX;
        const RX = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const CX = (0, LX.i)();
        return CX.gyroAiming && (XX => {
          let {
            activation: RX,
            isHeld: CX,
            useButton: fX,
            gyroButton: aX
          } = XX;
          return "always" === RX || CX("aiming" === RX ? fX : aX)
        })({
          activation: CX.gyroActivation,
          isHeld: XX => iX.b.isButtonHeld(XX),
          useButton: (0, AX.g)("use"),
          gyroButton: CX.gyroButton
        }) ? ((XX, RX) => ({
          pU: -XX.yawDeg * RX * dX,
          kU: -XX.pitchDeg * RX * dX
        }))(RX, CX.gyroSensitivity) : xX
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(XX, RX) {
        this.feed(XX, RX, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(XX, RX, CX, fX) {
        this.source !== fX && (this.processor.reset(), this.source = fX);
        const aX = this.processor.process(XX, RX, CX);
        this.pendingYawDeg += aX.yawDeg, this.pendingPitchDeg += aX.pitchDeg
      }
    }
    let mX = null;
    const vX = () => (mX || (mX = new kX), mX),
      KX = () => {
        const [XX, RX] = (0, fX.useState)((() => vX().getStatus()));
        return (0, nX.c)(FX, RX), (0, fX.useEffect)((() => {
          RX(vX().getStatus())
        }), []), XX
      }
  },
  10045: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => zX,
      C: () => SX,
      F: () => TX,
      d: () => jX,
      g: () => iX,
      k: () => fX,
      n: () => oX,
      p: () => LX,
      t: () => cX,
      x: () => QX,
      y: () => eX
    });
    const fX = XX => "dualShock4" === XX || "dualSense" === XX,
      aX = 1356,
      nX = 1406,
      AX = [{
        vendorId: aX,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: aX,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: aX,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: aX,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: aX,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: nX,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: nX,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: nX,
        productId: 8199,
        kind: "joyConRight"
      }],
      oX = AX.map((XX => {
        let {
          vendorId: RX,
          productId: CX
        } = XX;
        return {
          vendorId: RX,
          productId: CX
        }
      })),
      iX = (XX, RX) => {
        var CX, fX;
        return null !== (CX = null === (fX = AX.find((CX => CX.vendorId === XX && CX.productId === RX))) || void 0 === fX ? void 0 : fX.kind) && void 0 !== CX ? CX : null
      },
      LX = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      cX = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      dX = 2e3 / 32767,
      hX = 1 / 8192,
      PX = 936 / 13371,
      GX = (XX, RX, CX) => ({
        x: XX.getInt16(RX, !0) * CX,
        y: XX.getInt16(RX + 2, !0) * CX,
        z: XX.getInt16(RX + 4, !0) * CX
      }),
      NX = XX => 0 === XX.x && 0 === XX.y && 0 === XX.z,
      eX = (XX, RX, CX) => null === RX ? null : "dualShock4" === XX ? 16 * (CX - RX & 65535) / 3 / 1e6 : (CX - RX >>> 0) / 3 / 1e6,
      bX = (XX, RX) => "joyConRight" === RX ? {
        x: XX.y,
        y: -XX.z,
        z: -XX.x
      } : {
        x: -XX.y,
        y: XX.z,
        z: -XX.x
      },
      QX = (XX, RX, CX, aX) => fX(XX) ? ((XX, RX, CX, fX) => {
        const aX = ((XX, RX, CX) => "dualShock4" === XX ? 1 === RX && CX >= 63 ? 0 : 17 === RX && CX >= 65 ? 2 : null : 1 === RX && CX >= 62 ? 0 : 49 === RX && CX >= 63 ? 1 : null)(XX, RX, CX.byteLength);
        if (null === aX) return null;
        if (2976 === fX && 1 === RX && 0 !== (4 & CX.getUint8(30))) return null;
        const nX = aX + ("dualShock4" === XX ? 12 : 15),
          AX = GX(CX, nX, dX),
          oX = GX(CX, nX + 6, hX);
        return NX(AX) && NX(oX) ? null : {
          readings: [{
            gyro: AX,
            accel: oX
          }],
          dtSec: null,
          sensorClock: "dualShock4" === XX ? CX.getUint16(aX + 9, !0) : CX.getUint32(aX + 27, !0)
        }
      })(XX, RX, CX, aX) : ((XX, RX, CX) => {
        if (48 !== RX && 49 !== RX || CX.byteLength < 48) return null;
        const fX = [];
        for (let aX = 0; aX < 3; aX++) {
          const RX = GX(CX, 12 + 12 * aX, 244e-6),
            nX = GX(CX, 18 + 12 * aX, PX);
          if (NX(nX) && NX(RX)) return null;
          fX.push({
            gyro: bX(nX, XX),
            accel: bX(RX, XX)
          })
        }
        return {
          readings: fX,
          dtSec: .005,
          sensorClock: null
        }
      })(XX, RX, CX),
      TX = 1,
      uX = [0, 1, 64, 64, 0, 1, 64, 64],
      jX = (XX, RX, CX) => new Uint8Array([15 & XX, ...uX, RX, ...CX]),
      SX = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      zX = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9404: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => kX,
      g: () => DX,
      i: () => SX,
      l: () => PX.m,
      m: () => KX,
      p: () => vX,
      s: () => zX,
      u: () => qX,
      v: () => PX.w,
      x: () => PX.D,
      z: () => IX,
      C: () => PX.J,
      E: () => UX
    });
    var fX = CX(58),
      aX = CX(23),
      nX = CX(27),
      AX = CX(1585),
      oX = CX(1385),
      iX = CX(9381),
      LX = CX(9409),
      cX = CX(9360),
      dX = CX(9348),
      hX = CX(9418),
      PX = CX(1539),
      GX = CX(9352),
      NX = CX(9833),
      eX = CX(5032),
      bX = CX(123);
    class QX {
      constructor(XX) {
        this.deps = XX, this.pads = new Map
      }
      observe(XX, RX, CX) {
        if (!this.deps.touchOnly) return;
        const fX = this.pads.get(RX.id);
        "proven" !== fX && CX ? (this.pads.set(RX.id, "proven"), void 0 !== fX && this.deps.onReleased(RX, XX, XX.timestampMs - fX)) : void 0 === fX && (this.pads.set(RX.id, XX.timestampMs), this.deps.onHeld(RX, XX)), this.deps.setMayHide("proven" === this.pads.get(RX.id))
      }
    }
    const TX = XX => XX.values.flatMap(((XX, RX) => XX >= GX.R ? [String(RX)] : [])).join(",") || "none",
      uX = (XX, RX, fX, aX, nX) => {
        const AX = (0, PX.h)(),
          oX = document.visibilityState,
          iX = document.hasFocus(),
          LX = "ii" === XX ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => CX(4035))), Promise.resolve().then((() => CX(1406))), Promise.resolve().then((() => CX(148)))]).then((CX => {
          let [{
            logControllerHudHoldToGtag: cX
          }, {
            logClientLineFromEveryPage: dX
          }, {
            siteUsed: hX
          }] = CX;
          cX(XX, RX.family, null === nX ? void 0 : Math.round(nX / 1e3)), dX(LX, jX(RX, fX, aX, nX, AX, oX, iX, hX))
        }), (() => {}))
      },
      jX = (XX, RX, CX, fX, aX, nX, AX, oX) => {
        var iX;
        const LX = {
          pad_id: XX.id.slice(0, 120),
          pad_family: XX.family,
          pad_mapping: null !== (iX = null === CX || void 0 === CX ? void 0 : CX.mapping) && void 0 !== iX ? iX : "unread",
          pad_axes: CX ? String(CX.axes.length) : "unread",
          pad_buttons: CX ? String(CX.buttons.length) : "unread",
          pressed: TX(RX),
          ms_since_touch: null === aX ? "none" : String(Math.round(RX.timestampMs - aX)),
          visibility: nX,
          focused: String(AX),
          site: oX
        };
        return null !== fX && (LX.held_ms = String(Math.round(fX))), LX
      };
    const SX = XX => !XX.repeat && !(0, NX.b)(XX.key),
      zX = "PadHidesCursor";
    let WX = !1;
    const ZX = XX => {
        XX !== WX && (WX = XX, document.documentElement.classList.toggle(zX, XX))
      },
      JX = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(XX) {
          let RX = !1,
            CX = !1;
          XX.values.forEach(((XX, fX) => {
            const aX = XX >= (this.buttonsDown[fX] ? GX.S : GX.R);
            aX && !this.buttonsDown[fX] && (RX = !0, CX = !0), this.buttonsDown[fX] = aX
          }));
          return [XX.leftStick, XX.rightStick].forEach(((XX, fX) => {
            const aX = this.stickAnchors[fX];
            Math.hypot(XX.x, XX.y) < (aX ? GX.S : .3) ? this.stickAnchors[fX] = null : (!aX || Math.hypot(XX.x - aX.x, XX.y - aX.y) >= .3) && (this.stickAnchors[fX] = {
              x: XX.x,
              y: XX.y
            }, RX = !0, CX ||= !aX)
          })), RX && (this.lastActivityMs = XX.timestampMs), this.onlyMovedOn = RX && !CX, RX
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(XX) {
          return !(XX - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((XX => XX)) || this.stickAnchors.some((XX => null !== XX)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((XX => null !== XX))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      pX = (BX = () => dX.g.getActiveGamepad(), new QX({
        touchOnly: "touchOnly" === (0, bX.c)(),
        setMayHide: PX.A,
        onHeld: (XX, RX) => {
          uX("ii", XX, RX, BX(), null)
        },
        onReleased: (XX, RX, CX) => {
          uX("released", XX, RX, BX(), CX)
        }
      }));
    var BX;
    let VX = null,
      MX = !1;
    const UX = () => MX;
    let FX = null,
      xX = !1,
      yX = null;
    const kX = () => yX;
    let mX = !1;
    const vX = (XX, RX) => {
        if (!JX.observe(XX)) return !1;
        if (pX.observe(XX, RX, JX.isStickOffRest()), mX && JX.wasOnlyMoveOn() && !(0, PX.m)()) return !1;
        mX = !1, MX = !1;
        const CX = !(0, PX.m)();
        return CX && (VX = XX, yX = !WX && xX && FX ? {
          ...FX
        } : null), xX = !1, (0, PX.w)("gamepad"), ZX(!0), (0, hX.l)((0, iX.l)()), CX
      },
      KX = XX => !(0, PX.m)() || XX === VX,
      qX = () => {
        JX.reset()
      },
      lX = () => {
        const XX = aX.d.get("activeInputDevice"),
          RX = "gamepad" === XX ? dX.g.getActivePad() : null;
        return {
          device: XX,
          inGame: (0, oX.r)(),
          padMovesMouse: null !== RX && (0, cX.g)(RX.id)
        }
      },
      YX = XX => {
        document.pointerLockElement ? FX = null : (FX ??= {
          x: 0,
          y: 0
        }, FX.x = XX.clientX, FX.y = XX.clientY)
      },
      DX = () => {
        const XX = new eX.b,
          RX = RX => {
            XX.reset(), mX = !1, (0, PX.w)(RX)
          },
          CX = XX => {
            if (XX.isTrusted) {
              if (XX instanceof KeyboardEvent) {
                if ((0, PX.s)(XX), !SX(XX)) return;
                MX = !0
              }
              if (XX instanceof PointerEvent && "touch" === XX.pointerType) return FX = null, void RX("touch");
              XX instanceof PointerEvent && (YX(XX), xX = !0), ("pointerdown" !== XX.type || (XX => {
                let {
                  device: RX,
                  inGame: CX,
                  padMovesMouse: fX
                } = XX;
                return !("gamepad" === RX && fX && CX)
              })(lX())) && RX("keyboardMouse")
            }
          },
          fX = XX => {
            XX.isTrusted && (FX = null, RX("touch"))
          },
          AX = XX => {
            XX.isTrusted && "touch" !== XX.pointerType && !XX.relatedTarget && (FX = null)
          },
          oX = CX => {
            if (!CX.isTrusted || "touch" === CX.pointerType) return;
            YX(CX);
            const fX = CX.movementX || 0,
              nX = CX.movementY || 0;
            if (0 === fX && 0 === nX) return;
            if (xX = !0, ZX(!1), "keyboardMouse" === aX.d.get("activeInputDevice")) return;
            const AX = JX.isHolding(CX.timeStamp),
              oX = lX(),
              iX = (XX => {
                let {
                  device: RX,
                  inGame: CX,
                  padMovesMouse: fX,
                  padHolding: aX
                } = XX;
                return ("gamepad" !== RX || !fX) && "keyboardMouse" !== RX && (CX || !aX)
              })({
                ...oX,
                inGame: oX.inGame && (0, LX.g)(),
                padHolding: AX
              });
            iX && XX.add(fX, nX, CX.timeStamp) && (RX("keyboardMouse"), mX = JX.isStickOffRest())
          },
          iX = XX => {
            ZX("gamepad" === XX)
          },
          cX = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", CX, cX), window.addEventListener("pointerdown", CX, cX), window.addEventListener("wheel", CX, cX), window.addEventListener("touchstart", fX, cX), window.addEventListener("pointermove", oX, cX), window.addEventListener("pointerout", AX, cX);
        const dX = nX.j.subscribe("appManagerUpdated|activeInputDevice", iX);
        return iX(aX.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", CX, cX), window.removeEventListener("pointerdown", CX, cX), window.removeEventListener("wheel", CX, cX), window.removeEventListener("touchstart", fX, cX), window.removeEventListener("pointermove", oX, cX), window.removeEventListener("pointerout", AX, cX), FX = null, nX.j.unsubscribe(dX), ZX(!1)
        }
      },
      IX = () => {
        const [XX, RX] = (0, fX.useState)(iX.l);
        return (0, AX.c)(iX.d, (() => {
          RX((0, iX.l)())
        })), (0, AX.c)(dX.e, (() => {
          RX((0, iX.l)())
        })), XX
      }
  },
  9385: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      e: () => aX
    });
    const fX = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      aX = XX => fX.includes(XX)
  },
  9864: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      h: () => nX,
      i: () => iX,
      l: () => oX
    });
    var fX = CX(1585),
      aX = CX(1549);
    const nX = "controllerInventoryCursorChanged",
      AX = {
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
      oX = () => {
        var XX, RX;
        return (0, fX.d)(nX, null !== (XX = null === (RX = (0, aX.h)()) || void 0 === RX ? void 0 : RX.getInventoryCursorState()) && void 0 !== XX ? XX : AX)
      },
      iX = () => {
        var XX, RX;
        return null !== (XX = null === (RX = (0, aX.h)()) || void 0 === RX ? void 0 : RX.isPadSteppingSlots()) && void 0 !== XX && XX
      }
  },
  9859: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX,
      f: () => oX,
      i: () => iX,
      j: () => AX,
      k: () => nX,
      n: () => cX,
      p: () => dX
    });
    let fX = null;
    const aX = new Set,
      nX = XX => (fX = XX, () => {
        if (fX === XX) {
          fX = null;
          for (const XX of aX) XX()
        }
      }),
      AX = XX => (aX.add(XX), () => {
        aX.delete(XX)
      }),
      oX = () => fX,
      iX = () => null !== fX;
    let LX = null;
    const cX = XX => {
        LX = XX
      },
      dX = () => {
        const XX = LX;
        return LX = null, XX
      },
      hX = (XX, RX) => {
        var CX, fX;
        return null !== (CX = null !== (fX = XX.find((XX => XX.element === RX))) && void 0 !== fX ? fX : XX.find((XX => XX.element.contains(RX)))) && void 0 !== CX ? CX : null
      }
  },
  9871: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      f: () => AX
    });
    var fX = CX(58);
    const aX = new WeakMap,
      nX = XX => {
        var RX, CX;
        return null !== (RX = null === (CX = aX.get(XX)) || void 0 === CX ? void 0 : CX.current) && void 0 !== RX ? RX : null
      },
      AX = (XX, RX) => {
        const CX = (0, fX.useRef)(RX);
        CX.current = RX;
        const nX = (0, fX.useRef)(null);
        (0, fX.useEffect)((() => {
          const RX = XX.current,
            fX = nX.current;
          RX !== fX && (fX && aX.get(fX) === CX && aX.delete(fX), nX.current = RX, RX && aX.set(RX, CX))
        })), (0, fX.useEffect)((() => () => {
          const XX = nX.current;
          XX && aX.get(XX) === CX && aX.delete(XX), nX.current = null
        }), [])
      }
  },
  10016: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      e: () => LX,
      h: () => dX,
      j: () => cX,
      k: () => iX,
      l: () => PX
    });
    var fX = CX(27),
      aX = CX(2234),
      nX = CX(1549),
      AX = CX(1539);
    const oX = XX => {
        var RX, CX;
        return (0, AX.m)() && null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getGlyphForNoaAction(XX)) && void 0 !== RX ? RX : null
      },
      iX = "controllerGlyph:",
      LX = XX => {
        var RX, CX;
        return null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getPadGlyphIconName(XX)) && void 0 !== RX ? RX : `${iX}xbox/${XX}`
      },
      cX = XX => XX.startsWith(iX),
      dX = XX => {
        var RX, CX;
        return cX(XX) && null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getPadGlyphIconUrl(XX)) && void 0 !== RX ? RX : null
      },
      hX = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", AX.e, aX.d, aX.b],
      PX = XX => {
        const RX = hX.map((RX => fX.j.subscribe(RX, XX)));
        return () => {
          for (const XX of RX) fX.j.unsubscribe(XX)
        }
      }
  },
  9409: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      g: () => cX,
      i: () => iX,
      k: () => oX
    });
    var fX = CX(23),
      aX = CX(1803),
      nX = CX(1931);
    const AX = new Map,
      oX = (XX, RX) => (AX.has(XX) && console.warn(`Gameplay blocker "${XX}" registered twice; the newer one replaces it.`), AX.set(XX, RX), () => {
        AX.get(XX) === RX && AX.delete(XX)
      }),
      iX = () => (0, nX.b)(document.activeElement),
      LX = function() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [RX, CX] of AX)
          if (!XX.includes(RX) && CX()) return RX;
        return null
      },
      cX = function() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === fX.d.get("gameState") && (!(0, aX.p)() && (!iX() && null === LX(XX)))
      }
  },
  9352: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => TX,
      C: () => VX,
      G: () => uX,
      K: () => bX,
      N: () => eX,
      O: () => LX,
      R: () => hX,
      S: () => PX,
      V: () => aX,
      W: () => fX,
      X: () => SX,
      _: () => pX,
      b: () => UX,
      bb: () => MX,
      cb: () => jX,
      f: () => BX,
      g: () => cX,
      j: () => iX,
      k: () => oX,
      n: () => WX,
      p: () => QX,
      s: () => zX,
      v: () => nX,
      y: () => dX
    });
    const fX = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      aX = fX.length,
      nX = function() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(aX).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: XX
        }
      },
      AX = Object.fromEntries(fX.map(((XX, RX) => [XX, RX]))),
      oX = XX => AX[XX],
      iX = function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const fX = Math.hypot(XX.x, XX.y);
        if (fX <= RX) return {
          x: 0,
          y: 0
        };
        const aX = Math.min(1, (fX - RX) / Math.max(1e-4, CX - RX));
        return {
          x: XX.x / fX * aX,
          y: XX.y / fX * aX
        }
      },
      LX = ["exponential", "linear", "boost"],
      cX = (XX, RX) => {
        const CX = Math.hypot(XX.x, XX.y);
        if (0 === CX) return {
          x: 0,
          y: 0
        };
        const fX = ((XX, RX) => {
          const CX = Math.max(0, Math.min(1, XX));
          return "linear" === RX ? CX : CX * CX
        })(CX, RX);
        return {
          x: XX.x / CX * fX,
          y: XX.y / CX * fX
        }
      },
      dX = .5,
      hX = .3,
      PX = .2,
      GX = oX("LT"),
      NX = oX("RT"),
      eX = XX => XX === GX || XX === NX,
      bX = (XX, RX) => {
        const CX = oX(RX);
        return eX(CX) ? XX[CX] > .35 : XX[CX] >= dX
      },
      QX = (XX, RX) => XX.map(((XX, CX) => eX(CX) ? RX[CX] ? XX > .35 : XX >= .55 : XX >= dX)),
      TX = ["Up", "Down", "Left", "Right"],
      uX = XX => TX.includes(XX),
      jX = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(XX.x, XX.y) < RX ? null : Math.abs(XX.x) > Math.abs(XX.y) ? XX.x > 0 ? "Right" : "Left" : XX.y > 0 ? "Down" : "Up"
      },
      SX = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      zX = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      WX = ["default", "slow", "off"],
      ZX = 800,
      JX = 250,
      pX = (XX, RX) => "off" === RX ? null : "slow" === RX ? {
        initialDelayMs: Math.max(XX.initialDelayMs, ZX),
        intervalMs: Math.max(XX.intervalMs, JX)
      } : XX;
    class BX {
      constructor(XX) {
        this.readTiming = XX, this.ii = !1, this.timing = null, this.nextFireMs = 0
      }
      update(XX, RX) {
        return XX ? this.ii ? !!(this.timing && RX >= this.nextFireMs) && (this.nextFireMs = RX + this.timing.intervalMs, !0) : (this.ii = !0, this.timing = this.readTiming(), this.nextFireMs = RX + (null !== (CX = null === (fX = this.timing) || void 0 === fX ? void 0 : fX.initialDelayMs) && void 0 !== CX ? CX : 0), !0) : (this.ii = !1, !1);
        var CX, fX
      }
      reset() {
        this.ii = !1
      }
    }
    const VX = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      MX = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class UX {
      constructor(XX) {
        this.timer = XX, this.direction = null
      }
      update(XX, RX) {
        return XX !== this.direction && (this.timer.reset(), this.direction = XX), this.timer.update(null !== XX, RX) ? XX : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  9874: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      f: () => nX
    });
    let fX = -1 / 0;
    const aX = () => {
        fX = performance.now()
      },
      nX = XX => performance.now() - fX < XX
  },
  9841: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      g: () => nX
    });
    var fX = CX(9381),
      aX = CX(9352);
    const nX = XX => (0, aX._)(XX, (0, fX.i)().buttonRepeat),
      AX = XX => new aX.f((() => nX(XX)))
  },
  9394: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX,
      e: () => nX,
      g: () => oX
    });
    var fX = CX(27),
      aX = CX(9381);
    const nX = (XX, RX) => "OpenShop" === XX ? "shop" === RX : "OpenLobbyLeaderboard" !== XX || "leaderboard" === RX;
    let AX = !1;
    const oX = XX => {
        XX !== AX && (AX = XX, fX.j.ed(aX.d, (0, aX.i)()))
      },
      iX = () => ((XX, RX) => "shop" === XX && RX ? "shop" : "leaderboard")((0, aX.i)().leaderboardButton, AX)
  },
  9387: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => oX,
      C: () => jX,
      G: () => hX,
      J: () => PX,
      N: () => dX,
      O: () => uX,
      P: () => LX,
      S: () => bX,
      T: () => JX,
      U: () => TX,
      X: () => NX,
      _: () => eX,
      ab: () => GX,
      cb: () => QX,
      d: () => xX,
      e: () => kX,
      f: () => pX,
      fb: () => MX,
      g: () => AX,
      hb: () => nX,
      k: () => ZX,
      kb: () => SX,
      o: () => zX,
      ob: () => yX,
      q: () => UX,
      rb: () => WX,
      u: () => FX,
      x: () => cX,
      y: () => iX
    });
    var fX = CX(9376),
      aX = CX(9352);
    const nX = {
        min: 25,
        max: 500,
        step: 5
      },
      AX = {
        min: 25,
        max: 100,
        step: 5
      },
      oX = {
        min: 0,
        max: .4,
        step: .01
      },
      iX = {
        min: 25,
        max: 300,
        step: 5
      },
      LX = {
        min: .5,
        max: 6,
        step: .1
      },
      cX = (XX, RX) => {
        if (!Number.isFinite(XX)) return RX.min;
        const CX = RX.min + Math.round((XX - RX.min) / RX.step) * RX.step,
          fX = Math.min(RX.max, Math.max(RX.min, CX));
        return Math.round(1e3 * fX) / 1e3
      },
      dX = XX => `${Math.round(XX)}%`,
      hX = XX => dX(100 * XX),
      PX = XX => `${XX.toFixed(1)}\xd7`,
      GX = [{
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
      NX = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      eX = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      bX = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      QX = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      TX = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      uX = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      jX = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      SX = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      zX = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      WX = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ZX = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      JX = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      pX = {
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
      BX = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      VX = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      MX = fX.d.map((XX => {
        let {
          group: RX,
          actions: CX
        } = XX;
        const fX = CX.map((XX => ({
          kind: "action",
          action: XX
        })));
        return {
          titleKey: BX[RX],
          rows: "gameplay" === RX ? [...VX, ...fX] : fX
        }
      })),
      UX = aX.W.filter((XX => "Home" !== XX)),
      FX = 1e4;
    class xX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = XX, this.openButton = RX, this.accepts = CX, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(XX, RX) {
        var CX;
        this.updateIgnored(XX, RX);
        const fX = RX - (null !== (CX = this.startMs) && void 0 !== CX ? CX : RX) >= 250;
        for (const aX of UX)
          if (aX !== this.cancelButton && fX && !this.ignoredUntilMs.has(aX) && XX.wasPressed(aX) && this.accepts(aX)) return {
            kind: "bind",
            button: aX
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (XX.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = RX
        }
        return null === this.cancelDownAtMs ? null : XX.isHeld(this.cancelButton) && RX - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : XX.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(XX) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (XX - this.cancelDownAtMs) / 700)
      }
      updateIgnored(XX, RX) {
        if (null === this.startMs) {
          this.startMs = RX;
          for (const RX of UX) XX.isDown(RX) && this.ignoredUntilMs.set(RX, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, RX + 250)
        }
        for (const [CX, fX] of this.ignoredUntilMs) {
          const aX = XX.isDown(CX);
          fX === 1 / 0 ? aX || CX !== this.openButton ? aX || this.ignoredUntilMs.delete(CX) : this.ignoredUntilMs.set(CX, RX + 250) : RX >= fX ? this.ignoredUntilMs.delete(CX) : aX && this.ignoredUntilMs.set(CX, 1 / 0)
        }
      }
    }
    const yX = 6e3;
    class kX {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(XX, RX) {
        let {
          pressed: CX,
          ii: fX
        } = XX;
        if (CX) {
          const XX = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== XX && RX - XX < 1500 ? [...this.pressesAtMs, RX] : [RX], this.pressesAtMs.length >= 3) return 1
        }
        return fX ? (this.downAtMs ??= RX, Math.min(1, (RX - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  5903: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      e: () => AX
    });
    var fX = CX(58);
    const aX = new WeakMap,
      nX = XX => {
        var RX;
        const CX = XX.closest("[data-pad-slider]");
        return CX && null !== (RX = aX.get(CX)) && void 0 !== RX ? RX : null
      },
      AX = (XX, RX) => {
        const CX = (0, fX.useRef)(RX);
        CX.current = RX, (0, fX.useEffect)((() => {
          if (XX.current) return ((XX, RX) => (aX.set(XX, RX), () => {
            aX.get(XX) === RX && aX.delete(XX)
          }))(XX.current, {
            adjust: XX => {
              CX.current.adjust(XX)
            },
            setFraction: XX => {
              CX.current.setFraction(XX)
            },
            endDrag: () => {
              CX.current.endDrag()
            }
          })
        }), [XX])
      }
  },
  10006: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      f: () => AX,
      h: () => nX,
      k: () => fX,
      n: () => oX,
      p: () => LX,
      t: () => cX
    });
    const fX = "controllerActionWheelOpen",
      aX = "controllerActionWheelAim",
      nX = "controllerActionWheelCommit",
      AX = "controllerActionWheelClose",
      oX = "controllerActionWheelPick";
    let iX = !1;
    const LX = () => iX,
      cX = XX => {
        iX = XX
      }
  },
  10002: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      g: () => aX
    });
    let fX = 0;
    const aX = () => {
        fX++
      },
      nX = () => fX
  },
  9889: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      e: () => aX,
      g: () => AX,
      j: () => nX,
      k: () => fX,
      l: () => LX
    });
    const fX = "controllerQuickChatWheelOpen",
      aX = "controllerQuickChatWheelAim",
      nX = "controllerQuickChatWheelCommit",
      AX = "controllerQuickChatWheelClose";
    let oX = !1;
    const iX = () => oX,
      LX = XX => {
        oX = XX
      }
  },
  9895: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      g: () => aX
    });
    var fX = CX(27);
    const aX = "localBlockBroken";

    function nX() {
      return {
        onPlayerChangeBlock(XX, RX, CX, nX, AX, oX) {
          "Air" === oX && fX.j.ed(aX)
        }
      }
    }
  },
  9893: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(1340);

    function aX(XX, RX) {
      var CX, aX;
      try {
        const CX = (0, fX.e)();
        if ("function" === typeof CX) {
          const fX = new CX(XX, RX);
          if (fX.type === XX) return fX
        }
      } catch {}
      const nX = document.createEvent("Event");
      return nX.initEvent(XX, null !== (CX = null === RX || void 0 === RX ? void 0 : RX.bubbles) && void 0 !== CX && CX, null !== (aX = null === RX || void 0 === RX ? void 0 : RX.cancelable) && void 0 !== aX && aX), nX
    }
  },
  9951: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(9957),
      aX = CX(685),
      nX = CX(148);

    function AX(XX) {
      var RX, CX;
      if ((0, aX.E)(XX)) return !0;
      const AX = null !== (RX = null === (CX = nX.siteUsedData[nX.siteUsed]) || void 0 === CX ? void 0 : CX.adConfig.showRewardedAds) && void 0 !== RX && RX;
      for (const aX in XX) {
        const RX = XX[aX];
        if (null !== RX && void 0 !== RX && RX.items)
          for (const XX in RX.items)
            if ((0, fX.k)(RX.items[XX], AX)) return !1
      }
      return !0
    }
  },
  10012: () => {},
  9427: (XX, RX, CX) => {
    var fX = {
      "./nintendo/A.svg": 9429,
      "./nintendo/B.svg": 9435,
      "./nintendo/Down.svg": 9442,
      "./nintendo/Home.svg": 9445,
      "./nintendo/LB.svg": 9453,
      "./nintendo/LS.svg": 9457,
      "./nintendo/LT.svg": 9463,
      "./nintendo/Left.svg": 9469,
      "./nintendo/LeftStick.svg": 9472,
      "./nintendo/Menu.svg": 9477,
      "./nintendo/RB.svg": 9483,
      "./nintendo/RS.svg": 9489,
      "./nintendo/RT.svg": 9495,
      "./nintendo/Right.svg": 9500,
      "./nintendo/RightStick.svg": 9504,
      "./nintendo/Up.svg": 9509,
      "./nintendo/View.svg": 9516,
      "./nintendo/X.svg": 9523,
      "./nintendo/Y.svg": 9526,
      "./playstation/A.svg": 9529,
      "./playstation/B.svg": 9532,
      "./playstation/Down.svg": 9535,
      "./playstation/Home.svg": 9542,
      "./playstation/LB.svg": 9547,
      "./playstation/LS.svg": 9553,
      "./playstation/LT.svg": 9560,
      "./playstation/Left.svg": 9567,
      "./playstation/LeftStick.svg": 9571,
      "./playstation/Menu.svg": 9580,
      "./playstation/RB.svg": 9585,
      "./playstation/RS.svg": 9587,
      "./playstation/RT.svg": 9596,
      "./playstation/Right.svg": 9604,
      "./playstation/RightStick.svg": 9606,
      "./playstation/Up.svg": 9611,
      "./playstation/View.svg": 9620,
      "./playstation/X.svg": 9624,
      "./playstation/Y.svg": 9626,
      "./steamdeck/A.svg": 9632,
      "./steamdeck/B.svg": 9641,
      "./steamdeck/Down.svg": 9649,
      "./steamdeck/Home.svg": 9655,
      "./steamdeck/LB.svg": 9659,
      "./steamdeck/LS.svg": 9667,
      "./steamdeck/LT.svg": 9675,
      "./steamdeck/Left.svg": 9682,
      "./steamdeck/LeftStick.svg": 9690,
      "./steamdeck/Menu.svg": 9697,
      "./steamdeck/RB.svg": 9700,
      "./steamdeck/RS.svg": 9709,
      "./steamdeck/RT.svg": 9713,
      "./steamdeck/Right.svg": 9721,
      "./steamdeck/RightStick.svg": 9724,
      "./steamdeck/Up.svg": 9727,
      "./steamdeck/View.svg": 9732,
      "./steamdeck/X.svg": 9738,
      "./steamdeck/Y.svg": 9745,
      "./xbox/A.svg": 9754,
      "./xbox/B.svg": 9757,
      "./xbox/Down.svg": 9766,
      "./xbox/Home.svg": 9770,
      "./xbox/LB.svg": 9773,
      "./xbox/LS.svg": 9776,
      "./xbox/LT.svg": 9780,
      "./xbox/Left.svg": 9782,
      "./xbox/LeftStick.svg": 9789,
      "./xbox/Menu.svg": 9791,
      "./xbox/RB.svg": 9794,
      "./xbox/RS.svg": 9798,
      "./xbox/RT.svg": 9804,
      "./xbox/Right.svg": 9811,
      "./xbox/RightStick.svg": 9814,
      "./xbox/Up.svg": 9818,
      "./xbox/View.svg": 9825,
      "./xbox/X.svg": 9827,
      "./xbox/Y.svg": 9831
    };

    function aX(XX) {
      var RX = nX(XX);
      return CX(RX)
    }

    function nX(XX) {
      if (!CX.o(fX, XX)) {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }
      return fX[XX]
    }
    aX.keys = function() {
      return Object.keys(fX)
    }, aX.resolve = nX, XX.exports = aX, aX.id = 9427
  },
  9429: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9435: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9442: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9445: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9453: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9457: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9463: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9469: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9472: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9477: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9483: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9489: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9495: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9500: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9504: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9509: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9516: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9523: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9526: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9529: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9532: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9535: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9542: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9547: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9553: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9560: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9567: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9571: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9580: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9585: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9587: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9596: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9604: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9606: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9611: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9620: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9624: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9626: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9632: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9641: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9649: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9655: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9659: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9667: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9675: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9682: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9690: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9697: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9700: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9709: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9713: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9721: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9724: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9727: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9732: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  9738: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9745: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  9754: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9757: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9766: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9770: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  9773: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  9776: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9780: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  9782: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9789: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9791: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  9794: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  9798: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9804: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  9811: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9814: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9818: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9825: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  9827: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9831: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);