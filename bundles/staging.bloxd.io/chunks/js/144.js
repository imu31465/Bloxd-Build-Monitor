export const id = 144;
export const ids = [144];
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
  41363: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      showFirstWorldSetupPopup: () => KY
    });
    bY(7600), bY(37788);
    var lY = bY(6793),
      HY = bY(64),
      vY = bY(2953),
      qY = bY(1517),
      BY = bY(1776),
      VY = bY(37802),
      yY = bY(1813),
      pY = bY(7604),
      ZY = bY(1900),
      fY = bY(1621),
      CY = bY(2860),
      oY = bY(37800),
      FY = bY(6784),
      xY = bY(1418);

    function KY(YY) {
      const QY = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      BY.NotificationProvider.showCustomPopup({
        body: bY => (0, xY.jsx)(eY, {
          flow: QY,
          close: bY,
          ...YY
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          QY.requestClose("x")
        },
        dismiss: () => {
          QY.requestClose("back")
        },
        onClose: () => {
          QY.closed = !0, QY.requested || (0, FY.q)("none")
        }
      })
    }

    function eY(YY) {
      let {
        flow: QY,
        close: bY,
        onCreating: BY,
        onCreated: KY,
        onFailedClosed: eY,
        join: DY
      } = YY;
      const {
        t: GY
      } = (0, qY.B)(), [AY, LY] = (0, HY.useState)(lY.u), [mY, PY] = (0, HY.useState)(!1), [rY, jY] = (0, HY.useState)(!1), [cY, hY] = (0, HY.useState)(""), wY = (0, HY.useRef)(performance.now()), dY = (0, CY.e)();
      (0, HY.useEffect)((() => {
        (0, FY.u)()
      }), []);
      const gY = () => (performance.now() - wY.current) / 1e3,
        zY = YY => ({
          isEnabled: () => AY.plugins[YY],
          sG: QY => {
            (0, FY.r)({
              plugin: YY,
              enabled: QY
            }), LY({
              ...AY,
              plugins: {
                ...AY.plugins,
                [YY]: QY
              }
            })
          }
        }),
        iY = YY => {
          (0, FY.m)(YY, gY()), QY.requested = !0, jY(!0), BY(!0), hY(""), (0, FY.s)(AY), vY.e.createPersonalWorld(AY).then((YY => {
            BY(!1);
            const lY = KY(YY);
            !QY.closed && dY.current ? (bY(), DY(YY)) : lY || (0, FY.q)("kp")
          }), (YY => {
            if (console.error("Failed to create personal world:", YY), BY(!1), QY.requested = !1, QY.closed || !dY.current) return (0, FY.q)("none"), void eY(YY);
            hY(YY.message), jY(!1)
          }))
        };
      (0, HY.useLayoutEffect)((() => {
        QY.requestClose = YY => {
          if (QY.requested || cY) return (0, FY.m)(YY, gY()), void bY();
          iY(YY)
        }
      }));
      const uY = (0, FY.i)(AY, GY);
      return (0, xY.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, xY.jsx)(fY.e, {
          children: GY("homePage:myWorld")
        }), (0, xY.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, xY.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: uY
          }), (0, xY.jsx)(ZY.n, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: rY,
            onClick: () => {
              iY("play")
            },
            children: GY("general:play")
          }), cY && (0, xY.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: cY
          }), (0, xY.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": mY,
            disabled: rY,
            onClick: () => {
              mY || (0, FY.o)(), PY(!mY)
            },
            children: [GY("general:customize"), (0, xY.jsx)(yY.e, {
              name: mY ? "caret-up" : "caret-down"
            })]
          })]
        }), mY && (0, xY.jsx)(VY.e, {
          locked: rY,
          children: (0, xY.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, xY.jsx)(oY.c, {
              value: AY.defaultGamemode,
              onChange: YY => {
                (0, lY.x)(YY) && YY !== AY.defaultGamemode && ((0, FY.r)({
                  defaultGamemode: YY
                }), LY({
                  ...AY,
                  defaultGamemode: YY
                }))
              },
              showAll: !1,
              disabled: rY
            }), (0, xY.jsx)(oY.e, {
              mapTypes: lY.j,
              value: AY.mapType,
              onChange: YY => {
                (0, lY.z)(YY) && YY !== AY.mapType && ((0, FY.r)({
                  mapType: YY
                }), LY({
                  ...AY,
                  mapType: YY
                }))
              },
              showAll: !1,
              disabled: rY
            }), (0, xY.jsx)(pY.c, {
              callbacks: {
                dayNight: zY("dayNight"),
                fallDamage: zY("fallDamage"),
                survivalGuns: zY("survivalGuns")
              },
              disabled: rY,
              advancedMode: !1
            })]
          })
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