export const id = 234;
export const ids = [234];
export const modules = {
  38833: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      isMoreOptionsInFooter: () => qe,
      showOnboardingPopup: () => ze
    });
    var Be = Pe(59),
      fe = Pe(1355),
      Ee = Pe(1605),
      Ne = Pe(2499),
      Qe = Pe(1702),
      Fe = Pe(861),
      ge = Pe(5230),
      Ue = Pe(1820),
      Ke = Pe(349),
      ke = Pe(1814),
      ie = Pe(3248),
      de = Pe(1251),
      me = Pe.n(de),
      Oe = Pe(1276),
      Re = Pe(36237),
      ue = Pe(3448),
      Ze = Pe(4956),
      Se = Pe(1272),
      re = Pe(1585),
      Ie = Pe(1456);
    const De = "OnboardingMorePanel";

    function be(ee) {
      let {
        open: Me,
        onToggle: Pe
      } = ee;
      const {
        t: Be
      } = (0, fe.A)();
      return (0, Ie.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Me,
        "aria-controls": Me ? De : void 0,
        onClick: () => {
          Me || (0, ge.h)("more"), Pe()
        },
        children: [Be("homePage:onboardingMoreOptions"), (0, Ie.jsx)(re.c, {
          name: Me ? "caret-up" : "caret-down"
        })]
      })
    }
    const ve = Object.entries(Ue.e).filter((ee => {
      let [, Me] = ee;
      return "default" === Me.cosmeticPack
    }));

    function ne(ee) {
      return ke.e.default.colourGroups[ee].colours.map(((ee, Me) => {
        let {
          rbg: Pe,
          order: Be
        } = ee;
        return {
          rbg: Pe,
          order: Be,
          index: Me
        }
      })).sort(((ee, Me) => ee.order - Me.order))
    }
    const Ae = ne("eyes"),
      ae = ne("skin");

    function oe(ee, Me) {
      var Pe;
      if (void 0 === Me || "default" !== (null === (Pe = (0, ie.p)(ee, Me)) || void 0 === Pe ? void 0 : Pe.cosmeticPack)) return null;
      const Be = (0, ie.l)(Me);
      return Be && [Be[0], Number(Be[1])]
    }

    function we(ee, Me, Pe) {
      return `${ee}_${Me}_${Pe}`
    }

    function Je(ee) {
      let {
        label: Me,
        colours: Pe,
        picked: Be,
        onPick: Ee
      } = ee;
      const {
        t: Ne
      } = (0, fe.A)();
      return (0, Ie.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Ie.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Me
        }), (0, Ie.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Me,
          children: Pe.map(((ee, Me) => {
            let {
              rbg: Pe,
              index: fe
            } = ee;
            return (0, Ie.jsx)("button", {
              type: "button",
              className: me()("OnboardingSwatch", {
                OnboardingSwatchSelected: fe === Be
              }),
              style: {
                backgroundColor: `rgb(${Pe.join(",")})`
              },
              role: "radio",
              "aria-checked": fe === Be,
              "aria-label": Ne("homePage:onboardingColour", {
                number: Me + 1
              }),
              onClick: () => {
                Ee(fe)
              }
            }, fe)
          }))
        })]
      })
    }

    function Xe(ee) {
      let {
        moreOptions: Me,
        onToggleMoreOptions: Pe,
        moreOptionsBelowPresets: Ee
      } = ee;
      const {
        t: Ne
      } = (0, fe.A)(), {
        userContext: Qe,
        isUserContextUpdating: Fe
      } = (0, Se.c)(), [, Ue] = (0, Be.useReducer)((ee => ee + 1), 0), ke = (0, Be.useRef)({}), ie = (0, Be.useRef)(null), de = (0, Be.useRef)({}), re = (0, Ze.b)(), ne = {
        ...Qe.getPlayerCosmetics(),
        ...ie.current
      }, Xe = (0, Be.useRef)(null);
      (0, Be.useEffect)((() => {
        var ee;
        Me && (null === (ee = Xe.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }))
      }), [Me]);
      const le = (ee, Me) => {
          (0, Re.d)(ee, Object.entries(Me)), re.current ? Ue() : ee.publishUpdateIfCurrent()
        },
        Ge = function(ee) {
          let {
            isDefault: Me = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Pe = {
            ...!Fe && Qe.isLoggedIn() ? de.current : ie.current,
            ...ee
          };
          if (!Fe) return ie.current = null, de.current = {}, void le(Qe, Pe);
          ie.current = Pe, Me || (de.current = {
            ...de.current,
            ...ee
          }), Ue(), Oe.userContextManager.getCurrentUserContext().then((ee => {
            if (ie.current !== Pe) return;
            ie.current = null;
            const Me = de.current;
            de.current = {};
            const Be = ee.isLoggedIn() ? Me : Pe;
            0 !== Object.keys(Be).length ? le(ee, Be) : re.current && Ue()
          })).catch((ee => {
            console.warn("Couldn't put on the onboarding look held for the account", ee), ie.current === Pe && (ie.current = null, de.current = {}, re.current && Ue())
          }))
        },
        Ve = (0, Be.useRef)(!1);
      (0, Be.useEffect)((() => {
        Ve.current || (Ve.current = !0, !Fe && Qe.isLoggedIn() || Ge((0, Ke.dc)(ve)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Be.useEffect)((() => () => {
        Qe.publishUpdateIfCurrent()
      }), [Qe]);
      const ye = oe("eyes", ne.eyes),
        Le = oe("skin", ne.skin);
      return (0, Ie.jsxs)(Ie.Fragment, {
        children: [(0, Ie.jsx)("div", {
          className: "OnboardingPresets",
          children: ve.map(((ee, Me) => {
            let [Pe, {
              cosmetics: Be
            }] = ee;
            const fe = function(ee, Me) {
              return Object.entries(Me).every((Me => {
                let [Pe, Be] = Me;
                return "skin" === Pe || ("eyes" === Pe ? (null === (fe = oe("eyes", ee.eyes)) || void 0 === fe ? void 0 : fe[0]) === (null === (Ee = oe("eyes", Be)) || void 0 === Ee ? void 0 : Ee[0]) : ee[Pe] === Be);
                var fe, Ee
              }))
            }(ne, Be);
            return (0, Ie.jsx)("button", {
              type: "button",
              className: me()("OnboardingPreset", {
                OnboardingPresetSelected: fe
              }),
              "aria-label": Ne("homePage:onboardingPreset", {
                number: Me + 1
              }),
              "aria-pressed": fe,
              onClick: () => {
                (0, ge.h)(`preset.${Pe}`);
                const {
                  eyes: ee,
                  skin: Me
                } = ke.current;
                Ge({
                  ...Be,
                  ...void 0 !== ee && {
                    eyes: we("eyes", oe("eyes", Be.eyes)[0], ee)
                  },
                  ...void 0 !== Me && {
                    skin: we("skin", "0", Me)
                  }
                })
              },
              children: (0, Ie.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Pe}_preview.png)`
                }
              })
            }, Pe)
          }))
        }), Ee && (0, Ie.jsx)(be, {
          open: Me,
          onToggle: Pe
        }), Me && (0, Ie.jsxs)("div", {
          ref: Xe,
          id: De,
          className: "OnboardingMore",
          children: [(0, Ie.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Ie.jsx)(ue.c, {
              cosmetics: ne
            })
          }), (0, Ie.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Ie.jsx)(Je, {
              label: Ne("homePage:onboardingEyeColour"),
              colours: Ae,
              picked: null === ye || void 0 === ye ? void 0 : ye[1],
              onPick: ee => {
                var Me;
                (0, ge.h)("eyes"), ke.current.eyes = ee, Ge({
                  eyes: we("eyes", null !== (Me = null === ye || void 0 === ye ? void 0 : ye[0]) && void 0 !== Me ? Me : "0", ee)
                })
              }
            }), (0, Ie.jsx)(Je, {
              label: Ne("homePage:onboardingSkinColour"),
              colours: ae,
              picked: null === Le || void 0 === Le ? void 0 : Le[1],
              onPick: ee => {
                (0, ge.h)("skin"), ke.current.skin = ee, Ge({
                  skin: we("skin", "0", ee)
                })
              }
            })]
          })]
        })]
      })
    }
    var le = Pe(282),
      Ge = Pe(105),
      Ve = Pe(2486);

    function ye(ee) {
      let {
        disabled: Me,
        loading: Pe,
        onPress: Be,
        withIcon: Ee
      } = ee;
      const {
        t: Ne
      } = (0, fe.A)();
      return (0, Ie.jsxs)(Qe.h, {
        className: "OnboardingSignInButton",
        disabled: Me,
        loading: Pe,
        onClick: Be,
        children: [Ee && (0, Ie.jsx)(re.c, {
          name: "user"
        }), Ne("appPrompts:signInAction")]
      })
    }

    function Le(ee) {
      const {
        t: Me
      } = (0, fe.A)();
      return (0, Ie.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Ie.jsx)(re.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Ie.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Ie.jsx)("span", {
            children: Me("appPrompts:signInTitle")
          }), (0, Ie.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Me("appPrompts:optional")
          })]
        }), (0, Ie.jsx)(ye, {
          ...ee,
          withIcon: !1
        })]
      })
    }
    var Ce = Pe(1433),
      We = Pe(24),
      Ye = Pe(35986),
      Te = Pe(1576),
      xe = Pe(1951);

    function He(ee) {
      const {
        t: Me
      } = (0, fe.A)(), {
        userContext: Pe,
        isUserContextUpdating: Ee
      } = (0, Se.c)(), Ne = Ee ? null : Pe.getPlayerName(), Fe = (0, Be.useRef)(null), [Ue, Ke] = (0, Be.useState)((() => null === Ne ? (0, Ce.e)() : null)), [ke, ie] = (0, Be.useState)(null), [de, me] = (0, Be.useState)(!1), Oe = (0, Be.useRef)("hU"), Re = (0, Ze.b)(), ue = (0, Be.useRef)(null !== Ue), De = (0, Be.useRef)(!1), be = (0, Be.useRef)(null), ve = null !== Ue && void 0 !== Ue ? Ue : Ne, ne = (0, Be.useRef)(null), Ae = ee => {
        Fe.current && (Fe.current.value = ee), Ke(ee)
      }, ae = (0, Be.useRef)(!1);
      (0, Be.useEffect)((() => {
        var ee, Me;
        !de && ae.current && (ae.current = !1, null === (ee = Fe.current) || void 0 === ee || ee.focus(), null === (Me = Fe.current) || void 0 === Me || Me.select())
      }), [de]);
      const oe = (0, Be.useRef)(null);
      (0, Be.useEffect)((() => {
        var ee;
        null !== ke && (null === (ee = oe.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }))
      }), [ke]);
      const we = (ee, Me) => {
        const Pe = document.activeElement === Fe.current || ae.current;
        me(!0), ie(null), ee.then((ee => {
          Re.current && (me(!1), ae.current = Pe, Me(ee))
        }))
      };
      (0, Be.useEffect)((() => {
        var ee, Me;
        We.d.get("isTouchScreen") || (null === (ee = Fe.current) || void 0 === ee || ee.focus(), null === (Me = Fe.current) || void 0 === Me || Me.select())
      }), []);
      const Je = () => {
          (0, ge.k)(Oe.current), ee()
        },
        Xe = (ee, Me) => {
          var Pe, Be;
          if (be.current === ee) return Oe.current = null !== (Pe = null === (Be = ne.current) || void 0 === Be ? void 0 : Be.outcome) && void 0 !== Pe ? Pe : "hU", void Je();
          be.current = ee, ie(Me)
        },
        le = ee => "refused" === ee.outcome ? ee.message : Me((0, Ye.d)(ee.failure)),
        Ge = ee => !(ee.length >= Ce.i) && (ie({
          kind: "error",
          message: Me("homePage:changeNameMinLengthError", {
            length: Ce.i
          })
        }), !0),
        Ve = ee => {
          var Be, fe, Ee;
          ee.toLowerCase() !== (null === (Be = null !== (fe = null === (Ee = ne.current) || void 0 === Ee ? void 0 : Ee.name) && void 0 !== fe ? fe : Ne) || void 0 === Be ? void 0 : Be.toLowerCase()) ? Ge(ee) || we((0, Ye.c)(Pe, ee), (Pe => {
            "taken" !== Pe.outcome ? "refused" !== Pe.outcome && "failed" !== Pe.outcome ? Pe.name !== ee ? (Oe.current = "suffixed", ne.current = {
              name: Pe.name,
              outcome: Oe.current
            }, Ae(Pe.name), ie({
              kind: "suffixed",
              taken: ee,
              name: Pe.name
            })) : Je() : Xe(ee, {
              kind: "error",
              message: le(Pe)
            }) : Xe(ee, {
              kind: "error",
              message: Me("homePage:onboardingNameAllTaken")
            })
          })) : Je()
        };
      (0, Be.useEffect)((() => {
        if (!de || null !== Ne || !De.current) return;
        const ee = setTimeout((() => {
          De.current = !1, me(!1), Xe(ve, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ee)
        }
      }), [de, Ne]), (0, Be.useEffect)((() => {
        if (null === Ne) return;
        const ee = ue.current && "hU" === Oe.current && Pe.isLoggedIn();
        ue.current = !1, be.current = null, "noAccount" === (null === ke || void 0 === ke ? void 0 : ke.kind) && ie(null), ee && Ae(Ne), De.current && (De.current = !1, me(!1), Ve(ee ? Ne : ve))
      }), [Ne]);
      const ye = "error" === (null === ke || void 0 === ke ? void 0 : ke.kind) ? ke.message : "noAccount" === (null === ke || void 0 === ke ? void 0 : ke.kind) ? Me("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Ie.jsxs)("div", {
          className: "OnboardingNameField",
          ref: oe,
          children: [(0, Ie.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Me("general:name")
          }), null === ve && (0, Ie.jsx)(Te.d, {}), null !== ve && (0, Ie.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Ie.jsx)(xe.d, {
              className: "OnboardingNameInput",
              ariaLabel: Me("general:name"),
              maxLength: Ce.f,
              defaultValue: ve,
              domRef: Fe,
              forcedText: de ? ve : null,
              onEnter: () => {
                var ee;
                null === (ee = Fe.current) || void 0 === ee || ee.blur()
              },
              onValueChange: ee => {
                const Pe = (0, Ce.p)(ee);
                Pe !== ee && Fe.current && (Fe.current.value = Pe), ie(Pe !== ee ? {
                  kind: "error",
                  message: Me("homePage:nameCharacters")
                } : null), Pe !== ve && (Oe.current = "changed"), Ke(Pe)
              }
            }), (0, Ie.jsx)(Qe.h, {
              className: "OnboardingRandomName",
              ariaLabel: Me("homePage:onboardingRandomName"),
              disabled: de,
              onClick: () => {
                (() => {
                  if (ie(null), null === Ne || Pe.isLoggedIn()) return Ae((0, Ce.e)()), void(Oe.current = "rolled");
                  we((0, Ye.h)(Pe), (ee => {
                    var Me, Be;
                    if ("refused" === ee.outcome || "failed" === ee.outcome) return Ae(Pe.getPlayerName()), Oe.current = null !== (Me = null === (Be = ne.current) || void 0 === Be ? void 0 : Be.outcome) && void 0 !== Me ? Me : "hU", void ie({
                      kind: "error",
                      message: le(ee)
                    });
                    Oe.current = "rolled", ne.current = {
                      name: ee.name,
                      outcome: "rolled"
                    }, Ae(ee.name)
                  }))
                })()
              },
              children: (0, Ie.jsx)(re.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === ke || void 0 === ke ? void 0 : ke.kind) && (0, Ie.jsx)("div", {
            className: "OnboardingNameNote",
            children: Me("homePage:onboardingNameSuffixed", {
              taken: ke.taken,
              name: ke.name
            })
          }), null !== ye && (0, Ie.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: ye
          })]
        }),
        submit: () => {
          if (!de && null !== ve) {
            if (null === Ne) {
              if (Ge(ve)) return;
              return ae.current = document.activeElement === Fe.current, De.current = !0, me(!0), void ie(null)
            }
            Ve(ve)
          }
        },
        busy: de,
        ready: null !== ve
      }
    }

    function qe(ee) {
      return ee < 500
    }

    function ze() {
      const ee = {
          finished: !1,
          signIn: !1
        },
        Me = {
          press: null
        };
      return Ee.NotificationProvider.showCustomPopup({
        body: Pe => (0, Ie.jsx)(pe, {
          onFinish: Me => {
            ee.finished || ((0, ge.d)(), Me && (0, ge.t)(), ee.finished = !0, ee.signIn = Me, Pe())
          },
          doneRef: Me
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var ee;
          null === (ee = Me.press) || void 0 === ee || ee.call(Me)
        },
        onClose: () => {
          ee.finished || (0, ge.c)(), ee.signIn && (0, Ne.e)()
        }
      })
    }

    function pe(ee) {
      let {
        onFinish: Me,
        doneRef: Pe
      } = ee;
      const {
        t: Ee
      } = (0, fe.A)(), [Ne, Ue] = (0, Be.useState)(!1), Ke = (0, Be.useRef)(!1), ke = He((() => {
        Me(Ke.current)
      })), ie = ee => {
        Ke.current = ee, Ue(ee), ke.submit()
      };
      (0, Be.useEffect)((() => {
        !ke.busy && Ne && Ue(!1)
      }), [ke.busy, Ne]);
      const de = ke.busy ? Ne ? "signIn" : "done" : null,
        me = ee => ({
          loading: de === ee,
          disabled: !ke.ready || null !== de && de !== ee
        }),
        Oe = ke.ready && !ke.busy ? () => {
          ie(!1)
        } : null,
        Re = function() {
          const ee = "one_screen_signin" === le.c.onboarding_popup_v1 && (0, Ge.isMobileApp)(),
            [Me, Pe] = (0, Be.useState)(!1),
            fe = (0, Ze.b)();
          (0, Be.useEffect)((() => {
            ee && (0, Ve.g)().then((ee => {
              fe.current && Pe(ee)
            }))
          }), [ee, fe]);
          const {
            userContext: Ee,
            isUserContextUpdating: Ne
          } = (0, Se.c)(), [Qe, Fe] = (0, Be.useState)(!Ne);
          (0, Be.useEffect)((() => {
            Ne || Fe(!0)
          }), [Ne]);
          const Ue = ee && Me && Qe && !Ee.isLoggedIn(),
            Ke = (0, Be.useRef)(!1);
          return (0, Be.useEffect)((() => {
            Ue && !Ke.current && (Ke.current = !0, (0, ge.r)())
          }), [Ue]), Ue
        }(),
        ue = () => {
          ie(!0)
        };
      (0, Be.useEffect)((() => (Pe.press = Oe, () => {
        Pe.press = null
      })));
      const [re, De] = (0, Be.useState)(!1), ve = (0, Fe.p)(((ee, Me) => qe(Me))), ne = () => {
        De(!re)
      };
      return (0, Be.useEffect)((() => {
        (0, ge.n)()
      }), []), (0, Ie.jsxs)("div", {
        className: "Onboarding",
        children: [(0, Ie.jsx)("div", {
          className: "OnboardingTitle",
          children: Ee("homePage:onboardingTitle")
        }), (0, Ie.jsxs)("div", {
          className: "OnboardingBody",
          children: [ke.field, (0, Ie.jsx)(Xe, {
            moreOptions: re,
            onToggleMoreOptions: ne,
            moreOptionsBelowPresets: !ve
          })]
        }), Re && !ve && (0, Ie.jsx)(Le, {
          ...me("signIn"),
          onPress: ue
        }), (0, Ie.jsxs)("div", {
          className: "OnboardingFooter",
          children: [ve && (0, Ie.jsx)(be, {
            open: re,
            onToggle: ne
          }), Re && ve && (0, Ie.jsx)(ye, {
            ...me("signIn"),
            onPress: ue,
            withIcon: !0
          }), (0, Ie.jsx)(Qe.o, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...me("done"),
            onClick: () => {
              ie(!1)
            },
            children: Ee("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36237: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(2269),
      fe = Pe(1754);
    const Ee = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ee, Me) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [Be, fe] of Me) this.pending.set(Be, fe);
        if (null !== this.timer) return;
        const Pe = this.lastSentAt + 1100 - Date.now();
        Pe <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Pe), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Me = Array.from(this.pending, (ee => {
          let [Me, Pe] = ee;
          return {
            lE: Me,
            GE: Pe
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), fe.e.updateCosmetics(ee, Me).catch((ee => {
          console.error("Failed to update cosmetics", ee)
        }))
      }
    };

    function Ne(ee, Me) {
      for (const [Pe, Be] of Me) ee.setPlayerCosmetics(Pe, Be);
      if (null === Be.gameBridge.latest("connectedGame").websocketUrl) Ee.save(ee, Me);
      else
        for (const [Pe, fe] of Me) Be.gameBridge.send("updateMyCosmetic", {
          lE: Pe,
          GE: fe
        })
    }
  },
  35986: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ue,
      d: () => ge,
      g: () => me,
      h: () => de
    });
    var Be = Pe(177),
      fe = Pe(1433),
      Ee = Pe(1363),
      Ne = Pe(1276),
      Qe = Pe(2025);
    const Fe = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function ge(ee) {
      return Fe[ee]
    }

    function Ue(ee) {
      return (0, Qe.b)(ee) ? "outdated" : ee instanceof Be.e ? 429 === ee.httpCode ? "busy" : "server" : "offline"
    }

    function Ke(ee, Me, Pe) {
      return (0, Ne.postJsonWithMetricsCookiesAndJsonResponse)(`${Ee.clientSideServerUrls.indexUrl}${Me}`, Pe, {
        retries: 3
      }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Me, ee), {
        outcome: "failed",
        failure: Ue(ee)
      })))
    }

    function ke(ee) {
      return "outcome" in ee && "failed" === ee.outcome
    }

    function ie(ee) {
      return console.error("Error when trying to get with new name from DB", ee), {
        outcome: "refused",
        message: ee
      }
    }
    async function de(ee) {
      const Me = await Ke(ee, "/index/name/random", {});
      return ke(Me) ? Me : "err" in Me ? ie(Me.err) : (ee.setPlayerName(Me.name), {
        outcome: "changed",
        name: Me.name
      })
    }
    async function me(ee, Me) {
      const Pe = await Ke(ee, "/index/name/update", {
        name: Me
      });
      return ke(Pe) ? Pe : "err" in Pe ? ie(Pe.err) : Pe.nameExists ? {
        outcome: "taken"
      } : (ee.setPlayerName(Me), {
        outcome: "changed",
        name: Me
      })
    }

    function Oe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Be = 1 === Me ? 1 : 10 ** (Me - 1),
        Ee = String(Be + Math.floor(Pe() * (10 ** Me - Be)));
      return `${ee.slice(0,fe.f-Me)}${Ee}`
    }
    const Re = [1, 2, 3, 4];
    async function ue(ee, Me) {
      const Pe = await me(ee, Me);
      if ("taken" !== Pe.outcome) return Pe;
      for (const Be of Re) {
        const Pe = Oe(Me, Be),
          fe = await me(ee, Pe);
        if ("taken" !== fe.outcome) return fe
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);