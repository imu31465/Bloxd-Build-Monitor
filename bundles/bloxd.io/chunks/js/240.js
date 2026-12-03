export const id = 240;
export const ids = [240];
export const modules = {
  39627: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      isMoreOptionsInFooter: () => OU,
      showOnboardingPopup: () => TU
    });
    var tU = FU(55),
      aU = FU(1424),
      gU = FU(1667),
      pU = FU(2673),
      nU = FU(1796),
      NU = FU(904),
      dU = FU(5778),
      AU = FU(1906),
      oU = FU(384),
      WU = FU(1900),
      KU = FU(3516),
      xU = FU(1331),
      LU = FU.n(xU),
      eU = FU(1345),
      bU = FU(36846),
      qU = FU(3763),
      CU = FU(2734),
      vU = FU(1342),
      iU = FU(1712),
      sU = FU(1548);
    const GU = "OnboardingMorePanel";

    function PU(UU) {
      let {
        open: uU,
        onToggle: FU
      } = UU;
      const {
        t: tU
      } = (0, aU.C)();
      return (0, sU.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": uU,
        "aria-controls": uU ? GU : void 0,
        onClick: () => {
          uU || (0, dU.n)("more"), FU()
        },
        children: [tU("homePage:onboardingMoreOptions"), (0, sU.jsx)(iU.c, {
          name: uU ? "caret-up" : "caret-down"
        })]
      })
    }
    const hU = Object.entries(AU.e).filter((UU => {
      let [, uU] = UU;
      return "default" === uU.cosmeticPack
    }));

    function EU(UU) {
      return WU.e.default.colourGroups[UU].colours.map(((UU, uU) => {
        let {
          rbg: FU,
          order: tU
        } = UU;
        return {
          rbg: FU,
          order: tU,
          index: uU
        }
      })).sort(((UU, uU) => UU.order - uU.order))
    }
    const yU = EU("eyes"),
      cU = EU("skin");

    function zU(UU, uU) {
      var FU;
      if (void 0 === uU || "default" !== (null === (FU = (0, KU.i)(UU, uU)) || void 0 === FU ? void 0 : FU.cosmeticPack)) return null;
      const tU = (0, KU.h)(uU);
      return tU && [tU[0], Number(tU[1])]
    }

    function JU(UU, uU, FU) {
      return `${UU}_${uU}_${FU}`
    }

    function SU(UU) {
      let {
        label: uU,
        colours: FU,
        picked: tU,
        onPick: gU
      } = UU;
      const {
        t: pU
      } = (0, aU.C)();
      return (0, sU.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, sU.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: uU
        }), (0, sU.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": uU,
          children: FU.map(((UU, uU) => {
            let {
              rbg: FU,
              index: aU
            } = UU;
            return (0, sU.jsx)("button", {
              type: "button",
              className: LU()("OnboardingSwatch", {
                OnboardingSwatchSelected: aU === tU
              }),
              style: {
                backgroundColor: `rgb(${FU.join(",")})`
              },
              role: "radio",
              "aria-checked": aU === tU,
              "aria-label": pU("homePage:onboardingColour", {
                number: uU + 1
              }),
              onClick: () => {
                gU(aU)
              }
            }, aU)
          }))
        })]
      })
    }

    function ZU(UU) {
      let {
        moreOptions: uU,
        onToggleMoreOptions: FU,
        moreOptionsBelowPresets: gU
      } = UU;
      const {
        t: pU
      } = (0, aU.C)(), {
        userContext: nU,
        isUserContextUpdating: NU
      } = (0, vU.b)(), [, AU] = (0, tU.useReducer)((UU => UU + 1), 0), WU = (0, tU.useRef)({}), KU = (0, tU.useRef)(null), xU = (0, tU.useRef)({}), iU = (0, CU.c)(), EU = {
        ...nU.getPlayerCosmetics(),
        ...KU.current
      }, ZU = (0, tU.useRef)(null);
      (0, tU.useEffect)((() => {
        var UU;
        uU && (null === (UU = ZU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [uU]);
      const jU = (UU, uU) => {
          (0, bU.e)(UU, Object.entries(uU)), iU.current ? AU() : UU.publishUpdateIfCurrent()
        },
        QU = function(UU) {
          let {
            isDefault: uU = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const FU = {
            ...!NU && nU.isLoggedIn() ? xU.current : KU.current,
            ...UU
          };
          if (!NU) return KU.current = null, xU.current = {}, void jU(nU, FU);
          KU.current = FU, uU || (xU.current = {
            ...xU.current,
            ...UU
          }), AU(), eU.userContextManager.getCurrentUserContext().then((UU => {
            if (KU.current !== FU) return;
            KU.current = null;
            const uU = xU.current;
            xU.current = {};
            const tU = UU.isLoggedIn() ? uU : FU;
            0 !== Object.keys(tU).length ? jU(UU, tU) : iU.current && AU()
          })).catch((UU => {
            console.warn("Couldn't put on the onboarding look held for the account", UU), KU.current === FU && (KU.current = null, xU.current = {}, iU.current && AU())
          }))
        },
        rU = (0, tU.useRef)(!1);
      (0, tU.useEffect)((() => {
        rU.current || (rU.current = !0, !NU && nU.isLoggedIn() || QU((0, oU.nc)(hU)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, tU.useEffect)((() => () => {
        nU.publishUpdateIfCurrent()
      }), [nU]);
      const IU = zU("eyes", EU.eyes),
        kU = zU("skin", EU.skin);
      return (0, sU.jsxs)(sU.Fragment, {
        children: [(0, sU.jsx)("div", {
          className: "OnboardingPresets",
          children: hU.map(((UU, uU) => {
            let [FU, {
              cosmetics: tU
            }] = UU;
            const aU = function(UU, uU) {
              return Object.entries(uU).every((uU => {
                let [FU, tU] = uU;
                return "skin" === FU || ("eyes" === FU ? (null === (aU = zU("eyes", UU.eyes)) || void 0 === aU ? void 0 : aU[0]) === (null === (gU = zU("eyes", tU)) || void 0 === gU ? void 0 : gU[0]) : UU[FU] === tU);
                var aU, gU
              }))
            }(EU, tU);
            return (0, sU.jsx)("button", {
              type: "button",
              className: LU()("OnboardingPreset", {
                OnboardingPresetSelected: aU
              }),
              "aria-label": pU("homePage:onboardingPreset", {
                number: uU + 1
              }),
              "aria-pressed": aU,
              onClick: () => {
                (0, dU.n)(`preset.${FU}`);
                const {
                  eyes: UU,
                  skin: uU
                } = WU.current;
                QU({
                  ...tU,
                  ...void 0 !== UU && {
                    eyes: JU("eyes", zU("eyes", tU.eyes)[0], UU)
                  },
                  ...void 0 !== uU && {
                    skin: JU("skin", "0", uU)
                  }
                })
              },
              children: (0, sU.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${FU}_preview.png)`
                }
              })
            }, FU)
          }))
        }), gU && (0, sU.jsx)(PU, {
          open: uU,
          onToggle: FU
        }), uU && (0, sU.jsxs)("div", {
          ref: ZU,
          id: GU,
          className: "OnboardingMore",
          children: [(0, sU.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, sU.jsx)(qU.d, {
              cosmetics: EU
            })
          }), (0, sU.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, sU.jsx)(SU, {
              label: pU("homePage:onboardingEyeColour"),
              colours: yU,
              picked: null === IU || void 0 === IU ? void 0 : IU[1],
              onPick: UU => {
                var uU;
                (0, dU.n)("eyes"), WU.current.eyes = UU, QU({
                  eyes: JU("eyes", null !== (uU = null === IU || void 0 === IU ? void 0 : IU[0]) && void 0 !== uU ? uU : "0", UU)
                })
              }
            }), (0, sU.jsx)(SU, {
              label: pU("homePage:onboardingSkinColour"),
              colours: cU,
              picked: null === kU || void 0 === kU ? void 0 : kU[1],
              onPick: UU => {
                (0, dU.n)("skin"), WU.current.skin = UU, QU({
                  skin: JU("skin", "0", UU)
                })
              }
            })]
          })]
        })]
      })
    }
    var jU = FU(301),
      QU = FU(101),
      rU = FU(2657);

    function IU(UU) {
      let {
        disabled: uU,
        loading: FU,
        onPress: tU,
        withIcon: gU
      } = UU;
      const {
        t: pU
      } = (0, aU.C)();
      return (0, sU.jsxs)(nU.f, {
        className: "OnboardingSignInButton",
        disabled: uU,
        loading: FU,
        onClick: tU,
        children: [gU && (0, sU.jsx)(iU.c, {
          name: "user"
        }), pU("appPrompts:signInAction")]
      })
    }

    function kU(UU) {
      const {
        t: uU
      } = (0, aU.C)();
      return (0, sU.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, sU.jsx)(iU.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, sU.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, sU.jsx)("span", {
            children: uU("appPrompts:signInTitle")
          }), (0, sU.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: uU("appPrompts:optional")
          })]
        }), (0, sU.jsx)(IU, {
          ...UU,
          withIcon: !1
        })]
      })
    }
    var BU = FU(1518),
      MU = FU(22),
      XU = FU(36608),
      RU = FU(1811),
      fU = FU(2075);

    function lU(UU) {
      const {
        t: uU
      } = (0, aU.C)(), {
        userContext: FU,
        isUserContextUpdating: gU
      } = (0, vU.b)(), pU = gU ? null : FU.getPlayerName(), NU = (0, tU.useRef)(null), [AU, oU] = (0, tU.useState)((() => null === pU ? (0, BU.c)() : null)), [WU, KU] = (0, tU.useState)(null), [xU, LU] = (0, tU.useState)(!1), eU = (0, tU.useRef)("oo"), bU = (0, CU.c)(), qU = (0, tU.useRef)(null !== AU), GU = (0, tU.useRef)(!1), PU = (0, tU.useRef)(null), hU = null !== AU && void 0 !== AU ? AU : pU, EU = (0, tU.useRef)(null), yU = UU => {
        NU.current && (NU.current.value = UU), oU(UU)
      }, cU = (0, tU.useRef)(!1);
      (0, tU.useEffect)((() => {
        var UU, uU;
        !xU && cU.current && (cU.current = !1, null === (UU = NU.current) || void 0 === UU || UU.focus(), null === (uU = NU.current) || void 0 === uU || uU.select())
      }), [xU]);
      const zU = (0, tU.useRef)(null);
      (0, tU.useEffect)((() => {
        var UU;
        null !== WU && (null === (UU = zU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [WU]);
      const JU = (UU, uU) => {
        const FU = document.activeElement === NU.current || cU.current;
        LU(!0), KU(null), UU.then((UU => {
          bU.current && (LU(!1), cU.current = FU, uU(UU))
        }))
      };
      (0, tU.useEffect)((() => {
        var UU, uU;
        MU.d.get("isTouchScreen") || (null === (UU = NU.current) || void 0 === UU || UU.focus(), null === (uU = NU.current) || void 0 === uU || uU.select())
      }), []);
      const SU = () => {
          (0, dU.p)(eU.current), UU()
        },
        ZU = (UU, uU) => {
          var FU, tU;
          if (PU.current === UU) return eU.current = null !== (FU = null === (tU = EU.current) || void 0 === tU ? void 0 : tU.outcome) && void 0 !== FU ? FU : "oo", void SU();
          PU.current = UU, KU(uU)
        },
        jU = UU => "refused" === UU.outcome ? UU.message : uU((0, XU.f)(UU.failure)),
        QU = UU => !(UU.length >= BU.k) && (KU({
          kind: "error",
          message: uU("homePage:changeNameMinLengthError", {
            length: BU.k
          })
        }), !0),
        rU = UU => {
          var tU, aU, gU;
          UU.toLowerCase() !== (null === (tU = null !== (aU = null === (gU = EU.current) || void 0 === gU ? void 0 : gU.name) && void 0 !== aU ? aU : pU) || void 0 === tU ? void 0 : tU.toLowerCase()) ? QU(UU) || JU((0, XU.e)(FU, UU), (FU => {
            "taken" !== FU.outcome ? "refused" !== FU.outcome && "failed" !== FU.outcome ? FU.name !== UU ? (eU.current = "suffixed", EU.current = {
              name: FU.name,
              outcome: eU.current
            }, yU(FU.name), KU({
              kind: "suffixed",
              taken: UU,
              name: FU.name
            })) : SU() : ZU(UU, {
              kind: "error",
              message: jU(FU)
            }) : ZU(UU, {
              kind: "error",
              message: uU("homePage:onboardingNameAllTaken")
            })
          })) : SU()
        };
      (0, tU.useEffect)((() => {
        if (!xU || null !== pU || !GU.current) return;
        const UU = setTimeout((() => {
          GU.current = !1, LU(!1), ZU(hU, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(UU)
        }
      }), [xU, pU]), (0, tU.useEffect)((() => {
        if (null === pU) return;
        const UU = qU.current && "oo" === eU.current && FU.isLoggedIn();
        qU.current = !1, PU.current = null, "noAccount" === (null === WU || void 0 === WU ? void 0 : WU.kind) && KU(null), UU && yU(pU), GU.current && (GU.current = !1, LU(!1), rU(UU ? pU : hU))
      }), [pU]);
      const IU = "error" === (null === WU || void 0 === WU ? void 0 : WU.kind) ? WU.message : "noAccount" === (null === WU || void 0 === WU ? void 0 : WU.kind) ? uU("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, sU.jsxs)("div", {
          className: "OnboardingNameField",
          ref: zU,
          children: [(0, sU.jsx)("div", {
            className: "OnboardingSubtitle",
            children: uU("general:name")
          }), null === hU && (0, sU.jsx)(RU.d, {}), null !== hU && (0, sU.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, sU.jsx)(fU.c, {
              className: "OnboardingNameInput",
              ariaLabel: uU("general:name"),
              maxLength: BU.g,
              defaultValue: hU,
              domRef: NU,
              forcedText: xU ? hU : null,
              onEnter: () => {
                var UU;
                null === (UU = NU.current) || void 0 === UU || UU.blur()
              },
              onValueChange: UU => {
                const FU = (0, BU.q)(UU);
                FU !== UU && NU.current && (NU.current.value = FU), KU(FU !== UU ? {
                  kind: "error",
                  message: uU("homePage:nameCharacters")
                } : null), FU !== hU && (eU.current = "changed"), oU(FU)
              }
            }), (0, sU.jsx)(nU.f, {
              className: "OnboardingRandomName",
              ariaLabel: uU("homePage:onboardingRandomName"),
              disabled: xU,
              onClick: () => {
                (() => {
                  if (KU(null), null === pU || FU.isLoggedIn()) return yU((0, BU.c)()), void(eU.current = "rolled");
                  JU((0, XU.j)(FU), (UU => {
                    var uU, tU;
                    if ("refused" === UU.outcome || "failed" === UU.outcome) return yU(FU.getPlayerName()), eU.current = null !== (uU = null === (tU = EU.current) || void 0 === tU ? void 0 : tU.outcome) && void 0 !== uU ? uU : "oo", void KU({
                      kind: "error",
                      message: jU(UU)
                    });
                    eU.current = "rolled", EU.current = {
                      name: UU.name,
                      outcome: "rolled"
                    }, yU(UU.name)
                  }))
                })()
              },
              children: (0, sU.jsx)(iU.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === WU || void 0 === WU ? void 0 : WU.kind) && (0, sU.jsx)("div", {
            className: "OnboardingNameNote",
            children: uU("homePage:onboardingNameSuffixed", {
              taken: WU.taken,
              name: WU.name
            })
          }), null !== IU && (0, sU.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: IU
          })]
        }),
        submit: () => {
          if (!xU && null !== hU) {
            if (null === pU) {
              if (QU(hU)) return;
              return cU.current = document.activeElement === NU.current, GU.current = !0, LU(!0), void KU(null)
            }
            rU(hU)
          }
        },
        busy: xU,
        ready: null !== hU
      }
    }

    function OU(UU) {
      return UU < 500
    }

    function TU() {
      const UU = {
          finished: !1,
          signIn: !1
        },
        uU = {
          press: null
        };
      return gU.NotificationProvider.showCustomPopup({
        body: FU => (0, sU.jsx)(HU, {
          onFinish: uU => {
            UU.finished || ((0, dU.j)(), uU && (0, dU.y)(), UU.finished = !0, UU.signIn = uU, FU())
          },
          doneRef: uU
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var UU;
          null === (UU = uU.press) || void 0 === UU || UU.call(uU)
        },
        onClose: () => {
          UU.finished || (0, dU.g)(), UU.signIn && (0, pU.b)()
        }
      })
    }

    function HU(UU) {
      let {
        onFinish: uU,
        doneRef: FU
      } = UU;
      const {
        t: gU
      } = (0, aU.C)(), [pU, AU] = (0, tU.useState)(!1), oU = (0, tU.useRef)(!1), WU = lU((() => {
        uU(oU.current)
      })), KU = UU => {
        oU.current = UU, AU(UU), WU.submit()
      };
      (0, tU.useEffect)((() => {
        !WU.busy && pU && AU(!1)
      }), [WU.busy, pU]);
      const xU = WU.busy ? pU ? "signIn" : "done" : null,
        LU = UU => ({
          loading: xU === UU,
          disabled: !WU.ready || null !== xU && xU !== UU
        }),
        eU = WU.ready && !WU.busy ? () => {
          KU(!1)
        } : null,
        bU = function() {
          const UU = "one_screen_signin" === jU.d.onboarding_popup_v1 && (0, QU.isMobileApp)(),
            [uU, FU] = (0, tU.useState)(!1),
            aU = (0, CU.c)();
          (0, tU.useEffect)((() => {
            UU && (0, rU.g)().then((UU => {
              aU.current && FU(UU)
            }))
          }), [UU, aU]);
          const {
            userContext: gU,
            isUserContextUpdating: pU
          } = (0, vU.b)(), [nU, NU] = (0, tU.useState)(!pU);
          (0, tU.useEffect)((() => {
            pU || NU(!0)
          }), [pU]);
          const AU = UU && uU && nU && !gU.isLoggedIn(),
            oU = (0, tU.useRef)(!1);
          return (0, tU.useEffect)((() => {
            AU && !oU.current && (oU.current = !0, (0, dU.u)())
          }), [AU]), AU
        }(),
        qU = () => {
          KU(!0)
        };
      (0, tU.useEffect)((() => (FU.press = eU, () => {
        FU.press = null
      })));
      const [iU, GU] = (0, tU.useState)(!1), hU = (0, NU.m)(((UU, uU) => OU(uU))), EU = () => {
        GU(!iU)
      };
      return (0, tU.useEffect)((() => {
        (0, dU.t)()
      }), []), (0, sU.jsxs)("div", {
        className: "Onboarding",
        children: [(0, sU.jsx)("div", {
          className: "OnboardingTitle",
          children: gU("homePage:onboardingTitle")
        }), (0, sU.jsxs)("div", {
          className: "OnboardingBody",
          children: [WU.field, (0, sU.jsx)(ZU, {
            moreOptions: iU,
            onToggleMoreOptions: EU,
            moreOptionsBelowPresets: !hU
          })]
        }), bU && !hU && (0, sU.jsx)(kU, {
          ...LU("signIn"),
          onPress: qU
        }), (0, sU.jsxs)("div", {
          className: "OnboardingFooter",
          children: [hU && (0, sU.jsx)(PU, {
            open: iU,
            onToggle: EU
          }), bU && hU && (0, sU.jsx)(IU, {
            ...LU("signIn"),
            onPress: qU,
            withIcon: !0
          }), (0, sU.jsx)(nU.r, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...LU("done"),
            onClick: () => {
              KU(!1)
            },
            children: gU("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36846: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(2400),
      aU = FU(1849);
    const gU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(UU, uU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [tU, aU] of uU) this.pending.set(tU, aU);
        if (null !== this.timer) return;
        const FU = this.lastSentAt + 1100 - Date.now();
        FU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const uU = Array.from(this.pending, (UU => {
          let [uU, FU] = UU;
          return {
            hU: uU,
            EU: FU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), aU.e.updateCosmetics(UU, uU).catch((UU => {
          console.error("Failed to update cosmetics", UU)
        }))
      }
    };

    function pU(UU, uU) {
      for (const [FU, tU] of uU) UU.setPlayerCosmetics(FU, tU);
      if (null === tU.gameBridge.latest("connectedGame").websocketUrl) gU.save(UU, uU);
      else
        for (const [FU, aU] of uU) tU.gameBridge.send("updateMyCosmetic", {
          hU: FU,
          EU: aU
        })
    }
  },
  36608: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => qU,
      f: () => dU,
      h: () => LU,
      j: () => xU
    });
    var tU = FU(177),
      aU = FU(1518),
      gU = FU(1437),
      pU = FU(1345),
      nU = FU(2150);
    const NU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function dU(UU) {
      return NU[UU]
    }

    function AU(UU) {
      return (0, nU.e)(UU) ? "outdated" : UU instanceof tU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function oU(UU, uU, FU) {
      return (0, pU.postJsonWithMetricsCookiesAndJsonResponse)(`${gU.clientSideServerUrls.indexUrl}${uU}`, FU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", uU, UU), {
        outcome: "failed",
        failure: AU(UU)
      })))
    }

    function WU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function KU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function xU(UU) {
      const uU = await oU(UU, "/index/name/random", {});
      return WU(uU) ? uU : "err" in uU ? KU(uU.err) : (UU.setPlayerName(uU.name), {
        outcome: "changed",
        name: uU.name
      })
    }
    async function LU(UU, uU) {
      const FU = await oU(UU, "/index/name/update", {
        name: uU
      });
      return WU(FU) ? FU : "err" in FU ? KU(FU.err) : FU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(uU), {
        outcome: "changed",
        name: uU
      })
    }

    function eU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const tU = 1 === uU ? 1 : 10 ** (uU - 1),
        gU = String(tU + Math.floor(FU() * (10 ** uU - tU)));
      return `${UU.slice(0,aU.g-uU)}${gU}`
    }
    const bU = [1, 2, 3, 4];
    async function qU(UU, uU) {
      const FU = await LU(UU, uU);
      if ("taken" !== FU.outcome) return FU;
      for (const tU of bU) {
        const FU = eU(uU, tU),
          aU = await LU(UU, FU);
        if ("taken" !== aU.outcome) return aU
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);