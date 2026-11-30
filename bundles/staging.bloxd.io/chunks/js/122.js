export const id = 122;
export const ids = [122];
export const modules = {
  38420: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(81),
      AC = lC(5633),
      KC = lC(1431);

    function LC(CC) {
      let {
        locked: DC,
        children: lC
      } = CC;
      const oC = (0, PC.useRef)(null),
        LC = (0, AC.e)(oC, "y");
      return (0, KC.jsx)("div", {
        ref: oC,
        className: aC()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: LC.before,
          CreateCustomLobbyBodyMoreBelow: LC.after
        }),
        "data-pad-ignore": DC || void 0,
        children: lC
      })
    }
  },
  38594: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      showFirstWorldSetupPopup: () => rC
    });
    lC(6087), lC(38397);
    var oC = lC(5671),
      aC = lC(81),
      PC = lC(5641),
      AC = lC(1312),
      KC = lC(1607),
      LC = lC(38420),
      vC = lC(6092),
      bC = lC(1700),
      cC = lC(5021),
      hC = lC(38412),
      kC = lC(5667),
      QC = lC(1431);

    function rC(CC) {
      const DC = {
        requested: !1,
        closed: !1
      };
      KC.NotificationProvider.showCustomPopup({
        body: lC => (0, QC.jsx)(yC, {
          flow: DC,
          close: lC,
          ...CC
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          DC.closed = !0, DC.requested || (0, kC.d)()
        }
      })
    }

    function yC(CC) {
      let {
        flow: DC,
        close: lC,
        onCreating: KC,
        onCreated: rC,
        onFailedClosed: yC,
        join: iC
      } = CC;
      const {
        t: XC
      } = (0, AC.E)(), [RC, EC] = (0, aC.useState)(oC.w), [xC, nC] = (0, aC.useState)(!1), [wC, uC] = (0, aC.useState)(""), jC = (0, cC.c)();
      (0, aC.useEffect)((() => {
        (0, kC.o)()
      }), []);
      const SC = CC => ({
        isEnabled: () => RC.plugins[CC],
        fn: DC => {
          (0, kC.h)({
            plugin: CC,
            enabled: DC
          }), EC({
            ...RC,
            plugins: {
              ...RC.plugins,
              [CC]: DC
            }
          })
        }
      });
      return (0, QC.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, QC.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, QC.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: XC("homePage:myWorld")
          })
        }), (0, QC.jsx)(LC.e, {
          locked: xC,
          children: (0, QC.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, QC.jsx)(hC.e, {
              value: RC.defaultGamemode,
              onChange: CC => {
                (0, oC.A)(CC) && CC !== RC.defaultGamemode && ((0, kC.h)({
                  defaultGamemode: CC
                }), EC({
                  ...RC,
                  defaultGamemode: CC
                }))
              },
              showAll: !1,
              disabled: xC
            }), (0, QC.jsx)(hC.g, {
              mapTypes: oC.h,
              value: RC.mapType,
              onChange: CC => {
                (0, oC.D)(CC) && CC !== RC.mapType && ((0, kC.h)({
                  mapType: CC
                }), EC({
                  ...RC,
                  mapType: CC
                }))
              },
              showAll: !1,
              disabled: xC
            }), (0, QC.jsx)(vC.c, {
              callbacks: {
                dayNight: SC("dayNight"),
                fallDamage: SC("fallDamage"),
                survivalGuns: SC("survivalGuns")
              },
              disabled: xC,
              advancedMode: !1
            })]
          })
        }), (0, QC.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, QC.jsx)(bC.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: xC,
            onClick: () => {
              DC.requested = !0, nC(!0), KC(!0), uC(""), (0, kC.l)(RC), PC.b.createPersonalWorld(RC).then((CC => {
                KC(!1);
                const oC = rC(CC);
                !DC.closed && jC.current ? (lC(), iC(CC)) : oC || (0, kC.d)()
              }), (CC => {
                if (console.error("Failed to create personal world:", CC), KC(!1), DC.requested = !1, DC.closed || !jC.current) return (0, kC.d)(), void yC(CC);
                uC(CC.message), nC(!1)
              }))
            },
            children: XC("general:play")
          }), wC && (0, QC.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: wC
          })]
        })]
      })
    }
  },
  6092: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(5671),
      AC = lC(1312),
      KC = lC(1431);
    const LC = [...PC.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vC(CC) {
      const {
        disabled: DC,
        hideWrapper: lC
      } = CC, {
        t: oC
      } = (0, AC.E)(), vC = CC.advancedMode ? LC.map((DC => [DC, CC.callbacks[DC]])) : PC.l.map((DC => [DC, CC.callbacks[DC]])), cC = (0, KC.jsx)("div", {
        className: aC()("PluginsGrid", {
          SectionBody: !lC
        }),
        children: vC.map((CC => {
          let [lC, oC] = CC;
          return (0, KC.jsx)(bC, {
            plugin: lC,
            callbacks: oC,
            disabled: DC
          }, lC)
        }))
      });
      return lC ? cC : (0, KC.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, KC.jsx)("div", {
          className: "SectionTitle",
          children: oC("worldBuilder:pluginsSection")
        }), cC]
      })
    }

    function bC(CC) {
      let {
        plugin: DC,
        callbacks: {
          isEnabled: lC,
          fn: oC
        },
        disabled: PC
      } = CC;
      const {
        t: LC
      } = (0, AC.E)(), vC = lC();
      return (0, KC.jsxs)("div", {
        className: aC()("PluginCard", {
          PluginCardEnabled: vC,
          PluginCardDisabledForm: PC
        }),
        "data-pad-focusable": !0,
        "aria-disabled": PC || void 0,
        onClick: () => {
          PC || oC(!vC)
        },
        children: [(0, KC.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, KC.jsx)("img", {
            src: `/textures/games/classic/customGames/${DC}.png`,
            alt: DC
          })
        }), (0, KC.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, KC.jsx)("div", {
            className: "PluginCardTitle",
            children: LC(cC[DC])
          }), (0, KC.jsx)("div", {
            className: "PluginCardDescription",
            children: LC(hC[DC])
          })]
        }), (0, KC.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: LC(vC ? "general:on" : "general:off")
        })]
      })
    }
    const cC = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      hC = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38412: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC,
      g: () => bC
    });
    lC(81);
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(5671),
      AC = lC(368),
      KC = lC(1312),
      LC = lC(1431);

    function vC(CC) {
      let {
        value: DC,
        onChange: lC,
        showAll: oC,
        disabled: vC = !1
      } = CC;
      const {
        t: bC
      } = (0, KC.E)();
      return (0, LC.jsxs)("div", {
        className: aC()("BloxdForm GamemodeForm", {
          BasicOptions: !oC
        }),
        children: [(0, LC.jsx)("div", {
          className: "SectionTitle",
          children: bC("classic:defaultGamemode")
        }), (0, LC.jsx)("div", {
          className: "SectionBody",
          children: PC.H.map((CC => oC || (0, PC.A)(CC) ? (0, LC.jsx)("button", {
            type: "button",
            className: aC()("WorldGamemode", {
              Selected: DC === CC
            }),
            disabled: vC,
            onClick: () => {
              lC(CC)
            },
            style: {
              "--background-image": `url(${AC.v[CC]})`
            },
            children: AC.s[CC]
          }, CC) : null))
        })]
      })
    }

    function bC(CC) {
      let {
        mapTypes: DC,
        value: lC,
        onChange: oC,
        showAll: vC,
        disabled: bC = !1,
        children: cC
      } = CC;
      const {
        t: hC
      } = (0, KC.E)();
      return (0, LC.jsxs)("div", {
        className: aC()("BloxdForm MapTypeForm", {
          BasicOptions: !vC
        }),
        children: [(0, LC.jsx)("div", {
          className: "SectionTitle",
          children: hC("customLobby:mapType")
        }), (0, LC.jsx)("div", {
          className: "SectionBody",
          children: DC.map((CC => vC || (0, PC.D)(CC) ? (0, LC.jsx)("button", {
            type: "button",
            className: aC()("MapType", {
              Selected: lC === CC
            }),
            disabled: bC,
            onClick: () => {
              oC(CC)
            },
            style: {
              "--background-image": `url(${AC.m[CC]})`
            },
            children: AC.k[CC]
          }, CC) : null))
        }), cC]
      })
    }
  },
  6087: () => {},
  38397: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);