export const id = 243;
export const ids = [243];
export const modules = {
  39949: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      isMoreOptionsInFooter: () => Xe,
      isOnboardingShort: () => xe,
      showOnboardingPopup: () => Ee
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1412),
      ne = je(1508),
      Ye = je(1638),
      re = je(2647),
      oe = je(1768),
      Ke = je(1179),
      ie = je(5840),
      Ae = je(1902),
      we = je(450),
      fe = je(1893),
      Ne = je(2913),
      Pe = je(1336),
      me = je(37220),
      pe = je(3830),
      ce = je(2703),
      ve = je(1333),
      Se = je(1676),
      he = je(1515);
    const Ge = "OnboardingMorePanel";

    function Fe(ee) {
      let {
        open: Qe,
        onToggle: je
      } = ee;
      const {
        t: le
      } = (0, Re.F)();
      return (0, he.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Qe,
        "aria-controls": Qe ? Ge : void 0,
        onClick: () => {
          Qe || (0, ie.g)("more"), je()
        },
        children: [le("homePage:onboardingMoreOptions"), (0, he.jsx)(Se.e, {
          name: Qe ? "caret-up" : "caret-down"
        })]
      })
    }
    const ge = Object.entries(Ae.d).filter((ee => {
      let [, Qe] = ee;
      return "default" === Qe.cosmeticPack
    }));

    function te(ee) {
      return fe.d.default.colourGroups[ee].colours.map(((ee, Qe) => {
        let {
          rbg: je,
          order: le
        } = ee;
        return {
          rbg: je,
          order: le,
          index: Qe
        }
      })).sort(((ee, Qe) => ee.order - Qe.order))
    }
    const Be = te("eyes"),
      ze = te("skin");

    function Le(ee, Qe) {
      var je;
      if (void 0 === Qe || "default" !== (null === (je = (0, Ne.m)(ee, Qe)) || void 0 === je ? void 0 : je.cosmeticPack)) return null;
      const le = (0, Ne.k)(Qe);
      return le && [le[0], Number(le[1])]
    }

    function Te(ee, Qe, je) {
      return `${ee}_${Qe}_${je}`
    }

    function Ue(ee) {
      let {
        label: Qe,
        colours: je,
        picked: le,
        onPick: Me
      } = ee;
      const {
        t: ne
      } = (0, Re.F)();
      return (0, he.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, he.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Qe
        }), (0, he.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Qe,
          children: je.map(((ee, Qe) => {
            let {
              rbg: je,
              index: Re
            } = ee;
            return (0, he.jsx)("button", {
              type: "button",
              className: ae()("OnboardingSwatch", {
                OnboardingSwatchSelected: Re === le
              }),
              style: {
                backgroundColor: `rgb(${je.join(",")})`
              },
              role: "radio",
              "aria-checked": Re === le,
              "aria-label": ne("homePage:onboardingColour", {
                number: Qe + 1
              }),
              onClick: () => {
                Me(Re)
              }
            }, Re)
          }))
        })]
      })
    }

    function qe(ee) {
      let {
        moreOptions: Qe,
        onToggleMoreOptions: je,
        moreOptionsBelowPresets: Me
      } = ee;
      const {
        t: ne
      } = (0, Re.F)(), {
        userContext: Ye,
        isUserContextUpdating: re
      } = (0, ve.c)(), [, oe] = (0, le.useReducer)((ee => ee + 1), 0), Ke = (0, le.useRef)({}), Ae = (0, le.useRef)(null), fe = (0, le.useRef)({}), Ne = (0, ce.b)(), Se = {
        ...Ye.getPlayerCosmetics(),
        ...Ae.current
      }, te = (0, le.useRef)(null);
      (0, le.useEffect)((() => {
        var ee;
        Qe && (null === (ee = te.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }))
      }), [Qe]);
      const qe = (ee, Qe) => {
          (0, me.c)(ee, Object.entries(Qe)), Ne.current ? oe() : ee.publishUpdateIfCurrent()
        },
        Je = function(ee) {
          let {
            isDefault: Qe = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const je = {
            ...!re && Ye.isLoggedIn() ? fe.current : Ae.current,
            ...ee
          };
          if (!re) return Ae.current = null, fe.current = {}, void qe(Ye, je);
          Ae.current = je, Qe || (fe.current = {
            ...fe.current,
            ...ee
          }), oe(), Pe.userContextManager.getCurrentUserContext().then((ee => {
            if (Ae.current !== je) return;
            Ae.current = null;
            const Qe = fe.current;
            fe.current = {};
            const le = ee.isLoggedIn() ? Qe : je;
            0 !== Object.keys(le).length ? qe(ee, le) : Ne.current && oe()
          })).catch((ee => {
            console.warn("Couldn't put on the onboarding look held for the account", ee), Ae.current === je && (Ae.current = null, fe.current = {}, Ne.current && oe())
          }))
        },
        We = (0, le.useRef)(!1);
      (0, le.useEffect)((() => {
        We.current || (We.current = !0, !re && Ye.isLoggedIn() || Je((0, we.pc)(ge)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, le.useEffect)((() => () => {
        Ye.publishUpdateIfCurrent()
      }), [Ye]);
      const Ce = Le("eyes", Se.eyes),
        ye = Le("skin", Se.skin);
      return (0, he.jsxs)(he.Fragment, {
        children: [(0, he.jsx)("div", {
          className: "OnboardingPresets",
          children: ge.map(((ee, Qe) => {
            let [je, {
              cosmetics: le
            }] = ee;
            const Me = function(ee, Qe) {
              return Object.entries(Qe).every((Qe => {
                let [je, le] = Qe;
                return "skin" === je || ("eyes" === je ? (null === (Me = Le("eyes", ee.eyes)) || void 0 === Me ? void 0 : Me[0]) === (null === (ae = Le("eyes", le)) || void 0 === ae ? void 0 : ae[0]) : ee[je] === le);
                var Me, ae
              }))
            }(Se, le);
            return (0, he.jsx)("button", {
              type: "button",
              className: ae()("OnboardingPreset", {
                OnboardingPresetSelected: Me
              }),
              "aria-label": ne("homePage:onboardingPreset", {
                number: Qe + 1
              }),
              "aria-pressed": Me,
              onClick: () => {
                (0, ie.g)(`preset.${je}`);
                const {
                  eyes: ee,
                  skin: Qe
                } = Ke.current;
                Je({
                  ...le,
                  ...void 0 !== ee && {
                    eyes: Te("eyes", Le("eyes", le.eyes)[0], ee)
                  },
                  ...void 0 !== Qe && {
                    skin: Te("skin", "0", Qe)
                  }
                })
              },
              children: (0, he.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${je}_preview.png)`
                }
              })
            }, je)
          }))
        }), Me && (0, he.jsx)(Fe, {
          open: Qe,
          onToggle: je
        }), Qe && (0, he.jsxs)("div", {
          ref: te,
          id: Ge,
          className: "OnboardingMore",
          children: [(0, he.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, he.jsx)(pe.d, {
              cosmetics: Se
            })
          }), (0, he.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, he.jsx)(Ue, {
              label: ne("homePage:onboardingEyeColour"),
              colours: Be,
              picked: null === Ce || void 0 === Ce ? void 0 : Ce[1],
              onPick: ee => {
                var Qe;
                (0, ie.g)("eyes"), Ke.current.eyes = ee, Je({
                  eyes: Te("eyes", null !== (Qe = null === Ce || void 0 === Ce ? void 0 : Ce[0]) && void 0 !== Qe ? Qe : "0", ee)
                })
              }
            }), (0, he.jsx)(Ue, {
              label: ne("homePage:onboardingSkinColour"),
              colours: ze,
              picked: null === ye || void 0 === ye ? void 0 : ye[1],
              onPick: ee => {
                (0, ie.g)("skin"), Ke.current.skin = ee, Je({
                  skin: Te("skin", "0", ee)
                })
              }
            })]
          })]
        })]
      })
    }
    var Je = je(918),
      We = je(117),
      Ce = je(2629);

    function ye(ee) {
      let {
        disabled: Qe,
        loading: je,
        onPress: le,
        withIcon: Me
      } = ee;
      const {
        t: ae
      } = (0, Re.F)();
      return (0, he.jsxs)(oe.i, {
        className: "OnboardingSignInButton",
        disabled: Qe,
        loading: je,
        onClick: le,
        children: [Me && (0, he.jsx)(Se.e, {
          name: "user"
        }), ae("appPrompts:signInAction")]
      })
    }

    function Ie(ee) {
      const {
        t: Qe
      } = (0, Re.F)();
      return (0, he.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, he.jsx)(Se.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, he.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, he.jsx)("span", {
            children: Qe("appPrompts:signInTitle")
          }), (0, he.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Qe("appPrompts:optional")
          })]
        }), (0, he.jsx)(ye, {
          ...ee,
          withIcon: !1
        })]
      })
    }
    var He = je(1491),
      se = je(20),
      be = je(36965),
      de = je(1782),
      ke = je(2052);

    function Oe(ee) {
      const {
        t: Qe
      } = (0, Re.F)(), {
        userContext: je,
        isUserContextUpdating: Me
      } = (0, ve.c)(), ae = Me ? null : je.getPlayerName(), ne = (0, le.useRef)(null), [Ye, re] = (0, le.useState)((() => null === ae ? (0, He.h)() : null)), [Ke, Ae] = (0, le.useState)(null), [we, fe] = (0, le.useState)(!1), [Ne, Pe] = (0, le.useState)(!1), me = (0, le.useRef)("fK"), pe = (0, ce.b)(), Ge = (0, le.useRef)(null !== Ye), Fe = (0, le.useRef)(!1), ge = (0, le.useRef)(null), te = null !== Ye && void 0 !== Ye ? Ye : ae, Be = (0, le.useRef)(null), ze = ee => {
        ne.current && (ne.current.value = ee), re(ee)
      }, Le = (0, le.useRef)(!1);
      (0, le.useEffect)((() => {
        var ee, Qe;
        !Ne && Le.current && (Le.current = !1, null === (ee = ne.current) || void 0 === ee || ee.focus(), null === (Qe = ne.current) || void 0 === Qe || Qe.select())
      }), [Ne]);
      const Te = (0, le.useRef)(null);
      (0, le.useEffect)((() => {
        var ee;
        null !== Ke && (null === (ee = Te.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }))
      }), [Ke]);
      const Ue = (ee, Qe) => {
        const je = document.activeElement === ne.current || Le.current;
        Pe(!0), Ae(null), ee.then((ee => {
          pe.current && (Pe(!1), Le.current = je, Qe(ee))
        }))
      };
      (0, le.useEffect)((() => {
        var ee, Qe;
        se.d.get("isTouchScreen") || (null === (ee = ne.current) || void 0 === ee || ee.focus(), null === (Qe = ne.current) || void 0 === Qe || Qe.select())
      }), []);
      const qe = () => {
          (0, ie.h)(me.current), ee()
        },
        Je = (ee, Qe) => {
          var je, le;
          if (ge.current === ee) return me.current = null !== (je = null === (le = Be.current) || void 0 === le ? void 0 : le.outcome) && void 0 !== je ? je : "fK", void qe();
          ge.current = ee, Ae(Qe)
        },
        We = ee => "refused" === ee.outcome ? ee.message : Qe((0, be.d)(ee.failure)),
        Ce = ee => !(ee.length >= He.o) && (Ae({
          kind: "error",
          message: Qe("homePage:changeNameMinLengthError", {
            length: He.o
          })
        }), !0),
        ye = ee => {
          var le, Me, Re;
          ee.toLowerCase() !== (null === (le = null !== (Me = null === (Re = Be.current) || void 0 === Re ? void 0 : Re.name) && void 0 !== Me ? Me : ae) || void 0 === le ? void 0 : le.toLowerCase()) ? Ce(ee) || Ue((0, be.b)(je, ee), (je => {
            "taken" !== je.outcome ? "refused" !== je.outcome && "failed" !== je.outcome ? je.name !== ee ? (me.current = "suffixed", Be.current = {
              name: je.name,
              outcome: me.current
            }, ze(je.name), Ae({
              kind: "suffixed",
              taken: ee,
              name: je.name
            })) : qe() : Je(ee, {
              kind: "error",
              message: We(je)
            }) : Je(ee, {
              kind: "error",
              message: Qe("homePage:onboardingNameAllTaken")
            })
          })) : qe()
        };
      (0, le.useEffect)((() => {
        if (!Ne || null !== ae || !Fe.current) return;
        const ee = setTimeout((() => {
          Fe.current = !1, Pe(!1), Je(te, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ee)
        }
      }), [Ne, ae]), (0, le.useEffect)((() => {
        if (null === ae) return;
        const ee = Ge.current && "fK" === me.current && je.isLoggedIn();
        Ge.current = !1, ge.current = null, "noAccount" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) && Ae(null), ee && ze(ae), Fe.current && (Fe.current = !1, Pe(!1), ye(ee ? ae : te))
      }), [ae]);
      const Ie = "error" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) ? Ke.message : "noAccount" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) ? Qe("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, he.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Te,
          onFocus: ee => {
            ee.target === ne.current && fe(!0)
          },
          children: [(0, he.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Qe("general:name")
          }), null === te && (0, he.jsx)(de.d, {}), null !== te && (0, he.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, he.jsx)(ke.b, {
              className: "OnboardingNameInput",
              ariaLabel: Qe("general:name"),
              maxLength: He.l,
              defaultValue: te,
              domRef: ne,
              forcedText: Ne ? te : null,
              onEnter: () => {
                var ee;
                null === (ee = ne.current) || void 0 === ee || ee.blur()
              },
              onValueChange: ee => {
                const je = (0, He.q)(ee);
                je !== ee && ne.current && (ne.current.value = je), Ae(je !== ee ? {
                  kind: "error",
                  message: Qe("homePage:nameCharacters")
                } : null), je !== te && (me.current = "changed"), re(je)
              }
            }), (0, he.jsx)(oe.i, {
              className: "OnboardingRandomName",
              ariaLabel: Qe("homePage:onboardingRandomName"),
              disabled: Ne,
              onClick: () => {
                (() => {
                  if (Ae(null), null === ae || je.isLoggedIn()) return ze((0, He.h)()), void(me.current = "rolled");
                  Ue((0, be.j)(je), (ee => {
                    var Qe, le;
                    if ("refused" === ee.outcome || "failed" === ee.outcome) return ze(je.getPlayerName()), me.current = null !== (Qe = null === (le = Be.current) || void 0 === le ? void 0 : le.outcome) && void 0 !== Qe ? Qe : "fK", void Ae({
                      kind: "error",
                      message: We(ee)
                    });
                    me.current = "rolled", Be.current = {
                      name: ee.name,
                      outcome: "rolled"
                    }, ze(ee.name)
                  }))
                })()
              },
              children: (0, he.jsx)(Se.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) && (0, he.jsx)("div", {
            className: "OnboardingNameNote",
            children: Qe("homePage:onboardingNameSuffixed", {
              taken: Ke.taken,
              name: Ke.name
            })
          }), null !== Ie && (0, he.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Ie
          })]
        }),
        submit: () => {
          if (!Ne && null !== te) {
            if (null === ae) {
              if (Ce(te)) return;
              return Le.current = document.activeElement === ne.current, Fe.current = !0, Pe(!0), void Ae(null)
            }
            ye(te)
          }
        },
        busy: Ne,
        ready: null !== te,
        hadFocus: we
      }
    }

    function Xe(ee) {
      return ee < 500
    }

    function xe(ee) {
      return ee < 320
    }

    function Ee() {
      const ee = {
          finished: !1,
          signIn: !1
        },
        Qe = {
          press: null
        };
      return Ye.NotificationProvider.showCustomPopup({
        body: je => (0, he.jsx)(Ve, {
          onFinish: Qe => {
            ee.finished || ((0, ie.f)(), Qe && (0, ie.n)(), ee.finished = !0, ee.signIn = Qe, je())
          },
          doneRef: Qe
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ee;
          null === (ee = Qe.press) || void 0 === ee || ee.call(Qe)
        },
        onClose: () => {
          ee.finished || (0, ie.c)(), ee.signIn && (0, re.g)()
        }
      })
    }

    function Ve(ee) {
      let {
        onFinish: Qe,
        doneRef: je
      } = ee;
      const {
        t: Me
      } = (0, Re.F)(), [Ye, re] = (0, le.useState)(!1), Ae = (0, le.useRef)(!1), we = Oe((() => {
        Qe(Ae.current)
      })), fe = ee => {
        Ae.current = ee, re(ee), we.submit()
      };
      (0, le.useEffect)((() => {
        !we.busy && Ye && re(!1)
      }), [we.busy, Ye]);
      const Ne = we.busy ? Ye ? "signIn" : "done" : null,
        Pe = ee => ({
          loading: Ne === ee,
          disabled: !we.ready || null !== Ne && Ne !== ee
        }),
        me = we.ready && !we.busy ? () => {
          fe(!1)
        } : null,
        pe = function() {
          const ee = "one_screen_signin" === Je.e.onboarding_popup_v1 && (0, We.isMobileApp)(),
            [Qe, je] = (0, le.useState)(!1),
            Me = (0, ce.b)();
          (0, le.useEffect)((() => {
            ee && (0, Ce.i)().then((ee => {
              Me.current && je(ee)
            }))
          }), [ee, Me]);
          const {
            userContext: ae,
            isUserContextUpdating: Re
          } = (0, ve.c)(), [ne, Ye] = (0, le.useState)(!Re);
          (0, le.useEffect)((() => {
            Re || Ye(!0)
          }), [Re]);
          const re = ee && Qe && ne && !ae.isLoggedIn(),
            oe = (0, le.useRef)(!1);
          return (0, le.useEffect)((() => {
            re && !oe.current && (oe.current = !0, (0, ie.l)())
          }), [re]), re
        }(),
        Se = () => {
          fe(!0)
        };
      (0, le.useEffect)((() => (je.press = me, () => {
        je.press = null
      })));
      const [Ge, ge] = (0, le.useState)(!1), te = function(ee) {
        const [Qe, je] = (0, le.useState)(!1);
        return (0, le.useLayoutEffect)((() => {
          if (ee) return (0, ne.c)((ee => {
            let {
              height: Qe
            } = ee;
            je(xe(Qe))
          }))
        }), [ee]), ee && Qe
      }(we.hadFocus), Be = (0, le.useRef)(null);
      (0, le.useLayoutEffect)((() => {
        te && Be.current && (Be.current.scrollTop = 0)
      }), [te]);
      const ze = (0, Ke.h)(((ee, Qe) => Xe(Qe))) || te,
        Le = () => {
          ge(!Ge)
        };
      return (0, le.useEffect)((() => {
        (0, ie.k)()
      }), []), (0, he.jsxs)("div", {
        className: ae()("Onboarding", {
          OnboardingShort: te
        }),
        children: [(0, he.jsx)("div", {
          className: "OnboardingTitle",
          children: Me("homePage:onboardingTitle")
        }), (0, he.jsxs)("div", {
          className: "OnboardingBody",
          ref: Be,
          children: [we.field, (0, he.jsx)(qe, {
            moreOptions: Ge,
            onToggleMoreOptions: Le,
            moreOptionsBelowPresets: !ze
          })]
        }), pe && !ze && (0, he.jsx)(Ie, {
          ...Pe("signIn"),
          onPress: Se
        }), (0, he.jsxs)("div", {
          className: "OnboardingFooter",
          children: [ze && (0, he.jsx)(Fe, {
            open: Ge,
            onToggle: Le
          }), pe && ze && (0, he.jsx)(ye, {
            ...Pe("signIn"),
            onPress: Se,
            withIcon: !0
          }), (0, he.jsx)(oe.t, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Pe("done"),
            onClick: () => {
              fe(!1)
            },
            children: Me("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37220: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(2379),
      Me = je(1837);
    const ae = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ee, Qe) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [le, Me] of Qe) this.pending.set(le, Me);
        if (null !== this.timer) return;
        const je = this.lastSentAt + 1100 - Date.now();
        je <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), je), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Qe = Array.from(this.pending, (ee => {
          let [Qe, je] = ee;
          return {
            Ul: Qe,
            ql: je
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Me.b.updateCosmetics(ee, Qe).catch((ee => {
          console.error("Failed to update cosmetics", ee)
        }))
      }
    };

    function Re(ee, Qe) {
      for (const [je, le] of Qe) ee.setPlayerCosmetics(je, le);
      if (null === le.gameBridge.latest("connectedGame").websocketUrl) ae.save(ee, Qe);
      else
        for (const [je, Me] of Qe) le.gameBridge.send("updateMyCosmetic", {
          Ul: je,
          ql: Me
        })
    }
  },
  36965: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => me,
      d: () => re,
      g: () => fe,
      j: () => we
    });
    var le = je(713),
      Me = je(1491),
      ae = je(1426),
      Re = je(1336),
      ne = je(2114);
    const Ye = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function re(ee) {
      return Ye[ee]
    }

    function oe(ee) {
      return (0, ne.e)(ee) ? "outdated" : ee instanceof le.c ? 429 === ee.httpCode ? "busy" : "server" : "offline"
    }

    function Ke(ee, Qe, je) {
      return (0, Re.postJsonWithMetricsCookiesAndJsonResponse)(`${ae.clientSideServerUrls.indexUrl}${Qe}`, je, {
        retries: 3
      }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Qe, ee), {
        outcome: "failed",
        failure: oe(ee)
      })))
    }

    function ie(ee) {
      return "outcome" in ee && "failed" === ee.outcome
    }

    function Ae(ee) {
      return console.error("Error when trying to get with new name from DB", ee), {
        outcome: "refused",
        message: ee
      }
    }
    async function we(ee) {
      const Qe = await Ke(ee, "/index/name/random", {});
      return ie(Qe) ? Qe : "err" in Qe ? Ae(Qe.err) : (ee.setPlayerName(Qe.name), {
        outcome: "changed",
        name: Qe.name
      })
    }
    async function fe(ee, Qe) {
      const je = await Ke(ee, "/index/name/update", {
        name: Qe
      });
      return ie(je) ? je : "err" in je ? Ae(je.err) : je.nameExists ? {
        outcome: "taken"
      } : (ee.setPlayerName(Qe), {
        outcome: "changed",
        name: Qe
      })
    }

    function Ne(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const le = 1 === Qe ? 1 : 10 ** (Qe - 1),
        ae = String(le + Math.floor(je() * (10 ** Qe - le)));
      return `${ee.slice(0,Me.l-Qe)}${ae}`
    }
    const Pe = [1, 2, 3, 4];
    async function me(ee, Qe) {
      const je = await fe(ee, Qe);
      if ("taken" !== je.outcome) return je;
      for (const le of Pe) {
        const je = Ne(Qe, le),
          Me = await fe(ee, je);
        if ("taken" !== Me.outcome) return Me
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);