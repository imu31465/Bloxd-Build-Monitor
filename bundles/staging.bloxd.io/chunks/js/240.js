export const id = 240;
export const ids = [240];
export const modules = {
  39219: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      isMoreOptionsInFooter: () => Ns,
      showOnboardingPopup: () => us
    });
    var Ps = qs(60),
      as = qs(1467),
      Ys = qs(1666),
      bs = qs(2615),
      gs = qs(1785),
      vs = qs(1208),
      Fs = qs(5598),
      zs = qs(1900),
      Xs = qs(450),
      ds = qs(1894),
      os = qs(3482),
      Bs = qs(1345),
      Os = qs.n(Bs),
      is = qs(1377),
      Ds = qs(36535),
      ts = qs(3729),
      Gs = qs(2673),
      Zs = qs(1368),
      Us = qs(1713),
      Qs = qs(1552);
    const Ws = "OnboardingMorePanel";

    function Es(ss) {
      let {
        open: Ms,
        onToggle: qs
      } = ss;
      const {
        t: Ps
      } = (0, as.H)();
      return (0, Qs.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Ms,
        "aria-controls": Ms ? Ws : void 0,
        onClick: () => {
          Ms || (0, Fs.p)("more"), qs()
        },
        children: [Ps("homePage:onboardingMoreOptions"), (0, Qs.jsx)(Us.c, {
          name: Ms ? "caret-up" : "caret-down"
        })]
      })
    }
    const cs = Object.entries(zs.b).filter((ss => {
      let [, Ms] = ss;
      return "default" === Ms.cosmeticPack
    }));

    function Ss(ss) {
      return ds.e.default.colourGroups[ss].colours.map(((ss, Ms) => {
        let {
          rbg: qs,
          order: Ps
        } = ss;
        return {
          rbg: qs,
          order: Ps,
          index: Ms
        }
      })).sort(((ss, Ms) => ss.order - Ms.order))
    }
    const ps = Ss("eyes"),
      Hs = Ss("skin");

    function Ks(ss, Ms) {
      var qs;
      if (void 0 === Ms || "default" !== (null === (qs = (0, os.k)(ss, Ms)) || void 0 === qs ? void 0 : qs.cosmeticPack)) return null;
      const Ps = (0, os.j)(Ms);
      return Ps && [Ps[0], Number(Ps[1])]
    }

    function ns(ss, Ms, qs) {
      return `${ss}_${Ms}_${qs}`
    }

    function Is(ss) {
      let {
        label: Ms,
        colours: qs,
        picked: Ps,
        onPick: Ys
      } = ss;
      const {
        t: bs
      } = (0, as.H)();
      return (0, Qs.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, Qs.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Ms
        }), (0, Qs.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Ms,
          children: qs.map(((ss, Ms) => {
            let {
              rbg: qs,
              index: as
            } = ss;
            return (0, Qs.jsx)("button", {
              type: "button",
              className: Os()("OnboardingSwatch", {
                OnboardingSwatchSelected: as === Ps
              }),
              style: {
                backgroundColor: `rgb(${qs.join(",")})`
              },
              role: "radio",
              "aria-checked": as === Ps,
              "aria-label": bs("homePage:onboardingColour", {
                number: Ms + 1
              }),
              onClick: () => {
                Ys(as)
              }
            }, as)
          }))
        })]
      })
    }

    function ks(ss) {
      let {
        moreOptions: Ms,
        onToggleMoreOptions: qs,
        moreOptionsBelowPresets: Ys
      } = ss;
      const {
        t: bs
      } = (0, as.H)(), {
        userContext: gs,
        isUserContextUpdating: vs
      } = (0, Zs.b)(), [, zs] = (0, Ps.useReducer)((ss => ss + 1), 0), ds = (0, Ps.useRef)({}), os = (0, Ps.useRef)(null), Bs = (0, Ps.useRef)({}), Us = (0, Gs.c)(), Ss = {
        ...gs.getPlayerCosmetics(),
        ...os.current
      }, ks = (0, Ps.useRef)(null);
      (0, Ps.useEffect)((() => {
        var ss;
        Ms && (null === (ss = ks.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [Ms]);
      const xs = (ss, Ms) => {
          (0, Ds.d)(ss, Object.entries(Ms)), Us.current ? zs() : ss.publishUpdateIfCurrent()
        },
        Ls = function(ss) {
          let {
            isDefault: Ms = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const qs = {
            ...!vs && gs.isLoggedIn() ? Bs.current : os.current,
            ...ss
          };
          if (!vs) return os.current = null, Bs.current = {}, void xs(gs, qs);
          os.current = qs, Ms || (Bs.current = {
            ...Bs.current,
            ...ss
          }), zs(), is.userContextManager.getCurrentUserContext().then((ss => {
            if (os.current !== qs) return;
            os.current = null;
            const Ms = Bs.current;
            Bs.current = {};
            const Ps = ss.isLoggedIn() ? Ms : qs;
            0 !== Object.keys(Ps).length ? xs(ss, Ps) : Us.current && zs()
          })).catch((ss => {
            console.warn("Couldn't put on the onboarding look held for the account", ss), os.current === qs && (os.current = null, Bs.current = {}, Us.current && zs())
          }))
        },
        Ts = (0, Ps.useRef)(!1);
      (0, Ps.useEffect)((() => {
        Ts.current || (Ts.current = !0, !vs && gs.isLoggedIn() || Ls((0, Xs.xc)(cs)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, Ps.useEffect)((() => () => {
        gs.publishUpdateIfCurrent()
      }), [gs]);
      const ls = Ks("eyes", Ss.eyes),
        As = Ks("skin", Ss.skin);
      return (0, Qs.jsxs)(Qs.Fragment, {
        children: [(0, Qs.jsx)("div", {
          className: "OnboardingPresets",
          children: cs.map(((ss, Ms) => {
            let [qs, {
              cosmetics: Ps
            }] = ss;
            const as = function(ss, Ms) {
              return Object.entries(Ms).every((Ms => {
                let [qs, Ps] = Ms;
                return "skin" === qs || ("eyes" === qs ? (null === (as = Ks("eyes", ss.eyes)) || void 0 === as ? void 0 : as[0]) === (null === (Ys = Ks("eyes", Ps)) || void 0 === Ys ? void 0 : Ys[0]) : ss[qs] === Ps);
                var as, Ys
              }))
            }(Ss, Ps);
            return (0, Qs.jsx)("button", {
              type: "button",
              className: Os()("OnboardingPreset", {
                OnboardingPresetSelected: as
              }),
              "aria-label": bs("homePage:onboardingPreset", {
                number: Ms + 1
              }),
              "aria-pressed": as,
              onClick: () => {
                (0, Fs.p)(`preset.${qs}`);
                const {
                  eyes: ss,
                  skin: Ms
                } = ds.current;
                Ls({
                  ...Ps,
                  ...void 0 !== ss && {
                    eyes: ns("eyes", Ks("eyes", Ps.eyes)[0], ss)
                  },
                  ...void 0 !== Ms && {
                    skin: ns("skin", "0", Ms)
                  }
                })
              },
              children: (0, Qs.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${qs}_preview.png)`
                }
              })
            }, qs)
          }))
        }), Ys && (0, Qs.jsx)(Es, {
          open: Ms,
          onToggle: qs
        }), Ms && (0, Qs.jsxs)("div", {
          ref: ks,
          id: Ws,
          className: "OnboardingMore",
          children: [(0, Qs.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, Qs.jsx)(ts.c, {
              cosmetics: Ss
            })
          }), (0, Qs.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, Qs.jsx)(Is, {
              label: bs("homePage:onboardingEyeColour"),
              colours: ps,
              picked: null === ls || void 0 === ls ? void 0 : ls[1],
              onPick: ss => {
                var Ms;
                (0, Fs.p)("eyes"), ds.current.eyes = ss, Ls({
                  eyes: ns("eyes", null !== (Ms = null === ls || void 0 === ls ? void 0 : ls[0]) && void 0 !== Ms ? Ms : "0", ss)
                })
              }
            }), (0, Qs.jsx)(Is, {
              label: bs("homePage:onboardingSkinColour"),
              colours: Hs,
              picked: null === As || void 0 === As ? void 0 : As[1],
              onPick: ss => {
                (0, Fs.p)("skin"), ds.current.skin = ss, Ls({
                  skin: ns("skin", "0", ss)
                })
              }
            })]
          })]
        })]
      })
    }
    var xs = qs(964),
      Ls = qs(90),
      Ts = qs(2604);

    function ls(ss) {
      let {
        disabled: Ms,
        loading: qs,
        onPress: Ps,
        withIcon: Ys
      } = ss;
      const {
        t: bs
      } = (0, as.H)();
      return (0, Qs.jsxs)(gs.c, {
        className: "OnboardingSignInButton",
        disabled: Ms,
        loading: qs,
        onClick: Ps,
        children: [Ys && (0, Qs.jsx)(Us.c, {
          name: "user"
        }), bs("appPrompts:signInAction")]
      })
    }

    function As(ss) {
      const {
        t: Ms
      } = (0, as.H)();
      return (0, Qs.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, Qs.jsx)(Us.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, Qs.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, Qs.jsx)("span", {
            children: Ms("appPrompts:signInTitle")
          }), (0, Qs.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Ms("appPrompts:optional")
          })]
        }), (0, Qs.jsx)(ls, {
          ...ss,
          withIcon: !1
        })]
      })
    }
    var fs = qs(1528),
      Rs = qs(25),
      ys = qs(36299),
      Cs = qs(1796),
      es = qs(2052);

    function hs(ss) {
      const {
        t: Ms
      } = (0, as.H)(), {
        userContext: qs,
        isUserContextUpdating: Ys
      } = (0, Zs.b)(), bs = Ys ? null : qs.getPlayerName(), vs = (0, Ps.useRef)(null), [zs, Xs] = (0, Ps.useState)((() => null === bs ? (0, fs.g)() : null)), [ds, os] = (0, Ps.useState)(null), [Bs, Os] = (0, Ps.useState)(!1), is = (0, Ps.useRef)("uz"), Ds = (0, Gs.c)(), ts = (0, Ps.useRef)(null !== zs), Ws = (0, Ps.useRef)(!1), Es = (0, Ps.useRef)(null), cs = null !== zs && void 0 !== zs ? zs : bs, Ss = (0, Ps.useRef)(null), ps = ss => {
        vs.current && (vs.current.value = ss), Xs(ss)
      }, Hs = (0, Ps.useRef)(!1);
      (0, Ps.useEffect)((() => {
        var ss, Ms;
        !Bs && Hs.current && (Hs.current = !1, null === (ss = vs.current) || void 0 === ss || ss.focus(), null === (Ms = vs.current) || void 0 === Ms || Ms.select())
      }), [Bs]);
      const Ks = (0, Ps.useRef)(null);
      (0, Ps.useEffect)((() => {
        var ss;
        null !== ds && (null === (ss = Ks.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [ds]);
      const ns = (ss, Ms) => {
        const qs = document.activeElement === vs.current || Hs.current;
        Os(!0), os(null), ss.then((ss => {
          Ds.current && (Os(!1), Hs.current = qs, Ms(ss))
        }))
      };
      (0, Ps.useEffect)((() => {
        var ss, Ms;
        Rs.d.get("isTouchScreen") || (null === (ss = vs.current) || void 0 === ss || ss.focus(), null === (Ms = vs.current) || void 0 === Ms || Ms.select())
      }), []);
      const Is = () => {
          (0, Fs.s)(is.current), ss()
        },
        ks = (ss, Ms) => {
          var qs, Ps;
          if (Es.current === ss) return is.current = null !== (qs = null === (Ps = Ss.current) || void 0 === Ps ? void 0 : Ps.outcome) && void 0 !== qs ? qs : "uz", void Is();
          Es.current = ss, os(Ms)
        },
        xs = ss => "refused" === ss.outcome ? ss.message : Ms((0, ys.f)(ss.failure)),
        Ls = ss => !(ss.length >= fs.l) && (os({
          kind: "error",
          message: Ms("homePage:changeNameMinLengthError", {
            length: fs.l
          })
        }), !0),
        Ts = ss => {
          var Ps, as, Ys;
          ss.toLowerCase() !== (null === (Ps = null !== (as = null === (Ys = Ss.current) || void 0 === Ys ? void 0 : Ys.name) && void 0 !== as ? as : bs) || void 0 === Ps ? void 0 : Ps.toLowerCase()) ? Ls(ss) || ns((0, ys.e)(qs, ss), (qs => {
            "taken" !== qs.outcome ? "refused" !== qs.outcome && "failed" !== qs.outcome ? qs.name !== ss ? (is.current = "suffixed", Ss.current = {
              name: qs.name,
              outcome: is.current
            }, ps(qs.name), os({
              kind: "suffixed",
              taken: ss,
              name: qs.name
            })) : Is() : ks(ss, {
              kind: "error",
              message: xs(qs)
            }) : ks(ss, {
              kind: "error",
              message: Ms("homePage:onboardingNameAllTaken")
            })
          })) : Is()
        };
      (0, Ps.useEffect)((() => {
        if (!Bs || null !== bs || !Ws.current) return;
        const ss = setTimeout((() => {
          Ws.current = !1, Os(!1), ks(cs, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ss)
        }
      }), [Bs, bs]), (0, Ps.useEffect)((() => {
        if (null === bs) return;
        const ss = ts.current && "uz" === is.current && qs.isLoggedIn();
        ts.current = !1, Es.current = null, "noAccount" === (null === ds || void 0 === ds ? void 0 : ds.kind) && os(null), ss && ps(bs), Ws.current && (Ws.current = !1, Os(!1), Ts(ss ? bs : cs))
      }), [bs]);
      const ls = "error" === (null === ds || void 0 === ds ? void 0 : ds.kind) ? ds.message : "noAccount" === (null === ds || void 0 === ds ? void 0 : ds.kind) ? Ms("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, Qs.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Ks,
          children: [(0, Qs.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Ms("general:name")
          }), null === cs && (0, Qs.jsx)(Cs.c, {}), null !== cs && (0, Qs.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, Qs.jsx)(es.e, {
              className: "OnboardingNameInput",
              ariaLabel: Ms("general:name"),
              maxLength: fs.i,
              defaultValue: cs,
              domRef: vs,
              forcedText: Bs ? cs : null,
              onEnter: () => {
                var ss;
                null === (ss = vs.current) || void 0 === ss || ss.blur()
              },
              onValueChange: ss => {
                const qs = (0, fs.q)(ss);
                qs !== ss && vs.current && (vs.current.value = qs), os(qs !== ss ? {
                  kind: "error",
                  message: Ms("homePage:nameCharacters")
                } : null), qs !== cs && (is.current = "changed"), Xs(qs)
              }
            }), (0, Qs.jsx)(gs.c, {
              className: "OnboardingRandomName",
              ariaLabel: Ms("homePage:onboardingRandomName"),
              disabled: Bs,
              onClick: () => {
                (() => {
                  if (os(null), null === bs || qs.isLoggedIn()) return ps((0, fs.g)()), void(is.current = "rolled");
                  ns((0, ys.l)(qs), (ss => {
                    var Ms, Ps;
                    if ("refused" === ss.outcome || "failed" === ss.outcome) return ps(qs.getPlayerName()), is.current = null !== (Ms = null === (Ps = Ss.current) || void 0 === Ps ? void 0 : Ps.outcome) && void 0 !== Ms ? Ms : "uz", void os({
                      kind: "error",
                      message: xs(ss)
                    });
                    is.current = "rolled", Ss.current = {
                      name: ss.name,
                      outcome: "rolled"
                    }, ps(ss.name)
                  }))
                })()
              },
              children: (0, Qs.jsx)(Us.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === ds || void 0 === ds ? void 0 : ds.kind) && (0, Qs.jsx)("div", {
            className: "OnboardingNameNote",
            children: Ms("homePage:onboardingNameSuffixed", {
              taken: ds.taken,
              name: ds.name
            })
          }), null !== ls && (0, Qs.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: ls
          })]
        }),
        submit: () => {
          if (!Bs && null !== cs) {
            if (null === bs) {
              if (Ls(cs)) return;
              return Hs.current = document.activeElement === vs.current, Ws.current = !0, Os(!0), void os(null)
            }
            Ts(cs)
          }
        },
        busy: Bs,
        ready: null !== cs
      }
    }

    function Ns(ss) {
      return ss < 500
    }

    function us() {
      const ss = {
          finished: !1,
          signIn: !1
        },
        Ms = {
          press: null
        };
      return Ys.NotificationProvider.showCustomPopup({
        body: qs => (0, Qs.jsx)(Vs, {
          onFinish: Ms => {
            ss.finished || ((0, Fs.l)(), Ms && (0, Fs.z)(), ss.finished = !0, ss.signIn = Ms, qs())
          },
          doneRef: Ms
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var ss;
          null === (ss = Ms.press) || void 0 === ss || ss.call(Ms)
        },
        onClose: () => {
          ss.finished || (0, Fs.h)(), ss.signIn && (0, bs.g)()
        }
      })
    }

    function Vs(ss) {
      let {
        onFinish: Ms,
        doneRef: qs
      } = ss;
      const {
        t: Ys
      } = (0, as.H)(), [bs, zs] = (0, Ps.useState)(!1), Xs = (0, Ps.useRef)(!1), ds = hs((() => {
        Ms(Xs.current)
      })), os = ss => {
        Xs.current = ss, zs(ss), ds.submit()
      };
      (0, Ps.useEffect)((() => {
        !ds.busy && bs && zs(!1)
      }), [ds.busy, bs]);
      const Bs = ds.busy ? bs ? "signIn" : "done" : null,
        Os = ss => ({
          loading: Bs === ss,
          disabled: !ds.ready || null !== Bs && Bs !== ss
        }),
        is = ds.ready && !ds.busy ? () => {
          os(!1)
        } : null,
        Ds = function() {
          const ss = "one_screen_signin" === xs.e.onboarding_popup_v1 && (0, Ls.isMobileApp)(),
            [Ms, qs] = (0, Ps.useState)(!1),
            as = (0, Gs.c)();
          (0, Ps.useEffect)((() => {
            ss && (0, Ts.i)().then((ss => {
              as.current && qs(ss)
            }))
          }), [ss, as]);
          const {
            userContext: Ys,
            isUserContextUpdating: bs
          } = (0, Zs.b)(), [gs, vs] = (0, Ps.useState)(!bs);
          (0, Ps.useEffect)((() => {
            bs || vs(!0)
          }), [bs]);
          const zs = ss && Ms && gs && !Ys.isLoggedIn(),
            Xs = (0, Ps.useRef)(!1);
          return (0, Ps.useEffect)((() => {
            zs && !Xs.current && (Xs.current = !0, (0, Fs.x)())
          }), [zs]), zs
        }(),
        ts = () => {
          os(!0)
        };
      (0, Ps.useEffect)((() => (qs.press = is, () => {
        qs.press = null
      })));
      const [Us, Ws] = (0, Ps.useState)(!1), cs = (0, vs.p)(((ss, Ms) => Ns(Ms))), Ss = () => {
        Ws(!Us)
      };
      return (0, Ps.useEffect)((() => {
        (0, Fs.w)()
      }), []), (0, Qs.jsxs)("div", {
        className: "Onboarding",
        children: [(0, Qs.jsx)("div", {
          className: "OnboardingTitle",
          children: Ys("homePage:onboardingTitle")
        }), (0, Qs.jsxs)("div", {
          className: "OnboardingBody",
          children: [ds.field, (0, Qs.jsx)(ks, {
            moreOptions: Us,
            onToggleMoreOptions: Ss,
            moreOptionsBelowPresets: !cs
          })]
        }), Ds && !cs && (0, Qs.jsx)(As, {
          ...Os("signIn"),
          onPress: ts
        }), (0, Qs.jsxs)("div", {
          className: "OnboardingFooter",
          children: [cs && (0, Qs.jsx)(Es, {
            open: Us,
            onToggle: Ss
          }), Ds && cs && (0, Qs.jsx)(ls, {
            ...Os("signIn"),
            onPress: ts,
            withIcon: !0
          }), (0, Qs.jsx)(gs.j, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Os("done"),
            onClick: () => {
              os(!1)
            },
            children: Ys("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36535: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(2375),
      as = qs(1831);
    const Ys = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Ms) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [Ps, as] of Ms) this.pending.set(Ps, as);
        if (null !== this.timer) return;
        const qs = this.lastSentAt + 1100 - Date.now();
        qs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), qs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Ms = Array.from(this.pending, (ss => {
          let [Ms, qs] = ss;
          return {
            Cq: Ms,
            eq: qs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), as.e.updateCosmetics(ss, Ms).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function bs(ss, Ms) {
      for (const [qs, Ps] of Ms) ss.setPlayerCosmetics(qs, Ps);
      if (null === Ps.gameBridge.latest("connectedGame").websocketUrl) Ys.save(ss, Ms);
      else
        for (const [qs, as] of Ms) Ps.gameBridge.send("updateMyCosmetic", {
          Cq: qs,
          eq: as
        })
    }
  },
  36299: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ts,
      f: () => Fs,
      i: () => Os,
      l: () => Bs
    });
    var Ps = qs(753),
      as = qs(1528),
      Ys = qs(1480),
      bs = qs(1377),
      gs = qs(2111);
    const vs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Fs(ss) {
      return vs[ss]
    }

    function zs(ss) {
      return (0, gs.e)(ss) ? "outdated" : ss instanceof Ps.b ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Xs(ss, Ms, qs) {
      return (0, bs.postJsonWithMetricsCookiesAndJsonResponse)(`${Ys.clientSideServerUrls.indexUrl}${Ms}`, qs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", Ms, ss), {
        outcome: "failed",
        failure: zs(ss)
      })))
    }

    function ds(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function os(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function Bs(ss) {
      const Ms = await Xs(ss, "/index/name/random", {});
      return ds(Ms) ? Ms : "err" in Ms ? os(Ms.err) : (ss.setPlayerName(Ms.name), {
        outcome: "changed",
        name: Ms.name
      })
    }
    async function Os(ss, Ms) {
      const qs = await Xs(ss, "/index/name/update", {
        name: Ms
      });
      return ds(qs) ? qs : "err" in qs ? os(qs.err) : qs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(Ms), {
        outcome: "changed",
        name: Ms
      })
    }

    function is(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Ps = 1 === Ms ? 1 : 10 ** (Ms - 1),
        Ys = String(Ps + Math.floor(qs() * (10 ** Ms - Ps)));
      return `${ss.slice(0,as.i-Ms)}${Ys}`
    }
    const Ds = [1, 2, 3, 4];
    async function ts(ss, Ms) {
      const qs = await Os(ss, Ms);
      if ("taken" !== qs.outcome) return qs;
      for (const Ps of Ds) {
        const qs = is(Ms, Ps),
          as = await Os(ss, qs);
        if ("taken" !== as.outcome) return as
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);