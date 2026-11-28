export const id = 222;
export const ids = [222];
export const modules = {
  37860: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      isMoreOptionsInFooter: () => OJ,
      showOnboardingPopup: () => KJ
    });
    var eJ = cJ(45),
      sJ = cJ(1201),
      nJ = cJ(1427),
      WJ = cJ(1536),
      PJ = cJ(1134),
      xJ = cJ(5078),
      FJ = cJ(1660),
      iJ = cJ(378),
      hJ = cJ(1656),
      SJ = cJ(3198),
      RJ = cJ(1116),
      CJ = cJ.n(RJ),
      tJ = cJ(1140),
      gJ = cJ(37866),
      pJ = cJ(3380),
      qJ = cJ(4824),
      jJ = cJ(1138),
      IJ = cJ(1409),
      wJ = cJ(1317);
    const LJ = "OnboardingMorePanel";

    function AJ(JJ) {
      let {
        open: ZJ,
        onToggle: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, sJ.y)();
      return (0, wJ.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": ZJ,
        "aria-controls": ZJ ? LJ : void 0,
        onClick: () => {
          ZJ || (0, xJ.o)("more"), cJ()
        },
        children: [eJ("homePage:onboardingMoreOptions"), (0, wJ.jsx)(IJ.e, {
          name: ZJ ? "caret-up" : "caret-down"
        })]
      })
    }
    const bJ = Object.entries(FJ.d).filter((JJ => {
      let [, ZJ] = JJ;
      return "default" === ZJ.cosmeticPack
    }));

    function EJ(JJ) {
      return hJ.d.default.colourGroups[JJ].colours.map(((JJ, ZJ) => {
        let {
          rbg: cJ,
          order: eJ
        } = JJ;
        return {
          rbg: cJ,
          order: eJ,
          index: ZJ
        }
      })).sort(((JJ, ZJ) => JJ.order - ZJ.order))
    }
    const HJ = EJ("eyes"),
      aJ = EJ("skin");

    function vJ(JJ, ZJ) {
      var cJ;
      if (void 0 === ZJ || "default" !== (null === (cJ = (0, SJ.k)(JJ, ZJ)) || void 0 === cJ ? void 0 : cJ.cosmeticPack)) return null;
      const eJ = (0, SJ.i)(ZJ);
      return eJ && [eJ[0], Number(eJ[1])]
    }

    function zJ(JJ, ZJ, cJ) {
      return `${JJ}_${ZJ}_${cJ}`
    }

    function QJ(JJ) {
      let {
        label: ZJ,
        colours: cJ,
        picked: eJ,
        onPick: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, sJ.y)();
      return (0, wJ.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, wJ.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: ZJ
        }), (0, wJ.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": ZJ,
          children: cJ.map(((JJ, ZJ) => {
            let {
              rbg: cJ,
              index: sJ
            } = JJ;
            return (0, wJ.jsx)("button", {
              type: "button",
              className: CJ()("OnboardingSwatch", {
                OnboardingSwatchSelected: sJ === eJ
              }),
              style: {
                backgroundColor: `rgb(${cJ.join(",")})`
              },
              role: "radio",
              "aria-checked": sJ === eJ,
              "aria-label": WJ("homePage:onboardingColour", {
                number: ZJ + 1
              }),
              onClick: () => {
                nJ(sJ)
              }
            }, sJ)
          }))
        })]
      })
    }

    function VJ(JJ) {
      let {
        moreOptions: ZJ,
        onToggleMoreOptions: cJ,
        moreOptionsBelowPresets: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, sJ.y)(), {
        userContext: PJ,
        isUserContextUpdating: FJ
      } = (0, jJ.b)(), [, hJ] = (0, eJ.useReducer)((JJ => JJ + 1), 0), SJ = (0, eJ.useRef)({}), RJ = (0, eJ.useRef)(null), IJ = (0, eJ.useRef)({}), EJ = (0, qJ.b)(), VJ = {
        ...PJ.getPlayerCosmetics(),
        ...RJ.current
      }, GJ = (0, eJ.useRef)(null);
      (0, eJ.useEffect)((() => {
        var JJ;
        ZJ && (null === (JJ = GJ.current) || void 0 === JJ || JJ.scrollIntoView({
          block: "nearest"
        }))
      }), [ZJ]);
      const kJ = (JJ, ZJ) => {
          (0, gJ.b)(JJ, Object.entries(ZJ)), EJ.current ? hJ() : JJ.publishUpdateIfCurrent()
        },
        dJ = function(JJ) {
          let {
            isDefault: ZJ = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const cJ = {
            ...!FJ && PJ.isLoggedIn() ? IJ.current : RJ.current,
            ...JJ
          };
          if (!FJ) return RJ.current = null, IJ.current = {}, void kJ(PJ, cJ);
          RJ.current = cJ, ZJ || (IJ.current = {
            ...IJ.current,
            ...JJ
          }), hJ(), tJ.userContextManager.getCurrentUserContext().then((JJ => {
            if (RJ.current !== cJ) return;
            RJ.current = null;
            const ZJ = IJ.current;
            IJ.current = {};
            const eJ = JJ.isLoggedIn() ? ZJ : cJ;
            0 !== Object.keys(eJ).length ? kJ(JJ, eJ) : EJ.current && hJ()
          })).catch((JJ => {
            console.warn("Couldn't put on the onboarding look held for the account", JJ), RJ.current === cJ && (RJ.current = null, IJ.current = {}, EJ.current && hJ())
          }))
        },
        MJ = (0, eJ.useRef)(!1);
      (0, eJ.useEffect)((() => {
        MJ.current || (MJ.current = !0, !FJ && PJ.isLoggedIn() || dJ((0, iJ.qc)(bJ)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, eJ.useEffect)((() => () => {
        PJ.publishUpdateIfCurrent()
      }), [PJ]);
      const YJ = vJ("eyes", VJ.eyes),
        uJ = vJ("skin", VJ.skin);
      return (0, wJ.jsxs)(wJ.Fragment, {
        children: [(0, wJ.jsx)("div", {
          className: "OnboardingPresets",
          children: bJ.map(((JJ, ZJ) => {
            let [cJ, {
              cosmetics: eJ
            }] = JJ;
            const sJ = function(JJ, ZJ) {
              return Object.entries(ZJ).every((ZJ => {
                let [cJ, eJ] = ZJ;
                return "skin" === cJ || ("eyes" === cJ ? (null === (sJ = vJ("eyes", JJ.eyes)) || void 0 === sJ ? void 0 : sJ[0]) === (null === (nJ = vJ("eyes", eJ)) || void 0 === nJ ? void 0 : nJ[0]) : JJ[cJ] === eJ);
                var sJ, nJ
              }))
            }(VJ, eJ);
            return (0, wJ.jsx)("button", {
              type: "button",
              className: CJ()("OnboardingPreset", {
                OnboardingPresetSelected: sJ
              }),
              "aria-label": WJ("homePage:onboardingPreset", {
                number: ZJ + 1
              }),
              "aria-pressed": sJ,
              onClick: () => {
                (0, xJ.o)(`preset.${cJ}`);
                const {
                  eyes: JJ,
                  skin: ZJ
                } = SJ.current;
                dJ({
                  ...eJ,
                  ...void 0 !== JJ && {
                    eyes: zJ("eyes", vJ("eyes", eJ.eyes)[0], JJ)
                  },
                  ...void 0 !== ZJ && {
                    skin: zJ("skin", "0", ZJ)
                  }
                })
              },
              children: (0, wJ.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${cJ}_preview.png)`
                }
              })
            }, cJ)
          }))
        }), nJ && (0, wJ.jsx)(AJ, {
          open: ZJ,
          onToggle: cJ
        }), ZJ && (0, wJ.jsxs)("div", {
          ref: GJ,
          id: LJ,
          className: "OnboardingMore",
          children: [(0, wJ.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, wJ.jsx)(pJ.b, {
              cosmetics: VJ
            })
          }), (0, wJ.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, wJ.jsx)(QJ, {
              label: WJ("homePage:onboardingEyeColour"),
              colours: HJ,
              picked: null === YJ || void 0 === YJ ? void 0 : YJ[1],
              onPick: JJ => {
                var ZJ;
                (0, xJ.o)("eyes"), SJ.current.eyes = JJ, dJ({
                  eyes: zJ("eyes", null !== (ZJ = null === YJ || void 0 === YJ ? void 0 : YJ[0]) && void 0 !== ZJ ? ZJ : "0", JJ)
                })
              }
            }), (0, wJ.jsx)(QJ, {
              label: WJ("homePage:onboardingSkinColour"),
              colours: aJ,
              picked: null === uJ || void 0 === uJ ? void 0 : uJ[1],
              onPick: JJ => {
                (0, xJ.o)("skin"), SJ.current.skin = JJ, dJ({
                  skin: zJ("skin", "0", JJ)
                })
              }
            })]
          })]
        })]
      })
    }
    var GJ = cJ(1297),
      kJ = cJ(16),
      dJ = cJ(35363),
      MJ = cJ(1400),
      YJ = cJ(1803);

    function uJ(JJ) {
      const {
        t: ZJ
      } = (0, sJ.y)(), {
        userContext: cJ,
        isUserContextUpdating: nJ
      } = (0, jJ.b)(), PJ = nJ ? null : cJ.getPlayerName(), FJ = (0, eJ.useRef)(null), [iJ, hJ] = (0, eJ.useState)((() => null === PJ ? (0, GJ.h)() : null)), [SJ, RJ] = (0, eJ.useState)(null), [CJ, tJ] = (0, eJ.useState)(!1), gJ = (0, eJ.useRef)("Ih"), pJ = (0, qJ.b)(), LJ = (0, eJ.useRef)(null !== iJ), AJ = (0, eJ.useRef)(!1), bJ = (0, eJ.useRef)(null), EJ = null !== iJ && void 0 !== iJ ? iJ : PJ, HJ = (0, eJ.useRef)(null), aJ = JJ => {
        FJ.current && (FJ.current.value = JJ), hJ(JJ)
      }, vJ = (0, eJ.useRef)(!1);
      (0, eJ.useEffect)((() => {
        var JJ, ZJ;
        !CJ && vJ.current && (vJ.current = !1, null === (JJ = FJ.current) || void 0 === JJ || JJ.focus(), null === (ZJ = FJ.current) || void 0 === ZJ || ZJ.select())
      }), [CJ]);
      const zJ = (0, eJ.useRef)(null);
      (0, eJ.useEffect)((() => {
        var JJ;
        null !== SJ && (null === (JJ = zJ.current) || void 0 === JJ || JJ.scrollIntoView({
          block: "nearest"
        }))
      }), [SJ]);
      const QJ = (JJ, ZJ) => {
        const cJ = document.activeElement === FJ.current || vJ.current;
        tJ(!0), RJ(null), JJ.then((JJ => {
          pJ.current && (tJ(!1), vJ.current = cJ, ZJ(JJ))
        }))
      };
      (0, eJ.useEffect)((() => {
        var JJ, ZJ;
        kJ.d.get("isTouchScreen") || (null === (JJ = FJ.current) || void 0 === JJ || JJ.focus(), null === (ZJ = FJ.current) || void 0 === ZJ || ZJ.select())
      }), []);
      const VJ = () => {
          (0, xJ.p)(gJ.current), JJ()
        },
        uJ = (JJ, ZJ) => {
          var cJ, eJ;
          if (bJ.current === JJ) return gJ.current = null !== (cJ = null === (eJ = HJ.current) || void 0 === eJ ? void 0 : eJ.outcome) && void 0 !== cJ ? cJ : "Ih", void VJ();
          bJ.current = JJ, RJ(ZJ)
        },
        OJ = JJ => "refused" === JJ.outcome ? JJ.message : ZJ((0, dJ.i)(JJ.failure)),
        KJ = JJ => !(JJ.length >= GJ.n) && (RJ({
          kind: "error",
          message: ZJ("homePage:changeNameMinLengthError", {
            length: GJ.n
          })
        }), !0),
        lJ = JJ => {
          var eJ, sJ, nJ;
          JJ.toLowerCase() !== (null === (eJ = null !== (sJ = null === (nJ = HJ.current) || void 0 === nJ ? void 0 : nJ.name) && void 0 !== sJ ? sJ : PJ) || void 0 === eJ ? void 0 : eJ.toLowerCase()) ? KJ(JJ) || QJ((0, dJ.e)(cJ, JJ), (cJ => {
            "taken" !== cJ.outcome ? "refused" !== cJ.outcome && "failed" !== cJ.outcome ? cJ.name !== JJ ? (gJ.current = "suffixed", HJ.current = {
              name: cJ.name,
              outcome: gJ.current
            }, aJ(cJ.name), RJ({
              kind: "suffixed",
              taken: JJ,
              name: cJ.name
            })) : VJ() : uJ(JJ, {
              kind: "error",
              message: OJ(cJ)
            }) : uJ(JJ, {
              kind: "error",
              message: ZJ("homePage:onboardingNameAllTaken")
            })
          })) : VJ()
        };
      (0, eJ.useEffect)((() => {
        if (!CJ || null !== PJ || !AJ.current) return;
        const JJ = setTimeout((() => {
          AJ.current = !1, tJ(!1), uJ(EJ, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(JJ)
        }
      }), [CJ, PJ]), (0, eJ.useEffect)((() => {
        if (null === PJ) return;
        const JJ = LJ.current && "Ih" === gJ.current && cJ.isLoggedIn();
        LJ.current = !1, bJ.current = null, "noAccount" === (null === SJ || void 0 === SJ ? void 0 : SJ.kind) && RJ(null), JJ && aJ(PJ), AJ.current && (AJ.current = !1, tJ(!1), lJ(JJ ? PJ : EJ))
      }), [PJ]);
      const NJ = "error" === (null === SJ || void 0 === SJ ? void 0 : SJ.kind) ? SJ.message : "noAccount" === (null === SJ || void 0 === SJ ? void 0 : SJ.kind) ? ZJ("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, wJ.jsxs)("div", {
          className: "OnboardingNameField",
          ref: zJ,
          children: [(0, wJ.jsx)("div", {
            className: "OnboardingSubtitle",
            children: ZJ("general:name")
          }), null === EJ && (0, wJ.jsx)(MJ.d, {}), null !== EJ && (0, wJ.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, wJ.jsx)(YJ.d, {
              className: "OnboardingNameInput",
              ariaLabel: ZJ("general:name"),
              maxLength: GJ.l,
              defaultValue: EJ,
              domRef: FJ,
              forcedText: CJ ? EJ : null,
              onEnter: () => {
                var JJ;
                null === (JJ = FJ.current) || void 0 === JJ || JJ.blur()
              },
              onValueChange: JJ => {
                const cJ = (0, GJ.r)(JJ);
                cJ !== JJ && FJ.current && (FJ.current.value = cJ), RJ(cJ !== JJ ? {
                  kind: "error",
                  message: ZJ("homePage:nameCharacters")
                } : null), cJ !== EJ && (gJ.current = "changed"), hJ(cJ)
              }
            }), (0, wJ.jsx)(WJ.e, {
              className: "OnboardingRandomName",
              ariaLabel: ZJ("homePage:onboardingRandomName"),
              disabled: CJ,
              onClick: () => {
                (() => {
                  if (RJ(null), null === PJ || cJ.isLoggedIn()) return aJ((0, GJ.h)()), void(gJ.current = "rolled");
                  QJ((0, dJ.o)(cJ), (JJ => {
                    var ZJ, eJ;
                    if ("refused" === JJ.outcome || "failed" === JJ.outcome) return aJ(cJ.getPlayerName()), gJ.current = null !== (ZJ = null === (eJ = HJ.current) || void 0 === eJ ? void 0 : eJ.outcome) && void 0 !== ZJ ? ZJ : "Ih", void RJ({
                      kind: "error",
                      message: OJ(JJ)
                    });
                    gJ.current = "rolled", HJ.current = {
                      name: JJ.name,
                      outcome: "rolled"
                    }, aJ(JJ.name)
                  }))
                })()
              },
              children: (0, wJ.jsx)(IJ.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === SJ || void 0 === SJ ? void 0 : SJ.kind) && (0, wJ.jsx)("div", {
            className: "OnboardingNameNote",
            children: ZJ("homePage:onboardingNameSuffixed", {
              taken: SJ.taken,
              name: SJ.name
            })
          }), null !== NJ && (0, wJ.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: NJ
          })]
        }),
        submit: () => {
          if (!CJ && null !== EJ) {
            if (null === PJ) {
              if (KJ(EJ)) return;
              return vJ.current = document.activeElement === FJ.current, AJ.current = !0, tJ(!0), void RJ(null)
            }
            lJ(EJ)
          }
        },
        busy: CJ,
        ready: null !== EJ
      }
    }

    function OJ(JJ) {
      return JJ < 500
    }

    function KJ() {
      const JJ = {
          finished: !1
        },
        ZJ = {
          press: null
        };
      return nJ.NotificationProvider.showCustomPopup({
        body: cJ => (0, wJ.jsx)(lJ, {
          onFinish: () => {
            (0, xJ.k)(), JJ.finished = !0, cJ()
          },
          doneRef: ZJ
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var JJ;
          null === (JJ = ZJ.press) || void 0 === JJ || JJ.call(ZJ)
        },
        onClose: () => {
          JJ.finished || (0, xJ.h)()
        }
      })
    }

    function lJ(JJ) {
      let {
        onFinish: ZJ,
        doneRef: cJ
      } = JJ;
      const {
        t: nJ
      } = (0, sJ.y)(), FJ = uJ(ZJ), iJ = FJ.ready && !FJ.busy ? FJ.submit : null;
      (0, eJ.useEffect)((() => (cJ.press = iJ, () => {
        cJ.press = null
      })));
      const [hJ, SJ] = (0, eJ.useState)(!1), RJ = (0, PJ.k)(((JJ, ZJ) => OJ(ZJ))), CJ = () => {
        SJ(!hJ)
      };
      return (0, eJ.useEffect)((() => {
        (0, xJ.t)()
      }), []), (0, wJ.jsxs)("div", {
        className: "Onboarding",
        children: [(0, wJ.jsx)("div", {
          className: "OnboardingTitle",
          children: nJ("homePage:onboardingTitle")
        }), (0, wJ.jsxs)("div", {
          className: "OnboardingBody",
          children: [FJ.field, (0, wJ.jsx)(VJ, {
            moreOptions: hJ,
            onToggleMoreOptions: CJ,
            moreOptionsBelowPresets: !RJ
          })]
        }), (0, wJ.jsxs)("div", {
          className: "OnboardingFooter",
          children: [RJ && (0, wJ.jsx)(AJ, {
            open: hJ,
            onToggle: CJ
          }), (0, wJ.jsx)(WJ.o, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            loading: FJ.busy,
            disabled: !FJ.ready,
            onClick: FJ.submit,
            children: nJ("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37866: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(2085),
      sJ = cJ(1591);
    const nJ = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(JJ, ZJ) {
        JJ !== this.userContext && this.sendHeld(), this.userContext = JJ;
        for (const [eJ, sJ] of ZJ) this.pending.set(eJ, sJ);
        if (null !== this.timer) return;
        const cJ = this.lastSentAt + 1100 - Date.now();
        cJ <= 0 ? this.send(JJ) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), cJ), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(JJ) {
        const ZJ = Array.from(this.pending, (JJ => {
          let [ZJ, cJ] = JJ;
          return {
            xs: ZJ,
            Fs: cJ
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sJ.b.updateCosmetics(JJ, ZJ).catch((JJ => {
          console.error("Failed to update cosmetics", JJ)
        }))
      }
    };

    function WJ(JJ, ZJ) {
      for (const [cJ, eJ] of ZJ) JJ.setPlayerCosmetics(cJ, eJ);
      if (null === eJ.gameBridge.latest("connectedGame").websocketUrl) nJ.save(JJ, ZJ);
      else
        for (const [cJ, sJ] of ZJ) eJ.gameBridge.send("updateMyCosmetic", {
          xs: cJ,
          Fs: sJ
        })
    }
  },
  35363: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => qJ,
      i: () => FJ,
      l: () => tJ,
      o: () => CJ
    });
    var eJ = cJ(150),
      sJ = cJ(1297),
      nJ = cJ(1215),
      WJ = cJ(1140),
      PJ = cJ(1877);
    const xJ = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function FJ(JJ) {
      return xJ[JJ]
    }

    function iJ(JJ) {
      return (0, PJ.c)(JJ) ? "outdated" : JJ instanceof eJ.b ? 429 === JJ.httpCode ? "busy" : "server" : "offline"
    }

    function hJ(JJ, ZJ, cJ) {
      return (0, WJ.postJsonWithMetricsCookiesAndJsonResponse)(`${nJ.clientSideServerUrls.indexUrl}${ZJ}`, cJ, {
        retries: 3
      }, JJ.getMetricsCookies()).catch((JJ => (console.error("Bad response from the server when trying to change name:", ZJ, JJ), {
        outcome: "failed",
        failure: iJ(JJ)
      })))
    }

    function SJ(JJ) {
      return "outcome" in JJ && "failed" === JJ.outcome
    }

    function RJ(JJ) {
      return console.error("Error when trying to get with new name from DB", JJ), {
        outcome: "refused",
        message: JJ
      }
    }
    async function CJ(JJ) {
      const ZJ = await hJ(JJ, "/index/name/random", {});
      return SJ(ZJ) ? ZJ : "err" in ZJ ? RJ(ZJ.err) : (JJ.setPlayerName(ZJ.name), {
        outcome: "changed",
        name: ZJ.name
      })
    }
    async function tJ(JJ, ZJ) {
      const cJ = await hJ(JJ, "/index/name/update", {
        name: ZJ
      });
      return SJ(cJ) ? cJ : "err" in cJ ? RJ(cJ.err) : cJ.nameExists ? {
        outcome: "taken"
      } : (JJ.setPlayerName(ZJ), {
        outcome: "changed",
        name: ZJ
      })
    }

    function gJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const eJ = 1 === ZJ ? 1 : 10 ** (ZJ - 1),
        nJ = String(eJ + Math.floor(cJ() * (10 ** ZJ - eJ)));
      return `${JJ.slice(0,sJ.l-ZJ)}${nJ}`
    }
    const pJ = [1, 2, 3, 4];
    async function qJ(JJ, ZJ) {
      const cJ = await tJ(JJ, ZJ);
      if ("taken" !== cJ.outcome) return cJ;
      for (const eJ of pJ) {
        const cJ = gJ(ZJ, eJ),
          sJ = await tJ(JJ, cJ);
        if ("taken" !== sJ.outcome) return sJ
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);