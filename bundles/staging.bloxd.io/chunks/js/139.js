export const id = 139;
export const ids = [139];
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
  40170: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      showFirstWorldSetupV2Popup: () => Nr
    });
    or(7133), or(37071);
    var mr = or(6364),
      xr = or(68),
      Vr = or(2713),
      Zr = or(1329),
      dr = or(1604),
      Rr = or(37084),
      gr = or(7139),
      Xr = or(1733),
      nr = or(2635),
      Sr = or(37081),
      Er = or(6357),
      Br = or(1425);

    function Nr(rr) {
      const Wr = {
        requested: !1,
        closed: !1
      };
      dr.NotificationProvider.showCustomPopup({
        body: or => (0, Br.jsx)(Ur, {
          flow: Wr,
          close: or,
          ...rr
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Wr.closed = !0, Wr.requested || (0, Er.p)("none")
        }
      })
    }

    function Ur(rr) {
      let {
        flow: Wr,
        close: or,
        onCreating: dr,
        onCreated: Nr,
        onFailedClosed: Ur,
        join: zr
      } = rr;
      const {
        t: Dr
      } = (0, Zr.v)(), [pr, Kr] = (0, xr.useState)(mr.v), [Lr, lr] = (0, xr.useState)(!1), [Qr, Fr] = (0, xr.useState)(""), ar = (0, nr.d)();
      (0, xr.useEffect)((() => {
        (0, Er.v)()
      }), []);
      const Cr = rr => ({
        isEnabled: () => pr.plugins[rr],
        YF: Wr => {
          (0, Er.q)({
            plugin: rr,
            enabled: Wr
          }), Kr({
            ...pr,
            plugins: {
              ...pr.plugins,
              [rr]: Wr
            }
          })
        }
      });
      return (0, Br.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Br.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Br.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Dr("homePage:myWorld")
          })
        }), (0, Br.jsx)(Rr.c, {
          locked: Lr,
          children: (0, Br.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Br.jsx)(Sr.d, {
              value: pr.defaultGamemode,
              onChange: rr => {
                (0, mr.w)(rr) && rr !== pr.defaultGamemode && ((0, Er.q)({
                  defaultGamemode: rr
                }), Kr({
                  ...pr,
                  defaultGamemode: rr
                }))
              },
              showAll: !1,
              disabled: Lr
            }), (0, Br.jsx)(Sr.g, {
              mapTypes: mr.k,
              value: pr.mapType,
              onChange: rr => {
                (0, mr.z)(rr) && rr !== pr.mapType && ((0, Er.q)({
                  mapType: rr
                }), Kr({
                  ...pr,
                  mapType: rr
                }))
              },
              showAll: !1,
              disabled: Lr
            }), (0, Br.jsx)(gr.c, {
              callbacks: {
                dayNight: Cr("dayNight"),
                fallDamage: Cr("fallDamage"),
                survivalGuns: Cr("survivalGuns")
              },
              disabled: Lr,
              advancedMode: !1
            })]
          })
        }), (0, Br.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Br.jsx)(Xr.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Lr,
            onClick: () => {
              Wr.requested = !0, lr(!0), dr(!0), Fr(""), (0, Er.r)(pr), Vr.d.createPersonalWorld(pr).then((rr => {
                dr(!1);
                const mr = Nr(rr);
                !Wr.closed && ar.current ? (or(), zr(rr)) : mr || (0, Er.p)("pn")
              }), (rr => {
                if (console.error("Failed to create personal world:", rr), dr(!1), Wr.requested = !1, Wr.closed || !ar.current) return (0, Er.p)("none"), void Ur(rr);
                Fr(rr.message), lr(!1)
              }))
            },
            children: Dr("general:play")
          }), Qr && (0, Br.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Qr
          })]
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