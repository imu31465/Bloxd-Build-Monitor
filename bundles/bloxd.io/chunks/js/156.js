export const id = 156;
export const ids = [156];
export const modules = {
  38419: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(7035),
      uO = MO(1386);

    function kO(OO) {
      let {
        locked: DO,
        children: MO
      } = OO;
      const TO = (0, HO.useRef)(null),
        kO = (0, IO.e)(TO, "y");
      return (0, uO.jsx)("div", {
        ref: TO,
        className: SO()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: kO.before,
          CreateCustomLobbyBodyMoreBelow: kO.after
        }),
        "data-pad-ignore": DO || void 0,
        children: MO
      })
    }
  },
  41725: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      showFirstWorldSetupV2Popup: () => xO
    });
    MO(7866), MO(38400);
    var TO = MO(7078),
      SO = MO(63),
      HO = MO(3053),
      IO = MO(1489),
      uO = MO(1804),
      kO = MO(38419),
      aO = MO(7870),
      QO = MO(1940),
      LO = MO(1602),
      gO = MO(2951),
      zO = MO(38410),
      EO = MO(7071),
      PO = MO(1386);

    function xO(OO) {
      const DO = {
        requested: !1,
        closed: !1
      };
      uO.NotificationProvider.showCustomPopup({
        body: MO => (0, PO.jsx)(XO, {
          flow: DO,
          close: MO,
          ...OO
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          DO.closed = !0, DO.requested || (0, EO.j)("none")
        }
      })
    }

    function XO(OO) {
      let {
        flow: DO,
        close: MO,
        onCreating: uO,
        onCreated: xO,
        onFailedClosed: XO,
        join: pO
      } = OO;
      const {
        t: wO
      } = (0, IO.E)(), [CO, ZO] = (0, SO.useState)(TO.D), [KO, UO] = (0, SO.useState)(!1), [sO, AO] = (0, SO.useState)(""), RO = (0, gO.b)();
      (0, SO.useEffect)((() => {
        (0, EO.t)()
      }), []);
      const jO = OO => ({
        isEnabled: () => CO.plugins[OO],
        eZ: DO => {
          (0, EO.m)({
            plugin: OO,
            enabled: DO
          }), ZO({
            ...CO,
            plugins: {
              ...CO.plugins,
              [OO]: DO
            }
          })
        }
      });
      return (0, PO.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, PO.jsx)(LO.b, {
          children: wO("homePage:myWorld")
        }), (0, PO.jsx)(kO.d, {
          locked: KO,
          children: (0, PO.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, PO.jsx)(zO.d, {
              value: CO.defaultGamemode,
              onChange: OO => {
                (0, TO.H)(OO) && OO !== CO.defaultGamemode && ((0, EO.m)({
                  defaultGamemode: OO
                }), ZO({
                  ...CO,
                  defaultGamemode: OO
                }))
              },
              showAll: !1,
              disabled: KO
            }), (0, PO.jsx)(zO.g, {
              mapTypes: TO.l,
              value: CO.mapType,
              onChange: OO => {
                (0, TO.I)(OO) && OO !== CO.mapType && ((0, EO.m)({
                  mapType: OO
                }), ZO({
                  ...CO,
                  mapType: OO
                }))
              },
              showAll: !1,
              disabled: KO
            }), (0, PO.jsx)(aO.d, {
              callbacks: {
                dayNight: jO("dayNight"),
                fallDamage: jO("fallDamage"),
                survivalGuns: jO("survivalGuns")
              },
              disabled: KO,
              advancedMode: !1
            })]
          })
        }), (0, PO.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, PO.jsx)(QO.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: KO,
            onClick: () => {
              DO.requested = !0, UO(!0), uO(!0), AO(""), (0, EO.q)(CO), HO.e.createPersonalWorld(CO).then((OO => {
                uO(!1);
                const TO = xO(OO);
                !DO.closed && RO.current ? (MO(), pO(OO)) : TO || (0, EO.j)("LL")
              }), (OO => {
                if (console.error("Failed to create personal world:", OO), uO(!1), DO.requested = !1, DO.closed || !RO.current) return (0, EO.j)("none"), void XO(OO);
                AO(OO.message), UO(!1)
              }))
            },
            children: wO("general:play")
          }), sO && (0, PO.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: sO
          })]
        })]
      })
    }
  },
  7870: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(7078),
      IO = MO(1489),
      uO = MO(1564),
      kO = MO(1386);
    const aO = [...HO.p, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function QO(OO) {
      const {
        disabled: DO,
        hideWrapper: MO
      } = OO, {
        t: TO
      } = (0, IO.E)(), SO = (OO.advancedMode ? aO.map((DO => [DO, OO.callbacks[DO]])) : HO.p.map((DO => [DO, OO.callbacks[DO]]))).map((OO => {
        let [MO, TO] = OO;
        return (0, kO.jsx)(LO, {
          plugin: MO,
          callbacks: TO,
          disabled: DO
        }, MO)
      }));
      return MO ? (0, kO.jsx)("div", {
        className: "PluginsGrid",
        children: SO
      }) : (0, kO.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, kO.jsx)("div", {
          className: "SectionTitle",
          children: TO("worldBuilder:pluginsSection")
        }), (0, kO.jsx)(uO.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: SO
        })]
      })
    }

    function LO(OO) {
      let {
        plugin: DO,
        callbacks: {
          isEnabled: MO,
          eZ: TO
        },
        disabled: HO
      } = OO;
      const {
        t: aO
      } = (0, IO.E)(), QO = MO();
      return (0, kO.jsxs)(uO.b, {
        level: 2,
        className: SO()("PluginCard", {
          PluginCardEnabled: QO,
          PluginCardDisabledForm: HO
        }),
        "data-pad-focusable": !0,
        "aria-disabled": HO || void 0,
        onClick: () => {
          HO || TO(!QO)
        },
        children: [(0, kO.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, kO.jsx)("img", {
            src: `/textures/games/classic/customGames/${DO}.png`,
            alt: DO
          })
        }), (0, kO.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, kO.jsx)("div", {
            className: "PluginCardTitle",
            children: aO(gO[DO])
          }), (0, kO.jsx)("div", {
            className: "PluginCardDescription",
            children: aO(zO[DO])
          })]
        }), (0, kO.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: aO(QO ? "general:on" : "general:off")
        })]
      })
    }
    const gO = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      zO = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38410: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO,
      g: () => LO
    });
    var TO = MO(1564),
      SO = (MO(63), MO(1348)),
      HO = MO.n(SO),
      IO = MO(7078),
      uO = MO(383),
      kO = MO(1489),
      aO = MO(1386);

    function QO(OO) {
      let {
        value: DO,
        onChange: MO,
        showAll: SO,
        disabled: QO = !1
      } = OO;
      const {
        t: LO
      } = (0, kO.E)();
      return (0, aO.jsxs)("div", {
        className: HO()("BloxdForm GamemodeForm", {
          BasicOptions: !SO
        }),
        children: [(0, aO.jsx)("div", {
          className: "SectionTitle",
          children: LO("classic:defaultGamemode")
        }), (0, aO.jsx)(TO.b, {
          level: 2,
          className: "SectionBody",
          children: IO.M.map((OO => SO || (0, IO.H)(OO) ? (0, aO.jsx)("button", {
            type: "button",
            className: HO()("WorldGamemode", {
              Selected: DO === OO
            }),
            disabled: QO,
            onClick: () => {
              MO(OO)
            },
            style: {
              "--background-image": `url(${uO.E[OO]})`
            },
            children: uO.A[OO]
          }, OO) : null))
        })]
      })
    }

    function LO(OO) {
      let {
        mapTypes: DO,
        value: MO,
        onChange: SO,
        showAll: QO,
        disabled: LO = !1,
        children: gO
      } = OO;
      const {
        t: zO
      } = (0, kO.E)();
      return (0, aO.jsxs)("div", {
        className: HO()("BloxdForm MapTypeForm", {
          BasicOptions: !QO
        }),
        children: [(0, aO.jsx)("div", {
          className: "SectionTitle",
          children: zO("customLobby:mapType")
        }), (0, aO.jsx)(TO.b, {
          level: 2,
          className: "SectionBody",
          children: DO.map((OO => QO || (0, IO.I)(OO) ? (0, aO.jsx)("button", {
            type: "button",
            className: HO()("MapType", {
              Selected: MO === OO
            }),
            disabled: LO,
            onClick: () => {
              SO(OO)
            },
            style: {
              "--background-image": `url(${uO.p[OO]})`
            },
            children: uO.n[OO]
          }, OO) : null))
        }), gO]
      })
    }
  },
  7866: () => {},
  38400: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);