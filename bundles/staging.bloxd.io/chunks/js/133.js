export const id = 133;
export const ids = [133];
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
  40290: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      showFirstWorldSetupV2Popup: () => ks
    });
    Gs(7214), Gs(37007);
    var us = Gs(6450),
      ns = Gs(67),
      cs = Gs(2710),
      Es = Gs(1389),
      Ks = Gs(1618),
      bs = Gs(37029),
      os = Gs(7218),
      Zs = Gs(1733),
      Us = Gs(2643),
      Ps = Gs(37020),
      xs = Gs(6441),
      qs = Gs(1481);

    function ks(ss) {
      const ws = {
        requested: !1,
        closed: !1
      };
      Ks.NotificationProvider.showCustomPopup({
        body: Gs => (0, qs.jsx)(Qs, {
          flow: ws,
          close: Gs,
          ...ss
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          ws.closed = !0, ws.requested || (0, xs.p)("none")
        }
      })
    }

    function Qs(ss) {
      let {
        flow: ws,
        close: Gs,
        onCreating: Ks,
        onCreated: ks,
        onFailedClosed: Qs,
        join: Ms
      } = ss;
      const {
        t: ls
      } = (0, Es.B)(), [Cs, ms] = (0, ns.useState)(us.u), [gs, rs] = (0, ns.useState)(!1), [Ds, ys] = (0, ns.useState)(""), Fs = (0, Us.e)();
      (0, ns.useEffect)((() => {
        (0, xs.v)()
      }), []);
      const zs = ss => ({
        isEnabled: () => Cs.plugins[ss],
        Rm: ws => {
          (0, xs.r)({
            plugin: ss,
            enabled: ws
          }), ms({
            ...Cs,
            plugins: {
              ...Cs.plugins,
              [ss]: ws
            }
          })
        }
      });
      return (0, qs.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, qs.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, qs.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: ls("homePage:myWorld")
          })
        }), (0, qs.jsx)(bs.e, {
          locked: gs,
          children: (0, qs.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, qs.jsx)(Ps.e, {
              value: Cs.defaultGamemode,
              onChange: ss => {
                (0, us.v)(ss) && ss !== Cs.defaultGamemode && ((0, xs.r)({
                  defaultGamemode: ss
                }), ms({
                  ...Cs,
                  defaultGamemode: ss
                }))
              },
              showAll: !1,
              disabled: gs
            }), (0, qs.jsx)(Ps.i, {
              mapTypes: us.g,
              value: Cs.mapType,
              onChange: ss => {
                (0, us.x)(ss) && ss !== Cs.mapType && ((0, xs.r)({
                  mapType: ss
                }), ms({
                  ...Cs,
                  mapType: ss
                }))
              },
              showAll: !1,
              disabled: gs
            }), (0, qs.jsx)(os.d, {
              callbacks: {
                dayNight: zs("dayNight"),
                fallDamage: zs("fallDamage"),
                survivalGuns: zs("survivalGuns")
              },
              disabled: gs,
              advancedMode: !1
            })]
          })
        }), (0, qs.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, qs.jsx)(Zs.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: gs,
            onClick: () => {
              ws.requested = !0, rs(!0), Ks(!0), ys(""), (0, xs.t)(Cs), cs.b.createPersonalWorld(Cs).then((ss => {
                Ks(!1);
                const us = ks(ss);
                !ws.closed && Fs.current ? (Gs(), Ms(ss)) : us || (0, xs.p)("Uo")
              }), (ss => {
                if (console.error("Failed to create personal world:", ss), Ks(!1), ws.requested = !1, ws.closed || !Fs.current) return (0, xs.p)("none"), void Qs(ss);
                ys(ss.message), rs(!1)
              }))
            },
            children: ls("general:play")
          }), Ds && (0, qs.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Ds
          })]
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