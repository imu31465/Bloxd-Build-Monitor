export const id = 129;
export const ids = [129];
export const modules = {
  39343: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(66),
      Ys = xs(5980),
      Xs = xs(1518);

    function rs(ss) {
      let {
        locked: ds,
        children: xs
      } = ss;
      const fs = (0, Gs.useRef)(null),
        rs = (0, Ys.f)(fs, "y");
      return (0, Xs.jsx)("div", {
        ref: fs,
        className: Bs()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: rs.before,
          CreateCustomLobbyBodyMoreBelow: rs.after
        }),
        "data-pad-ignore": ds || void 0,
        children: xs
      })
    }
  },
  39593: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      showFirstWorldSetupPopup: () => Fs
    });
    xs(6727), xs(39325);
    var fs = xs(6034),
      Bs = xs(66),
      Gs = xs(5995),
      Ys = xs(1418),
      Xs = xs(1636),
      rs = xs(39343),
      Es = xs(1676),
      qs = xs(6734),
      Ns = xs(1774),
      Ks = xs(2699),
      ws = xs(39338),
      Ls = xs(6030),
      Vs = xs(1518);

    function Fs(ss) {
      const ds = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Xs.NotificationProvider.showCustomPopup({
        body: xs => (0, Vs.jsx)(is, {
          flow: ds,
          close: xs,
          ...ss
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          ds.requestClose("x")
        },
        dismiss: () => {
          ds.requestClose("back")
        },
        onClose: () => {
          ds.closed = !0, ds.requested || (0, Ls.n)("none")
        }
      })
    }

    function is(ss) {
      let {
        flow: ds,
        close: xs,
        onCreating: Xs,
        onCreated: Fs,
        onFailedClosed: is,
        join: Os
      } = ss;
      const {
        t: ps
      } = (0, Ys.I)(), [us, gs] = (0, Bs.useState)(fs.r), [es, Rs] = (0, Bs.useState)(!1), [Ss, bs] = (0, Bs.useState)(!1), [Ws, cs] = (0, Bs.useState)(""), Hs = (0, Bs.useRef)(performance.now()), vs = (0, Ks.c)();
      (0, Bs.useEffect)((() => {
        (0, Ls.r)()
      }), []);
      const Us = () => (performance.now() - Hs.current) / 1e3,
        Ts = ss => ({
          isEnabled: () => us.plugins[ss],
          dW: ds => {
            (0, Ls.o)({
              plugin: ss,
              enabled: ds
            }), gs({
              ...us,
              plugins: {
                ...us.plugins,
                [ss]: ds
              }
            })
          }
        }),
        ys = ss => {
          (0, Ls.j)(ss, Us()), ds.requested = !0, bs(!0), Xs(!0), cs(""), (0, Ls.q)(us), Gs.b.createPersonalWorld(us).then((ss => {
            Xs(!1);
            const fs = Fs(ss);
            !ds.closed && vs.current ? (xs(), Os(ss)) : fs || (0, Ls.n)("KE")
          }), (ss => {
            if (console.error("Failed to create personal world:", ss), Xs(!1), ds.requested = !1, ds.closed || !vs.current) return (0, Ls.n)("none"), void is(ss);
            cs(ss.message), bs(!1)
          }))
        };
      (0, Bs.useLayoutEffect)((() => {
        ds.requestClose = ss => {
          if (ds.requested || Ws) return (0, Ls.j)(ss, Us()), void xs();
          ys(ss)
        }
      }));
      const Zs = (0, Ls.e)(us, ps);
      return (0, Vs.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Vs.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Vs.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: ps("homePage:myWorld")
          })
        }), (0, Vs.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Vs.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Zs
          }), (0, Vs.jsx)(Ns.l, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Ss,
            onClick: () => {
              ys("play")
            },
            children: ps("general:play")
          }), Ws && (0, Vs.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Ws
          }), (0, Vs.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": es,
            disabled: Ss,
            onClick: () => {
              es || (0, Ls.l)(), Rs(!es)
            },
            children: [ps("general:customize"), (0, Vs.jsx)(Es.e, {
              name: es ? "caret-up" : "caret-down"
            })]
          })]
        }), es && (0, Vs.jsx)(rs.d, {
          locked: Ss,
          children: (0, Vs.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Vs.jsx)(ws.e, {
              value: us.defaultGamemode,
              onChange: ss => {
                (0, fs.u)(ss) && ss !== us.defaultGamemode && ((0, Ls.o)({
                  defaultGamemode: ss
                }), gs({
                  ...us,
                  defaultGamemode: ss
                }))
              },
              showAll: !1,
              disabled: Ss
            }), (0, Vs.jsx)(ws.g, {
              mapTypes: fs.e,
              value: us.mapType,
              onChange: ss => {
                (0, fs.x)(ss) && ss !== us.mapType && ((0, Ls.o)({
                  mapType: ss
                }), gs({
                  ...us,
                  mapType: ss
                }))
              },
              showAll: !1,
              disabled: Ss
            }), (0, Vs.jsx)(qs.d, {
              callbacks: {
                dayNight: Ts("dayNight"),
                fallDamage: Ts("fallDamage"),
                survivalGuns: Ts("survivalGuns")
              },
              disabled: Ss,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  6734: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(6034),
      Ys = xs(1418),
      Xs = xs(1518);
    const rs = [...Gs.f, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Es(ss) {
      const {
        disabled: ds,
        hideWrapper: xs
      } = ss, {
        t: fs
      } = (0, Ys.I)(), Es = ss.advancedMode ? rs.map((ds => [ds, ss.callbacks[ds]])) : Gs.f.map((ds => [ds, ss.callbacks[ds]])), Ns = (0, Xs.jsx)("div", {
        className: Bs()("PluginsGrid", {
          SectionBody: !xs
        }),
        children: Es.map((ss => {
          let [xs, fs] = ss;
          return (0, Xs.jsx)(qs, {
            plugin: xs,
            callbacks: fs,
            disabled: ds
          }, xs)
        }))
      });
      return xs ? Ns : (0, Xs.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Xs.jsx)("div", {
          className: "SectionTitle",
          children: fs("worldBuilder:pluginsSection")
        }), Ns]
      })
    }

    function qs(ss) {
      let {
        plugin: ds,
        callbacks: {
          isEnabled: xs,
          dW: fs
        },
        disabled: Gs
      } = ss;
      const {
        t: rs
      } = (0, Ys.I)(), Es = xs();
      return (0, Xs.jsxs)("div", {
        className: Bs()("PluginCard", {
          PluginCardEnabled: Es,
          PluginCardDisabledForm: Gs
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Gs || void 0,
        onClick: () => {
          Gs || fs(!Es)
        },
        children: [(0, Xs.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Xs.jsx)("img", {
            src: `/textures/games/classic/customGames/${ds}.png`,
            alt: ds
          })
        }), (0, Xs.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Xs.jsx)("div", {
            className: "PluginCardTitle",
            children: rs(Ns[ds])
          }), (0, Xs.jsx)("div", {
            className: "PluginCardDescription",
            children: rs(Ks[ds])
          })]
        }), (0, Xs.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: rs(Es ? "general:on" : "general:off")
        })]
      })
    }
    const Ns = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ks = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39338: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es,
      g: () => qs
    });
    xs(66);
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(6034),
      Ys = xs(447),
      Xs = xs(1418),
      rs = xs(1518);

    function Es(ss) {
      let {
        value: ds,
        onChange: xs,
        showAll: fs,
        disabled: Es = !1
      } = ss;
      const {
        t: qs
      } = (0, Xs.I)();
      return (0, rs.jsxs)("div", {
        className: Bs()("BloxdForm GamemodeForm", {
          BasicOptions: !fs
        }),
        children: [(0, rs.jsx)("div", {
          className: "SectionTitle",
          children: qs("classic:defaultGamemode")
        }), (0, rs.jsx)("div", {
          className: "SectionBody",
          children: Gs.F.map((ss => fs || (0, Gs.u)(ss) ? (0, rs.jsx)("button", {
            type: "button",
            className: Bs()("WorldGamemode", {
              Selected: ds === ss
            }),
            disabled: Es,
            onClick: () => {
              xs(ss)
            },
            style: {
              "--background-image": `url(${Ys.E[ss]})`
            },
            children: Ys.A[ss]
          }, ss) : null))
        })]
      })
    }

    function qs(ss) {
      let {
        mapTypes: ds,
        value: xs,
        onChange: fs,
        showAll: Es,
        disabled: qs = !1,
        children: Ns
      } = ss;
      const {
        t: Ks
      } = (0, Xs.I)();
      return (0, rs.jsxs)("div", {
        className: Bs()("BloxdForm MapTypeForm", {
          BasicOptions: !Es
        }),
        children: [(0, rs.jsx)("div", {
          className: "SectionTitle",
          children: Ks("customLobby:mapType")
        }), (0, rs.jsx)("div", {
          className: "SectionBody",
          children: ds.map((ss => Es || (0, Gs.x)(ss) ? (0, rs.jsx)("button", {
            type: "button",
            className: Bs()("MapType", {
              Selected: xs === ss
            }),
            disabled: qs,
            onClick: () => {
              fs(ss)
            },
            style: {
              "--background-image": `url(${Ys.q[ss]})`
            },
            children: Ys.o[ss]
          }, ss) : null))
        }), Ns]
      })
    }
  },
  6727: () => {},
  39325: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);