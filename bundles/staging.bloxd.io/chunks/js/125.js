export const id = 125;
export const ids = [125];
export const modules = {
  38803: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(5555),
      Qe = Pe(1456);

    function Fe(ee) {
      let {
        locked: Me,
        children: Pe
      } = ee;
      const Be = (0, Ee.useRef)(null),
        Fe = (0, Ne.b)(Be, "y");
      return (0, Qe.jsx)("div", {
        ref: Be,
        className: fe()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Fe.before,
          CreateCustomLobbyBodyMoreBelow: Fe.after
        }),
        "data-pad-ignore": Me || void 0,
        children: Pe
      })
    }
  },
  38958: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      showFirstWorldSetupPopup: () => me
    });
    Pe(6098), Pe(38787);
    var Be = Pe(5607),
      fe = Pe(59),
      Ee = Pe(5564),
      Ne = Pe(1355),
      Qe = Pe(1605),
      Fe = Pe(38803),
      ge = Pe(6104),
      Ue = Pe(1702),
      Ke = Pe(4956),
      ke = Pe(38795),
      ie = Pe(5599),
      de = Pe(1456);

    function me(ee) {
      const Me = {
        requested: !1,
        closed: !1
      };
      Qe.NotificationProvider.showCustomPopup({
        body: Pe => (0, de.jsx)(Oe, {
          flow: Me,
          close: Pe,
          ...ee
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Me.closed = !0, Me.requested || (0, ie.d)()
        }
      })
    }

    function Oe(ee) {
      let {
        flow: Me,
        close: Pe,
        onCreating: Qe,
        onCreated: me,
        onFailedClosed: Oe,
        join: Re
      } = ee;
      const {
        t: ue
      } = (0, Ne.A)(), [Ze, Se] = (0, fe.useState)(Be.v), [re, Ie] = (0, fe.useState)(!1), [De, be] = (0, fe.useState)(""), ve = (0, Ke.b)();
      (0, fe.useEffect)((() => {
        (0, ie.k)()
      }), []);
      const ne = ee => ({
        isEnabled: () => Ze.plugins[ee],
        qD: Me => {
          (0, ie.f)({
            plugin: ee,
            enabled: Me
          }), Se({
            ...Ze,
            plugins: {
              ...Ze.plugins,
              [ee]: Me
            }
          })
        }
      });
      return (0, de.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, de.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, de.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: ue("homePage:myWorld")
          })
        }), (0, de.jsx)(Fe.e, {
          locked: re,
          children: (0, de.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, de.jsx)(ke.e, {
              value: Ze.defaultGamemode,
              onChange: ee => {
                (0, Be.y)(ee) && ee !== Ze.defaultGamemode && ((0, ie.f)({
                  defaultGamemode: ee
                }), Se({
                  ...Ze,
                  defaultGamemode: ee
                }))
              },
              showAll: !1,
              disabled: re
            }), (0, de.jsx)(ke.h, {
              mapTypes: Be.i,
              value: Ze.mapType,
              onChange: ee => {
                (0, Be.B)(ee) && ee !== Ze.mapType && ((0, ie.f)({
                  mapType: ee
                }), Se({
                  ...Ze,
                  mapType: ee
                }))
              },
              showAll: !1,
              disabled: re
            }), (0, de.jsx)(ge.e, {
              callbacks: {
                dayNight: ne("dayNight"),
                fallDamage: ne("fallDamage"),
                survivalGuns: ne("survivalGuns")
              },
              disabled: re,
              advancedMode: !1
            })]
          })
        }), (0, de.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, de.jsx)(Ue.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: re,
            onClick: () => {
              Me.requested = !0, Ie(!0), Qe(!0), be(""), (0, ie.j)(Ze), Ee.c.createPersonalWorld(Ze).then((ee => {
                Qe(!1);
                const Be = me(ee);
                !Me.closed && ve.current ? (Pe(), Re(ee)) : Be || (0, ie.d)()
              }), (ee => {
                if (console.error("Failed to create personal world:", ee), Qe(!1), Me.requested = !1, Me.closed || !ve.current) return (0, ie.d)(), void Oe(ee);
                be(ee.message), Ie(!1)
              }))
            },
            children: ue("general:play")
          }), De && (0, de.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: De
          })]
        })]
      })
    }
  },
  6104: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(5607),
      Ne = Pe(1355),
      Qe = Pe(1456);
    const Fe = [...Ee.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function ge(ee) {
      const {
        disabled: Me,
        hideWrapper: Pe
      } = ee, {
        t: Be
      } = (0, Ne.A)(), ge = ee.advancedMode ? Fe.map((Me => [Me, ee.callbacks[Me]])) : Ee.l.map((Me => [Me, ee.callbacks[Me]])), Ke = (0, Qe.jsx)("div", {
        className: fe()("PluginsGrid", {
          SectionBody: !Pe
        }),
        children: ge.map((ee => {
          let [Pe, Be] = ee;
          return (0, Qe.jsx)(Ue, {
            plugin: Pe,
            callbacks: Be,
            disabled: Me
          }, Pe)
        }))
      });
      return Pe ? Ke : (0, Qe.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Qe.jsx)("div", {
          className: "SectionTitle",
          children: Be("worldBuilder:pluginsSection")
        }), Ke]
      })
    }

    function Ue(ee) {
      let {
        plugin: Me,
        callbacks: {
          isEnabled: Pe,
          qD: Be
        },
        disabled: Ee
      } = ee;
      const {
        t: Fe
      } = (0, Ne.A)(), ge = Pe();
      return (0, Qe.jsxs)("div", {
        className: fe()("PluginCard", {
          PluginCardEnabled: ge,
          PluginCardDisabledForm: Ee
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Ee || void 0,
        onClick: () => {
          Ee || Be(!ge)
        },
        children: [(0, Qe.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Qe.jsx)("img", {
            src: `/textures/games/classic/customGames/${Me}.png`,
            alt: Me
          })
        }), (0, Qe.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Qe.jsx)("div", {
            className: "PluginCardTitle",
            children: Fe(Ke[Me])
          }), (0, Qe.jsx)("div", {
            className: "PluginCardDescription",
            children: Fe(ke[Me])
          })]
        }), (0, Qe.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Fe(ge ? "general:on" : "general:off")
        })]
      })
    }
    const Ke = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      ke = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38795: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      h: () => Ue
    });
    Pe(59);
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(5607),
      Ne = Pe(340),
      Qe = Pe(1355),
      Fe = Pe(1456);

    function ge(ee) {
      let {
        value: Me,
        onChange: Pe,
        showAll: Be,
        disabled: ge = !1
      } = ee;
      const {
        t: Ue
      } = (0, Qe.A)();
      return (0, Fe.jsxs)("div", {
        className: fe()("BloxdForm GamemodeForm", {
          BasicOptions: !Be
        }),
        children: [(0, Fe.jsx)("div", {
          className: "SectionTitle",
          children: Ue("classic:defaultGamemode")
        }), (0, Fe.jsx)("div", {
          className: "SectionBody",
          children: Ee.G.map((ee => Be || (0, Ee.y)(ee) ? (0, Fe.jsx)("button", {
            type: "button",
            className: fe()("WorldGamemode", {
              Selected: Me === ee
            }),
            disabled: ge,
            onClick: () => {
              Pe(ee)
            },
            style: {
              "--background-image": `url(${Ne.x[ee]})`
            },
            children: Ne.w[ee]
          }, ee) : null))
        })]
      })
    }

    function Ue(ee) {
      let {
        mapTypes: Me,
        value: Pe,
        onChange: Be,
        showAll: ge,
        disabled: Ue = !1,
        children: Ke
      } = ee;
      const {
        t: ke
      } = (0, Qe.A)();
      return (0, Fe.jsxs)("div", {
        className: fe()("BloxdForm MapTypeForm", {
          BasicOptions: !ge
        }),
        children: [(0, Fe.jsx)("div", {
          className: "SectionTitle",
          children: ke("customLobby:mapType")
        }), (0, Fe.jsx)("div", {
          className: "SectionBody",
          children: Me.map((ee => ge || (0, Ee.B)(ee) ? (0, Fe.jsx)("button", {
            type: "button",
            className: fe()("MapType", {
              Selected: Pe === ee
            }),
            disabled: Ue,
            onClick: () => {
              Be(ee)
            },
            style: {
              "--background-image": `url(${Ne.n[ee]})`
            },
            children: Ne.k[ee]
          }, ee) : null))
        }), Ke]
      })
    }
  },
  6098: () => {},
  38787: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);