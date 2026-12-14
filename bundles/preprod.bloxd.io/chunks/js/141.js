export const id = 141;
export const ids = [141];
export const modules = {
  37007: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(6542),
      YT = NT(1513);

    function GT(TT) {
      let {
        locked: wT,
        children: NT
      } = TT;
      const dT = (0, rT.useRef)(null),
        GT = (0, xT.f)(dT, "y");
      return (0, YT.jsx)("div", {
        ref: dT,
        className: yT()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: GT.before,
          CreateCustomLobbyBodyMoreBelow: GT.after
        }),
        "data-pad-ignore": wT || void 0,
        children: NT
      })
    }
  },
  40143: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      showFirstWorldSetupPopup: () => ST
    });
    NT(7383), NT(36984);
    var dT = NT(6587),
      yT = NT(78),
      rT = NT(2918),
      xT = NT(1414),
      YT = NT(1720),
      GT = NT(37007),
      oT = NT(1763),
      VT = NT(7387),
      hT = NT(1828),
      mT = NT(1535),
      WT = NT(2820),
      BT = NT(37001),
      FT = NT(6579),
      RT = NT(1513);

    function ST(TT) {
      const wT = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      YT.NotificationProvider.showCustomPopup({
        body: NT => (0, RT.jsx)(AT, {
          flow: wT,
          close: NT,
          ...TT
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          wT.requestClose("x")
        },
        dismiss: () => {
          wT.requestClose("back")
        },
        onClose: () => {
          wT.closed = !0, wT.requested || (0, FT.m)("none")
        }
      })
    }

    function AT(TT) {
      let {
        flow: wT,
        close: NT,
        onCreating: YT,
        onCreated: ST,
        onFailedClosed: AT,
        join: DT
      } = TT;
      const {
        t: MT
      } = (0, xT.G)(), [uT, fT] = (0, yT.useState)(dT.w), [kT, XT] = (0, yT.useState)(!1), [UT, lT] = (0, yT.useState)(!1), [bT, gT] = (0, yT.useState)(""), eT = (0, yT.useRef)(performance.now()), LT = (0, WT.c)();
      (0, yT.useEffect)((() => {
        (0, FT.q)()
      }), []);
      const ET = () => (performance.now() - eT.current) / 1e3,
        iT = TT => ({
          isEnabled: () => uT.plugins[TT],
          PU: wT => {
            (0, FT.o)({
              plugin: TT,
              enabled: wT
            }), fT({
              ...uT,
              plugins: {
                ...uT.plugins,
                [TT]: wT
              }
            })
          }
        }),
        cT = TT => {
          (0, FT.g)(TT, ET()), wT.requested = !0, lT(!0), YT(!0), gT(""), (0, FT.p)(uT), rT.d.createPersonalWorld(uT).then((TT => {
            YT(!1);
            const dT = ST(TT);
            !wT.closed && LT.current ? (NT(), DT(TT)) : dT || (0, FT.m)("gh")
          }), (TT => {
            if (console.error("Failed to create personal world:", TT), YT(!1), wT.requested = !1, wT.closed || !LT.current) return (0, FT.m)("none"), void AT(TT);
            gT(TT.message), lT(!1)
          }))
        };
      (0, yT.useLayoutEffect)((() => {
        wT.requestClose = TT => {
          if (wT.requested || bT) return (0, FT.g)(TT, ET()), void NT();
          cT(TT)
        }
      }));
      const KT = (0, FT.f)(uT, MT);
      return (0, RT.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, RT.jsx)(mT.b, {
          children: MT("homePage:myWorld")
        }), (0, RT.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, RT.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: KT
          }), (0, RT.jsx)(hT.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: UT,
            onClick: () => {
              cT("play")
            },
            children: MT("general:play")
          }), bT && (0, RT.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: bT
          }), (0, RT.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": kT,
            disabled: UT,
            onClick: () => {
              kT || (0, FT.k)(), XT(!kT)
            },
            children: [MT("general:customize"), (0, RT.jsx)(oT.d, {
              name: kT ? "caret-up" : "caret-down"
            })]
          })]
        }), kT && (0, RT.jsx)(GT.e, {
          locked: UT,
          children: (0, RT.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, RT.jsx)(BT.c, {
              value: uT.defaultGamemode,
              onChange: TT => {
                (0, dT.A)(TT) && TT !== uT.defaultGamemode && ((0, FT.o)({
                  defaultGamemode: TT
                }), fT({
                  ...uT,
                  defaultGamemode: TT
                }))
              },
              showAll: !1,
              disabled: UT
            }), (0, RT.jsx)(BT.d, {
              mapTypes: dT.j,
              value: uT.mapType,
              onChange: TT => {
                (0, dT.C)(TT) && TT !== uT.mapType && ((0, FT.o)({
                  mapType: TT
                }), fT({
                  ...uT,
                  mapType: TT
                }))
              },
              showAll: !1,
              disabled: UT
            }), (0, RT.jsx)(VT.e, {
              callbacks: {
                dayNight: iT("dayNight"),
                fallDamage: iT("fallDamage"),
                survivalGuns: iT("survivalGuns")
              },
              disabled: UT,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7387: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(6587),
      xT = NT(1414),
      YT = NT(1501),
      GT = NT(1513);
    const oT = [...rT.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function VT(TT) {
      const {
        disabled: wT,
        hideWrapper: NT
      } = TT, {
        t: dT
      } = (0, xT.G)(), yT = (TT.advancedMode ? oT.map((wT => [wT, TT.callbacks[wT]])) : rT.l.map((wT => [wT, TT.callbacks[wT]]))).map((TT => {
        let [NT, dT] = TT;
        return (0, GT.jsx)(hT, {
          plugin: NT,
          callbacks: dT,
          disabled: wT
        }, NT)
      }));
      return NT ? (0, GT.jsx)("div", {
        className: "PluginsGrid",
        children: yT
      }) : (0, GT.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, GT.jsx)("div", {
          className: "SectionTitle",
          children: dT("worldBuilder:pluginsSection")
        }), (0, GT.jsx)(YT.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: yT
        })]
      })
    }

    function hT(TT) {
      let {
        plugin: wT,
        callbacks: {
          isEnabled: NT,
          PU: dT
        },
        disabled: rT
      } = TT;
      const {
        t: oT
      } = (0, xT.G)(), VT = NT();
      return (0, GT.jsxs)(YT.d, {
        level: 2,
        className: yT()("PluginCard", {
          PluginCardEnabled: VT,
          PluginCardDisabledForm: rT
        }),
        "data-pad-focusable": !0,
        "aria-disabled": rT || void 0,
        onClick: () => {
          rT || dT(!VT)
        },
        children: [(0, GT.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, GT.jsx)("img", {
            src: `/textures/games/classic/customGames/${wT}.png`,
            alt: wT
          })
        }), (0, GT.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, GT.jsx)("div", {
            className: "PluginCardTitle",
            children: oT(mT[wT])
          }), (0, GT.jsx)("div", {
            className: "PluginCardDescription",
            children: oT(WT[wT])
          })]
        }), (0, GT.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: oT(VT ? "general:on" : "general:off")
        })]
      })
    }
    const mT = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      WT = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37001: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      d: () => hT
    });
    var dT = NT(1501),
      yT = (NT(78), NT(1318)),
      rT = NT.n(yT),
      xT = NT(6587),
      YT = NT(425),
      GT = NT(1414),
      oT = NT(1513);

    function VT(TT) {
      let {
        value: wT,
        onChange: NT,
        showAll: yT,
        disabled: VT = !1
      } = TT;
      const {
        t: hT
      } = (0, GT.G)();
      return (0, oT.jsxs)("div", {
        className: rT()("BloxdForm GamemodeForm", {
          BasicOptions: !yT
        }),
        children: [(0, oT.jsx)("div", {
          className: "SectionTitle",
          children: hT("classic:defaultGamemode")
        }), (0, oT.jsx)(dT.d, {
          level: 2,
          className: "SectionBody",
          children: xT.F.map((TT => yT || (0, xT.A)(TT) ? (0, oT.jsx)("button", {
            type: "button",
            className: rT()("WorldGamemode", {
              Selected: wT === TT
            }),
            disabled: VT,
            onClick: () => {
              NT(TT)
            },
            style: {
              "--background-image": `url(${YT.m[TT]})`
            },
            children: YT.l[TT]
          }, TT) : null))
        })]
      })
    }

    function hT(TT) {
      let {
        mapTypes: wT,
        value: NT,
        onChange: yT,
        showAll: VT,
        disabled: hT = !1,
        children: mT
      } = TT;
      const {
        t: WT
      } = (0, GT.G)();
      return (0, oT.jsxs)("div", {
        className: rT()("BloxdForm MapTypeForm", {
          BasicOptions: !VT
        }),
        children: [(0, oT.jsx)("div", {
          className: "SectionTitle",
          children: WT("customLobby:mapType")
        }), (0, oT.jsx)(dT.d, {
          level: 2,
          className: "SectionBody",
          children: wT.map((TT => VT || (0, xT.C)(TT) ? (0, oT.jsx)("button", {
            type: "button",
            className: rT()("MapType", {
              Selected: NT === TT
            }),
            disabled: hT,
            onClick: () => {
              yT(TT)
            },
            style: {
              "--background-image": `url(${YT.h[TT]})`
            },
            children: YT.f[TT]
          }, TT) : null))
        }), mT]
      })
    }
  },
  7383: () => {},
  36984: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);