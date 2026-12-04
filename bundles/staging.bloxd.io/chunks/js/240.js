export const id = 240;
export const ids = [240];
export const modules = {
  39457: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      isMoreOptionsInFooter: () => Ps,
      showOnboardingPopup: () => ns
    });
    var fs = xs(66),
      Bs = xs(1418),
      Gs = xs(1636),
      Ys = xs(2643),
      Xs = xs(1774),
      rs = xs(1192),
      Es = xs(5620),
      qs = xs(1890),
      Ns = xs(456),
      Ks = xs(1886),
      ws = xs(3499),
      Ls = xs(1311),
      Vs = xs.n(Ls),
      Fs = xs(1339),
      is = xs(36785),
      Os = xs(3745),
      ps = xs(2699),
      us = xs(1331),
      gs = xs(1676),
      es = xs(1518);
    const Rs = "OnboardingMorePanel";

    function Ss(ss) {
      let {
        open: ds,
        onToggle: xs
      } = ss;
      const {
        t: fs
      } = (0, Bs.I)();
      return (0, es.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": ds,
        "aria-controls": ds ? Rs : void 0,
        onClick: () => {
          ds || (0, Es.j)("more"), xs()
        },
        children: [fs("homePage:onboardingMoreOptions"), (0, es.jsx)(gs.e, {
          name: ds ? "caret-up" : "caret-down"
        })]
      })
    }
    const bs = Object.entries(qs.d).filter((ss => {
      let [, ds] = ss;
      return "default" === ds.cosmeticPack
    }));

    function Ws(ss) {
      return Ks.b.default.colourGroups[ss].colours.map(((ss, ds) => {
        let {
          rbg: xs,
          order: fs
        } = ss;
        return {
          rbg: xs,
          order: fs,
          index: ds
        }
      })).sort(((ss, ds) => ss.order - ds.order))
    }
    const cs = Ws("eyes"),
      Hs = Ws("skin");

    function vs(ss, ds) {
      var xs;
      if (void 0 === ds || "default" !== (null === (xs = (0, ws.l)(ss, ds)) || void 0 === xs ? void 0 : xs.cosmeticPack)) return null;
      const fs = (0, ws.h)(ds);
      return fs && [fs[0], Number(fs[1])]
    }

    function Us(ss, ds, xs) {
      return `${ss}_${ds}_${xs}`
    }

    function Ts(ss) {
      let {
        label: ds,
        colours: xs,
        picked: fs,
        onPick: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Bs.I)();
      return (0, es.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, es.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: ds
        }), (0, es.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": ds,
          children: xs.map(((ss, ds) => {
            let {
              rbg: xs,
              index: Bs
            } = ss;
            return (0, es.jsx)("button", {
              type: "button",
              className: Vs()("OnboardingSwatch", {
                OnboardingSwatchSelected: Bs === fs
              }),
              style: {
                backgroundColor: `rgb(${xs.join(",")})`
              },
              role: "radio",
              "aria-checked": Bs === fs,
              "aria-label": Ys("homePage:onboardingColour", {
                number: ds + 1
              }),
              onClick: () => {
                Gs(Bs)
              }
            }, Bs)
          }))
        })]
      })
    }

    function ys(ss) {
      let {
        moreOptions: ds,
        onToggleMoreOptions: xs,
        moreOptionsBelowPresets: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Bs.I)(), {
        userContext: Xs,
        isUserContextUpdating: rs
      } = (0, us.d)(), [, qs] = (0, fs.useReducer)((ss => ss + 1), 0), Ks = (0, fs.useRef)({}), ws = (0, fs.useRef)(null), Ls = (0, fs.useRef)({}), gs = (0, ps.c)(), Ws = {
        ...Xs.getPlayerCosmetics(),
        ...ws.current
      }, ys = (0, fs.useRef)(null);
      (0, fs.useEffect)((() => {
        var ss;
        ds && (null === (ss = ys.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [ds]);
      const Zs = (ss, ds) => {
          (0, is.b)(ss, Object.entries(ds)), gs.current ? qs() : ss.publishUpdateIfCurrent()
        },
        Cs = function(ss) {
          let {
            isDefault: ds = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const xs = {
            ...!rs && Xs.isLoggedIn() ? Ls.current : ws.current,
            ...ss
          };
          if (!rs) return ws.current = null, Ls.current = {}, void Zs(Xs, xs);
          ws.current = xs, ds || (Ls.current = {
            ...Ls.current,
            ...ss
          }), qs(), Fs.userContextManager.getCurrentUserContext().then((ss => {
            if (ws.current !== xs) return;
            ws.current = null;
            const ds = Ls.current;
            Ls.current = {};
            const fs = ss.isLoggedIn() ? ds : xs;
            0 !== Object.keys(fs).length ? Zs(ss, fs) : gs.current && qs()
          })).catch((ss => {
            console.warn("Couldn't put on the onboarding look held for the account", ss), ws.current === xs && (ws.current = null, Ls.current = {}, gs.current && qs())
          }))
        },
        As = (0, fs.useRef)(!1);
      (0, fs.useEffect)((() => {
        As.current || (As.current = !0, !rs && Xs.isLoggedIn() || Cs((0, Ns.Kc)(bs)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, fs.useEffect)((() => () => {
        Xs.publishUpdateIfCurrent()
      }), [Xs]);
      const zs = vs("eyes", Ws.eyes),
        as = vs("skin", Ws.skin);
      return (0, es.jsxs)(es.Fragment, {
        children: [(0, es.jsx)("div", {
          className: "OnboardingPresets",
          children: bs.map(((ss, ds) => {
            let [xs, {
              cosmetics: fs
            }] = ss;
            const Bs = function(ss, ds) {
              return Object.entries(ds).every((ds => {
                let [xs, fs] = ds;
                return "skin" === xs || ("eyes" === xs ? (null === (Bs = vs("eyes", ss.eyes)) || void 0 === Bs ? void 0 : Bs[0]) === (null === (Gs = vs("eyes", fs)) || void 0 === Gs ? void 0 : Gs[0]) : ss[xs] === fs);
                var Bs, Gs
              }))
            }(Ws, fs);
            return (0, es.jsx)("button", {
              type: "button",
              className: Vs()("OnboardingPreset", {
                OnboardingPresetSelected: Bs
              }),
              "aria-label": Ys("homePage:onboardingPreset", {
                number: ds + 1
              }),
              "aria-pressed": Bs,
              onClick: () => {
                (0, Es.j)(`preset.${xs}`);
                const {
                  eyes: ss,
                  skin: ds
                } = Ks.current;
                Cs({
                  ...fs,
                  ...void 0 !== ss && {
                    eyes: Us("eyes", vs("eyes", fs.eyes)[0], ss)
                  },
                  ...void 0 !== ds && {
                    skin: Us("skin", "0", ds)
                  }
                })
              },
              children: (0, es.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${xs}_preview.png)`
                }
              })
            }, xs)
          }))
        }), Gs && (0, es.jsx)(Ss, {
          open: ds,
          onToggle: xs
        }), ds && (0, es.jsxs)("div", {
          ref: ys,
          id: Rs,
          className: "OnboardingMore",
          children: [(0, es.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, es.jsx)(Os.e, {
              cosmetics: Ws
            })
          }), (0, es.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, es.jsx)(Ts, {
              label: Ys("homePage:onboardingEyeColour"),
              colours: cs,
              picked: null === zs || void 0 === zs ? void 0 : zs[1],
              onPick: ss => {
                var ds;
                (0, Es.j)("eyes"), Ks.current.eyes = ss, Cs({
                  eyes: Us("eyes", null !== (ds = null === zs || void 0 === zs ? void 0 : zs[0]) && void 0 !== ds ? ds : "0", ss)
                })
              }
            }), (0, es.jsx)(Ts, {
              label: Ys("homePage:onboardingSkinColour"),
              colours: Hs,
              picked: null === as || void 0 === as ? void 0 : as[1],
              onPick: ss => {
                (0, Es.j)("skin"), Ks.current.skin = ss, Cs({
                  skin: Us("skin", "0", ss)
                })
              }
            })]
          })]
        })]
      })
    }
    var Zs = xs(910),
      Cs = xs(117),
      As = xs(2634);

    function zs(ss) {
      let {
        disabled: ds,
        loading: xs,
        onPress: fs,
        withIcon: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Bs.I)();
      return (0, es.jsxs)(Xs.e, {
        className: "OnboardingSignInButton",
        disabled: ds,
        loading: xs,
        onClick: fs,
        children: [Gs && (0, es.jsx)(gs.e, {
          name: "user"
        }), Ys("appPrompts:signInAction")]
      })
    }

    function as(ss) {
      const {
        t: ds
      } = (0, Bs.I)();
      return (0, es.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, es.jsx)(gs.e, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, es.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, es.jsx)("span", {
            children: ds("appPrompts:signInTitle")
          }), (0, es.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: ds("appPrompts:optional")
          })]
        }), (0, es.jsx)(zs, {
          ...ss,
          withIcon: !1
        })]
      })
    }
    var ls = xs(1495),
      os = xs(16),
      ms = xs(36519),
      Is = xs(1787),
      Qs = xs(2030);

    function ks(ss) {
      const {
        t: ds
      } = (0, Bs.I)(), {
        userContext: xs,
        isUserContextUpdating: Gs
      } = (0, us.d)(), Ys = Gs ? null : xs.getPlayerName(), rs = (0, fs.useRef)(null), [qs, Ns] = (0, fs.useState)((() => null === Ys ? (0, ls.g)() : null)), [Ks, ws] = (0, fs.useState)(null), [Ls, Vs] = (0, fs.useState)(!1), Fs = (0, fs.useRef)("KE"), is = (0, ps.c)(), Os = (0, fs.useRef)(null !== qs), Rs = (0, fs.useRef)(!1), Ss = (0, fs.useRef)(null), bs = null !== qs && void 0 !== qs ? qs : Ys, Ws = (0, fs.useRef)(null), cs = ss => {
        rs.current && (rs.current.value = ss), Ns(ss)
      }, Hs = (0, fs.useRef)(!1);
      (0, fs.useEffect)((() => {
        var ss, ds;
        !Ls && Hs.current && (Hs.current = !1, null === (ss = rs.current) || void 0 === ss || ss.focus(), null === (ds = rs.current) || void 0 === ds || ds.select())
      }), [Ls]);
      const vs = (0, fs.useRef)(null);
      (0, fs.useEffect)((() => {
        var ss;
        null !== Ks && (null === (ss = vs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        }))
      }), [Ks]);
      const Us = (ss, ds) => {
        const xs = document.activeElement === rs.current || Hs.current;
        Vs(!0), ws(null), ss.then((ss => {
          is.current && (Vs(!1), Hs.current = xs, ds(ss))
        }))
      };
      (0, fs.useEffect)((() => {
        var ss, ds;
        os.c.get("isTouchScreen") || (null === (ss = rs.current) || void 0 === ss || ss.focus(), null === (ds = rs.current) || void 0 === ds || ds.select())
      }), []);
      const Ts = () => {
          (0, Es.m)(Fs.current), ss()
        },
        ys = (ss, ds) => {
          var xs, fs;
          if (Ss.current === ss) return Fs.current = null !== (xs = null === (fs = Ws.current) || void 0 === fs ? void 0 : fs.outcome) && void 0 !== xs ? xs : "KE", void Ts();
          Ss.current = ss, ws(ds)
        },
        Zs = ss => "refused" === ss.outcome ? ss.message : ds((0, ms.f)(ss.failure)),
        Cs = ss => !(ss.length >= ls.m) && (ws({
          kind: "error",
          message: ds("homePage:changeNameMinLengthError", {
            length: ls.m
          })
        }), !0),
        As = ss => {
          var fs, Bs, Gs;
          ss.toLowerCase() !== (null === (fs = null !== (Bs = null === (Gs = Ws.current) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== Bs ? Bs : Ys) || void 0 === fs ? void 0 : fs.toLowerCase()) ? Cs(ss) || Us((0, ms.e)(xs, ss), (xs => {
            "taken" !== xs.outcome ? "refused" !== xs.outcome && "failed" !== xs.outcome ? xs.name !== ss ? (Fs.current = "suffixed", Ws.current = {
              name: xs.name,
              outcome: Fs.current
            }, cs(xs.name), ws({
              kind: "suffixed",
              taken: ss,
              name: xs.name
            })) : Ts() : ys(ss, {
              kind: "error",
              message: Zs(xs)
            }) : ys(ss, {
              kind: "error",
              message: ds("homePage:onboardingNameAllTaken")
            })
          })) : Ts()
        };
      (0, fs.useEffect)((() => {
        if (!Ls || null !== Ys || !Rs.current) return;
        const ss = setTimeout((() => {
          Rs.current = !1, Vs(!1), ys(bs, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(ss)
        }
      }), [Ls, Ys]), (0, fs.useEffect)((() => {
        if (null === Ys) return;
        const ss = Os.current && "KE" === Fs.current && xs.isLoggedIn();
        Os.current = !1, Ss.current = null, "noAccount" === (null === Ks || void 0 === Ks ? void 0 : Ks.kind) && ws(null), ss && cs(Ys), Rs.current && (Rs.current = !1, Vs(!1), As(ss ? Ys : bs))
      }), [Ys]);
      const zs = "error" === (null === Ks || void 0 === Ks ? void 0 : Ks.kind) ? Ks.message : "noAccount" === (null === Ks || void 0 === Ks ? void 0 : Ks.kind) ? ds("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, es.jsxs)("div", {
          className: "OnboardingNameField",
          ref: vs,
          children: [(0, es.jsx)("div", {
            className: "OnboardingSubtitle",
            children: ds("general:name")
          }), null === bs && (0, es.jsx)(Is.d, {}), null !== bs && (0, es.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, es.jsx)(Qs.e, {
              className: "OnboardingNameInput",
              ariaLabel: ds("general:name"),
              maxLength: ls.i,
              defaultValue: bs,
              domRef: rs,
              forcedText: Ls ? bs : null,
              onEnter: () => {
                var ss;
                null === (ss = rs.current) || void 0 === ss || ss.blur()
              },
              onValueChange: ss => {
                const xs = (0, ls.r)(ss);
                xs !== ss && rs.current && (rs.current.value = xs), ws(xs !== ss ? {
                  kind: "error",
                  message: ds("homePage:nameCharacters")
                } : null), xs !== bs && (Fs.current = "changed"), Ns(xs)
              }
            }), (0, es.jsx)(Xs.e, {
              className: "OnboardingRandomName",
              ariaLabel: ds("homePage:onboardingRandomName"),
              disabled: Ls,
              onClick: () => {
                (() => {
                  if (ws(null), null === Ys || xs.isLoggedIn()) return cs((0, ls.g)()), void(Fs.current = "rolled");
                  Us((0, ms.l)(xs), (ss => {
                    var ds, fs;
                    if ("refused" === ss.outcome || "failed" === ss.outcome) return cs(xs.getPlayerName()), Fs.current = null !== (ds = null === (fs = Ws.current) || void 0 === fs ? void 0 : fs.outcome) && void 0 !== ds ? ds : "KE", void ws({
                      kind: "error",
                      message: Zs(ss)
                    });
                    Fs.current = "rolled", Ws.current = {
                      name: ss.name,
                      outcome: "rolled"
                    }, cs(ss.name)
                  }))
                })()
              },
              children: (0, es.jsx)(gs.e, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === Ks || void 0 === Ks ? void 0 : Ks.kind) && (0, es.jsx)("div", {
            className: "OnboardingNameNote",
            children: ds("homePage:onboardingNameSuffixed", {
              taken: Ks.taken,
              name: Ks.name
            })
          }), null !== zs && (0, es.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: zs
          })]
        }),
        submit: () => {
          if (!Ls && null !== bs) {
            if (null === Ys) {
              if (Cs(bs)) return;
              return Hs.current = document.activeElement === rs.current, Rs.current = !0, Vs(!0), void ws(null)
            }
            As(bs)
          }
        },
        busy: Ls,
        ready: null !== bs
      }
    }

    function Ps(ss) {
      return ss < 500
    }

    function ns() {
      const ss = {
          finished: !1,
          signIn: !1
        },
        ds = {
          press: null
        };
      return Gs.NotificationProvider.showCustomPopup({
        body: xs => (0, es.jsx)(Ms, {
          onFinish: ds => {
            ss.finished || ((0, Es.h)(), ds && (0, Es.x)(), ss.finished = !0, ss.signIn = ds, xs())
          },
          doneRef: ds
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var ss;
          null === (ss = ds.press) || void 0 === ss || ss.call(ds)
        },
        onClose: () => {
          ss.finished || (0, Es.f)(), ss.signIn && (0, Ys.h)()
        }
      })
    }

    function Ms(ss) {
      let {
        onFinish: ds,
        doneRef: xs
      } = ss;
      const {
        t: Gs
      } = (0, Bs.I)(), [Ys, qs] = (0, fs.useState)(!1), Ns = (0, fs.useRef)(!1), Ks = ks((() => {
        ds(Ns.current)
      })), ws = ss => {
        Ns.current = ss, qs(ss), Ks.submit()
      };
      (0, fs.useEffect)((() => {
        !Ks.busy && Ys && qs(!1)
      }), [Ks.busy, Ys]);
      const Ls = Ks.busy ? Ys ? "signIn" : "done" : null,
        Vs = ss => ({
          loading: Ls === ss,
          disabled: !Ks.ready || null !== Ls && Ls !== ss
        }),
        Fs = Ks.ready && !Ks.busy ? () => {
          ws(!1)
        } : null,
        is = function() {
          const ss = "one_screen_signin" === Zs.d.onboarding_popup_v1 && (0, Cs.isMobileApp)(),
            [ds, xs] = (0, fs.useState)(!1),
            Bs = (0, ps.c)();
          (0, fs.useEffect)((() => {
            ss && (0, As.f)().then((ss => {
              Bs.current && xs(ss)
            }))
          }), [ss, Bs]);
          const {
            userContext: Gs,
            isUserContextUpdating: Ys
          } = (0, us.d)(), [Xs, rs] = (0, fs.useState)(!Ys);
          (0, fs.useEffect)((() => {
            Ys || rs(!0)
          }), [Ys]);
          const qs = ss && ds && Xs && !Gs.isLoggedIn(),
            Ns = (0, fs.useRef)(!1);
          return (0, fs.useEffect)((() => {
            qs && !Ns.current && (Ns.current = !0, (0, Es.t)())
          }), [qs]), qs
        }(),
        Os = () => {
          ws(!0)
        };
      (0, fs.useEffect)((() => (xs.press = Fs, () => {
        xs.press = null
      })));
      const [gs, Rs] = (0, fs.useState)(!1), bs = (0, rs.m)(((ss, ds) => Ps(ds))), Ws = () => {
        Rs(!gs)
      };
      return (0, fs.useEffect)((() => {
        (0, Es.p)()
      }), []), (0, es.jsxs)("div", {
        className: "Onboarding",
        children: [(0, es.jsx)("div", {
          className: "OnboardingTitle",
          children: Gs("homePage:onboardingTitle")
        }), (0, es.jsxs)("div", {
          className: "OnboardingBody",
          children: [Ks.field, (0, es.jsx)(ys, {
            moreOptions: gs,
            onToggleMoreOptions: Ws,
            moreOptionsBelowPresets: !bs
          })]
        }), is && !bs && (0, es.jsx)(as, {
          ...Vs("signIn"),
          onPress: Os
        }), (0, es.jsxs)("div", {
          className: "OnboardingFooter",
          children: [bs && (0, es.jsx)(Ss, {
            open: gs,
            onToggle: Ws
          }), is && bs && (0, es.jsx)(zs, {
            ...Vs("signIn"),
            onPress: Os,
            withIcon: !0
          }), (0, es.jsx)(Xs.l, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...Vs("done"),
            onClick: () => {
              ws(!1)
            },
            children: Gs("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36785: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(2367),
      Bs = xs(1831);
    const Gs = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, ds) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [fs, Bs] of ds) this.pending.set(fs, Bs);
        if (null !== this.timer) return;
        const xs = this.lastSentAt + 1100 - Date.now();
        xs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), xs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const ds = Array.from(this.pending, (ss => {
          let [ds, xs] = ss;
          return {
            pj: ds,
            uj: xs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Bs.b.updateCosmetics(ss, ds).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ys(ss, ds) {
      for (const [xs, fs] of ds) ss.setPlayerCosmetics(xs, fs);
      if (null === fs.gameBridge.latest("connectedGame").websocketUrl) Gs.save(ss, ds);
      else
        for (const [xs, Bs] of ds) fs.gameBridge.send("updateMyCosmetic", {
          pj: xs,
          uj: Bs
        })
    }
  },
  36519: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Os,
      f: () => Es,
      j: () => Vs,
      l: () => Ls
    });
    var fs = xs(724),
      Bs = xs(1495),
      Gs = xs(1429),
      Ys = xs(1339),
      Xs = xs(2095);
    const rs = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Es(ss) {
      return rs[ss]
    }

    function qs(ss) {
      return (0, Xs.e)(ss) ? "outdated" : ss instanceof fs.e ? 429 === ss.httpCode ? "busy" : "server" : "offline"
    }

    function Ns(ss, ds, xs) {
      return (0, Ys.postJsonWithMetricsCookiesAndJsonResponse)(`${Gs.clientSideServerUrls.indexUrl}${ds}`, xs, {
        retries: 3
      }, ss.getMetricsCookies()).catch((ss => (console.error("Bad response from the server when trying to change name:", ds, ss), {
        outcome: "failed",
        failure: qs(ss)
      })))
    }

    function Ks(ss) {
      return "outcome" in ss && "failed" === ss.outcome
    }

    function ws(ss) {
      return console.error("Error when trying to get with new name from DB", ss), {
        outcome: "refused",
        message: ss
      }
    }
    async function Ls(ss) {
      const ds = await Ns(ss, "/index/name/random", {});
      return Ks(ds) ? ds : "err" in ds ? ws(ds.err) : (ss.setPlayerName(ds.name), {
        outcome: "changed",
        name: ds.name
      })
    }
    async function Vs(ss, ds) {
      const xs = await Ns(ss, "/index/name/update", {
        name: ds
      });
      return Ks(xs) ? xs : "err" in xs ? ws(xs.err) : xs.nameExists ? {
        outcome: "taken"
      } : (ss.setPlayerName(ds), {
        outcome: "changed",
        name: ds
      })
    }

    function Fs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const fs = 1 === ds ? 1 : 10 ** (ds - 1),
        Gs = String(fs + Math.floor(xs() * (10 ** ds - fs)));
      return `${ss.slice(0,Bs.i-ds)}${Gs}`
    }
    const is = [1, 2, 3, 4];
    async function Os(ss, ds) {
      const xs = await Vs(ss, ds);
      if ("taken" !== xs.outcome) return xs;
      for (const fs of is) {
        const xs = Fs(ds, fs),
          Bs = await Vs(ss, xs);
        if ("taken" !== Bs.outcome) return Bs
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);