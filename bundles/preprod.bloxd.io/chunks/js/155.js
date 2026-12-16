export const id = 155;
export const ids = [155];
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
  42132: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      showFirstWorldSetupPopup: () => XI
    });
    iI(7998), iI(38283);
    var pI = iI(7172),
      rI = iI(66),
      mI = iI(3132),
      EI = iI(1566),
      gI = iI(1857),
      wI = iI(38303),
      MI = iI(1908),
      uI = iI(8e3),
      xI = iI(2008),
      kI = iI(1674),
      eI = iI(3028),
      PI = iI(38295),
      DI = iI(7170),
      LI = iI(1453);

    function XI(II) {
      const JI = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      gI.NotificationProvider.showCustomPopup({
        body: iI => (0, LI.jsx)(HI, {
          flow: JI,
          close: iI,
          ...II
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          JI.requestClose("x")
        },
        dismiss: () => {
          JI.requestClose("back")
        },
        onClose: () => {
          JI.closed = !0, JI.requested || (0, DI.n)("none")
        }
      })
    }

    function HI(II) {
      let {
        flow: JI,
        close: iI,
        onCreating: gI,
        onCreated: XI,
        onFailedClosed: HI,
        join: qI
      } = II;
      const {
        t: hI
      } = (0, EI.D)(), [ZI, KI] = (0, rI.useState)(pI.v), [yI, cI] = (0, rI.useState)(!1), [nI, CI] = (0, rI.useState)(!1), [FI, NI] = (0, rI.useState)(""), AI = (0, rI.useRef)(performance.now()), VI = (0, eI.b)();
      (0, rI.useEffect)((() => {
        (0, DI.t)()
      }), []);
      const bI = () => (performance.now() - AI.current) / 1e3,
        WI = II => ({
          isEnabled: () => ZI.plugins[II],
          Iy: JI => {
            (0, DI.q)({
              plugin: II,
              enabled: JI
            }), KI({
              ...ZI,
              plugins: {
                ...ZI.plugins,
                [II]: JI
              }
            })
          }
        }),
        GI = II => {
          (0, DI.i)(II, bI()), JI.requested = !0, CI(!0), gI(!0), NI(""), (0, DI.r)(ZI), mI.d.createPersonalWorld(ZI).then((II => {
            gI(!1);
            const pI = XI(II);
            !JI.closed && VI.current ? (iI(), qI(II)) : pI || (0, DI.n)("Px")
          }), (II => {
            if (console.error("Failed to create personal world:", II), gI(!1), JI.requested = !1, JI.closed || !VI.current) return (0, DI.n)("none"), void HI(II);
            NI(II.message), CI(!1)
          }))
        };
      (0, rI.useLayoutEffect)((() => {
        JI.requestClose = II => {
          if (JI.requested || FI) return (0, DI.i)(II, bI()), void iI();
          GI(II)
        }
      }));
      const jI = (0, DI.f)(ZI, hI);
      return (0, LI.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, LI.jsx)(kI.b, {
          children: hI("homePage:myWorld")
        }), (0, LI.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, LI.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: jI
          }), (0, LI.jsx)(xI.p, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: nI,
            onClick: () => {
              GI("play")
            },
            children: hI("general:play")
          }), FI && (0, LI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: FI
          }), (0, LI.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": yI,
            disabled: nI,
            onClick: () => {
              yI || (0, DI.k)(), cI(!yI)
            },
            children: [hI("general:customize"), (0, LI.jsx)(MI.d, {
              name: yI ? "caret-up" : "caret-down"
            })]
          })]
        }), yI && (0, LI.jsx)(wI.e, {
          locked: nI,
          children: (0, LI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, LI.jsx)(PI.d, {
              value: ZI.defaultGamemode,
              onChange: II => {
                (0, pI.x)(II) && II !== ZI.defaultGamemode && ((0, DI.q)({
                  defaultGamemode: II
                }), KI({
                  ...ZI,
                  defaultGamemode: II
                }))
              },
              showAll: !1,
              disabled: nI
            }), (0, LI.jsx)(PI.h, {
              mapTypes: pI.d,
              value: ZI.mapType,
              onChange: II => {
                (0, pI.z)(II) && II !== ZI.mapType && ((0, DI.q)({
                  mapType: II
                }), KI({
                  ...ZI,
                  mapType: II
                }))
              },
              showAll: !1,
              disabled: nI
            }), (0, LI.jsx)(uI.b, {
              callbacks: {
                dayNight: WI("dayNight"),
                fallDamage: WI("fallDamage"),
                survivalGuns: WI("survivalGuns")
              },
              disabled: nI,
              advancedMode: !1
            })]
          })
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