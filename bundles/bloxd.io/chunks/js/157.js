export const id = 157;
export const ids = [157];
export const modules = {
  38364: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(7086),
      te = Ne(1411);

    function le(ee) {
      let {
        locked: Pe,
        children: Ne
      } = ee;
      const Me = (0, ye.useRef)(null),
        le = (0, Ye.e)(Me, "y");
      return (0, te.jsx)("div", {
        ref: Me,
        className: qe()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: le.before,
          CreateCustomLobbyBodyMoreBelow: le.after
        }),
        "data-pad-ignore": Pe || void 0,
        children: Ne
      })
    }
  },
  41688: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      showFirstWorldSetupPopup: () => He
    });
    Ne(8019), Ne(38350);
    var Me = Ne(7145),
      qe = Ne(64),
      ye = Ne(3112),
      Ye = Ne(1535),
      te = Ne(1834),
      le = Ne(38364),
      se = Ne(1874),
      Qe = Ne(8028),
      xe = Ne(1974),
      Re = Ne(1658),
      Le = Ne(3036),
      me = Ne(38359),
      he = Ne(7138),
      ue = Ne(1411);

    function He(ee) {
      const Pe = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      te.NotificationProvider.showCustomPopup({
        body: Ne => (0, ue.jsx)(Xe, {
          flow: Pe,
          close: Ne,
          ...ee
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Pe.requestClose("x")
        },
        dismiss: () => {
          Pe.requestClose("back")
        },
        onClose: () => {
          Pe.closed = !0, Pe.requested || (0, he.p)("none")
        }
      })
    }

    function Xe(ee) {
      let {
        flow: Pe,
        close: Ne,
        onCreating: te,
        onCreated: He,
        onFailedClosed: Xe,
        join: de
      } = ee;
      const {
        t: Ve
      } = (0, Ye.D)(), [Fe, Se] = (0, qe.useState)(Me.s), [Ze, je] = (0, qe.useState)(!1), [Ke, ze] = (0, qe.useState)(!1), [We, ke] = (0, qe.useState)(""), De = (0, qe.useRef)(performance.now()), Je = (0, Le.d)();
      (0, qe.useEffect)((() => {
        (0, he.z)()
      }), []);
      const ve = () => (performance.now() - De.current) / 1e3,
        pe = ee => ({
          isEnabled: () => Fe.plugins[ee],
          bZ: Pe => {
            (0, he.s)({
              plugin: ee,
              enabled: Pe
            }), Se({
              ...Fe,
              plugins: {
                ...Fe.plugins,
                [ee]: Pe
              }
            })
          }
        }),
        Ae = ee => {
          (0, he.i)(ee, ve()), Pe.requested = !0, ze(!0), te(!0), ke(""), (0, he.w)(Fe), ye.c.createPersonalWorld(Fe).then((ee => {
            te(!1);
            const Me = He(ee);
            !Pe.closed && Je.current ? (Ne(), de(ee)) : Me || (0, he.p)("Ax")
          }), (ee => {
            if (console.error("Failed to create personal world:", ee), te(!1), Pe.requested = !1, Pe.closed || !Je.current) return (0, he.p)("none"), void Xe(ee);
            ke(ee.message), ze(!1)
          }))
        };
      (0, qe.useLayoutEffect)((() => {
        Pe.requestClose = ee => {
          if (Pe.requested || We) return (0, he.i)(ee, ve()), void Ne();
          Ae(ee)
        }
      }));
      const ne = (0, he.f)(Fe, Ve);
      return (0, ue.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, ue.jsx)(Re.b, {
          children: Ve("homePage:myWorld")
        }), (0, ue.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, ue.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: ne
          }), (0, ue.jsx)(xe.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Ke,
            onClick: () => {
              Ae("play")
            },
            children: Ve("general:play")
          }), We && (0, ue.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: We
          }), (0, ue.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Ze,
            disabled: Ke,
            onClick: () => {
              Ze || (0, he.l)(), je(!Ze)
            },
            children: [Ve("general:customize"), (0, ue.jsx)(se.b, {
              name: Ze ? "caret-up" : "caret-down"
            })]
          })]
        }), Ze && (0, ue.jsx)(le.b, {
          locked: Ke,
          children: (0, ue.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, ue.jsx)(me.b, {
              value: Fe.defaultGamemode,
              onChange: ee => {
                (0, Me.t)(ee) && ee !== Fe.defaultGamemode && ((0, he.s)({
                  defaultGamemode: ee
                }), Se({
                  ...Fe,
                  defaultGamemode: ee
                }))
              },
              showAll: !1,
              disabled: Ke
            }), (0, ue.jsx)(me.f, {
              mapTypes: Me.i,
              value: Fe.mapType,
              onChange: ee => {
                (0, Me.u)(ee) && ee !== Fe.mapType && ((0, he.s)({
                  mapType: ee
                }), Se({
                  ...Fe,
                  mapType: ee
                }))
              },
              showAll: !1,
              disabled: Ke
            }), (0, ue.jsx)(Qe.c, {
              callbacks: {
                dayNight: pe("dayNight"),
                fallDamage: pe("fallDamage"),
                survivalGuns: pe("survivalGuns")
              },
              disabled: Ke,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  8028: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(7145),
      Ye = Ne(1535),
      te = Ne(1623),
      le = Ne(1411);
    const se = [...ye.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Qe(ee) {
      const {
        disabled: Pe,
        hideWrapper: Ne
      } = ee, {
        t: Me
      } = (0, Ye.D)(), qe = (ee.advancedMode ? se.map((Pe => [Pe, ee.callbacks[Pe]])) : ye.j.map((Pe => [Pe, ee.callbacks[Pe]]))).map((ee => {
        let [Ne, Me] = ee;
        return (0, le.jsx)(xe, {
          plugin: Ne,
          callbacks: Me,
          disabled: Pe
        }, Ne)
      }));
      return Ne ? (0, le.jsx)("div", {
        className: "PluginsGrid",
        children: qe
      }) : (0, le.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, le.jsx)("div", {
          className: "SectionTitle",
          children: Me("worldBuilder:pluginsSection")
        }), (0, le.jsx)(te.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: qe
        })]
      })
    }

    function xe(ee) {
      let {
        plugin: Pe,
        callbacks: {
          isEnabled: Ne,
          bZ: Me
        },
        disabled: ye
      } = ee;
      const {
        t: se
      } = (0, Ye.D)(), Qe = Ne();
      return (0, le.jsxs)(te.e, {
        level: 2,
        className: qe()("PluginCard", {
          PluginCardEnabled: Qe,
          PluginCardDisabledForm: ye
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ye || void 0,
        onClick: () => {
          ye || Me(!Qe)
        },
        children: [(0, le.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, le.jsx)("img", {
            src: `/textures/games/classic/customGames/${Pe}.png`,
            alt: Pe
          })
        }), (0, le.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, le.jsx)("div", {
            className: "PluginCardTitle",
            children: se(Re[Pe])
          }), (0, le.jsx)("div", {
            className: "PluginCardDescription",
            children: se(Le[Pe])
          })]
        }), (0, le.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: se(Qe ? "general:on" : "general:off")
        })]
      })
    }
    const Re = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Le = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38359: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Qe,
      f: () => xe
    });
    var Me = Ne(1623),
      qe = (Ne(64), Ne(1373)),
      ye = Ne.n(qe),
      Ye = Ne(7145),
      te = Ne(449),
      le = Ne(1535),
      se = Ne(1411);

    function Qe(ee) {
      let {
        value: Pe,
        onChange: Ne,
        showAll: qe,
        disabled: Qe = !1
      } = ee;
      const {
        t: xe
      } = (0, le.D)();
      return (0, se.jsxs)("div", {
        className: ye()("BloxdForm GamemodeForm", {
          BasicOptions: !qe
        }),
        children: [(0, se.jsx)("div", {
          className: "SectionTitle",
          children: xe("classic:defaultGamemode")
        }), (0, se.jsx)(Me.e, {
          level: 2,
          className: "SectionBody",
          children: Ye.z.map((ee => qe || (0, Ye.t)(ee) ? (0, se.jsx)("button", {
            type: "button",
            className: ye()("WorldGamemode", {
              Selected: Pe === ee
            }),
            disabled: Qe,
            onClick: () => {
              Ne(ee)
            },
            style: {
              "--background-image": `url(${te.v[ee]})`
            },
            children: te.s[ee]
          }, ee) : null))
        })]
      })
    }

    function xe(ee) {
      let {
        mapTypes: Pe,
        value: Ne,
        onChange: qe,
        showAll: Qe,
        disabled: xe = !1,
        children: Re
      } = ee;
      const {
        t: Le
      } = (0, le.D)();
      return (0, se.jsxs)("div", {
        className: ye()("BloxdForm MapTypeForm", {
          BasicOptions: !Qe
        }),
        children: [(0, se.jsx)("div", {
          className: "SectionTitle",
          children: Le("customLobby:mapType")
        }), (0, se.jsx)(Me.e, {
          level: 2,
          className: "SectionBody",
          children: Pe.map((ee => Qe || (0, Ye.u)(ee) ? (0, se.jsx)("button", {
            type: "button",
            className: ye()("MapType", {
              Selected: Ne === ee
            }),
            disabled: xe,
            onClick: () => {
              qe(ee)
            },
            style: {
              "--background-image": `url(${te.j[ee]})`
            },
            children: te.h[ee]
          }, ee) : null))
        }), Re]
      })
    }
  },
  8019: () => {},
  38350: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);