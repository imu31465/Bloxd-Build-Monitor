export const id = 134;
export const ids = [134];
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
  40111: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      showFirstWorldSetupPopup: () => Ne
    });
    je(6976), je(39841);
    var le = je(6265),
      Me = je(69),
      ae = je(6225),
      Re = je(1412),
      ne = je(1638),
      Ye = je(39857),
      re = je(1676),
      oe = je(6985),
      Ke = je(1768),
      ie = je(2703),
      Ae = je(39852),
      we = je(6256),
      fe = je(1515);

    function Ne(ee) {
      const Qe = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      ne.NotificationProvider.showCustomPopup({
        body: je => (0, fe.jsx)(Pe, {
          flow: Qe,
          close: je,
          ...ee
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Qe.requestClose("x")
        },
        dismiss: () => {
          Qe.requestClose("back")
        },
        onClose: () => {
          Qe.closed = !0, Qe.requested || (0, we.p)("none")
        }
      })
    }

    function Pe(ee) {
      let {
        flow: Qe,
        close: je,
        onCreating: ne,
        onCreated: Ne,
        onFailedClosed: Pe,
        join: me
      } = ee;
      const {
        t: pe
      } = (0, Re.F)(), [ce, ve] = (0, Me.useState)(le.t), [Se, he] = (0, Me.useState)(!1), [Ge, Fe] = (0, Me.useState)(!1), [ge, te] = (0, Me.useState)(""), Be = (0, Me.useRef)(performance.now()), ze = (0, ie.b)();
      (0, Me.useEffect)((() => {
        (0, we.x)()
      }), []);
      const Le = () => (performance.now() - Be.current) / 1e3,
        Te = ee => ({
          isEnabled: () => ce.plugins[ee],
          sG: Qe => {
            (0, we.s)({
              plugin: ee,
              enabled: Qe
            }), ve({
              ...ce,
              plugins: {
                ...ce.plugins,
                [ee]: Qe
              }
            })
          }
        }),
        Ue = ee => {
          (0, we.i)(ee, Le()), Qe.requested = !0, Fe(!0), ne(!0), te(""), (0, we.v)(ce), ae.c.createPersonalWorld(ce).then((ee => {
            ne(!1);
            const le = Ne(ee);
            !Qe.closed && ze.current ? (je(), me(ee)) : le || (0, we.p)("fK")
          }), (ee => {
            if (console.error("Failed to create personal world:", ee), ne(!1), Qe.requested = !1, Qe.closed || !ze.current) return (0, we.p)("none"), void Pe(ee);
            te(ee.message), Fe(!1)
          }))
        };
      (0, Me.useLayoutEffect)((() => {
        Qe.requestClose = ee => {
          if (Qe.requested || ge) return (0, we.i)(ee, Le()), void je();
          Ue(ee)
        }
      }));
      const qe = (0, we.e)(ce, pe);
      return (0, fe.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, fe.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, fe.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: pe("homePage:myWorld")
          })
        }), (0, fe.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, fe.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: qe
          }), (0, fe.jsx)(Ke.t, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Ge,
            onClick: () => {
              Ue("play")
            },
            children: pe("general:play")
          }), ge && (0, fe.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ge
          }), (0, fe.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Se,
            disabled: Ge,
            onClick: () => {
              Se || (0, we.l)(), he(!Se)
            },
            children: [pe("general:customize"), (0, fe.jsx)(re.e, {
              name: Se ? "caret-up" : "caret-down"
            })]
          })]
        }), Se && (0, fe.jsx)(Ye.c, {
          locked: Ge,
          children: (0, fe.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, fe.jsx)(Ae.d, {
              value: ce.defaultGamemode,
              onChange: ee => {
                (0, le.w)(ee) && ee !== ce.defaultGamemode && ((0, we.s)({
                  defaultGamemode: ee
                }), ve({
                  ...ce,
                  defaultGamemode: ee
                }))
              },
              showAll: !1,
              disabled: Ge
            }), (0, fe.jsx)(Ae.f, {
              mapTypes: le.g,
              value: ce.mapType,
              onChange: ee => {
                (0, le.z)(ee) && ee !== ce.mapType && ((0, we.s)({
                  mapType: ee
                }), ve({
                  ...ce,
                  mapType: ee
                }))
              },
              showAll: !1,
              disabled: Ge
            }), (0, fe.jsx)(oe.c, {
              callbacks: {
                dayNight: Te("dayNight"),
                fallDamage: Te("fallDamage"),
                survivalGuns: Te("survivalGuns")
              },
              disabled: Ge,
              advancedMode: !1
            })]
          })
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