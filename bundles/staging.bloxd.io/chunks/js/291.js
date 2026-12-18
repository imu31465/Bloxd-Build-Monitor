export const id = 291;
export const ids = [291];
export const modules = {
  41654: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      isMoreOptionsInFooter: () => Ce,
      isOnboardingShort: () => fe,
      showOnboardingPopup: () => Ie
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1642),
      le = Ne(1834),
      se = Ne(2991),
      Qe = Ne(1974),
      xe = Ne(1658),
      Re = Ne(1159),
      Le = Ne(6771),
      me = Ne(2080),
      he = Ne(459),
      ue = Ne(2077),
      He = Ne(3302),
      Xe = Ne(1464),
      de = Ne(39067),
      Ve = Ne(4205),
      Fe = Ne(3036),
      Se = Ne(1458),
      Ze = Ne(1874),
      je = Ne(1411);
    const Ke = "OnboardingMorePanel";

    function ze(ee) {
      let {
        open: Pe,
        onToggle: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ye.D)();
      return (0, je.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Pe,
        "aria-controls": Pe ? Ke : void 0,
        onClick: () => {
          Pe || (0, Le.m)("more"), Ne()
        },
        children: [Me("homePage:onboardingMoreOptions"), (0, je.jsx)(Ze.b, {
          name: Pe ? "caret-up" : "caret-down"
        })]
      })
    }
    const We = Object.entries(me.e).filter((ee => {
      let [, Pe] = ee;
      return "default" === Pe.cosmeticPack
    }));

    function ke(ee) {
      return ue.d.default.colourGroups[ee].colours.map(((ee, Pe) => {
        let {
          rbg: Ne,
          order: Me
        } = ee;
        return {
          rbg: Ne,
          order: Me,
          index: Pe
        }
      })).sort(((ee, Pe) => ee.order - Pe.order))
    }
    const De = ke("eyes"),
      Je = ke("skin");

    function ve(ee, Pe) {
      var Ne;
      if (void 0 === Pe || "default" !== (null === (Ne = (0, He.j)(ee, Pe)) || void 0 === Ne ? void 0 : Ne.cosmeticPack)) return null;
      const Me = (0, He.h)(Pe);
      return Me && [Me[0], Number(Me[1])]
    }

    function pe(ee, Pe, Ne) {
      return `${ee}_${Pe}_${Ne}`
    }

    function Ae(ee) {
      let {
        label: Pe,
        colours: Ne,
        picked: Me,
        onPick: qe
      } = ee;
      const {
        t: te
      } = (0, Ye.D)();
      return (0, je.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, je.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Pe
        }), (0, je.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Pe,
          children: Ne.map(((ee, Pe) => {
            let {
              rbg: Ne,
              index: Ye
            } = ee;
            return (0, je.jsx)("button", {
              type: "button",
              className: ye()("OnboardingSwatch", {
                OnboardingSwatchSelected: Ye === Me
              }),
              style: {
                backgroundColor: `rgb(${Ne.join(",")})`
              },
              role: "radio",
              "aria-checked": Ye === Me,
              "aria-label": te("homePage:onboardingColour", {
                number: Pe + 1
              }),
              onClick: () => {
                qe(Ye)
              }
            }, Ye)
          }))
        })]
      })
    }

    function ne(ee) {
      let {
        moreOptions: Pe,
        onToggleMoreOptions: Ne,
        moreOptionsBelowPresets: qe
      } = ee;
      const {
        t: te
      } = (0, Ye.D)(), {
        userContext: le,
        isUserContextUpdating: se
      } = (0, Se.d)(), [, Qe] = (0, Me.useReducer)((ee => ee + 1), 0), xe = (0, Me.useRef)({}), Re = (0, Me.useRef)(null), me = (0, Me.useRef)({}), ue = (0, Fe.d)(), He = {
        ...le.getPlayerCosmetics(),
        ...Re.current
      }, Ze = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => {
        var ee;
        Pe && (null === (ee = Ze.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }))
      }), [Pe]);
      const ke = (ee, Pe) => {
          (0, de.c)(ee, Object.entries(Pe)), ue.current ? Qe() : ee.publishUpdateIfCurrent()
        },
        ne = function(ee) {
          let {
            isDefault: Pe = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ne = {
            ...!se && le.isLoggedIn() ? me.current : Re.current,
            ...ee
          };
          if (!se) return Re.current = null, me.current = {}, void ke(le, Ne);
          Re.current = Ne, Pe || (me.current = {
            ...me.current,
            ...ee
          }), Qe(), Xe.userContextManager.getCurrentUserContext().then((ee => {
            if (Re.current !== Ne) return;
            Re.current = null;
            const Pe = me.current;
            me.current = {};
            const Me = ee.isLoggedIn() ? Pe : Ne;
            0 !== Object.keys(Me).length ? ke(ee, Me) : ue.current && Qe()
          })).catch((ee => {
            console.warn("Couldn't put on the onboarding look held for the account", ee), Re.current === Ne && (Re.current = null, me.current = {}, ue.current && Qe())
          }))
        },
        Ue = (0, Me.useRef)(!1);
      (0, Me.useEffect)((() => {
        Ue.current || (Ue.current = !0, !se && le.isLoggedIn() || ne((0, he.ac)(We)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Me.useEffect)((() => () => {
        le.publishUpdateIfCurrent()
      }), [le]);
      const we = ve("eyes", He.eyes),
        Ee = ve("skin", He.skin);
      return (0, je.jsxs)(je.Fragment, {
        children: [(0, je.jsx)("div", {
          className: "OnboardingPresets",
          children: We.map(((ee, Pe) => {
            let [Ne, {
              cosmetics: Me
            }] = ee;
            const qe = function(ee, Pe) {
              return Object.entries(Pe).every((Pe => {
                let [Ne, Me] = Pe;
                return "skin" === Ne || ("eyes" === Ne ? (null === (qe = ve("eyes", ee.eyes)) || void 0 === qe ? void 0 : qe[0]) === (null === (ye = ve("eyes", Me)) || void 0 === ye ? void 0 : ye[0]) : ee[Ne] === Me);
                var qe, ye
              }))
            }(He, Me);
            return (0, je.jsx)("button", {
              type: "button",
              className: ye()("OnboardingPreset", {
                OnboardingPresetSelected: qe
              }),
              "aria-label": te("homePage:onboardingPreset", {
                number: Pe + 1
              }),
              "aria-pressed": qe,
              onClick: () => {
                (0, Le.m)(`preset.${Ne}`);
                const {
                  eyes: ee,
                  skin: Pe
                } = xe.current;
                ne({
                  ...Me,
                  ...void 0 !== ee && {
                    eyes: pe("eyes", ve("eyes", Me.eyes)[0], ee)
                  },
                  ...void 0 !== Pe && {
                    skin: pe("skin", "0", Pe)
                  }
                })
              },
              children: (0, je.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Ne}_preview.png)`
                }
              })
            }, Ne)
          }))
        }), qe && (0, je.jsx)(ze, {
          open: Pe,
          onToggle: Ne
        }), Pe && (0, je.jsxs)("div", {
          ref: Ze,
          id: Ke,
          className: "OnboardingMore",
          children: [(0, je.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, je.jsx)(Ve.e, {
              cosmetics: He
            })
          }), (0, je.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, je.jsx)(Ae, {
              label: te("homePage:onboardingEyeColour"),
              colours: De,
              picked: null === we || void 0 === we ? void 0 : we[1],
              onPick: ee => {
                var Pe;
                (0, Le.m)("eyes"), xe.current.eyes = ee, ne({
                  eyes: pe("eyes", null !== (Pe = null === we || void 0 === we ? void 0 : we[0]) && void 0 !== Pe ? Pe : "0", ee)
                })
              }
            }), (0, je.jsx)(Ae, {
              label: te("homePage:onboardingSkinColour"),
              colours: Je,
              picked: null === Ee || void 0 === Ee ? void 0 : Ee[1],
              onPick: ee => {
                (0, Le.m)("skin"), xe.current.skin = ee, ne({
                  skin: pe("skin", "0", ee)
                })
              }
            })]
          })]
        })]
      })
    }
    var Ue = Ne(827),
      we = Ne(2973);

    function Ee(ee) {
      let {
        disabled: Pe,
        loading: Ne,
        onPress: Me,
        held: qe
      } = ee;
      const {
        t: te
      } = (0, Ye.D)();
      return (0, je.jsxs)("div", {
        className: ye()("OnboardingSignIn", {
          OnboardingSignInHeld: qe
        }),
        "aria-hidden": qe || void 0,
        children: [(0, je.jsx)(Ze.b, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, je.jsx)("div", {
          className: "OnboardingSignInText",
          children: te("appPrompts:signInTitleOptional")
        }), (0, je.jsx)(Qe.e, {
          className: "OnboardingSignInButton",
          disabled: Pe || qe,
          loading: Ne,
          onClick: Me,
          children: te("appPrompts:signInAction")
        })]
      })
    }
    var Te = Ne(1609),
      oe = Ne(23),
      ge = Ne(38740),
      Ge = Ne(1982),
      re = Ne(2327);

    function Be(ee) {
      const {
        t: Pe
      } = (0, Ye.D)(), {
        userContext: Ne,
        isUserContextUpdating: qe
      } = (0, Se.d)(), ye = qe ? null : Ne.getPlayerName(), te = (0, Me.useRef)(null), [le, se] = (0, Me.useState)((() => null === ye ? (0, Te.e)() : null)), [xe, Re] = (0, Me.useState)(null), [me, he] = (0, Me.useState)(!1), [ue, He] = (0, Me.useState)(!1), Xe = (0, Me.useRef)("Ax"), de = (0, Fe.d)(), Ve = (0, Me.useRef)(null !== le), Ke = (0, Me.useRef)(!1), ze = (0, Me.useRef)(null), We = null !== le && void 0 !== le ? le : ye, ke = (0, Me.useRef)(null), De = ee => {
        te.current && (te.current.value = ee), se(ee)
      }, Je = (0, Me.useRef)(!1);
      (0, Me.useEffect)((() => {
        var ee, Pe;
        !ue && Je.current && (Je.current = !1, null === (ee = te.current) || void 0 === ee || ee.focus(), null === (Pe = te.current) || void 0 === Pe || Pe.select())
      }), [ue]);
      const ve = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => {
        var ee;
        null !== xe && (null === (ee = ve.current) || void 0 === ee || ee.scrollIntoView({
          block: "nearest"
        }))
      }), [xe]);
      const pe = (ee, Pe) => {
        const Ne = document.activeElement === te.current || Je.current;
        He(!0), Re(null), ee.then((ee => {
          de.current && (He(!1), Je.current = Ne, Pe(ee))
        }))
      };
      (0, Me.useEffect)((() => {
        var ee, Pe;
        oe.d.get("isTouchScreen") || (null === (ee = te.current) || void 0 === ee || ee.focus(), null === (Pe = te.current) || void 0 === Pe || Pe.select())
      }), []);
      const Ae = () => {
          (0, Le.q)(Xe.current), ee()
        },
        ne = (ee, Pe) => {
          var Ne, Me;
          if (ze.current === ee) return Xe.current = null !== (Ne = null === (Me = ke.current) || void 0 === Me ? void 0 : Me.outcome) && void 0 !== Ne ? Ne : "Ax", void Ae();
          ze.current = ee, Re(Pe)
        },
        Ue = ee => "refused" === ee.outcome ? ee.message : Pe((0, ge.g)(ee.failure)),
        we = ee => !(ee.length >= Te.j) && (Re({
          kind: "error",
          message: Pe("homePage:changeNameMinLengthError", {
            length: Te.j
          })
        }), !0),
        Ee = ee => {
          var Me, qe, Ye;
          ee.toLowerCase() !== (null === (Me = null !== (qe = null === (Ye = ke.current) || void 0 === Ye ? void 0 : Ye.name) && void 0 !== qe ? qe : ye) || void 0 === Me ? void 0 : Me.toLowerCase()) ? we(ee) || pe((0, ge.d)(Ne, ee), (Ne => {
            "taken" !== Ne.outcome ? "refused" !== Ne.outcome && "failed" !== Ne.outcome ? Ne.name !== ee ? (Xe.current = "suffixed", ke.current = {
              name: Ne.name,
              outcome: Xe.current
            }, De(Ne.name), Re({
              kind: "suffixed",
              taken: ee,
              name: Ne.name
            })) : Ae() : ne(ee, {
              kind: "error",
              message: Ue(Ne)
            }) : ne(ee, {
              kind: "error",
              message: Pe("homePage:onboardingNameAllTaken")
            })
          })) : Ae()
        };
      (0, Me.useEffect)((() => {
        if (!ue || null !== ye || !Ke.current) return;
        const ee = setTimeout((() => {
          Ke.current = !1, He(!1), ne(We, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ee)
        }
      }), [ue, ye]), (0, Me.useEffect)((() => {
        if (null === ye) return;
        const ee = Ve.current && "Ax" === Xe.current && Ne.isLoggedIn();
        Ve.current = !1, ze.current = null, "noAccount" === (null === xe || void 0 === xe ? void 0 : xe.kind) && Re(null), ee && De(ye), Ke.current && (Ke.current = !1, He(!1), Ee(ee ? ye : We))
      }), [ye]);
      const Be = "error" === (null === xe || void 0 === xe ? void 0 : xe.kind) ? xe.message : "noAccount" === (null === xe || void 0 === xe ? void 0 : xe.kind) ? Pe("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, je.jsxs)("div", {
          className: "OnboardingNameField",
          ref: ve,
          onFocus: ee => {
            ee.target === te.current && he(!0)
          },
          children: [(0, je.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Pe("general:name")
          }), null === We && (0, je.jsx)(Ge.b, {}), null !== We && (0, je.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, je.jsx)(re.b, {
              className: "OnboardingNameInput",
              ariaLabel: Pe("general:name"),
              maxLength: Te.h,
              defaultValue: We,
              domRef: te,
              forcedText: ue ? We : null,
              onEnter: () => {
                var ee;
                null === (ee = te.current) || void 0 === ee || ee.blur()
              },
              onValueChange: ee => {
                const Ne = (0, Te.o)(ee);
                Ne !== ee && te.current && (te.current.value = Ne), Re(Ne !== ee ? {
                  kind: "error",
                  message: Pe("homePage:nameCharacters")
                } : null), Ne !== We && (Xe.current = "changed"), se(Ne)
              }
            }), (0, je.jsx)(Qe.e, {
              className: "OnboardingRandomName",
              ariaLabel: Pe("homePage:onboardingRandomName"),
              disabled: ue,
              onClick: () => {
                (() => {
                  if (Re(null), null === ye || Ne.isLoggedIn()) return De((0, Te.e)()), void(Xe.current = "rolled");
                  pe((0, ge.m)(Ne), (ee => {
                    var Pe, Me;
                    if ("refused" === ee.outcome || "failed" === ee.outcome) return De(Ne.getPlayerName()), Xe.current = null !== (Pe = null === (Me = ke.current) || void 0 === Me ? void 0 : Me.outcome) && void 0 !== Pe ? Pe : "Ax", void Re({
                      kind: "error",
                      message: Ue(ee)
                    });
                    Xe.current = "rolled", ke.current = {
                      name: ee.name,
                      outcome: "rolled"
                    }, De(ee.name)
                  }))
                })()
              },
              children: (0, je.jsx)(Ze.b, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === xe || void 0 === xe ? void 0 : xe.kind) && (0, je.jsx)("div", {
            className: "OnboardingNameNote",
            children: Pe("homePage:onboardingNameSuffixed", {
              taken: xe.taken,
              name: xe.name
            })
          }), null !== Be && (0, je.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Be
          })]
        }),
        submit: () => {
          if (!ue && null !== We) {
            if (null === ye) {
              if (we(We)) return;
              return Je.current = document.activeElement === te.current, Ke.current = !0, He(!0), void Re(null)
            }
            Ee(We)
          }
        },
        busy: ue,
        ready: null !== We,
        hadFocus: me
      }
    }

    function Ce(ee) {
      return ee < 500
    }

    function fe(ee) {
      return ee < 320
    }

    function Ie() {
      const ee = {
          finished: !1,
          signIn: !1
        },
        Pe = {
          press: null
        };
      return le.NotificationProvider.showCustomPopup({
        body: Ne => (0, je.jsx)(ie, {
          onFinish: Pe => {
            ee.finished || ((0, Le.k)(), Pe && (0, Le.z)(), ee.finished = !0, ee.signIn = Pe, Ne())
          },
          doneRef: Pe
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ee;
          null === (ee = Pe.press) || void 0 === ee || ee.call(Pe)
        },
        onClose: () => {
          ee.finished || (0, Le.g)(), ee.signIn && (0, se.h)()
        }
      })
    }

    function ie(ee) {
      let {
        onFinish: Pe,
        doneRef: Ne
      } = ee;
      const {
        t: qe
      } = (0, Ye.D)(), [le, se] = (0, Me.useState)(!1), me = (0, Me.useRef)(!1), he = Be((() => {
        Pe(me.current)
      })), ue = ee => {
        me.current = ee, se(ee), he.submit()
      };
      (0, Me.useEffect)((() => {
        !he.busy && le && se(!1)
      }), [he.busy, le]);
      const He = he.busy ? le ? "signIn" : "done" : null,
        Xe = ee => ({
          loading: He === ee,
          disabled: !he.ready || null !== He && He !== ee
        }),
        de = he.ready && !he.busy ? () => {
          ue(!1)
        } : null,
        Ve = function() {
          const ee = "one_screen_signin" === Ue.e.onboarding_popup_v1,
            [Pe, Ne] = (0, Me.useState)(null),
            qe = (0, Fe.d)();
          (0, Me.useEffect)((() => {
            ee && (0, we.i)().then((ee => {
              qe.current && Ne(ee)
            }))
          }), [ee, qe]);
          const {
            userContext: ye,
            isUserContextUpdating: Ye
          } = (0, Se.d)(), [te, le] = (0, Me.useState)(!Ye);
          (0, Me.useEffect)((() => {
            Ye || le(!0)
          }), [Ye]);
          const se = te && ye.isLoggedIn(),
            Qe = ee && !0 === Pe && te && !se,
            xe = ee && !1 !== Pe && !se && (null === Pe || !te),
            Re = (0, Me.useRef)(!1);
          return (0, Me.useEffect)((() => {
            Qe && !Re.current && (Re.current = !0, (0, Le.v)())
          }), [Qe]), Qe ? "shown" : xe ? "held" : null
        }();
      (0, Me.useEffect)((() => (Ne.press = de, () => {
        Ne.press = null
      })));
      const [Ze, Ke] = (0, Me.useState)(!1), We = function(ee) {
        const [Pe, Ne] = (0, Me.useState)(!1);
        return (0, Me.useLayoutEffect)((() => {
          if (ee) return (0, te.e)((ee => {
            let {
              height: Pe
            } = ee;
            Ne(fe(Pe))
          }))
        }), [ee]), ee && Pe
      }(he.hadFocus), ke = (0, Me.useRef)(null);
      (0, Me.useLayoutEffect)((() => {
        We && ke.current && (ke.current.scrollTop = 0)
      }), [We]);
      const De = (0, Re.l)(((ee, Pe) => Ce(Pe))) || We,
        Je = () => {
          Ke(!Ze)
        };
      return (0, Me.useEffect)((() => {
        (0, Le.t)()
      }), []), (0, je.jsxs)("div", {
        className: ye()("Onboarding", {
          OnboardingShort: We
        }),
        children: [(0, je.jsx)(xe.b, {
          children: qe("homePage:onboardingTitle")
        }), (0, je.jsxs)("div", {
          className: "OnboardingBody",
          ref: ke,
          children: [he.field, null !== Ve && (0, je.jsx)(Ee, {
            ...Xe("signIn"),
            onPress: () => {
              ue(!0)
            },
            held: "held" === Ve
          }), (0, je.jsx)(ne, {
            moreOptions: Ze,
            onToggleMoreOptions: Je,
            moreOptionsBelowPresets: !De
          })]
        }), (0, je.jsxs)("div", {
          className: "OnboardingFooter",
          children: [De && (0, je.jsx)(ze, {
            open: Ze,
            onToggle: Je
          }), (0, je.jsx)(Qe.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Xe("done"),
            onClick: () => {
              ue(!1)
            },
            children: qe("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  39067: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      f: () => Ye
    });
    var Me = Ne(2640),
      qe = Ne(2006);
    const ye = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(ee, Pe) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [Me, qe] of Pe) this.pending.set(Me, qe);
        if (null !== this.timer) return;
        const Ne = this.lastSentAt + 1100 - Date.now();
        Ne <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ne), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Pe = Array.from(this.pending, (ee => {
          let [Pe, Ne] = ee;
          return {
            KN: Pe,
            zN: Ne
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ne = this.heldWaiters;
        this.heldWaiters = [];
        const Me = qe.c.updateCosmetics(ee, Pe).then((() => !0), (ee => (console.error("Failed to update cosmetics", ee), !1))),
          ye = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([ye, Me]).then((ee => {
          let [Pe, Ne] = ee;
          return this.sendsInFlight--, Pe && Ne
        })), this.inFlight.then((ee => {
          for (const Pe of Ne) Pe(ee)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ee => {
          this.heldWaiters.push(ee)
        }))
      }
    };

    function Ye() {
      return ye.whenSaved()
    }

    function te(ee, Pe) {
      for (const [Ne, Me] of Pe) ee.setPlayerCosmetics(Ne, Me);
      if (null === Me.gameBridge.latest("connectedGame").websocketUrl) ye.save(ee, Pe);
      else
        for (const [Ne, qe] of Pe) Me.gameBridge.send("updateMyCosmetic", {
          KN: Ne,
          zN: qe
        })
    }
  },
  38740: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Xe,
      g: () => se,
      j: () => he,
      m: () => me
    });
    var Me = Ne(742),
      qe = Ne(1609),
      ye = Ne(1541),
      Ye = Ne(1464),
      te = Ne(2393);
    const le = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function se(ee) {
      return le[ee]
    }

    function Qe(ee) {
      return (0, te.d)(ee) ? "outdated" : ee instanceof Me.b ? 429 === ee.httpCode ? "busy" : "server" : "offline"
    }

    function xe(ee, Pe, Ne) {
      return (0, Ye.postJsonWithMetricsCookiesAndJsonResponse)(`${ye.clientSideServerUrls.indexUrl}${Pe}`, Ne, {
        retries: 3
      }, ee.getMetricsCookies()).catch((ee => (console.error("Bad response from the server when trying to change name:", Pe, ee), {
        outcome: "failed",
        failure: Qe(ee)
      })))
    }

    function Re(ee) {
      return "outcome" in ee && "failed" === ee.outcome
    }

    function Le(ee) {
      return console.error("Error when trying to get with new name from DB", ee), {
        outcome: "refused",
        message: ee
      }
    }
    async function me(ee) {
      const Pe = await xe(ee, "/index/name/random", {});
      return Re(Pe) ? Pe : "err" in Pe ? Le(Pe.err) : (ee.setPlayerName(Pe.name), {
        outcome: "changed",
        name: Pe.name
      })
    }
    async function he(ee, Pe) {
      const Ne = await xe(ee, "/index/name/update", {
        name: Pe
      });
      return Re(Ne) ? Ne : "err" in Ne ? Le(Ne.err) : Ne.nameExists ? {
        outcome: "taken"
      } : (ee.setPlayerName(Pe), {
        outcome: "changed",
        name: Pe
      })
    }

    function ue(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Me = 1 === Pe ? 1 : 10 ** (Pe - 1),
        ye = String(Me + Math.floor(Ne() * (10 ** Pe - Me)));
      return `${ee.slice(0,qe.h-Pe)}${ye}`
    }
    const He = [1, 2, 3, 4];
    async function Xe(ee, Pe) {
      const Ne = await he(ee, Pe);
      if ("taken" !== Ne.outcome) return Ne;
      for (const Me of He) {
        const Ne = ue(Pe, Me),
          qe = await he(ee, Ne);
        if ("taken" !== qe.outcome) return qe
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);