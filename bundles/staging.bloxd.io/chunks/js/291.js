export const id = 291;
export const ids = [291];
export const modules = {
  42085: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      isMoreOptionsInFooter: () => kU,
      isOnboardingShort: () => sU,
      showOnboardingPopup: () => bU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1641),
      TU = eU(1853),
      wU = eU(3025),
      qU = eU(1979),
      uU = eU(1662),
      AU = eU(1173),
      lU = eU(6881),
      JU = eU(2098),
      WU = eU(474),
      aU = eU(2089),
      zU = eU(3368),
      fU = eU(1475),
      tU = eU(39551),
      HU = eU(4290),
      DU = eU(3075),
      RU = eU(1468),
      LU = eU(1899),
      SU = eU(1435);
    const cU = "OnboardingMorePanel";

    function NU(UU) {
      let {
        open: jU,
        onToggle: eU
      } = UU;
      const {
        t: nU
      } = (0, pU.P)();
      return (0, SU.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": jU,
        "aria-controls": jU ? cU : void 0,
        onClick: () => {
          jU || (0, lU.l)("more"), eU()
        },
        children: [nU("homePage:onboardingMoreOptions"), (0, SU.jsx)(LU.c, {
          name: jU ? "caret-up" : "caret-down"
        })]
      })
    }
    const XU = Object.entries(JU.e).filter((UU => {
      let [, jU] = UU;
      return "default" === jU.cosmeticPack
    }));

    function oU(UU) {
      return aU.b.default.colourGroups[UU].colours.map(((UU, jU) => {
        let {
          rbg: eU,
          order: nU
        } = UU;
        return {
          rbg: eU,
          order: nU,
          index: jU
        }
      })).sort(((UU, jU) => UU.order - jU.order))
    }
    const EU = oU("eyes"),
      BU = oU("skin");

    function ZU(UU, jU) {
      var eU;
      if (void 0 === jU || "default" !== (null === (eU = (0, zU.l)(UU, jU)) || void 0 === eU ? void 0 : eU.cosmeticPack)) return null;
      const nU = (0, zU.j)(jU);
      return nU && [nU[0], Number(nU[1])]
    }

    function rU(UU, jU, eU) {
      return `${UU}_${jU}_${eU}`
    }

    function YU(UU) {
      let {
        label: jU,
        colours: eU,
        picked: nU,
        onPick: FU
      } = UU;
      const {
        t: KU
      } = (0, pU.P)();
      return (0, SU.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, SU.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: jU
        }), (0, SU.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": jU,
          children: eU.map(((UU, jU) => {
            let {
              rbg: eU,
              index: pU
            } = UU;
            return (0, SU.jsx)("button", {
              type: "button",
              className: OU()("OnboardingSwatch", {
                OnboardingSwatchSelected: pU === nU
              }),
              style: {
                backgroundColor: `rgb(${eU.join(",")})`
              },
              role: "radio",
              "aria-checked": pU === nU,
              "aria-label": KU("homePage:onboardingColour", {
                number: jU + 1
              }),
              onClick: () => {
                FU(pU)
              }
            }, pU)
          }))
        })]
      })
    }

    function IU(UU) {
      let {
        moreOptions: jU,
        onToggleMoreOptions: eU,
        moreOptionsBelowPresets: FU
      } = UU;
      const {
        t: KU
      } = (0, pU.P)(), {
        userContext: TU,
        isUserContextUpdating: wU
      } = (0, RU.b)(), [, qU] = (0, nU.useReducer)((UU => UU + 1), 0), uU = (0, nU.useRef)({}), AU = (0, nU.useRef)(null), JU = (0, nU.useRef)({}), aU = (0, DU.d)(), zU = {
        ...TU.getPlayerCosmetics(),
        ...AU.current
      }, LU = (0, nU.useRef)(null);
      (0, nU.useEffect)((() => {
        var UU;
        jU && (null === (UU = LU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [jU]);
      const oU = (UU, jU) => {
          (0, tU.e)(UU, Object.entries(jU)), aU.current ? qU() : UU.publishUpdateIfCurrent()
        },
        IU = function(UU) {
          let {
            isDefault: jU = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const eU = {
            ...!wU && TU.isLoggedIn() ? JU.current : AU.current,
            ...UU
          };
          if (!wU) return AU.current = null, JU.current = {}, void oU(TU, eU);
          AU.current = eU, jU || (JU.current = {
            ...JU.current,
            ...UU
          }), qU(), fU.userContextManager.getCurrentUserContext().then((UU => {
            if (AU.current !== eU) return;
            AU.current = null;
            const jU = JU.current;
            JU.current = {};
            const nU = UU.isLoggedIn() ? jU : eU;
            0 !== Object.keys(nU).length ? oU(UU, nU) : aU.current && qU()
          })).catch((UU => {
            console.warn("Couldn't put on the onboarding look held for the account", UU), AU.current === eU && (AU.current = null, JU.current = {}, aU.current && qU())
          }))
        },
        GU = (0, nU.useRef)(!1);
      (0, nU.useEffect)((() => {
        GU.current || (GU.current = !0, !wU && TU.isLoggedIn() || IU((0, WU.$b)(XU)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, nU.useEffect)((() => () => {
        TU.publishUpdateIfCurrent()
      }), [TU]);
      const hU = ZU("eyes", zU.eyes),
        VU = ZU("skin", zU.skin);
      return (0, SU.jsxs)(SU.Fragment, {
        children: [(0, SU.jsx)("div", {
          className: "OnboardingPresets",
          children: XU.map(((UU, jU) => {
            let [eU, {
              cosmetics: nU
            }] = UU;
            const FU = function(UU, jU) {
              return Object.entries(jU).every((jU => {
                let [eU, nU] = jU;
                return "skin" === eU || ("eyes" === eU ? (null === (FU = ZU("eyes", UU.eyes)) || void 0 === FU ? void 0 : FU[0]) === (null === (OU = ZU("eyes", nU)) || void 0 === OU ? void 0 : OU[0]) : UU[eU] === nU);
                var FU, OU
              }))
            }(zU, nU);
            return (0, SU.jsx)("button", {
              type: "button",
              className: OU()("OnboardingPreset", {
                OnboardingPresetSelected: FU
              }),
              "aria-label": KU("homePage:onboardingPreset", {
                number: jU + 1
              }),
              "aria-pressed": FU,
              onClick: () => {
                (0, lU.l)(`preset.${eU}`);
                const {
                  eyes: UU,
                  skin: jU
                } = uU.current;
                IU({
                  ...nU,
                  ...void 0 !== UU && {
                    eyes: rU("eyes", ZU("eyes", nU.eyes)[0], UU)
                  },
                  ...void 0 !== jU && {
                    skin: rU("skin", "0", jU)
                  }
                })
              },
              children: (0, SU.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${eU}_preview.png)`
                }
              })
            }, eU)
          }))
        }), FU && (0, SU.jsx)(NU, {
          open: jU,
          onToggle: eU
        }), jU && (0, SU.jsxs)("div", {
          ref: LU,
          id: cU,
          className: "OnboardingMore",
          children: [(0, SU.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, SU.jsx)(HU.b, {
              cosmetics: zU
            })
          }), (0, SU.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, SU.jsx)(YU, {
              label: KU("homePage:onboardingEyeColour"),
              colours: EU,
              picked: null === hU || void 0 === hU ? void 0 : hU[1],
              onPick: UU => {
                var jU;
                (0, lU.l)("eyes"), uU.current.eyes = UU, IU({
                  eyes: rU("eyes", null !== (jU = null === hU || void 0 === hU ? void 0 : hU[0]) && void 0 !== jU ? jU : "0", UU)
                })
              }
            }), (0, SU.jsx)(YU, {
              label: KU("homePage:onboardingSkinColour"),
              colours: BU,
              picked: null === VU || void 0 === VU ? void 0 : VU[1],
              onPick: UU => {
                (0, lU.l)("skin"), uU.current.skin = UU, IU({
                  skin: rU("skin", "0", UU)
                })
              }
            })]
          })]
        })]
      })
    }
    var GU = eU(843),
      hU = eU(3014);

    function VU(UU) {
      let {
        disabled: jU,
        loading: eU,
        onPress: nU,
        held: FU
      } = UU;
      const {
        t: KU
      } = (0, pU.P)();
      return (0, SU.jsxs)("div", {
        className: OU()("OnboardingSignIn", {
          OnboardingSignInHeld: FU
        }),
        "aria-hidden": FU || void 0,
        children: [(0, SU.jsx)(LU.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, SU.jsx)("div", {
          className: "OnboardingSignInText",
          children: KU("appPrompts:signInTitleOptional")
        }), (0, SU.jsx)(qU.f, {
          className: "OnboardingSignInButton",
          disabled: jU || FU,
          loading: eU,
          onClick: nU,
          children: KU("appPrompts:signInAction")
        })]
      })
    }
    var yU = eU(1609),
      iU = eU(15),
      gU = eU(39211),
      QU = eU(1985),
      CU = eU(2351);

    function mU(UU) {
      const {
        t: jU
      } = (0, pU.P)(), {
        userContext: eU,
        isUserContextUpdating: FU
      } = (0, RU.b)(), OU = FU ? null : eU.getPlayerName(), KU = (0, nU.useRef)(null), [TU, wU] = (0, nU.useState)((() => null === OU ? (0, yU.h)() : null)), [uU, AU] = (0, nU.useState)(null), [JU, WU] = (0, nU.useState)(!1), [aU, zU] = (0, nU.useState)(!1), fU = (0, nU.useRef)("Wu"), tU = (0, DU.d)(), HU = (0, nU.useRef)(null !== TU), cU = (0, nU.useRef)(!1), NU = (0, nU.useRef)(null), XU = null !== TU && void 0 !== TU ? TU : OU, oU = (0, nU.useRef)(null), EU = UU => {
        KU.current && (KU.current.value = UU), wU(UU)
      }, BU = (0, nU.useRef)(!1);
      (0, nU.useEffect)((() => {
        var UU, jU;
        !aU && BU.current && (BU.current = !1, null === (UU = KU.current) || void 0 === UU || UU.focus(), null === (jU = KU.current) || void 0 === jU || jU.select())
      }), [aU]);
      const ZU = (0, nU.useRef)(null);
      (0, nU.useEffect)((() => {
        var UU;
        null !== uU && (null === (UU = ZU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [uU]);
      const rU = (UU, jU) => {
        const eU = document.activeElement === KU.current || BU.current;
        zU(!0), AU(null), UU.then((UU => {
          tU.current && (zU(!1), BU.current = eU, jU(UU))
        }))
      };
      (0, nU.useEffect)((() => {
        var UU, jU;
        iU.e.get("isTouchScreen") || (null === (UU = KU.current) || void 0 === UU || UU.focus(), null === (jU = KU.current) || void 0 === jU || jU.select())
      }), []);
      const YU = () => {
          (0, lU.n)(fU.current), UU()
        },
        IU = (UU, jU) => {
          var eU, nU;
          if (NU.current === UU) return fU.current = null !== (eU = null === (nU = oU.current) || void 0 === nU ? void 0 : nU.outcome) && void 0 !== eU ? eU : "Wu", void YU();
          NU.current = UU, AU(jU)
        },
        GU = UU => "refused" === UU.outcome ? UU.message : jU((0, gU.h)(UU.failure)),
        hU = UU => !(UU.length >= yU.l) && (AU({
          kind: "error",
          message: jU("homePage:changeNameMinLengthError", {
            length: yU.l
          })
        }), !0),
        VU = UU => {
          var nU, FU, pU;
          UU.toLowerCase() !== (null === (nU = null !== (FU = null === (pU = oU.current) || void 0 === pU ? void 0 : pU.name) && void 0 !== FU ? FU : OU) || void 0 === nU ? void 0 : nU.toLowerCase()) ? hU(UU) || rU((0, gU.e)(eU, UU), (eU => {
            "taken" !== eU.outcome ? "refused" !== eU.outcome && "failed" !== eU.outcome ? eU.name !== UU ? (fU.current = "suffixed", oU.current = {
              name: eU.name,
              outcome: fU.current
            }, EU(eU.name), AU({
              kind: "suffixed",
              taken: UU,
              name: eU.name
            })) : YU() : IU(UU, {
              kind: "error",
              message: GU(eU)
            }) : IU(UU, {
              kind: "error",
              message: jU("homePage:onboardingNameAllTaken")
            })
          })) : YU()
        };
      (0, nU.useEffect)((() => {
        if (!aU || null !== OU || !cU.current) return;
        const UU = setTimeout((() => {
          cU.current = !1, zU(!1), IU(XU, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(UU)
        }
      }), [aU, OU]), (0, nU.useEffect)((() => {
        if (null === OU) return;
        const UU = HU.current && "Wu" === fU.current && eU.isLoggedIn();
        HU.current = !1, NU.current = null, "noAccount" === (null === uU || void 0 === uU ? void 0 : uU.kind) && AU(null), UU && EU(OU), cU.current && (cU.current = !1, zU(!1), VU(UU ? OU : XU))
      }), [OU]);
      const mU = "error" === (null === uU || void 0 === uU ? void 0 : uU.kind) ? uU.message : "noAccount" === (null === uU || void 0 === uU ? void 0 : uU.kind) ? jU("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, SU.jsxs)("div", {
          className: "OnboardingNameField",
          ref: ZU,
          onFocus: UU => {
            UU.target === KU.current && WU(!0)
          },
          children: [(0, SU.jsx)("div", {
            className: "OnboardingSubtitle",
            children: jU("general:name")
          }), null === XU && (0, SU.jsx)(QU.e, {}), null !== XU && (0, SU.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, SU.jsx)(CU.c, {
              className: "OnboardingNameInput",
              ariaLabel: jU("general:name"),
              maxLength: yU.i,
              defaultValue: XU,
              domRef: KU,
              forcedText: aU ? XU : null,
              onEnter: () => {
                var UU;
                null === (UU = KU.current) || void 0 === UU || UU.blur()
              },
              onValueChange: UU => {
                const eU = (0, yU.r)(UU);
                eU !== UU && KU.current && (KU.current.value = eU), AU(eU !== UU ? {
                  kind: "error",
                  message: jU("homePage:nameCharacters")
                } : null), eU !== XU && (fU.current = "changed"), wU(eU)
              }
            }), (0, SU.jsx)(qU.f, {
              className: "OnboardingRandomName",
              ariaLabel: jU("homePage:onboardingRandomName"),
              disabled: aU,
              onClick: () => {
                (() => {
                  if (AU(null), null === OU || eU.isLoggedIn()) return EU((0, yU.h)()), void(fU.current = "rolled");
                  rU((0, gU.m)(eU), (UU => {
                    var jU, nU;
                    if ("refused" === UU.outcome || "failed" === UU.outcome) return EU(eU.getPlayerName()), fU.current = null !== (jU = null === (nU = oU.current) || void 0 === nU ? void 0 : nU.outcome) && void 0 !== jU ? jU : "Wu", void AU({
                      kind: "error",
                      message: GU(UU)
                    });
                    fU.current = "rolled", oU.current = {
                      name: UU.name,
                      outcome: "rolled"
                    }, EU(UU.name)
                  }))
                })()
              },
              children: (0, SU.jsx)(LU.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === uU || void 0 === uU ? void 0 : uU.kind) && (0, SU.jsx)("div", {
            className: "OnboardingNameNote",
            children: jU("homePage:onboardingNameSuffixed", {
              taken: uU.taken,
              name: uU.name
            })
          }), null !== mU && (0, SU.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: mU
          })]
        }),
        submit: () => {
          if (!aU && null !== XU) {
            if (null === OU) {
              if (hU(XU)) return;
              return BU.current = document.activeElement === KU.current, cU.current = !0, zU(!0), void AU(null)
            }
            VU(XU)
          }
        },
        busy: aU,
        ready: null !== XU,
        hadFocus: JU
      }
    }

    function kU(UU) {
      return UU < 500
    }

    function sU(UU) {
      return UU < 320
    }

    function bU() {
      const UU = {
          finished: !1,
          signIn: !1
        },
        jU = {
          press: null
        };
      return TU.NotificationProvider.showCustomPopup({
        body: eU => (0, SU.jsx)(MU, {
          onFinish: jU => {
            UU.finished || ((0, lU.k)(), jU && (0, lU.w)(), UU.finished = !0, UU.signIn = jU, eU())
          },
          doneRef: jU
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var UU;
          null === (UU = jU.press) || void 0 === UU || UU.call(jU)
        },
        onClose: () => {
          UU.finished || (0, lU.h)(), UU.signIn && (0, wU.h)()
        }
      })
    }

    function MU(UU) {
      let {
        onFinish: jU,
        doneRef: eU
      } = UU;
      const {
        t: FU
      } = (0, pU.P)(), [TU, wU] = (0, nU.useState)(!1), JU = (0, nU.useRef)(!1), WU = mU((() => {
        jU(JU.current)
      })), aU = UU => {
        JU.current = UU, wU(UU), WU.submit()
      };
      (0, nU.useEffect)((() => {
        !WU.busy && TU && wU(!1)
      }), [WU.busy, TU]);
      const zU = WU.busy ? TU ? "signIn" : "done" : null,
        fU = UU => ({
          loading: zU === UU,
          disabled: !WU.ready || null !== zU && zU !== UU
        }),
        tU = WU.ready && !WU.busy ? () => {
          aU(!1)
        } : null,
        HU = function() {
          const UU = "one_screen_signin" === GU.c.onboarding_popup_v1,
            [jU, eU] = (0, nU.useState)(null),
            FU = (0, DU.d)();
          (0, nU.useEffect)((() => {
            UU && (0, hU.d)().then((UU => {
              FU.current && eU(UU)
            }))
          }), [UU, FU]);
          const {
            userContext: OU,
            isUserContextUpdating: pU
          } = (0, RU.b)(), [KU, TU] = (0, nU.useState)(!pU);
          (0, nU.useEffect)((() => {
            pU || TU(!0)
          }), [pU]);
          const wU = KU && OU.isLoggedIn(),
            qU = UU && !0 === jU && KU && !wU,
            uU = UU && !1 !== jU && !wU && (null === jU || !KU),
            AU = (0, nU.useRef)(!1);
          return (0, nU.useEffect)((() => {
            qU && !AU.current && (AU.current = !0, (0, lU.s)())
          }), [qU]), qU ? "shown" : uU ? "held" : null
        }();
      (0, nU.useEffect)((() => (eU.press = tU, () => {
        eU.press = null
      })));
      const [LU, cU] = (0, nU.useState)(!1), XU = function(UU) {
        const [jU, eU] = (0, nU.useState)(!1);
        return (0, nU.useLayoutEffect)((() => {
          if (UU) return (0, KU.d)((UU => {
            let {
              height: jU
            } = UU;
            eU(sU(jU))
          }))
        }), [UU]), UU && jU
      }(WU.hadFocus), oU = (0, nU.useRef)(null);
      (0, nU.useLayoutEffect)((() => {
        XU && oU.current && (oU.current.scrollTop = 0)
      }), [XU]);
      const EU = (0, AU.o)(((UU, jU) => kU(jU))) || XU,
        BU = () => {
          cU(!LU)
        };
      return (0, nU.useEffect)((() => {
        (0, lU.q)()
      }), []), (0, SU.jsxs)("div", {
        className: OU()("Onboarding", {
          OnboardingShort: XU
        }),
        children: [(0, SU.jsx)(uU.c, {
          children: FU("homePage:onboardingTitle")
        }), (0, SU.jsxs)("div", {
          className: "OnboardingBody",
          ref: oU,
          children: [WU.field, null !== HU && (0, SU.jsx)(VU, {
            ...fU("signIn"),
            onPress: () => {
              aU(!0)
            },
            held: "held" === HU
          }), (0, SU.jsx)(IU, {
            moreOptions: LU,
            onToggleMoreOptions: BU,
            moreOptionsBelowPresets: !EU
          })]
        }), (0, SU.jsxs)("div", {
          className: "OnboardingFooter",
          children: [EU && (0, SU.jsx)(NU, {
            open: LU,
            onToggle: BU
          }), (0, SU.jsx)(qU.o, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...fU("done"),
            onClick: () => {
              aU(!1)
            },
            children: FU("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39551: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => pU
    });
    var nU = eU(2690),
      FU = eU(2020);
    const OU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(UU, jU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [nU, FU] of jU) this.pending.set(nU, FU);
        if (null !== this.timer) return;
        const eU = this.lastSentAt + 1100 - Date.now();
        eU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const jU = Array.from(this.pending, (UU => {
          let [jU, eU] = UU;
          return {
            Zj: jU,
            rj: eU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eU = this.heldWaiters;
        this.heldWaiters = [];
        const nU = FU.e.updateCosmetics(UU, jU).then((() => !0), (UU => (console.error("Failed to update cosmetics", UU), !1))),
          OU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([OU, nU]).then((UU => {
          let [jU, eU] = UU;
          return this.sendsInFlight--, jU && eU
        })), this.inFlight.then((UU => {
          for (const jU of eU) jU(UU)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function pU() {
      return OU.whenSaved()
    }

    function KU(UU, jU) {
      for (const [eU, nU] of jU) UU.setPlayerCosmetics(eU, nU);
      if (null === nU.gameBridge.latest("connectedGame").websocketUrl) OU.save(UU, jU);
      else
        for (const [eU, FU] of jU) nU.gameBridge.send("updateMyCosmetic", {
          Zj: eU,
          rj: FU
        })
    }
  },
  39211: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => fU,
      h: () => wU,
      k: () => WU,
      m: () => JU
    });
    var nU = eU(769),
      FU = eU(1609),
      OU = eU(1538),
      pU = eU(1475),
      KU = eU(2418);
    const TU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function wU(UU) {
      return TU[UU]
    }

    function qU(UU) {
      return (0, KU.c)(UU) ? "outdated" : UU instanceof nU.e ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function uU(UU, jU, eU) {
      return (0, pU.postJsonWithMetricsCookiesAndJsonResponse)(`${OU.clientSideServerUrls.indexUrl}${jU}`, eU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", jU, UU), {
        outcome: "failed",
        failure: qU(UU)
      })))
    }

    function AU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function lU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function JU(UU) {
      const jU = await uU(UU, "/index/name/random", {});
      return AU(jU) ? jU : "err" in jU ? lU(jU.err) : (UU.setPlayerName(jU.name), {
        outcome: "changed",
        name: jU.name
      })
    }
    async function WU(UU, jU) {
      const eU = await uU(UU, "/index/name/update", {
        name: jU
      });
      return AU(eU) ? eU : "err" in eU ? lU(eU.err) : eU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(jU), {
        outcome: "changed",
        name: jU
      })
    }

    function aU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const nU = 1 === jU ? 1 : 10 ** (jU - 1),
        OU = String(nU + Math.floor(eU() * (10 ** jU - nU)));
      return `${UU.slice(0,FU.i-jU)}${OU}`
    }
    const zU = [1, 2, 3, 4];
    async function fU(UU, jU) {
      const eU = await WU(UU, jU);
      if ("taken" !== eU.outcome) return eU;
      for (const nU of zU) {
        const eU = aU(jU, nU),
          FU = await WU(UU, eU);
        if ("taken" !== FU.outcome) return FU
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);