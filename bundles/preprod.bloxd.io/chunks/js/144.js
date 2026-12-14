export const id = 144;
export const ids = [144];
export const modules = {
  37613: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(6706),
      Dp = gp(1620);

    function ap(pp) {
      let {
        locked: op,
        children: gp
      } = pp;
      const Zp = (0, zp.useRef)(null),
        ap = (0, Op.e)(Zp, "y");
      return (0, Dp.jsx)("div", {
        ref: Zp,
        className: Tp()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: ap.before,
          CreateCustomLobbyBodyMoreBelow: ap.after
        }),
        "data-pad-ignore": op || void 0,
        children: gp
      })
    }
  },
  41166: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      showFirstWorldSetupPopup: () => Up
    });
    gp(7569), gp(37600);
    var Zp = gp(6752),
      Tp = gp(64),
      zp = gp(3033),
      Op = gp(1521),
      Dp = gp(1840),
      ap = gp(37613),
      Bp = gp(1875),
      Ip = gp(7574),
      lp = gp(1954),
      bp = gp(1655),
      jp = gp(2958),
      qp = gp(37611),
      Cp = gp(6746),
      ip = gp(1620);

    function Up(pp) {
      const op = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Dp.NotificationProvider.showCustomPopup({
        body: gp => (0, ip.jsx)(rp, {
          flow: op,
          close: gp,
          ...pp
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          op.requestClose("x")
        },
        dismiss: () => {
          op.requestClose("back")
        },
        onClose: () => {
          op.closed = !0, op.requested || (0, Cp.q)("none")
        }
      })
    }

    function rp(pp) {
      let {
        flow: op,
        close: gp,
        onCreating: Dp,
        onCreated: Up,
        onFailedClosed: rp,
        join: dp
      } = pp;
      const {
        t: Vp
      } = (0, Op.D)(), [vp, Sp] = (0, Tp.useState)(Zp.w), [Rp, Fp] = (0, Tp.useState)(!1), [Ap, yp] = (0, Tp.useState)(!1), [sp, Jp] = (0, Tp.useState)(""), Lp = (0, Tp.useRef)(performance.now()), kp = (0, jp.d)();
      (0, Tp.useEffect)((() => {
        (0, Cp.B)()
      }), []);
      const Mp = () => (performance.now() - Lp.current) / 1e3,
        np = pp => ({
          isEnabled: () => vp.plugins[pp],
          dF: op => {
            (0, Cp.u)({
              plugin: pp,
              enabled: op
            }), Sp({
              ...vp,
              plugins: {
                ...vp.plugins,
                [pp]: op
              }
            })
          }
        }),
        Xp = pp => {
          (0, Cp.j)(pp, Mp()), op.requested = !0, yp(!0), Dp(!0), Jp(""), (0, Cp.y)(vp), zp.e.createPersonalWorld(vp).then((pp => {
            Dp(!1);
            const Zp = Up(pp);
            !op.closed && kp.current ? (gp(), dp(pp)) : Zp || (0, Cp.q)("Ol")
          }), (pp => {
            if (console.error("Failed to create personal world:", pp), Dp(!1), op.requested = !1, op.closed || !kp.current) return (0, Cp.q)("none"), void rp(pp);
            Jp(pp.message), yp(!1)
          }))
        };
      (0, Tp.useLayoutEffect)((() => {
        op.requestClose = pp => {
          if (op.requested || sp) return (0, Cp.j)(pp, Mp()), void gp();
          Xp(pp)
        }
      }));
      const mp = (0, Cp.g)(vp, Vp);
      return (0, ip.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, ip.jsx)(bp.b, {
          children: Vp("homePage:myWorld")
        }), (0, ip.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, ip.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: mp
          }), (0, ip.jsx)(lp.m, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Ap,
            onClick: () => {
              Xp("play")
            },
            children: Vp("general:play")
          }), sp && (0, ip.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: sp
          }), (0, ip.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": Rp,
            disabled: Ap,
            onClick: () => {
              Rp || (0, Cp.m)(), Fp(!Rp)
            },
            children: [Vp("general:customize"), (0, ip.jsx)(Bp.e, {
              name: Rp ? "caret-up" : "caret-down"
            })]
          })]
        }), Rp && (0, ip.jsx)(ap.c, {
          locked: Ap,
          children: (0, ip.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, ip.jsx)(qp.e, {
              value: vp.defaultGamemode,
              onChange: pp => {
                (0, Zp.y)(pp) && pp !== vp.defaultGamemode && ((0, Cp.u)({
                  defaultGamemode: pp
                }), Sp({
                  ...vp,
                  defaultGamemode: pp
                }))
              },
              showAll: !1,
              disabled: Ap
            }), (0, ip.jsx)(qp.h, {
              mapTypes: Zp.h,
              value: vp.mapType,
              onChange: pp => {
                (0, Zp.A)(pp) && pp !== vp.mapType && ((0, Cp.u)({
                  mapType: pp
                }), Sp({
                  ...vp,
                  mapType: pp
                }))
              },
              showAll: !1,
              disabled: Ap
            }), (0, ip.jsx)(Ip.c, {
              callbacks: {
                dayNight: np("dayNight"),
                fallDamage: np("fallDamage"),
                survivalGuns: np("survivalGuns")
              },
              disabled: Ap,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7574: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(6752),
      Op = gp(1521),
      Dp = gp(1607),
      ap = gp(1620);
    const Bp = [...zp.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Ip(pp) {
      const {
        disabled: op,
        hideWrapper: gp
      } = pp, {
        t: Zp
      } = (0, Op.D)(), Tp = (pp.advancedMode ? Bp.map((op => [op, pp.callbacks[op]])) : zp.i.map((op => [op, pp.callbacks[op]]))).map((pp => {
        let [gp, Zp] = pp;
        return (0, ap.jsx)(lp, {
          plugin: gp,
          callbacks: Zp,
          disabled: op
        }, gp)
      }));
      return gp ? (0, ap.jsx)("div", {
        className: "PluginsGrid",
        children: Tp
      }) : (0, ap.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ap.jsx)("div", {
          className: "SectionTitle",
          children: Zp("worldBuilder:pluginsSection")
        }), (0, ap.jsx)(Dp.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Tp
        })]
      })
    }

    function lp(pp) {
      let {
        plugin: op,
        callbacks: {
          isEnabled: gp,
          dF: Zp
        },
        disabled: zp
      } = pp;
      const {
        t: Bp
      } = (0, Op.D)(), Ip = gp();
      return (0, ap.jsxs)(Dp.b, {
        level: 2,
        className: Tp()("PluginCard", {
          PluginCardEnabled: Ip,
          PluginCardDisabledForm: zp
        }),
        "data-pad-focusable": !0,
        "aria-disabled": zp || void 0,
        onClick: () => {
          zp || Zp(!Ip)
        },
        children: [(0, ap.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ap.jsx)("img", {
            src: `/textures/games/classic/customGames/${op}.png`,
            alt: op
          })
        }), (0, ap.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ap.jsx)("div", {
            className: "PluginCardTitle",
            children: Bp(bp[op])
          }), (0, ap.jsx)("div", {
            className: "PluginCardDescription",
            children: Bp(jp[op])
          })]
        }), (0, ap.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Bp(Ip ? "general:on" : "general:off")
        })]
      })
    }
    const bp = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      jp = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  37611: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      h: () => lp
    });
    var Zp = gp(1607),
      Tp = (gp(64), gp(1396)),
      zp = gp.n(Tp),
      Op = gp(6752),
      Dp = gp(432),
      ap = gp(1521),
      Bp = gp(1620);

    function Ip(pp) {
      let {
        value: op,
        onChange: gp,
        showAll: Tp,
        disabled: Ip = !1
      } = pp;
      const {
        t: lp
      } = (0, ap.D)();
      return (0, Bp.jsxs)("div", {
        className: zp()("BloxdForm GamemodeForm", {
          BasicOptions: !Tp
        }),
        children: [(0, Bp.jsx)("div", {
          className: "SectionTitle",
          children: lp("classic:defaultGamemode")
        }), (0, Bp.jsx)(Zp.b, {
          level: 2,
          className: "SectionBody",
          children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
            type: "button",
            className: zp()("WorldGamemode", {
              Selected: op === pp
            }),
            disabled: Ip,
            onClick: () => {
              gp(pp)
            },
            style: {
              "--background-image": `url(${Dp.C[pp]})`
            },
            children: Dp.y[pp]
          }, pp) : null))
        })]
      })
    }

    function lp(pp) {
      let {
        mapTypes: op,
        value: gp,
        onChange: Tp,
        showAll: Ip,
        disabled: lp = !1,
        children: bp
      } = pp;
      const {
        t: jp
      } = (0, ap.D)();
      return (0, Bp.jsxs)("div", {
        className: zp()("BloxdForm MapTypeForm", {
          BasicOptions: !Ip
        }),
        children: [(0, Bp.jsx)("div", {
          className: "SectionTitle",
          children: jp("customLobby:mapType")
        }), (0, Bp.jsx)(Zp.b, {
          level: 2,
          className: "SectionBody",
          children: op.map((pp => Ip || (0, Op.A)(pp) ? (0, Bp.jsx)("button", {
            type: "button",
            className: zp()("MapType", {
              Selected: gp === pp
            }),
            disabled: lp,
            onClick: () => {
              Tp(pp)
            },
            style: {
              "--background-image": `url(${Dp.s[pp]})`
            },
            children: Dp.o[pp]
          }, pp) : null))
        }), bp]
      })
    }
  },
  7569: () => {},
  37600: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);