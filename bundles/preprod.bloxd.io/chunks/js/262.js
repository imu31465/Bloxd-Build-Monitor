export const id = 262;
export const ids = [262];
export const modules = {
  40111: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      isMoreOptionsInFooter: () => CT,
      isOnboardingShort: () => ZT,
      showOnboardingPopup: () => IT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(1524),
      GT = NT(1720),
      oT = NT(2772),
      VT = NT(1828),
      hT = NT(1535),
      mT = NT(1134),
      WT = NT(6229),
      BT = NT(1944),
      FT = NT(433),
      RT = NT(1938),
      ST = NT(3126),
      AT = NT(1345),
      DT = NT(37475),
      MT = NT(4026),
      uT = NT(2820),
      fT = NT(1337),
      kT = NT(1763),
      XT = NT(1513);
    const UT = "OnboardingMorePanel";

    function lT(TT) {
      let {
        open: wT,
        onToggle: NT
      } = TT;
      const {
        t: dT
      } = (0, xT.G)();
      return (0, XT.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": wT,
        "aria-controls": wT ? UT : void 0,
        onClick: () => {
          wT || (0, WT.j)("more"), NT()
        },
        children: [dT("homePage:onboardingMoreOptions"), (0, XT.jsx)(kT.d, {
          name: wT ? "caret-up" : "caret-down"
        })]
      })
    }
    const bT = Object.entries(BT.c).filter((TT => {
      let [, wT] = TT;
      return "default" === wT.cosmeticPack
    }));

    function gT(TT) {
      return RT.b.default.colourGroups[TT].colours.map(((TT, wT) => {
        let {
          rbg: NT,
          order: dT
        } = TT;
        return {
          rbg: NT,
          order: dT,
          index: wT
        }
      })).sort(((TT, wT) => TT.order - wT.order))
    }
    const eT = gT("eyes"),
      LT = gT("skin");

    function ET(TT, wT) {
      var NT;
      if (void 0 === wT || "default" !== (null === (NT = (0, ST.h)(TT, wT)) || void 0 === NT ? void 0 : NT.cosmeticPack)) return null;
      const dT = (0, ST.f)(wT);
      return dT && [dT[0], Number(dT[1])]
    }

    function iT(TT, wT, NT) {
      return `${TT}_${wT}_${NT}`
    }

    function cT(TT) {
      let {
        label: wT,
        colours: NT,
        picked: dT,
        onPick: yT
      } = TT;
      const {
        t: YT
      } = (0, xT.G)();
      return (0, XT.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, XT.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: wT
        }), (0, XT.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": wT,
          children: NT.map(((TT, wT) => {
            let {
              rbg: NT,
              index: xT
            } = TT;
            return (0, XT.jsx)("button", {
              type: "button",
              className: rT()("OnboardingSwatch", {
                OnboardingSwatchSelected: xT === dT
              }),
              style: {
                backgroundColor: `rgb(${NT.join(",")})`
              },
              role: "radio",
              "aria-checked": xT === dT,
              "aria-label": YT("homePage:onboardingColour", {
                number: wT + 1
              }),
              onClick: () => {
                yT(xT)
              }
            }, xT)
          }))
        })]
      })
    }

    function KT(TT) {
      let {
        moreOptions: wT,
        onToggleMoreOptions: NT,
        moreOptionsBelowPresets: yT
      } = TT;
      const {
        t: YT
      } = (0, xT.G)(), {
        userContext: GT,
        isUserContextUpdating: oT
      } = (0, fT.b)(), [, VT] = (0, dT.useReducer)((TT => TT + 1), 0), hT = (0, dT.useRef)({}), mT = (0, dT.useRef)(null), BT = (0, dT.useRef)({}), RT = (0, uT.c)(), ST = {
        ...GT.getPlayerCosmetics(),
        ...mT.current
      }, kT = (0, dT.useRef)(null);
      (0, dT.useEffect)((() => {
        var TT;
        wT && (null === (TT = kT.current) || void 0 === TT || TT.scrollIntoView({
          block: "nearest"
        }))
      }), [wT]);
      const gT = (TT, wT) => {
          (0, DT.b)(TT, Object.entries(wT)), RT.current ? VT() : TT.publishUpdateIfCurrent()
        },
        KT = function(TT) {
          let {
            isDefault: wT = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const NT = {
            ...!oT && GT.isLoggedIn() ? BT.current : mT.current,
            ...TT
          };
          if (!oT) return mT.current = null, BT.current = {}, void gT(GT, NT);
          mT.current = NT, wT || (BT.current = {
            ...BT.current,
            ...TT
          }), VT(), AT.userContextManager.getCurrentUserContext().then((TT => {
            if (mT.current !== NT) return;
            mT.current = null;
            const wT = BT.current;
            BT.current = {};
            const dT = TT.isLoggedIn() ? wT : NT;
            0 !== Object.keys(dT).length ? gT(TT, dT) : RT.current && VT()
          })).catch((TT => {
            console.warn("Couldn't put on the onboarding look held for the account", TT), mT.current === NT && (mT.current = null, BT.current = {}, RT.current && VT())
          }))
        },
        jT = (0, dT.useRef)(!1);
      (0, dT.useEffect)((() => {
        jT.current || (jT.current = !0, !oT && GT.isLoggedIn() || KT((0, FT.lc)(bT)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, dT.useEffect)((() => () => {
        GT.publishUpdateIfCurrent()
      }), [GT]);
      const PT = ET("eyes", ST.eyes),
        qT = ET("skin", ST.skin);
      return (0, XT.jsxs)(XT.Fragment, {
        children: [(0, XT.jsx)("div", {
          className: "OnboardingPresets",
          children: bT.map(((TT, wT) => {
            let [NT, {
              cosmetics: dT
            }] = TT;
            const yT = function(TT, wT) {
              return Object.entries(wT).every((wT => {
                let [NT, dT] = wT;
                return "skin" === NT || ("eyes" === NT ? (null === (yT = ET("eyes", TT.eyes)) || void 0 === yT ? void 0 : yT[0]) === (null === (rT = ET("eyes", dT)) || void 0 === rT ? void 0 : rT[0]) : TT[NT] === dT);
                var yT, rT
              }))
            }(ST, dT);
            return (0, XT.jsx)("button", {
              type: "button",
              className: rT()("OnboardingPreset", {
                OnboardingPresetSelected: yT
              }),
              "aria-label": YT("homePage:onboardingPreset", {
                number: wT + 1
              }),
              "aria-pressed": yT,
              onClick: () => {
                (0, WT.j)(`preset.${NT}`);
                const {
                  eyes: TT,
                  skin: wT
                } = hT.current;
                KT({
                  ...dT,
                  ...void 0 !== TT && {
                    eyes: iT("eyes", ET("eyes", dT.eyes)[0], TT)
                  },
                  ...void 0 !== wT && {
                    skin: iT("skin", "0", wT)
                  }
                })
              },
              children: (0, XT.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${NT}_preview.png)`
                }
              })
            }, NT)
          }))
        }), yT && (0, XT.jsx)(lT, {
          open: wT,
          onToggle: NT
        }), wT && (0, XT.jsxs)("div", {
          ref: kT,
          id: UT,
          className: "OnboardingMore",
          children: [(0, XT.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, XT.jsx)(MT.d, {
              cosmetics: ST
            })
          }), (0, XT.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, XT.jsx)(cT, {
              label: YT("homePage:onboardingEyeColour"),
              colours: eT,
              picked: null === PT || void 0 === PT ? void 0 : PT[1],
              onPick: TT => {
                var wT;
                (0, WT.j)("eyes"), hT.current.eyes = TT, KT({
                  eyes: iT("eyes", null !== (wT = null === PT || void 0 === PT ? void 0 : PT[0]) && void 0 !== wT ? wT : "0", TT)
                })
              }
            }), (0, XT.jsx)(cT, {
              label: YT("homePage:onboardingSkinColour"),
              colours: LT,
              picked: null === qT || void 0 === qT ? void 0 : qT[1],
              onPick: TT => {
                (0, WT.j)("skin"), hT.current.skin = TT, KT({
                  skin: iT("skin", "0", TT)
                })
              }
            })]
          })]
        })]
      })
    }
    var jT = NT(926),
      PT = NT(120),
      qT = NT(2764);

    function zT(TT) {
      let {
        disabled: wT,
        loading: NT,
        onPress: dT,
        withIcon: yT
      } = TT;
      const {
        t: rT
      } = (0, xT.G)();
      return (0, XT.jsxs)(VT.f, {
        className: "OnboardingSignInButton",
        disabled: wT,
        loading: NT,
        onClick: dT,
        children: [yT && (0, XT.jsx)(kT.d, {
          name: "user"
        }), rT("appPrompts:signInAction")]
      })
    }

    function sT(TT) {
      const {
        t: wT
      } = (0, xT.G)();
      return (0, XT.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, XT.jsx)(kT.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, XT.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, XT.jsx)("span", {
            children: wT("appPrompts:signInTitle")
          }), (0, XT.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: wT("appPrompts:optional")
          })]
        }), (0, XT.jsx)(zT, {
          ...TT,
          withIcon: !1
        })]
      })
    }
    var aT = NT(1492),
      pT = NT(26),
      nT = NT(37205),
      vT = NT(1842),
      JT = NT(2139);

    function OT(TT) {
      const {
        t: wT
      } = (0, xT.G)(), {
        userContext: NT,
        isUserContextUpdating: yT
      } = (0, fT.b)(), rT = yT ? null : NT.getPlayerName(), YT = (0, dT.useRef)(null), [GT, oT] = (0, dT.useState)((() => null === rT ? (0, aT.g)() : null)), [hT, mT] = (0, dT.useState)(null), [BT, FT] = (0, dT.useState)(!1), [RT, ST] = (0, dT.useState)(!1), AT = (0, dT.useRef)("gh"), DT = (0, uT.c)(), MT = (0, dT.useRef)(null !== GT), UT = (0, dT.useRef)(!1), lT = (0, dT.useRef)(null), bT = null !== GT && void 0 !== GT ? GT : rT, gT = (0, dT.useRef)(null), eT = TT => {
        YT.current && (YT.current.value = TT), oT(TT)
      }, LT = (0, dT.useRef)(!1);
      (0, dT.useEffect)((() => {
        var TT, wT;
        !RT && LT.current && (LT.current = !1, null === (TT = YT.current) || void 0 === TT || TT.focus(), null === (wT = YT.current) || void 0 === wT || wT.select())
      }), [RT]);
      const ET = (0, dT.useRef)(null);
      (0, dT.useEffect)((() => {
        var TT;
        null !== hT && (null === (TT = ET.current) || void 0 === TT || TT.scrollIntoView({
          block: "nearest"
        }))
      }), [hT]);
      const iT = (TT, wT) => {
        const NT = document.activeElement === YT.current || LT.current;
        ST(!0), mT(null), TT.then((TT => {
          DT.current && (ST(!1), LT.current = NT, wT(TT))
        }))
      };
      (0, dT.useEffect)((() => {
        var TT, wT;
        pT.b.get("isTouchScreen") || (null === (TT = YT.current) || void 0 === TT || TT.focus(), null === (wT = YT.current) || void 0 === wT || wT.select())
      }), []);
      const cT = () => {
          (0, WT.k)(AT.current), TT()
        },
        KT = (TT, wT) => {
          var NT, dT;
          if (lT.current === TT) return AT.current = null !== (NT = null === (dT = gT.current) || void 0 === dT ? void 0 : dT.outcome) && void 0 !== NT ? NT : "gh", void cT();
          lT.current = TT, mT(wT)
        },
        jT = TT => "refused" === TT.outcome ? TT.message : wT((0, nT.g)(TT.failure)),
        PT = TT => !(TT.length >= aT.l) && (mT({
          kind: "error",
          message: wT("homePage:changeNameMinLengthError", {
            length: aT.l
          })
        }), !0),
        qT = TT => {
          var dT, yT, xT;
          TT.toLowerCase() !== (null === (dT = null !== (yT = null === (xT = gT.current) || void 0 === xT ? void 0 : xT.name) && void 0 !== yT ? yT : rT) || void 0 === dT ? void 0 : dT.toLowerCase()) ? PT(TT) || iT((0, nT.e)(NT, TT), (NT => {
            "taken" !== NT.outcome ? "refused" !== NT.outcome && "failed" !== NT.outcome ? NT.name !== TT ? (AT.current = "suffixed", gT.current = {
              name: NT.name,
              outcome: AT.current
            }, eT(NT.name), mT({
              kind: "suffixed",
              taken: TT,
              name: NT.name
            })) : cT() : KT(TT, {
              kind: "error",
              message: jT(NT)
            }) : KT(TT, {
              kind: "error",
              message: wT("homePage:onboardingNameAllTaken")
            })
          })) : cT()
        };
      (0, dT.useEffect)((() => {
        if (!RT || null !== rT || !UT.current) return;
        const TT = setTimeout((() => {
          UT.current = !1, ST(!1), KT(bT, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(TT)
        }
      }), [RT, rT]), (0, dT.useEffect)((() => {
        if (null === rT) return;
        const TT = MT.current && "gh" === AT.current && NT.isLoggedIn();
        MT.current = !1, lT.current = null, "noAccount" === (null === hT || void 0 === hT ? void 0 : hT.kind) && mT(null), TT && eT(rT), UT.current && (UT.current = !1, ST(!1), qT(TT ? rT : bT))
      }), [rT]);
      const zT = "error" === (null === hT || void 0 === hT ? void 0 : hT.kind) ? hT.message : "noAccount" === (null === hT || void 0 === hT ? void 0 : hT.kind) ? wT("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, XT.jsxs)("div", {
          className: "OnboardingNameField",
          ref: ET,
          onFocus: TT => {
            TT.target === YT.current && FT(!0)
          },
          children: [(0, XT.jsx)("div", {
            className: "OnboardingSubtitle",
            children: wT("general:name")
          }), null === bT && (0, XT.jsx)(vT.b, {}), null !== bT && (0, XT.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, XT.jsx)(JT.b, {
              className: "OnboardingNameInput",
              ariaLabel: wT("general:name"),
              maxLength: aT.i,
              defaultValue: bT,
              domRef: YT,
              forcedText: RT ? bT : null,
              onEnter: () => {
                var TT;
                null === (TT = YT.current) || void 0 === TT || TT.blur()
              },
              onValueChange: TT => {
                const NT = (0, aT.n)(TT);
                NT !== TT && YT.current && (YT.current.value = NT), mT(NT !== TT ? {
                  kind: "error",
                  message: wT("homePage:nameCharacters")
                } : null), NT !== bT && (AT.current = "changed"), oT(NT)
              }
            }), (0, XT.jsx)(VT.f, {
              className: "OnboardingRandomName",
              ariaLabel: wT("homePage:onboardingRandomName"),
              disabled: RT,
              onClick: () => {
                (() => {
                  if (mT(null), null === rT || NT.isLoggedIn()) return eT((0, aT.g)()), void(AT.current = "rolled");
                  iT((0, nT.o)(NT), (TT => {
                    var wT, dT;
                    if ("refused" === TT.outcome || "failed" === TT.outcome) return eT(NT.getPlayerName()), AT.current = null !== (wT = null === (dT = gT.current) || void 0 === dT ? void 0 : dT.outcome) && void 0 !== wT ? wT : "gh", void mT({
                      kind: "error",
                      message: jT(TT)
                    });
                    AT.current = "rolled", gT.current = {
                      name: TT.name,
                      outcome: "rolled"
                    }, eT(TT.name)
                  }))
                })()
              },
              children: (0, XT.jsx)(kT.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === hT || void 0 === hT ? void 0 : hT.kind) && (0, XT.jsx)("div", {
            className: "OnboardingNameNote",
            children: wT("homePage:onboardingNameSuffixed", {
              taken: hT.taken,
              name: hT.name
            })
          }), null !== zT && (0, XT.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: zT
          })]
        }),
        submit: () => {
          if (!RT && null !== bT) {
            if (null === rT) {
              if (PT(bT)) return;
              return LT.current = document.activeElement === YT.current, UT.current = !0, ST(!0), void mT(null)
            }
            qT(bT)
          }
        },
        busy: RT,
        ready: null !== bT,
        hadFocus: BT
      }
    }

    function CT(TT) {
      return TT < 500
    }

    function ZT(TT) {
      return TT < 320
    }

    function IT() {
      const TT = {
          finished: !1,
          signIn: !1
        },
        wT = {
          press: null
        };
      return GT.NotificationProvider.showCustomPopup({
        body: NT => (0, XT.jsx)(tT, {
          onFinish: wT => {
            TT.finished || ((0, WT.i)(), wT && (0, WT.p)(), TT.finished = !0, TT.signIn = wT, NT())
          },
          doneRef: wT
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var TT;
          null === (TT = wT.press) || void 0 === TT || TT.call(wT)
        },
        onClose: () => {
          TT.finished || (0, WT.f)(), TT.signIn && (0, oT.i)()
        }
      })
    }

    function tT(TT) {
      let {
        onFinish: wT,
        doneRef: NT
      } = TT;
      const {
        t: yT
      } = (0, xT.G)(), [GT, oT] = (0, dT.useState)(!1), BT = (0, dT.useRef)(!1), FT = OT((() => {
        wT(BT.current)
      })), RT = TT => {
        BT.current = TT, oT(TT), FT.submit()
      };
      (0, dT.useEffect)((() => {
        !FT.busy && GT && oT(!1)
      }), [FT.busy, GT]);
      const ST = FT.busy ? GT ? "signIn" : "done" : null,
        AT = TT => ({
          loading: ST === TT,
          disabled: !FT.ready || null !== ST && ST !== TT
        }),
        DT = FT.ready && !FT.busy ? () => {
          RT(!1)
        } : null,
        MT = function() {
          const TT = "one_screen_signin" === jT.c.onboarding_popup_v1 && (0, PT.isMobileApp)(),
            [wT, NT] = (0, dT.useState)(!1),
            yT = (0, uT.c)();
          (0, dT.useEffect)((() => {
            TT && (0, qT.c)().then((TT => {
              yT.current && NT(TT)
            }))
          }), [TT, yT]);
          const {
            userContext: rT,
            isUserContextUpdating: xT
          } = (0, fT.b)(), [YT, GT] = (0, dT.useState)(!xT);
          (0, dT.useEffect)((() => {
            xT || GT(!0)
          }), [xT]);
          const oT = TT && wT && YT && !rT.isLoggedIn(),
            VT = (0, dT.useRef)(!1);
          return (0, dT.useEffect)((() => {
            oT && !VT.current && (VT.current = !0, (0, WT.m)())
          }), [oT]), oT
        }(),
        kT = () => {
          RT(!0)
        };
      (0, dT.useEffect)((() => (NT.press = DT, () => {
        NT.press = null
      })));
      const [UT, bT] = (0, dT.useState)(!1), gT = function(TT) {
        const [wT, NT] = (0, dT.useState)(!1);
        return (0, dT.useLayoutEffect)((() => {
          if (TT) return (0, YT.b)((TT => {
            let {
              height: wT
            } = TT;
            NT(ZT(wT))
          }))
        }), [TT]), TT && wT
      }(FT.hadFocus), eT = (0, dT.useRef)(null);
      (0, dT.useLayoutEffect)((() => {
        gT && eT.current && (eT.current.scrollTop = 0)
      }), [gT]);
      const LT = (0, mT.p)(((TT, wT) => CT(wT))) || gT,
        ET = () => {
          bT(!UT)
        };
      return (0, dT.useEffect)((() => {
        (0, WT.l)()
      }), []), (0, XT.jsxs)("div", {
        className: rT()("Onboarding", {
          OnboardingShort: gT
        }),
        children: [(0, XT.jsx)(hT.b, {
          children: yT("homePage:onboardingTitle")
        }), (0, XT.jsxs)("div", {
          className: "OnboardingBody",
          ref: eT,
          children: [FT.field, (0, XT.jsx)(KT, {
            moreOptions: UT,
            onToggleMoreOptions: ET,
            moreOptionsBelowPresets: !LT
          })]
        }), MT && !LT && (0, XT.jsx)(sT, {
          ...AT("signIn"),
          onPress: kT
        }), (0, XT.jsxs)("div", {
          className: "OnboardingFooter",
          children: [LT && (0, XT.jsx)(lT, {
            open: UT,
            onToggle: ET
          }), MT && LT && (0, XT.jsx)(zT, {
            ...AT("signIn"),
            onPress: kT,
            withIcon: !0
          }), (0, XT.jsx)(VT.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...AT("done"),
            onClick: () => {
              RT(!1)
            },
            children: yT("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37475: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(2496),
      yT = NT(1876);
    const rT = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(TT, wT) {
        TT !== this.userContext && this.sendHeld(), this.userContext = TT;
        for (const [dT, yT] of wT) this.pending.set(dT, yT);
        if (null !== this.timer) return;
        const NT = this.lastSentAt + 1100 - Date.now();
        NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), NT), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(TT) {
        const wT = Array.from(this.pending, (TT => {
          let [wT, NT] = TT;
          return {
            uN: wT,
            fN: NT
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), yT.e.updateCosmetics(TT, wT).catch((TT => {
          console.error("Failed to update cosmetics", TT)
        }))
      }
    };

    function xT(TT, wT) {
      for (const [NT, dT] of wT) TT.setPlayerCosmetics(NT, dT);
      if (null === dT.gameBridge.latest("connectedGame").websocketUrl) rT.save(TT, wT);
      else
        for (const [NT, yT] of wT) dT.gameBridge.send("updateMyCosmetic", {
          uN: NT,
          fN: yT
        })
    }
  },
  37205: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => AT,
      g: () => oT,
      k: () => FT,
      o: () => BT
    });
    var dT = NT(714),
      yT = NT(1492),
      rT = NT(1424),
      xT = NT(1345),
      YT = NT(2221);
    const GT = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function oT(TT) {
      return GT[TT]
    }

    function VT(TT) {
      return (0, YT.b)(TT) ? "outdated" : TT instanceof dT.e ? 429 === TT.httpCode ? "busy" : "server" : "offline"
    }

    function hT(TT, wT, NT) {
      return (0, xT.postJsonWithMetricsCookiesAndJsonResponse)(`${rT.clientSideServerUrls.indexUrl}${wT}`, NT, {
        retries: 3
      }, TT.getMetricsCookies()).catch((TT => (console.error("Bad response from the server when trying to change name:", wT, TT), {
        outcome: "failed",
        failure: VT(TT)
      })))
    }

    function mT(TT) {
      return "outcome" in TT && "failed" === TT.outcome
    }

    function WT(TT) {
      return console.error("Error when trying to get with new name from DB", TT), {
        outcome: "refused",
        message: TT
      }
    }
    async function BT(TT) {
      const wT = await hT(TT, "/index/name/random", {});
      return mT(wT) ? wT : "err" in wT ? WT(wT.err) : (TT.setPlayerName(wT.name), {
        outcome: "changed",
        name: wT.name
      })
    }
    async function FT(TT, wT) {
      const NT = await hT(TT, "/index/name/update", {
        name: wT
      });
      return mT(NT) ? NT : "err" in NT ? WT(NT.err) : NT.nameExists ? {
        outcome: "taken"
      } : (TT.setPlayerName(wT), {
        outcome: "changed",
        name: wT
      })
    }

    function RT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const dT = 1 === wT ? 1 : 10 ** (wT - 1),
        rT = String(dT + Math.floor(NT() * (10 ** wT - dT)));
      return `${TT.slice(0,yT.i-wT)}${rT}`
    }
    const ST = [1, 2, 3, 4];
    async function AT(TT, wT) {
      const NT = await FT(TT, wT);
      if ("taken" !== NT.outcome) return NT;
      for (const dT of ST) {
        const NT = RT(wT, dT),
          yT = await FT(TT, NT);
        if ("taken" !== yT.outcome) return yT
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);