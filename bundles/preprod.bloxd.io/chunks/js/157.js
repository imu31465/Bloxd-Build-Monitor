export const id = 157;
export const ids = [157];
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
  41731: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      showFirstWorldSetupPopup: () => XO
    });
    MO(7866), MO(38400);
    var TO = MO(7078),
      SO = MO(63),
      HO = MO(3053),
      IO = MO(1489),
      uO = MO(1804),
      kO = MO(38419),
      aO = MO(1844),
      QO = MO(7870),
      LO = MO(1940),
      gO = MO(1602),
      zO = MO(2951),
      EO = MO(38410),
      PO = MO(7071),
      xO = MO(1386);

    function XO(OO) {
      const DO = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      uO.NotificationProvider.showCustomPopup({
        body: MO => (0, xO.jsx)(pO, {
          flow: DO,
          close: MO,
          ...OO
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          DO.requestClose("x")
        },
        dismiss: () => {
          DO.requestClose("back")
        },
        onClose: () => {
          DO.closed = !0, DO.requested || (0, PO.j)("none")
        }
      })
    }

    function pO(OO) {
      let {
        flow: DO,
        close: MO,
        onCreating: uO,
        onCreated: XO,
        onFailedClosed: pO,
        join: wO
      } = OO;
      const {
        t: CO
      } = (0, IO.E)(), [ZO, KO] = (0, SO.useState)(TO.D), [UO, sO] = (0, SO.useState)(!1), [AO, RO] = (0, SO.useState)(!1), [jO, eO] = (0, SO.useState)(""), yO = (0, SO.useRef)(performance.now()), iO = (0, zO.b)();
      (0, SO.useEffect)((() => {
        (0, PO.t)()
      }), []);
      const YO = () => (performance.now() - yO.current) / 1e3,
        WO = OO => ({
          isEnabled: () => ZO.plugins[OO],
          eZ: DO => {
            (0, PO.m)({
              plugin: OO,
              enabled: DO
            }), KO({
              ...ZO,
              plugins: {
                ...ZO.plugins,
                [OO]: DO
              }
            })
          }
        }),
        fO = OO => {
          (0, PO.g)(OO, YO()), DO.requested = !0, RO(!0), uO(!0), eO(""), (0, PO.q)(ZO), HO.e.createPersonalWorld(ZO).then((OO => {
            uO(!1);
            const TO = XO(OO);
            !DO.closed && iO.current ? (MO(), wO(OO)) : TO || (0, PO.j)("LL")
          }), (OO => {
            if (console.error("Failed to create personal world:", OO), uO(!1), DO.requested = !1, DO.closed || !iO.current) return (0, PO.j)("none"), void pO(OO);
            eO(OO.message), RO(!1)
          }))
        };
      (0, SO.useLayoutEffect)((() => {
        DO.requestClose = OO => {
          if (DO.requested || jO) return (0, PO.g)(OO, YO()), void MO();
          fO(OO)
        }
      }));
      const NO = (0, PO.e)(ZO, CO);
      return (0, xO.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, xO.jsx)(gO.b, {
          children: CO("homePage:myWorld")
        }), (0, xO.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, xO.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: NO
          }), (0, xO.jsx)(LO.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: AO,
            onClick: () => {
              fO("play")
            },
            children: CO("general:play")
          }), jO && (0, xO.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: jO
          }), (0, xO.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": UO,
            disabled: AO,
            onClick: () => {
              UO || (0, PO.i)(), sO(!UO)
            },
            children: [CO("general:customize"), (0, xO.jsx)(aO.b, {
              name: UO ? "caret-up" : "caret-down"
            })]
          })]
        }), UO && (0, xO.jsx)(kO.d, {
          locked: AO,
          children: (0, xO.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, xO.jsx)(EO.d, {
              value: ZO.defaultGamemode,
              onChange: OO => {
                (0, TO.H)(OO) && OO !== ZO.defaultGamemode && ((0, PO.m)({
                  defaultGamemode: OO
                }), KO({
                  ...ZO,
                  defaultGamemode: OO
                }))
              },
              showAll: !1,
              disabled: AO
            }), (0, xO.jsx)(EO.g, {
              mapTypes: TO.l,
              value: ZO.mapType,
              onChange: OO => {
                (0, TO.I)(OO) && OO !== ZO.mapType && ((0, PO.m)({
                  mapType: OO
                }), KO({
                  ...ZO,
                  mapType: OO
                }))
              },
              showAll: !1,
              disabled: AO
            }), (0, xO.jsx)(QO.d, {
              callbacks: {
                dayNight: WO("dayNight"),
                fallDamage: WO("fallDamage"),
                survivalGuns: WO("survivalGuns")
              },
              disabled: AO,
              advancedMode: !1
            })]
          })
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