export const id = 133;
export const ids = [133];
export const modules = {
  39887: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(6228),
      GP = RP(1536);

    function lP(PP) {
      let {
        locked: JP,
        children: RP
      } = PP;
      const AP = (0, sP.useRef)(null),
        lP = (0, SP.g)(AP, "y");
      return (0, GP.jsx)("div", {
        ref: AP,
        className: fP()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: lP.before,
          CreateCustomLobbyBodyMoreBelow: lP.after
        }),
        "data-pad-ignore": JP || void 0,
        children: RP
      })
    }
  },
  40127: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      showFirstWorldSetupV2Popup: () => zP
    });
    RP(6995), RP(39876);
    var AP = RP(6269),
      fP = RP(71),
      sP = RP(6233),
      SP = RP(1442),
      GP = RP(1658),
      lP = RP(39887),
      wP = RP(7003),
      IP = RP(1784),
      gP = RP(2753),
      jP = RP(39885),
      vP = RP(6264),
      yP = RP(1536);

    function zP(PP) {
      const JP = {
        requested: !1,
        closed: !1
      };
      GP.NotificationProvider.showCustomPopup({
        body: RP => (0, yP.jsx)(pP, {
          flow: JP,
          close: RP,
          ...PP
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          JP.closed = !0, JP.requested || (0, vP.o)("none")
        }
      })
    }

    function pP(PP) {
      let {
        flow: JP,
        close: RP,
        onCreating: GP,
        onCreated: zP,
        onFailedClosed: pP,
        join: xP
      } = PP;
      const {
        t: LP
      } = (0, SP.A)(), [HP, ZP] = (0, fP.useState)(AP.t), [nP, DP] = (0, fP.useState)(!1), [TP, hP] = (0, fP.useState)(""), aP = (0, gP.d)();
      (0, fP.useEffect)((() => {
        (0, vP.v)()
      }), []);
      const YP = PP => ({
        isEnabled: () => HP.plugins[PP],
        lD: JP => {
          (0, vP.r)({
            plugin: PP,
            enabled: JP
          }), ZP({
            ...HP,
            plugins: {
              ...HP.plugins,
              [PP]: JP
            }
          })
        }
      });
      return (0, yP.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, yP.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, yP.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: LP("homePage:myWorld")
          })
        }), (0, yP.jsx)(lP.c, {
          locked: nP,
          children: (0, yP.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, yP.jsx)(jP.d, {
              value: HP.defaultGamemode,
              onChange: PP => {
                (0, AP.w)(PP) && PP !== HP.defaultGamemode && ((0, vP.r)({
                  defaultGamemode: PP
                }), ZP({
                  ...HP,
                  defaultGamemode: PP
                }))
              },
              showAll: !1,
              disabled: nP
            }), (0, yP.jsx)(jP.e, {
              mapTypes: AP.j,
              value: HP.mapType,
              onChange: PP => {
                (0, AP.z)(PP) && PP !== HP.mapType && ((0, vP.r)({
                  mapType: PP
                }), ZP({
                  ...HP,
                  mapType: PP
                }))
              },
              showAll: !1,
              disabled: nP
            }), (0, yP.jsx)(wP.d, {
              callbacks: {
                dayNight: YP("dayNight"),
                fallDamage: YP("fallDamage"),
                survivalGuns: YP("survivalGuns")
              },
              disabled: nP,
              advancedMode: !1
            })]
          })
        }), (0, yP.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, yP.jsx)(IP.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: nP,
            onClick: () => {
              JP.requested = !0, DP(!0), GP(!0), hP(""), (0, vP.t)(HP), sP.e.createPersonalWorld(HP).then((PP => {
                GP(!1);
                const AP = zP(PP);
                !JP.closed && aP.current ? (RP(), xP(PP)) : AP || (0, vP.o)("jg")
              }), (PP => {
                if (console.error("Failed to create personal world:", PP), GP(!1), JP.requested = !1, JP.closed || !aP.current) return (0, vP.o)("none"), void pP(PP);
                hP(PP.message), DP(!1)
              }))
            },
            children: LP("general:play")
          }), TP && (0, yP.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: TP
          })]
        })]
      })
    }
  },
  7003: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(6269),
      SP = RP(1442),
      GP = RP(1536);
    const lP = [...sP.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function wP(PP) {
      const {
        disabled: JP,
        hideWrapper: RP
      } = PP, {
        t: AP
      } = (0, SP.A)(), wP = PP.advancedMode ? lP.map((JP => [JP, PP.callbacks[JP]])) : sP.k.map((JP => [JP, PP.callbacks[JP]])), gP = (0, GP.jsx)("div", {
        className: fP()("PluginsGrid", {
          SectionBody: !RP
        }),
        children: wP.map((PP => {
          let [RP, AP] = PP;
          return (0, GP.jsx)(IP, {
            plugin: RP,
            callbacks: AP,
            disabled: JP
          }, RP)
        }))
      });
      return RP ? gP : (0, GP.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, GP.jsx)("div", {
          className: "SectionTitle",
          children: AP("worldBuilder:pluginsSection")
        }), gP]
      })
    }

    function IP(PP) {
      let {
        plugin: JP,
        callbacks: {
          isEnabled: RP,
          lD: AP
        },
        disabled: sP
      } = PP;
      const {
        t: lP
      } = (0, SP.A)(), wP = RP();
      return (0, GP.jsxs)("div", {
        className: fP()("PluginCard", {
          PluginCardEnabled: wP,
          PluginCardDisabledForm: sP
        }),
        "data-pad-focusable": !0,
        "aria-disabled": sP || void 0,
        onClick: () => {
          sP || AP(!wP)
        },
        children: [(0, GP.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, GP.jsx)("img", {
            src: `/textures/games/classic/customGames/${JP}.png`,
            alt: JP
          })
        }), (0, GP.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, GP.jsx)("div", {
            className: "PluginCardTitle",
            children: lP(gP[JP])
          }), (0, GP.jsx)("div", {
            className: "PluginCardDescription",
            children: lP(jP[JP])
          })]
        }), (0, GP.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: lP(wP ? "general:on" : "general:off")
        })]
      })
    }
    const gP = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      jP = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39885: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      e: () => IP
    });
    RP(71);
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(6269),
      SP = RP(445),
      GP = RP(1442),
      lP = RP(1536);

    function wP(PP) {
      let {
        value: JP,
        onChange: RP,
        showAll: AP,
        disabled: wP = !1
      } = PP;
      const {
        t: IP
      } = (0, GP.A)();
      return (0, lP.jsxs)("div", {
        className: fP()("BloxdForm GamemodeForm", {
          BasicOptions: !AP
        }),
        children: [(0, lP.jsx)("div", {
          className: "SectionTitle",
          children: IP("classic:defaultGamemode")
        }), (0, lP.jsx)("div", {
          className: "SectionBody",
          children: sP.E.map((PP => AP || (0, sP.w)(PP) ? (0, lP.jsx)("button", {
            type: "button",
            className: fP()("WorldGamemode", {
              Selected: JP === PP
            }),
            disabled: wP,
            onClick: () => {
              RP(PP)
            },
            style: {
              "--background-image": `url(${SP.z[PP]})`
            },
            children: SP.w[PP]
          }, PP) : null))
        })]
      })
    }

    function IP(PP) {
      let {
        mapTypes: JP,
        value: RP,
        onChange: AP,
        showAll: wP,
        disabled: IP = !1,
        children: gP
      } = PP;
      const {
        t: jP
      } = (0, GP.A)();
      return (0, lP.jsxs)("div", {
        className: fP()("BloxdForm MapTypeForm", {
          BasicOptions: !wP
        }),
        children: [(0, lP.jsx)("div", {
          className: "SectionTitle",
          children: jP("customLobby:mapType")
        }), (0, lP.jsx)("div", {
          className: "SectionBody",
          children: JP.map((PP => wP || (0, sP.z)(PP) ? (0, lP.jsx)("button", {
            type: "button",
            className: fP()("MapType", {
              Selected: RP === PP
            }),
            disabled: IP,
            onClick: () => {
              AP(PP)
            },
            style: {
              "--background-image": `url(${SP.p[PP]})`
            },
            children: SP.l[PP]
          }, PP) : null))
        }), gP]
      })
    }
  },
  6995: () => {},
  39876: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);