export const id = 237;
export const ids = [237];
export const modules = {
  39211: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      isMoreOptionsInFooter: () => dU,
      showOnboardingPopup: () => uU
    });
    var qU = yU(68),
      RU = yU(1440),
      DU = yU(1687),
      VU = yU(2630),
      kU = yU(1799),
      MU = yU(926),
      ZU = yU(5608),
      nU = yU(1913),
      TU = yU(411),
      hU = yU(1909),
      PU = yU(3444),
      pU = yU(1350),
      mU = yU.n(pU),
      CU = yU(1377),
      wU = yU(36534),
      KU = yU(3673),
      FU = yU(2695),
      eU = yU(1369),
      lU = yU(1721),
      sU = yU(1548);
    const rU = "OnboardingMorePanel";

    function aU(UU) {
      let {
        open: oU,
        onToggle: yU
      } = UU;
      const {
        t: qU
      } = (0, RU.J)();
      return (0, sU.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": oU,
        "aria-controls": oU ? rU : void 0,
        onClick: () => {
          oU || (0, ZU.h)("more"), yU()
        },
        children: [qU("homePage:onboardingMoreOptions"), (0, sU.jsx)(lU.c, {
          name: oU ? "caret-up" : "caret-down"
        })]
      })
    }
    const OU = Object.entries(nU.c).filter((UU => {
      let [, oU] = UU;
      return "default" === oU.cosmeticPack
    }));

    function JU(UU) {
      return hU.b.default.colourGroups[UU].colours.map(((UU, oU) => {
        let {
          rbg: yU,
          order: qU
        } = UU;
        return {
          rbg: yU,
          order: qU,
          index: oU
        }
      })).sort(((UU, oU) => UU.order - oU.order))
    }
    const GU = JU("eyes"),
      YU = JU("skin");

    function QU(UU, oU) {
      var yU;
      if (void 0 === oU || "default" !== (null === (yU = (0, PU.o)(UU, oU)) || void 0 === yU ? void 0 : yU.cosmeticPack)) return null;
      const qU = (0, PU.k)(oU);
      return qU && [qU[0], Number(qU[1])]
    }

    function AU(UU, oU, yU) {
      return `${UU}_${oU}_${yU}`
    }

    function HU(UU) {
      let {
        label: oU,
        colours: yU,
        picked: qU,
        onPick: DU
      } = UU;
      const {
        t: VU
      } = (0, RU.J)();
      return (0, sU.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, sU.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: oU
        }), (0, sU.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": oU,
          children: yU.map(((UU, oU) => {
            let {
              rbg: yU,
              index: RU
            } = UU;
            return (0, sU.jsx)("button", {
              type: "button",
              className: mU()("OnboardingSwatch", {
                OnboardingSwatchSelected: RU === qU
              }),
              style: {
                backgroundColor: `rgb(${yU.join(",")})`
              },
              role: "radio",
              "aria-checked": RU === qU,
              "aria-label": VU("homePage:onboardingColour", {
                number: oU + 1
              }),
              onClick: () => {
                DU(RU)
              }
            }, RU)
          }))
        })]
      })
    }

    function bU(UU) {
      let {
        moreOptions: oU,
        onToggleMoreOptions: yU,
        moreOptionsBelowPresets: DU
      } = UU;
      const {
        t: VU
      } = (0, RU.J)(), {
        userContext: kU,
        isUserContextUpdating: MU
      } = (0, eU.c)(), [, nU] = (0, qU.useReducer)((UU => UU + 1), 0), hU = (0, qU.useRef)({}), PU = (0, qU.useRef)(null), pU = (0, qU.useRef)({}), lU = (0, FU.e)(), JU = {
        ...kU.getPlayerCosmetics(),
        ...PU.current
      }, bU = (0, qU.useRef)(null);
      (0, qU.useEffect)((() => {
        var UU;
        oU && (null === (UU = bU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [oU]);
      const xU = (UU, oU) => {
          (0, wU.e)(UU, Object.entries(oU)), lU.current ? nU() : UU.publishUpdateIfCurrent()
        },
        NU = function(UU) {
          let {
            isDefault: oU = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const yU = {
            ...!MU && kU.isLoggedIn() ? pU.current : PU.current,
            ...UU
          };
          if (!MU) return PU.current = null, pU.current = {}, void xU(kU, yU);
          PU.current = yU, oU || (pU.current = {
            ...pU.current,
            ...UU
          }), nU(), CU.userContextManager.getCurrentUserContext().then((UU => {
            if (PU.current !== yU) return;
            PU.current = null;
            const oU = pU.current;
            pU.current = {};
            const qU = UU.isLoggedIn() ? oU : yU;
            0 !== Object.keys(qU).length ? xU(UU, qU) : lU.current && nU()
          })).catch((UU => {
            console.warn("Couldn't put on the onboarding look held for the account", UU), PU.current === yU && (PU.current = null, pU.current = {}, lU.current && nU())
          }))
        },
        zU = (0, qU.useRef)(!1);
      (0, qU.useEffect)((() => {
        zU.current || (zU.current = !0, !MU && kU.isLoggedIn() || NU((0, TU.Mc)(OU)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, qU.useEffect)((() => () => {
        kU.publishUpdateIfCurrent()
      }), [kU]);
      const vU = QU("eyes", JU.eyes),
        tU = QU("skin", JU.skin);
      return (0, sU.jsxs)(sU.Fragment, {
        children: [(0, sU.jsx)("div", {
          className: "OnboardingPresets",
          children: OU.map(((UU, oU) => {
            let [yU, {
              cosmetics: qU
            }] = UU;
            const RU = function(UU, oU) {
              return Object.entries(oU).every((oU => {
                let [yU, qU] = oU;
                return "skin" === yU || ("eyes" === yU ? (null === (RU = QU("eyes", UU.eyes)) || void 0 === RU ? void 0 : RU[0]) === (null === (DU = QU("eyes", qU)) || void 0 === DU ? void 0 : DU[0]) : UU[yU] === qU);
                var RU, DU
              }))
            }(JU, qU);
            return (0, sU.jsx)("button", {
              type: "button",
              className: mU()("OnboardingPreset", {
                OnboardingPresetSelected: RU
              }),
              "aria-label": VU("homePage:onboardingPreset", {
                number: oU + 1
              }),
              "aria-pressed": RU,
              onClick: () => {
                (0, ZU.h)(`preset.${yU}`);
                const {
                  eyes: UU,
                  skin: oU
                } = hU.current;
                NU({
                  ...qU,
                  ...void 0 !== UU && {
                    eyes: AU("eyes", QU("eyes", qU.eyes)[0], UU)
                  },
                  ...void 0 !== oU && {
                    skin: AU("skin", "0", oU)
                  }
                })
              },
              children: (0, sU.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${yU}_preview.png)`
                }
              })
            }, yU)
          }))
        }), DU && (0, sU.jsx)(aU, {
          open: oU,
          onToggle: yU
        }), oU && (0, sU.jsxs)("div", {
          ref: bU,
          id: rU,
          className: "OnboardingMore",
          children: [(0, sU.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, sU.jsx)(KU.b, {
              cosmetics: JU
            })
          }), (0, sU.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, sU.jsx)(HU, {
              label: VU("homePage:onboardingEyeColour"),
              colours: GU,
              picked: null === vU || void 0 === vU ? void 0 : vU[1],
              onPick: UU => {
                var oU;
                (0, ZU.h)("eyes"), hU.current.eyes = UU, NU({
                  eyes: AU("eyes", null !== (oU = null === vU || void 0 === vU ? void 0 : vU[0]) && void 0 !== oU ? oU : "0", UU)
                })
              }
            }), (0, sU.jsx)(HU, {
              label: VU("homePage:onboardingSkinColour"),
              colours: YU,
              picked: null === tU || void 0 === tU ? void 0 : tU[1],
              onPick: UU => {
                (0, ZU.h)("skin"), hU.current.skin = UU, NU({
                  skin: AU("skin", "0", UU)
                })
              }
            })]
          })]
        })]
      })
    }
    var xU = yU(305),
      NU = yU(99),
      zU = yU(2616);

    function vU(UU) {
      let {
        disabled: oU,
        loading: yU,
        onPress: qU,
        withIcon: DU
      } = UU;
      const {
        t: VU
      } = (0, RU.J)();
      return (0, sU.jsxs)(kU.e, {
        className: "OnboardingSignInButton",
        disabled: oU,
        loading: yU,
        onClick: qU,
        children: [DU && (0, sU.jsx)(lU.c, {
          name: "user"
        }), VU("appPrompts:signInAction")]
      })
    }

    function tU(UU) {
      const {
        t: oU
      } = (0, RU.J)();
      return (0, sU.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, sU.jsx)(lU.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, sU.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, sU.jsx)("span", {
            children: oU("appPrompts:signInTitle")
          }), (0, sU.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: oU("appPrompts:optional")
          })]
        }), (0, sU.jsx)(vU, {
          ...UU,
          withIcon: !1
        })]
      })
    }
    var gU = yU(1521),
      LU = yU(21),
      IU = yU(36316),
      BU = yU(1812),
      jU = yU(2028);

    function SU(UU) {
      const {
        t: oU
      } = (0, RU.J)(), {
        userContext: yU,
        isUserContextUpdating: DU
      } = (0, eU.c)(), VU = DU ? null : yU.getPlayerName(), MU = (0, qU.useRef)(null), [nU, TU] = (0, qU.useState)((() => null === VU ? (0, gU.i)() : null)), [hU, PU] = (0, qU.useState)(null), [pU, mU] = (0, qU.useState)(!1), CU = (0, qU.useRef)("TT"), wU = (0, FU.e)(), KU = (0, qU.useRef)(null !== nU), rU = (0, qU.useRef)(!1), aU = (0, qU.useRef)(null), OU = null !== nU && void 0 !== nU ? nU : VU, JU = (0, qU.useRef)(null), GU = UU => {
        MU.current && (MU.current.value = UU), TU(UU)
      }, YU = (0, qU.useRef)(!1);
      (0, qU.useEffect)((() => {
        var UU, oU;
        !pU && YU.current && (YU.current = !1, null === (UU = MU.current) || void 0 === UU || UU.focus(), null === (oU = MU.current) || void 0 === oU || oU.select())
      }), [pU]);
      const QU = (0, qU.useRef)(null);
      (0, qU.useEffect)((() => {
        var UU;
        null !== hU && (null === (UU = QU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }))
      }), [hU]);
      const AU = (UU, oU) => {
        const yU = document.activeElement === MU.current || YU.current;
        mU(!0), PU(null), UU.then((UU => {
          wU.current && (mU(!1), YU.current = yU, oU(UU))
        }))
      };
      (0, qU.useEffect)((() => {
        var UU, oU;
        LU.e.get("isTouchScreen") || (null === (UU = MU.current) || void 0 === UU || UU.focus(), null === (oU = MU.current) || void 0 === oU || oU.select())
      }), []);
      const HU = () => {
          (0, ZU.j)(CU.current), UU()
        },
        bU = (UU, oU) => {
          var yU, qU;
          if (aU.current === UU) return CU.current = null !== (yU = null === (qU = JU.current) || void 0 === qU ? void 0 : qU.outcome) && void 0 !== yU ? yU : "TT", void HU();
          aU.current = UU, PU(oU)
        },
        xU = UU => "refused" === UU.outcome ? UU.message : oU((0, IU.e)(UU.failure)),
        NU = UU => !(UU.length >= gU.l) && (PU({
          kind: "error",
          message: oU("homePage:changeNameMinLengthError", {
            length: gU.l
          })
        }), !0),
        zU = UU => {
          var qU, RU, DU;
          UU.toLowerCase() !== (null === (qU = null !== (RU = null === (DU = JU.current) || void 0 === DU ? void 0 : DU.name) && void 0 !== RU ? RU : VU) || void 0 === qU ? void 0 : qU.toLowerCase()) ? NU(UU) || AU((0, IU.b)(yU, UU), (yU => {
            "taken" !== yU.outcome ? "refused" !== yU.outcome && "failed" !== yU.outcome ? yU.name !== UU ? (CU.current = "suffixed", JU.current = {
              name: yU.name,
              outcome: CU.current
            }, GU(yU.name), PU({
              kind: "suffixed",
              taken: UU,
              name: yU.name
            })) : HU() : bU(UU, {
              kind: "error",
              message: xU(yU)
            }) : bU(UU, {
              kind: "error",
              message: oU("homePage:onboardingNameAllTaken")
            })
          })) : HU()
        };
      (0, qU.useEffect)((() => {
        if (!pU || null !== VU || !rU.current) return;
        const UU = setTimeout((() => {
          rU.current = !1, mU(!1), bU(OU, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(UU)
        }
      }), [pU, VU]), (0, qU.useEffect)((() => {
        if (null === VU) return;
        const UU = KU.current && "TT" === CU.current && yU.isLoggedIn();
        KU.current = !1, aU.current = null, "noAccount" === (null === hU || void 0 === hU ? void 0 : hU.kind) && PU(null), UU && GU(VU), rU.current && (rU.current = !1, mU(!1), zU(UU ? VU : OU))
      }), [VU]);
      const vU = "error" === (null === hU || void 0 === hU ? void 0 : hU.kind) ? hU.message : "noAccount" === (null === hU || void 0 === hU ? void 0 : hU.kind) ? oU("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, sU.jsxs)("div", {
          className: "OnboardingNameField",
          ref: QU,
          children: [(0, sU.jsx)("div", {
            className: "OnboardingSubtitle",
            children: oU("general:name")
          }), null === OU && (0, sU.jsx)(BU.b, {}), null !== OU && (0, sU.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, sU.jsx)(jU.d, {
              className: "OnboardingNameInput",
              ariaLabel: oU("general:name"),
              maxLength: gU.k,
              defaultValue: OU,
              domRef: MU,
              forcedText: pU ? OU : null,
              onEnter: () => {
                var UU;
                null === (UU = MU.current) || void 0 === UU || UU.blur()
              },
              onValueChange: UU => {
                const yU = (0, gU.q)(UU);
                yU !== UU && MU.current && (MU.current.value = yU), PU(yU !== UU ? {
                  kind: "error",
                  message: oU("homePage:nameCharacters")
                } : null), yU !== OU && (CU.current = "changed"), TU(yU)
              }
            }), (0, sU.jsx)(kU.e, {
              className: "OnboardingRandomName",
              ariaLabel: oU("homePage:onboardingRandomName"),
              disabled: pU,
              onClick: () => {
                (() => {
                  if (PU(null), null === VU || yU.isLoggedIn()) return GU((0, gU.i)()), void(CU.current = "rolled");
                  AU((0, IU.k)(yU), (UU => {
                    var oU, qU;
                    if ("refused" === UU.outcome || "failed" === UU.outcome) return GU(yU.getPlayerName()), CU.current = null !== (oU = null === (qU = JU.current) || void 0 === qU ? void 0 : qU.outcome) && void 0 !== oU ? oU : "TT", void PU({
                      kind: "error",
                      message: xU(UU)
                    });
                    CU.current = "rolled", JU.current = {
                      name: UU.name,
                      outcome: "rolled"
                    }, GU(UU.name)
                  }))
                })()
              },
              children: (0, sU.jsx)(lU.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === hU || void 0 === hU ? void 0 : hU.kind) && (0, sU.jsx)("div", {
            className: "OnboardingNameNote",
            children: oU("homePage:onboardingNameSuffixed", {
              taken: hU.taken,
              name: hU.name
            })
          }), null !== vU && (0, sU.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: vU
          })]
        }),
        submit: () => {
          if (!pU && null !== OU) {
            if (null === VU) {
              if (NU(OU)) return;
              return YU.current = document.activeElement === MU.current, rU.current = !0, mU(!0), void PU(null)
            }
            zU(OU)
          }
        },
        busy: pU,
        ready: null !== OU
      }
    }

    function dU(UU) {
      return UU < 500
    }

    function uU() {
      const UU = {
          finished: !1,
          signIn: !1
        },
        oU = {
          press: null
        };
      return DU.NotificationProvider.showCustomPopup({
        body: yU => (0, sU.jsx)(XU, {
          onFinish: oU => {
            UU.finished || ((0, ZU.g)(), oU && (0, ZU.t)(), UU.finished = !0, UU.signIn = oU, yU())
          },
          doneRef: oU
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var UU;
          null === (UU = oU.press) || void 0 === UU || UU.call(oU)
        },
        onClose: () => {
          UU.finished || (0, ZU.f)(), UU.signIn && (0, VU.c)()
        }
      })
    }

    function XU(UU) {
      let {
        onFinish: oU,
        doneRef: yU
      } = UU;
      const {
        t: DU
      } = (0, RU.J)(), [VU, nU] = (0, qU.useState)(!1), TU = (0, qU.useRef)(!1), hU = SU((() => {
        oU(TU.current)
      })), PU = UU => {
        TU.current = UU, nU(UU), hU.submit()
      };
      (0, qU.useEffect)((() => {
        !hU.busy && VU && nU(!1)
      }), [hU.busy, VU]);
      const pU = hU.busy ? VU ? "signIn" : "done" : null,
        mU = UU => ({
          loading: pU === UU,
          disabled: !hU.ready || null !== pU && pU !== UU
        }),
        CU = hU.ready && !hU.busy ? () => {
          PU(!1)
        } : null,
        wU = function() {
          const UU = "one_screen_signin" === xU.b.onboarding_popup_v1 && (0, NU.isMobileApp)(),
            [oU, yU] = (0, qU.useState)(!1),
            RU = (0, FU.e)();
          (0, qU.useEffect)((() => {
            UU && (0, zU.g)().then((UU => {
              RU.current && yU(UU)
            }))
          }), [UU, RU]);
          const {
            userContext: DU,
            isUserContextUpdating: VU
          } = (0, eU.c)(), [kU, MU] = (0, qU.useState)(!VU);
          (0, qU.useEffect)((() => {
            VU || MU(!0)
          }), [VU]);
          const nU = UU && oU && kU && !DU.isLoggedIn(),
            TU = (0, qU.useRef)(!1);
          return (0, qU.useEffect)((() => {
            nU && !TU.current && (TU.current = !0, (0, ZU.r)())
          }), [nU]), nU
        }(),
        KU = () => {
          PU(!0)
        };
      (0, qU.useEffect)((() => (yU.press = CU, () => {
        yU.press = null
      })));
      const [lU, rU] = (0, qU.useState)(!1), OU = (0, MU.k)(((UU, oU) => dU(oU))), JU = () => {
        rU(!lU)
      };
      return (0, qU.useEffect)((() => {
        (0, ZU.n)()
      }), []), (0, sU.jsxs)("div", {
        className: "Onboarding",
        children: [(0, sU.jsx)("div", {
          className: "OnboardingTitle",
          children: DU("homePage:onboardingTitle")
        }), (0, sU.jsxs)("div", {
          className: "OnboardingBody",
          children: [hU.field, (0, sU.jsx)(bU, {
            moreOptions: lU,
            onToggleMoreOptions: JU,
            moreOptionsBelowPresets: !OU
          })]
        }), wU && !OU && (0, sU.jsx)(tU, {
          ...mU("signIn"),
          onPress: KU
        }), (0, sU.jsxs)("div", {
          className: "OnboardingFooter",
          children: [OU && (0, sU.jsx)(aU, {
            open: lU,
            onToggle: JU
          }), wU && OU && (0, sU.jsx)(vU, {
            ...mU("signIn"),
            onPress: KU,
            withIcon: !0
          }), (0, sU.jsx)(kU.l, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...mU("done"),
            onClick: () => {
              PU(!1)
            },
            children: DU("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36534: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU
    });
    var qU = yU(2335),
      RU = yU(1860);
    const DU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(UU, oU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [qU, RU] of oU) this.pending.set(qU, RU);
        if (null !== this.timer) return;
        const yU = this.lastSentAt + 1100 - Date.now();
        yU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), yU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const oU = Array.from(this.pending, (UU => {
          let [oU, yU] = UU;
          return {
            hR: oU,
            PR: yU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), RU.b.updateCosmetics(UU, oU).catch((UU => {
          console.error("Failed to update cosmetics", UU)
        }))
      }
    };

    function VU(UU, oU) {
      for (const [yU, qU] of oU) UU.setPlayerCosmetics(yU, qU);
      if (null === qU.gameBridge.latest("connectedGame").websocketUrl) DU.save(UU, oU);
      else
        for (const [yU, RU] of oU) qU.gameBridge.send("updateMyCosmetic", {
          hR: yU,
          PR: RU
        })
    }
  },
  36316: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => KU,
      e: () => ZU,
      g: () => mU,
      k: () => pU
    });
    var qU = yU(183),
      RU = yU(1521),
      DU = yU(1449),
      VU = yU(1377),
      kU = yU(2098);
    const MU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function ZU(UU) {
      return MU[UU]
    }

    function nU(UU) {
      return (0, kU.e)(UU) ? "outdated" : UU instanceof qU.b ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function TU(UU, oU, yU) {
      return (0, VU.postJsonWithMetricsCookiesAndJsonResponse)(`${DU.clientSideServerUrls.indexUrl}${oU}`, yU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", oU, UU), {
        outcome: "failed",
        failure: nU(UU)
      })))
    }

    function hU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function PU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function pU(UU) {
      const oU = await TU(UU, "/index/name/random", {});
      return hU(oU) ? oU : "err" in oU ? PU(oU.err) : (UU.setPlayerName(oU.name), {
        outcome: "changed",
        name: oU.name
      })
    }
    async function mU(UU, oU) {
      const yU = await TU(UU, "/index/name/update", {
        name: oU
      });
      return hU(yU) ? yU : "err" in yU ? PU(yU.err) : yU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(oU), {
        outcome: "changed",
        name: oU
      })
    }

    function CU(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const qU = 1 === oU ? 1 : 10 ** (oU - 1),
        DU = String(qU + Math.floor(yU() * (10 ** oU - qU)));
      return `${UU.slice(0,RU.k-oU)}${DU}`
    }
    const wU = [1, 2, 3, 4];
    async function KU(UU, oU) {
      const yU = await mU(UU, oU);
      if ("taken" !== yU.outcome) return yU;
      for (const qU of wU) {
        const yU = CU(oU, qU),
          RU = await mU(UU, yU);
        if ("taken" !== RU.outcome) return RU
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);