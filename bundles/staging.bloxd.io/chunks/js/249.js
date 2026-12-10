export const id = 249;
export const ids = [249];
export const modules = {
  40163: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      isMoreOptionsInFooter: () => Ns,
      isOnboardingShort: () => Xs,
      showOnboardingPopup: () => As
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1389),
      Ks = Gs(1473),
      bs = Gs(1618),
      os = Gs(2585),
      Zs = Gs(1733),
      Us = Gs(1164),
      Ps = Gs(6040),
      xs = Gs(1860),
      qs = Gs(418),
      ks = Gs(1852),
      Qs = Gs(2930),
      Ms = Gs(1315),
      ls = Gs(37444),
      Cs = Gs(3841),
      ms = Gs(2643),
      gs = Gs(1311),
      rs = Gs(1656),
      Ds = Gs(1481);
    const ys = "OnboardingMorePanel";

    function Fs(ss) {
      let {
        open: ws,
        onToggle: Gs
      } = ss;
      const {
        t: us
      } = (0, Es.B)();
      return (0, Ds.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": ws,
        "aria-controls": ws ? ys : void 0,
        onClick: () => {
          ws || (0, Ps.g)("more"), Gs()
        },
        children: [us("homePage:onboardingMoreOptions"), (0, Ds.jsx)(rs.e, {
          name: ws ? "caret-up" : "caret-down"
        })]
      })
    }
    const zs = Object.entries(xs.d).filter((ss => {
      let [, ws] = ss;
      return "default" === ws.cosmeticPack
    }));

    function Os(ss) {
      return ks.d.default.colourGroups[ss].colours.map(((ss, ws) => {
        let {
          rbg: Gs,
          order: us
        } = ss;
        return {
          rbg: Gs,
          order: us,
          index: ws
        }
      })).sort(((ss, ws) => ss.order - ws.order))
    }
    const Is = Os("eyes"),
      es = Os("skin");

    function Bs(ss, ws) {
      var Gs;
      if (void 0 === ws || "default" !== (null === (Gs = (0, Qs.n)(ss, ws)) || void 0 === Gs ? void 0 : Gs.cosmeticPack)) return null;
      const us = (0, Qs.k)(ws);
      return us && [us[0], Number(us[1])]
    }

    function Hs(ss, ws, Gs) {
      return `${ss}_${ws}_${Gs}`
    }

    function Ts(ss) {
      let {
        label: ws,
        colours: Gs,
        picked: us,
        onPick: ns
      } = ss;
      const {
        t: Ks
      } = (0, Es.B)();
      return (0, Ds.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Ds.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: ws
        }), (0, Ds.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": ws,
          children: Gs.map(((ss, ws) => {
            let {
              rbg: Gs,
              index: Es
            } = ss;
            return (0, Ds.jsx)("button", {
              type: "button",
              className: cs()("OnboardingSwatch", {
                OnboardingSwatchSelected: Es === us
              }),
              style: {
                backgroundColor: `rgb(${Gs.join(",")})`
              },
              role: "radio",
              "aria-checked": Es === us,
              "aria-label": Ks("homePage:onboardingColour", {
                number: ws + 1
              }),
              onClick: () => {
                ns(Es)
              }
            }, Es)
          }))
        })]
      })
    }

    function hs(ss) {
      let {
        moreOptions: ws,
        onToggleMoreOptions: Gs,
        moreOptionsBelowPresets: ns
      } = ss;
      const {
        t: Ks
      } = (0, Es.B)(), {
        userContext: bs,
        isUserContextUpdating: os
      } = (0, gs.d)(), [, Zs] = (0, us.useReducer)((ss => ss + 1), 0), Us = (0, us.useRef)({}), xs = (0, us.useRef)(null), ks = (0, us.useRef)({}), Qs = (0, ms.e)(), rs = {
        ...bs.getPlayerCosmetics(),
        ...xs.current
      }, Os = (0, us.useRef)(null);
      (0, us.useEffect)((() => {
        var ss;
        ws && (null === (ss = Os.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [ws]);
      const hs = (ss, ws) => {
          (0, ls.d)(ss, Object.entries(ws)), Qs.current ? Zs() : ss.publishUpdateIfCurrent()
        },
        Ss = function(ss) {
          let {
            isDefault: ws = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Gs = {
            ...!os && bs.isLoggedIn() ? ks.current : xs.current,
            ...ss
          };
          if (!os) return xs.current = null, ks.current = {}, void hs(bs, Gs);
          xs.current = Gs, ws || (ks.current = {
            ...ks.current,
            ...ss
          }), Zs(), Ms.userContextManager.getCurrentUserContext().then((ss => {
            if (xs.current !== Gs) return;
            xs.current = null;
            const ws = ks.current;
            ks.current = {};
            const us = ss.isLoggedIn() ? ws : Gs;
            0 !== Object.keys(us).length ? hs(ss, us) : Qs.current && Zs()
          })).catch((ss => {
            console.warn("Couldn't put on the onboarding look held for the account", ss), xs.current === Gs && (xs.current = null, ks.current = {}, Qs.current && Zs())
          }))
        },
        ts = (0, us.useRef)(!1);
      (0, us.useEffect)((() => {
        ts.current || (ts.current = !0, !os && bs.isLoggedIn() || Ss((0, qs.oc)(zs)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, us.useEffect)((() => () => {
        bs.publishUpdateIfCurrent()
      }), [bs]);
      const Rs = Bs("eyes", rs.eyes),
        Ws = Bs("skin", rs.skin);
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [(0, Ds.jsx)("div", {
          className: "OnboardingPresets",
          children: zs.map(((ss, ws) => {
            let [Gs, {
              cosmetics: us
            }] = ss;
            const ns = function(ss, ws) {
              return Object.entries(ws).every((ws => {
                let [Gs, us] = ws;
                return "skin" === Gs || ("eyes" === Gs ? (null === (ns = Bs("eyes", ss.eyes)) || void 0 === ns ? void 0 : ns[0]) === (null === (cs = Bs("eyes", us)) || void 0 === cs ? void 0 : cs[0]) : ss[Gs] === us);
                var ns, cs
              }))
            }(rs, us);
            return (0, Ds.jsx)("button", {
              type: "button",
              className: cs()("OnboardingPreset", {
                OnboardingPresetSelected: ns
              }),
              "aria-label": Ks("homePage:onboardingPreset", {
                number: ws + 1
              }),
              "aria-pressed": ns,
              onClick: () => {
                (0, Ps.g)(`preset.${Gs}`);
                const {
                  eyes: ss,
                  skin: ws
                } = Us.current;
                Ss({
                  ...us,
                  ...void 0 !== ss && {
                    eyes: Hs("eyes", Bs("eyes", us.eyes)[0], ss)
                  },
                  ...void 0 !== ws && {
                    skin: Hs("skin", "0", ws)
                  }
                })
              },
              children: (0, Ds.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${Gs}_preview.png)`
                }
              })
            }, Gs)
          }))
        }), ns && (0, Ds.jsx)(Fs, {
          open: ws,
          onToggle: Gs
        }), ws && (0, Ds.jsxs)("div", {
          ref: Os,
          id: ys,
          className: "OnboardingMore",
          children: [(0, Ds.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Ds.jsx)(Cs.e, {
              cosmetics: rs
            })
          }), (0, Ds.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Ds.jsx)(Ts, {
              label: Ks("homePage:onboardingEyeColour"),
              colours: Is,
              picked: null === Rs || void 0 === Rs ? void 0 : Rs[1],
              onPick: ss => {
                var ws;
                (0, Ps.g)("eyes"), Us.current.eyes = ss, Ss({
                  eyes: Hs("eyes", null !== (ws = null === Rs || void 0 === Rs ? void 0 : Rs[0]) && void 0 !== ws ? ws : "0", ss)
                })
              }
            }), (0, Ds.jsx)(Ts, {
              label: Ks("homePage:onboardingSkinColour"),
              colours: es,
              picked: null === Ws || void 0 === Ws ? void 0 : Ws[1],
              onPick: ss => {
                (0, Ps.g)("skin"), Us.current.skin = ss, Ss({
                  skin: Hs("skin", "0", ss)
                })
              }
            })]
          })]
        })]
      })
    }
    var Ss = Gs(890),
      ts = Gs(100),
      Rs = Gs(2574);

    function Ws(ss) {
      let {
        disabled: ws,
        loading: Gs,
        onPress: us,
        withIcon: ns
      } = ss;
      const {
        t: cs
      } = (0, Es.B)();
      return (0, Ds.jsxs)(Zs.h, {
        className: "OnboardingSignInButton",
        disabled: ws,
        loading: Gs,
        onClick: us,
        children: [ns && (0, Ds.jsx)(rs.e, {
          name: "user"
        }), cs("appPrompts:signInAction")]
      })
    }

    function Vs(ss) {
      const {
        t: ws
      } = (0, Es.B)();
      return (0, Ds.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Ds.jsx)(rs.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Ds.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Ds.jsx)("span", {
            children: ws("appPrompts:signInTitle")
          }), (0, Ds.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: ws("appPrompts:optional")
          })]
        }), (0, Ds.jsx)(Ws, {
          ...ss,
          withIcon: !1
        })]
      })
    }
    var Ls = Gs(1454),
      ps = Gs(22),
      vs = Gs(37157),
      Ys = Gs(1749),
      as = Gs(2034);

    function fs(ss) {
      const {
        t: ws
      } = (0, Es.B)(), {
        userContext: Gs,
        isUserContextUpdating: ns
      } = (0, gs.d)(), cs = ns ? null : Gs.getPlayerName(), Ks = (0, us.useRef)(null), [bs, os] = (0, us.useState)((() => null === cs ? (0, Ls.e)() : null)), [Us, xs] = (0, us.useState)(null), [qs, ks] = (0, us.useState)(!1), [Qs, Ms] = (0, us.useState)(!1), ls = (0, us.useRef)("Uo"), Cs = (0, ms.e)(), ys = (0, us.useRef)(null !== bs), Fs = (0, us.useRef)(!1), zs = (0, us.useRef)(null), Os = null !== bs && void 0 !== bs ? bs : cs, Is = (0, us.useRef)(null), es = ss => {
        Ks.current && (Ks.current.value = ss), os(ss)
      }, Bs = (0, us.useRef)(!1);
      (0, us.useEffect)((() => {
        var ss, ws;
        !Qs && Bs.current && (Bs.current = !1, null === (ss = Ks.current) || void 0 === ss || ss.focus(), null === (ws = Ks.current) || void 0 === ws || ws.select())
      }), [Qs]);
      const Hs = (0, us.useRef)(null);
      (0, us.useEffect)((() => {
        var ss;
        null !== Us && (null === (ss = Hs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [Us]);
      const Ts = (ss, ws) => {
        const Gs = document.activeElement === Ks.current || Bs.current;
        Ms(!0), xs(null), ss.then((ss => {
          Cs.current && (Ms(!1), Bs.current = Gs, ws(ss))
        }))
      };
      (0, us.useEffect)((() => {
        var ss, ws;
        ps.e.get("isTouchScreen") || (null === (ss = Ks.current) || void 0 === ss || ss.focus(), null === (ws = Ks.current) || void 0 === ws || ws.select())
      }), []);
      const hs = () => {
          (0, Ps.i)(ls.current), ss()
        },
        Ss = (ss, ws) => {
          var Gs, us;
          if (zs.current === ss) return ls.current = null !== (Gs = null === (us = Is.current) || void 0 === us ? void 0 : us.outcome) && void 0 !== Gs ? Gs : "Uo", void hs();
          zs.current = ss, xs(ws)
        },
        ts = ss => "refused" === ss.outcome ? ss.message : ws((0, vs.f)(ss.failure)),
        Rs = ss => !(ss.length >= Ls.l) && (xs({
          kind: "error",
          message: ws("homePage:changeNameMinLengthError", {
            length: Ls.l
          })
        }), !0),
        Ws = ss => {
          var us, ns, Es;
          ss.toLowerCase() !== (null === (us = null !== (ns = null === (Es = Is.current) || void 0 === Es ? void 0 : Es.name) && void 0 !== ns ? ns : cs) || void 0 === us ? void 0 : us.toLowerCase()) ? Rs(ss) || Ts((0, vs.e)(Gs, ss), (Gs => {
            "taken" !== Gs.outcome ? "refused" !== Gs.outcome && "failed" !== Gs.outcome ? Gs.name !== ss ? (ls.current = "suffixed", Is.current = {
              name: Gs.name,
              outcome: ls.current
            }, es(Gs.name), xs({
              kind: "suffixed",
              taken: ss,
              name: Gs.name
            })) : hs() : Ss(ss, {
              kind: "error",
              message: ts(Gs)
            }) : Ss(ss, {
              kind: "error",
              message: ws("homePage:onboardingNameAllTaken")
            })
          })) : hs()
        };
      (0, us.useEffect)((() => {
        if (!Qs || null !== cs || !Fs.current) return;
        const ss = setTimeout((() => {
          Fs.current = !1, Ms(!1), Ss(Os, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ss)
        }
      }), [Qs, cs]), (0, us.useEffect)((() => {
        if (null === cs) return;
        const ss = ys.current && "Uo" === ls.current && Gs.isLoggedIn();
        ys.current = !1, zs.current = null, "noAccount" === (null === Us || void 0 === Us ? void 0 : Us.kind) && xs(null), ss && es(cs), Fs.current && (Fs.current = !1, Ms(!1), Ws(ss ? cs : Os))
      }), [cs]);
      const Vs = "error" === (null === Us || void 0 === Us ? void 0 : Us.kind) ? Us.message : "noAccount" === (null === Us || void 0 === Us ? void 0 : Us.kind) ? ws("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Ds.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Hs,
          onFocus: ss => {
            ss.target === Ks.current && ks(!0)
          },
          children: [(0, Ds.jsx)("div", {
            className: "OnboardingSubtitle",
            children: ws("general:name")
          }), null === Os && (0, Ds.jsx)(Ys.d, {}), null !== Os && (0, Ds.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Ds.jsx)(as.c, {
              className: "OnboardingNameInput",
              ariaLabel: ws("general:name"),
              maxLength: Ls.i,
              defaultValue: Os,
              domRef: Ks,
              forcedText: Qs ? Os : null,
              onEnter: () => {
                var ss;
                null === (ss = Ks.current) || void 0 === ss || ss.blur()
              },
              onValueChange: ss => {
                const Gs = (0, Ls.s)(ss);
                Gs !== ss && Ks.current && (Ks.current.value = Gs), xs(Gs !== ss ? {
                  kind: "error",
                  message: ws("homePage:nameCharacters")
                } : null), Gs !== Os && (ls.current = "changed"), os(Gs)
              }
            }), (0, Ds.jsx)(Zs.h, {
              className: "OnboardingRandomName",
              ariaLabel: ws("homePage:onboardingRandomName"),
              disabled: Qs,
              onClick: () => {
                (() => {
                  if (xs(null), null === cs || Gs.isLoggedIn()) return es((0, Ls.e)()), void(ls.current = "rolled");
                  Ts((0, vs.h)(Gs), (ss => {
                    var ws, us;
                    if ("refused" === ss.outcome || "failed" === ss.outcome) return es(Gs.getPlayerName()), ls.current = null !== (ws = null === (us = Is.current) || void 0 === us ? void 0 : us.outcome) && void 0 !== ws ? ws : "Uo", void xs({
                      kind: "error",
                      message: ts(ss)
                    });
                    ls.current = "rolled", Is.current = {
                      name: ss.name,
                      outcome: "rolled"
                    }, es(ss.name)
                  }))
                })()
              },
              children: (0, Ds.jsx)(rs.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Us || void 0 === Us ? void 0 : Us.kind) && (0, Ds.jsx)("div", {
            className: "OnboardingNameNote",
            children: ws("homePage:onboardingNameSuffixed", {
              taken: Us.taken,
              name: Us.name
            })
          }), null !== Vs && (0, Ds.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Vs
          })]
        }),
        submit: () => {
          if (!Qs && null !== Os) {
            if (null === cs) {
              if (Rs(Os)) return;
              return Bs.current = document.activeElement === Ks.current, Fs.current = !0, Ms(!0), void xs(null)
            }
            Ws(Os)
          }
        },
        busy: Qs,
        ready: null !== Os,
        hadFocus: qs
      }
    }

    function Ns(ss) {
      return ss < 500
    }

    function Xs(ss) {
      return ss < 320
    }

    function As() {
      const ss = {
          finished: !1,
          signIn: !1
        },
        ws = {
          press: null
        };
      return bs.NotificationProvider.showCustomPopup({
        body: Gs => (0, Ds.jsx)(ds, {
          onFinish: ws => {
            ss.finished || ((0, Ps.e)(), ws && (0, Ps.o)(), ss.finished = !0, ss.signIn = ws, Gs())
          },
          doneRef: ws
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        aboveTouchKeyboard: !0,
        dismiss: () => {
          var ss;
          null === (ss = ws.press) || void 0 === ss || ss.call(ws)
        },
        onClose: () => {
          ss.finished || (0, Ps.d)(), ss.signIn && (0, os.e)()
        }
      })
    }

    function ds(ss) {
      let {
        onFinish: ws,
        doneRef: Gs
      } = ss;
      const {
        t: ns
      } = (0, Es.B)(), [bs, os] = (0, us.useState)(!1), xs = (0, us.useRef)(!1), qs = fs((() => {
        ws(xs.current)
      })), ks = ss => {
        xs.current = ss, os(ss), qs.submit()
      };
      (0, us.useEffect)((() => {
        !qs.busy && bs && os(!1)
      }), [qs.busy, bs]);
      const Qs = qs.busy ? bs ? "signIn" : "done" : null,
        Ms = ss => ({
          loading: Qs === ss,
          disabled: !qs.ready || null !== Qs && Qs !== ss
        }),
        ls = qs.ready && !qs.busy ? () => {
          ks(!1)
        } : null,
        Cs = function() {
          const ss = "one_screen_signin" === Ss.b.onboarding_popup_v1 && (0, ts.isMobileApp)(),
            [ws, Gs] = (0, us.useState)(!1),
            ns = (0, ms.e)();
          (0, us.useEffect)((() => {
            ss && (0, Rs.e)().then((ss => {
              ns.current && Gs(ss)
            }))
          }), [ss, ns]);
          const {
            userContext: cs,
            isUserContextUpdating: Es
          } = (0, gs.d)(), [Ks, bs] = (0, us.useState)(!Es);
          (0, us.useEffect)((() => {
            Es || bs(!0)
          }), [Es]);
          const os = ss && ws && Ks && !cs.isLoggedIn(),
            Zs = (0, us.useRef)(!1);
          return (0, us.useEffect)((() => {
            os && !Zs.current && (Zs.current = !0, (0, Ps.n)())
          }), [os]), os
        }(),
        rs = () => {
          ks(!0)
        };
      (0, us.useEffect)((() => (Gs.press = ls, () => {
        Gs.press = null
      })));
      const [ys, zs] = (0, us.useState)(!1), Os = function(ss) {
        const [ws, Gs] = (0, us.useState)(!1);
        return (0, us.useLayoutEffect)((() => {
          if (ss) return (0, Ks.d)((ss => {
            let {
              height: ws
            } = ss;
            Gs(Xs(ws))
          }))
        }), [ss]), ss && ws
      }(qs.hadFocus), Is = (0, us.useRef)(null);
      (0, us.useLayoutEffect)((() => {
        Os && Is.current && (Is.current.scrollTop = 0)
      }), [Os]);
      const es = (0, Us.p)(((ss, ws) => Ns(ws))) || Os,
        Bs = () => {
          zs(!ys)
        };
      return (0, us.useEffect)((() => {
        (0, Ps.l)()
      }), []), (0, Ds.jsxs)("div", {
        className: cs()("Onboarding", {
          OnboardingShort: Os
        }),
        children: [(0, Ds.jsx)("div", {
          className: "OnboardingTitle",
          children: ns("homePage:onboardingTitle")
        }), (0, Ds.jsxs)("div", {
          className: "OnboardingBody",
          ref: Is,
          children: [qs.field, (0, Ds.jsx)(hs, {
            moreOptions: ys,
            onToggleMoreOptions: Bs,
            moreOptionsBelowPresets: !es
          })]
        }), Cs && !es && (0, Ds.jsx)(Vs, {
          ...Ms("signIn"),
          onPress: rs
        }), (0, Ds.jsxs)("div", {
          className: "OnboardingFooter",
          children: [es && (0, Ds.jsx)(Fs, {
            open: ys,
            onToggle: Bs
          }), Cs && es && (0, Ds.jsx)(Ws, {
            ...Ms("signIn"),
            onPress: rs,
            withIcon: !0
          }), (0, Ds.jsx)(Zs.q, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Ms("done"),
            onClick: () => {
              ks(!1)
            },
            children: ns("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37444: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(2309),
      ns = Gs(1798);
    const cs = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, ws) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [us, ns] of ws) this.pending.set(us, ns);
        if (null !== this.timer) return;
        const Gs = this.lastSentAt + 1100 - Date.now();
        Gs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Gs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const ws = Array.from(this.pending, (ss => {
          let [ws, Gs] = ss;
          return {
            au: ws,
            fu: Gs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ns.e.updateCosmetics(ss, ws).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Es(ss, ws) {
      for (const [Gs, us] of ws) ss.setPlayerCosmetics(Gs, us);
      if (null === us.gameBridge.latest("connectedGame").websocketUrl) cs.save(ss, ws);
      else
        for (const [Gs, ns] of ws) us.gameBridge.send("updateMyCosmetic", {
          au: Gs,
          fu: ns
        })
    }
  },
  37157: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ls,
      f: () => os,
      g: () => ks,
      h: () => qs
    });
    var us = Gs(676),
      ns = Gs(1454),
      cs = Gs(1396),
      Es = Gs(1315),
      Ks = Gs(2088);
    const bs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function os(ss) {
      return bs[ss]
    }

    function Zs(ss) {
      return (0, Ks.b)(ss) ? "outdated" : ss instanceof us.c ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Us(ss, ws, Gs) {
      return (0, Es.postJsonWithMetricsCookiesAndJsonResponse)(`${cs.clientSideServerUrls.indexUrl}${ws}`, Gs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", ws, ss), {
        outcome: "failed",
        failure: Zs(ss)
      })))
    }

    function Ps(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function xs(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function qs(ss) {
      const ws = await Us(ss, "/index/name/random", {});
      return Ps(ws) ? ws : "err" in ws ? xs(ws.err) : (ss.setPlayerName(ws.name), {
        outcome: "changed",
        name: ws.name
      })
    }
    async function ks(ss, ws) {
      const Gs = await Us(ss, "/index/name/update", {
        name: ws
      });
      return Ps(Gs) ? Gs : "err" in Gs ? xs(Gs.err) : Gs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(ws), {
        outcome: "changed",
        name: ws
      })
    }

    function Qs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const us = 1 === ws ? 1 : 10 ** (ws - 1),
        cs = String(us + Math.floor(Gs() * (10 ** ws - us)));
      return `${ss.slice(0,ns.i-ws)}${cs}`
    }
    const Ms = [1, 2, 3, 4];
    async function ls(ss, ws) {
      const Gs = await ks(ss, ws);
      if ("taken" !== Gs.outcome) return Gs;
      for (const us of Ms) {
        const Gs = Qs(ws, us),
          ns = await ks(ss, Gs);
        if ("taken" !== ns.outcome) return ns
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);