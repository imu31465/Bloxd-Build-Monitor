export const id = 143;
export const ids = [143];
export const modules = {
  37490: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(6556),
      dO = EO(1265);

    function BO(OO) {
      let {
        locked: yO,
        children: EO
      } = OO;
      const kO = (0, zO.useRef)(null),
        BO = (0, nO.f)(kO, "y");
      return (0, dO.jsx)("div", {
        ref: kO,
        className: LO()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: BO.before,
          CreateCustomLobbyBodyMoreBelow: BO.after
        }),
        "data-pad-ignore": yO || void 0,
        children: EO
      })
    }
  },
  41041: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      showFirstWorldSetupV2Popup: () => bO
    });
    EO(7405), EO(37472);
    var kO = EO(6594),
      LO = EO(58),
      zO = EO(2854),
      nO = EO(1358),
      dO = EO(1631),
      BO = EO(37490),
      HO = EO(7413),
      QO = EO(1768),
      hO = EO(1461),
      VO = EO(2762),
      tO = EO(37483),
      gO = EO(6588),
      wO = EO(1265);

    function bO(OO) {
      const yO = {
        requested: !1,
        closed: !1
      };
      dO.NotificationProvider.showCustomPopup({
        body: EO => (0, wO.jsx)(DO, {
          flow: yO,
          close: EO,
          ...OO
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          yO.closed = !0, yO.requested || (0, gO.l)("none")
        }
      })
    }

    function DO(OO) {
      let {
        flow: yO,
        close: EO,
        onCreating: dO,
        onCreated: bO,
        onFailedClosed: DO,
        join: UO
      } = OO;
      const {
        t: RO
      } = (0, nO.B)(), [KO, cO] = (0, LO.useState)(kO.t), [FO, fO] = (0, LO.useState)(!1), [GO, ZO] = (0, LO.useState)(""), vO = (0, VO.e)();
      (0, LO.useEffect)((() => {
        (0, gO.q)()
      }), []);
      const JO = OO => ({
        isEnabled: () => KO.plugins[OO],
        JF: yO => {
          (0, gO.n)({
            plugin: OO,
            enabled: yO
          }), cO({
            ...KO,
            plugins: {
              ...KO.plugins,
              [OO]: yO
            }
          })
        }
      });
      return (0, wO.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, wO.jsx)(hO.c, {
          children: RO("homePage:myWorld")
        }), (0, wO.jsx)(BO.b, {
          locked: FO,
          children: (0, wO.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, wO.jsx)(tO.d, {
              value: KO.defaultGamemode,
              onChange: OO => {
                (0, kO.u)(OO) && OO !== KO.defaultGamemode && ((0, gO.n)({
                  defaultGamemode: OO
                }), cO({
                  ...KO,
                  defaultGamemode: OO
                }))
              },
              showAll: !1,
              disabled: FO
            }), (0, wO.jsx)(tO.h, {
              mapTypes: kO.i,
              value: KO.mapType,
              onChange: OO => {
                (0, kO.w)(OO) && OO !== KO.mapType && ((0, gO.n)({
                  mapType: OO
                }), cO({
                  ...KO,
                  mapType: OO
                }))
              },
              showAll: !1,
              disabled: FO
            }), (0, wO.jsx)(HO.b, {
              callbacks: {
                dayNight: JO("dayNight"),
                fallDamage: JO("fallDamage"),
                survivalGuns: JO("survivalGuns")
              },
              disabled: FO,
              advancedMode: !1
            })]
          })
        }), (0, wO.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, wO.jsx)(QO.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: FO,
            onClick: () => {
              yO.requested = !0, fO(!0), dO(!0), ZO(""), (0, gO.o)(KO), zO.b.createPersonalWorld(KO).then((OO => {
                dO(!1);
                const kO = bO(OO);
                !yO.closed && vO.current ? (EO(), UO(OO)) : kO || (0, gO.l)("hh")
              }), (OO => {
                if (console.error("Failed to create personal world:", OO), dO(!1), yO.requested = !1, yO.closed || !vO.current) return (0, gO.l)("none"), void DO(OO);
                ZO(OO.message), fO(!1)
              }))
            },
            children: RO("general:play")
          }), GO && (0, wO.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: GO
          })]
        })]
      })
    }
  },
  7413: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(6594),
      nO = EO(1358),
      dO = EO(1431),
      BO = EO(1265);
    const HO = [...zO.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function QO(OO) {
      const {
        disabled: yO,
        hideWrapper: EO
      } = OO, {
        t: kO
      } = (0, nO.B)(), LO = (OO.advancedMode ? HO.map((yO => [yO, OO.callbacks[yO]])) : zO.k.map((yO => [yO, OO.callbacks[yO]]))).map((OO => {
        let [EO, kO] = OO;
        return (0, BO.jsx)(hO, {
          plugin: EO,
          callbacks: kO,
          disabled: yO
        }, EO)
      }));
      return EO ? (0, BO.jsx)("div", {
        className: "PluginsGrid",
        children: LO
      }) : (0, BO.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, BO.jsx)("div", {
          className: "SectionTitle",
          children: kO("worldBuilder:pluginsSection")
        }), (0, BO.jsx)(dO.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: LO
        })]
      })
    }

    function hO(OO) {
      let {
        plugin: yO,
        callbacks: {
          isEnabled: EO,
          JF: kO
        },
        disabled: zO
      } = OO;
      const {
        t: HO
      } = (0, nO.B)(), QO = EO();
      return (0, BO.jsxs)(dO.b, {
        level: 2,
        className: LO()("PluginCard", {
          PluginCardEnabled: QO,
          PluginCardDisabledForm: zO
        }),
        "data-pad-focusable": !0,
        "aria-disabled": zO || void 0,
        onClick: () => {
          zO || kO(!QO)
        },
        children: [(0, BO.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, BO.jsx)("img", {
            src: `/textures/games/classic/customGames/${yO}.png`,
            alt: yO
          })
        }), (0, BO.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, BO.jsx)("div", {
            className: "PluginCardTitle",
            children: HO(VO[yO])
          }), (0, BO.jsx)("div", {
            className: "PluginCardDescription",
            children: HO(tO[yO])
          })]
        }), (0, BO.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: HO(QO ? "general:on" : "general:off")
        })]
      })
    }
    const VO = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      tO = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37483: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => hO
    });
    var kO = EO(1431),
      LO = (EO(58), EO(1230)),
      zO = EO.n(LO),
      nO = EO(6594),
      dO = EO(399),
      BO = EO(1358),
      HO = EO(1265);

    function QO(OO) {
      let {
        value: yO,
        onChange: EO,
        showAll: LO,
        disabled: QO = !1
      } = OO;
      const {
        t: hO
      } = (0, BO.B)();
      return (0, HO.jsxs)("div", {
        className: zO()("BloxdForm GamemodeForm", {
          BasicOptions: !LO
        }),
        children: [(0, HO.jsx)("div", {
          className: "SectionTitle",
          children: hO("classic:defaultGamemode")
        }), (0, HO.jsx)(kO.b, {
          level: 2,
          className: "SectionBody",
          children: nO.D.map((OO => LO || (0, nO.u)(OO) ? (0, HO.jsx)("button", {
            type: "button",
            className: zO()("WorldGamemode", {
              Selected: yO === OO
            }),
            disabled: QO,
            onClick: () => {
              EO(OO)
            },
            style: {
              "--background-image": `url(${dO.t[OO]})`
            },
            children: dO.q[OO]
          }, OO) : null))
        })]
      })
    }

    function hO(OO) {
      let {
        mapTypes: yO,
        value: EO,
        onChange: LO,
        showAll: QO,
        disabled: hO = !1,
        children: VO
      } = OO;
      const {
        t: tO
      } = (0, BO.B)();
      return (0, HO.jsxs)("div", {
        className: zO()("BloxdForm MapTypeForm", {
          BasicOptions: !QO
        }),
        children: [(0, HO.jsx)("div", {
          className: "SectionTitle",
          children: tO("customLobby:mapType")
        }), (0, HO.jsx)(kO.b, {
          level: 2,
          className: "SectionBody",
          children: yO.map((OO => QO || (0, nO.w)(OO) ? (0, HO.jsx)("button", {
            type: "button",
            className: zO()("MapType", {
              Selected: EO === OO
            }),
            disabled: hO,
            onClick: () => {
              LO(OO)
            },
            style: {
              "--background-image": `url(${dO.k[OO]})`
            },
            children: dO.i[OO]
          }, OO) : null))
        }), VO]
      })
    }
  },
  7405: () => {},
  37472: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);