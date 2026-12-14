export const id = 143;
export const ids = [143];
export const modules = {
  37802: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(6744),
      BY = bY(1418);

    function VY(YY) {
      let {
        locked: QY,
        children: bY
      } = YY;
      const lY = (0, vY.useRef)(null),
        VY = (0, qY.f)(lY, "y");
      return (0, BY.jsx)("div", {
        ref: lY,
        className: HY()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: VY.before,
          CreateCustomLobbyBodyMoreBelow: VY.after
        }),
        "data-pad-ignore": QY || void 0,
        children: bY
      })
    }
  },
  41361: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      showFirstWorldSetupV2Popup: () => xY
    });
    bY(7600), bY(37788);
    var lY = bY(6793),
      HY = bY(64),
      vY = bY(2953),
      qY = bY(1517),
      BY = bY(1776),
      VY = bY(37802),
      yY = bY(7604),
      pY = bY(1900),
      ZY = bY(1621),
      fY = bY(2860),
      CY = bY(37800),
      oY = bY(6784),
      FY = bY(1418);

    function xY(YY) {
      const QY = {
        requested: !1,
        closed: !1
      };
      BY.NotificationProvider.showCustomPopup({
        body: bY => (0, FY.jsx)(KY, {
          flow: QY,
          close: bY,
          ...YY
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          QY.closed = !0, QY.requested || (0, oY.q)("none")
        }
      })
    }

    function KY(YY) {
      let {
        flow: QY,
        close: bY,
        onCreating: BY,
        onCreated: xY,
        onFailedClosed: KY,
        join: eY
      } = YY;
      const {
        t: DY
      } = (0, qY.B)(), [GY, AY] = (0, HY.useState)(lY.u), [LY, mY] = (0, HY.useState)(!1), [PY, rY] = (0, HY.useState)(""), jY = (0, fY.e)();
      (0, HY.useEffect)((() => {
        (0, oY.u)()
      }), []);
      const cY = YY => ({
        isEnabled: () => GY.plugins[YY],
        sG: QY => {
          (0, oY.r)({
            plugin: YY,
            enabled: QY
          }), AY({
            ...GY,
            plugins: {
              ...GY.plugins,
              [YY]: QY
            }
          })
        }
      });
      return (0, FY.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, FY.jsx)(ZY.e, {
          children: DY("homePage:myWorld")
        }), (0, FY.jsx)(VY.e, {
          locked: LY,
          children: (0, FY.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, FY.jsx)(CY.c, {
              value: GY.defaultGamemode,
              onChange: YY => {
                (0, lY.x)(YY) && YY !== GY.defaultGamemode && ((0, oY.r)({
                  defaultGamemode: YY
                }), AY({
                  ...GY,
                  defaultGamemode: YY
                }))
              },
              showAll: !1,
              disabled: LY
            }), (0, FY.jsx)(CY.e, {
              mapTypes: lY.j,
              value: GY.mapType,
              onChange: YY => {
                (0, lY.z)(YY) && YY !== GY.mapType && ((0, oY.r)({
                  mapType: YY
                }), AY({
                  ...GY,
                  mapType: YY
                }))
              },
              showAll: !1,
              disabled: LY
            }), (0, FY.jsx)(yY.c, {
              callbacks: {
                dayNight: cY("dayNight"),
                fallDamage: cY("fallDamage"),
                survivalGuns: cY("survivalGuns")
              },
              disabled: LY,
              advancedMode: !1
            })]
          })
        }), (0, FY.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, FY.jsx)(pY.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: LY,
            onClick: () => {
              QY.requested = !0, mY(!0), BY(!0), rY(""), (0, oY.s)(GY), vY.e.createPersonalWorld(GY).then((YY => {
                BY(!1);
                const lY = xY(YY);
                !QY.closed && jY.current ? (bY(), eY(YY)) : lY || (0, oY.q)("kp")
              }), (YY => {
                if (console.error("Failed to create personal world:", YY), BY(!1), QY.requested = !1, QY.closed || !jY.current) return (0, oY.q)("none"), void KY(YY);
                rY(YY.message), mY(!1)
              }))
            },
            children: DY("general:play")
          }), PY && (0, FY.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: PY
          })]
        })]
      })
    }
  },
  7604: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(6793),
      qY = bY(1517),
      BY = bY(1587),
      VY = bY(1418);
    const yY = [...vY.n, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function pY(YY) {
      const {
        disabled: QY,
        hideWrapper: bY
      } = YY, {
        t: lY
      } = (0, qY.B)(), HY = (YY.advancedMode ? yY.map((QY => [QY, YY.callbacks[QY]])) : vY.n.map((QY => [QY, YY.callbacks[QY]]))).map((YY => {
        let [bY, lY] = YY;
        return (0, VY.jsx)(ZY, {
          plugin: bY,
          callbacks: lY,
          disabled: QY
        }, bY)
      }));
      return bY ? (0, VY.jsx)("div", {
        className: "PluginsGrid",
        children: HY
      }) : (0, VY.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, VY.jsx)("div", {
          className: "SectionTitle",
          children: lY("worldBuilder:pluginsSection")
        }), (0, VY.jsx)(BY.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: HY
        })]
      })
    }

    function ZY(YY) {
      let {
        plugin: QY,
        callbacks: {
          isEnabled: bY,
          sG: lY
        },
        disabled: vY
      } = YY;
      const {
        t: yY
      } = (0, qY.B)(), pY = bY();
      return (0, VY.jsxs)(BY.c, {
        level: 2,
        className: HY()("PluginCard", {
          PluginCardEnabled: pY,
          PluginCardDisabledForm: vY
        }),
        "data-pad-focusable": !0,
        "aria-disabled": vY || void 0,
        onClick: () => {
          vY || lY(!pY)
        },
        children: [(0, VY.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, VY.jsx)("img", {
            src: `/textures/games/classic/customGames/${QY}.png`,
            alt: QY
          })
        }), (0, VY.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, VY.jsx)("div", {
            className: "PluginCardTitle",
            children: yY(fY[QY])
          }), (0, VY.jsx)("div", {
            className: "PluginCardDescription",
            children: yY(CY[QY])
          })]
        }), (0, VY.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: yY(pY ? "general:on" : "general:off")
        })]
      })
    }
    const fY = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      CY = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37800: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => pY,
      e: () => ZY
    });
    var lY = bY(1587),
      HY = (bY(64), bY(1391)),
      vY = bY.n(HY),
      qY = bY(6793),
      BY = bY(438),
      VY = bY(1517),
      yY = bY(1418);

    function pY(YY) {
      let {
        value: QY,
        onChange: bY,
        showAll: HY,
        disabled: pY = !1
      } = YY;
      const {
        t: ZY
      } = (0, VY.B)();
      return (0, yY.jsxs)("div", {
        className: vY()("BloxdForm GamemodeForm", {
          BasicOptions: !HY
        }),
        children: [(0, yY.jsx)("div", {
          className: "SectionTitle",
          children: ZY("classic:defaultGamemode")
        }), (0, yY.jsx)(lY.c, {
          level: 2,
          className: "SectionBody",
          children: qY.D.map((YY => HY || (0, qY.x)(YY) ? (0, yY.jsx)("button", {
            type: "button",
            className: vY()("WorldGamemode", {
              Selected: QY === YY
            }),
            disabled: pY,
            onClick: () => {
              bY(YY)
            },
            style: {
              "--background-image": `url(${BY.s[YY]})`
            },
            children: BY.r[YY]
          }, YY) : null))
        })]
      })
    }

    function ZY(YY) {
      let {
        mapTypes: QY,
        value: bY,
        onChange: HY,
        showAll: pY,
        disabled: ZY = !1,
        children: fY
      } = YY;
      const {
        t: CY
      } = (0, VY.B)();
      return (0, yY.jsxs)("div", {
        className: vY()("BloxdForm MapTypeForm", {
          BasicOptions: !pY
        }),
        children: [(0, yY.jsx)("div", {
          className: "SectionTitle",
          children: CY("customLobby:mapType")
        }), (0, yY.jsx)(lY.c, {
          level: 2,
          className: "SectionBody",
          children: QY.map((YY => pY || (0, qY.z)(YY) ? (0, yY.jsx)("button", {
            type: "button",
            className: vY()("MapType", {
              Selected: bY === YY
            }),
            disabled: ZY,
            onClick: () => {
              HY(YY)
            },
            style: {
              "--background-image": `url(${BY.m[YY]})`
            },
            children: BY.l[YY]
          }, YY) : null))
        }), fY]
      })
    }
  },
  7600: () => {},
  37788: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);