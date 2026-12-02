export const id = 125;
export const ids = [125];
export const modules = {
  39159: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(5895),
      SV = PV(1452);

    function gV(VV) {
      let {
        locked: XV,
        children: PV
      } = VV;
      const tV = (0, fV.useRef)(null),
        gV = (0, IV.d)(tV, "y");
      return (0, SV.jsx)("div", {
        ref: tV,
        className: pV()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: gV.before,
          CreateCustomLobbyBodyMoreBelow: gV.after
        }),
        "data-pad-ignore": XV || void 0,
        children: PV
      })
    }
  },
  39323: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      showFirstWorldSetupPopup: () => TV
    });
    PV(6368), PV(39139);
    var tV = PV(5944),
      pV = PV(70),
      fV = PV(5901),
      IV = PV(1338),
      SV = PV(1634),
      gV = PV(39159),
      jV = PV(6374),
      ZV = PV(1736),
      cV = PV(2609),
      bV = PV(39154),
      kV = PV(5936),
      LV = PV(1452);

    function TV(VV) {
      const XV = {
        requested: !1,
        closed: !1
      };
      SV.NotificationProvider.showCustomPopup({
        body: PV => (0, LV.jsx)(wV, {
          flow: XV,
          close: PV,
          ...VV
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          XV.closed = !0, XV.requested || (0, kV.f)()
        }
      })
    }

    function wV(VV) {
      let {
        flow: XV,
        close: PV,
        onCreating: SV,
        onCreated: TV,
        onFailedClosed: wV,
        join: nV
      } = VV;
      const {
        t: eV
      } = (0, IV.F)(), [sV, YV] = (0, pV.useState)(tV.v), [UV, CV] = (0, pV.useState)(!1), [lV, EV] = (0, pV.useState)(""), OV = (0, cV.b)();
      (0, pV.useEffect)((() => {
        (0, kV.n)()
      }), []);
      const FV = VV => ({
        isEnabled: () => sV.plugins[VV],
        bC: XV => {
          (0, kV.h)({
            plugin: VV,
            enabled: XV
          }), YV({
            ...sV,
            plugins: {
              ...sV.plugins,
              [VV]: XV
            }
          })
        }
      });
      return (0, LV.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, LV.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, LV.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: eV("homePage:myWorld")
          })
        }), (0, LV.jsx)(gV.e, {
          locked: UV,
          children: (0, LV.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, LV.jsx)(bV.c, {
              value: sV.defaultGamemode,
              onChange: VV => {
                (0, tV.y)(VV) && VV !== sV.defaultGamemode && ((0, kV.h)({
                  defaultGamemode: VV
                }), YV({
                  ...sV,
                  defaultGamemode: VV
                }))
              },
              showAll: !1,
              disabled: UV
            }), (0, LV.jsx)(bV.f, {
              mapTypes: tV.i,
              value: sV.mapType,
              onChange: VV => {
                (0, tV.B)(VV) && VV !== sV.mapType && ((0, kV.h)({
                  mapType: VV
                }), YV({
                  ...sV,
                  mapType: VV
                }))
              },
              showAll: !1,
              disabled: UV
            }), (0, LV.jsx)(jV.c, {
              callbacks: {
                dayNight: FV("dayNight"),
                fallDamage: FV("fallDamage"),
                survivalGuns: FV("survivalGuns")
              },
              disabled: UV,
              advancedMode: !1
            })]
          })
        }), (0, LV.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, LV.jsx)(ZV.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: UV,
            onClick: () => {
              XV.requested = !0, CV(!0), SV(!0), EV(""), (0, kV.k)(sV), fV.d.createPersonalWorld(sV).then((VV => {
                SV(!1);
                const tV = TV(VV);
                !XV.closed && OV.current ? (PV(), nV(VV)) : tV || (0, kV.f)()
              }), (VV => {
                if (console.error("Failed to create personal world:", VV), SV(!1), XV.requested = !1, XV.closed || !OV.current) return (0, kV.f)(), void wV(VV);
                EV(VV.message), CV(!1)
              }))
            },
            children: eV("general:play")
          }), lV && (0, LV.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: lV
          })]
        })]
      })
    }
  },
  6374: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(5944),
      IV = PV(1338),
      SV = PV(1452);
    const gV = [...fV.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function jV(VV) {
      const {
        disabled: XV,
        hideWrapper: PV
      } = VV, {
        t: tV
      } = (0, IV.F)(), jV = VV.advancedMode ? gV.map((XV => [XV, VV.callbacks[XV]])) : fV.m.map((XV => [XV, VV.callbacks[XV]])), cV = (0, SV.jsx)("div", {
        className: pV()("PluginsGrid", {
          SectionBody: !PV
        }),
        children: jV.map((VV => {
          let [PV, tV] = VV;
          return (0, SV.jsx)(ZV, {
            plugin: PV,
            callbacks: tV,
            disabled: XV
          }, PV)
        }))
      });
      return PV ? cV : (0, SV.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, SV.jsx)("div", {
          className: "SectionTitle",
          children: tV("worldBuilder:pluginsSection")
        }), cV]
      })
    }

    function ZV(VV) {
      let {
        plugin: XV,
        callbacks: {
          isEnabled: PV,
          bC: tV
        },
        disabled: fV
      } = VV;
      const {
        t: gV
      } = (0, IV.F)(), jV = PV();
      return (0, SV.jsxs)("div", {
        className: pV()("PluginCard", {
          PluginCardEnabled: jV,
          PluginCardDisabledForm: fV
        }),
        "data-pad-focusable": !0,
        "aria-disabled": fV || void 0,
        onClick: () => {
          fV || tV(!jV)
        },
        children: [(0, SV.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, SV.jsx)("img", {
            src: `/textures/games/classic/customGames/${XV}.png`,
            alt: XV
          })
        }), (0, SV.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, SV.jsx)("div", {
            className: "PluginCardTitle",
            children: gV(cV[XV])
          }), (0, SV.jsx)("div", {
            className: "PluginCardDescription",
            children: gV(bV[XV])
          })]
        }), (0, SV.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: gV(jV ? "general:on" : "general:off")
        })]
      })
    }
    const cV = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      bV = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39154: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV,
      f: () => ZV
    });
    PV(70);
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(5944),
      IV = PV(396),
      SV = PV(1338),
      gV = PV(1452);

    function jV(VV) {
      let {
        value: XV,
        onChange: PV,
        showAll: tV,
        disabled: jV = !1
      } = VV;
      const {
        t: ZV
      } = (0, SV.F)();
      return (0, gV.jsxs)("div", {
        className: pV()("BloxdForm GamemodeForm", {
          BasicOptions: !tV
        }),
        children: [(0, gV.jsx)("div", {
          className: "SectionTitle",
          children: ZV("classic:defaultGamemode")
        }), (0, gV.jsx)("div", {
          className: "SectionBody",
          children: fV.H.map((VV => tV || (0, fV.y)(VV) ? (0, gV.jsx)("button", {
            type: "button",
            className: pV()("WorldGamemode", {
              Selected: XV === VV
            }),
            disabled: jV,
            onClick: () => {
              PV(VV)
            },
            style: {
              "--background-image": `url(${IV.t[VV]})`
            },
            children: IV.s[VV]
          }, VV) : null))
        })]
      })
    }

    function ZV(VV) {
      let {
        mapTypes: XV,
        value: PV,
        onChange: tV,
        showAll: jV,
        disabled: ZV = !1,
        children: cV
      } = VV;
      const {
        t: bV
      } = (0, SV.F)();
      return (0, gV.jsxs)("div", {
        className: pV()("BloxdForm MapTypeForm", {
          BasicOptions: !jV
        }),
        children: [(0, gV.jsx)("div", {
          className: "SectionTitle",
          children: bV("customLobby:mapType")
        }), (0, gV.jsx)("div", {
          className: "SectionBody",
          children: XV.map((VV => jV || (0, fV.B)(VV) ? (0, gV.jsx)("button", {
            type: "button",
            className: pV()("MapType", {
              Selected: PV === VV
            }),
            disabled: ZV,
            onClick: () => {
              tV(VV)
            },
            style: {
              "--background-image": `url(${IV.k[VV]})`
            },
            children: IV.j[VV]
          }, VV) : null))
        }), cV]
      })
    }
  },
  6368: () => {},
  39139: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);