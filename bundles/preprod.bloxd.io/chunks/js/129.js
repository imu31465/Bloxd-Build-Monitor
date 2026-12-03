export const id = 129;
export const ids = [129];
export const modules = {
  39335: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(73),
      eI = sI(6069),
      gI = sI(1575);

    function MI(II) {
      let {
        locked: RI,
        children: sI
      } = II;
      const WI = (0, TI.useRef)(null),
        MI = (0, eI.f)(WI, "y");
      return (0, gI.jsx)("div", {
        ref: WI,
        className: QI()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: MI.before,
          CreateCustomLobbyBodyMoreBelow: MI.after
        }),
        "data-pad-ignore": RI || void 0,
        children: sI
      })
    }
  },
  39557: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      showFirstWorldSetupPopup: () => qI
    });
    sI(6581), sI(39318);
    var WI = sI(6128),
      QI = sI(73),
      TI = sI(6078),
      eI = sI(1468),
      gI = sI(1703),
      MI = sI(39335),
      OI = sI(6588),
      lI = sI(1829),
      AI = sI(2763),
      cI = sI(39328),
      zI = sI(6122),
      JI = sI(1575);

    function qI(II) {
      const RI = {
        requested: !1,
        closed: !1
      };
      gI.NotificationProvider.showCustomPopup({
        body: sI => (0, JI.jsx)(XI, {
          flow: RI,
          close: sI,
          ...II
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          RI.closed = !0, RI.requested || (0, zI.e)()
        }
      })
    }

    function XI(II) {
      let {
        flow: RI,
        close: sI,
        onCreating: gI,
        onCreated: qI,
        onFailedClosed: XI,
        join: wI
      } = II;
      const {
        t: EI
      } = (0, eI.H)(), [kI, bI] = (0, QI.useState)(WI.v), [xI, SI] = (0, QI.useState)(!1), [HI, pI] = (0, QI.useState)(""), vI = (0, AI.b)();
      (0, QI.useEffect)((() => {
        (0, zI.o)()
      }), []);
      const KI = II => ({
        isEnabled: () => kI.plugins[II],
        lH: RI => {
          (0, zI.h)({
            plugin: II,
            enabled: RI
          }), bI({
            ...kI,
            plugins: {
              ...kI.plugins,
              [II]: RI
            }
          })
        }
      });
      return (0, JI.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, JI.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, JI.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: EI("homePage:myWorld")
          })
        }), (0, JI.jsx)(MI.e, {
          locked: xI,
          children: (0, JI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, JI.jsx)(cI.c, {
              value: kI.defaultGamemode,
              onChange: II => {
                (0, WI.z)(II) && II !== kI.defaultGamemode && ((0, zI.h)({
                  defaultGamemode: II
                }), bI({
                  ...kI,
                  defaultGamemode: II
                }))
              },
              showAll: !1,
              disabled: xI
            }), (0, JI.jsx)(cI.f, {
              mapTypes: WI.i,
              value: kI.mapType,
              onChange: II => {
                (0, WI.B)(II) && II !== kI.mapType && ((0, zI.h)({
                  mapType: II
                }), bI({
                  ...kI,
                  mapType: II
                }))
              },
              showAll: !1,
              disabled: xI
            }), (0, JI.jsx)(OI.b, {
              callbacks: {
                dayNight: KI("dayNight"),
                fallDamage: KI("fallDamage"),
                survivalGuns: KI("survivalGuns")
              },
              disabled: xI,
              advancedMode: !1
            })]
          })
        }), (0, JI.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, JI.jsx)(lI.s, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: xI,
            onClick: () => {
              RI.requested = !0, SI(!0), gI(!0), pI(""), (0, zI.l)(kI), TI.c.createPersonalWorld(kI).then((II => {
                gI(!1);
                const WI = qI(II);
                !RI.closed && vI.current ? (sI(), wI(II)) : WI || (0, zI.e)()
              }), (II => {
                if (console.error("Failed to create personal world:", II), gI(!1), RI.requested = !1, RI.closed || !vI.current) return (0, zI.e)(), void XI(II);
                pI(II.message), SI(!1)
              }))
            },
            children: EI("general:play")
          }), HI && (0, JI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: HI
          })]
        })]
      })
    }
  },
  6588: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(6128),
      eI = sI(1468),
      gI = sI(1575);
    const MI = [...TI.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function OI(II) {
      const {
        disabled: RI,
        hideWrapper: sI
      } = II, {
        t: WI
      } = (0, eI.H)(), OI = II.advancedMode ? MI.map((RI => [RI, II.callbacks[RI]])) : TI.j.map((RI => [RI, II.callbacks[RI]])), AI = (0, gI.jsx)("div", {
        className: QI()("PluginsGrid", {
          SectionBody: !sI
        }),
        children: OI.map((II => {
          let [sI, WI] = II;
          return (0, gI.jsx)(lI, {
            plugin: sI,
            callbacks: WI,
            disabled: RI
          }, sI)
        }))
      });
      return sI ? AI : (0, gI.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, gI.jsx)("div", {
          className: "SectionTitle",
          children: WI("worldBuilder:pluginsSection")
        }), AI]
      })
    }

    function lI(II) {
      let {
        plugin: RI,
        callbacks: {
          isEnabled: sI,
          lH: WI
        },
        disabled: TI
      } = II;
      const {
        t: MI
      } = (0, eI.H)(), OI = sI();
      return (0, gI.jsxs)("div", {
        className: QI()("PluginCard", {
          PluginCardEnabled: OI,
          PluginCardDisabledForm: TI
        }),
        "data-pad-focusable": !0,
        "aria-disabled": TI || void 0,
        onClick: () => {
          TI || WI(!OI)
        },
        children: [(0, gI.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, gI.jsx)("img", {
            src: `/textures/games/classic/customGames/${RI}.png`,
            alt: RI
          })
        }), (0, gI.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, gI.jsx)("div", {
            className: "PluginCardTitle",
            children: MI(AI[RI])
          }), (0, gI.jsx)("div", {
            className: "PluginCardDescription",
            children: MI(cI[RI])
          })]
        }), (0, gI.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: MI(OI ? "general:on" : "general:off")
        })]
      })
    }
    const AI = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      cI = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39328: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      f: () => lI
    });
    sI(73);
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(6128),
      eI = sI(406),
      gI = sI(1468),
      MI = sI(1575);

    function OI(II) {
      let {
        value: RI,
        onChange: sI,
        showAll: WI,
        disabled: OI = !1
      } = II;
      const {
        t: lI
      } = (0, gI.H)();
      return (0, MI.jsxs)("div", {
        className: QI()("BloxdForm GamemodeForm", {
          BasicOptions: !WI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: lI("classic:defaultGamemode")
        }), (0, MI.jsx)("div", {
          className: "SectionBody",
          children: TI.G.map((II => WI || (0, TI.z)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: QI()("WorldGamemode", {
              Selected: RI === II
            }),
            disabled: OI,
            onClick: () => {
              sI(II)
            },
            style: {
              "--background-image": `url(${eI.y[II]})`
            },
            children: eI.u[II]
          }, II) : null))
        })]
      })
    }

    function lI(II) {
      let {
        mapTypes: RI,
        value: sI,
        onChange: WI,
        showAll: OI,
        disabled: lI = !1,
        children: AI
      } = II;
      const {
        t: cI
      } = (0, gI.H)();
      return (0, MI.jsxs)("div", {
        className: QI()("BloxdForm MapTypeForm", {
          BasicOptions: !OI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: cI("customLobby:mapType")
        }), (0, MI.jsx)("div", {
          className: "SectionBody",
          children: RI.map((II => OI || (0, TI.B)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: QI()("MapType", {
              Selected: sI === II
            }),
            disabled: lI,
            onClick: () => {
              WI(II)
            },
            style: {
              "--background-image": `url(${eI.m[II]})`
            },
            children: eI.j[II]
          }, II) : null))
        }), AI]
      })
    }
  },
  6581: () => {},
  39318: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);