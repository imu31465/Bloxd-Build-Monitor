export const id = 149;
export const ids = [149, 150];
export const modules = {
  39739: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(2409),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        locked: ek,
        children: Ck
      } = kk;
      const Xk = (0, Tk.useRef)(null),
        Gk = (0, wk.e)(Xk, "y");
      return (0, ik.jsx)("div", {
        ref: Xk,
        className: Sk()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Gk.before,
          CreateCustomLobbyBodyMoreBelow: Gk.after
        }),
        "data-pad-ignore": ek || void 0,
        children: Ck
      })
    }
  },
  42841: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      showFirstWorldSetupPopup: () => Jk
    });
    Ck(8765), Ck(39726);
    var Xk = Ck(8779),
      Sk = Ck(62),
      Tk = Ck(3259),
      wk = Ck(1510),
      ik = Ck(1874),
      Gk = Ck(39739),
      Vk = Ck(8773),
      Yk = Ck(2007),
      dk = Ck(1618),
      uk = Ck(3168),
      Kk = Ck(39735),
      Qk = Ck(1402);

    function Jk(kk) {
      const ek = {
        closed: !1
      };
      ik.NotificationProvider.showCustomPopup({
        body: Ck => (0, Qk.jsx)(Pk, {
          flow: ek,
          close: Ck,
          ...kk
        }),
        middleScreenPopupClassName: "CreateCustomLobbyPopup",
        onClose: () => {
          ek.closed = !0
        }
      })
    }

    function Pk(kk) {
      let {
        flow: ek,
        close: Ck,
        onCreating: ik,
        onCreated: Jk,
        onFailedClosed: Pk,
        join: xk
      } = kk;
      const {
        t: ck
      } = (0, wk.D)(), [Ak, yk] = (0, Sk.useState)(Xk.t), [Uk, Rk] = (0, Sk.useState)(!1), [lk, pk] = (0, Sk.useState)(""), nk = (0, uk.b)(), fk = kk => ({
        isEnabled: () => Ak.plugins[kk],
        HZ: ek => {
          yk({
            ...Ak,
            plugins: {
              ...Ak.plugins,
              [kk]: ek
            }
          })
        }
      });
      return (0, Qk.jsxs)("div", {
        className: "CreateCustomLobby",
        children: [(0, Qk.jsx)(dk.c, {
          children: ck("homePage:myWorld")
        }), (0, Qk.jsx)(Gk.b, {
          locked: Uk,
          children: (0, Qk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [(0, Qk.jsx)(Kk.c, {
              value: Ak.defaultGamemode,
              onChange: kk => {
                (0, Xk.v)(kk) && kk !== Ak.defaultGamemode && yk({
                  ...Ak,
                  defaultGamemode: kk
                })
              },
              showAll: !1,
              disabled: Uk
            }), (0, Qk.jsx)(Kk.g, {
              mapTypes: Xk.f,
              value: Ak.mapType,
              onChange: kk => {
                (0, Xk.x)(kk) && kk !== Ak.mapType && yk({
                  ...Ak,
                  mapType: kk
                })
              },
              showAll: !1,
              disabled: Uk
            }), (0, Qk.jsx)(Vk.d, {
              callbacks: {
                dayNight: fk("dayNight"),
                fallDamage: fk("fallDamage"),
                survivalGuns: fk("survivalGuns")
              },
              disabled: Uk,
              advancedMode: !1
            })]
          })
        }), (0, Qk.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Qk.jsx)(Yk.i, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: Uk,
            onClick: () => {
              Rk(!0), ik(!0), pk(""), Tk.d.createPersonalWorld(Ak).then((kk => {
                ik(!1), Jk(kk), !ek.closed && nk.current && (Ck(), xk(kk))
              }), (kk => {
                console.error("Failed to create personal world:", kk), ik(!1), !ek.closed && nk.current ? (pk(kk.message), Rk(!1)) : Pk(kk)
              }))
            },
            children: ck("general:play")
          }), lk && (0, Qk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: lk
          })]
        })]
      })
    }
  },
  8773: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(8779),
      wk = Ck(1510),
      ik = Ck(1579),
      Gk = Ck(1402);
    const Vk = [...Tk.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Yk(kk) {
      const {
        disabled: ek,
        hideWrapper: Ck
      } = kk, {
        t: Xk
      } = (0, wk.D)(), Sk = (kk.advancedMode ? Vk.map((ek => [ek, kk.callbacks[ek]])) : Tk.h.map((ek => [ek, kk.callbacks[ek]]))).map((kk => {
        let [Ck, Xk] = kk;
        return (0, Gk.jsx)(dk, {
          plugin: Ck,
          callbacks: Xk,
          disabled: ek
        }, Ck)
      }));
      return Ck ? (0, Gk.jsx)("div", {
        className: "PluginsGrid",
        children: Sk
      }) : (0, Gk.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Gk.jsx)("div", {
          className: "SectionTitle",
          children: Xk("worldBuilder:pluginsSection")
        }), (0, Gk.jsx)(ik.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Sk
        })]
      })
    }

    function dk(kk) {
      let {
        plugin: ek,
        callbacks: {
          isEnabled: Ck,
          HZ: Xk
        },
        disabled: Tk
      } = kk;
      const {
        t: Vk
      } = (0, wk.D)(), Yk = Ck();
      return (0, Gk.jsxs)(ik.e, {
        level: 2,
        className: Sk()("PluginCard", {
          PluginCardEnabled: Yk,
          PluginCardDisabledForm: Tk
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Tk || void 0,
        onClick: () => {
          Tk || Xk(!Yk)
        },
        children: [(0, Gk.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Gk.jsx)("img", {
            src: `/textures/games/classic/customGames/${ek}.png`,
            alt: ek
          })
        }), (0, Gk.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Gk.jsx)("div", {
            className: "PluginCardTitle",
            children: Vk(uk[ek])
          }), (0, Gk.jsx)("div", {
            className: "PluginCardDescription",
            children: Vk(Kk[ek])
          })]
        }), (0, Gk.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Vk(Yk ? "general:on" : "general:off")
        })]
      })
    }
    const uk = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Kk = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  39735: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      g: () => dk
    });
    var Xk = Ck(1579),
      Sk = (Ck(62), Ck(1363)),
      Tk = Ck.n(Sk),
      wk = Ck(8779),
      ik = Ck(447),
      Gk = Ck(1510),
      Vk = Ck(1402);

    function Yk(kk) {
      let {
        value: ek,
        onChange: Ck,
        showAll: Sk,
        disabled: Yk = !1
      } = kk;
      const {
        t: dk
      } = (0, Gk.D)();
      return (0, Vk.jsxs)("div", {
        className: Tk()("BloxdForm GamemodeForm", {
          BasicOptions: !Sk
        }),
        children: [(0, Vk.jsx)("div", {
          className: "SectionTitle",
          children: dk("classic:defaultGamemode")
        }), (0, Vk.jsx)(Xk.e, {
          level: 2,
          className: "SectionBody",
          children: wk.D.map((kk => Sk || (0, wk.v)(kk) ? (0, Vk.jsx)("button", {
            type: "button",
            className: Tk()("WorldGamemode", {
              Selected: ek === kk
            }),
            disabled: Yk,
            onClick: () => {
              Ck(kk)
            },
            style: {
              "--background-image": `url(${ik.F[kk]})`
            },
            children: ik.C[kk]
          }, kk) : null))
        })]
      })
    }

    function dk(kk) {
      let {
        mapTypes: ek,
        value: Ck,
        onChange: Sk,
        showAll: Yk,
        disabled: dk = !1,
        children: uk
      } = kk;
      const {
        t: Kk
      } = (0, Gk.D)();
      return (0, Vk.jsxs)("div", {
        className: Tk()("BloxdForm MapTypeForm", {
          BasicOptions: !Yk
        }),
        children: [(0, Vk.jsx)("div", {
          className: "SectionTitle",
          children: Kk("customLobby:mapType")
        }), (0, Vk.jsx)(Xk.e, {
          level: 2,
          className: "SectionBody",
          children: ek.map((kk => Yk || (0, wk.x)(kk) ? (0, Vk.jsx)("button", {
            type: "button",
            className: Tk()("MapType", {
              Selected: Ck === kk
            }),
            disabled: dk,
            onClick: () => {
              Sk(kk)
            },
            style: {
              "--background-image": `url(${ik.m[kk]})`
            },
            children: ik.l[kk]
          }, kk) : null))
        }), uk]
      })
    }
  },
  8779: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Tk,
      D: () => ik,
      F: () => Vk,
      b: () => wk,
      e: () => Sk,
      f: () => dk,
      h: () => uk,
      i: () => Pk,
      l: () => Gk,
      p: () => Xk,
      t: () => Kk,
      v: () => Qk,
      x: () => Jk
    });
    const Xk = ["public", "unlisted", "private"],
      Sk = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Tk = 20,
      wk = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      ik = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Gk = ["default", "customSchematic"],
      Vk = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Yk = ["survival", "peaceful", "creative"],
      dk = ["default", "flat", "twoDimensions", "skyGrid"],
      uk = ["dayNight", "fallDamage", "survivalGuns"],
      Kk = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function Jk(kk) {
      return dk.includes(kk)
    }
    const Pk = ["global", "perLobby", "none"]
  },
  8765: () => {},
  39726: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);