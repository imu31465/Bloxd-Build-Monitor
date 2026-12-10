export const id = 249;
export const ids = [249];
export const modules = {
  40293: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      isMoreOptionsInFooter: () => PN,
      isOnboardingShort: () => EN,
      showOnboardingPopup: () => mN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1441),
      KN = eN(1515),
      HN = eN(1666),
      FN = eN(2707),
      fN = eN(1797),
      rN = eN(1229),
      dN = eN(6208),
      LN = eN(1918),
      BN = eN(448),
      jN = eN(1916),
      TN = eN(3064),
      hN = eN(1375),
      RN = eN(37524),
      XN = eN(3953),
      YN = eN(2757),
      gN = eN(1373),
      JN = eN(1709),
      iN = eN(1521);
    const wN = "OnboardingMorePanel";

    function ZN(NN) {
      let {
        open: nN,
        onToggle: eN
      } = NN;
      const {
        t: tN
      } = (0, uN.D)();
      return (0, iN.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": nN,
        "aria-controls": nN ? wN : void 0,
        onClick: () => {
          nN || (0, dN.j)("more"), eN()
        },
        children: [tN("homePage:onboardingMoreOptions"), (0, iN.jsx)(JN.d, {
          name: nN ? "caret-up" : "caret-down"
        })]
      })
    }
    const bN = Object.entries(LN.c).filter((NN => {
      let [, nN] = NN;
      return "default" === nN.cosmeticPack
    }));

    function GN(NN) {
      return jN.b.default.colourGroups[NN].colours.map(((NN, nN) => {
        let {
          rbg: eN,
          order: tN
        } = NN;
        return {
          rbg: eN,
          order: tN,
          index: nN
        }
      })).sort(((NN, nN) => NN.order - nN.order))
    }
    const sN = GN("eyes"),
      cN = GN("skin");

    function oN(NN, nN) {
      var eN;
      if (void 0 === nN || "default" !== (null === (eN = (0, TN.n)(NN, nN)) || void 0 === eN ? void 0 : eN.cosmeticPack)) return null;
      const tN = (0, TN.k)(nN);
      return tN && [tN[0], Number(tN[1])]
    }

    function yN(NN, nN, eN) {
      return `${NN}_${nN}_${eN}`
    }

    function CN(NN) {
      let {
        label: nN,
        colours: eN,
        picked: tN,
        onPick: ON
      } = NN;
      const {
        t: KN
      } = (0, uN.D)();
      return (0, iN.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, iN.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: nN
        }), (0, iN.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": nN,
          children: eN.map(((NN, nN) => {
            let {
              rbg: eN,
              index: uN
            } = NN;
            return (0, iN.jsx)("button", {
              type: "button",
              className: VN()("OnboardingSwatch", {
                OnboardingSwatchSelected: uN === tN
              }),
              style: {
                backgroundColor: `rgb(${eN.join(",")})`
              },
              role: "radio",
              "aria-checked": uN === tN,
              "aria-label": KN("homePage:onboardingColour", {
                number: nN + 1
              }),
              onClick: () => {
                ON(uN)
              }
            }, uN)
          }))
        })]
      })
    }

    function MN(NN) {
      let {
        moreOptions: nN,
        onToggleMoreOptions: eN,
        moreOptionsBelowPresets: ON
      } = NN;
      const {
        t: KN
      } = (0, uN.D)(), {
        userContext: HN,
        isUserContextUpdating: FN
      } = (0, gN.b)(), [, fN] = (0, tN.useReducer)((NN => NN + 1), 0), rN = (0, tN.useRef)({}), LN = (0, tN.useRef)(null), jN = (0, tN.useRef)({}), TN = (0, YN.e)(), JN = {
        ...HN.getPlayerCosmetics(),
        ...LN.current
      }, GN = (0, tN.useRef)(null);
      (0, tN.useEffect)((() => {
        var NN;
        nN && (null === (NN = GN.current) || void 0 === NN || NN.scrollIntoView({
          block: "nearest"
        }))
      }), [nN]);
      const MN = (NN, nN) => {
          (0, RN.b)(NN, Object.entries(nN)), TN.current ? fN() : NN.publishUpdateIfCurrent()
        },
        DN = function(NN) {
          let {
            isDefault: nN = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const eN = {
            ...!FN && HN.isLoggedIn() ? jN.current : LN.current,
            ...NN
          };
          if (!FN) return LN.current = null, jN.current = {}, void MN(HN, eN);
          LN.current = eN, nN || (jN.current = {
            ...jN.current,
            ...NN
          }), fN(), hN.userContextManager.getCurrentUserContext().then((NN => {
            if (LN.current !== eN) return;
            LN.current = null;
            const nN = jN.current;
            jN.current = {};
            const tN = NN.isLoggedIn() ? nN : eN;
            0 !== Object.keys(tN).length ? MN(NN, tN) : TN.current && fN()
          })).catch((NN => {
            console.warn("Couldn't put on the onboarding look held for the account", NN), LN.current === eN && (LN.current = null, jN.current = {}, TN.current && fN())
          }))
        },
        pN = (0, tN.useRef)(!1);
      (0, tN.useEffect)((() => {
        pN.current || (pN.current = !0, !FN && HN.isLoggedIn() || DN((0, BN.Hc)(bN)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, tN.useEffect)((() => () => {
        HN.publishUpdateIfCurrent()
      }), [HN]);
      const vN = oN("eyes", JN.eyes),
        IN = oN("skin", JN.skin);
      return (0, iN.jsxs)(iN.Fragment, {
        children: [(0, iN.jsx)("div", {
          className: "OnboardingPresets",
          children: bN.map(((NN, nN) => {
            let [eN, {
              cosmetics: tN
            }] = NN;
            const ON = function(NN, nN) {
              return Object.entries(nN).every((nN => {
                let [eN, tN] = nN;
                return "skin" === eN || ("eyes" === eN ? (null === (ON = oN("eyes", NN.eyes)) || void 0 === ON ? void 0 : ON[0]) === (null === (VN = oN("eyes", tN)) || void 0 === VN ? void 0 : VN[0]) : NN[eN] === tN);
                var ON, VN
              }))
            }(JN, tN);
            return (0, iN.jsx)("button", {
              type: "button",
              className: VN()("OnboardingPreset", {
                OnboardingPresetSelected: ON
              }),
              "aria-label": KN("homePage:onboardingPreset", {
                number: nN + 1
              }),
              "aria-pressed": ON,
              onClick: () => {
                (0, dN.j)(`preset.${eN}`);
                const {
                  eyes: NN,
                  skin: nN
                } = rN.current;
                DN({
                  ...tN,
                  ...void 0 !== NN && {
                    eyes: yN("eyes", oN("eyes", tN.eyes)[0], NN)
                  },
                  ...void 0 !== nN && {
                    skin: yN("skin", "0", nN)
                  }
                })
              },
              children: (0, iN.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${eN}_preview.png)`
                }
              })
            }, eN)
          }))
        }), ON && (0, iN.jsx)(ZN, {
          open: nN,
          onToggle: eN
        }), nN && (0, iN.jsxs)("div", {
          ref: GN,
          id: wN,
          className: "OnboardingMore",
          children: [(0, iN.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, iN.jsx)(XN.e, {
              cosmetics: JN
            })
          }), (0, iN.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, iN.jsx)(CN, {
              label: KN("homePage:onboardingEyeColour"),
              colours: sN,
              picked: null === vN || void 0 === vN ? void 0 : vN[1],
              onPick: NN => {
                var nN;
                (0, dN.j)("eyes"), rN.current.eyes = NN, DN({
                  eyes: yN("eyes", null !== (nN = null === vN || void 0 === vN ? void 0 : vN[0]) && void 0 !== nN ? nN : "0", NN)
                })
              }
            }), (0, iN.jsx)(CN, {
              label: KN("homePage:onboardingSkinColour"),
              colours: cN,
              picked: null === IN || void 0 === IN ? void 0 : IN[1],
              onPick: NN => {
                (0, dN.j)("skin"), rN.current.skin = NN, DN({
                  skin: yN("skin", "0", NN)
                })
              }
            })]
          })]
        })]
      })
    }
    var DN = eN(935),
      pN = eN(125),
      vN = eN(2699);

    function IN(NN) {
      let {
        disabled: nN,
        loading: eN,
        onPress: tN,
        withIcon: ON
      } = NN;
      const {
        t: VN
      } = (0, uN.D)();
      return (0, iN.jsxs)(fN.f, {
        className: "OnboardingSignInButton",
        disabled: nN,
        loading: eN,
        onClick: tN,
        children: [ON && (0, iN.jsx)(JN.d, {
          name: "user"
        }), VN("appPrompts:signInAction")]
      })
    }

    function SN(NN) {
      const {
        t: nN
      } = (0, uN.D)();
      return (0, iN.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, iN.jsx)(JN.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, iN.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, iN.jsx)("span", {
            children: nN("appPrompts:signInTitle")
          }), (0, iN.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: nN("appPrompts:optional")
          })]
        }), (0, iN.jsx)(IN, {
          ...NN,
          withIcon: !1
        })]
      })
    }
    var kN = eN(1496),
      UN = eN(21),
      QN = eN(37276),
      lN = eN(1811),
      xN = eN(2092);

    function aN(NN) {
      const {
        t: nN
      } = (0, uN.D)(), {
        userContext: eN,
        isUserContextUpdating: ON
      } = (0, gN.b)(), VN = ON ? null : eN.getPlayerName(), KN = (0, tN.useRef)(null), [HN, FN] = (0, tN.useState)((() => null === VN ? (0, kN.f)() : null)), [rN, LN] = (0, tN.useState)(null), [BN, jN] = (0, tN.useState)(!1), [TN, hN] = (0, tN.useState)(!1), RN = (0, tN.useRef)("jr"), XN = (0, YN.e)(), wN = (0, tN.useRef)(null !== HN), ZN = (0, tN.useRef)(!1), bN = (0, tN.useRef)(null), GN = null !== HN && void 0 !== HN ? HN : VN, sN = (0, tN.useRef)(null), cN = NN => {
        KN.current && (KN.current.value = NN), FN(NN)
      }, oN = (0, tN.useRef)(!1);
      (0, tN.useEffect)((() => {
        var NN, nN;
        !TN && oN.current && (oN.current = !1, null === (NN = KN.current) || void 0 === NN || NN.focus(), null === (nN = KN.current) || void 0 === nN || nN.select())
      }), [TN]);
      const yN = (0, tN.useRef)(null);
      (0, tN.useEffect)((() => {
        var NN;
        null !== rN && (null === (NN = yN.current) || void 0 === NN || NN.scrollIntoView({
          block: "nearest"
        }))
      }), [rN]);
      const CN = (NN, nN) => {
        const eN = document.activeElement === KN.current || oN.current;
        hN(!0), LN(null), NN.then((NN => {
          XN.current && (hN(!1), oN.current = eN, nN(NN))
        }))
      };
      (0, tN.useEffect)((() => {
        var NN, nN;
        UN.d.get("isTouchScreen") || (null === (NN = KN.current) || void 0 === NN || NN.focus(), null === (nN = KN.current) || void 0 === nN || nN.select())
      }), []);
      const MN = () => {
          (0, dN.k)(RN.current), NN()
        },
        DN = (NN, nN) => {
          var eN, tN;
          if (bN.current === NN) return RN.current = null !== (eN = null === (tN = sN.current) || void 0 === tN ? void 0 : tN.outcome) && void 0 !== eN ? eN : "jr", void MN();
          bN.current = NN, LN(nN)
        },
        pN = NN => "refused" === NN.outcome ? NN.message : nN((0, QN.f)(NN.failure)),
        vN = NN => !(NN.length >= kN.i) && (LN({
          kind: "error",
          message: nN("homePage:changeNameMinLengthError", {
            length: kN.i
          })
        }), !0),
        IN = NN => {
          var tN, ON, uN;
          NN.toLowerCase() !== (null === (tN = null !== (ON = null === (uN = sN.current) || void 0 === uN ? void 0 : uN.name) && void 0 !== ON ? ON : VN) || void 0 === tN ? void 0 : tN.toLowerCase()) ? vN(NN) || CN((0, QN.b)(eN, NN), (eN => {
            "taken" !== eN.outcome ? "refused" !== eN.outcome && "failed" !== eN.outcome ? eN.name !== NN ? (RN.current = "suffixed", sN.current = {
              name: eN.name,
              outcome: RN.current
            }, cN(eN.name), LN({
              kind: "suffixed",
              taken: NN,
              name: eN.name
            })) : MN() : DN(NN, {
              kind: "error",
              message: pN(eN)
            }) : DN(NN, {
              kind: "error",
              message: nN("homePage:onboardingNameAllTaken")
            })
          })) : MN()
        };
      (0, tN.useEffect)((() => {
        if (!TN || null !== VN || !ZN.current) return;
        const NN = setTimeout((() => {
          ZN.current = !1, hN(!1), DN(GN, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(NN)
        }
      }), [TN, VN]), (0, tN.useEffect)((() => {
        if (null === VN) return;
        const NN = wN.current && "jr" === RN.current && eN.isLoggedIn();
        wN.current = !1, bN.current = null, "noAccount" === (null === rN || void 0 === rN ? void 0 : rN.kind) && LN(null), NN && cN(VN), ZN.current && (ZN.current = !1, hN(!1), IN(NN ? VN : GN))
      }), [VN]);
      const SN = "error" === (null === rN || void 0 === rN ? void 0 : rN.kind) ? rN.message : "noAccount" === (null === rN || void 0 === rN ? void 0 : rN.kind) ? nN("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, iN.jsxs)("div", {
          className: "OnboardingNameField",
          ref: yN,
          onFocus: NN => {
            NN.target === KN.current && jN(!0)
          },
          children: [(0, iN.jsx)("div", {
            className: "OnboardingSubtitle",
            children: nN("general:name")
          }), null === GN && (0, iN.jsx)(lN.c, {}), null !== GN && (0, iN.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, iN.jsx)(xN.d, {
              className: "OnboardingNameInput",
              ariaLabel: nN("general:name"),
              maxLength: kN.h,
              defaultValue: GN,
              domRef: KN,
              forcedText: TN ? GN : null,
              onEnter: () => {
                var NN;
                null === (NN = KN.current) || void 0 === NN || NN.blur()
              },
              onValueChange: NN => {
                const eN = (0, kN.n)(NN);
                eN !== NN && KN.current && (KN.current.value = eN), LN(eN !== NN ? {
                  kind: "error",
                  message: nN("homePage:nameCharacters")
                } : null), eN !== GN && (RN.current = "changed"), FN(eN)
              }
            }), (0, iN.jsx)(fN.f, {
              className: "OnboardingRandomName",
              ariaLabel: nN("homePage:onboardingRandomName"),
              disabled: TN,
              onClick: () => {
                (() => {
                  if (LN(null), null === VN || eN.isLoggedIn()) return cN((0, kN.f)()), void(RN.current = "rolled");
                  CN((0, QN.j)(eN), (NN => {
                    var nN, tN;
                    if ("refused" === NN.outcome || "failed" === NN.outcome) return cN(eN.getPlayerName()), RN.current = null !== (nN = null === (tN = sN.current) || void 0 === tN ? void 0 : tN.outcome) && void 0 !== nN ? nN : "jr", void LN({
                      kind: "error",
                      message: pN(NN)
                    });
                    RN.current = "rolled", sN.current = {
                      name: NN.name,
                      outcome: "rolled"
                    }, cN(NN.name)
                  }))
                })()
              },
              children: (0, iN.jsx)(JN.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === rN || void 0 === rN ? void 0 : rN.kind) && (0, iN.jsx)("div", {
            className: "OnboardingNameNote",
            children: nN("homePage:onboardingNameSuffixed", {
              taken: rN.taken,
              name: rN.name
            })
          }), null !== SN && (0, iN.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: SN
          })]
        }),
        submit: () => {
          if (!TN && null !== GN) {
            if (null === VN) {
              if (vN(GN)) return;
              return oN.current = document.activeElement === KN.current, ZN.current = !0, hN(!0), void LN(null)
            }
            IN(GN)
          }
        },
        busy: TN,
        ready: null !== GN,
        hadFocus: BN
      }
    }

    function PN(NN) {
      return NN < 500
    }

    function EN(NN) {
      return NN < 320
    }

    function mN() {
      const NN = {
          finished: !1,
          signIn: !1
        },
        nN = {
          press: null
        };
      return HN.NotificationProvider.showCustomPopup({
        body: eN => (0, iN.jsx)(WN, {
          onFinish: nN => {
            NN.finished || ((0, dN.h)(), nN && (0, dN.r)(), NN.finished = !0, NN.signIn = nN, eN())
          },
          doneRef: nN
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var NN;
          null === (NN = nN.press) || void 0 === NN || NN.call(nN)
        },
        onClose: () => {
          NN.finished || (0, dN.g)(), NN.signIn && (0, FN.f)()
        }
      })
    }

    function WN(NN) {
      let {
        onFinish: nN,
        doneRef: eN
      } = NN;
      const {
        t: ON
      } = (0, uN.D)(), [HN, FN] = (0, tN.useState)(!1), LN = (0, tN.useRef)(!1), BN = aN((() => {
        nN(LN.current)
      })), jN = NN => {
        LN.current = NN, FN(NN), BN.submit()
      };
      (0, tN.useEffect)((() => {
        !BN.busy && HN && FN(!1)
      }), [BN.busy, HN]);
      const TN = BN.busy ? HN ? "signIn" : "done" : null,
        hN = NN => ({
          loading: TN === NN,
          disabled: !BN.ready || null !== TN && TN !== NN
        }),
        RN = BN.ready && !BN.busy ? () => {
          jN(!1)
        } : null,
        XN = function() {
          const NN = "one_screen_signin" === DN.c.onboarding_popup_v1 && (0, pN.isMobileApp)(),
            [nN, eN] = (0, tN.useState)(!1),
            ON = (0, YN.e)();
          (0, tN.useEffect)((() => {
            NN && (0, vN.d)().then((NN => {
              ON.current && eN(NN)
            }))
          }), [NN, ON]);
          const {
            userContext: VN,
            isUserContextUpdating: uN
          } = (0, gN.b)(), [KN, HN] = (0, tN.useState)(!uN);
          (0, tN.useEffect)((() => {
            uN || HN(!0)
          }), [uN]);
          const FN = NN && nN && KN && !VN.isLoggedIn(),
            fN = (0, tN.useRef)(!1);
          return (0, tN.useEffect)((() => {
            FN && !fN.current && (fN.current = !0, (0, dN.q)())
          }), [FN]), FN
        }(),
        JN = () => {
          jN(!0)
        };
      (0, tN.useEffect)((() => (eN.press = RN, () => {
        eN.press = null
      })));
      const [wN, bN] = (0, tN.useState)(!1), GN = function(NN) {
        const [nN, eN] = (0, tN.useState)(!1);
        return (0, tN.useLayoutEffect)((() => {
          if (NN) return (0, KN.e)((NN => {
            let {
              height: nN
            } = NN;
            eN(EN(nN))
          }))
        }), [NN]), NN && nN
      }(BN.hadFocus), sN = (0, tN.useRef)(null);
      (0, tN.useLayoutEffect)((() => {
        GN && sN.current && (sN.current.scrollTop = 0)
      }), [GN]);
      const cN = (0, rN.n)(((NN, nN) => PN(nN))) || GN,
        oN = () => {
          bN(!wN)
        };
      return (0, tN.useEffect)((() => {
        (0, dN.n)()
      }), []), (0, iN.jsxs)("div", {
        className: VN()("Onboarding", {
          OnboardingShort: GN
        }),
        children: [(0, iN.jsx)("div", {
          className: "OnboardingTitle",
          children: ON("homePage:onboardingTitle")
        }), (0, iN.jsxs)("div", {
          className: "OnboardingBody",
          ref: sN,
          children: [BN.field, (0, iN.jsx)(MN, {
            moreOptions: wN,
            onToggleMoreOptions: oN,
            moreOptionsBelowPresets: !cN
          })]
        }), XN && !cN && (0, iN.jsx)(SN, {
          ...hN("signIn"),
          onPress: JN
        }), (0, iN.jsxs)("div", {
          className: "OnboardingFooter",
          children: [cN && (0, iN.jsx)(ZN, {
            open: wN,
            onToggle: oN
          }), XN && cN && (0, iN.jsx)(IN, {
            ...hN("signIn"),
            onPress: JN,
            withIcon: !0
          }), (0, iN.jsx)(fN.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...hN("done"),
            onClick: () => {
              jN(!1)
            },
            children: ON("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37524: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(2428),
      ON = eN(1862);
    const VN = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(NN, nN) {
        NN !== this.userContext && this.sendHeld(), this.userContext = NN;
        for (const [tN, ON] of nN) this.pending.set(tN, ON);
        if (null !== this.timer) return;
        const eN = this.lastSentAt + 1100 - Date.now();
        eN <= 0 ? this.send(NN) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eN), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(NN) {
        const nN = Array.from(this.pending, (NN => {
          let [nN, eN] = NN;
          return {
            eO: nN,
            tO: eN
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ON.d.updateCosmetics(NN, nN).catch((NN => {
          console.error("Failed to update cosmetics", NN)
        }))
      }
    };

    function uN(NN, nN) {
      for (const [eN, tN] of nN) NN.setPlayerCosmetics(eN, tN);
      if (null === tN.gameBridge.latest("connectedGame").websocketUrl) VN.save(NN, nN);
      else
        for (const [eN, ON] of nN) tN.gameBridge.send("updateMyCosmetic", {
          eO: eN,
          tO: ON
        })
    }
  },
  37276: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => RN,
      f: () => FN,
      i: () => jN,
      j: () => BN
    });
    var tN = eN(730),
      ON = eN(1496),
      VN = eN(1448),
      uN = eN(1375),
      KN = eN(2146);
    const HN = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function FN(NN) {
      return HN[NN]
    }

    function fN(NN) {
      return (0, KN.d)(NN) ? "outdated" : NN instanceof tN.e ? 429 === NN.httpCode ? "busy" : "server" : "offline"
    }

    function rN(NN, nN, eN) {
      return (0, uN.postJsonWithMetricsCookiesAndJsonResponse)(`${VN.clientSideServerUrls.indexUrl}${nN}`, eN, {
        retries: 3
      }, NN.getMetricsCookies()).catch((NN => (console.error("Bad response from the server when trying to change name:", nN, NN), {
        outcome: "failed",
        failure: fN(NN)
      })))
    }

    function dN(NN) {
      return "outcome" in NN && "failed" === NN.outcome
    }

    function LN(NN) {
      return console.error("Error when trying to get with new name from DB", NN), {
        outcome: "refused",
        message: NN
      }
    }
    async function BN(NN) {
      const nN = await rN(NN, "/index/name/random", {});
      return dN(nN) ? nN : "err" in nN ? LN(nN.err) : (NN.setPlayerName(nN.name), {
        outcome: "changed",
        name: nN.name
      })
    }
    async function jN(NN, nN) {
      const eN = await rN(NN, "/index/name/update", {
        name: nN
      });
      return dN(eN) ? eN : "err" in eN ? LN(eN.err) : eN.nameExists ? {
        outcome: "taken"
      } : (NN.setPlayerName(nN), {
        outcome: "changed",
        name: nN
      })
    }

    function TN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const tN = 1 === nN ? 1 : 10 ** (nN - 1),
        VN = String(tN + Math.floor(eN() * (10 ** nN - tN)));
      return `${NN.slice(0,ON.h-nN)}${VN}`
    }
    const hN = [1, 2, 3, 4];
    async function RN(NN, nN) {
      const eN = await jN(NN, nN);
      if ("taken" !== eN.outcome) return eN;
      for (const tN of hN) {
        const eN = TN(nN, tN),
          ON = await jN(NN, eN);
        if ("taken" !== ON.outcome) return ON
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);