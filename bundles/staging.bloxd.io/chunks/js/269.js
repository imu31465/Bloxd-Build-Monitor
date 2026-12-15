export const id = 269;
export const ids = [269];
export const modules = {
  41011: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      isMoreOptionsInFooter: () => rO,
      isOnboardingShort: () => WO,
      showOnboardingPopup: () => AO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(1450),
      BO = EO(1631),
      HO = EO(2710),
      QO = EO(1768),
      hO = EO(1461),
      VO = EO(1077),
      tO = EO(6229),
      gO = EO(1877),
      wO = EO(404),
      bO = EO(1868),
      DO = EO(3080),
      UO = EO(1286),
      RO = EO(38308),
      KO = EO(4028),
      cO = EO(2762),
      FO = EO(1284),
      fO = EO(1674),
      GO = EO(1265);
    const ZO = "OnboardingMorePanel";

    function vO(OO) {
      let {
        open: yO,
        onToggle: EO
      } = OO;
      const {
        t: kO
      } = (0, nO.B)();
      return (0, GO.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": yO,
        "aria-controls": yO ? ZO : void 0,
        onClick: () => {
          yO || (0, tO.k)("more"), EO()
        },
        children: [kO("homePage:onboardingMoreOptions"), (0, GO.jsx)(fO.c, {
          name: yO ? "caret-up" : "caret-down"
        })]
      })
    }
    const JO = Object.entries(gO.b).filter((OO => {
      let [, yO] = OO;
      return "default" === yO.cosmeticPack
    }));

    function pO(OO) {
      return bO.b.default.colourGroups[OO].colours.map(((OO, yO) => {
        let {
          rbg: EO,
          order: kO
        } = OO;
        return {
          rbg: EO,
          order: kO,
          index: yO
        }
      })).sort(((OO, yO) => OO.order - yO.order))
    }
    const mO = pO("eyes"),
      jO = pO("skin");

    function sO(OO, yO) {
      var EO;
      if (void 0 === yO || "default" !== (null === (EO = (0, DO.j)(OO, yO)) || void 0 === EO ? void 0 : EO.cosmeticPack)) return null;
      const kO = (0, DO.h)(yO);
      return kO && [kO[0], Number(kO[1])]
    }

    function oO(OO, yO, EO) {
      return `${OO}_${yO}_${EO}`
    }

    function iO(OO) {
      let {
        label: yO,
        colours: EO,
        picked: kO,
        onPick: LO
      } = OO;
      const {
        t: dO
      } = (0, nO.B)();
      return (0, GO.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, GO.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: yO
        }), (0, GO.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": yO,
          children: EO.map(((OO, yO) => {
            let {
              rbg: EO,
              index: nO
            } = OO;
            return (0, GO.jsx)("button", {
              type: "button",
              className: zO()("OnboardingSwatch", {
                OnboardingSwatchSelected: nO === kO
              }),
              style: {
                backgroundColor: `rgb(${EO.join(",")})`
              },
              role: "radio",
              "aria-checked": nO === kO,
              "aria-label": dO("homePage:onboardingColour", {
                number: yO + 1
              }),
              onClick: () => {
                LO(nO)
              }
            }, nO)
          }))
        })]
      })
    }

    function lO(OO) {
      let {
        moreOptions: yO,
        onToggleMoreOptions: EO,
        moreOptionsBelowPresets: LO
      } = OO;
      const {
        t: dO
      } = (0, nO.B)(), {
        userContext: BO,
        isUserContextUpdating: HO
      } = (0, FO.d)(), [, QO] = (0, kO.useReducer)((OO => OO + 1), 0), hO = (0, kO.useRef)({}), VO = (0, kO.useRef)(null), gO = (0, kO.useRef)({}), bO = (0, cO.e)(), DO = {
        ...BO.getPlayerCosmetics(),
        ...VO.current
      }, fO = (0, kO.useRef)(null);
      (0, kO.useEffect)((() => {
        var OO;
        yO && (null === (OO = fO.current) || void 0 === OO || OO.scrollIntoView({
          block: "nearest"
        }))
      }), [yO]);
      const pO = (OO, yO) => {
          (0, RO.b)(OO, Object.entries(yO)), bO.current ? QO() : OO.publishUpdateIfCurrent()
        },
        lO = function(OO) {
          let {
            isDefault: yO = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const EO = {
            ...!HO && BO.isLoggedIn() ? gO.current : VO.current,
            ...OO
          };
          if (!HO) return VO.current = null, gO.current = {}, void pO(BO, EO);
          VO.current = EO, yO || (gO.current = {
            ...gO.current,
            ...OO
          }), QO(), UO.userContextManager.getCurrentUserContext().then((OO => {
            if (VO.current !== EO) return;
            VO.current = null;
            const yO = gO.current;
            gO.current = {};
            const kO = OO.isLoggedIn() ? yO : EO;
            0 !== Object.keys(kO).length ? pO(OO, kO) : bO.current && QO()
          })).catch((OO => {
            console.warn("Couldn't put on the onboarding look held for the account", OO), VO.current === EO && (VO.current = null, gO.current = {}, bO.current && QO())
          }))
        },
        TO = (0, kO.useRef)(!1);
      (0, kO.useEffect)((() => {
        TO.current || (TO.current = !0, !HO && BO.isLoggedIn() || lO((0, wO.Pb)(JO)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, kO.useEffect)((() => () => {
        BO.publishUpdateIfCurrent()
      }), [BO]);
      const uO = sO("eyes", DO.eyes),
        qO = sO("skin", DO.skin);
      return (0, GO.jsxs)(GO.Fragment, {
        children: [(0, GO.jsx)("div", {
          className: "OnboardingPresets",
          children: JO.map(((OO, yO) => {
            let [EO, {
              cosmetics: kO
            }] = OO;
            const LO = function(OO, yO) {
              return Object.entries(yO).every((yO => {
                let [EO, kO] = yO;
                return "skin" === EO || ("eyes" === EO ? (null === (LO = sO("eyes", OO.eyes)) || void 0 === LO ? void 0 : LO[0]) === (null === (zO = sO("eyes", kO)) || void 0 === zO ? void 0 : zO[0]) : OO[EO] === kO);
                var LO, zO
              }))
            }(DO, kO);
            return (0, GO.jsx)("button", {
              type: "button",
              className: zO()("OnboardingPreset", {
                OnboardingPresetSelected: LO
              }),
              "aria-label": dO("homePage:onboardingPreset", {
                number: yO + 1
              }),
              "aria-pressed": LO,
              onClick: () => {
                (0, tO.k)(`preset.${EO}`);
                const {
                  eyes: OO,
                  skin: yO
                } = hO.current;
                lO({
                  ...kO,
                  ...void 0 !== OO && {
                    eyes: oO("eyes", sO("eyes", kO.eyes)[0], OO)
                  },
                  ...void 0 !== yO && {
                    skin: oO("skin", "0", yO)
                  }
                })
              },
              children: (0, GO.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${EO}_preview.png)`
                }
              })
            }, EO)
          }))
        }), LO && (0, GO.jsx)(vO, {
          open: yO,
          onToggle: EO
        }), yO && (0, GO.jsxs)("div", {
          ref: fO,
          id: ZO,
          className: "OnboardingMore",
          children: [(0, GO.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, GO.jsx)(KO.d, {
              cosmetics: DO
            })
          }), (0, GO.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, GO.jsx)(iO, {
              label: dO("homePage:onboardingEyeColour"),
              colours: mO,
              picked: null === uO || void 0 === uO ? void 0 : uO[1],
              onPick: OO => {
                var yO;
                (0, tO.k)("eyes"), hO.current.eyes = OO, lO({
                  eyes: oO("eyes", null !== (yO = null === uO || void 0 === uO ? void 0 : uO[0]) && void 0 !== yO ? yO : "0", OO)
                })
              }
            }), (0, GO.jsx)(iO, {
              label: dO("homePage:onboardingSkinColour"),
              colours: jO,
              picked: null === qO || void 0 === qO ? void 0 : qO[1],
              onPick: OO => {
                (0, tO.k)("skin"), hO.current.skin = OO, lO({
                  skin: oO("skin", "0", OO)
                })
              }
            })]
          })]
        })]
      })
    }
    var TO = EO(860),
      uO = EO(92),
      qO = EO(2699);

    function xO(OO) {
      let {
        disabled: yO,
        loading: EO,
        onPress: kO,
        withIcon: LO
      } = OO;
      const {
        t: zO
      } = (0, nO.B)();
      return (0, GO.jsxs)(QO.d, {
        className: "OnboardingSignInButton",
        disabled: yO,
        loading: EO,
        onClick: kO,
        children: [LO && (0, GO.jsx)(fO.c, {
          name: "user"
        }), zO("appPrompts:signInAction")]
      })
    }

    function NO(OO) {
      const {
        t: yO
      } = (0, nO.B)();
      return (0, GO.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, GO.jsx)(fO.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, GO.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, GO.jsx)("span", {
            children: yO("appPrompts:signInTitle")
          }), (0, GO.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: yO("appPrompts:optional")
          })]
        }), (0, GO.jsx)(xO, {
          ...OO,
          withIcon: !1
        })]
      })
    }
    var IO = EO(1418),
      YO = EO(21),
      XO = EO(37762),
      aO = EO(1772),
      CO = EO(2086);

    function PO(OO) {
      const {
        t: yO
      } = (0, nO.B)(), {
        userContext: EO,
        isUserContextUpdating: LO
      } = (0, FO.d)(), zO = LO ? null : EO.getPlayerName(), dO = (0, kO.useRef)(null), [BO, HO] = (0, kO.useState)((() => null === zO ? (0, IO.g)() : null)), [hO, VO] = (0, kO.useState)(null), [gO, wO] = (0, kO.useState)(!1), [bO, DO] = (0, kO.useState)(!1), UO = (0, kO.useRef)("hh"), RO = (0, cO.e)(), KO = (0, kO.useRef)(null !== BO), ZO = (0, kO.useRef)(!1), vO = (0, kO.useRef)(null), JO = null !== BO && void 0 !== BO ? BO : zO, pO = (0, kO.useRef)(null), mO = OO => {
        dO.current && (dO.current.value = OO), HO(OO)
      }, jO = (0, kO.useRef)(!1);
      (0, kO.useEffect)((() => {
        var OO, yO;
        !bO && jO.current && (jO.current = !1, null === (OO = dO.current) || void 0 === OO || OO.focus(), null === (yO = dO.current) || void 0 === yO || yO.select())
      }), [bO]);
      const sO = (0, kO.useRef)(null);
      (0, kO.useEffect)((() => {
        var OO;
        null !== hO && (null === (OO = sO.current) || void 0 === OO || OO.scrollIntoView({
          block: "nearest"
        }))
      }), [hO]);
      const oO = (OO, yO) => {
        const EO = document.activeElement === dO.current || jO.current;
        DO(!0), VO(null), OO.then((OO => {
          RO.current && (DO(!1), jO.current = EO, yO(OO))
        }))
      };
      (0, kO.useEffect)((() => {
        var OO, yO;
        YO.e.get("isTouchScreen") || (null === (OO = dO.current) || void 0 === OO || OO.focus(), null === (yO = dO.current) || void 0 === yO || yO.select())
      }), []);
      const iO = () => {
          (0, tO.o)(UO.current), OO()
        },
        lO = (OO, yO) => {
          var EO, kO;
          if (vO.current === OO) return UO.current = null !== (EO = null === (kO = pO.current) || void 0 === kO ? void 0 : kO.outcome) && void 0 !== EO ? EO : "hh", void iO();
          vO.current = OO, VO(yO)
        },
        TO = OO => "refused" === OO.outcome ? OO.message : yO((0, XO.f)(OO.failure)),
        uO = OO => !(OO.length >= IO.j) && (VO({
          kind: "error",
          message: yO("homePage:changeNameMinLengthError", {
            length: IO.j
          })
        }), !0),
        qO = OO => {
          var kO, LO, nO;
          OO.toLowerCase() !== (null === (kO = null !== (LO = null === (nO = pO.current) || void 0 === nO ? void 0 : nO.name) && void 0 !== LO ? LO : zO) || void 0 === kO ? void 0 : kO.toLowerCase()) ? uO(OO) || oO((0, XO.e)(EO, OO), (EO => {
            "taken" !== EO.outcome ? "refused" !== EO.outcome && "failed" !== EO.outcome ? EO.name !== OO ? (UO.current = "suffixed", pO.current = {
              name: EO.name,
              outcome: UO.current
            }, mO(EO.name), VO({
              kind: "suffixed",
              taken: OO,
              name: EO.name
            })) : iO() : lO(OO, {
              kind: "error",
              message: TO(EO)
            }) : lO(OO, {
              kind: "error",
              message: yO("homePage:onboardingNameAllTaken")
            })
          })) : iO()
        };
      (0, kO.useEffect)((() => {
        if (!bO || null !== zO || !ZO.current) return;
        const OO = setTimeout((() => {
          ZO.current = !1, DO(!1), lO(JO, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(OO)
        }
      }), [bO, zO]), (0, kO.useEffect)((() => {
        if (null === zO) return;
        const OO = KO.current && "hh" === UO.current && EO.isLoggedIn();
        KO.current = !1, vO.current = null, "noAccount" === (null === hO || void 0 === hO ? void 0 : hO.kind) && VO(null), OO && mO(zO), ZO.current && (ZO.current = !1, DO(!1), qO(OO ? zO : JO))
      }), [zO]);
      const xO = "error" === (null === hO || void 0 === hO ? void 0 : hO.kind) ? hO.message : "noAccount" === (null === hO || void 0 === hO ? void 0 : hO.kind) ? yO("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, GO.jsxs)("div", {
          className: "OnboardingNameField",
          ref: sO,
          onFocus: OO => {
            OO.target === dO.current && wO(!0)
          },
          children: [(0, GO.jsx)("div", {
            className: "OnboardingSubtitle",
            children: yO("general:name")
          }), null === JO && (0, GO.jsx)(aO.d, {}), null !== JO && (0, GO.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, GO.jsx)(CO.d, {
              className: "OnboardingNameInput",
              ariaLabel: yO("general:name"),
              maxLength: IO.i,
              defaultValue: JO,
              domRef: dO,
              forcedText: bO ? JO : null,
              onEnter: () => {
                var OO;
                null === (OO = dO.current) || void 0 === OO || OO.blur()
              },
              onValueChange: OO => {
                const EO = (0, IO.q)(OO);
                EO !== OO && dO.current && (dO.current.value = EO), VO(EO !== OO ? {
                  kind: "error",
                  message: yO("homePage:nameCharacters")
                } : null), EO !== JO && (UO.current = "changed"), HO(EO)
              }
            }), (0, GO.jsx)(QO.d, {
              className: "OnboardingRandomName",
              ariaLabel: yO("homePage:onboardingRandomName"),
              disabled: bO,
              onClick: () => {
                (() => {
                  if (VO(null), null === zO || EO.isLoggedIn()) return mO((0, IO.g)()), void(UO.current = "rolled");
                  oO((0, XO.l)(EO), (OO => {
                    var yO, kO;
                    if ("refused" === OO.outcome || "failed" === OO.outcome) return mO(EO.getPlayerName()), UO.current = null !== (yO = null === (kO = pO.current) || void 0 === kO ? void 0 : kO.outcome) && void 0 !== yO ? yO : "hh", void VO({
                      kind: "error",
                      message: TO(OO)
                    });
                    UO.current = "rolled", pO.current = {
                      name: OO.name,
                      outcome: "rolled"
                    }, mO(OO.name)
                  }))
                })()
              },
              children: (0, GO.jsx)(fO.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === hO || void 0 === hO ? void 0 : hO.kind) && (0, GO.jsx)("div", {
            className: "OnboardingNameNote",
            children: yO("homePage:onboardingNameSuffixed", {
              taken: hO.taken,
              name: hO.name
            })
          }), null !== xO && (0, GO.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: xO
          })]
        }),
        submit: () => {
          if (!bO && null !== JO) {
            if (null === zO) {
              if (uO(JO)) return;
              return jO.current = document.activeElement === dO.current, ZO.current = !0, DO(!0), void VO(null)
            }
            qO(JO)
          }
        },
        busy: bO,
        ready: null !== JO,
        hadFocus: gO
      }
    }

    function rO(OO) {
      return OO < 500
    }

    function WO(OO) {
      return OO < 320
    }

    function AO() {
      const OO = {
          finished: !1,
          signIn: !1
        },
        yO = {
          press: null
        };
      return BO.NotificationProvider.showCustomPopup({
        body: EO => (0, GO.jsx)(eO, {
          onFinish: yO => {
            OO.finished || ((0, tO.h)(), yO && (0, tO.x)(), OO.finished = !0, OO.signIn = yO, EO())
          },
          doneRef: yO
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var OO;
          null === (OO = yO.press) || void 0 === OO || OO.call(yO)
        },
        onClose: () => {
          OO.finished || (0, tO.g)(), OO.signIn && (0, HO.d)()
        }
      })
    }

    function eO(OO) {
      let {
        onFinish: yO,
        doneRef: EO
      } = OO;
      const {
        t: LO
      } = (0, nO.B)(), [BO, HO] = (0, kO.useState)(!1), gO = (0, kO.useRef)(!1), wO = PO((() => {
        yO(gO.current)
      })), bO = OO => {
        gO.current = OO, HO(OO), wO.submit()
      };
      (0, kO.useEffect)((() => {
        !wO.busy && BO && HO(!1)
      }), [wO.busy, BO]);
      const DO = wO.busy ? BO ? "signIn" : "done" : null,
        UO = OO => ({
          loading: DO === OO,
          disabled: !wO.ready || null !== DO && DO !== OO
        }),
        RO = wO.ready && !wO.busy ? () => {
          bO(!1)
        } : null,
        KO = function() {
          const OO = "one_screen_signin" === TO.c.onboarding_popup_v1 && (0, uO.isMobileApp)(),
            [yO, EO] = (0, kO.useState)(!1),
            LO = (0, cO.e)();
          (0, kO.useEffect)((() => {
            OO && (0, qO.f)().then((OO => {
              LO.current && EO(OO)
            }))
          }), [OO, LO]);
          const {
            userContext: zO,
            isUserContextUpdating: nO
          } = (0, FO.d)(), [dO, BO] = (0, kO.useState)(!nO);
          (0, kO.useEffect)((() => {
            nO || BO(!0)
          }), [nO]);
          const HO = OO && yO && dO && !zO.isLoggedIn(),
            QO = (0, kO.useRef)(!1);
          return (0, kO.useEffect)((() => {
            HO && !QO.current && (QO.current = !0, (0, tO.u)())
          }), [HO]), HO
        }(),
        fO = () => {
          bO(!0)
        };
      (0, kO.useEffect)((() => (EO.press = RO, () => {
        EO.press = null
      })));
      const [ZO, JO] = (0, kO.useState)(!1), pO = function(OO) {
        const [yO, EO] = (0, kO.useState)(!1);
        return (0, kO.useLayoutEffect)((() => {
          if (OO) return (0, dO.d)((OO => {
            let {
              height: yO
            } = OO;
            EO(WO(yO))
          }))
        }), [OO]), OO && yO
      }(wO.hadFocus), mO = (0, kO.useRef)(null);
      (0, kO.useLayoutEffect)((() => {
        pO && mO.current && (mO.current.scrollTop = 0)
      }), [pO]);
      const jO = (0, VO.p)(((OO, yO) => rO(yO))) || pO,
        sO = () => {
          JO(!ZO)
        };
      return (0, kO.useEffect)((() => {
        (0, tO.q)()
      }), []), (0, GO.jsxs)("div", {
        className: zO()("Onboarding", {
          OnboardingShort: pO
        }),
        children: [(0, GO.jsx)(hO.c, {
          children: LO("homePage:onboardingTitle")
        }), (0, GO.jsxs)("div", {
          className: "OnboardingBody",
          ref: mO,
          children: [wO.field, (0, GO.jsx)(lO, {
            moreOptions: ZO,
            onToggleMoreOptions: sO,
            moreOptionsBelowPresets: !jO
          })]
        }), KO && !jO && (0, GO.jsx)(NO, {
          ...UO("signIn"),
          onPress: fO
        }), (0, GO.jsxs)("div", {
          className: "OnboardingFooter",
          children: [jO && (0, GO.jsx)(vO, {
            open: ZO,
            onToggle: sO
          }), KO && jO && (0, GO.jsx)(xO, {
            ...UO("signIn"),
            onPress: fO,
            withIcon: !0
          }), (0, GO.jsx)(QO.j, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...UO("done"),
            onClick: () => {
              bO(!1)
            },
            children: LO("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38308: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(2436),
      LO = EO(1812);
    const zO = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(OO, yO) {
        OO !== this.userContext && this.sendHeld(), this.userContext = OO;
        for (const [kO, LO] of yO) this.pending.set(kO, LO);
        if (null !== this.timer) return;
        const EO = this.lastSentAt + 1100 - Date.now();
        EO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), EO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(OO) {
        const yO = Array.from(this.pending, (OO => {
          let [yO, EO] = OO;
          return {
            nk: yO,
            dk: EO
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), LO.d.updateCosmetics(OO, yO).catch((OO => {
          console.error("Failed to update cosmetics", OO)
        }))
      }
    };

    function nO(OO, yO) {
      for (const [EO, kO] of yO) OO.setPlayerCosmetics(EO, kO);
      if (null === kO.gameBridge.latest("connectedGame").websocketUrl) zO.save(OO, yO);
      else
        for (const [EO, LO] of yO) kO.gameBridge.send("updateMyCosmetic", {
          nk: EO,
          dk: LO
        })
    }
  },
  37762: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => UO,
      f: () => HO,
      j: () => wO,
      l: () => gO
    });
    var kO = EO(685),
      LO = EO(1418),
      zO = EO(1363),
      nO = EO(1286),
      dO = EO(2149);
    const BO = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function HO(OO) {
      return BO[OO]
    }

    function QO(OO) {
      return (0, dO.d)(OO) ? "outdated" : OO instanceof kO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
    }

    function hO(OO, yO, EO) {
      return (0, nO.postJsonWithMetricsCookiesAndJsonResponse)(`${zO.clientSideServerUrls.indexUrl}${yO}`, EO, {
        retries: 3
      }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", yO, OO), {
        outcome: "failed",
        failure: QO(OO)
      })))
    }

    function VO(OO) {
      return "outcome" in OO && "failed" === OO.outcome
    }

    function tO(OO) {
      return console.error("Error when trying to get with new name from DB", OO), {
        outcome: "refused",
        message: OO
      }
    }
    async function gO(OO) {
      const yO = await hO(OO, "/index/name/random", {});
      return VO(yO) ? yO : "err" in yO ? tO(yO.err) : (OO.setPlayerName(yO.name), {
        outcome: "changed",
        name: yO.name
      })
    }
    async function wO(OO, yO) {
      const EO = await hO(OO, "/index/name/update", {
        name: yO
      });
      return VO(EO) ? EO : "err" in EO ? tO(EO.err) : EO.nameExists ? {
        outcome: "taken"
      } : (OO.setPlayerName(yO), {
        outcome: "changed",
        name: yO
      })
    }

    function bO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kO = 1 === yO ? 1 : 10 ** (yO - 1),
        zO = String(kO + Math.floor(EO() * (10 ** yO - kO)));
      return `${OO.slice(0,LO.i-yO)}${zO}`
    }
    const DO = [1, 2, 3, 4];
    async function UO(OO, yO) {
      const EO = await wO(OO, yO);
      if ("taken" !== EO.outcome) return EO;
      for (const kO of DO) {
        const EO = bO(yO, kO),
          LO = await wO(OO, EO);
        if ("taken" !== LO.outcome) return LO
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);