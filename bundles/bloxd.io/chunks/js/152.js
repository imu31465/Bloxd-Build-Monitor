export const id = 152;
export const ids = [152];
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
  41748: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      showFirstWorldSetupPopup: () => GD
    });
    FD(7683), FD(37986);
    var kD = FD(6837),
      sD = FD(66),
      UD = FD(3095),
      xD = FD(1447),
      dD = FD(1748),
      uD = FD(38004),
      pD = FD(1788),
      zD = FD(7691),
      jD = FD(1862),
      tD = FD(1558),
      eD = FD(3016),
      yD = FD(37998),
      hD = FD(6833),
      rD = FD(1349);

    function GD(DD) {
      const JD = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      dD.NotificationProvider.showCustomPopup({
        body: FD => (0, rD.jsx)(BD, {
          flow: JD,
          close: FD,
          ...DD
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          JD.requestClose("x")
        },
        dismiss: () => {
          JD.requestClose("back")
        },
        onClose: () => {
          JD.closed = !0, JD.requested || (0, hD.r)("none")
        }
      })
    }

    function BD(DD) {
      let {
        flow: JD,
        close: FD,
        onCreating: dD,
        onCreated: GD,
        onFailedClosed: BD,
        join: LD
      } = DD;
      const {
        t: SD
      } = (0, xD.I)(), [fD, nD] = (0, sD.useState)(kD.v), [qD, ID] = (0, sD.useState)(!1), [cD, CD] = (0, sD.useState)(!1), [ZD, VD] = (0, sD.useState)(""), bD = (0, sD.useRef)(performance.now()), TD = (0, eD.b)();
      (0, sD.useEffect)((() => {
        (0, hD.y)()
      }), []);
      const iD = () => (performance.now() - bD.current) / 1e3,
        mD = DD => ({
          isEnabled: () => fD.plugins[DD],
          pI: JD => {
            (0, hD.s)({
              plugin: DD,
              enabled: JD
            }), nD({
              ...fD,
              plugins: {
                ...fD.plugins,
                [DD]: JD
              }
            })
          }
        }),
        KD = DD => {
          (0, hD.k)(DD, iD()), JD.requested = !0, CD(!0), dD(!0), VD(""), (0, hD.u)(fD), UD.d.createPersonalWorld(fD).then((DD => {
            dD(!1);
            const kD = GD(DD);
            !JD.closed && TD.current ? (FD(), LD(DD)) : kD || (0, hD.r)("ej")
          }), (DD => {
            if (console.error("Failed to create personal world:", DD), dD(!1), JD.requested = !1, JD.closed || !TD.current) return (0, hD.r)("none"), void BD(DD);
            VD(DD.message), CD(!1)
          }))
        };
      (0, sD.useLayoutEffect)((() => {
        JD.requestClose = DD => {
          if (JD.requested || ZD) return (0, hD.k)(DD, iD()), void FD();
          KD(DD)
        }
      }));
      const ED = (0, hD.g)(fD, SD);
      return (0, rD.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, rD.jsx)(tD.c, {
          children: SD("homePage:myWorld")
        }), (0, rD.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, rD.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: ED
          }), (0, rD.jsx)(jD.q, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: cD,
            onClick: () => {
              KD("play")
            },
            children: SD("general:play")
          }), ZD && (0, rD.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ZD
          }), (0, rD.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": qD,
            disabled: cD,
            onClick: () => {
              qD || (0, hD.o)(), ID(!qD)
            },
            children: [SD("general:customize"), (0, rD.jsx)(pD.e, {
              name: qD ? "caret-up" : "caret-down"
            })]
          })]
        }), qD && (0, rD.jsx)(uD.e, {
          locked: cD,
          children: (0, rD.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, rD.jsx)(yD.b, {
              value: fD.defaultGamemode,
              onChange: DD => {
                (0, kD.z)(DD) && DD !== fD.defaultGamemode && ((0, hD.s)({
                  defaultGamemode: DD
                }), nD({
                  ...fD,
                  defaultGamemode: DD
                }))
              },
              showAll: !1,
              disabled: cD
            }), (0, rD.jsx)(yD.f, {
              mapTypes: kD.g,
              value: fD.mapType,
              onChange: DD => {
                (0, kD.A)(DD) && DD !== fD.mapType && ((0, hD.s)({
                  mapType: DD
                }), nD({
                  ...fD,
                  mapType: DD
                }))
              },
              showAll: !1,
              disabled: cD
            }), (0, rD.jsx)(zD.e, {
              callbacks: {
                dayNight: mD("dayNight"),
                fallDamage: mD("fallDamage"),
                survivalGuns: mD("survivalGuns")
              },
              disabled: cD,
              advancedMode: !1
            })]
          })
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