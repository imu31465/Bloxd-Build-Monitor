export const id = 134;
export const ids = [134];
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
  40129: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      showFirstWorldSetupPopup: () => pP
    });
    RP(6995), RP(39876);
    var AP = RP(6269),
      fP = RP(71),
      sP = RP(6233),
      SP = RP(1442),
      GP = RP(1658),
      lP = RP(39887),
      wP = RP(1706),
      IP = RP(7003),
      gP = RP(1784),
      jP = RP(2753),
      vP = RP(39885),
      yP = RP(6264),
      zP = RP(1536);

    function pP(PP) {
      const JP = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      GP.NotificationProvider.showCustomPopup({
        body: RP => (0, zP.jsx)(xP, {
          flow: JP,
          close: RP,
          ...PP
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          JP.requestClose("x")
        },
        dismiss: () => {
          JP.requestClose("back")
        },
        onClose: () => {
          JP.closed = !0, JP.requested || (0, yP.o)("none")
        }
      })
    }

    function xP(PP) {
      let {
        flow: JP,
        close: RP,
        onCreating: GP,
        onCreated: pP,
        onFailedClosed: xP,
        join: LP
      } = PP;
      const {
        t: HP
      } = (0, SP.A)(), [ZP, nP] = (0, fP.useState)(AP.t), [DP, TP] = (0, fP.useState)(!1), [hP, aP] = (0, fP.useState)(!1), [YP, iP] = (0, fP.useState)(""), WP = (0, fP.useRef)(performance.now()), mP = (0, jP.d)();
      (0, fP.useEffect)((() => {
        (0, yP.v)()
      }), []);
      const OP = () => (performance.now() - WP.current) / 1e3,
        rP = PP => ({
          isEnabled: () => ZP.plugins[PP],
          lD: JP => {
            (0, yP.r)({
              plugin: PP,
              enabled: JP
            }), nP({
              ...ZP,
              plugins: {
                ...ZP.plugins,
                [PP]: JP
              }
            })
          }
        }),
        XP = PP => {
          (0, yP.i)(PP, OP()), JP.requested = !0, aP(!0), GP(!0), iP(""), (0, yP.t)(ZP), sP.e.createPersonalWorld(ZP).then((PP => {
            GP(!1);
            const AP = pP(PP);
            !JP.closed && mP.current ? (RP(), LP(PP)) : AP || (0, yP.o)("jg")
          }), (PP => {
            if (console.error("Failed to create personal world:", PP), GP(!1), JP.requested = !1, JP.closed || !mP.current) return (0, yP.o)("none"), void xP(PP);
            iP(PP.message), aP(!1)
          }))
        };
      (0, fP.useLayoutEffect)((() => {
        JP.requestClose = PP => {
          if (JP.requested || YP) return (0, yP.i)(PP, OP()), void RP();
          XP(PP)
        }
      }));
      const oP = (0, yP.g)(ZP, HP);
      return (0, zP.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, zP.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, zP.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: HP("homePage:myWorld")
          })
        }), (0, zP.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, zP.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: oP
          }), (0, zP.jsx)(gP.j, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: hP,
            onClick: () => {
              XP("play")
            },
            children: HP("general:play")
          }), YP && (0, zP.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: YP
          }), (0, zP.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": DP,
            disabled: hP,
            onClick: () => {
              DP || (0, yP.l)(), TP(!DP)
            },
            children: [HP("general:customize"), (0, zP.jsx)(wP.b, {
              name: DP ? "caret-up" : "caret-down"
            })]
          })]
        }), DP && (0, zP.jsx)(lP.c, {
          locked: hP,
          children: (0, zP.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, zP.jsx)(vP.d, {
              value: ZP.defaultGamemode,
              onChange: PP => {
                (0, AP.w)(PP) && PP !== ZP.defaultGamemode && ((0, yP.r)({
                  defaultGamemode: PP
                }), nP({
                  ...ZP,
                  defaultGamemode: PP
                }))
              },
              showAll: !1,
              disabled: hP
            }), (0, zP.jsx)(vP.e, {
              mapTypes: AP.j,
              value: ZP.mapType,
              onChange: PP => {
                (0, AP.z)(PP) && PP !== ZP.mapType && ((0, yP.r)({
                  mapType: PP
                }), nP({
                  ...ZP,
                  mapType: PP
                }))
              },
              showAll: !1,
              disabled: hP
            }), (0, zP.jsx)(IP.d, {
              callbacks: {
                dayNight: rP("dayNight"),
                fallDamage: rP("fallDamage"),
                survivalGuns: rP("survivalGuns")
              },
              disabled: hP,
              advancedMode: !1
            })]
          })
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