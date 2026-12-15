export const id = 151;
export const ids = [151];
export const modules = {
  38004: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(6797),
      dD = FD(1349);

    function uD(DD) {
      let {
        locked: JD,
        children: FD
      } = DD;
      const kD = (0, UD.useRef)(null),
        uD = (0, xD.f)(kD, "y");
      return (0, dD.jsx)("div", {
        ref: kD,
        className: sD()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: uD.before,
          CreateCustomLobbyBodyMoreBelow: uD.after
        }),
        "data-pad-ignore": JD || void 0,
        children: FD
      })
    }
  },
  41746: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      showFirstWorldSetupV2Popup: () => rD
    });
    FD(7683), FD(37986);
    var kD = FD(6837),
      sD = FD(66),
      UD = FD(3095),
      xD = FD(1447),
      dD = FD(1748),
      uD = FD(38004),
      pD = FD(7691),
      zD = FD(1862),
      jD = FD(1558),
      tD = FD(3016),
      eD = FD(37998),
      yD = FD(6833),
      hD = FD(1349);

    function rD(DD) {
      const JD = {
        requested: !1,
        closed: !1
      };
      dD.NotificationProvider.showCustomPopup({
        body: FD => (0, hD.jsx)(GD, {
          flow: JD,
          close: FD,
          ...DD
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          JD.closed = !0, JD.requested || (0, yD.r)("none")
        }
      })
    }

    function GD(DD) {
      let {
        flow: JD,
        close: FD,
        onCreating: dD,
        onCreated: rD,
        onFailedClosed: GD,
        join: BD
      } = DD;
      const {
        t: LD
      } = (0, xD.I)(), [SD, fD] = (0, sD.useState)(kD.v), [nD, qD] = (0, sD.useState)(!1), [ID, cD] = (0, sD.useState)(""), CD = (0, tD.b)();
      (0, sD.useEffect)((() => {
        (0, yD.y)()
      }), []);
      const ZD = DD => ({
        isEnabled: () => SD.plugins[DD],
        pI: JD => {
          (0, yD.s)({
            plugin: DD,
            enabled: JD
          }), fD({
            ...SD,
            plugins: {
              ...SD.plugins,
              [DD]: JD
            }
          })
        }
      });
      return (0, hD.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, hD.jsx)(jD.c, {
          children: LD("homePage:myWorld")
        }), (0, hD.jsx)(uD.e, {
          locked: nD,
          children: (0, hD.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, hD.jsx)(eD.b, {
              value: SD.defaultGamemode,
              onChange: DD => {
                (0, kD.z)(DD) && DD !== SD.defaultGamemode && ((0, yD.s)({
                  defaultGamemode: DD
                }), fD({
                  ...SD,
                  defaultGamemode: DD
                }))
              },
              showAll: !1,
              disabled: nD
            }), (0, hD.jsx)(eD.f, {
              mapTypes: kD.g,
              value: SD.mapType,
              onChange: DD => {
                (0, kD.A)(DD) && DD !== SD.mapType && ((0, yD.s)({
                  mapType: DD
                }), fD({
                  ...SD,
                  mapType: DD
                }))
              },
              showAll: !1,
              disabled: nD
            }), (0, hD.jsx)(pD.e, {
              callbacks: {
                dayNight: ZD("dayNight"),
                fallDamage: ZD("fallDamage"),
                survivalGuns: ZD("survivalGuns")
              },
              disabled: nD,
              advancedMode: !1
            })]
          })
        }), (0, hD.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, hD.jsx)(zD.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: nD,
            onClick: () => {
              JD.requested = !0, qD(!0), dD(!0), cD(""), (0, yD.u)(SD), UD.d.createPersonalWorld(SD).then((DD => {
                dD(!1);
                const kD = rD(DD);
                !JD.closed && CD.current ? (FD(), BD(DD)) : kD || (0, yD.r)("ej")
              }), (DD => {
                if (console.error("Failed to create personal world:", DD), dD(!1), JD.requested = !1, JD.closed || !CD.current) return (0, yD.r)("none"), void GD(DD);
                cD(DD.message), qD(!1)
              }))
            },
            children: LD("general:play")
          }), ID && (0, hD.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ID
          })]
        })]
      })
    }
  },
  7691: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(6837),
      xD = FD(1447),
      dD = FD(1530),
      uD = FD(1349);
    const pD = [...UD.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function zD(DD) {
      const {
        disabled: JD,
        hideWrapper: FD
      } = DD, {
        t: kD
      } = (0, xD.I)(), sD = (DD.advancedMode ? pD.map((JD => [JD, DD.callbacks[JD]])) : UD.i.map((JD => [JD, DD.callbacks[JD]]))).map((DD => {
        let [FD, kD] = DD;
        return (0, uD.jsx)(jD, {
          plugin: FD,
          callbacks: kD,
          disabled: JD
        }, FD)
      }));
      return FD ? (0, uD.jsx)("div", {
        className: "PluginsGrid",
        children: sD
      }) : (0, uD.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, uD.jsx)("div", {
          className: "SectionTitle",
          children: kD("worldBuilder:pluginsSection")
        }), (0, uD.jsx)(dD.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: sD
        })]
      })
    }

    function jD(DD) {
      let {
        plugin: JD,
        callbacks: {
          isEnabled: FD,
          pI: kD
        },
        disabled: UD
      } = DD;
      const {
        t: pD
      } = (0, xD.I)(), zD = FD();
      return (0, uD.jsxs)(dD.e, {
        level: 2,
        className: sD()("PluginCard", {
          PluginCardEnabled: zD,
          PluginCardDisabledForm: UD
        }),
        "data-pad-focusable": !0,
        "aria-disabled": UD || void 0,
        onClick: () => {
          UD || kD(!zD)
        },
        children: [(0, uD.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, uD.jsx)("img", {
            src: `/textures/games/classic/customGames/${JD}.png`,
            alt: JD
          })
        }), (0, uD.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, uD.jsx)("div", {
            className: "PluginCardTitle",
            children: pD(tD[JD])
          }), (0, uD.jsx)("div", {
            className: "PluginCardDescription",
            children: pD(eD[JD])
          })]
        }), (0, uD.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: pD(zD ? "general:on" : "general:off")
        })]
      })
    }
    const tD = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      eD = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37998: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      f: () => jD
    });
    var kD = FD(1530),
      sD = (FD(66), FD(1319)),
      UD = FD.n(sD),
      xD = FD(6837),
      dD = FD(414),
      uD = FD(1447),
      pD = FD(1349);

    function zD(DD) {
      let {
        value: JD,
        onChange: FD,
        showAll: sD,
        disabled: zD = !1
      } = DD;
      const {
        t: jD
      } = (0, uD.I)();
      return (0, pD.jsxs)("div", {
        className: UD()("BloxdForm GamemodeForm", {
          BasicOptions: !sD
        }),
        children: [(0, pD.jsx)("div", {
          className: "SectionTitle",
          children: jD("classic:defaultGamemode")
        }), (0, pD.jsx)(kD.e, {
          level: 2,
          className: "SectionBody",
          children: xD.D.map((DD => sD || (0, xD.z)(DD) ? (0, pD.jsx)("button", {
            type: "button",
            className: UD()("WorldGamemode", {
              Selected: JD === DD
            }),
            disabled: zD,
            onClick: () => {
              FD(DD)
            },
            style: {
              "--background-image": `url(${dD.s[DD]})`
            },
            children: dD.q[DD]
          }, DD) : null))
        })]
      })
    }

    function jD(DD) {
      let {
        mapTypes: JD,
        value: FD,
        onChange: sD,
        showAll: zD,
        disabled: jD = !1,
        children: tD
      } = DD;
      const {
        t: eD
      } = (0, uD.I)();
      return (0, pD.jsxs)("div", {
        className: UD()("BloxdForm MapTypeForm", {
          BasicOptions: !zD
        }),
        children: [(0, pD.jsx)("div", {
          className: "SectionTitle",
          children: eD("customLobby:mapType")
        }), (0, pD.jsx)(kD.e, {
          level: 2,
          className: "SectionBody",
          children: JD.map((DD => zD || (0, xD.A)(DD) ? (0, pD.jsx)("button", {
            type: "button",
            className: UD()("MapType", {
              Selected: FD === DD
            }),
            disabled: jD,
            onClick: () => {
              sD(DD)
            },
            style: {
              "--background-image": `url(${dD.l[DD]})`
            },
            children: dD.i[DD]
          }, DD) : null))
        }), tD]
      })
    }
  },
  7683: () => {},
  37986: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);