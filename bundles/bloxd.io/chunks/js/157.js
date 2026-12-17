export const id = 157;
export const ids = [157];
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
  42115: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      showFirstWorldSetupPopup: () => zU
    });
    eU(8139), eU(38810);
    var nU = eU(7241),
      FU = eU(70),
      OU = eU(3172),
      pU = eU(1527),
      KU = eU(1853),
      TU = eU(38835),
      wU = eU(1899),
      qU = eU(8143),
      uU = eU(1979),
      AU = eU(1662),
      lU = eU(3075),
      JU = eU(38826),
      WU = eU(7236),
      aU = eU(1435);

    function zU(UU) {
      const jU = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      KU.NotificationProvider.showCustomPopup({
        body: eU => (0, aU.jsx)(fU, {
          flow: jU,
          close: eU,
          ...UU
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          jU.requestClose("x")
        },
        dismiss: () => {
          jU.requestClose("back")
        },
        onClose: () => {
          jU.closed = !0, jU.requested || (0, WU.j)("none")
        }
      })
    }

    function fU(UU) {
      let {
        flow: jU,
        close: eU,
        onCreating: KU,
        onCreated: zU,
        onFailedClosed: fU,
        join: tU
      } = UU;
      const {
        t: HU
      } = (0, pU.P)(), [DU, RU] = (0, FU.useState)(nU.t), [LU, SU] = (0, FU.useState)(!1), [cU, NU] = (0, FU.useState)(!1), [XU, oU] = (0, FU.useState)(""), EU = (0, FU.useRef)(performance.now()), BU = (0, lU.d)();
      (0, FU.useEffect)((() => {
        (0, WU.v)()
      }), []);
      const ZU = () => (performance.now() - EU.current) / 1e3,
        rU = UU => ({
          isEnabled: () => DU.plugins[UU],
          iL: jU => {
            (0, WU.n)({
              plugin: UU,
              enabled: jU
            }), RU({
              ...DU,
              plugins: {
                ...DU.plugins,
                [UU]: jU
              }
            })
          }
        }),
        YU = UU => {
          (0, WU.f)(UU, ZU()), jU.requested = !0, NU(!0), KU(!0), oU(""), (0, WU.r)(DU), OU.c.createPersonalWorld(DU).then((UU => {
            KU(!1);
            const nU = zU(UU);
            !jU.closed && BU.current ? (eU(), tU(UU)) : nU || (0, WU.j)("Wu")
          }), (UU => {
            if (console.error("Failed to create personal world:", UU), KU(!1), jU.requested = !1, jU.closed || !BU.current) return (0, WU.j)("none"), void fU(UU);
            oU(UU.message), NU(!1)
          }))
        };
      (0, FU.useLayoutEffect)((() => {
        jU.requestClose = UU => {
          if (jU.requested || XU) return (0, WU.f)(UU, ZU()), void eU();
          YU(UU)
        }
      }));
      const IU = (0, WU.d)(DU, HU);
      return (0, aU.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, aU.jsx)(AU.c, {
          children: HU("homePage:myWorld")
        }), (0, aU.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, aU.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: IU
          }), (0, aU.jsx)(uU.o, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: cU,
            onClick: () => {
              YU("play")
            },
            children: HU("general:play")
          }), XU && (0, aU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: XU
          }), (0, aU.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": LU,
            disabled: cU,
            onClick: () => {
              LU || (0, WU.g)(), SU(!LU)
            },
            children: [HU("general:customize"), (0, aU.jsx)(wU.c, {
              name: LU ? "caret-up" : "caret-down"
            })]
          })]
        }), LU && (0, aU.jsx)(TU.e, {
          locked: cU,
          children: (0, aU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, aU.jsx)(JU.d, {
              value: DU.defaultGamemode,
              onChange: UU => {
                (0, nU.u)(UU) && UU !== DU.defaultGamemode && ((0, WU.n)({
                  defaultGamemode: UU
                }), RU({
                  ...DU,
                  defaultGamemode: UU
                }))
              },
              showAll: !1,
              disabled: cU
            }), (0, aU.jsx)(JU.e, {
              mapTypes: nU.i,
              value: DU.mapType,
              onChange: UU => {
                (0, nU.v)(UU) && UU !== DU.mapType && ((0, WU.n)({
                  mapType: UU
                }), RU({
                  ...DU,
                  mapType: UU
                }))
              },
              showAll: !1,
              disabled: cU
            }), (0, aU.jsx)(qU.e, {
              callbacks: {
                dayNight: rU("dayNight"),
                fallDamage: rU("fallDamage"),
                survivalGuns: rU("survivalGuns")
              },
              disabled: cU,
              advancedMode: !1
            })]
          })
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