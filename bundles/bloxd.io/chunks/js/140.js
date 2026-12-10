export const id = 140;
export const ids = [140];
export const modules = {
  37084: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(6318),
      dr = or(1425);

    function Rr(rr) {
      let {
        locked: Wr,
        children: or
      } = rr;
      const mr = (0, Vr.useRef)(null),
        Rr = (0, Zr.g)(mr, "y");
      return (0, dr.jsx)("div", {
        ref: mr,
        className: xr()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Rr.before,
          CreateCustomLobbyBodyMoreBelow: Rr.after
        }),
        "data-pad-ignore": Wr || void 0,
        children: or
      })
    }
  },
  40175: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      showFirstWorldSetupPopup: () => Ur
    });
    or(7133), or(37071);
    var mr = or(6364),
      xr = or(68),
      Vr = or(2713),
      Zr = or(1329),
      dr = or(1604),
      Rr = or(37084),
      gr = or(1644),
      Xr = or(7139),
      nr = or(1733),
      Sr = or(2635),
      Er = or(37081),
      Br = or(6357),
      Nr = or(1425);

    function Ur(rr) {
      const Wr = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      dr.NotificationProvider.showCustomPopup({
        body: or => (0, Nr.jsx)(zr, {
          flow: Wr,
          close: or,
          ...rr
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Wr.requestClose("x")
        },
        dismiss: () => {
          Wr.requestClose("back")
        },
        onClose: () => {
          Wr.closed = !0, Wr.requested || (0, Br.p)("none")
        }
      })
    }

    function zr(rr) {
      let {
        flow: Wr,
        close: or,
        onCreating: dr,
        onCreated: Ur,
        onFailedClosed: zr,
        join: Dr
      } = rr;
      const {
        t: pr
      } = (0, Zr.v)(), [Kr, Lr] = (0, xr.useState)(mr.v), [lr, Qr] = (0, xr.useState)(!1), [Fr, ar] = (0, xr.useState)(!1), [Cr, Ar] = (0, xr.useState)(""), fr = (0, xr.useRef)(performance.now()), wr = (0, Sr.d)();
      (0, xr.useEffect)((() => {
        (0, Br.v)()
      }), []);
      const Or = () => (performance.now() - fr.current) / 1e3,
        kr = rr => ({
          isEnabled: () => Kr.plugins[rr],
          YF: Wr => {
            (0, Br.q)({
              plugin: rr,
              enabled: Wr
            }), Lr({
              ...Kr,
              plugins: {
                ...Kr.plugins,
                [rr]: Wr
              }
            })
          }
        }),
        hr = rr => {
          (0, Br.i)(rr, Or()), Wr.requested = !0, ar(!0), dr(!0), Ar(""), (0, Br.r)(Kr), Vr.d.createPersonalWorld(Kr).then((rr => {
            dr(!1);
            const mr = Ur(rr);
            !Wr.closed && wr.current ? (or(), Dr(rr)) : mr || (0, Br.p)("pn")
          }), (rr => {
            if (console.error("Failed to create personal world:", rr), dr(!1), Wr.requested = !1, Wr.closed || !wr.current) return (0, Br.p)("none"), void zr(rr);
            Ar(rr.message), ar(!1)
          }))
        };
      (0, xr.useLayoutEffect)((() => {
        Wr.requestClose = rr => {
          if (Wr.requested || Cr) return (0, Br.i)(rr, Or()), void or();
          hr(rr)
        }
      }));
      const cr = (0, Br.e)(Kr, pr);
      return (0, Nr.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Nr.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Nr.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: pr("homePage:myWorld")
          })
        }), (0, Nr.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Nr.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: cr
          }), (0, Nr.jsx)(nr.n, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Fr,
            onClick: () => {
              hr("play")
            },
            children: pr("general:play")
          }), Cr && (0, Nr.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Cr
          }), (0, Nr.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": lr,
            disabled: Fr,
            onClick: () => {
              lr || (0, Br.m)(), Qr(!lr)
            },
            children: [pr("general:customize"), (0, Nr.jsx)(gr.e, {
              name: lr ? "caret-up" : "caret-down"
            })]
          })]
        }), lr && (0, Nr.jsx)(Rr.c, {
          locked: Fr,
          children: (0, Nr.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Nr.jsx)(Er.d, {
              value: Kr.defaultGamemode,
              onChange: rr => {
                (0, mr.w)(rr) && rr !== Kr.defaultGamemode && ((0, Br.q)({
                  defaultGamemode: rr
                }), Lr({
                  ...Kr,
                  defaultGamemode: rr
                }))
              },
              showAll: !1,
              disabled: Fr
            }), (0, Nr.jsx)(Er.g, {
              mapTypes: mr.k,
              value: Kr.mapType,
              onChange: rr => {
                (0, mr.z)(rr) && rr !== Kr.mapType && ((0, Br.q)({
                  mapType: rr
                }), Lr({
                  ...Kr,
                  mapType: rr
                }))
              },
              showAll: !1,
              disabled: Fr
            }), (0, Nr.jsx)(Xr.c, {
              callbacks: {
                dayNight: kr("dayNight"),
                fallDamage: kr("fallDamage"),
                survivalGuns: kr("survivalGuns")
              },
              disabled: Fr,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7139: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(6364),
      Zr = or(1329),
      dr = or(1425);
    const Rr = [...Vr.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function gr(rr) {
      const {
        disabled: Wr,
        hideWrapper: or
      } = rr, {
        t: mr
      } = (0, Zr.v)(), gr = rr.advancedMode ? Rr.map((Wr => [Wr, rr.callbacks[Wr]])) : Vr.m.map((Wr => [Wr, rr.callbacks[Wr]])), nr = (0, dr.jsx)("div", {
        className: xr()("PluginsGrid", {
          SectionBody: !or
        }),
        children: gr.map((rr => {
          let [or, mr] = rr;
          return (0, dr.jsx)(Xr, {
            plugin: or,
            callbacks: mr,
            disabled: Wr
          }, or)
        }))
      });
      return or ? nr : (0, dr.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, dr.jsx)("div", {
          className: "SectionTitle",
          children: mr("worldBuilder:pluginsSection")
        }), nr]
      })
    }

    function Xr(rr) {
      let {
        plugin: Wr,
        callbacks: {
          isEnabled: or,
          YF: mr
        },
        disabled: Vr
      } = rr;
      const {
        t: Rr
      } = (0, Zr.v)(), gr = or();
      return (0, dr.jsxs)("div", {
        className: xr()("PluginCard", {
          PluginCardEnabled: gr,
          PluginCardDisabledForm: Vr
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Vr || void 0,
        onClick: () => {
          Vr || mr(!gr)
        },
        children: [(0, dr.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, dr.jsx)("img", {
            src: `/textures/games/classic/customGames/${Wr}.png`,
            alt: Wr
          })
        }), (0, dr.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, dr.jsx)("div", {
            className: "PluginCardTitle",
            children: Rr(nr[Wr])
          }), (0, dr.jsx)("div", {
            className: "PluginCardDescription",
            children: Rr(Sr[Wr])
          })]
        }), (0, dr.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Rr(gr ? "general:on" : "general:off")
        })]
      })
    }
    const nr = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Sr = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37081: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => gr,
      g: () => Xr
    });
    or(68);
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(6364),
      Zr = or(412),
      dr = or(1329),
      Rr = or(1425);

    function gr(rr) {
      let {
        value: Wr,
        onChange: or,
        showAll: mr,
        disabled: gr = !1
      } = rr;
      const {
        t: Xr
      } = (0, dr.v)();
      return (0, Rr.jsxs)("div", {
        className: xr()("BloxdForm GamemodeForm", {
          BasicOptions: !mr
        }),
        children: [(0, Rr.jsx)("div", {
          className: "SectionTitle",
          children: Xr("classic:defaultGamemode")
        }), (0, Rr.jsx)("div", {
          className: "SectionBody",
          children: Vr.E.map((rr => mr || (0, Vr.w)(rr) ? (0, Rr.jsx)("button", {
            type: "button",
            className: xr()("WorldGamemode", {
              Selected: Wr === rr
            }),
            disabled: gr,
            onClick: () => {
              or(rr)
            },
            style: {
              "--background-image": `url(${Zr.v[rr]})`
            },
            children: Zr.s[rr]
          }, rr) : null))
        })]
      })
    }

    function Xr(rr) {
      let {
        mapTypes: Wr,
        value: or,
        onChange: mr,
        showAll: gr,
        disabled: Xr = !1,
        children: nr
      } = rr;
      const {
        t: Sr
      } = (0, dr.v)();
      return (0, Rr.jsxs)("div", {
        className: xr()("BloxdForm MapTypeForm", {
          BasicOptions: !gr
        }),
        children: [(0, Rr.jsx)("div", {
          className: "SectionTitle",
          children: Sr("customLobby:mapType")
        }), (0, Rr.jsx)("div", {
          className: "SectionBody",
          children: Wr.map((rr => gr || (0, Vr.z)(rr) ? (0, Rr.jsx)("button", {
            type: "button",
            className: xr()("MapType", {
              Selected: or === rr
            }),
            disabled: Xr,
            onClick: () => {
              mr(rr)
            },
            style: {
              "--background-image": `url(${Zr.l[rr]})`
            },
            children: Zr.i[rr]
          }, rr) : null))
        }), nr]
      })
    }
  },
  7133: () => {},
  37071: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);