export const id = 154;
export const ids = [154];
export const modules = {
  38303: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(7136),
      gI = iI(1453);

    function wI(II) {
      let {
        locked: JI,
        children: iI
      } = II;
      const pI = (0, mI.useRef)(null),
        wI = (0, EI.e)(pI, "y");
      return (0, gI.jsx)("div", {
        ref: pI,
        className: rI()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: wI.before,
          CreateCustomLobbyBodyMoreBelow: wI.after
        }),
        "data-pad-ignore": JI || void 0,
        children: iI
      })
    }
  },
  42128: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      showFirstWorldSetupV2Popup: () => LI
    });
    iI(7998), iI(38283);
    var pI = iI(7172),
      rI = iI(66),
      mI = iI(3132),
      EI = iI(1566),
      gI = iI(1857),
      wI = iI(38303),
      MI = iI(8e3),
      uI = iI(2008),
      xI = iI(1674),
      kI = iI(3028),
      eI = iI(38295),
      PI = iI(7170),
      DI = iI(1453);

    function LI(II) {
      const JI = {
        requested: !1,
        closed: !1
      };
      gI.NotificationProvider.showCustomPopup({
        body: iI => (0, DI.jsx)(XI, {
          flow: JI,
          close: iI,
          ...II
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          JI.closed = !0, JI.requested || (0, PI.n)("none")
        }
      })
    }

    function XI(II) {
      let {
        flow: JI,
        close: iI,
        onCreating: gI,
        onCreated: LI,
        onFailedClosed: XI,
        join: HI
      } = II;
      const {
        t: qI
      } = (0, EI.D)(), [hI, ZI] = (0, rI.useState)(pI.v), [KI, yI] = (0, rI.useState)(!1), [cI, nI] = (0, rI.useState)(""), CI = (0, kI.b)();
      (0, rI.useEffect)((() => {
        (0, PI.t)()
      }), []);
      const FI = II => ({
        isEnabled: () => hI.plugins[II],
        Iy: JI => {
          (0, PI.q)({
            plugin: II,
            enabled: JI
          }), ZI({
            ...hI,
            plugins: {
              ...hI.plugins,
              [II]: JI
            }
          })
        }
      });
      return (0, DI.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, DI.jsx)(xI.b, {
          children: qI("homePage:myWorld")
        }), (0, DI.jsx)(wI.e, {
          locked: KI,
          children: (0, DI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, DI.jsx)(eI.d, {
              value: hI.defaultGamemode,
              onChange: II => {
                (0, pI.x)(II) && II !== hI.defaultGamemode && ((0, PI.q)({
                  defaultGamemode: II
                }), ZI({
                  ...hI,
                  defaultGamemode: II
                }))
              },
              showAll: !1,
              disabled: KI
            }), (0, DI.jsx)(eI.h, {
              mapTypes: pI.d,
              value: hI.mapType,
              onChange: II => {
                (0, pI.z)(II) && II !== hI.mapType && ((0, PI.q)({
                  mapType: II
                }), ZI({
                  ...hI,
                  mapType: II
                }))
              },
              showAll: !1,
              disabled: KI
            }), (0, DI.jsx)(MI.b, {
              callbacks: {
                dayNight: FI("dayNight"),
                fallDamage: FI("fallDamage"),
                survivalGuns: FI("survivalGuns")
              },
              disabled: KI,
              advancedMode: !1
            })]
          })
        }), (0, DI.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, DI.jsx)(uI.p, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: KI,
            onClick: () => {
              JI.requested = !0, yI(!0), gI(!0), nI(""), (0, PI.r)(hI), mI.d.createPersonalWorld(hI).then((II => {
                gI(!1);
                const pI = LI(II);
                !JI.closed && CI.current ? (iI(), HI(II)) : pI || (0, PI.n)("Px")
              }), (II => {
                if (console.error("Failed to create personal world:", II), gI(!1), JI.requested = !1, JI.closed || !CI.current) return (0, PI.n)("none"), void XI(II);
                nI(II.message), yI(!1)
              }))
            },
            children: qI("general:play")
          }), cI && (0, DI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: cI
          })]
        })]
      })
    }
  },
  8e3: (II, JI, iI) => {
    iI.d(JI, {
      b: () => uI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(7172),
      EI = iI(1566),
      gI = iI(1639),
      wI = iI(1453);
    const MI = [...mI.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function uI(II) {
      const {
        disabled: JI,
        hideWrapper: iI
      } = II, {
        t: pI
      } = (0, EI.D)(), rI = (II.advancedMode ? MI.map((JI => [JI, II.callbacks[JI]])) : mI.g.map((JI => [JI, II.callbacks[JI]]))).map((II => {
        let [iI, pI] = II;
        return (0, wI.jsx)(xI, {
          plugin: iI,
          callbacks: pI,
          disabled: JI
        }, iI)
      }));
      return iI ? (0, wI.jsx)("div", {
        className: "PluginsGrid",
        children: rI
      }) : (0, wI.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, wI.jsx)("div", {
          className: "SectionTitle",
          children: pI("worldBuilder:pluginsSection")
        }), (0, wI.jsx)(gI.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: rI
        })]
      })
    }

    function xI(II) {
      let {
        plugin: JI,
        callbacks: {
          isEnabled: iI,
          Iy: pI
        },
        disabled: mI
      } = II;
      const {
        t: MI
      } = (0, EI.D)(), uI = iI();
      return (0, wI.jsxs)(gI.d, {
        level: 2,
        className: rI()("PluginCard", {
          PluginCardEnabled: uI,
          PluginCardDisabledForm: mI
        }),
        "data-pad-focusable": !0,
        "aria-disabled": mI || void 0,
        onClick: () => {
          mI || pI(!uI)
        },
        children: [(0, wI.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, wI.jsx)("img", {
            src: `/textures/games/classic/customGames/${JI}.png`,
            alt: JI
          })
        }), (0, wI.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, wI.jsx)("div", {
            className: "PluginCardTitle",
            children: MI(kI[JI])
          }), (0, wI.jsx)("div", {
            className: "PluginCardDescription",
            children: MI(eI[JI])
          })]
        }), (0, wI.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: MI(uI ? "general:on" : "general:off")
        })]
      })
    }
    const kI = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      eI = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38295: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      h: () => xI
    });
    var pI = iI(1639),
      rI = (iI(66), iI(1427)),
      mI = iI.n(rI),
      EI = iI(7172),
      gI = iI(453),
      wI = iI(1566),
      MI = iI(1453);

    function uI(II) {
      let {
        value: JI,
        onChange: iI,
        showAll: rI,
        disabled: uI = !1
      } = II;
      const {
        t: xI
      } = (0, wI.D)();
      return (0, MI.jsxs)("div", {
        className: mI()("BloxdForm GamemodeForm", {
          BasicOptions: !rI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: xI("classic:defaultGamemode")
        }), (0, MI.jsx)(pI.d, {
          level: 2,
          className: "SectionBody",
          children: EI.E.map((II => rI || (0, EI.x)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: mI()("WorldGamemode", {
              Selected: JI === II
            }),
            disabled: uI,
            onClick: () => {
              iI(II)
            },
            style: {
              "--background-image": `url(${gI.z[II]})`
            },
            children: gI.x[II]
          }, II) : null))
        })]
      })
    }

    function xI(II) {
      let {
        mapTypes: JI,
        value: iI,
        onChange: rI,
        showAll: uI,
        disabled: xI = !1,
        children: kI
      } = II;
      const {
        t: eI
      } = (0, wI.D)();
      return (0, MI.jsxs)("div", {
        className: mI()("BloxdForm MapTypeForm", {
          BasicOptions: !uI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: eI("customLobby:mapType")
        }), (0, MI.jsx)(pI.d, {
          level: 2,
          className: "SectionBody",
          children: JI.map((II => uI || (0, EI.z)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: mI()("MapType", {
              Selected: iI === II
            }),
            disabled: xI,
            onClick: () => {
              rI(II)
            },
            style: {
              "--background-image": `url(${gI.n[II]})`
            },
            children: gI.m[II]
          }, II) : null))
        }), kI]
      })
    }
  },
  7998: () => {},
  38283: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);