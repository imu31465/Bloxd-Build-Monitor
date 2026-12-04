export const id = 240;
export const ids = [240];
export const modules = {
  39315: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      isMoreOptionsInFooter: () => ZF,
      showOnboardingPopup: () => jF
    });
    var KF = IF(83),
      sF = IF(1393),
      AF = IF(1590),
      uF = IF(2564),
      iF = IF(1714),
      bF = IF(1191),
      oF = IF(5575),
      rF = IF(1826),
      GF = IF(450),
      kF = IF(1821),
      QF = IF(3444),
      YF = IF(1294),
      zF = IF.n(YF),
      BF = IF(1322),
      JF = IF(36580),
      SF = IF(3675),
      VF = IF(2607),
      tF = IF(1316),
      RF = IF(1625),
      pF = IF(1490);
    const fF = "OnboardingMorePanel";

    function MF(FF) {
      let {
        open: cF,
        onToggle: IF
      } = FF;
      const {
        t: KF
      } = (0, sF.F)();
      return (0, pF.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": cF,
        "aria-controls": cF ? fF : void 0,
        onClick: () => {
          cF || (0, oF.j)("more"), IF()
        },
        children: [KF("homePage:onboardingMoreOptions"), (0, pF.jsx)(RF.b, {
          name: cF ? "caret-up" : "caret-down"
        })]
      })
    }
    const eF = Object.entries(rF.c).filter((FF => {
      let [, cF] = FF;
      return "default" === cF.cosmeticPack
    }));

    function DF(FF) {
      return kF.c.default.colourGroups[FF].colours.map(((FF, cF) => {
        let {
          rbg: IF,
          order: KF
        } = FF;
        return {
          rbg: IF,
          order: KF,
          index: cF
        }
      })).sort(((FF, cF) => FF.order - cF.order))
    }
    const LF = DF("eyes"),
      CF = DF("skin");

    function xF(FF, cF) {
      var IF;
      if (void 0 === cF || "default" !== (null === (IF = (0, QF.j)(FF, cF)) || void 0 === IF ? void 0 : IF.cosmeticPack)) return null;
      const KF = (0, QF.f)(cF);
      return KF && [KF[0], Number(KF[1])]
    }

    function aF(FF, cF, IF) {
      return `${FF}_${cF}_${IF}`
    }

    function qF(FF) {
      let {
        label: cF,
        colours: IF,
        picked: KF,
        onPick: AF
      } = FF;
      const {
        t: uF
      } = (0, sF.F)();
      return (0, pF.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, pF.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: cF
        }), (0, pF.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": cF,
          children: IF.map(((FF, cF) => {
            let {
              rbg: IF,
              index: sF
            } = FF;
            return (0, pF.jsx)("button", {
              type: "button",
              className: zF()("OnboardingSwatch", {
                OnboardingSwatchSelected: sF === KF
              }),
              style: {
                backgroundColor: `rgb(${IF.join(",")})`
              },
              role: "radio",
              "aria-checked": sF === KF,
              "aria-label": uF("homePage:onboardingColour", {
                number: cF + 1
              }),
              onClick: () => {
                AF(sF)
              }
            }, sF)
          }))
        })]
      })
    }

    function PF(FF) {
      let {
        moreOptions: cF,
        onToggleMoreOptions: IF,
        moreOptionsBelowPresets: AF
      } = FF;
      const {
        t: uF
      } = (0, sF.F)(), {
        userContext: iF,
        isUserContextUpdating: bF
      } = (0, tF.e)(), [, rF] = (0, KF.useReducer)((FF => FF + 1), 0), kF = (0, KF.useRef)({}), QF = (0, KF.useRef)(null), YF = (0, KF.useRef)({}), RF = (0, VF.c)(), DF = {
        ...iF.getPlayerCosmetics(),
        ...QF.current
      }, PF = (0, KF.useRef)(null);
      (0, KF.useEffect)((() => {
        var FF;
        cF && (null === (FF = PF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }))
      }), [cF]);
      const TF = (FF, cF) => {
          (0, JF.e)(FF, Object.entries(cF)), RF.current ? rF() : FF.publishUpdateIfCurrent()
        },
        dF = function(FF) {
          let {
            isDefault: cF = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const IF = {
            ...!bF && iF.isLoggedIn() ? YF.current : QF.current,
            ...FF
          };
          if (!bF) return QF.current = null, YF.current = {}, void TF(iF, IF);
          QF.current = IF, cF || (YF.current = {
            ...YF.current,
            ...FF
          }), rF(), BF.userContextManager.getCurrentUserContext().then((FF => {
            if (QF.current !== IF) return;
            QF.current = null;
            const cF = YF.current;
            YF.current = {};
            const KF = FF.isLoggedIn() ? cF : IF;
            0 !== Object.keys(KF).length ? TF(FF, KF) : RF.current && rF()
          })).catch((FF => {
            console.warn("Couldn't put on the onboarding look held for the account", FF), QF.current === IF && (QF.current = null, YF.current = {}, RF.current && rF())
          }))
        },
        XF = (0, KF.useRef)(!1);
      (0, KF.useEffect)((() => {
        XF.current || (XF.current = !0, !bF && iF.isLoggedIn() || dF((0, GF.vc)(eF)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, KF.useEffect)((() => () => {
        iF.publishUpdateIfCurrent()
      }), [iF]);
      const yF = xF("eyes", DF.eyes),
        lF = xF("skin", DF.skin);
      return (0, pF.jsxs)(pF.Fragment, {
        children: [(0, pF.jsx)("div", {
          className: "OnboardingPresets",
          children: eF.map(((FF, cF) => {
            let [IF, {
              cosmetics: KF
            }] = FF;
            const sF = function(FF, cF) {
              return Object.entries(cF).every((cF => {
                let [IF, KF] = cF;
                return "skin" === IF || ("eyes" === IF ? (null === (sF = xF("eyes", FF.eyes)) || void 0 === sF ? void 0 : sF[0]) === (null === (AF = xF("eyes", KF)) || void 0 === AF ? void 0 : AF[0]) : FF[IF] === KF);
                var sF, AF
              }))
            }(DF, KF);
            return (0, pF.jsx)("button", {
              type: "button",
              className: zF()("OnboardingPreset", {
                OnboardingPresetSelected: sF
              }),
              "aria-label": uF("homePage:onboardingPreset", {
                number: cF + 1
              }),
              "aria-pressed": sF,
              onClick: () => {
                (0, oF.j)(`preset.${IF}`);
                const {
                  eyes: FF,
                  skin: cF
                } = kF.current;
                dF({
                  ...KF,
                  ...void 0 !== FF && {
                    eyes: aF("eyes", xF("eyes", KF.eyes)[0], FF)
                  },
                  ...void 0 !== cF && {
                    skin: aF("skin", "0", cF)
                  }
                })
              },
              children: (0, pF.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${IF}_preview.png)`
                }
              })
            }, IF)
          }))
        }), AF && (0, pF.jsx)(MF, {
          open: cF,
          onToggle: IF
        }), cF && (0, pF.jsxs)("div", {
          ref: PF,
          id: fF,
          className: "OnboardingMore",
          children: [(0, pF.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, pF.jsx)(SF.b, {
              cosmetics: DF
            })
          }), (0, pF.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, pF.jsx)(qF, {
              label: uF("homePage:onboardingEyeColour"),
              colours: LF,
              picked: null === yF || void 0 === yF ? void 0 : yF[1],
              onPick: FF => {
                var cF;
                (0, oF.j)("eyes"), kF.current.eyes = FF, dF({
                  eyes: aF("eyes", null !== (cF = null === yF || void 0 === yF ? void 0 : yF[0]) && void 0 !== cF ? cF : "0", FF)
                })
              }
            }), (0, pF.jsx)(qF, {
              label: uF("homePage:onboardingSkinColour"),
              colours: CF,
              picked: null === lF || void 0 === lF ? void 0 : lF[1],
              onPick: FF => {
                (0, oF.j)("skin"), kF.current.skin = FF, dF({
                  skin: aF("skin", "0", FF)
                })
              }
            })]
          })]
        })]
      })
    }
    var TF = IF(934),
      dF = IF(120),
      XF = IF(2559);

    function yF(FF) {
      let {
        disabled: cF,
        loading: IF,
        onPress: KF,
        withIcon: AF
      } = FF;
      const {
        t: uF
      } = (0, sF.F)();
      return (0, pF.jsxs)(iF.e, {
        className: "OnboardingSignInButton",
        disabled: cF,
        loading: IF,
        onClick: KF,
        children: [AF && (0, pF.jsx)(RF.b, {
          name: "user"
        }), uF("appPrompts:signInAction")]
      })
    }

    function lF(FF) {
      const {
        t: cF
      } = (0, sF.F)();
      return (0, pF.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, pF.jsx)(RF.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, pF.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, pF.jsx)("span", {
            children: cF("appPrompts:signInTitle")
          }), (0, pF.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: cF("appPrompts:optional")
          })]
        }), (0, pF.jsx)(yF, {
          ...FF,
          withIcon: !1
        })]
      })
    }
    var HF = IF(1467),
      OF = IF(26),
      UF = IF(36305),
      hF = IF(1722),
      mF = IF(1955);

    function nF(FF) {
      const {
        t: cF
      } = (0, sF.F)(), {
        userContext: IF,
        isUserContextUpdating: AF
      } = (0, tF.e)(), uF = AF ? null : IF.getPlayerName(), bF = (0, KF.useRef)(null), [rF, GF] = (0, KF.useState)((() => null === uF ? (0, HF.e)() : null)), [kF, QF] = (0, KF.useState)(null), [YF, zF] = (0, KF.useState)(!1), BF = (0, KF.useRef)("SG"), JF = (0, VF.c)(), SF = (0, KF.useRef)(null !== rF), fF = (0, KF.useRef)(!1), MF = (0, KF.useRef)(null), eF = null !== rF && void 0 !== rF ? rF : uF, DF = (0, KF.useRef)(null), LF = FF => {
        bF.current && (bF.current.value = FF), GF(FF)
      }, CF = (0, KF.useRef)(!1);
      (0, KF.useEffect)((() => {
        var FF, cF;
        !YF && CF.current && (CF.current = !1, null === (FF = bF.current) || void 0 === FF || FF.focus(), null === (cF = bF.current) || void 0 === cF || cF.select())
      }), [YF]);
      const xF = (0, KF.useRef)(null);
      (0, KF.useEffect)((() => {
        var FF;
        null !== kF && (null === (FF = xF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }))
      }), [kF]);
      const aF = (FF, cF) => {
        const IF = document.activeElement === bF.current || CF.current;
        zF(!0), QF(null), FF.then((FF => {
          JF.current && (zF(!1), CF.current = IF, cF(FF))
        }))
      };
      (0, KF.useEffect)((() => {
        var FF, cF;
        OF.c.get("isTouchScreen") || (null === (FF = bF.current) || void 0 === FF || FF.focus(), null === (cF = bF.current) || void 0 === cF || cF.select())
      }), []);
      const qF = () => {
          (0, oF.k)(BF.current), FF()
        },
        PF = (FF, cF) => {
          var IF, KF;
          if (MF.current === FF) return BF.current = null !== (IF = null === (KF = DF.current) || void 0 === KF ? void 0 : KF.outcome) && void 0 !== IF ? IF : "SG", void qF();
          MF.current = FF, QF(cF)
        },
        TF = FF => "refused" === FF.outcome ? FF.message : cF((0, UF.f)(FF.failure)),
        dF = FF => !(FF.length >= HF.i) && (QF({
          kind: "error",
          message: cF("homePage:changeNameMinLengthError", {
            length: HF.i
          })
        }), !0),
        XF = FF => {
          var KF, sF, AF;
          FF.toLowerCase() !== (null === (KF = null !== (sF = null === (AF = DF.current) || void 0 === AF ? void 0 : AF.name) && void 0 !== sF ? sF : uF) || void 0 === KF ? void 0 : KF.toLowerCase()) ? dF(FF) || aF((0, UF.b)(IF, FF), (IF => {
            "taken" !== IF.outcome ? "refused" !== IF.outcome && "failed" !== IF.outcome ? IF.name !== FF ? (BF.current = "suffixed", DF.current = {
              name: IF.name,
              outcome: BF.current
            }, LF(IF.name), QF({
              kind: "suffixed",
              taken: FF,
              name: IF.name
            })) : qF() : PF(FF, {
              kind: "error",
              message: TF(IF)
            }) : PF(FF, {
              kind: "error",
              message: cF("homePage:onboardingNameAllTaken")
            })
          })) : qF()
        };
      (0, KF.useEffect)((() => {
        if (!YF || null !== uF || !fF.current) return;
        const FF = setTimeout((() => {
          fF.current = !1, zF(!1), PF(eF, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(FF)
        }
      }), [YF, uF]), (0, KF.useEffect)((() => {
        if (null === uF) return;
        const FF = SF.current && "SG" === BF.current && IF.isLoggedIn();
        SF.current = !1, MF.current = null, "noAccount" === (null === kF || void 0 === kF ? void 0 : kF.kind) && QF(null), FF && LF(uF), fF.current && (fF.current = !1, zF(!1), XF(FF ? uF : eF))
      }), [uF]);
      const yF = "error" === (null === kF || void 0 === kF ? void 0 : kF.kind) ? kF.message : "noAccount" === (null === kF || void 0 === kF ? void 0 : kF.kind) ? cF("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, pF.jsxs)("div", {
          className: "OnboardingNameField",
          ref: xF,
          children: [(0, pF.jsx)("div", {
            className: "OnboardingSubtitle",
            children: cF("general:name")
          }), null === eF && (0, pF.jsx)(hF.b, {}), null !== eF && (0, pF.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, pF.jsx)(mF.b, {
              className: "OnboardingNameInput",
              ariaLabel: cF("general:name"),
              maxLength: HF.g,
              defaultValue: eF,
              domRef: bF,
              forcedText: YF ? eF : null,
              onEnter: () => {
                var FF;
                null === (FF = bF.current) || void 0 === FF || FF.blur()
              },
              onValueChange: FF => {
                const IF = (0, HF.p)(FF);
                IF !== FF && bF.current && (bF.current.value = IF), QF(IF !== FF ? {
                  kind: "error",
                  message: cF("homePage:nameCharacters")
                } : null), IF !== eF && (BF.current = "changed"), GF(IF)
              }
            }), (0, pF.jsx)(iF.e, {
              className: "OnboardingRandomName",
              ariaLabel: cF("homePage:onboardingRandomName"),
              disabled: YF,
              onClick: () => {
                (() => {
                  if (QF(null), null === uF || IF.isLoggedIn()) return LF((0, HF.e)()), void(BF.current = "rolled");
                  aF((0, UF.j)(IF), (FF => {
                    var cF, KF;
                    if ("refused" === FF.outcome || "failed" === FF.outcome) return LF(IF.getPlayerName()), BF.current = null !== (cF = null === (KF = DF.current) || void 0 === KF ? void 0 : KF.outcome) && void 0 !== cF ? cF : "SG", void QF({
                      kind: "error",
                      message: TF(FF)
                    });
                    BF.current = "rolled", DF.current = {
                      name: FF.name,
                      outcome: "rolled"
                    }, LF(FF.name)
                  }))
                })()
              },
              children: (0, pF.jsx)(RF.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === kF || void 0 === kF ? void 0 : kF.kind) && (0, pF.jsx)("div", {
            className: "OnboardingNameNote",
            children: cF("homePage:onboardingNameSuffixed", {
              taken: kF.taken,
              name: kF.name
            })
          }), null !== yF && (0, pF.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: yF
          })]
        }),
        submit: () => {
          if (!YF && null !== eF) {
            if (null === uF) {
              if (dF(eF)) return;
              return CF.current = document.activeElement === bF.current, fF.current = !0, zF(!0), void QF(null)
            }
            XF(eF)
          }
        },
        busy: YF,
        ready: null !== eF
      }
    }

    function ZF(FF) {
      return FF < 500
    }

    function jF() {
      const FF = {
          finished: !1,
          signIn: !1
        },
        cF = {
          press: null
        };
      return AF.NotificationProvider.showCustomPopup({
        body: IF => (0, pF.jsx)(NF, {
          onFinish: cF => {
            FF.finished || ((0, oF.f)(), cF && (0, oF.t)(), FF.finished = !0, FF.signIn = cF, IF())
          },
          doneRef: cF
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var FF;
          null === (FF = cF.press) || void 0 === FF || FF.call(cF)
        },
        onClose: () => {
          FF.finished || (0, oF.c)(), FF.signIn && (0, uF.f)()
        }
      })
    }

    function NF(FF) {
      let {
        onFinish: cF,
        doneRef: IF
      } = FF;
      const {
        t: AF
      } = (0, sF.F)(), [uF, rF] = (0, KF.useState)(!1), GF = (0, KF.useRef)(!1), kF = nF((() => {
        cF(GF.current)
      })), QF = FF => {
        GF.current = FF, rF(FF), kF.submit()
      };
      (0, KF.useEffect)((() => {
        !kF.busy && uF && rF(!1)
      }), [kF.busy, uF]);
      const YF = kF.busy ? uF ? "signIn" : "done" : null,
        zF = FF => ({
          loading: YF === FF,
          disabled: !kF.ready || null !== YF && YF !== FF
        }),
        BF = kF.ready && !kF.busy ? () => {
          QF(!1)
        } : null,
        JF = function() {
          const FF = "one_screen_signin" === TF.b.onboarding_popup_v1 && (0, dF.isMobileApp)(),
            [cF, IF] = (0, KF.useState)(!1),
            sF = (0, VF.c)();
          (0, KF.useEffect)((() => {
            FF && (0, XF.d)().then((FF => {
              sF.current && IF(FF)
            }))
          }), [FF, sF]);
          const {
            userContext: AF,
            isUserContextUpdating: uF
          } = (0, tF.e)(), [iF, bF] = (0, KF.useState)(!uF);
          (0, KF.useEffect)((() => {
            uF || bF(!0)
          }), [uF]);
          const rF = FF && cF && iF && !AF.isLoggedIn(),
            GF = (0, KF.useRef)(!1);
          return (0, KF.useEffect)((() => {
            rF && !GF.current && (GF.current = !0, (0, oF.r)())
          }), [rF]), rF
        }(),
        SF = () => {
          QF(!0)
        };
      (0, KF.useEffect)((() => (IF.press = BF, () => {
        IF.press = null
      })));
      const [RF, fF] = (0, KF.useState)(!1), eF = (0, bF.s)(((FF, cF) => ZF(cF))), DF = () => {
        fF(!RF)
      };
      return (0, KF.useEffect)((() => {
        (0, oF.n)()
      }), []), (0, pF.jsxs)("div", {
        className: "Onboarding",
        children: [(0, pF.jsx)("div", {
          className: "OnboardingTitle",
          children: AF("homePage:onboardingTitle")
        }), (0, pF.jsxs)("div", {
          className: "OnboardingBody",
          children: [kF.field, (0, pF.jsx)(PF, {
            moreOptions: RF,
            onToggleMoreOptions: DF,
            moreOptionsBelowPresets: !eF
          })]
        }), JF && !eF && (0, pF.jsx)(lF, {
          ...zF("signIn"),
          onPress: SF
        }), (0, pF.jsxs)("div", {
          className: "OnboardingFooter",
          children: [eF && (0, pF.jsx)(MF, {
            open: RF,
            onToggle: DF
          }), JF && eF && (0, pF.jsx)(yF, {
            ...zF("signIn"),
            onPress: SF,
            withIcon: !0
          }), (0, pF.jsx)(iF.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...zF("done"),
            onClick: () => {
              QF(!1)
            },
            children: AF("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36580: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(2300),
      sF = IF(1756);
    const AF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(FF, cF) {
        FF !== this.userContext && this.sendHeld(), this.userContext = FF;
        for (const [KF, sF] of cF) this.pending.set(KF, sF);
        if (null !== this.timer) return;
        const IF = this.lastSentAt + 1100 - Date.now();
        IF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), IF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const cF = Array.from(this.pending, (FF => {
          let [cF, IF] = FF;
          return {
            HI: cF,
            OI: IF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sF.d.updateCosmetics(FF, cF).catch((FF => {
          console.error("Failed to update cosmetics", FF)
        }))
      }
    };

    function uF(FF, cF) {
      for (const [IF, KF] of cF) FF.setPlayerCosmetics(IF, KF);
      if (null === KF.gameBridge.latest("connectedGame").websocketUrl) AF.save(FF, cF);
      else
        for (const [IF, sF] of cF) KF.gameBridge.send("updateMyCosmetic", {
          HI: IF,
          OI: sF
        })
    }
  },
  36305: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => SF,
      f: () => oF,
      i: () => zF,
      j: () => YF
    });
    var KF = IF(727),
      sF = IF(1467),
      AF = IF(1400),
      uF = IF(1322),
      iF = IF(2025);
    const bF = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function oF(FF) {
      return bF[FF]
    }

    function rF(FF) {
      return (0, iF.e)(FF) ? "outdated" : FF instanceof KF.d ? 429 === FF.httpCode ? "busy" : "server" : "offline"
    }

    function GF(FF, cF, IF) {
      return (0, uF.postJsonWithMetricsCookiesAndJsonResponse)(`${AF.clientSideServerUrls.indexUrl}${cF}`, IF, {
        retries: 3
      }, FF.getMetricsCookies()).catch((FF => (console.error("Bad response from the server when trying to change name:", cF, FF), {
        outcome: "failed",
        failure: rF(FF)
      })))
    }

    function kF(FF) {
      return "outcome" in FF && "failed" === FF.outcome
    }

    function QF(FF) {
      return console.error("Error when trying to get with new name from DB", FF), {
        outcome: "refused",
        message: FF
      }
    }
    async function YF(FF) {
      const cF = await GF(FF, "/index/name/random", {});
      return kF(cF) ? cF : "err" in cF ? QF(cF.err) : (FF.setPlayerName(cF.name), {
        outcome: "changed",
        name: cF.name
      })
    }
    async function zF(FF, cF) {
      const IF = await GF(FF, "/index/name/update", {
        name: cF
      });
      return kF(IF) ? IF : "err" in IF ? QF(IF.err) : IF.nameExists ? {
        outcome: "taken"
      } : (FF.setPlayerName(cF), {
        outcome: "changed",
        name: cF
      })
    }

    function BF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const KF = 1 === cF ? 1 : 10 ** (cF - 1),
        AF = String(KF + Math.floor(IF() * (10 ** cF - KF)));
      return `${FF.slice(0,sF.g-cF)}${AF}`
    }
    const JF = [1, 2, 3, 4];
    async function SF(FF, cF) {
      const IF = await zF(FF, cF);
      if ("taken" !== IF.outcome) return IF;
      for (const KF of JF) {
        const IF = BF(cF, KF),
          sF = await zF(FF, IF);
        if ("taken" !== sF.outcome) return sF
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);