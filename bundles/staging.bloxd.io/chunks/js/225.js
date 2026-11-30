export const id = 225;
export const ids = [225];
export const modules = {
  38450: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      isMoreOptionsInFooter: () => mC,
      showOnboardingPopup: () => fC
    });
    var oC = lC(81),
      aC = lC(1312),
      PC = lC(1607),
      AC = lC(2439),
      KC = lC(1700),
      LC = lC(845),
      vC = lC(5311),
      bC = lC(1811),
      cC = lC(382),
      hC = lC(1803),
      kC = lC(3271),
      QC = lC(1214),
      rC = lC.n(QC),
      yC = lC(1237),
      iC = lC(38452),
      XC = lC(3468),
      RC = lC(5021),
      EC = lC(1228),
      xC = lC(1581),
      nC = lC(1431);
    const wC = "OnboardingMorePanel";

    function uC(CC) {
      let {
        open: DC,
        onToggle: lC
      } = CC;
      const {
        t: oC
      } = (0, aC.E)();
      return (0, nC.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": DC,
        "aria-controls": DC ? wC : void 0,
        onClick: () => {
          DC || (0, vC.m)("more"), lC()
        },
        children: [oC("homePage:onboardingMoreOptions"), (0, nC.jsx)(xC.b, {
          name: DC ? "caret-up" : "caret-down"
        })]
      })
    }
    const jC = Object.entries(bC.d).filter((CC => {
      let [, DC] = CC;
      return "default" === DC.cosmeticPack
    }));

    function SC(CC) {
      return hC.e.default.colourGroups[CC].colours.map(((CC, DC) => {
        let {
          rbg: lC,
          order: oC
        } = CC;
        return {
          rbg: lC,
          order: oC,
          index: DC
        }
      })).sort(((CC, DC) => CC.order - DC.order))
    }
    const BC = SC("eyes"),
      sC = SC("skin");

    function ZC(CC, DC) {
      var lC;
      if (void 0 === DC || "default" !== (null === (lC = (0, kC.k)(CC, DC)) || void 0 === lC ? void 0 : lC.cosmeticPack)) return null;
      const oC = (0, kC.i)(DC);
      return oC && [oC[0], Number(oC[1])]
    }

    function UC(CC, DC, lC) {
      return `${CC}_${DC}_${lC}`
    }

    function TC(CC) {
      let {
        label: DC,
        colours: lC,
        picked: oC,
        onPick: PC
      } = CC;
      const {
        t: AC
      } = (0, aC.E)();
      return (0, nC.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, nC.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: DC
        }), (0, nC.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": DC,
          children: lC.map(((CC, DC) => {
            let {
              rbg: lC,
              index: aC
            } = CC;
            return (0, nC.jsx)("button", {
              type: "button",
              className: rC()("OnboardingSwatch", {
                OnboardingSwatchSelected: aC === oC
              }),
              style: {
                backgroundColor: `rgb(${lC.join(",")})`
              },
              role: "radio",
              "aria-checked": aC === oC,
              "aria-label": AC("homePage:onboardingColour", {
                number: DC + 1
              }),
              onClick: () => {
                PC(aC)
              }
            }, aC)
          }))
        })]
      })
    }

    function dC(CC) {
      let {
        moreOptions: DC,
        onToggleMoreOptions: lC,
        moreOptionsBelowPresets: PC
      } = CC;
      const {
        t: AC
      } = (0, aC.E)(), {
        userContext: KC,
        isUserContextUpdating: LC
      } = (0, EC.b)(), [, bC] = (0, oC.useReducer)((CC => CC + 1), 0), hC = (0, oC.useRef)({}), kC = (0, oC.useRef)(null), QC = (0, oC.useRef)({}), xC = (0, RC.c)(), SC = {
        ...KC.getPlayerCosmetics(),
        ...kC.current
      }, dC = (0, oC.useRef)(null);
      (0, oC.useEffect)((() => {
        var CC;
        DC && (null === (CC = dC.current) || void 0 === CC || CC.scrollIntoView({
          block: "nearest"
        }))
      }), [DC]);
      const MC = (CC, DC) => {
          (0, iC.e)(CC, Object.entries(DC)), xC.current ? bC() : CC.publishUpdateIfCurrent()
        },
        IC = function(CC) {
          let {
            isDefault: DC = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const lC = {
            ...!LC && KC.isLoggedIn() ? QC.current : kC.current,
            ...CC
          };
          if (!LC) return kC.current = null, QC.current = {}, void MC(KC, lC);
          kC.current = lC, DC || (QC.current = {
            ...QC.current,
            ...CC
          }), bC(), yC.userContextManager.getCurrentUserContext().then((CC => {
            if (kC.current !== lC) return;
            kC.current = null;
            const DC = QC.current;
            QC.current = {};
            const oC = CC.isLoggedIn() ? DC : lC;
            0 !== Object.keys(oC).length ? MC(CC, oC) : xC.current && bC()
          })).catch((CC => {
            console.warn("Couldn't put on the onboarding look held for the account", CC), kC.current === lC && (kC.current = null, QC.current = {}, xC.current && bC())
          }))
        },
        eC = (0, oC.useRef)(!1);
      (0, oC.useEffect)((() => {
        eC.current || (eC.current = !0, !LC && KC.isLoggedIn() || IC((0, cC.kc)(jC)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, oC.useEffect)((() => () => {
        KC.publishUpdateIfCurrent()
      }), [KC]);
      const qC = ZC("eyes", SC.eyes),
        tC = ZC("skin", SC.skin);
      return (0, nC.jsxs)(nC.Fragment, {
        children: [(0, nC.jsx)("div", {
          className: "OnboardingPresets",
          children: jC.map(((CC, DC) => {
            let [lC, {
              cosmetics: oC
            }] = CC;
            const aC = function(CC, DC) {
              return Object.entries(DC).every((DC => {
                let [lC, oC] = DC;
                return "skin" === lC || ("eyes" === lC ? (null === (aC = ZC("eyes", CC.eyes)) || void 0 === aC ? void 0 : aC[0]) === (null === (PC = ZC("eyes", oC)) || void 0 === PC ? void 0 : PC[0]) : CC[lC] === oC);
                var aC, PC
              }))
            }(SC, oC);
            return (0, nC.jsx)("button", {
              type: "button",
              className: rC()("OnboardingPreset", {
                OnboardingPresetSelected: aC
              }),
              "aria-label": AC("homePage:onboardingPreset", {
                number: DC + 1
              }),
              "aria-pressed": aC,
              onClick: () => {
                (0, vC.m)(`preset.${lC}`);
                const {
                  eyes: CC,
                  skin: DC
                } = hC.current;
                IC({
                  ...oC,
                  ...void 0 !== CC && {
                    eyes: UC("eyes", ZC("eyes", oC.eyes)[0], CC)
                  },
                  ...void 0 !== DC && {
                    skin: UC("skin", "0", DC)
                  }
                })
              },
              children: (0, nC.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${lC}_preview.png)`
                }
              })
            }, lC)
          }))
        }), PC && (0, nC.jsx)(uC, {
          open: DC,
          onToggle: lC
        }), DC && (0, nC.jsxs)("div", {
          ref: dC,
          id: wC,
          className: "OnboardingMore",
          children: [(0, nC.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, nC.jsx)(XC.c, {
              cosmetics: SC
            })
          }), (0, nC.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, nC.jsx)(TC, {
              label: AC("homePage:onboardingEyeColour"),
              colours: BC,
              picked: null === qC || void 0 === qC ? void 0 : qC[1],
              onPick: CC => {
                var DC;
                (0, vC.m)("eyes"), hC.current.eyes = CC, IC({
                  eyes: UC("eyes", null !== (DC = null === qC || void 0 === qC ? void 0 : qC[0]) && void 0 !== DC ? DC : "0", CC)
                })
              }
            }), (0, nC.jsx)(TC, {
              label: AC("homePage:onboardingSkinColour"),
              colours: sC,
              picked: null === tC || void 0 === tC ? void 0 : tC[1],
              onPick: CC => {
                (0, vC.m)("skin"), hC.current.skin = CC, IC({
                  skin: UC("skin", "0", CC)
                })
              }
            })]
          })]
        })]
      })
    }
    var MC = lC(305),
      IC = lC(125),
      eC = lC(2427);

    function qC(CC) {
      let {
        disabled: DC,
        loading: lC,
        onPress: oC,
        withIcon: PC
      } = CC;
      const {
        t: AC
      } = (0, aC.E)();
      return (0, nC.jsxs)(KC.f, {
        className: "OnboardingSignInButton",
        disabled: DC,
        loading: lC,
        onClick: oC,
        children: [PC && (0, nC.jsx)(xC.b, {
          name: "user"
        }), AC("appPrompts:signInAction")]
      })
    }

    function tC(CC) {
      const {
        t: DC
      } = (0, aC.E)();
      return (0, nC.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, nC.jsx)(xC.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, nC.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, nC.jsx)("span", {
            children: DC("appPrompts:signInTitle")
          }), (0, nC.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: DC("appPrompts:optional")
          })]
        }), (0, nC.jsx)(qC, {
          ...CC,
          withIcon: !1
        })]
      })
    }
    var FC = lC(1404),
      JC = lC(22),
      OC = lC(35702),
      VC = lC(1572),
      HC = lC(1929);

    function WC(CC) {
      const {
        t: DC
      } = (0, aC.E)(), {
        userContext: lC,
        isUserContextUpdating: PC
      } = (0, EC.b)(), AC = PC ? null : lC.getPlayerName(), LC = (0, oC.useRef)(null), [bC, cC] = (0, oC.useState)((() => null === AC ? (0, FC.f)() : null)), [hC, kC] = (0, oC.useState)(null), [QC, rC] = (0, oC.useState)(!1), yC = (0, oC.useRef)("pb"), iC = (0, RC.c)(), XC = (0, oC.useRef)(null !== bC), wC = (0, oC.useRef)(!1), uC = (0, oC.useRef)(null), jC = null !== bC && void 0 !== bC ? bC : AC, SC = (0, oC.useRef)(null), BC = CC => {
        LC.current && (LC.current.value = CC), cC(CC)
      }, sC = (0, oC.useRef)(!1);
      (0, oC.useEffect)((() => {
        var CC, DC;
        !QC && sC.current && (sC.current = !1, null === (CC = LC.current) || void 0 === CC || CC.focus(), null === (DC = LC.current) || void 0 === DC || DC.select())
      }), [QC]);
      const ZC = (0, oC.useRef)(null);
      (0, oC.useEffect)((() => {
        var CC;
        null !== hC && (null === (CC = ZC.current) || void 0 === CC || CC.scrollIntoView({
          block: "nearest"
        }))
      }), [hC]);
      const UC = (CC, DC) => {
        const lC = document.activeElement === LC.current || sC.current;
        rC(!0), kC(null), CC.then((CC => {
          iC.current && (rC(!1), sC.current = lC, DC(CC))
        }))
      };
      (0, oC.useEffect)((() => {
        var CC, DC;
        JC.e.get("isTouchScreen") || (null === (CC = LC.current) || void 0 === CC || CC.focus(), null === (DC = LC.current) || void 0 === DC || DC.select())
      }), []);
      const TC = () => {
          (0, vC.q)(yC.current), CC()
        },
        dC = (CC, DC) => {
          var lC, oC;
          if (uC.current === CC) return yC.current = null !== (lC = null === (oC = SC.current) || void 0 === oC ? void 0 : oC.outcome) && void 0 !== lC ? lC : "pb", void TC();
          uC.current = CC, kC(DC)
        },
        MC = CC => "refused" === CC.outcome ? CC.message : DC((0, OC.d)(CC.failure)),
        IC = CC => !(CC.length >= FC.k) && (kC({
          kind: "error",
          message: DC("homePage:changeNameMinLengthError", {
            length: FC.k
          })
        }), !0),
        eC = CC => {
          var oC, aC, PC;
          CC.toLowerCase() !== (null === (oC = null !== (aC = null === (PC = SC.current) || void 0 === PC ? void 0 : PC.name) && void 0 !== aC ? aC : AC) || void 0 === oC ? void 0 : oC.toLowerCase()) ? IC(CC) || UC((0, OC.c)(lC, CC), (lC => {
            "taken" !== lC.outcome ? "refused" !== lC.outcome && "failed" !== lC.outcome ? lC.name !== CC ? (yC.current = "suffixed", SC.current = {
              name: lC.name,
              outcome: yC.current
            }, BC(lC.name), kC({
              kind: "suffixed",
              taken: CC,
              name: lC.name
            })) : TC() : dC(CC, {
              kind: "error",
              message: MC(lC)
            }) : dC(CC, {
              kind: "error",
              message: DC("homePage:onboardingNameAllTaken")
            })
          })) : TC()
        };
      (0, oC.useEffect)((() => {
        if (!QC || null !== AC || !wC.current) return;
        const CC = setTimeout((() => {
          wC.current = !1, rC(!1), dC(jC, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(CC)
        }
      }), [QC, AC]), (0, oC.useEffect)((() => {
        if (null === AC) return;
        const CC = XC.current && "pb" === yC.current && lC.isLoggedIn();
        XC.current = !1, uC.current = null, "noAccount" === (null === hC || void 0 === hC ? void 0 : hC.kind) && kC(null), CC && BC(AC), wC.current && (wC.current = !1, rC(!1), eC(CC ? AC : jC))
      }), [AC]);
      const qC = "error" === (null === hC || void 0 === hC ? void 0 : hC.kind) ? hC.message : "noAccount" === (null === hC || void 0 === hC ? void 0 : hC.kind) ? DC("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, nC.jsxs)("div", {
          className: "OnboardingNameField",
          ref: ZC,
          children: [(0, nC.jsx)("div", {
            className: "OnboardingSubtitle",
            children: DC("general:name")
          }), null === jC && (0, nC.jsx)(VC.e, {}), null !== jC && (0, nC.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, nC.jsx)(HC.c, {
              className: "OnboardingNameInput",
              ariaLabel: DC("general:name"),
              maxLength: FC.j,
              defaultValue: jC,
              domRef: LC,
              forcedText: QC ? jC : null,
              onEnter: () => {
                var CC;
                null === (CC = LC.current) || void 0 === CC || CC.blur()
              },
              onValueChange: CC => {
                const lC = (0, FC.m)(CC);
                lC !== CC && LC.current && (LC.current.value = lC), kC(lC !== CC ? {
                  kind: "error",
                  message: DC("homePage:nameCharacters")
                } : null), lC !== jC && (yC.current = "changed"), cC(lC)
              }
            }), (0, nC.jsx)(KC.f, {
              className: "OnboardingRandomName",
              ariaLabel: DC("homePage:onboardingRandomName"),
              disabled: QC,
              onClick: () => {
                (() => {
                  if (kC(null), null === AC || lC.isLoggedIn()) return BC((0, FC.f)()), void(yC.current = "rolled");
                  UC((0, OC.g)(lC), (CC => {
                    var DC, oC;
                    if ("refused" === CC.outcome || "failed" === CC.outcome) return BC(lC.getPlayerName()), yC.current = null !== (DC = null === (oC = SC.current) || void 0 === oC ? void 0 : oC.outcome) && void 0 !== DC ? DC : "pb", void kC({
                      kind: "error",
                      message: MC(CC)
                    });
                    yC.current = "rolled", SC.current = {
                      name: CC.name,
                      outcome: "rolled"
                    }, BC(CC.name)
                  }))
                })()
              },
              children: (0, nC.jsx)(xC.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === hC || void 0 === hC ? void 0 : hC.kind) && (0, nC.jsx)("div", {
            className: "OnboardingNameNote",
            children: DC("homePage:onboardingNameSuffixed", {
              taken: hC.taken,
              name: hC.name
            })
          }), null !== qC && (0, nC.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: qC
          })]
        }),
        submit: () => {
          if (!QC && null !== jC) {
            if (null === AC) {
              if (IC(jC)) return;
              return sC.current = document.activeElement === LC.current, wC.current = !0, rC(!0), void kC(null)
            }
            eC(jC)
          }
        },
        busy: QC,
        ready: null !== jC
      }
    }

    function mC(CC) {
      return CC < 500
    }

    function fC() {
      const CC = {
          finished: !1,
          signIn: !1
        },
        DC = {
          press: null
        };
      return PC.NotificationProvider.showCustomPopup({
        body: lC => (0, nC.jsx)(GC, {
          onFinish: DC => {
            CC.finished || ((0, vC.j)(), DC && (0, vC.A)(), CC.finished = !0, CC.signIn = DC, lC())
          },
          doneRef: DC
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var CC;
          null === (CC = DC.press) || void 0 === CC || CC.call(DC)
        },
        onClose: () => {
          CC.finished || (0, vC.g)(), CC.signIn && (0, AC.c)()
        }
      })
    }

    function GC(CC) {
      let {
        onFinish: DC,
        doneRef: lC
      } = CC;
      const {
        t: PC
      } = (0, aC.E)(), [AC, bC] = (0, oC.useState)(!1), cC = (0, oC.useRef)(!1), hC = WC((() => {
        DC(cC.current)
      })), kC = CC => {
        cC.current = CC, bC(CC), hC.submit()
      };
      (0, oC.useEffect)((() => {
        !hC.busy && AC && bC(!1)
      }), [hC.busy, AC]);
      const QC = hC.busy ? AC ? "signIn" : "done" : null,
        rC = CC => ({
          loading: QC === CC,
          disabled: !hC.ready || null !== QC && QC !== CC
        }),
        yC = hC.ready && !hC.busy ? () => {
          kC(!1)
        } : null,
        iC = function() {
          const CC = "one_screen_signin" === MC.e.onboarding_popup_v1 && (0, IC.isMobileApp)(),
            [DC, lC] = (0, oC.useState)(!1),
            aC = (0, RC.c)();
          (0, oC.useEffect)((() => {
            CC && (0, eC.g)().then((CC => {
              aC.current && lC(CC)
            }))
          }), [CC, aC]);
          const {
            userContext: PC,
            isUserContextUpdating: AC
          } = (0, EC.b)(), [KC, LC] = (0, oC.useState)(!AC);
          (0, oC.useEffect)((() => {
            AC || LC(!0)
          }), [AC]);
          const bC = CC && DC && KC && !PC.isLoggedIn(),
            cC = (0, oC.useRef)(!1);
          return (0, oC.useEffect)((() => {
            bC && !cC.current && (cC.current = !0, (0, vC.y)())
          }), [bC]), bC
        }(),
        XC = () => {
          kC(!0)
        };
      (0, oC.useEffect)((() => (lC.press = yC, () => {
        lC.press = null
      })));
      const [xC, wC] = (0, oC.useState)(!1), jC = (0, LC.k)(((CC, DC) => mC(DC))), SC = () => {
        wC(!xC)
      };
      return (0, oC.useEffect)((() => {
        (0, vC.u)()
      }), []), (0, nC.jsxs)("div", {
        className: "Onboarding",
        children: [(0, nC.jsx)("div", {
          className: "OnboardingTitle",
          children: PC("homePage:onboardingTitle")
        }), (0, nC.jsxs)("div", {
          className: "OnboardingBody",
          children: [hC.field, (0, nC.jsx)(dC, {
            moreOptions: xC,
            onToggleMoreOptions: SC,
            moreOptionsBelowPresets: !jC
          })]
        }), iC && !jC && (0, nC.jsx)(tC, {
          ...rC("signIn"),
          onPress: XC
        }), (0, nC.jsxs)("div", {
          className: "OnboardingFooter",
          children: [jC && (0, nC.jsx)(uC, {
            open: xC,
            onToggle: SC
          }), iC && jC && (0, nC.jsx)(qC, {
            ...rC("signIn"),
            onPress: XC,
            withIcon: !0
          }), (0, nC.jsx)(KC.k, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...rC("done"),
            onClick: () => {
              kC(!1)
            },
            children: PC("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38452: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(2215),
      aC = lC(1750);
    const PC = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(CC, DC) {
        CC !== this.userContext && this.sendHeld(), this.userContext = CC;
        for (const [oC, aC] of DC) this.pending.set(oC, aC);
        if (null !== this.timer) return;
        const lC = this.lastSentAt + 1100 - Date.now();
        lC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), lC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(CC) {
        const DC = Array.from(this.pending, (CC => {
          let [DC, lC] = CC;
          return {
            BD: DC,
            sD: lC
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), aC.e.updateCosmetics(CC, DC).catch((CC => {
          console.error("Failed to update cosmetics", CC)
        }))
      }
    };

    function AC(CC, DC) {
      for (const [lC, oC] of DC) CC.setPlayerCosmetics(lC, oC);
      if (null === oC.gameBridge.latest("connectedGame").websocketUrl) PC.save(CC, DC);
      else
        for (const [lC, aC] of DC) oC.gameBridge.send("updateMyCosmetic", {
          BD: lC,
          sD: aC
        })
    }
  },
  35702: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => XC,
      d: () => vC,
      e: () => rC,
      g: () => QC
    });
    var oC = lC(191),
      aC = lC(1404),
      PC = lC(1321),
      AC = lC(1237),
      KC = lC(2002);
    const LC = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function vC(CC) {
      return LC[CC]
    }

    function bC(CC) {
      return (0, KC.d)(CC) ? "outdated" : CC instanceof oC.e ? 429 === CC.httpCode ? "busy" : "server" : "offline"
    }

    function cC(CC, DC, lC) {
      return (0, AC.postJsonWithMetricsCookiesAndJsonResponse)(`${PC.clientSideServerUrls.indexUrl}${DC}`, lC, {
        retries: 3
      }, CC.getMetricsCookies()).catch((CC => (console.error("Bad response from the server when trying to change name:", DC, CC), {
        outcome: "failed",
        failure: bC(CC)
      })))
    }

    function hC(CC) {
      return "outcome" in CC && "failed" === CC.outcome
    }

    function kC(CC) {
      return console.error("Error when trying to get with new name from DB", CC), {
        outcome: "refused",
        message: CC
      }
    }
    async function QC(CC) {
      const DC = await cC(CC, "/index/name/random", {});
      return hC(DC) ? DC : "err" in DC ? kC(DC.err) : (CC.setPlayerName(DC.name), {
        outcome: "changed",
        name: DC.name
      })
    }
    async function rC(CC, DC) {
      const lC = await cC(CC, "/index/name/update", {
        name: DC
      });
      return hC(lC) ? lC : "err" in lC ? kC(lC.err) : lC.nameExists ? {
        outcome: "taken"
      } : (CC.setPlayerName(DC), {
        outcome: "changed",
        name: DC
      })
    }

    function yC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const oC = 1 === DC ? 1 : 10 ** (DC - 1),
        PC = String(oC + Math.floor(lC() * (10 ** DC - oC)));
      return `${CC.slice(0,aC.j-DC)}${PC}`
    }
    const iC = [1, 2, 3, 4];
    async function XC(CC, DC) {
      const lC = await rC(CC, DC);
      if ("taken" !== lC.outcome) return lC;
      for (const oC of iC) {
        const lC = yC(DC, oC),
          aC = await rC(CC, lC);
        if ("taken" !== aC.outcome) return aC
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);