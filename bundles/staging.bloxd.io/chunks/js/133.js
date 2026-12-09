export const id = 133;
export const ids = [133];
export const modules = {
  39857: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(6210),
      ne = je(1515);

    function Ye(ee) {
      let {
        locked: Qe,
        children: je
      } = ee;
      const le = (0, ae.useRef)(null),
        Ye = (0, Re.e)(le, "y");
      return (0, ne.jsx)("div", {
        ref: le,
        className: Me()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Ye.before,
          CreateCustomLobbyBodyMoreBelow: Ye.after
        }),
        "data-pad-ignore": Qe || void 0,
        children: je
      })
    }
  },
  40103: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      showFirstWorldSetupV2Popup: () => fe
    });
    je(6976), je(39841);
    var le = je(6265),
      Me = je(69),
      ae = je(6225),
      Re = je(1412),
      ne = je(1638),
      Ye = je(39857),
      re = je(6985),
      oe = je(1768),
      Ke = je(2703),
      ie = je(39852),
      Ae = je(6256),
      we = je(1515);

    function fe(ee) {
      const Qe = {
        requested: !1,
        closed: !1
      };
      ne.NotificationProvider.showCustomPopup({
        body: je => (0, we.jsx)(Ne, {
          flow: Qe,
          close: je,
          ...ee
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Qe.closed = !0, Qe.requested || (0, Ae.p)("none")
        }
      })
    }

    function Ne(ee) {
      let {
        flow: Qe,
        close: je,
        onCreating: ne,
        onCreated: fe,
        onFailedClosed: Ne,
        join: Pe
      } = ee;
      const {
        t: me
      } = (0, Re.F)(), [pe, ce] = (0, Me.useState)(le.t), [ve, Se] = (0, Me.useState)(!1), [he, Ge] = (0, Me.useState)(""), Fe = (0, Ke.b)();
      (0, Me.useEffect)((() => {
        (0, Ae.x)()
      }), []);
      const ge = ee => ({
        isEnabled: () => pe.plugins[ee],
        sG: Qe => {
          (0, Ae.s)({
            plugin: ee,
            enabled: Qe
          }), ce({
            ...pe,
            plugins: {
              ...pe.plugins,
              [ee]: Qe
            }
          })
        }
      });
      return (0, we.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, we.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, we.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: me("homePage:myWorld")
          })
        }), (0, we.jsx)(Ye.c, {
          locked: ve,
          children: (0, we.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, we.jsx)(ie.d, {
              value: pe.defaultGamemode,
              onChange: ee => {
                (0, le.w)(ee) && ee !== pe.defaultGamemode && ((0, Ae.s)({
                  defaultGamemode: ee
                }), ce({
                  ...pe,
                  defaultGamemode: ee
                }))
              },
              showAll: !1,
              disabled: ve
            }), (0, we.jsx)(ie.f, {
              mapTypes: le.g,
              value: pe.mapType,
              onChange: ee => {
                (0, le.z)(ee) && ee !== pe.mapType && ((0, Ae.s)({
                  mapType: ee
                }), ce({
                  ...pe,
                  mapType: ee
                }))
              },
              showAll: !1,
              disabled: ve
            }), (0, we.jsx)(re.c, {
              callbacks: {
                dayNight: ge("dayNight"),
                fallDamage: ge("fallDamage"),
                survivalGuns: ge("survivalGuns")
              },
              disabled: ve,
              advancedMode: !1
            })]
          })
        }), (0, we.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, we.jsx)(oe.t, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: ve,
            onClick: () => {
              Qe.requested = !0, Se(!0), ne(!0), Ge(""), (0, Ae.v)(pe), ae.c.createPersonalWorld(pe).then((ee => {
                ne(!1);
                const le = fe(ee);
                !Qe.closed && Fe.current ? (je(), Pe(ee)) : le || (0, Ae.p)("fK")
              }), (ee => {
                if (console.error("Failed to create personal world:", ee), ne(!1), Qe.requested = !1, Qe.closed || !Fe.current) return (0, Ae.p)("none"), void Ne(ee);
                Ge(ee.message), Se(!1)
              }))
            },
            children: me("general:play")
          }), he && (0, we.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: he
          })]
        })]
      })
    }
  },
  6985: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(6265),
      Re = je(1412),
      ne = je(1515);
    const Ye = [...ae.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function re(ee) {
      const {
        disabled: Qe,
        hideWrapper: je
      } = ee, {
        t: le
      } = (0, Re.F)(), re = ee.advancedMode ? Ye.map((Qe => [Qe, ee.callbacks[Qe]])) : ae.h.map((Qe => [Qe, ee.callbacks[Qe]])), Ke = (0, ne.jsx)("div", {
        className: Me()("PluginsGrid", {
          SectionBody: !je
        }),
        children: re.map((ee => {
          let [je, le] = ee;
          return (0, ne.jsx)(oe, {
            plugin: je,
            callbacks: le,
            disabled: Qe
          }, je)
        }))
      });
      return je ? Ke : (0, ne.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ne.jsx)("div", {
          className: "SectionTitle",
          children: le("worldBuilder:pluginsSection")
        }), Ke]
      })
    }

    function oe(ee) {
      let {
        plugin: Qe,
        callbacks: {
          isEnabled: je,
          sG: le
        },
        disabled: ae
      } = ee;
      const {
        t: Ye
      } = (0, Re.F)(), re = je();
      return (0, ne.jsxs)("div", {
        className: Me()("PluginCard", {
          PluginCardEnabled: re,
          PluginCardDisabledForm: ae
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ae || void 0,
        onClick: () => {
          ae || le(!re)
        },
        children: [(0, ne.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ne.jsx)("img", {
            src: `/textures/games/classic/customGames/${Qe}.png`,
            alt: Qe
          })
        }), (0, ne.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ne.jsx)("div", {
            className: "PluginCardTitle",
            children: Ye(Ke[Qe])
          }), (0, ne.jsx)("div", {
            className: "PluginCardDescription",
            children: Ye(ie[Qe])
          })]
        }), (0, ne.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Ye(re ? "general:on" : "general:off")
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
      ie = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39852: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      f: () => oe
    });
    je(69);
    var le = je(1315),
      Me = je.n(le),
      ae = je(6265),
      Re = je(439),
      ne = je(1412),
      Ye = je(1515);

    function re(ee) {
      let {
        value: Qe,
        onChange: je,
        showAll: le,
        disabled: re = !1
      } = ee;
      const {
        t: oe
      } = (0, ne.F)();
      return (0, Ye.jsxs)("div", {
        className: Me()("BloxdForm GamemodeForm", {
          BasicOptions: !le
        }),
        children: [(0, Ye.jsx)("div", {
          className: "SectionTitle",
          children: oe("classic:defaultGamemode")
        }), (0, Ye.jsx)("div", {
          className: "SectionBody",
          children: ae.E.map((ee => le || (0, ae.w)(ee) ? (0, Ye.jsx)("button", {
            type: "button",
            className: Me()("WorldGamemode", {
              Selected: Qe === ee
            }),
            disabled: re,
            onClick: () => {
              je(ee)
            },
            style: {
              "--background-image": `url(${Re.w[ee]})`
            },
            children: Re.t[ee]
          }, ee) : null))
        })]
      })
    }

    function oe(ee) {
      let {
        mapTypes: Qe,
        value: je,
        onChange: le,
        showAll: re,
        disabled: oe = !1,
        children: Ke
      } = ee;
      const {
        t: ie
      } = (0, ne.F)();
      return (0, Ye.jsxs)("div", {
        className: Me()("BloxdForm MapTypeForm", {
          BasicOptions: !re
        }),
        children: [(0, Ye.jsx)("div", {
          className: "SectionTitle",
          children: ie("customLobby:mapType")
        }), (0, Ye.jsx)("div", {
          className: "SectionBody",
          children: Qe.map((ee => re || (0, ae.z)(ee) ? (0, Ye.jsx)("button", {
            type: "button",
            className: Me()("MapType", {
              Selected: je === ee
            }),
            disabled: oe,
            onClick: () => {
              le(ee)
            },
            style: {
              "--background-image": `url(${Re.n[ee]})`
            },
            children: Re.l[ee]
          }, ee) : null))
        }), Ke]
      })
    }
  },
  6976: () => {},
  39841: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);