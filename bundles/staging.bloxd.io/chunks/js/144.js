export const id = 144;
export const ids = [144];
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
  41050: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      showFirstWorldSetupPopup: () => DO
    });
    EO(7405), EO(37472);
    var kO = EO(6594),
      LO = EO(58),
      zO = EO(2854),
      nO = EO(1358),
      dO = EO(1631),
      BO = EO(37490),
      HO = EO(1674),
      QO = EO(7413),
      hO = EO(1768),
      VO = EO(1461),
      tO = EO(2762),
      gO = EO(37483),
      wO = EO(6588),
      bO = EO(1265);

    function DO(OO) {
      const yO = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      dO.NotificationProvider.showCustomPopup({
        body: EO => (0, bO.jsx)(UO, {
          flow: yO,
          close: EO,
          ...OO
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          yO.requestClose("x")
        },
        dismiss: () => {
          yO.requestClose("back")
        },
        onClose: () => {
          yO.closed = !0, yO.requested || (0, wO.l)("none")
        }
      })
    }

    function UO(OO) {
      let {
        flow: yO,
        close: EO,
        onCreating: dO,
        onCreated: DO,
        onFailedClosed: UO,
        join: RO
      } = OO;
      const {
        t: KO
      } = (0, nO.B)(), [cO, FO] = (0, LO.useState)(kO.t), [fO, GO] = (0, LO.useState)(!1), [ZO, vO] = (0, LO.useState)(!1), [JO, pO] = (0, LO.useState)(""), mO = (0, LO.useRef)(performance.now()), jO = (0, tO.e)();
      (0, LO.useEffect)((() => {
        (0, wO.q)()
      }), []);
      const sO = () => (performance.now() - mO.current) / 1e3,
        oO = OO => ({
          isEnabled: () => cO.plugins[OO],
          JF: yO => {
            (0, wO.n)({
              plugin: OO,
              enabled: yO
            }), FO({
              ...cO,
              plugins: {
                ...cO.plugins,
                [OO]: yO
              }
            })
          }
        }),
        iO = OO => {
          (0, wO.g)(OO, sO()), yO.requested = !0, vO(!0), dO(!0), pO(""), (0, wO.o)(cO), zO.b.createPersonalWorld(cO).then((OO => {
            dO(!1);
            const kO = DO(OO);
            !yO.closed && jO.current ? (EO(), RO(OO)) : kO || (0, wO.l)("hh")
          }), (OO => {
            if (console.error("Failed to create personal world:", OO), dO(!1), yO.requested = !1, yO.closed || !jO.current) return (0, wO.l)("none"), void UO(OO);
            pO(OO.message), vO(!1)
          }))
        };
      (0, LO.useLayoutEffect)((() => {
        yO.requestClose = OO => {
          if (yO.requested || JO) return (0, wO.g)(OO, sO()), void EO();
          iO(OO)
        }
      }));
      const lO = (0, wO.f)(cO, KO);
      return (0, bO.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, bO.jsx)(VO.c, {
          children: KO("homePage:myWorld")
        }), (0, bO.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, bO.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: lO
          }), (0, bO.jsx)(hO.j, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: ZO,
            onClick: () => {
              iO("play")
            },
            children: KO("general:play")
          }), JO && (0, bO.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: JO
          }), (0, bO.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": fO,
            disabled: ZO,
            onClick: () => {
              fO || (0, wO.i)(), GO(!fO)
            },
            children: [KO("general:customize"), (0, bO.jsx)(HO.c, {
              name: fO ? "caret-up" : "caret-down"
            })]
          })]
        }), fO && (0, bO.jsx)(BO.b, {
          locked: ZO,
          children: (0, bO.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, bO.jsx)(gO.d, {
              value: cO.defaultGamemode,
              onChange: OO => {
                (0, kO.u)(OO) && OO !== cO.defaultGamemode && ((0, wO.n)({
                  defaultGamemode: OO
                }), FO({
                  ...cO,
                  defaultGamemode: OO
                }))
              },
              showAll: !1,
              disabled: ZO
            }), (0, bO.jsx)(gO.h, {
              mapTypes: kO.i,
              value: cO.mapType,
              onChange: OO => {
                (0, kO.w)(OO) && OO !== cO.mapType && ((0, wO.n)({
                  mapType: OO
                }), FO({
                  ...cO,
                  mapType: OO
                }))
              },
              showAll: !1,
              disabled: ZO
            }), (0, bO.jsx)(QO.b, {
              callbacks: {
                dayNight: oO("dayNight"),
                fallDamage: oO("fallDamage"),
                survivalGuns: oO("survivalGuns")
              },
              disabled: ZO,
              advancedMode: !1
            })]
          })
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