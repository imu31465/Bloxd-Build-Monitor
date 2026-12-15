export const id = 282;
export const ids = [282];
export const modules = {
  41720: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      isMoreOptionsInFooter: () => OD,
      isOnboardingShort: () => QD,
      showOnboardingPopup: () => XD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(1545),
      uD = FD(1748),
      pD = FD(2974),
      zD = FD(1862),
      jD = FD(1558),
      tD = FD(1127),
      eD = FD(6501),
      yD = FD(1984),
      hD = FD(424),
      rD = FD(1978),
      GD = FD(2428),
      BD = FD(1393),
      LD = FD(38963),
      SD = FD(4108),
      fD = FD(3016),
      nD = FD(1385),
      qD = FD(1788),
      ID = FD(1349);
    const cD = "OnboardingMorePanel";

    function CD(DD) {
      let {
        open: JD,
        onToggle: FD
      } = DD;
      const {
        t: kD
      } = (0, xD.I)();
      return (0, ID.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": JD,
        "aria-controls": JD ? cD : void 0,
        onClick: () => {
          JD || (0, eD.j)("more"), FD()
        },
        children: [kD("homePage:onboardingMoreOptions"), (0, ID.jsx)(qD.e, {
          name: JD ? "caret-up" : "caret-down"
        })]
      })
    }
    const ZD = Object.entries(yD.d).filter((DD => {
      let [, JD] = DD;
      return "default" === JD.cosmeticPack
    }));

    function VD(DD) {
      return rD.e.default.colourGroups[DD].colours.map(((DD, JD) => {
        let {
          rbg: FD,
          order: kD
        } = DD;
        return {
          rbg: FD,
          order: kD,
          index: JD
        }
      })).sort(((DD, JD) => DD.order - JD.order))
    }
    const bD = VD("eyes"),
      TD = VD("skin");

    function iD(DD, JD) {
      var FD;
      if (void 0 === JD || "default" !== (null === (FD = (0, GD.m)(DD, JD)) || void 0 === FD ? void 0 : FD.cosmeticPack)) return null;
      const kD = (0, GD.j)(JD);
      return kD && [kD[0], Number(kD[1])]
    }

    function mD(DD, JD, FD) {
      return `${DD}_${JD}_${FD}`
    }

    function KD(DD) {
      let {
        label: JD,
        colours: FD,
        picked: kD,
        onPick: sD
      } = DD;
      const {
        t: dD
      } = (0, xD.I)();
      return (0, ID.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, ID.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: JD
        }), (0, ID.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": JD,
          children: FD.map(((DD, JD) => {
            let {
              rbg: FD,
              index: xD
            } = DD;
            return (0, ID.jsx)("button", {
              type: "button",
              className: UD()("OnboardingSwatch", {
                OnboardingSwatchSelected: xD === kD
              }),
              style: {
                backgroundColor: `rgb(${FD.join(",")})`
              },
              role: "radio",
              "aria-checked": xD === kD,
              "aria-label": dD("homePage:onboardingColour", {
                number: JD + 1
              }),
              onClick: () => {
                sD(xD)
              }
            }, xD)
          }))
        })]
      })
    }

    function ED(DD) {
      let {
        moreOptions: JD,
        onToggleMoreOptions: FD,
        moreOptionsBelowPresets: sD
      } = DD;
      const {
        t: dD
      } = (0, xD.I)(), {
        userContext: uD,
        isUserContextUpdating: pD
      } = (0, nD.b)(), [, zD] = (0, kD.useReducer)((DD => DD + 1), 0), jD = (0, kD.useRef)({}), tD = (0, kD.useRef)(null), yD = (0, kD.useRef)({}), rD = (0, fD.b)(), GD = {
        ...uD.getPlayerCosmetics(),
        ...tD.current
      }, qD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        var DD;
        JD && (null === (DD = qD.current) || void 0 === DD || DD.scrollIntoView({
          block: "nearest"
        }))
      }), [JD]);
      const VD = (DD, JD) => {
          (0, LD.c)(DD, Object.entries(JD)), rD.current ? zD() : DD.publishUpdateIfCurrent()
        },
        ED = function(DD) {
          let {
            isDefault: JD = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const FD = {
            ...!pD && uD.isLoggedIn() ? yD.current : tD.current,
            ...DD
          };
          if (!pD) return tD.current = null, yD.current = {}, void VD(uD, FD);
          tD.current = FD, JD || (yD.current = {
            ...yD.current,
            ...DD
          }), zD(), BD.userContextManager.getCurrentUserContext().then((DD => {
            if (tD.current !== FD) return;
            tD.current = null;
            const JD = yD.current;
            yD.current = {};
            const kD = DD.isLoggedIn() ? JD : FD;
            0 !== Object.keys(kD).length ? VD(DD, kD) : rD.current && zD()
          })).catch((DD => {
            console.warn("Couldn't put on the onboarding look held for the account", DD), tD.current === FD && (tD.current = null, yD.current = {}, rD.current && zD())
          }))
        },
        YD = (0, kD.useRef)(!1);
      (0, kD.useEffect)((() => {
        YD.current || (YD.current = !0, !pD && uD.isLoggedIn() || ED((0, hD.sc)(ZD)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, kD.useEffect)((() => () => {
        uD.publishUpdateIfCurrent()
      }), [uD]);
      const MD = iD("eyes", GD.eyes),
        ND = iD("skin", GD.skin);
      return (0, ID.jsxs)(ID.Fragment, {
        children: [(0, ID.jsx)("div", {
          className: "OnboardingPresets",
          children: ZD.map(((DD, JD) => {
            let [FD, {
              cosmetics: kD
            }] = DD;
            const sD = function(DD, JD) {
              return Object.entries(JD).every((JD => {
                let [FD, kD] = JD;
                return "skin" === FD || ("eyes" === FD ? (null === (sD = iD("eyes", DD.eyes)) || void 0 === sD ? void 0 : sD[0]) === (null === (UD = iD("eyes", kD)) || void 0 === UD ? void 0 : UD[0]) : DD[FD] === kD);
                var sD, UD
              }))
            }(GD, kD);
            return (0, ID.jsx)("button", {
              type: "button",
              className: UD()("OnboardingPreset", {
                OnboardingPresetSelected: sD
              }),
              "aria-label": dD("homePage:onboardingPreset", {
                number: JD + 1
              }),
              "aria-pressed": sD,
              onClick: () => {
                (0, eD.j)(`preset.${FD}`);
                const {
                  eyes: DD,
                  skin: JD
                } = jD.current;
                ED({
                  ...kD,
                  ...void 0 !== DD && {
                    eyes: mD("eyes", iD("eyes", kD.eyes)[0], DD)
                  },
                  ...void 0 !== JD && {
                    skin: mD("skin", "0", JD)
                  }
                })
              },
              children: (0, ID.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${FD}_preview.png)`
                }
              })
            }, FD)
          }))
        }), sD && (0, ID.jsx)(CD, {
          open: JD,
          onToggle: FD
        }), JD && (0, ID.jsxs)("div", {
          ref: qD,
          id: cD,
          className: "OnboardingMore",
          children: [(0, ID.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, ID.jsx)(SD.b, {
              cosmetics: GD
            })
          }), (0, ID.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, ID.jsx)(KD, {
              label: dD("homePage:onboardingEyeColour"),
              colours: bD,
              picked: null === MD || void 0 === MD ? void 0 : MD[1],
              onPick: DD => {
                var JD;
                (0, eD.j)("eyes"), jD.current.eyes = DD, ED({
                  eyes: mD("eyes", null !== (JD = null === MD || void 0 === MD ? void 0 : MD[0]) && void 0 !== JD ? JD : "0", DD)
                })
              }
            }), (0, ID.jsx)(KD, {
              label: dD("homePage:onboardingSkinColour"),
              colours: TD,
              picked: null === ND || void 0 === ND ? void 0 : ND[1],
              onPick: DD => {
                (0, eD.j)("skin"), jD.current.skin = DD, ED({
                  skin: mD("skin", "0", DD)
                })
              }
            })]
          })]
        })]
      })
    }
    var YD = FD(916),
      MD = FD(105),
      ND = FD(2961);

    function aD(DD) {
      let {
        disabled: JD,
        loading: FD,
        onPress: kD,
        withIcon: sD
      } = DD;
      const {
        t: UD
      } = (0, xD.I)();
      return (0, ID.jsxs)(zD.h, {
        className: "OnboardingSignInButton",
        disabled: JD,
        loading: FD,
        onClick: kD,
        children: [sD && (0, ID.jsx)(qD.e, {
          name: "user"
        }), UD("appPrompts:signInAction")]
      })
    }

    function RD(DD) {
      const {
        t: JD
      } = (0, xD.I)();
      return (0, ID.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, ID.jsx)(qD.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, ID.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, ID.jsx)("span", {
            children: JD("appPrompts:signInTitle")
          }), (0, ID.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: JD("appPrompts:optional")
          })]
        }), (0, ID.jsx)(aD, {
          ...DD,
          withIcon: !1
        })]
      })
    }
    var HD = FD(1517),
      oD = FD(18),
      gD = FD(38343),
      vD = FD(1875),
      PD = FD(2204);

    function lD(DD) {
      const {
        t: JD
      } = (0, xD.I)(), {
        userContext: FD,
        isUserContextUpdating: sD
      } = (0, nD.b)(), UD = sD ? null : FD.getPlayerName(), dD = (0, kD.useRef)(null), [uD, pD] = (0, kD.useState)((() => null === UD ? (0, HD.h)() : null)), [jD, tD] = (0, kD.useState)(null), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(!1), BD = (0, kD.useRef)("ej"), LD = (0, fD.b)(), SD = (0, kD.useRef)(null !== uD), cD = (0, kD.useRef)(!1), CD = (0, kD.useRef)(null), ZD = null !== uD && void 0 !== uD ? uD : UD, VD = (0, kD.useRef)(null), bD = DD => {
        dD.current && (dD.current.value = DD), pD(DD)
      }, TD = (0, kD.useRef)(!1);
      (0, kD.useEffect)((() => {
        var DD, JD;
        !rD && TD.current && (TD.current = !1, null === (DD = dD.current) || void 0 === DD || DD.focus(), null === (JD = dD.current) || void 0 === JD || JD.select())
      }), [rD]);
      const iD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        var DD;
        null !== jD && (null === (DD = iD.current) || void 0 === DD || DD.scrollIntoView({
          block: "nearest"
        }))
      }), [jD]);
      const mD = (DD, JD) => {
        const FD = document.activeElement === dD.current || TD.current;
        GD(!0), tD(null), DD.then((DD => {
          LD.current && (GD(!1), TD.current = FD, JD(DD))
        }))
      };
      (0, kD.useEffect)((() => {
        var DD, JD;
        oD.e.get("isTouchScreen") || (null === (DD = dD.current) || void 0 === DD || DD.focus(), null === (JD = dD.current) || void 0 === JD || JD.select())
      }), []);
      const KD = () => {
          (0, eD.n)(BD.current), DD()
        },
        ED = (DD, JD) => {
          var FD, kD;
          if (CD.current === DD) return BD.current = null !== (FD = null === (kD = VD.current) || void 0 === kD ? void 0 : kD.outcome) && void 0 !== FD ? FD : "ej", void KD();
          CD.current = DD, tD(JD)
        },
        YD = DD => "refused" === DD.outcome ? DD.message : JD((0, gD.f)(DD.failure)),
        MD = DD => !(DD.length >= HD.p) && (tD({
          kind: "error",
          message: JD("homePage:changeNameMinLengthError", {
            length: HD.p
          })
        }), !0),
        ND = DD => {
          var kD, sD, xD;
          DD.toLowerCase() !== (null === (kD = null !== (sD = null === (xD = VD.current) || void 0 === xD ? void 0 : xD.name) && void 0 !== sD ? sD : UD) || void 0 === kD ? void 0 : kD.toLowerCase()) ? MD(DD) || mD((0, gD.c)(FD, DD), (FD => {
            "taken" !== FD.outcome ? "refused" !== FD.outcome && "failed" !== FD.outcome ? FD.name !== DD ? (BD.current = "suffixed", VD.current = {
              name: FD.name,
              outcome: BD.current
            }, bD(FD.name), tD({
              kind: "suffixed",
              taken: DD,
              name: FD.name
            })) : KD() : ED(DD, {
              kind: "error",
              message: YD(FD)
            }) : ED(DD, {
              kind: "error",
              message: JD("homePage:onboardingNameAllTaken")
            })
          })) : KD()
        };
      (0, kD.useEffect)((() => {
        if (!rD || null !== UD || !cD.current) return;
        const DD = setTimeout((() => {
          cD.current = !1, GD(!1), ED(ZD, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(DD)
        }
      }), [rD, UD]), (0, kD.useEffect)((() => {
        if (null === UD) return;
        const DD = SD.current && "ej" === BD.current && FD.isLoggedIn();
        SD.current = !1, CD.current = null, "noAccount" === (null === jD || void 0 === jD ? void 0 : jD.kind) && tD(null), DD && bD(UD), cD.current && (cD.current = !1, GD(!1), ND(DD ? UD : ZD))
      }), [UD]);
      const aD = "error" === (null === jD || void 0 === jD ? void 0 : jD.kind) ? jD.message : "noAccount" === (null === jD || void 0 === jD ? void 0 : jD.kind) ? JD("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, ID.jsxs)("div", {
          className: "OnboardingNameField",
          ref: iD,
          onFocus: DD => {
            DD.target === dD.current && hD(!0)
          },
          children: [(0, ID.jsx)("div", {
            className: "OnboardingSubtitle",
            children: JD("general:name")
          }), null === ZD && (0, ID.jsx)(vD.c, {}), null !== ZD && (0, ID.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, ID.jsx)(PD.b, {
              className: "OnboardingNameInput",
              ariaLabel: JD("general:name"),
              maxLength: HD.l,
              defaultValue: ZD,
              domRef: dD,
              forcedText: rD ? ZD : null,
              onEnter: () => {
                var DD;
                null === (DD = dD.current) || void 0 === DD || DD.blur()
              },
              onValueChange: DD => {
                const FD = (0, HD.w)(DD);
                FD !== DD && dD.current && (dD.current.value = FD), tD(FD !== DD ? {
                  kind: "error",
                  message: JD("homePage:nameCharacters")
                } : null), FD !== ZD && (BD.current = "changed"), pD(FD)
              }
            }), (0, ID.jsx)(zD.h, {
              className: "OnboardingRandomName",
              ariaLabel: JD("homePage:onboardingRandomName"),
              disabled: rD,
              onClick: () => {
                (() => {
                  if (tD(null), null === UD || FD.isLoggedIn()) return bD((0, HD.h)()), void(BD.current = "rolled");
                  mD((0, gD.k)(FD), (DD => {
                    var JD, kD;
                    if ("refused" === DD.outcome || "failed" === DD.outcome) return bD(FD.getPlayerName()), BD.current = null !== (JD = null === (kD = VD.current) || void 0 === kD ? void 0 : kD.outcome) && void 0 !== JD ? JD : "ej", void tD({
                      kind: "error",
                      message: YD(DD)
                    });
                    BD.current = "rolled", VD.current = {
                      name: DD.name,
                      outcome: "rolled"
                    }, bD(DD.name)
                  }))
                })()
              },
              children: (0, ID.jsx)(qD.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === jD || void 0 === jD ? void 0 : jD.kind) && (0, ID.jsx)("div", {
            className: "OnboardingNameNote",
            children: JD("homePage:onboardingNameSuffixed", {
              taken: jD.taken,
              name: jD.name
            })
          }), null !== aD && (0, ID.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: aD
          })]
        }),
        submit: () => {
          if (!rD && null !== ZD) {
            if (null === UD) {
              if (MD(ZD)) return;
              return TD.current = document.activeElement === dD.current, cD.current = !0, GD(!0), void tD(null)
            }
            ND(ZD)
          }
        },
        busy: rD,
        ready: null !== ZD,
        hadFocus: yD
      }
    }

    function OD(DD) {
      return DD < 500
    }

    function QD(DD) {
      return DD < 320
    }

    function XD() {
      const DD = {
          finished: !1,
          signIn: !1
        },
        JD = {
          press: null
        };
      return uD.NotificationProvider.showCustomPopup({
        body: FD => (0, ID.jsx)(wD, {
          onFinish: JD => {
            DD.finished || ((0, eD.h)(), JD && (0, eD.s)(), DD.finished = !0, DD.signIn = JD, FD())
          },
          doneRef: JD
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var DD;
          null === (DD = JD.press) || void 0 === DD || DD.call(JD)
        },
        onClose: () => {
          DD.finished || (0, eD.g)(), DD.signIn && (0, pD.h)()
        }
      })
    }

    function wD(DD) {
      let {
        onFinish: JD,
        doneRef: FD
      } = DD;
      const {
        t: sD
      } = (0, xD.I)(), [uD, pD] = (0, kD.useState)(!1), yD = (0, kD.useRef)(!1), hD = lD((() => {
        JD(yD.current)
      })), rD = DD => {
        yD.current = DD, pD(DD), hD.submit()
      };
      (0, kD.useEffect)((() => {
        !hD.busy && uD && pD(!1)
      }), [hD.busy, uD]);
      const GD = hD.busy ? uD ? "signIn" : "done" : null,
        BD = DD => ({
          loading: GD === DD,
          disabled: !hD.ready || null !== GD && GD !== DD
        }),
        LD = hD.ready && !hD.busy ? () => {
          rD(!1)
        } : null,
        SD = function() {
          const DD = "one_screen_signin" === YD.e.onboarding_popup_v1 && (0, MD.isMobileApp)(),
            [JD, FD] = (0, kD.useState)(!1),
            sD = (0, fD.b)();
          (0, kD.useEffect)((() => {
            DD && (0, ND.i)().then((DD => {
              sD.current && FD(DD)
            }))
          }), [DD, sD]);
          const {
            userContext: UD,
            isUserContextUpdating: xD
          } = (0, nD.b)(), [dD, uD] = (0, kD.useState)(!xD);
          (0, kD.useEffect)((() => {
            xD || uD(!0)
          }), [xD]);
          const pD = DD && JD && dD && !UD.isLoggedIn(),
            zD = (0, kD.useRef)(!1);
          return (0, kD.useEffect)((() => {
            pD && !zD.current && (zD.current = !0, (0, eD.r)())
          }), [pD]), pD
        }(),
        qD = () => {
          rD(!0)
        };
      (0, kD.useEffect)((() => (FD.press = LD, () => {
        FD.press = null
      })));
      const [cD, ZD] = (0, kD.useState)(!1), VD = function(DD) {
        const [JD, FD] = (0, kD.useState)(!1);
        return (0, kD.useLayoutEffect)((() => {
          if (DD) return (0, dD.c)((DD => {
            let {
              height: JD
            } = DD;
            FD(QD(JD))
          }))
        }), [DD]), DD && JD
      }(hD.hadFocus), bD = (0, kD.useRef)(null);
      (0, kD.useLayoutEffect)((() => {
        VD && bD.current && (bD.current.scrollTop = 0)
      }), [VD]);
      const TD = (0, tD.n)(((DD, JD) => OD(JD))) || VD,
        iD = () => {
          ZD(!cD)
        };
      return (0, kD.useEffect)((() => {
        (0, eD.p)()
      }), []), (0, ID.jsxs)("div", {
        className: UD()("Onboarding", {
          OnboardingShort: VD
        }),
        children: [(0, ID.jsx)(jD.c, {
          children: sD("homePage:onboardingTitle")
        }), (0, ID.jsxs)("div", {
          className: "OnboardingBody",
          ref: bD,
          children: [hD.field, (0, ID.jsx)(ED, {
            moreOptions: cD,
            onToggleMoreOptions: iD,
            moreOptionsBelowPresets: !TD
          })]
        }), SD && !TD && (0, ID.jsx)(RD, {
          ...BD("signIn"),
          onPress: qD
        }), (0, ID.jsxs)("div", {
          className: "OnboardingFooter",
          children: [TD && (0, ID.jsx)(CD, {
            open: cD,
            onToggle: iD
          }), SD && TD && (0, ID.jsx)(aD, {
            ...BD("signIn"),
            onPress: qD,
            withIcon: !0
          }), (0, ID.jsx)(zD.q, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...BD("done"),
            onClick: () => {
              rD(!1)
            },
            children: sD("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38963: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => xD
    });
    var kD = FD(2711),
      sD = FD(1927);
    const UD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(DD, JD) {
        DD !== this.userContext && this.sendHeld(), this.userContext = DD;
        for (const [kD, sD] of JD) this.pending.set(kD, sD);
        if (null !== this.timer) return;
        const FD = this.lastSentAt + 1100 - Date.now();
        FD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const JD = Array.from(this.pending, (DD => {
          let [JD, FD] = DD;
          return {
            BD: JD,
            LD: FD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FD = this.heldWaiters;
        this.heldWaiters = [];
        const kD = sD.b.updateCosmetics(DD, JD).then((() => !0), (DD => (console.error("Failed to update cosmetics", DD), !1))),
          UD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UD, kD]).then((DD => {
          let [JD, FD] = DD;
          return this.sendsInFlight--, JD && FD
        })), this.inFlight.then((DD => {
          for (const JD of FD) JD(DD)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function xD() {
      return UD.whenSaved()
    }

    function dD(DD, JD) {
      for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
      if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
      else
        for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
          BD: FD,
          LD: sD
        })
    }
  },
  38343: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => BD,
      f: () => pD,
      h: () => hD,
      k: () => yD
    });
    var kD = FD(708),
      sD = FD(1517),
      UD = FD(1455),
      xD = FD(1393),
      dD = FD(2475);
    const uD = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function pD(DD) {
      return uD[DD]
    }

    function zD(DD) {
      return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
    }

    function jD(DD, JD, FD) {
      return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
        retries: 3
      }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
        outcome: "failed",
        failure: zD(DD)
      })))
    }

    function tD(DD) {
      return "outcome" in DD && "failed" === DD.outcome
    }

    function eD(DD) {
      return console.error("Error when trying to get with new name from DB", DD), {
        outcome: "refused",
        message: DD
      }
    }
    async function yD(DD) {
      const JD = await jD(DD, "/index/name/random", {});
      return tD(JD) ? JD : "err" in JD ? eD(JD.err) : (DD.setPlayerName(JD.name), {
        outcome: "changed",
        name: JD.name
      })
    }
    async function hD(DD, JD) {
      const FD = await jD(DD, "/index/name/update", {
        name: JD
      });
      return tD(FD) ? FD : "err" in FD ? eD(FD.err) : FD.nameExists ? {
        outcome: "taken"
      } : (DD.setPlayerName(JD), {
        outcome: "changed",
        name: JD
      })
    }

    function rD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const kD = 1 === JD ? 1 : 10 ** (JD - 1),
        UD = String(kD + Math.floor(FD() * (10 ** JD - kD)));
      return `${DD.slice(0,sD.l-JD)}${UD}`
    }
    const GD = [1, 2, 3, 4];
    async function BD(DD, JD) {
      const FD = await hD(DD, JD);
      if ("taken" !== FD.outcome) return FD;
      for (const kD of GD) {
        const FD = rD(JD, kD),
          sD = await hD(DD, FD);
        if ("taken" !== sD.outcome) return sD
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);