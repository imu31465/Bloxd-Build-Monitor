export const id = 122;
export const ids = [122];
export const modules = {
  38375: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(53),
      Ks = fs(5622),
      ls = fs(1357);

    function Fs(ss) {
      let {
        locked: Qs,
        children: fs
      } = ss;
      const Ts = (0, Ds.useRef)(null),
        Fs = (0, Ks.b)(Ts, "y");
      return (0, ls.jsx)("div", {
        ref: Ts,
        className: ws()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Fs.before,
          CreateCustomLobbyBodyMoreBelow: Fs.after
        }),
        "data-pad-ignore": Qs || void 0,
        children: fs
      })
    }
  },
  38529: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      showFirstWorldSetupPopup: () => As
    });
    fs(6069), fs(38355);
    var Ts = fs(5674),
      ws = fs(53),
      Ds = fs(5632),
      Ks = fs(1260),
      ls = fs(1521),
      Fs = fs(38375),
      vs = fs(6074),
      Us = fs(1602),
      Hs = fs(5023),
      as = fs(38368),
      Bs = fs(5665),
      Os = fs(1357);

    function As(ss) {
      const Qs = {
        requested: !1,
        closed: !1
      };
      ls.NotificationProvider.showCustomPopup({
        body: fs => (0, Os.jsx)(Ms, {
          flow: Qs,
          close: fs,
          ...ss
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Qs.closed = !0, Qs.requested || (0, Bs.f)()
        }
      })
    }

    function Ms(ss) {
      let {
        flow: Qs,
        close: fs,
        onCreating: ls,
        onCreated: As,
        onFailedClosed: Ms,
        join: ys
      } = ss;
      const {
        t: es
      } = (0, Ks.D)(), [ns, Ns] = (0, ws.useState)(Ts.s), [cs, Gs] = (0, ws.useState)(!1), [Cs, ks] = (0, ws.useState)(""), hs = (0, Hs.b)();
      (0, ws.useEffect)((() => {
        (0, Bs.l)()
      }), []);
      const Zs = ss => ({
        isEnabled: () => ns.plugins[ss],
        JG: Qs => {
          (0, Bs.i)({
            plugin: ss,
            enabled: Qs
          }), Ns({
            ...ns,
            plugins: {
              ...ns.plugins,
              [ss]: Qs
            }
          })
        }
      });
      return (0, Os.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Os.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Os.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: es("homePage:myWorld")
          })
        }), (0, Os.jsx)(Fs.c, {
          locked: cs,
          children: (0, Os.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Os.jsx)(as.c, {
              value: ns.defaultGamemode,
              onChange: ss => {
                (0, Ts.v)(ss) && ss !== ns.defaultGamemode && ((0, Bs.i)({
                  defaultGamemode: ss
                }), Ns({
                  ...ns,
                  defaultGamemode: ss
                }))
              },
              showAll: !1,
              disabled: cs
            }), (0, Os.jsx)(as.d, {
              mapTypes: Ts.f,
              value: ns.mapType,
              onChange: ss => {
                (0, Ts.x)(ss) && ss !== ns.mapType && ((0, Bs.i)({
                  mapType: ss
                }), Ns({
                  ...ns,
                  mapType: ss
                }))
              },
              showAll: !1,
              disabled: cs
            }), (0, Os.jsx)(vs.b, {
              callbacks: {
                dayNight: Zs("dayNight"),
                fallDamage: Zs("fallDamage"),
                survivalGuns: Zs("survivalGuns")
              },
              disabled: cs,
              advancedMode: !1
            })]
          })
        }), (0, Os.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Os.jsx)(Us.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: cs,
            onClick: () => {
              Qs.requested = !0, Gs(!0), ls(!0), ks(""), (0, Bs.k)(ns), Ds.e.createPersonalWorld(ns).then((ss => {
                ls(!1);
                const Ts = As(ss);
                !Qs.closed && hs.current ? (fs(), ys(ss)) : Ts || (0, Bs.f)()
              }), (ss => {
                if (console.error("Failed to create personal world:", ss), ls(!1), Qs.requested = !1, Qs.closed || !hs.current) return (0, Bs.f)(), void Ms(ss);
                ks(ss.message), Gs(!1)
              }))
            },
            children: es("general:play")
          }), Cs && (0, Os.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Cs
          })]
        })]
      })
    }
  },
  6074: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(5674),
      Ks = fs(1260),
      ls = fs(1357);
    const Fs = [...Ds.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vs(ss) {
      const {
        disabled: Qs,
        hideWrapper: fs
      } = ss, {
        t: Ts
      } = (0, Ks.D)(), vs = ss.advancedMode ? Fs.map((Qs => [Qs, ss.callbacks[Qs]])) : Ds.i.map((Qs => [Qs, ss.callbacks[Qs]])), Hs = (0, ls.jsx)("div", {
        className: ws()("PluginsGrid", {
          SectionBody: !fs
        }),
        children: vs.map((ss => {
          let [fs, Ts] = ss;
          return (0, ls.jsx)(Us, {
            plugin: fs,
            callbacks: Ts,
            disabled: Qs
          }, fs)
        }))
      });
      return fs ? Hs : (0, ls.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ls.jsx)("div", {
          className: "SectionTitle",
          children: Ts("worldBuilder:pluginsSection")
        }), Hs]
      })
    }

    function Us(ss) {
      let {
        plugin: Qs,
        callbacks: {
          isEnabled: fs,
          JG: Ts
        },
        disabled: Ds
      } = ss;
      const {
        t: Fs
      } = (0, Ks.D)(), vs = fs();
      return (0, ls.jsxs)("div", {
        className: ws()("PluginCard", {
          PluginCardEnabled: vs,
          PluginCardDisabledForm: Ds
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ds || void 0,
        onClick: () => {
          Ds || Ts(!vs)
        },
        children: [(0, ls.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ls.jsx)("img", {
            src: `/textures/games/classic/customGames/${Qs}.png`,
            alt: Qs
          })
        }), (0, ls.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ls.jsx)("div", {
            className: "PluginCardTitle",
            children: Fs(Hs[Qs])
          }), (0, ls.jsx)("div", {
            className: "PluginCardDescription",
            children: Fs(as[Qs])
          })]
        }), (0, ls.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Fs(vs ? "general:on" : "general:off")
        })]
      })
    }
    const Hs = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      as = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38368: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      d: () => Us
    });
    fs(53);
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(5674),
      Ks = fs(340),
      ls = fs(1260),
      Fs = fs(1357);

    function vs(ss) {
      let {
        value: Qs,
        onChange: fs,
        showAll: Ts,
        disabled: vs = !1
      } = ss;
      const {
        t: Us
      } = (0, ls.D)();
      return (0, Fs.jsxs)("div", {
        className: ws()("BloxdForm GamemodeForm", {
          BasicOptions: !Ts
        }),
        children: [(0, Fs.jsx)("div", {
          className: "SectionTitle",
          children: Us("classic:defaultGamemode")
        }), (0, Fs.jsx)("div", {
          className: "SectionBody",
          children: Ds.C.map((ss => Ts || (0, Ds.v)(ss) ? (0, Fs.jsx)("button", {
            type: "button",
            className: ws()("WorldGamemode", {
              Selected: Qs === ss
            }),
            disabled: vs,
            onClick: () => {
              fs(ss)
            },
            style: {
              "--background-image": `url(${Ks.x[ss]})`
            },
            children: Ks.u[ss]
          }, ss) : null))
        })]
      })
    }

    function Us(ss) {
      let {
        mapTypes: Qs,
        value: fs,
        onChange: Ts,
        showAll: vs,
        disabled: Us = !1,
        children: Hs
      } = ss;
      const {
        t: as
      } = (0, ls.D)();
      return (0, Fs.jsxs)("div", {
        className: ws()("BloxdForm MapTypeForm", {
          BasicOptions: !vs
        }),
        children: [(0, Fs.jsx)("div", {
          className: "SectionTitle",
          children: as("customLobby:mapType")
        }), (0, Fs.jsx)("div", {
          className: "SectionBody",
          children: Qs.map((ss => vs || (0, Ds.x)(ss) ? (0, Fs.jsx)("button", {
            type: "button",
            className: ws()("MapType", {
              Selected: fs === ss
            }),
            disabled: Us,
            onClick: () => {
              Ts(ss)
            },
            style: {
              "--background-image": `url(${Ks.n[ss]})`
            },
            children: Ks.l[ss]
          }, ss) : null))
        }), Hs]
      })
    }
  },
  6069: () => {},
  38355: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);