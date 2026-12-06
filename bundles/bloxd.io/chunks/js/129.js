export const id = 129;
export const ids = [129];
export const modules = {
  39266: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(49),
      Ps = ts(6018),
      Os = ts(1516);

    function zs(ss) {
      let {
        locked: Cs,
        children: ts
      } = ss;
      const ks = (0, Es.useRef)(null),
        zs = (0, Ps.e)(ks, "y");
      return (0, Os.jsx)("div", {
        ref: ks,
        className: os()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: zs.before,
          CreateCustomLobbyBodyMoreBelow: zs.after
        }),
        "data-pad-ignore": Cs || void 0,
        children: ts
      })
    }
  },
  39513: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      showFirstWorldSetupPopup: () => Ts
    });
    ts(6796), ts(39245);
    var ks = ts(6071),
      os = ts(49),
      Es = ts(6027),
      Ps = ts(1428),
      Os = ts(1636),
      zs = ts(39266),
      hs = ts(1679),
      ps = ts(6803),
      xs = ts(1766),
      Ds = ts(2693),
      qs = ts(39257),
      fs = ts(6067),
      Hs = ts(1516);

    function Ts(ss) {
      const Cs = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Os.NotificationProvider.showCustomPopup({
        body: ts => (0, Hs.jsx)(Ms, {
          flow: Cs,
          close: ts,
          ...ss
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Cs.requestClose("x")
        },
        dismiss: () => {
          Cs.requestClose("back")
        },
        onClose: () => {
          Cs.closed = !0, Cs.requested || (0, fs.k)("none")
        }
      })
    }

    function Ms(ss) {
      let {
        flow: Cs,
        close: ts,
        onCreating: Os,
        onCreated: Ts,
        onFailedClosed: Ms,
        join: ws
      } = ss;
      const {
        t: Xs
      } = (0, Ps.F)(), [As, Ss] = (0, os.useState)(ks.C), [us, ns] = (0, os.useState)(!1), [vs, ls] = (0, os.useState)(!1), [Vs, Gs] = (0, os.useState)(""), as = (0, os.useRef)(performance.now()), Fs = (0, Ds.e)();
      (0, os.useEffect)((() => {
        (0, fs.u)()
      }), []);
      const Bs = () => (performance.now() - as.current) / 1e3,
        bs = ss => ({
          isEnabled: () => As.plugins[ss],
          wG: Cs => {
            (0, fs.n)({
              plugin: ss,
              enabled: Cs
            }), Ss({
              ...As,
              plugins: {
                ...As.plugins,
                [ss]: Cs
              }
            })
          }
        }),
        cs = ss => {
          (0, fs.h)(ss, Bs()), Cs.requested = !0, ls(!0), Os(!0), Gs(""), (0, fs.q)(As), Es.d.createPersonalWorld(As).then((ss => {
            Os(!1);
            const ks = Ts(ss);
            !Cs.closed && Fs.current ? (ts(), ws(ss)) : ks || (0, fs.k)("Gx")
          }), (ss => {
            if (console.error("Failed to create personal world:", ss), Os(!1), Cs.requested = !1, Cs.closed || !Fs.current) return (0, fs.k)("none"), void Ms(ss);
            Gs(ss.message), ls(!1)
          }))
        };
      (0, os.useLayoutEffect)((() => {
        Cs.requestClose = ss => {
          if (Cs.requested || Vs) return (0, fs.h)(ss, Bs()), void ts();
          cs(ss)
        }
      }));
      const Ks = (0, fs.d)(As, Xs);
      return (0, Hs.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Hs.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Xs("homePage:myWorld")
          })
        }), (0, Hs.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Hs.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: Ks
          }), (0, Hs.jsx)(xs.h, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: vs,
            onClick: () => {
              cs("play")
            },
            children: Xs("general:play")
          }), Vs && (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Vs
          }), (0, Hs.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": us,
            disabled: vs,
            onClick: () => {
              us || (0, fs.j)(), ns(!us)
            },
            children: [Xs("general:customize"), (0, Hs.jsx)(hs.c, {
              name: us ? "caret-up" : "caret-down"
            })]
          })]
        }), us && (0, Hs.jsx)(zs.c, {
          locked: vs,
          children: (0, Hs.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Hs.jsx)(qs.c, {
              value: As.defaultGamemode,
              onChange: ss => {
                (0, ks.E)(ss) && ss !== As.defaultGamemode && ((0, fs.n)({
                  defaultGamemode: ss
                }), Ss({
                  ...As,
                  defaultGamemode: ss
                }))
              },
              showAll: !1,
              disabled: vs
            }), (0, Hs.jsx)(qs.g, {
              mapTypes: ks.k,
              value: As.mapType,
              onChange: ss => {
                (0, ks.G)(ss) && ss !== As.mapType && ((0, fs.n)({
                  mapType: ss
                }), Ss({
                  ...As,
                  mapType: ss
                }))
              },
              showAll: !1,
              disabled: vs
            }), (0, Hs.jsx)(ps.d, {
              callbacks: {
                dayNight: bs("dayNight"),
                fallDamage: bs("fallDamage"),
                survivalGuns: bs("survivalGuns")
              },
              disabled: vs,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  6803: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(6071),
      Ps = ts(1428),
      Os = ts(1516);
    const zs = [...Es.o, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function hs(ss) {
      const {
        disabled: Cs,
        hideWrapper: ts
      } = ss, {
        t: ks
      } = (0, Ps.F)(), hs = ss.advancedMode ? zs.map((Cs => [Cs, ss.callbacks[Cs]])) : Es.o.map((Cs => [Cs, ss.callbacks[Cs]])), xs = (0, Os.jsx)("div", {
        className: os()("PluginsGrid", {
          SectionBody: !ts
        }),
        children: hs.map((ss => {
          let [ts, ks] = ss;
          return (0, Os.jsx)(ps, {
            plugin: ts,
            callbacks: ks,
            disabled: Cs
          }, ts)
        }))
      });
      return ts ? xs : (0, Os.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Os.jsx)("div", {
          className: "SectionTitle",
          children: ks("worldBuilder:pluginsSection")
        }), xs]
      })
    }

    function ps(ss) {
      let {
        plugin: Cs,
        callbacks: {
          isEnabled: ts,
          wG: ks
        },
        disabled: Es
      } = ss;
      const {
        t: zs
      } = (0, Ps.F)(), hs = ts();
      return (0, Os.jsxs)("div", {
        className: os()("PluginCard", {
          PluginCardEnabled: hs,
          PluginCardDisabledForm: Es
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Es || void 0,
        onClick: () => {
          Es || ks(!hs)
        },
        children: [(0, Os.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Os.jsx)("img", {
            src: `/textures/games/classic/customGames/${Cs}.png`,
            alt: Cs
          })
        }), (0, Os.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Os.jsx)("div", {
            className: "PluginCardTitle",
            children: zs(xs[Cs])
          }), (0, Os.jsx)("div", {
            className: "PluginCardDescription",
            children: zs(Ds[Cs])
          })]
        }), (0, Os.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: zs(hs ? "general:on" : "general:off")
        })]
      })
    }
    const xs = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ds = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39257: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs,
      g: () => ps
    });
    ts(49);
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(6071),
      Ps = ts(392),
      Os = ts(1428),
      zs = ts(1516);

    function hs(ss) {
      let {
        value: Cs,
        onChange: ts,
        showAll: ks,
        disabled: hs = !1
      } = ss;
      const {
        t: ps
      } = (0, Os.F)();
      return (0, zs.jsxs)("div", {
        className: os()("BloxdForm GamemodeForm", {
          BasicOptions: !ks
        }),
        children: [(0, zs.jsx)("div", {
          className: "SectionTitle",
          children: ps("classic:defaultGamemode")
        }), (0, zs.jsx)("div", {
          className: "SectionBody",
          children: Es.K.map((ss => ks || (0, Es.E)(ss) ? (0, zs.jsx)("button", {
            type: "button",
            className: os()("WorldGamemode", {
              Selected: Cs === ss
            }),
            disabled: hs,
            onClick: () => {
              ts(ss)
            },
            style: {
              "--background-image": `url(${Ps.r[ss]})`
            },
            children: Ps.p[ss]
          }, ss) : null))
        })]
      })
    }

    function ps(ss) {
      let {
        mapTypes: Cs,
        value: ts,
        onChange: ks,
        showAll: hs,
        disabled: ps = !1,
        children: xs
      } = ss;
      const {
        t: Ds
      } = (0, Os.F)();
      return (0, zs.jsxs)("div", {
        className: os()("BloxdForm MapTypeForm", {
          BasicOptions: !hs
        }),
        children: [(0, zs.jsx)("div", {
          className: "SectionTitle",
          children: Ds("customLobby:mapType")
        }), (0, zs.jsx)("div", {
          className: "SectionBody",
          children: Cs.map((ss => hs || (0, Es.G)(ss) ? (0, zs.jsx)("button", {
            type: "button",
            className: os()("MapType", {
              Selected: ts === ss
            }),
            disabled: ps,
            onClick: () => {
              ks(ss)
            },
            style: {
              "--background-image": `url(${Ps.k[ss]})`
            },
            children: Ps.h[ss]
          }, ss) : null))
        }), xs]
      })
    }
  },
  6796: () => {},
  39245: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);