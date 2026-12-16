export const id = 154;
export const ids = [154];
export const modules = {
  37969: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(7036),
      pw = Uw(1428);

    function ow(ww) {
      let {
        locked: Pw,
        children: Uw
      } = ww;
      const Fw = (0, uw.useRef)(null),
        ow = (0, jw.g)(Fw, "y");
      return (0, pw.jsx)("div", {
        ref: Fw,
        className: Dw()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: ow.before,
          CreateCustomLobbyBodyMoreBelow: ow.after
        }),
        "data-pad-ignore": Pw || void 0,
        children: Uw
      })
    }
  },
  41679: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      showFirstWorldSetupV2Popup: () => Zw
    });
    Uw(7935), Uw(37956);
    var Fw = Uw(7080),
      Dw = Uw(76),
      uw = Uw(3096),
      jw = Uw(1527),
      pw = Uw(1813),
      ow = Uw(37969),
      Lw = Uw(7939),
      Kw = Uw(1943),
      tw = Uw(1629),
      ew = Uw(3002),
      Qw = Uw(37961),
      hw = Uw(7078),
      Ew = Uw(1428);

    function Zw(ww) {
      const Pw = {
        requested: !1,
        closed: !1
      };
      pw.NotificationProvider.showCustomPopup({
        body: Uw => (0, Ew.jsx)(gw, {
          flow: Pw,
          close: Uw,
          ...ww
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Pw.closed = !0, Pw.requested || (0, hw.m)("none")
        }
      })
    }

    function gw(ww) {
      let {
        flow: Pw,
        close: Uw,
        onCreating: pw,
        onCreated: Zw,
        onFailedClosed: gw,
        join: Ww
      } = ww;
      const {
        t: nw
      } = (0, jw.F)(), [sw, aw] = (0, Dw.useState)(Fw.t), [Aw, lw] = (0, Dw.useState)(!1), [dw, Hw] = (0, Dw.useState)(""), qw = (0, ew.b)();
      (0, Dw.useEffect)((() => {
        (0, hw.s)()
      }), []);
      const Mw = ww => ({
        isEnabled: () => sw.plugins[ww],
        XM: Pw => {
          (0, hw.o)({
            plugin: ww,
            enabled: Pw
          }), aw({
            ...sw,
            plugins: {
              ...sw.plugins,
              [ww]: Pw
            }
          })
        }
      });
      return (0, Ew.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Ew.jsx)(tw.c, {
          children: nw("homePage:myWorld")
        }), (0, Ew.jsx)(ow.d, {
          locked: Aw,
          children: (0, Ew.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Ew.jsx)(Qw.d, {
              value: sw.defaultGamemode,
              onChange: ww => {
                (0, Fw.u)(ww) && ww !== sw.defaultGamemode && ((0, hw.o)({
                  defaultGamemode: ww
                }), aw({
                  ...sw,
                  defaultGamemode: ww
                }))
              },
              showAll: !1,
              disabled: Aw
            }), (0, Ew.jsx)(Qw.f, {
              mapTypes: Fw.j,
              value: sw.mapType,
              onChange: ww => {
                (0, Fw.x)(ww) && ww !== sw.mapType && ((0, hw.o)({
                  mapType: ww
                }), aw({
                  ...sw,
                  mapType: ww
                }))
              },
              showAll: !1,
              disabled: Aw
            }), (0, Ew.jsx)(Lw.d, {
              callbacks: {
                dayNight: Mw("dayNight"),
                fallDamage: Mw("fallDamage"),
                survivalGuns: Mw("survivalGuns")
              },
              disabled: Aw,
              advancedMode: !1
            })]
          })
        }), (0, Ew.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Ew.jsx)(Kw.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Aw,
            onClick: () => {
              Pw.requested = !0, lw(!0), pw(!0), Hw(""), (0, hw.p)(sw), uw.d.createPersonalWorld(sw).then((ww => {
                pw(!1);
                const Fw = Zw(ww);
                !Pw.closed && qw.current ? (Uw(), Ww(ww)) : Fw || (0, hw.m)("Qt")
              }), (ww => {
                if (console.error("Failed to create personal world:", ww), pw(!1), Pw.requested = !1, Pw.closed || !qw.current) return (0, hw.m)("none"), void gw(ww);
                Hw(ww.message), lw(!1)
              }))
            },
            children: nw("general:play")
          }), dw && (0, Ew.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: dw
          })]
        })]
      })
    }
  },
  7939: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(7080),
      jw = Uw(1527),
      pw = Uw(1597),
      ow = Uw(1428);
    const Lw = [...uw.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Kw(ww) {
      const {
        disabled: Pw,
        hideWrapper: Uw
      } = ww, {
        t: Fw
      } = (0, jw.F)(), Dw = (ww.advancedMode ? Lw.map((Pw => [Pw, ww.callbacks[Pw]])) : uw.n.map((Pw => [Pw, ww.callbacks[Pw]]))).map((ww => {
        let [Uw, Fw] = ww;
        return (0, ow.jsx)(tw, {
          plugin: Uw,
          callbacks: Fw,
          disabled: Pw
        }, Uw)
      }));
      return Uw ? (0, ow.jsx)("div", {
        className: "PluginsGrid",
        children: Dw
      }) : (0, ow.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ow.jsx)("div", {
          className: "SectionTitle",
          children: Fw("worldBuilder:pluginsSection")
        }), (0, ow.jsx)(pw.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Dw
        })]
      })
    }

    function tw(ww) {
      let {
        plugin: Pw,
        callbacks: {
          isEnabled: Uw,
          XM: Fw
        },
        disabled: uw
      } = ww;
      const {
        t: Lw
      } = (0, jw.F)(), Kw = Uw();
      return (0, ow.jsxs)(pw.d, {
        level: 2,
        className: Dw()("PluginCard", {
          PluginCardEnabled: Kw,
          PluginCardDisabledForm: uw
        }),
        "data-pad-focusable": !0,
        "aria-disabled": uw || void 0,
        onClick: () => {
          uw || Fw(!Kw)
        },
        children: [(0, ow.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ow.jsx)("img", {
            src: `/textures/games/classic/customGames/${Pw}.png`,
            alt: Pw
          })
        }), (0, ow.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ow.jsx)("div", {
            className: "PluginCardTitle",
            children: Lw(ew[Pw])
          }), (0, ow.jsx)("div", {
            className: "PluginCardDescription",
            children: Lw(Qw[Pw])
          })]
        }), (0, ow.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Lw(Kw ? "general:on" : "general:off")
        })]
      })
    }
    const ew = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Qw = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37961: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      f: () => tw
    });
    var Fw = Uw(1597),
      Dw = (Uw(76), Uw(1390)),
      uw = Uw.n(Dw),
      jw = Uw(7080),
      pw = Uw(459),
      ow = Uw(1527),
      Lw = Uw(1428);

    function Kw(ww) {
      let {
        value: Pw,
        onChange: Uw,
        showAll: Dw,
        disabled: Kw = !1
      } = ww;
      const {
        t: tw
      } = (0, ow.F)();
      return (0, Lw.jsxs)("div", {
        className: uw()("BloxdForm GamemodeForm", {
          BasicOptions: !Dw
        }),
        children: [(0, Lw.jsx)("div", {
          className: "SectionTitle",
          children: tw("classic:defaultGamemode")
        }), (0, Lw.jsx)(Fw.d, {
          level: 2,
          className: "SectionBody",
          children: jw.C.map((ww => Dw || (0, jw.u)(ww) ? (0, Lw.jsx)("button", {
            type: "button",
            className: uw()("WorldGamemode", {
              Selected: Pw === ww
            }),
            disabled: Kw,
            onClick: () => {
              Uw(ww)
            },
            style: {
              "--background-image": `url(${pw.x[ww]})`
            },
            children: pw.v[ww]
          }, ww) : null))
        })]
      })
    }

    function tw(ww) {
      let {
        mapTypes: Pw,
        value: Uw,
        onChange: Dw,
        showAll: Kw,
        disabled: tw = !1,
        children: ew
      } = ww;
      const {
        t: Qw
      } = (0, ow.F)();
      return (0, Lw.jsxs)("div", {
        className: uw()("BloxdForm MapTypeForm", {
          BasicOptions: !Kw
        }),
        children: [(0, Lw.jsx)("div", {
          className: "SectionTitle",
          children: Qw("customLobby:mapType")
        }), (0, Lw.jsx)(Fw.d, {
          level: 2,
          className: "SectionBody",
          children: Pw.map((ww => Kw || (0, jw.x)(ww) ? (0, Lw.jsx)("button", {
            type: "button",
            className: uw()("MapType", {
              Selected: Uw === ww
            }),
            disabled: tw,
            onClick: () => {
              Dw(ww)
            },
            style: {
              "--background-image": `url(${pw.l[ww]})`
            },
            children: pw.i[ww]
          }, ww) : null))
        }), ew]
      })
    }
  },
  7935: () => {},
  37956: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);