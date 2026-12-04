export const id = 129;
export const ids = [129];
export const modules = {
  39099: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(60),
      bs = qs(5912),
      gs = qs(1552);

    function vs(ss) {
      let {
        locked: Ms,
        children: qs
      } = ss;
      const Ps = (0, Ys.useRef)(null),
        vs = (0, bs.f)(Ps, "y");
      return (0, gs.jsx)("div", {
        ref: Ps,
        className: as()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: vs.before,
          CreateCustomLobbyBodyMoreBelow: vs.after
        }),
        "data-pad-ignore": Ms || void 0,
        children: qs
      })
    }
  },
  39393: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      showFirstWorldSetupPopup: () => is
    });
    qs(6634), qs(39080);
    var Ps = qs(5949),
      as = qs(60),
      Ys = qs(5916),
      bs = qs(1467),
      gs = qs(1666),
      vs = qs(39099),
      Fs = qs(1713),
      zs = qs(6639),
      Xs = qs(1785),
      ds = qs(2673),
      os = qs(39092),
      Bs = qs(5947),
      Os = qs(1552);

    function is(ss) {
      const Ms = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      gs.NotificationProvider.showCustomPopup({
        body: qs => (0, Os.jsx)(Ds, {
          flow: Ms,
          close: qs,
          ...ss
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Ms.requestClose("x")
        },
        dismiss: () => {
          Ms.requestClose("back")
        },
        onClose: () => {
          Ms.closed = !0, Ms.requested || (0, Bs.m)("none")
        }
      })
    }

    function Ds(ss) {
      let {
        flow: Ms,
        close: qs,
        onCreating: gs,
        onCreated: is,
        onFailedClosed: Ds,
        join: ts
      } = ss;
      const {
        t: Gs
      } = (0, bs.H)(), [Zs, Us] = (0, as.useState)(Ps.r), [Qs, Ws] = (0, as.useState)(!1), [Es, cs] = (0, as.useState)(!1), [Ss, ps] = (0, as.useState)(""), Hs = (0, as.useRef)(performance.now()), Ks = (0, ds.c)();
      (0, as.useEffect)((() => {
        (0, Bs.x)()
      }), []);
      const ns = () => (performance.now() - Hs.current) / 1e3,
        Is = ss => ({
          isEnabled: () => Zs.plugins[ss],
          WU: Ms => {
            (0, Bs.q)({
              plugin: ss,
              enabled: Ms
            }), Us({
              ...Zs,
              plugins: {
                ...Zs.plugins,
                [ss]: Ms
              }
            })
          }
        }),
        ks = ss => {
          (0, Bs.h)(ss, ns()), Ms.requested = !0, cs(!0), gs(!0), ps(""), (0, Bs.u)(Zs), Ys.b.createPersonalWorld(Zs).then((ss => {
            gs(!1);
            const Ps = is(ss);
            !Ms.closed && Ks.current ? (qs(), ts(ss)) : Ps || (0, Bs.m)("uz")
          }), (ss => {
            if (console.error("Failed to create personal world:", ss), gs(!1), Ms.requested = !1, Ms.closed || !Ks.current) return (0, Bs.m)("none"), void Ds(ss);
            ps(ss.message), cs(!1)
          }))
        };
      (0, as.useLayoutEffect)((() => {
        Ms.requestClose = ss => {
          if (Ms.requested || Ss) return (0, Bs.h)(ss, ns()), void qs();
          ks(ss)
        }
      }));
      const xs = (0, Bs.c)(Zs, Gs);
      return (0, Os.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Os.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Os.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Gs("homePage:myWorld")
          })
        }), (0, Os.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Os.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: xs
          }), (0, Os.jsx)(Xs.j, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Es,
            onClick: () => {
              ks("play")
            },
            children: Gs("general:play")
          }), Ss && (0, Os.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Ss
          }), (0, Os.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Qs,
            disabled: Es,
            onClick: () => {
              Qs || (0, Bs.k)(), Ws(!Qs)
            },
            children: [Gs("general:customize"), (0, Os.jsx)(Fs.c, {
              name: Qs ? "caret-up" : "caret-down"
            })]
          })]
        }), Qs && (0, Os.jsx)(vs.d, {
          locked: Es,
          children: (0, Os.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Os.jsx)(os.c, {
              value: Zs.defaultGamemode,
              onChange: ss => {
                (0, Ps.s)(ss) && ss !== Zs.defaultGamemode && ((0, Bs.q)({
                  defaultGamemode: ss
                }), Us({
                  ...Zs,
                  defaultGamemode: ss
                }))
              },
              showAll: !1,
              disabled: Es
            }), (0, Os.jsx)(os.d, {
              mapTypes: Ps.h,
              value: Zs.mapType,
              onChange: ss => {
                (0, Ps.u)(ss) && ss !== Zs.mapType && ((0, Bs.q)({
                  mapType: ss
                }), Us({
                  ...Zs,
                  mapType: ss
                }))
              },
              showAll: !1,
              disabled: Es
            }), (0, Os.jsx)(zs.d, {
              callbacks: {
                dayNight: Is("dayNight"),
                fallDamage: Is("fallDamage"),
                survivalGuns: Is("survivalGuns")
              },
              disabled: Es,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  6639: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(5949),
      bs = qs(1467),
      gs = qs(1552);
    const vs = [...Ys.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Fs(ss) {
      const {
        disabled: Ms,
        hideWrapper: qs
      } = ss, {
        t: Ps
      } = (0, bs.H)(), Fs = ss.advancedMode ? vs.map((Ms => [Ms, ss.callbacks[Ms]])) : Ys.j.map((Ms => [Ms, ss.callbacks[Ms]])), Xs = (0, gs.jsx)("div", {
        className: as()("PluginsGrid", {
          SectionBody: !qs
        }),
        children: Fs.map((ss => {
          let [qs, Ps] = ss;
          return (0, gs.jsx)(zs, {
            plugin: qs,
            callbacks: Ps,
            disabled: Ms
          }, qs)
        }))
      });
      return qs ? Xs : (0, gs.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, gs.jsx)("div", {
          className: "SectionTitle",
          children: Ps("worldBuilder:pluginsSection")
        }), Xs]
      })
    }

    function zs(ss) {
      let {
        plugin: Ms,
        callbacks: {
          isEnabled: qs,
          WU: Ps
        },
        disabled: Ys
      } = ss;
      const {
        t: vs
      } = (0, bs.H)(), Fs = qs();
      return (0, gs.jsxs)("div", {
        className: as()("PluginCard", {
          PluginCardEnabled: Fs,
          PluginCardDisabledForm: Ys
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ys || void 0,
        onClick: () => {
          Ys || Ps(!Fs)
        },
        children: [(0, gs.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, gs.jsx)("img", {
            src: `/textures/games/classic/customGames/${Ms}.png`,
            alt: Ms
          })
        }), (0, gs.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, gs.jsx)("div", {
            className: "PluginCardTitle",
            children: vs(Xs[Ms])
          }), (0, gs.jsx)("div", {
            className: "PluginCardDescription",
            children: vs(ds[Ms])
          })]
        }), (0, gs.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: vs(Fs ? "general:on" : "general:off")
        })]
      })
    }
    const Xs = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ds = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39092: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs,
      d: () => zs
    });
    qs(60);
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(5949),
      bs = qs(436),
      gs = qs(1467),
      vs = qs(1552);

    function Fs(ss) {
      let {
        value: Ms,
        onChange: qs,
        showAll: Ps,
        disabled: Fs = !1
      } = ss;
      const {
        t: zs
      } = (0, gs.H)();
      return (0, vs.jsxs)("div", {
        className: as()("BloxdForm GamemodeForm", {
          BasicOptions: !Ps
        }),
        children: [(0, vs.jsx)("div", {
          className: "SectionTitle",
          children: zs("classic:defaultGamemode")
        }), (0, vs.jsx)("div", {
          className: "SectionBody",
          children: Ys.C.map((ss => Ps || (0, Ys.s)(ss) ? (0, vs.jsx)("button", {
            type: "button",
            className: as()("WorldGamemode", {
              Selected: Ms === ss
            }),
            disabled: Fs,
            onClick: () => {
              qs(ss)
            },
            style: {
              "--background-image": `url(${bs.A[ss]})`
            },
            children: bs.w[ss]
          }, ss) : null))
        })]
      })
    }

    function zs(ss) {
      let {
        mapTypes: Ms,
        value: qs,
        onChange: Ps,
        showAll: Fs,
        disabled: zs = !1,
        children: Xs
      } = ss;
      const {
        t: ds
      } = (0, gs.H)();
      return (0, vs.jsxs)("div", {
        className: as()("BloxdForm MapTypeForm", {
          BasicOptions: !Fs
        }),
        children: [(0, vs.jsx)("div", {
          className: "SectionTitle",
          children: ds("customLobby:mapType")
        }), (0, vs.jsx)("div", {
          className: "SectionBody",
          children: Ms.map((ss => Fs || (0, Ys.u)(ss) ? (0, vs.jsx)("button", {
            type: "button",
            className: as()("MapType", {
              Selected: qs === ss
            }),
            disabled: zs,
            onClick: () => {
              Ps(ss)
            },
            style: {
              "--background-image": `url(${bs.p[ss]})`
            },
            children: bs.m[ss]
          }, ss) : null))
        }), Xs]
      })
    }
  },
  6634: () => {},
  39080: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);