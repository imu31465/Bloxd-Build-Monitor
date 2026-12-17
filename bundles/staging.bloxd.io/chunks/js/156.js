export const id = 156;
export const ids = [156];
export const modules = {
  38835: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(7195),
      KU = eU(1435);

    function TU(UU) {
      let {
        locked: jU,
        children: eU
      } = UU;
      const nU = (0, OU.useRef)(null),
        TU = (0, pU.f)(nU, "y");
      return (0, KU.jsx)("div", {
        ref: nU,
        className: FU()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: TU.before,
          CreateCustomLobbyBodyMoreBelow: TU.after
        }),
        "data-pad-ignore": jU || void 0,
        children: eU
      })
    }
  },
  42110: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      showFirstWorldSetupV2Popup: () => aU
    });
    eU(8139), eU(38810);
    var nU = eU(7241),
      FU = eU(70),
      OU = eU(3172),
      pU = eU(1527),
      KU = eU(1853),
      TU = eU(38835),
      wU = eU(8143),
      qU = eU(1979),
      uU = eU(1662),
      AU = eU(3075),
      lU = eU(38826),
      JU = eU(7236),
      WU = eU(1435);

    function aU(UU) {
      const jU = {
        requested: !1,
        closed: !1
      };
      KU.NotificationProvider.showCustomPopup({
        body: eU => (0, WU.jsx)(zU, {
          flow: jU,
          close: eU,
          ...UU
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          jU.closed = !0, jU.requested || (0, JU.j)("none")
        }
      })
    }

    function zU(UU) {
      let {
        flow: jU,
        close: eU,
        onCreating: KU,
        onCreated: aU,
        onFailedClosed: zU,
        join: fU
      } = UU;
      const {
        t: tU
      } = (0, pU.P)(), [HU, DU] = (0, FU.useState)(nU.t), [RU, LU] = (0, FU.useState)(!1), [SU, cU] = (0, FU.useState)(""), NU = (0, AU.d)();
      (0, FU.useEffect)((() => {
        (0, JU.v)()
      }), []);
      const XU = UU => ({
        isEnabled: () => HU.plugins[UU],
        iL: jU => {
          (0, JU.n)({
            plugin: UU,
            enabled: jU
          }), DU({
            ...HU,
            plugins: {
              ...HU.plugins,
              [UU]: jU
            }
          })
        }
      });
      return (0, WU.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, WU.jsx)(uU.c, {
          children: tU("homePage:myWorld")
        }), (0, WU.jsx)(TU.e, {
          locked: RU,
          children: (0, WU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, WU.jsx)(lU.d, {
              value: HU.defaultGamemode,
              onChange: UU => {
                (0, nU.u)(UU) && UU !== HU.defaultGamemode && ((0, JU.n)({
                  defaultGamemode: UU
                }), DU({
                  ...HU,
                  defaultGamemode: UU
                }))
              },
              showAll: !1,
              disabled: RU
            }), (0, WU.jsx)(lU.e, {
              mapTypes: nU.i,
              value: HU.mapType,
              onChange: UU => {
                (0, nU.v)(UU) && UU !== HU.mapType && ((0, JU.n)({
                  mapType: UU
                }), DU({
                  ...HU,
                  mapType: UU
                }))
              },
              showAll: !1,
              disabled: RU
            }), (0, WU.jsx)(wU.e, {
              callbacks: {
                dayNight: XU("dayNight"),
                fallDamage: XU("fallDamage"),
                survivalGuns: XU("survivalGuns")
              },
              disabled: RU,
              advancedMode: !1
            })]
          })
        }), (0, WU.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, WU.jsx)(qU.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: RU,
            onClick: () => {
              jU.requested = !0, LU(!0), KU(!0), cU(""), (0, JU.r)(HU), OU.c.createPersonalWorld(HU).then((UU => {
                KU(!1);
                const nU = aU(UU);
                !jU.closed && NU.current ? (eU(), fU(UU)) : nU || (0, JU.j)("Wu")
              }), (UU => {
                if (console.error("Failed to create personal world:", UU), KU(!1), jU.requested = !1, jU.closed || !NU.current) return (0, JU.j)("none"), void zU(UU);
                cU(UU.message), LU(!1)
              }))
            },
            children: tU("general:play")
          }), SU && (0, WU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: SU
          })]
        })]
      })
    }
  },
  8143: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(7241),
      pU = eU(1527),
      KU = eU(1621),
      TU = eU(1435);
    const wU = [...OU.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function qU(UU) {
      const {
        disabled: jU,
        hideWrapper: eU
      } = UU, {
        t: nU
      } = (0, pU.P)(), FU = (UU.advancedMode ? wU.map((jU => [jU, UU.callbacks[jU]])) : OU.m.map((jU => [jU, UU.callbacks[jU]]))).map((UU => {
        let [eU, nU] = UU;
        return (0, TU.jsx)(uU, {
          plugin: eU,
          callbacks: nU,
          disabled: jU
        }, eU)
      }));
      return eU ? (0, TU.jsx)("div", {
        className: "PluginsGrid",
        children: FU
      }) : (0, TU.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, TU.jsx)("div", {
          className: "SectionTitle",
          children: nU("worldBuilder:pluginsSection")
        }), (0, TU.jsx)(KU.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: FU
        })]
      })
    }

    function uU(UU) {
      let {
        plugin: jU,
        callbacks: {
          isEnabled: eU,
          iL: nU
        },
        disabled: OU
      } = UU;
      const {
        t: wU
      } = (0, pU.P)(), qU = eU();
      return (0, TU.jsxs)(KU.c, {
        level: 2,
        className: FU()("PluginCard", {
          PluginCardEnabled: qU,
          PluginCardDisabledForm: OU
        }),
        "data-pad-focusable": !0,
        "aria-disabled": OU || void 0,
        onClick: () => {
          OU || nU(!qU)
        },
        children: [(0, TU.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, TU.jsx)("img", {
            src: `/textures/games/classic/customGames/${jU}.png`,
            alt: jU
          })
        }), (0, TU.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, TU.jsx)("div", {
            className: "PluginCardTitle",
            children: wU(AU[jU])
          }), (0, TU.jsx)("div", {
            className: "PluginCardDescription",
            children: wU(lU[jU])
          })]
        }), (0, TU.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: wU(qU ? "general:on" : "general:off")
        })]
      })
    }
    const AU = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      lU = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38826: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => qU,
      e: () => uU
    });
    var nU = eU(1621),
      FU = (eU(70), eU(1406)),
      OU = eU.n(FU),
      pU = eU(7241),
      KU = eU(460),
      TU = eU(1527),
      wU = eU(1435);

    function qU(UU) {
      let {
        value: jU,
        onChange: eU,
        showAll: FU,
        disabled: qU = !1
      } = UU;
      const {
        t: uU
      } = (0, TU.P)();
      return (0, wU.jsxs)("div", {
        className: OU()("BloxdForm GamemodeForm", {
          BasicOptions: !FU
        }),
        children: [(0, wU.jsx)("div", {
          className: "SectionTitle",
          children: uU("classic:defaultGamemode")
        }), (0, wU.jsx)(nU.c, {
          level: 2,
          className: "SectionBody",
          children: pU.B.map((UU => FU || (0, pU.u)(UU) ? (0, wU.jsx)("button", {
            type: "button",
            className: OU()("WorldGamemode", {
              Selected: jU === UU
            }),
            disabled: qU,
            onClick: () => {
              eU(UU)
            },
            style: {
              "--background-image": `url(${KU.y[UU]})`
            },
            children: KU.v[UU]
          }, UU) : null))
        })]
      })
    }

    function uU(UU) {
      let {
        mapTypes: jU,
        value: eU,
        onChange: FU,
        showAll: qU,
        disabled: uU = !1,
        children: AU
      } = UU;
      const {
        t: lU
      } = (0, TU.P)();
      return (0, wU.jsxs)("div", {
        className: OU()("BloxdForm MapTypeForm", {
          BasicOptions: !qU
        }),
        children: [(0, wU.jsx)("div", {
          className: "SectionTitle",
          children: lU("customLobby:mapType")
        }), (0, wU.jsx)(nU.c, {
          level: 2,
          className: "SectionBody",
          children: jU.map((UU => qU || (0, pU.v)(UU) ? (0, wU.jsx)("button", {
            type: "button",
            className: OU()("MapType", {
              Selected: eU === UU
            }),
            disabled: uU,
            onClick: () => {
              FU(UU)
            },
            style: {
              "--background-image": `url(${KU.n[UU]})`
            },
            children: KU.k[UU]
          }, UU) : null))
        }), AU]
      })
    }
  },
  8139: () => {},
  38810: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);