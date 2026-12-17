export const id = 291;
export const ids = [291];
export const modules = {
  41694: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      isMoreOptionsInFooter: () => FO,
      isOnboardingShort: () => tO,
      showOnboardingPopup: () => oO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1583),
      kO = MO(1804),
      aO = MO(2895),
      QO = MO(1940),
      LO = MO(1602),
      gO = MO(1109),
      zO = MO(6706),
      EO = MO(2048),
      PO = MO(390),
      xO = MO(2042),
      XO = MO(3269),
      pO = MO(1415),
      wO = MO(39115),
      CO = MO(4189),
      ZO = MO(2951),
      KO = MO(1410),
      UO = MO(1844),
      sO = MO(1386);
    const AO = "OnboardingMorePanel";

    function RO(OO) {
      let {
        open: DO,
        onToggle: MO
      } = OO;
      const {
        t: TO
      } = (0, IO.E)();
      return (0, sO.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": DO,
        "aria-controls": DO ? AO : void 0,
        onClick: () => {
          DO || (0, zO.i)("more"), MO()
        },
        children: [TO("homePage:onboardingMoreOptions"), (0, sO.jsx)(UO.b, {
          name: DO ? "caret-up" : "caret-down"
        })]
      })
    }
    const jO = Object.entries(EO.e).filter((OO => {
      let [, DO] = OO;
      return "default" === DO.cosmeticPack
    }));

    function eO(OO) {
      return xO.c.default.colourGroups[OO].colours.map(((OO, DO) => {
        let {
          rbg: MO,
          order: TO
        } = OO;
        return {
          rbg: MO,
          order: TO,
          index: DO
        }
      })).sort(((OO, DO) => OO.order - DO.order))
    }
    const yO = eO("eyes"),
      iO = eO("skin");

    function YO(OO, DO) {
      var MO;
      if (void 0 === DO || "default" !== (null === (MO = (0, XO.e)(OO, DO)) || void 0 === MO ? void 0 : MO.cosmeticPack)) return null;
      const TO = (0, XO.d)(DO);
      return TO && [TO[0], Number(TO[1])]
    }

    function WO(OO, DO, MO) {
      return `${OO}_${DO}_${MO}`
    }

    function fO(OO) {
      let {
        label: DO,
        colours: MO,
        picked: TO,
        onPick: SO
      } = OO;
      const {
        t: uO
      } = (0, IO.E)();
      return (0, sO.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, sO.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: DO
        }), (0, sO.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": DO,
          children: MO.map(((OO, DO) => {
            let {
              rbg: MO,
              index: IO
            } = OO;
            return (0, sO.jsx)("button", {
              type: "button",
              className: HO()("OnboardingSwatch", {
                OnboardingSwatchSelected: IO === TO
              }),
              style: {
                backgroundColor: `rgb(${MO.join(",")})`
              },
              role: "radio",
              "aria-checked": IO === TO,
              "aria-label": uO("homePage:onboardingColour", {
                number: DO + 1
              }),
              onClick: () => {
                SO(IO)
              }
            }, IO)
          }))
        })]
      })
    }

    function NO(OO) {
      let {
        moreOptions: DO,
        onToggleMoreOptions: MO,
        moreOptionsBelowPresets: SO
      } = OO;
      const {
        t: uO
      } = (0, IO.E)(), {
        userContext: kO,
        isUserContextUpdating: aO
      } = (0, KO.d)(), [, QO] = (0, TO.useReducer)((OO => OO + 1), 0), LO = (0, TO.useRef)({}), gO = (0, TO.useRef)(null), EO = (0, TO.useRef)({}), xO = (0, ZO.b)(), XO = {
        ...kO.getPlayerCosmetics(),
        ...gO.current
      }, UO = (0, TO.useRef)(null);
      (0, TO.useEffect)((() => {
        var OO;
        DO && (null === (OO = UO.current) || void 0 === OO || OO.scrollIntoView({
          block: "nearest"
        }))
      }), [DO]);
      const eO = (OO, DO) => {
          (0, wO.c)(OO, Object.entries(DO)), xO.current ? QO() : OO.publishUpdateIfCurrent()
        },
        NO = function(OO) {
          let {
            isDefault: DO = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const MO = {
            ...!aO && kO.isLoggedIn() ? EO.current : gO.current,
            ...OO
          };
          if (!aO) return gO.current = null, EO.current = {}, void eO(kO, MO);
          gO.current = MO, DO || (EO.current = {
            ...EO.current,
            ...OO
          }), QO(), pO.userContextManager.getCurrentUserContext().then((OO => {
            if (gO.current !== MO) return;
            gO.current = null;
            const DO = EO.current;
            EO.current = {};
            const TO = OO.isLoggedIn() ? DO : MO;
            0 !== Object.keys(TO).length ? eO(OO, TO) : xO.current && QO()
          })).catch((OO => {
            console.warn("Couldn't put on the onboarding look held for the account", OO), gO.current === MO && (gO.current = null, EO.current = {}, xO.current && QO())
          }))
        },
        lO = (0, TO.useRef)(!1);
      (0, TO.useEffect)((() => {
        lO.current || (lO.current = !0, !aO && kO.isLoggedIn() || NO((0, PO.kc)(jO)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, TO.useEffect)((() => () => {
        kO.publishUpdateIfCurrent()
      }), [kO]);
      const dO = YO("eyes", XO.eyes),
        qO = YO("skin", XO.skin);
      return (0, sO.jsxs)(sO.Fragment, {
        children: [(0, sO.jsx)("div", {
          className: "OnboardingPresets",
          children: jO.map(((OO, DO) => {
            let [MO, {
              cosmetics: TO
            }] = OO;
            const SO = function(OO, DO) {
              return Object.entries(DO).every((DO => {
                let [MO, TO] = DO;
                return "skin" === MO || ("eyes" === MO ? (null === (SO = YO("eyes", OO.eyes)) || void 0 === SO ? void 0 : SO[0]) === (null === (HO = YO("eyes", TO)) || void 0 === HO ? void 0 : HO[0]) : OO[MO] === TO);
                var SO, HO
              }))
            }(XO, TO);
            return (0, sO.jsx)("button", {
              type: "button",
              className: HO()("OnboardingPreset", {
                OnboardingPresetSelected: SO
              }),
              "aria-label": uO("homePage:onboardingPreset", {
                number: DO + 1
              }),
              "aria-pressed": SO,
              onClick: () => {
                (0, zO.i)(`preset.${MO}`);
                const {
                  eyes: OO,
                  skin: DO
                } = LO.current;
                NO({
                  ...TO,
                  ...void 0 !== OO && {
                    eyes: WO("eyes", YO("eyes", TO.eyes)[0], OO)
                  },
                  ...void 0 !== DO && {
                    skin: WO("skin", "0", DO)
                  }
                })
              },
              children: (0, sO.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${MO}_preview.png)`
                }
              })
            }, MO)
          }))
        }), SO && (0, sO.jsx)(RO, {
          open: DO,
          onToggle: MO
        }), DO && (0, sO.jsxs)("div", {
          ref: UO,
          id: AO,
          className: "OnboardingMore",
          children: [(0, sO.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, sO.jsx)(CO.e, {
              cosmetics: XO
            })
          }), (0, sO.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, sO.jsx)(fO, {
              label: uO("homePage:onboardingEyeColour"),
              colours: yO,
              picked: null === dO || void 0 === dO ? void 0 : dO[1],
              onPick: OO => {
                var DO;
                (0, zO.i)("eyes"), LO.current.eyes = OO, NO({
                  eyes: WO("eyes", null !== (DO = null === dO || void 0 === dO ? void 0 : dO[0]) && void 0 !== DO ? DO : "0", OO)
                })
              }
            }), (0, sO.jsx)(fO, {
              label: uO("homePage:onboardingSkinColour"),
              colours: iO,
              picked: null === qO || void 0 === qO ? void 0 : qO[1],
              onPick: OO => {
                (0, zO.i)("skin"), LO.current.skin = OO, NO({
                  skin: WO("skin", "0", OO)
                })
              }
            })]
          })]
        })]
      })
    }
    var lO = MO(748),
      dO = MO(2881);

    function qO(OO) {
      let {
        disabled: DO,
        loading: MO,
        onPress: TO,
        held: SO
      } = OO;
      const {
        t: uO
      } = (0, IO.E)();
      return (0, sO.jsxs)("div", {
        className: HO()("OnboardingSignIn", {
          OnboardingSignInHeld: SO
        }),
        "aria-hidden": SO || void 0,
        children: [(0, sO.jsx)(UO.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, sO.jsx)("div", {
          className: "OnboardingSignInText",
          children: uO("appPrompts:signInTitleOptional")
        }), (0, sO.jsx)(QO.f, {
          className: "OnboardingSignInButton",
          disabled: DO || SO,
          loading: MO,
          onClick: TO,
          children: uO("appPrompts:signInAction")
        })]
      })
    }
    var hO = MO(1552),
      rO = MO(13),
      cO = MO(38787),
      JO = MO(1951),
      BO = MO(2236);

    function mO(OO) {
      const {
        t: DO
      } = (0, IO.E)(), {
        userContext: MO,
        isUserContextUpdating: SO
      } = (0, KO.d)(), HO = SO ? null : MO.getPlayerName(), uO = (0, TO.useRef)(null), [kO, aO] = (0, TO.useState)((() => null === HO ? (0, hO.e)() : null)), [LO, gO] = (0, TO.useState)(null), [EO, PO] = (0, TO.useState)(!1), [xO, XO] = (0, TO.useState)(!1), pO = (0, TO.useRef)("LL"), wO = (0, ZO.b)(), CO = (0, TO.useRef)(null !== kO), AO = (0, TO.useRef)(!1), RO = (0, TO.useRef)(null), jO = null !== kO && void 0 !== kO ? kO : HO, eO = (0, TO.useRef)(null), yO = OO => {
        uO.current && (uO.current.value = OO), aO(OO)
      }, iO = (0, TO.useRef)(!1);
      (0, TO.useEffect)((() => {
        var OO, DO;
        !xO && iO.current && (iO.current = !1, null === (OO = uO.current) || void 0 === OO || OO.focus(), null === (DO = uO.current) || void 0 === DO || DO.select())
      }), [xO]);
      const YO = (0, TO.useRef)(null);
      (0, TO.useEffect)((() => {
        var OO;
        null !== LO && (null === (OO = YO.current) || void 0 === OO || OO.scrollIntoView({
          block: "nearest"
        }))
      }), [LO]);
      const WO = (OO, DO) => {
        const MO = document.activeElement === uO.current || iO.current;
        XO(!0), gO(null), OO.then((OO => {
          wO.current && (XO(!1), iO.current = MO, DO(OO))
        }))
      };
      (0, TO.useEffect)((() => {
        var OO, DO;
        rO.e.get("isTouchScreen") || (null === (OO = uO.current) || void 0 === OO || OO.focus(), null === (DO = uO.current) || void 0 === DO || DO.select())
      }), []);
      const fO = () => {
          (0, zO.m)(pO.current), OO()
        },
        NO = (OO, DO) => {
          var MO, TO;
          if (RO.current === OO) return pO.current = null !== (MO = null === (TO = eO.current) || void 0 === TO ? void 0 : TO.outcome) && void 0 !== MO ? MO : "LL", void fO();
          RO.current = OO, gO(DO)
        },
        lO = OO => "refused" === OO.outcome ? OO.message : DO((0, cO.g)(OO.failure)),
        dO = OO => !(OO.length >= hO.h) && (gO({
          kind: "error",
          message: DO("homePage:changeNameMinLengthError", {
            length: hO.h
          })
        }), !0),
        qO = OO => {
          var TO, SO, IO;
          OO.toLowerCase() !== (null === (TO = null !== (SO = null === (IO = eO.current) || void 0 === IO ? void 0 : IO.name) && void 0 !== SO ? SO : HO) || void 0 === TO ? void 0 : TO.toLowerCase()) ? dO(OO) || WO((0, cO.c)(MO, OO), (MO => {
            "taken" !== MO.outcome ? "refused" !== MO.outcome && "failed" !== MO.outcome ? MO.name !== OO ? (pO.current = "suffixed", eO.current = {
              name: MO.name,
              outcome: pO.current
            }, yO(MO.name), gO({
              kind: "suffixed",
              taken: OO,
              name: MO.name
            })) : fO() : NO(OO, {
              kind: "error",
              message: lO(MO)
            }) : NO(OO, {
              kind: "error",
              message: DO("homePage:onboardingNameAllTaken")
            })
          })) : fO()
        };
      (0, TO.useEffect)((() => {
        if (!xO || null !== HO || !AO.current) return;
        const OO = setTimeout((() => {
          AO.current = !1, XO(!1), NO(jO, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(OO)
        }
      }), [xO, HO]), (0, TO.useEffect)((() => {
        if (null === HO) return;
        const OO = CO.current && "LL" === pO.current && MO.isLoggedIn();
        CO.current = !1, RO.current = null, "noAccount" === (null === LO || void 0 === LO ? void 0 : LO.kind) && gO(null), OO && yO(HO), AO.current && (AO.current = !1, XO(!1), qO(OO ? HO : jO))
      }), [HO]);
      const mO = "error" === (null === LO || void 0 === LO ? void 0 : LO.kind) ? LO.message : "noAccount" === (null === LO || void 0 === LO ? void 0 : LO.kind) ? DO("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, sO.jsxs)("div", {
          className: "OnboardingNameField",
          ref: YO,
          onFocus: OO => {
            OO.target === uO.current && PO(!0)
          },
          children: [(0, sO.jsx)("div", {
            className: "OnboardingSubtitle",
            children: DO("general:name")
          }), null === jO && (0, sO.jsx)(JO.c, {}), null !== jO && (0, sO.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, sO.jsx)(BO.b, {
              className: "OnboardingNameInput",
              ariaLabel: DO("general:name"),
              maxLength: hO.f,
              defaultValue: jO,
              domRef: uO,
              forcedText: xO ? jO : null,
              onEnter: () => {
                var OO;
                null === (OO = uO.current) || void 0 === OO || OO.blur()
              },
              onValueChange: OO => {
                const MO = (0, hO.m)(OO);
                MO !== OO && uO.current && (uO.current.value = MO), gO(MO !== OO ? {
                  kind: "error",
                  message: DO("homePage:nameCharacters")
                } : null), MO !== jO && (pO.current = "changed"), aO(MO)
              }
            }), (0, sO.jsx)(QO.f, {
              className: "OnboardingRandomName",
              ariaLabel: DO("homePage:onboardingRandomName"),
              disabled: xO,
              onClick: () => {
                (() => {
                  if (gO(null), null === HO || MO.isLoggedIn()) return yO((0, hO.e)()), void(pO.current = "rolled");
                  WO((0, cO.l)(MO), (OO => {
                    var DO, TO;
                    if ("refused" === OO.outcome || "failed" === OO.outcome) return yO(MO.getPlayerName()), pO.current = null !== (DO = null === (TO = eO.current) || void 0 === TO ? void 0 : TO.outcome) && void 0 !== DO ? DO : "LL", void gO({
                      kind: "error",
                      message: lO(OO)
                    });
                    pO.current = "rolled", eO.current = {
                      name: OO.name,
                      outcome: "rolled"
                    }, yO(OO.name)
                  }))
                })()
              },
              children: (0, sO.jsx)(UO.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === LO || void 0 === LO ? void 0 : LO.kind) && (0, sO.jsx)("div", {
            className: "OnboardingNameNote",
            children: DO("homePage:onboardingNameSuffixed", {
              taken: LO.taken,
              name: LO.name
            })
          }), null !== mO && (0, sO.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: mO
          })]
        }),
        submit: () => {
          if (!xO && null !== jO) {
            if (null === HO) {
              if (dO(jO)) return;
              return iO.current = document.activeElement === uO.current, AO.current = !0, XO(!0), void gO(null)
            }
            qO(jO)
          }
        },
        busy: xO,
        ready: null !== jO,
        hadFocus: EO
      }
    }

    function FO(OO) {
      return OO < 500
    }

    function tO(OO) {
      return OO < 320
    }

    function oO() {
      const OO = {
          finished: !1,
          signIn: !1
        },
        DO = {
          press: null
        };
      return kO.NotificationProvider.showCustomPopup({
        body: MO => (0, sO.jsx)(vO, {
          onFinish: DO => {
            OO.finished || ((0, zO.g)(), DO && (0, zO.x)(), OO.finished = !0, OO.signIn = DO, MO())
          },
          doneRef: DO
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var OO;
          null === (OO = DO.press) || void 0 === OO || OO.call(DO)
        },
        onClose: () => {
          OO.finished || (0, zO.e)(), OO.signIn && (0, aO.f)()
        }
      })
    }

    function vO(OO) {
      let {
        onFinish: DO,
        doneRef: MO
      } = OO;
      const {
        t: SO
      } = (0, IO.E)(), [kO, aO] = (0, TO.useState)(!1), EO = (0, TO.useRef)(!1), PO = mO((() => {
        DO(EO.current)
      })), xO = OO => {
        EO.current = OO, aO(OO), PO.submit()
      };
      (0, TO.useEffect)((() => {
        !PO.busy && kO && aO(!1)
      }), [PO.busy, kO]);
      const XO = PO.busy ? kO ? "signIn" : "done" : null,
        pO = OO => ({
          loading: XO === OO,
          disabled: !PO.ready || null !== XO && XO !== OO
        }),
        wO = PO.ready && !PO.busy ? () => {
          xO(!1)
        } : null,
        CO = function() {
          const OO = "one_screen_signin" === lO.b.onboarding_popup_v1,
            [DO, MO] = (0, TO.useState)(null),
            SO = (0, ZO.b)();
          (0, TO.useEffect)((() => {
            OO && (0, dO.g)().then((OO => {
              SO.current && MO(OO)
            }))
          }), [OO, SO]);
          const {
            userContext: HO,
            isUserContextUpdating: IO
          } = (0, KO.d)(), [uO, kO] = (0, TO.useState)(!IO);
          (0, TO.useEffect)((() => {
            IO || kO(!0)
          }), [IO]);
          const aO = uO && HO.isLoggedIn(),
            QO = OO && !0 === DO && uO && !aO,
            LO = OO && !1 !== DO && !aO && (null === DO || !uO),
            gO = (0, TO.useRef)(!1);
          return (0, TO.useEffect)((() => {
            QO && !gO.current && (gO.current = !0, (0, zO.u)())
          }), [QO]), QO ? "shown" : LO ? "held" : null
        }();
      (0, TO.useEffect)((() => (MO.press = wO, () => {
        MO.press = null
      })));
      const [UO, AO] = (0, TO.useState)(!1), jO = function(OO) {
        const [DO, MO] = (0, TO.useState)(!1);
        return (0, TO.useLayoutEffect)((() => {
          if (OO) return (0, uO.d)((OO => {
            let {
              height: DO
            } = OO;
            MO(tO(DO))
          }))
        }), [OO]), OO && DO
      }(PO.hadFocus), eO = (0, TO.useRef)(null);
      (0, TO.useLayoutEffect)((() => {
        jO && eO.current && (eO.current.scrollTop = 0)
      }), [jO]);
      const yO = (0, gO.r)(((OO, DO) => FO(DO))) || jO,
        iO = () => {
          AO(!UO)
        };
      return (0, TO.useEffect)((() => {
        (0, zO.q)()
      }), []), (0, sO.jsxs)("div", {
        className: HO()("Onboarding", {
          OnboardingShort: jO
        }),
        children: [(0, sO.jsx)(LO.b, {
          children: SO("homePage:onboardingTitle")
        }), (0, sO.jsxs)("div", {
          className: "OnboardingBody",
          ref: eO,
          children: [PO.field, null !== CO && (0, sO.jsx)(qO, {
            ...pO("signIn"),
            onPress: () => {
              xO(!0)
            },
            held: "held" === CO
          }), (0, sO.jsx)(NO, {
            moreOptions: UO,
            onToggleMoreOptions: iO,
            moreOptionsBelowPresets: !yO
          })]
        }), (0, sO.jsxs)("div", {
          className: "OnboardingFooter",
          children: [yO && (0, sO.jsx)(RO, {
            open: UO,
            onToggle: iO
          }), (0, sO.jsx)(QO.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...pO("done"),
            onClick: () => {
              xO(!1)
            },
            children: SO("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39115: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => IO
    });
    var TO = MO(2601),
      SO = MO(1989);
    const HO = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(OO, DO) {
        OO !== this.userContext && this.sendHeld(), this.userContext = OO;
        for (const [TO, SO] of DO) this.pending.set(TO, SO);
        if (null !== this.timer) return;
        const MO = this.lastSentAt + 1100 - Date.now();
        MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(OO) {
        const DO = Array.from(this.pending, (OO => {
          let [DO, MO] = OO;
          return {
            lD: DO,
            dD: MO
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const MO = this.heldWaiters;
        this.heldWaiters = [];
        const TO = SO.d.updateCosmetics(OO, DO).then((() => !0), (OO => (console.error("Failed to update cosmetics", OO), !1))),
          HO = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HO, TO]).then((OO => {
          let [DO, MO] = OO;
          return this.sendsInFlight--, DO && MO
        })), this.inFlight.then((OO => {
          for (const DO of MO) DO(OO)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((OO => {
          this.heldWaiters.push(OO)
        }))
      }
    };

    function IO() {
      return HO.whenSaved()
    }

    function uO(OO, DO) {
      for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
      if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
      else
        for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
          lD: MO,
          dD: SO
        })
    }
  },
  38787: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => pO,
      g: () => aO,
      k: () => PO,
      l: () => EO
    });
    var TO = MO(662),
      SO = MO(1552),
      HO = MO(1501),
      IO = MO(1415),
      uO = MO(2332);
    const kO = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function aO(OO) {
      return kO[OO]
    }

    function QO(OO) {
      return (0, uO.d)(OO) ? "outdated" : OO instanceof TO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
    }

    function LO(OO, DO, MO) {
      return (0, IO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}${DO}`, MO, {
        retries: 3
      }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", DO, OO), {
        outcome: "failed",
        failure: QO(OO)
      })))
    }

    function gO(OO) {
      return "outcome" in OO && "failed" === OO.outcome
    }

    function zO(OO) {
      return console.error("Error when trying to get with new name from DB", OO), {
        outcome: "refused",
        message: OO
      }
    }
    async function EO(OO) {
      const DO = await LO(OO, "/index/name/random", {});
      return gO(DO) ? DO : "err" in DO ? zO(DO.err) : (OO.setPlayerName(DO.name), {
        outcome: "changed",
        name: DO.name
      })
    }
    async function PO(OO, DO) {
      const MO = await LO(OO, "/index/name/update", {
        name: DO
      });
      return gO(MO) ? MO : "err" in MO ? zO(MO.err) : MO.nameExists ? {
        outcome: "taken"
      } : (OO.setPlayerName(DO), {
        outcome: "changed",
        name: DO
      })
    }

    function xO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const TO = 1 === DO ? 1 : 10 ** (DO - 1),
        HO = String(TO + Math.floor(MO() * (10 ** DO - TO)));
      return `${OO.slice(0,SO.f-DO)}${HO}`
    }
    const XO = [1, 2, 3, 4];
    async function pO(OO, DO) {
      const MO = await PO(OO, DO);
      if ("taken" !== MO.outcome) return MO;
      for (const TO of XO) {
        const MO = xO(DO, TO),
          SO = await PO(OO, MO);
        if ("taken" !== SO.outcome) return SO
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);