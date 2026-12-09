export const id = 249;
export const ids = [249];
export const modules = {
  40286: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      isMoreOptionsInFooter: () => Vt,
      isOnboardingShort: () => ct,
      showOnboardingPopup: () => zt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1418),
      Ut = ht(1492),
      Gt = ht(1631),
      et = ht(2623),
      kt = ht(1762),
      mt = ht(1188),
      Tt = ht(6106),
      Ot = ht(1901),
      rt = ht(432),
      ft = ht(1894),
      Kt = ht(2945),
      it = ht(1348),
      qt = ht(37536),
      ot = ht(3896),
      It = ht(2680),
      Qt = ht(1345),
      Yt = ht(1679),
      Bt = ht(1504);
    const Dt = "OnboardingMorePanel";

    function Mt(tt) {
      let {
        open: pt,
        onToggle: ht
      } = tt;
      const {
        t: Lt
      } = (0, bt.A)();
      return (0, Bt.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": pt,
        "aria-controls": pt ? Dt : void 0,
        onClick: () => {
          pt || (0, Tt.l)("more"), ht()
        },
        children: [Lt("homePage:onboardingMoreOptions"), (0, Bt.jsx)(Yt.e, {
          name: pt ? "caret-up" : "caret-down"
        })]
      })
    }
    const Ct = Object.entries(Ot.b).filter((tt => {
      let [, pt] = tt;
      return "default" === pt.cosmeticPack
    }));

    function jt(tt) {
      return ft.c.default.colourGroups[tt].colours.map(((tt, pt) => {
        let {
          rbg: ht,
          order: Lt
        } = tt;
        return {
          rbg: ht,
          order: Lt,
          index: pt
        }
      })).sort(((tt, pt) => tt.order - pt.order))
    }
    const lt = jt("eyes"),
      Xt = jt("skin");

    function st(tt, pt) {
      var ht;
      if (void 0 === pt || "default" !== (null === (ht = (0, Kt.j)(tt, pt)) || void 0 === ht ? void 0 : ht.cosmeticPack)) return null;
      const Lt = (0, Kt.f)(pt);
      return Lt && [Lt[0], Number(Lt[1])]
    }

    function dt(tt, pt, ht) {
      return `${tt}_${pt}_${ht}`
    }

    function Wt(tt) {
      let {
        label: pt,
        colours: ht,
        picked: Lt,
        onPick: Rt
      } = tt;
      const {
        t: Ut
      } = (0, bt.A)();
      return (0, Bt.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Bt.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: pt
        }), (0, Bt.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": pt,
          children: ht.map(((tt, pt) => {
            let {
              rbg: ht,
              index: bt
            } = tt;
            return (0, Bt.jsx)("button", {
              type: "button",
              className: At()("OnboardingSwatch", {
                OnboardingSwatchSelected: bt === Lt
              }),
              style: {
                backgroundColor: `rgb(${ht.join(",")})`
              },
              role: "radio",
              "aria-checked": bt === Lt,
              "aria-label": Ut("homePage:onboardingColour", {
                number: pt + 1
              }),
              onClick: () => {
                Rt(bt)
              }
            }, bt)
          }))
        })]
      })
    }

    function ut(tt) {
      let {
        moreOptions: pt,
        onToggleMoreOptions: ht,
        moreOptionsBelowPresets: Rt
      } = tt;
      const {
        t: Ut
      } = (0, bt.A)(), {
        userContext: Gt,
        isUserContextUpdating: et
      } = (0, Qt.d)(), [, kt] = (0, Lt.useReducer)((tt => tt + 1), 0), mt = (0, Lt.useRef)({}), Ot = (0, Lt.useRef)(null), ft = (0, Lt.useRef)({}), Kt = (0, It.d)(), Yt = {
        ...Gt.getPlayerCosmetics(),
        ...Ot.current
      }, jt = (0, Lt.useRef)(null);
      (0, Lt.useEffect)((() => {
        var tt;
        pt && (null === (tt = jt.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }))
      }), [pt]);
      const ut = (tt, pt) => {
          (0, qt.c)(tt, Object.entries(pt)), Kt.current ? kt() : tt.publishUpdateIfCurrent()
        },
        Pt = function(tt) {
          let {
            isDefault: pt = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const ht = {
            ...!et && Gt.isLoggedIn() ? ft.current : Ot.current,
            ...tt
          };
          if (!et) return Ot.current = null, ft.current = {}, void ut(Gt, ht);
          Ot.current = ht, pt || (ft.current = {
            ...ft.current,
            ...tt
          }), kt(), it.userContextManager.getCurrentUserContext().then((tt => {
            if (Ot.current !== ht) return;
            Ot.current = null;
            const pt = ft.current;
            ft.current = {};
            const Lt = tt.isLoggedIn() ? pt : ht;
            0 !== Object.keys(Lt).length ? ut(tt, Lt) : Kt.current && kt()
          })).catch((tt => {
            console.warn("Couldn't put on the onboarding look held for the account", tt), Ot.current === ht && (Ot.current = null, ft.current = {}, Kt.current && kt())
          }))
        },
        gt = (0, Lt.useRef)(!1);
      (0, Lt.useEffect)((() => {
        gt.current || (gt.current = !0, !et && Gt.isLoggedIn() || Pt((0, rt.qc)(Ct)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Lt.useEffect)((() => () => {
        Gt.publishUpdateIfCurrent()
      }), [Gt]);
      const Ft = st("eyes", Yt.eyes),
        nt = st("skin", Yt.skin);
      return (0, Bt.jsxs)(Bt.Fragment, {
        children: [(0, Bt.jsx)("div", {
          className: "OnboardingPresets",
          children: Ct.map(((tt, pt) => {
            let [ht, {
              cosmetics: Lt
            }] = tt;
            const Rt = function(tt, pt) {
              return Object.entries(pt).every((pt => {
                let [ht, Lt] = pt;
                return "skin" === ht || ("eyes" === ht ? (null === (Rt = st("eyes", tt.eyes)) || void 0 === Rt ? void 0 : Rt[0]) === (null === (At = st("eyes", Lt)) || void 0 === At ? void 0 : At[0]) : tt[ht] === Lt);
                var Rt, At
              }))
            }(Yt, Lt);
            return (0, Bt.jsx)("button", {
              type: "button",
              className: At()("OnboardingPreset", {
                OnboardingPresetSelected: Rt
              }),
              "aria-label": Ut("homePage:onboardingPreset", {
                number: pt + 1
              }),
              "aria-pressed": Rt,
              onClick: () => {
                (0, Tt.l)(`preset.${ht}`);
                const {
                  eyes: tt,
                  skin: pt
                } = mt.current;
                Pt({
                  ...Lt,
                  ...void 0 !== tt && {
                    eyes: dt("eyes", st("eyes", Lt.eyes)[0], tt)
                  },
                  ...void 0 !== pt && {
                    skin: dt("skin", "0", pt)
                  }
                })
              },
              children: (0, Bt.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${ht}_preview.png)`
                }
              })
            }, ht)
          }))
        }), Rt && (0, Bt.jsx)(Mt, {
          open: pt,
          onToggle: ht
        }), pt && (0, Bt.jsxs)("div", {
          ref: jt,
          id: Dt,
          className: "OnboardingMore",
          children: [(0, Bt.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Bt.jsx)(ot.d, {
              cosmetics: Yt
            })
          }), (0, Bt.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Bt.jsx)(Wt, {
              label: Ut("homePage:onboardingEyeColour"),
              colours: lt,
              picked: null === Ft || void 0 === Ft ? void 0 : Ft[1],
              onPick: tt => {
                var pt;
                (0, Tt.l)("eyes"), mt.current.eyes = tt, Pt({
                  eyes: dt("eyes", null !== (pt = null === Ft || void 0 === Ft ? void 0 : Ft[0]) && void 0 !== pt ? pt : "0", tt)
                })
              }
            }), (0, Bt.jsx)(Wt, {
              label: Ut("homePage:onboardingSkinColour"),
              colours: Xt,
              picked: null === nt || void 0 === nt ? void 0 : nt[1],
              onPick: tt => {
                (0, Tt.l)("skin"), mt.current.skin = tt, Pt({
                  skin: dt("skin", "0", tt)
                })
              }
            })]
          })]
        })]
      })
    }
    var Pt = ht(914),
      gt = ht(97),
      Ft = ht(2613);

    function nt(tt) {
      let {
        disabled: pt,
        loading: ht,
        onPress: Lt,
        withIcon: Rt
      } = tt;
      const {
        t: At
      } = (0, bt.A)();
      return (0, Bt.jsxs)(kt.e, {
        className: "OnboardingSignInButton",
        disabled: pt,
        loading: ht,
        onClick: Lt,
        children: [Rt && (0, Bt.jsx)(Yt.e, {
          name: "user"
        }), At("appPrompts:signInAction")]
      })
    }

    function vt(tt) {
      const {
        t: pt
      } = (0, bt.A)();
      return (0, Bt.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Bt.jsx)(Yt.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Bt.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Bt.jsx)("span", {
            children: pt("appPrompts:signInTitle")
          }), (0, Bt.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: pt("appPrompts:optional")
          })]
        }), (0, Bt.jsx)(nt, {
          ...tt,
          withIcon: !1
        })]
      })
    }
    var Zt = ht(1479),
      yt = ht(22),
      Nt = ht(37277),
      wt = ht(1771),
      xt = ht(2084);

    function Ht(tt) {
      const {
        t: pt
      } = (0, bt.A)(), {
        userContext: ht,
        isUserContextUpdating: Rt
      } = (0, Qt.d)(), At = Rt ? null : ht.getPlayerName(), Ut = (0, Lt.useRef)(null), [Gt, et] = (0, Lt.useState)((() => null === At ? (0, Zt.c)() : null)), [mt, Ot] = (0, Lt.useState)(null), [rt, ft] = (0, Lt.useState)(!1), [Kt, it] = (0, Lt.useState)(!1), qt = (0, Lt.useRef)("km"), ot = (0, It.d)(), Dt = (0, Lt.useRef)(null !== Gt), Mt = (0, Lt.useRef)(!1), Ct = (0, Lt.useRef)(null), jt = null !== Gt && void 0 !== Gt ? Gt : At, lt = (0, Lt.useRef)(null), Xt = tt => {
        Ut.current && (Ut.current.value = tt), et(tt)
      }, st = (0, Lt.useRef)(!1);
      (0, Lt.useEffect)((() => {
        var tt, pt;
        !Kt && st.current && (st.current = !1, null === (tt = Ut.current) || void 0 === tt || tt.focus(), null === (pt = Ut.current) || void 0 === pt || pt.select())
      }), [Kt]);
      const dt = (0, Lt.useRef)(null);
      (0, Lt.useEffect)((() => {
        var tt;
        null !== mt && (null === (tt = dt.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }))
      }), [mt]);
      const Wt = (tt, pt) => {
        const ht = document.activeElement === Ut.current || st.current;
        it(!0), Ot(null), tt.then((tt => {
          ot.current && (it(!1), st.current = ht, pt(tt))
        }))
      };
      (0, Lt.useEffect)((() => {
        var tt, pt;
        yt.b.get("isTouchScreen") || (null === (tt = Ut.current) || void 0 === tt || tt.focus(), null === (pt = Ut.current) || void 0 === pt || pt.select())
      }), []);
      const ut = () => {
          (0, Tt.o)(qt.current), tt()
        },
        Pt = (tt, pt) => {
          var ht, Lt;
          if (Ct.current === tt) return qt.current = null !== (ht = null === (Lt = lt.current) || void 0 === Lt ? void 0 : Lt.outcome) && void 0 !== ht ? ht : "km", void ut();
          Ct.current = tt, Ot(pt)
        },
        gt = tt => "refused" === tt.outcome ? tt.message : pt((0, Nt.d)(tt.failure)),
        Ft = tt => !(tt.length >= Zt.e) && (Ot({
          kind: "error",
          message: pt("homePage:changeNameMinLengthError", {
            length: Zt.e
          })
        }), !0),
        nt = tt => {
          var Lt, Rt, bt;
          tt.toLowerCase() !== (null === (Lt = null !== (Rt = null === (bt = lt.current) || void 0 === bt ? void 0 : bt.name) && void 0 !== Rt ? Rt : At) || void 0 === Lt ? void 0 : Lt.toLowerCase()) ? Ft(tt) || Wt((0, Nt.b)(ht, tt), (ht => {
            "taken" !== ht.outcome ? "refused" !== ht.outcome && "failed" !== ht.outcome ? ht.name !== tt ? (qt.current = "suffixed", lt.current = {
              name: ht.name,
              outcome: qt.current
            }, Xt(ht.name), Ot({
              kind: "suffixed",
              taken: tt,
              name: ht.name
            })) : ut() : Pt(tt, {
              kind: "error",
              message: gt(ht)
            }) : Pt(tt, {
              kind: "error",
              message: pt("homePage:onboardingNameAllTaken")
            })
          })) : ut()
        };
      (0, Lt.useEffect)((() => {
        if (!Kt || null !== At || !Mt.current) return;
        const tt = setTimeout((() => {
          Mt.current = !1, it(!1), Pt(jt, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(tt)
        }
      }), [Kt, At]), (0, Lt.useEffect)((() => {
        if (null === At) return;
        const tt = Dt.current && "km" === qt.current && ht.isLoggedIn();
        Dt.current = !1, Ct.current = null, "noAccount" === (null === mt || void 0 === mt ? void 0 : mt.kind) && Ot(null), tt && Xt(At), Mt.current && (Mt.current = !1, it(!1), nt(tt ? At : jt))
      }), [At]);
      const vt = "error" === (null === mt || void 0 === mt ? void 0 : mt.kind) ? mt.message : "noAccount" === (null === mt || void 0 === mt ? void 0 : mt.kind) ? pt("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Bt.jsxs)("div", {
          className: "OnboardingNameField",
          ref: dt,
          onFocus: tt => {
            tt.target === Ut.current && ft(!0)
          },
          children: [(0, Bt.jsx)("div", {
            className: "OnboardingSubtitle",
            children: pt("general:name")
          }), null === jt && (0, Bt.jsx)(wt.b, {}), null !== jt && (0, Bt.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Bt.jsx)(xt.b, {
              className: "OnboardingNameInput",
              ariaLabel: pt("general:name"),
              maxLength: Zt.d,
              defaultValue: jt,
              domRef: Ut,
              forcedText: Kt ? jt : null,
              onEnter: () => {
                var tt;
                null === (tt = Ut.current) || void 0 === tt || tt.blur()
              },
              onValueChange: tt => {
                const ht = (0, Zt.g)(tt);
                ht !== tt && Ut.current && (Ut.current.value = ht), Ot(ht !== tt ? {
                  kind: "error",
                  message: pt("homePage:nameCharacters")
                } : null), ht !== jt && (qt.current = "changed"), et(ht)
              }
            }), (0, Bt.jsx)(kt.e, {
              className: "OnboardingRandomName",
              ariaLabel: pt("homePage:onboardingRandomName"),
              disabled: Kt,
              onClick: () => {
                (() => {
                  if (Ot(null), null === At || ht.isLoggedIn()) return Xt((0, Zt.c)()), void(qt.current = "rolled");
                  Wt((0, Nt.f)(ht), (tt => {
                    var pt, Lt;
                    if ("refused" === tt.outcome || "failed" === tt.outcome) return Xt(ht.getPlayerName()), qt.current = null !== (pt = null === (Lt = lt.current) || void 0 === Lt ? void 0 : Lt.outcome) && void 0 !== pt ? pt : "km", void Ot({
                      kind: "error",
                      message: gt(tt)
                    });
                    qt.current = "rolled", lt.current = {
                      name: tt.name,
                      outcome: "rolled"
                    }, Xt(tt.name)
                  }))
                })()
              },
              children: (0, Bt.jsx)(Yt.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === mt || void 0 === mt ? void 0 : mt.kind) && (0, Bt.jsx)("div", {
            className: "OnboardingNameNote",
            children: pt("homePage:onboardingNameSuffixed", {
              taken: mt.taken,
              name: mt.name
            })
          }), null !== vt && (0, Bt.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: vt
          })]
        }),
        submit: () => {
          if (!Kt && null !== jt) {
            if (null === At) {
              if (Ft(jt)) return;
              return st.current = document.activeElement === Ut.current, Mt.current = !0, it(!0), void Ot(null)
            }
            nt(jt)
          }
        },
        busy: Kt,
        ready: null !== jt,
        hadFocus: rt
      }
    }

    function Vt(tt) {
      return tt < 500
    }

    function ct(tt) {
      return tt < 320
    }

    function zt() {
      const tt = {
          finished: !1,
          signIn: !1
        },
        pt = {
          press: null
        };
      return Gt.NotificationProvider.showCustomPopup({
        body: ht => (0, Bt.jsx)(Et, {
          onFinish: pt => {
            tt.finished || ((0, Tt.i)(), pt && (0, Tt.w)(), tt.finished = !0, tt.signIn = pt, ht())
          },
          doneRef: pt
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var tt;
          null === (tt = pt.press) || void 0 === tt || tt.call(pt)
        },
        onClose: () => {
          tt.finished || (0, Tt.f)(), tt.signIn && (0, et.f)()
        }
      })
    }

    function Et(tt) {
      let {
        onFinish: pt,
        doneRef: ht
      } = tt;
      const {
        t: Rt
      } = (0, bt.A)(), [Gt, et] = (0, Lt.useState)(!1), Ot = (0, Lt.useRef)(!1), rt = Ht((() => {
        pt(Ot.current)
      })), ft = tt => {
        Ot.current = tt, et(tt), rt.submit()
      };
      (0, Lt.useEffect)((() => {
        !rt.busy && Gt && et(!1)
      }), [rt.busy, Gt]);
      const Kt = rt.busy ? Gt ? "signIn" : "done" : null,
        it = tt => ({
          loading: Kt === tt,
          disabled: !rt.ready || null !== Kt && Kt !== tt
        }),
        qt = rt.ready && !rt.busy ? () => {
          ft(!1)
        } : null,
        ot = function() {
          const tt = "one_screen_signin" === Pt.c.onboarding_popup_v1 && (0, gt.isMobileApp)(),
            [pt, ht] = (0, Lt.useState)(!1),
            Rt = (0, It.d)();
          (0, Lt.useEffect)((() => {
            tt && (0, Ft.h)().then((tt => {
              Rt.current && ht(tt)
            }))
          }), [tt, Rt]);
          const {
            userContext: At,
            isUserContextUpdating: bt
          } = (0, Qt.d)(), [Ut, Gt] = (0, Lt.useState)(!bt);
          (0, Lt.useEffect)((() => {
            bt || Gt(!0)
          }), [bt]);
          const et = tt && pt && Ut && !At.isLoggedIn(),
            kt = (0, Lt.useRef)(!1);
          return (0, Lt.useEffect)((() => {
            et && !kt.current && (kt.current = !0, (0, Tt.s)())
          }), [et]), et
        }(),
        Yt = () => {
          ft(!0)
        };
      (0, Lt.useEffect)((() => (ht.press = qt, () => {
        ht.press = null
      })));
      const [Dt, Ct] = (0, Lt.useState)(!1), jt = function(tt) {
        const [pt, ht] = (0, Lt.useState)(!1);
        return (0, Lt.useLayoutEffect)((() => {
          if (tt) return (0, Ut.b)((tt => {
            let {
              height: pt
            } = tt;
            ht(ct(pt))
          }))
        }), [tt]), tt && pt
      }(rt.hadFocus), lt = (0, Lt.useRef)(null);
      (0, Lt.useLayoutEffect)((() => {
        jt && lt.current && (lt.current.scrollTop = 0)
      }), [jt]);
      const Xt = (0, mt.m)(((tt, pt) => Vt(pt))) || jt,
        st = () => {
          Ct(!Dt)
        };
      return (0, Lt.useEffect)((() => {
        (0, Tt.q)()
      }), []), (0, Bt.jsxs)("div", {
        className: At()("Onboarding", {
          OnboardingShort: jt
        }),
        children: [(0, Bt.jsx)("div", {
          className: "OnboardingTitle",
          children: Rt("homePage:onboardingTitle")
        }), (0, Bt.jsxs)("div", {
          className: "OnboardingBody",
          ref: lt,
          children: [rt.field, (0, Bt.jsx)(ut, {
            moreOptions: Dt,
            onToggleMoreOptions: st,
            moreOptionsBelowPresets: !Xt
          })]
        }), ot && !Xt && (0, Bt.jsx)(vt, {
          ...it("signIn"),
          onPress: Yt
        }), (0, Bt.jsxs)("div", {
          className: "OnboardingFooter",
          children: [Xt && (0, Bt.jsx)(Mt, {
            open: Dt,
            onToggle: st
          }), ot && Xt && (0, Bt.jsx)(nt, {
            ...it("signIn"),
            onPress: Yt,
            withIcon: !0
          }), (0, Bt.jsx)(kt.m, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...it("done"),
            onClick: () => {
              ft(!1)
            },
            children: Rt("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37536: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(2391),
      Rt = ht(1823);
    const At = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(tt, pt) {
        tt !== this.userContext && this.sendHeld(), this.userContext = tt;
        for (const [Lt, Rt] of pt) this.pending.set(Lt, Rt);
        if (null !== this.timer) return;
        const ht = this.lastSentAt + 1100 - Date.now();
        ht <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), ht), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const pt = Array.from(this.pending, (tt => {
          let [pt, ht] = tt;
          return {
            HL: pt,
            VL: ht
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Rt.d.updateCosmetics(tt, pt).catch((tt => {
          console.error("Failed to update cosmetics", tt)
        }))
      }
    };

    function bt(tt, pt) {
      for (const [ht, Lt] of pt) tt.setPlayerCosmetics(ht, Lt);
      if (null === Lt.gameBridge.latest("connectedGame").websocketUrl) At.save(tt, pt);
      else
        for (const [ht, Rt] of pt) Lt.gameBridge.send("updateMyCosmetic", {
          HL: ht,
          VL: Rt
        })
    }
  },
  37277: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => qt,
      d: () => et,
      e: () => ft,
      f: () => rt
    });
    var Lt = ht(707),
      Rt = ht(1479),
      At = ht(1429),
      bt = ht(1348),
      Ut = ht(2165);
    const Gt = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function et(tt) {
      return Gt[tt]
    }

    function kt(tt) {
      return (0, Ut.d)(tt) ? "outdated" : tt instanceof Lt.b ? 429 === tt.httpCode ? "busy" : "server" : "offline"
    }

    function mt(tt, pt, ht) {
      return (0, bt.postJsonWithMetricsCookiesAndJsonResponse)(`${At.clientSideServerUrls.indexUrl}${pt}`, ht, {
        retries: 3
      }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", pt, tt), {
        outcome: "failed",
        failure: kt(tt)
      })))
    }

    function Tt(tt) {
      return "outcome" in tt && "failed" === tt.outcome
    }

    function Ot(tt) {
      return console.error("Error when trying to get with new name from DB", tt), {
        outcome: "refused",
        message: tt
      }
    }
    async function rt(tt) {
      const pt = await mt(tt, "/index/name/random", {});
      return Tt(pt) ? pt : "err" in pt ? Ot(pt.err) : (tt.setPlayerName(pt.name), {
        outcome: "changed",
        name: pt.name
      })
    }
    async function ft(tt, pt) {
      const ht = await mt(tt, "/index/name/update", {
        name: pt
      });
      return Tt(ht) ? ht : "err" in ht ? Ot(ht.err) : ht.nameExists ? {
        outcome: "taken"
      } : (tt.setPlayerName(pt), {
        outcome: "changed",
        name: pt
      })
    }

    function Kt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Lt = 1 === pt ? 1 : 10 ** (pt - 1),
        At = String(Lt + Math.floor(ht() * (10 ** pt - Lt)));
      return `${tt.slice(0,Rt.d-pt)}${At}`
    }
    const it = [1, 2, 3, 4];
    async function qt(tt, pt) {
      const ht = await ft(tt, pt);
      if ("taken" !== ht.outcome) return ht;
      for (const Lt of it) {
        const ht = Kt(pt, Lt),
          Rt = await ft(tt, ht);
        if ("taken" !== Rt.outcome) return Rt
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);