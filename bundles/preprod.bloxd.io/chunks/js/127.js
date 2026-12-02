export const id = 127;
export const ids = [127];
export const modules = {
  39072: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => MU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(68),
      VU = yU(5951),
      kU = yU(1548);

    function MU(UU) {
      let {
        locked: oU,
        children: yU
      } = UU;
      const qU = (0, DU.useRef)(null),
        MU = (0, VU.g)(qU, "y");
      return (0, kU.jsx)("div", {
        ref: qU,
        className: RU()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: MU.before,
          CreateCustomLobbyBodyMoreBelow: MU.after
        }),
        "data-pad-ignore": oU || void 0,
        children: yU
      })
    }
  },
  39361: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      showFirstWorldSetupPopup: () => mU
    });
    yU(6409), yU(39050);
    var qU = yU(5995),
      RU = yU(68),
      DU = yU(5962),
      VU = yU(1440),
      kU = yU(1687),
      MU = yU(39072),
      ZU = yU(6412),
      nU = yU(1799),
      TU = yU(2695),
      hU = yU(39064),
      PU = yU(5989),
      pU = yU(1548);

    function mU(UU) {
      const oU = {
        requested: !1,
        closed: !1
      };
      kU.NotificationProvider.showCustomPopup({
        body: yU => (0, pU.jsx)(CU, {
          flow: oU,
          close: yU,
          ...UU
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          oU.closed = !0, oU.requested || (0, PU.g)()
        }
      })
    }

    function CU(UU) {
      let {
        flow: oU,
        close: yU,
        onCreating: kU,
        onCreated: mU,
        onFailedClosed: CU,
        join: wU
      } = UU;
      const {
        t: KU
      } = (0, VU.J)(), [FU, eU] = (0, RU.useState)(qU.u), [lU, sU] = (0, RU.useState)(!1), [rU, aU] = (0, RU.useState)(""), OU = (0, TU.e)();
      (0, RU.useEffect)((() => {
        (0, PU.l)()
      }), []);
      const JU = UU => ({
        isEnabled: () => FU.plugins[UU],
        KJ: oU => {
          (0, PU.h)({
            plugin: UU,
            enabled: oU
          }), eU({
            ...FU,
            plugins: {
              ...FU.plugins,
              [UU]: oU
            }
          })
        }
      });
      return (0, pU.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, pU.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, pU.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: KU("homePage:myWorld")
          })
        }), (0, pU.jsx)(MU.d, {
          locked: lU,
          children: (0, pU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, pU.jsx)(hU.b, {
              value: FU.defaultGamemode,
              onChange: UU => {
                (0, qU.y)(UU) && UU !== FU.defaultGamemode && ((0, PU.h)({
                  defaultGamemode: UU
                }), eU({
                  ...FU,
                  defaultGamemode: UU
                }))
              },
              showAll: !1,
              disabled: lU
            }), (0, pU.jsx)(hU.f, {
              mapTypes: qU.j,
              value: FU.mapType,
              onChange: UU => {
                (0, qU.B)(UU) && UU !== FU.mapType && ((0, PU.h)({
                  mapType: UU
                }), eU({
                  ...FU,
                  mapType: UU
                }))
              },
              showAll: !1,
              disabled: lU
            }), (0, pU.jsx)(ZU.c, {
              callbacks: {
                dayNight: JU("dayNight"),
                fallDamage: JU("fallDamage"),
                survivalGuns: JU("survivalGuns")
              },
              disabled: lU,
              advancedMode: !1
            })]
          })
        }), (0, pU.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, pU.jsx)(nU.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: lU,
            onClick: () => {
              oU.requested = !0, sU(!0), kU(!0), aU(""), (0, PU.k)(FU), DU.d.createPersonalWorld(FU).then((UU => {
                kU(!1);
                const qU = mU(UU);
                !oU.closed && OU.current ? (yU(), wU(UU)) : qU || (0, PU.g)()
              }), (UU => {
                if (console.error("Failed to create personal world:", UU), kU(!1), oU.requested = !1, oU.closed || !OU.current) return (0, PU.g)(), void CU(UU);
                aU(UU.message), sU(!1)
              }))
            },
            children: KU("general:play")
          }), rU && (0, pU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: rU
          })]
        })]
      })
    }
  },
  6412: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => ZU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(5995),
      VU = yU(1440),
      kU = yU(1548);
    const MU = [...DU.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function ZU(UU) {
      const {
        disabled: oU,
        hideWrapper: yU
      } = UU, {
        t: qU
      } = (0, VU.J)(), ZU = UU.advancedMode ? MU.map((oU => [oU, UU.callbacks[oU]])) : DU.l.map((oU => [oU, UU.callbacks[oU]])), TU = (0, kU.jsx)("div", {
        className: RU()("PluginsGrid", {
          SectionBody: !yU
        }),
        children: ZU.map((UU => {
          let [yU, qU] = UU;
          return (0, kU.jsx)(nU, {
            plugin: yU,
            callbacks: qU,
            disabled: oU
          }, yU)
        }))
      });
      return yU ? TU : (0, kU.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, kU.jsx)("div", {
          className: "SectionTitle",
          children: qU("worldBuilder:pluginsSection")
        }), TU]
      })
    }

    function nU(UU) {
      let {
        plugin: oU,
        callbacks: {
          isEnabled: yU,
          KJ: qU
        },
        disabled: DU
      } = UU;
      const {
        t: MU
      } = (0, VU.J)(), ZU = yU();
      return (0, kU.jsxs)("div", {
        className: RU()("PluginCard", {
          PluginCardEnabled: ZU,
          PluginCardDisabledForm: DU
        }),
        "data-pad-focusable": !0,
        "aria-disabled": DU || void 0,
        onClick: () => {
          DU || qU(!ZU)
        },
        children: [(0, kU.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, kU.jsx)("img", {
            src: `/textures/games/classic/customGames/${oU}.png`,
            alt: oU
          })
        }), (0, kU.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, kU.jsx)("div", {
            className: "PluginCardTitle",
            children: MU(TU[oU])
          }), (0, kU.jsx)("div", {
            className: "PluginCardDescription",
            children: MU(hU[oU])
          })]
        }), (0, kU.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: MU(ZU ? "general:on" : "general:off")
        })]
      })
    }
    const TU = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      hU = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39064: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => ZU,
      f: () => nU
    });
    yU(68);
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(5995),
      VU = yU(390),
      kU = yU(1440),
      MU = yU(1548);

    function ZU(UU) {
      let {
        value: oU,
        onChange: yU,
        showAll: qU,
        disabled: ZU = !1
      } = UU;
      const {
        t: nU
      } = (0, kU.J)();
      return (0, MU.jsxs)("div", {
        className: RU()("BloxdForm GamemodeForm", {
          BasicOptions: !qU
        }),
        children: [(0, MU.jsx)("div", {
          className: "SectionTitle",
          children: nU("classic:defaultGamemode")
        }), (0, MU.jsx)("div", {
          className: "SectionBody",
          children: DU.I.map((UU => qU || (0, DU.y)(UU) ? (0, MU.jsx)("button", {
            type: "button",
            className: RU()("WorldGamemode", {
              Selected: oU === UU
            }),
            disabled: ZU,
            onClick: () => {
              yU(UU)
            },
            style: {
              "--background-image": `url(${VU.A[UU]})`
            },
            children: VU.w[UU]
          }, UU) : null))
        })]
      })
    }

    function nU(UU) {
      let {
        mapTypes: oU,
        value: yU,
        onChange: qU,
        showAll: ZU,
        disabled: nU = !1,
        children: TU
      } = UU;
      const {
        t: hU
      } = (0, kU.J)();
      return (0, MU.jsxs)("div", {
        className: RU()("BloxdForm MapTypeForm", {
          BasicOptions: !ZU
        }),
        children: [(0, MU.jsx)("div", {
          className: "SectionTitle",
          children: hU("customLobby:mapType")
        }), (0, MU.jsx)("div", {
          className: "SectionBody",
          children: oU.map((UU => ZU || (0, DU.B)(UU) ? (0, MU.jsx)("button", {
            type: "button",
            className: RU()("MapType", {
              Selected: yU === UU
            }),
            disabled: nU,
            onClick: () => {
              qU(UU)
            },
            style: {
              "--background-image": `url(${VU.l[UU]})`
            },
            children: VU.k[UU]
          }, UU) : null))
        }), TU]
      })
    }
  },
  6409: () => {},
  39050: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);