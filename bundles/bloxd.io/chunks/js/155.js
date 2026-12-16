export const id = 155;
export const ids = [155];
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
  41681: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      showFirstWorldSetupPopup: () => gw
    });
    Uw(7935), Uw(37956);
    var Fw = Uw(7080),
      Dw = Uw(76),
      uw = Uw(3096),
      jw = Uw(1527),
      pw = Uw(1813),
      ow = Uw(37969),
      Lw = Uw(1853),
      Kw = Uw(7939),
      tw = Uw(1943),
      ew = Uw(1629),
      Qw = Uw(3002),
      hw = Uw(37961),
      Ew = Uw(7078),
      Zw = Uw(1428);

    function gw(ww) {
      const Pw = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      pw.NotificationProvider.showCustomPopup({
        body: Uw => (0, Zw.jsx)(Ww, {
          flow: Pw,
          close: Uw,
          ...ww
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Pw.requestClose("x")
        },
        dismiss: () => {
          Pw.requestClose("back")
        },
        onClose: () => {
          Pw.closed = !0, Pw.requested || (0, Ew.m)("none")
        }
      })
    }

    function Ww(ww) {
      let {
        flow: Pw,
        close: Uw,
        onCreating: pw,
        onCreated: gw,
        onFailedClosed: Ww,
        join: nw
      } = ww;
      const {
        t: sw
      } = (0, jw.F)(), [aw, Aw] = (0, Dw.useState)(Fw.t), [lw, dw] = (0, Dw.useState)(!1), [Hw, qw] = (0, Dw.useState)(!1), [Mw, mw] = (0, Dw.useState)(""), fw = (0, Dw.useRef)(performance.now()), Bw = (0, Qw.b)();
      (0, Dw.useEffect)((() => {
        (0, Ew.s)()
      }), []);
      const zw = () => (performance.now() - fw.current) / 1e3,
        Yw = ww => ({
          isEnabled: () => aw.plugins[ww],
          XM: Pw => {
            (0, Ew.o)({
              plugin: ww,
              enabled: Pw
            }), Aw({
              ...aw,
              plugins: {
                ...aw.plugins,
                [ww]: Pw
              }
            })
          }
        }),
        Sw = ww => {
          (0, Ew.k)(ww, zw()), Pw.requested = !0, qw(!0), pw(!0), mw(""), (0, Ew.p)(aw), uw.d.createPersonalWorld(aw).then((ww => {
            pw(!1);
            const Fw = gw(ww);
            !Pw.closed && Bw.current ? (Uw(), nw(ww)) : Fw || (0, Ew.m)("Qt")
          }), (ww => {
            if (console.error("Failed to create personal world:", ww), pw(!1), Pw.requested = !1, Pw.closed || !Bw.current) return (0, Ew.m)("none"), void Ww(ww);
            mw(ww.message), qw(!1)
          }))
        };
      (0, Dw.useLayoutEffect)((() => {
        Pw.requestClose = ww => {
          if (Pw.requested || Mw) return (0, Ew.k)(ww, zw()), void Uw();
          Sw(ww)
        }
      }));
      const iw = (0, Ew.g)(aw, sw);
      return (0, Zw.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Zw.jsx)(ew.c, {
          children: sw("homePage:myWorld")
        }), (0, Zw.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Zw.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: iw
          }), (0, Zw.jsx)(tw.n, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Hw,
            onClick: () => {
              Sw("play")
            },
            children: sw("general:play")
          }), Mw && (0, Zw.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Mw
          }), (0, Zw.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": lw,
            disabled: Hw,
            onClick: () => {
              lw || (0, Ew.l)(), dw(!lw)
            },
            children: [sw("general:customize"), (0, Zw.jsx)(Lw.b, {
              name: lw ? "caret-up" : "caret-down"
            })]
          })]
        }), lw && (0, Zw.jsx)(ow.d, {
          locked: Hw,
          children: (0, Zw.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Zw.jsx)(hw.d, {
              value: aw.defaultGamemode,
              onChange: ww => {
                (0, Fw.u)(ww) && ww !== aw.defaultGamemode && ((0, Ew.o)({
                  defaultGamemode: ww
                }), Aw({
                  ...aw,
                  defaultGamemode: ww
                }))
              },
              showAll: !1,
              disabled: Hw
            }), (0, Zw.jsx)(hw.f, {
              mapTypes: Fw.j,
              value: aw.mapType,
              onChange: ww => {
                (0, Fw.x)(ww) && ww !== aw.mapType && ((0, Ew.o)({
                  mapType: ww
                }), Aw({
                  ...aw,
                  mapType: ww
                }))
              },
              showAll: !1,
              disabled: Hw
            }), (0, Zw.jsx)(Kw.d, {
              callbacks: {
                dayNight: Yw("dayNight"),
                fallDamage: Yw("fallDamage"),
                survivalGuns: Yw("survivalGuns")
              },
              disabled: Hw,
              advancedMode: !1
            })]
          })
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