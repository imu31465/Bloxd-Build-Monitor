export const id = 133;
export const ids = [133];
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
  40439: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      showFirstWorldSetupV2Popup: () => jN
    });
    eN(7356), eN(37132);
    var tN = eN(6586),
      ON = eN(77),
      VN = eN(2840),
      uN = eN(1441),
      KN = eN(1666),
      HN = eN(37147),
      FN = eN(7362),
      fN = eN(1797),
      rN = eN(2757),
      dN = eN(37144),
      LN = eN(6582),
      BN = eN(1521);

    function jN(NN) {
      const nN = {
        requested: !1,
        closed: !1
      };
      KN.NotificationProvider.showCustomPopup({
        body: eN => (0, BN.jsx)(TN, {
          flow: nN,
          close: eN,
          ...NN
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          nN.closed = !0, nN.requested || (0, LN.l)("none")
        }
      })
    }

    function TN(NN) {
      let {
        flow: nN,
        close: eN,
        onCreating: KN,
        onCreated: jN,
        onFailedClosed: TN,
        join: hN
      } = NN;
      const {
        t: RN
      } = (0, uN.D)(), [XN, YN] = (0, ON.useState)(tN.n), [gN, JN] = (0, ON.useState)(!1), [iN, wN] = (0, ON.useState)(""), ZN = (0, rN.e)();
      (0, ON.useEffect)((() => {
        (0, LN.t)()
      }), []);
      const bN = NN => ({
        isEnabled: () => XN.plugins[NN],
        bJ: nN => {
          (0, LN.p)({
            plugin: NN,
            enabled: nN
          }), YN({
            ...XN,
            plugins: {
              ...XN.plugins,
              [NN]: nN
            }
          })
        }
      });
      return (0, BN.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, BN.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, BN.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: RN("homePage:myWorld")
          })
        }), (0, BN.jsx)(HN.d, {
          locked: gN,
          children: (0, BN.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, BN.jsx)(dN.e, {
              value: XN.defaultGamemode,
              onChange: NN => {
                (0, tN.q)(NN) && NN !== XN.defaultGamemode && ((0, LN.p)({
                  defaultGamemode: NN
                }), YN({
                  ...XN,
                  defaultGamemode: NN
                }))
              },
              showAll: !1,
              disabled: gN
            }), (0, BN.jsx)(dN.i, {
              mapTypes: tN.f,
              value: XN.mapType,
              onChange: NN => {
                (0, tN.r)(NN) && NN !== XN.mapType && ((0, LN.p)({
                  mapType: NN
                }), YN({
                  ...XN,
                  mapType: NN
                }))
              },
              showAll: !1,
              disabled: gN
            }), (0, BN.jsx)(FN.e, {
              callbacks: {
                dayNight: bN("dayNight"),
                fallDamage: bN("fallDamage"),
                survivalGuns: bN("survivalGuns")
              },
              disabled: gN,
              advancedMode: !1
            })]
          })
        }), (0, BN.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, BN.jsx)(fN.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: gN,
            onClick: () => {
              nN.requested = !0, JN(!0), KN(!0), wN(""), (0, LN.q)(XN), VN.d.createPersonalWorld(XN).then((NN => {
                KN(!1);
                const tN = jN(NN);
                !nN.closed && ZN.current ? (eN(), hN(NN)) : tN || (0, LN.l)("jr")
              }), (NN => {
                if (console.error("Failed to create personal world:", NN), KN(!1), nN.requested = !1, nN.closed || !ZN.current) return (0, LN.l)("none"), void TN(NN);
                wN(NN.message), JN(!1)
              }))
            },
            children: RN("general:play")
          }), iN && (0, BN.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: iN
          })]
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