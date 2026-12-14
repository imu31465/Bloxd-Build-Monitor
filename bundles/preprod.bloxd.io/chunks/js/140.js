export const id = 140;
export const ids = [140];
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
  40135: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      showFirstWorldSetupV2Popup: () => RT
    });
    NT(7383), NT(36984);
    var dT = NT(6587),
      yT = NT(78),
      rT = NT(2918),
      xT = NT(1414),
      YT = NT(1720),
      GT = NT(37007),
      oT = NT(7387),
      VT = NT(1828),
      hT = NT(1535),
      mT = NT(2820),
      WT = NT(37001),
      BT = NT(6579),
      FT = NT(1513);

    function RT(TT) {
      const wT = {
        requested: !1,
        closed: !1
      };
      YT.NotificationProvider.showCustomPopup({
        body: NT => (0, FT.jsx)(ST, {
          flow: wT,
          close: NT,
          ...TT
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          wT.closed = !0, wT.requested || (0, BT.m)("none")
        }
      })
    }

    function ST(TT) {
      let {
        flow: wT,
        close: NT,
        onCreating: YT,
        onCreated: RT,
        onFailedClosed: ST,
        join: AT
      } = TT;
      const {
        t: DT
      } = (0, xT.G)(), [MT, uT] = (0, yT.useState)(dT.w), [fT, kT] = (0, yT.useState)(!1), [XT, UT] = (0, yT.useState)(""), lT = (0, mT.c)();
      (0, yT.useEffect)((() => {
        (0, BT.q)()
      }), []);
      const bT = TT => ({
        isEnabled: () => MT.plugins[TT],
        PU: wT => {
          (0, BT.o)({
            plugin: TT,
            enabled: wT
          }), uT({
            ...MT,
            plugins: {
              ...MT.plugins,
              [TT]: wT
            }
          })
        }
      });
      return (0, FT.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, FT.jsx)(hT.b, {
          children: DT("homePage:myWorld")
        }), (0, FT.jsx)(GT.e, {
          locked: fT,
          children: (0, FT.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, FT.jsx)(WT.c, {
              value: MT.defaultGamemode,
              onChange: TT => {
                (0, dT.A)(TT) && TT !== MT.defaultGamemode && ((0, BT.o)({
                  defaultGamemode: TT
                }), uT({
                  ...MT,
                  defaultGamemode: TT
                }))
              },
              showAll: !1,
              disabled: fT
            }), (0, FT.jsx)(WT.d, {
              mapTypes: dT.j,
              value: MT.mapType,
              onChange: TT => {
                (0, dT.C)(TT) && TT !== MT.mapType && ((0, BT.o)({
                  mapType: TT
                }), uT({
                  ...MT,
                  mapType: TT
                }))
              },
              showAll: !1,
              disabled: fT
            }), (0, FT.jsx)(oT.e, {
              callbacks: {
                dayNight: bT("dayNight"),
                fallDamage: bT("fallDamage"),
                survivalGuns: bT("survivalGuns")
              },
              disabled: fT,
              advancedMode: !1
            })]
          })
        }), (0, FT.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, FT.jsx)(VT.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: fT,
            onClick: () => {
              wT.requested = !0, kT(!0), YT(!0), UT(""), (0, BT.p)(MT), rT.d.createPersonalWorld(MT).then((TT => {
                YT(!1);
                const dT = RT(TT);
                !wT.closed && lT.current ? (NT(), AT(TT)) : dT || (0, BT.m)("gh")
              }), (TT => {
                if (console.error("Failed to create personal world:", TT), YT(!1), wT.requested = !1, wT.closed || !lT.current) return (0, BT.m)("none"), void ST(TT);
                UT(TT.message), kT(!1)
              }))
            },
            children: DT("general:play")
          }), XT && (0, FT.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: XT
          })]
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