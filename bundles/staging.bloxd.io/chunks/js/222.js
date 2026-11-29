export const id = 222;
export const ids = [222];
export const modules = {
  37808: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      isMoreOptionsInFooter: () => KX,
      showOnboardingPopup: () => qX
    });
    var fX = CX(58),
      aX = CX(1275),
      nX = CX(1503),
      AX = CX(1590),
      oX = CX(1209),
      iX = CX(4977),
      LX = CX(1717),
      cX = CX(395),
      dX = CX(1711),
      hX = CX(3191),
      PX = CX(1189),
      GX = CX.n(PX),
      NX = CX(1216),
      eX = CX(37816),
      bX = CX(3374),
      QX = CX(4731),
      TX = CX(1213),
      uX = CX(1482),
      jX = CX(1373);
    const SX = "OnboardingMorePanel";

    function zX(XX) {
      let {
        open: RX,
        onToggle: CX
      } = XX;
      const {
        t: fX
      } = (0, aX.E)();
      return (0, jX.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": RX,
        "aria-controls": RX ? SX : void 0,
        onClick: () => {
          RX || (0, iX.p)("more"), CX()
        },
        children: [fX("homePage:onboardingMoreOptions"), (0, jX.jsx)(uX.c, {
          name: RX ? "caret-up" : "caret-down"
        })]
      })
    }
    const WX = Object.entries(LX.b).filter((XX => {
      let [, RX] = XX;
      return "default" === RX.cosmeticPack
    }));

    function ZX(XX) {
      return dX.c.default.colourGroups[XX].colours.map(((XX, RX) => {
        let {
          rbg: CX,
          order: fX
        } = XX;
        return {
          rbg: CX,
          order: fX,
          index: RX
        }
      })).sort(((XX, RX) => XX.order - RX.order))
    }
    const JX = ZX("eyes"),
      pX = ZX("skin");

    function BX(XX, RX) {
      var CX;
      if (void 0 === RX || "default" !== (null === (CX = (0, hX.j)(XX, RX)) || void 0 === CX ? void 0 : CX.cosmeticPack)) return null;
      const fX = (0, hX.h)(RX);
      return fX && [fX[0], Number(fX[1])]
    }

    function VX(XX, RX, CX) {
      return `${XX}_${RX}_${CX}`
    }

    function MX(XX) {
      let {
        label: RX,
        colours: CX,
        picked: fX,
        onPick: nX
      } = XX;
      const {
        t: AX
      } = (0, aX.E)();
      return (0, jX.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, jX.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: RX
        }), (0, jX.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": RX,
          children: CX.map(((XX, RX) => {
            let {
              rbg: CX,
              index: aX
            } = XX;
            return (0, jX.jsx)("button", {
              type: "button",
              className: GX()("OnboardingSwatch", {
                OnboardingSwatchSelected: aX === fX
              }),
              style: {
                backgroundColor: `rgb(${CX.join(",")})`
              },
              role: "radio",
              "aria-checked": aX === fX,
              "aria-label": AX("homePage:onboardingColour", {
                number: RX + 1
              }),
              onClick: () => {
                nX(aX)
              }
            }, aX)
          }))
        })]
      })
    }

    function UX(XX) {
      let {
        moreOptions: RX,
        onToggleMoreOptions: CX,
        moreOptionsBelowPresets: nX
      } = XX;
      const {
        t: AX
      } = (0, aX.E)(), {
        userContext: oX,
        isUserContextUpdating: LX
      } = (0, TX.e)(), [, dX] = (0, fX.useReducer)((XX => XX + 1), 0), hX = (0, fX.useRef)({}), PX = (0, fX.useRef)(null), uX = (0, fX.useRef)({}), ZX = (0, QX.b)(), UX = {
        ...oX.getPlayerCosmetics(),
        ...PX.current
      }, FX = (0, fX.useRef)(null);
      (0, fX.useEffect)((() => {
        var XX;
        RX && (null === (XX = FX.current) || void 0 === XX || XX.scrollIntoView({
          block: "nearest"
        }))
      }), [RX]);
      const xX = (XX, RX) => {
          (0, eX.b)(XX, Object.entries(RX)), ZX.current ? dX() : XX.publishUpdateIfCurrent()
        },
        yX = function(XX) {
          let {
            isDefault: RX = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const CX = {
            ...!LX && oX.isLoggedIn() ? uX.current : PX.current,
            ...XX
          };
          if (!LX) return PX.current = null, uX.current = {}, void xX(oX, CX);
          PX.current = CX, RX || (uX.current = {
            ...uX.current,
            ...XX
          }), dX(), NX.userContextManager.getCurrentUserContext().then((XX => {
            if (PX.current !== CX) return;
            PX.current = null;
            const RX = uX.current;
            uX.current = {};
            const fX = XX.isLoggedIn() ? RX : CX;
            0 !== Object.keys(fX).length ? xX(XX, fX) : ZX.current && dX()
          })).catch((XX => {
            console.warn("Couldn't put on the onboarding look held for the account", XX), PX.current === CX && (PX.current = null, uX.current = {}, ZX.current && dX())
          }))
        },
        kX = (0, fX.useRef)(!1);
      (0, fX.useEffect)((() => {
        kX.current || (kX.current = !0, !LX && oX.isLoggedIn() || yX((0, cX.uc)(WX)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, fX.useEffect)((() => () => {
        oX.publishUpdateIfCurrent()
      }), [oX]);
      const mX = BX("eyes", UX.eyes),
        vX = BX("skin", UX.skin);
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsx)("div", {
          className: "OnboardingPresets",
          children: WX.map(((XX, RX) => {
            let [CX, {
              cosmetics: fX
            }] = XX;
            const aX = function(XX, RX) {
              return Object.entries(RX).every((RX => {
                let [CX, fX] = RX;
                return "skin" === CX || ("eyes" === CX ? (null === (aX = BX("eyes", XX.eyes)) || void 0 === aX ? void 0 : aX[0]) === (null === (nX = BX("eyes", fX)) || void 0 === nX ? void 0 : nX[0]) : XX[CX] === fX);
                var aX, nX
              }))
            }(UX, fX);
            return (0, jX.jsx)("button", {
              type: "button",
              className: GX()("OnboardingPreset", {
                OnboardingPresetSelected: aX
              }),
              "aria-label": AX("homePage:onboardingPreset", {
                number: RX + 1
              }),
              "aria-pressed": aX,
              onClick: () => {
                (0, iX.p)(`preset.${CX}`);
                const {
                  eyes: XX,
                  skin: RX
                } = hX.current;
                yX({
                  ...fX,
                  ...void 0 !== XX && {
                    eyes: VX("eyes", BX("eyes", fX.eyes)[0], XX)
                  },
                  ...void 0 !== RX && {
                    skin: VX("skin", "0", RX)
                  }
                })
              },
              children: (0, jX.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${CX}_preview.png)`
                }
              })
            }, CX)
          }))
        }), nX && (0, jX.jsx)(zX, {
          open: RX,
          onToggle: CX
        }), RX && (0, jX.jsxs)("div", {
          ref: FX,
          id: SX,
          className: "OnboardingMore",
          children: [(0, jX.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, jX.jsx)(bX.c, {
              cosmetics: UX
            })
          }), (0, jX.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, jX.jsx)(MX, {
              label: AX("homePage:onboardingEyeColour"),
              colours: JX,
              picked: null === mX || void 0 === mX ? void 0 : mX[1],
              onPick: XX => {
                var RX;
                (0, iX.p)("eyes"), hX.current.eyes = XX, yX({
                  eyes: VX("eyes", null !== (RX = null === mX || void 0 === mX ? void 0 : mX[0]) && void 0 !== RX ? RX : "0", XX)
                })
              }
            }), (0, jX.jsx)(MX, {
              label: AX("homePage:onboardingSkinColour"),
              colours: pX,
              picked: null === vX || void 0 === vX ? void 0 : vX[1],
              onPick: XX => {
                (0, iX.p)("skin"), hX.current.skin = XX, yX({
                  skin: VX("skin", "0", XX)
                })
              }
            })]
          })]
        })]
      })
    }
    var FX = CX(1348),
      xX = CX(23),
      yX = CX(35377),
      kX = CX(1479),
      mX = CX(1860);

    function vX(XX) {
      const {
        t: RX
      } = (0, aX.E)(), {
        userContext: CX,
        isUserContextUpdating: nX
      } = (0, TX.e)(), oX = nX ? null : CX.getPlayerName(), LX = (0, fX.useRef)(null), [cX, dX] = (0, fX.useState)((() => null === oX ? (0, FX.h)() : null)), [hX, PX] = (0, fX.useState)(null), [GX, NX] = (0, fX.useState)(!1), eX = (0, fX.useRef)("Td"), bX = (0, QX.b)(), SX = (0, fX.useRef)(null !== cX), zX = (0, fX.useRef)(!1), WX = (0, fX.useRef)(null), ZX = null !== cX && void 0 !== cX ? cX : oX, JX = (0, fX.useRef)(null), pX = XX => {
        LX.current && (LX.current.value = XX), dX(XX)
      }, BX = (0, fX.useRef)(!1);
      (0, fX.useEffect)((() => {
        var XX, RX;
        !GX && BX.current && (BX.current = !1, null === (XX = LX.current) || void 0 === XX || XX.focus(), null === (RX = LX.current) || void 0 === RX || RX.select())
      }), [GX]);
      const VX = (0, fX.useRef)(null);
      (0, fX.useEffect)((() => {
        var XX;
        null !== hX && (null === (XX = VX.current) || void 0 === XX || XX.scrollIntoView({
          block: "nearest"
        }))
      }), [hX]);
      const MX = (XX, RX) => {
        const CX = document.activeElement === LX.current || BX.current;
        NX(!0), PX(null), XX.then((XX => {
          bX.current && (NX(!1), BX.current = CX, RX(XX))
        }))
      };
      (0, fX.useEffect)((() => {
        var XX, RX;
        xX.d.get("isTouchScreen") || (null === (XX = LX.current) || void 0 === XX || XX.focus(), null === (RX = LX.current) || void 0 === RX || RX.select())
      }), []);
      const UX = () => {
          (0, iX.q)(eX.current), XX()
        },
        vX = (XX, RX) => {
          var CX, fX;
          if (WX.current === XX) return eX.current = null !== (CX = null === (fX = JX.current) || void 0 === fX ? void 0 : fX.outcome) && void 0 !== CX ? CX : "Td", void UX();
          WX.current = XX, PX(RX)
        },
        KX = XX => "refused" === XX.outcome ? XX.message : RX((0, yX.f)(XX.failure)),
        qX = XX => !(XX.length >= FX.m) && (PX({
          kind: "error",
          message: RX("homePage:changeNameMinLengthError", {
            length: FX.m
          })
        }), !0),
        lX = XX => {
          var fX, aX, nX;
          XX.toLowerCase() !== (null === (fX = null !== (aX = null === (nX = JX.current) || void 0 === nX ? void 0 : nX.name) && void 0 !== aX ? aX : oX) || void 0 === fX ? void 0 : fX.toLowerCase()) ? qX(XX) || MX((0, yX.d)(CX, XX), (CX => {
            "taken" !== CX.outcome ? "refused" !== CX.outcome && "failed" !== CX.outcome ? CX.name !== XX ? (eX.current = "suffixed", JX.current = {
              name: CX.name,
              outcome: eX.current
            }, pX(CX.name), PX({
              kind: "suffixed",
              taken: XX,
              name: CX.name
            })) : UX() : vX(XX, {
              kind: "error",
              message: KX(CX)
            }) : vX(XX, {
              kind: "error",
              message: RX("homePage:onboardingNameAllTaken")
            })
          })) : UX()
        };
      (0, fX.useEffect)((() => {
        if (!GX || null !== oX || !zX.current) return;
        const XX = setTimeout((() => {
          zX.current = !1, NX(!1), vX(ZX, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(XX)
        }
      }), [GX, oX]), (0, fX.useEffect)((() => {
        if (null === oX) return;
        const XX = SX.current && "Td" === eX.current && CX.isLoggedIn();
        SX.current = !1, WX.current = null, "noAccount" === (null === hX || void 0 === hX ? void 0 : hX.kind) && PX(null), XX && pX(oX), zX.current && (zX.current = !1, NX(!1), lX(XX ? oX : ZX))
      }), [oX]);
      const YX = "error" === (null === hX || void 0 === hX ? void 0 : hX.kind) ? hX.message : "noAccount" === (null === hX || void 0 === hX ? void 0 : hX.kind) ? RX("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, jX.jsxs)("div", {
          className: "OnboardingNameField",
          ref: VX,
          children: [(0, jX.jsx)("div", {
            className: "OnboardingSubtitle",
            children: RX("general:name")
          }), null === ZX && (0, jX.jsx)(kX.c, {}), null !== ZX && (0, jX.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, jX.jsx)(mX.c, {
              className: "OnboardingNameInput",
              ariaLabel: RX("general:name"),
              maxLength: FX.j,
              defaultValue: ZX,
              domRef: LX,
              forcedText: GX ? ZX : null,
              onEnter: () => {
                var XX;
                null === (XX = LX.current) || void 0 === XX || XX.blur()
              },
              onValueChange: XX => {
                const CX = (0, FX.r)(XX);
                CX !== XX && LX.current && (LX.current.value = CX), PX(CX !== XX ? {
                  kind: "error",
                  message: RX("homePage:nameCharacters")
                } : null), CX !== ZX && (eX.current = "changed"), dX(CX)
              }
            }), (0, jX.jsx)(AX.d, {
              className: "OnboardingRandomName",
              ariaLabel: RX("homePage:onboardingRandomName"),
              disabled: GX,
              onClick: () => {
                (() => {
                  if (PX(null), null === oX || CX.isLoggedIn()) return pX((0, FX.h)()), void(eX.current = "rolled");
                  MX((0, yX.k)(CX), (XX => {
                    var RX, fX;
                    if ("refused" === XX.outcome || "failed" === XX.outcome) return pX(CX.getPlayerName()), eX.current = null !== (RX = null === (fX = JX.current) || void 0 === fX ? void 0 : fX.outcome) && void 0 !== RX ? RX : "Td", void PX({
                      kind: "error",
                      message: KX(XX)
                    });
                    eX.current = "rolled", JX.current = {
                      name: XX.name,
                      outcome: "rolled"
                    }, pX(XX.name)
                  }))
                })()
              },
              children: (0, jX.jsx)(uX.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === hX || void 0 === hX ? void 0 : hX.kind) && (0, jX.jsx)("div", {
            className: "OnboardingNameNote",
            children: RX("homePage:onboardingNameSuffixed", {
              taken: hX.taken,
              name: hX.name
            })
          }), null !== YX && (0, jX.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: YX
          })]
        }),
        submit: () => {
          if (!GX && null !== ZX) {
            if (null === oX) {
              if (qX(ZX)) return;
              return BX.current = document.activeElement === LX.current, zX.current = !0, NX(!0), void PX(null)
            }
            lX(ZX)
          }
        },
        busy: GX,
        ready: null !== ZX
      }
    }

    function KX(XX) {
      return XX < 500
    }

    function qX() {
      const XX = {
          finished: !1
        },
        RX = {
          press: null
        };
      return nX.NotificationProvider.showCustomPopup({
        body: CX => (0, jX.jsx)(lX, {
          onFinish: () => {
            (0, iX.l)(), XX.finished = !0, CX()
          },
          doneRef: RX
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var XX;
          null === (XX = RX.press) || void 0 === XX || XX.call(RX)
        },
        onClose: () => {
          XX.finished || (0, iX.h)()
        }
      })
    }

    function lX(XX) {
      let {
        onFinish: RX,
        doneRef: CX
      } = XX;
      const {
        t: nX
      } = (0, aX.E)(), LX = vX(RX), cX = LX.ready && !LX.busy ? LX.submit : null;
      (0, fX.useEffect)((() => (CX.press = cX, () => {
        CX.press = null
      })));
      const [dX, hX] = (0, fX.useState)(!1), PX = (0, oX.j)(((XX, RX) => KX(RX))), GX = () => {
        hX(!dX)
      };
      return (0, fX.useEffect)((() => {
        (0, iX.u)()
      }), []), (0, jX.jsxs)("div", {
        className: "Onboarding",
        children: [(0, jX.jsx)("div", {
          className: "OnboardingTitle",
          children: nX("homePage:onboardingTitle")
        }), (0, jX.jsxs)("div", {
          className: "OnboardingBody",
          children: [LX.field, (0, jX.jsx)(UX, {
            moreOptions: dX,
            onToggleMoreOptions: GX,
            moreOptionsBelowPresets: !PX
          })]
        }), (0, jX.jsxs)("div", {
          className: "OnboardingFooter",
          children: [PX && (0, jX.jsx)(zX, {
            open: dX,
            onToggle: GX
          }), (0, jX.jsx)(AX.n, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            loading: LX.busy,
            disabled: !LX.ready,
            onClick: LX.submit,
            children: nX("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37816: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(2140),
      aX = CX(1649);
    const nX = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(XX, RX) {
        XX !== this.userContext && this.sendHeld(), this.userContext = XX;
        for (const [fX, aX] of RX) this.pending.set(fX, aX);
        if (null !== this.timer) return;
        const CX = this.lastSentAt + 1100 - Date.now();
        CX <= 0 ? this.send(XX) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), CX), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(XX) {
        const RX = Array.from(this.pending, (XX => {
          let [RX, CX] = XX;
          return {
            Aa: RX,
            oa: CX
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), aX.b.updateCosmetics(XX, RX).catch((XX => {
          console.error("Failed to update cosmetics", XX)
        }))
      }
    };

    function AX(XX, RX) {
      for (const [CX, fX] of RX) XX.setPlayerCosmetics(CX, fX);
      if (null === fX.gameBridge.latest("connectedGame").websocketUrl) nX.save(XX, RX);
      else
        for (const [CX, aX] of RX) fX.gameBridge.send("updateMyCosmetic", {
          Aa: CX,
          oa: aX
        })
    }
  },
  35377: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => QX,
      f: () => LX,
      i: () => NX,
      k: () => GX
    });
    var fX = CX(177),
      aX = CX(1348),
      nX = CX(1288),
      AX = CX(1216),
      oX = CX(1921);
    const iX = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function LX(XX) {
      return iX[XX]
    }

    function cX(XX) {
      return (0, oX.b)(XX) ? "outdated" : XX instanceof fX.e ? 429 === XX.httpCode ? "busy" : "server" : "offline"
    }

    function dX(XX, RX, CX) {
      return (0, AX.postJsonWithMetricsCookiesAndJsonResponse)(`${nX.clientSideServerUrls.indexUrl}${RX}`, CX, {
        retries: 3
      }, XX.getMetricsCookies()).catch((XX => (console.error("Bad response from the server when trying to change name:", RX, XX), {
        outcome: "failed",
        failure: cX(XX)
      })))
    }

    function hX(XX) {
      return "outcome" in XX && "failed" === XX.outcome
    }

    function PX(XX) {
      return console.error("Error when trying to get with new name from DB", XX), {
        outcome: "refused",
        message: XX
      }
    }
    async function GX(XX) {
      const RX = await dX(XX, "/index/name/random", {});
      return hX(RX) ? RX : "err" in RX ? PX(RX.err) : (XX.setPlayerName(RX.name), {
        outcome: "changed",
        name: RX.name
      })
    }
    async function NX(XX, RX) {
      const CX = await dX(XX, "/index/name/update", {
        name: RX
      });
      return hX(CX) ? CX : "err" in CX ? PX(CX.err) : CX.nameExists ? {
        outcome: "taken"
      } : (XX.setPlayerName(RX), {
        outcome: "changed",
        name: RX
      })
    }

    function eX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const fX = 1 === RX ? 1 : 10 ** (RX - 1),
        nX = String(fX + Math.floor(CX() * (10 ** RX - fX)));
      return `${XX.slice(0,aX.j-RX)}${nX}`
    }
    const bX = [1, 2, 3, 4];
    async function QX(XX, RX) {
      const CX = await NX(XX, RX);
      if ("taken" !== CX.outcome) return CX;
      for (const fX of bX) {
        const CX = eX(RX, fX),
          aX = await NX(XX, CX);
        if ("taken" !== aX.outcome) return aX
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);