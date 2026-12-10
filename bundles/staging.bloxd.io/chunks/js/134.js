export const id = 134;
export const ids = [134];
export const modules = {
  37029: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(67),
      Es = Gs(6407),
      Ks = Gs(1481);

    function bs(ss) {
      let {
        locked: ws,
        children: Gs
      } = ss;
      const us = (0, cs.useRef)(null),
        bs = (0, Es.d)(us, "y");
      return (0, Ks.jsx)("div", {
        ref: us,
        className: ns()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: bs.before,
          CreateCustomLobbyBodyMoreBelow: bs.after
        }),
        "data-pad-ignore": ws || void 0,
        children: Gs
      })
    }
  },
  40294: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      showFirstWorldSetupPopup: () => Qs
    });
    Gs(7214), Gs(37007);
    var us = Gs(6450),
      ns = Gs(67),
      cs = Gs(2710),
      Es = Gs(1389),
      Ks = Gs(1618),
      bs = Gs(37029),
      os = Gs(1656),
      Zs = Gs(7218),
      Us = Gs(1733),
      Ps = Gs(2643),
      xs = Gs(37020),
      qs = Gs(6441),
      ks = Gs(1481);

    function Qs(ss) {
      const ws = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Ks.NotificationProvider.showCustomPopup({
        body: Gs => (0, ks.jsx)(Ms, {
          flow: ws,
          close: Gs,
          ...ss
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          ws.requestClose("x")
        },
        dismiss: () => {
          ws.requestClose("back")
        },
        onClose: () => {
          ws.closed = !0, ws.requested || (0, qs.p)("none")
        }
      })
    }

    function Ms(ss) {
      let {
        flow: ws,
        close: Gs,
        onCreating: Ks,
        onCreated: Qs,
        onFailedClosed: Ms,
        join: ls
      } = ss;
      const {
        t: Cs
      } = (0, Es.B)(), [ms, gs] = (0, ns.useState)(us.u), [rs, Ds] = (0, ns.useState)(!1), [ys, Fs] = (0, ns.useState)(!1), [zs, Os] = (0, ns.useState)(""), Is = (0, ns.useRef)(performance.now()), es = (0, Ps.e)();
      (0, ns.useEffect)((() => {
        (0, qs.v)()
      }), []);
      const Bs = () => (performance.now() - Is.current) / 1e3,
        Hs = ss => ({
          isEnabled: () => ms.plugins[ss],
          Rm: ws => {
            (0, qs.r)({
              plugin: ss,
              enabled: ws
            }), gs({
              ...ms,
              plugins: {
                ...ms.plugins,
                [ss]: ws
              }
            })
          }
        }),
        Ts = ss => {
          (0, qs.j)(ss, Bs()), ws.requested = !0, Fs(!0), Ks(!0), Os(""), (0, qs.t)(ms), cs.b.createPersonalWorld(ms).then((ss => {
            Ks(!1);
            const us = Qs(ss);
            !ws.closed && es.current ? (Gs(), ls(ss)) : us || (0, qs.p)("Uo")
          }), (ss => {
            if (console.error("Failed to create personal world:", ss), Ks(!1), ws.requested = !1, ws.closed || !es.current) return (0, qs.p)("none"), void Ms(ss);
            Os(ss.message), Fs(!1)
          }))
        };
      (0, ns.useLayoutEffect)((() => {
        ws.requestClose = ss => {
          if (ws.requested || zs) return (0, qs.j)(ss, Bs()), void Gs();
          Ts(ss)
        }
      }));
      const hs = (0, qs.h)(ms, Cs);
      return (0, ks.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, ks.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, ks.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Cs("homePage:myWorld")
          })
        }), (0, ks.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, ks.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: hs
          }), (0, ks.jsx)(Us.q, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: ys,
            onClick: () => {
              Ts("play")
            },
            children: Cs("general:play")
          }), zs && (0, ks.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: zs
          }), (0, ks.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": rs,
            disabled: ys,
            onClick: () => {
              rs || (0, qs.n)(), Ds(!rs)
            },
            children: [Cs("general:customize"), (0, ks.jsx)(os.e, {
              name: rs ? "caret-up" : "caret-down"
            })]
          })]
        }), rs && (0, ks.jsx)(bs.e, {
          locked: ys,
          children: (0, ks.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, ks.jsx)(xs.e, {
              value: ms.defaultGamemode,
              onChange: ss => {
                (0, us.v)(ss) && ss !== ms.defaultGamemode && ((0, qs.r)({
                  defaultGamemode: ss
                }), gs({
                  ...ms,
                  defaultGamemode: ss
                }))
              },
              showAll: !1,
              disabled: ys
            }), (0, ks.jsx)(xs.i, {
              mapTypes: us.g,
              value: ms.mapType,
              onChange: ss => {
                (0, us.x)(ss) && ss !== ms.mapType && ((0, qs.r)({
                  mapType: ss
                }), gs({
                  ...ms,
                  mapType: ss
                }))
              },
              showAll: !1,
              disabled: ys
            }), (0, ks.jsx)(Zs.d, {
              callbacks: {
                dayNight: Hs("dayNight"),
                fallDamage: Hs("fallDamage"),
                survivalGuns: Hs("survivalGuns")
              },
              disabled: ys,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7218: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(6450),
      Es = Gs(1389),
      Ks = Gs(1481);
    const bs = [...cs.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function os(ss) {
      const {
        disabled: ws,
        hideWrapper: Gs
      } = ss, {
        t: us
      } = (0, Es.B)(), os = ss.advancedMode ? bs.map((ws => [ws, ss.callbacks[ws]])) : cs.h.map((ws => [ws, ss.callbacks[ws]])), Us = (0, Ks.jsx)("div", {
        className: ns()("PluginsGrid", {
          SectionBody: !Gs
        }),
        children: os.map((ss => {
          let [Gs, us] = ss;
          return (0, Ks.jsx)(Zs, {
            plugin: Gs,
            callbacks: us,
            disabled: ws
          }, Gs)
        }))
      });
      return Gs ? Us : (0, Ks.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ks.jsx)("div", {
          className: "SectionTitle",
          children: us("worldBuilder:pluginsSection")
        }), Us]
      })
    }

    function Zs(ss) {
      let {
        plugin: ws,
        callbacks: {
          isEnabled: Gs,
          Rm: us
        },
        disabled: cs
      } = ss;
      const {
        t: bs
      } = (0, Es.B)(), os = Gs();
      return (0, Ks.jsxs)("div", {
        className: ns()("PluginCard", {
          PluginCardEnabled: os,
          PluginCardDisabledForm: cs
        }),
        "data-pad-focusable": !0,
        "aria-disabled": cs || void 0,
        onClick: () => {
          cs || us(!os)
        },
        children: [(0, Ks.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ks.jsx)("img", {
            src: `/textures/games/classic/customGames/${ws}.png`,
            alt: ws
          })
        }), (0, Ks.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ks.jsx)("div", {
            className: "PluginCardTitle",
            children: bs(Us[ws])
          }), (0, Ks.jsx)("div", {
            className: "PluginCardDescription",
            children: bs(Ps[ws])
          })]
        }), (0, Ks.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: bs(os ? "general:on" : "general:off")
        })]
      })
    }
    const Us = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ps = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37020: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      i: () => Zs
    });
    Gs(67);
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(6450),
      Es = Gs(405),
      Ks = Gs(1389),
      bs = Gs(1481);

    function os(ss) {
      let {
        value: ws,
        onChange: Gs,
        showAll: us,
        disabled: os = !1
      } = ss;
      const {
        t: Zs
      } = (0, Ks.B)();
      return (0, bs.jsxs)("div", {
        className: ns()("BloxdForm GamemodeForm", {
          BasicOptions: !us
        }),
        children: [(0, bs.jsx)("div", {
          className: "SectionTitle",
          children: Zs("classic:defaultGamemode")
        }), (0, bs.jsx)("div", {
          className: "SectionBody",
          children: cs.B.map((ss => us || (0, cs.v)(ss) ? (0, bs.jsx)("button", {
            type: "button",
            className: ns()("WorldGamemode", {
              Selected: ws === ss
            }),
            disabled: os,
            onClick: () => {
              Gs(ss)
            },
            style: {
              "--background-image": `url(${Es.B[ss]})`
            },
            children: Es.x[ss]
          }, ss) : null))
        })]
      })
    }

    function Zs(ss) {
      let {
        mapTypes: ws,
        value: Gs,
        onChange: us,
        showAll: os,
        disabled: Zs = !1,
        children: Us
      } = ss;
      const {
        t: Ps
      } = (0, Ks.B)();
      return (0, bs.jsxs)("div", {
        className: ns()("BloxdForm MapTypeForm", {
          BasicOptions: !os
        }),
        children: [(0, bs.jsx)("div", {
          className: "SectionTitle",
          children: Ps("customLobby:mapType")
        }), (0, bs.jsx)("div", {
          className: "SectionBody",
          children: ws.map((ss => os || (0, cs.x)(ss) ? (0, bs.jsx)("button", {
            type: "button",
            className: ns()("MapType", {
              Selected: Gs === ss
            }),
            disabled: Zs,
            onClick: () => {
              us(ss)
            },
            style: {
              "--background-image": `url(${Es.r[ss]})`
            },
            children: Es.n[ss]
          }, ss) : null))
        }), Us]
      })
    }
  },
  7214: () => {},
  37007: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);