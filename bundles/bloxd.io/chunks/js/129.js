export const id = 129;
export const ids = [129];
export const modules = {
  39487: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(55),
      pU = FU(6094),
      nU = FU(1548);

    function NU(UU) {
      let {
        locked: uU,
        children: FU
      } = UU;
      const tU = (0, gU.useRef)(null),
        NU = (0, pU.f)(tU, "y");
      return (0, nU.jsx)("div", {
        ref: tU,
        className: aU()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: NU.before,
          CreateCustomLobbyBodyMoreBelow: NU.after
        }),
        "data-pad-ignore": uU || void 0,
        children: FU
      })
    }
  },
  39759: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      showFirstWorldSetupPopup: () => LU
    });
    FU(6551), FU(39465);
    var tU = FU(6136),
      aU = FU(55),
      gU = FU(6102),
      pU = FU(1424),
      nU = FU(1667),
      NU = FU(39487),
      dU = FU(6553),
      AU = FU(1796),
      oU = FU(2734),
      WU = FU(39480),
      KU = FU(6128),
      xU = FU(1548);

    function LU(UU) {
      const uU = {
        requested: !1,
        closed: !1
      };
      nU.NotificationProvider.showCustomPopup({
        body: FU => (0, xU.jsx)(eU, {
          flow: uU,
          close: FU,
          ...UU
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          uU.closed = !0, uU.requested || (0, KU.g)()
        }
      })
    }

    function eU(UU) {
      let {
        flow: uU,
        close: FU,
        onCreating: nU,
        onCreated: LU,
        onFailedClosed: eU,
        join: bU
      } = UU;
      const {
        t: qU
      } = (0, pU.C)(), [CU, vU] = (0, aU.useState)(tU.x), [iU, sU] = (0, aU.useState)(!1), [GU, PU] = (0, aU.useState)(""), hU = (0, oU.c)();
      (0, aU.useEffect)((() => {
        (0, KU.o)()
      }), []);
      const EU = UU => ({
        isEnabled: () => CU.plugins[UU],
        QG: uU => {
          (0, KU.h)({
            plugin: UU,
            enabled: uU
          }), vU({
            ...CU,
            plugins: {
              ...CU.plugins,
              [UU]: uU
            }
          })
        }
      });
      return (0, xU.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, xU.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, xU.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: qU("homePage:myWorld")
          })
        }), (0, xU.jsx)(NU.d, {
          locked: iU,
          children: (0, xU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, xU.jsx)(WU.d, {
              value: CU.defaultGamemode,
              onChange: UU => {
                (0, tU.A)(UU) && UU !== CU.defaultGamemode && ((0, KU.h)({
                  defaultGamemode: UU
                }), vU({
                  ...CU,
                  defaultGamemode: UU
                }))
              },
              showAll: !1,
              disabled: iU
            }), (0, xU.jsx)(WU.e, {
              mapTypes: tU.i,
              value: CU.mapType,
              onChange: UU => {
                (0, tU.D)(UU) && UU !== CU.mapType && ((0, KU.h)({
                  mapType: UU
                }), vU({
                  ...CU,
                  mapType: UU
                }))
              },
              showAll: !1,
              disabled: iU
            }), (0, xU.jsx)(dU.d, {
              callbacks: {
                dayNight: EU("dayNight"),
                fallDamage: EU("fallDamage"),
                survivalGuns: EU("survivalGuns")
              },
              disabled: iU,
              advancedMode: !1
            })]
          })
        }), (0, xU.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, xU.jsx)(AU.r, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: iU,
            onClick: () => {
              uU.requested = !0, sU(!0), nU(!0), PU(""), (0, KU.k)(CU), gU.d.createPersonalWorld(CU).then((UU => {
                nU(!1);
                const tU = LU(UU);
                !uU.closed && hU.current ? (FU(), bU(UU)) : tU || (0, KU.g)()
              }), (UU => {
                if (console.error("Failed to create personal world:", UU), nU(!1), uU.requested = !1, uU.closed || !hU.current) return (0, KU.g)(), void eU(UU);
                PU(UU.message), sU(!1)
              }))
            },
            children: qU("general:play")
          }), GU && (0, xU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: GU
          })]
        })]
      })
    }
  },
  6553: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(6136),
      pU = FU(1424),
      nU = FU(1548);
    const NU = [...gU.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function dU(UU) {
      const {
        disabled: uU,
        hideWrapper: FU
      } = UU, {
        t: tU
      } = (0, pU.C)(), dU = UU.advancedMode ? NU.map((uU => [uU, UU.callbacks[uU]])) : gU.j.map((uU => [uU, UU.callbacks[uU]])), oU = (0, nU.jsx)("div", {
        className: aU()("PluginsGrid", {
          SectionBody: !FU
        }),
        children: dU.map((UU => {
          let [FU, tU] = UU;
          return (0, nU.jsx)(AU, {
            plugin: FU,
            callbacks: tU,
            disabled: uU
          }, FU)
        }))
      });
      return FU ? oU : (0, nU.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, nU.jsx)("div", {
          className: "SectionTitle",
          children: tU("worldBuilder:pluginsSection")
        }), oU]
      })
    }

    function AU(UU) {
      let {
        plugin: uU,
        callbacks: {
          isEnabled: FU,
          QG: tU
        },
        disabled: gU
      } = UU;
      const {
        t: NU
      } = (0, pU.C)(), dU = FU();
      return (0, nU.jsxs)("div", {
        className: aU()("PluginCard", {
          PluginCardEnabled: dU,
          PluginCardDisabledForm: gU
        }),
        "data-pad-focusable": !0,
        "aria-disabled": gU || void 0,
        onClick: () => {
          gU || tU(!dU)
        },
        children: [(0, nU.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, nU.jsx)("img", {
            src: `/textures/games/classic/customGames/${uU}.png`,
            alt: uU
          })
        }), (0, nU.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, nU.jsx)("div", {
            className: "PluginCardTitle",
            children: NU(oU[uU])
          }), (0, nU.jsx)("div", {
            className: "PluginCardDescription",
            children: NU(WU[uU])
          })]
        }), (0, nU.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: NU(dU ? "general:on" : "general:off")
        })]
      })
    }
    const oU = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      WU = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39480: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU,
      e: () => AU
    });
    FU(55);
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(6136),
      pU = FU(371),
      nU = FU(1424),
      NU = FU(1548);

    function dU(UU) {
      let {
        value: uU,
        onChange: FU,
        showAll: tU,
        disabled: dU = !1
      } = UU;
      const {
        t: AU
      } = (0, nU.C)();
      return (0, NU.jsxs)("div", {
        className: aU()("BloxdForm GamemodeForm", {
          BasicOptions: !tU
        }),
        children: [(0, NU.jsx)("div", {
          className: "SectionTitle",
          children: AU("classic:defaultGamemode")
        }), (0, NU.jsx)("div", {
          className: "SectionBody",
          children: gU.G.map((UU => tU || (0, gU.A)(UU) ? (0, NU.jsx)("button", {
            type: "button",
            className: aU()("WorldGamemode", {
              Selected: uU === UU
            }),
            disabled: dU,
            onClick: () => {
              FU(UU)
            },
            style: {
              "--background-image": `url(${pU.y[UU]})`
            },
            children: pU.v[UU]
          }, UU) : null))
        })]
      })
    }

    function AU(UU) {
      let {
        mapTypes: uU,
        value: FU,
        onChange: tU,
        showAll: dU,
        disabled: AU = !1,
        children: oU
      } = UU;
      const {
        t: WU
      } = (0, nU.C)();
      return (0, NU.jsxs)("div", {
        className: aU()("BloxdForm MapTypeForm", {
          BasicOptions: !dU
        }),
        children: [(0, NU.jsx)("div", {
          className: "SectionTitle",
          children: WU("customLobby:mapType")
        }), (0, NU.jsx)("div", {
          className: "SectionBody",
          children: uU.map((UU => dU || (0, gU.D)(UU) ? (0, NU.jsx)("button", {
            type: "button",
            className: aU()("MapType", {
              Selected: FU === UU
            }),
            disabled: AU,
            onClick: () => {
              tU(UU)
            },
            style: {
              "--background-image": `url(${pU.n[UU]})`
            },
            children: pU.l[UU]
          }, UU) : null))
        }), oU]
      })
    }
  },
  6551: () => {},
  39465: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);