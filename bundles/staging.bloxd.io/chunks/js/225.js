export const id = 225;
export const ids = [225];
export const modules = {
  38406: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      isMoreOptionsInFooter: () => Ws,
      showOnboardingPopup: () => Xs
    });
    var Ts = fs(53),
      ws = fs(1260),
      Ds = fs(1521),
      Ks = fs(2344),
      ls = fs(1602),
      Fs = fs(801),
      vs = fs(5300),
      Us = fs(1721),
      Hs = fs(351),
      as = fs(1713),
      Bs = fs(3174),
      Os = fs(1165),
      As = fs.n(Os),
      Ms = fs(1192),
      ys = fs(38410),
      es = fs(3405),
      ns = fs(5023),
      Ns = fs(1183),
      cs = fs(1500),
      Gs = fs(1357);
    const Cs = "OnboardingMorePanel";

    function ks(ss) {
      let {
        open: Qs,
        onToggle: fs
      } = ss;
      const {
        t: Ts
      } = (0, ws.D)();
      return (0, Gs.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Qs,
        "aria-controls": Qs ? Cs : void 0,
        onClick: () => {
          Qs || (0, vs.e)("more"), fs()
        },
        children: [Ts("homePage:onboardingMoreOptions"), (0, Gs.jsx)(cs.e, {
          name: Qs ? "caret-up" : "caret-down"
        })]
      })
    }
    const hs = Object.entries(Us.e).filter((ss => {
      let [, Qs] = ss;
      return "default" === Qs.cosmeticPack
    }));

    function Zs(ss) {
      return as.b.default.colourGroups[ss].colours.map(((ss, Qs) => {
        let {
          rbg: fs,
          order: Ts
        } = ss;
        return {
          rbg: fs,
          order: Ts,
          index: Qs
        }
      })).sort(((ss, Qs) => ss.order - Qs.order))
    }
    const Ls = Zs("eyes"),
      ds = Zs("skin");

    function ts(ss, Qs) {
      var fs;
      if (void 0 === Qs || "default" !== (null === (fs = (0, Bs.p)(ss, Qs)) || void 0 === fs ? void 0 : fs.cosmeticPack)) return null;
      const Ts = (0, Bs.m)(Qs);
      return Ts && [Ts[0], Number(Ts[1])]
    }

    function rs(ss, Qs, fs) {
      return `${ss}_${Qs}_${fs}`
    }

    function us(ss) {
      let {
        label: Qs,
        colours: fs,
        picked: Ts,
        onPick: Ds
      } = ss;
      const {
        t: Ks
      } = (0, ws.D)();
      return (0, Gs.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Gs.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Qs
        }), (0, Gs.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Qs,
          children: fs.map(((ss, Qs) => {
            let {
              rbg: fs,
              index: ws
            } = ss;
            return (0, Gs.jsx)("button", {
              type: "button",
              className: As()("OnboardingSwatch", {
                OnboardingSwatchSelected: ws === Ts
              }),
              style: {
                backgroundColor: `rgb(${fs.join(",")})`
              },
              role: "radio",
              "aria-checked": ws === Ts,
              "aria-label": Ks("homePage:onboardingColour", {
                number: Qs + 1
              }),
              onClick: () => {
                Ds(ws)
              }
            }, ws)
          }))
        })]
      })
    }

    function Is(ss) {
      let {
        moreOptions: Qs,
        onToggleMoreOptions: fs,
        moreOptionsBelowPresets: Ds
      } = ss;
      const {
        t: Ks
      } = (0, ws.D)(), {
        userContext: ls,
        isUserContextUpdating: Fs
      } = (0, Ns.e)(), [, Us] = (0, Ts.useReducer)((ss => ss + 1), 0), as = (0, Ts.useRef)({}), Bs = (0, Ts.useRef)(null), Os = (0, Ts.useRef)({}), cs = (0, ns.b)(), Zs = {
        ...ls.getPlayerCosmetics(),
        ...Bs.current
      }, Is = (0, Ts.useRef)(null);
      (0, Ts.useEffect)((() => {
        var ss;
        Qs && (null === (ss = Is.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [Qs]);
      const ps = (ss, Qs) => {
          (0, ys.e)(ss, Object.entries(Qs)), cs.current ? Us() : ss.publishUpdateIfCurrent()
        },
        xs = function(ss) {
          let {
            isDefault: Qs = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const fs = {
            ...!Fs && ls.isLoggedIn() ? Os.current : Bs.current,
            ...ss
          };
          if (!Fs) return Bs.current = null, Os.current = {}, void ps(ls, fs);
          Bs.current = fs, Qs || (Os.current = {
            ...Os.current,
            ...ss
          }), Us(), Ms.userContextManager.getCurrentUserContext().then((ss => {
            if (Bs.current !== fs) return;
            Bs.current = null;
            const Qs = Os.current;
            Os.current = {};
            const Ts = ss.isLoggedIn() ? Qs : fs;
            0 !== Object.keys(Ts).length ? ps(ss, Ts) : cs.current && Us()
          })).catch((ss => {
            console.warn("Couldn't put on the onboarding look held for the account", ss), Bs.current === fs && (Bs.current = null, Os.current = {}, cs.current && Us())
          }))
        },
        qs = (0, Ts.useRef)(!1);
      (0, Ts.useEffect)((() => {
        qs.current || (qs.current = !0, !Fs && ls.isLoggedIn() || xs((0, Hs.uc)(hs)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Ts.useEffect)((() => () => {
        ls.publishUpdateIfCurrent()
      }), [ls]);
      const ms = ts("eyes", Zs.eyes),
        is = ts("skin", Zs.skin);
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsx)("div", {
          className: "OnboardingPresets",
          children: hs.map(((ss, Qs) => {
            let [fs, {
              cosmetics: Ts
            }] = ss;
            const ws = function(ss, Qs) {
              return Object.entries(Qs).every((Qs => {
                let [fs, Ts] = Qs;
                return "skin" === fs || ("eyes" === fs ? (null === (ws = ts("eyes", ss.eyes)) || void 0 === ws ? void 0 : ws[0]) === (null === (Ds = ts("eyes", Ts)) || void 0 === Ds ? void 0 : Ds[0]) : ss[fs] === Ts);
                var ws, Ds
              }))
            }(Zs, Ts);
            return (0, Gs.jsx)("button", {
              type: "button",
              className: As()("OnboardingPreset", {
                OnboardingPresetSelected: ws
              }),
              "aria-label": Ks("homePage:onboardingPreset", {
                number: Qs + 1
              }),
              "aria-pressed": ws,
              onClick: () => {
                (0, vs.e)(`preset.${fs}`);
                const {
                  eyes: ss,
                  skin: Qs
                } = as.current;
                xs({
                  ...Ts,
                  ...void 0 !== ss && {
                    eyes: rs("eyes", ts("eyes", Ts.eyes)[0], ss)
                  },
                  ...void 0 !== Qs && {
                    skin: rs("skin", "0", Qs)
                  }
                })
              },
              children: (0, Gs.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${fs}_preview.png)`
                }
              })
            }, fs)
          }))
        }), Ds && (0, Gs.jsx)(ks, {
          open: Qs,
          onToggle: fs
        }), Qs && (0, Gs.jsxs)("div", {
          ref: Is,
          id: Cs,
          className: "OnboardingMore",
          children: [(0, Gs.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Gs.jsx)(es.c, {
              cosmetics: Zs
            })
          }), (0, Gs.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Gs.jsx)(us, {
              label: Ks("homePage:onboardingEyeColour"),
              colours: Ls,
              picked: null === ms || void 0 === ms ? void 0 : ms[1],
              onPick: ss => {
                var Qs;
                (0, vs.e)("eyes"), as.current.eyes = ss, xs({
                  eyes: rs("eyes", null !== (Qs = null === ms || void 0 === ms ? void 0 : ms[0]) && void 0 !== Qs ? Qs : "0", ss)
                })
              }
            }), (0, Gs.jsx)(us, {
              label: Ks("homePage:onboardingSkinColour"),
              colours: ds,
              picked: null === is || void 0 === is ? void 0 : is[1],
              onPick: ss => {
                (0, vs.e)("skin"), as.current.skin = ss, xs({
                  skin: rs("skin", "0", ss)
                })
              }
            })]
          })]
        })]
      })
    }
    var ps = fs(272),
      xs = fs(101),
      qs = fs(2337);

    function ms(ss) {
      let {
        disabled: Qs,
        loading: fs,
        onPress: Ts,
        withIcon: Ds
      } = ss;
      const {
        t: Ks
      } = (0, ws.D)();
      return (0, Gs.jsxs)(ls.h, {
        className: "OnboardingSignInButton",
        disabled: Qs,
        loading: fs,
        onClick: Ts,
        children: [Ds && (0, Gs.jsx)(cs.e, {
          name: "user"
        }), Ks("appPrompts:signInAction")]
      })
    }

    function is(ss) {
      const {
        t: Qs
      } = (0, ws.D)();
      return (0, Gs.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Gs.jsx)(cs.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Gs.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Gs.jsx)("span", {
            children: Qs("appPrompts:signInTitle")
          }), (0, Gs.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Qs("appPrompts:optional")
          })]
        }), (0, Gs.jsx)(ms, {
          ...ss,
          withIcon: !1
        })]
      })
    }
    var Vs = fs(1338),
      Es = fs(20),
      zs = fs(35600),
      Ys = fs(1491),
      gs = fs(1839);

    function bs(ss) {
      const {
        t: Qs
      } = (0, ws.D)(), {
        userContext: fs,
        isUserContextUpdating: Ds
      } = (0, Ns.e)(), Ks = Ds ? null : fs.getPlayerName(), Fs = (0, Ts.useRef)(null), [Us, Hs] = (0, Ts.useState)((() => null === Ks ? (0, Vs.f)() : null)), [as, Bs] = (0, Ts.useState)(null), [Os, As] = (0, Ts.useState)(!1), Ms = (0, Ts.useRef)("QH"), ys = (0, ns.b)(), es = (0, Ts.useRef)(null !== Us), Cs = (0, Ts.useRef)(!1), ks = (0, Ts.useRef)(null), hs = null !== Us && void 0 !== Us ? Us : Ks, Zs = (0, Ts.useRef)(null), Ls = ss => {
        Fs.current && (Fs.current.value = ss), Hs(ss)
      }, ds = (0, Ts.useRef)(!1);
      (0, Ts.useEffect)((() => {
        var ss, Qs;
        !Os && ds.current && (ds.current = !1, null === (ss = Fs.current) || void 0 === ss || ss.focus(), null === (Qs = Fs.current) || void 0 === Qs || Qs.select())
      }), [Os]);
      const ts = (0, Ts.useRef)(null);
      (0, Ts.useEffect)((() => {
        var ss;
        null !== as && (null === (ss = ts.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [as]);
      const rs = (ss, Qs) => {
        const fs = document.activeElement === Fs.current || ds.current;
        As(!0), Bs(null), ss.then((ss => {
          ys.current && (As(!1), ds.current = fs, Qs(ss))
        }))
      };
      (0, Ts.useEffect)((() => {
        var ss, Qs;
        Es.d.get("isTouchScreen") || (null === (ss = Fs.current) || void 0 === ss || ss.focus(), null === (Qs = Fs.current) || void 0 === Qs || Qs.select())
      }), []);
      const us = () => {
          (0, vs.f)(Ms.current), ss()
        },
        Is = (ss, Qs) => {
          var fs, Ts;
          if (ks.current === ss) return Ms.current = null !== (fs = null === (Ts = Zs.current) || void 0 === Ts ? void 0 : Ts.outcome) && void 0 !== fs ? fs : "QH", void us();
          ks.current = ss, Bs(Qs)
        },
        ps = ss => "refused" === ss.outcome ? ss.message : Qs((0, zs.c)(ss.failure)),
        xs = ss => !(ss.length >= Vs.l) && (Bs({
          kind: "error",
          message: Qs("homePage:changeNameMinLengthError", {
            length: Vs.l
          })
        }), !0),
        qs = ss => {
          var Ts, ws, Ds;
          ss.toLowerCase() !== (null === (Ts = null !== (ws = null === (Ds = Zs.current) || void 0 === Ds ? void 0 : Ds.name) && void 0 !== ws ? ws : Ks) || void 0 === Ts ? void 0 : Ts.toLowerCase()) ? xs(ss) || rs((0, zs.b)(fs, ss), (fs => {
            "taken" !== fs.outcome ? "refused" !== fs.outcome && "failed" !== fs.outcome ? fs.name !== ss ? (Ms.current = "suffixed", Zs.current = {
              name: fs.name,
              outcome: Ms.current
            }, Ls(fs.name), Bs({
              kind: "suffixed",
              taken: ss,
              name: fs.name
            })) : us() : Is(ss, {
              kind: "error",
              message: ps(fs)
            }) : Is(ss, {
              kind: "error",
              message: Qs("homePage:onboardingNameAllTaken")
            })
          })) : us()
        };
      (0, Ts.useEffect)((() => {
        if (!Os || null !== Ks || !Cs.current) return;
        const ss = setTimeout((() => {
          Cs.current = !1, As(!1), Is(hs, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ss)
        }
      }), [Os, Ks]), (0, Ts.useEffect)((() => {
        if (null === Ks) return;
        const ss = es.current && "QH" === Ms.current && fs.isLoggedIn();
        es.current = !1, ks.current = null, "noAccount" === (null === as || void 0 === as ? void 0 : as.kind) && Bs(null), ss && Ls(Ks), Cs.current && (Cs.current = !1, As(!1), qs(ss ? Ks : hs))
      }), [Ks]);
      const ms = "error" === (null === as || void 0 === as ? void 0 : as.kind) ? as.message : "noAccount" === (null === as || void 0 === as ? void 0 : as.kind) ? Qs("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Gs.jsxs)("div", {
          className: "OnboardingNameField",
          ref: ts,
          children: [(0, Gs.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Qs("general:name")
          }), null === hs && (0, Gs.jsx)(Ys.c, {}), null !== hs && (0, Gs.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Gs.jsx)(gs.e, {
              className: "OnboardingNameInput",
              ariaLabel: Qs("general:name"),
              maxLength: Vs.h,
              defaultValue: hs,
              domRef: Fs,
              forcedText: Os ? hs : null,
              onEnter: () => {
                var ss;
                null === (ss = Fs.current) || void 0 === ss || ss.blur()
              },
              onValueChange: ss => {
                const fs = (0, Vs.s)(ss);
                fs !== ss && Fs.current && (Fs.current.value = fs), Bs(fs !== ss ? {
                  kind: "error",
                  message: Qs("homePage:nameCharacters")
                } : null), fs !== hs && (Ms.current = "changed"), Hs(fs)
              }
            }), (0, Gs.jsx)(ls.h, {
              className: "OnboardingRandomName",
              ariaLabel: Qs("homePage:onboardingRandomName"),
              disabled: Os,
              onClick: () => {
                (() => {
                  if (Bs(null), null === Ks || fs.isLoggedIn()) return Ls((0, Vs.f)()), void(Ms.current = "rolled");
                  rs((0, zs.g)(fs), (ss => {
                    var Qs, Ts;
                    if ("refused" === ss.outcome || "failed" === ss.outcome) return Ls(fs.getPlayerName()), Ms.current = null !== (Qs = null === (Ts = Zs.current) || void 0 === Ts ? void 0 : Ts.outcome) && void 0 !== Qs ? Qs : "QH", void Bs({
                      kind: "error",
                      message: ps(ss)
                    });
                    Ms.current = "rolled", Zs.current = {
                      name: ss.name,
                      outcome: "rolled"
                    }, Ls(ss.name)
                  }))
                })()
              },
              children: (0, Gs.jsx)(cs.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === as || void 0 === as ? void 0 : as.kind) && (0, Gs.jsx)("div", {
            className: "OnboardingNameNote",
            children: Qs("homePage:onboardingNameSuffixed", {
              taken: as.taken,
              name: as.name
            })
          }), null !== ms && (0, Gs.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: ms
          })]
        }),
        submit: () => {
          if (!Os && null !== hs) {
            if (null === Ks) {
              if (xs(hs)) return;
              return ds.current = document.activeElement === Fs.current, Cs.current = !0, As(!0), void Bs(null)
            }
            qs(hs)
          }
        },
        busy: Os,
        ready: null !== hs
      }
    }

    function Ws(ss) {
      return ss < 500
    }

    function Xs() {
      const ss = {
          finished: !1,
          signIn: !1
        },
        Qs = {
          press: null
        };
      return Ds.NotificationProvider.showCustomPopup({
        body: fs => (0, Gs.jsx)(Rs, {
          onFinish: Qs => {
            ss.finished || ((0, vs.d)(), Qs && (0, vs.r)(), ss.finished = !0, ss.signIn = Qs, fs())
          },
          doneRef: Qs
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var ss;
          null === (ss = Qs.press) || void 0 === ss || ss.call(Qs)
        },
        onClose: () => {
          ss.finished || (0, vs.c)(), ss.signIn && (0, Ks.e)()
        }
      })
    }

    function Rs(ss) {
      let {
        onFinish: Qs,
        doneRef: fs
      } = ss;
      const {
        t: Ds
      } = (0, ws.D)(), [Ks, Us] = (0, Ts.useState)(!1), Hs = (0, Ts.useRef)(!1), as = bs((() => {
        Qs(Hs.current)
      })), Bs = ss => {
        Hs.current = ss, Us(ss), as.submit()
      };
      (0, Ts.useEffect)((() => {
        !as.busy && Ks && Us(!1)
      }), [as.busy, Ks]);
      const Os = as.busy ? Ks ? "signIn" : "done" : null,
        As = ss => ({
          loading: Os === ss,
          disabled: !as.ready || null !== Os && Os !== ss
        }),
        Ms = as.ready && !as.busy ? () => {
          Bs(!1)
        } : null,
        ys = function() {
          const ss = "one_screen_signin" === ps.d.onboarding_popup_v1 && (0, xs.isMobileApp)(),
            [Qs, fs] = (0, Ts.useState)(!1),
            ws = (0, ns.b)();
          (0, Ts.useEffect)((() => {
            ss && (0, qs.c)().then((ss => {
              ws.current && fs(ss)
            }))
          }), [ss, ws]);
          const {
            userContext: Ds,
            isUserContextUpdating: Ks
          } = (0, Ns.e)(), [ls, Fs] = (0, Ts.useState)(!Ks);
          (0, Ts.useEffect)((() => {
            Ks || Fs(!0)
          }), [Ks]);
          const Us = ss && Qs && ls && !Ds.isLoggedIn(),
            Hs = (0, Ts.useRef)(!1);
          return (0, Ts.useEffect)((() => {
            Us && !Hs.current && (Hs.current = !0, (0, vs.n)())
          }), [Us]), Us
        }(),
        es = () => {
          Bs(!0)
        };
      (0, Ts.useEffect)((() => (fs.press = Ms, () => {
        fs.press = null
      })));
      const [cs, Cs] = (0, Ts.useState)(!1), hs = (0, Fs.l)(((ss, Qs) => Ws(Qs))), Zs = () => {
        Cs(!cs)
      };
      return (0, Ts.useEffect)((() => {
        (0, vs.j)()
      }), []), (0, Gs.jsxs)("div", {
        className: "Onboarding",
        children: [(0, Gs.jsx)("div", {
          className: "OnboardingTitle",
          children: Ds("homePage:onboardingTitle")
        }), (0, Gs.jsxs)("div", {
          className: "OnboardingBody",
          children: [as.field, (0, Gs.jsx)(Is, {
            moreOptions: cs,
            onToggleMoreOptions: Zs,
            moreOptionsBelowPresets: !hs
          })]
        }), ys && !hs && (0, Gs.jsx)(is, {
          ...As("signIn"),
          onPress: es
        }), (0, Gs.jsxs)("div", {
          className: "OnboardingFooter",
          children: [hs && (0, Gs.jsx)(ks, {
            open: cs,
            onToggle: Zs
          }), ys && hs && (0, Gs.jsx)(ms, {
            ...As("signIn"),
            onPress: es,
            withIcon: !0
          }), (0, Gs.jsx)(ls.o, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...As("done"),
            onClick: () => {
              Bs(!1)
            },
            children: Ds("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  38410: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(2147),
      ws = fs(1653);
    const Ds = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Qs) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [Ts, ws] of Qs) this.pending.set(Ts, ws);
        if (null !== this.timer) return;
        const fs = this.lastSentAt + 1100 - Date.now();
        fs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), fs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Qs = Array.from(this.pending, (ss => {
          let [Qs, fs] = ss;
          return {
            IQ: Qs,
            pQ: fs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ws.c.updateCosmetics(ss, Qs).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ks(ss, Qs) {
      for (const [fs, Ts] of Qs) ss.setPlayerCosmetics(fs, Ts);
      if (null === Ts.gameBridge.latest("connectedGame").websocketUrl) Ds.save(ss, Qs);
      else
        for (const [fs, ws] of Qs) Ts.gameBridge.send("updateMyCosmetic", {
          IQ: fs,
          pQ: ws
        })
    }
  },
  35600: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => es,
      c: () => vs,
      f: () => As,
      g: () => Os
    });
    var Ts = fs(155),
      ws = fs(1338),
      Ds = fs(1272),
      Ks = fs(1192),
      ls = fs(1914);
    const Fs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function vs(ss) {
      return Fs[ss]
    }

    function Us(ss) {
      return (0, ls.c)(ss) ? "outdated" : ss instanceof Ts.d ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Hs(ss, Qs, fs) {
      return (0, Ks.postJsonWithMetricsCookiesAndJsonResponse)(`${Ds.clientSideServerUrls.indexUrl}${Qs}`, fs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", Qs, ss), {
        outcome: "failed",
        failure: Us(ss)
      })))
    }

    function as(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function Bs(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function Os(ss) {
      const Qs = await Hs(ss, "/index/name/random", {});
      return as(Qs) ? Qs : "err" in Qs ? Bs(Qs.err) : (ss.setPlayerName(Qs.name), {
        outcome: "changed",
        name: Qs.name
      })
    }
    async function As(ss, Qs) {
      const fs = await Hs(ss, "/index/name/update", {
        name: Qs
      });
      return as(fs) ? fs : "err" in fs ? Bs(fs.err) : fs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(Qs), {
        outcome: "changed",
        name: Qs
      })
    }

    function Ms(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Ts = 1 === Qs ? 1 : 10 ** (Qs - 1),
        Ds = String(Ts + Math.floor(fs() * (10 ** Qs - Ts)));
      return `${ss.slice(0,ws.h-Qs)}${Ds}`
    }
    const ys = [1, 2, 3, 4];
    async function es(ss, Qs) {
      const fs = await As(ss, Qs);
      if ("taken" !== fs.outcome) return fs;
      for (const Ts of ys) {
        const fs = Ms(Qs, Ts),
          ws = await As(ss, fs);
        if ("taken" !== ws.outcome) return ws
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);