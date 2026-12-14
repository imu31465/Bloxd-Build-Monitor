export const id = 269;
export const ids = [269];
export const modules = {
  41331: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      isMoreOptionsInFooter: () => XY,
      isOnboardingShort: () => TY,
      showOnboardingPopup: () => RY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(1604),
      VY = bY(1776),
      yY = bY(2814),
      pY = bY(1900),
      ZY = bY(1621),
      fY = bY(1197),
      CY = bY(6405),
      oY = bY(2004),
      FY = bY(446),
      xY = bY(2001),
      KY = bY(3148),
      eY = bY(1447),
      DY = bY(38605),
      GY = bY(4110),
      AY = bY(2860),
      LY = bY(1440),
      mY = bY(1813),
      PY = bY(1418);
    const rY = "OnboardingMorePanel";

    function jY(YY) {
      let {
        open: QY,
        onToggle: bY
      } = YY;
      const {
        t: lY
      } = (0, qY.B)();
      return (0, PY.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": QY,
        "aria-controls": QY ? rY : void 0,
        onClick: () => {
          QY || (0, CY.n)("more"), bY()
        },
        children: [lY("homePage:onboardingMoreOptions"), (0, PY.jsx)(mY.e, {
          name: QY ? "caret-up" : "caret-down"
        })]
      })
    }
    const cY = Object.entries(oY.e).filter((YY => {
      let [, QY] = YY;
      return "default" === QY.cosmeticPack
    }));

    function hY(YY) {
      return xY.c.default.colourGroups[YY].colours.map(((YY, QY) => {
        let {
          rbg: bY,
          order: lY
        } = YY;
        return {
          rbg: bY,
          order: lY,
          index: QY
        }
      })).sort(((YY, QY) => YY.order - QY.order))
    }
    const wY = hY("eyes"),
      dY = hY("skin");

    function gY(YY, QY) {
      var bY;
      if (void 0 === QY || "default" !== (null === (bY = (0, KY.k)(YY, QY)) || void 0 === bY ? void 0 : bY.cosmeticPack)) return null;
      const lY = (0, KY.h)(QY);
      return lY && [lY[0], Number(lY[1])]
    }

    function zY(YY, QY, bY) {
      return `${YY}_${QY}_${bY}`
    }

    function iY(YY) {
      let {
        label: QY,
        colours: bY,
        picked: lY,
        onPick: HY
      } = YY;
      const {
        t: BY
      } = (0, qY.B)();
      return (0, PY.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, PY.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: QY
        }), (0, PY.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": QY,
          children: bY.map(((YY, QY) => {
            let {
              rbg: bY,
              index: qY
            } = YY;
            return (0, PY.jsx)("button", {
              type: "button",
              className: vY()("OnboardingSwatch", {
                OnboardingSwatchSelected: qY === lY
              }),
              style: {
                backgroundColor: `rgb(${bY.join(",")})`
              },
              role: "radio",
              "aria-checked": qY === lY,
              "aria-label": BY("homePage:onboardingColour", {
                number: QY + 1
              }),
              onClick: () => {
                HY(qY)
              }
            }, qY)
          }))
        })]
      })
    }

    function uY(YY) {
      let {
        moreOptions: QY,
        onToggleMoreOptions: bY,
        moreOptionsBelowPresets: HY
      } = YY;
      const {
        t: BY
      } = (0, qY.B)(), {
        userContext: VY,
        isUserContextUpdating: yY
      } = (0, LY.c)(), [, pY] = (0, lY.useReducer)((YY => YY + 1), 0), ZY = (0, lY.useRef)({}), fY = (0, lY.useRef)(null), oY = (0, lY.useRef)({}), xY = (0, AY.e)(), KY = {
        ...VY.getPlayerCosmetics(),
        ...fY.current
      }, mY = (0, lY.useRef)(null);
      (0, lY.useEffect)((() => {
        var YY;
        QY && (null === (YY = mY.current) || void 0 === YY || YY.scrollIntoView({
          block: "nearest"
        }))
      }), [QY]);
      const hY = (YY, QY) => {
          (0, DY.b)(YY, Object.entries(QY)), xY.current ? pY() : YY.publishUpdateIfCurrent()
        },
        uY = function(YY) {
          let {
            isDefault: QY = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const bY = {
            ...!yY && VY.isLoggedIn() ? oY.current : fY.current,
            ...YY
          };
          if (!yY) return fY.current = null, oY.current = {}, void hY(VY, bY);
          fY.current = bY, QY || (oY.current = {
            ...oY.current,
            ...YY
          }), pY(), eY.userContextManager.getCurrentUserContext().then((YY => {
            if (fY.current !== bY) return;
            fY.current = null;
            const QY = oY.current;
            oY.current = {};
            const lY = YY.isLoggedIn() ? QY : bY;
            0 !== Object.keys(lY).length ? hY(YY, lY) : xY.current && pY()
          })).catch((YY => {
            console.warn("Couldn't put on the onboarding look held for the account", YY), fY.current === bY && (fY.current = null, oY.current = {}, xY.current && pY())
          }))
        },
        OY = (0, lY.useRef)(!1);
      (0, lY.useEffect)((() => {
        OY.current || (OY.current = !0, !yY && VY.isLoggedIn() || uY((0, FY.jc)(cY)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, lY.useEffect)((() => () => {
        VY.publishUpdateIfCurrent()
      }), [VY]);
      const WY = gY("eyes", KY.eyes),
        tY = gY("skin", KY.skin);
      return (0, PY.jsxs)(PY.Fragment, {
        children: [(0, PY.jsx)("div", {
          className: "OnboardingPresets",
          children: cY.map(((YY, QY) => {
            let [bY, {
              cosmetics: lY
            }] = YY;
            const HY = function(YY, QY) {
              return Object.entries(QY).every((QY => {
                let [bY, lY] = QY;
                return "skin" === bY || ("eyes" === bY ? (null === (HY = gY("eyes", YY.eyes)) || void 0 === HY ? void 0 : HY[0]) === (null === (vY = gY("eyes", lY)) || void 0 === vY ? void 0 : vY[0]) : YY[bY] === lY);
                var HY, vY
              }))
            }(KY, lY);
            return (0, PY.jsx)("button", {
              type: "button",
              className: vY()("OnboardingPreset", {
                OnboardingPresetSelected: HY
              }),
              "aria-label": BY("homePage:onboardingPreset", {
                number: QY + 1
              }),
              "aria-pressed": HY,
              onClick: () => {
                (0, CY.n)(`preset.${bY}`);
                const {
                  eyes: YY,
                  skin: QY
                } = ZY.current;
                uY({
                  ...lY,
                  ...void 0 !== YY && {
                    eyes: zY("eyes", gY("eyes", lY.eyes)[0], YY)
                  },
                  ...void 0 !== QY && {
                    skin: zY("skin", "0", QY)
                  }
                })
              },
              children: (0, PY.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${bY}_preview.png)`
                }
              })
            }, bY)
          }))
        }), HY && (0, PY.jsx)(jY, {
          open: QY,
          onToggle: bY
        }), QY && (0, PY.jsxs)("div", {
          ref: mY,
          id: rY,
          className: "OnboardingMore",
          children: [(0, PY.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, PY.jsx)(GY.e, {
              cosmetics: KY
            })
          }), (0, PY.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, PY.jsx)(iY, {
              label: BY("homePage:onboardingEyeColour"),
              colours: wY,
              picked: null === WY || void 0 === WY ? void 0 : WY[1],
              onPick: YY => {
                var QY;
                (0, CY.n)("eyes"), ZY.current.eyes = YY, uY({
                  eyes: zY("eyes", null !== (QY = null === WY || void 0 === WY ? void 0 : WY[0]) && void 0 !== QY ? QY : "0", YY)
                })
              }
            }), (0, PY.jsx)(iY, {
              label: BY("homePage:onboardingSkinColour"),
              colours: dY,
              picked: null === tY || void 0 === tY ? void 0 : tY[1],
              onPick: YY => {
                (0, CY.n)("skin"), ZY.current.skin = YY, uY({
                  skin: zY("skin", "0", YY)
                })
              }
            })]
          })]
        })]
      })
    }
    var OY = bY(978),
      WY = bY(105),
      tY = bY(2806);

    function EY(YY) {
      let {
        disabled: QY,
        loading: bY,
        onPress: lY,
        withIcon: HY
      } = YY;
      const {
        t: vY
      } = (0, qY.B)();
      return (0, PY.jsxs)(pY.e, {
        className: "OnboardingSignInButton",
        disabled: QY,
        loading: bY,
        onClick: lY,
        children: [HY && (0, PY.jsx)(mY.e, {
          name: "user"
        }), vY("appPrompts:signInAction")]
      })
    }

    function UY(YY) {
      const {
        t: QY
      } = (0, qY.B)();
      return (0, PY.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, PY.jsx)(mY.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, PY.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, PY.jsx)("span", {
            children: QY("appPrompts:signInTitle")
          }), (0, PY.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: QY("appPrompts:optional")
          })]
        }), (0, PY.jsx)(EY, {
          ...YY,
          withIcon: !1
        })]
      })
    }
    var NY = bY(1577),
      IY = bY(16),
      sY = bY(38081),
      nY = bY(1914),
      MY = bY(2213);

    function aY(YY) {
      const {
        t: QY
      } = (0, qY.B)(), {
        userContext: bY,
        isUserContextUpdating: HY
      } = (0, LY.c)(), vY = HY ? null : bY.getPlayerName(), BY = (0, lY.useRef)(null), [VY, yY] = (0, lY.useState)((() => null === vY ? (0, NY.f)() : null)), [ZY, fY] = (0, lY.useState)(null), [oY, FY] = (0, lY.useState)(!1), [xY, KY] = (0, lY.useState)(!1), eY = (0, lY.useRef)("kp"), DY = (0, AY.e)(), GY = (0, lY.useRef)(null !== VY), rY = (0, lY.useRef)(!1), jY = (0, lY.useRef)(null), cY = null !== VY && void 0 !== VY ? VY : vY, hY = (0, lY.useRef)(null), wY = YY => {
        BY.current && (BY.current.value = YY), yY(YY)
      }, dY = (0, lY.useRef)(!1);
      (0, lY.useEffect)((() => {
        var YY, QY;
        !xY && dY.current && (dY.current = !1, null === (YY = BY.current) || void 0 === YY || YY.focus(), null === (QY = BY.current) || void 0 === QY || QY.select())
      }), [xY]);
      const gY = (0, lY.useRef)(null);
      (0, lY.useEffect)((() => {
        var YY;
        null !== ZY && (null === (YY = gY.current) || void 0 === YY || YY.scrollIntoView({
          block: "nearest"
        }))
      }), [ZY]);
      const zY = (YY, QY) => {
        const bY = document.activeElement === BY.current || dY.current;
        KY(!0), fY(null), YY.then((YY => {
          DY.current && (KY(!1), dY.current = bY, QY(YY))
        }))
      };
      (0, lY.useEffect)((() => {
        var YY, QY;
        IY.d.get("isTouchScreen") || (null === (YY = BY.current) || void 0 === YY || YY.focus(), null === (QY = BY.current) || void 0 === QY || QY.select())
      }), []);
      const iY = () => {
          (0, CY.q)(eY.current), YY()
        },
        uY = (YY, QY) => {
          var bY, lY;
          if (jY.current === YY) return eY.current = null !== (bY = null === (lY = hY.current) || void 0 === lY ? void 0 : lY.outcome) && void 0 !== bY ? bY : "kp", void iY();
          jY.current = YY, fY(QY)
        },
        OY = YY => "refused" === YY.outcome ? YY.message : QY((0, sY.f)(YY.failure)),
        WY = YY => !(YY.length >= NY.n) && (fY({
          kind: "error",
          message: QY("homePage:changeNameMinLengthError", {
            length: NY.n
          })
        }), !0),
        tY = YY => {
          var lY, HY, qY;
          YY.toLowerCase() !== (null === (lY = null !== (HY = null === (qY = hY.current) || void 0 === qY ? void 0 : qY.name) && void 0 !== HY ? HY : vY) || void 0 === lY ? void 0 : lY.toLowerCase()) ? WY(YY) || zY((0, sY.b)(bY, YY), (bY => {
            "taken" !== bY.outcome ? "refused" !== bY.outcome && "failed" !== bY.outcome ? bY.name !== YY ? (eY.current = "suffixed", hY.current = {
              name: bY.name,
              outcome: eY.current
            }, wY(bY.name), fY({
              kind: "suffixed",
              taken: YY,
              name: bY.name
            })) : iY() : uY(YY, {
              kind: "error",
              message: OY(bY)
            }) : uY(YY, {
              kind: "error",
              message: QY("homePage:onboardingNameAllTaken")
            })
          })) : iY()
        };
      (0, lY.useEffect)((() => {
        if (!xY || null !== vY || !rY.current) return;
        const YY = setTimeout((() => {
          rY.current = !1, KY(!1), uY(cY, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(YY)
        }
      }), [xY, vY]), (0, lY.useEffect)((() => {
        if (null === vY) return;
        const YY = GY.current && "kp" === eY.current && bY.isLoggedIn();
        GY.current = !1, jY.current = null, "noAccount" === (null === ZY || void 0 === ZY ? void 0 : ZY.kind) && fY(null), YY && wY(vY), rY.current && (rY.current = !1, KY(!1), tY(YY ? vY : cY))
      }), [vY]);
      const EY = "error" === (null === ZY || void 0 === ZY ? void 0 : ZY.kind) ? ZY.message : "noAccount" === (null === ZY || void 0 === ZY ? void 0 : ZY.kind) ? QY("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, PY.jsxs)("div", {
          className: "OnboardingNameField",
          ref: gY,
          onFocus: YY => {
            YY.target === BY.current && FY(!0)
          },
          children: [(0, PY.jsx)("div", {
            className: "OnboardingSubtitle",
            children: QY("general:name")
          }), null === cY && (0, PY.jsx)(nY.d, {}), null !== cY && (0, PY.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, PY.jsx)(MY.b, {
              className: "OnboardingNameInput",
              ariaLabel: QY("general:name"),
              maxLength: NY.j,
              defaultValue: cY,
              domRef: BY,
              forcedText: xY ? cY : null,
              onEnter: () => {
                var YY;
                null === (YY = BY.current) || void 0 === YY || YY.blur()
              },
              onValueChange: YY => {
                const bY = (0, NY.v)(YY);
                bY !== YY && BY.current && (BY.current.value = bY), fY(bY !== YY ? {
                  kind: "error",
                  message: QY("homePage:nameCharacters")
                } : null), bY !== cY && (eY.current = "changed"), yY(bY)
              }
            }), (0, PY.jsx)(pY.e, {
              className: "OnboardingRandomName",
              ariaLabel: QY("homePage:onboardingRandomName"),
              disabled: xY,
              onClick: () => {
                (() => {
                  if (fY(null), null === vY || bY.isLoggedIn()) return wY((0, NY.f)()), void(eY.current = "rolled");
                  zY((0, sY.h)(bY), (YY => {
                    var QY, lY;
                    if ("refused" === YY.outcome || "failed" === YY.outcome) return wY(bY.getPlayerName()), eY.current = null !== (QY = null === (lY = hY.current) || void 0 === lY ? void 0 : lY.outcome) && void 0 !== QY ? QY : "kp", void fY({
                      kind: "error",
                      message: OY(YY)
                    });
                    eY.current = "rolled", hY.current = {
                      name: YY.name,
                      outcome: "rolled"
                    }, wY(YY.name)
                  }))
                })()
              },
              children: (0, PY.jsx)(mY.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === ZY || void 0 === ZY ? void 0 : ZY.kind) && (0, PY.jsx)("div", {
            className: "OnboardingNameNote",
            children: QY("homePage:onboardingNameSuffixed", {
              taken: ZY.taken,
              name: ZY.name
            })
          }), null !== EY && (0, PY.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: EY
          })]
        }),
        submit: () => {
          if (!xY && null !== cY) {
            if (null === vY) {
              if (WY(cY)) return;
              return dY.current = document.activeElement === BY.current, rY.current = !0, KY(!0), void fY(null)
            }
            tY(cY)
          }
        },
        busy: xY,
        ready: null !== cY,
        hadFocus: oY
      }
    }

    function XY(YY) {
      return YY < 500
    }

    function TY(YY) {
      return YY < 320
    }

    function RY() {
      const YY = {
          finished: !1,
          signIn: !1
        },
        QY = {
          press: null
        };
      return VY.NotificationProvider.showCustomPopup({
        body: bY => (0, PY.jsx)(SY, {
          onFinish: QY => {
            YY.finished || ((0, CY.k)(), QY && (0, CY.y)(), YY.finished = !0, YY.signIn = QY, bY())
          },
          doneRef: QY
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var YY;
          null === (YY = QY.press) || void 0 === YY || YY.call(QY)
        },
        onClose: () => {
          YY.finished || (0, CY.g)(), YY.signIn && (0, yY.e)()
        }
      })
    }

    function SY(YY) {
      let {
        onFinish: QY,
        doneRef: bY
      } = YY;
      const {
        t: HY
      } = (0, qY.B)(), [VY, yY] = (0, lY.useState)(!1), oY = (0, lY.useRef)(!1), FY = aY((() => {
        QY(oY.current)
      })), xY = YY => {
        oY.current = YY, yY(YY), FY.submit()
      };
      (0, lY.useEffect)((() => {
        !FY.busy && VY && yY(!1)
      }), [FY.busy, VY]);
      const KY = FY.busy ? VY ? "signIn" : "done" : null,
        eY = YY => ({
          loading: KY === YY,
          disabled: !FY.ready || null !== KY && KY !== YY
        }),
        DY = FY.ready && !FY.busy ? () => {
          xY(!1)
        } : null,
        GY = function() {
          const YY = "one_screen_signin" === OY.b.onboarding_popup_v1 && (0, WY.isMobileApp)(),
            [QY, bY] = (0, lY.useState)(!1),
            HY = (0, AY.e)();
          (0, lY.useEffect)((() => {
            YY && (0, tY.e)().then((YY => {
              HY.current && bY(YY)
            }))
          }), [YY, HY]);
          const {
            userContext: vY,
            isUserContextUpdating: qY
          } = (0, LY.c)(), [BY, VY] = (0, lY.useState)(!qY);
          (0, lY.useEffect)((() => {
            qY || VY(!0)
          }), [qY]);
          const yY = YY && QY && BY && !vY.isLoggedIn(),
            pY = (0, lY.useRef)(!1);
          return (0, lY.useEffect)((() => {
            yY && !pY.current && (pY.current = !0, (0, CY.v)())
          }), [yY]), yY
        }(),
        mY = () => {
          xY(!0)
        };
      (0, lY.useEffect)((() => (bY.press = DY, () => {
        bY.press = null
      })));
      const [rY, cY] = (0, lY.useState)(!1), hY = function(YY) {
        const [QY, bY] = (0, lY.useState)(!1);
        return (0, lY.useLayoutEffect)((() => {
          if (YY) return (0, BY.b)((YY => {
            let {
              height: QY
            } = YY;
            bY(TY(QY))
          }))
        }), [YY]), YY && QY
      }(FY.hadFocus), wY = (0, lY.useRef)(null);
      (0, lY.useLayoutEffect)((() => {
        hY && wY.current && (wY.current.scrollTop = 0)
      }), [hY]);
      const dY = (0, fY.n)(((YY, QY) => XY(QY))) || hY,
        gY = () => {
          cY(!rY)
        };
      return (0, lY.useEffect)((() => {
        (0, CY.r)()
      }), []), (0, PY.jsxs)("div", {
        className: vY()("Onboarding", {
          OnboardingShort: hY
        }),
        children: [(0, PY.jsx)(ZY.e, {
          children: HY("homePage:onboardingTitle")
        }), (0, PY.jsxs)("div", {
          className: "OnboardingBody",
          ref: wY,
          children: [FY.field, (0, PY.jsx)(uY, {
            moreOptions: rY,
            onToggleMoreOptions: gY,
            moreOptionsBelowPresets: !dY
          })]
        }), GY && !dY && (0, PY.jsx)(UY, {
          ...eY("signIn"),
          onPress: mY
        }), (0, PY.jsxs)("div", {
          className: "OnboardingFooter",
          children: [dY && (0, PY.jsx)(jY, {
            open: rY,
            onToggle: gY
          }), GY && dY && (0, PY.jsx)(EY, {
            ...eY("signIn"),
            onPress: mY,
            withIcon: !0
          }), (0, PY.jsx)(pY.n, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...eY("done"),
            onClick: () => {
              xY(!1)
            },
            children: HY("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38605: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(2547),
      HY = bY(1956);
    const vY = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(YY, QY) {
        YY !== this.userContext && this.sendHeld(), this.userContext = YY;
        for (const [lY, HY] of QY) this.pending.set(lY, HY);
        if (null !== this.timer) return;
        const bY = this.lastSentAt + 1100 - Date.now();
        bY <= 0 ? this.send(YY) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), bY), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(YY) {
        const QY = Array.from(this.pending, (YY => {
          let [QY, bY] = YY;
          return {
            Yl: QY,
            Ql: bY
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), HY.c.updateCosmetics(YY, QY).catch((YY => {
          console.error("Failed to update cosmetics", YY)
        }))
      }
    };

    function qY(YY, QY) {
      for (const [bY, lY] of QY) YY.setPlayerCosmetics(bY, lY);
      if (null === lY.gameBridge.latest("connectedGame").websocketUrl) vY.save(YY, QY);
      else
        for (const [bY, HY] of QY) lY.gameBridge.send("updateMyCosmetic", {
          Yl: bY,
          Ql: HY
        })
    }
  },
  38081: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => eY,
      f: () => yY,
      g: () => FY,
      h: () => oY
    });
    var lY = bY(720),
      HY = bY(1577),
      vY = bY(1521),
      qY = bY(1447),
      BY = bY(2289);
    const VY = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function yY(YY) {
      return VY[YY]
    }

    function pY(YY) {
      return (0, BY.b)(YY) ? "outdated" : YY instanceof lY.d ? 429 === YY.httpCode ? "busy" : "server" : "offline"
    }

    function ZY(YY, QY, bY) {
      return (0, qY.postJsonWithMetricsCookiesAndJsonResponse)(`${vY.clientSideServerUrls.indexUrl}${QY}`, bY, {
        retries: 3
      }, YY.getMetricsCookies()).catch((YY => (console.error("Bad response from the server when trying to change name:", QY, YY), {
        outcome: "failed",
        failure: pY(YY)
      })))
    }

    function fY(YY) {
      return "outcome" in YY && "failed" === YY.outcome
    }

    function CY(YY) {
      return console.error("Error when trying to get with new name from DB", YY), {
        outcome: "refused",
        message: YY
      }
    }
    async function oY(YY) {
      const QY = await ZY(YY, "/index/name/random", {});
      return fY(QY) ? QY : "err" in QY ? CY(QY.err) : (YY.setPlayerName(QY.name), {
        outcome: "changed",
        name: QY.name
      })
    }
    async function FY(YY, QY) {
      const bY = await ZY(YY, "/index/name/update", {
        name: QY
      });
      return fY(bY) ? bY : "err" in bY ? CY(bY.err) : bY.nameExists ? {
        outcome: "taken"
      } : (YY.setPlayerName(QY), {
        outcome: "changed",
        name: QY
      })
    }

    function xY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const lY = 1 === QY ? 1 : 10 ** (QY - 1),
        vY = String(lY + Math.floor(bY() * (10 ** QY - lY)));
      return `${YY.slice(0,HY.j-QY)}${vY}`
    }
    const KY = [1, 2, 3, 4];
    async function eY(YY, QY) {
      const bY = await FY(YY, QY);
      if ("taken" !== bY.outcome) return bY;
      for (const lY of KY) {
        const bY = xY(QY, lY),
          HY = await FY(YY, bY);
        if ("taken" !== HY.outcome) return HY
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);