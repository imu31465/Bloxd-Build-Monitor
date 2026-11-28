export const id = 121;
export const ids = [121];
export const modules = {
  37832: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(45),
      WJ = cJ(5387),
      PJ = cJ(1317);

    function xJ(JJ) {
      let {
        locked: ZJ,
        children: cJ
      } = JJ;
      const eJ = (0, nJ.useRef)(null),
        xJ = (0, WJ.b)(eJ, "y");
      return (0, PJ.jsx)("div", {
        ref: eJ,
        className: sJ()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: xJ.before,
          CreateCustomLobbyBodyMoreBelow: xJ.after
        }),
        "data-pad-ignore": ZJ || void 0,
        children: cJ
      })
    }
  },
  37996: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      showFirstWorldSetupPopup: () => tJ
    });
    cJ(5816), cJ(37815);
    var eJ = cJ(5438),
      sJ = cJ(45),
      nJ = cJ(5399),
      WJ = cJ(1201),
      PJ = cJ(1427),
      xJ = cJ(37832),
      FJ = cJ(5823),
      iJ = cJ(1536),
      hJ = cJ(4824),
      SJ = cJ(37829),
      RJ = cJ(5431),
      CJ = cJ(1317);

    function tJ(JJ) {
      const ZJ = {
        requested: !1,
        closed: !1
      };
      PJ.NotificationProvider.showCustomPopup({
        body: cJ => (0, CJ.jsx)(gJ, {
          flow: ZJ,
          close: cJ,
          ...JJ
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          ZJ.closed = !0, ZJ.requested || (0, RJ.f)()
        }
      })
    }

    function gJ(JJ) {
      let {
        flow: ZJ,
        close: cJ,
        onCreating: PJ,
        onCreated: tJ,
        onFailedClosed: gJ,
        join: pJ
      } = JJ;
      const {
        t: qJ
      } = (0, WJ.y)(), [jJ, IJ] = (0, sJ.useState)(eJ.t), [wJ, LJ] = (0, sJ.useState)(!1), [AJ, bJ] = (0, sJ.useState)(""), EJ = (0, hJ.b)();
      (0, sJ.useEffect)((() => {
        (0, RJ.o)()
      }), []);
      const HJ = JJ => ({
        isEnabled: () => jJ.plugins[JJ],
        Xw: ZJ => {
          (0, RJ.i)({
            plugin: JJ,
            enabled: ZJ
          }), IJ({
            ...jJ,
            plugins: {
              ...jJ.plugins,
              [JJ]: ZJ
            }
          })
        }
      });
      return (0, CJ.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, CJ.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, CJ.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: qJ("homePage:myWorld")
          })
        }), (0, CJ.jsx)(xJ.b, {
          locked: wJ,
          children: (0, CJ.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, CJ.jsx)(SJ.c, {
              value: jJ.defaultGamemode,
              onChange: JJ => {
                (0, eJ.x)(JJ) && JJ !== jJ.defaultGamemode && ((0, RJ.i)({
                  defaultGamemode: JJ
                }), IJ({
                  ...jJ,
                  defaultGamemode: JJ
                }))
              },
              showAll: !1,
              disabled: wJ
            }), (0, CJ.jsx)(SJ.d, {
              mapTypes: eJ.h,
              value: jJ.mapType,
              onChange: JJ => {
                (0, eJ.y)(JJ) && JJ !== jJ.mapType && ((0, RJ.i)({
                  mapType: JJ
                }), IJ({
                  ...jJ,
                  mapType: JJ
                }))
              },
              showAll: !1,
              disabled: wJ
            }), (0, CJ.jsx)(FJ.d, {
              callbacks: {
                dayNight: HJ("dayNight"),
                fallDamage: HJ("fallDamage"),
                survivalGuns: HJ("survivalGuns")
              },
              disabled: wJ,
              advancedMode: !1
            })]
          })
        }), (0, CJ.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, CJ.jsx)(iJ.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: wJ,
            onClick: () => {
              ZJ.requested = !0, LJ(!0), PJ(!0), bJ(""), (0, RJ.k)(jJ), nJ.c.createPersonalWorld(jJ).then((JJ => {
                PJ(!1);
                const eJ = tJ(JJ);
                !ZJ.closed && EJ.current ? (cJ(), pJ(JJ)) : eJ || (0, RJ.f)()
              }), (JJ => {
                if (console.error("Failed to create personal world:", JJ), PJ(!1), ZJ.requested = !1, ZJ.closed || !EJ.current) return (0, RJ.f)(), void gJ(JJ);
                bJ(JJ.message), LJ(!1)
              }))
            },
            children: qJ("general:play")
          }), AJ && (0, CJ.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: AJ
          })]
        })]
      })
    }
  },
  5823: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(5438),
      WJ = cJ(1201),
      PJ = cJ(1317);
    const xJ = [...nJ.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function FJ(JJ) {
      const {
        disabled: ZJ,
        hideWrapper: cJ
      } = JJ, {
        t: eJ
      } = (0, WJ.y)(), FJ = JJ.advancedMode ? xJ.map((ZJ => [ZJ, JJ.callbacks[ZJ]])) : nJ.i.map((ZJ => [ZJ, JJ.callbacks[ZJ]])), hJ = (0, PJ.jsx)("div", {
        className: sJ()("PluginsGrid", {
          SectionBody: !cJ
        }),
        children: FJ.map((JJ => {
          let [cJ, eJ] = JJ;
          return (0, PJ.jsx)(iJ, {
            plugin: cJ,
            callbacks: eJ,
            disabled: ZJ
          }, cJ)
        }))
      });
      return cJ ? hJ : (0, PJ.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, PJ.jsx)("div", {
          className: "SectionTitle",
          children: eJ("worldBuilder:pluginsSection")
        }), hJ]
      })
    }

    function iJ(JJ) {
      let {
        plugin: ZJ,
        callbacks: {
          isEnabled: cJ,
          Xw: eJ
        },
        disabled: nJ
      } = JJ;
      const {
        t: xJ
      } = (0, WJ.y)(), FJ = cJ();
      return (0, PJ.jsxs)("div", {
        className: sJ()("PluginCard", {
          PluginCardEnabled: FJ,
          PluginCardDisabledForm: nJ
        }),
        "data-pad-focusable": !0,
        "aria-disabled": nJ || void 0,
        onClick: () => {
          nJ || eJ(!FJ)
        },
        children: [(0, PJ.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, PJ.jsx)("img", {
            src: `/textures/games/classic/customGames/${ZJ}.png`,
            alt: ZJ
          })
        }), (0, PJ.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, PJ.jsx)("div", {
            className: "PluginCardTitle",
            children: xJ(hJ[ZJ])
          }), (0, PJ.jsx)("div", {
            className: "PluginCardDescription",
            children: xJ(SJ[ZJ])
          })]
        }), (0, PJ.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: xJ(FJ ? "general:on" : "general:off")
        })]
      })
    }
    const hJ = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      SJ = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37829: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      d: () => iJ
    });
    cJ(45);
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(5438),
      WJ = cJ(365),
      PJ = cJ(1201),
      xJ = cJ(1317);

    function FJ(JJ) {
      let {
        value: ZJ,
        onChange: cJ,
        showAll: eJ,
        disabled: FJ = !1
      } = JJ;
      const {
        t: iJ
      } = (0, PJ.y)();
      return (0, xJ.jsxs)("div", {
        className: sJ()("BloxdForm GamemodeForm", {
          BasicOptions: !eJ
        }),
        children: [(0, xJ.jsx)("div", {
          className: "SectionTitle",
          children: iJ("classic:defaultGamemode")
        }), (0, xJ.jsx)("div", {
          className: "SectionBody",
          children: nJ.E.map((JJ => eJ || (0, nJ.x)(JJ) ? (0, xJ.jsx)("button", {
            type: "button",
            className: sJ()("WorldGamemode", {
              Selected: ZJ === JJ
            }),
            disabled: FJ,
            onClick: () => {
              cJ(JJ)
            },
            style: {
              "--background-image": `url(${WJ.v[JJ]})`
            },
            children: WJ.r[JJ]
          }, JJ) : null))
        })]
      })
    }

    function iJ(JJ) {
      let {
        mapTypes: ZJ,
        value: cJ,
        onChange: eJ,
        showAll: FJ,
        disabled: iJ = !1,
        children: hJ
      } = JJ;
      const {
        t: SJ
      } = (0, PJ.y)();
      return (0, xJ.jsxs)("div", {
        className: sJ()("BloxdForm MapTypeForm", {
          BasicOptions: !FJ
        }),
        children: [(0, xJ.jsx)("div", {
          className: "SectionTitle",
          children: SJ("customLobby:mapType")
        }), (0, xJ.jsx)("div", {
          className: "SectionBody",
          children: ZJ.map((JJ => FJ || (0, nJ.y)(JJ) ? (0, xJ.jsx)("button", {
            type: "button",
            className: sJ()("MapType", {
              Selected: cJ === JJ
            }),
            disabled: iJ,
            onClick: () => {
              eJ(JJ)
            },
            style: {
              "--background-image": `url(${WJ.m[JJ]})`
            },
            children: WJ.i[JJ]
          }, JJ) : null))
        }), hJ]
      })
    }
  },
  5816: () => {},
  37815: () => {}
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);