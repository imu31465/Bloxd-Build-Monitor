export const id = 157;
export const ids = [157];
export const modules = {
  38565: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(7047),
      Tk = jk(1413);

    function ck(kk) {
      let {
        locked: Rk,
        children: jk
      } = kk;
      const rk = (0, Qk.useRef)(null),
        ck = (0, wk.g)(rk, "y");
      return (0, Tk.jsx)("div", {
        ref: rk,
        className: Yk()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: ck.before,
          CreateCustomLobbyBodyMoreBelow: ck.after
        }),
        "data-pad-ignore": Rk || void 0,
        children: jk
      })
    }
  },
  41896: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      showFirstWorldSetupPopup: () => bk
    });
    jk(7957), jk(38547);
    var rk = jk(7094),
      Yk = jk(76),
      Qk = jk(3089),
      wk = jk(1528),
      Tk = jk(1828),
      ck = jk(38565),
      yk = jk(1867),
      Uk = jk(7960),
      Ak = jk(1970),
      Ck = jk(1642),
      Ek = jk(3014),
      Gk = jk(38556),
      Lk = jk(7087),
      Dk = jk(1413);

    function bk(kk) {
      const Rk = {
        requested: !1,
        closed: !1,
        requestClose: () => {}
      };
      Tk.NotificationProvider.showCustomPopup({
        body: jk => (0, Dk.jsx)(Bk, {
          flow: Rk,
          close: jk,
          ...kk
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        ignoreBackgroundPress: !0,
        onExitButton: () => {
          Rk.requestClose("x")
        },
        dismiss: () => {
          Rk.requestClose("back")
        },
        onClose: () => {
          Rk.closed = !0, Rk.requested || (0, Lk.o)("none")
        }
      })
    }

    function Bk(kk) {
      let {
        flow: Rk,
        close: jk,
        onCreating: Tk,
        onCreated: bk,
        onFailedClosed: Bk,
        join: Ik
      } = kk;
      const {
        t: dk
      } = (0, wk.D)(), [lk, Sk] = (0, Yk.useState)(rk.x), [qk, nk] = (0, Yk.useState)(!1), [Kk, ak] = (0, Yk.useState)(!1), [pk, zk] = (0, Yk.useState)(""), Fk = (0, Yk.useRef)(performance.now()), Hk = (0, Ek.e)();
      (0, Yk.useEffect)((() => {
        (0, Lk.x)()
      }), []);
      const Zk = () => (performance.now() - Fk.current) / 1e3,
        tk = kk => ({
          isEnabled: () => lk.plugins[kk],
          zK: Rk => {
            (0, Lk.s)({
              plugin: kk,
              enabled: Rk
            }), Sk({
              ...lk,
              plugins: {
                ...lk.plugins,
                [kk]: Rk
              }
            })
          }
        }),
        Xk = kk => {
          (0, Lk.h)(kk, Zk()), Rk.requested = !0, ak(!0), Tk(!0), zk(""), (0, Lk.u)(lk), Qk.c.createPersonalWorld(lk).then((kk => {
            Tk(!1);
            const rk = bk(kk);
            !Rk.closed && Hk.current ? (jk(), Ik(kk)) : rk || (0, Lk.o)("DA")
          }), (kk => {
            if (console.error("Failed to create personal world:", kk), Tk(!1), Rk.requested = !1, Rk.closed || !Hk.current) return (0, Lk.o)("none"), void Bk(kk);
            zk(kk.message), ak(!1)
          }))
        };
      (0, Yk.useLayoutEffect)((() => {
        Rk.requestClose = kk => {
          if (Rk.requested || pk) return (0, Lk.h)(kk, Zk()), void jk();
          Xk(kk)
        }
      }));
      const xk = (0, Lk.d)(lk, dk);
      return (0, Dk.jsxs)("div", {
        className: "CreateCustomLobby FirstWorldSetup",
        children: [(0, Dk.jsx)(Ck.c, {
          children: dk("homePage:myWorld")
        }), (0, Dk.jsxs)("div", {
          className: "FirstWorldSetupLead",
          children: [(0, Dk.jsx)("div", {
            className: "FirstWorldSetupSummary",
            children: xk
          }), (0, Dk.jsx)(Ak.j, {
            className: "FirstWorldSetupPlay",
            padDefaultFocus: !0,
            loading: Kk,
            onClick: () => {
              Xk("play")
            },
            children: dk("general:play")
          }), pk && (0, Dk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: pk
          }), (0, Dk.jsxs)("button", {
            type: "button",
            className: "FirstWorldSetupCustomise",
            "aria-expanded": qk,
            disabled: Kk,
            onClick: () => {
              qk || (0, Lk.k)(), nk(!qk)
            },
            children: [dk("general:customize"), (0, Dk.jsx)(yk.e, {
              name: qk ? "caret-up" : "caret-down"
            })]
          })]
        }), qk && (0, Dk.jsx)(ck.d, {
          locked: Kk,
          children: (0, Dk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Dk.jsx)(Gk.c, {
              value: lk.defaultGamemode,
              onChange: kk => {
                (0, rk.B)(kk) && kk !== lk.defaultGamemode && ((0, Lk.s)({
                  defaultGamemode: kk
                }), Sk({
                  ...lk,
                  defaultGamemode: kk
                }))
              },
              showAll: !1,
              disabled: Kk
            }), (0, Dk.jsx)(Gk.f, {
              mapTypes: rk.j,
              value: lk.mapType,
              onChange: kk => {
                (0, rk.C)(kk) && kk !== lk.mapType && ((0, Lk.s)({
                  mapType: kk
                }), Sk({
                  ...lk,
                  mapType: kk
                }))
              },
              showAll: !1,
              disabled: Kk
            }), (0, Dk.jsx)(Uk.c, {
              callbacks: {
                dayNight: tk("dayNight"),
                fallDamage: tk("fallDamage"),
                survivalGuns: tk("survivalGuns")
              },
              disabled: Kk,
              advancedMode: !1
            })]
          })
        })]
      })
    }
  },
  7960: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(7094),
      wk = jk(1528),
      Tk = jk(1606),
      ck = jk(1413);
    const yk = [...Qk.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Uk(kk) {
      const {
        disabled: Rk,
        hideWrapper: jk
      } = kk, {
        t: rk
      } = (0, wk.D)(), Yk = (kk.advancedMode ? yk.map((Rk => [Rk, kk.callbacks[Rk]])) : Qk.k.map((Rk => [Rk, kk.callbacks[Rk]]))).map((kk => {
        let [jk, rk] = kk;
        return (0, ck.jsx)(Ak, {
          plugin: jk,
          callbacks: rk,
          disabled: Rk
        }, jk)
      }));
      return jk ? (0, ck.jsx)("div", {
        className: "PluginsGrid",
        children: Yk
      }) : (0, ck.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, ck.jsx)("div", {
          className: "SectionTitle",
          children: rk("worldBuilder:pluginsSection")
        }), (0, ck.jsx)(Tk.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Yk
        })]
      })
    }

    function Ak(kk) {
      let {
        plugin: Rk,
        callbacks: {
          isEnabled: jk,
          zK: rk
        },
        disabled: Qk
      } = kk;
      const {
        t: yk
      } = (0, wk.D)(), Uk = jk();
      return (0, ck.jsxs)(Tk.b, {
        level: 2,
        className: Yk()("PluginCard", {
          PluginCardEnabled: Uk,
          PluginCardDisabledForm: Qk
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Qk || void 0,
        onClick: () => {
          Qk || rk(!Uk)
        },
        children: [(0, ck.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, ck.jsx)("img", {
            src: `/textures/games/classic/customGames/${Rk}.png`,
            alt: Rk
          })
        }), (0, ck.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, ck.jsx)("div", {
            className: "PluginCardTitle",
            children: yk(Ck[Rk])
          }), (0, ck.jsx)("div", {
            className: "PluginCardDescription",
            children: yk(Ek[Rk])
          })]
        }), (0, ck.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: yk(Uk ? "general:on" : "general:off")
        })]
      })
    }
    const Ck = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ek = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  38556: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      f: () => Ak
    });
    var rk = jk(1606),
      Yk = (jk(76), jk(1383)),
      Qk = jk.n(Yk),
      wk = jk(7094),
      Tk = jk(460),
      ck = jk(1528),
      yk = jk(1413);

    function Uk(kk) {
      let {
        value: Rk,
        onChange: jk,
        showAll: Yk,
        disabled: Uk = !1
      } = kk;
      const {
        t: Ak
      } = (0, ck.D)();
      return (0, yk.jsxs)("div", {
        className: Qk()("BloxdForm GamemodeForm", {
          BasicOptions: !Yk
        }),
        children: [(0, yk.jsx)("div", {
          className: "SectionTitle",
          children: Ak("classic:defaultGamemode")
        }), (0, yk.jsx)(rk.b, {
          level: 2,
          className: "SectionBody",
          children: wk.K.map((kk => Yk || (0, wk.B)(kk) ? (0, yk.jsx)("button", {
            type: "button",
            className: Qk()("WorldGamemode", {
              Selected: Rk === kk
            }),
            disabled: Uk,
            onClick: () => {
              jk(kk)
            },
            style: {
              "--background-image": `url(${Tk.A[kk]})`
            },
            children: Tk.x[kk]
          }, kk) : null))
        })]
      })
    }

    function Ak(kk) {
      let {
        mapTypes: Rk,
        value: jk,
        onChange: Yk,
        showAll: Uk,
        disabled: Ak = !1,
        children: Ck
      } = kk;
      const {
        t: Ek
      } = (0, ck.D)();
      return (0, yk.jsxs)("div", {
        className: Qk()("BloxdForm MapTypeForm", {
          BasicOptions: !Uk
        }),
        children: [(0, yk.jsx)("div", {
          className: "SectionTitle",
          children: Ek("customLobby:mapType")
        }), (0, yk.jsx)(rk.b, {
          level: 2,
          className: "SectionBody",
          children: Rk.map((kk => Uk || (0, wk.C)(kk) ? (0, yk.jsx)("button", {
            type: "button",
            className: Qk()("MapType", {
              Selected: jk === kk
            }),
            disabled: Ak,
            onClick: () => {
              Yk(kk)
            },
            style: {
              "--background-image": `url(${Tk.p[kk]})`
            },
            children: Tk.m[kk]
          }, kk) : null))
        }), Ck]
      })
    }
  },
  7957: () => {},
  38547: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);