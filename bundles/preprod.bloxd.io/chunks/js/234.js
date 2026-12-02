export const id = 234;
export const ids = [234];
export const modules = {
  39190: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      isMoreOptionsInFooter: () => NV,
      showOnboardingPopup: () => RV
    });
    var tV = PV(70),
      pV = PV(1338),
      fV = PV(1634),
      IV = PV(2552),
      SV = PV(1736),
      gV = PV(888),
      jV = PV(5553),
      ZV = PV(1850),
      cV = PV(411),
      bV = PV(1845),
      kV = PV(3413),
      LV = PV(1250),
      TV = PV.n(LV),
      wV = PV(1272),
      nV = PV(36532),
      eV = PV(3633),
      sV = PV(2609),
      YV = PV(1270),
      UV = PV(1596),
      CV = PV(1452);
    const lV = "OnboardingMorePanel";

    function EV(VV) {
      let {
        open: XV,
        onToggle: PV
      } = VV;
      const {
        t: tV
      } = (0, pV.F)();
      return (0, CV.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": XV,
        "aria-controls": XV ? lV : void 0,
        onClick: () => {
          XV || (0, jV.n)("more"), PV()
        },
        children: [tV("homePage:onboardingMoreOptions"), (0, CV.jsx)(UV.e, {
          name: XV ? "caret-up" : "caret-down"
        })]
      })
    }
    const OV = Object.entries(ZV.c).filter((VV => {
      let [, XV] = VV;
      return "default" === XV.cosmeticPack
    }));

    function FV(VV) {
      return bV.e.default.colourGroups[VV].colours.map(((VV, XV) => {
        let {
          rbg: PV,
          order: tV
        } = VV;
        return {
          rbg: PV,
          order: tV,
          index: XV
        }
      })).sort(((VV, XV) => VV.order - XV.order))
    }
    const KV = FV("eyes"),
      rV = FV("skin");

    function WV(VV, XV) {
      var PV;
      if (void 0 === XV || "default" !== (null === (PV = (0, kV.o)(VV, XV)) || void 0 === PV ? void 0 : PV.cosmeticPack)) return null;
      const tV = (0, kV.k)(XV);
      return tV && [tV[0], Number(tV[1])]
    }

    function dV(VV, XV, PV) {
      return `${VV}_${XV}_${PV}`
    }

    function aV(VV) {
      let {
        label: XV,
        colours: PV,
        picked: tV,
        onPick: fV
      } = VV;
      const {
        t: IV
      } = (0, pV.F)();
      return (0, CV.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, CV.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: XV
        }), (0, CV.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": XV,
          children: PV.map(((VV, XV) => {
            let {
              rbg: PV,
              index: pV
            } = VV;
            return (0, CV.jsx)("button", {
              type: "button",
              className: TV()("OnboardingSwatch", {
                OnboardingSwatchSelected: pV === tV
              }),
              style: {
                backgroundColor: `rgb(${PV.join(",")})`
              },
              role: "radio",
              "aria-checked": pV === tV,
              "aria-label": IV("homePage:onboardingColour", {
                number: XV + 1
              }),
              onClick: () => {
                fV(pV)
              }
            }, pV)
          }))
        })]
      })
    }

    function iV(VV) {
      let {
        moreOptions: XV,
        onToggleMoreOptions: PV,
        moreOptionsBelowPresets: fV
      } = VV;
      const {
        t: IV
      } = (0, pV.F)(), {
        userContext: SV,
        isUserContextUpdating: gV
      } = (0, YV.d)(), [, ZV] = (0, tV.useReducer)((VV => VV + 1), 0), bV = (0, tV.useRef)({}), kV = (0, tV.useRef)(null), LV = (0, tV.useRef)({}), UV = (0, sV.b)(), FV = {
        ...SV.getPlayerCosmetics(),
        ...kV.current
      }, iV = (0, tV.useRef)(null);
      (0, tV.useEffect)((() => {
        var VV;
        XV && (null === (VV = iV.current) || void 0 === VV || VV.scrollIntoView({
          block: "nearest"
        }))
      }), [XV]);
      const zV = (VV, XV) => {
          (0, nV.b)(VV, Object.entries(XV)), UV.current ? ZV() : VV.publishUpdateIfCurrent()
        },
        uV = function(VV) {
          let {
            isDefault: XV = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const PV = {
            ...!gV && SV.isLoggedIn() ? LV.current : kV.current,
            ...VV
          };
          if (!gV) return kV.current = null, LV.current = {}, void zV(SV, PV);
          kV.current = PV, XV || (LV.current = {
            ...LV.current,
            ...VV
          }), ZV(), wV.userContextManager.getCurrentUserContext().then((VV => {
            if (kV.current !== PV) return;
            kV.current = null;
            const XV = LV.current;
            LV.current = {};
            const tV = VV.isLoggedIn() ? XV : PV;
            0 !== Object.keys(tV).length ? zV(VV, tV) : UV.current && ZV()
          })).catch((VV => {
            console.warn("Couldn't put on the onboarding look held for the account", VV), kV.current === PV && (kV.current = null, LV.current = {}, UV.current && ZV())
          }))
        },
        vV = (0, tV.useRef)(!1);
      (0, tV.useEffect)((() => {
        vV.current || (vV.current = !0, !gV && SV.isLoggedIn() || uV((0, cV.rc)(OV)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, tV.useEffect)((() => () => {
        SV.publishUpdateIfCurrent()
      }), [SV]);
      const DV = WV("eyes", FV.eyes),
        BV = WV("skin", FV.skin);
      return (0, CV.jsxs)(CV.Fragment, {
        children: [(0, CV.jsx)("div", {
          className: "OnboardingPresets",
          children: OV.map(((VV, XV) => {
            let [PV, {
              cosmetics: tV
            }] = VV;
            const pV = function(VV, XV) {
              return Object.entries(XV).every((XV => {
                let [PV, tV] = XV;
                return "skin" === PV || ("eyes" === PV ? (null === (pV = WV("eyes", VV.eyes)) || void 0 === pV ? void 0 : pV[0]) === (null === (fV = WV("eyes", tV)) || void 0 === fV ? void 0 : fV[0]) : VV[PV] === tV);
                var pV, fV
              }))
            }(FV, tV);
            return (0, CV.jsx)("button", {
              type: "button",
              className: TV()("OnboardingPreset", {
                OnboardingPresetSelected: pV
              }),
              "aria-label": IV("homePage:onboardingPreset", {
                number: XV + 1
              }),
              "aria-pressed": pV,
              onClick: () => {
                (0, jV.n)(`preset.${PV}`);
                const {
                  eyes: VV,
                  skin: XV
                } = bV.current;
                uV({
                  ...tV,
                  ...void 0 !== VV && {
                    eyes: dV("eyes", WV("eyes", tV.eyes)[0], VV)
                  },
                  ...void 0 !== XV && {
                    skin: dV("skin", "0", XV)
                  }
                })
              },
              children: (0, CV.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${PV}_preview.png)`
                }
              })
            }, PV)
          }))
        }), fV && (0, CV.jsx)(EV, {
          open: XV,
          onToggle: PV
        }), XV && (0, CV.jsxs)("div", {
          ref: iV,
          id: lV,
          className: "OnboardingMore",
          children: [(0, CV.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, CV.jsx)(eV.b, {
              cosmetics: FV
            })
          }), (0, CV.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, CV.jsx)(aV, {
              label: IV("homePage:onboardingEyeColour"),
              colours: KV,
              picked: null === DV || void 0 === DV ? void 0 : DV[1],
              onPick: VV => {
                var XV;
                (0, jV.n)("eyes"), bV.current.eyes = VV, uV({
                  eyes: dV("eyes", null !== (XV = null === DV || void 0 === DV ? void 0 : DV[0]) && void 0 !== XV ? XV : "0", VV)
                })
              }
            }), (0, CV.jsx)(aV, {
              label: IV("homePage:onboardingSkinColour"),
              colours: rV,
              picked: null === BV || void 0 === BV ? void 0 : BV[1],
              onPick: VV => {
                (0, jV.n)("skin"), bV.current.skin = VV, uV({
                  skin: dV("skin", "0", VV)
                })
              }
            })]
          })]
        })]
      })
    }
    var zV = PV(306),
      uV = PV(112),
      vV = PV(2544);

    function DV(VV) {
      let {
        disabled: XV,
        loading: PV,
        onPress: tV,
        withIcon: fV
      } = VV;
      const {
        t: IV
      } = (0, pV.F)();
      return (0, CV.jsxs)(SV.d, {
        className: "OnboardingSignInButton",
        disabled: XV,
        loading: PV,
        onClick: tV,
        children: [fV && (0, CV.jsx)(UV.e, {
          name: "user"
        }), IV("appPrompts:signInAction")]
      })
    }

    function BV(VV) {
      const {
        t: XV
      } = (0, pV.F)();
      return (0, CV.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, CV.jsx)(UV.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, CV.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, CV.jsx)("span", {
            children: XV("appPrompts:signInTitle")
          }), (0, CV.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: XV("appPrompts:optional")
          })]
        }), (0, CV.jsx)(DV, {
          ...VV,
          withIcon: !1
        })]
      })
    }
    var QV = PV(1427),
      oV = PV(24),
      hV = PV(36299),
      qV = PV(1593),
      GV = PV(1982);

    function JV(VV) {
      const {
        t: XV
      } = (0, pV.F)(), {
        userContext: PV,
        isUserContextUpdating: fV
      } = (0, YV.d)(), IV = fV ? null : PV.getPlayerName(), gV = (0, tV.useRef)(null), [ZV, cV] = (0, tV.useState)((() => null === IV ? (0, QV.d)() : null)), [bV, kV] = (0, tV.useState)(null), [LV, TV] = (0, tV.useState)(!1), wV = (0, tV.useRef)("Pc"), nV = (0, sV.b)(), eV = (0, tV.useRef)(null !== ZV), lV = (0, tV.useRef)(!1), EV = (0, tV.useRef)(null), OV = null !== ZV && void 0 !== ZV ? ZV : IV, FV = (0, tV.useRef)(null), KV = VV => {
        gV.current && (gV.current.value = VV), cV(VV)
      }, rV = (0, tV.useRef)(!1);
      (0, tV.useEffect)((() => {
        var VV, XV;
        !LV && rV.current && (rV.current = !1, null === (VV = gV.current) || void 0 === VV || VV.focus(), null === (XV = gV.current) || void 0 === XV || XV.select())
      }), [LV]);
      const WV = (0, tV.useRef)(null);
      (0, tV.useEffect)((() => {
        var VV;
        null !== bV && (null === (VV = WV.current) || void 0 === VV || VV.scrollIntoView({
          block: "nearest"
        }))
      }), [bV]);
      const dV = (VV, XV) => {
        const PV = document.activeElement === gV.current || rV.current;
        TV(!0), kV(null), VV.then((VV => {
          nV.current && (TV(!1), rV.current = PV, XV(VV))
        }))
      };
      (0, tV.useEffect)((() => {
        var VV, XV;
        oV.b.get("isTouchScreen") || (null === (VV = gV.current) || void 0 === VV || VV.focus(), null === (XV = gV.current) || void 0 === XV || XV.select())
      }), []);
      const aV = () => {
          (0, jV.o)(wV.current), VV()
        },
        iV = (VV, XV) => {
          var PV, tV;
          if (EV.current === VV) return wV.current = null !== (PV = null === (tV = FV.current) || void 0 === tV ? void 0 : tV.outcome) && void 0 !== PV ? PV : "Pc", void aV();
          EV.current = VV, kV(XV)
        },
        zV = VV => "refused" === VV.outcome ? VV.message : XV((0, hV.f)(VV.failure)),
        uV = VV => !(VV.length >= QV.i) && (kV({
          kind: "error",
          message: XV("homePage:changeNameMinLengthError", {
            length: QV.i
          })
        }), !0),
        vV = VV => {
          var tV, pV, fV;
          VV.toLowerCase() !== (null === (tV = null !== (pV = null === (fV = FV.current) || void 0 === fV ? void 0 : fV.name) && void 0 !== pV ? pV : IV) || void 0 === tV ? void 0 : tV.toLowerCase()) ? uV(VV) || dV((0, hV.b)(PV, VV), (PV => {
            "taken" !== PV.outcome ? "refused" !== PV.outcome && "failed" !== PV.outcome ? PV.name !== VV ? (wV.current = "suffixed", FV.current = {
              name: PV.name,
              outcome: wV.current
            }, KV(PV.name), kV({
              kind: "suffixed",
              taken: VV,
              name: PV.name
            })) : aV() : iV(VV, {
              kind: "error",
              message: zV(PV)
            }) : iV(VV, {
              kind: "error",
              message: XV("homePage:onboardingNameAllTaken")
            })
          })) : aV()
        };
      (0, tV.useEffect)((() => {
        if (!LV || null !== IV || !lV.current) return;
        const VV = setTimeout((() => {
          lV.current = !1, TV(!1), iV(OV, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(VV)
        }
      }), [LV, IV]), (0, tV.useEffect)((() => {
        if (null === IV) return;
        const VV = eV.current && "Pc" === wV.current && PV.isLoggedIn();
        eV.current = !1, EV.current = null, "noAccount" === (null === bV || void 0 === bV ? void 0 : bV.kind) && kV(null), VV && KV(IV), lV.current && (lV.current = !1, TV(!1), vV(VV ? IV : OV))
      }), [IV]);
      const DV = "error" === (null === bV || void 0 === bV ? void 0 : bV.kind) ? bV.message : "noAccount" === (null === bV || void 0 === bV ? void 0 : bV.kind) ? XV("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, CV.jsxs)("div", {
          className: "OnboardingNameField",
          ref: WV,
          children: [(0, CV.jsx)("div", {
            className: "OnboardingSubtitle",
            children: XV("general:name")
          }), null === OV && (0, CV.jsx)(qV.d, {}), null !== OV && (0, CV.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, CV.jsx)(GV.c, {
              className: "OnboardingNameInput",
              ariaLabel: XV("general:name"),
              maxLength: QV.e,
              defaultValue: OV,
              domRef: gV,
              forcedText: LV ? OV : null,
              onEnter: () => {
                var VV;
                null === (VV = gV.current) || void 0 === VV || VV.blur()
              },
              onValueChange: VV => {
                const PV = (0, QV.q)(VV);
                PV !== VV && gV.current && (gV.current.value = PV), kV(PV !== VV ? {
                  kind: "error",
                  message: XV("homePage:nameCharacters")
                } : null), PV !== OV && (wV.current = "changed"), cV(PV)
              }
            }), (0, CV.jsx)(SV.d, {
              className: "OnboardingRandomName",
              ariaLabel: XV("homePage:onboardingRandomName"),
              disabled: LV,
              onClick: () => {
                (() => {
                  if (kV(null), null === IV || PV.isLoggedIn()) return KV((0, QV.d)()), void(wV.current = "rolled");
                  dV((0, hV.i)(PV), (VV => {
                    var XV, tV;
                    if ("refused" === VV.outcome || "failed" === VV.outcome) return KV(PV.getPlayerName()), wV.current = null !== (XV = null === (tV = FV.current) || void 0 === tV ? void 0 : tV.outcome) && void 0 !== XV ? XV : "Pc", void kV({
                      kind: "error",
                      message: zV(VV)
                    });
                    wV.current = "rolled", FV.current = {
                      name: VV.name,
                      outcome: "rolled"
                    }, KV(VV.name)
                  }))
                })()
              },
              children: (0, CV.jsx)(UV.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === bV || void 0 === bV ? void 0 : bV.kind) && (0, CV.jsx)("div", {
            className: "OnboardingNameNote",
            children: XV("homePage:onboardingNameSuffixed", {
              taken: bV.taken,
              name: bV.name
            })
          }), null !== DV && (0, CV.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: DV
          })]
        }),
        submit: () => {
          if (!LV && null !== OV) {
            if (null === IV) {
              if (uV(OV)) return;
              return rV.current = document.activeElement === gV.current, lV.current = !0, TV(!0), void kV(null)
            }
            vV(OV)
          }
        },
        busy: LV,
        ready: null !== OV
      }
    }

    function NV(VV) {
      return VV < 500
    }

    function RV() {
      const VV = {
          finished: !1,
          signIn: !1
        },
        XV = {
          press: null
        };
      return fV.NotificationProvider.showCustomPopup({
        body: PV => (0, CV.jsx)(MV, {
          onFinish: XV => {
            VV.finished || ((0, jV.l)(), XV && (0, jV.w)(), VV.finished = !0, VV.signIn = XV, PV())
          },
          doneRef: XV
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var VV;
          null === (VV = XV.press) || void 0 === VV || VV.call(XV)
        },
        onClose: () => {
          VV.finished || (0, jV.h)(), VV.signIn && (0, IV.b)()
        }
      })
    }

    function MV(VV) {
      let {
        onFinish: XV,
        doneRef: PV
      } = VV;
      const {
        t: fV
      } = (0, pV.F)(), [IV, ZV] = (0, tV.useState)(!1), cV = (0, tV.useRef)(!1), bV = JV((() => {
        XV(cV.current)
      })), kV = VV => {
        cV.current = VV, ZV(VV), bV.submit()
      };
      (0, tV.useEffect)((() => {
        !bV.busy && IV && ZV(!1)
      }), [bV.busy, IV]);
      const LV = bV.busy ? IV ? "signIn" : "done" : null,
        TV = VV => ({
          loading: LV === VV,
          disabled: !bV.ready || null !== LV && LV !== VV
        }),
        wV = bV.ready && !bV.busy ? () => {
          kV(!1)
        } : null,
        nV = function() {
          const VV = "one_screen_signin" === zV.d.onboarding_popup_v1 && (0, uV.isMobileApp)(),
            [XV, PV] = (0, tV.useState)(!1),
            pV = (0, sV.b)();
          (0, tV.useEffect)((() => {
            VV && (0, vV.f)().then((VV => {
              pV.current && PV(VV)
            }))
          }), [VV, pV]);
          const {
            userContext: fV,
            isUserContextUpdating: IV
          } = (0, YV.d)(), [SV, gV] = (0, tV.useState)(!IV);
          (0, tV.useEffect)((() => {
            IV || gV(!0)
          }), [IV]);
          const ZV = VV && XV && SV && !fV.isLoggedIn(),
            cV = (0, tV.useRef)(!1);
          return (0, tV.useEffect)((() => {
            ZV && !cV.current && (cV.current = !0, (0, jV.t)())
          }), [ZV]), ZV
        }(),
        eV = () => {
          kV(!0)
        };
      (0, tV.useEffect)((() => (PV.press = wV, () => {
        PV.press = null
      })));
      const [UV, lV] = (0, tV.useState)(!1), OV = (0, gV.l)(((VV, XV) => NV(XV))), FV = () => {
        lV(!UV)
      };
      return (0, tV.useEffect)((() => {
        (0, jV.r)()
      }), []), (0, CV.jsxs)("div", {
        className: "Onboarding",
        children: [(0, CV.jsx)("div", {
          className: "OnboardingTitle",
          children: fV("homePage:onboardingTitle")
        }), (0, CV.jsxs)("div", {
          className: "OnboardingBody",
          children: [bV.field, (0, CV.jsx)(iV, {
            moreOptions: UV,
            onToggleMoreOptions: FV,
            moreOptionsBelowPresets: !OV
          })]
        }), nV && !OV && (0, CV.jsx)(BV, {
          ...TV("signIn"),
          onPress: eV
        }), (0, CV.jsxs)("div", {
          className: "OnboardingFooter",
          children: [OV && (0, CV.jsx)(EV, {
            open: UV,
            onToggle: FV
          }), nV && OV && (0, CV.jsx)(DV, {
            ...TV("signIn"),
            onPress: eV,
            withIcon: !0
          }), (0, CV.jsx)(SV.k, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...TV("done"),
            onClick: () => {
              kV(!1)
            },
            children: fV("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36532: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(2298),
      pV = PV(1786);
    const fV = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(VV, XV) {
        VV !== this.userContext && this.sendHeld(), this.userContext = VV;
        for (const [tV, pV] of XV) this.pending.set(tV, pV);
        if (null !== this.timer) return;
        const PV = this.lastSentAt + 1100 - Date.now();
        PV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), PV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(VV) {
        const XV = Array.from(this.pending, (VV => {
          let [XV, PV] = VV;
          return {
            af: XV,
            zf: PV
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), pV.e.updateCosmetics(VV, XV).catch((VV => {
          console.error("Failed to update cosmetics", VV)
        }))
      }
    };

    function IV(VV, XV) {
      for (const [PV, tV] of XV) VV.setPlayerCosmetics(PV, tV);
      if (null === tV.gameBridge.latest("connectedGame").websocketUrl) fV.save(VV, XV);
      else
        for (const [PV, pV] of XV) tV.gameBridge.send("updateMyCosmetic", {
          af: PV,
          zf: pV
        })
    }
  },
  36299: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => eV,
      f: () => jV,
      h: () => TV,
      i: () => LV
    });
    var tV = PV(185),
      pV = PV(1427),
      fV = PV(1351),
      IV = PV(1272),
      SV = PV(2062);
    const gV = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function jV(VV) {
      return gV[VV]
    }

    function ZV(VV) {
      return (0, SV.d)(VV) ? "outdated" : VV instanceof tV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
    }

    function cV(VV, XV, PV) {
      return (0, IV.postJsonWithMetricsCookiesAndJsonResponse)(`${fV.clientSideServerUrls.indexUrl}${XV}`, PV, {
        retries: 3
      }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", XV, VV), {
        outcome: "failed",
        failure: ZV(VV)
      })))
    }

    function bV(VV) {
      return "outcome" in VV && "failed" === VV.outcome
    }

    function kV(VV) {
      return console.error("Error when trying to get with new name from DB", VV), {
        outcome: "refused",
        message: VV
      }
    }
    async function LV(VV) {
      const XV = await cV(VV, "/index/name/random", {});
      return bV(XV) ? XV : "err" in XV ? kV(XV.err) : (VV.setPlayerName(XV.name), {
        outcome: "changed",
        name: XV.name
      })
    }
    async function TV(VV, XV) {
      const PV = await cV(VV, "/index/name/update", {
        name: XV
      });
      return bV(PV) ? PV : "err" in PV ? kV(PV.err) : PV.nameExists ? {
        outcome: "taken"
      } : (VV.setPlayerName(XV), {
        outcome: "changed",
        name: XV
      })
    }

    function wV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const tV = 1 === XV ? 1 : 10 ** (XV - 1),
        fV = String(tV + Math.floor(PV() * (10 ** XV - tV)));
      return `${VV.slice(0,pV.e-XV)}${fV}`
    }
    const nV = [1, 2, 3, 4];
    async function eV(VV, XV) {
      const PV = await TV(VV, XV);
      if ("taken" !== PV.outcome) return PV;
      for (const tV of nV) {
        const PV = wV(XV, tV),
          pV = await TV(VV, PV);
        if ("taken" !== pV.outcome) return pV
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);