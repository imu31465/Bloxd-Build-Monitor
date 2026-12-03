export const id = 240;
export const ids = [240];
export const modules = {
  39428: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      isMoreOptionsInFooter: () => GI,
      showOnboardingPopup: () => uI
    });
    var WI = sI(73),
      QI = sI(1468),
      TI = sI(1703),
      eI = sI(2707),
      gI = sI(1829),
      MI = sI(944),
      OI = sI(5718),
      lI = sI(1976),
      AI = sI(421),
      cI = sI(1969),
      zI = sI(3506),
      JI = sI(1368),
      qI = sI.n(JI),
      XI = sI(1394),
      wI = sI(36710),
      EI = sI(3742),
      kI = sI(2763),
      bI = sI(1388),
      xI = sI(1747),
      SI = sI(1575);
    const HI = "OnboardingMorePanel";

    function pI(II) {
      let {
        open: RI,
        onToggle: sI
      } = II;
      const {
        t: WI
      } = (0, QI.H)();
      return (0, SI.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": RI,
        "aria-controls": RI ? HI : void 0,
        onClick: () => {
          RI || (0, OI.j)("more"), sI()
        },
        children: [WI("homePage:onboardingMoreOptions"), (0, SI.jsx)(xI.b, {
          name: RI ? "caret-up" : "caret-down"
        })]
      })
    }
    const vI = Object.entries(lI.d).filter((II => {
      let [, RI] = II;
      return "default" === RI.cosmeticPack
    }));

    function KI(II) {
      return cI.e.default.colourGroups[II].colours.map(((II, RI) => {
        let {
          rbg: sI,
          order: WI
        } = II;
        return {
          rbg: sI,
          order: WI,
          index: RI
        }
      })).sort(((II, RI) => II.order - RI.order))
    }
    const rI = KI("eyes"),
      dI = KI("skin");

    function jI(II, RI) {
      var sI;
      if (void 0 === RI || "default" !== (null === (sI = (0, zI.m)(II, RI)) || void 0 === sI ? void 0 : sI.cosmeticPack)) return null;
      const WI = (0, zI.i)(RI);
      return WI && [WI[0], Number(WI[1])]
    }

    function nI(II, RI, sI) {
      return `${II}_${RI}_${sI}`
    }

    function ZI(II) {
      let {
        label: RI,
        colours: sI,
        picked: WI,
        onPick: TI
      } = II;
      const {
        t: eI
      } = (0, QI.H)();
      return (0, SI.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, SI.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: RI
        }), (0, SI.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": RI,
          children: sI.map(((II, RI) => {
            let {
              rbg: sI,
              index: QI
            } = II;
            return (0, SI.jsx)("button", {
              type: "button",
              className: qI()("OnboardingSwatch", {
                OnboardingSwatchSelected: QI === WI
              }),
              style: {
                backgroundColor: `rgb(${sI.join(",")})`
              },
              role: "radio",
              "aria-checked": QI === WI,
              "aria-label": eI("homePage:onboardingColour", {
                number: RI + 1
              }),
              onClick: () => {
                TI(QI)
              }
            }, QI)
          }))
        })]
      })
    }

    function LI(II) {
      let {
        moreOptions: RI,
        onToggleMoreOptions: sI,
        moreOptionsBelowPresets: TI
      } = II;
      const {
        t: eI
      } = (0, QI.H)(), {
        userContext: gI,
        isUserContextUpdating: MI
      } = (0, bI.b)(), [, lI] = (0, WI.useReducer)((II => II + 1), 0), cI = (0, WI.useRef)({}), zI = (0, WI.useRef)(null), JI = (0, WI.useRef)({}), xI = (0, kI.b)(), KI = {
        ...gI.getPlayerCosmetics(),
        ...zI.current
      }, LI = (0, WI.useRef)(null);
      (0, WI.useEffect)((() => {
        var II;
        RI && (null === (II = LI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }))
      }), [RI]);
      const CI = (II, RI) => {
          (0, wI.b)(II, Object.entries(RI)), xI.current ? lI() : II.publishUpdateIfCurrent()
        },
        FI = function(II) {
          let {
            isDefault: RI = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const sI = {
            ...!MI && gI.isLoggedIn() ? JI.current : zI.current,
            ...II
          };
          if (!MI) return zI.current = null, JI.current = {}, void CI(gI, sI);
          zI.current = sI, RI || (JI.current = {
            ...JI.current,
            ...II
          }), lI(), XI.userContextManager.getCurrentUserContext().then((II => {
            if (zI.current !== sI) return;
            zI.current = null;
            const RI = JI.current;
            JI.current = {};
            const WI = II.isLoggedIn() ? RI : sI;
            0 !== Object.keys(WI).length ? CI(II, WI) : xI.current && lI()
          })).catch((II => {
            console.warn("Couldn't put on the onboarding look held for the account", II), zI.current === sI && (zI.current = null, JI.current = {}, xI.current && lI())
          }))
        },
        iI = (0, WI.useRef)(!1);
      (0, WI.useEffect)((() => {
        iI.current || (iI.current = !0, !MI && gI.isLoggedIn() || FI((0, AI.tc)(vI)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, WI.useEffect)((() => () => {
        gI.publishUpdateIfCurrent()
      }), [gI]);
      const mI = jI("eyes", KI.eyes),
        VI = jI("skin", KI.skin);
      return (0, SI.jsxs)(SI.Fragment, {
        children: [(0, SI.jsx)("div", {
          className: "OnboardingPresets",
          children: vI.map(((II, RI) => {
            let [sI, {
              cosmetics: WI
            }] = II;
            const QI = function(II, RI) {
              return Object.entries(RI).every((RI => {
                let [sI, WI] = RI;
                return "skin" === sI || ("eyes" === sI ? (null === (QI = jI("eyes", II.eyes)) || void 0 === QI ? void 0 : QI[0]) === (null === (TI = jI("eyes", WI)) || void 0 === TI ? void 0 : TI[0]) : II[sI] === WI);
                var QI, TI
              }))
            }(KI, WI);
            return (0, SI.jsx)("button", {
              type: "button",
              className: qI()("OnboardingPreset", {
                OnboardingPresetSelected: QI
              }),
              "aria-label": eI("homePage:onboardingPreset", {
                number: RI + 1
              }),
              "aria-pressed": QI,
              onClick: () => {
                (0, OI.j)(`preset.${sI}`);
                const {
                  eyes: II,
                  skin: RI
                } = cI.current;
                FI({
                  ...WI,
                  ...void 0 !== II && {
                    eyes: nI("eyes", jI("eyes", WI.eyes)[0], II)
                  },
                  ...void 0 !== RI && {
                    skin: nI("skin", "0", RI)
                  }
                })
              },
              children: (0, SI.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${sI}_preview.png)`
                }
              })
            }, sI)
          }))
        }), TI && (0, SI.jsx)(pI, {
          open: RI,
          onToggle: sI
        }), RI && (0, SI.jsxs)("div", {
          ref: LI,
          id: HI,
          className: "OnboardingMore",
          children: [(0, SI.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, SI.jsx)(EI.d, {
              cosmetics: KI
            })
          }), (0, SI.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, SI.jsx)(ZI, {
              label: eI("homePage:onboardingEyeColour"),
              colours: rI,
              picked: null === mI || void 0 === mI ? void 0 : mI[1],
              onPick: II => {
                var RI;
                (0, OI.j)("eyes"), cI.current.eyes = II, FI({
                  eyes: nI("eyes", null !== (RI = null === mI || void 0 === mI ? void 0 : mI[0]) && void 0 !== RI ? RI : "0", II)
                })
              }
            }), (0, SI.jsx)(ZI, {
              label: eI("homePage:onboardingSkinColour"),
              colours: dI,
              picked: null === VI || void 0 === VI ? void 0 : VI[1],
              onPick: II => {
                (0, OI.j)("skin"), cI.current.skin = II, FI({
                  skin: nI("skin", "0", II)
                })
              }
            })]
          })]
        })]
      })
    }
    var CI = sI(329),
      FI = sI(117),
      iI = sI(2699);

    function mI(II) {
      let {
        disabled: RI,
        loading: sI,
        onPress: WI,
        withIcon: TI
      } = II;
      const {
        t: eI
      } = (0, QI.H)();
      return (0, SI.jsxs)(gI.g, {
        className: "OnboardingSignInButton",
        disabled: RI,
        loading: sI,
        onClick: WI,
        children: [TI && (0, SI.jsx)(xI.b, {
          name: "user"
        }), eI("appPrompts:signInAction")]
      })
    }

    function VI(II) {
      const {
        t: RI
      } = (0, QI.H)();
      return (0, SI.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, SI.jsx)(xI.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, SI.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, SI.jsx)("span", {
            children: RI("appPrompts:signInTitle")
          }), (0, SI.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: RI("appPrompts:optional")
          })]
        }), (0, SI.jsx)(mI, {
          ...II,
          withIcon: !1
        })]
      })
    }
    var DI = sI(1541),
      BI = sI(30),
      tI = sI(36463),
      fI = sI(1845),
      YI = sI(2129);

    function UI(II) {
      const {
        t: RI
      } = (0, QI.H)(), {
        userContext: sI,
        isUserContextUpdating: TI
      } = (0, bI.b)(), eI = TI ? null : sI.getPlayerName(), MI = (0, WI.useRef)(null), [lI, AI] = (0, WI.useState)((() => null === eI ? (0, DI.f)() : null)), [cI, zI] = (0, WI.useState)(null), [JI, qI] = (0, WI.useState)(!1), XI = (0, WI.useRef)("gA"), wI = (0, kI.b)(), EI = (0, WI.useRef)(null !== lI), HI = (0, WI.useRef)(!1), pI = (0, WI.useRef)(null), vI = null !== lI && void 0 !== lI ? lI : eI, KI = (0, WI.useRef)(null), rI = II => {
        MI.current && (MI.current.value = II), AI(II)
      }, dI = (0, WI.useRef)(!1);
      (0, WI.useEffect)((() => {
        var II, RI;
        !JI && dI.current && (dI.current = !1, null === (II = MI.current) || void 0 === II || II.focus(), null === (RI = MI.current) || void 0 === RI || RI.select())
      }), [JI]);
      const jI = (0, WI.useRef)(null);
      (0, WI.useEffect)((() => {
        var II;
        null !== cI && (null === (II = jI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        }))
      }), [cI]);
      const nI = (II, RI) => {
        const sI = document.activeElement === MI.current || dI.current;
        qI(!0), zI(null), II.then((II => {
          wI.current && (qI(!1), dI.current = sI, RI(II))
        }))
      };
      (0, WI.useEffect)((() => {
        var II, RI;
        BI.b.get("isTouchScreen") || (null === (II = MI.current) || void 0 === II || II.focus(), null === (RI = MI.current) || void 0 === RI || RI.select())
      }), []);
      const ZI = () => {
          (0, OI.n)(XI.current), II()
        },
        LI = (II, RI) => {
          var sI, WI;
          if (pI.current === II) return XI.current = null !== (sI = null === (WI = KI.current) || void 0 === WI ? void 0 : WI.outcome) && void 0 !== sI ? sI : "gA", void ZI();
          pI.current = II, zI(RI)
        },
        CI = II => "refused" === II.outcome ? II.message : RI((0, tI.i)(II.failure)),
        FI = II => !(II.length >= DI.i) && (zI({
          kind: "error",
          message: RI("homePage:changeNameMinLengthError", {
            length: DI.i
          })
        }), !0),
        iI = II => {
          var WI, QI, TI;
          II.toLowerCase() !== (null === (WI = null !== (QI = null === (TI = KI.current) || void 0 === TI ? void 0 : TI.name) && void 0 !== QI ? QI : eI) || void 0 === WI ? void 0 : WI.toLowerCase()) ? FI(II) || nI((0, tI.e)(sI, II), (sI => {
            "taken" !== sI.outcome ? "refused" !== sI.outcome && "failed" !== sI.outcome ? sI.name !== II ? (XI.current = "suffixed", KI.current = {
              name: sI.name,
              outcome: XI.current
            }, rI(sI.name), zI({
              kind: "suffixed",
              taken: II,
              name: sI.name
            })) : ZI() : LI(II, {
              kind: "error",
              message: CI(sI)
            }) : LI(II, {
              kind: "error",
              message: RI("homePage:onboardingNameAllTaken")
            })
          })) : ZI()
        };
      (0, WI.useEffect)((() => {
        if (!JI || null !== eI || !HI.current) return;
        const II = setTimeout((() => {
          HI.current = !1, qI(!1), LI(vI, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(II)
        }
      }), [JI, eI]), (0, WI.useEffect)((() => {
        if (null === eI) return;
        const II = EI.current && "gA" === XI.current && sI.isLoggedIn();
        EI.current = !1, pI.current = null, "noAccount" === (null === cI || void 0 === cI ? void 0 : cI.kind) && zI(null), II && rI(eI), HI.current && (HI.current = !1, qI(!1), iI(II ? eI : vI))
      }), [eI]);
      const mI = "error" === (null === cI || void 0 === cI ? void 0 : cI.kind) ? cI.message : "noAccount" === (null === cI || void 0 === cI ? void 0 : cI.kind) ? RI("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, SI.jsxs)("div", {
          className: "OnboardingNameField",
          ref: jI,
          children: [(0, SI.jsx)("div", {
            className: "OnboardingSubtitle",
            children: RI("general:name")
          }), null === vI && (0, SI.jsx)(fI.b, {}), null !== vI && (0, SI.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, SI.jsx)(YI.d, {
              className: "OnboardingNameInput",
              ariaLabel: RI("general:name"),
              maxLength: DI.h,
              defaultValue: vI,
              domRef: MI,
              forcedText: JI ? vI : null,
              onEnter: () => {
                var II;
                null === (II = MI.current) || void 0 === II || II.blur()
              },
              onValueChange: II => {
                const sI = (0, DI.n)(II);
                sI !== II && MI.current && (MI.current.value = sI), zI(sI !== II ? {
                  kind: "error",
                  message: RI("homePage:nameCharacters")
                } : null), sI !== vI && (XI.current = "changed"), AI(sI)
              }
            }), (0, SI.jsx)(gI.g, {
              className: "OnboardingRandomName",
              ariaLabel: RI("homePage:onboardingRandomName"),
              disabled: JI,
              onClick: () => {
                (() => {
                  if (zI(null), null === eI || sI.isLoggedIn()) return rI((0, DI.f)()), void(XI.current = "rolled");
                  nI((0, tI.n)(sI), (II => {
                    var RI, WI;
                    if ("refused" === II.outcome || "failed" === II.outcome) return rI(sI.getPlayerName()), XI.current = null !== (RI = null === (WI = KI.current) || void 0 === WI ? void 0 : WI.outcome) && void 0 !== RI ? RI : "gA", void zI({
                      kind: "error",
                      message: CI(II)
                    });
                    XI.current = "rolled", KI.current = {
                      name: II.name,
                      outcome: "rolled"
                    }, rI(II.name)
                  }))
                })()
              },
              children: (0, SI.jsx)(xI.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === cI || void 0 === cI ? void 0 : cI.kind) && (0, SI.jsx)("div", {
            className: "OnboardingNameNote",
            children: RI("homePage:onboardingNameSuffixed", {
              taken: cI.taken,
              name: cI.name
            })
          }), null !== mI && (0, SI.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: mI
          })]
        }),
        submit: () => {
          if (!JI && null !== vI) {
            if (null === eI) {
              if (FI(vI)) return;
              return dI.current = document.activeElement === MI.current, HI.current = !0, qI(!0), void zI(null)
            }
            iI(vI)
          }
        },
        busy: JI,
        ready: null !== vI
      }
    }

    function GI(II) {
      return II < 500
    }

    function uI() {
      const II = {
          finished: !1,
          signIn: !1
        },
        RI = {
          press: null
        };
      return TI.NotificationProvider.showCustomPopup({
        body: sI => (0, SI.jsx)(NI, {
          onFinish: RI => {
            II.finished || ((0, OI.i)(), RI && (0, OI.v)(), II.finished = !0, II.signIn = RI, sI())
          },
          doneRef: RI
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var II;
          null === (II = RI.press) || void 0 === II || II.call(RI)
        },
        onClose: () => {
          II.finished || (0, OI.f)(), II.signIn && (0, eI.d)()
        }
      })
    }

    function NI(II) {
      let {
        onFinish: RI,
        doneRef: sI
      } = II;
      const {
        t: TI
      } = (0, QI.H)(), [eI, lI] = (0, WI.useState)(!1), AI = (0, WI.useRef)(!1), cI = UI((() => {
        RI(AI.current)
      })), zI = II => {
        AI.current = II, lI(II), cI.submit()
      };
      (0, WI.useEffect)((() => {
        !cI.busy && eI && lI(!1)
      }), [cI.busy, eI]);
      const JI = cI.busy ? eI ? "signIn" : "done" : null,
        qI = II => ({
          loading: JI === II,
          disabled: !cI.ready || null !== JI && JI !== II
        }),
        XI = cI.ready && !cI.busy ? () => {
          zI(!1)
        } : null,
        wI = function() {
          const II = "one_screen_signin" === CI.b.onboarding_popup_v1 && (0, FI.isMobileApp)(),
            [RI, sI] = (0, WI.useState)(!1),
            QI = (0, kI.b)();
          (0, WI.useEffect)((() => {
            II && (0, iI.f)().then((II => {
              QI.current && sI(II)
            }))
          }), [II, QI]);
          const {
            userContext: TI,
            isUserContextUpdating: eI
          } = (0, bI.b)(), [gI, MI] = (0, WI.useState)(!eI);
          (0, WI.useEffect)((() => {
            eI || MI(!0)
          }), [eI]);
          const lI = II && RI && gI && !TI.isLoggedIn(),
            AI = (0, WI.useRef)(!1);
          return (0, WI.useEffect)((() => {
            lI && !AI.current && (AI.current = !0, (0, OI.t)())
          }), [lI]), lI
        }(),
        EI = () => {
          zI(!0)
        };
      (0, WI.useEffect)((() => (sI.press = XI, () => {
        sI.press = null
      })));
      const [xI, HI] = (0, WI.useState)(!1), vI = (0, MI.m)(((II, RI) => GI(RI))), KI = () => {
        HI(!xI)
      };
      return (0, WI.useEffect)((() => {
        (0, OI.r)()
      }), []), (0, SI.jsxs)("div", {
        className: "Onboarding",
        children: [(0, SI.jsx)("div", {
          className: "OnboardingTitle",
          children: TI("homePage:onboardingTitle")
        }), (0, SI.jsxs)("div", {
          className: "OnboardingBody",
          children: [cI.field, (0, SI.jsx)(LI, {
            moreOptions: xI,
            onToggleMoreOptions: KI,
            moreOptionsBelowPresets: !vI
          })]
        }), wI && !vI && (0, SI.jsx)(VI, {
          ...qI("signIn"),
          onPress: EI
        }), (0, SI.jsxs)("div", {
          className: "OnboardingFooter",
          children: [vI && (0, SI.jsx)(pI, {
            open: xI,
            onToggle: KI
          }), wI && vI && (0, SI.jsx)(mI, {
            ...qI("signIn"),
            onPress: EI,
            withIcon: !0
          }), (0, SI.jsx)(gI.s, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...qI("done"),
            onClick: () => {
              zI(!1)
            },
            children: TI("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36710: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(2452),
      QI = sI(1895);
    const TI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(II, RI) {
        II !== this.userContext && this.sendHeld(), this.userContext = II;
        for (const [WI, QI] of RI) this.pending.set(WI, QI);
        if (null !== this.timer) return;
        const sI = this.lastSentAt + 1100 - Date.now();
        sI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), sI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const RI = Array.from(this.pending, (II => {
          let [RI, sI] = II;
          return {
            vI: RI,
            KI: sI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), QI.c.updateCosmetics(II, RI).catch((II => {
          console.error("Failed to update cosmetics", II)
        }))
      }
    };

    function eI(II, RI) {
      for (const [sI, WI] of RI) II.setPlayerCosmetics(sI, WI);
      if (null === WI.gameBridge.latest("connectedGame").websocketUrl) TI.save(II, RI);
      else
        for (const [sI, QI] of RI) WI.gameBridge.send("updateMyCosmetic", {
          vI: sI,
          KI: QI
        })
    }
  },
  36463: (II, RI, sI) => {
    sI.d(RI, {
      e: () => EI,
      i: () => OI,
      m: () => qI,
      n: () => JI
    });
    var WI = sI(197),
      QI = sI(1541),
      TI = sI(1475),
      eI = sI(1394),
      gI = sI(2192);
    const MI = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function OI(II) {
      return MI[II]
    }

    function lI(II) {
      return (0, gI.b)(II) ? "outdated" : II instanceof WI.c ? 429 === II.httpCode ? "busy" : "server" : "offline"
    }

    function AI(II, RI, sI) {
      return (0, eI.postJsonWithMetricsCookiesAndJsonResponse)(`${TI.clientSideServerUrls.indexUrl}${RI}`, sI, {
        retries: 3
      }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", RI, II), {
        outcome: "failed",
        failure: lI(II)
      })))
    }

    function cI(II) {
      return "outcome" in II && "failed" === II.outcome
    }

    function zI(II) {
      return console.error("Error when trying to get with new name from DB", II), {
        outcome: "refused",
        message: II
      }
    }
    async function JI(II) {
      const RI = await AI(II, "/index/name/random", {});
      return cI(RI) ? RI : "err" in RI ? zI(RI.err) : (II.setPlayerName(RI.name), {
        outcome: "changed",
        name: RI.name
      })
    }
    async function qI(II, RI) {
      const sI = await AI(II, "/index/name/update", {
        name: RI
      });
      return cI(sI) ? sI : "err" in sI ? zI(sI.err) : sI.nameExists ? {
        outcome: "taken"
      } : (II.setPlayerName(RI), {
        outcome: "changed",
        name: RI
      })
    }

    function XI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const WI = 1 === RI ? 1 : 10 ** (RI - 1),
        TI = String(WI + Math.floor(sI() * (10 ** RI - WI)));
      return `${II.slice(0,QI.h-RI)}${TI}`
    }
    const wI = [1, 2, 3, 4];
    async function EI(II, RI) {
      const sI = await qI(II, RI);
      if ("taken" !== sI.outcome) return sI;
      for (const WI of wI) {
        const sI = XI(RI, WI),
          QI = await qI(II, sI);
        if ("taken" !== QI.outcome) return QI
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);