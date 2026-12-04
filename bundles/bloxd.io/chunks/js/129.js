export const id = 129;
export const ids = [129];
export const modules = {
  39202: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(5901),
      iF = IF(1490);

    function bF(FF) {
      let {
        locked: cF,
        children: IF
      } = FF;
      const KF = (0, AF.useRef)(null),
        bF = (0, uF.f)(KF, "y");
      return (0, iF.jsx)("div", {
        ref: KF,
        className: sF()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: bF.before,
          CreateCustomLobbyBodyMoreBelow: bF.after
        }),
        "data-pad-ignore": cF || void 0,
        children: IF
      })
    }
  },
  39452: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      showFirstWorldSetupPopup: () => BF
    });
    IF(6637), IF(39187);
    var KF = IF(5949),
      sF = IF(83),
      AF = IF(5910),
      uF = IF(1393),
      iF = IF(1590),
      bF = IF(39202),
      oF = IF(1625),
      rF = IF(6643),
      GF = IF(1714),
      kF = IF(2607),
      QF = IF(39197),
      YF = IF(5947),
      zF = IF(1490);

    function BF(FF) {
      const cF = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      iF.NotificationProvider.showCustomPopup({
        body: IF => (0, zF.jsx)(JF, {
          flow: cF,
          close: IF,
          ...FF
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          cF.requestClose("x")
        },
        dismiss: () => {
          cF.requestClose("back")
        },
        onClose: () => {
          cF.closed = !0, cF.requested || (0, YF.j)("none")
        }
      })
    }

    function JF(FF) {
      let {
        flow: cF,
        close: IF,
        onCreating: iF,
        onCreated: BF,
        onFailedClosed: JF,
        join: SF
      } = FF;
      const {
        t: VF
      } = (0, uF.F)(), [tF, RF] = (0, sF.useState)(KF.w), [pF, fF] = (0, sF.useState)(!1), [MF, eF] = (0, sF.useState)(!1), [DF, LF] = (0, sF.useState)(""), CF = (0, sF.useRef)(performance.now()), xF = (0, kF.c)();
      (0, sF.useEffect)((() => {
        (0, YF.o)()
      }), []);
      const aF = () => (performance.now() - CF.current) / 1e3,
        qF = FF => ({
          isEnabled: () => tF.plugins[FF],
          pR: cF => {
            (0, YF.k)({
              plugin: FF,
              enabled: cF
            }), RF({
              ...tF,
              plugins: {
                ...tF.plugins,
                [FF]: cF
              }
            })
          }
        }),
        PF = FF => {
          (0, YF.e)(FF, aF()), cF.requested = !0, eF(!0), iF(!0), LF(""), (0, YF.m)(tF), AF.e.createPersonalWorld(tF).then((FF => {
            iF(!1);
            const KF = BF(FF);
            !cF.closed && xF.current ? (IF(), SF(FF)) : KF || (0, YF.j)("SG")
          }), (FF => {
            if (console.error("Failed to create personal world:", FF), iF(!1), cF.requested = !1, cF.closed || !xF.current) return (0, YF.j)("none"), void JF(FF);
            LF(FF.message), eF(!1)
          }))
        };
      (0, sF.useLayoutEffect)((() => {
        cF.requestClose = FF => {
          if (cF.requested || DF) return (0, YF.e)(FF, aF()), void IF();
          PF(FF)
        }
      }));
      const TF = (0, YF.c)(tF, VF);
      return (0, zF.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, zF.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, zF.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: VF("homePage:myWorld")
          })
        }), (0, zF.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, zF.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: TF
          }), (0, zF.jsx)(GF.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: MF,
            onClick: () => {
              PF("play")
            },
            children: VF("general:play")
          }), DF && (0, zF.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: DF
          }), (0, zF.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": pF,
            disabled: MF,
            onClick: () => {
              pF || (0, YF.i)(), fF(!pF)
            },
            children: [VF("general:customize"), (0, zF.jsx)(oF.b, {
              name: pF ? "caret-up" : "caret-down"
            })]
          })]
        }), pF && (0, zF.jsx)(bF.b, {
          locked: MF,
          children: (0, zF.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, zF.jsx)(QF.d, {
              value: tF.defaultGamemode,
              onChange: FF => {
                (0, KF.A)(FF) && FF !== tF.defaultGamemode && ((0, YF.k)({
                  defaultGamemode: FF
                }), RF({
                  ...tF,
                  defaultGamemode: FF
                }))
              },
              showAll: !1,
              disabled: MF
            }), (0, zF.jsx)(QF.e, {
              mapTypes: KF.j,
              value: tF.mapType,
              onChange: FF => {
                (0, KF.E)(FF) && FF !== tF.mapType && ((0, YF.k)({
                  mapType: FF
                }), RF({
                  ...tF,
                  mapType: FF
                }))
              },
              showAll: !1,
              disabled: MF
            }), (0, zF.jsx)(rF.c, {
              callbacks: {
                dayNight: qF("dayNight"),
                fallDamage: qF("fallDamage"),
                survivalGuns: qF("survivalGuns")
              },
              disabled: MF,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  6643: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(5949),
      uF = IF(1393),
      iF = IF(1490);
    const bF = [...AF.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function oF(FF) {
      const {
        disabled: cF,
        hideWrapper: IF
      } = FF, {
        t: KF
      } = (0, uF.F)(), oF = FF.advancedMode ? bF.map((cF => [cF, FF.callbacks[cF]])) : AF.l.map((cF => [cF, FF.callbacks[cF]])), GF = (0, iF.jsx)("div", {
        className: sF()("PluginsGrid", {
          SectionBody: !IF
        }),
        children: oF.map((FF => {
          let [IF, KF] = FF;
          return (0, iF.jsx)(rF, {
            plugin: IF,
            callbacks: KF,
            disabled: cF
          }, IF)
        }))
      });
      return IF ? GF : (0, iF.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, iF.jsx)("div", {
          className: "SectionTitle",
          children: KF("worldBuilder:pluginsSection")
        }), GF]
      })
    }

    function rF(FF) {
      let {
        plugin: cF,
        callbacks: {
          isEnabled: IF,
          pR: KF
        },
        disabled: AF
      } = FF;
      const {
        t: bF
      } = (0, uF.F)(), oF = IF();
      return (0, iF.jsxs)("div", {
        className: sF()("PluginCard", {
          PluginCardEnabled: oF,
          PluginCardDisabledForm: AF
        }),
        "data-pad-focusable": !0,
        "aria-disabled": AF || void 0,
        onClick: () => {
          AF || KF(!oF)
        },
        children: [(0, iF.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, iF.jsx)("img", {
            src: `/textures/games/classic/customGames/${cF}.png`,
            alt: cF
          })
        }), (0, iF.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, iF.jsx)("div", {
            className: "PluginCardTitle",
            children: bF(GF[cF])
          }), (0, iF.jsx)("div", {
            className: "PluginCardDescription",
            children: bF(kF[cF])
          })]
        }), (0, iF.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: bF(oF ? "general:on" : "general:off")
        })]
      })
    }
    const GF = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      kF = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39197: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      e: () => rF
    });
    IF(83);
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(5949),
      uF = IF(440),
      iF = IF(1393),
      bF = IF(1490);

    function oF(FF) {
      let {
        value: cF,
        onChange: IF,
        showAll: KF,
        disabled: oF = !1
      } = FF;
      const {
        t: rF
      } = (0, iF.F)();
      return (0, bF.jsxs)("div", {
        className: sF()("BloxdForm GamemodeForm", {
          BasicOptions: !KF
        }),
        children: [(0, bF.jsx)("div", {
          className: "SectionTitle",
          children: rF("classic:defaultGamemode")
        }), (0, bF.jsx)("div", {
          className: "SectionBody",
          children: AF.I.map((FF => KF || (0, AF.A)(FF) ? (0, bF.jsx)("button", {
            type: "button",
            className: sF()("WorldGamemode", {
              Selected: cF === FF
            }),
            disabled: oF,
            onClick: () => {
              IF(FF)
            },
            style: {
              "--background-image": `url(${uF.x[FF]})`
            },
            children: uF.w[FF]
          }, FF) : null))
        })]
      })
    }

    function rF(FF) {
      let {
        mapTypes: cF,
        value: IF,
        onChange: KF,
        showAll: oF,
        disabled: rF = !1,
        children: GF
      } = FF;
      const {
        t: kF
      } = (0, iF.F)();
      return (0, bF.jsxs)("div", {
        className: sF()("BloxdForm MapTypeForm", {
          BasicOptions: !oF
        }),
        children: [(0, bF.jsx)("div", {
          className: "SectionTitle",
          children: kF("customLobby:mapType")
        }), (0, bF.jsx)("div", {
          className: "SectionBody",
          children: cF.map((FF => oF || (0, AF.E)(FF) ? (0, bF.jsx)("button", {
            type: "button",
            className: sF()("MapType", {
              Selected: IF === FF
            }),
            disabled: rF,
            onClick: () => {
              KF(FF)
            },
            style: {
              "--background-image": `url(${uF.p[FF]})`
            },
            children: uF.n[FF]
          }, FF) : null))
        }), GF]
      })
    }
  },
  6637: () => {},
  39187: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);