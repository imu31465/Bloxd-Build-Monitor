export const id = 240;
export const ids = [240];
export const modules = {
  39353: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      isMoreOptionsInFooter: () => Is,
      showOnboardingPopup: () => Ys
    });
    var ks = ts(49),
      os = ts(1428),
      Es = ts(1636),
      Ps = ts(2635),
      Os = ts(1766),
      zs = ts(1182),
      hs = ts(5679),
      ps = ts(1902),
      xs = ts(404),
      Ds = ts(1893),
      qs = ts(3507),
      fs = ts(1325),
      Hs = ts.n(fs),
      Ts = ts(1350),
      Ms = ts(36636),
      ws = ts(3733),
      Xs = ts(2693),
      As = ts(1343),
      Ss = ts(1679),
      us = ts(1516);
    const ns = "OnboardingMorePanel";

    function vs(ss) {
      let {
        open: Cs,
        onToggle: ts
      } = ss;
      const {
        t: ks
      } = (0, os.F)();
      return (0, us.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Cs,
        "aria-controls": Cs ? ns : void 0,
        onClick: () => {
          Cs || (0, hs.g)("more"), ts()
        },
        children: [ks("homePage:onboardingMoreOptions"), (0, us.jsx)(Ss.c, {
          name: Cs ? "caret-up" : "caret-down"
        })]
      })
    }
    const ls = Object.entries(ps.d).filter((ss => {
      let [, Cs] = ss;
      return "default" === Cs.cosmeticPack
    }));

    function Vs(ss) {
      return Ds.c.default.colourGroups[ss].colours.map(((ss, Cs) => {
        let {
          rbg: ts,
          order: ks
        } = ss;
        return {
          rbg: ts,
          order: ks,
          index: Cs
        }
      })).sort(((ss, Cs) => ss.order - Cs.order))
    }
    const Gs = Vs("eyes"),
      as = Vs("skin");

    function Fs(ss, Cs) {
      var ts;
      if (void 0 === Cs || "default" !== (null === (ts = (0, qs.j)(ss, Cs)) || void 0 === ts ? void 0 : ts.cosmeticPack)) return null;
      const ks = (0, qs.f)(Cs);
      return ks && [ks[0], Number(ks[1])]
    }

    function Bs(ss, Cs, ts) {
      return `${ss}_${Cs}_${ts}`
    }

    function bs(ss) {
      let {
        label: Cs,
        colours: ts,
        picked: ks,
        onPick: Es
      } = ss;
      const {
        t: Ps
      } = (0, os.F)();
      return (0, us.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, us.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Cs
        }), (0, us.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Cs,
          children: ts.map(((ss, Cs) => {
            let {
              rbg: ts,
              index: os
            } = ss;
            return (0, us.jsx)("button", {
              type: "button",
              className: Hs()("OnboardingSwatch", {
                OnboardingSwatchSelected: os === ks
              }),
              style: {
                backgroundColor: `rgb(${ts.join(",")})`
              },
              role: "radio",
              "aria-checked": os === ks,
              "aria-label": Ps("homePage:onboardingColour", {
                number: Cs + 1
              }),
              onClick: () => {
                Es(os)
              }
            }, os)
          }))
        })]
      })
    }

    function cs(ss) {
      let {
        moreOptions: Cs,
        onToggleMoreOptions: ts,
        moreOptionsBelowPresets: Es
      } = ss;
      const {
        t: Ps
      } = (0, os.F)(), {
        userContext: Os,
        isUserContextUpdating: zs
      } = (0, As.b)(), [, ps] = (0, ks.useReducer)((ss => ss + 1), 0), Ds = (0, ks.useRef)({}), qs = (0, ks.useRef)(null), fs = (0, ks.useRef)({}), Ss = (0, Xs.e)(), Vs = {
        ...Os.getPlayerCosmetics(),
        ...qs.current
      }, cs = (0, ks.useRef)(null);
      (0, ks.useEffect)((() => {
        var ss;
        Cs && (null === (ss = cs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [Cs]);
      const Ks = (ss, Cs) => {
          (0, Ms.e)(ss, Object.entries(Cs)), Ss.current ? ps() : ss.publishUpdateIfCurrent()
        },
        Rs = function(ss) {
          let {
            isDefault: Cs = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const ts = {
            ...!zs && Os.isLoggedIn() ? fs.current : qs.current,
            ...ss
          };
          if (!zs) return qs.current = null, fs.current = {}, void Ks(Os, ts);
          qs.current = ts, Cs || (fs.current = {
            ...fs.current,
            ...ss
          }), ps(), Ts.userContextManager.getCurrentUserContext().then((ss => {
            if (qs.current !== ts) return;
            qs.current = null;
            const Cs = fs.current;
            fs.current = {};
            const ks = ss.isLoggedIn() ? Cs : ts;
            0 !== Object.keys(ks).length ? Ks(ss, ks) : Ss.current && ps()
          })).catch((ss => {
            console.warn("Couldn't put on the onboarding look held for the account", ss), qs.current === ts && (qs.current = null, fs.current = {}, Ss.current && ps())
          }))
        },
        Ls = (0, ks.useRef)(!1);
      (0, ks.useEffect)((() => {
        Ls.current || (Ls.current = !0, !zs && Os.isLoggedIn() || Rs((0, xs.Cc)(ls)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, ks.useEffect)((() => () => {
        Os.publishUpdateIfCurrent()
      }), [Os]);
      const gs = Fs("eyes", Vs.eyes),
        Us = Fs("skin", Vs.skin);
      return (0, us.jsxs)(us.Fragment, {
        children: [(0, us.jsx)("div", {
          className: "OnboardingPresets",
          children: ls.map(((ss, Cs) => {
            let [ts, {
              cosmetics: ks
            }] = ss;
            const os = function(ss, Cs) {
              return Object.entries(Cs).every((Cs => {
                let [ts, ks] = Cs;
                return "skin" === ts || ("eyes" === ts ? (null === (os = Fs("eyes", ss.eyes)) || void 0 === os ? void 0 : os[0]) === (null === (Es = Fs("eyes", ks)) || void 0 === Es ? void 0 : Es[0]) : ss[ts] === ks);
                var os, Es
              }))
            }(Vs, ks);
            return (0, us.jsx)("button", {
              type: "button",
              className: Hs()("OnboardingPreset", {
                OnboardingPresetSelected: os
              }),
              "aria-label": Ps("homePage:onboardingPreset", {
                number: Cs + 1
              }),
              "aria-pressed": os,
              onClick: () => {
                (0, hs.g)(`preset.${ts}`);
                const {
                  eyes: ss,
                  skin: Cs
                } = Ds.current;
                Rs({
                  ...ks,
                  ...void 0 !== ss && {
                    eyes: Bs("eyes", Fs("eyes", ks.eyes)[0], ss)
                  },
                  ...void 0 !== Cs && {
                    skin: Bs("skin", "0", Cs)
                  }
                })
              },
              children: (0, us.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${ts}_preview.png)`
                }
              })
            }, ts)
          }))
        }), Es && (0, us.jsx)(vs, {
          open: Cs,
          onToggle: ts
        }), Cs && (0, us.jsxs)("div", {
          ref: cs,
          id: ns,
          className: "OnboardingMore",
          children: [(0, us.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, us.jsx)(ws.b, {
              cosmetics: Vs
            })
          }), (0, us.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, us.jsx)(bs, {
              label: Ps("homePage:onboardingEyeColour"),
              colours: Gs,
              picked: null === gs || void 0 === gs ? void 0 : gs[1],
              onPick: ss => {
                var Cs;
                (0, hs.g)("eyes"), Ds.current.eyes = ss, Rs({
                  eyes: Bs("eyes", null !== (Cs = null === gs || void 0 === gs ? void 0 : gs[0]) && void 0 !== Cs ? Cs : "0", ss)
                })
              }
            }), (0, us.jsx)(bs, {
              label: Ps("homePage:onboardingSkinColour"),
              colours: as,
              picked: null === Us || void 0 === Us ? void 0 : Us[1],
              onPick: ss => {
                (0, hs.g)("skin"), Ds.current.skin = ss, Rs({
                  skin: Bs("skin", "0", ss)
                })
              }
            })]
          })]
        })]
      })
    }
    var Ks = ts(881),
      Rs = ts(91),
      Ls = ts(2619);

    function gs(ss) {
      let {
        disabled: Cs,
        loading: ts,
        onPress: ks,
        withIcon: Es
      } = ss;
      const {
        t: Ps
      } = (0, os.F)();
      return (0, us.jsxs)(Os.c, {
        className: "OnboardingSignInButton",
        disabled: Cs,
        loading: ts,
        onClick: ks,
        children: [Es && (0, us.jsx)(Ss.c, {
          name: "user"
        }), Ps("appPrompts:signInAction")]
      })
    }

    function Us(ss) {
      const {
        t: Cs
      } = (0, os.F)();
      return (0, us.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, us.jsx)(Ss.c, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, us.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, us.jsx)("span", {
            children: Cs("appPrompts:signInTitle")
          }), (0, us.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Cs("appPrompts:optional")
          })]
        }), (0, us.jsx)(gs, {
          ...ss,
          withIcon: !1
        })]
      })
    }
    var ys = ts(1478),
      Ws = ts(12),
      is = ts(36372),
      rs = ts(1778),
      Zs = ts(2025);

    function Qs(ss) {
      const {
        t: Cs
      } = (0, os.F)(), {
        userContext: ts,
        isUserContextUpdating: Es
      } = (0, As.b)(), Ps = Es ? null : ts.getPlayerName(), zs = (0, ks.useRef)(null), [ps, xs] = (0, ks.useState)((() => null === Ps ? (0, ys.g)() : null)), [Ds, qs] = (0, ks.useState)(null), [fs, Hs] = (0, ks.useState)(!1), Ts = (0, ks.useRef)("Gx"), Ms = (0, Xs.e)(), ws = (0, ks.useRef)(null !== ps), ns = (0, ks.useRef)(!1), vs = (0, ks.useRef)(null), ls = null !== ps && void 0 !== ps ? ps : Ps, Vs = (0, ks.useRef)(null), Gs = ss => {
        zs.current && (zs.current.value = ss), xs(ss)
      }, as = (0, ks.useRef)(!1);
      (0, ks.useEffect)((() => {
        var ss, Cs;
        !fs && as.current && (as.current = !1, null === (ss = zs.current) || void 0 === ss || ss.focus(), null === (Cs = zs.current) || void 0 === Cs || Cs.select())
      }), [fs]);
      const Fs = (0, ks.useRef)(null);
      (0, ks.useEffect)((() => {
        var ss;
        null !== Ds && (null === (ss = Fs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [Ds]);
      const Bs = (ss, Cs) => {
        const ts = document.activeElement === zs.current || as.current;
        Hs(!0), qs(null), ss.then((ss => {
          Ms.current && (Hs(!1), as.current = ts, Cs(ss))
        }))
      };
      (0, ks.useEffect)((() => {
        var ss, Cs;
        Ws.c.get("isTouchScreen") || (null === (ss = zs.current) || void 0 === ss || ss.focus(), null === (Cs = zs.current) || void 0 === Cs || Cs.select())
      }), []);
      const bs = () => {
          (0, hs.j)(Ts.current), ss()
        },
        cs = (ss, Cs) => {
          var ts, ks;
          if (vs.current === ss) return Ts.current = null !== (ts = null === (ks = Vs.current) || void 0 === ks ? void 0 : ks.outcome) && void 0 !== ts ? ts : "Gx", void bs();
          vs.current = ss, qs(Cs)
        },
        Ks = ss => "refused" === ss.outcome ? ss.message : Cs((0, is.e)(ss.failure)),
        Rs = ss => !(ss.length >= ys.k) && (qs({
          kind: "error",
          message: Cs("homePage:changeNameMinLengthError", {
            length: ys.k
          })
        }), !0),
        Ls = ss => {
          var ks, os, Es;
          ss.toLowerCase() !== (null === (ks = null !== (os = null === (Es = Vs.current) || void 0 === Es ? void 0 : Es.name) && void 0 !== os ? os : Ps) || void 0 === ks ? void 0 : ks.toLowerCase()) ? Rs(ss) || Bs((0, is.d)(ts, ss), (ts => {
            "taken" !== ts.outcome ? "refused" !== ts.outcome && "failed" !== ts.outcome ? ts.name !== ss ? (Ts.current = "suffixed", Vs.current = {
              name: ts.name,
              outcome: Ts.current
            }, Gs(ts.name), qs({
              kind: "suffixed",
              taken: ss,
              name: ts.name
            })) : bs() : cs(ss, {
              kind: "error",
              message: Ks(ts)
            }) : cs(ss, {
              kind: "error",
              message: Cs("homePage:onboardingNameAllTaken")
            })
          })) : bs()
        };
      (0, ks.useEffect)((() => {
        if (!fs || null !== Ps || !ns.current) return;
        const ss = setTimeout((() => {
          ns.current = !1, Hs(!1), cs(ls, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ss)
        }
      }), [fs, Ps]), (0, ks.useEffect)((() => {
        if (null === Ps) return;
        const ss = ws.current && "Gx" === Ts.current && ts.isLoggedIn();
        ws.current = !1, vs.current = null, "noAccount" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) && qs(null), ss && Gs(Ps), ns.current && (ns.current = !1, Hs(!1), Ls(ss ? Ps : ls))
      }), [Ps]);
      const gs = "error" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) ? Ds.message : "noAccount" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) ? Cs("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, us.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Fs,
          children: [(0, us.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Cs("general:name")
          }), null === ls && (0, us.jsx)(rs.b, {}), null !== ls && (0, us.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, us.jsx)(Zs.c, {
              className: "OnboardingNameInput",
              ariaLabel: Cs("general:name"),
              maxLength: ys.i,
              defaultValue: ls,
              domRef: zs,
              forcedText: fs ? ls : null,
              onEnter: () => {
                var ss;
                null === (ss = zs.current) || void 0 === ss || ss.blur()
              },
              onValueChange: ss => {
                const ts = (0, ys.n)(ss);
                ts !== ss && zs.current && (zs.current.value = ts), qs(ts !== ss ? {
                  kind: "error",
                  message: Cs("homePage:nameCharacters")
                } : null), ts !== ls && (Ts.current = "changed"), xs(ts)
              }
            }), (0, us.jsx)(Os.c, {
              className: "OnboardingRandomName",
              ariaLabel: Cs("homePage:onboardingRandomName"),
              disabled: fs,
              onClick: () => {
                (() => {
                  if (qs(null), null === Ps || ts.isLoggedIn()) return Gs((0, ys.g)()), void(Ts.current = "rolled");
                  Bs((0, is.m)(ts), (ss => {
                    var Cs, ks;
                    if ("refused" === ss.outcome || "failed" === ss.outcome) return Gs(ts.getPlayerName()), Ts.current = null !== (Cs = null === (ks = Vs.current) || void 0 === ks ? void 0 : ks.outcome) && void 0 !== Cs ? Cs : "Gx", void qs({
                      kind: "error",
                      message: Ks(ss)
                    });
                    Ts.current = "rolled", Vs.current = {
                      name: ss.name,
                      outcome: "rolled"
                    }, Gs(ss.name)
                  }))
                })()
              },
              children: (0, us.jsx)(Ss.c, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Ds || void 0 === Ds ? void 0 : Ds.kind) && (0, us.jsx)("div", {
            className: "OnboardingNameNote",
            children: Cs("homePage:onboardingNameSuffixed", {
              taken: Ds.taken,
              name: Ds.name
            })
          }), null !== gs && (0, us.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: gs
          })]
        }),
        submit: () => {
          if (!fs && null !== ls) {
            if (null === Ps) {
              if (Rs(ls)) return;
              return as.current = document.activeElement === zs.current, ns.current = !0, Hs(!0), void qs(null)
            }
            Ls(ls)
          }
        },
        busy: fs,
        ready: null !== ls
      }
    }

    function Is(ss) {
      return ss < 500
    }

    function Ys() {
      const ss = {
          finished: !1,
          signIn: !1
        },
        Cs = {
          press: null
        };
      return Es.NotificationProvider.showCustomPopup({
        body: ts => (0, us.jsx)(ds, {
          onFinish: Cs => {
            ss.finished || ((0, hs.f)(), Cs && (0, hs.r)(), ss.finished = !0, ss.signIn = Cs, ts())
          },
          doneRef: Cs
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var ss;
          null === (ss = Cs.press) || void 0 === ss || ss.call(Cs)
        },
        onClose: () => {
          ss.finished || (0, hs.e)(), ss.signIn && (0, Ps.g)()
        }
      })
    }

    function ds(ss) {
      let {
        onFinish: Cs,
        doneRef: ts
      } = ss;
      const {
        t: Es
      } = (0, os.F)(), [Ps, ps] = (0, ks.useState)(!1), xs = (0, ks.useRef)(!1), Ds = Qs((() => {
        Cs(xs.current)
      })), qs = ss => {
        xs.current = ss, ps(ss), Ds.submit()
      };
      (0, ks.useEffect)((() => {
        !Ds.busy && Ps && ps(!1)
      }), [Ds.busy, Ps]);
      const fs = Ds.busy ? Ps ? "signIn" : "done" : null,
        Hs = ss => ({
          loading: fs === ss,
          disabled: !Ds.ready || null !== fs && fs !== ss
        }),
        Ts = Ds.ready && !Ds.busy ? () => {
          qs(!1)
        } : null,
        Ms = function() {
          const ss = "one_screen_signin" === Ks.b.onboarding_popup_v1 && (0, Rs.isMobileApp)(),
            [Cs, ts] = (0, ks.useState)(!1),
            os = (0, Xs.e)();
          (0, ks.useEffect)((() => {
            ss && (0, Ls.d)().then((ss => {
              os.current && ts(ss)
            }))
          }), [ss, os]);
          const {
            userContext: Es,
            isUserContextUpdating: Ps
          } = (0, As.b)(), [Os, zs] = (0, ks.useState)(!Ps);
          (0, ks.useEffect)((() => {
            Ps || zs(!0)
          }), [Ps]);
          const ps = ss && Cs && Os && !Es.isLoggedIn(),
            xs = (0, ks.useRef)(!1);
          return (0, ks.useEffect)((() => {
            ps && !xs.current && (xs.current = !0, (0, hs.q)())
          }), [ps]), ps
        }(),
        ws = () => {
          qs(!0)
        };
      (0, ks.useEffect)((() => (ts.press = Ts, () => {
        ts.press = null
      })));
      const [Ss, ns] = (0, ks.useState)(!1), ls = (0, zs.r)(((ss, Cs) => Is(Cs))), Vs = () => {
        ns(!Ss)
      };
      return (0, ks.useEffect)((() => {
        (0, hs.m)()
      }), []), (0, us.jsxs)("div", {
        className: "Onboarding",
        children: [(0, us.jsx)("div", {
          className: "OnboardingTitle",
          children: Es("homePage:onboardingTitle")
        }), (0, us.jsxs)("div", {
          className: "OnboardingBody",
          children: [Ds.field, (0, us.jsx)(cs, {
            moreOptions: Ss,
            onToggleMoreOptions: Vs,
            moreOptionsBelowPresets: !ls
          })]
        }), Ms && !ls && (0, us.jsx)(Us, {
          ...Hs("signIn"),
          onPress: ws
        }), (0, us.jsxs)("div", {
          className: "OnboardingFooter",
          children: [ls && (0, us.jsx)(vs, {
            open: Ss,
            onToggle: Vs
          }), Ms && ls && (0, us.jsx)(gs, {
            ...Hs("signIn"),
            onPress: ws,
            withIcon: !0
          }), (0, us.jsx)(Os.h, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Hs("done"),
            onClick: () => {
              qs(!1)
            },
            children: Es("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36636: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(2347),
      os = ts(1824);
    const Es = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Cs) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [ks, os] of Cs) this.pending.set(ks, os);
        if (null !== this.timer) return;
        const ts = this.lastSentAt + 1100 - Date.now();
        ts <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), ts), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Cs = Array.from(this.pending, (ss => {
          let [Cs, ts] = ss;
          return {
            sk: Cs,
            Ck: ts
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), os.e.updateCosmetics(ss, Cs).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ps(ss, Cs) {
      for (const [ts, ks] of Cs) ss.setPlayerCosmetics(ts, ks);
      if (null === ks.gameBridge.latest("connectedGame").websocketUrl) Es.save(ss, Cs);
      else
        for (const [ts, os] of Cs) ks.gameBridge.send("updateMyCosmetic", {
          sk: ts,
          Ck: os
        })
    }
  },
  36372: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ws,
      e: () => hs,
      i: () => Hs,
      m: () => fs
    });
    var ks = ts(692),
      os = ts(1478),
      Es = ts(1438),
      Ps = ts(1350),
      Os = ts(2080);
    const zs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function hs(ss) {
      return zs[ss]
    }

    function ps(ss) {
      return (0, Os.e)(ss) ? "outdated" : ss instanceof ks.b ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function xs(ss, Cs, ts) {
      return (0, Ps.postJsonWithMetricsCookiesAndJsonResponse)(`${Es.clientSideServerUrls.indexUrl}${Cs}`, ts, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", Cs, ss), {
        outcome: "failed",
        failure: ps(ss)
      })))
    }

    function Ds(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function qs(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function fs(ss) {
      const Cs = await xs(ss, "/index/name/random", {});
      return Ds(Cs) ? Cs : "err" in Cs ? qs(Cs.err) : (ss.setPlayerName(Cs.name), {
        outcome: "changed",
        name: Cs.name
      })
    }
    async function Hs(ss, Cs) {
      const ts = await xs(ss, "/index/name/update", {
        name: Cs
      });
      return Ds(ts) ? ts : "err" in ts ? qs(ts.err) : ts.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(Cs), {
        outcome: "changed",
        name: Cs
      })
    }

    function Ts(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const ks = 1 === Cs ? 1 : 10 ** (Cs - 1),
        Es = String(ks + Math.floor(ts() * (10 ** Cs - ks)));
      return `${ss.slice(0,os.i-Cs)}${Es}`
    }
    const Ms = [1, 2, 3, 4];
    async function ws(ss, Cs) {
      const ts = await Hs(ss, Cs);
      if ("taken" !== ts.outcome) return ts;
      for (const ks of Ms) {
        const ts = Ts(Cs, ks),
          os = await Hs(ss, ts);
        if ("taken" !== os.outcome) return os
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);