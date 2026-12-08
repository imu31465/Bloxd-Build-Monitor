export const id = 243;
export const ids = [243];
export const modules = {
  39979: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      isMoreOptionsInFooter: () => MP,
      isOnboardingShort: () => UP,
      showOnboardingPopup: () => tP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1442),
      GP = RP(1523),
      lP = RP(1658),
      wP = RP(2691),
      IP = RP(1784),
      gP = RP(1219),
      jP = RP(5875),
      vP = RP(1918),
      yP = RP(457),
      zP = RP(1909),
      pP = RP(2951),
      xP = RP(1364),
      LP = RP(37227),
      HP = RP(3816),
      ZP = RP(2753),
      nP = RP(1357),
      DP = RP(1706),
      TP = RP(1536);
    const hP = "OnboardingMorePanel";

    function aP(PP) {
      let {
        open: JP,
        onToggle: RP
      } = PP;
      const {
        t: AP
      } = (0, SP.A)();
      return (0, TP.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": JP,
        "aria-controls": JP ? hP : void 0,
        onClick: () => {
          JP || (0, jP.i)("more"), RP()
        },
        children: [AP("homePage:onboardingMoreOptions"), (0, TP.jsx)(DP.b, {
          name: JP ? "caret-up" : "caret-down"
        })]
      })
    }
    const YP = Object.entries(vP.c).filter((PP => {
      let [, JP] = PP;
      return "default" === JP.cosmeticPack
    }));

    function iP(PP) {
      return zP.e.default.colourGroups[PP].colours.map(((PP, JP) => {
        let {
          rbg: RP,
          order: AP
        } = PP;
        return {
          rbg: RP,
          order: AP,
          index: JP
        }
      })).sort(((PP, JP) => PP.order - JP.order))
    }
    const WP = iP("eyes"),
      mP = iP("skin");

    function OP(PP, JP) {
      var RP;
      if (void 0 === JP || "default" !== (null === (RP = (0, pP.j)(PP, JP)) || void 0 === RP ? void 0 : RP.cosmeticPack)) return null;
      const AP = (0, pP.g)(JP);
      return AP && [AP[0], Number(AP[1])]
    }

    function rP(PP, JP, RP) {
      return `${PP}_${JP}_${RP}`
    }

    function XP(PP) {
      let {
        label: JP,
        colours: RP,
        picked: AP,
        onPick: fP
      } = PP;
      const {
        t: GP
      } = (0, SP.A)();
      return (0, TP.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, TP.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: JP
        }), (0, TP.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": JP,
          children: RP.map(((PP, JP) => {
            let {
              rbg: RP,
              index: SP
            } = PP;
            return (0, TP.jsx)("button", {
              type: "button",
              className: sP()("OnboardingSwatch", {
                OnboardingSwatchSelected: SP === AP
              }),
              style: {
                backgroundColor: `rgb(${RP.join(",")})`
              },
              role: "radio",
              "aria-checked": SP === AP,
              "aria-label": GP("homePage:onboardingColour", {
                number: JP + 1
              }),
              onClick: () => {
                fP(SP)
              }
            }, SP)
          }))
        })]
      })
    }

    function oP(PP) {
      let {
        moreOptions: JP,
        onToggleMoreOptions: RP,
        moreOptionsBelowPresets: fP
      } = PP;
      const {
        t: GP
      } = (0, SP.A)(), {
        userContext: lP,
        isUserContextUpdating: wP
      } = (0, nP.e)(), [, IP] = (0, AP.useReducer)((PP => PP + 1), 0), gP = (0, AP.useRef)({}), vP = (0, AP.useRef)(null), zP = (0, AP.useRef)({}), pP = (0, ZP.d)(), DP = {
        ...lP.getPlayerCosmetics(),
        ...vP.current
      }, iP = (0, AP.useRef)(null);
      (0, AP.useEffect)((() => {
        var PP;
        JP && (null === (PP = iP.current) || void 0 === PP || PP.scrollIntoView({
          block: "nearest"
        }))
      }), [JP]);
      const oP = (PP, JP) => {
          (0, LP.b)(PP, Object.entries(JP)), pP.current ? IP() : PP.publishUpdateIfCurrent()
        },
        NP = function(PP) {
          let {
            isDefault: JP = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const RP = {
            ...!wP && lP.isLoggedIn() ? zP.current : vP.current,
            ...PP
          };
          if (!wP) return vP.current = null, zP.current = {}, void oP(lP, RP);
          vP.current = RP, JP || (zP.current = {
            ...zP.current,
            ...PP
          }), IP(), xP.userContextManager.getCurrentUserContext().then((PP => {
            if (vP.current !== RP) return;
            vP.current = null;
            const JP = zP.current;
            zP.current = {};
            const AP = PP.isLoggedIn() ? JP : RP;
            0 !== Object.keys(AP).length ? oP(PP, AP) : pP.current && IP()
          })).catch((PP => {
            console.warn("Couldn't put on the onboarding look held for the account", PP), vP.current === RP && (vP.current = null, zP.current = {}, pP.current && IP())
          }))
        },
        cP = (0, AP.useRef)(!1);
      (0, AP.useEffect)((() => {
        cP.current || (cP.current = !0, !wP && lP.isLoggedIn() || NP((0, yP.xc)(YP)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, AP.useEffect)((() => () => {
        lP.publishUpdateIfCurrent()
      }), [lP]);
      const FP = OP("eyes", DP.eyes),
        kP = OP("skin", DP.skin);
      return (0, TP.jsxs)(TP.Fragment, {
        children: [(0, TP.jsx)("div", {
          className: "OnboardingPresets",
          children: YP.map(((PP, JP) => {
            let [RP, {
              cosmetics: AP
            }] = PP;
            const fP = function(PP, JP) {
              return Object.entries(JP).every((JP => {
                let [RP, AP] = JP;
                return "skin" === RP || ("eyes" === RP ? (null === (fP = OP("eyes", PP.eyes)) || void 0 === fP ? void 0 : fP[0]) === (null === (sP = OP("eyes", AP)) || void 0 === sP ? void 0 : sP[0]) : PP[RP] === AP);
                var fP, sP
              }))
            }(DP, AP);
            return (0, TP.jsx)("button", {
              type: "button",
              className: sP()("OnboardingPreset", {
                OnboardingPresetSelected: fP
              }),
              "aria-label": GP("homePage:onboardingPreset", {
                number: JP + 1
              }),
              "aria-pressed": fP,
              onClick: () => {
                (0, jP.i)(`preset.${RP}`);
                const {
                  eyes: PP,
                  skin: JP
                } = gP.current;
                NP({
                  ...AP,
                  ...void 0 !== PP && {
                    eyes: rP("eyes", OP("eyes", AP.eyes)[0], PP)
                  },
                  ...void 0 !== JP && {
                    skin: rP("skin", "0", JP)
                  }
                })
              },
              children: (0, TP.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${RP}_preview.png)`
                }
              })
            }, RP)
          }))
        }), fP && (0, TP.jsx)(aP, {
          open: JP,
          onToggle: RP
        }), JP && (0, TP.jsxs)("div", {
          ref: iP,
          id: hP,
          className: "OnboardingMore",
          children: [(0, TP.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, TP.jsx)(HP.b, {
              cosmetics: DP
            })
          }), (0, TP.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, TP.jsx)(XP, {
              label: GP("homePage:onboardingEyeColour"),
              colours: WP,
              picked: null === FP || void 0 === FP ? void 0 : FP[1],
              onPick: PP => {
                var JP;
                (0, jP.i)("eyes"), gP.current.eyes = PP, NP({
                  eyes: rP("eyes", null !== (JP = null === FP || void 0 === FP ? void 0 : FP[0]) && void 0 !== JP ? JP : "0", PP)
                })
              }
            }), (0, TP.jsx)(XP, {
              label: GP("homePage:onboardingSkinColour"),
              colours: mP,
              picked: null === kP || void 0 === kP ? void 0 : kP[1],
              onPick: PP => {
                (0, jP.i)("skin"), gP.current.skin = PP, NP({
                  skin: rP("skin", "0", PP)
                })
              }
            })]
          })]
        })]
      })
    }
    var NP = RP(948),
      cP = RP(115),
      FP = RP(2685);

    function kP(PP) {
      let {
        disabled: JP,
        loading: RP,
        onPress: AP,
        withIcon: fP
      } = PP;
      const {
        t: sP
      } = (0, SP.A)();
      return (0, TP.jsxs)(IP.c, {
        className: "OnboardingSignInButton",
        disabled: JP,
        loading: RP,
        onClick: AP,
        children: [fP && (0, TP.jsx)(DP.b, {
          name: "user"
        }), sP("appPrompts:signInAction")]
      })
    }

    function qP(PP) {
      const {
        t: JP
      } = (0, SP.A)();
      return (0, TP.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, TP.jsx)(DP.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, TP.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, TP.jsx)("span", {
            children: JP("appPrompts:signInTitle")
          }), (0, TP.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: JP("appPrompts:optional")
          })]
        }), (0, TP.jsx)(kP, {
          ...PP,
          withIcon: !1
        })]
      })
    }
    var eP = RP(1509),
      dP = RP(16),
      KP = RP(36954),
      BP = RP(1797),
      QP = RP(2078);

    function CP(PP) {
      const {
        t: JP
      } = (0, SP.A)(), {
        userContext: RP,
        isUserContextUpdating: fP
      } = (0, nP.e)(), sP = fP ? null : RP.getPlayerName(), GP = (0, AP.useRef)(null), [lP, wP] = (0, AP.useState)((() => null === sP ? (0, eP.g)() : null)), [gP, vP] = (0, AP.useState)(null), [yP, zP] = (0, AP.useState)(!1), [pP, xP] = (0, AP.useState)(!1), LP = (0, AP.useRef)("jg"), HP = (0, ZP.d)(), hP = (0, AP.useRef)(null !== lP), aP = (0, AP.useRef)(!1), YP = (0, AP.useRef)(null), iP = null !== lP && void 0 !== lP ? lP : sP, WP = (0, AP.useRef)(null), mP = PP => {
        GP.current && (GP.current.value = PP), wP(PP)
      }, OP = (0, AP.useRef)(!1);
      (0, AP.useEffect)((() => {
        var PP, JP;
        !pP && OP.current && (OP.current = !1, null === (PP = GP.current) || void 0 === PP || PP.focus(), null === (JP = GP.current) || void 0 === JP || JP.select())
      }), [pP]);
      const rP = (0, AP.useRef)(null);
      (0, AP.useEffect)((() => {
        var PP;
        null !== gP && (null === (PP = rP.current) || void 0 === PP || PP.scrollIntoView({
          block: "nearest"
        }))
      }), [gP]);
      const XP = (PP, JP) => {
        const RP = document.activeElement === GP.current || OP.current;
        xP(!0), vP(null), PP.then((PP => {
          HP.current && (xP(!1), OP.current = RP, JP(PP))
        }))
      };
      (0, AP.useEffect)((() => {
        var PP, JP;
        dP.e.get("isTouchScreen") || (null === (PP = GP.current) || void 0 === PP || PP.focus(), null === (JP = GP.current) || void 0 === JP || JP.select())
      }), []);
      const oP = () => {
          (0, jP.j)(LP.current), PP()
        },
        NP = (PP, JP) => {
          var RP, AP;
          if (YP.current === PP) return LP.current = null !== (RP = null === (AP = WP.current) || void 0 === AP ? void 0 : AP.outcome) && void 0 !== RP ? RP : "jg", void oP();
          YP.current = PP, vP(JP)
        },
        cP = PP => "refused" === PP.outcome ? PP.message : JP((0, KP.g)(PP.failure)),
        FP = PP => !(PP.length >= eP.m) && (vP({
          kind: "error",
          message: JP("homePage:changeNameMinLengthError", {
            length: eP.m
          })
        }), !0),
        kP = PP => {
          var AP, fP, SP;
          PP.toLowerCase() !== (null === (AP = null !== (fP = null === (SP = WP.current) || void 0 === SP ? void 0 : SP.name) && void 0 !== fP ? fP : sP) || void 0 === AP ? void 0 : AP.toLowerCase()) ? FP(PP) || XP((0, KP.d)(RP, PP), (RP => {
            "taken" !== RP.outcome ? "refused" !== RP.outcome && "failed" !== RP.outcome ? RP.name !== PP ? (LP.current = "suffixed", WP.current = {
              name: RP.name,
              outcome: LP.current
            }, mP(RP.name), vP({
              kind: "suffixed",
              taken: PP,
              name: RP.name
            })) : oP() : NP(PP, {
              kind: "error",
              message: cP(RP)
            }) : NP(PP, {
              kind: "error",
              message: JP("homePage:onboardingNameAllTaken")
            })
          })) : oP()
        };
      (0, AP.useEffect)((() => {
        if (!pP || null !== sP || !aP.current) return;
        const PP = setTimeout((() => {
          aP.current = !1, xP(!1), NP(iP, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(PP)
        }
      }), [pP, sP]), (0, AP.useEffect)((() => {
        if (null === sP) return;
        const PP = hP.current && "jg" === LP.current && RP.isLoggedIn();
        hP.current = !1, YP.current = null, "noAccount" === (null === gP || void 0 === gP ? void 0 : gP.kind) && vP(null), PP && mP(sP), aP.current && (aP.current = !1, xP(!1), kP(PP ? sP : iP))
      }), [sP]);
      const qP = "error" === (null === gP || void 0 === gP ? void 0 : gP.kind) ? gP.message : "noAccount" === (null === gP || void 0 === gP ? void 0 : gP.kind) ? JP("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, TP.jsxs)("div", {
          className: "OnboardingNameField",
          ref: rP,
          onFocus: PP => {
            PP.target === GP.current && zP(!0)
          },
          children: [(0, TP.jsx)("div", {
            className: "OnboardingSubtitle",
            children: JP("general:name")
          }), null === iP && (0, TP.jsx)(BP.b, {}), null !== iP && (0, TP.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, TP.jsx)(QP.b, {
              className: "OnboardingNameInput",
              ariaLabel: JP("general:name"),
              maxLength: eP.j,
              defaultValue: iP,
              domRef: GP,
              forcedText: pP ? iP : null,
              onEnter: () => {
                var PP;
                null === (PP = GP.current) || void 0 === PP || PP.blur()
              },
              onValueChange: PP => {
                const RP = (0, eP.s)(PP);
                RP !== PP && GP.current && (GP.current.value = RP), vP(RP !== PP ? {
                  kind: "error",
                  message: JP("homePage:nameCharacters")
                } : null), RP !== iP && (LP.current = "changed"), wP(RP)
              }
            }), (0, TP.jsx)(IP.c, {
              className: "OnboardingRandomName",
              ariaLabel: JP("homePage:onboardingRandomName"),
              disabled: pP,
              onClick: () => {
                (() => {
                  if (vP(null), null === sP || RP.isLoggedIn()) return mP((0, eP.g)()), void(LP.current = "rolled");
                  XP((0, KP.m)(RP), (PP => {
                    var JP, AP;
                    if ("refused" === PP.outcome || "failed" === PP.outcome) return mP(RP.getPlayerName()), LP.current = null !== (JP = null === (AP = WP.current) || void 0 === AP ? void 0 : AP.outcome) && void 0 !== JP ? JP : "jg", void vP({
                      kind: "error",
                      message: cP(PP)
                    });
                    LP.current = "rolled", WP.current = {
                      name: PP.name,
                      outcome: "rolled"
                    }, mP(PP.name)
                  }))
                })()
              },
              children: (0, TP.jsx)(DP.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === gP || void 0 === gP ? void 0 : gP.kind) && (0, TP.jsx)("div", {
            className: "OnboardingNameNote",
            children: JP("homePage:onboardingNameSuffixed", {
              taken: gP.taken,
              name: gP.name
            })
          }), null !== qP && (0, TP.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: qP
          })]
        }),
        submit: () => {
          if (!pP && null !== iP) {
            if (null === sP) {
              if (FP(iP)) return;
              return OP.current = document.activeElement === GP.current, aP.current = !0, xP(!0), void vP(null)
            }
            kP(iP)
          }
        },
        busy: pP,
        ready: null !== iP,
        hadFocus: yP
      }
    }

    function MP(PP) {
      return PP < 500
    }

    function UP(PP) {
      return PP < 320
    }

    function tP() {
      const PP = {
          finished: !1,
          signIn: !1
        },
        JP = {
          press: null
        };
      return lP.NotificationProvider.showCustomPopup({
        body: RP => (0, TP.jsx)(bP, {
          onFinish: JP => {
            PP.finished || ((0, jP.g)(), JP && (0, jP.t)(), PP.finished = !0, PP.signIn = JP, RP())
          },
          doneRef: JP
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var PP;
          null === (PP = JP.press) || void 0 === PP || PP.call(JP)
        },
        onClose: () => {
          PP.finished || (0, jP.e)(), PP.signIn && (0, wP.d)()
        }
      })
    }

    function bP(PP) {
      let {
        onFinish: JP,
        doneRef: RP
      } = PP;
      const {
        t: fP
      } = (0, SP.A)(), [lP, wP] = (0, AP.useState)(!1), vP = (0, AP.useRef)(!1), yP = CP((() => {
        JP(vP.current)
      })), zP = PP => {
        vP.current = PP, wP(PP), yP.submit()
      };
      (0, AP.useEffect)((() => {
        !yP.busy && lP && wP(!1)
      }), [yP.busy, lP]);
      const pP = yP.busy ? lP ? "signIn" : "done" : null,
        xP = PP => ({
          loading: pP === PP,
          disabled: !yP.ready || null !== pP && pP !== PP
        }),
        LP = yP.ready && !yP.busy ? () => {
          zP(!1)
        } : null,
        HP = function() {
          const PP = "one_screen_signin" === NP.e.onboarding_popup_v1 && (0, cP.isMobileApp)(),
            [JP, RP] = (0, AP.useState)(!1),
            fP = (0, ZP.d)();
          (0, AP.useEffect)((() => {
            PP && (0, FP.d)().then((PP => {
              fP.current && RP(PP)
            }))
          }), [PP, fP]);
          const {
            userContext: sP,
            isUserContextUpdating: SP
          } = (0, nP.e)(), [GP, lP] = (0, AP.useState)(!SP);
          (0, AP.useEffect)((() => {
            SP || lP(!0)
          }), [SP]);
          const wP = PP && JP && GP && !sP.isLoggedIn(),
            IP = (0, AP.useRef)(!1);
          return (0, AP.useEffect)((() => {
            wP && !IP.current && (IP.current = !0, (0, jP.p)())
          }), [wP]), wP
        }(),
        DP = () => {
          zP(!0)
        };
      (0, AP.useEffect)((() => (RP.press = LP, () => {
        RP.press = null
      })));
      const [hP, YP] = (0, AP.useState)(!1), iP = function(PP) {
        const [JP, RP] = (0, AP.useState)(!1);
        return (0, AP.useLayoutEffect)((() => {
          if (PP) return (0, GP.d)((PP => {
            let {
              height: JP
            } = PP;
            RP(UP(JP))
          }))
        }), [PP]), PP && JP
      }(yP.hadFocus), WP = (0, AP.useRef)(null);
      (0, AP.useLayoutEffect)((() => {
        iP && WP.current && (WP.current.scrollTop = 0)
      }), [iP]);
      const mP = (0, gP.n)(((PP, JP) => MP(JP))) || iP,
        OP = () => {
          YP(!hP)
        };
      return (0, AP.useEffect)((() => {
        (0, jP.n)()
      }), []), (0, TP.jsxs)("div", {
        className: sP()("Onboarding", {
          OnboardingShort: iP
        }),
        children: [(0, TP.jsx)("div", {
          className: "OnboardingTitle",
          children: fP("homePage:onboardingTitle")
        }), (0, TP.jsxs)("div", {
          className: "OnboardingBody",
          ref: WP,
          children: [yP.field, (0, TP.jsx)(oP, {
            moreOptions: hP,
            onToggleMoreOptions: OP,
            moreOptionsBelowPresets: !mP
          })]
        }), HP && !mP && (0, TP.jsx)(qP, {
          ...xP("signIn"),
          onPress: DP
        }), (0, TP.jsxs)("div", {
          className: "OnboardingFooter",
          children: [mP && (0, TP.jsx)(aP, {
            open: hP,
            onToggle: OP
          }), HP && mP && (0, TP.jsx)(kP, {
            ...xP("signIn"),
            onPress: DP,
            withIcon: !0
          }), (0, TP.jsx)(IP.j, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...xP("done"),
            onClick: () => {
              zP(!1)
            },
            children: fP("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(2404),
      fP = RP(1843);
    const sP = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(PP, JP) {
        PP !== this.userContext && this.sendHeld(), this.userContext = PP;
        for (const [AP, fP] of JP) this.pending.set(AP, fP);
        if (null !== this.timer) return;
        const RP = this.lastSentAt + 1100 - Date.now();
        RP <= 0 ? this.send(PP) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), RP), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(PP) {
        const JP = Array.from(this.pending, (PP => {
          let [JP, RP] = PP;
          return {
            YA: JP,
            iA: RP
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), fP.e.updateCosmetics(PP, JP).catch((PP => {
          console.error("Failed to update cosmetics", PP)
        }))
      }
    };

    function SP(PP, JP) {
      for (const [RP, AP] of JP) PP.setPlayerCosmetics(RP, AP);
      if (null === AP.gameBridge.latest("connectedGame").websocketUrl) sP.save(PP, JP);
      else
        for (const [RP, fP] of JP) AP.gameBridge.send("updateMyCosmetic", {
          YA: RP,
          iA: fP
        })
    }
  },
  36954: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => LP,
      g: () => wP,
      k: () => zP,
      m: () => yP
    });
    var AP = RP(756),
      fP = RP(1509),
      sP = RP(1453),
      SP = RP(1364),
      GP = RP(2152);
    const lP = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function wP(PP) {
      return lP[PP]
    }

    function IP(PP) {
      return (0, GP.e)(PP) ? "outdated" : PP instanceof AP.d ? 429 === PP.httpCode ? "busy" : "server" : "offline"
    }

    function gP(PP, JP, RP) {
      return (0, SP.postJsonWithMetricsCookiesAndJsonResponse)(`${sP.clientSideServerUrls.indexUrl}${JP}`, RP, {
        retries: 3
      }, PP.getMetricsCookies()).catch((PP => (console.error("Bad response from the server when trying to change name:", JP, PP), {
        outcome: "failed",
        failure: IP(PP)
      })))
    }

    function jP(PP) {
      return "outcome" in PP && "failed" === PP.outcome
    }

    function vP(PP) {
      return console.error("Error when trying to get with new name from DB", PP), {
        outcome: "refused",
        message: PP
      }
    }
    async function yP(PP) {
      const JP = await gP(PP, "/index/name/random", {});
      return jP(JP) ? JP : "err" in JP ? vP(JP.err) : (PP.setPlayerName(JP.name), {
        outcome: "changed",
        name: JP.name
      })
    }
    async function zP(PP, JP) {
      const RP = await gP(PP, "/index/name/update", {
        name: JP
      });
      return jP(RP) ? RP : "err" in RP ? vP(RP.err) : RP.nameExists ? {
        outcome: "taken"
      } : (PP.setPlayerName(JP), {
        outcome: "changed",
        name: JP
      })
    }

    function pP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const AP = 1 === JP ? 1 : 10 ** (JP - 1),
        sP = String(AP + Math.floor(RP() * (10 ** JP - AP)));
      return `${PP.slice(0,fP.j-JP)}${sP}`
    }
    const xP = [1, 2, 3, 4];
    async function LP(PP, JP) {
      const RP = await zP(PP, JP);
      if ("taken" !== RP.outcome) return RP;
      for (const AP of xP) {
        const RP = pP(JP, AP),
          fP = await zP(PP, RP);
        if ("taken" !== fP.outcome) return fP
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);