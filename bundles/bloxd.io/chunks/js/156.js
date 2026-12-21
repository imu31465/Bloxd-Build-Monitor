export const id = 156;
export const ids = [156];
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
  41893: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      showFirstWorldSetupV2Popup: () => Dk
    });
    jk(7957), jk(38547);
    var rk = jk(7094),
      Yk = jk(76),
      Qk = jk(3089),
      wk = jk(1528),
      Tk = jk(1828),
      ck = jk(38565),
      yk = jk(7960),
      Uk = jk(1970),
      Ak = jk(1642),
      Ck = jk(3014),
      Ek = jk(38556),
      Gk = jk(7087),
      Lk = jk(1413);

    function Dk(kk) {
      const Rk = {
        requested: !1,
        closed: !1
      };
      Tk.NotificationProvider.showCustomPopup({
        body: jk => (0, Lk.jsx)(bk, {
          flow: Rk,
          close: jk,
          ...kk
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          Rk.closed = !0, Rk.requested || (0, Gk.o)("none")
        }
      })
    }

    function bk(kk) {
      let {
        flow: Rk,
        close: jk,
        onCreating: Tk,
        onCreated: Dk,
        onFailedClosed: bk,
        join: Bk
      } = kk;
      const {
        t: Ik
      } = (0, wk.D)(), [dk, lk] = (0, Yk.useState)(rk.x), [Sk, qk] = (0, Yk.useState)(!1), [nk, Kk] = (0, Yk.useState)(""), ak = (0, Ck.e)();
      (0, Yk.useEffect)((() => {
        (0, Gk.x)()
      }), []);
      const pk = kk => ({
        isEnabled: () => dk.plugins[kk],
        zK: Rk => {
          (0, Gk.s)({
            plugin: kk,
            enabled: Rk
          }), lk({
            ...dk,
            plugins: {
              ...dk.plugins,
              [kk]: Rk
            }
          })
        }
      });
      return (0, Lk.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Lk.jsx)(Ak.c, {
          children: Ik("homePage:myWorld")
        }), (0, Lk.jsx)(ck.d, {
          locked: Sk,
          children: (0, Lk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Lk.jsx)(Ek.c, {
              value: dk.defaultGamemode,
              onChange: kk => {
                (0, rk.B)(kk) && kk !== dk.defaultGamemode && ((0, Gk.s)({
                  defaultGamemode: kk
                }), lk({
                  ...dk,
                  defaultGamemode: kk
                }))
              },
              showAll: !1,
              disabled: Sk
            }), (0, Lk.jsx)(Ek.f, {
              mapTypes: rk.j,
              value: dk.mapType,
              onChange: kk => {
                (0, rk.C)(kk) && kk !== dk.mapType && ((0, Gk.s)({
                  mapType: kk
                }), lk({
                  ...dk,
                  mapType: kk
                }))
              },
              showAll: !1,
              disabled: Sk
            }), (0, Lk.jsx)(yk.c, {
              callbacks: {
                dayNight: pk("dayNight"),
                fallDamage: pk("fallDamage"),
                survivalGuns: pk("survivalGuns")
              },
              disabled: Sk,
              advancedMode: !1
            })]
          })
        }), (0, Lk.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Lk.jsx)(Uk.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Sk,
            onClick: () => {
              Rk.requested = !0, qk(!0), Tk(!0), Kk(""), (0, Gk.u)(dk), Qk.c.createPersonalWorld(dk).then((kk => {
                Tk(!1);
                const rk = Dk(kk);
                !Rk.closed && ak.current ? (jk(), Bk(kk)) : rk || (0, Gk.o)("DA")
              }), (kk => {
                if (console.error("Failed to create personal world:", kk), Tk(!1), Rk.requested = !1, Rk.closed || !ak.current) return (0, Gk.o)("none"), void bk(kk);
                Kk(kk.message), qk(!1)
              }))
            },
            children: Ik("general:play")
          }), nk && (0, Lk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: nk
          })]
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