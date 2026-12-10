export const id = 134;
export const ids = [134];
export const modules = {
  37147: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(77),
      uN = eN(6550),
      KN = eN(1521);

    function HN(NN) {
      let {
        locked: nN,
        children: eN
      } = NN;
      const tN = (0, VN.useRef)(null),
        HN = (0, uN.g)(tN, "y");
      return (0, KN.jsx)("div", {
        ref: tN,
        className: ON()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: HN.before,
          CreateCustomLobbyBodyMoreBelow: HN.after
        }),
        "data-pad-ignore": nN || void 0,
        children: eN
      })
    }
  },
  40444: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      showFirstWorldSetupPopup: () => TN
    });
    eN(7356), eN(37132);
    var tN = eN(6586),
      ON = eN(77),
      VN = eN(2840),
      uN = eN(1441),
      KN = eN(1666),
      HN = eN(37147),
      FN = eN(1709),
      fN = eN(7362),
      rN = eN(1797),
      dN = eN(2757),
      LN = eN(37144),
      BN = eN(6582),
      jN = eN(1521);

    function TN(NN) {
      const nN = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      KN.NotificationProvider.showCustomPopup({
        body: eN => (0, jN.jsx)(hN, {
          flow: nN,
          close: eN,
          ...NN
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          nN.requestClose("x")
        },
        dismiss: () => {
          nN.requestClose("back")
        },
        onClose: () => {
          nN.closed = !0, nN.requested || (0, BN.l)("none")
        }
      })
    }

    function hN(NN) {
      let {
        flow: nN,
        close: eN,
        onCreating: KN,
        onCreated: TN,
        onFailedClosed: hN,
        join: RN
      } = NN;
      const {
        t: XN
      } = (0, uN.D)(), [YN, gN] = (0, ON.useState)(tN.n), [JN, iN] = (0, ON.useState)(!1), [wN, ZN] = (0, ON.useState)(!1), [bN, GN] = (0, ON.useState)(""), sN = (0, ON.useRef)(performance.now()), cN = (0, dN.e)();
      (0, ON.useEffect)((() => {
        (0, BN.t)()
      }), []);
      const oN = () => (performance.now() - sN.current) / 1e3,
        yN = NN => ({
          isEnabled: () => YN.plugins[NN],
          bJ: nN => {
            (0, BN.p)({
              plugin: NN,
              enabled: nN
            }), gN({
              ...YN,
              plugins: {
                ...YN.plugins,
                [NN]: nN
              }
            })
          }
        }),
        CN = NN => {
          (0, BN.g)(NN, oN()), nN.requested = !0, ZN(!0), KN(!0), GN(""), (0, BN.q)(YN), VN.d.createPersonalWorld(YN).then((NN => {
            KN(!1);
            const tN = TN(NN);
            !nN.closed && cN.current ? (eN(), RN(NN)) : tN || (0, BN.l)("jr")
          }), (NN => {
            if (console.error("Failed to create personal world:", NN), KN(!1), nN.requested = !1, nN.closed || !cN.current) return (0, BN.l)("none"), void hN(NN);
            GN(NN.message), ZN(!1)
          }))
        };
      (0, ON.useLayoutEffect)((() => {
        nN.requestClose = NN => {
          if (nN.requested || bN) return (0, BN.g)(NN, oN()), void eN();
          CN(NN)
        }
      }));
      const MN = (0, BN.e)(YN, XN);
      return (0, jN.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, jN.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, jN.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: XN("homePage:myWorld")
          })
        }), (0, jN.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, jN.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: MN
          }), (0, jN.jsx)(rN.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: wN,
            onClick: () => {
              CN("play")
            },
            children: XN("general:play")
          }), bN && (0, jN.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: bN
          }), (0, jN.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": JN,
            disabled: wN,
            onClick: () => {
              JN || (0, BN.h)(), iN(!JN)
            },
            children: [XN("general:customize"), (0, jN.jsx)(FN.d, {
              name: JN ? "caret-up" : "caret-down"
            })]
          })]
        }), JN && (0, jN.jsx)(HN.d, {
          locked: wN,
          children: (0, jN.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, jN.jsx)(LN.e, {
              value: YN.defaultGamemode,
              onChange: NN => {
                (0, tN.q)(NN) && NN !== YN.defaultGamemode && ((0, BN.p)({
                  defaultGamemode: NN
                }), gN({
                  ...YN,
                  defaultGamemode: NN
                }))
              },
              showAll: !1,
              disabled: wN
            }), (0, jN.jsx)(LN.i, {
              mapTypes: tN.f,
              value: YN.mapType,
              onChange: NN => {
                (0, tN.r)(NN) && NN !== YN.mapType && ((0, BN.p)({
                  mapType: NN
                }), gN({
                  ...YN,
                  mapType: NN
                }))
              },
              showAll: !1,
              disabled: wN
            }), (0, jN.jsx)(fN.e, {
              callbacks: {
                dayNight: yN("dayNight"),
                fallDamage: yN("fallDamage"),
                survivalGuns: yN("survivalGuns")
              },
              disabled: wN,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7362: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(6586),
      uN = eN(1441),
      KN = eN(1521);
    const HN = [...VN.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function FN(NN) {
      const {
        disabled: nN,
        hideWrapper: eN
      } = NN, {
        t: tN
      } = (0, uN.D)(), FN = NN.advancedMode ? HN.map((nN => [nN, NN.callbacks[nN]])) : VN.g.map((nN => [nN, NN.callbacks[nN]])), rN = (0, KN.jsx)("div", {
        className: ON()("PluginsGrid", {
          SectionBody: !eN
        }),
        children: FN.map((NN => {
          let [eN, tN] = NN;
          return (0, KN.jsx)(fN, {
            plugin: eN,
            callbacks: tN,
            disabled: nN
          }, eN)
        }))
      });
      return eN ? rN : (0, KN.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, KN.jsx)("div", {
          className: "SectionTitle",
          children: tN("worldBuilder:pluginsSection")
        }), rN]
      })
    }

    function fN(NN) {
      let {
        plugin: nN,
        callbacks: {
          isEnabled: eN,
          bJ: tN
        },
        disabled: VN
      } = NN;
      const {
        t: HN
      } = (0, uN.D)(), FN = eN();
      return (0, KN.jsxs)("div", {
        className: ON()("PluginCard", {
          PluginCardEnabled: FN,
          PluginCardDisabledForm: VN
        }),
        "data-pad-focusable": !0,
        "aria-disabled": VN || void 0,
        onClick: () => {
          VN || tN(!FN)
        },
        children: [(0, KN.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, KN.jsx)("img", {
            src: `/textures/games/classic/customGames/${nN}.png`,
            alt: nN
          })
        }), (0, KN.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, KN.jsx)("div", {
            className: "PluginCardTitle",
            children: HN(rN[nN])
          }), (0, KN.jsx)("div", {
            className: "PluginCardDescription",
            children: HN(dN[nN])
          })]
        }), (0, KN.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: HN(FN ? "general:on" : "general:off")
        })]
      })
    }
    const rN = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      dN = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37144: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      i: () => fN
    });
    eN(77);
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(6586),
      uN = eN(435),
      KN = eN(1441),
      HN = eN(1521);

    function FN(NN) {
      let {
        value: nN,
        onChange: eN,
        showAll: tN,
        disabled: FN = !1
      } = NN;
      const {
        t: fN
      } = (0, KN.D)();
      return (0, HN.jsxs)("div", {
        className: ON()("BloxdForm GamemodeForm", {
          BasicOptions: !tN
        }),
        children: [(0, HN.jsx)("div", {
          className: "SectionTitle",
          children: fN("classic:defaultGamemode")
        }), (0, HN.jsx)("div", {
          className: "SectionBody",
          children: VN.w.map((NN => tN || (0, VN.q)(NN) ? (0, HN.jsx)("button", {
            type: "button",
            className: ON()("WorldGamemode", {
              Selected: nN === NN
            }),
            disabled: FN,
            onClick: () => {
              eN(NN)
            },
            style: {
              "--background-image": `url(${uN.t[NN]})`
            },
            children: uN.s[NN]
          }, NN) : null))
        })]
      })
    }

    function fN(NN) {
      let {
        mapTypes: nN,
        value: eN,
        onChange: tN,
        showAll: FN,
        disabled: fN = !1,
        children: rN
      } = NN;
      const {
        t: dN
      } = (0, KN.D)();
      return (0, HN.jsxs)("div", {
        className: ON()("BloxdForm MapTypeForm", {
          BasicOptions: !FN
        }),
        children: [(0, HN.jsx)("div", {
          className: "SectionTitle",
          children: dN("customLobby:mapType")
        }), (0, HN.jsx)("div", {
          className: "SectionBody",
          children: nN.map((NN => FN || (0, VN.r)(NN) ? (0, HN.jsx)("button", {
            type: "button",
            className: ON()("MapType", {
              Selected: eN === NN
            }),
            disabled: fN,
            onClick: () => {
              tN(NN)
            },
            style: {
              "--background-image": `url(${uN.l[NN]})`
            },
            children: uN.k[NN]
          }, NN) : null))
        }), rN]
      })
    }
  },
  7356: () => {},
  37132: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);