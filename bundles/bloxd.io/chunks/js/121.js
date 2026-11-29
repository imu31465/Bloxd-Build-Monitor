export const id = 121;
export const ids = [121];
export const modules = {
  37782: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(58),
      AX = CX(5268),
      oX = CX(1373);

    function iX(XX) {
      let {
        locked: RX,
        children: CX
      } = XX;
      const fX = (0, nX.useRef)(null),
        iX = (0, AX.c)(fX, "y");
      return (0, oX.jsx)("div", {
        ref: fX,
        className: aX()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: iX.before,
          CreateCustomLobbyBodyMoreBelow: iX.after
        }),
        "data-pad-ignore": RX || void 0,
        children: CX
      })
    }
  },
  37955: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      showFirstWorldSetupPopup: () => NX
    });
    CX(5676), CX(37766);
    var fX = CX(5316),
      aX = CX(58),
      nX = CX(5280),
      AX = CX(1275),
      oX = CX(1503),
      iX = CX(37782),
      LX = CX(5679),
      cX = CX(1590),
      dX = CX(4731),
      hX = CX(37780),
      PX = CX(5314),
      GX = CX(1373);

    function NX(XX) {
      const RX = {
        requested: !1,
        closed: !1
      };
      oX.NotificationProvider.showCustomPopup({
        body: CX => (0, GX.jsx)(eX, {
          flow: RX,
          close: CX,
          ...XX
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          RX.closed = !0, RX.requested || (0, PX.d)()
        }
      })
    }

    function eX(XX) {
      let {
        flow: RX,
        close: CX,
        onCreating: oX,
        onCreated: NX,
        onFailedClosed: eX,
        join: bX
      } = XX;
      const {
        t: QX
      } = (0, AX.E)(), [TX, uX] = (0, aX.useState)(fX.p), [jX, SX] = (0, aX.useState)(!1), [zX, WX] = (0, aX.useState)(""), ZX = (0, dX.b)();
      (0, aX.useEffect)((() => {
        (0, PX.l)()
      }), []);
      const JX = XX => ({
        isEnabled: () => TX.plugins[XX],
        OW: RX => {
          (0, PX.e)({
            plugin: XX,
            enabled: RX
          }), uX({
            ...TX,
            plugins: {
              ...TX.plugins,
              [XX]: RX
            }
          })
        }
      });
      return (0, GX.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, GX.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, GX.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: QX("homePage:myWorld")
          })
        }), (0, GX.jsx)(iX.d, {
          locked: jX,
          children: (0, GX.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, GX.jsx)(hX.b, {
              value: TX.defaultGamemode,
              onChange: XX => {
                (0, fX.t)(XX) && XX !== TX.defaultGamemode && ((0, PX.e)({
                  defaultGamemode: XX
                }), uX({
                  ...TX,
                  defaultGamemode: XX
                }))
              },
              showAll: !1,
              disabled: jX
            }), (0, GX.jsx)(hX.c, {
              mapTypes: fX.e,
              value: TX.mapType,
              onChange: XX => {
                (0, fX.v)(XX) && XX !== TX.mapType && ((0, PX.e)({
                  mapType: XX
                }), uX({
                  ...TX,
                  mapType: XX
                }))
              },
              showAll: !1,
              disabled: jX
            }), (0, GX.jsx)(LX.e, {
              callbacks: {
                dayNight: JX("dayNight"),
                fallDamage: JX("fallDamage"),
                survivalGuns: JX("survivalGuns")
              },
              disabled: jX,
              advancedMode: !1
            })]
          })
        }), (0, GX.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, GX.jsx)(cX.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: jX,
            onClick: () => {
              RX.requested = !0, SX(!0), oX(!0), WX(""), (0, PX.i)(TX), nX.d.createPersonalWorld(TX).then((XX => {
                oX(!1);
                const fX = NX(XX);
                !RX.closed && ZX.current ? (CX(), bX(XX)) : fX || (0, PX.d)()
              }), (XX => {
                if (console.error("Failed to create personal world:", XX), oX(!1), RX.requested = !1, RX.closed || !ZX.current) return (0, PX.d)(), void eX(XX);
                WX(XX.message), SX(!1)
              }))
            },
            children: QX("general:play")
          }), zX && (0, GX.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: zX
          })]
        })]
      })
    }
  },
  5679: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(5316),
      AX = CX(1275),
      oX = CX(1373);
    const iX = [...nX.f, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function LX(XX) {
      const {
        disabled: RX,
        hideWrapper: CX
      } = XX, {
        t: fX
      } = (0, AX.E)(), LX = XX.advancedMode ? iX.map((RX => [RX, XX.callbacks[RX]])) : nX.f.map((RX => [RX, XX.callbacks[RX]])), dX = (0, oX.jsx)("div", {
        className: aX()("PluginsGrid", {
          SectionBody: !CX
        }),
        children: LX.map((XX => {
          let [CX, fX] = XX;
          return (0, oX.jsx)(cX, {
            plugin: CX,
            callbacks: fX,
            disabled: RX
          }, CX)
        }))
      });
      return CX ? dX : (0, oX.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, oX.jsx)("div", {
          className: "SectionTitle",
          children: fX("worldBuilder:pluginsSection")
        }), dX]
      })
    }

    function cX(XX) {
      let {
        plugin: RX,
        callbacks: {
          isEnabled: CX,
          OW: fX
        },
        disabled: nX
      } = XX;
      const {
        t: iX
      } = (0, AX.E)(), LX = CX();
      return (0, oX.jsxs)("div", {
        className: aX()("PluginCard", {
          PluginCardEnabled: LX,
          PluginCardDisabledForm: nX
        }),
        "data-pad-focusable": !0,
        "aria-disabled": nX || void 0,
        onClick: () => {
          nX || fX(!LX)
        },
        children: [(0, oX.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, oX.jsx)("img", {
            src: `/textures/games/classic/customGames/${RX}.png`,
            alt: RX
          })
        }), (0, oX.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, oX.jsx)("div", {
            className: "PluginCardTitle",
            children: iX(dX[RX])
          }), (0, oX.jsx)("div", {
            className: "PluginCardDescription",
            children: iX(hX[RX])
          })]
        }), (0, oX.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: iX(LX ? "general:on" : "general:off")
        })]
      })
    }
    const dX = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      hX = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37780: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      c: () => cX
    });
    CX(58);
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(5316),
      AX = CX(381),
      oX = CX(1275),
      iX = CX(1373);

    function LX(XX) {
      let {
        value: RX,
        onChange: CX,
        showAll: fX,
        disabled: LX = !1
      } = XX;
      const {
        t: cX
      } = (0, oX.E)();
      return (0, iX.jsxs)("div", {
        className: aX()("BloxdForm GamemodeForm", {
          BasicOptions: !fX
        }),
        children: [(0, iX.jsx)("div", {
          className: "SectionTitle",
          children: cX("classic:defaultGamemode")
        }), (0, iX.jsx)("div", {
          className: "SectionBody",
          children: nX.A.map((XX => fX || (0, nX.t)(XX) ? (0, iX.jsx)("button", {
            type: "button",
            className: aX()("WorldGamemode", {
              Selected: RX === XX
            }),
            disabled: LX,
            onClick: () => {
              CX(XX)
            },
            style: {
              "--background-image": `url(${AX.v[XX]})`
            },
            children: AX.s[XX]
          }, XX) : null))
        })]
      })
    }

    function cX(XX) {
      let {
        mapTypes: RX,
        value: CX,
        onChange: fX,
        showAll: LX,
        disabled: cX = !1,
        children: dX
      } = XX;
      const {
        t: hX
      } = (0, oX.E)();
      return (0, iX.jsxs)("div", {
        className: aX()("BloxdForm MapTypeForm", {
          BasicOptions: !LX
        }),
        children: [(0, iX.jsx)("div", {
          className: "SectionTitle",
          children: hX("customLobby:mapType")
        }), (0, iX.jsx)("div", {
          className: "SectionBody",
          children: RX.map((XX => LX || (0, nX.v)(XX) ? (0, iX.jsx)("button", {
            type: "button",
            className: aX()("MapType", {
              Selected: CX === XX
            }),
            disabled: cX,
            onClick: () => {
              fX(XX)
            },
            style: {
              "--background-image": `url(${AX.n[XX]})`
            },
            children: AX.k[XX]
          }, XX) : null))
        }), dX]
      })
    }
  },
  5676: () => {},
  37766: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);