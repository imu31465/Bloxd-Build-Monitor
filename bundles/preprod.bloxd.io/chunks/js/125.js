export const id = 125;
export const ids = [125];
export const modules = {
  38677: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(5738),
      tF = pF(1429);

    function KF(FF) {
      let {
        locked: jF,
        children: pF
      } = FF;
      const HF = (0, vF.useRef)(null),
        KF = (0, WF.d)(HF, "y");
      return (0, tF.jsx)("div", {
        ref: HF,
        className: oF()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: KF.before,
          CreateCustomLobbyBodyMoreBelow: KF.after
        }),
        "data-pad-ignore": jF || void 0,
        children: pF
      })
    }
  },
  38834: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      showFirstWorldSetupPopup: () => sF
    });
    pF(6207), pF(38670);
    var HF = pF(5785),
      oF = pF(51),
      vF = pF(5744),
      WF = pF(1314),
      tF = pF(1571),
      KF = pF(38677),
      zF = pF(6209),
      CF = pF(1665),
      qF = pF(5120),
      gF = pF(38674),
      iF = pF(5776),
      lF = pF(1429);

    function sF(FF) {
      const jF = {
        requested: !1,
        closed: !1
      };
      tF.NotificationProvider.showCustomPopup({
        body: pF => (0, lF.jsx)(ZF, {
          flow: jF,
          close: pF,
          ...FF
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          jF.closed = !0, jF.requested || (0, iF.c)()
        }
      })
    }

    function ZF(FF) {
      let {
        flow: jF,
        close: pF,
        onCreating: tF,
        onCreated: sF,
        onFailedClosed: ZF,
        join: yF
      } = FF;
      const {
        t: JF
      } = (0, WF.C)(), [RF, DF] = (0, oF.useState)(HF.r), [hF, bF] = (0, oF.useState)(!1), [OF, YF] = (0, oF.useState)(""), XF = (0, qF.b)();
      (0, oF.useEffect)((() => {
        (0, iF.i)()
      }), []);
      const QF = FF => ({
        isEnabled: () => RF.plugins[FF],
        gR: jF => {
          (0, iF.e)({
            plugin: FF,
            enabled: jF
          }), DF({
            ...RF,
            plugins: {
              ...RF.plugins,
              [FF]: jF
            }
          })
        }
      });
      return (0, lF.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, lF.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, lF.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: JF("homePage:myWorld")
          })
        }), (0, lF.jsx)(KF.e, {
          locked: hF,
          children: (0, lF.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, lF.jsx)(gF.d, {
              value: RF.defaultGamemode,
              onChange: FF => {
                (0, HF.v)(FF) && FF !== RF.defaultGamemode && ((0, iF.e)({
                  defaultGamemode: FF
                }), DF({
                  ...RF,
                  defaultGamemode: FF
                }))
              },
              showAll: !1,
              disabled: hF
            }), (0, lF.jsx)(gF.f, {
              mapTypes: HF.f,
              value: RF.mapType,
              onChange: FF => {
                (0, HF.w)(FF) && FF !== RF.mapType && ((0, iF.e)({
                  mapType: FF
                }), DF({
                  ...RF,
                  mapType: FF
                }))
              },
              showAll: !1,
              disabled: hF
            }), (0, lF.jsx)(zF.e, {
              callbacks: {
                dayNight: QF("dayNight"),
                fallDamage: QF("fallDamage"),
                survivalGuns: QF("survivalGuns")
              },
              disabled: hF,
              advancedMode: !1
            })]
          })
        }), (0, lF.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, lF.jsx)(CF.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: hF,
            onClick: () => {
              jF.requested = !0, bF(!0), tF(!0), YF(""), (0, iF.f)(RF), vF.c.createPersonalWorld(RF).then((FF => {
                tF(!1);
                const HF = sF(FF);
                !jF.closed && XF.current ? (pF(), yF(FF)) : HF || (0, iF.c)()
              }), (FF => {
                if (console.error("Failed to create personal world:", FF), tF(!1), jF.requested = !1, jF.closed || !XF.current) return (0, iF.c)(), void ZF(FF);
                YF(FF.message), bF(!1)
              }))
            },
            children: JF("general:play")
          }), OF && (0, lF.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: OF
          })]
        })]
      })
    }
  },
  6209: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => zF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(5785),
      WF = pF(1314),
      tF = pF(1429);
    const KF = [...vF.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function zF(FF) {
      const {
        disabled: jF,
        hideWrapper: pF
      } = FF, {
        t: HF
      } = (0, WF.C)(), zF = FF.advancedMode ? KF.map((jF => [jF, FF.callbacks[jF]])) : vF.i.map((jF => [jF, FF.callbacks[jF]])), qF = (0, tF.jsx)("div", {
        className: oF()("PluginsGrid", {
          SectionBody: !pF
        }),
        children: zF.map((FF => {
          let [pF, HF] = FF;
          return (0, tF.jsx)(CF, {
            plugin: pF,
            callbacks: HF,
            disabled: jF
          }, pF)
        }))
      });
      return pF ? qF : (0, tF.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, tF.jsx)("div", {
          className: "SectionTitle",
          children: HF("worldBuilder:pluginsSection")
        }), qF]
      })
    }

    function CF(FF) {
      let {
        plugin: jF,
        callbacks: {
          isEnabled: pF,
          gR: HF
        },
        disabled: vF
      } = FF;
      const {
        t: KF
      } = (0, WF.C)(), zF = pF();
      return (0, tF.jsxs)("div", {
        className: oF()("PluginCard", {
          PluginCardEnabled: zF,
          PluginCardDisabledForm: vF
        }),
        "data-pad-focusable": !0,
        "aria-disabled": vF || void 0,
        onClick: () => {
          vF || HF(!zF)
        },
        children: [(0, tF.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, tF.jsx)("img", {
            src: `/textures/games/classic/customGames/${jF}.png`,
            alt: jF
          })
        }), (0, tF.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, tF.jsx)("div", {
            className: "PluginCardTitle",
            children: KF(qF[jF])
          }), (0, tF.jsx)("div", {
            className: "PluginCardDescription",
            children: KF(gF[jF])
          })]
        }), (0, tF.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: KF(zF ? "general:on" : "general:off")
        })]
      })
    }
    const qF = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      gF = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38674: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      f: () => CF
    });
    pF(51);
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(5785),
      WF = pF(344),
      tF = pF(1314),
      KF = pF(1429);

    function zF(FF) {
      let {
        value: jF,
        onChange: pF,
        showAll: HF,
        disabled: zF = !1
      } = FF;
      const {
        t: CF
      } = (0, tF.C)();
      return (0, KF.jsxs)("div", {
        className: oF()("BloxdForm GamemodeForm", {
          BasicOptions: !HF
        }),
        children: [(0, KF.jsx)("div", {
          className: "SectionTitle",
          children: CF("classic:defaultGamemode")
        }), (0, KF.jsx)("div", {
          className: "SectionBody",
          children: vF.B.map((FF => HF || (0, vF.v)(FF) ? (0, KF.jsx)("button", {
            type: "button",
            className: oF()("WorldGamemode", {
              Selected: jF === FF
            }),
            disabled: zF,
            onClick: () => {
              pF(FF)
            },
            style: {
              "--background-image": `url(${WF.y[FF]})`
            },
            children: WF.w[FF]
          }, FF) : null))
        })]
      })
    }

    function CF(FF) {
      let {
        mapTypes: jF,
        value: pF,
        onChange: HF,
        showAll: zF,
        disabled: CF = !1,
        children: qF
      } = FF;
      const {
        t: gF
      } = (0, tF.C)();
      return (0, KF.jsxs)("div", {
        className: oF()("BloxdForm MapTypeForm", {
          BasicOptions: !zF
        }),
        children: [(0, KF.jsx)("div", {
          className: "SectionTitle",
          children: gF("customLobby:mapType")
        }), (0, KF.jsx)("div", {
          className: "SectionBody",
          children: jF.map((FF => zF || (0, vF.w)(FF) ? (0, KF.jsx)("button", {
            type: "button",
            className: oF()("MapType", {
              Selected: pF === FF
            }),
            disabled: CF,
            onClick: () => {
              HF(FF)
            },
            style: {
              "--background-image": `url(${WF.o[FF]})`
            },
            children: WF.l[FF]
          }, FF) : null))
        }), qF]
      })
    }
  },
  6207: () => {},
  38670: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);