export const id = 34;
export const ids = [34];
export const modules = {
  10088: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => VJ,
      c: () => aJ,
      g: () => vJ
    });
    var eJ = cJ(45),
      sJ = cJ(5353),
      nJ = cJ(1138),
      WJ = cJ(1532),
      PJ = cJ(18),
      xJ = cJ(4749),
      FJ = cJ(3200),
      iJ = cJ(1266),
      hJ = cJ(3696),
      SJ = cJ(2085),
      RJ = cJ(2132),
      CJ = cJ(1201),
      tJ = cJ(16),
      gJ = cJ(1748),
      pJ = cJ(1116),
      qJ = cJ.n(pJ),
      jJ = cJ(10092),
      IJ = cJ(10094),
      wJ = cJ(10102),
      LJ = cJ(10017),
      AJ = cJ(10109),
      bJ = cJ(4410),
      EJ = (cJ(10118), cJ(1317));
    let HJ = null;

    function aJ() {
      return null !== HJ
    }

    function vJ() {
      return "pad" === HJ
    }

    function zJ() {
      return "inGame" === tJ.d.get("gameState") && !(0, gJ.l)()
    }

    function QJ(JJ) {
      return (0, IJ.y)(JJ, iJ.k, IJ.f, IJ.j, IJ.n)
    }
    const VJ = (0, eJ.memo)((function() {
      const {
        t: JJ
      } = (0, CJ.y)(), {
        userContext: ZJ
      } = (0, nJ.b)(), [cJ, tJ] = (0, eJ.useState)(null), [pJ, aJ] = (0, eJ.useState)(null), vJ = (0, eJ.useRef)(null), VJ = (0, eJ.useCallback)((JJ => {
        vJ.current = JJ, aJ(JJ)
      }), []), GJ = (0, eJ.useRef)(0), kJ = (0, eJ.useRef)(null), dJ = (0, eJ.useRef)({
        x: 0,
        y: 0
      }), [MJ, YJ] = (0, eJ.useState)(0), uJ = (0, eJ.useMemo)((() => function(JJ) {
        const ZJ = [];
        for (let eJ = 0; eJ < iJ.k; eJ++) {
          var cJ;
          ZJ.push(null !== (cJ = JJ[eJ]) && void 0 !== cJ ? cJ : null)
        }
        return ZJ
      }((0, hJ.h)(ZJ.getPlayerCosmetics().emote))), [ZJ, MJ]);
      (0, RJ.c)("cosmeticsUpdated", (JJ => {
        JJ.some((JJ => JJ.local && "emote" === JJ.xs)) && YJ((JJ => JJ + 1))
      }));
      const OJ = (0, eJ.useRef)(!1),
        KJ = (0, eJ.useCallback)((function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === JJ && (0, wJ.d)(), OJ.current = ZJ, dJ.current = {
            x: 0,
            y: 0
          }, VJ(null), tJ(JJ)
        }), [VJ]),
        lJ = (0, eJ.useCallback)((() => {
          tJ(null), VJ(null), dJ.current = {
            x: 0,
            y: 0
          }
        }), [VJ]),
        NJ = (0, eJ.useCallback)((JJ => {
          if (Date.now() < GJ.current) return;
          const ZJ = (0, FJ.f)(JJ),
            cJ = !!ZJ.holdUntilMove,
            eJ = cJ ? 600 : Math.ceil(1e3 * ZJ.animation.animation_length / FJ.d) + 200;
          GJ.current = Date.now() + eJ, kJ.current = JJ, SJ.gameBridge.send("playEmote", JJ), SJ.gameBridge.send("applyTemporaryThirdPerson", cJ ? {} : {
            durationMs: eJ
          })
        }), []);
      (0, WJ.f)("requestToggleEmoteWheel", (() => {
        null === cJ ? zJ() && KJ("click") : lJ()
      })), (0, WJ.f)("requestEmoteWheelHoldOpen", (() => {
        null === cJ && zJ() && KJ((0, jJ.b)() ? "hold" : "click")
      })), (0, WJ.f)("requestEmoteWheelPadOpen", (JJ => {
        null !== cJ || !zJ() || (0, LJ.b)() || (0, AJ.m)() || KJ("pad", JJ)
      })), (0, WJ.f)("requestEmoteRepeatLast", (() => {
        if (null !== cJ || !zJ() || (0, LJ.b)() || (0, AJ.m)()) return;
        const JJ = kJ.current;
        null !== JJ && uJ.includes(JJ) ? NJ(JJ) : KJ("pad", !0)
      }));
      const yJ = () => {
        const JJ = vJ.current,
          ZJ = null !== JJ ? uJ[JJ] : null;
        null !== ZJ && "pad" === cJ && Date.now() < GJ.current || (lJ(), null !== ZJ && NJ(ZJ))
      };
      (0, WJ.f)("emoteWheelPadAim", (JJ => {
        if ("pad" !== cJ) return;
        const ZJ = (0, IJ.G)(JJ, iJ.k, vJ.current);
        VJ(null !== ZJ && null !== uJ[ZJ] ? ZJ : null)
      })), (0, WJ.f)("requestEmoteWheelPadCommit", (JJ => {
        "pad" !== cJ || JJ && OJ.current || yJ()
      })), (0, WJ.f)("appManagerUpdated|activeInputDevice", (JJ => {
        null !== cJ && "pad" === cJ !== ("gamepad" === JJ) && lJ()
      })), (0, eJ.useLayoutEffect)((() => (HJ = cJ, (0, xJ.r)("emoteWheel", "pad" === cJ), PJ.j.ph(xJ.g), () => {
        HJ = null, (0, xJ.r)("emoteWheel", !1), PJ.j.ph(xJ.g)
      })), [cJ]), (0, WJ.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === cJ && yJ()
      })), (0, WJ.f)("requestEmoteWheelClose", (() => {
        null !== cJ && lJ()
      })), (0, WJ.f)("appManagerUpdated|gameState", (JJ => {
        "inGame" !== JJ && lJ()
      }));
      const DJ = () => {
        (0, gJ.l)() && lJ()
      };
      if ((0, WJ.f)("appManagerUpdated|openEverythingMenuName", DJ), (0, WJ.f)("appManagerUpdated|openInGameMenuName", DJ), (0, WJ.f)("pointerLockUpdate", (JJ => {
          JJ || "hold" !== cJ || lJ()
        })), (0, eJ.useEffect)((() => {
          if (null === cJ) return;
          const JJ = JJ => {
            "Escape" === JJ.key && (JJ.stopImmediatePropagation(), JJ.preventDefault(), lJ())
          };
          return document.addEventListener("keydown", JJ, !0), () => {
            document.removeEventListener("keydown", JJ, !0)
          }
        }), [cJ, lJ]), (0, sJ.c)(!0, "click" === cJ, "EmoteWheelOverlay"), (0, eJ.useEffect)((() => {
          if ("hold" === cJ) return SJ.gameBridge.send("holdEmoteWheel", !0), () => {
            SJ.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [cJ]), (0, eJ.useEffect)((() => {
          if ("hold" !== cJ) return;
          const JJ = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            ZJ = IJ.x * JJ,
            eJ = IJ.u * JJ,
            sJ = JJ => {
              let cJ = dJ.current.x + JJ.movementX,
                sJ = dJ.current.y + JJ.movementY;
              const nJ = Math.hypot(cJ, sJ);
              if (nJ > ZJ) {
                const JJ = ZJ / nJ;
                cJ *= JJ, sJ *= JJ
              }
              dJ.current = {
                x: cJ,
                y: sJ
              }, VJ(function(JJ, ZJ, cJ, eJ) {
                if (Math.hypot(JJ, ZJ) < cJ) return null;
                const sJ = (0, IJ.z)(JJ, ZJ, iJ.k);
                return null === eJ[sJ] ? null : sJ
              }(cJ, sJ, eJ, uJ))
            };
          return document.addEventListener("mousemove", sJ), () => {
            document.removeEventListener("mousemove", sJ)
          }
        }), [cJ, uJ, VJ]), null === cJ) return null;
      const BJ = "hold" === cJ || "pad" === cJ,
        rJ = null !== pJ ? uJ[pJ] : null,
        mJ = null !== rJ ? (0, FJ.f)(rJ).displayName : JJ("emotes:pickEmote");
      return (0, EJ.jsx)("div", {
        className: qJ()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === cJ
        }),
        onMouseDown: JJ => {
          JJ.target === JJ.currentTarget && lJ()
        },
        children: (0, EJ.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * IJ.x + "rem",
            height: 2 * IJ.x + "rem"
          },
          children: [(0, EJ.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${IJ.q} ${IJ.q}`,
            children: [uJ.map(((ZJ, cJ) => {
              const eJ = null !== ZJ,
                sJ = BJ && cJ === pJ;
              return (0, EJ.jsx)("path", {
                d: QJ(cJ),
                className: qJ()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: sJ,
                  EmoteWheelWedgeDisabled: !eJ
                }),
                onClick: JJ => {
                  JJ.stopPropagation(), null !== ZJ && (JJ => {
                    lJ(), NJ(JJ)
                  })(ZJ)
                },
                "aria-label": null !== ZJ ? (0, FJ.f)(ZJ).displayName : JJ("emotes:emptySlot")
              }, cJ)
            })), (0, EJ.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: IJ.f,
              cy: IJ.f,
              r: IJ.n
            }), (0, EJ.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: IJ.f,
              cy: IJ.f,
              r: IJ.j
            }), BJ && null !== pJ && (0, EJ.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: QJ(pJ)
            })]
          }), uJ.map(((JJ, ZJ) => {
            const cJ = null !== JJ,
              eJ = BJ && ZJ === pJ,
              sJ = (0, IJ.D)(ZJ, iJ.k),
              nJ = IJ.d * Math.cos(sJ),
              WJ = IJ.d * Math.sin(sJ);
            return (0, EJ.jsx)("div", {
              className: qJ()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: eJ,
                EmoteWheelSlotIconDisabled: !cJ
              }),
              style: {
                left: `calc(50% + ${nJ}rem)`,
                top: `calc(50% + ${WJ}rem)`,
                backgroundImage: cJ ? `url(${(0,bJ.f)("emote",JJ)})` : void 0
              },
              "aria-hidden": !0
            }, ZJ)
          })), (0, EJ.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: mJ
          })]
        })
      })
    }))
  },
  6009: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ,
      c: () => IJ,
      f: () => tJ,
      h: () => jJ
    });
    var eJ = cJ(45),
      sJ = cJ(6012),
      nJ = cJ(5128),
      WJ = cJ(1440),
      PJ = cJ(4317),
      xJ = cJ(1116),
      FJ = cJ.n(xJ),
      iJ = cJ(1427),
      hJ = cJ(1880),
      SJ = cJ(6030),
      RJ = cJ(1317);

    function CJ(JJ) {
      let {
        label: ZJ,
        onClick: cJ,
        checked: eJ,
        circleInfoText: sJ,
        className: PJ,
        disabled: xJ,
        note: iJ
      } = JJ;
      return (0, RJ.jsxs)("div", {
        "aria-disabled": xJ || void 0,
        "data-pad-focusable": !0,
        className: FJ()("SettingBox CheckboxContainer", {
          [PJ]: PJ,
          SettingBoxDisabled: xJ
        }),
        onClick: () => {
          xJ || cJ(!eJ)
        },
        children: [(0, RJ.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, RJ.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, RJ.jsx)(nJ.b, {
              className: "SettingsCheckbox",
              checked: eJ,
              disabled: xJ,
              onChange: () => {}
            })
          }), (0, RJ.jsxs)("div", {
            className: "CheckboxText",
            children: [ZJ, sJ && (0, RJ.jsx)("span", {
              onClick: JJ => JJ.stopPropagation(),
              children: (0, RJ.jsx)(WJ.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sJ
              })
            })]
          })]
        }), iJ && (0, RJ.jsx)("div", {
          className: "SettingNote",
          children: iJ
        })]
      })
    }

    function tJ(JJ) {
      let {
        name: ZJ,
        onChange: cJ,
        min: sJ,
        max: nJ,
        step: PJ,
        initValue: xJ,
        circleInfoText: iJ,
        format: hJ,
        className: SJ,
        padStep: CJ,
        disabled: tJ = !1,
        selectableMax: gJ,
        cappedNote: pJ,
        note: jJ,
        onChangeComplete: IJ
      } = JJ;
      const [wJ, LJ] = (0, eJ.useState)(xJ), AJ = (0, eJ.useRef)(xJ);
      (0, eJ.useEffect)((() => {
        AJ.current = xJ, LJ(xJ)
      }), [xJ]);
      const bJ = void 0 !== gJ && gJ < nJ,
        EJ = bJ ? {
          "--slider-selectable": (gJ - sJ) / (nJ - sJ)
        } : void 0,
        HJ = bJ && pJ ? pJ : jJ;
      return (0, RJ.jsxs)("div", {
        className: FJ()("SettingBox SettingsSliderDiv", {
          [SJ]: SJ,
          SettingBoxDisabled: tJ,
          SliderCapped: bJ
        }),
        style: EJ,
        children: [(0, RJ.jsxs)("div", {
          className: "SliderText",
          children: [`${ZJ}: ${hJ?hJ(wJ):wJ}`, iJ && (0, RJ.jsx)(WJ.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: iJ
          })]
        }), (0, RJ.jsx)("div", {
          className: "SliderDiv",
          children: (0, RJ.jsx)(qJ, {
            value: wJ,
            min: sJ,
            max: nJ,
            step: PJ,
            onChange: JJ => {
              if (bJ && JJ >= gJ && wJ === gJ) return;
              const ZJ = bJ ? Math.min(JJ, gJ) : JJ;
              AJ.current = ZJ, LJ(ZJ), cJ(ZJ)
            },
            onChangeComplete: IJ && (() => {
              IJ(AJ.current)
            }),
            format: hJ,
            padStep: CJ,
            disabled: tJ
          })
        }), HJ && (0, RJ.jsx)("div", {
          className: "SettingNote",
          children: HJ
        })]
      })
    }
    const gJ = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function pJ(JJ) {
      var ZJ;
      return (null !== (ZJ = String(JJ).split(".")[1]) && void 0 !== ZJ ? ZJ : "").length
    }

    function qJ(JJ) {
      let {
        value: ZJ,
        min: cJ,
        max: nJ,
        step: WJ,
        onChange: PJ,
        orientation: xJ,
        reverse: FJ,
        setIsChanging: iJ,
        tooltip: hJ,
        labels: CJ,
        handleLabel: tJ,
        format: qJ,
        onChangeStart: jJ,
        onChangeComplete: IJ,
        padStep: wJ,
        disabled: LJ = !1
      } = JJ;
      const AJ = (0, eJ.useRef)(null),
        bJ = (0, eJ.useRef)(null);
      (0, eJ.useLayoutEffect)((() => {
        var JJ, ZJ, cJ;
        const eJ = null !== (JJ = null === (ZJ = AJ.current) || void 0 === ZJ ? void 0 : ZJ.querySelector(".rangeslider")) && void 0 !== JJ ? JJ : null;
        null === eJ || void 0 === eJ || eJ.setAttribute("data-pad-slider", ""), null === eJ || void 0 === eJ || eJ.setAttribute("data-pad-focusable", ""), null === eJ || void 0 === eJ || null === (cJ = eJ.querySelector(".rangeslider__handle")) || void 0 === cJ || cJ.setAttribute("data-pad-slider-handle", ""), bJ.current = eJ
      }), []), (0, eJ.useLayoutEffect)((() => {
        var JJ, ZJ;
        LJ ? null === (JJ = bJ.current) || void 0 === JJ || JJ.setAttribute("aria-disabled", "true") : null === (ZJ = bJ.current) || void 0 === ZJ || ZJ.removeAttribute("aria-disabled")
      }), [LJ]);
      const EJ = Math.max(pJ(WJ), pJ(cJ)),
        HJ = JJ => {
          if (JJ >= nJ) return nJ;
          if (JJ <= cJ) return cJ;
          const ZJ = Number((Math.round((JJ - cJ) / WJ) * WJ + cJ).toFixed(EJ));
          return Math.min(nJ, Math.max(cJ, ZJ))
        },
        aJ = (0, eJ.useRef)(IJ);
      aJ.current = IJ, (0, eJ.useEffect)((() => {
        const JJ = AJ.current;
        if (!JJ) return;
        const ZJ = JJ => {
          var ZJ;
          gJ.has(JJ.key) && (null === (ZJ = aJ.current) || void 0 === ZJ || ZJ.call(aJ))
        };
        return JJ.addEventListener("keyup", ZJ), () => {
          JJ.removeEventListener("keyup", ZJ)
        }
      }), []);
      const vJ = (0, eJ.useRef)(!1);
      return (0, SJ.i)(bJ, {
        adjust: JJ => {
          if (LJ) return;
          const eJ = null !== wJ && void 0 !== wJ ? wJ : Math.max(WJ, Math.round((nJ - cJ) / 20 / WJ) * WJ),
            sJ = HJ(ZJ + JJ * eJ * (FJ ? -1 : 1));
          sJ !== ZJ && (null === jJ || void 0 === jJ || jJ(), PJ(sJ), null === IJ || void 0 === IJ || IJ())
        },
        setFraction: JJ => {
          if (LJ) return;
          const eJ = HJ(cJ + (FJ ? 1 - JJ : JJ) * (nJ - cJ));
          eJ !== ZJ && (vJ.current || (vJ.current = !0, null === jJ || void 0 === jJ || jJ()), PJ(eJ))
        },
        endDrag: () => {
          vJ.current && (vJ.current = !1, null === IJ || void 0 === IJ || IJ())
        }
      }), (0, RJ.jsx)("div", {
        ref: AJ,
        style: {
          display: "contents"
        },
        children: (0, RJ.jsx)(sJ.b, {
          value: ZJ,
          min: cJ,
          max: nJ,
          step: WJ,
          onChange: JJ => {
            PJ(HJ(JJ))
          },
          orientation: xJ,
          reverse: FJ,
          tooltip: hJ,
          labels: CJ,
          handleLabel: tJ,
          format: qJ,
          onChangeStart: () => {
            null === jJ || void 0 === jJ || jJ(), null === iJ || void 0 === iJ || iJ(!0)
          },
          onChangeComplete: () => {
            null === iJ || void 0 === iJ || iJ(!1), null === IJ || void 0 === IJ || IJ()
          }
        })
      })
    }
    async function jJ() {
      const JJ = iJ.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await JJ.getResult() && (0, hJ.reloadBloxd)()
    }

    function IJ(JJ) {
      let {
        label: ZJ,
        options: cJ,
        value: eJ,
        onChange: sJ,
        circleInfoText: nJ
      } = JJ;
      return (0, RJ.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, RJ.jsxs)("div", {
          className: "SliderText",
          children: [ZJ, nJ && (0, RJ.jsx)(WJ.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nJ
          })]
        }), (0, RJ.jsx)(PJ.c, {
          ariaLabel: ZJ,
          options: cJ,
          value: eJ,
          onChange: sJ
        })]
      })
    }
  },
  10051: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => nJ
    });
    var eJ = cJ(2161);
    const sJ = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      nJ = JJ => "string" === typeof JJ.icon && "" !== JJ.icon && "string" === typeof JJ.keycode && sJ.test(JJ.keycode),
      WJ = JJ => "Space" === JJ ? "_" : eJ.i[JJ]
  },
  10092: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    var eJ = cJ(16);

    function sJ() {
      return !eJ.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10094: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      D: () => iJ,
      F: () => SJ,
      G: () => RJ,
      d: () => nJ,
      f: () => PJ,
      j: () => FJ,
      n: () => xJ,
      q: () => WJ,
      u: () => sJ,
      x: () => eJ,
      y: () => CJ,
      z: () => hJ
    });
    const eJ = 14,
      sJ = 6,
      nJ = (eJ + sJ) / 2,
      WJ = 200,
      PJ = WJ / 2,
      xJ = WJ / 2 - 1,
      FJ = sJ / eJ * (WJ / 2),
      iJ = (JJ, ZJ) => -Math.PI / 2 + 2 * JJ * Math.PI / ZJ,
      hJ = (JJ, ZJ, cJ) => {
        const eJ = 2 * Math.PI / cJ;
        return (Math.round((Math.atan2(ZJ, JJ) + Math.PI / 2) / eJ) % cJ + cJ) % cJ
      },
      SJ = .5,
      RJ = (JJ, ZJ, cJ) => Math.hypot(JJ.x, JJ.y) < SJ ? cJ : hJ(JJ.x, JJ.y, ZJ),
      CJ = (JJ, ZJ, cJ, eJ, sJ) => {
        const nJ = Math.PI / ZJ,
          WJ = iJ(JJ, ZJ),
          PJ = WJ - nJ,
          xJ = WJ + nJ,
          FJ = (JJ, ZJ) => `${cJ+JJ*Math.cos(ZJ)} ${cJ+JJ*Math.sin(ZJ)}`;
        return [`M ${FJ(eJ,PJ)}`, `L ${FJ(sJ,PJ)}`, `A ${sJ} ${sJ} 0 0 1 ${FJ(sJ,xJ)}`, `L ${FJ(eJ,xJ)}`, `A ${eJ} ${eJ} 0 0 0 ${FJ(eJ,PJ)}`, "Z"].join(" ")
      }
  },
  10133: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    var eJ = cJ(45),
      sJ = cJ(10069),
      nJ = cJ(3482);

    function WJ() {
      const JJ = (0, nJ.h)("shopInfo"),
        [, ZJ] = (0, eJ.useState)((() => (0, sJ.d)(JJ)));
      return (0, nJ.d)("shopInfo", (JJ => {
        ZJ((0, sJ.d)(JJ))
      })), !(0, sJ.d)(JJ)
    }
  },
  9486: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      d: () => sJ,
      f: () => nJ,
      h: () => SJ,
      l: () => hJ,
      m: () => FJ,
      p: () => PJ,
      r: () => eJ,
      v: () => RJ,
      x: () => CJ
    });
    const eJ = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      sJ = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: eJ
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      nJ = {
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
      WJ = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      PJ = JJ => {
        var ZJ;
        return null !== (ZJ = WJ.find((ZJ => ZJ.includes(JJ)))) && void 0 !== ZJ ? ZJ : [JJ]
      },
      xJ = Object.fromEntries(sJ.flatMap((JJ => {
        let {
          group: ZJ,
          actions: cJ
        } = JJ;
        return cJ.map((JJ => [JJ, ZJ]))
      }))),
      FJ = JJ => xJ[JJ],
      iJ = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      hJ = JJ => {
        var ZJ;
        return [FJ(JJ), ...null !== (ZJ = iJ[JJ]) && void 0 !== ZJ ? ZJ : []]
      },
      SJ = new Set(["menu", "inventory", "keyboard"]),
      RJ = {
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
      CJ = new Set(["forward", "backward", "left", "right"])
  },
  9482: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      B: () => QJ,
      F: () => bJ,
      H: () => jJ,
      J: () => HJ,
      M: () => iJ,
      O: () => EJ,
      Q: () => zJ,
      d: () => qJ,
      e: () => wJ,
      g: () => SJ,
      j: () => RJ,
      n: () => VJ,
      r: () => vJ,
      v: () => aJ,
      y: () => IJ
    });
    var eJ = cJ(9486),
      sJ = cJ(9489),
      nJ = cJ(9473),
      WJ = cJ(9502);
    const PJ = JJ => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = eJ.c.find((ZJ => {
          let [cJ] = ZJ;
          return cJ === JJ
        }))) || void 0 === cJ ? void 0 : cJ[1]) && void 0 !== ZJ ? ZJ : JJ
      },
      xJ = (JJ, ZJ) => {
        var cJ;
        const sJ = PJ(ZJ);
        return null !== (cJ = JJ[sJ]) && void 0 !== cJ ? cJ : eJ.f[sJ]
      },
      FJ = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((JJ => {
        let [ZJ, cJ] = JJ;
        return [
          [ZJ, cJ],
          [cJ, ZJ]
        ]
      }))),
      iJ = (JJ, ZJ) => null !== JJ && void 0 !== JJ ? JJ : "nintendo" === ZJ,
      hJ = JJ => iJ((0, sJ.g)().swapConfirmBack, (0, sJ.i)()) && FJ.get(JJ) || JJ,
      SJ = JJ => xJ((0, sJ.g)().bindings, hJ(JJ)),
      RJ = JJ => eJ.f[PJ(hJ(JJ))],
      CJ = Object.keys(eJ.f),
      tJ = JJ => "gameplay" === (0, eJ.m)(JJ) ? ["gameplay"] : (0, eJ.l)(JJ),
      gJ = (JJ, ZJ) => {
        const cJ = tJ(ZJ);
        return tJ(JJ).some((JJ => cJ.includes(JJ)))
      },
      pJ = (JJ, ZJ, cJ) => {
        const sJ = xJ(JJ, ZJ),
          WJ = new Set((0, eJ.p)(ZJ)),
          FJ = [...WJ];
        for (let eJ = FJ.pop(); eJ; eJ = FJ.pop())
          for (const ZJ of CJ) {
            const nJ = xJ(JJ, ZJ);
            WJ.has(ZJ) || nJ !== cJ && nJ !== sJ || !gJ(eJ, ZJ) || (WJ.add(ZJ), FJ.push(ZJ))
          }
        const iJ = {
          ...JJ
        };
        for (const hJ of WJ) {
          const ZJ = xJ(JJ, hJ) === sJ ? cJ : sJ,
            WJ = (0, eJ.l)(hJ).some((JJ => eJ.h.has(JJ)));
          if ((0, nJ.H)(ZJ) && WJ) return null;
          iJ[PJ(hJ)] = ZJ
        }
        for (const nJ of Object.keys(iJ)) iJ[nJ] === eJ.f[nJ] && delete iJ[nJ];
        return iJ
      },
      qJ = (JJ, ZJ) => null !== pJ((0, sJ.g)().bindings, hJ(JJ), ZJ),
      jJ = (JJ, ZJ) => {
        if (SJ(JJ) === ZJ) return !0;
        const cJ = pJ((0, sJ.g)().bindings, hJ(JJ), ZJ);
        return !!cJ && ((0, sJ.l)({
          bindings: cJ
        }), !0)
      },
      IJ = (JJ, ZJ) => {
        const cJ = (0, eJ.p)(ZJ);
        return CJ.filter((ZJ => PJ(ZJ) === ZJ && !cJ.includes(ZJ) && xJ(JJ, hJ(ZJ)) !== SJ(ZJ)))
      },
      wJ = ["southpaw", "triggersSwapped"],
      LJ = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      AJ = JJ => Object.keys(LJ[JJ]),
      bJ = (JJ, ZJ) => "southpaw" === JJ ? ZJ.swapSticks : AJ(JJ).every((cJ => xJ(ZJ.bindings, cJ) === LJ[JJ][cJ])),
      EJ = (JJ, ZJ) => {
        const cJ = (0, sJ.g)();
        let nJ = cJ.bindings;
        for (const sJ of AJ(JJ)) {
          const cJ = ZJ ? LJ[JJ][sJ] : eJ.f[sJ];
          if (nJ = pJ(nJ, sJ, cJ), !nJ) return !1
        }
        return (0, sJ.l)({
          swapSticks: "southpaw" === JJ ? ZJ : cJ.swapSticks,
          bindings: nJ
        }), !0
      },
      HJ = () => {
        (0, sJ.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      aJ = () => (0, sJ.g)().swapSticks ? "RightStick" : "LeftStick",
      vJ = () => (0, sJ.g)().swapSticks ? "LeftStick" : "RightStick",
      zJ = JJ => (0, sJ.g)().swapSticks && (0, nJ.H)(JJ),
      QJ = JJ => zJ(JJ) ? aJ() : vJ(),
      VJ = JJ => {
        if (eJ.x.has(JJ)) return aJ();
        const ZJ = eJ.v[JJ];
        return ZJ && ("leaderboard" !== ZJ || (0, WJ.g)(JJ, (0, WJ.c)())) ? SJ(ZJ) : null
      }
  },
  9462: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      ControllerCategory: () => AP,
      ControllerGlyph: () => bs,
      ControllerRoot: () => AW,
      PadLobbyShortcuts: () => KW,
      PadSneakChip: () => QW,
      PadTooltip: () => GW,
      attachPressToContinue: () => fW,
      getBoundButton: () => iJ.g,
      getControllerSettings: () => SJ.g,
      getGlyphForNoaAction: () => iJ.n,
      getInventoryCursorState: () => EP,
      getMenuShortcutButton: () => Dc,
      getPadGlyphIconName: () => aW,
      getPadGlyphIconUrl: () => vW,
      getPadRepeatTiming: () => tJ.d,
      handOverPadFocus: () => aP,
      hasActivePad: () => bP,
      isPadSteppingSlots: () => HP
    });
    const eJ = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var sJ = cJ(1201),
      nJ = cJ(1489),
      WJ = cJ(9471),
      PJ = cJ(56),
      xJ = cJ(16),
      FJ = cJ(18),
      iJ = cJ(9482),
      hJ = cJ(9508),
      SJ = cJ(9489),
      RJ = cJ(9514),
      CJ = cJ(9473),
      tJ = cJ(9950),
      gJ = cJ(9959),
      pJ = cJ(1792);
    const qJ = (JJ, ZJ, cJ) => Math.max(ZJ, Math.min(cJ, JJ)),
      jJ = JJ => Math.min(JJ.width, JJ.height) / 720,
      IJ = JJ => Math.max(.15, JJ);
    class wJ {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(JJ, ZJ) {
        const cJ = Math.hypot(JJ.x, JJ.y) >= (JJ => Math.max(.3, JJ))(ZJ);
        return this.locked ? (this.locked = cJ, !1) : cJ
      }
    }
    const LJ = (JJ, ZJ) => {
        const cJ = qJ(ZJ.dtMs, 0, 100),
          eJ = cJ / 1e3,
          sJ = jJ(ZJ.viewport) * (ZJ.cursorSpeedPercent / 100),
          nJ = (0, CJ.k)(ZJ.stick, IJ(ZJ.moveDeadzone)),
          WJ = Math.hypot(nJ.x, nJ.y),
          PJ = ((JJ, ZJ, cJ) => {
            if (ZJ < .3) return 0;
            const eJ = cJ / 350;
            return ZJ >= .85 ? Math.min(1, JJ + eJ) : Math.max(0, JJ - eJ)
          })(JJ.speedRamp, WJ, cJ);
        let xJ = JJ.x,
          FJ = JJ.y;
        if (WJ > 0) {
          const JJ = .45 + .55 * PJ,
            cJ = ZJ.context.overInteractive ? .45 : 1,
            iJ = 1400 * (JJ => {
              const ZJ = qJ(JJ, 0, 1);
              return .3 * ZJ + .7 * ZJ * ZJ
            })(WJ) * sJ * JJ * cJ;
          xJ += nJ.x / WJ * iJ * eJ, FJ += nJ.y / WJ * iJ * eJ
        }
        const iJ = Math.hypot(ZJ.dpad.x, ZJ.dpad.y);
        if (iJ > 0) {
          const JJ = 500 * sJ;
          xJ += ZJ.dpad.x / iJ * JJ * eJ, FJ += ZJ.dpad.y / iJ * JJ * eJ
        }
        const hJ = ZJ.context.magnetTarget;
        if (hJ && WJ < .3 && 0 === iJ) {
          const JJ = ((JJ, ZJ, cJ, eJ, sJ) => {
            const nJ = ZJ.x - JJ.x,
              WJ = ZJ.y - JJ.y,
              PJ = Math.hypot(nJ, WJ);
            if (0 === PJ) return {
              x: 0,
              y: 0
            };
            const xJ = Math.min(PJ, sJ * (1 - eJ / .3));
            let FJ = nJ / PJ * xJ,
              iJ = WJ / PJ * xJ;
            if (eJ > 0) {
              const JJ = cJ.x / eJ,
                ZJ = cJ.y / eJ,
                sJ = FJ * JJ + iJ * ZJ;
              sJ < 0 && (FJ -= sJ * JJ, iJ -= sJ * ZJ)
            }
            return {
              x: FJ,
              y: iJ
            }
          })({
            x: xJ,
            y: FJ
          }, hJ, nJ, WJ, 120 * jJ(ZJ.viewport) * eJ);
          xJ += JJ.x, FJ += JJ.y
        }
        return {
          x: qJ(xJ, 0, Math.max(0, ZJ.viewport.width - 1)),
          y: qJ(FJ, 0, Math.max(0, ZJ.viewport.height - 1)),
          speedRamp: PJ
        }
      },
      AJ = JJ => {
        const ZJ = (0, CJ.k)(JJ, .2);
        return 0 !== ZJ.x || 0 !== ZJ.y
      },
      bJ = (JJ, ZJ) => {
        const cJ = (0, CJ.k)(JJ, .2),
          eJ = Math.hypot(cJ.x, cJ.y);
        if (0 === eJ) return {
          x: 0,
          y: 0
        };
        const sJ = eJ * eJ * 1600,
          nJ = qJ(ZJ, 0, 100) / 1e3;
        return {
          x: cJ.x / eJ * sJ * nJ,
          y: cJ.y / eJ * sJ * nJ
        }
      },
      EJ = (JJ, ZJ) => "y" === ZJ ? JJ.scrollHeight > JJ.clientHeight + 1 : JJ.scrollWidth > JJ.clientWidth + 1,
      HJ = (JJ, ZJ) => {
        if (!EJ(JJ, ZJ)) return !1;
        const cJ = getComputedStyle(JJ),
          eJ = "y" === ZJ ? cJ.overflowY : cJ.overflowX;
        return "auto" === eJ || "scroll" === eJ
      },
      aJ = (JJ, ZJ, cJ) => {
        for (let nJ = JJ instanceof HTMLElement ? JJ : null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.parentElement) && void 0 !== eJ ? eJ : null; nJ; nJ = nJ.parentElement) {
          var eJ;
          if (HJ(nJ, ZJ)) return nJ;
          if (nJ === cJ) return null
        }
        if (cJ) return null;
        const sJ = document.scrollingElement;
        return sJ instanceof HTMLElement && EJ(sJ, ZJ) ? sJ : null
      },
      vJ = new WeakMap,
      zJ = (JJ, ZJ) => {
        const cJ = performance.now(),
          eJ = vJ.get(JJ);
        if (eJ && eJ.axis === ZJ && cJ - eJ.atMs < 500 && (!eJ.container || eJ.container.isConnected)) return eJ.container;
        const sJ = QJ(JJ, ZJ);
        return vJ.set(JJ, {
          axis: ZJ,
          atMs: cJ,
          container: sJ
        }), sJ
      },
      QJ = (JJ, ZJ) => {
        let cJ = HJ(JJ, ZJ) ? JJ : null,
          eJ = cJ ? cJ.clientWidth * cJ.clientHeight : 0;
        for (const sJ of JJ.querySelectorAll("*")) {
          const JJ = sJ.clientWidth * sJ.clientHeight;
          JJ > eJ && HJ(sJ, ZJ) && (cJ = sJ, eJ = JJ)
        }
        return cJ
      },
      VJ = (JJ, ZJ, cJ) => "y" === ZJ ? cJ < 0 ? JJ.scrollTop > 0 : JJ.scrollTop + JJ.clientHeight < JJ.scrollHeight - 1 : cJ < 0 ? JJ.scrollLeft > 0 : JJ.scrollLeft + JJ.clientWidth < JJ.scrollWidth - 1,
      GJ = (JJ, ZJ, cJ) => {
        "y" === ZJ ? JJ.scrollBy({
          top: cJ,
          behavior: "instant"
        }) : JJ.scrollBy({
          left: cJ,
          behavior: "instant"
        })
      },
      kJ = JJ => {
        if (!JJ || JJ === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const ZJ = JJ.getBoundingClientRect(),
          cJ = Math.max(0, ZJ.left),
          eJ = Math.max(0, ZJ.top);
        return new DOMRect(cJ, eJ, Math.min(window.innerWidth, ZJ.right) - cJ, Math.min(window.innerHeight, ZJ.bottom) - eJ)
      },
      dJ = (JJ, ZJ) => JJ.left < ZJ.right && ZJ.left < JJ.right && JJ.top < ZJ.bottom && ZJ.top < JJ.bottom;
    var MJ = cJ(45),
      YJ = cJ(1116),
      uJ = cJ.n(YJ),
      OJ = cJ(1317);
    let KJ = 0,
      lJ = !1;
    class NJ {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(JJ) {
        this.element = JJ, this.shownKey = "", this.gap = null
      }
      show(JJ) {
        const ZJ = this.element;
        if (!ZJ) return;
        const cJ = JJ ? this.keepOnScreen(ZJ, JJ) : null,
          eJ = cJ ? `${cJ.left},${cJ.top},${cJ.width},${cJ.height}` : "";
        if (eJ === this.shownKey) return;
        const sJ = "" === this.shownKey;
        this.shownKey = eJ, ZJ.classList.toggle("Visible", null !== cJ), cJ && (ZJ.classList.toggle("Snap", sJ), ZJ.style.width = `${cJ.width}px`, ZJ.style.height = `${cJ.height}px`, ZJ.style.transform = `translate(${cJ.left}px, ${cJ.top}px)`, sJ && (ZJ.offsetWidth, ZJ.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(JJ, ZJ) {
        var cJ;
        const eJ = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!lJ){lJ=!0;const JJ=document.createElement("div");JJ.setAttribute("aria-hidden","true"),JJ.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(JJ),new ResizeObserver((()=>{KJ++})).observe(JJ)}return String(KJ)})()}`;
        (null === (cJ = this.gap) || void 0 === cJ ? void 0 : cJ.key) !== eJ && (this.gap = {
          px: parseFloat(getComputedStyle(JJ).paddingLeft) || 0,
          key: eJ
        });
        const sJ = this.gap.px + 2,
          nJ = Math.max(ZJ.left, sJ),
          WJ = Math.max(ZJ.top, sJ),
          PJ = Math.min(ZJ.left + ZJ.width, window.innerWidth - sJ),
          xJ = Math.min(ZJ.top + ZJ.height, window.innerHeight - sJ);
        return PJ <= nJ || xJ <= WJ ? ZJ : {
          left: nJ,
          top: WJ,
          width: PJ - nJ,
          height: xJ - WJ
        }
      }
    }
    const yJ = JJ => {
      let {
        placer: ZJ,
        className: cJ
      } = JJ;
      const eJ = (0, MJ.useCallback)((JJ => {
        ZJ.setElement(JJ)
      }), [ZJ]);
      return (0, OJ.jsx)("div", {
        ref: eJ,
        className: uJ()("PadReticle", cJ),
        "aria-hidden": !0
      })
    };
    var DJ = cJ(9965);
    const BJ = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const rJ = new class {
      constructor() {
        this.state = BJ, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(JJ) {
        if (ZJ = this.state, cJ = JJ, (ZJ.visible || cJ.visible) && (ZJ.visible !== cJ.visible || ZJ.x !== cJ.x || ZJ.y !== cJ.y || ZJ.pressed !== cJ.pressed)) {
          var ZJ, cJ;
          this.state = JJ;
          for (const ZJ of this.listeners) ZJ(JJ)
        }
      }
      hide() {
        this.set(BJ)
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
    };
    var mJ = cJ(9975);
    const fJ = (JJ, ZJ) => {
        let {
          kind: cJ,
          holding: eJ,
          hasPress: sJ,
          hasBack: nJ,
          slotHasItem: WJ
        } = ZJ;
        switch (JJ) {
          case "primary":
            return "slot" === cJ ? "slotPrimary" : "recipe" === cJ || "button" === cJ ? sJ ? "pressPrimary" : "click" : "textField" === cJ ? "openKeyboard" : null;
          case "secondary":
            return "slot" === cJ ? "slotSecondary" : "button" !== cJ && "recipe" !== cJ || !sJ ? null : "pressSecondary";
          case "quickMove":
            return "slot" === cJ && WJ ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === cJ && WJ && !eJ ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return eJ ? "cancel" : nJ ? "pressBack" : "close"
        }
      },
      XJ = JJ => {
        const ZJ = [];
        if (JJ.hotbarPicking) return ZJ.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), ZJ.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), ZJ;
        if (JJ.holding) "slot" === JJ.kind ? (ZJ.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), ZJ.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === JJ.kind && ZJ.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), ZJ.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), ZJ.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), JJ.openButtonCloses && ZJ.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var cJ;
          "slot" === JJ.kind && JJ.slotHasItem ? (ZJ.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), ZJ.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), ZJ.push({
            actions: ["inventoryQuickMove"],
            labelKey: JJ.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), ZJ.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), ZJ.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== JJ.kind && "recipe" !== JJ.kind || !JJ.pressHints ? "button" === JJ.kind || "recipe" === JJ.kind ? ZJ.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === JJ.kind && ZJ.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (JJ.pressHints.primary && ZJ.push({
            actions: ["inventoryPrimary"],
            labelKey: JJ.pressHints.primary
          }), JJ.pressHints.secondary && ZJ.push({
            actions: ["inventorySecondary"],
            labelKey: JJ.pressHints.secondary
          }));
          const eJ = null === (cJ = JJ.pressHints) || void 0 === cJ ? void 0 : cJ.back;
          eJ && ZJ.push({
            actions: ["inventoryClose"],
            labelKey: eJ
          });
          const sJ = [];
          JJ.openButtonCloses && sJ.push("inventory"), eJ || sJ.push("inventoryClose"), sJ.length > 0 && ZJ.push({
            actions: sJ,
            labelKey: "inventoryClose"
          })
        }
        return ZJ.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), JJ.hasCategories ? ZJ.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : JJ.hasList && ZJ.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), ZJ
      };
    var UJ = cJ(9981),
      TJ = cJ(3401);
    class oJ {
      constructor(JJ) {
        this.probes = JJ, this.byContainer = new Map, this.byParent = new Map
      }
      find(JJ, ZJ) {
        const cJ = aJ(JJ, "y", ZJ);
        if (!cJ) return null;
        let eJ = this.byContainer.get(cJ);
        return eJ || (this.probes.push({
          element: cJ,
          rect: eZ(cJ.getBoundingClientRect())
        }), eJ = {
          container: cJ,
          box: kJ(cJ),
          group: cZ(cJ)
        }, this.byContainer.set(cJ, eJ)), eJ
      }
      findForParent(JJ, ZJ) {
        let cJ = this.byParent.get(JJ);
        return void 0 === cJ && (cJ = this.find(JJ, ZJ), this.byParent.set(JJ, cJ)), cJ
      }
    }
    const JZ = new WeakMap;
    let ZZ = 0;
    const cZ = JJ => {
        let ZJ = JZ.get(JJ);
        return ZJ || (ZJ = "el:" + ZZ++, JZ.set(JJ, ZJ)), ZJ
      },
      eZ = JJ => ({
        left: JJ.left,
        top: JJ.top,
        width: JJ.width,
        height: JJ.height
      }),
      sZ = JJ => JJ.width > 0 && JJ.height > 0,
      nZ = (JJ, ZJ) => sZ(JJ) && JJ.left + JJ.width > 0 && JJ.top + JJ.height > 0 && JJ.left < ZJ.width && JJ.top < ZJ.height,
      WZ = (JJ, ZJ, cJ) => {
        const eJ = JJ.top + JJ.height / 2;
        return nZ(JJ, ZJ) && (!cJ || eJ >= cJ.top && eJ <= cJ.bottom)
      },
      PZ = JJ => ({
        x: JJ.left + JJ.width / 2,
        y: JJ.top + JJ.height / 2
      }),
      xZ = (JJ, ZJ, cJ) => JJ < 0 ? cJ >= 0 ? 0 : ZJ - 1 : ((JJ + cJ) % ZJ + ZJ) % ZJ,
      FZ = JJ => "Left" === JJ || "Right" === JJ,
      iZ = (JJ, ZJ, cJ) => {
        const eJ = FZ(cJ),
          sJ = eJ ? JJ.top : JJ.left,
          nJ = eJ ? JJ.height : JJ.width,
          WJ = eJ ? ZJ.top : ZJ.left,
          PJ = eJ ? ZJ.height : ZJ.width,
          xJ = Math.max(0, Math.max(WJ - (sJ + nJ), sJ - (WJ + PJ)));
        return nJ > 1.5 * PJ ? {
          gap: xJ,
          offset: Math.max(0, WJ - sJ) + .1 * Math.max(0, sJ - WJ)
        } : {
          gap: xJ,
          offset: Math.abs(WJ + PJ / 2 - (sJ + nJ / 2))
        }
      },
      hZ = (JJ, ZJ, cJ) => {
        const eJ = ((JJ, ZJ, cJ) => {
          const eJ = PZ(JJ),
            sJ = PZ(ZJ),
            nJ = FZ(cJ) ? Math.min(JJ.width, ZJ.width) / 4 : Math.min(JJ.height, ZJ.height) / 4;
          switch (cJ) {
            case "Right":
              return sJ.x - eJ.x >= nJ ? Math.max(0, ZJ.left - (JJ.left + JJ.width)) : null;
            case "Left":
              return eJ.x - sJ.x >= nJ ? Math.max(0, JJ.left - (ZJ.left + ZJ.width)) : null;
            case "Down":
              return sJ.y - eJ.y >= nJ ? Math.max(0, ZJ.top - (JJ.top + JJ.height)) : null;
            case "Up":
              return eJ.y - sJ.y >= nJ ? Math.max(0, JJ.top - (ZJ.top + ZJ.height)) : null
          }
        })(JJ, ZJ, cJ);
        if (null === eJ) return null;
        const sJ = iZ(JJ, ZJ, cJ);
        return eJ + 3 * sJ.gap + .5 * sJ.offset
      },
      SZ = (JJ, ZJ) => ZJ.visible || null !== ZJ.scrollGroup && ZJ.scrollGroup === JJ.scrollGroup,
      RZ = (JJ, ZJ, cJ, eJ) => {
        let sJ = null,
          nJ = 1 / 0;
        for (const WJ of ZJ) {
          if (WJ.key === JJ.key || !SZ(JJ, WJ) || !eJ(WJ)) continue;
          const ZJ = hZ(JJ.rect, WJ.rect, cJ);
          null !== ZJ && ZJ < nJ && (sJ = WJ, nJ = ZJ)
        }
        return sJ
      },
      CZ = (JJ, ZJ, cJ) => {
        const eJ = RZ(JJ, ZJ, cJ, (() => !0));
        if (!eJ || FZ(cJ) || null === JJ.scrollGroup || eJ.scrollGroup === JJ.scrollGroup) return eJ;
        const sJ = RZ(JJ, ZJ, cJ, (ZJ => 0 === iZ(JJ.rect, ZJ.rect, cJ).gap));
        return null !== sJ && void 0 !== sJ ? sJ : eJ
      },
      tZ = (JJ, ZJ, cJ) => {
        let eJ = null,
          sJ = 1 / 0;
        for (const nJ of ZJ) {
          if (!nJ.visible || cJ && !cJ(nJ)) continue;
          const ZJ = PZ(nJ.rect),
            WJ = Math.hypot(ZJ.x - JJ.x, ZJ.y - JJ.y);
          WJ < sJ && (eJ = nJ, sJ = WJ)
        }
        return eJ
      },
      gZ = JJ => {
        const {
          rect: ZJ,
          clip: cJ
        } = JJ;
        if (!cJ) return ZJ;
        const eJ = Math.max(ZJ.left, cJ.left),
          sJ = Math.max(ZJ.top, cJ.top);
        return {
          left: eJ,
          top: sJ,
          width: Math.min(ZJ.left + ZJ.width, cJ.left + cJ.width) - eJ,
          height: Math.min(ZJ.top + ZJ.height, cJ.top + cJ.height) - sJ
        }
      },
      pZ = (JJ, ZJ) => ZJ.x >= JJ.left && ZJ.x < JJ.left + JJ.width && ZJ.y >= JJ.top && ZJ.y < JJ.top + JJ.height,
      qZ = (JJ, ZJ) => {
        let cJ = null,
          eJ = 1 / 0;
        for (const sJ of ZJ) {
          const ZJ = gZ(sJ);
          (sJ.visible || sJ.clip) && pZ(ZJ, JJ) && (ZJ.width * ZJ.height < eJ && (cJ = sJ, eJ = ZJ.width * ZJ.height))
        }
        return cJ
      },
      jZ = JJ => {
        let ZJ = null;
        for (const cJ of JJ) {
          if (!cJ.visible) continue;
          if (!ZJ) {
            ZJ = cJ;
            continue
          }
          const JJ = Math.min(ZJ.rect.height, cJ.rect.height) / 2,
            eJ = cJ.rect.top - ZJ.rect.top;
          (eJ < -JJ || Math.abs(eJ) <= JJ && cJ.rect.left < ZJ.rect.left) && (ZJ = cJ)
        }
        return ZJ
      },
      IZ = (JJ, ZJ, cJ, eJ, sJ) => {
        const nJ = sJ % ZJ,
          WJ = Math.floor(sJ / ZJ);
        return {
          left: JJ.left + nJ * cJ,
          top: JJ.top + WJ * eJ,
          width: JJ.width,
          height: JJ.height
        }
      },
      wZ = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      LZ = ".LazyLoadedItemWrapper",
      AZ = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      bZ = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      EZ = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      HZ = JJ => JJ.hasAttribute("data-inven-idx") ? "slot" : JJ.hasAttribute("data-recipe-key") ? "recipe" : JJ.hasAttribute("data-craft-ingredient") || (0, TJ.o)(JJ) ? "info" : (0, DJ.M)(JJ) ? "textField" : "button",
      aZ = (JJ, ZJ) => "slot" === ZJ ? Number(JJ.getAttribute("data-inven-idx")) : null,
      vZ = JJ => JJ.matches(LZ) ? JJ.querySelector(AZ) : JJ,
      zZ = JJ => {
        var ZJ, cJ;
        return {
          element: JJ,
          recipe: null !== (ZJ = JJ && (null === (cJ = vZ(JJ)) || void 0 === cJ ? void 0 : cJ.getAttribute("data-recipe-key"))) && void 0 !== ZJ ? ZJ : null
        }
      },
      QZ = JJ => {
        const ZJ = vZ(JJ);
        if (!ZJ) return {
          kind: "pending",
          idx: null
        };
        const cJ = HZ(ZJ);
        return {
          kind: cJ,
          idx: aZ(ZJ, cJ)
        }
      },
      VZ = JJ => {
        const ZJ = [];
        for (const [cJ, eJ] of bZ) {
          JJ.matches(eJ) && ZJ.push([cJ, JJ]);
          for (const sJ of JJ.querySelectorAll(eJ)) ZJ.push([cJ, sJ])
        }
        return ZJ
      },
      GZ = (JJ, ZJ) => {
        for (const [cJ, eJ] of JJ)
          if (eJ.contains(ZJ)) return cJ;
        return "other"
      },
      kZ = (JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) => {
        var xJ;
        const FJ = JJ.children,
          iJ = eZ(FJ[0].getBoundingClientRect()),
          hJ = [{
            element: FJ[0],
            rect: iJ
          }];
        if (nJ.push(hJ[0]), 0 === iJ.width || 0 === iJ.height) return;
        let SJ = 1;
        for (; SJ < FJ.length && Math.abs(FJ[SJ].getBoundingClientRect().top - iJ.top) < 1;) SJ++;
        const RJ = JJ => {
            const ZJ = {
              element: FJ[JJ],
              rect: eZ(FJ[JJ].getBoundingClientRect())
            };
            return nJ.push(ZJ), hJ.push(ZJ), ZJ.rect
          },
          CJ = SJ > 1 ? RJ(1).left - iJ.left : iJ.width,
          tJ = FJ.length > SJ ? RJ(SJ).top - iJ.top : iJ.height,
          gJ = WJ.find(JJ, ZJ);
        let pJ = null;
        if (gJ) {
          var qJ;
          const {
            container: JJ,
            box: ZJ
          } = gJ;
          pJ = null !== (qJ = PJ.get(JJ)) && void 0 !== qJ ? qJ : null, pJ || (pJ = {
            top: JJ.scrollTop,
            left: JJ.scrollLeft,
            box: ZJ,
            viewport: eJ,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, PJ.set(JJ, pJ)), pJ.probes.push(...hJ)
        }
        const jJ = sJ.length;
        for (let AJ = 0; AJ < FJ.length; AJ++) {
          var IJ, wJ, LJ;
          const JJ = FJ[AJ],
            ZJ = IZ(iJ, SJ, CJ, tJ, AJ),
            nJ = JJ.firstElementChild ? JJ.querySelector(AZ) : null,
            WJ = nJ ? HZ(nJ) : "pending";
          sJ.push({
            key: cZ(JJ),
            rect: ZJ,
            panel: cJ,
            scrollGroup: null !== (IJ = null === gJ || void 0 === gJ ? void 0 : gJ.group) && void 0 !== IJ ? IJ : null,
            visible: WZ(ZJ, eJ, null === gJ || void 0 === gJ ? void 0 : gJ.box),
            clip: null !== (wJ = null === gJ || void 0 === gJ ? void 0 : gJ.box) && void 0 !== wJ ? wJ : null,
            element: JJ,
            kind: WJ,
            idx: nJ ? aZ(nJ, WJ) : null,
            scrollContainer: null !== (LJ = null === gJ || void 0 === gJ ? void 0 : gJ.container) && void 0 !== LJ ? LJ : null
          })
        }
        null === (xJ = pJ) || void 0 === xJ || xJ.targets.push(...sJ.slice(jJ))
      },
      dZ = JJ => JJ instanceof Element && null !== JJ.closest(LZ),
      MZ = JJ => null !== JJ.scrollContainer && dZ(JJ.element);
    class YZ {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(JJ, ZJ, cJ, eJ) {
        this.latched = {
          source: JJ,
          focusKey: ZJ,
          sinceMs: cJ,
          hold: {
            id: ++this.presses,
            holdMs: eJ
          }
        }
      }
      update(JJ, ZJ, cJ) {
        const eJ = this.latched;
        return eJ ? JJ && ZJ === eJ.focusKey ? cJ - eJ.sinceMs < eJ.hold.holdMs ? null : (this.latched = null, eJ.source) : (this.latched = null, null) : null
      }
      getHold() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.latched) || void 0 === ZJ ? void 0 : ZJ.hold) && void 0 !== JJ ? JJ : null
      }
      reset() {
        this.latched = null
      }
    }
    var uZ = cJ(9984);
    const OZ = {
        kind: "none"
      },
      KZ = JJ => ({
        x: JJ.clientX,
        y: JJ.clientY
      }),
      lZ = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class NZ {
      constructor() {
        this.hovered = OZ, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = null !== ZJ ? {
            kind: "slot",
            idx: ZJ
          } : cJ ? {
            kind: "element",
            element: cJ
          } : OZ,
          WJ = `${sJ}|${Math.round(eJ.clientX)},${Math.round(eJ.clientY)}`,
          PJ = (xJ = this.hovered, FJ = nJ, "slot" === xJ.kind && "slot" === FJ.kind ? xJ.idx === FJ.idx : "element" === xJ.kind && "element" === FJ.kind ? xJ.element === FJ.element : xJ.kind === FJ.kind);
        var xJ, FJ;
        if (PJ && WJ === this.signature) return;
        const iJ = !PJ || sJ !== this.holding || "" === this.signature;
        this.signature = WJ, this.holding = sJ, this.lastPoint = eJ;
        const hJ = this.hovered;
        if (this.hovered = nJ, "slot" === nJ.kind) return this.leaveElement(hJ, null, eJ), void(iJ ? JJ.hover(nJ.idx, eJ) : JJ.moveTo(eJ));
        if (PJ) return void("element" === nJ.kind ? (0, DJ.q)(nJ.element, nJ.element, KZ(eJ)) : JJ.hover(null, eJ));
        JJ.hover(null, eJ);
        const SJ = "element" === nJ.kind ? nJ.element : null;
        "element" === hJ.kind ? (0, DJ.q)(hJ.element, SJ, KZ(eJ)) : SJ && (0, DJ.q)(null, SJ, KZ(eJ))
      }
      invalidate() {
        this.signature = ""
      }
      clear(JJ) {
        const ZJ = this.hovered;
        this.hovered = OZ, this.signature = "", "none" !== ZJ.kind && (this.leaveElement(ZJ, null, this.lastPoint), JJ && "slot" === ZJ.kind && JJ.hover(null, this.lastPoint))
      }
      leaveElement(JJ, ZJ, cJ) {
        "element" === JJ.kind && (0, DJ.q)(JJ.element, ZJ, KZ(cJ))
      }
    }
    class yZ {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(JJ, ZJ) {
        AJ(JJ) && (this.lastTiltedMs = ZJ)
      }
      allowsClick(JJ) {
        return JJ - this.lastTiltedMs > 150
      }
    }
    class DZ {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(JJ) {
        return 0 !== (0, CJ.k)(JJ, .2).y
      }
      step(JJ, ZJ, cJ) {
        JJ !== this.container && (this.container = JJ, this.remainder = 0);
        const eJ = bJ(ZJ, cJ).y;
        if (0 === eJ) return this.remainder = 0, !1;
        const sJ = this.remainder + eJ,
          nJ = Math.trunc(sJ);
        if (this.remainder = sJ - nJ, 0 === nJ) return !1;
        const WJ = JJ.scrollTop;
        return JJ.scrollTop = WJ + nJ, JJ.scrollTop !== WJ
      }
      current() {
        var JJ;
        return null !== (JJ = this.container) && void 0 !== JJ && JJ.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var BZ = cJ(9990);
    const rZ = "[data-pad-inventory-default]",
      mZ = ".HotBarGameItemsContainer .InvenItem.Selected",
      fZ = {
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
      XZ = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      UZ = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      TZ = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      oZ = [...UZ, ...TZ],
      Jc = () => {
        return JJ = (0, iJ.g)("inventory"), !oZ.map(iJ.g).includes(JJ) && !(0, CJ.H)(JJ);
        var JJ
      },
      Zc = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      cc = (JJ, ZJ) => {
        const cJ = !(null === ZJ || void 0 === ZJ || !ZJ.isHolding());
        return function(JJ, ZJ) {
          const cJ = JJ.find((JJ => JJ.visible && ZJ(JJ)));
          if (cJ) return cJ;
          for (var eJ = arguments.length, sJ = new Array(eJ > 2 ? eJ - 2 : 0), nJ = 2; nJ < eJ; nJ++) sJ[nJ - 2] = arguments[nJ];
          for (const WJ of sJ) {
            const ZJ = jZ(JJ.filter(WJ));
            if (ZJ) return ZJ
          }
          return jZ(JJ)
        }(JJ, (JJ => {
          const {
            element: ZJ
          } = JJ;
          return ZJ.matches(rZ) || null !== ZJ.querySelector(rZ) || ZJ.matches(mZ)
        }), (JJ => "slot" === JJ.kind ? cJ || null !== JJ.idx && !(null === ZJ || void 0 === ZJ || !ZJ.hasItemAt(JJ.idx)) : "recipe" === JJ.kind || "pending" === JJ.kind), (JJ => "slot" === JJ.kind || "button" === JJ.kind))
      };
    class ec {
      constructor() {
        this.set = null, this.observer = new MutationObserver((JJ => {
          JJ.some((JJ => !dZ(JJ.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = JJ => {
          this.scrolled(JJ.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const JJ = [],
              ZJ = [];
            let cJ = !1;
            const eJ = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              sJ = new Map,
              nJ = new oJ(ZJ);
            for (const hJ of document.querySelectorAll(wZ)) {
              const iJ = VZ(hJ);
              cJ ||= null !== hJ.querySelector(".CreativeCategoryTab");
              for (const cJ of hJ.querySelectorAll(`${LZ}:first-child`)) {
                const WJ = cJ.parentElement;
                kZ(WJ, hJ, GZ(iJ, WJ), eJ, JJ, ZJ, nJ, sJ)
              }
              for (const cJ of hJ.querySelectorAll(AZ)) {
                var WJ, PJ, xJ, FJ;
                if (cJ.closest(LZ) || cJ.closest("[data-pad-ignore]")) continue;
                const SJ = null === (WJ = cJ.parentElement) || void 0 === WJ ? void 0 : WJ.closest(AZ);
                if (SJ && hJ.contains(SJ)) continue;
                const RJ = HZ(cJ),
                  CJ = aZ(cJ, RJ);
                if (-1 === CJ) continue;
                const tJ = eZ(cJ.getBoundingClientRect());
                ZJ.push({
                  element: cJ,
                  rect: tJ
                });
                const gJ = nJ.findForParent(cJ.parentElement, hJ),
                  pJ = gJ && !sJ.has(gJ.container) ? gJ : null;
                (pJ ? sZ(tJ) : nZ(tJ, eJ)) && JJ.push({
                  key: cZ(cJ),
                  rect: tJ,
                  panel: GZ(iJ, cJ),
                  scrollGroup: null !== (PJ = null === pJ || void 0 === pJ ? void 0 : pJ.group) && void 0 !== PJ ? PJ : null,
                  visible: WZ(tJ, eJ, null === pJ || void 0 === pJ ? void 0 : pJ.box),
                  clip: null !== (xJ = null === pJ || void 0 === pJ ? void 0 : pJ.box) && void 0 !== xJ ? xJ : null,
                  element: cJ,
                  kind: RJ,
                  idx: CJ,
                  scrollContainer: null !== (FJ = null === pJ || void 0 === pJ ? void 0 : pJ.container) && void 0 !== FJ ? FJ : null
                })
              }
            }
            for (const [hJ, SJ] of sJ) SJ.holdsOthers = ZJ.some((JJ => JJ.element !== hJ && hJ.contains(JJ.element) && !JJ.element.closest(LZ)));
            const iJ = new Map;
            for (const hJ of JJ) iJ.set(hJ.element, hJ);
            return {
              targets: JJ,
              byElement: iJ,
              hasCategories: cJ,
              probes: ZJ,
              scrollers: sJ
            }
          })(), this.observer.disconnect();
          for (const JJ of document.querySelectorAll(wZ)) this.observer.observe(JJ, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(JJ) {
        !this.set || JJ instanceof Element && ((JJ, ZJ) => {
          const cJ = JJ.scrollers.get(ZJ);
          if (!cJ || cJ.holdsOthers || ZJ.scrollLeft !== cJ.left) return !1;
          const eJ = ZJ.scrollTop - cJ.top;
          if (0 === eJ) return !0;
          cJ.top = ZJ.scrollTop;
          for (const sJ of cJ.probes) sJ.rect.top -= eJ;
          for (const sJ of cJ.targets) sJ.rect.top -= eJ, sJ.visible = WZ(sJ.rect, cJ.viewport, cJ.box);
          return !0
        })(this.set, JJ) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((JJ => {
          return ZJ = JJ.rect, cJ = JJ.element.getBoundingClientRect(), !(ZJ.left === cJ.left && ZJ.top === cJ.top && ZJ.width === cJ.width && ZJ.height === cJ.height);
          var ZJ, cJ
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const sc = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(CJ.D.map((JJ => [JJ, (0, tJ.b)(CJ.E)]))), this.stickRepeat = new CJ.d((0, tJ.b)(CJ._)), this.pageUpTimer = (0, tJ.b)(CJ.W), this.pageDownTimer = (0, tJ.b)(CJ.W), this.stickGate = new wJ, this.pointer = null, this.activePress = null, this.dropLatch = new YZ, this.scroller = new DZ, this.scrollStickClick = new yZ, this.hover = new NZ, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new NJ, this.targets = new ec, this.hasCategories = !1, this.wasShowing = !1, this.state = uZ.c, this.isActive = () => (0, UJ.h)(), this.isShowing = () => "inventory" === hJ.b.getActiveConsumerName() && (0, RJ.h)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, UJ.g)()), (0, UJ.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var JJ;
            this.reopenSlotIdx = null !== (JJ = this.focused ? QZ(this.focused).idx : null) && void 0 !== JJ ? JJ : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, UJ.q)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = JJ => {
            (0, PJ.unstable_batchedUpdates)((() => {
              this.frame(JJ)
            }))
          }, this.shouldBlockRealPointer = JJ => JJ.isTrusted && !(0, pJ.v)(JJ) && this.isShowing(), this.noteRealPointer = JJ => {
            JJ instanceof MouseEvent && JJ.isTrusted && !(0, pJ.v)(JJ) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = JJ.clientX, this.lastRealPointer.y = JJ.clientY)
          }, this.wakePressActs = JJ => {
            var ZJ;
            return JJ === (0, iJ.g)("inventoryClose") ? !(null !== (ZJ = (0, UJ.g)()) && void 0 !== ZJ && ZJ.isHolding()) : !(JJ !== (0, iJ.g)("inventory") || !Jc()) || ((0, CJ.H)(JJ) ? this.isNavButton(JJ) : TZ.some((ZJ => (0, iJ.g)(ZJ) === JJ)))
          }
        }
        frame(JJ) {
          var ZJ, cJ, eJ, sJ, nJ;
          const WJ = (0, UJ.g)();
          if (!(0, RJ.h)()) return void(this.wasShowing && (this.endInteraction(WJ), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), JJ.wokeDevice && this.focusWakePointer(!(null === WJ || void 0 === WJ || !WJ.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, SJ.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const PJ = performance.now();
          this.handleNavigation(JJ, PJ), this.handlePanels(JJ), this.handlePaging(JJ, PJ), this.handleScroll(JJ), this.handleButtons(JJ, PJ, WJ), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const xJ = this.ensureFocus(),
            FJ = this.focusContext(WJ);
          this.ring.show(xJ);
          const hJ = "slot" === FJ.kind ? FJ.idx : null,
            CJ = null !== (ZJ = null === (cJ = FJ.actionElement) || void 0 === cJ ? void 0 : cJ.querySelector(".DoCraftItem")) && void 0 !== ZJ ? ZJ : FJ.actionElement;
          this.pointer ? (this.hover.sync(WJ, hJ, CJ, ((JJ, ZJ) => {
            const cJ = ZJ ? lZ() : 0;
            return {
              clientX: JJ.x - cJ,
              clientY: JJ.y - cJ
            }
          })(this.pointer, FJ.holding), FJ.holding), rJ.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: JJ.isHeld((0, iJ.g)("inventoryPrimary"))
          })) : xJ && this.focused && this.hover.sync(WJ, hJ, CJ, ((JJ, ZJ) => {
            if (!ZJ) return {
              clientX: JJ.left + JJ.width - 10,
              clientY: JJ.top + JJ.height / 2 - 10
            };
            const cJ = lZ();
            return {
              clientX: JJ.left + JJ.width / 2 - cJ,
              clientY: JJ.top + JJ.height / 2 - cJ
            }
          })(xJ, FJ.holding), FJ.holding), this.publishState({
            showing: !0,
            kind: FJ.kind,
            holding: FJ.holding,
            slotHasItem: FJ.slotHasItem,
            pressHints: null !== (eJ = null === (sJ = FJ.press) || void 0 === sJ ? void 0 : sJ.hints) && void 0 !== eJ ? eJ : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && MZ(this.focusTarget),
            openButtonCloses: Jc(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === FJ.kind && !(null === (nJ = FJ.actionElement) || void 0 === nJ || !nJ.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(JJ) {
          var ZJ;
          const cJ = (0, RJ.c)();
          if (!cJ) return;
          this.targets.revalidate();
          const eJ = this.getTargets().targets;
          this.setFocus(null !== (ZJ = qZ(cJ, eJ)) && void 0 !== ZJ ? ZJ : JJ ? tZ(cJ, eJ, (JJ => {
            let {
              rect: ZJ
            } = JJ;
            const eJ = Math.max(ZJ.left - cJ.x, 0, cJ.x - (ZJ.left + ZJ.width)),
              sJ = Math.max(ZJ.top - cJ.y, 0, cJ.y - (ZJ.top + ZJ.height));
            return Math.hypot(eJ, sJ) <= Math.min(ZJ.width, ZJ.height) / 2
          })) : null, !1), "cursor" === (0, SJ.g)().inventoryNavigation && (this.pointer = {
            x: cJ.x,
            y: cJ.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const JJ = this.lastRealPointer;
          if (!JJ || "keyboardMouse" !== xJ.d.get("activeInputDevice")) return;
          const ZJ = document.elementFromPoint(JJ.x, JJ.y);
          ZJ && (0, DJ.q)(null, ZJ, JJ)
        }
        endInteraction(JJ) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const ZJ of this.dpadTimers.values()) ZJ.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(JJ), this.ring.hide(), this.releasePointer(), this.publishState(uZ.c)
        }
        getTargets() {
          const JJ = this.targets.get();
          return this.hasCategories = JJ.hasCategories, JJ
        }
        currentTarget() {
          var JJ;
          return this.focused && null !== (JJ = this.getTargets().byElement.get(this.focused)) && void 0 !== JJ ? JJ : null
        }
        readFocusRect() {
          const JJ = this.focused;
          if (null === JJ || void 0 === JJ || !JJ.isConnected || !JJ.closest(wZ)) return null;
          const ZJ = JJ.getBoundingClientRect();
          return ZJ.width > 0 && ZJ.height > 0 ? {
            left: ZJ.left,
            top: ZJ.top,
            width: ZJ.width,
            height: ZJ.height
          } : null
        }
        ensureFocus() {
          const JJ = this.readFocusRect();
          if (JJ || this.pointer) return JJ;
          const {
            targets: ZJ,
            byElement: cJ
          } = this.getTargets();
          let eJ = null,
            sJ = !1;
          if (this.lastRect) eJ = tZ(PZ(this.lastRect), ZJ);
          else {
            var nJ, WJ;
            const JJ = ((JJ, ZJ) => {
                const cJ = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return cJ ? cc(JJ.filter((JJ => cJ.contains(JJ.element))), ZJ) : null
              })(ZJ, (0, UJ.g)()),
              PJ = ZJ.find((JJ => null !== JJ.idx && JJ.idx === this.reopenSlotIdx)),
              xJ = document.querySelector(mZ);
            sJ = null !== JJ || void 0 !== PJ, eJ = null !== (nJ = null !== (WJ = null !== JJ && void 0 !== JJ ? JJ : PJ) && void 0 !== WJ ? WJ : xJ && cJ.get(xJ)) && void 0 !== nJ ? nJ : jZ(ZJ)
          }
          return this.setFocus(eJ, sJ), this.lastRect
        }
        setFocus(JJ) {
          let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          JJ && (this.focused = JJ.element, this.focusTarget = JJ, this.panelMemory.set(JJ.panel, JJ.element), ZJ && JJ.scrollContainer && ((JJ, ZJ) => {
            const cJ = JJ.getBoundingClientRect(),
              eJ = kJ(ZJ),
              sJ = ZJ.scrollTop;
            return cJ.top < eJ.top ? ZJ.scrollTop -= eJ.top - cJ.top : cJ.bottom > eJ.bottom && (ZJ.scrollTop += cJ.bottom - eJ.bottom), ZJ.scrollTop !== sJ
          })(JJ.element, JJ.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, SJ.g)().inventoryNavigation) {
              if (this.lastRect) {
                const JJ = PZ(this.lastRect);
                this.pointer = {
                  x: JJ.x,
                  y: JJ.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const JJ = this.lastRect ? PZ(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: JJ.x,
            y: JJ.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, rJ.hide()
        }
        hoverAtPointer() {
          var JJ;
          const ZJ = qZ(this.pointer, this.getTargets().targets);
          this.focusTarget = ZJ, (null === ZJ || void 0 === ZJ ? void 0 : ZJ.element) !== this.focused && (this.focused = null !== (JJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.element) && void 0 !== JJ ? JJ : null, ZJ && (this.panelMemory.set(ZJ.panel, ZJ.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(JJ, ZJ) {
          const cJ = this.focusTarget,
            eJ = cJ && (0, SJ.g)().cursorMagnetism ? PZ(gZ(cJ)) : null;
          this.pointer = LJ(this.pointer, {
            stick: JJ.leftStick,
            moveDeadzone: (0, SJ.g)().moveDeadzone,
            dpad: ZJ,
            dtMs: JJ.dtMs,
            cursorSpeedPercent: (0, SJ.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: eJ
            }
          })
        }
        move(JJ) {
          this.targets.revalidate();
          const ZJ = this.currentTarget();
          ZJ && this.setFocus(CZ(ZJ, this.getTargets().targets, JJ))
        }
        step(JJ) {
          const ZJ = this.pointer;
          if (ZJ && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((JJ, ZJ, cJ) => {
            var eJ;
            const sJ = {
              key: "",
              rect: {
                left: JJ.x,
                top: JJ.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (eJ = CZ(sJ, ZJ, cJ)) && void 0 !== eJ ? eJ : tZ(JJ, ZJ)
          })(ZJ, this.getTargets().targets, JJ));
          this.move(JJ)
        }
        isNavButton(JJ) {
          return !UZ.some((ZJ => (0, iJ.g)(ZJ) === JJ)) && !(JJ === (0, iJ.g)("inventory") && Jc())
        }
        handleNavigation(JJ, ZJ) {
          const cJ = (0, SJ.g)().inventoryNavigation,
            eJ = {
              x: 0,
              y: 0
            };
          let sJ = null;
          for (const xJ of CJ.D) {
            const nJ = this.isNavButton(xJ) && JJ.isHeld(xJ);
            nJ && (eJ.x += fZ[xJ].x, eJ.y += fZ[xJ].y), this.dpadTimers.get(xJ).update(nJ, ZJ) && "cursor" !== cJ && (sJ ??= xJ)
          }
          const nJ = this.stickGate.update(JJ.leftStick, (0, SJ.g)().moveDeadzone);
          if (sJ && (this.step(sJ), this.stickGate.lock()), "slot" !== cJ) {
            const ZJ = ((JJ, ZJ, cJ, eJ) => "hybrid" !== JJ ? "cursor" === JJ : !eJ && (ZJ || cJ))(cJ, null !== this.pointer, nJ, null !== sJ);
            return ZJ && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(JJ, "cursor" === cJ ? eJ : {
              x: 0,
              y: 0
            }))
          }
          const WJ = (0, CJ.k)(JJ.leftStick, (0, SJ.g)().moveDeadzone),
            PJ = this.stickRepeat.update(nJ ? (0, CJ.ab)(WJ) : null, ZJ);
          PJ && this.move(PJ)
        }
        applyCategoryPlace() {
          const JJ = this.placeAfterCategory;
          if (!JJ) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const ZJ = tZ(PZ(JJ.rect), this.getTargets().targets, (ZJ => ZJ.scrollGroup === JJ.scrollGroup));
          this.setFocus(ZJ, !1)
        }
        applyFocusRequest() {
          const JJ = (0, UJ.q)();
          JJ && (this.targets.invalidate(), this.setFocus((0, UJ.e)(this.getTargets().targets, JJ)))
        }
        handlePanels(JJ) {
          var ZJ, cJ, eJ;
          const sJ = JJ.wasPressed((0, iJ.g)("inventoryPanelPrevious")),
            nJ = JJ.wasPressed((0, iJ.g)("inventoryPanelNext"));
          if (!sJ && !nJ) return;
          const {
            targets: WJ
          } = this.getTargets(), PJ = (xJ = ((JJ, ZJ) => {
            const cJ = [];
            for (const sJ of JJ) sJ.visible && !cJ.includes(sJ.panel) && cJ.push(sJ.panel);
            const eJ = JJ => {
              const eJ = ZJ.indexOf(JJ);
              return -1 === eJ ? ZJ.length + cJ.indexOf(JJ) : eJ
            };
            return cJ.sort(((JJ, ZJ) => eJ(JJ) - eJ(ZJ)))
          })(WJ, EZ), FJ = null !== (ZJ = null === (cJ = this.focusTarget) || void 0 === cJ ? void 0 : cJ.panel) && void 0 !== ZJ ? ZJ : null, hJ = nJ ? 1 : -1, 0 === xJ.length ? null : xJ[xZ(null === FJ ? -1 : xJ.indexOf(FJ), xJ.length, hJ)]);
          var xJ, FJ, hJ;
          if (null === PJ) return;
          const SJ = this.panelMemory.get(PJ),
            RJ = WJ.filter((JJ => JJ.panel === PJ)),
            CJ = null !== (eJ = RJ.find((JJ => JJ.element === SJ && JJ.visible))) && void 0 !== eJ ? eJ : cc(RJ, (0, UJ.g)());
          this.setFocus(CJ)
        }
        handlePaging(JJ, ZJ) {
          const cJ = (0, iJ.g)("menuPageUp"),
            eJ = (0, iJ.g)("menuPageDown"),
            sJ = this.pageUpTimer.update(JJ.isHeld(cJ), ZJ),
            nJ = this.pageDownTimer.update(JJ.isHeld(eJ), ZJ);
          if (!sJ && !nJ) return;
          const WJ = nJ ? 1 : -1;
          if (!JJ.wasPressed(nJ ? eJ : cJ) && this.hasCategories) return;
          if ((JJ => {
              const ZJ = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === ZJ.length) return !1;
              const cJ = ZJ.findIndex((JJ => JJ.classList.contains("Selected"))),
                eJ = ZJ[xZ(cJ, ZJ.length, JJ)];
              return (0, DJ.p)(eJ, (0, DJ.z)(eJ)), !0
            })(WJ)) {
            var PJ, xJ;
            this.targets.invalidate();
            const JJ = null !== (PJ = null === (xJ = this.focusTarget) || void 0 === xJ ? void 0 : xJ.scrollGroup) && void 0 !== PJ ? PJ : null,
              ZJ = this.readFocusRect();
            return void(this.placeAfterCategory = null !== JJ && ZJ && !this.pointer ? {
              rect: ZJ,
              scrollGroup: JJ
            } : null)
          }
          const {
            targets: FJ
          } = this.getTargets(), hJ = this.currentTarget(), SJ = hJ && MZ(hJ) ? hJ : FJ.find((JJ => MZ(JJ) && JJ.visible));
          if (!SJ) return;
          const RJ = ((JJ, ZJ, cJ, eJ) => {
            if (null === JJ.scrollGroup) return null;
            const sJ = PZ(JJ.rect),
              nJ = sJ.x,
              WJ = sJ.y + ("Down" === cJ ? eJ : -eJ);
            let PJ = null,
              xJ = 1 / 0;
            for (const FJ of ZJ) {
              if (FJ.scrollGroup !== JJ.scrollGroup || FJ.key === JJ.key) continue;
              const ZJ = PZ(FJ.rect);
              if ("Down" === cJ ? ZJ.y <= sJ.y : ZJ.y >= sJ.y) continue;
              const eJ = Math.hypot(ZJ.x - nJ, ZJ.y - WJ);
              eJ < xJ && (PJ = FJ, xJ = eJ)
            }
            return PJ
          })(SJ, FJ, WJ > 0 ? "Down" : "Up", SJ.scrollContainer.clientHeight);
          this.setFocus(null !== RJ && void 0 !== RJ ? RJ : SJ)
        }
        handleScroll(JJ) {
          var ZJ, cJ, eJ, sJ, nJ, WJ;
          if (!this.scroller.isScrolling(JJ.rightStick)) return void this.scroller.reset();
          const {
            targets: PJ
          } = this.getTargets(), xJ = this.pointer, FJ = !xJ && this.focusTarget && MZ(this.focusTarget) ? this.focusTarget.scrollContainer : null, iJ = xJ && (null === (ZJ = PJ.find((JJ => JJ.clip && pZ(JJ.clip, xJ)))) || void 0 === ZJ ? void 0 : ZJ.scrollContainer), hJ = null !== (cJ = null !== (eJ = null !== (sJ = this.scroller.current()) && void 0 !== sJ ? sJ : iJ) && void 0 !== eJ ? eJ : FJ) && void 0 !== cJ ? cJ : null === (nJ = PJ.find(MZ)) || void 0 === nJ ? void 0 : nJ.scrollContainer;
          if (!hJ || !this.scroller.step(hJ, JJ.rightStick, JJ.dtMs)) return;
          this.targets.scrolled(hJ);
          const SJ = xJ || (null === (WJ = this.focusTarget) || void 0 === WJ ? void 0 : WJ.scrollContainer) !== hJ ? null : this.readFocusRect();
          if (!SJ) return;
          const RJ = kJ(hJ),
            CJ = PZ(SJ);
          if (CJ.y < RJ.top || CJ.y > RJ.bottom) {
            const JJ = this.focusTarget.scrollGroup,
              ZJ = tZ(CJ, this.getTargets().targets, (ZJ => ZJ.scrollGroup === JJ));
            this.setFocus(ZJ, !1)
          }
        }
        focusContext(JJ) {
          const {
            kind: ZJ,
            idx: cJ
          } = this.focused ? QZ(this.focused) : {
            kind: null,
            idx: null
          }, eJ = this.focused ? vZ(this.focused) : null, sJ = eJ ? (0, BZ.e)(eJ) : null;
          return {
            kind: ZJ,
            idx: cJ,
            actionElement: eJ,
            press: sJ,
            hasPress: null !== sJ,
            hasBack: !(null === sJ || void 0 === sJ || !sJ.back),
            holding: JJ.isHolding(),
            slotHasItem: null !== cJ && JJ.hasItemAt(cJ)
          }
        }
        handleButtons(JJ, ZJ, cJ) {
          var eJ, sJ;
          if (!this.activePress || JJ.isHeld(this.activePress.button) && (eJ = this.activePress.target, sJ = this.focused, null !== eJ.recipe ? zZ(sJ).recipe === eJ.recipe : sJ === eJ.element) || this.releasePress(), this.scrollStickClick.update(JJ.rightStick, ZJ), !this.handleHotbarPick(JJ, cJ)) {
            for (const [eJ, sJ] of XZ) {
              const nJ = (0, iJ.g)(sJ);
              if (!JJ.wasPressed(nJ) || "openButton" === eJ && !Jc()) continue;
              if ("RS" === nJ && !this.scrollStickClick.allowsClick(ZJ)) continue;
              const WJ = this.focusContext(cJ),
                PJ = fJ(eJ, WJ);
              PJ && this.runIntent(PJ, WJ, nJ, cJ)
            }
            this.handleDrop(JJ, ZJ, cJ)
          }
        }
        handleHotbarPick(JJ, ZJ) {
          const cJ = this.hotbarPick;
          if (!cJ) return !1;
          const eJ = JJ.wasPressed((0, iJ.g)("inventoryPrimary")) || JJ.wasPressed((0, iJ.g)("inventoryHotbarSwap"));
          if (!eJ && !JJ.wasPressed((0, iJ.g)("inventoryClose")) && !ZJ.isHolding()) return !(JJ.wasPressed((0, iJ.g)("inventory")) && Jc());
          const sJ = this.focusTarget;
          eJ && "hotbar" === (null === sJ || void 0 === sJ ? void 0 : sJ.panel) && null !== sJ.idx && sJ.idx !== cJ.idx && (ZJ.swapWithHotbar(sJ.idx, cJ.idx), this.afterAction()), this.hotbarPick = null;
          const nJ = cJ.element.isConnected ? this.getTargets().byElement.get(cJ.element) : void 0;
          return nJ && this.setFocus(nJ), !0
        }
        startHotbarPick(JJ) {
          var ZJ;
          const {
            targets: cJ,
            byElement: eJ
          } = this.getTargets(), sJ = document.querySelector(mZ), nJ = null !== (ZJ = sJ && eJ.get(sJ)) && void 0 !== ZJ ? ZJ : cJ.find((JJ => "hotbar" === JJ.panel));
          nJ && this.focused && (this.hotbarPick = {
            idx: JJ,
            element: this.focused
          }, this.setFocus(nJ))
        }
        focusKey() {
          return this.focused ? cZ(this.focused) : null
        }
        handleDrop(JJ, ZJ, cJ) {
          const eJ = (0, iJ.g)("inventoryDrop");
          if (JJ.wasPressed(eJ)) {
            const JJ = (sJ = this.focusContext(cJ)).holding ? {
              kind: "xx"
            } : "slot" === sJ.kind && sJ.slotHasItem && null !== sJ.idx ? {
              kind: "slot",
              idx: sJ.idx
            } : null;
            return void(JJ && (this.dropFrom(JJ, !1, cJ), this.dropLatch.press(JJ, this.focusKey(), ZJ, gJ.e[(0, SJ.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var sJ;
          const nJ = this.dropLatch.update(JJ.isHeld(eJ), this.focusKey(), ZJ);
          nJ && ((JJ, ZJ, cJ) => "xx" === JJ.kind ? ZJ : !ZJ && cJ(JJ.idx))(nJ, cJ.isHolding(), cJ.hasItemAt) && (this.dropFrom(nJ, !0, cJ), this.afterAction())
        }
        dropFrom(JJ, ZJ, cJ) {
          "xx" === JJ.kind ? cJ.dropHeld(ZJ, this.slotPoint()) : cJ.dropSlot(JJ.idx, ZJ)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (JJ => {
            const ZJ = PZ(JJ);
            return {
              clientX: ZJ.x,
              clientY: ZJ.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(JJ, ZJ, cJ, eJ) {
          const sJ = ZJ.idx,
            nJ = ZJ.actionElement;
          switch (nJ && Zc.has(JJ) && (0, pJ.y)(nJ), JJ) {
            case "slotPrimary":
              eJ.primary(sJ, this.slotPoint());
              break;
            case "slotSecondary":
              eJ.secondary(sJ, this.slotPoint());
              break;
            case "slotQuickMove":
              eJ.quickMove(sJ, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(sJ);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(ZJ.press, "pressPrimary" === JJ ? "primary" : "secondary", cJ);
              break;
            case "click":
              (0, DJ.p)(nJ, (0, DJ.z)(nJ));
              break;
            case "openKeyboard":
              (0, DJ.M)(nJ) && (0, DJ.J)(nJ);
              break;
            case "pressBack":
              ZJ.press.back();
              break;
            case "cancel":
              eJ.cancel();
              break;
            case "close":
              return this.releasePress(), void eJ.close()
          }
          this.afterAction()
        }
        startPress(JJ, ZJ, cJ) {
          this.releasePress(), JJ.press(ZJ) && (this.activePress = {
            handlers: JJ,
            button: cJ,
            target: zZ(this.focused)
          })
        }
        releasePress() {
          var JJ, ZJ, cJ;
          null === (JJ = this.activePress) || void 0 === JJ || null === (ZJ = (cJ = JJ.handlers).release) || void 0 === ZJ || ZJ.call(cJ), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(JJ) {
          ((JJ, ZJ) => {
            var cJ, eJ, sJ, nJ, WJ, PJ;
            return JJ.showing === ZJ.showing && JJ.kind === ZJ.kind && JJ.holding === ZJ.holding && JJ.slotHasItem === ZJ.slotHasItem && (null === (cJ = JJ.pressHints) || void 0 === cJ ? void 0 : cJ.primary) === (null === (eJ = ZJ.pressHints) || void 0 === eJ ? void 0 : eJ.primary) && (null === (sJ = JJ.pressHints) || void 0 === sJ ? void 0 : sJ.secondary) === (null === (nJ = ZJ.pressHints) || void 0 === nJ ? void 0 : nJ.secondary) && (null === (WJ = JJ.pressHints) || void 0 === WJ ? void 0 : WJ.back) === (null === (PJ = ZJ.pressHints) || void 0 === PJ ? void 0 : PJ.back) && JJ.hasCategories === ZJ.hasCategories && JJ.hasList === ZJ.hasList && JJ.openButtonCloses === ZJ.openButtonCloses && JJ.steppingSlots === ZJ.steppingSlots && JJ.hotbarPicking === ZJ.hotbarPicking && JJ.quickMoveToHotbar === ZJ.quickMoveToHotbar && JJ.dropStackHold === ZJ.dropStackHold
          })(JJ, this.state) || (this.state = JJ, FJ.j.ph(uZ.e, JJ))
        }
      },
      nc = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Wc = cJ(9999),
      Pc = cJ(365),
      xc = cJ(1748),
      Fc = cJ(9486);
    const ic = "[data-pad-secondary]",
      hc = JJ => JJ instanceof HTMLElement && (0, TJ.l)(JJ) && !(0, TJ.o)(JJ),
      Sc = JJ => {
        const ZJ = JJ.querySelector(ic);
        if (ZJ && hc(ZJ)) return ZJ;
        for (const sJ of null !== (cJ = null === (eJ = JJ.parentElement) || void 0 === eJ ? void 0 : eJ.children) && void 0 !== cJ ? cJ : []) {
          var cJ, eJ;
          if (sJ !== JJ && sJ.matches(ic) && hc(sJ)) return sJ
        }
        return null
      },
      Rc = (JJ, ZJ, cJ, eJ) => Math.max(0, Math.max(JJ, cJ) - Math.min(ZJ, eJ)),
      Cc = (JJ, ZJ, cJ, eJ) => Math.max(0, Math.min(ZJ, eJ) - Math.max(JJ, cJ)),
      tc = (JJ, ZJ, cJ) => {
        const eJ = (JJ.left + JJ.right) / 2,
          sJ = (JJ.top + JJ.bottom) / 2,
          nJ = (ZJ.left + ZJ.right) / 2,
          WJ = (ZJ.top + ZJ.bottom) / 2;
        if ("Left" === cJ || "Right" === cJ) {
          const PJ = "Right" === cJ ? 1 : -1;
          return {
            forwardGap: "Right" === cJ ? ZJ.left - JJ.right : JJ.left - ZJ.right,
            centreForward: (nJ - eJ) * PJ,
            sidewaysGap: Rc(JJ.top, JJ.bottom, ZJ.top, ZJ.bottom),
            sidewaysOverlap: Cc(JJ.top, JJ.bottom, ZJ.top, ZJ.bottom),
            centreSideways: Math.abs(WJ - sJ),
            startSideways: Math.abs(ZJ.top - JJ.top),
            fromSidewaysSize: JJ.bottom - JJ.top,
            toSidewaysSize: ZJ.bottom - ZJ.top,
            toLength: ZJ.right - ZJ.left
          }
        }
        const PJ = "Down" === cJ ? 1 : -1;
        return {
          forwardGap: "Down" === cJ ? ZJ.top - JJ.bottom : JJ.top - ZJ.bottom,
          centreForward: (WJ - sJ) * PJ,
          sidewaysGap: Rc(JJ.left, JJ.right, ZJ.left, ZJ.right),
          sidewaysOverlap: Cc(JJ.left, JJ.right, ZJ.left, ZJ.right),
          centreSideways: Math.abs(nJ - eJ),
          startSideways: Math.abs(ZJ.left - JJ.left),
          fromSidewaysSize: JJ.right - JJ.left,
          toSidewaysSize: ZJ.right - ZJ.left,
          toLength: ZJ.bottom - ZJ.top
        }
      },
      gc = JJ => JJ.centreForward > .5 && JJ.forwardGap >= -JJ.toLength / 2,
      pc = JJ => {
        const ZJ = JJ.sidewaysOverlap > 0 ? 0 : 2 * JJ.fromSidewaysSize,
          cJ = JJ.fromSidewaysSize > 1.5 * JJ.toSidewaysSize ? JJ.startSideways : JJ.centreSideways;
        return Math.max(0, JJ.forwardGap) + 3 * JJ.sidewaysGap + ZJ + .1 * cJ
      },
      qc = (JJ, ZJ) => Cc(JJ.top, JJ.bottom, ZJ.top, ZJ.bottom) > 0 || ZJ.bottom - ZJ.top > ZJ.right - ZJ.left,
      jc = (JJ, ZJ, cJ, eJ, sJ, nJ) => {
        const WJ = sJ ? wc(JJ, ZJ, cJ, sJ) : new Set,
          PJ = Ac(JJ, ZJ, cJ, WJ);
        return PJ < 0 && WJ.size > 0 && nJ ? Ic(JJ, ZJ, cJ, nJ) : eJ && PJ >= 0 ? Lc(JJ, ZJ, cJ, eJ, PJ, WJ) : PJ
      },
      Ic = (JJ, ZJ, cJ, eJ) => {
        const sJ = new Set,
          nJ = Ac(JJ, ZJ, "Up", sJ) >= 0,
          WJ = Ac(JJ, ZJ, "Down", sJ) >= 0,
          PJ = new Set;
        return ZJ.forEach(((ZJ, cJ) => {
          const sJ = ZJ.top + ZJ.bottom < JJ.top + JJ.bottom;
          eJ[cJ] && !(sJ ? nJ : WJ) || PJ.add(cJ)
        })), Ac(JJ, ZJ, cJ, PJ)
      },
      wc = (JJ, ZJ, cJ, eJ) => {
        const sJ = new Set;
        return "Left" !== cJ && "Right" !== cJ || ZJ.forEach(((ZJ, cJ) => {
          eJ[cJ] && Cc(JJ.top, JJ.bottom, ZJ.top, ZJ.bottom) <= 0 && sJ.add(cJ)
        })), sJ
      },
      Lc = (JJ, ZJ, cJ, eJ, sJ, nJ) => {
        const WJ = tc(JJ, ZJ[sJ], cJ).forwardGap;
        let PJ = sJ,
          xJ = eJ[sJ],
          FJ = 1 / 0;
        return ZJ.forEach(((ZJ, iJ) => {
          const hJ = eJ[iJ];
          if (nJ.has(iJ) || hJ < xJ || hJ === xJ && PJ === sJ) return;
          const SJ = tc(JJ, ZJ, cJ);
          if (!gc(SJ) || SJ.forwardGap < 0 || SJ.forwardGap >= WJ) return;
          const RJ = pc(SJ);
          (hJ > xJ || RJ < FJ) && (PJ = iJ, xJ = hJ, FJ = RJ)
        })), PJ
      },
      Ac = (JJ, ZJ, cJ, eJ) => {
        let sJ = -1,
          nJ = 1 / 0;
        if (ZJ.forEach(((ZJ, WJ) => {
            const PJ = ((JJ, ZJ, cJ) => {
              const eJ = tc(JJ, ZJ, cJ);
              if (!gc(eJ)) return null;
              const sJ = Math.max(0, eJ.forwardGap);
              return eJ.sidewaysOverlap <= 0 && eJ.sidewaysGap > 2 * (sJ + 1) ? null : pc(eJ)
            })(JJ, ZJ, cJ);
            null !== PJ && PJ < nJ && !eJ.has(WJ) && (nJ = PJ, sJ = WJ)
          })), sJ < 0) return -1;
        const WJ = ZJ[sJ],
          PJ = tc(JJ, WJ, cJ).forwardGap;
        let xJ = PJ,
          FJ = sJ;
        return ZJ.forEach(((ZJ, nJ) => {
          if (nJ === sJ || eJ.has(nJ) || !((JJ, ZJ, cJ) => {
              const eJ = "Left" === cJ || "Right" === cJ,
                sJ = eJ ? Cc(JJ.top, JJ.bottom, ZJ.top, ZJ.bottom) : Cc(JJ.left, JJ.right, ZJ.left, ZJ.right),
                nJ = eJ ? Math.min(JJ.bottom - JJ.top, ZJ.bottom - ZJ.top) : Math.min(JJ.right - JJ.left, ZJ.right - ZJ.left);
              return sJ > 0 && sJ >= nJ / 2
            })(ZJ, WJ, cJ)) return;
          const iJ = tc(JJ, ZJ, cJ);
          gc(iJ) && iJ.forwardGap + iJ.toLength <= PJ + 1 && iJ.forwardGap < xJ && (xJ = iJ.forwardGap, FJ = nJ)
        })), FJ
      },
      bc = (JJ, ZJ) => {
        let cJ = -1,
          eJ = 1 / 0;
        return ZJ.forEach(((ZJ, sJ) => {
          const nJ = Math.max(ZJ.left - JJ.x, 0, JJ.x - ZJ.right),
            WJ = Math.max(ZJ.top - JJ.y, 0, JJ.y - ZJ.bottom),
            PJ = Math.hypot(nJ, WJ);
          PJ < eJ && (eJ = PJ, cJ = sJ)
        })), cJ
      },
      Ec = (JJ, ZJ) => {
        const cJ = Math.min(JJ.bottom - JJ.top, ZJ.bottom - ZJ.top) / 2;
        return Math.abs(JJ.top - ZJ.top) > cJ ? JJ.top - ZJ.top : JJ.left - ZJ.left
      },
      Hc = JJ => {
        let ZJ = -1;
        for (let cJ = 0; cJ < JJ.length; cJ++)(ZJ < 0 || Ec(JJ[cJ], JJ[ZJ]) < 0) && (ZJ = cJ);
        return ZJ
      };
    var ac = cJ(1805),
      vc = cJ(10008),
      zc = cJ(10017);
    const Qc = JJ => {
        if ("death" !== JJ || "inGame" !== xJ.d.get("gameState") || "off" === (0, SJ.g)().quickChat || null === (0, ac.c)()) return !1;
        const ZJ = (0, iJ.g)("chat");
        return ZJ !== (0, iJ.g)("menuConfirm") && ZJ !== (0, iJ.g)("menuBack")
      },
      Vc = new vc.d;
    var Gc = cJ(5036),
      kc = cJ(10020),
      dc = cJ(10026);
    const Mc = JJ => {
        let ZJ = null;
        for (const cJ of JJ.querySelectorAll("[data-pad-tabs]"))(0, TJ.l)(cJ) && (!ZJ || Number(cJ.dataset.padTabs) < Number(ZJ.dataset.padTabs)) && (ZJ = cJ);
        return ZJ
      },
      Yc = (JJ, ZJ, cJ, eJ) => {
        JJ.focusWhenFound((() => {
          const sJ = JJ.pickInitial(ZJ);
          if (sJ && !cJ.has(sJ) && (null === eJ || void 0 === eJ || !eJ.contains(sJ))) return sJ;
          const nJ = ((JJ, ZJ) => {
              const cJ = ZJ => JJ.getEnabledCandidates(ZJ).filter((JJ => !JJ.closest("[data-pad-tabs]")));
              for (const eJ of (0, TJ.f)(ZJ)) {
                const JJ = cJ(eJ);
                if (JJ.length > 0) return JJ
              }
              return cJ(ZJ)
            })(JJ, ZJ).filter((JJ => !cJ.has(JJ))),
            WJ = Hc(nJ.map((JJ => JJ.getBoundingClientRect())));
          return WJ >= 0 ? nJ[WJ] : null
        }), 3e3)
      },
      uc = (JJ, ZJ, cJ, eJ) => {
        var sJ;
        const nJ = ((JJ, ZJ) => {
          if (0 === JJ.length) return null;
          const cJ = JJ.findIndex((JJ => "true" === JJ.dataset.padSelected));
          return cJ < 0 ? ZJ > 0 ? JJ[0] : JJ[JJ.length - 1] : JJ[(cJ + ZJ + JJ.length) % JJ.length]
        })([...cJ.querySelectorAll("[data-pad-tab]")].filter((JJ => (0, TJ.l)(JJ) && !(0, TJ.o)(JJ))), eJ);
        if (!nJ) return;
        const WJ = null !== (sJ = null === JJ || void 0 === JJ ? void 0 : JJ.getFocused()) && void 0 !== sJ ? sJ : null,
          PJ = !(null === WJ || void 0 === WJ || !WJ.isConnected) && cJ.contains(WJ),
          xJ = JJ && !PJ ? new Set(JJ.getEnabledCandidates(ZJ)) : null;
        (0, DJ.e)(nJ), JJ && (xJ ? Yc(JJ, ZJ, xJ, cJ) : JJ.setFocus(nJ, {
          byUser: !0
        }))
      },
      Oc = JJ => {
        var ZJ;
        const cJ = kJ(null !== (ZJ = aJ(JJ, "x")) && void 0 !== ZJ ? ZJ : JJ),
          eJ = (0, TJ.c)(JJ).filter((JJ => !(0, TJ.o)(JJ))),
          sJ = eJ.filter((JJ => dJ(JJ.getBoundingClientRect(), cJ)));
        return (sJ.length > 0 ? sJ : eJ).sort(((JJ, ZJ) => Ec(JJ.getBoundingClientRect(), ZJ.getBoundingClientRect())))
      },
      Kc = (JJ, ZJ, cJ) => {
        const eJ = [...ZJ.querySelectorAll("[data-pad-row]")].filter(TJ.l),
          sJ = JJ.getFocused(),
          nJ = sJ ? eJ.findIndex((JJ => JJ.contains(sJ))) : -1;
        let WJ = 0,
          PJ = cJ > 0 ? 0 : eJ.length - 1;
        if (nJ >= 0 && sJ) WJ = Math.max(0, Oc(eJ[nJ]).indexOf(sJ)), PJ = nJ + cJ;
        else if (sJ) {
          const JJ = sJ.getBoundingClientRect(),
            ZJ = eJ.map((ZJ => {
              const eJ = ZJ.getBoundingClientRect();
              return cJ > 0 ? eJ.top >= JJ.top : eJ.bottom <= JJ.bottom
            }));
          PJ = cJ > 0 ? ZJ.indexOf(!0) : ZJ.lastIndexOf(!0)
        }
        for (let xJ = PJ; xJ >= 0 && xJ < eJ.length; xJ += cJ) {
          const ZJ = Oc(eJ[xJ]);
          if (ZJ.length > 0) return void JJ.setFocus(ZJ[Math.min(WJ, ZJ.length - 1)], {
            byUser: !0
          })
        }
      },
      lc = (JJ, ZJ, cJ) => {
        var eJ, sJ;
        const nJ = null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.getFocused()) && void 0 !== eJ ? eJ : null,
          WJ = null !== nJ && void 0 !== nJ && nJ.closest("[data-pad-row]") ? "x" : "y",
          PJ = null !== (sJ = nJ ? aJ(nJ, WJ, ZJ) : null) && void 0 !== sJ ? sJ : zJ(ZJ, WJ);
        if (!PJ) return;
        const xJ = nJ ? (0, DJ.z)(nJ) : null;
        if (GJ(PJ, WJ, cJ * ("y" === WJ ? PJ.clientHeight : PJ.clientWidth) * .85), !JJ || !xJ) return;
        const FJ = kJ(PJ),
          iJ = JJ.getEnabledCandidates(ZJ).filter((JJ => PJ.contains(JJ) && dJ(JJ.getBoundingClientRect(), FJ))),
          hJ = bc(xJ, iJ.map((JJ => JJ.getBoundingClientRect())));
        hJ >= 0 && JJ.setFocus(iJ[hJ], {
          scroll: !1,
          byUser: !0
        })
      };
    let Nc = null;
    const yc = (JJ, ZJ) => {
        var cJ, eJ;
        const sJ = ZJ.querySelector("[data-pad-friends-column]"),
          nJ = JJ.getFocused();
        if (!sJ || !nJ || !sJ.contains(nJ)) return !1;
        const WJ = JJ.getEnabledCandidates(ZJ).filter((JJ => !sJ.contains(JJ))),
          PJ = bc((0, DJ.z)(nJ), WJ.map((JJ => JJ.getBoundingClientRect()))),
          xJ = null === (cJ = Nc) || void 0 === cJ ? void 0 : cJ.deref();
        return JJ.setFocus(null !== xJ && void 0 !== xJ && xJ.isConnected ? xJ : null !== (eJ = WJ[PJ]) && void 0 !== eJ ? eJ : null, {
          byUser: !0
        }), !0
      },
      Dc = JJ => {
        const ZJ = (0, iJ.g)(JJ);
        return (0, CJ.H)(ZJ) || Fc.r.some((JJ => (0, iJ.g)(JJ) === ZJ)) ? null : ZJ
      },
      Bc = (JJ, ZJ) => {
        const cJ = Dc(ZJ);
        return null !== cJ && JJ.wasPressed(cJ)
      },
      rc = function(JJ, ZJ, cJ) {
        let eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const sJ = (JJ => {
            var ZJ, cJ;
            return null !== (ZJ = null === (cJ = Mc(JJ)) || void 0 === cJ ? void 0 : cJ.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== ZJ ? ZJ : null
          })(ZJ),
          nJ = JJ && sJ ? new Set(JJ.getEnabledCandidates(ZJ)) : null;
        (0, Wc.e)(), cJ === Pc.o.SETTINGS && (0, xc.j)(xJ.d.get("openEverythingMenuName")) ? xJ.d.set({
          openEverythingMenuName: cJ
        }) : (0, xc.p)((0, dc.d)("padMenuShortcut"), cJ, eJ), JJ && nJ && sJ && Yc(JJ, ZJ, nJ, sJ.closest("[data-pad-tabs]"))
      },
      mc = JJ => null !== JJ.closest(".Dropdown-root") || null !== JJ.querySelector(".Dropdown-root.is-open"),
      fc = JJ => null !== (0, kc.e)() && "popup" !== JJ.layer.kind && !Mc(JJ.root) && !mc(JJ.root),
      Xc = (0, tJ.b)(CJ.W),
      Uc = (0, tJ.b)(CJ.W),
      Tc = (JJ, ZJ, cJ) => {
        if (((JJ, ZJ) => {
            const cJ = (0, iJ.g)("chat");
            return Qc(ZJ) && JJ.isHeld(cJ) ? "hold" === Vc.update(JJ.wasPressed(cJ), JJ.isHeld(cJ), performance.now(), gJ.e[(0, SJ.g)().tapHoldTime].wheelMs) && (hJ.b.consumeButton(cJ), FJ.j.ph(zc.m), !0) : (Vc.release(), !1)
          })(ZJ, cJ.layer.kind)) return !0;
        const eJ = cJ.root;
        for (const [WJ, PJ] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (ZJ.wasPressed((0, iJ.g)(WJ))) {
            const ZJ = mc(eJ) ? null : Mc(eJ);
            if (ZJ) uc(JJ, eJ, ZJ, PJ);
            else if (fc(cJ)) {
              var sJ;
              const ZJ = JJ ? new Set(JJ.getEnabledCandidates(eJ)) : null;
              null !== (sJ = (0, kc.e)()) && void 0 !== sJ && sJ(PJ) && JJ && ZJ && Yc(JJ, eJ, ZJ, null)
            } else JJ && Kc(JJ, eJ, PJ);
            return !0
          } for (const [WJ, PJ, xJ] of [
            ["menuPageUp", -1, Xc],
            ["menuPageDown", 1, Uc]
          ]) {
          const cJ = (0, iJ.g)(WJ);
          if (ZJ.wasPressed(cJ) && xJ.reset(), xJ.update(ZJ.isHeld(cJ), performance.now())) return lc(JJ, eJ, PJ), !0
        }
        const nJ = "popup" === cJ.layer.kind;
        return Bc(ZJ, "pause") ? (nJ || (0, xc.m)() && "menu" !== cJ.layer.kind || rc(JJ, eJ, (0, xc.m)() ? Pc.o.SETTINGS : (0, Gc.b)()), !0) : !!Bc(ZJ, "leaderboard") && ("home" === cJ.layer.kind ? (JJ => {
          const ZJ = [...JJ.querySelectorAll("[data-pad-notifications]")].find(TJ.l);
          ZJ && (0, DJ.e)(ZJ)
        })(eJ) : nJ || rc(JJ, eJ, Pc.o.LOBBY_LEADERBOARD, "inGame" === xJ.d.get("gameState")), !0)
      },
      oc = (JJ, ZJ, cJ) => {
        if (Tc(JJ, ZJ, cJ)) return !0;
        const eJ = "home" === cJ.layer.kind;
        if (ZJ.wasPressed((0, iJ.g)("menuSecondary"))) {
          const ZJ = JJ.getFocused(),
            sJ = ZJ ? Sc(ZJ) : null;
          if (sJ) return (0, DJ.e)(sJ), !0;
          if (eJ) {
            const ZJ = cJ.root.querySelector("[data-pad-search] input");
            return ZJ && (0, TJ.m)(ZJ, cJ.root) ? (JJ.setFocus(ZJ, {
              byUser: !0
            }), (0, DJ.e)(ZJ)) : xJ.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!eJ || !Bc(ZJ, "inventory")) && (((JJ, ZJ) => {
          var cJ, eJ;
          const sJ = ZJ.querySelector("[data-pad-friends-column]");
          if (!sJ || !(0, TJ.l)(sJ)) return void(0, xc.p)((0, dc.d)("padMenuShortcut"), Pc.o.SOCIAL);
          if (yc(JJ, ZJ)) return;
          const nJ = null !== (cJ = null === (eJ = sJ.querySelector("[data-pad-friends-start]")) || void 0 === eJ ? void 0 : eJ.getBoundingClientRect().top) && void 0 !== cJ ? cJ : -1 / 0,
            WJ = JJ.getEnabledCandidates(sJ),
            PJ = WJ.filter((JJ => JJ.getBoundingClientRect().top >= nJ)),
            xJ = PJ.length > 0 ? PJ : WJ,
            FJ = Hc(xJ.map((JJ => JJ.getBoundingClientRect())));
          JJ.setFocus(FJ >= 0 ? xJ[FJ] : null, {
            byUser: !0
          })
        })(JJ, cJ.root), !0)
      },
      Je = JJ => {
        var ZJ, cJ, eJ;
        const sJ = (0, DJ.A)(JJ);
        if (null !== sJ) return sJ;
        const nJ = (null !== (ZJ = null !== (cJ = null !== (eJ = JJ.getAttribute("aria-label")) && void 0 !== eJ ? eJ : JJ.getAttribute("title")) && void 0 !== cJ ? cJ : JJ.textContent) && void 0 !== ZJ ? ZJ : "").replace(/\s+/g, " ").trim();
        return nJ ? `${JJ.tagName}:${nJ.slice(0,100)}` : null
      };
    class Ze {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(JJ) {
        const ZJ = this.history.indexOf(JJ);
        if (ZJ >= 0) {
          for (const JJ of this.history.splice(ZJ + 1)) this.remembered.delete(JJ);
          return !0
        }
        return this.remembered.delete(JJ), this.history.push(JJ), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(JJ) {
        this.remembered.delete(JJ);
        const ZJ = this.history.indexOf(JJ);
        ZJ >= 0 && this.history.splice(ZJ, 1)
      }
      remember(JJ, ZJ, cJ, eJ) {
        const sJ = Je(ZJ),
          nJ = (0, DJ.A)(ZJ),
          WJ = null !== nJ && ((JJ, ZJ) => {
            let cJ = 0;
            for (const eJ of JJ.querySelectorAll("[data-pad-key], [href]"))
              if ((eJ.getAttribute("data-pad-key") === ZJ || eJ.getAttribute("href") === ZJ) && (cJ++, cJ > 1)) return !0;
            return !1
          })(cJ, nJ) ? Math.max(0, this.twins(eJ(), nJ).indexOf(ZJ)) : 0;
        this.remembered.set(JJ, {
          element: new WeakRef(ZJ),
          identity: sJ,
          ordinal: WJ
        })
      }
      has(JJ) {
        return this.remembered.has(JJ)
      }
      recall(JJ, ZJ) {
        var cJ, eJ;
        const sJ = this.remembered.get(JJ);
        if (!sJ) return null;
        const nJ = sJ.element.deref();
        if (nJ && ZJ.includes(nJ)) return nJ;
        if (null === sJ.identity) return null;
        const WJ = this.twins(ZJ, sJ.identity);
        return null !== (cJ = null !== (eJ = WJ[sJ.ordinal]) && void 0 !== eJ ? eJ : WJ[0]) && void 0 !== cJ ? cJ : null
      }
      twins(JJ, ZJ) {
        return JJ.filter((JJ => Je(JJ) === ZJ))
      }
    }
    var ce = cJ(1308);
    const ee = JJ => {
        const ZJ = [];
        let cJ = JJ;
        for (; cJ && cJ !== document.body;) {
          const JJ = getComputedStyle(cJ).zIndex;
          "auto" !== JJ && ZJ.push(Number(JJ) || 0), cJ = cJ.parentElement
        }
        return ZJ.reverse()
      },
      se = (JJ, ZJ) => {
        const cJ = ((JJ, ZJ) => {
          const cJ = Math.max(JJ.length, ZJ.length);
          for (let nJ = 0; nJ < cJ; nJ++) {
            var eJ, sJ;
            const cJ = (null !== (eJ = JJ[nJ]) && void 0 !== eJ ? eJ : 0) - (null !== (sJ = ZJ[nJ]) && void 0 !== sJ ? sJ : 0);
            if (0 !== cJ) return cJ
          }
          return 0
        })(ee(JJ), ee(ZJ));
        if (0 !== cJ) return cJ > 0;
        if (JJ.contains(ZJ)) return !1;
        if (ZJ.contains(JJ)) return !0;
        const eJ = JJ.compareDocumentPosition(ZJ);
        return !!(eJ & Node.DOCUMENT_POSITION_PRECEDING) || !(eJ & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      ne = (JJ, ZJ) => {
        var cJ;
        return null !== (cJ = se(JJ.root, ZJ.root)) && void 0 !== cJ ? cJ : JJ.order > ZJ.order
      },
      We = (JJ, ZJ) => ZJ.some((ZJ => !ZJ.contains(JJ) && !JJ.contains(ZJ) && !0 === se(ZJ, JJ)));
    let Pe = null,
      xe = null,
      Fe = -1;
    const ie = () => {
        var JJ;
        const ZJ = null === (JJ = document.timeline) || void 0 === JJ ? void 0 : JJ.currentTime,
          cJ = "number" === typeof ZJ ? ZJ : null;
        if (null !== cJ && cJ === xe && Fe === (0, ce.b)()) return Pe;
        let eJ = null;
        const sJ = [],
          nJ = [...document.querySelectorAll("[data-pad-covers]")].filter(TJ.l);
        for (const WJ of (0, ce.d)()) {
          const JJ = WJ.getRoot(),
            ZJ = !!JJ && (0, TJ.l)(JJ) && !We(JJ, nJ);
          if (WJ.shown && !ZJ && sJ.push(WJ), WJ.shown = ZJ, !JJ || !ZJ) continue;
          const cJ = {
            layer: WJ,
            root: JJ,
            order: WJ.order
          };
          eJ && !ne(cJ, eJ) || (eJ = cJ)
        }
        Pe = eJ, xe = cJ, Fe = (0, ce.b)();
        for (const WJ of sJ)(0, ce.g)(WJ);
        return Pe
      },
      he = () => {
        const JJ = ie();
        return !(null === JJ || void 0 === JJ || !JJ.layer.close) && (JJ.layer.close(), xe = null, !0)
      },
      Se = () => {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = ie()) || void 0 === ZJ ? void 0 : ZJ.root) && void 0 !== JJ ? JJ : null
      },
      Re = JJ => JJ ? {
        ...JJ,
        root: Se()
      } : null;
    let Ce = null,
      te = null,
      ge = (0, SJ.g)().menuNavigation,
      pe = null;
    const qe = new wJ;
    let je = null;
    FJ.j.subscribe(SJ.d, (() => {
      const JJ = (0, SJ.g)().menuNavigation;
      JJ !== ge && (ge = JJ, Ce = null, te = null)
    }));
    const Ie = () => {
        var JJ;
        return null !== (JJ = Ce) && void 0 !== JJ ? JJ : (0, SJ.g)().menuNavigation
      },
      we = JJ => {
        if (Ee()) {
          if (pe = Re(JJ), "hybrid" === Ie()) return qe.lock(), void(te = te ? null : Se());
          Ce = "focus" === Ie() ? "cursor" : "focus"
        }
      },
      Le = () => {
        const JJ = pe;
        return pe = null, JJ
      };
    let Ae = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const be = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const cJ = Ae.root === JJ,
          eJ = cJ ? Ae.firstSeenMs : ZJ,
          sJ = Ae.has || ZJ - eJ > 1e3;
        return (!cJ || !sJ || ZJ - Ae.atMs > 250) && (Ae = {
          root: JJ,
          firstSeenMs: eJ,
          atMs: ZJ,
          has: (0, TJ.h)(JJ)
        }), Ae.has
      },
      Ee = () => {
        const JJ = Se();
        return null !== JJ && be(JJ)
      },
      He = () => {
        const JJ = ie();
        return te && (null === JJ || void 0 === JJ ? void 0 : JJ.root) !== te && (te = null), (JJ => {
          let {
            mode: ZJ,
            hasLayer: cJ,
            hasCandidates: eJ,
            hybridCursorEngaged: sJ
          } = JJ;
          return cJ ? "cursor" !== ZJ && eJ() ? "hybrid" === ZJ && sJ ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Ie(),
          hasLayer: null !== JJ,
          hasCandidates: () => null !== JJ && be(JJ.root),
          hybridCursorEngaged: null !== te
        })
      },
      ae = () => "hybrid" === Ie() && Ee(),
      ve = "pad-focused";
    var ze = cJ(5361),
      Qe = cJ(6030);
    const Ve = "[data-pad-destructive]",
      Ge = `${Ve}, [data-pad-back]`,
      ke = JJ => ({
        rect: JJ.getBoundingClientRect(),
        destructive: JJ.matches(Ve),
        closes: null !== JJ.closest("[data-pad-close-button]"),
        unavailable: JJ.matches("[data-pad-unavailable]")
      }),
      de = JJ => {
        let {
          destructive: ZJ,
          closes: cJ,
          unavailable: eJ
        } = JJ;
        return ZJ ? cJ ? 2 : 3 : eJ ? 1 : 0
      },
      Me = JJ => {
        let ZJ = -1;
        for (let cJ = 0; cJ < JJ.length; cJ++) {
          if (ZJ < 0) {
            ZJ = cJ;
            continue
          }
          const eJ = JJ[cJ],
            sJ = JJ[ZJ];
          de(eJ) === de(sJ) ? Ec(eJ.rect, sJ.rect) < 0 && (ZJ = cJ) : de(eJ) < de(sJ) && (ZJ = cJ)
        }
        return ZJ
      },
      Ye = "[data-pad-tabs]",
      ue = "[data-pad-tab]",
      Oe = (JJ, ZJ) => {
        const cJ = JJ.querySelector(`${ue}[data-pad-selected='true']`);
        return cJ && ZJ.includes(cJ) ? cJ : null
      },
      Ke = (JJ, ZJ) => {
        let cJ = ZJ;
        for (let eJ = ZJ.parentElement; eJ && !eJ.contains(JJ); eJ = eJ.parentElement) cJ = eJ;
        return cJ
      };
    class le {
      constructor() {
        this.contentReturn = null
      }
      redirect(JJ, ZJ, cJ, eJ) {
        var sJ, nJ;
        const WJ = JJ.closest(Ye),
          PJ = ZJ.closest(Ye);
        var xJ;
        if (PJ && PJ !== WJ) return WJ || (this.contentReturn = new WeakRef(JJ)), null !== (xJ = Oe(PJ, cJ)) && void 0 !== xJ ? xJ : ZJ;
        if (!WJ || PJ) return ZJ;
        const FJ = Ke(JJ, ZJ),
          iJ = null === (sJ = this.contentReturn) || void 0 === sJ ? void 0 : sJ.deref();
        return iJ && FJ.contains(iJ) && cJ.includes(iJ) ? iJ : null !== (nJ = this.pickRegionStart(FJ, aJ(ZJ, "y", eJ), cJ)) && void 0 !== nJ ? nJ : ZJ
      }
      findTabContent(JJ, ZJ, cJ) {
        const eJ = JJ.closest(Ye);
        if (!eJ || !JJ.matches(ue) || eJ.contains(ZJ)) return null;
        const sJ = ZJ.closest(Ye);
        if (sJ && Number(sJ.dataset.padTabs) <= Number(eJ.dataset.padTabs)) return null;
        const nJ = Ke(JJ, ZJ);
        return cJ.some((JJ => nJ.contains(JJ) && !JJ.closest(Ge))) || !ZJ.closest(Ge) ? nJ : null
      }
      pickContentStart(JJ, ZJ, cJ) {
        return this.contentReturn = null, this.pickRegionStart(JJ, aJ(JJ, "y", cJ), ZJ)
      }
      pickReplacedContentStart(JJ, ZJ, cJ, eJ) {
        if (!ZJ.contains(JJ)) return null;
        const sJ = Ke(ZJ, JJ),
          nJ = cJ.filter((JJ => ZJ.contains(JJ) && !sJ.contains(JJ) && !JJ.closest(Ge)));
        return 0 === nJ.length ? null : (this.contentReturn = null, this.pickRegionStart(ZJ, aJ(nJ[0], "y", eJ), nJ))
      }
      backToStrip(JJ, ZJ, cJ) {
        if (JJ.closest(Ye)) return null;
        const eJ = Mc(cJ);
        for (const sJ of cJ.querySelectorAll(Ye)) {
          if (Number(sJ.dataset.padTabs) <= 1 || sJ === eJ) continue;
          const nJ = Oe(sJ, ZJ),
            WJ = nJ ? Ke(JJ, sJ).parentElement : null;
          if (nJ && WJ && WJ !== cJ && cJ.contains(WJ)) return this.contentReturn = new WeakRef(JJ), nJ
        }
        return null
      }
      pickRegionStart(JJ, ZJ, cJ) {
        const eJ = kJ(ZJ),
          sJ = JJ => {
            const ZJ = cJ.filter((ZJ => JJ.contains(ZJ) && !ZJ.closest(Ye) && dJ(ZJ.getBoundingClientRect(), eJ))),
              sJ = Me(ZJ.map(ke));
            return sJ >= 0 ? ZJ[sJ] : null
          };
        for (const nJ of (0, TJ.f)(JJ)) {
          const JJ = sJ(nJ);
          if (JJ) return JJ
        }
        for (const nJ of JJ.querySelectorAll(Ye)) {
          const JJ = Oe(nJ, cJ);
          if (JJ) return JJ
        }
        return sJ(JJ)
      }
    }
    const Ne = "[data-pad-default-focus], .Dropdown-option.is-selected",
      ye = ".Dropdown-root.is-open > .Dropdown-menu",
      De = "[data-pad-no-step-in]",
      Be = "[data-pad-tabs]",
      re = "[data-pad-press-area]",
      me = JJ => {
        let ZJ = JJ;
        for (let cJ = 0; ZJ && cJ <= 4; cJ++, ZJ = ZJ.parentElement) {
          const cJ = ZJ.querySelector(".CircleInfo");
          if (cJ) return ZJ === JJ || ZJ.querySelectorAll(TJ.b).length <= 1 ? cJ : null;
          if (ZJ !== JJ && ZJ.querySelectorAll(TJ.b).length > 1) return null
        }
        return null
      },
      fe = (JJ, ZJ, cJ) => {
        (0, DJ.q)(JJ, ZJ, cJ);
        const eJ = null !== JJ && void 0 !== JJ && JJ.isConnected ? me(JJ) : null,
          sJ = me(ZJ);
        eJ !== sJ && (0, DJ.q)(eJ, sJ, sJ ? (0, DJ.z)(sJ) : cJ, {
          leaveBelow: JJ,
          enterBelow: ZJ
        })
      },
      Xe = JJ => JJ.getBoundingClientRect(),
      Ue = (JJ, ZJ, cJ) => {
        const eJ = new Set(cJ);
        for (let sJ = JJ; sJ; sJ = sJ === ZJ ? null : sJ.parentElement)
          if (eJ.has(sJ)) return sJ;
        return null
      },
      Te = (JJ, ZJ) => !JJ.root || JJ.root === ZJ || ZJ.matches(ye) && JJ.root.contains(ZJ);
    const oe = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Ze, this.tabStripNav = new le, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, tJ.b)(CJ.w), this.dpadRepeats = new Map(CJ.D.map((JJ => [JJ, (0, tJ.b)(CJ.E)]))), this.stickRepeat = new CJ.d((0, tJ.b)(CJ._)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const JJ = hJ.b.register({
            name: "focus",
            isActive: () => (0, RJ.h)() && "focus" === He(),
            onFrame: JJ => {
              this.onFrame(JJ)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: JJ => (0, hJ.e)(JJ) || JJ === (0, iJ.g)("menuConfirm") && (0, DJ.F)((0, RJ.c)())
          }),
          ZJ = (0, ce.j)((JJ => {
            const ZJ = (0, ce.o)(JJ);
            null === JJ.memoryKey && this.memory.forget(ZJ), ZJ === this.layerKey && (this.layerKey = null)
          }));
        let cJ = -1 / 0;
        const eJ = WJ.f.onFrame((JJ => {
            (0, RJ.h)() || JJ.timestampMs - cJ < 100 || (cJ = JJ.timestampMs, ie())
          })),
          sJ = JJ => {
            JJ.isTrusted && JJ.target instanceof Element && WJ.f.getActivePad() && this.noteChosenStop(JJ.target)
          };
        return document.addEventListener("click", sJ, !0), () => {
          JJ(), ZJ(), eJ(), document.removeEventListener("click", sJ, !0), this.deactivate()
        }
      }
      noteChosenStop(JJ) {
        var ZJ, cJ;
        const eJ = ie();
        if (!eJ || !eJ.root.contains(JJ)) return;
        const sJ = null !== (ZJ = null === (cJ = JJ.closest(".Dropdown-root")) || void 0 === cJ ? void 0 : cJ.querySelector(".Dropdown-control")) && void 0 !== ZJ ? ZJ : JJ,
          nJ = Ue(sJ, eJ.root, this.getEnabledCandidates(eJ.root));
        if (!nJ) return;
        const WJ = (0, ce.o)(eJ.layer);
        WJ === this.layerKey && eJ.root === this.layerRoot || this.beginLayer(eJ, WJ), this.wasActive ? this.setFocus(nJ, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = nJ, this.lastFocusedCentre = (0, DJ.z)(nJ), this.rememberFocus(nJ), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
      deactivate() {
        var JJ;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const JJ of this.dpadRepeats.values()) JJ.reset();
          this.stickRepeat.reset(), null !== (JJ = this.focused) && void 0 !== JJ && JJ.isConnected && fe(this.focused, null, (0, DJ.z)(this.focused)), this.notify()
        }
      }
      setFocus(JJ) {
        var ZJ;
        let {
          scroll: cJ = !0,
          byUser: eJ = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (eJ && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), JJ === this.focused) return;
        const sJ = null !== (ZJ = this.focused) && void 0 !== ZJ && ZJ.isConnected ? this.focused : null;
        if (this.focused = JJ, JJ) {
          cJ && (JJ.classList.add(ve), JJ.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), eJ && ((JJ, ZJ) => {
            const cJ = ZJ.closest("[data-pad-friends-column]");
            cJ && JJ && !cJ.contains(JJ) && (Nc = new WeakRef(JJ))
          })(sJ, JJ);
          const ZJ = (0, DJ.z)(JJ);
          this.lastFocusedCentre = ZJ, this.movedInLayer && this.rememberFocus(JJ), fe(sJ, JJ, ZJ), "false" === JJ.getAttribute("aria-pressed") && JJ.closest("[data-pad-select-on-focus]") && (0, DJ.e)(JJ)
        } else sJ && fe(sJ, null, (0, DJ.z)(sJ));
        this.notify()
      }
      rememberFocus(JJ) {
        const ZJ = this.layerRoot;
        this.layerKey && ZJ && this.memory.remember(this.layerKey, JJ, ZJ, (() => this.getEnabledCandidates(ZJ)))
      }
      noteCursorActivation(JJ) {
        const ZJ = ie();
        if (!ZJ || !ZJ.root.contains(JJ)) return;
        const cJ = this.getEnabledCandidates(ZJ.root),
          eJ = new Set(cJ);
        let sJ = JJ;
        for (; sJ && !eJ.has(sJ);) sJ = sJ === ZJ.root ? null : sJ.parentElement;
        if (!(sJ instanceof HTMLElement)) return;
        const nJ = (0, ce.o)(ZJ.layer);
        this.memory.enter(nJ), this.memory.remember(nJ, sJ, ZJ.root, (() => cJ))
      }
      notePageEnteredByCursor(JJ) {
        return this.memory.enter(JJ)
      }
      recallStop(JJ, ZJ) {
        return this.findRemembered(JJ, ZJ)
      }
      focusWhenFound(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: JJ,
          untilMs: performance.now() + ZJ,
          holdWhile: cJ
        }
      }
      getEnabledCandidates(JJ) {
        return (0, TJ.c)(JJ).filter((JJ => !(0, TJ.o)(JJ)))
      }
      onFrame(JJ) {
        var ZJ;
        const cJ = ie();
        if (!cJ) return;
        const eJ = null !== (ZJ = this.findOpenDropdown(cJ)) && void 0 !== ZJ ? ZJ : cJ,
          sJ = performance.now(),
          nJ = (0, ce.o)(eJ.layer);
        if (nJ !== this.layerKey || eJ.root !== this.layerRoot) {
          const ZJ = this.focused;
          if (null !== this.layerKey && eJ.root === this.layerRoot && ZJ && (0, TJ.m)(ZJ, eJ.root)) this.continueLayer(nJ, ZJ), this.wasActive || this.resume(eJ.root, sJ);
          else {
            const ZJ = !this.wasActive && !JJ.wokeDevice,
              WJ = "death" === this.layerKind || ZJ,
              PJ = this.enterLayer(eJ, nJ);
            "popup" !== eJ.layer.kind || eJ !== cJ || PJ ? "menu" === eJ.layer.kind && WJ && "inGame" === xJ.d.get("gameState") && !(0, Wc.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = sJ + ze.e) : (this.pressGuardExtends = ZJ, this.pressGuardUntilMs = sJ + (ZJ ? ze.e : WJ ? 500 : 250))
          }
        } else this.wasActive || this.resume(eJ.root, sJ);
        if (this.layerKind = eJ.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), JJ.wokeDevice && this.focusPointedStop(eJ.root), this.validateFocus(eJ, sJ), sJ < this.pressGuardUntilMs && this.pressGuardExtends && (JJ.wasPressed((0, iJ.g)("menuConfirm")) || JJ.wasPressed((0, iJ.g)("menuBack"))) && (this.pressGuardUntilMs = sJ + ze.e), sJ >= this.pressGuardUntilMs && this.handleButtons(JJ, eJ)) return;
        const WJ = "hybrid" === Ie();
        if (WJ && (JJ => {
            const ZJ = Se();
            return ZJ !== je && (je = ZJ, qe.lock()), qe.update(JJ, (0, SJ.g)().moveDeadzone)
          })(JJ.leftStick)) return PJ = this.getHandoff(), pe = Re(PJ), te = Se(), void hJ.b.handOffHeldInput();
        var PJ;
        this.handleDirections(JJ, eJ, sJ, !WJ), this.handleScroll(JJ, eJ)
      }
      findOpenDropdown(JJ) {
        const ZJ = JJ.root.querySelector(ye);
        if (!ZJ || !(0, TJ.l)(ZJ)) return null;
        let cJ = this.dropdownLayers.get(ZJ);
        return cJ || (this.dropdownLayerCounter++, cJ = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: JJ.layer.kind,
          getRoot: () => ZJ,
          close: () => {
            (0, DJ.l)(ZJ)
          },
          memoryKey: null
        }, this.dropdownLayers.set(ZJ, cJ)), {
          layer: cJ,
          root: ZJ,
          order: JJ.order
        }
      }
      focusPointedStop(JJ) {
        const ZJ = (0, RJ.c)(),
          cJ = ZJ ? document.elementFromPoint(ZJ.x, ZJ.y) : null;
        if (!cJ || !JJ.contains(cJ)) return;
        const eJ = Ue(cJ, JJ, this.getEnabledCandidates(JJ));
        eJ && this.setFocus(eJ, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(JJ, ZJ) {
        const cJ = this.beginLayer(JJ, ZJ),
          eJ = Le();
        return eJ && Te(eJ, JJ.root) ? (this.takeOver(JJ.root, eJ, this.enteredLayerAtMs), cJ) : (this.restoreLayerFocus(JJ.root, cJ), cJ)
      }
      beginLayer(JJ, ZJ) {
        return this.layerKey = ZJ, this.layerRoot = JJ.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(ZJ)
      }
      restoreLayerFocus(JJ, ZJ) {
        const cJ = ZJ && this.layerKey ? this.findRemembered(JJ, this.layerKey) : null;
        this.restoredFromMemory = null !== cJ, this.setFocus(null !== cJ && void 0 !== cJ ? cJ : this.pickInitial(JJ, {
          waitForContent: !0
        }))
      }
      continueLayer(JJ, ZJ) {
        this.layerKey = JJ;
        const cJ = this.memory.enter(JJ);
        this.restoreOnFocusLoss = cJ, this.movedInLayer && !cJ && this.rememberFocus(ZJ)
      }
      resume(JJ, ZJ) {
        var cJ;
        const eJ = Le();
        eJ && Te(eJ, JJ) ? this.takeOver(JJ, eJ, ZJ) : null !== (cJ = this.focused) && void 0 !== cJ && cJ.isConnected && fe(null, this.focused, (0, DJ.z)(this.focused))
      }
      pickPreferred(JJ) {
        var ZJ;
        return null !== (ZJ = this.layerKey ? this.findRemembered(JJ, this.layerKey) : null) && void 0 !== ZJ ? ZJ : this.pickInitial(JJ, {
          waitForContent: !0
        })
      }
      findRemembered(JJ, ZJ) {
        return this.memory.has(ZJ) ? this.memory.recall(ZJ, this.getEnabledCandidates(JJ)) : null
      }
      getHandoff() {
        var JJ, ZJ, cJ;
        const eJ = null !== (JJ = this.focused) && void 0 !== JJ && JJ.isConnected ? this.focused : null,
          sJ = null !== (ZJ = this.layerRoot) && void 0 !== ZJ && ZJ.isConnected ? this.layerRoot : null;
        return {
          point: eJ ? (0, DJ.z)(eJ) : null !== (cJ = this.lastFocusedCentre) && void 0 !== cJ ? cJ : this.getLayerStartPoint(sJ),
          element: eJ,
          direction: null
        }
      }
      getLayerStartPoint(JJ) {
        if (!JJ) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const ZJ = this.pickInitial(JJ, {
          includeDisabled: !0
        });
        return (0, DJ.z)(null !== ZJ && void 0 !== ZJ ? ZJ : JJ)
      }
      takeOver(JJ, ZJ, cJ) {
        const {
          element: eJ,
          direction: sJ,
          point: nJ
        } = ZJ, WJ = eJ instanceof HTMLElement && (0, TJ.m)(eJ, JJ) ? eJ : null;
        if (!sJ) {
          const ZJ = this.focused;
          return WJ ? this.setFocus(WJ, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(JJ, nJ), void(this.focused && this.focused === ZJ && this.focused.isConnected && fe(null, this.focused, (0, DJ.z)(this.focused)))
        }
        if (this.dpadRepeats.get(sJ).update(!0, cJ), WJ) return this.setFocus(WJ, {
          scroll: !1,
          byUser: !0
        }), void this.move(JJ, sJ, cJ, !0);
        const PJ = this.getEnabledCandidates(JJ),
          xJ = PJ.map(Xe),
          FJ = jc(new DOMRect(nJ.x, nJ.y, 0, 0), xJ, sJ),
          iJ = FJ >= 0 ? FJ : bc(nJ, xJ);
        this.setFocus(iJ >= 0 ? PJ[iJ] : this.pickInitial(JJ), {
          byUser: !0
        })
      }
      focusNearest(JJ, ZJ) {
        const cJ = this.getEnabledCandidates(JJ),
          eJ = bc(ZJ, cJ.map(Xe));
        this.setFocus(eJ >= 0 ? cJ[eJ] : this.pickInitial(JJ), {
          byUser: !0
        })
      }
      pickDefault(JJ) {
        let {
          includeDisabled: ZJ = !1,
          exclude: cJ = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eJ = [...JJ.querySelectorAll(Ne)].filter((eJ => (null === cJ || void 0 === cJ || !cJ.has(eJ)) && (ZJ ? (0, TJ.r)(eJ, JJ) : (0, TJ.m)(eJ, JJ)))),
          sJ = Me(eJ.map(ke));
        return sJ >= 0 ? eJ[sJ] : null
      }
      pickNewAreaStart(JJ, ZJ) {
        const cJ = [...JJ.querySelectorAll(re)].filter(TJ.l);
        for (const eJ of [...(0, TJ.f)(JJ), ...cJ]) {
          if (ZJ.has(eJ)) continue;
          const JJ = this.getEnabledCandidates(eJ),
            cJ = Me(JJ.map(ke));
          if (cJ >= 0) return JJ[cJ]
        }
        return null
      }
      pickInitial(JJ) {
        let {
          includeDisabled: ZJ = !1,
          waitForContent: cJ = !1,
          enteredAtMs: eJ = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sJ = this.pickDefault(JJ, {
          includeDisabled: ZJ
        });
        if (sJ) return sJ;
        const nJ = JJ => ZJ ? (0, TJ.c)(JJ) : this.getEnabledCandidates(JJ);
        let WJ = [];
        for (const SJ of (0, TJ.f)(JJ))
          if (WJ = nJ(SJ), WJ.length > 0) break;
        if (0 === WJ.length) {
          if (cJ && performance.now() - eJ < 1e4 && (0, TJ.j)(JJ)) return null;
          WJ = nJ(JJ)
        }
        const PJ = WJ.map(Xe),
          xJ = kJ(null),
          FJ = WJ.filter(((JJ, ZJ) => dJ(PJ[ZJ], xJ))),
          iJ = FJ.length > 0 ? FJ : WJ,
          hJ = Me(iJ.map(ke));
        return hJ >= 0 ? iJ[hJ] : null
      }
      validateFocus(JJ, ZJ) {
        if (this.pendingFocus) {
          var cJ, eJ;
          const sJ = this.pendingFocus.find();
          if (sJ && (0, TJ.m)(sJ, JJ.root)) return this.pendingFocus = null, void this.setFocus(sJ, {
            byUser: !0
          });
          ZJ > this.pendingFocus.untilMs && (null === (cJ = (eJ = this.pendingFocus).holdWhile) || void 0 === cJ || !cJ.call(eJ)) && (this.pendingFocus = null)
        }
        const sJ = this.focused,
          nJ = !!sJ && (0, TJ.m)(sJ, JJ.root);
        if (!(!nJ && sJ && sJ === this.lastActivated && ZJ - this.lastActivatedAtMs < 5e3 && JJ.root.contains(sJ) && (0, TJ.l)(sJ) && (0, TJ.o)(sJ))) {
          if (!nJ && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = ZJ, void this.restoreLayerFocus(JJ.root, !0);
          if ((!nJ || !this.movedInLayer && !this.scrolledInLayer) && !(ZJ - this.lastRefocusCheckMs < (nJ ? 200 : 50)))
            if (this.lastRefocusCheckMs = ZJ, nJ) {
              const cJ = ZJ - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(JJ.root) : null,
                eJ = null !== cJ && void 0 !== cJ ? cJ : this.restoredFromMemory ? null : this.pickDefault(JJ.root);
              eJ && eJ !== sJ && this.setFocus(eJ)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const ZJ = this.pendingFocus;
                return this.focusNearest(JJ.root, this.lastFocusedCentre), void(this.pendingFocus = ZJ)
              }
              this.setFocus(this.pickPreferred(JJ.root))
            }
        }
      }
      handleButtons(JJ, ZJ) {
        if (JJ.wasPressed((0, iJ.g)("menuToggleCursor"))) return we(this.getHandoff()), !0;
        if (JJ.wasPressed((0, iJ.g)("menuBack"))) {
          const JJ = (0, DJ.l)(ZJ.root);
          return JJ ? this.setFocus(JJ, {
            byUser: !0
          }) : yc(this, ZJ.root) || ((0, DJ.g)(ZJ.root) ? this.returnToOpener(ZJ.root) : this.backToStrip(ZJ.root) || he()), !0
        }
        const cJ = (0, iJ.g)("menuConfirm");
        var eJ, sJ;
        JJ.wasPressed(cJ) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (eJ = null === (sJ = this.focused) || void 0 === sJ ? void 0 : sJ.getAttribute("data-pad-repeat")) && void 0 !== eJ ? eJ : null, this.confirmRepeated = JJ.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (JJ.wasReleased(cJ)) {
          const JJ = this.confirmPressedOn;
          if (this.confirmPressedOn = null, JJ && !this.confirmRepeated && JJ === this.focused && JJ.isConnected && !(0, TJ.o)(JJ)) {
            const cJ = JJ.matches("[data-pad-tab]") ? JJ.closest(Be) : null;
            cJ ? this.enterTab(JJ, cJ, ZJ.root, performance.now()) : this.activate(JJ)
          }
          return !0
        }
        return this.repeatConfirm(JJ, cJ), oc(this, JJ, ZJ)
      }
      repeatConfirm(JJ, ZJ) {
        const cJ = this.confirmPressedOn;
        cJ && null !== this.confirmRepeatKey && JJ.isHeld(ZJ) && (cJ === this.focused && cJ.isConnected && !(0, TJ.o)(cJ) && cJ.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? cJ.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(cJ)) : this.confirmRepeatKey = null)
      }
      backToStrip(JJ) {
        const ZJ = this.focused;
        if (!(0, SJ.g)().menuBackToCategories) return !1;
        const cJ = null !== ZJ && void 0 !== ZJ && ZJ.isConnected ? this.tabStripNav.backToStrip(ZJ, this.getEnabledCandidates(JJ), JJ) : null;
        return cJ && this.setFocus(cJ, {
          byUser: !0
        }), null !== cJ
      }
      returnToOpener(JJ) {
        const ZJ = this.lastActivatedKey;
        ZJ && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var cJ;
          return null !== (cJ = this.getEnabledCandidates(JJ).find((JJ => (0, DJ.A)(JJ) === ZJ))) && void 0 !== cJ ? cJ : null
        })))
      }
      activate(JJ) {
        var ZJ;
        if ((0, Qe.e)(JJ) || (0, DJ.B)(JJ)) return;
        this.lastActivatedKey = null !== (ZJ = (0, DJ.A)(JJ)) && void 0 !== ZJ ? ZJ : this.lastActivatedKey, this.lastActivated = JJ, this.lastActivatedAtMs = performance.now(), this.rememberFocus(JJ);
        const cJ = this.layerRoot;
        if (cJ) {
          const ZJ = new Set(cJ.querySelectorAll(Ne)),
            eJ = new Set(cJ.querySelectorAll(`[data-pad-initial-area], ${re}`)),
            sJ = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var sJ;
            return (0, TJ.m)(JJ, cJ) ? null : null !== (sJ = this.pickDefault(cJ, {
              exclude: ZJ
            })) && void 0 !== sJ ? sJ : this.pickNewAreaStart(cJ, eJ)
          }), 5e3, (() => JJ.isConnected && (0, TJ.o)(JJ) && performance.now() - sJ < 6e4))
        }(0, DJ.e)(JJ), (0, DJ.i)(JJ)
      }
      handleDirections(JJ, ZJ, cJ, eJ) {
        const sJ = Qc(ZJ.layer.kind) ? (0, iJ.g)("chat") : null;
        for (const PJ of CJ.D) {
          this.dpadRepeats.get(PJ).update(JJ.isHeld(PJ), cJ) && (PJ !== sJ || JJ.wasPressed(PJ)) && this.move(ZJ.root, PJ, cJ, !0)
        }
        const nJ = eJ ? (0, CJ.k)(JJ.leftStick, (0, SJ.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          WJ = this.stickRepeat.update((0, CJ.ab)(nJ), cJ);
        if (WJ && this.move(ZJ.root, WJ, cJ, !0), this.retryMove && cJ >= this.retryMove.atMs) {
          const {
            direction: JJ
          } = this.retryMove;
          this.retryMove = null, this.move(ZJ.root, JJ, cJ, !1)
        }
      }
      move(JJ, ZJ, cJ, eJ) {
        var sJ;
        let nJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (sJ = this.tabOpenWait) || void 0 === sJ ? void 0 : sJ.wait) && ZJ === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const WJ = this.focused;
        if (!WJ || !WJ.isConnected) {
          const ZJ = this.pickInitial(JJ);
          return void(ZJ && this.setFocus(ZJ, {
            byUser: !0
          }))
        }
        const PJ = "Left" === ZJ || "Right" === ZJ,
          xJ = PJ ? (0, Qe.e)(WJ) : null;
        if (xJ) return void xJ.adjust("Left" === ZJ ? -1 : 1);
        const FJ = JJ => null !== JJ.closest("[data-pad-friends-column]"),
          iJ = FJ(WJ),
          hJ = Xe(WJ),
          SJ = PJ || WJ.closest(Be) ? null : (JJ => {
            const ZJ = new Map;
            return cJ => {
              const eJ = cJ.closest(Be);
              if (!eJ) return !1;
              let sJ = ZJ.get(eJ);
              if (void 0 === sJ) {
                const cJ = Xe(eJ);
                sJ = qc(JJ, cJ) && (cJ.right <= JJ.left || cJ.left >= JJ.right), ZJ.set(eJ, sJ)
              }
              return sJ
            }
          })(hJ),
          RJ = null !== WJ.closest(De),
          CJ = this.getEnabledCandidates(JJ).filter((JJ => JJ !== WJ && (PJ || FJ(JJ) === iJ) && !(null !== SJ && void 0 !== SJ && SJ(JJ)) && (RJ || !JJ.closest(De)))),
          tJ = CJ.map(Xe),
          gJ = aJ(WJ, "y", JJ),
          pJ = kJ(gJ);
        if (!nJ && !dJ(hJ, pJ)) {
          const JJ = CJ.filter(((JJ, ZJ) => dJ(tJ[ZJ], pJ)));
          if (JJ.length > 0) {
            const ZJ = {
              x: pJ.left + pJ.width / 2,
              y: pJ.top + pJ.height / 2
            };
            return void this.setFocus(JJ[bc(ZJ, JJ.map(Xe))], {
              byUser: !0
            })
          }
        }
        const qJ = PJ ? ((JJ, ZJ, cJ) => {
            const eJ = Xe(JJ),
              sJ = JJ.closest(Be),
              nJ = sJ ? Xe(sJ) : null;
            return ZJ.map(((ZJ, WJ) => {
              const PJ = cJ[WJ];
              if (PJ.bottom > eJ.top && PJ.top < eJ.bottom) return !0;
              const xJ = ZJ.closest(Be);
              if (sJ && nJ) return xJ !== sJ && (null !== xJ || PJ.bottom <= nJ.top || PJ.top >= nJ.bottom);
              if (xJ) return !qc(eJ, Xe(xJ));
              let FJ = JJ;
              for (let cJ = JJ.parentElement; cJ && !cJ.contains(ZJ); cJ = cJ.parentElement) FJ = cJ;
              const iJ = Xe(FJ);
              return PJ.right > iJ.left && PJ.left < iJ.right
            }))
          })(WJ, CJ, tJ) : void 0,
          jJ = PJ && !WJ.closest(Be) ? (JJ => JJ.map((JJ => !JJ.closest(Ge))))(CJ) : void 0,
          IJ = ((JJ, ZJ) => {
            const cJ = [];
            for (let sJ = JJ; sJ; sJ = sJ.parentElement) cJ.push(sJ);
            const eJ = new Map;
            return cJ.forEach(((JJ, ZJ) => {
              eJ.set(JJ, cJ.length - 1 - ZJ)
            })), ZJ.map((JJ => {
              for (let ZJ = JJ; ZJ; ZJ = ZJ.parentElement) {
                const JJ = eJ.get(ZJ);
                if (void 0 !== JJ) return JJ
              }
              return -1
            }))
          })(WJ, CJ),
          wJ = PJ ? "x" : "y",
          LJ = aJ(WJ, wJ, JJ);
        let AJ = jc(hJ, tJ, ZJ, IJ, qJ, jJ);
        if (AJ >= 0 && LJ && !LJ.contains(CJ[AJ])) {
          const JJ = CJ.flatMap(((JJ, ZJ) => LJ.contains(JJ) ? [ZJ] : [])),
            cJ = ZJ => ZJ && JJ.map((JJ => ZJ[JJ])),
            eJ = jc(hJ, JJ.map((JJ => tJ[JJ])), ZJ, JJ.map((JJ => IJ[JJ])), cJ(qJ), cJ(jJ));
          AJ = eJ >= 0 ? JJ[eJ] : AJ
        }
        if (AJ >= 0) return void this.moveTo(WJ, CJ[AJ], CJ, JJ, ZJ, nJ);
        if (!eJ) return;
        const bJ = "Right" === ZJ || "Down" === ZJ ? 1 : -1;
        if (LJ && VJ(LJ, wJ, bJ)) {
          const JJ = "y" === wJ ? LJ.clientHeight : LJ.clientWidth;
          GJ(LJ, wJ, bJ * JJ * .5), this.retryMove = {
            direction: ZJ,
            atMs: cJ + 80
          }
        }
      }
      moveTo(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = this.tabStripNav.findTabContent(JJ, ZJ, cJ);
        WJ && "true" !== JJ.dataset.padSelected ? this.openTab(JJ, WJ, eJ, sJ) : nJ && !WJ || this.setFocus(this.tabStripNav.redirect(JJ, ZJ, cJ, eJ), {
          byUser: !0
        })
      }
      openTab(JJ, ZJ, cJ, eJ) {
        const sJ = ZJ.parentElement;
        (0, DJ.e)(JJ), this.focusWhenFound((() => "true" !== JJ.dataset.padSelected ? null : ZJ.isConnected ? this.tabStripNav.pickContentStart(ZJ, this.getEnabledCandidates(cJ), cJ) : sJ ? this.tabStripNav.pickReplacedContentStart(JJ, sJ, this.getEnabledCandidates(cJ), cJ) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: eJ
        }
      }
      enterTab(JJ, ZJ, cJ, eJ) {
        this.move(cJ, (JJ => {
          const ZJ = [...JJ.querySelectorAll(ue)].filter((ZJ => ZJ.closest(Ye) === JJ));
          if (ZJ.length >= 2) {
            const JJ = ZJ[0].getBoundingClientRect(),
              cJ = ZJ[1].getBoundingClientRect();
            return Math.abs(cJ.top - JJ.top) > Math.abs(cJ.left - JJ.left) ? "Right" : "Down"
          }
          const cJ = JJ.getBoundingClientRect();
          return cJ.height > cJ.width ? "Right" : "Down"
        })(ZJ), eJ, !1, !0), this.focused !== JJ || this.pendingFocus || this.activate(JJ)
      }
      handleScroll(JJ, ZJ) {
        const cJ = (0, CJ.k)(JJ.rightStick, .2);
        if (0 === cJ.x && 0 === cJ.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const eJ = JJ.dtMs / 1e3;
        for (const nJ of ["x", "y"]) {
          var sJ;
          const JJ = cJ[nJ];
          if (0 === JJ) continue;
          const WJ = null !== (sJ = aJ(this.focused, nJ, ZJ.root)) && void 0 !== sJ ? sJ : zJ(ZJ.root, nJ);
          if (!WJ) continue;
          const PJ = Math.sign(JJ) * JJ * JJ * 1500 * eJ + this.scrollRemainder[nJ],
            xJ = Math.trunc(PJ);
          this.scrollRemainder[nJ] = PJ - xJ, 0 !== xJ && (GJ(WJ, nJ, xJ), this.scrolledInLayer = !0)
        }
      }
    };
    var Zs = cJ(9519);
    var cs = cJ(10028);
    const es = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      ss = {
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
          ...es,
          minIntervalMs: 1e3
        },
        preview: {
          ...es,
          minIntervalMs: 0
        }
      };
    const ns = new class {
        constructor(JJ) {
          this.deps = JJ, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = JJ => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", JJ))
          }
        }
        play(JJ, ZJ) {
          const cJ = ss[JJ];
          if (!this.deps.isVibrationOn() || cJ.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const eJ = this.lastPlayedMs[JJ];
          if (void 0 !== eJ && ZJ - eJ < cJ.minIntervalMs) return !1;
          const sJ = this.deps.getActuator();
          if (!sJ) return !1;
          this.lastPlayedMs[JJ] = ZJ;
          const {
            duration: nJ,
            strongMagnitude: WJ,
            weakMagnitude: PJ
          } = cJ;
          try {
            sJ.playEffect("dual-rumble", {
              duration: nJ,
              strongMagnitude: WJ,
              weakMagnitude: PJ
            }).catch(this.logFailure)
          } catch (xJ) {
            this.logFailure(xJ)
          }
          return !0
        }
      }({
        getActuator: () => (JJ => {
          const ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.vibrationActuator;
          return "function" === typeof(null === ZJ || void 0 === ZJ ? void 0 : ZJ.playEffect) ? ZJ : null
        })(WJ.f.getActiveGamepad()),
        isVibrationOn: () => (0, SJ.g)().vibration,
        isPadInUse: RJ.h
      }),
      Ws = JJ => {
        ns.play(JJ, performance.now())
      };
    var Ps = cJ(9521),
      xs = cJ(4097),
      Fs = cJ(98),
      is = cJ(31),
      hs = cJ(689);
    class Ss {
      constructor(JJ) {
        this.deps = JJ
      }
      check() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ZJ = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!ZJ) return "skipped";
        const cJ = JJ ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === cJ || this.deps.readReportedVisitId() === cJ ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(cJ), this.deps.Eh(ZJ, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Rs = "controllerUsageReportedVisit";
    var Cs = cJ(1427),
      ts = cJ(1880),
      gs = cJ(676),
      ps = cJ(1532),
      qs = cJ(1278);
    const Is = JJ => ({
        translationKey: `controller:${JJ}`
      }),
      ws = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Is("padButtonView"),
        Menu: Is("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Is("padButtonDpadUp"),
        Down: Is("padButtonDpadDown"),
        Left: Is("padButtonDpadLeft"),
        Right: Is("padButtonDpadRight"),
        Home: Is("padButtonHome"),
        LeftStick: Is("padButtonLeftStick"),
        RightStick: Is("padButtonRightStick")
      },
      Ls = {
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
          View: Is("padButtonCreate"),
          Menu: Is("padButtonOptions")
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
      As = (JJ, ZJ) => {
        var cJ;
        const eJ = null !== (cJ = Ls[JJ][ZJ]) && void 0 !== cJ ? cJ : ws[ZJ];
        return "string" === typeof eJ ? eJ : (0, sJ.t)(qs.d.get().getCurrentLanguageCode(), eJ.translationKey)
      },
      bs = JJ => {
        let {
          glyph: ZJ,
          family: cJ,
          className: eJ
        } = JJ;
        const sJ = (0, RJ.y)(),
          nJ = null !== cJ && void 0 !== cJ ? cJ : sJ,
          WJ = (0, Ps.c)(nJ, ZJ);
        return (0, OJ.jsx)("span", {
          className: uJ()("ControllerGlyph", eJ),
          role: "img",
          "aria-label": As(nJ, ZJ),
          style: {
            "--pad-glyph-mask": `url(${WJ})`,
            "--pad-glyph-aspect": (0, Ps.b)(nJ, ZJ)
          }
        })
      };
    var Es = cJ(2046);
    const Hs = JJ => {
      let {
        action: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, sJ.y)();
      switch (ZJ.kind) {
        case "reload":
          return (0, OJ.jsx)("span", {
            children: cJ("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, OJ.jsx)(Es.b, {
            text: ZJ.description ? [{
              icon: ZJ.icon
            }, ` ${ZJ.description}`] : [{
              icon: ZJ.icon
            }]
          });
        case "touchButton":
          return (0, OJ.jsx)(Es.b, {
            text: ZJ.label
          })
      }
    };
    var as = cJ(10036);
    const vs = JJ => {
      let {
        hold: ZJ
      } = JJ;
      return (0, OJ.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${ZJ.holdMs}ms`
        },
        children: (0, OJ.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, ZJ.id)
    };
    var zs = cJ(10057),
      Qs = cJ(10061),
      Vs = cJ(10067),
      Gs = cJ(10054);
    const ks = () => {
        const {
          gameState: JJ
        } = (0, xJ.n)(["gameState"]), ZJ = (0, RJ.x)(), [eJ, sJ] = (0, MJ.useState)(!1), [nJ, WJ] = (0, MJ.useState)(!1);
        return (0, MJ.useEffect)((() => {
          "inGame" === JJ && sJ(!0)
        }), [JJ]), (0, MJ.useEffect)((() => {
          if (!eJ) return;
          let JJ = null,
            ZJ = !1;
          return (gs.E ? Promise.all([cJ.e(85), cJ.e(105), cJ.e(307), cJ.e(127), cJ.e(257), cJ.e(255), cJ.e(104)]).then((() => cJ(42514))).then((JJ => JJ.startWasmPadGameplay)) : Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(113), cJ.e(89), cJ.e(86), cJ.e(87), cJ.e(88), cJ.e(213), cJ.e(261), cJ.e(91), cJ.e(105), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(241), cJ.e(102), cJ.e(90), cJ.e(251), cJ.e(185), cJ.e(257), cJ.e(123)]).then((() => cJ(42643))).then((JJ => JJ.startPadGameplay))).then((cJ => {
            ZJ || (JJ = cJ())
          })).catch((JJ => {
            console.error("Pad gameplay failed to load", JJ), ZJ || WJ(!0)
          })), () => {
            var cJ;
            ZJ = !0, null === (cJ = JJ) || void 0 === cJ || cJ()
          }
        }), [eJ]), (0, MJ.useEffect)((() => {
          nJ && ZJ && (WJ(!1), Cs.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((JJ => {
            !0 === JJ && (0, ts.reloadBloxd)()
          })))
        }), [nJ, ZJ]), (0, OJ.jsxs)(OJ.Fragment, {
          children: [(0, OJ.jsx)(ds, {}), (0, OJ.jsx)(Ms, {}), (0, OJ.jsx)(Ys, {})]
        })
      },
      ds = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (0, RJ.x)(), {
          gameState: cJ,
          isUiHidden: eJ
        } = (0, xJ.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: nJ
        } = (0, SJ.o)(), WJ = (0, as.h)(), PJ = (0, as.k)(), [FJ, hJ] = (0, MJ.useState)(Vs.d);
        return (0, ps.f)(Gs.p, hJ), !ZJ || nJ || eJ || "inGame" !== cJ || !WJ && !FJ ? null : (0, OJ.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [WJ && (0, OJ.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, OJ.jsx)(bs, {
              glyph: (0, iJ.g)("actionButton")
            }), (0, OJ.jsx)(Hs, {
              action: WJ
            }), PJ && (0, OJ.jsx)("span", {
              className: "PadActionHintMore",
              children: JJ("controller:gameplayActionWheelHint")
            })]
          }), FJ && (0, OJ.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, OJ.jsx)(bs, {
              glyph: (0, iJ.g)("pickBlock")
            }), (0, OJ.jsx)("span", {
              children: JJ("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Ms = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (0, RJ.x)(), {
          gameState: cJ,
          isUiHidden: eJ
        } = (0, xJ.n)(["gameState", "isUiHidden"]), [nJ, WJ] = (0, MJ.useState)(zs.e);
        return (0, ps.f)(Gs.n, WJ), ZJ && !eJ && "inGame" === cJ && nJ ? (0, OJ.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, OJ.jsx)("span", {
            children: JJ("controller:gameplayDropStack")
          }), (0, OJ.jsx)(vs, {
            hold: nJ
          })]
        }) : null
      },
      Ys = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (0, RJ.x)(), {
          gameState: cJ,
          isUiHidden: eJ
        } = (0, xJ.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: nJ
        } = (0, SJ.o)(), [WJ, PJ] = (0, MJ.useState)(Qs.c);
        return (0, ps.f)(Gs.j, PJ), ZJ && !eJ && "inGame" === cJ && WJ ? (0, OJ.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!nJ && (0, OJ.jsx)(bs, {
            glyph: (0, iJ.g)("attack")
          }), (0, OJ.jsx)("span", {
            children: JJ("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var us = cJ(10069),
      Os = cJ(2113),
      Ks = cJ(3482),
      ls = cJ(9502);
    const Ns = JJ => JJ && !(0, us.d)(Os.b.get("shopInfo")),
      ys = () => {
        const JJ = "inGame" === (0, xJ.n)(["gameState"]).gameState;
        return (0, Ks.d)("shopInfo", (() => {
          (0, ls.j)(Ns(JJ))
        })), (0, MJ.useEffect)((() => {
          (0, ls.j)(Ns(JJ))
        }), [JJ]), null
      },
      Ds = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), {
          hideButtonHints: ZJ
        } = (0, SJ.o)();
        (0, RJ.y)();
        const cJ = (0, uZ.g)();
        return (0, MJ.useEffect)((() => (() => {
          const JJ = hJ.b.register({
              name: "inventory",
              isActive: sc.isActive,
              onFrame: sc.onFrame,
              onDeactivate: sc.onDeactivate,
              wakePressActs: sc.wakePressActs
            }),
            ZJ = JJ => {
              sc.noteRealPointer(JJ), sc.shouldBlockRealPointer(JJ) && JJ.stopPropagation()
            };
          for (const WJ of nc) window.addEventListener(WJ, ZJ, !0);
          const cJ = (0, UJ.i)((() => {
              "inventory" !== hJ.b.getActiveConsumerName() && sc.forgetSurface()
            })),
            eJ = JJ => {
              const ZJ = JJ.target;
              (0, RJ.h)() && (0, mJ.g)(ZJ) && ZJ.closest(wZ) && (0, UJ.h)() && (0, UJ.n)(ZJ)
            };
          document.addEventListener("focusout", eJ, !0);
          const {
            invalidate: sJ,
            onScroll: nJ
          } = sc.targets;
          return document.addEventListener("scroll", nJ, !0), window.addEventListener("resize", sJ), () => {
            JJ(), cJ();
            for (const JJ of nc) window.removeEventListener(JJ, ZJ, !0);
            document.removeEventListener("scroll", nJ, !0), document.removeEventListener("focusout", eJ, !0), window.removeEventListener("resize", sJ), sc.targets.disconnect()
          }
        })()), []), (0, OJ.jsxs)(OJ.Fragment, {
          children: [(0, OJ.jsx)(yJ, {
            placer: sc.ring,
            className: "InventorySlotCursorRing"
          }), cJ.showing && !ZJ && (0, OJ.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: XJ(cJ).map((ZJ => {
              let {
                actions: eJ,
                labelKey: sJ
              } = ZJ;
              return (0, OJ.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [eJ.map((JJ => (0, OJ.jsx)(bs, {
                  glyph: (0, iJ.g)(JJ)
                }, JJ))), (0, OJ.jsx)("span", {
                  children: JJ(`controller:${sJ}`)
                }), "inventoryDrop" === sJ && cJ.dropStackHold && (0, OJ.jsx)(vs, {
                  hold: cJ.dropStackHold
                })]
              }, sJ)
            }))
          })]
        })
      },
      Bs = [{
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
      rs = JJ => Array.from(JJ).map((JJ => ({
        type: "char",
        char: JJ,
        width: 1
      }))),
      ms = function(JJ) {
        return {
          type: "command",
          command: JJ,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      fs = [ms("page", 2), ms("otherPage"), ms("caretLeft"), ms("space", 3), ms("caretRight"), ms("close", 1.5), ms("submit", 1.5)],
      Xs = [ms("page", 2), ms("otherPage"), ms("caretLeft"), ms("space", 2), ms("caretRight"), ms("newline"), ms("close", 1.5), ms("submit", 1.5)],
      Us = [
        [...rs("1234567890"), ms("backspace")], rs("qwertyuiop/"), rs("asdfghjkl'?"), [ms("shift", 2), ...rs("zxcvbnm,.")]
      ],
      Ts = [
        [...rs("1234567890"), ms("backspace")], rs("!@#$%^&*()/"), rs('-_=+[]{};:"'), rs("~`|\\<>'\u20ac\xa3,.")
      ],
      os = {
        letters: Us,
        accents: [
          [...rs("1234567890"), ms("backspace")], rs("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), rs("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [ms("shift", 2), ...rs("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Ts
      },
      Jn = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Zn = (JJ, ZJ) => "letters" === JJ ? ZJ ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === JJ ? "symbols" : "accents"
      },
      cn = function(JJ, ZJ) {
        const cJ = ((JJ, ZJ) => [...os[JJ], ZJ ? Xs : fs])(JJ, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === ZJ) return cJ;
        const eJ = Math.min(2, en(cJ[0]) / ZJ);
        return [Array.from({
          length: ZJ
        }, ((JJ, ZJ) => ({
          type: "phrase",
          phraseIndex: ZJ,
          width: eJ
        }))), ...cJ]
      },
      en = JJ => JJ.reduce(((JJ, ZJ) => JJ + ZJ.width), 0),
      sn = JJ => Math.max(...JJ.map(en)),
      nn = (JJ, ZJ) => {
        const cJ = JJ[ZJ.row];
        let eJ = (sn(JJ) - en(cJ)) / 2;
        for (let sJ = 0; sJ < ZJ.col; sJ++) eJ += cJ[sJ].width;
        return eJ + cJ[ZJ.col].width / 2
      },
      Wn = (JJ, ZJ, cJ) => {
        let eJ = 0,
          sJ = 1 / 0;
        for (let nJ = 0; nJ < JJ[ZJ].length; nJ++) {
          const WJ = Math.abs(nn(JJ, {
            row: ZJ,
            col: nJ
          }) - cJ);
          WJ < sJ - 1e-9 && (eJ = nJ, sJ = WJ)
        }
        return eJ
      },
      Pn = (JJ, ZJ) => {
        const cJ = Math.max(0, Math.min(JJ.length - 1, ZJ.row));
        return {
          row: cJ,
          col: Math.max(0, Math.min(JJ[cJ].length - 1, ZJ.col))
        }
      },
      xn = (JJ, ZJ, cJ) => "once" === JJ && ZJ - cJ <= 400 ? "caps" : "off" === JJ ? "once" : "off",
      Fn = (JJ, ZJ) => "once" === JJ && (JJ => JJ.toLowerCase() !== JJ.toUpperCase())(ZJ) ? "off" : JJ,
      hn = (JJ, ZJ, cJ) => {
        if ("symbols" === ZJ || "off" === cJ) return JJ;
        const eJ = JJ.toUpperCase();
        return 1 === eJ.length ? eJ : JJ
      };
    var Sn = cJ(9943),
      Rn = cJ(10075);
    const Cn = {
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
      tn = ["Mi", "nameTag"],
      gn = JJ => {
        const ZJ = JJ.target instanceof HTMLTextAreaElement && !tn.includes(JJ.kind);
        return cn(JJ.page, "chat" === JJ.kind ? Rn.f.length : 0, ZJ)
      },
      pn = JJ => {
        const ZJ = JJ.getBoundingClientRect(),
          cJ = window.innerHeight,
          eJ = ZJ.top + ZJ.height / 2 < cJ / 2 ? "bottom" : "top",
          sJ = "bottom" === eJ ? cJ - ZJ.bottom - 6 : ZJ.top - 6;
        return {
          placement: eJ,
          maxHeightPx: Math.min(.46 * cJ, Math.max(.3 * cJ, sJ))
        }
      },
      qn = JJ => {
        (0, ac.h)(JJ) ? (0, ac.c)().close(): (oe.noteChosenStop(JJ), JJ.blur())
      };
    class jn {
      constructor(JJ) {
        this.host = JJ, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(JJ, ZJ) {
        this.phraseTexts = JJ, this.phrasesFill = ZJ
      }
      pressKey(JJ) {
        const ZJ = this.host.getState(),
          cJ = gn(ZJ),
          eJ = cJ[JJ.row][JJ.col];
        this.host.setState({
          ...ZJ,
          focus: JJ,
          preferredX: nn(cJ, JJ)
        }), "char" === eJ.type ? this.typeChar(eJ.char) : "command" === eJ.type ? this.runCommand(eJ.command) : this.sendPhrase(eJ.phraseIndex)
      }
      runCommand(JJ) {
        const ZJ = this.host.getState();
        switch (JJ) {
          case "backspace":
            (0, mJ.b)(ZJ.target);
            break;
          case "space":
            (0, mJ.e)(ZJ.target, " ");
            break;
          case "newline":
            (0, mJ.e)(ZJ.target, "\n");
            break;
          case "caretLeft":
            (0, mJ.j)(ZJ.target, -1);
            break;
          case "caretRight":
            (0, mJ.j)(ZJ.target, 1);
            break;
          case "shift": {
            const JJ = performance.now();
            this.host.setState({
              ...ZJ,
              shift: xn(ZJ.shift, JJ, this.lastShiftPressMs)
            }), this.lastShiftPressMs = JJ;
            break
          }
          case "page":
          case "otherPage": {
            const cJ = Zn(ZJ.page, ZJ.accentsFirst)[JJ];
            this.host.setState({
              ...ZJ,
              page: cJ,
              focus: Pn(gn({
                ...ZJ,
                page: cJ
              }), ZJ.focus)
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
            (0, ac.h)(ZJ.target) && (0, ac.c)().selectNextChannel()
        }
      }
      submit() {
        var JJ, ZJ;
        const {
          target: cJ
        } = this.host.getState();
        this.host.hide(), (0, ac.h)(cJ) ? (0, ac.c)().submit() : (oe.noteChosenStop(cJ), null === (JJ = (ZJ = (0, ac.d)(cJ)).submit) || void 0 === JJ || JJ.call(ZJ), document.activeElement === cJ && cJ.blur())
      }
      close() {
        const {
          target: JJ
        } = this.host.getState();
        this.host.hide(), qn(JJ)
      }
      typeChar(JJ) {
        const {
          target: ZJ,
          page: cJ,
          shift: eJ
        } = this.host.getState();
        (0, mJ.e)(ZJ, hn(JJ, cJ, eJ)), this.host.setState({
          ...this.host.getState(),
          shift: Fn(eJ, JJ)
        })
      }
      sendPhrase(JJ) {
        if (this.phrasesFill) {
          const {
            target: ZJ
          } = this.host.getState(), cJ = this.phraseTexts[JJ];
          cJ && (ZJ.setSelectionRange(0, ZJ.value.length), (0, mJ.e)(ZJ, cJ))
        } else Rn.i.claim(performance.now()) && (this.host.hide(), (0, ac.c)().sendLine(this.phraseTexts[JJ]))
      }
    }
    var In = cJ(9969);
    const wn = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Ln = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class An {
      constructor(JJ, ZJ) {
        this.host = JJ, this.editor = ZJ, this.lastDirection = null, this.navRepeat = new CJ.d((0, tJ.b)(wn)), this.commandRepeats = new Map(Bs.filter((JJ => {
          let {
            repeats: ZJ
          } = JJ;
          return ZJ
        })).map((JJ => {
          let {
            command: ZJ
          } = JJ;
          return [ZJ, (0, tJ.b)(Ln)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const JJ of this.commandRepeats.values()) JJ.reset()
      }
      onVisibleFrame(JJ) {
        const ZJ = performance.now();
        for (const {
            command: sJ,
            action: nJ
          }
          of Bs) {
          const cJ = (0, iJ.g)(nJ),
            eJ = this.commandRepeats.get(sJ);
          if ((eJ ? eJ.update(JJ.isHeld(cJ), ZJ) : JJ.wasPressed(cJ)) && (this.editor.runCommand(sJ), !this.host.getState().visible)) return
        }
        if (JJ.wasPressed((0, iJ.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const cJ = this.readNavDirection(JJ);
        this.lastDirection = cJ;
        const eJ = this.navRepeat.update(cJ, ZJ);
        eJ && this.navigate(eJ)
      }
      onHiddenFrame(JJ, ZJ) {
        var cJ;
        if (JJ.wasPressed((0, iJ.g)("keyboardClose"))) return void qn(ZJ);
        const eJ = (0, iJ.g)("keyboardType");
        if (JJ.wasPressed(eJ)) return hJ.b.consumeButton(eJ), void this.host.open(ZJ);
        const sJ = this.readNavDirection(JJ),
          nJ = null !== sJ && sJ !== this.lastDirection;
        if (this.lastDirection = sJ, !nJ || (0, ac.h)(ZJ)) return;
        const WJ = (null === (cJ = ie()) || void 0 === cJ ? void 0 : cJ.root.contains(ZJ)) || null !== ZJ.closest(".EntireInventoryWrapper");
        qn(ZJ), WJ && hJ.b.handOffHeldInput()
      }
      navigate(JJ) {
        const ZJ = this.host.getState();
        if ("Up" === JJ && 0 === ZJ.focus.row && "chat" === ZJ.kind) return (0, ac.c)().stepHistory(), void this.host.setState({
          ...ZJ
        });
        const cJ = ((JJ, ZJ, cJ, eJ) => {
          if ("Left" === cJ || "Right" === cJ) {
            const eJ = JJ[ZJ.row].length,
              sJ = (ZJ.col + ("Right" === cJ ? 1 : -1) + eJ) % eJ,
              nJ = {
                row: ZJ.row,
                col: sJ
              };
            return {
              pos: nJ,
              preferredX: nn(JJ, nJ)
            }
          }
          const sJ = (ZJ.row + ("Down" === cJ ? 1 : -1) + JJ.length) % JJ.length;
          return {
            pos: {
              row: sJ,
              col: Wn(JJ, sJ, eJ)
            },
            preferredX: eJ
          }
        })(gn(ZJ), ZJ.focus, JJ, ZJ.preferredX);
        this.host.setState({
          ...ZJ,
          focus: cJ.pos,
          preferredX: cJ.preferredX
        })
      }
      readNavDirection(JJ) {
        for (const ZJ of CJ.D)
          if (JJ.isHeld(ZJ)) return ZJ;
        return (0, CJ.ab)((0, CJ.k)(JJ.leftStick, (0, SJ.g)().moveDeadzone))
      }
    }
    const bn = ["Up", "Down", "Left", "Right"],
      En = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Hn = new class {
      constructor() {
        this.state = Cn, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new jn(this), this.padInput = new An(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(JJ) {
        const ZJ = JJ.visible !== this.state.visible;
        this.state = JJ;
        for (const cJ of this.listeners) cJ();
        ZJ && FJ.j.ph(In.c, JJ.visible)
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      install() {
        const JJ = hJ.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, mJ.g)(document.activeElement),
            onFrame: JJ => {
              this.onFrame(JJ)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: JJ => bn.includes(JJ) || !this.state.visible && JJ === (0, iJ.g)("keyboardType")
          }),
          ZJ = JJ => {
            const ZJ = JJ.target;
            (0, mJ.g)(ZJ) && (ZJ === this.pendingChatInput || (0, RJ.h)() ? this.open(ZJ) : this.state.visible && ZJ !== this.state.target && (this.ownedField = null, this.hide()))
          },
          cJ = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          eJ = JJ => {
            JJ.isTrusted && this.state.visible && (JJ => !JJ.repeat && !En.has(JJ.key) && !(0, Sn.c)(JJ.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(JJ.key))(JJ) && this.hide()
          },
          sJ = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...pn(this.state.target)
            })
          };
        document.addEventListener("focusin", ZJ, !0), document.addEventListener("focusout", cJ, !0), window.addEventListener("keydown", eJ, !0), window.addEventListener("resize", sJ);
        const nJ = FJ.j.subscribe(Gs.c, (() => {
            this.openChat()
          })),
          WJ = FJ.j.subscribe(In.f, (JJ => {
            this.openForField(JJ)
          }));
        return () => {
          JJ(), document.removeEventListener("focusin", ZJ, !0), document.removeEventListener("focusout", cJ, !0), window.removeEventListener("keydown", eJ, !0), window.removeEventListener("resize", sJ), FJ.j.unsubscribe(nJ), FJ.j.unsubscribe(WJ), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const JJ = (0, ac.c)();
        JJ ? document.activeElement !== JJ.input ? (this.clearPendingChat(), this.pendingChatInput = JJ.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), JJ.open()) : this.open(JJ.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(JJ) {
        (0, mJ.g)(JJ) ? (document.activeElement !== JJ && JJ.focus(), document.activeElement === JJ && this.open(JJ)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", JJ)
      }
      open(JJ) {
        var ZJ;
        if (this.clearPendingChat(), this.ownedField = JJ, this.state.visible && this.state.target === JJ) return;
        this.restoreInputMode(), (0, mJ.m)(JJ), this.savedInputMode = JJ.getAttribute("inputmode"), JJ.setAttribute("inputmode", "none");
        const cJ = {
          ...Cn,
          visible: !0,
          target: JJ,
          kind: (0, ac.h)(JJ) ? "chat" : null !== (ZJ = (0, ac.d)(JJ).kind) && void 0 !== ZJ ? ZJ : null,
          accentsFirst: (eJ = qs.d.get().getCurrentLanguageCode(), Jn.has(eJ)),
          ...pn(JJ)
        };
        var eJ;
        const sJ = gn(cJ),
          nJ = ((JJ, ZJ) => {
            for (let cJ = 0; cJ < JJ.length; cJ++) {
              const eJ = JJ[cJ].findIndex((JJ => "char" === JJ.type && JJ.char === ZJ));
              if (-1 !== eJ) return {
                row: cJ,
                col: eJ
              }
            }
            return null
          })(sJ, "q");
        this.padInput.reset(), this.setState({
          ...cJ,
          focus: nJ,
          preferredX: nn(sJ, nJ)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Cn))
      }
      onFrame(JJ) {
        if (this.releaseLostField()) return;
        const ZJ = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(JJ) : (0, mJ.g)(ZJ) && this.padInput.onHiddenFrame(JJ, ZJ)
      }
      releaseLostField() {
        const JJ = this.ownedField;
        return !(null === JJ || JJ.isConnected && document.activeElement === JJ) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: JJ
        } = this.state;
        JJ && (null === this.savedInputMode ? JJ.removeAttribute("inputmode") : JJ.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var an = cJ(10080),
      vn = cJ(3917);
    const zn = new Map(Bs.map((JJ => {
        let {
          command: ZJ,
          action: cJ
        } = JJ;
        return [ZJ, cJ]
      }))),
      Qn = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Vn = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Mi: "controller:keyboardTargetBookTitle"
      },
      Gn = JJ => {
        const ZJ = (() => {
          const [, JJ] = (0, MJ.useReducer)((JJ => JJ + 1), 0);
          return JJ
        })();
        (0, MJ.useEffect)((() => {
          if (!JJ) return;
          const cJ = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const sJ of cJ) JJ.addEventListener(sJ, ZJ);
          document.addEventListener("selectionchange", ZJ);
          const eJ = new MutationObserver(ZJ);
          return eJ.observe(JJ, {
            attributeFilter: ["placeholder"]
          }), () => {
            eJ.disconnect();
            for (const eJ of cJ) JJ.removeEventListener(eJ, ZJ);
            document.removeEventListener("selectionchange", ZJ)
          }
        }), [JJ, ZJ])
      },
      kn = JJ => {
        JJ.preventDefault()
      },
      dn = JJ => {
        "mouse" !== JJ.pointerType && JJ.preventDefault()
      },
      Mn = () => {
        var JJ;
        const {
          t: ZJ
        } = (0, sJ.y)(), cJ = (() => {
          const [JJ, ZJ] = (0, MJ.useState)(Hn.getState());
          return (0, MJ.useEffect)((() => Hn.subscribe((() => {
            ZJ(Hn.getState())
          }))), []), JJ
        })(), eJ = (0, RJ.x)(), nJ = (0, MJ.useRef)(null);
        (0, SJ.o)(), (0, RJ.y)(), (0, MJ.useEffect)((() => {
          const JJ = Hn.install(),
            ZJ = null;
          return () => {
            JJ(), null === ZJ || void 0 === ZJ || ZJ()
          }
        }), []);
        const WJ = (0, an.o)(),
          PJ = cJ.visible && "chat" === cJ.kind ? cJ.target : null;
        Gn(PJ);
        const xJ = null !== (JJ = null === PJ || void 0 === PJ ? void 0 : PJ.value) && void 0 !== JJ ? JJ : "",
          FJ = (0, Rn.b)(xJ, xJ.startsWith("/") ? (0, vn.c)() : [], Rn.f.length),
          hJ = xJ.startsWith("/"),
          CJ = hJ ? Rn.f.map(((JJ, ZJ) => {
            var cJ;
            return null !== (cJ = FJ[ZJ]) && void 0 !== cJ ? cJ : ""
          })) : WJ;
        if ((0, MJ.useEffect)((() => {
            Hn.editor.setPhraseRow(CJ, hJ)
          })), (0, MJ.useEffect)((() => {
            const JJ = nJ.current;
            if (JJ) return JJ.addEventListener("touchstart", kn, {
              passive: !1
            }), () => {
              JJ.removeEventListener("touchstart", kn)
            }
          }), [cJ.visible]), !cJ.visible) return null;
        const tJ = gn(cJ),
          gJ = sn(tJ),
          pJ = JJ => "char" === JJ.type ? hn(JJ.char, cJ.page, cJ.shift) : "phrase" === JJ.type ? CJ[JJ.phraseIndex] : (JJ => {
            switch (JJ) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === cJ.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Qn[Zn(cJ.page, cJ.accentsFirst)[JJ]];
              case "space":
                return ZJ("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return ZJ("chat" === cJ.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(JJ.command),
          qJ = JJ => {
            Hn.editor.pressKey(JJ)
          };
        return (0, OJ.jsxs)("div", {
          ref: nJ,
          className: uJ()(ac.m, "top" === cJ.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: cJ.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": tJ.length,
            "--pad-keyboard-height": `${cJ.maxHeightPx}px`
          },
          onPointerDown: dn,
          onMouseDown: kn,
          children: [(0, OJ.jsx)(Yn, {
            target: cJ.target,
            label: cJ.kind ? ZJ(Vn[cJ.kind]) : cJ.target.placeholder || ZJ("controller:keyboardTargetText")
          }), (0, OJ.jsx)("div", {
            className: "PadKeyboardRows",
            children: tJ.map(((JJ, ZJ) => (0, OJ.jsx)("div", {
              className: uJ()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === JJ[0].type
              }),
              children: JJ.map(((JJ, sJ) => {
                const nJ = eJ && cJ.focus.row === ZJ && cJ.focus.col === sJ,
                  WJ = "command" === JJ.type ? zn.get(JJ.command) : void 0;
                return (0, OJ.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: JJ.width / gJ * 100 + "%"
                  },
                  children: (0, OJ.jsxs)("div", {
                    className: uJ()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: nJ,
                      PadKeyboardKeyCommand: "command" === JJ.type,
                      PadKeyboardKeyPhrase: "phrase" === JJ.type,
                      PadKeyboardKeyActive: "command" === JJ.type && "shift" === JJ.command && "off" !== cJ.shift,
                      PadKeyboardKeySubmit: "command" === JJ.type && "submit" === JJ.command
                    }),
                    role: "button",
                    onClick: () => {
                      qJ({
                        row: ZJ,
                        col: sJ
                      })
                    },
                    onTouchEnd: JJ => {
                      var cJ, eJ;
                      JJ.preventDefault(), cJ = JJ.changedTouches[0], eJ = JJ.currentTarget.getBoundingClientRect(), cJ && cJ.clientX >= eJ.left && cJ.clientX <= eJ.right && cJ.clientY >= eJ.top && cJ.clientY <= eJ.bottom && qJ({
                        row: ZJ,
                        col: sJ
                      })
                    },
                    children: [(0, OJ.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: pJ(JJ)
                    }), eJ && WJ && (0, OJ.jsx)(bs, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, iJ.g)(WJ)
                    })]
                  })
                }, sJ)
              }))
            }, ZJ)))
          })]
        })
      },
      Yn = JJ => {
        let {
          target: ZJ,
          label: cJ
        } = JJ;
        Gn(ZJ);
        const eJ = (0, MJ.useRef)(null),
          sJ = (0, MJ.useRef)(null),
          nJ = ZJ instanceof HTMLTextAreaElement;
        (0, MJ.useLayoutEffect)((() => {
          const JJ = eJ.current,
            ZJ = sJ.current;
          nJ ? JJ.scrollTop = ZJ.offsetTop - JJ.clientHeight / 2 : JJ.scrollLeft = ZJ.offsetLeft - JJ.clientWidth / 2
        }));
        const {
          value: WJ,
          start: PJ,
          end: xJ
        } = (0, mJ.p)(ZJ), FJ = "password" === ZJ.type ? "\u2022".repeat(WJ.length) : WJ;
        return (0, OJ.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, OJ.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: cJ
          }), (0, OJ.jsxs)("div", {
            ref: eJ,
            className: uJ()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: nJ
            }),
            children: [(0, OJ.jsx)("span", {
              children: FJ.slice(0, PJ)
            }), (0, OJ.jsx)("span", {
              ref: sJ,
              className: "PadKeyboardCaret"
            }), PJ !== xJ && (0, OJ.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: FJ.slice(PJ, xJ)
            }), (0, OJ.jsx)("span", {
              children: FJ.slice(xJ)
            }), 0 === FJ.length && ZJ.placeholder && ZJ.placeholder !== cJ && (0, OJ.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: ZJ.placeholder
            })]
          })]
        })
      };
    var un = cJ(1471),
      On = cJ(4749);
    const Kn = function() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return ZJ.map(iJ.g)
      },
      Nn = (JJ, ZJ) => {
        const cJ = Dc(JJ);
        return cJ ? [{
          glyphs: [cJ],
          labelKey: ZJ
        }] : []
      },
      yn = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Dn = "--pad-hint-bar-clearance",
      Bn = "[data-pad-hint-bar-avoid]",
      rn = JJ => {
        const ZJ = [];
        for (const cJ of JJ)(0, TJ.l)(cJ) && ZJ.push(cJ.getBoundingClientRect());
        return ZJ
      },
      mn = JJ => {
        if (!JJ) return null;
        const ZJ = ie(),
          cJ = ZJ ? rn(((JJ, ZJ) => {
            const cJ = JJ.closest(Bn);
            return cJ ? [cJ] : ("popup" === ZJ ? document : JJ).querySelectorAll(Bn)
          })(ZJ.root, ZJ.layer.kind)) : [],
          eJ = !ZJ || ZJ.root.hasAttribute("data-pad-shows-hud");
        if (((0, On.e)(null === ZJ || void 0 === ZJ ? void 0 : ZJ.layer.kind, (0, On.f)()) || eJ) && cJ.push(...rn(document.querySelectorAll(yn.join(",")))), 0 === cJ.length) return null;
        const {
          width: sJ,
          height: nJ
        } = JJ.getBoundingClientRect(), WJ = window.innerHeight - 8, PJ = (0, On.k)(WJ, {
          width: sJ,
          height: nJ
        }, window.innerWidth / 2, cJ, 8);
        return PJ === WJ ? null : Math.round(window.innerHeight - PJ)
      },
      fn = JJ => {
        const ZJ = document.documentElement.style,
          cJ = JJ ? `${Math.round(window.innerHeight-JJ.getBoundingClientRect().top)}px` : "";
        ZJ.getPropertyValue(Dn) !== cJ && (cJ ? ZJ.setProperty(Dn, cJ) : ZJ.removeProperty(Dn))
      },
      Xn = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), {
          hideButtonHints: ZJ
        } = (0, SJ.o)(), cJ = (0, RJ.x)(), [eJ, nJ] = (0, MJ.useState)(!1), [WJ, FJ] = (0, MJ.useState)([]), [tJ, gJ] = (0, MJ.useState)(null), pJ = (0, MJ.useRef)(null), qJ = (0, MJ.useRef)(null);
        (0, ps.f)(In.c, (JJ => {
          nJ(JJ)
        })), (0, ps.f)(On.g, (() => {
          var JJ;
          null === (JJ = qJ.current) || void 0 === JJ || JJ.call(qJ)
        }));
        const jJ = cJ && !ZJ && !eJ;
        return (0, MJ.useEffect)((() => {
          if (!jJ) return;
          let JJ = null;
          const ZJ = () => {
            const ZJ = (() => {
                var JJ;
                const ZJ = hJ.b.getActiveConsumerName(),
                  cJ = (0, On.d)();
                if (cJ) {
                  const JJ = (0, iJ.g)(cJ),
                    ZJ = "emoteWheel" === cJ && "wheel" === (0, SJ.g)().emoteButton || !(0, CJ.I)(hJ.b.getLastFrame().values, JJ) ? {
                      glyphs: Kn("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [JJ],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, iJ.B)(JJ)],
                    labelKey: "controller:wheelChoose"
                  }, ZJ, {
                    glyphs: Kn("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const eJ = ie();
                if (!eJ || "focus" !== ZJ && "cursor" !== ZJ) return (0, On.b)(iJ.g);
                const sJ = [],
                  nJ = {
                    glyphs: Kn("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  WJ = (0, DJ.x)(eJ.root),
                  PJ = WJ ? !(0, TJ.o)(WJ) : Boolean(eJ.layer.close),
                  FJ = !WJ && eJ.layer.closeLabelKey ? eJ.layer.closeLabelKey : nJ.labelKey,
                  RJ = PJ ? [{
                    ...nJ,
                    labelKey: FJ
                  }] : [],
                  tJ = Qc(eJ.layer.kind) ? [{
                    glyphs: Kn("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === ZJ) return sJ.push({
                  glyphs: Kn("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), sJ.push({
                  glyphs: Kn("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), sJ.push(...RJ), sJ.push(...tJ), sJ.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Ee() && sJ.push({
                  glyphs: Kn("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), sJ;
                const gJ = oe.getFocused();
                gJ && (0, Qe.e)(gJ) ? sJ.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : gJ && (0, DJ.B)(gJ) ? sJ.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : sJ.push({
                  glyphs: Kn("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const pJ = gJ ? null === (JJ = Sc(gJ)) || void 0 === JJ ? void 0 : JJ.dataset.padSecondary : void 0;
                pJ && sJ.push({
                  glyphs: Kn("menuSecondary"),
                  labelKey: pJ
                }), sJ.push(...null !== gJ && void 0 !== gJ && gJ.closest("[data-pad-friends-column]") ? [nJ] : RJ), sJ.push(...tJ);
                const qJ = "home" === eJ.layer.kind;
                mc(eJ.root) || !Mc(eJ.root) && !fc(eJ) ? qJ && sJ.push({
                  glyphs: Kn("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : sJ.push({
                  glyphs: Kn("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), qJ && (sJ.push(...Nn("inventory", "controller:menusFriends")), pJ || sJ.push({
                  glyphs: Kn("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), sJ.push(...Nn("pause", "controller:menusSettings")), sJ.push(...Nn("leaderboard", "controller:menusNotifications")));
                const jJ = xJ.d.get("openEverythingMenuName");
                return "inGame" === xJ.d.get("gameState") && "popup" !== eJ.layer.kind && null !== jJ && ((0, xc.j)(jJ) ? sJ.push(...Nn("leaderboard", "controller:menusClose")) : jJ !== Pc.o.LOBBY_LEADERBOARD && sJ.push(...Nn("leaderboard", "controller:menusLobby"))), sJ.push({
                  glyphs: Kn("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), sJ
              })(),
              cJ = mn(pJ.current),
              eJ = ((JJ, ZJ) => `${JJ.map((JJ=>`${JJ.glyphs.join("+")}:${JJ.labelKey}`)).join("|")}@${ZJ}`)(ZJ, cJ);
            eJ !== JJ && (JJ = eJ, (0, PJ.unstable_batchedUpdates)((() => {
              FJ(ZJ), gJ(cJ)
            }))), fn(pJ.current)
          };
          ZJ(), qJ.current = ZJ;
          const cJ = requestAnimationFrame(ZJ),
            eJ = setInterval(ZJ, 150);
          return () => {
            qJ.current = null, cancelAnimationFrame(cJ), clearInterval(eJ), fn(null)
          }
        }), [jJ]), (0, MJ.useLayoutEffect)((() => {
          if (!jJ) return;
          if (0 === WJ.length) return void fn(null);
          const JJ = mn(pJ.current);
          JJ === tJ ? fn(pJ.current) : gJ(JJ)
        }), [jJ, WJ, tJ]), jJ && 0 !== WJ.length ? (0, OJ.jsx)("div", {
          ref: pJ,
          className: "PadButtonHintBar SmallTextBold",
          style: null === tJ ? void 0 : {
            bottom: tJ
          },
          "aria-hidden": !0,
          children: WJ.map((ZJ => (0, OJ.jsxs)("div", {
            className: "PadButtonHint",
            children: [ZJ.glyphs.map((JJ => (0, OJ.jsx)(bs, {
              glyph: JJ,
              className: "PadButtonHintGlyph"
            }, JJ))), (0, OJ.jsx)("span", {
              children: JJ(ZJ.labelKey)
            })]
          }, ZJ.labelKey)))
        }) : null
      };
    var Un = cJ(1884);
    const Tn = [TJ.b, "label", "[data-pad-slider]"].join(","),
      JW = "data-pad-cursor-probe",
      ZW = JJ => {
        var ZJ;
        const cJ = (JJ => {
          const ZJ = [];
          for (let eJ = JJ; eJ && eJ !== document.body && eJ !== document.documentElement && (ZJ.push(eJ), !(ZJ.length > 8)); eJ = eJ.parentElement);
          const cJ = document.documentElement.classList.contains(RJ.s) ? ZJ[ZJ.length - 1] : void 0;
          null === cJ || void 0 === cJ || cJ.setAttribute(JW, "");
          try {
            return ZJ.map((JJ => ({
              element: JJ,
              cursor: getComputedStyle(JJ).cursor
            })))
          } finally {
            null === cJ || void 0 === cJ || cJ.removeAttribute(JW)
          }
        })(JJ);
        if ("pointer" !== (null === (ZJ = cJ[0]) || void 0 === ZJ ? void 0 : ZJ.cursor)) return null;
        let eJ = 0;
        for (; eJ + 1 < cJ.length && "pointer" === cJ[eJ + 1].cursor;) eJ++;
        return cJ[eJ].element
      },
      cW = (JJ, ZJ, cJ, eJ) => {
        const sJ = eJ.root.contains(JJ) ? eJ.root : null;
        for (let nJ = JJ; nJ && nJ !== document.body && nJ !== document.documentElement; nJ = nJ.parentElement) {
          if (nJ instanceof HTMLElement && HJ(nJ, ZJ) && VJ(nJ, ZJ, cJ)) return nJ;
          if (nJ === sJ) break
        }
        return "home" === eJ.layer.kind || "gamePage" === eJ.layer.kind ? ((JJ, ZJ) => {
          const cJ = document.scrollingElement;
          return cJ instanceof HTMLElement && ![document.documentElement, document.body].some((ZJ => {
            const cJ = getComputedStyle(ZJ),
              eJ = "y" === JJ ? cJ.overflowY : cJ.overflowX;
            return "hidden" === eJ || "clip" === eJ
          })) && VJ(cJ, JJ, ZJ) ? cJ : null
        })(ZJ, cJ) : null
      };
    const eW = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, tJ.b)(CJ.w), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const JJ = hJ.b.register({
              name: "cursor",
              isActive: () => "cursor" === He(),
              onFrame: JJ => {
                this.onFrame(JJ)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: JJ => (0, hJ.e)(JJ) || JJ === (0, iJ.g)("menuConfirm") && (0, DJ.F)((0, RJ.c)())
            }),
            ZJ = (0, ce.j)((JJ => {
              const ZJ = JJ.getRoot();
              ZJ && this.layerPoints.delete(ZJ), ZJ === this.layerRoot && (this.layerRoot = null)
            })),
            cJ = FJ.j.subscribe("appManagerUpdated|activeInputDevice", (JJ => {
              "gamepad" !== JJ && this.active && !this.hidden && this.hide()
            }));
          return () => {
            JJ(), ZJ(), FJ.j.unsubscribe(cJ), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, RJ.h)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.ph()
        }
        activate(JJ) {
          this.active = !0, this.hidden = !1;
          const ZJ = Le();
          !ZJ || ZJ.root && ZJ.root !== JJ.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(JJ), this.jumpTo(ZJ.point))
        }
        jumpTo(JJ) {
          this.state = {
            x: JJ.x,
            y: JJ.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.ph())
        }
        onFrame(JJ) {
          const ZJ = ie();
          if (!ZJ) return;
          if (this.active || this.activate(ZJ), this.followPage(ZJ)) return;
          this.followLayer(ZJ);
          const cJ = JJ.wokeDevice ? (0, RJ.c)() : null;
          if (cJ && this.jumpTo(cJ), !(0, RJ.h)()) return void this.hide();
          const eJ = (0, iJ.g)("menuToggleCursor");
          if (JJ.wasPressed(eJ)) return hJ.b.consumeButton(eJ), void we(this.getHandoff(null));
          if (this.handBackToFocus(JJ)) return;
          const sJ = (0, iJ.g)("menuConfirm"),
            nJ = (0, iJ.g)("menuSecondary");
          if (JJ.wasPressed((0, iJ.g)("menuBack"))) return (0, DJ.l)(ZJ.root) || (0, DJ.g)(ZJ.root) || he(), void this.ph();
          if (Tc(null, JJ, ZJ)) return JJ.wasReleased(sJ) && this.press && (this.updateHit(!1), this.updateConfirm(JJ, sJ)), void this.ph();
          if (document.pointerLockElement) return void this.hide();
          const WJ = ae() ? {
              x: 0,
              y: 0
            } : (JJ => {
              const ZJ = (JJ, ZJ) => (JJ ? 1 : 0) - (ZJ ? 1 : 0);
              return {
                x: ZJ(JJ.isHeld("Right"), JJ.isHeld("Left")),
                y: ZJ(JJ.isHeld("Down"), JJ.isHeld("Up"))
              }
            })(JJ),
            PJ = (0, SJ.g)().moveDeadzone,
            xJ = ((JJ, ZJ) => {
              const cJ = (0, CJ.k)(JJ, IJ(ZJ));
              return Math.hypot(cJ.x, cJ.y)
            })(JJ.leftStick, PJ) > 0 || 0 !== WJ.x || 0 !== WJ.y;
          if (this.hidden) {
            const ZJ = JJ.wasPressed(sJ),
              cJ = JJ.wasPressed(nJ);
            if (!xJ && !AJ(JJ.rightStick) && !ZJ && !cJ && !JJ.wokeDevice) return void this.ph();
            if (this.hidden = !1, this.updateHit(!1), ZJ || cJ) return ZJ && (this.press = {
              kind: "ignored"
            }, JJ.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.ph()
          }
          this.movePendingPageStart(xJ);
          const FJ = this.getPoint();
          this.state = LJ(this.state, {
            stick: JJ.leftStick,
            moveDeadzone: PJ,
            dpad: WJ,
            dtMs: JJ.dtMs,
            cursorSpeedPercent: (0, SJ.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const tJ = this.state.x !== FJ.x || this.state.y !== FJ.y,
            gJ = [sJ, nJ].some((ZJ => JJ.wasPressed(ZJ) || JJ.wasReleased(ZJ)));
          (tJ || gJ || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(tJ), this.updateConfirm(JJ, sJ), this.updateSecondary(JJ, nJ), this.updateScroll(JJ, ZJ), this.ph()
        }
        followPage(JJ) {
          const ZJ = "home" === JJ.layer.kind || "gamePage" === JJ.layer.kind,
            cJ = this.page;
          if (this.page = ZJ ? {
              key: (0, ce.o)(JJ.layer),
              root: JJ.root
            } : null, !this.page || !cJ || cJ.root !== JJ.root || cJ.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(JJ), "hybrid" === Ie()) return pe = null, te = null, qe.lock(), !0;
          const {
            key: eJ
          } = this.page;
          return this.pendingPageStart = {
            root: JJ.root,
            key: eJ,
            returning: oe.notePageEnteredByCursor(eJ),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(JJ) {
          const ZJ = this.pendingPageStart;
          if (!ZJ) return;
          if (JJ || ZJ.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const cJ = ZJ.returning ? oe.recallStop(ZJ.root, ZJ.key) : null;
          if (!cJ && ZJ.returning && performance.now() - ZJ.enteredAtMs < 1e3) return;
          const eJ = null !== cJ && void 0 !== cJ ? cJ : oe.pickInitial(ZJ.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: ZJ.enteredAtMs
          });
          eJ && (this.pendingPageStart = null, this.jumpTo((0, DJ.z)(eJ)))
        }
        setLayer(JJ) {
          this.layerRoot = JJ.root, this.layerOrder = JJ.order
        }
        followLayer(JJ) {
          var ZJ;
          if (JJ.root === this.layerRoot) return;
          null !== (ZJ = this.layerRoot) && void 0 !== ZJ && ZJ.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const cJ = this.layerPoints.get(JJ.root),
            eJ = cJ && JJ.order <= this.layerOrder ? cJ : oe.getLayerStartPoint(JJ.root);
          this.setLayer(JJ), this.jumpTo(eJ)
        }
        getHandoff(JJ) {
          var ZJ;
          return {
            point: this.getPoint(),
            element: null !== (ZJ = this.interactive) && void 0 !== ZJ ? ZJ : this.findDraggedSliderNearby(),
            direction: JJ
          }
        }
        findDraggedSliderNearby() {
          const JJ = this.draggedSlider;
          if (null === JJ || void 0 === JJ || !JJ.isConnected) return null;
          const ZJ = JJ.getBoundingClientRect(),
            {
              y: cJ
            } = this.getPoint();
          return cJ >= ZJ.top - 40 && cJ <= ZJ.bottom + 40 ? JJ : null
        }
        handBackToFocus(JJ) {
          if (!ae()) return !1;
          const ZJ = CJ.D.find((ZJ => JJ.wasPressed(ZJ)));
          return !!ZJ && (cJ = this.getHandoff(ZJ), pe = Re(cJ), te = null, qe.lock(), hJ.b.handOffHeldInput(), !0);
          var cJ
        }
        getAssistContext() {
          const JJ = this.interactive;
          if (null === JJ || void 0 === JJ || !JJ.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ZJ = JJ.getBoundingClientRect();
          if (ZJ.width > .4 * window.innerWidth || ZJ.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const cJ = (0, SJ.g)().cursorMagnetism && !(0, Un.d)(JJ) && !JJ.closest("[data-pad-slider]"),
            eJ = this.magnet && this.magnet !== JJ && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : ZJ;
          return {
            overInteractive: !0,
            magnetTarget: cJ ? {
              x: eJ.left + eJ.width / 2,
              y: eJ.top + eJ.height / 2
            } : null
          }
        }
        updateHit(JJ) {
          this.lastHitTestMs = performance.now();
          const ZJ = this.getPoint(),
            cJ = document.elementFromPoint(ZJ.x, ZJ.y),
            eJ = cJ && !(0, pJ.s)(cJ) && (JJ => {
              var ZJ;
              const cJ = ie();
              return !(cJ && !cJ.root.contains(JJ) && !JJ.closest(".tooltip-container")) || !(null !== (ZJ = document.getElementById("root")) && void 0 !== ZJ && ZJ.contains(JJ))
            })(cJ) ? cJ : null;
          if (eJ !== this.hit) return (0, DJ.q)(this.hit, eJ, ZJ), this.hit = eJ, void this.setInteractive(eJ ? (JJ => {
            const ZJ = JJ.closest(Tn);
            if (ZJ) {
              var cJ, eJ;
              const JJ = null !== (cJ = null === (eJ = ZJ.parentElement) || void 0 === eJ ? void 0 : eJ.closest("[data-pad-focusable]")) && void 0 !== cJ ? cJ : ZJ;
              return (0, TJ.o)(JJ) ? {
                element: null,
                magnet: null
              } : {
                element: JJ,
                magnet: ZJ
              }
            }
            const sJ = ZW(JJ);
            return {
              element: sJ,
              magnet: sJ
            }
          })(eJ) : {
            element: null,
            magnet: null
          });
          JJ && eJ && (0, DJ.q)(eJ, eJ, ZJ)
        }
        setInteractive(JJ) {
          let {
            element: ZJ,
            magnet: cJ
          } = JJ;
          this.interactive = ZJ, this.magnet = cJ
        }
        clearHover() {
          this.hit && (0, DJ.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const JJ = this.hit;
          if (!JJ || (0, DJ.B)(JJ)) return {
            kind: "ignored"
          };
          const ZJ = (0, Qe.e)(JJ),
            cJ = JJ.closest("[data-pad-slider]");
          return ZJ && cJ ? {
            kind: "slider",
            slider: cJ,
            adjuster: ZJ
          } : ((0, DJ.r)(JJ, this.getPoint()), {
            kind: "pointer",
            target: JJ
          })
        }
        applySliderFraction(JJ) {
          var ZJ;
          const cJ = JJ.slider.getBoundingClientRect(),
            eJ = cJ.height > cJ.width,
            sJ = null === (ZJ = JJ.slider.querySelector("[data-pad-slider-handle]")) || void 0 === ZJ ? void 0 : ZJ.getBoundingClientRect(),
            nJ = sJ ? eJ ? sJ.height : sJ.width : 0,
            WJ = (eJ ? cJ.height : cJ.width) - nJ;
          if (WJ <= 0) return;
          const PJ = eJ ? cJ.bottom - nJ / 2 - this.state.y : this.state.x - cJ.left - nJ / 2;
          JJ.adjuster.setFraction(Math.max(0, Math.min(1, PJ / WJ)))
        }
        updateConfirm(JJ, ZJ) {
          JJ.wasPressed(ZJ) && (this.press = JJ.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const cJ = this.press;
          if (!cJ) return;
          if (JJ.isHeld(ZJ)) return "slider" === cJ.kind && this.applySliderFraction(cJ), void this.updateRepeat();
          this.press = null;
          const eJ = this.repeated;
          if (this.endRepeat(), !JJ.wasReleased(ZJ)) return void this.endPressWithoutClick(cJ);
          const sJ = this.getPoint(),
            nJ = this.hit;
          if ("slider" === cJ.kind && cJ.adjuster.endDrag(), "pointer" === cJ.kind) {
            const JJ = null !== nJ && void 0 !== nJ ? nJ : cJ.target.isConnected ? cJ.target : null;
            JJ && (0, DJ.v)(JJ, sJ);
            const ZJ = nJ && cJ.target.isConnected && !eJ ? ((JJ, ZJ) => {
              for (let cJ = JJ; cJ; cJ = cJ.parentElement)
                if (cJ.contains(ZJ)) return cJ;
              return null
            })(cJ.target, nJ) : null;
            ZJ && (oe.noteCursorActivation(ZJ), (0, pJ.f)(ZJ, new MouseEvent("click", (0, DJ.P)(sJ, 0, 0))), (0, DJ.i)(ZJ), (0, DJ.M)(ZJ) && (0, DJ.J)(ZJ))
          }
        }
        beginRepeat() {
          var JJ, ZJ, cJ;
          const eJ = null !== (JJ = null === (ZJ = this.hit) || void 0 === ZJ ? void 0 : ZJ.closest("[data-pad-repeat]")) && void 0 !== JJ ? JJ : null;
          this.repeatStop = eJ, this.repeatKey = null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.getAttribute("data-pad-repeat")) && void 0 !== cJ ? cJ : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const JJ = this.repeatStop;
          if (!JJ) return;
          const ZJ = this.hit;
          JJ.isConnected && !(0, TJ.o)(JJ) && JJ.getAttribute("data-pad-repeat") === this.repeatKey && ZJ && JJ.contains(ZJ) ? JJ.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, oe.noteCursorActivation(JJ), (0, pJ.f)(JJ, new MouseEvent("click", (0, DJ.P)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(JJ) {
          "slider" === JJ.kind && JJ.adjuster.endDrag(), "pointer" === JJ.kind && JJ.target.isConnected && (0, DJ.v)(JJ.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(JJ, ZJ) {
          JJ.wasPressed(ZJ) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !JJ.isHeld(ZJ) && (this.secondaryArmed = !1, JJ.wasReleased(ZJ) && this.hit && (0, DJ.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(JJ, ZJ) {
          const cJ = bJ(JJ.rightStick, JJ.dtMs);
          if (0 === cJ.x && 0 === cJ.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + cJ.x,
            y: this.scrollRemainder.y + cJ.y
          };
          const eJ = Math.trunc(this.scrollRemainder.x),
            sJ = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - eJ,
            y: this.scrollRemainder.y - sJ
          };
          const nJ = this.hit;
          if (!nJ) return;
          let WJ = !1;
          if (0 !== sJ) {
            const JJ = cW(nJ, "y", sJ > 0 ? 1 : -1, ZJ);
            JJ && (JJ.scrollBy({
              top: sJ,
              behavior: "instant"
            }), WJ = !0)
          }
          if (0 !== eJ) {
            const JJ = cW(nJ, "x", eJ > 0 ? 1 : -1, ZJ);
            JJ && (JJ.scrollBy({
              left: eJ,
              behavior: "instant"
            }), WJ = !0)
          }
          WJ && (this.lastHitTestMs = -1 / 0)
        }
        ph() {
          rJ.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      sW = () => {
        const JJ = (0, MJ.useMemo)((() => new NJ), []),
          ZJ = (0, RJ.x)();
        return (0, MJ.useEffect)((() => {
          if (!ZJ) return;
          let cJ = 0,
            eJ = {
              of: null,
              atMs: 0,
              list: []
            };
          const sJ = document.getElementsByClassName(ve),
            nJ = JJ => {
              for (const ZJ of [...sJ]) ZJ !== JJ && ZJ.classList.remove(ve)
            },
            WJ = () => {
              var ZJ;
              cJ = requestAnimationFrame(WJ);
              const sJ = (() => {
                const JJ = oe.getFocused();
                if (oe.isActive() && null !== JJ && void 0 !== JJ && JJ.isConnected) return JJ;
                const ZJ = eW.getHighlighted();
                return null !== ZJ && void 0 !== ZJ && ZJ.isConnected ? ZJ : null
              })();
              nJ(sJ), sJ && !sJ.classList.contains(ve) && sJ.classList.add(ve);
              const PJ = null !== (ZJ = null === sJ || void 0 === sJ ? void 0 : sJ.closest("[data-pad-reticle-box]")) && void 0 !== ZJ ? ZJ : sJ;
              JJ.show(PJ ? ((JJ, ZJ) => {
                let cJ = JJ.left,
                  eJ = JJ.top,
                  sJ = JJ.right,
                  nJ = JJ.bottom;
                for (const WJ of ZJ) {
                  if (!WJ) continue;
                  const JJ = kJ(WJ);
                  cJ = Math.max(cJ, JJ.left), eJ = Math.max(eJ, JJ.top), sJ = Math.min(sJ, JJ.right), nJ = Math.min(nJ, JJ.bottom)
                }
                return sJ <= cJ || nJ <= eJ ? null : {
                  left: cJ,
                  top: eJ,
                  width: sJ - cJ,
                  height: nJ - eJ
                }
              })(PJ.getBoundingClientRect(), (JJ => {
                const ZJ = performance.now();
                return (eJ.of !== JJ || ZJ - eJ.atMs > 500) && (eJ = {
                  of: JJ,
                  atMs: ZJ,
                  list: [aJ(JJ, "y"), aJ(JJ, "x")]
                }), eJ.list
              })(PJ)) : null)
            };
          return cJ = requestAnimationFrame(WJ), () => {
            cancelAnimationFrame(cJ), nJ(null), JJ.hide()
          }
        }), [ZJ, JJ]), (0, OJ.jsx)(yJ, {
          placer: JJ,
          className: "PadFocusRing"
        })
      },
      nW = (JJ, ZJ) => {
        JJ.style.transform = `translate3d(${ZJ.x}px, ${ZJ.y}px, 0)`, JJ.classList.toggle("Visible", ZJ.visible), JJ.classList.toggle("Pressed", ZJ.pressed)
      },
      WW = () => {
        const JJ = (0, MJ.useRef)(null);
        return (0, MJ.useEffect)((() => {
          const ZJ = rJ.subscribe((ZJ => {
            JJ.current && nW(JJ.current, ZJ)
          }));
          return JJ.current && nW(JJ.current, rJ.get()), ZJ
        }), []), (0, OJ.jsx)("div", {
          ref: JJ,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, OJ.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      PW = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      xW = "PadOverThirdParty",
      FW = new Set(PW.map((JJ => JJ.id))),
      iW = () => {
        const JJ = PW.map((JJ => {
            let {
              id: ZJ,
              find: cJ,
              startSelectors: eJ
            } = JJ;
            return (0, ce.k)({
              id: ZJ,
              kind: "popup",
              getRoot: () => {
                const JJ = cJ(),
                  ZJ = JJ ? ((JJ, ZJ) => {
                    var cJ;
                    for (const eJ of ZJ) {
                      const ZJ = JJ.querySelector(eJ);
                      if (ZJ) return ZJ
                    }
                    return null !== (cJ = [...JJ.querySelectorAll("button")].find((JJ => !JJ.matches(".fc-cta-consent")))) && void 0 !== cJ ? cJ : null
                  })(JJ, eJ) : null;
                if (JJ && ZJ && !ZJ.hasAttribute("data-pad-default-focus")) {
                  for (const ZJ of JJ.querySelectorAll("[data-pad-default-focus]")) ZJ.removeAttribute("data-pad-default-focus");
                  for (const ZJ of JJ.querySelectorAll("[data-pad-hint-bar-avoid]")) ZJ.removeAttribute("data-pad-hint-bar-avoid");
                  ZJ.setAttribute("data-pad-default-focus", ""), ((JJ, ZJ) => {
                    let cJ = JJ;
                    for (let eJ = JJ.parentElement; eJ && ZJ.contains(eJ) && !(eJ.getBoundingClientRect().height >= window.innerHeight / 2); eJ = eJ.parentElement) cJ = eJ;
                    return cJ
                  })(ZJ, JJ).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return JJ
              },
              close: null,
              memoryKey: null
            })
          })),
          ZJ = document.documentElement,
          cJ = WJ.f.onFrame((() => {
            const JJ = (0, RJ.h)() ? ie() : null,
              cJ = !!JJ && (eJ = JJ.layer, FW.has(eJ.id));
            var eJ;
            ZJ.classList.contains(xW) !== cJ && ZJ.classList.toggle(xW, cJ)
          }));
        return () => {
          for (const ZJ of JJ) ZJ();
          cJ(), ZJ.classList.remove(xW)
        }
      },
      hW = "PadLargePointer",
      SW = () => {
        (0, MJ.useEffect)((() => {
          const JJ = (0, pJ.m)(document.body),
            ZJ = oe.install(),
            cJ = eW.install(),
            eJ = iW();
          return () => {
            JJ(), ZJ(), cJ(), eJ()
          }
        }), []);
        const {
          largePointer: JJ
        } = (0, SJ.o)(), ZJ = (0, un.s)() && JJ;
        return (0, MJ.useEffect)((() => {
          if (ZJ) return document.documentElement.classList.add(hW), () => {
            document.documentElement.classList.remove(hW)
          }
        }), [ZJ]), (0, PJ.createPortal)((0, OJ.jsxs)(OJ.Fragment, {
          children: [(0, OJ.jsx)(Xn, {}), (0, OJ.jsx)(sW, {}), (0, OJ.jsx)(WW, {})]
        }), document.body)
      };
    var RW = cJ(10088),
      CW = cJ(10109),
      tW = cJ(10094);
    cJ(10118);
    const gW = (JJ, ZJ) => {
        const [cJ, eJ] = (0, MJ.useState)(!1), [sJ, nJ] = (0, MJ.useState)(null), WJ = (0, MJ.useRef)(null), PJ = (0, MJ.useCallback)((JJ => {
          WJ.current = JJ, nJ(JJ)
        }), []), xJ = (0, MJ.useCallback)((() => {
          eJ(!1), PJ(null)
        }), [PJ]), iJ = (0, MJ.useCallback)((() => {
          eJ(!0)
        }), []), hJ = (0, MJ.useCallback)(((JJ, ZJ) => {
          PJ((0, tW.G)(JJ, ZJ, WJ.current))
        }), [PJ]);
        (0, MJ.useLayoutEffect)((() => (ZJ(cJ), (0, On.r)(JJ, cJ), FJ.j.ph(On.g), () => {
          ZJ(!1), (0, On.r)(JJ, !1), FJ.j.ph(On.g)
        })), [cJ, JJ, ZJ]), (0, ps.f)("appManagerUpdated|activeInputDevice", (JJ => {
          "gamepad" !== JJ && xJ()
        })), (0, ps.f)("appManagerUpdated|gameState", (JJ => {
          "inGame" !== JJ && xJ()
        }));
        const SJ = () => {
          (0, xc.l)() && xJ()
        };
        return (0, ps.f)("appManagerUpdated|openEverythingMenuName", SJ), (0, ps.f)("appManagerUpdated|openInGameMenuName", SJ), {
          open: cJ,
          picked: sJ,
          pickedRef: WJ,
          show: iJ,
          aim: hJ,
          close: xJ
        }
      },
      pW = JJ => {
        let {
          className: ZJ,
          slotCount: cJ,
          picked: eJ,
          slotLabel: sJ,
          renderSlot: nJ,
          centre: WJ
        } = JJ;
        const PJ = Array.from({
          length: cJ
        }, ((JJ, ZJ) => ZJ));
        return (0, OJ.jsx)("div", {
          className: uJ()("EmoteWheelOverlay PadRadialWheel", ZJ),
          children: (0, OJ.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * tW.x + "rem",
              height: 2 * tW.x + "rem"
            },
            children: [(0, OJ.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${tW.q} ${tW.q}`,
              children: [PJ.map((JJ => (0, OJ.jsx)("path", {
                d: (0, tW.y)(JJ, cJ, tW.f, tW.j, tW.n),
                className: uJ()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: JJ === eJ
                }),
                "aria-label": sJ(JJ)
              }, JJ))), (0, OJ.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: tW.f,
                cy: tW.f,
                r: tW.n
              }), (0, OJ.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: tW.f,
                cy: tW.f,
                r: tW.j
              }), null !== eJ && (0, OJ.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, tW.y)(eJ, cJ, tW.f, tW.j, tW.n)
              })]
            }), PJ.map((JJ => {
              const ZJ = (0, tW.D)(JJ, cJ);
              return (0, OJ.jsx)("div", {
                className: uJ()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: JJ === eJ
                }),
                style: {
                  left: `calc(50% + ${tW.d*Math.cos(ZJ)}rem)`,
                  top: `calc(50% + ${tW.d*Math.sin(ZJ)}rem)`
                },
                "aria-hidden": !0,
                children: nJ(JJ)
              }, JJ)
            })), (0, OJ.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: WJ
            })]
          })
        })
      },
      qW = Rn.f.length,
      jW = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = gW("chat", zc.o), cJ = (0, an.o)();
        return (0, ps.f)(zc.m, (() => {
          ZJ.open || (0, RW.c)() || (0, CW.m)() || "inGame" !== xJ.d.get("gameState") || (0, xc.l)() || !(0, ac.c)() || ZJ.show()
        })), (0, ps.f)(zc.e, (JJ => {
          ZJ.open && ZJ.aim(JJ, qW)
        })), (0, ps.f)(zc.k, (() => {
          var JJ;
          if (!ZJ.open) return;
          const eJ = ZJ.pickedRef.current;
          null !== eJ ? Rn.i.claim(performance.now()) && (ZJ.close(), null === (JJ = (0, ac.c)()) || void 0 === JJ || JJ.sendLine(cJ[eJ])) : ZJ.close()
        })), (0, ps.f)(zc.h, ZJ.close), ZJ.open ? (0, OJ.jsx)(pW, {
          className: "QuickChatWheel",
          slotCount: qW,
          picked: ZJ.picked,
          slotLabel: JJ => cJ[JJ],
          renderSlot: JJ => cJ[JJ],
          centre: null !== ZJ.picked ? cJ[ZJ.picked] : JJ("controller:quickChatPick")
        }) : null
      },
      IW = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = gW("actionButton", CW.n), [cJ, eJ] = (0, MJ.useState)([]);
        if ((0, ps.f)(CW.h, (JJ => {
            ZJ.open || (0, RW.c)() || (0, zc.b)() || "inGame" !== xJ.d.get("gameState") || (0, xc.l)() || (eJ(JJ), ZJ.show())
          })), (0, ps.f)(CW.b, (JJ => {
            ZJ.open && ZJ.aim(JJ, cJ.length)
          })), (0, ps.f)(CW.f, (() => {
            if (!ZJ.open) return;
            const JJ = ZJ.pickedRef.current;
            ZJ.close(), null !== JJ && FJ.j.ph(CW.i, cJ[JJ])
          })), (0, ps.f)(CW.d, ZJ.close), !ZJ.open) return null;
        const nJ = null !== ZJ.picked ? cJ[ZJ.picked] : null;
        return (0, OJ.jsx)(pW, {
          className: "ActionWheel",
          slotCount: cJ.length,
          picked: ZJ.picked,
          slotLabel: ZJ => {
            const eJ = cJ[ZJ];
            return "reload" === eJ.kind ? JJ("controller:gameplayReload") : "customButton" === eJ.kind ? eJ.description || eJ.icon : "touchButton" === eJ.kind && "string" === typeof eJ.label ? eJ.label : ""
          },
          renderSlot: JJ => (0, OJ.jsx)(Hs, {
            action: cJ[JJ]
          }),
          centre: nJ ? (0, OJ.jsx)(Hs, {
            action: nJ
          }) : JJ("controller:actionWheelPick")
        })
      };
    var wW = cJ(80);
    const LW = () => ((0, MJ.useEffect)((() => {
        var JJ, ZJ;
        const cJ = (0, pJ.m)(document.getElementById("root")),
          eJ = (0, RJ.e)(),
          sJ = (() => {
            const JJ = [FJ.j.subscribe(cs.f, (() => {
                Ws("blockBreak")
              })), FJ.j.subscribe("damagedByOtherPlayer", (() => {
                Ws("damage")
              })), FJ.j.subscribe("yourAttackHit", (JJ => {
                let {
                  hitSelf: ZJ
                } = JJ;
                ZJ || Ws("hit")
              }))],
              ZJ = WJ.f.onActivePadChanged((JJ => {
                JJ && Ws("connect")
              }));
            return () => {
              for (const ZJ of JJ) FJ.j.unsubscribe(ZJ);
              ZJ()
            }
          })(),
          nJ = (() => {
            const JJ = new Ss({
              getVisitId: hs.getVisitSessionId,
              peekVisitId: hs.peekVisitSessionId,
              readReportedVisitId: () => {
                const JJ = is.m.getItem(Rs);
                return "string" === typeof JJ ? JJ : null
              },
              writeReportedVisitId: JJ => {
                is.m.setItem(Rs, JJ)
              },
              isPadActive: RJ.h,
              getPadFamily: () => {
                var JJ, ZJ;
                return null !== (JJ = null === (ZJ = WJ.f.getActivePad()) || void 0 === ZJ ? void 0 : ZJ.family) && void 0 !== JJ ? JJ : null
              },
              canReport: xs.isBloxdGa4Ready,
              getInputType: Fs.d,
              Eh: xs.logControllerUsedToGtag
            });
            let ZJ = 0,
              cJ = null;
            const eJ = sJ => {
                null === cJ && ("notReady" !== JJ.check(sJ) || null !== cJ || ZJ >= 20 || (ZJ++, cJ = setTimeout((() => {
                  cJ = null, eJ(!1)
                }), 3e3)))
              },
              sJ = FJ.j.subscribe("appManagerUpdated|activeInputDevice", (() => {
                eJ(!0)
              })),
              nJ = (0, hs.onVisitStarted)((() => {
                ZJ = 0, eJ(!0)
              }));
            return () => {
              FJ.j.unsubscribe(sJ), nJ(), null !== cJ && clearTimeout(cJ)
            }
          })(),
          PJ = WJ.f.onFrame(((JJ, ZJ, cJ) => {
            const eJ = (0, RJ.o)(JJ, cJ);
            hJ.b.dispatch(JJ, ZJ, eJ)
          }));
        let iJ = null !== (JJ = null === (ZJ = WJ.f.getActivePad()) || void 0 === ZJ ? void 0 : ZJ.family) && void 0 !== JJ ? JJ : null;
        const CJ = WJ.f.onActivePadChanged((JJ => {
            var ZJ, cJ;
            (hJ.b.reset(), (0, RJ.u)(), FJ.j.ph(WJ.c, JJ), (null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.family) && void 0 !== ZJ ? ZJ : null) !== iJ) && (iJ = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.family) && void 0 !== cJ ? cJ : null, FJ.j.ph(SJ.b, (0, SJ.g)()));
            !JJ && (0, RJ.h)() && (0, RJ.v)(xJ.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          tJ = () => {
            "visible" !== document.visibilityState && hJ.b.clear()
          },
          gJ = () => {
            hJ.b.clear()
          };
        document.addEventListener("visibilitychange", tJ), window.addEventListener("blur", gJ), WJ.f.start(), (0, Ps.k)();
        const qJ = null;
        return () => {
          cJ(), eJ(), sJ(), nJ(), PJ(), CJ(), document.removeEventListener("visibilitychange", tJ), window.removeEventListener("blur", gJ), WJ.f.stop(), null === qJ || void 0 === qJ || qJ()
        }
      }), []), (0, OJ.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, OJ.jsx)(ks, {}), (0, OJ.jsx)(ys, {}), (0, OJ.jsx)(Ds, {}), (0, OJ.jsx)(Mn, {}), (0, OJ.jsx)(SW, {}), (0, OJ.jsx)(jW, {}), (0, OJ.jsx)(IW, {})]
      })),
      AW = () => wW.featureFlags.useControllerSupport ? (0, OJ.jsx)(LW, {}) : null;
    var bW = cJ(9493),
      EW = cJ(10124);
    const HW = new Set(Ps.g),
      aW = JJ => `${EW.l}${(0,SJ.i)()}/${JJ}`,
      vW = JJ => {
        if (!(0, EW.k)(JJ)) return null;
        const [ZJ, cJ] = JJ.slice(EW.l.length).split("/");
        return (0, bW.f)(ZJ) && HW.has(cJ) ? (0, Ps.c)(ZJ, cJ) : null
      };
    var zW = cJ(10130);
    const QW = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (0, RJ.x)(), {
          gameState: cJ,
          isUiHidden: eJ
        } = (0, xJ.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: nJ,
          sneakMode: WJ
        } = (0, SJ.o)(), [PJ, FJ] = (0, MJ.useState)(zW.c);
        return (0, ps.f)(Gs.q, FJ), ZJ && !eJ && "inGame" === cJ && PJ ? (0, OJ.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!nJ && (0, OJ.jsx)(bs, {
            glyph: (0, iJ.g)("toggle" === WJ ? "sneak" : "sneakToggle")
          }), (0, OJ.jsx)("span", {
            children: JJ("controller:gameplaySneaking")
          })]
        }) : null
      },
      VW = 12,
      GW = JJ => {
        let {
          trigger: ZJ,
          className: cJ,
          children: eJ
        } = JJ;
        const sJ = (0, MJ.useRef)(null);
        return (0, MJ.useEffect)((() => {
          let JJ = 0;
          const cJ = aJ(ZJ, "y"),
            eJ = () => {
              JJ = requestAnimationFrame(eJ);
              const nJ = sJ.current;
              if (!nJ || null === ZJ || void 0 === ZJ || !ZJ.isConnected) return;
              const {
                left: WJ,
                top: PJ
              } = function(JJ, ZJ, cJ) {
                let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const nJ = JJ.left + JJ.width / 2,
                  WJ = Math.max(VW, cJ.width - VW - ZJ.width),
                  PJ = Math.min(Math.max(nJ - ZJ.width / 2, VW), WJ),
                  xJ = cJ.height - eJ;
                let FJ = 0,
                  iJ = xJ;
                if (sJ) {
                  const JJ = Math.max(0, sJ.top),
                    eJ = Math.min(xJ, sJ.bottom);
                  eJ - JJ >= Math.max(cJ.height / 2, ZJ.height + 24) && (FJ = JJ, iJ = eJ)
                }
                const hJ = JJ.top + JJ.height / 2 < (FJ + iJ) / 2 ? iJ - VW - ZJ.height : FJ + VW;
                return {
                  left: PJ,
                  top: Math.max(VW, hJ)
                }
              }(ZJ.getBoundingClientRect(), {
                width: nJ.offsetWidth,
                height: nJ.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Dn)) || 0, null !== cJ && void 0 !== cJ && cJ.isConnected ? cJ.getBoundingClientRect() : null);
              nJ.style.transform = `translate3d(${Math.round(WJ)}px, ${Math.round(PJ)}px, 0)`, nJ.style.visibility = "visible"
            };
          return eJ(), () => {
            cancelAnimationFrame(JJ)
          }
        }), [ZJ]), (0, OJ.jsx)("div", {
          ref: sJ,
          className: cJ,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: eJ
        })
      };
    var kW = cJ(1409),
      dW = cJ(10133),
      MW = cJ(1536),
      YW = cJ(10139),
      uW = cJ(10146);
    const OW = {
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
      KW = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (0, RJ.x)(), cJ = (0, dW.e)(), eJ = (0, Ks.h)("_tasks"), nJ = (0, Ks.h)("_availableLeaderboards");
        if (!ZJ) return null;
        const WJ = (JJ => {
          let {
            hasShop: ZJ,
            hasTasksOrLeaderboards: cJ,
            canInvite: eJ
          } = JJ;
          const sJ = [];
          return ZJ && sJ.push("shop"), cJ && sJ.push("tasks"), eJ && sJ.push("invite"), sJ.push("leave"), sJ
        })({
          hasShop: cJ,
          hasTasksOrLeaderboards: !(!eJ && !nJ),
          canInvite: !!wW.featureFlags.canUseInviteLinks
        });
        return (0, OJ.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: WJ.map((ZJ => {
            const {
              icon: cJ,
              labelKey: eJ
            } = OW[ZJ], sJ = "leave" === ZJ ? MW.Q : MW.e;
            return (0, OJ.jsx)(sJ, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (JJ => {
                  switch (JJ) {
                    case "shop":
                      return FJ.j.ph(uW.h), void xJ.d.set({
                        openEverythingMenuName: Pc.o.SHOP
                      });
                    case "tasks":
                      return void FJ.j.ph("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void FJ.j.ph("toggleMenu", "inviteLink");
                    case "leave":
                      (0, YW.d)()
                  }
                })(ZJ)
              },
              children: (0, OJ.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, OJ.jsx)(kW.e, {
                  name: cJ
                }), (0, OJ.jsx)("span", {
                  children: JJ(eJ)
                })]
              })
            }, ZJ)
          }))
        })
      };
    var lW = cJ(2149);
    const NW = CJ.B,
      yW = ["forward", "backward", "left", "right", "sprint"],
      DW = JJ => JJ.ctrlKey || JJ.altKey || "Alt" === JJ.key || "ArrowUp" === JJ.key || "ArrowDown" === JJ.key || "Tab" === JJ.code || "/" === JJ.key || "Slash" === JJ.code;
    class BW {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(CJ.S).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(JJ) {
        this.armed = JJ
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || ZJ ? !JJ.repeat && this.swallowedKeys.delete(JJ.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(JJ.code),
          continues: !1
        } : "Escape" === JJ.key || JJ.repeat && !this.swallowedKeys.has(JJ.code) ? {
          swallow: !1,
          continues: !1
        } : cJ ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(JJ.code), {
          swallow: !0,
          continues: (0, RJ.f)(JJ)
        })
      }
      onKeyUp(JJ) {
        return this.swallowedKeys.delete(JJ.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sJ = (0, CJ.s)(JJ.values, this.previousHeld),
          nJ = null === cJ ? -1 : (0, CJ.l)(cJ),
          WJ = nJ >= 0 && sJ[nJ] && !this.previousHeld[nJ],
          PJ = sJ.some(((JJ, ZJ) => JJ && !this.previousHeld[ZJ] && ZJ !== nJ)),
          xJ = Math.hypot(JJ.leftStick.x, JJ.leftStick.y) >= NW,
          FJ = Math.hypot(JJ.rightStick.x, JJ.rightStick.y) >= NW,
          iJ = xJ && !this.leftStickWasPressed || FJ && !this.rightStickWasPressed;
        this.previousHeld = sJ, this.leftStickWasPressed = xJ, this.rightStickWasPressed = FJ;
        let hJ = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, hJ = !0);
        const SJ = !ZJ && WJ && !eJ,
          RJ = !SJ && this.armed && !ZJ && (PJ || iJ);
        return (SJ || RJ) && (this.consumeNextFrame = !0, this.consumeAfterContinue = RJ, hJ = !0), {
          continues: RJ,
          back: SJ,
          consumeHeld: hJ
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const rW = new Set([...lW.m, ...lW.C]),
      mW = JJ => ((JJ, ZJ, cJ) => {
        const eJ = Object.keys(ZJ).filter((eJ => !cJ.has(eJ) && ZJ[eJ].includes(JJ)));
        return eJ.length > 0 && eJ.every((JJ => yW.includes(JJ)))
      })(JJ, lW.u, rW),
      fW = (JJ, ZJ, cJ) => {
        const eJ = new BW,
          sJ = JJ => {
            if (!JJ.isTrusted) return;
            const {
              swallow: cJ,
              continues: sJ
            } = eJ.onKeyDown(JJ, !(0, RJ.z)(JJ) || (0, Zs.h)() || (0, xc.l)(), mW(JJ.code));
            cJ && (JJ.stopImmediatePropagation(), DW(JJ) && JJ.preventDefault()), sJ && ((0, RJ.v)("keyboardMouse"), ZJ())
          },
          nJ = JJ => {
            JJ.isTrusted && eJ.onKeyUp(JJ) && (JJ.stopImmediatePropagation(), DW(JJ) && JJ.preventDefault())
          },
          PJ = () => {
            eJ.forgetKeys()
          };
        window.addEventListener("keydown", sJ, !0), window.addEventListener("keyup", nJ, !0), window.addEventListener("blur", PJ);
        const xJ = WJ.f.onFrame((JJ => {
            const sJ = hJ.b.getActiveConsumerName(),
              nJ = cJ(),
              WJ = nJ ? (0, iJ.g)("menuBack") : null,
              PJ = null !== sJ && "gameplay" !== sJ,
              {
                continues: xJ,
                back: FJ,
                consumeHeld: CJ
              } = eJ.onPadFrame(JJ, PJ, WJ, (0, RJ.k)(JJ));
            if (CJ) {
              const JJ = (0, SJ.g)().swapSticks ? "right" : "left";
              hJ.b.consumeAllHeld(eJ.consumeLeavesMoveStick() ? JJ : null)
            }
            FJ ? null === nJ || void 0 === nJ || nJ() : xJ && ZJ()
          })),
          FJ = (0, Zs.i)(`pressToContinue:${JJ}`, (() => eJ.blocksGameplay()));
        return {
          setArmed: JJ => {
            eJ.setArmed(JJ)
          },
          dispose: () => {
            window.removeEventListener("keydown", sJ, !0), window.removeEventListener("keyup", nJ, !0), window.removeEventListener("blur", PJ), xJ(), FJ()
          }
        }
      };
    var XW = cJ(6009),
      UW = cJ(4754),
      TW = cJ(4426),
      oW = cJ(9495);
    const JP = JJ => {
        let {
          text: ZJ
        } = JJ;
        return (0, OJ.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: ZJ
        })
      },
      ZP = JJ => {
        let {
          label: ZJ,
          hint: cJ,
          options: eJ,
          value: nJ,
          onChange: WJ
        } = JJ;
        const {
          t: PJ
        } = (0, sJ.y)();
        return (0, OJ.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, OJ.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, OJ.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, OJ.jsx)("div", {
                className: "SliderText",
                children: ZJ
              }), cJ && (0, OJ.jsx)("div", {
                className: "ControllerSettingsHint",
                children: cJ
              })]
            }), (0, OJ.jsx)(TW.d, {
              options: eJ.map((JJ => ({
                label: "label" in JJ ? JJ.label : PJ(JJ.labelKey),
                value: JJ.value
              }))),
              value: nJ,
              onChange: JJ => {
                WJ(JJ.value)
              }
            })]
          })
        })
      },
      cP = JJ => {
        let {
          settingKey: ZJ,
          label: cJ,
          range: eJ,
          format: sJ
        } = JJ;
        const nJ = (0, SJ.o)();
        return (0, OJ.jsx)(XW.f, {
          name: cJ,
          min: eJ.min,
          max: eJ.max,
          step: eJ.step,
          padStep: eJ.step,
          initValue: nJ[ZJ],
          format: sJ,
          onChange: JJ => {
            (0, SJ.l)({
              [ZJ]: (0, oW.y)(JJ, eJ)
            })
          }
        })
      };
    var eP = cJ(10153),
      sP = cJ(10158);
    const nP = JJ => JJ instanceof DOMException && ("SecurityError" === JJ.name || "NotAllowedError" === JJ.name),
      WP = JJ => {
        const [ZJ] = [...JJ.controllers].sort(((JJ, ZJ) => sP.t[JJ] - sP.t[ZJ]));
        return sP.p[ZJ]
      },
      PP = JJ => {
        (0, eP.e)().allowPhoneMotion().catch((ZJ => {
          JJ && nP(ZJ) ? JJ() : console.warn("Could not enable the motion sensor", ZJ)
        }))
      },
      xP = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      FP = JJ => {
        let {
          status: ZJ
        } = JJ;
        const {
          t: cJ
        } = (0, sJ.y)(), [eJ, nJ] = (0, MJ.useState)(null), WJ = `${ZJ.controllers.join(",")}|${ZJ.phoneMotion}`;
        (0, MJ.useEffect)((() => {
          nJ(null)
        }), [WJ]);
        const PJ = () => {
          (0, eP.e)().connectController().then((JJ => {
            nJ(JJ > 0 ? "openFailed" : null)
          })).catch((JJ => {
            nP(JJ) ? nJ("needsClick") : console.warn("Could not connect motion controller", JJ)
          }))
        };
        if (ZJ.hidSupported) {
          let JJ = cJ("controller:settingsGyroConnectHint");
          return "needsClick" === eJ ? JJ = cJ("controller:settingsGyroConnectNeedsClick") : "openFailed" === eJ ? JJ = cJ("controller:settingsGyroOpenFailed") : ZJ.controllers.length > 0 && (JJ = cJ("controller:settingsGyroConnected", {
            name: WP(ZJ)
          })), (0, OJ.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, OJ.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, OJ.jsx)("div", {
                className: "ControllerSettingsHint",
                children: JJ
              }), (0, OJ.jsx)(MW.e, {
                onClick: PJ,
                children: cJ("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === ZJ.phoneMotion) return (0, OJ.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, OJ.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === eJ && (0, OJ.jsx)("div", {
              className: "ControllerSettingsHint",
              children: cJ("controller:settingsGyroAllowNeedsTap")
            }), (0, OJ.jsx)(MW.e, {
              onClick: () => {
                PP((() => {
                  nJ("needsTap")
                }))
              },
              children: cJ("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const xJ = xP[ZJ.phoneMotion];
        return xJ ? (0, OJ.jsx)("div", {
          className: "ControllerSettingsHint",
          children: cJ(xJ)
        }) : null
      },
      iP = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (0, SJ.o)(), cJ = (0, eP.h)(), eJ = (0, RJ.y)(), nJ = !cJ.hidSupported && cJ.phoneSupported && !cJ.padConnected, WJ = (cJ.hidSupported || cJ.phoneSupported) && !nJ, PJ = (0, iJ.g)("pause");
        return (0, OJ.jsxs)(OJ.Fragment, {
          children: [(0, OJ.jsx)(JP, {
            text: JJ("controller:settingsGyro")
          }), nJ && (0, OJ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: JJ("controller:settingsGyroPhoneNeedsController")
          }), !WJ && !nJ && (0, OJ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: JJ(cJ.hidBlocked || cJ.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), WJ && (0, OJ.jsx)(XW.b, {
            label: JJ(cJ.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: ZJ.gyroAiming,
            onClick: JJ => {
              var ZJ, cJ;
              (0, SJ.l)({
                gyroAiming: JJ
              });
              const eJ = null === (ZJ = null === (cJ = navigator.userActivation) || void 0 === cJ ? void 0 : cJ.isActive) || void 0 === ZJ || ZJ;
              if (!JJ || !eJ) return;
              const sJ = (0, eP.e)(),
                nJ = sJ.getStatus();
              nJ.hidSupported ? sJ.connectControllerIfNoneGranted().catch((JJ => {
                console.warn("Motion controller picker unavailable", JJ)
              })) : "needsPermission" === nJ.phoneMotion && PP()
            },
            circleInfoText: JJ(cJ.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), WJ && cJ.hidSupported && (0, OJ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: JJ("controller:settingsGyroSteamHint")
          }), WJ && ZJ.gyroAiming && (0, OJ.jsxs)(OJ.Fragment, {
            children: [(0, OJ.jsx)(FP, {
              status: cJ
            }), (0, OJ.jsx)(cP, {
              settingKey: "gyroSensitivity",
              label: JJ("controller:settingsGyroSensitivity"),
              range: oW.N,
              format: oW.G
            }), (0, OJ.jsx)(ZP, {
              label: JJ("controller:settingsGyroActivation"),
              hint: "aiming" === ZJ.gyroActivation && (0, OJ.jsx)(UW.d, {
                text: JJ("controller:settingsGyroAimingHint", {
                  button: UW.g
                }),
                glyph: (0, iJ.g)("use")
              }),
              options: oW.K,
              value: ZJ.gyroActivation,
              onChange: JJ => {
                (0, SJ.l)({
                  gyroActivation: JJ
                })
              }
            }), "button" === ZJ.gyroActivation && (0, OJ.jsx)(ZP, {
              label: JJ("controller:settingsGyroButton"),
              hint: JJ("controller:settingsGyroButtonHint"),
              options: oW.q.filter((JJ => JJ !== PJ || JJ === ZJ.gyroButton)).map((JJ => ({
                label: As(eJ, JJ),
                value: JJ
              }))),
              value: ZJ.gyroButton,
              onChange: JJ => {
                (0, SJ.l)({
                  gyroButton: JJ
                })
              }
            })]
          })]
        })
      };
    var hP = cJ(2013);
    const SP = () => {
      const {
        t: JJ
      } = (0, sJ.y)(), ZJ = (0, SJ.o)(), cJ = (0, RJ.y)();
      return (0, OJ.jsxs)(OJ.Fragment, {
        children: [(0, OJ.jsx)(JP, {
          text: JJ("controller:settingsAccessibility")
        }), (0, OJ.jsx)(XW.b, {
          label: JJ("controller:settingsSwapConfirmBack"),
          checked: (0, iJ.M)(ZJ.swapConfirmBack, cJ),
          onClick: JJ => {
            (0, SJ.l)({
              swapConfirmBack: JJ === (0, iJ.M)(null, cJ) ? null : JJ
            }), hP.e.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: JJ("controller:settingsSwapConfirmBackInfo")
        }), (0, OJ.jsx)(ZP, {
          label: JJ("controller:settingsButtonRepeat"),
          hint: JJ("controller:settingsButtonRepeatHint"),
          options: oW.m,
          value: ZJ.buttonRepeat,
          onChange: JJ => {
            (0, SJ.l)({
              buttonRepeat: JJ
            })
          }
        }), (0, OJ.jsx)(ZP, {
          label: JJ("controller:settingsTapHoldTime"),
          hint: JJ("controller:settingsTapHoldTimeHint"),
          options: oW.pb,
          value: ZJ.tapHoldTime,
          onChange: JJ => {
            (0, SJ.l)({
              tapHoldTime: JJ
            })
          }
        }), (0, OJ.jsx)(ZP, {
          label: JJ("controller:settingsEmoteButton"),
          hint: JJ("wheel" === ZJ.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: oW.D,
          value: ZJ.emoteButton,
          onChange: JJ => {
            (0, SJ.l)({
              emoteButton: JJ
            })
          }
        }), (0, OJ.jsx)(ZP, {
          label: JJ("controller:settingsAttackMode"),
          hint: JJ("toggle" === ZJ.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: oW.l,
          value: ZJ.attackMode,
          onChange: JJ => {
            (0, SJ.l)({
              attackMode: JJ
            })
          }
        }), (0, OJ.jsx)(XW.b, {
          label: JJ("controller:settingsLargePointer"),
          checked: ZJ.largePointer,
          onClick: JJ => {
            (0, SJ.l)({
              largePointer: JJ
            })
          },
          circleInfoText: JJ("controller:settingsLargePointerInfo")
        })]
      })
    };
    var RP = cJ(10164);
    const CP = new class {
        constructor(JJ) {
          this.router = JJ, this.current = null
        }
        claim(JJ, ZJ) {
          const cJ = this.current;
          cJ && (this.current = null, cJ.release(), cJ.onTakenOver());
          const eJ = this.router.register({
              ...JJ,
              name: "capture"
            }),
            sJ = {
              release: eJ,
              onTakenOver: ZJ
            };
          return this.current = sJ, () => {
            this.current === sJ && (this.current = null), eJ()
          }
        }
      }(hJ.b),
      tP = JJ => {
        (0, MJ.useEffect)((() => {
          if (!JJ) return;
          const ZJ = JJ();
          let cJ = !1;
          const eJ = () => {
              cJ || (cJ = !0, ZJ.onEnd())
            },
            sJ = CP.claim({
              isActive: () => !cJ,
              onFrame: JJ => {
                ZJ.onFrame(JJ, eJ)
              }
            }, eJ),
            nJ = void 0 === ZJ.timeoutMs ? void 0 : window.setTimeout(eJ, ZJ.timeoutMs),
            WJ = JJ => {
              "Escape" === JJ.key && (JJ.preventDefault(), JJ.stopPropagation(), eJ())
            };
          return window.addEventListener("keydown", WJ, !0), () => {
            cJ = !0, sJ(), window.clearTimeout(nJ), window.removeEventListener("keydown", WJ, !0)
          }
        }), [JJ])
      },
      gP = JJ => {
        let {
          row: ZJ,
          capturing: cJ,
          onCapture: eJ,
          holdFillRef: nJ,
          onRebind: WJ,
          swapped: PJ
        } = JJ;
        const {
          t: xJ
        } = (0, sJ.y)();
        if ("fixed" === ZJ.kind) return (0, OJ.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, OJ.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, OJ.jsx)("div", {
              className: "ControlName",
              children: xJ(ZJ.labelKey)
            }), (0, OJ.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, OJ.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, OJ.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, OJ.jsx)(bs, {
                    glyph: "move" === ZJ.stick ? (0, iJ.v)() : (0, iJ.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: FJ
        } = ZJ, hJ = (0, iJ.g)(FJ), SJ = (0, iJ.j)(FJ), RJ = hJ !== SJ && (0, iJ.d)(FJ, SJ);
        return (0, OJ.jsxs)("div", {
          className: uJ()("ControlRow PadControlRow", {
            Capturing: cJ
          }),
          children: [(0, OJ.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, OJ.jsx)("div", {
              className: "ControlName",
              children: xJ(oW.g[FJ])
            }), (0, OJ.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!cJ && (0, OJ.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, OJ.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    eJ(FJ)
                  },
                  children: (0, OJ.jsx)(bs, {
                    glyph: hJ
                  })
                }), RJ && (0, OJ.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: xJ("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    WJ(FJ, SJ)
                  },
                  children: (0, OJ.jsx)(kW.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), cJ && (0, OJ.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, OJ.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, OJ.jsx)("span", {
                    children: xJ("controller:settingsCapturePrompt")
                  }), (0, OJ.jsx)("div", {
                    ref: nJ,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, OJ.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    eJ(null)
                  },
                  children: "\xd7"
                })]
              }), cJ && (0, OJ.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, OJ.jsx)(UW.d, {
                  text: xJ((0, iJ.d)(FJ, (0, iJ.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: UW.g
                  }),
                  glyph: (0, iJ.g)("menuBack")
                })
              })]
            })]
          }), PJ.map((JJ => (0, OJ.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, OJ.jsx)(UW.d, {
              text: xJ("controller:settingsSwapNotice", {
                action: xJ(oW.g[JJ]),
                button: UW.g
              }),
              glyph: (0, iJ.g)(JJ)
            })
          }, JJ))), cJ && (0, OJ.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${oW.u}ms`
            }
          })]
        })
      },
      pP = [],
      qP = JJ => {
        let {
          layoutSetting: ZJ
        } = JJ;
        const {
          t: cJ
        } = (0, sJ.y)(), eJ = (0, SJ.o)();
        (0, RJ.y)();
        const nJ = (0, MJ.useRef)(null),
          [WJ, PJ] = (0, MJ.useState)(null),
          xJ = (0, MJ.useCallback)(((JJ, ZJ) => {
            const cJ = (0, SJ.g)().bindings;
            (0, iJ.H)(JJ, ZJ);
            const eJ = (0, iJ.y)(cJ, JJ);
            PJ(eJ.length > 0 ? {
              action: JJ,
              swapped: eJ
            } : null)
          }), []),
          [FJ, tJ] = ((JJ, ZJ) => {
            const [cJ, eJ] = (0, MJ.useState)(null), sJ = (0, MJ.useMemo)((() => cJ ? () => {
              const sJ = (0, iJ.g)("menuBack"),
                nJ = new oW.b(sJ, (0, iJ.g)("menuConfirm"), (JJ => (0, iJ.d)(cJ, JJ)));
              return {
                onFrame: (eJ, WJ) => {
                  var PJ;
                  const xJ = eJ.frame.timestampMs,
                    FJ = nJ.update({
                      ...eJ,
                      isDown: JJ => (0, CJ.I)(eJ.frame.values, JJ)
                    }, xJ);
                  null === (PJ = JJ.current) || void 0 === PJ || PJ.style.setProperty("width", 100 * nJ.getBindHoldProgress(xJ) + "%"), FJ && ("bind" === FJ.kind ? (hJ.b.consumeButton(FJ.button), ZJ(cJ, FJ.button)) : hJ.b.consumeButton(sJ), WJ())
                },
                onEnd: () => {
                  eJ(null)
                },
                timeoutMs: oW.u
              }
            } : null), [cJ, JJ, ZJ]);
            return tP(sJ), [cJ, eJ]
          })(nJ, xJ),
          gJ = JJ => {
            JJ && PJ(null), tJ(JJ)
          };
        (0, MJ.useEffect)((() => {
          if (!WJ) return;
          const JJ = window.setTimeout((() => {
            PJ(null)
          }), oW.mb);
          return () => {
            window.clearTimeout(JJ)
          }
        }), [WJ]);
        const pJ = !eJ.swapSticks && 0 === Object.keys(eJ.bindings).length;
        return (0, OJ.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, OJ.jsx)("div", {
            className: "SliderText",
            children: cJ("controller:settingsRemap")
          }), (0, OJ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: cJ("controller:settingsRemapHint")
          }), (0, OJ.jsx)(MW.Q, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: pJ,
            onClick: () => {
              gJ(null), PJ(null), (0, iJ.J)()
            },
            children: cJ("controller:settingsResetAll")
          }), ZJ, oW.db.map(((JJ, ZJ) => (0, OJ.jsx)(RP.e, {
            title: cJ(JJ.titleKey),
            defaultOpen: 0 === ZJ,
            children: JJ.rows.map((JJ => (0, OJ.jsx)(gP, {
              row: JJ,
              capturing: "action" === JJ.kind && JJ.action === FJ,
              onCapture: gJ,
              holdFillRef: nJ,
              onRebind: xJ,
              swapped: "action" === JJ.kind && (null === WJ || void 0 === WJ ? void 0 : WJ.action) === JJ.action ? WJ.swapped : pP
            }, "action" === JJ.kind ? JJ.action : JJ.labelKey)))
          }, JJ.titleKey)))]
        })
      },
      jP = JJ => {
        let {
          deadzone: ZJ,
          dotRef: cJ,
          labelKey: eJ
        } = JJ;
        const {
          t: nJ
        } = (0, sJ.y)();
        return (0, OJ.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, OJ.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, OJ.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * ZJ + "%",
                height: 100 * ZJ + "%"
              }
            }), (0, OJ.jsx)("div", {
              ref: cJ,
              className: "ControllerTesterDot"
            })]
          }), (0, OJ.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: nJ(eJ)
          })]
        })
      },
      IP = (JJ, ZJ, cJ, eJ) => {
        var sJ;
        JJ && (JJ.style.left = 50 + 50 * Math.max(-1, Math.min(1, ZJ.x)) + "%", JJ.style.top = 50 + 50 * Math.max(-1, Math.min(1, ZJ.y)) + "%", null === (sJ = JJ.parentElement) || void 0 === sJ || sJ.classList.toggle("Active", eJ || Math.hypot(ZJ.x, ZJ.y) > cJ))
      },
      wP = JJ => {
        const ZJ = {
            deadzone: JJ.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          cJ = {
            deadzone: JJ.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return JJ.swapSticks ? {
          left: cJ,
          right: ZJ
        } : {
          left: ZJ,
          right: cJ
        }
      },
      LP = () => {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (() => {
          const [JJ, ZJ] = (0, MJ.useState)((() => WJ.f.getActivePad()));
          return (0, ps.f)(WJ.c, (() => {
            ZJ(WJ.f.getActivePad())
          })), JJ
        })(), cJ = wP((0, SJ.o)()), eJ = (0, MJ.useRef)(null), nJ = (0, MJ.useRef)(null), PJ = (0, MJ.useRef)([]), xJ = (0, MJ.useRef)(null), FJ = (0, MJ.useRef)(null), [RJ, tJ] = (JJ => {
          const [ZJ, cJ] = (0, MJ.useState)(!1), eJ = (0, MJ.useMemo)((() => ZJ ? () => {
            const ZJ = (0, iJ.g)("menuBack"),
              eJ = new oW.f;
            return {
              onFrame: (cJ, sJ) => {
                var nJ;
                const WJ = eJ.update({
                  pressed: cJ.wasPressed(ZJ),
                  xx: cJ.isHeld(ZJ)
                }, cJ.frame.timestampMs);
                null === (nJ = JJ.current) || void 0 === nJ || nJ.style.setProperty("width", 100 * WJ + "%"), WJ >= 1 && (hJ.b.consumeButton(ZJ), sJ())
              },
              onEnd: () => {
                cJ(!1)
              }
            }
          } : null), [ZJ, JJ]);
          return tP(eJ), [ZJ, cJ]
        })(nJ);
        (0, MJ.useEffect)((() => {
          const JJ = JJ => {
            for (const cJ of CJ.U) {
              const ZJ = (0, CJ.l)(cJ),
                eJ = PJ.current[ZJ];
              if (!eJ) continue;
              const sJ = JJ.values[ZJ];
              eJ.classList.toggle("Pressed", sJ >= CJ.B), (0, CJ.J)(ZJ) && eJ.style.setProperty("--trigger-fill", `${Math.round(100*sJ)}%`)
            }
            const ZJ = wP((0, SJ.g)());
            IP(xJ.current, JJ.leftStick, ZJ.left.deadzone, JJ.values[(0, CJ.l)("LS")] >= CJ.B), IP(FJ.current, JJ.rightStick, ZJ.right.deadzone, JJ.values[(0, CJ.l)("RS")] >= CJ.B)
          };
          return ZJ || JJ((0, CJ.A)()), WJ.f.onFrame(JJ)
        }), [ZJ]), (0, MJ.useEffect)((() => {
          ZJ || tJ(!1)
        }), [ZJ, tJ]), (0, MJ.useEffect)((() => {
          var JJ;
          RJ && (null === (JJ = eJ.current) || void 0 === JJ || JJ.scrollIntoView({
            block: "nearest"
          }))
        }), [RJ]);
        const gJ = oW.Z.find((JJ => JJ.value === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.family)));
        return (0, OJ.jsxs)("div", {
          ref: eJ,
          className: uJ()("SettingBox ControllerTester", {
            Testing: RJ
          }),
          children: [(0, OJ.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, OJ.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [ZJ && (0, OJ.jsx)("div", {
                children: JJ("controller:settingsTesterFamily", {
                  family: gJ ? JJ(gJ.labelKey) : ZJ.family
                })
              }), ZJ && (0, OJ.jsx)("div", {
                className: "ControllerTesterPadId",
                children: ZJ.id
              }), !ZJ && (0, OJ.jsx)("div", {
                children: JJ("controller:settingsTesterNoPad")
              })]
            }), (ZJ || RJ) && (0, OJ.jsx)(MW.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                tJ(!RJ)
              },
              children: JJ(RJ ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), ZJ && !RJ && (0, OJ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: JJ("controller:settingsTesterHint")
          }), RJ && (0, OJ.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, OJ.jsx)(UW.d, {
              text: JJ("controller:settingsTesterTesting", {
                button: UW.g
              }),
              glyph: (0, iJ.g)("menuBack")
            }), (0, OJ.jsx)("div", {
              ref: nJ,
              className: "ControllerTesterExitFill"
            })]
          }), (0, OJ.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, OJ.jsx)(jP, {
              deadzone: cJ.left.deadzone,
              dotRef: xJ,
              labelKey: cJ.left.labelKey
            }), (0, OJ.jsx)("div", {
              className: "ControllerTesterButtons",
              children: CJ.U.map((JJ => {
                const cJ = (0, CJ.l)(JJ);
                return (0, OJ.jsx)("div", {
                  ref: JJ => {
                    PJ.current[cJ] = JJ
                  },
                  className: (0, CJ.J)(cJ) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, OJ.jsx)(bs, {
                    glyph: JJ,
                    family: null === ZJ || void 0 === ZJ ? void 0 : ZJ.family
                  })
                }, JJ)
              }))
            }), (0, OJ.jsx)(jP, {
              deadzone: cJ.right.deadzone,
              dotRef: FJ,
              labelKey: cJ.right.labelKey
            })]
          })]
        })
      },
      AP = (0, MJ.memo)((function() {
        const {
          t: JJ
        } = (0, sJ.y)(), ZJ = (0, SJ.o)(), [cJ, eJ] = (0, MJ.useState)(!1);
        return (0, MJ.useEffect)((() => {
          if (!cJ) return;
          const JJ = window.setTimeout((() => {
            eJ(!1)
          }), oW.mb);
          return () => {
            window.clearTimeout(JJ)
          }
        }), [cJ]), (0, OJ.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, OJ.jsx)(JP, {
            text: JJ("controller:settingsLook")
          }), (0, OJ.jsx)(cP, {
            settingKey: "lookSensitivityX",
            label: JJ("controller:settingsLookSensitivityX"),
            range: oW.hb,
            format: oW.I
          }), (0, OJ.jsx)(cP, {
            settingKey: "lookSensitivityY",
            label: JJ("controller:settingsLookSensitivityY"),
            range: oW.hb,
            format: oW.I
          }), (0, OJ.jsx)(cP, {
            settingKey: "aimLookSensitivity",
            label: JJ("controller:settingsAimLookSensitivity"),
            range: oW.k,
            format: oW.I
          }), (0, OJ.jsx)(ZP, {
            label: JJ("controller:settingsLookCurve"),
            hint: JJ("controller:settingsLookCurveHint"),
            options: oW.V,
            value: ZJ.lookCurve,
            onChange: JJ => {
              (0, SJ.l)({
                lookCurve: JJ
              })
            }
          }), (0, OJ.jsx)(XW.b, {
            label: JJ("controller:settingsInvertLookX"),
            checked: ZJ.invertLookX,
            onClick: JJ => {
              (0, SJ.l)({
                invertLookX: JJ
              })
            }
          }), (0, OJ.jsx)(XW.b, {
            label: JJ("controller:settingsInvertLookY"),
            checked: ZJ.invertLookY,
            onClick: JJ => {
              (0, SJ.l)({
                invertLookY: JJ
              })
            }
          }), (0, OJ.jsx)(cP, {
            settingKey: "lookDeadzone",
            label: JJ("controller:settingsLookDeadzone"),
            range: oW.C,
            format: oW.E
          }), (0, OJ.jsx)(iP, {}), (0, OJ.jsx)(JP, {
            text: JJ("controller:settingsMovement")
          }), (0, OJ.jsx)(cP, {
            settingKey: "moveDeadzone",
            label: JJ("controller:settingsMoveDeadzone"),
            range: oW.C,
            format: oW.E
          }), (0, OJ.jsx)(XW.b, {
            label: JJ("controller:settingsAutoSprint"),
            checked: ZJ.autoSprint,
            onClick: JJ => {
              (0, SJ.l)({
                autoSprint: JJ
              })
            },
            circleInfoText: JJ("controller:settingsAutoSprintInfo")
          }), (0, OJ.jsx)(ZP, {
            label: JJ("controller:settingsSneak"),
            options: oW.kb,
            value: ZJ.sneakMode,
            onChange: JJ => {
              (0, SJ.l)({
                sneakMode: JJ
              })
            }
          }), (0, OJ.jsx)(JP, {
            text: JJ("controller:settingsButtons")
          }), (0, OJ.jsx)(ZP, {
            label: JJ("controller:settingsPromptFamily"),
            options: oW.Z,
            value: ZJ.promptFamily,
            onChange: JJ => {
              (0, SJ.l)({
                promptFamily: JJ
              })
            }
          }), (0, OJ.jsx)(XW.b, {
            label: JJ("controller:settingsHideButtonHints"),
            checked: ZJ.hideButtonHints,
            onClick: JJ => {
              (0, SJ.l)({
                hideButtonHints: JJ
              })
            }
          }), (0, OJ.jsx)(XW.b, {
            label: JJ("controller:settingsVibration"),
            checked: ZJ.vibration,
            onClick: JJ => {
              (0, SJ.l)({
                vibration: JJ
              }), JJ && Ws("preview")
            }
          }), (0, OJ.jsx)(cP, {
            settingKey: "cursorSpeed",
            label: JJ("controller:settingsCursorSpeed"),
            range: oW.z,
            format: oW.I
          }), (0, OJ.jsx)(XW.b, {
            label: JJ("controller:settingsCursorMagnetism"),
            checked: ZJ.cursorMagnetism,
            onClick: JJ => {
              (0, SJ.l)({
                cursorMagnetism: JJ
              })
            }
          }), (0, OJ.jsx)(XW.b, {
            label: JJ("controller:settingsMenuBackToCategories"),
            checked: ZJ.menuBackToCategories,
            onClick: JJ => {
              (0, SJ.l)({
                menuBackToCategories: JJ
              })
            }
          }), (0, OJ.jsx)(qP, {
            layoutSetting: (0, OJ.jsxs)(OJ.Fragment, {
              children: [iJ.e.map((cJ => (0, OJ.jsx)(XW.b, {
                label: JJ(oW.T[cJ]),
                checked: (0, iJ.F)(cJ, ZJ),
                onClick: JJ => {
                  eJ(!(0, iJ.O)(cJ, JJ))
                }
              }, cJ))), cJ && (0, OJ.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: JJ("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, OJ.jsx)(SP, {}), (0, OJ.jsx)(JP, {
            text: JJ("controller:settingsAlternatives")
          }), (0, OJ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: JJ("controller:settingsAlternativesHint")
          }), (0, OJ.jsx)(ZP, {
            label: JJ("controller:settingsMenuNavigation"),
            hint: JJ("controller:settingsMenuNavigationHint"),
            options: oW.Y,
            value: ZJ.menuNavigation,
            onChange: JJ => {
              (0, SJ.l)({
                menuNavigation: JJ
              })
            }
          }), (0, OJ.jsx)(ZP, {
            label: JJ("controller:settingsInventoryNavigation"),
            hint: JJ("controller:settingsInventoryNavigationHint"),
            options: oW.Q,
            value: ZJ.inventoryNavigation,
            onChange: JJ => {
              (0, SJ.l)({
                inventoryNavigation: JJ
              })
            }
          }), (0, OJ.jsx)(ZP, {
            label: JJ("controller:settingsQuickChat"),
            hint: JJ("controller:settingsQuickChatHint"),
            options: oW.$,
            value: ZJ.quickChat,
            onChange: JJ => {
              (0, SJ.l)({
                quickChat: JJ
              })
            }
          }), (0, OJ.jsx)(ZP, {
            label: JJ("controller:settingsLeaderboardButton"),
            hint: JJ("controller:settingsLeaderboardButtonHint"),
            options: oW.U,
            value: ZJ.leaderboardButton,
            onChange: JJ => {
              (0, SJ.l)({
                leaderboardButton: JJ
              })
            }
          }), (0, OJ.jsx)(JP, {
            text: JJ("controller:settingsTester")
          }), (0, OJ.jsx)(LP, {})]
        })
      }));
    (0, sJ.b)(eJ);
    for (const vP of (0, nJ.n)()) vP.connected ? WJ.f.handleConnectionEvent(vP) : WJ.f.handleDisconnectionEvent(vP);
    const bP = () => null !== WJ.f.getActivePad(),
      EP = () => sc.getState(),
      HP = () => sc.isSteppingSlots(),
      aP = (JJ, ZJ) => {
        const cJ = oe.getFocused();
        oe.isActive() && cJ && JJ.contains(cJ) && oe.setFocus(ZJ, {
          scroll: !1
        })
      }
  },
  9475: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      f: () => FJ
    });
    var eJ = cJ(1503),
      sJ = cJ(1497);
    const nJ = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      WJ = "28de",
      PJ = new Set(["1205"]),
      xJ = (JJ, ZJ) => {
        const cJ = (0, eJ.d)(JJ);
        if ((null === cJ || void 0 === cJ ? void 0 : cJ.vendor) === WJ) return PJ.has(cJ.product) ? "steamdeck" : "xbox";
        if (cJ && nJ[cJ.vendor]) return nJ[cJ.vendor];
        if ((0, sJ.e)(JJ)) return "nintendo";
        const xJ = `${JJ} ${null!==ZJ&&void 0!==ZJ?ZJ:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(xJ) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(xJ) ? "nintendo" : /steam deck/.test(xJ) ? "steamdeck" : "xbox"
      },
      FJ = JJ => {
        var ZJ;
        return (null === (ZJ = (0, eJ.d)(JJ)) || void 0 === ZJ ? void 0 : ZJ.vendor) === WJ
      }
  },
  9508: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => FJ,
      e: () => PJ
    });
    var eJ = cJ(9473);
    const sJ = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      nJ = new Set(["capture", "gameplay"]),
      WJ = ["Up", "Down", "Left", "Right"],
      PJ = JJ => WJ.includes(JJ),
      xJ = .25;
    const FJ = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.xx = new Array(eJ.S).fill(!1), this.previousHeld = new Array(eJ.S).fill(!1), this.consumedButtons = new Array(eJ.S).fill(!1), this.suppressedReleases = new Array(eJ.S).fill(!1), this.wakeOwned = new Array(eJ.S).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, eJ.A)()
      }
      register(JJ) {
        return this.consumers.has(JJ.name) && console.warn(`Controller consumer "${JJ.name}" registered twice; the newer one replaces it.`), this.consumers.set(JJ.name, JJ), () => {
          var ZJ;
          this.consumers.get(JJ.name) === JJ && (this.activeName === JJ.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (ZJ = this.peek) || void 0 === ZJ ? void 0 : ZJ.over) === JJ.name && (this.peek = null), this.consumers.delete(JJ.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(JJ) {
        return this.xx[(0, eJ.l)(JJ)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.xx = new Array(eJ.S).fill(!1), this.previousHeld = new Array(eJ.S).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, eJ.A)()
      }
      dispatch(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = JJ, this.previousHeld = this.xx, this.xx = (0, eJ.s)(JJ.values, this.previousHeld);
        for (let nJ = 0; nJ < eJ.S; nJ++) this.suppressedReleases[nJ] = !this.xx[nJ] && this.consumedButtons[nJ], this.xx[nJ] || (this.consumedButtons[nJ] = !1), this.wakeOwned[nJ] && (this.xx[nJ] ? (this.consumedButtons[nJ] = !0, this.wakeOwned[nJ] = !1) : JJ.values[nJ] < eJ.Q && (this.wakeOwned[nJ] = !1));
        Math.hypot(JJ.leftStick.x, JJ.leftStick.y) < xJ && (this.leftStickConsumed = !1), Math.hypot(JJ.rightStick.x, JJ.rightStick.y) < xJ && (this.rightStickConsumed = !1);
        const sJ = this.pickActive();
        if ((null === sJ || void 0 === sJ ? void 0 : sJ.name) !== this.activeName) {
          var WJ, PJ, FJ, iJ, hJ, SJ;
          const JJ = this.activeName,
            ZJ = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            cJ = null !== (WJ = null === sJ || void 0 === sJ || null === (PJ = sJ.peek) || void 0 === PJ ? void 0 : PJ.call(sJ)) && void 0 !== WJ ? WJ : null,
            nJ = null === JJ && !!cJ && !(null === (FJ = this.consumers.get(cJ.over)) || void 0 === FJ || !FJ.onPeekFrame),
            xJ = cJ && (cJ.over === JJ || nJ) ? cJ : null,
            RJ = null !== this.peek && this.peek.over === (null === sJ || void 0 === sJ ? void 0 : sJ.name) ? this.peek : null;
          this.deactivateCurrent(null !== xJ, null !== RJ), this.activeName = null !== (iJ = null === sJ || void 0 === sJ ? void 0 : sJ.name) && void 0 !== iJ ? iJ : null, null === JJ || this.handOffPending || this.consumeAllHeld();
          const CJ = null === (hJ = null !== xJ && void 0 !== xJ ? xJ : RJ) || void 0 === hJ ? void 0 : hJ.stick;
          "left" === CJ && ZJ.left ? this.leftStickConsumed = !1 : "right" === CJ && ZJ.right && (this.rightStickConsumed = !1), this.peek = xJ, sJ || null === JJ ? sJ && (null === (SJ = this.idleResume) || void 0 === SJ ? void 0 : SJ.name) === sJ.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: JJ,
            left: ZJ.left && this.leftStickConsumed,
            right: ZJ.right && this.rightStickConsumed
          }, sJ && (this.idleResume = null);
          for (let sJ = 0; sJ < eJ.S; sJ++) this.previousHeld[sJ] && !this.xx[sJ] && (this.suppressedReleases[sJ] = !0)
        }
        var RJ, CJ;
        (this.handOffPending = !1, sJ) && (cJ && !nJ.has(sJ.name) && this.consumeWakePress(sJ), sJ.onFrame(this.buildInput(JJ, ZJ, cJ)), this.peek && (null === (RJ = this.consumers.get(this.peek.over)) || void 0 === RJ || null === (CJ = RJ.onPeekFrame) || void 0 === CJ || CJ.call(RJ, this.buildInput(JJ, ZJ, !1, this.peek.stick))))
      }
      consumeWakePress(JJ) {
        for (let sJ = 0; sJ < eJ.S; sJ++) {
          var ZJ, cJ;
          const nJ = eJ.U[sJ];
          (null !== (ZJ = null === (cJ = JJ.wakePressActs) || void 0 === cJ ? void 0 : cJ.call(JJ, nJ)) && void 0 !== ZJ ? ZJ : WJ.includes(nJ)) || (this.xx[sJ] ? this.consumedButtons[sJ] = !0 : this.lastFrame.values[sJ] >= eJ.P && (this.wakeOwned[sJ] = !0))
        }
      }
      pickActive() {
        for (const JJ of sJ) {
          const ZJ = this.consumers.get(JJ);
          if (ZJ && ZJ.isActive()) return ZJ
        }
        return null
      }
      deactivateCurrent() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var cJ, eJ, sJ, nJ;
        this.activeName && (null === (cJ = this.consumers.get(this.activeName)) || void 0 === cJ || null === (eJ = cJ.onDeactivate) || void 0 === eJ || eJ.call(cJ, JJ));
        this.peek && !ZJ && (null === (sJ = this.consumers.get(this.peek.over)) || void 0 === sJ || null === (nJ = sJ.onDeactivate) || void 0 === nJ || nJ.call(sJ, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let sJ = 0; sJ < eJ.S; sJ++) this.xx[sJ] && (this.consumedButtons[sJ] = !0);
        const {
          leftStick: ZJ,
          rightStick: cJ
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== JJ && (this.leftStickConsumed || Math.hypot(ZJ.x, ZJ.y) >= xJ), this.rightStickConsumed = "right" !== JJ && (this.rightStickConsumed || Math.hypot(cJ.x, cJ.y) >= xJ)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(JJ) {
        const ZJ = (0, eJ.l)(JJ);
        this.xx[ZJ] && (this.consumedButtons[ZJ] = !0)
      }
      buildInput(JJ, ZJ, cJ, sJ) {
        const nJ = this.xx,
          WJ = this.previousHeld,
          PJ = sJ ? new Array(eJ.S).fill(!0) : [...this.consumedButtons],
          xJ = sJ ? PJ : [...this.suppressedReleases],
          FJ = !this.leftStickConsumed && (!sJ || "left" === sJ),
          iJ = !this.rightStickConsumed && (!sJ || "right" === sJ);
        return {
          frame: JJ,
          dtMs: ZJ,
          isHeld: JJ => {
            const ZJ = (0, eJ.l)(JJ);
            return nJ[ZJ] && !PJ[ZJ]
          },
          wasPressed: JJ => {
            const ZJ = (0, eJ.l)(JJ);
            return nJ[ZJ] && !WJ[ZJ] && !PJ[ZJ]
          },
          wasReleased: JJ => {
            const ZJ = (0, eJ.l)(JJ);
            return !nJ[ZJ] && WJ[ZJ] && !xJ[ZJ]
          },
          value: ZJ => {
            const cJ = (0, eJ.l)(ZJ);
            return PJ[cJ] ? 0 : JJ.values[cJ]
          },
          leftStick: FJ ? JJ.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: iJ ? JJ.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: cJ
        }
      }
    }
  },
  9489: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ.f,
      d: () => hJ.j,
      g: () => aJ,
      i: () => vJ,
      l: () => zJ,
      o: () => QJ
    });
    var eJ = cJ(45),
      sJ = cJ(18),
      nJ = cJ(1532),
      WJ = cJ(31),
      PJ = cJ(9493),
      xJ = cJ(9473),
      FJ = cJ(9486),
      iJ = cJ(9471),
      hJ = cJ(2178),
      SJ = cJ(9495);
    const RJ = {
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
      CJ = "controllerSettings",
      tJ = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      gJ = ["auto", ...PJ.c],
      pJ = (JJ, ZJ) => "string" === typeof ZJ && JJ.includes(ZJ),
      qJ = JJ => ZJ => "number" === typeof ZJ && Number.isFinite(ZJ) ? (0, SJ.y)(ZJ, JJ) : void 0,
      jJ = JJ => "boolean" === typeof JJ ? JJ : void 0,
      IJ = JJ => ZJ => pJ(JJ, ZJ) ? ZJ : void 0,
      wJ = {
        lookSensitivityX: qJ(SJ.hb),
        lookSensitivityY: qJ(SJ.hb),
        aimLookSensitivity: qJ(SJ.k),
        invertLookX: jJ,
        invertLookY: jJ,
        lookCurve: IJ(xJ.L),
        lookDeadzone: qJ(SJ.C),
        moveDeadzone: qJ(SJ.C),
        swapSticks: jJ,
        autoSprint: jJ,
        sneakMode: IJ(["toggle", "hold"]),
        tapHoldTime: IJ(["short", "medium", "long"]),
        attackMode: IJ(["hold", "toggle"]),
        promptFamily: IJ(gJ),
        hideButtonHints: jJ,
        vibration: jJ,
        cursorSpeed: qJ(SJ.z),
        cursorMagnetism: jJ,
        buttonRepeat: IJ(xJ.o),
        largePointer: jJ,
        menuBackToCategories: jJ,
        swapConfirmBack: jJ,
        menuNavigation: IJ(["hybrid", "focus", "cursor"]),
        inventoryNavigation: IJ(["hybrid", "slot", "cursor"]),
        quickChat: IJ(["wheel", "off"]),
        leaderboardButton: IJ(["shop", "leaderboard"]),
        gyroAiming: jJ,
        gyroSensitivity: qJ(SJ.N),
        gyroActivation: IJ(["always", "aiming", "button"]),
        gyroButton: IJ(xJ.U),
        emoteButton: IJ(["tapHold", "wheel"])
      },
      LJ = [{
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
      AJ = JJ => {
        const ZJ = {};
        if ("object" !== typeof JJ || null === JJ) return ZJ;
        for (const [cJ, eJ] of Object.entries(JJ)) Object.prototype.hasOwnProperty.call(FJ.f, cJ) && pJ(xJ.U, eJ) && (ZJ[cJ] = eJ);
        return ZJ
      },
      bJ = JJ => {
        const ZJ = {};
        for (const cJ of Object.keys(RJ))("bindings" === cJ ? Object.keys(JJ.bindings).length > 0 : JJ[cJ] !== RJ[cJ]) && (ZJ[cJ] = JJ[cJ]);
        0 !== Object.keys(ZJ).length ? WJ.k.setItem(CJ, ZJ) : WJ.k.removeItem(CJ)
      };
    let EJ = (() => {
        const JJ = WJ.k.getItem(CJ),
          ZJ = (JJ => {
            const ZJ = "object" === typeof JJ && null !== JJ ? JJ : {},
              cJ = {
                ...RJ,
                bindings: AJ(ZJ.bindings)
              };
            for (const sJ of Object.keys(wJ)) {
              const JJ = wJ[sJ](ZJ[sJ]);
              void 0 !== JJ && (cJ[sJ] = JJ)
            }
            const eJ = Object.keys(ZJ).filter((JJ => !!Object.prototype.hasOwnProperty.call(RJ, JJ) && ("bindings" === JJ ? "object" !== typeof ZJ.bindings || null === ZJ.bindings || Object.keys(ZJ.bindings).length !== Object.keys(cJ.bindings).length : cJ[JJ] !== ZJ[JJ])));
            return eJ.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${eJ.join(", ")}`), cJ
          })(JJ);
        return null !== JJ && void 0 !== JJ && bJ(ZJ), ZJ
      })(),
      HJ = {
        ...EJ,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const JJ = {},
            ZJ = new URLSearchParams(window.location.search);
          for (const {
              param: cJ,
              key: eJ
            }
            of LJ) {
            const sJ = wJ[eJ](ZJ.get(cJ));
            void 0 !== sJ && (JJ[eJ] = sJ)
          }
          return JJ
        })()
      };
    const aJ = () => HJ,
      vJ = () => {
        var JJ, ZJ;
        const cJ = aJ().promptFamily;
        return "auto" !== cJ ? cJ : null !== (JJ = null === (ZJ = iJ.f.getActivePad()) || void 0 === ZJ ? void 0 : ZJ.family) && void 0 !== JJ ? JJ : "xbox"
      },
      zJ = JJ => {
        const ZJ = HJ;
        EJ = {
          ...EJ,
          ...JJ
        }, bJ(EJ), HJ = {
          ...HJ,
          ...JJ
        }, (JJ => {
          sJ.j.ph(hJ.j, HJ), tJ.some((ZJ => JJ[ZJ] !== HJ[ZJ])) && sJ.j.ph(hJ.f, HJ)
        })(ZJ)
      },
      QJ = () => {
        const [JJ, ZJ] = (0, eJ.useState)(HJ);
        return (0, nJ.f)(hJ.j, ZJ), JJ
      }
  },
  9943: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    const eJ = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      sJ = JJ => eJ.has(JJ)
  },
  9471: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => tJ.d,
      f: () => jJ
    });
    var eJ = cJ(9473),
      sJ = cJ(9475);
    const nJ = .1,
      WJ = .3;
    class PJ {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(JJ, ZJ) {
        const cJ = null === this.lastMs ? 0 : Math.min(Math.max(0, ZJ - this.lastMs), 100);
        this.lastMs = ZJ;
        const eJ = Math.hypot(JJ.x, JJ.y);
        if (eJ >= WJ) return this.anchor = null, void(this.returning = !0);
        eJ >= nJ || (this.returning = !1);
        const sJ = this.anchor;
        if (!sJ || Math.hypot(JJ.x - sJ.x, JJ.y - sJ.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: JJ.x,
          y: JJ.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += cJ, this.steadyMs < 1e3) return;
        const PJ = Math.max(eJ, Math.hypot(sJ.x, sJ.y));
        PJ < nJ ? this.deadzone = 0 : this.returning && (this.deadzone = PJ + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(JJ) {
        return Math.hypot(JJ.x, JJ.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : JJ
      }
    }
    const xJ = (JJ, ZJ) => {
        var cJ, eJ;
        return null !== (cJ = JJ && (null === (eJ = Object.getOwnPropertyDescriptor(JJ, ZJ)) || void 0 === eJ ? void 0 : eJ.get)) && void 0 !== cJ ? cJ : null
      },
      FJ = JJ => {
        const ZJ = JJ.vendorName;
        return "string" === typeof ZJ ? ZJ : void 0
      },
      iJ = ((JJ, ZJ) => {
        const cJ = xJ(JJ, "index"),
          eJ = xJ(JJ, "id"),
          sJ = xJ(JJ, "connected"),
          nJ = xJ(JJ, "mapping"),
          WJ = xJ(JJ, "buttons"),
          PJ = xJ(JJ, "axes"),
          iJ = xJ(ZJ, "pressed"),
          hJ = xJ(ZJ, "value");
        return cJ && eJ && sJ && nJ && WJ && PJ && iJ && hJ ? JJ => {
          const ZJ = WJ.call(JJ),
            xJ = PJ.call(JJ),
            SJ = {
              index: Number(cJ.call(JJ)),
              id: String(eJ.call(JJ)),
              connected: !0 === sJ.call(JJ),
              mapping: String(nJ.call(JJ)),
              buttons: [],
              axes: [],
              vendorName: FJ(JJ)
            };
          for (let cJ = 0; cJ < ZJ.length; cJ++) SJ.buttons.push({
            pressed: !0 === iJ.call(ZJ[cJ]),
            value: Number(hJ.call(ZJ[cJ]))
          });
          for (let cJ = 0; cJ < xJ.length; cJ++) SJ.axes.push(Number(xJ[cJ]));
          return SJ
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      hJ = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var SJ = cJ(1491),
      RJ = cJ(1497);
    const CJ = JJ => ({
      pressed: JJ,
      value: JJ ? 1 : 0
    });
    var tJ = cJ(2178);
    const gJ = WJ,
      pJ = JJ => {
        const ZJ = new Array(eJ.S).fill(0);
        for (let cJ = 0; cJ < eJ.S && cJ < JJ.buttons.length; cJ++) {
          const sJ = JJ.buttons[cJ];
          ZJ[cJ] = sJ.pressed && !(0, eJ.J)(cJ) ? Math.max(sJ.value, eJ.B) : sJ.value
        }
        return ZJ
      },
      qJ = (JJ, ZJ) => {
        var cJ, eJ;
        return {
          x: null !== (cJ = JJ.axes[ZJ]) && void 0 !== cJ ? cJ : 0,
          y: null !== (eJ = JJ.axes[ZJ + 1]) && void 0 !== eJ ? eJ : 0
        }
      };
    const jJ = new class {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iJ;
        this.readGamepads = JJ, this.requireTrustedPads = ZJ, this.nativeReader = cJ, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = JJ => {
          JJ.isTrusted && this.trustedIndices.add(JJ.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = JJ => {
          this.trustedIndices.delete(JJ.gamepad.index)
        }, this.rh = JJ => {
          if (this.rafId = 0, !this.running) return;
          const ZJ = 0 === this.lastTimestampMs ? 16 : Math.min(100, JJ - this.lastTimestampMs);
          this.lastTimestampMs = JJ;
          try {
            this.poll(JJ, ZJ)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.rh))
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
      onFrame(JJ) {
        return this.frameListeners.add(JJ), () => {
          this.frameListeners.delete(JJ)
        }
      }
      onActivePadChanged(JJ) {
        return this.connectionListeners.add(JJ), () => {
          this.connectionListeners.delete(JJ)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(JJ) {
        return this.connectedListeners.add(JJ), () => {
          this.connectedListeners.delete(JJ)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const JJ = this.readPads()[this.activeInfo.index],
          ZJ = JJ ? this.readPad(JJ) : null;
        return ZJ && ZJ.id === this.activeInfo.id ? JJ : null
      }
      poll(JJ, ZJ) {
        var cJ, sJ;
        const nJ = this.readPads();
        let WJ = null,
          xJ = !1;
        const FJ = [],
          iJ = Math.max(nJ.length, this.slots.length);
        for (let jJ = 0; jJ < iJ; jJ++) {
          var hJ;
          const ZJ = jJ < nJ.length ? nJ[jJ] : null,
            cJ = ZJ ? this.readPad(ZJ) : null;
          if (!cJ || !cJ.connected || !this.isUsable(cJ)) {
            this.slots[jJ] = null;
            continue
          }
          let sJ = this.slots[jJ];
          sJ && sJ.id === cJ.id || (sJ = {
            id: cJ.id,
            xx: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new PJ,
            rightRest: new PJ
          }, this.slots[jJ] = sJ);
          const iJ = qJ(cJ, 0),
            SJ = qJ(cJ, 2);
          !sJ.leftSettled && Math.hypot(iJ.x, iJ.y) < gJ && (sJ.leftSettled = !0), !sJ.rightSettled && Math.hypot(SJ.x, SJ.y) < gJ && (sJ.rightSettled = !0), sJ.leftRest.observe(iJ, JJ), sJ.rightRest.observe(SJ, JJ);
          const RJ = pJ(cJ),
            CJ = (0, eJ.s)(RJ, sJ.xx),
            tJ = sJ.xx,
            IJ = CJ.map(((JJ, ZJ) => JJ && !tJ[ZJ]));
          sJ.xx = CJ;
          const wJ = {
            pad: cJ,
            slot: sJ,
            values: RJ
          };
          jJ === (null === (hJ = this.activeInfo) || void 0 === hJ ? void 0 : hJ.index) && cJ.id === this.activeInfo.id ? (WJ = wJ, xJ = IJ.includes(!0)) : IJ.includes(!0) && FJ.push({
            polled: wJ,
            rose: IJ
          })
        }
        const SJ = this.slots.some((JJ => null !== JJ));
        if (SJ !== this.anyPadConnected) {
          this.anyPadConnected = SJ;
          for (const JJ of this.connectedListeners) JJ()
        }
        const RJ = null !== (cJ = null === (sJ = WJ) || void 0 === sJ ? void 0 : sJ.slot.xx) && void 0 !== cJ ? cJ : [],
          CJ = xJ ? void 0 : FJ.find((JJ => {
            let {
              rose: ZJ
            } = JJ;
            return ZJ.some(((JJ, ZJ) => JJ && !RJ[ZJ]))
          }));
        if (CJ ? (WJ = CJ.polled, this.setActive(CJ.polled.pad)) : this.activeInfo && !WJ && this.setActive(null), !WJ || !this.activeInfo) return;
        const tJ = ((JJ, ZJ) => {
          let {
            pad: cJ,
            slot: sJ,
            values: nJ
          } = JJ;
          const WJ = (0, eJ.A)(ZJ);
          return WJ.values = nJ, sJ.leftSettled && (WJ.leftStick = sJ.leftRest.apply(qJ(cJ, 0))), sJ.rightSettled && (WJ.rightStick = sJ.rightRest.apply(qJ(cJ, 2))), WJ
        })(WJ, JJ);
        for (const eJ of this.frameListeners) eJ(tJ, ZJ, this.activeInfo)
      }
      readPad(JJ) {
        const ZJ = this.readSnapshot(JJ);
        return ZJ && (0, RJ.f)(ZJ) ? (JJ => {
          const ZJ = ZJ => {
              var cJ;
              return null !== (cJ = JJ.buttons[ZJ]) && void 0 !== cJ ? cJ : CJ(!1)
            },
            cJ = ZJ => {
              var cJ;
              return null !== (cJ = JJ.axes[ZJ]) && void 0 !== cJ ? cJ : 0
            },
            eJ = JJ.axes.length > 9,
            sJ = eJ ? (JJ => {
              const ZJ = 0 !== JJ;
              return {
                up: ZJ && (JJ >= -1 && JJ < -.7 || JJ >= .95 && JJ <= 1),
                right: ZJ && JJ >= -.75 && JJ < -.1,
                down: ZJ && JJ >= -.2 && JJ < .45,
                left: ZJ && JJ >= .4 && JJ <= 1
              }
            })(cJ(9)) : {
              up: cJ(5) < -.5,
              down: cJ(5) > .5,
              left: cJ(4) < -.5,
              right: cJ(4) > .5
            };
          return {
            ...JJ,
            mapping: "standard",
            buttons: [ZJ(1), ZJ(2), ZJ(0), ZJ(3), ZJ(4), ZJ(5), ZJ(6), ZJ(7), ZJ(8), ZJ(9), ZJ(10), ZJ(11), CJ(sJ.up), CJ(sJ.down), CJ(sJ.left), CJ(sJ.right), ZJ(12)],
            axes: [cJ(0), cJ(1), cJ(2), cJ(eJ ? 5 : 3)]
          }
        })(ZJ) : ZJ
      }
      readSnapshot(JJ) {
        if (this.nativeReader) try {
          return this.nativeReader(JJ)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (JJ => {
          const ZJ = JJ;
          return {
            index: ZJ.index,
            id: ZJ.id,
            connected: ZJ.connected,
            mapping: ZJ.mapping,
            buttons: Array.from(ZJ.buttons, (JJ => ({
              pressed: JJ.pressed,
              value: JJ.value
            }))),
            axes: Array.from(ZJ.axes),
            vendorName: FJ(JJ)
          }
        })(JJ)
      }
      isUsable(JJ) {
        return !(0, SJ.f)(JJ.id) && ("standard" !== JJ.mapping ? (this.warnedNonStandardIds.has(JJ.id) || (this.warnedNonStandardIds.add(JJ.id), console.warn(`Controller "${JJ.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(JJ.index))
      }
      setActive(JJ) {
        this.activeInfo = JJ ? {
          index: JJ.index,
          id: JJ.id,
          family: (0, sJ.e)(JJ.id, JJ.vendorName)
        } : null;
        for (const ZJ of this.connectionListeners) ZJ(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (JJ) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", JJ)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.rh))
      }
    }((() => hJ ? hJ.call(navigator) : []), !0);
    jJ.listenForConnections()
  },
  10045: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      i: () => WJ,
      k: () => PJ,
      n: () => sJ
    });
    var eJ = cJ(10051);
    const sJ = JJ => {
        const ZJ = [];
        JJ.holdingGun && ZJ.push({
          kind: "reload"
        }), JJ.touchscreenActionButton && ZJ.push({
          kind: "touchButton",
          label: JJ.touchscreenActionButton
        });
        for (const nJ of null !== (cJ = null === (sJ = JJ.customButtons) || void 0 === sJ ? void 0 : sJ.filter(eJ.d)) && void 0 !== cJ ? cJ : []) {
          var cJ, sJ;
          ZJ.push({
            kind: "customButton",
            id: nJ.id,
            icon: nJ.icon,
            description: nJ.description
          })
        }
        return ZJ
      },
      nJ = JJ => JJ.length >= 2,
      WJ = JJ => "specialAction" !== JJ.kind,
      PJ = (JJ, ZJ) => {
        if (null === JJ || null === ZJ) return JJ === ZJ;
        if (JJ.kind !== ZJ.kind) return !1;
        switch (JJ.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return JJ.action === ZJ.action;
          case "customButton":
            return JJ.id === ZJ.id && JJ.icon === ZJ.icon;
          case "touchButton":
            return JJ.label === ZJ.label
        }
      }
  },
  9959: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    const eJ = {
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
  10036: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      d: () => RJ,
      h: () => hJ,
      k: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(18),
      nJ = cJ(1532),
      WJ = cJ(10045),
      PJ = cJ(10054);
    let xJ = null;
    const FJ = () => xJ,
      iJ = JJ => {
        (0, WJ.k)(xJ, JJ) || (xJ = JJ, sJ.j.ph(PJ.e, xJ))
      },
      hJ = () => {
        const [JJ, ZJ] = (0, eJ.useState)(FJ);
        return (0, nJ.f)(PJ.e, ZJ), JJ
      };
    let SJ = !1;
    const RJ = JJ => {
        JJ !== SJ && (SJ = JJ, sJ.j.ph(PJ.h, JJ))
      },
      CJ = () => {
        const [JJ, ZJ] = (0, eJ.useState)(SJ);
        return (0, nJ.f)(PJ.h, ZJ), JJ
      }
  },
  10061: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      g: () => PJ
    });
    var eJ = cJ(18),
      sJ = cJ(10054);
    let nJ = !1;
    const WJ = () => nJ,
      PJ = JJ => {
        JJ !== nJ && (nJ = JJ, eJ.j.ph(sJ.j, nJ))
      }
  },
  10057: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      f: () => xJ
    });
    var eJ = cJ(18),
      sJ = cJ(10054);
    let nJ = null,
      WJ = 0;
    const PJ = () => nJ,
      xJ = JJ => {
        null === JJ && null === nJ || (nJ = null === JJ ? null : {
          id: ++WJ,
          holdMs: JJ
        }, eJ.j.ph(sJ.n, nJ))
      }
  },
  10054: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      e: () => eJ,
      h: () => sJ,
      j: () => PJ,
      n: () => xJ,
      p: () => FJ,
      q: () => WJ
    });
    const eJ = "controllerActionHintChanged",
      sJ = "controllerActionWheelHintChanged",
      nJ = "controllerOpenChat",
      WJ = "controllerSneakToggledChanged",
      PJ = "controllerAttackLatchedChanged",
      xJ = "controllerDropStackHoldChanged",
      FJ = "controllerPickBlockHintChanged"
  },
  10067: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      h: () => PJ
    });
    var eJ = cJ(18),
      sJ = cJ(10054);
    let nJ = !1;
    const WJ = () => nJ,
      PJ = JJ => {
        JJ !== nJ && (nJ = JJ, eJ.j.ph(sJ.p, nJ))
      }
  },
  10130: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      d: () => PJ
    });
    var eJ = cJ(18),
      sJ = cJ(10054);
    let nJ = !1;
    const WJ = () => nJ,
      PJ = JJ => {
        JJ !== nJ && (nJ = JJ, eJ.j.ph(sJ.q, nJ))
      }
  },
  10008: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    class eJ {
      constructor() {
        this.downAtMs = null
      }
      update(JJ, ZJ, cJ, eJ) {
        if (JJ) return this.downAtMs = cJ, null;
        if (null === this.downAtMs) return null;
        const sJ = cJ - this.downAtMs >= eJ;
        return ZJ ? sJ ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, sJ ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  9521: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      c: () => SJ,
      g: () => PJ,
      k: () => jJ,
      l: () => qJ
    });
    var eJ = cJ(31),
      sJ = cJ(9493),
      nJ = cJ(9473);
    const WJ = (() => {
        try {
          return cJ(9523)
        } catch {
          return null
        }
      })(),
      PJ = [...nJ.U, "LeftStick", "RightStick"],
      xJ = new Map,
      FJ = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      iJ = (new Set(Object.values(FJ)), {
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
      hJ = (JJ, ZJ) => {
        var cJ, eJ;
        return null !== (cJ = null === (eJ = iJ[FJ[JJ]]) || void 0 === eJ ? void 0 : eJ[ZJ]) && void 0 !== cJ ? cJ : 1
      },
      SJ = (JJ, ZJ) => {
        const cJ = `./${FJ[JJ]}/${ZJ}.svg`;
        let eJ = xJ.get(cJ);
        return void 0 === eJ && (eJ = WJ ? WJ(cJ) : "", xJ.set(cJ, eJ)), eJ
      },
      RJ = new Set,
      CJ = [],
      tJ = JJ => {
        if (!RJ.has(JJ)) {
          RJ.add(JJ);
          for (const ZJ of PJ) {
            const cJ = SJ(JJ, ZJ);
            if (cJ) {
              const JJ = new Image;
              JJ.crossOrigin = "anonymous", JJ.src = cJ, CJ.push(JJ)
            }
          }
        }
      },
      gJ = "controllerGlyphFamily";
    let pJ = null;
    const qJ = JJ => {
        JJ !== pJ && (pJ = JJ, eJ.k.setItem(gJ, JJ), tJ(JJ))
      },
      jJ = () => {
        const JJ = eJ.k.getItem(gJ);
        (0, sJ.f)(JJ) && JJ !== pJ && (pJ = JJ, tJ(JJ))
      }
  },
  10153: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => uJ,
      h: () => OJ
    });
    var eJ = cJ(45),
      sJ = cJ(18),
      nJ = cJ(1532),
      WJ = cJ(9482),
      PJ = cJ(9471),
      xJ = cJ(9508),
      FJ = cJ(9489);
    const iJ = {
        x: 0,
        y: 0,
        z: 0
      },
      hJ = Math.PI / 180,
      SJ = JJ => Math.hypot(JJ.x, JJ.y, JJ.z),
      RJ = (JJ, ZJ) => ({
        x: JJ.x * ZJ,
        y: JJ.y * ZJ,
        z: JJ.z * ZJ
      }),
      CJ = (JJ, ZJ) => ({
        x: JJ.x + ZJ.x,
        y: JJ.y + ZJ.y,
        z: JJ.z + ZJ.z
      }),
      tJ = (JJ, ZJ) => ({
        x: JJ.x - ZJ.x,
        y: JJ.y - ZJ.y,
        z: JJ.z - ZJ.z
      }),
      gJ = JJ => {
        const ZJ = SJ(JJ);
        return 0 === ZJ ? iJ : RJ(JJ, 1 / ZJ)
      },
      pJ = JJ => ({
        min: {
          ...JJ
        },
        max: {
          ...JJ
        }
      }),
      qJ = (JJ, ZJ) => ({
        min: {
          x: Math.min(JJ.min.x, ZJ.x),
          y: Math.min(JJ.min.y, ZJ.y),
          z: Math.min(JJ.min.z, ZJ.z)
        },
        max: {
          x: Math.max(JJ.max.x, ZJ.x),
          y: Math.max(JJ.max.y, ZJ.y),
          z: Math.max(JJ.max.z, ZJ.z)
        }
      }),
      jJ = (JJ, ZJ) => JJ.max.x - JJ.min.x <= ZJ && JJ.max.y - JJ.min.y <= ZJ && JJ.max.z - JJ.min.z <= ZJ;
    class IJ {
      constructor() {
        this.bias = iJ, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = iJ, this.windowSec = 0
      }
      update(JJ) {
        const ZJ = this.gyroRange ? qJ(this.gyroRange, JJ.gyro) : pJ(JJ.gyro),
          cJ = JJ.accel ? this.accelRange ? qJ(this.accelRange, JJ.accel) : pJ(JJ.accel) : null;
        if (!jJ(ZJ, 1) || cJ && !jJ(cJ, .01)) return void this.restartWindow(JJ);
        if (this.gyroRange = ZJ, this.accelRange = cJ, this.sum = CJ(this.sum, RJ(JJ.gyro, JJ.dtSec)), this.windowSec += JJ.dtSec, this.windowSec < 1) return;
        const eJ = RJ(this.sum, 1 / this.windowSec);
        if (SJ(eJ) > 5) return;
        const sJ = tJ(eJ, this.bias);
        let nJ = 0;
        !this.calibrated || this.windowSec >= 3 ? nJ = 1 : SJ(sJ) <= 1 && (nJ = Math.min(1, JJ.dtSec / 1)), this.bias = CJ(this.bias, RJ(sJ, nJ)), this.calibrated = this.calibrated || nJ > 0
      }
      correct(JJ) {
        return tJ(JJ, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = iJ, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = iJ, this.windowSec = 0
      }
      restartWindow(JJ) {
        this.gyroRange = pJ(JJ.gyro), this.accelRange = JJ.accel ? pJ(JJ.accel) : null, this.sum = iJ, this.windowSec = 0
      }
    }
    class wJ {
      constructor() {
        this.down = null
      }
      update(JJ, ZJ, cJ) {
        const eJ = gJ(RJ(ZJ, -1));
        if (!this.down) return this.down = eJ, eJ;
        const sJ = RJ(JJ, hJ * cJ),
          nJ = this.down,
          WJ = {
            x: nJ.x - (sJ.y * nJ.z - sJ.z * nJ.y),
            y: nJ.y - (sJ.z * nJ.x - sJ.x * nJ.z),
            z: nJ.z - (sJ.x * nJ.y - sJ.y * nJ.x)
          },
          PJ = 0 === SJ(eJ) ? 0 : Math.min(1, cJ / .25);
        var xJ, FJ;
        return this.down = gJ((FJ = PJ, CJ(xJ = WJ, RJ(tJ(eJ, xJ), FJ)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class LJ {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(JJ, ZJ, cJ) {
        const eJ = Math.hypot(JJ, ZJ),
          sJ = Math.max(0, Math.min(1, (eJ - 2) / 2)),
          nJ = {
            yaw: JJ * (1 - sJ),
            pitch: ZJ * (1 - sJ),
            dtSec: cJ
          };
        for (this.entries.push(nJ), this.windowSec += cJ; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let WJ = 0,
          PJ = 0;
        for (const FJ of this.entries) WJ += FJ.yaw * FJ.dtSec, PJ += FJ.pitch * FJ.dtSec;
        const xJ = this.windowSec > 0 ? {
          yaw: WJ / this.windowSec,
          pitch: PJ / this.windowSec
        } : {
          yaw: nJ.yaw,
          pitch: nJ.pitch
        };
        return {
          yaw: JJ * sJ + xJ.yaw,
          pitch: ZJ * sJ + xJ.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class AJ {
      constructor() {
        this.calibrator = new IJ, this.gravity = new wJ, this.smoother = new LJ
      }
      process(JJ, ZJ, cJ) {
        const eJ = Math.max(0, Math.min(.05, ZJ));
        this.calibrator.update({
          ...JJ,
          dtSec: eJ
        });
        const sJ = this.calibrator.correct(JJ.gyro);
        let nJ = sJ.y;
        "player" === cJ && JJ.accel && (nJ = ((JJ, ZJ) => {
          const cJ = JJ.y * ZJ.y + JJ.z * ZJ.z;
          return -Math.sign(cJ) * Math.min(1.41 * Math.abs(cJ), Math.hypot(JJ.y, JJ.z))
        })(sJ, this.gravity.update(sJ, JJ.accel, eJ)));
        const WJ = this.smoother.apply(nJ, sJ.x, eJ),
          PJ = ((JJ, ZJ) => {
            const cJ = Math.hypot(JJ, ZJ);
            if (cJ >= 1) return {
              yaw: JJ,
              pitch: ZJ
            };
            const eJ = cJ / 1;
            return {
              yaw: JJ * eJ,
              pitch: ZJ * eJ
            }
          })(WJ.yaw, WJ.pitch);
        return {
          yawDeg: PJ.yaw * eJ,
          pitchDeg: PJ.pitch * eJ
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
    const bJ = (JJ, ZJ) => {
      var cJ, eJ, sJ;
      const nJ = ZJ * hJ,
        WJ = null !== (cJ = JJ.beta) && void 0 !== cJ ? cJ : 0,
        PJ = null !== (eJ = JJ.gamma) && void 0 !== eJ ? eJ : 0;
      return {
        x: WJ * Math.cos(nJ) - PJ * Math.sin(nJ),
        y: WJ * Math.sin(nJ) + PJ * Math.cos(nJ),
        z: null !== (sJ = JJ.alpha) && void 0 !== sJ ? sJ : 0
      }
    };
    var EJ = cJ(10158);
    class HJ {
      constructor(JJ, ZJ, cJ) {
        this.hid = JJ, this.sink = ZJ, this.onControllersChanged = cJ, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = JJ => {
          this.openController(JJ.device).catch((JJ => {
            console.warn("Could not open motion controller", JJ)
          }))
        }, this.onDisconnect = JJ => {
          this.opening.has(JJ.device) && this.disconnectedWhileOpening.add(JJ.device);
          const ZJ = this.controllers.get(JJ.device);
          ZJ && (this.forget(ZJ), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const JJ = await this.hid.getDevices();
        for (const ZJ of JJ) await this.openController(ZJ).catch((JJ => {
          console.warn("Could not open motion controller", JJ)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const JJ of [...this.controllers.values()]) this.forget(JJ);
        this.onControllersChanged()
      }
      async request() {
        const JJ = await this.hid.requestDevice({
          filters: EJ.l
        });
        let ZJ = 0;
        for (const cJ of JJ) await this.openController(cJ).catch((JJ => {
          console.warn("Could not open motion controller", JJ), ZJ++
        }));
        return ZJ
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((JJ => null !== (0, EJ.f)(JJ.vendorId, JJ.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((JJ => JJ.kind))
      }
      forget(JJ) {
        JJ.device.removeEventListener("inputreport", JJ.onReport), this.controllers.get(JJ.device) === JJ && this.controllers.delete(JJ.device)
      }
      async openController(JJ) {
        const ZJ = (0, EJ.f)(JJ.vendorId, JJ.productId);
        if (!ZJ || !this.running || this.controllers.has(JJ) || this.opening.has(JJ)) return;
        this.opening.add(JJ);
        let cJ = !1;
        try {
          JJ.opened || await JJ.open()
        } finally {
          this.opening.delete(JJ), cJ = this.disconnectedWhileOpening.delete(JJ)
        }
        if (cJ) return void JJ.close().catch((JJ => {
          console.debug("Could not close an unplugged motion controller", JJ)
        }));
        if (!this.running) return;
        const eJ = {
          device: JJ,
          kind: ZJ,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: JJ => {
            this.onReport(eJ, JJ)
          }
        };
        this.controllers.set(JJ, eJ), JJ.addEventListener("inputreport", eJ.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(eJ)
        } catch (sJ) {
          console.warn(`Could not turn on motion for ${ZJ}`, sJ), this.controllers.get(JJ) === eJ && (this.forget(eJ), this.onControllersChanged())
        }
      }
      async enableMotion(JJ) {
        let {
          device: ZJ,
          kind: cJ
        } = JJ;
        if ((0, EJ.h)(cJ))
          for (const eJ of EJ.E[cJ]) await ZJ.receiveFeatureReport(eJ).catch((JJ => {
            console.debug(`Motion controller feature report ${eJ} unavailable`, JJ)
          }));
        else
          for (let eJ = 0; eJ < 2; eJ++)
            for (const {
                subcommand: JJ,
                args: cJ
              }
              of EJ.H) await ZJ.sendReport(EJ.J, (0, EJ.e)(this.switchPacketCounter++, JJ, cJ)), await new Promise((JJ => {
              setTimeout(JJ, 60)
            }))
      }
      onReport(JJ, ZJ) {
        const cJ = (0, EJ.w)(JJ.kind, ZJ.reportId, ZJ.data, JJ.device.productId);
        if (!cJ) return;
        const eJ = null === JJ.lastEventMs ? 0 : (ZJ.timeStamp - JJ.lastEventMs) / 1e3;
        JJ.lastEventMs = ZJ.timeStamp;
        let sJ = cJ.dtSec;
        if (null !== sJ && eJ > 0 && (sJ = Math.max(.001, Math.min(.017, eJ / cJ.readings.length))), null === sJ && null !== cJ.sensorClock && (0, EJ.h)(JJ.kind)) {
          const ZJ = (0, EJ.A)(JJ.kind, JJ.lastClock, cJ.sensorClock);
          JJ.lastClock = cJ.sensorClock, sJ = 0 === ZJ ? null : ZJ
        }
        if (JJ.lastReadingMs = ZJ.timeStamp, this.isPreferred(JJ, ZJ.timeStamp))
          for (const WJ of cJ.readings) {
            var nJ;
            this.sink(WJ, null !== (nJ = sJ) && void 0 !== nJ ? nJ : eJ, `hid${JJ.openedOrder}`)
          }
      }
      isPreferred(JJ, ZJ) {
        const cJ = JJ => 1e6 * EJ.t[JJ.kind] + JJ.openedOrder;
        for (const eJ of this.controllers.values())
          if (eJ !== JJ && ZJ - eJ.lastReadingMs < 500 && cJ(eJ) < cJ(JJ)) return !1;
        return !0
      }
    }
    var aJ = cJ(80);
    const vJ = () => DeviceMotionEvent,
      zJ = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, aJ.isMobile)(),
      QJ = () => {
        var JJ;
        const ZJ = null === (JJ = window.screen.orientation) || void 0 === JJ ? void 0 : JJ.angle;
        return "number" === typeof ZJ ? ZJ : "number" === typeof window.orientation ? window.orientation : 0
      };
    class VJ {
      constructor(JJ, ZJ) {
        this.sink = JJ, this.onStateChanged = ZJ, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((JJ => {
            console.warn("Could not enable the motion sensor", JJ)
          }))
        }, this.onMotion = JJ => {
          const ZJ = JJ.rotationRate;
          if (!ZJ || null === ZJ.alpha && null === ZJ.beta && null === ZJ.gamma) return;
          const cJ = null === this.lastEventMs ? 0 : (JJ.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = JJ.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: bJ(ZJ, QJ()),
            accel: null
          }, cJ, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof vJ().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const JJ = vJ().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof JJ) return void this.listen();
        let ZJ;
        this.disarmGestureRequest();
        try {
          ZJ = await JJ.call(DeviceMotionEvent)
        } catch (cJ) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), cJ
        }
        this.wanted && ("granted" === ZJ ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(JJ) {
        this.state !== JJ && (this.state = JJ, this.onStateChanged())
      }
    }
    const GJ = "controllerGyroStatusChanged",
      kJ = {
        YG: 0,
        lG: 0
      },
      dJ = JJ => {
        var ZJ, cJ;
        return "undefined" === typeof document || (null === (ZJ = null === (cJ = document.featurePolicy) || void 0 === cJ ? void 0 : cJ.allowsFeature(JJ)) || void 0 === ZJ || ZJ)
      };
    class MJ {
      constructor() {
        this.processor = new AJ, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = JJ => {
          const ZJ = JJ.gyroAiming && PJ.f.hasConnectedPad();
          var cJ, eJ;
          ZJ !== this.phoneRunning && (this.phoneRunning = ZJ, ZJ ? null === (cJ = this.phone) || void 0 === cJ || cJ.start() : null === (eJ = this.phone) || void 0 === eJ || eJ.stop());
          if (JJ.gyroAiming !== this.running) {
            var sJ, nJ;
            if (this.running = JJ.gyroAiming, this.running) null === (sJ = this.hid) || void 0 === sJ || sJ.start().catch((JJ => {
              console.warn("Could not open motion controllers", JJ)
            }));
            else null === (nJ = this.hid) || void 0 === nJ || nJ.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          sJ.j.ph(GJ, this.getStatus())
        };
        const JJ = (() => {
            var JJ;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (JJ = navigator.hid) && void 0 !== JJ ? JJ : null
          })(),
          ZJ = dJ("hid");
        this.hidBlocked = null !== JJ && !ZJ, this.hid = JJ && ZJ ? new HJ(JJ, ((JJ, ZJ, cJ) => {
          this.lastHidReadingMs = performance.now(), this.feed(JJ, ZJ, "player", cJ)
        }), this.publishStatus) : null;
        const cJ = dJ("accelerometer") && dJ("gyroscope");
        this.phoneBlocked = zJ() && !cJ, this.phone = zJ() && cJ ? new VJ(((JJ, ZJ, cJ) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(JJ, ZJ, "local", cJ)
        }), this.publishStatus) : null, sJ.j.subscribe(FJ.d, this.syncWithSettings), PJ.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, FJ.g)()), this.publishStatus()
        })), this.syncWithSettings((0, FJ.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var JJ, ZJ, cJ, eJ;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (JJ = null === (ZJ = this.hid) || void 0 === ZJ ? void 0 : ZJ.getConnectedKinds()) && void 0 !== JJ ? JJ : [],
          phoneMotion: null !== (cJ = null === (eJ = this.phone) || void 0 === eJ ? void 0 : eJ.getState()) && void 0 !== cJ ? cJ : "off",
          padConnected: PJ.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var JJ;
        await (null === (JJ = this.phone) || void 0 === JJ ? void 0 : JJ.requestPermission())
      }
      drainLookDelta() {
        const JJ = performance.now();
        JJ - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = JJ;
        const ZJ = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const cJ = (0, FJ.g)();
        return cJ.gyroAiming && (JJ => {
          let {
            activation: ZJ,
            isHeld: cJ,
            useButton: eJ,
            gyroButton: sJ
          } = JJ;
          return "always" === ZJ || cJ("aiming" === ZJ ? eJ : sJ)
        })({
          activation: cJ.gyroActivation,
          isHeld: JJ => xJ.b.isButtonHeld(JJ),
          useButton: (0, WJ.g)("use"),
          gyroButton: cJ.gyroButton
        }) ? ((JJ, ZJ) => ({
          YG: -JJ.yawDeg * ZJ * hJ,
          lG: -JJ.pitchDeg * ZJ * hJ
        }))(ZJ, cJ.gyroSensitivity) : kJ
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(JJ, ZJ) {
        this.feed(JJ, ZJ, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(JJ, ZJ, cJ, eJ) {
        this.source !== eJ && (this.processor.reset(), this.source = eJ);
        const sJ = this.processor.process(JJ, ZJ, cJ);
        this.pendingYawDeg += sJ.yawDeg, this.pendingPitchDeg += sJ.pitchDeg
      }
    }
    let YJ = null;
    const uJ = () => (YJ || (YJ = new MJ), YJ),
      OJ = () => {
        const [JJ, ZJ] = (0, eJ.useState)((() => uJ().getStatus()));
        return (0, nJ.f)(GJ, ZJ), (0, eJ.useEffect)((() => {
          ZJ(uJ().getStatus())
        }), []), JJ
      }
  },
  10158: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => gJ,
      E: () => AJ,
      H: () => LJ,
      J: () => jJ,
      e: () => wJ,
      f: () => xJ,
      h: () => eJ,
      l: () => PJ,
      p: () => FJ,
      t: () => iJ,
      w: () => qJ
    });
    const eJ = JJ => "dualShock4" === JJ || "dualSense" === JJ,
      sJ = 1356,
      nJ = 1406,
      WJ = [{
        vendorId: sJ,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: sJ,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: sJ,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: sJ,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: sJ,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: nJ,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: nJ,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: nJ,
        productId: 8199,
        kind: "joyConRight"
      }],
      PJ = WJ.map((JJ => {
        let {
          vendorId: ZJ,
          productId: cJ
        } = JJ;
        return {
          vendorId: ZJ,
          productId: cJ
        }
      })),
      xJ = (JJ, ZJ) => {
        var cJ, eJ;
        return null !== (cJ = null === (eJ = WJ.find((cJ => cJ.vendorId === JJ && cJ.productId === ZJ))) || void 0 === eJ ? void 0 : eJ.kind) && void 0 !== cJ ? cJ : null
      },
      FJ = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      iJ = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      hJ = 2e3 / 32767,
      SJ = 1 / 8192,
      RJ = 936 / 13371,
      CJ = (JJ, ZJ, cJ) => ({
        x: JJ.getInt16(ZJ, !0) * cJ,
        y: JJ.getInt16(ZJ + 2, !0) * cJ,
        z: JJ.getInt16(ZJ + 4, !0) * cJ
      }),
      tJ = JJ => 0 === JJ.x && 0 === JJ.y && 0 === JJ.z,
      gJ = (JJ, ZJ, cJ) => null === ZJ ? null : "dualShock4" === JJ ? 16 * (cJ - ZJ & 65535) / 3 / 1e6 : (cJ - ZJ >>> 0) / 3 / 1e6,
      pJ = (JJ, ZJ) => "joyConRight" === ZJ ? {
        x: JJ.y,
        y: -JJ.z,
        z: -JJ.x
      } : {
        x: -JJ.y,
        y: JJ.z,
        z: -JJ.x
      },
      qJ = (JJ, ZJ, cJ, sJ) => eJ(JJ) ? ((JJ, ZJ, cJ, eJ) => {
        const sJ = ((JJ, ZJ, cJ) => "dualShock4" === JJ ? 1 === ZJ && cJ >= 63 ? 0 : 17 === ZJ && cJ >= 65 ? 2 : null : 1 === ZJ && cJ >= 62 ? 0 : 49 === ZJ && cJ >= 63 ? 1 : null)(JJ, ZJ, cJ.byteLength);
        if (null === sJ) return null;
        if (2976 === eJ && 1 === ZJ && 0 !== (4 & cJ.getUint8(30))) return null;
        const nJ = sJ + ("dualShock4" === JJ ? 12 : 15),
          WJ = CJ(cJ, nJ, hJ),
          PJ = CJ(cJ, nJ + 6, SJ);
        return tJ(WJ) && tJ(PJ) ? null : {
          readings: [{
            gyro: WJ,
            accel: PJ
          }],
          dtSec: null,
          sensorClock: "dualShock4" === JJ ? cJ.getUint16(sJ + 9, !0) : cJ.getUint32(sJ + 27, !0)
        }
      })(JJ, ZJ, cJ, sJ) : ((JJ, ZJ, cJ) => {
        if (48 !== ZJ && 49 !== ZJ || cJ.byteLength < 48) return null;
        const eJ = [];
        for (let sJ = 0; sJ < 3; sJ++) {
          const ZJ = CJ(cJ, 12 + 12 * sJ, 244e-6),
            nJ = CJ(cJ, 18 + 12 * sJ, RJ);
          if (tJ(nJ) && tJ(ZJ)) return null;
          eJ.push({
            gyro: pJ(nJ, JJ),
            accel: pJ(ZJ, JJ)
          })
        }
        return {
          readings: eJ,
          dtSec: .005,
          sensorClock: null
        }
      })(JJ, ZJ, cJ),
      jJ = 1,
      IJ = [0, 1, 64, 64, 0, 1, 64, 64],
      wJ = (JJ, ZJ, cJ) => new Uint8Array([15 & JJ, ...IJ, ZJ, ...cJ]),
      LJ = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      AJ = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  9514: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => MJ,
      e: () => yJ,
      f: () => LJ,
      h: () => RJ.h,
      k: () => OJ,
      o: () => uJ,
      s: () => AJ,
      u: () => KJ,
      v: () => RJ.n,
      x: () => RJ.s,
      y: () => DJ,
      z: () => RJ.y,
      C: () => VJ
    });
    var eJ = cJ(45),
      sJ = cJ(16),
      nJ = cJ(18),
      WJ = cJ(1532),
      PJ = cJ(1325),
      xJ = cJ(9489),
      FJ = cJ(9519),
      iJ = cJ(9475),
      hJ = cJ(9471),
      SJ = cJ(9521),
      RJ = cJ(1471),
      CJ = cJ(9473),
      tJ = cJ(9943),
      gJ = cJ(5142),
      pJ = cJ(98);
    class qJ {
      constructor(JJ) {
        this.deps = JJ, this.pads = new Map
      }
      observe(JJ, ZJ, cJ) {
        if (!this.deps.touchOnly) return;
        const eJ = this.pads.get(ZJ.id);
        "proven" !== eJ && cJ ? (this.pads.set(ZJ.id, "proven"), void 0 !== eJ && this.deps.onReleased(ZJ, JJ, JJ.timestampMs - eJ)) : void 0 === eJ && (this.pads.set(ZJ.id, JJ.timestampMs), this.deps.onHeld(ZJ, JJ)), this.deps.setMayHide("proven" === this.pads.get(ZJ.id))
      }
    }
    const jJ = JJ => JJ.values.flatMap(((JJ, ZJ) => JJ >= CJ.P ? [String(ZJ)] : [])).join(",") || "none",
      IJ = (JJ, ZJ, eJ, sJ, nJ) => {
        const WJ = (0, RJ.e)(),
          PJ = document.visibilityState,
          xJ = document.hasFocus(),
          FJ = "xx" === JJ ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => cJ(4097))), Promise.resolve().then((() => cJ(1334))), Promise.resolve().then((() => cJ(119)))]).then((cJ => {
          let [{
            logControllerHudHoldToGtag: iJ
          }, {
            logClientLineFromEveryPage: hJ
          }, {
            siteUsed: SJ
          }] = cJ;
          iJ(JJ, ZJ.family, null === nJ ? void 0 : Math.round(nJ / 1e3)), hJ(FJ, wJ(ZJ, eJ, sJ, nJ, WJ, PJ, xJ, SJ))
        }), (() => {}))
      },
      wJ = (JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) => {
        var xJ;
        const FJ = {
          pad_id: JJ.id.slice(0, 120),
          pad_family: JJ.family,
          pad_mapping: null !== (xJ = null === cJ || void 0 === cJ ? void 0 : cJ.mapping) && void 0 !== xJ ? xJ : "unread",
          pad_axes: cJ ? String(cJ.axes.length) : "unread",
          pad_buttons: cJ ? String(cJ.buttons.length) : "unread",
          pressed: jJ(ZJ),
          ms_since_touch: null === sJ ? "none" : String(Math.round(ZJ.timestampMs - sJ)),
          visibility: nJ,
          focused: String(WJ),
          site: PJ
        };
        return null !== eJ && (FJ.held_ms = String(Math.round(eJ))), FJ
      };
    const LJ = JJ => !JJ.repeat && !(0, tJ.c)(JJ.key),
      AJ = "PadHidesCursor";
    let bJ = !1;
    const EJ = JJ => {
        JJ !== bJ && (bJ = JJ, document.documentElement.classList.toggle(AJ, JJ))
      },
      HJ = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(JJ) {
          let ZJ = !1,
            cJ = !1;
          JJ.values.forEach(((JJ, eJ) => {
            const sJ = JJ >= (this.buttonsDown[eJ] ? CJ.Q : CJ.P);
            sJ && !this.buttonsDown[eJ] && (ZJ = !0, cJ = !0), this.buttonsDown[eJ] = sJ
          }));
          return [JJ.leftStick, JJ.rightStick].forEach(((JJ, eJ) => {
            const sJ = this.stickAnchors[eJ];
            Math.hypot(JJ.x, JJ.y) < (sJ ? CJ.Q : .3) ? this.stickAnchors[eJ] = null : (!sJ || Math.hypot(JJ.x - sJ.x, JJ.y - sJ.y) >= .3) && (this.stickAnchors[eJ] = {
              x: JJ.x,
              y: JJ.y
            }, ZJ = !0, cJ ||= !sJ)
          })), ZJ && (this.lastActivityMs = JJ.timestampMs), this.onlyMovedOn = ZJ && !cJ, ZJ
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(JJ) {
          return !(JJ - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((JJ => JJ)) || this.stickAnchors.some((JJ => null !== JJ)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((JJ => null !== JJ))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      aJ = (vJ = () => hJ.f.getActiveGamepad(), new qJ({
        touchOnly: "touchOnly" === (0, pJ.d)(),
        setMayHide: RJ.p,
        onHeld: (JJ, ZJ) => {
          IJ("xx", JJ, ZJ, vJ(), null)
        },
        onReleased: (JJ, ZJ, cJ) => {
          IJ("released", JJ, ZJ, vJ(), cJ)
        }
      }));
    var vJ;
    let zJ = null,
      QJ = !1;
    const VJ = () => QJ;
    let GJ = null,
      kJ = !1,
      dJ = null;
    const MJ = () => dJ;
    let YJ = !1;
    const uJ = (JJ, ZJ) => {
        if (!HJ.observe(JJ)) return !1;
        if (aJ.observe(JJ, ZJ, HJ.isStickOffRest()), YJ && HJ.wasOnlyMoveOn() && !(0, RJ.h)()) return !1;
        YJ = !1, QJ = !1;
        const cJ = !(0, RJ.h)();
        return cJ && (zJ = JJ, dJ = !bJ && kJ && GJ ? {
          ...GJ
        } : null), kJ = !1, (0, RJ.n)("gamepad"), EJ(!0), (0, SJ.l)((0, xJ.i)()), cJ
      },
      OJ = JJ => !(0, RJ.h)() || JJ === zJ,
      KJ = () => {
        HJ.reset()
      },
      lJ = () => {
        const JJ = sJ.d.get("activeInputDevice"),
          ZJ = "gamepad" === JJ ? hJ.f.getActivePad() : null;
        return {
          device: JJ,
          inGame: (0, PJ.w)(),
          padMovesMouse: null !== ZJ && (0, iJ.f)(ZJ.id)
        }
      },
      NJ = JJ => {
        document.pointerLockElement ? GJ = null : (GJ ??= {
          x: 0,
          y: 0
        }, GJ.x = JJ.clientX, GJ.y = JJ.clientY)
      },
      yJ = () => {
        const JJ = new gJ.b,
          ZJ = ZJ => {
            JJ.reset(), YJ = !1, (0, RJ.n)(ZJ)
          },
          cJ = JJ => {
            if (JJ.isTrusted) {
              if (JJ instanceof KeyboardEvent) {
                if ((0, RJ.l)(JJ), !LJ(JJ)) return;
                QJ = !0
              }
              if (JJ instanceof PointerEvent && "touch" === JJ.pointerType) return GJ = null, void ZJ("touch");
              JJ instanceof PointerEvent && (NJ(JJ), kJ = !0), ("pointerdown" !== JJ.type || (JJ => {
                let {
                  device: ZJ,
                  inGame: cJ,
                  padMovesMouse: eJ
                } = JJ;
                return !("gamepad" === ZJ && eJ && cJ)
              })(lJ())) && ZJ("keyboardMouse")
            }
          },
          eJ = JJ => {
            JJ.isTrusted && (GJ = null, ZJ("touch"))
          },
          WJ = JJ => {
            JJ.isTrusted && "touch" !== JJ.pointerType && !JJ.relatedTarget && (GJ = null)
          },
          PJ = cJ => {
            if (!cJ.isTrusted || "touch" === cJ.pointerType) return;
            NJ(cJ);
            const eJ = cJ.movementX || 0,
              nJ = cJ.movementY || 0;
            if (0 === eJ && 0 === nJ) return;
            if (kJ = !0, EJ(!1), "keyboardMouse" === sJ.d.get("activeInputDevice")) return;
            const WJ = HJ.isHolding(cJ.timeStamp),
              PJ = lJ(),
              xJ = (JJ => {
                let {
                  device: ZJ,
                  inGame: cJ,
                  padMovesMouse: eJ,
                  padHolding: sJ
                } = JJ;
                return ("gamepad" !== ZJ || !eJ) && "keyboardMouse" !== ZJ && (cJ || !sJ)
              })({
                ...PJ,
                inGame: PJ.inGame && (0, FJ.e)(),
                padHolding: WJ
              });
            xJ && JJ.add(eJ, nJ, cJ.timeStamp) && (ZJ("keyboardMouse"), YJ = HJ.isStickOffRest())
          },
          xJ = JJ => {
            EJ("gamepad" === JJ)
          },
          iJ = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", cJ, iJ), window.addEventListener("pointerdown", cJ, iJ), window.addEventListener("wheel", cJ, iJ), window.addEventListener("touchstart", eJ, iJ), window.addEventListener("pointermove", PJ, iJ), window.addEventListener("pointerout", WJ, iJ);
        const hJ = nJ.j.subscribe("appManagerUpdated|activeInputDevice", xJ);
        return xJ(sJ.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", cJ, iJ), window.removeEventListener("pointerdown", cJ, iJ), window.removeEventListener("wheel", cJ, iJ), window.removeEventListener("touchstart", eJ, iJ), window.removeEventListener("pointermove", PJ, iJ), window.removeEventListener("pointerout", WJ, iJ), GJ = null, nJ.j.unsubscribe(hJ), EJ(!1)
        }
      },
      DJ = () => {
        const [JJ, ZJ] = (0, eJ.useState)(xJ.i);
        return (0, WJ.f)(xJ.b, (() => {
          ZJ((0, xJ.i)())
        })), (0, WJ.f)(hJ.c, (() => {
          ZJ((0, xJ.i)())
        })), JJ
      }
  },
  9493: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      f: () => sJ
    });
    const eJ = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      sJ = JJ => eJ.includes(JJ)
  },
  9984: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => nJ,
      f: () => xJ,
      g: () => PJ
    });
    var eJ = cJ(1532),
      sJ = cJ(1489);
    const nJ = "controllerInventoryCursorChanged",
      WJ = {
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
      PJ = () => {
        var JJ, ZJ;
        return (0, eJ.h)(nJ, null !== (JJ = null === (ZJ = (0, sJ.e)()) || void 0 === ZJ ? void 0 : ZJ.getInventoryCursorState()) && void 0 !== JJ ? JJ : WJ)
      },
      xJ = () => {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = (0, sJ.e)()) || void 0 === ZJ ? void 0 : ZJ.isPadSteppingSlots()) && void 0 !== JJ && JJ
      }
  },
  9981: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      g: () => PJ,
      h: () => xJ,
      i: () => WJ,
      l: () => nJ,
      n: () => iJ,
      q: () => hJ
    });
    let eJ = null;
    const sJ = new Set,
      nJ = JJ => (eJ = JJ, () => {
        if (eJ === JJ) {
          eJ = null;
          for (const JJ of sJ) JJ()
        }
      }),
      WJ = JJ => (sJ.add(JJ), () => {
        sJ.delete(JJ)
      }),
      PJ = () => eJ,
      xJ = () => null !== eJ;
    let FJ = null;
    const iJ = JJ => {
        FJ = JJ
      },
      hJ = () => {
        const JJ = FJ;
        return FJ = null, JJ
      },
      SJ = (JJ, ZJ) => {
        var cJ, eJ;
        return null !== (cJ = null !== (eJ = JJ.find((JJ => JJ.element === ZJ))) && void 0 !== eJ ? eJ : JJ.find((JJ => JJ.element.contains(ZJ)))) && void 0 !== cJ ? cJ : null
      }
  },
  9990: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      h: () => WJ
    });
    var eJ = cJ(45);
    const sJ = new WeakMap,
      nJ = JJ => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = sJ.get(JJ)) || void 0 === cJ ? void 0 : cJ.current) && void 0 !== ZJ ? ZJ : null
      },
      WJ = (JJ, ZJ) => {
        const cJ = (0, eJ.useRef)(ZJ);
        cJ.current = ZJ;
        const nJ = (0, eJ.useRef)(null);
        (0, eJ.useEffect)((() => {
          const ZJ = JJ.current,
            eJ = nJ.current;
          ZJ !== eJ && (eJ && sJ.get(eJ) === cJ && sJ.delete(eJ), nJ.current = ZJ, ZJ && sJ.set(ZJ, cJ))
        })), (0, eJ.useEffect)((() => () => {
          const JJ = nJ.current;
          JJ && sJ.get(JJ) === cJ && sJ.delete(JJ), nJ.current = null
        }), [])
      }
  },
  10124: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => FJ,
      i: () => hJ,
      k: () => iJ,
      l: () => xJ,
      n: () => RJ
    });
    var eJ = cJ(18),
      sJ = cJ(2178),
      nJ = cJ(1489),
      WJ = cJ(1471);
    const PJ = JJ => {
        var ZJ, cJ;
        return (0, WJ.h)() && null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getGlyphForNoaAction(JJ)) && void 0 !== ZJ ? ZJ : null
      },
      xJ = "controllerGlyph:",
      FJ = JJ => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getPadGlyphIconName(JJ)) && void 0 !== ZJ ? ZJ : `${xJ}xbox/${JJ}`
      },
      iJ = JJ => JJ.startsWith(xJ),
      hJ = JJ => {
        var ZJ, cJ;
        return iJ(JJ) && null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getPadGlyphIconUrl(JJ)) && void 0 !== ZJ ? ZJ : null
      },
      SJ = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", WJ.d, sJ.f, sJ.d],
      RJ = JJ => {
        const ZJ = SJ.map((ZJ => eJ.j.subscribe(ZJ, JJ)));
        return () => {
          for (const JJ of ZJ) eJ.j.unsubscribe(JJ)
        }
      }
  },
  9519: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ,
      e: () => iJ,
      h: () => xJ,
      i: () => PJ
    });
    var eJ = cJ(16),
      sJ = cJ(1748),
      nJ = cJ(1884);
    const WJ = new Map,
      PJ = (JJ, ZJ) => (WJ.has(JJ) && console.warn(`Gameplay blocker "${JJ}" registered twice; the newer one replaces it.`), WJ.set(JJ, ZJ), () => {
        WJ.get(JJ) === ZJ && WJ.delete(JJ)
      }),
      xJ = () => (0, nJ.d)(document.activeElement),
      FJ = function() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [ZJ, cJ] of WJ)
          if (!JJ.includes(ZJ) && cJ()) return ZJ;
        return null
      },
      iJ = function() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === eJ.d.get("gameState") && (!(0, sJ.l)() && (!xJ() && null === FJ(JJ)))
      }
  },
  9473: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => nJ,
      B: () => hJ,
      D: () => jJ,
      E: () => zJ,
      H: () => IJ,
      I: () => pJ,
      J: () => gJ,
      L: () => FJ,
      P: () => SJ,
      Q: () => RJ,
      S: () => sJ,
      U: () => eJ,
      W: () => LJ,
      Y: () => aJ,
      _: () => QJ,
      ab: () => wJ,
      d: () => VJ,
      g: () => vJ,
      h: () => iJ,
      k: () => xJ,
      l: () => PJ,
      o: () => bJ,
      s: () => qJ,
      w: () => AJ
    });
    const eJ = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      sJ = eJ.length,
      nJ = function() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(sJ).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: JJ
        }
      },
      WJ = Object.fromEntries(eJ.map(((JJ, ZJ) => [JJ, ZJ]))),
      PJ = JJ => WJ[JJ],
      xJ = function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const eJ = Math.hypot(JJ.x, JJ.y);
        if (eJ <= ZJ) return {
          x: 0,
          y: 0
        };
        const sJ = Math.min(1, (eJ - ZJ) / Math.max(1e-4, cJ - ZJ));
        return {
          x: JJ.x / eJ * sJ,
          y: JJ.y / eJ * sJ
        }
      },
      FJ = ["exponential", "linear", "boost"],
      iJ = (JJ, ZJ) => {
        const cJ = Math.hypot(JJ.x, JJ.y);
        if (0 === cJ) return {
          x: 0,
          y: 0
        };
        const eJ = ((JJ, ZJ) => {
          const cJ = Math.max(0, Math.min(1, JJ));
          return "linear" === ZJ ? cJ : cJ * cJ
        })(cJ, ZJ);
        return {
          x: JJ.x / cJ * eJ,
          y: JJ.y / cJ * eJ
        }
      },
      hJ = .5,
      SJ = .3,
      RJ = .2,
      CJ = PJ("LT"),
      tJ = PJ("RT"),
      gJ = JJ => JJ === CJ || JJ === tJ,
      pJ = (JJ, ZJ) => {
        const cJ = PJ(ZJ);
        return gJ(cJ) ? JJ[cJ] > .35 : JJ[cJ] >= hJ
      },
      qJ = (JJ, ZJ) => JJ.map(((JJ, cJ) => gJ(cJ) ? ZJ[cJ] ? JJ > .35 : JJ >= .55 : JJ >= hJ)),
      jJ = ["Up", "Down", "Left", "Right"],
      IJ = JJ => jJ.includes(JJ),
      wJ = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(JJ.x, JJ.y) < ZJ ? null : Math.abs(JJ.x) > Math.abs(JJ.y) ? JJ.x > 0 ? "Right" : "Left" : JJ.y > 0 ? "Down" : "Up"
      },
      LJ = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      AJ = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      bJ = ["default", "slow", "off"],
      EJ = 800,
      HJ = 250,
      aJ = (JJ, ZJ) => "off" === ZJ ? null : "slow" === ZJ ? {
        initialDelayMs: Math.max(JJ.initialDelayMs, EJ),
        intervalMs: Math.max(JJ.intervalMs, HJ)
      } : JJ;
    class vJ {
      constructor(JJ) {
        this.readTiming = JJ, this.xx = !1, this.timing = null, this.nextFireMs = 0
      }
      update(JJ, ZJ) {
        return JJ ? this.xx ? !!(this.timing && ZJ >= this.nextFireMs) && (this.nextFireMs = ZJ + this.timing.intervalMs, !0) : (this.xx = !0, this.timing = this.readTiming(), this.nextFireMs = ZJ + (null !== (cJ = null === (eJ = this.timing) || void 0 === eJ ? void 0 : eJ.initialDelayMs) && void 0 !== cJ ? cJ : 0), !0) : (this.xx = !1, !1);
        var cJ, eJ
      }
      reset() {
        this.xx = !1
      }
    }
    const zJ = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      QJ = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class VJ {
      constructor(JJ) {
        this.timer = JJ, this.direction = null
      }
      update(JJ, ZJ) {
        return JJ !== this.direction && (this.timer.reset(), this.direction = JJ), this.timer.update(null !== JJ, ZJ) ? JJ : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  9999: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      h: () => nJ
    });
    let eJ = -1 / 0;
    const sJ = () => {
        eJ = performance.now()
      },
      nJ = JJ => performance.now() - eJ < JJ
  },
  9950: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => nJ
    });
    var eJ = cJ(9489),
      sJ = cJ(9473);
    const nJ = JJ => (0, sJ.Y)(JJ, (0, eJ.g)().buttonRepeat),
      WJ = JJ => new sJ.g((() => nJ(JJ)))
  },
  9502: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      g: () => nJ,
      j: () => PJ
    });
    var eJ = cJ(18),
      sJ = cJ(9489);
    const nJ = (JJ, ZJ) => "OpenShop" === JJ ? "shop" === ZJ : "OpenLobbyLeaderboard" !== JJ || "leaderboard" === ZJ;
    let WJ = !1;
    const PJ = JJ => {
        JJ !== WJ && (WJ = JJ, eJ.j.ph(sJ.b, (0, sJ.g)()))
      },
      xJ = () => ((JJ, ZJ) => "shop" === JJ && ZJ ? "shop" : "leaderboard")((0, sJ.g)().leaderboardButton, WJ)
  },
  9495: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      $: () => qJ,
      C: () => PJ,
      D: () => wJ,
      E: () => SJ,
      G: () => RJ,
      I: () => hJ,
      K: () => IJ,
      N: () => FJ,
      Q: () => pJ,
      T: () => HJ,
      U: () => jJ,
      V: () => tJ,
      Y: () => gJ,
      Z: () => CJ,
      b: () => kJ,
      db: () => QJ,
      f: () => MJ,
      g: () => aJ,
      hb: () => nJ,
      k: () => WJ,
      kb: () => LJ,
      l: () => EJ,
      m: () => AJ,
      mb: () => dJ,
      pb: () => bJ,
      q: () => VJ,
      u: () => GJ,
      y: () => iJ,
      z: () => xJ
    });
    var eJ = cJ(9486),
      sJ = cJ(9473);
    const nJ = {
        min: 25,
        max: 500,
        step: 5
      },
      WJ = {
        min: 25,
        max: 100,
        step: 5
      },
      PJ = {
        min: 0,
        max: .4,
        step: .01
      },
      xJ = {
        min: 25,
        max: 300,
        step: 5
      },
      FJ = {
        min: .5,
        max: 6,
        step: .1
      },
      iJ = (JJ, ZJ) => {
        if (!Number.isFinite(JJ)) return ZJ.min;
        const cJ = ZJ.min + Math.round((JJ - ZJ.min) / ZJ.step) * ZJ.step,
          eJ = Math.min(ZJ.max, Math.max(ZJ.min, cJ));
        return Math.round(1e3 * eJ) / 1e3
      },
      hJ = JJ => `${Math.round(JJ)}%`,
      SJ = JJ => hJ(100 * JJ),
      RJ = JJ => `${JJ.toFixed(1)}\xd7`,
      CJ = [{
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
      tJ = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      gJ = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      pJ = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      qJ = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      jJ = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      IJ = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      wJ = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      LJ = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      AJ = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      bJ = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      EJ = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      HJ = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      aJ = {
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
      vJ = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      zJ = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      QJ = eJ.d.map((JJ => {
        let {
          group: ZJ,
          actions: cJ
        } = JJ;
        const eJ = cJ.map((JJ => ({
          kind: "action",
          action: JJ
        })));
        return {
          titleKey: vJ[ZJ],
          rows: "gameplay" === ZJ ? [...zJ, ...eJ] : eJ
        }
      })),
      VJ = sJ.U.filter((JJ => "Home" !== JJ)),
      GJ = 1e4;
    class kJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = JJ, this.openButton = ZJ, this.accepts = cJ, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(JJ, ZJ) {
        var cJ;
        this.updateIgnored(JJ, ZJ);
        const eJ = ZJ - (null !== (cJ = this.startMs) && void 0 !== cJ ? cJ : ZJ) >= 250;
        for (const sJ of VJ)
          if (sJ !== this.cancelButton && eJ && !this.ignoredUntilMs.has(sJ) && JJ.wasPressed(sJ) && this.accepts(sJ)) return {
            kind: "bind",
            button: sJ
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (JJ.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = ZJ
        }
        return null === this.cancelDownAtMs ? null : JJ.isHeld(this.cancelButton) && ZJ - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : JJ.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(JJ) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (JJ - this.cancelDownAtMs) / 700)
      }
      updateIgnored(JJ, ZJ) {
        if (null === this.startMs) {
          this.startMs = ZJ;
          for (const ZJ of VJ) JJ.isDown(ZJ) && this.ignoredUntilMs.set(ZJ, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, ZJ + 250)
        }
        for (const [cJ, eJ] of this.ignoredUntilMs) {
          const sJ = JJ.isDown(cJ);
          eJ === 1 / 0 ? sJ || cJ !== this.openButton ? sJ || this.ignoredUntilMs.delete(cJ) : this.ignoredUntilMs.set(cJ, ZJ + 250) : ZJ >= eJ ? this.ignoredUntilMs.delete(cJ) : sJ && this.ignoredUntilMs.set(cJ, 1 / 0)
        }
      }
    }
    const dJ = 6e3;
    class MJ {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(JJ, ZJ) {
        let {
          pressed: cJ,
          xx: eJ
        } = JJ;
        if (cJ) {
          const JJ = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== JJ && ZJ - JJ < 1500 ? [...this.pressesAtMs, ZJ] : [ZJ], this.pressesAtMs.length >= 3) return 1
        }
        return eJ ? (this.downAtMs ??= ZJ, Math.min(1, (ZJ - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  6030: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      i: () => WJ
    });
    var eJ = cJ(45);
    const sJ = new WeakMap,
      nJ = JJ => {
        var ZJ;
        const cJ = JJ.closest("[data-pad-slider]");
        return cJ && null !== (ZJ = sJ.get(cJ)) && void 0 !== ZJ ? ZJ : null
      },
      WJ = (JJ, ZJ) => {
        const cJ = (0, eJ.useRef)(ZJ);
        cJ.current = ZJ, (0, eJ.useEffect)((() => {
          if (JJ.current) return ((JJ, ZJ) => (sJ.set(JJ, ZJ), () => {
            sJ.get(JJ) === ZJ && sJ.delete(JJ)
          }))(JJ.current, {
            adjust: JJ => {
              cJ.current.adjust(JJ)
            },
            setFraction: JJ => {
              cJ.current.setFraction(JJ)
            },
            endDrag: () => {
              cJ.current.endDrag()
            }
          })
        }), [JJ])
      }
  },
  10109: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      d: () => WJ,
      f: () => nJ,
      h: () => eJ,
      i: () => PJ,
      m: () => FJ,
      n: () => iJ
    });
    const eJ = "controllerActionWheelOpen",
      sJ = "controllerActionWheelAim",
      nJ = "controllerActionWheelCommit",
      WJ = "controllerActionWheelClose",
      PJ = "controllerActionWheelPick";
    let xJ = !1;
    const FJ = () => xJ,
      iJ = JJ => {
        xJ = JJ
      }
  },
  10102: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      d: () => sJ
    });
    let eJ = 0;
    const sJ = () => {
        eJ++
      },
      nJ = () => eJ
  },
  10017: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ,
      e: () => sJ,
      h: () => WJ,
      k: () => nJ,
      m: () => eJ,
      o: () => FJ
    });
    const eJ = "controllerQuickChatWheelOpen",
      sJ = "controllerQuickChatWheelAim",
      nJ = "controllerQuickChatWheelCommit",
      WJ = "controllerQuickChatWheelClose";
    let PJ = !1;
    const xJ = () => PJ,
      FJ = JJ => {
        PJ = JJ
      }
  },
  10028: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      f: () => sJ
    });
    var eJ = cJ(18);
    const sJ = "localBlockBroken";

    function nJ() {
      return {
        onPlayerChangeBlock(JJ, ZJ, cJ, nJ, WJ, PJ) {
          "Air" === PJ && eJ.j.ph(sJ)
        }
      }
    }
  },
  10026: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    var eJ = cJ(1287);

    function sJ(JJ, ZJ) {
      var cJ, sJ;
      try {
        const cJ = (0, eJ.e)();
        if ("function" === typeof cJ) {
          const eJ = new cJ(JJ, ZJ);
          if (eJ.type === JJ) return eJ
        }
      } catch {}
      const nJ = document.createEvent("Event");
      return nJ.initEvent(JJ, null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.bubbles) && void 0 !== cJ && cJ, null !== (sJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.cancelable) && void 0 !== sJ && sJ), nJ
    }
  },
  10069: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(10071),
      sJ = cJ(640),
      nJ = cJ(119);

    function WJ(JJ) {
      var ZJ, cJ;
      if ((0, sJ.G)(JJ)) return !0;
      const WJ = null !== (ZJ = null === (cJ = nJ.siteUsedData[nJ.siteUsed]) || void 0 === cJ ? void 0 : cJ.adConfig.showRewardedAds) && void 0 !== ZJ && ZJ;
      for (const sJ in JJ) {
        const ZJ = JJ[sJ];
        if (null !== ZJ && void 0 !== ZJ && ZJ.items)
          for (const JJ in ZJ.items)
            if ((0, eJ.m)(ZJ.items[JJ], WJ)) return !1
      }
      return !0
    }
  },
  10118: () => {},
  9523: (JJ, ZJ, cJ) => {
    var eJ = {
      "./nintendo/A.svg": 9532,
      "./nintendo/B.svg": 9534,
      "./nintendo/Down.svg": 9536,
      "./nintendo/Home.svg": 9543,
      "./nintendo/LB.svg": 9551,
      "./nintendo/LS.svg": 9555,
      "./nintendo/LT.svg": 9560,
      "./nintendo/Left.svg": 9567,
      "./nintendo/LeftStick.svg": 9572,
      "./nintendo/Menu.svg": 9577,
      "./nintendo/RB.svg": 9585,
      "./nintendo/RS.svg": 9593,
      "./nintendo/RT.svg": 9599,
      "./nintendo/Right.svg": 9602,
      "./nintendo/RightStick.svg": 9611,
      "./nintendo/Up.svg": 9619,
      "./nintendo/View.svg": 9624,
      "./nintendo/X.svg": 9633,
      "./nintendo/Y.svg": 9635,
      "./playstation/A.svg": 9643,
      "./playstation/B.svg": 9652,
      "./playstation/Down.svg": 9659,
      "./playstation/Home.svg": 9667,
      "./playstation/LB.svg": 9675,
      "./playstation/LS.svg": 9681,
      "./playstation/LT.svg": 9685,
      "./playstation/Left.svg": 9688,
      "./playstation/LeftStick.svg": 9697,
      "./playstation/Menu.svg": 9699,
      "./playstation/RB.svg": 9705,
      "./playstation/RS.svg": 9709,
      "./playstation/RT.svg": 9716,
      "./playstation/Right.svg": 9723,
      "./playstation/RightStick.svg": 9729,
      "./playstation/Up.svg": 9732,
      "./playstation/View.svg": 9734,
      "./playstation/X.svg": 9740,
      "./playstation/Y.svg": 9743,
      "./steamdeck/A.svg": 9748,
      "./steamdeck/B.svg": 9752,
      "./steamdeck/Down.svg": 9754,
      "./steamdeck/Home.svg": 9759,
      "./steamdeck/LB.svg": 9764,
      "./steamdeck/LS.svg": 9773,
      "./steamdeck/LT.svg": 9782,
      "./steamdeck/Left.svg": 9791,
      "./steamdeck/LeftStick.svg": 9794,
      "./steamdeck/Menu.svg": 9798,
      "./steamdeck/RB.svg": 9801,
      "./steamdeck/RS.svg": 9806,
      "./steamdeck/RT.svg": 9810,
      "./steamdeck/Right.svg": 9813,
      "./steamdeck/RightStick.svg": 9819,
      "./steamdeck/Up.svg": 9825,
      "./steamdeck/View.svg": 9828,
      "./steamdeck/X.svg": 9830,
      "./steamdeck/Y.svg": 9833,
      "./xbox/A.svg": 9835,
      "./xbox/B.svg": 9839,
      "./xbox/Down.svg": 9847,
      "./xbox/Home.svg": 9850,
      "./xbox/LB.svg": 9855,
      "./xbox/LS.svg": 9860,
      "./xbox/LT.svg": 9863,
      "./xbox/Left.svg": 9872,
      "./xbox/LeftStick.svg": 9877,
      "./xbox/Menu.svg": 9880,
      "./xbox/RB.svg": 9889,
      "./xbox/RS.svg": 9892,
      "./xbox/RT.svg": 9900,
      "./xbox/Right.svg": 9905,
      "./xbox/RightStick.svg": 9914,
      "./xbox/Up.svg": 9919,
      "./xbox/View.svg": 9924,
      "./xbox/X.svg": 9933,
      "./xbox/Y.svg": 9940
    };

    function sJ(JJ) {
      var ZJ = nJ(JJ);
      return cJ(ZJ)
    }

    function nJ(JJ) {
      if (!cJ.o(eJ, JJ)) {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }
      return eJ[JJ]
    }
    sJ.keys = function() {
      return Object.keys(eJ)
    }, sJ.resolve = nJ, JJ.exports = sJ, sJ.id = 9523
  },
  9532: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  9534: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  9536: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9543: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9551: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  9555: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9560: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  9567: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9572: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9577: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  9585: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  9593: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9599: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  9602: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9611: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9619: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9624: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  9633: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  9635: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  9643: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  9652: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  9659: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  9667: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  9675: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  9681: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  9685: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  9688: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  9697: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9699: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  9705: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  9709: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  9716: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  9723: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  9729: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9732: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  9734: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  9740: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  9743: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  9748: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9752: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9754: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9759: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  9764: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  9773: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9782: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  9791: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9794: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9798: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  9801: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  9806: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9810: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RT.a0523211130959598bed.svg"
  },
  9813: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9819: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9825: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9828: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  9830: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9833: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  9835: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  9839: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  9847: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  9850: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  9855: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  9860: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  9863: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  9872: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  9877: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  9880: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  9889: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  9892: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  9900: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  9905: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  9914: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  9919: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  9924: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  9933: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  9940: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);