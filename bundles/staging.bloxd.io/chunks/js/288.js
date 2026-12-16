export const id = 288;
export const ids = [288];
export const modules = {
  42109: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      isMoreOptionsInFooter: () => YI,
      isOnboardingShort: () => RI,
      showOnboardingPopup: () => QI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(1658),
      wI = iI(1857),
      MI = iI(2976),
      uI = iI(2008),
      xI = iI(1674),
      kI = iI(1182),
      eI = iI(6781),
      PI = iI(2129),
      DI = iI(468),
      LI = iI(2123),
      XI = iI(3366),
      HI = iI(1488),
      qI = iI(39341),
      hI = iI(4325),
      ZI = iI(3028),
      KI = iI(1481),
      yI = iI(1908),
      cI = iI(1453);
    const nI = "OnboardingMorePanel";

    function CI(II) {
      let {
        open: JI,
        onToggle: iI
      } = II;
      const {
        t: pI
      } = (0, EI.D)();
      return (0, cI.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": JI,
        "aria-controls": JI ? nI : void 0,
        onClick: () => {
          JI || (0, eI.g)("more"), iI()
        },
        children: [pI("homePage:onboardingMoreOptions"), (0, cI.jsx)(yI.d, {
          name: JI ? "caret-up" : "caret-down"
        })]
      })
    }
    const FI = Object.entries(PI.d).filter((II => {
      let [, JI] = II;
      return "default" === JI.cosmeticPack
    }));

    function NI(II) {
      return LI.d.default.colourGroups[II].colours.map(((II, JI) => {
        let {
          rbg: iI,
          order: pI
        } = II;
        return {
          rbg: iI,
          order: pI,
          index: JI
        }
      })).sort(((II, JI) => II.order - JI.order))
    }
    const AI = NI("eyes"),
      VI = NI("skin");

    function bI(II, JI) {
      var iI;
      if (void 0 === JI || "default" !== (null === (iI = (0, XI.k)(II, JI)) || void 0 === iI ? void 0 : iI.cosmeticPack)) return null;
      const pI = (0, XI.h)(JI);
      return pI && [pI[0], Number(pI[1])]
    }

    function WI(II, JI, iI) {
      return `${II}_${JI}_${iI}`
    }

    function GI(II) {
      let {
        label: JI,
        colours: iI,
        picked: pI,
        onPick: rI
      } = II;
      const {
        t: gI
      } = (0, EI.D)();
      return (0, cI.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, cI.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: JI
        }), (0, cI.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": JI,
          children: iI.map(((II, JI) => {
            let {
              rbg: iI,
              index: EI
            } = II;
            return (0, cI.jsx)("button", {
              type: "button",
              className: mI()("OnboardingSwatch", {
                OnboardingSwatchSelected: EI === pI
              }),
              style: {
                backgroundColor: `rgb(${iI.join(",")})`
              },
              role: "radio",
              "aria-checked": EI === pI,
              "aria-label": gI("homePage:onboardingColour", {
                number: JI + 1
              }),
              onClick: () => {
                rI(EI)
              }
            }, EI)
          }))
        })]
      })
    }

    function jI(II) {
      let {
        moreOptions: JI,
        onToggleMoreOptions: iI,
        moreOptionsBelowPresets: rI
      } = II;
      const {
        t: gI
      } = (0, EI.D)(), {
        userContext: wI,
        isUserContextUpdating: MI
      } = (0, KI.b)(), [, uI] = (0, pI.useReducer)((II => II + 1), 0), xI = (0, pI.useRef)({}), kI = (0, pI.useRef)(null), PI = (0, pI.useRef)({}), LI = (0, ZI.b)(), XI = {
        ...wI.getPlayerCosmetics(),
        ...kI.current
      }, yI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => {
        var II;
        JI && (null === (II = yI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }))
      }), [JI]);
      const NI = (II, JI) => {
          (0, qI.d)(II, Object.entries(JI)), LI.current ? uI() : II.publishUpdateIfCurrent()
        },
        jI = function(II) {
          let {
            isDefault: JI = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const iI = {
            ...!MI && wI.isLoggedIn() ? PI.current : kI.current,
            ...II
          };
          if (!MI) return kI.current = null, PI.current = {}, void NI(wI, iI);
          kI.current = iI, JI || (PI.current = {
            ...PI.current,
            ...II
          }), uI(), HI.userContextManager.getCurrentUserContext().then((II => {
            if (kI.current !== iI) return;
            kI.current = null;
            const JI = PI.current;
            PI.current = {};
            const pI = II.isLoggedIn() ? JI : iI;
            0 !== Object.keys(pI).length ? NI(II, pI) : LI.current && uI()
          })).catch((II => {
            console.warn("Couldn't put on the onboarding look held for the account", II), kI.current === iI && (kI.current = null, PI.current = {}, LI.current && uI())
          }))
        },
        oI = (0, pI.useRef)(!1);
      (0, pI.useEffect)((() => {
        oI.current || (oI.current = !0, !MI && wI.isLoggedIn() || jI((0, DI.nc)(FI)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, pI.useEffect)((() => () => {
        wI.publishUpdateIfCurrent()
      }), [wI]);
      const fI = bI("eyes", XI.eyes),
        sI = bI("skin", XI.skin);
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)("div", {
          className: "OnboardingPresets",
          children: FI.map(((II, JI) => {
            let [iI, {
              cosmetics: pI
            }] = II;
            const rI = function(II, JI) {
              return Object.entries(JI).every((JI => {
                let [iI, pI] = JI;
                return "skin" === iI || ("eyes" === iI ? (null === (rI = bI("eyes", II.eyes)) || void 0 === rI ? void 0 : rI[0]) === (null === (mI = bI("eyes", pI)) || void 0 === mI ? void 0 : mI[0]) : II[iI] === pI);
                var rI, mI
              }))
            }(XI, pI);
            return (0, cI.jsx)("button", {
              type: "button",
              className: mI()("OnboardingPreset", {
                OnboardingPresetSelected: rI
              }),
              "aria-label": gI("homePage:onboardingPreset", {
                number: JI + 1
              }),
              "aria-pressed": rI,
              onClick: () => {
                (0, eI.g)(`preset.${iI}`);
                const {
                  eyes: II,
                  skin: JI
                } = xI.current;
                jI({
                  ...pI,
                  ...void 0 !== II && {
                    eyes: WI("eyes", bI("eyes", pI.eyes)[0], II)
                  },
                  ...void 0 !== JI && {
                    skin: WI("skin", "0", JI)
                  }
                })
              },
              children: (0, cI.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${iI}_preview.png)`
                }
              })
            }, iI)
          }))
        }), rI && (0, cI.jsx)(CI, {
          open: JI,
          onToggle: iI
        }), JI && (0, cI.jsxs)("div", {
          ref: yI,
          id: nI,
          className: "OnboardingMore",
          children: [(0, cI.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, cI.jsx)(hI.b, {
              cosmetics: XI
            })
          }), (0, cI.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, cI.jsx)(GI, {
              label: gI("homePage:onboardingEyeColour"),
              colours: AI,
              picked: null === fI || void 0 === fI ? void 0 : fI[1],
              onPick: II => {
                var JI;
                (0, eI.g)("eyes"), xI.current.eyes = II, jI({
                  eyes: WI("eyes", null !== (JI = null === fI || void 0 === fI ? void 0 : fI[0]) && void 0 !== JI ? JI : "0", II)
                })
              }
            }), (0, cI.jsx)(GI, {
              label: gI("homePage:onboardingSkinColour"),
              colours: VI,
              picked: null === sI || void 0 === sI ? void 0 : sI[1],
              onPick: II => {
                (0, eI.g)("skin"), xI.current.skin = II, jI({
                  skin: WI("skin", "0", II)
                })
              }
            })]
          })]
        })]
      })
    }
    var oI = iI(853),
      fI = iI(2963);

    function sI(II) {
      let {
        disabled: JI,
        loading: iI,
        onPress: pI,
        held: rI
      } = II;
      const {
        t: gI
      } = (0, EI.D)();
      return (0, cI.jsxs)("div", {
        className: mI()("OnboardingSignIn", {
          OnboardingSignInHeld: rI
        }),
        "aria-hidden": rI || void 0,
        children: [(0, cI.jsx)(yI.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, cI.jsx)("div", {
          className: "OnboardingSignInText",
          children: gI("appPrompts:signInTitleOptional")
        }), (0, cI.jsx)(uI.g, {
          className: "OnboardingSignInButton",
          disabled: JI || rI,
          loading: iI,
          onClick: pI,
          children: gI("appPrompts:signInAction")
        })]
      })
    }
    var tI = iI(1630),
      SI = iI(12),
      TI = iI(38698),
      dI = iI(2021),
      aI = iI(2346);

    function OI(II) {
      const {
        t: JI
      } = (0, EI.D)(), {
        userContext: iI,
        isUserContextUpdating: rI
      } = (0, KI.b)(), mI = rI ? null : iI.getPlayerName(), gI = (0, pI.useRef)(null), [wI, MI] = (0, pI.useState)((() => null === mI ? (0, tI.h)() : null)), [xI, kI] = (0, pI.useState)(null), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(!1), HI = (0, pI.useRef)("Px"), qI = (0, ZI.b)(), hI = (0, pI.useRef)(null !== wI), nI = (0, pI.useRef)(!1), CI = (0, pI.useRef)(null), FI = null !== wI && void 0 !== wI ? wI : mI, NI = (0, pI.useRef)(null), AI = II => {
        gI.current && (gI.current.value = II), MI(II)
      }, VI = (0, pI.useRef)(!1);
      (0, pI.useEffect)((() => {
        var II, JI;
        !LI && VI.current && (VI.current = !1, null === (II = gI.current) || void 0 === II || II.focus(), null === (JI = gI.current) || void 0 === JI || JI.select())
      }), [LI]);
      const bI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => {
        var II;
        null !== xI && (null === (II = bI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }))
      }), [xI]);
      const WI = (II, JI) => {
        const iI = document.activeElement === gI.current || VI.current;
        XI(!0), kI(null), II.then((II => {
          qI.current && (XI(!1), VI.current = iI, JI(II))
        }))
      };
      (0, pI.useEffect)((() => {
        var II, JI;
        SI.d.get("isTouchScreen") || (null === (II = gI.current) || void 0 === II || II.focus(), null === (JI = gI.current) || void 0 === JI || JI.select())
      }), []);
      const GI = () => {
          (0, eI.j)(HI.current), II()
        },
        jI = (II, JI) => {
          var iI, pI;
          if (CI.current === II) return HI.current = null !== (iI = null === (pI = NI.current) || void 0 === pI ? void 0 : pI.outcome) && void 0 !== iI ? iI : "Px", void GI();
          CI.current = II, kI(JI)
        },
        oI = II => "refused" === II.outcome ? II.message : JI((0, TI.f)(II.failure)),
        fI = II => !(II.length >= tI.l) && (kI({
          kind: "error",
          message: JI("homePage:changeNameMinLengthError", {
            length: tI.l
          })
        }), !0),
        sI = II => {
          var pI, rI, EI;
          II.toLowerCase() !== (null === (pI = null !== (rI = null === (EI = NI.current) || void 0 === EI ? void 0 : EI.name) && void 0 !== rI ? rI : mI) || void 0 === pI ? void 0 : pI.toLowerCase()) ? fI(II) || WI((0, TI.b)(iI, II), (iI => {
            "taken" !== iI.outcome ? "refused" !== iI.outcome && "failed" !== iI.outcome ? iI.name !== II ? (HI.current = "suffixed", NI.current = {
              name: iI.name,
              outcome: HI.current
            }, AI(iI.name), kI({
              kind: "suffixed",
              taken: II,
              name: iI.name
            })) : GI() : jI(II, {
              kind: "error",
              message: oI(iI)
            }) : jI(II, {
              kind: "error",
              message: JI("homePage:onboardingNameAllTaken")
            })
          })) : GI()
        };
      (0, pI.useEffect)((() => {
        if (!LI || null !== mI || !nI.current) return;
        const II = setTimeout((() => {
          nI.current = !1, XI(!1), jI(FI, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(II)
        }
      }), [LI, mI]), (0, pI.useEffect)((() => {
        if (null === mI) return;
        const II = hI.current && "Px" === HI.current && iI.isLoggedIn();
        hI.current = !1, CI.current = null, "noAccount" === (null === xI || void 0 === xI ? void 0 : xI.kind) && kI(null), II && AI(mI), nI.current && (nI.current = !1, XI(!1), sI(II ? mI : FI))
      }), [mI]);
      const OI = "error" === (null === xI || void 0 === xI ? void 0 : xI.kind) ? xI.message : "noAccount" === (null === xI || void 0 === xI ? void 0 : xI.kind) ? JI("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, cI.jsxs)("div", {
          className: "OnboardingNameField",
          ref: bI,
          onFocus: II => {
            II.target === gI.current && DI(!0)
          },
          children: [(0, cI.jsx)("div", {
            className: "OnboardingSubtitle",
            children: JI("general:name")
          }), null === FI && (0, cI.jsx)(dI.d, {}), null !== FI && (0, cI.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, cI.jsx)(aI.e, {
              className: "OnboardingNameInput",
              ariaLabel: JI("general:name"),
              maxLength: tI.j,
              defaultValue: FI,
              domRef: gI,
              forcedText: LI ? FI : null,
              onEnter: () => {
                var II;
                null === (II = gI.current) || void 0 === II || II.blur()
              },
              onValueChange: II => {
                const iI = (0, tI.o)(II);
                iI !== II && gI.current && (gI.current.value = iI), kI(iI !== II ? {
                  kind: "error",
                  message: JI("homePage:nameCharacters")
                } : null), iI !== FI && (HI.current = "changed"), MI(iI)
              }
            }), (0, cI.jsx)(uI.g, {
              className: "OnboardingRandomName",
              ariaLabel: JI("homePage:onboardingRandomName"),
              disabled: LI,
              onClick: () => {
                (() => {
                  if (kI(null), null === mI || iI.isLoggedIn()) return AI((0, tI.h)()), void(HI.current = "rolled");
                  WI((0, TI.m)(iI), (II => {
                    var JI, pI;
                    if ("refused" === II.outcome || "failed" === II.outcome) return AI(iI.getPlayerName()), HI.current = null !== (JI = null === (pI = NI.current) || void 0 === pI ? void 0 : pI.outcome) && void 0 !== JI ? JI : "Px", void kI({
                      kind: "error",
                      message: oI(II)
                    });
                    HI.current = "rolled", NI.current = {
                      name: II.name,
                      outcome: "rolled"
                    }, AI(II.name)
                  }))
                })()
              },
              children: (0, cI.jsx)(yI.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === xI || void 0 === xI ? void 0 : xI.kind) && (0, cI.jsx)("div", {
            className: "OnboardingNameNote",
            children: JI("homePage:onboardingNameSuffixed", {
              taken: xI.taken,
              name: xI.name
            })
          }), null !== OI && (0, cI.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: OI
          })]
        }),
        submit: () => {
          if (!LI && null !== FI) {
            if (null === mI) {
              if (fI(FI)) return;
              return VI.current = document.activeElement === gI.current, nI.current = !0, XI(!0), void kI(null)
            }
            sI(FI)
          }
        },
        busy: LI,
        ready: null !== FI,
        hadFocus: PI
      }
    }

    function YI(II) {
      return II < 500
    }

    function RI(II) {
      return II < 320
    }

    function QI() {
      const II = {
          finished: !1,
          signIn: !1
        },
        JI = {
          press: null
        };
      return wI.NotificationProvider.showCustomPopup({
        body: iI => (0, cI.jsx)(UI, {
          onFinish: JI => {
            II.finished || ((0, eI.f)(), JI && (0, eI.q)(), II.finished = !0, II.signIn = JI, iI())
          },
          doneRef: JI
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var II;
          null === (II = JI.press) || void 0 === II || II.call(JI)
        },
        onClose: () => {
          II.finished || (0, eI.e)(), II.signIn && (0, MI.g)()
        }
      })
    }

    function UI(II) {
      let {
        onFinish: JI,
        doneRef: iI
      } = II;
      const {
        t: rI
      } = (0, EI.D)(), [wI, MI] = (0, pI.useState)(!1), PI = (0, pI.useRef)(!1), DI = OI((() => {
        JI(PI.current)
      })), LI = II => {
        PI.current = II, MI(II), DI.submit()
      };
      (0, pI.useEffect)((() => {
        !DI.busy && wI && MI(!1)
      }), [DI.busy, wI]);
      const XI = DI.busy ? wI ? "signIn" : "done" : null,
        HI = II => ({
          loading: XI === II,
          disabled: !DI.ready || null !== XI && XI !== II
        }),
        qI = DI.ready && !DI.busy ? () => {
          LI(!1)
        } : null,
        hI = function() {
          const II = "one_screen_signin" === oI.c.onboarding_popup_v1,
            [JI, iI] = (0, pI.useState)(null),
            rI = (0, ZI.b)();
          (0, pI.useEffect)((() => {
            II && (0, fI.f)().then((II => {
              rI.current && iI(II)
            }))
          }), [II, rI]);
          const {
            userContext: mI,
            isUserContextUpdating: EI
          } = (0, KI.b)(), [gI, wI] = (0, pI.useState)(!EI);
          (0, pI.useEffect)((() => {
            EI || wI(!0)
          }), [EI]);
          const MI = gI && mI.isLoggedIn(),
            uI = II && !0 === JI && gI && !MI,
            xI = II && !1 !== JI && !MI && (null === JI || !gI),
            kI = (0, pI.useRef)(!1);
          return (0, pI.useEffect)((() => {
            uI && !kI.current && (kI.current = !0, (0, eI.p)())
          }), [uI]), uI ? "shown" : xI ? "held" : null
        }();
      (0, pI.useEffect)((() => (iI.press = qI, () => {
        iI.press = null
      })));
      const [yI, nI] = (0, pI.useState)(!1), FI = function(II) {
        const [JI, iI] = (0, pI.useState)(!1);
        return (0, pI.useLayoutEffect)((() => {
          if (II) return (0, gI.e)((II => {
            let {
              height: JI
            } = II;
            iI(RI(JI))
          }))
        }), [II]), II && JI
      }(DI.hadFocus), NI = (0, pI.useRef)(null);
      (0, pI.useLayoutEffect)((() => {
        FI && NI.current && (NI.current.scrollTop = 0)
      }), [FI]);
      const AI = (0, kI.n)(((II, JI) => YI(JI))) || FI,
        VI = () => {
          nI(!yI)
        };
      return (0, pI.useEffect)((() => {
        (0, eI.n)()
      }), []), (0, cI.jsxs)("div", {
        className: mI()("Onboarding", {
          OnboardingShort: FI
        }),
        children: [(0, cI.jsx)(xI.b, {
          children: rI("homePage:onboardingTitle")
        }), (0, cI.jsxs)("div", {
          className: "OnboardingBody",
          ref: NI,
          children: [DI.field, null !== hI && (0, cI.jsx)(sI, {
            ...HI("signIn"),
            onPress: () => {
              LI(!0)
            },
            held: "held" === hI
          }), (0, cI.jsx)(jI, {
            moreOptions: yI,
            onToggleMoreOptions: VI,
            moreOptionsBelowPresets: !AI
          })]
        }), (0, cI.jsxs)("div", {
          className: "OnboardingFooter",
          children: [AI && (0, cI.jsx)(CI, {
            open: yI,
            onToggle: VI
          }), (0, cI.jsx)(uI.p, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...HI("done"),
            onClick: () => {
              LI(!1)
            },
            children: rI("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39341: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => EI
    });
    var pI = iI(2679),
      rI = iI(2066);
    const mI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(II, JI) {
        II !== this.userContext && this.sendHeld(), this.userContext = II;
        for (const [pI, rI] of JI) this.pending.set(pI, rI);
        if (null !== this.timer) return;
        const iI = this.lastSentAt + 1100 - Date.now();
        iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const JI = Array.from(this.pending, (II => {
          let [JI, iI] = II;
          return {
            EI: JI,
            gI: iI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iI = this.heldWaiters;
        this.heldWaiters = [];
        const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
          mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
          let [JI, iI] = II;
          return this.sendsInFlight--, JI && iI
        })), this.inFlight.then((II => {
          for (const JI of iI) JI(II)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function EI() {
      return mI.whenSaved()
    }

    function gI(II, JI) {
      for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
      if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
      else
        for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
          EI: iI,
          gI: rI
        })
    }
  },
  38698: (II, JI, iI) => {
    iI.d(JI, {
      b: () => HI,
      f: () => MI,
      j: () => DI,
      m: () => PI
    });
    var pI = iI(765),
      rI = iI(1630),
      mI = iI(1574),
      EI = iI(1488),
      gI = iI(2412);
    const wI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function MI(II) {
      return wI[II]
    }

    function uI(II) {
      return (0, gI.c)(II) ? "outdated" : II instanceof pI.b ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function xI(II, JI, iI) {
      return (0, EI.postJsonWithMetricsCookiesAndJsonResponse)(`${mI.clientSideServerUrls.indexUrl}${JI}`, iI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", JI, II), {
        outcome: "failed",
        failure: uI(II)
      })))
    }

    function kI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function eI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function PI(II) {
      const JI = await xI(II, "/index/name/random", {});
      return kI(JI) ? JI : "err" in JI ? eI(JI.err) : (II.setPlayerName(JI.name), {
        outcome: "changed",
        name: JI.name
      })
    }
    async function DI(II, JI) {
      const iI = await xI(II, "/index/name/update", {
        name: JI
      });
      return kI(iI) ? iI : "err" in iI ? eI(iI.err) : iI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(JI), {
        outcome: "changed",
        name: JI
      })
    }

    function LI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pI = 1 === JI ? 1 : 10 ** (JI - 1),
        mI = String(pI + Math.floor(iI() * (10 ** JI - pI)));
      return `${II.slice(0,rI.j-JI)}${mI}`
    }
    const XI = [1, 2, 3, 4];
    async function HI(II, JI) {
      const iI = await DI(II, JI);
      if ("taken" !== iI.outcome) return iI;
      for (const pI of XI) {
        const iI = LI(JI, pI),
          rI = await DI(II, iI);
        if ("taken" !== rI.outcome) return rI
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);