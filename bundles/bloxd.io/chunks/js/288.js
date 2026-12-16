export const id = 288;
export const ids = [288];
export const modules = {
  41642: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      isMoreOptionsInFooter: () => Jw,
      isOnboardingShort: () => Vw,
      showOnboardingPopup: () => rw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(1614),
      ow = Uw(1813),
      Lw = Uw(2947),
      Kw = Uw(1943),
      tw = Uw(1629),
      ew = Uw(1182),
      Qw = Uw(6690),
      hw = Uw(2069),
      Ew = Uw(472),
      Zw = Uw(2067),
      gw = Uw(3313),
      Ww = Uw(1462),
      nw = Uw(38956),
      sw = Uw(4290),
      aw = Uw(3002),
      Aw = Uw(1455),
      lw = Uw(1853),
      dw = Uw(1428);
    const Hw = "OnboardingMorePanel";

    function qw(ww) {
      let {
        open: Pw,
        onToggle: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)();
      return (0, dw.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Pw,
        "aria-controls": Pw ? Hw : void 0,
        onClick: () => {
          Pw || (0, Qw.n)("more"), Uw()
        },
        children: [Fw("homePage:onboardingMoreOptions"), (0, dw.jsx)(lw.b, {
          name: Pw ? "caret-up" : "caret-down"
        })]
      })
    }
    const Mw = Object.entries(hw.c).filter((ww => {
      let [, Pw] = ww;
      return "default" === Pw.cosmeticPack
    }));

    function mw(ww) {
      return Zw.c.default.colourGroups[ww].colours.map(((ww, Pw) => {
        let {
          rbg: Uw,
          order: Fw
        } = ww;
        return {
          rbg: Uw,
          order: Fw,
          index: Pw
        }
      })).sort(((ww, Pw) => ww.order - Pw.order))
    }
    const fw = mw("eyes"),
      Bw = mw("skin");

    function zw(ww, Pw) {
      var Uw;
      if (void 0 === Pw || "default" !== (null === (Uw = (0, gw.n)(ww, Pw)) || void 0 === Uw ? void 0 : Uw.cosmeticPack)) return null;
      const Fw = (0, gw.j)(Pw);
      return Fw && [Fw[0], Number(Fw[1])]
    }

    function Yw(ww, Pw, Uw) {
      return `${ww}_${Pw}_${Uw}`
    }

    function Sw(ww) {
      let {
        label: Pw,
        colours: Uw,
        picked: Fw,
        onPick: Dw
      } = ww;
      const {
        t: pw
      } = (0, jw.F)();
      return (0, dw.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, dw.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Pw
        }), (0, dw.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Pw,
          children: Uw.map(((ww, Pw) => {
            let {
              rbg: Uw,
              index: jw
            } = ww;
            return (0, dw.jsx)("button", {
              type: "button",
              className: uw()("OnboardingSwatch", {
                OnboardingSwatchSelected: jw === Fw
              }),
              style: {
                backgroundColor: `rgb(${Uw.join(",")})`
              },
              role: "radio",
              "aria-checked": jw === Fw,
              "aria-label": pw("homePage:onboardingColour", {
                number: Pw + 1
              }),
              onClick: () => {
                Dw(jw)
              }
            }, jw)
          }))
        })]
      })
    }

    function iw(ww) {
      let {
        moreOptions: Pw,
        onToggleMoreOptions: Uw,
        moreOptionsBelowPresets: Dw
      } = ww;
      const {
        t: pw
      } = (0, jw.F)(), {
        userContext: ow,
        isUserContextUpdating: Lw
      } = (0, Aw.b)(), [, Kw] = (0, Fw.useReducer)((ww => ww + 1), 0), tw = (0, Fw.useRef)({}), ew = (0, Fw.useRef)(null), hw = (0, Fw.useRef)({}), Zw = (0, aw.b)(), gw = {
        ...ow.getPlayerCosmetics(),
        ...ew.current
      }, lw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => {
        var ww;
        Pw && (null === (ww = lw.current) || void 0 === ww || ww.scrollIntoView({
          block: "nearest"
        }))
      }), [Pw]);
      const mw = (ww, Pw) => {
          (0, nw.d)(ww, Object.entries(Pw)), Zw.current ? Kw() : ww.publishUpdateIfCurrent()
        },
        iw = function(ww) {
          let {
            isDefault: Pw = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Uw = {
            ...!Lw && ow.isLoggedIn() ? hw.current : ew.current,
            ...ww
          };
          if (!Lw) return ew.current = null, hw.current = {}, void mw(ow, Uw);
          ew.current = Uw, Pw || (hw.current = {
            ...hw.current,
            ...ww
          }), Kw(), Ww.userContextManager.getCurrentUserContext().then((ww => {
            if (ew.current !== Uw) return;
            ew.current = null;
            const Pw = hw.current;
            hw.current = {};
            const Fw = ww.isLoggedIn() ? Pw : Uw;
            0 !== Object.keys(Fw).length ? mw(ww, Fw) : Zw.current && Kw()
          })).catch((ww => {
            console.warn("Couldn't put on the onboarding look held for the account", ww), ew.current === Uw && (ew.current = null, hw.current = {}, Zw.current && Kw())
          }))
        },
        kw = (0, Fw.useRef)(!1);
      (0, Fw.useEffect)((() => {
        kw.current || (kw.current = !0, !Lw && ow.isLoggedIn() || iw((0, Ew.kc)(Mw)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Fw.useEffect)((() => () => {
        ow.publishUpdateIfCurrent()
      }), [ow]);
      const xw = zw("eyes", gw.eyes),
        Gw = zw("skin", gw.skin);
      return (0, dw.jsxs)(dw.Fragment, {
        children: [(0, dw.jsx)("div", {
          className: "OnboardingPresets",
          children: Mw.map(((ww, Pw) => {
            let [Uw, {
              cosmetics: Fw
            }] = ww;
            const Dw = function(ww, Pw) {
              return Object.entries(Pw).every((Pw => {
                let [Uw, Fw] = Pw;
                return "skin" === Uw || ("eyes" === Uw ? (null === (Dw = zw("eyes", ww.eyes)) || void 0 === Dw ? void 0 : Dw[0]) === (null === (uw = zw("eyes", Fw)) || void 0 === uw ? void 0 : uw[0]) : ww[Uw] === Fw);
                var Dw, uw
              }))
            }(gw, Fw);
            return (0, dw.jsx)("button", {
              type: "button",
              className: uw()("OnboardingPreset", {
                OnboardingPresetSelected: Dw
              }),
              "aria-label": pw("homePage:onboardingPreset", {
                number: Pw + 1
              }),
              "aria-pressed": Dw,
              onClick: () => {
                (0, Qw.n)(`preset.${Uw}`);
                const {
                  eyes: ww,
                  skin: Pw
                } = tw.current;
                iw({
                  ...Fw,
                  ...void 0 !== ww && {
                    eyes: Yw("eyes", zw("eyes", Fw.eyes)[0], ww)
                  },
                  ...void 0 !== Pw && {
                    skin: Yw("skin", "0", Pw)
                  }
                })
              },
              children: (0, dw.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Uw}_preview.png)`
                }
              })
            }, Uw)
          }))
        }), Dw && (0, dw.jsx)(qw, {
          open: Pw,
          onToggle: Uw
        }), Pw && (0, dw.jsxs)("div", {
          ref: lw,
          id: Hw,
          className: "OnboardingMore",
          children: [(0, dw.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, dw.jsx)(sw.d, {
              cosmetics: gw
            })
          }), (0, dw.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, dw.jsx)(Sw, {
              label: pw("homePage:onboardingEyeColour"),
              colours: fw,
              picked: null === xw || void 0 === xw ? void 0 : xw[1],
              onPick: ww => {
                var Pw;
                (0, Qw.n)("eyes"), tw.current.eyes = ww, iw({
                  eyes: Yw("eyes", null !== (Pw = null === xw || void 0 === xw ? void 0 : xw[0]) && void 0 !== Pw ? Pw : "0", ww)
                })
              }
            }), (0, dw.jsx)(Sw, {
              label: pw("homePage:onboardingSkinColour"),
              colours: Bw,
              picked: null === Gw || void 0 === Gw ? void 0 : Gw[1],
              onPick: ww => {
                (0, Qw.n)("skin"), tw.current.skin = ww, iw({
                  skin: Yw("skin", "0", ww)
                })
              }
            })]
          })]
        })]
      })
    }
    var kw = Uw(849),
      xw = Uw(2934);

    function Gw(ww) {
      let {
        disabled: Pw,
        loading: Uw,
        onPress: Fw,
        held: Dw
      } = ww;
      const {
        t: pw
      } = (0, jw.F)();
      return (0, dw.jsxs)("div", {
        className: uw()("OnboardingSignIn", {
          OnboardingSignInHeld: Dw
        }),
        "aria-hidden": Dw || void 0,
        children: [(0, dw.jsx)(lw.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, dw.jsx)("div", {
          className: "OnboardingSignInText",
          children: pw("appPrompts:signInTitleOptional")
        }), (0, dw.jsx)(Kw.g, {
          className: "OnboardingSignInButton",
          disabled: Pw || Dw,
          loading: Uw,
          onClick: Fw,
          children: pw("appPrompts:signInAction")
        })]
      })
    }
    var vw = Uw(1591),
      Cw = Uw(18),
      yw = Uw(38339),
      Rw = Uw(1951),
      Ow = Uw(2289);

    function Tw(ww) {
      const {
        t: Pw
      } = (0, jw.F)(), {
        userContext: Uw,
        isUserContextUpdating: Dw
      } = (0, Aw.b)(), uw = Dw ? null : Uw.getPlayerName(), pw = (0, Fw.useRef)(null), [ow, Lw] = (0, Fw.useState)((() => null === uw ? (0, vw.e)() : null)), [tw, ew] = (0, Fw.useState)(null), [hw, Ew] = (0, Fw.useState)(!1), [Zw, gw] = (0, Fw.useState)(!1), Ww = (0, Fw.useRef)("Qt"), nw = (0, aw.b)(), sw = (0, Fw.useRef)(null !== ow), Hw = (0, Fw.useRef)(!1), qw = (0, Fw.useRef)(null), Mw = null !== ow && void 0 !== ow ? ow : uw, mw = (0, Fw.useRef)(null), fw = ww => {
        pw.current && (pw.current.value = ww), Lw(ww)
      }, Bw = (0, Fw.useRef)(!1);
      (0, Fw.useEffect)((() => {
        var ww, Pw;
        !Zw && Bw.current && (Bw.current = !1, null === (ww = pw.current) || void 0 === ww || ww.focus(), null === (Pw = pw.current) || void 0 === Pw || Pw.select())
      }), [Zw]);
      const zw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => {
        var ww;
        null !== tw && (null === (ww = zw.current) || void 0 === ww || ww.scrollIntoView({
          block: "nearest"
        }))
      }), [tw]);
      const Yw = (ww, Pw) => {
        const Uw = document.activeElement === pw.current || Bw.current;
        gw(!0), ew(null), ww.then((ww => {
          nw.current && (gw(!1), Bw.current = Uw, Pw(ww))
        }))
      };
      (0, Fw.useEffect)((() => {
        var ww, Pw;
        Cw.d.get("isTouchScreen") || (null === (ww = pw.current) || void 0 === ww || ww.focus(), null === (Pw = pw.current) || void 0 === Pw || Pw.select())
      }), []);
      const Sw = () => {
          (0, Qw.o)(Ww.current), ww()
        },
        iw = (ww, Pw) => {
          var Uw, Fw;
          if (qw.current === ww) return Ww.current = null !== (Uw = null === (Fw = mw.current) || void 0 === Fw ? void 0 : Fw.outcome) && void 0 !== Uw ? Uw : "Qt", void Sw();
          qw.current = ww, ew(Pw)
        },
        kw = ww => "refused" === ww.outcome ? ww.message : Pw((0, yw.i)(ww.failure)),
        xw = ww => !(ww.length >= vw.i) && (ew({
          kind: "error",
          message: Pw("homePage:changeNameMinLengthError", {
            length: vw.i
          })
        }), !0),
        Gw = ww => {
          var Fw, Dw, jw;
          ww.toLowerCase() !== (null === (Fw = null !== (Dw = null === (jw = mw.current) || void 0 === jw ? void 0 : jw.name) && void 0 !== Dw ? Dw : uw) || void 0 === Fw ? void 0 : Fw.toLowerCase()) ? xw(ww) || Yw((0, yw.e)(Uw, ww), (Uw => {
            "taken" !== Uw.outcome ? "refused" !== Uw.outcome && "failed" !== Uw.outcome ? Uw.name !== ww ? (Ww.current = "suffixed", mw.current = {
              name: Uw.name,
              outcome: Ww.current
            }, fw(Uw.name), ew({
              kind: "suffixed",
              taken: ww,
              name: Uw.name
            })) : Sw() : iw(ww, {
              kind: "error",
              message: kw(Uw)
            }) : iw(ww, {
              kind: "error",
              message: Pw("homePage:onboardingNameAllTaken")
            })
          })) : Sw()
        };
      (0, Fw.useEffect)((() => {
        if (!Zw || null !== uw || !Hw.current) return;
        const ww = setTimeout((() => {
          Hw.current = !1, gw(!1), iw(Mw, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ww)
        }
      }), [Zw, uw]), (0, Fw.useEffect)((() => {
        if (null === uw) return;
        const ww = sw.current && "Qt" === Ww.current && Uw.isLoggedIn();
        sw.current = !1, qw.current = null, "noAccount" === (null === tw || void 0 === tw ? void 0 : tw.kind) && ew(null), ww && fw(uw), Hw.current && (Hw.current = !1, gw(!1), Gw(ww ? uw : Mw))
      }), [uw]);
      const Tw = "error" === (null === tw || void 0 === tw ? void 0 : tw.kind) ? tw.message : "noAccount" === (null === tw || void 0 === tw ? void 0 : tw.kind) ? Pw("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, dw.jsxs)("div", {
          className: "OnboardingNameField",
          ref: zw,
          onFocus: ww => {
            ww.target === pw.current && Ew(!0)
          },
          children: [(0, dw.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Pw("general:name")
          }), null === Mw && (0, dw.jsx)(Rw.d, {}), null !== Mw && (0, dw.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, dw.jsx)(Ow.e, {
              className: "OnboardingNameInput",
              ariaLabel: Pw("general:name"),
              maxLength: vw.h,
              defaultValue: Mw,
              domRef: pw,
              forcedText: Zw ? Mw : null,
              onEnter: () => {
                var ww;
                null === (ww = pw.current) || void 0 === ww || ww.blur()
              },
              onValueChange: ww => {
                const Uw = (0, vw.p)(ww);
                Uw !== ww && pw.current && (pw.current.value = Uw), ew(Uw !== ww ? {
                  kind: "error",
                  message: Pw("homePage:nameCharacters")
                } : null), Uw !== Mw && (Ww.current = "changed"), Lw(Uw)
              }
            }), (0, dw.jsx)(Kw.g, {
              className: "OnboardingRandomName",
              ariaLabel: Pw("homePage:onboardingRandomName"),
              disabled: Zw,
              onClick: () => {
                (() => {
                  if (ew(null), null === uw || Uw.isLoggedIn()) return fw((0, vw.e)()), void(Ww.current = "rolled");
                  Yw((0, yw.p)(Uw), (ww => {
                    var Pw, Fw;
                    if ("refused" === ww.outcome || "failed" === ww.outcome) return fw(Uw.getPlayerName()), Ww.current = null !== (Pw = null === (Fw = mw.current) || void 0 === Fw ? void 0 : Fw.outcome) && void 0 !== Pw ? Pw : "Qt", void ew({
                      kind: "error",
                      message: kw(ww)
                    });
                    Ww.current = "rolled", mw.current = {
                      name: ww.name,
                      outcome: "rolled"
                    }, fw(ww.name)
                  }))
                })()
              },
              children: (0, dw.jsx)(lw.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === tw || void 0 === tw ? void 0 : tw.kind) && (0, dw.jsx)("div", {
            className: "OnboardingNameNote",
            children: Pw("homePage:onboardingNameSuffixed", {
              taken: tw.taken,
              name: tw.name
            })
          }), null !== Tw && (0, dw.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Tw
          })]
        }),
        submit: () => {
          if (!Zw && null !== Mw) {
            if (null === uw) {
              if (xw(Mw)) return;
              return Bw.current = document.activeElement === pw.current, Hw.current = !0, gw(!0), void ew(null)
            }
            Gw(Mw)
          }
        },
        busy: Zw,
        ready: null !== Mw,
        hadFocus: hw
      }
    }

    function Jw(ww) {
      return ww < 500
    }

    function Vw(ww) {
      return ww < 320
    }

    function rw() {
      const ww = {
          finished: !1,
          signIn: !1
        },
        Pw = {
          press: null
        };
      return ow.NotificationProvider.showCustomPopup({
        body: Uw => (0, dw.jsx)(Iw, {
          onFinish: Pw => {
            ww.finished || ((0, Qw.k)(), Pw && (0, Qw.x)(), ww.finished = !0, ww.signIn = Pw, Uw())
          },
          doneRef: Pw
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ww;
          null === (ww = Pw.press) || void 0 === ww || ww.call(Pw)
        },
        onClose: () => {
          ww.finished || (0, Qw.g)(), ww.signIn && (0, Lw.i)()
        }
      })
    }

    function Iw(ww) {
      let {
        onFinish: Pw,
        doneRef: Uw
      } = ww;
      const {
        t: Dw
      } = (0, jw.F)(), [ow, Lw] = (0, Fw.useState)(!1), hw = (0, Fw.useRef)(!1), Ew = Tw((() => {
        Pw(hw.current)
      })), Zw = ww => {
        hw.current = ww, Lw(ww), Ew.submit()
      };
      (0, Fw.useEffect)((() => {
        !Ew.busy && ow && Lw(!1)
      }), [Ew.busy, ow]);
      const gw = Ew.busy ? ow ? "signIn" : "done" : null,
        Ww = ww => ({
          loading: gw === ww,
          disabled: !Ew.ready || null !== gw && gw !== ww
        }),
        nw = Ew.ready && !Ew.busy ? () => {
          Zw(!1)
        } : null,
        sw = function() {
          const ww = "one_screen_signin" === kw.c.onboarding_popup_v1,
            [Pw, Uw] = (0, Fw.useState)(null),
            Dw = (0, aw.b)();
          (0, Fw.useEffect)((() => {
            ww && (0, xw.f)().then((ww => {
              Dw.current && Uw(ww)
            }))
          }), [ww, Dw]);
          const {
            userContext: uw,
            isUserContextUpdating: jw
          } = (0, Aw.b)(), [pw, ow] = (0, Fw.useState)(!jw);
          (0, Fw.useEffect)((() => {
            jw || ow(!0)
          }), [jw]);
          const Lw = pw && uw.isLoggedIn(),
            Kw = ww && !0 === Pw && pw && !Lw,
            tw = ww && !1 !== Pw && !Lw && (null === Pw || !pw),
            ew = (0, Fw.useRef)(!1);
          return (0, Fw.useEffect)((() => {
            Kw && !ew.current && (ew.current = !0, (0, Qw.t)())
          }), [Kw]), Kw ? "shown" : tw ? "held" : null
        }();
      (0, Fw.useEffect)((() => (Uw.press = nw, () => {
        Uw.press = null
      })));
      const [lw, Hw] = (0, Fw.useState)(!1), Mw = function(ww) {
        const [Pw, Uw] = (0, Fw.useState)(!1);
        return (0, Fw.useLayoutEffect)((() => {
          if (ww) return (0, pw.d)((ww => {
            let {
              height: Pw
            } = ww;
            Uw(Vw(Pw))
          }))
        }), [ww]), ww && Pw
      }(Ew.hadFocus), mw = (0, Fw.useRef)(null);
      (0, Fw.useLayoutEffect)((() => {
        Mw && mw.current && (mw.current.scrollTop = 0)
      }), [Mw]);
      const fw = (0, ew.k)(((ww, Pw) => Jw(Pw))) || Mw,
        Bw = () => {
          Hw(!lw)
        };
      return (0, Fw.useEffect)((() => {
        (0, Qw.s)()
      }), []), (0, dw.jsxs)("div", {
        className: uw()("Onboarding", {
          OnboardingShort: Mw
        }),
        children: [(0, dw.jsx)(tw.c, {
          children: Dw("homePage:onboardingTitle")
        }), (0, dw.jsxs)("div", {
          className: "OnboardingBody",
          ref: mw,
          children: [Ew.field, null !== sw && (0, dw.jsx)(Gw, {
            ...Ww("signIn"),
            onPress: () => {
              Zw(!0)
            },
            held: "held" === sw
          }), (0, dw.jsx)(iw, {
            moreOptions: lw,
            onToggleMoreOptions: Bw,
            moreOptionsBelowPresets: !fw
          })]
        }), (0, dw.jsxs)("div", {
          className: "OnboardingFooter",
          children: [fw && (0, dw.jsx)(qw, {
            open: lw,
            onToggle: Bw
          }), (0, dw.jsx)(Kw.n, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Ww("done"),
            onClick: () => {
              Zw(!1)
            },
            children: Dw("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38956: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => jw
    });
    var Fw = Uw(2629),
      Dw = Uw(1998);
    const uw = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(ww, Pw) {
        ww !== this.userContext && this.sendHeld(), this.userContext = ww;
        for (const [Fw, Dw] of Pw) this.pending.set(Fw, Dw);
        if (null !== this.timer) return;
        const Uw = this.lastSentAt + 1100 - Date.now();
        Uw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Uw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ww) {
        const Pw = Array.from(this.pending, (ww => {
          let [Pw, Uw] = ww;
          return {
            jw: Pw,
            pw: Uw
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Uw = this.heldWaiters;
        this.heldWaiters = [];
        const Fw = Dw.e.updateCosmetics(ww, Pw).then((() => !0), (ww => (console.error("Failed to update cosmetics", ww), !1))),
          uw = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([uw, Fw]).then((ww => {
          let [Pw, Uw] = ww;
          return this.sendsInFlight--, Pw && Uw
        })), this.inFlight.then((ww => {
          for (const Pw of Uw) Pw(ww)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ww => {
          this.heldWaiters.push(ww)
        }))
      }
    };

    function jw() {
      return uw.whenSaved()
    }

    function pw(ww, Pw) {
      for (const [Uw, Fw] of Pw) ww.setPlayerCosmetics(Uw, Fw);
      if (null === Fw.gameBridge.latest("connectedGame").websocketUrl) uw.save(ww, Pw);
      else
        for (const [Uw, Dw] of Pw) Fw.gameBridge.send("updateMyCosmetic", {
          jw: Uw,
          pw: Dw
        })
    }
  },
  38339: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ww,
      i: () => Lw,
      m: () => Ew,
      p: () => hw
    });
    var Fw = Uw(776),
      Dw = Uw(1591),
      uw = Uw(1538),
      jw = Uw(1462),
      pw = Uw(2355);
    const ow = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Lw(ww) {
      return ow[ww]
    }

    function Kw(ww) {
      return (0, pw.d)(ww) ? "outdated" : ww instanceof Fw.d ? 429 === ww.httpCode ? "busy" : "server" : "offline"
    }

    function tw(ww, Pw, Uw) {
      return (0, jw.postJsonWithMetricsCookiesAndJsonResponse)(`${uw.clientSideServerUrls.indexUrl}${Pw}`, Uw, {
        retries: 3
      }, ww.getMetricsCookies()).catch((ww => (console.error("Bad response from the server when trying to change name:", Pw, ww), {
        outcome: "failed",
        failure: Kw(ww)
      })))
    }

    function ew(ww) {
      return "outcome" in ww && "failed" === ww.outcome
    }

    function Qw(ww) {
      return console.error("Error when trying to get with new name from DB", ww), {
        outcome: "refused",
        message: ww
      }
    }
    async function hw(ww) {
      const Pw = await tw(ww, "/index/name/random", {});
      return ew(Pw) ? Pw : "err" in Pw ? Qw(Pw.err) : (ww.setPlayerName(Pw.name), {
        outcome: "changed",
        name: Pw.name
      })
    }
    async function Ew(ww, Pw) {
      const Uw = await tw(ww, "/index/name/update", {
        name: Pw
      });
      return ew(Uw) ? Uw : "err" in Uw ? Qw(Uw.err) : Uw.nameExists ? {
        outcome: "taken"
      } : (ww.setPlayerName(Pw), {
        outcome: "changed",
        name: Pw
      })
    }

    function Zw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Fw = 1 === Pw ? 1 : 10 ** (Pw - 1),
        uw = String(Fw + Math.floor(Uw() * (10 ** Pw - Fw)));
      return `${ww.slice(0,Dw.h-Pw)}${uw}`
    }
    const gw = [1, 2, 3, 4];
    async function Ww(ww, Pw) {
      const Uw = await Ew(ww, Pw);
      if ("taken" !== Uw.outcome) return Uw;
      for (const Fw of gw) {
        const Uw = Zw(Pw, Fw),
          Dw = await Ew(ww, Uw);
        if ("taken" !== Dw.outcome) return Dw
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);