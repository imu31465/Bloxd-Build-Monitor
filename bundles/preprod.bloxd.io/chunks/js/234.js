export const id = 234;
export const ids = [234];
export const modules = {
  38701: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      isMoreOptionsInFooter: () => SF,
      showOnboardingPopup: () => wF
    });
    var HF = pF(51),
      oF = pF(1314),
      vF = pF(1571),
      WF = pF(2403),
      tF = pF(1665),
      KF = pF(861),
      zF = pF(5378),
      CF = pF(1777),
      qF = pF(362),
      gF = pF(1775),
      iF = pF(3232),
      lF = pF(1233),
      sF = pF.n(lF),
      ZF = pF(1252),
      yF = pF(36146),
      JF = pF(3447),
      RF = pF(5120),
      DF = pF(1247),
      hF = pF(1550),
      bF = pF(1429);
    const OF = "OnboardingMorePanel";

    function YF(FF) {
      let {
        open: jF,
        onToggle: pF
      } = FF;
      const {
        t: HF
      } = (0, oF.C)();
      return (0, bF.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": jF,
        "aria-controls": jF ? OF : void 0,
        onClick: () => {
          jF || (0, zF.l)("more"), pF()
        },
        children: [HF("homePage:onboardingMoreOptions"), (0, bF.jsx)(hF.e, {
          name: jF ? "caret-up" : "caret-down"
        })]
      })
    }
    const XF = Object.entries(CF.c).filter((FF => {
      let [, jF] = FF;
      return "default" === jF.cosmeticPack
    }));

    function QF(FF) {
      return gF.c.default.colourGroups[FF].colours.map(((FF, jF) => {
        let {
          rbg: pF,
          order: HF
        } = FF;
        return {
          rbg: pF,
          order: HF,
          index: jF
        }
      })).sort(((FF, jF) => FF.order - jF.order))
    }
    const mF = QF("eyes"),
      IF = QF("skin");

    function MF(FF, jF) {
      var pF;
      if (void 0 === jF || "default" !== (null === (pF = (0, iF.i)(FF, jF)) || void 0 === pF ? void 0 : pF.cosmeticPack)) return null;
      const HF = (0, iF.g)(jF);
      return HF && [HF[0], Number(HF[1])]
    }

    function TF(FF, jF, pF) {
      return `${FF}_${jF}_${pF}`
    }

    function LF(FF) {
      let {
        label: jF,
        colours: pF,
        picked: HF,
        onPick: vF
      } = FF;
      const {
        t: WF
      } = (0, oF.C)();
      return (0, bF.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, bF.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: jF
        }), (0, bF.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": jF,
          children: pF.map(((FF, jF) => {
            let {
              rbg: pF,
              index: oF
            } = FF;
            return (0, bF.jsx)("button", {
              type: "button",
              className: sF()("OnboardingSwatch", {
                OnboardingSwatchSelected: oF === HF
              }),
              style: {
                backgroundColor: `rgb(${pF.join(",")})`
              },
              role: "radio",
              "aria-checked": oF === HF,
              "aria-label": WF("homePage:onboardingColour", {
                number: jF + 1
              }),
              onClick: () => {
                vF(oF)
              }
            }, oF)
          }))
        })]
      })
    }

    function xF(FF) {
      let {
        moreOptions: jF,
        onToggleMoreOptions: pF,
        moreOptionsBelowPresets: vF
      } = FF;
      const {
        t: WF
      } = (0, oF.C)(), {
        userContext: tF,
        isUserContextUpdating: KF
      } = (0, DF.c)(), [, CF] = (0, HF.useReducer)((FF => FF + 1), 0), gF = (0, HF.useRef)({}), iF = (0, HF.useRef)(null), lF = (0, HF.useRef)({}), hF = (0, RF.b)(), QF = {
        ...tF.getPlayerCosmetics(),
        ...iF.current
      }, xF = (0, HF.useRef)(null);
      (0, HF.useEffect)((() => {
        var FF;
        jF && (null === (FF = xF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }))
      }), [jF]);
      const fF = (FF, jF) => {
          (0, yF.d)(FF, Object.entries(jF)), hF.current ? CF() : FF.publishUpdateIfCurrent()
        },
        aF = function(FF) {
          let {
            isDefault: jF = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const pF = {
            ...!KF && tF.isLoggedIn() ? lF.current : iF.current,
            ...FF
          };
          if (!KF) return iF.current = null, lF.current = {}, void fF(tF, pF);
          iF.current = pF, jF || (lF.current = {
            ...lF.current,
            ...FF
          }), CF(), ZF.userContextManager.getCurrentUserContext().then((FF => {
            if (iF.current !== pF) return;
            iF.current = null;
            const jF = lF.current;
            lF.current = {};
            const HF = FF.isLoggedIn() ? jF : pF;
            0 !== Object.keys(HF).length ? fF(FF, HF) : hF.current && CF()
          })).catch((FF => {
            console.warn("Couldn't put on the onboarding look held for the account", FF), iF.current === pF && (iF.current = null, lF.current = {}, hF.current && CF())
          }))
        },
        VF = (0, HF.useRef)(!1);
      (0, HF.useEffect)((() => {
        VF.current || (VF.current = !0, !KF && tF.isLoggedIn() || aF((0, qF.hc)(XF)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, HF.useEffect)((() => () => {
        tF.publishUpdateIfCurrent()
      }), [tF]);
      const EF = MF("eyes", QF.eyes),
        dF = MF("skin", QF.skin);
      return (0, bF.jsxs)(bF.Fragment, {
        children: [(0, bF.jsx)("div", {
          className: "OnboardingPresets",
          children: XF.map(((FF, jF) => {
            let [pF, {
              cosmetics: HF
            }] = FF;
            const oF = function(FF, jF) {
              return Object.entries(jF).every((jF => {
                let [pF, HF] = jF;
                return "skin" === pF || ("eyes" === pF ? (null === (oF = MF("eyes", FF.eyes)) || void 0 === oF ? void 0 : oF[0]) === (null === (vF = MF("eyes", HF)) || void 0 === vF ? void 0 : vF[0]) : FF[pF] === HF);
                var oF, vF
              }))
            }(QF, HF);
            return (0, bF.jsx)("button", {
              type: "button",
              className: sF()("OnboardingPreset", {
                OnboardingPresetSelected: oF
              }),
              "aria-label": WF("homePage:onboardingPreset", {
                number: jF + 1
              }),
              "aria-pressed": oF,
              onClick: () => {
                (0, zF.l)(`preset.${pF}`);
                const {
                  eyes: FF,
                  skin: jF
                } = gF.current;
                aF({
                  ...HF,
                  ...void 0 !== FF && {
                    eyes: TF("eyes", MF("eyes", HF.eyes)[0], FF)
                  },
                  ...void 0 !== jF && {
                    skin: TF("skin", "0", jF)
                  }
                })
              },
              children: (0, bF.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${pF}_preview.png)`
                }
              })
            }, pF)
          }))
        }), vF && (0, bF.jsx)(YF, {
          open: jF,
          onToggle: pF
        }), jF && (0, bF.jsxs)("div", {
          ref: xF,
          id: OF,
          className: "OnboardingMore",
          children: [(0, bF.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, bF.jsx)(JF.d, {
              cosmetics: QF
            })
          }), (0, bF.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, bF.jsx)(LF, {
              label: WF("homePage:onboardingEyeColour"),
              colours: mF,
              picked: null === EF || void 0 === EF ? void 0 : EF[1],
              onPick: FF => {
                var jF;
                (0, zF.l)("eyes"), gF.current.eyes = FF, aF({
                  eyes: TF("eyes", null !== (jF = null === EF || void 0 === EF ? void 0 : EF[0]) && void 0 !== jF ? jF : "0", FF)
                })
              }
            }), (0, bF.jsx)(LF, {
              label: WF("homePage:onboardingSkinColour"),
              colours: IF,
              picked: null === dF || void 0 === dF ? void 0 : dF[1],
              onPick: FF => {
                (0, zF.l)("skin"), gF.current.skin = FF, aF({
                  skin: TF("skin", "0", FF)
                })
              }
            })]
          })]
        })]
      })
    }
    var fF = pF(271),
      aF = pF(84),
      VF = pF(2392);

    function EF(FF) {
      let {
        disabled: jF,
        loading: pF,
        onPress: HF,
        withIcon: vF
      } = FF;
      const {
        t: WF
      } = (0, oF.C)();
      return (0, bF.jsxs)(tF.f, {
        className: "OnboardingSignInButton",
        disabled: jF,
        loading: pF,
        onClick: HF,
        children: [vF && (0, bF.jsx)(hF.e, {
          name: "user"
        }), WF("appPrompts:signInAction")]
      })
    }

    function dF(FF) {
      const {
        t: jF
      } = (0, oF.C)();
      return (0, bF.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, bF.jsx)(hF.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, bF.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, bF.jsx)("span", {
            children: jF("appPrompts:signInTitle")
          }), (0, bF.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: jF("appPrompts:optional")
          })]
        }), (0, bF.jsx)(EF, {
          ...FF,
          withIcon: !1
        })]
      })
    }
    var nF = pF(1404),
      BF = pF(20),
      AF = pF(35923),
      UF = pF(1545),
      eF = pF(1920);

    function GF(FF) {
      const {
        t: jF
      } = (0, oF.C)(), {
        userContext: pF,
        isUserContextUpdating: vF
      } = (0, DF.c)(), WF = vF ? null : pF.getPlayerName(), KF = (0, HF.useRef)(null), [CF, qF] = (0, HF.useState)((() => null === WF ? (0, nF.d)() : null)), [gF, iF] = (0, HF.useState)(null), [lF, sF] = (0, HF.useState)(!1), ZF = (0, HF.useRef)("Wq"), yF = (0, RF.b)(), JF = (0, HF.useRef)(null !== CF), OF = (0, HF.useRef)(!1), YF = (0, HF.useRef)(null), XF = null !== CF && void 0 !== CF ? CF : WF, QF = (0, HF.useRef)(null), mF = FF => {
        KF.current && (KF.current.value = FF), qF(FF)
      }, IF = (0, HF.useRef)(!1);
      (0, HF.useEffect)((() => {
        var FF, jF;
        !lF && IF.current && (IF.current = !1, null === (FF = KF.current) || void 0 === FF || FF.focus(), null === (jF = KF.current) || void 0 === jF || jF.select())
      }), [lF]);
      const MF = (0, HF.useRef)(null);
      (0, HF.useEffect)((() => {
        var FF;
        null !== gF && (null === (FF = MF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        }))
      }), [gF]);
      const TF = (FF, jF) => {
        const pF = document.activeElement === KF.current || IF.current;
        sF(!0), iF(null), FF.then((FF => {
          yF.current && (sF(!1), IF.current = pF, jF(FF))
        }))
      };
      (0, HF.useEffect)((() => {
        var FF, jF;
        BF.e.get("isTouchScreen") || (null === (FF = KF.current) || void 0 === FF || FF.focus(), null === (jF = KF.current) || void 0 === jF || jF.select())
      }), []);
      const LF = () => {
          (0, zF.m)(ZF.current), FF()
        },
        xF = (FF, jF) => {
          var pF, HF;
          if (YF.current === FF) return ZF.current = null !== (pF = null === (HF = QF.current) || void 0 === HF ? void 0 : HF.outcome) && void 0 !== pF ? pF : "Wq", void LF();
          YF.current = FF, iF(jF)
        },
        fF = FF => "refused" === FF.outcome ? FF.message : jF((0, AF.i)(FF.failure)),
        aF = FF => !(FF.length >= nF.k) && (iF({
          kind: "error",
          message: jF("homePage:changeNameMinLengthError", {
            length: nF.k
          })
        }), !0),
        VF = FF => {
          var HF, oF, vF;
          FF.toLowerCase() !== (null === (HF = null !== (oF = null === (vF = QF.current) || void 0 === vF ? void 0 : vF.name) && void 0 !== oF ? oF : WF) || void 0 === HF ? void 0 : HF.toLowerCase()) ? aF(FF) || TF((0, AF.e)(pF, FF), (pF => {
            "taken" !== pF.outcome ? "refused" !== pF.outcome && "failed" !== pF.outcome ? pF.name !== FF ? (ZF.current = "suffixed", QF.current = {
              name: pF.name,
              outcome: ZF.current
            }, mF(pF.name), iF({
              kind: "suffixed",
              taken: FF,
              name: pF.name
            })) : LF() : xF(FF, {
              kind: "error",
              message: fF(pF)
            }) : xF(FF, {
              kind: "error",
              message: jF("homePage:onboardingNameAllTaken")
            })
          })) : LF()
        };
      (0, HF.useEffect)((() => {
        if (!lF || null !== WF || !OF.current) return;
        const FF = setTimeout((() => {
          OF.current = !1, sF(!1), xF(XF, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(FF)
        }
      }), [lF, WF]), (0, HF.useEffect)((() => {
        if (null === WF) return;
        const FF = JF.current && "Wq" === ZF.current && pF.isLoggedIn();
        JF.current = !1, YF.current = null, "noAccount" === (null === gF || void 0 === gF ? void 0 : gF.kind) && iF(null), FF && mF(WF), OF.current && (OF.current = !1, sF(!1), VF(FF ? WF : XF))
      }), [WF]);
      const EF = "error" === (null === gF || void 0 === gF ? void 0 : gF.kind) ? gF.message : "noAccount" === (null === gF || void 0 === gF ? void 0 : gF.kind) ? jF("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, bF.jsxs)("div", {
          className: "OnboardingNameField",
          ref: MF,
          children: [(0, bF.jsx)("div", {
            className: "OnboardingSubtitle",
            children: jF("general:name")
          }), null === XF && (0, bF.jsx)(UF.b, {}), null !== XF && (0, bF.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, bF.jsx)(eF.e, {
              className: "OnboardingNameInput",
              ariaLabel: jF("general:name"),
              maxLength: nF.g,
              defaultValue: XF,
              domRef: KF,
              forcedText: lF ? XF : null,
              onEnter: () => {
                var FF;
                null === (FF = KF.current) || void 0 === FF || FF.blur()
              },
              onValueChange: FF => {
                const pF = (0, nF.p)(FF);
                pF !== FF && KF.current && (KF.current.value = pF), iF(pF !== FF ? {
                  kind: "error",
                  message: jF("homePage:nameCharacters")
                } : null), pF !== XF && (ZF.current = "changed"), qF(pF)
              }
            }), (0, bF.jsx)(tF.f, {
              className: "OnboardingRandomName",
              ariaLabel: jF("homePage:onboardingRandomName"),
              disabled: lF,
              onClick: () => {
                (() => {
                  if (iF(null), null === WF || pF.isLoggedIn()) return mF((0, nF.d)()), void(ZF.current = "rolled");
                  TF((0, AF.k)(pF), (FF => {
                    var jF, HF;
                    if ("refused" === FF.outcome || "failed" === FF.outcome) return mF(pF.getPlayerName()), ZF.current = null !== (jF = null === (HF = QF.current) || void 0 === HF ? void 0 : HF.outcome) && void 0 !== jF ? jF : "Wq", void iF({
                      kind: "error",
                      message: fF(FF)
                    });
                    ZF.current = "rolled", QF.current = {
                      name: FF.name,
                      outcome: "rolled"
                    }, mF(FF.name)
                  }))
                })()
              },
              children: (0, bF.jsx)(hF.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === gF || void 0 === gF ? void 0 : gF.kind) && (0, bF.jsx)("div", {
            className: "OnboardingNameNote",
            children: jF("homePage:onboardingNameSuffixed", {
              taken: gF.taken,
              name: gF.name
            })
          }), null !== EF && (0, bF.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: EF
          })]
        }),
        submit: () => {
          if (!lF && null !== XF) {
            if (null === WF) {
              if (aF(XF)) return;
              return IF.current = document.activeElement === KF.current, OF.current = !0, sF(!0), void iF(null)
            }
            VF(XF)
          }
        },
        busy: lF,
        ready: null !== XF
      }
    }

    function SF(FF) {
      return FF < 500
    }

    function wF() {
      const FF = {
          finished: !1,
          signIn: !1
        },
        jF = {
          press: null
        };
      return vF.NotificationProvider.showCustomPopup({
        body: pF => (0, bF.jsx)(cF, {
          onFinish: jF => {
            FF.finished || ((0, zF.h)(), jF && (0, zF.v)(), FF.finished = !0, FF.signIn = jF, pF())
          },
          doneRef: jF
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var FF;
          null === (FF = jF.press) || void 0 === FF || FF.call(jF)
        },
        onClose: () => {
          FF.finished || (0, zF.g)(), FF.signIn && (0, WF.c)()
        }
      })
    }

    function cF(FF) {
      let {
        onFinish: jF,
        doneRef: pF
      } = FF;
      const {
        t: vF
      } = (0, oF.C)(), [WF, CF] = (0, HF.useState)(!1), qF = (0, HF.useRef)(!1), gF = GF((() => {
        jF(qF.current)
      })), iF = FF => {
        qF.current = FF, CF(FF), gF.submit()
      };
      (0, HF.useEffect)((() => {
        !gF.busy && WF && CF(!1)
      }), [gF.busy, WF]);
      const lF = gF.busy ? WF ? "signIn" : "done" : null,
        sF = FF => ({
          loading: lF === FF,
          disabled: !gF.ready || null !== lF && lF !== FF
        }),
        ZF = gF.ready && !gF.busy ? () => {
          iF(!1)
        } : null,
        yF = function() {
          const FF = "one_screen_signin" === fF.d.onboarding_popup_v1 && (0, aF.isMobileApp)(),
            [jF, pF] = (0, HF.useState)(!1),
            oF = (0, RF.b)();
          (0, HF.useEffect)((() => {
            FF && (0, VF.d)().then((FF => {
              oF.current && pF(FF)
            }))
          }), [FF, oF]);
          const {
            userContext: vF,
            isUserContextUpdating: WF
          } = (0, DF.c)(), [tF, KF] = (0, HF.useState)(!WF);
          (0, HF.useEffect)((() => {
            WF || KF(!0)
          }), [WF]);
          const CF = FF && jF && tF && !vF.isLoggedIn(),
            qF = (0, HF.useRef)(!1);
          return (0, HF.useEffect)((() => {
            CF && !qF.current && (qF.current = !0, (0, zF.r)())
          }), [CF]), CF
        }(),
        JF = () => {
          iF(!0)
        };
      (0, HF.useEffect)((() => (pF.press = ZF, () => {
        pF.press = null
      })));
      const [hF, OF] = (0, HF.useState)(!1), XF = (0, KF.p)(((FF, jF) => SF(jF))), QF = () => {
        OF(!hF)
      };
      return (0, HF.useEffect)((() => {
        (0, zF.q)()
      }), []), (0, bF.jsxs)("div", {
        className: "Onboarding",
        children: [(0, bF.jsx)("div", {
          className: "OnboardingTitle",
          children: vF("homePage:onboardingTitle")
        }), (0, bF.jsxs)("div", {
          className: "OnboardingBody",
          children: [gF.field, (0, bF.jsx)(xF, {
            moreOptions: hF,
            onToggleMoreOptions: QF,
            moreOptionsBelowPresets: !XF
          })]
        }), yF && !XF && (0, bF.jsx)(dF, {
          ...sF("signIn"),
          onPress: JF
        }), (0, bF.jsxs)("div", {
          className: "OnboardingFooter",
          children: [XF && (0, bF.jsx)(YF, {
            open: hF,
            onToggle: QF
          }), yF && XF && (0, bF.jsx)(EF, {
            ...sF("signIn"),
            onPress: JF,
            withIcon: !0
          }), (0, bF.jsx)(tF.l, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...sF("done"),
            onClick: () => {
              iF(!1)
            },
            children: vF("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36146: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(2223),
      oF = pF(1712);
    const vF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(FF, jF) {
        FF !== this.userContext && this.sendHeld(), this.userContext = FF;
        for (const [HF, oF] of jF) this.pending.set(HF, oF);
        if (null !== this.timer) return;
        const pF = this.lastSentAt + 1100 - Date.now();
        pF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), pF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const jF = Array.from(this.pending, (FF => {
          let [jF, pF] = FF;
          return {
            Vv: jF,
            Ev: pF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), oF.e.updateCosmetics(FF, jF).catch((FF => {
          console.error("Failed to update cosmetics", FF)
        }))
      }
    };

    function WF(FF, jF) {
      for (const [pF, HF] of jF) FF.setPlayerCosmetics(pF, HF);
      if (null === HF.gameBridge.latest("connectedGame").websocketUrl) vF.save(FF, jF);
      else
        for (const [pF, oF] of jF) HF.gameBridge.send("updateMyCosmetic", {
          Vv: pF,
          Ev: oF
        })
    }
  },
  35923: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => JF,
      i: () => zF,
      j: () => sF,
      k: () => lF
    });
    var HF = pF(147),
      oF = pF(1404),
      vF = pF(1324),
      WF = pF(1252),
      tF = pF(2002);
    const KF = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function zF(FF) {
      return KF[FF]
    }

    function CF(FF) {
      return (0, tF.e)(FF) ? "outdated" : FF instanceof HF.e ? 429 === FF.httpCode ? "busy" : "server" : "offline"
    }

    function qF(FF, jF, pF) {
      return (0, WF.postJsonWithMetricsCookiesAndJsonResponse)(`${vF.clientSideServerUrls.indexUrl}${jF}`, pF, {
        retries: 3
      }, FF.getMetricsCookies()).catch((FF => (console.error("Bad response from the server when trying to change name:", jF, FF), {
        outcome: "failed",
        failure: CF(FF)
      })))
    }

    function gF(FF) {
      return "outcome" in FF && "failed" === FF.outcome
    }

    function iF(FF) {
      return console.error("Error when trying to get with new name from DB", FF), {
        outcome: "refused",
        message: FF
      }
    }
    async function lF(FF) {
      const jF = await qF(FF, "/index/name/random", {});
      return gF(jF) ? jF : "err" in jF ? iF(jF.err) : (FF.setPlayerName(jF.name), {
        outcome: "changed",
        name: jF.name
      })
    }
    async function sF(FF, jF) {
      const pF = await qF(FF, "/index/name/update", {
        name: jF
      });
      return gF(pF) ? pF : "err" in pF ? iF(pF.err) : pF.nameExists ? {
        outcome: "taken"
      } : (FF.setPlayerName(jF), {
        outcome: "changed",
        name: jF
      })
    }

    function ZF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const HF = 1 === jF ? 1 : 10 ** (jF - 1),
        vF = String(HF + Math.floor(pF() * (10 ** jF - HF)));
      return `${FF.slice(0,oF.g-jF)}${vF}`
    }
    const yF = [1, 2, 3, 4];
    async function JF(FF, jF) {
      const pF = await sF(FF, jF);
      if ("taken" !== pF.outcome) return pF;
      for (const HF of yF) {
        const pF = ZF(jF, HF),
          oF = await sF(FF, pF);
        if ("taken" !== oF.outcome) return oF
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);