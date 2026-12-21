export const id = 149;
export const ids = [149];
export const modules = {
  8001: (kk, Rk, jk) => {
    var rk = jk(8010);

    function Yk() {}

    function Qk() {}
    Qk.resetWarningCache = Yk, kk.exports = function() {
      function kk(kk, Rk, jk, Yk, Qk, wk) {
        if (wk !== rk) {
          var Tk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Tk.name = "Invariant Violation", Tk
        }
      }

      function Rk() {
        return kk
      }
      kk.isRequired = kk;
      var jk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: Rk,
        element: kk,
        elementType: kk,
        instanceOf: Rk,
        node: kk,
        objectOf: Rk,
        oneOf: Rk,
        oneOfType: Rk,
        shape: Rk,
        exact: Rk,
        checkPropTypes: Qk,
        resetWarningCache: Yk
      };
      return jk.PropTypes = jk, jk
    }
  },
  7994: (kk, Rk, jk) => {
    kk.exports = jk(8001)()
  },
  8010: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38539: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      CreateCustomLobby: () => Zk
    });
    var rk = jk(1606),
      Yk = (jk(38547), jk(7094)),
      Qk = jk(76),
      wk = jk(2307),
      Tk = jk(1383),
      ck = jk.n(Tk),
      yk = jk(5237),
      Uk = jk(1463),
      Ak = jk(1543),
      Ck = jk(3089),
      Ek = jk(1970),
      Gk = jk(38551),
      Lk = jk(1528),
      Dk = jk(138),
      bk = jk(2034),
      Bk = jk(21),
      Ik = jk(1973),
      dk = jk(776),
      lk = jk(7953),
      Sk = jk(147),
      qk = jk(791),
      nk = jk(446),
      Kk = jk(7960),
      ak = jk(1867),
      pk = jk(38556),
      zk = jk(38565),
      Fk = jk(1642),
      Hk = jk(1413);

    function Zk(kk) {
      var Rk, jk, Tk, Zk;
      let {
        gameNameWithVariation: tk,
        close: Xk,
        initialDefaultGamemode: xk
      } = kk;
      const {
        t: Jk
      } = (0, Lk.D)(), Nk = (0, bk.useNavigatePreserveSearch)(), [vk, fk] = (0, Qk.useState)("Enter"), [ik, Vk] = (0, Qk.useState)(""), sk = Qk.useRef(null), uk = null === (Rk = Sk.c[tk]) || void 0 === Rk ? void 0 : Rk.showWorldsInsteadOfCustomLobbies, Pk = uk ? 1 : null === (jk = Sk.c[tk]) || void 0 === jk ? void 0 : jk.customLobbyCustomSchematicLimit, [mk, hk] = (0, Qk.useState)(!uk);
      xk || (xk = "classic_creative" === tk || "classic_creativeFlat" === tk ? "creative" : "classic" === tk ? "peaceful" : "survival");
      const gk = {
        baseOptions: {
          gameNameWithVariation: uk ? "classic" : tk,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === tk ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      uk && (gk.worldOptions = {
        defaultGamemode: xk,
        disableProtectors: !1,
        spawnProtection: !0,
        disableTpRequests: !1,
        disableTribeCreation: !1,
        disableLobbySpawn: !1,
        voidDeathHeight: -1e4,
        worldBorder: null,
        disableFallDamage: !0,
        disableMobs: !1,
        disableReplays: !1,
        worldGenSeed: "",
        enableSmpMarketplace: !1,
        enableSurvivalGuns: !1,
        enableSpawnReset: !1,
        enableDayNight: !0
      });
      const [ek, Wk] = (0, Qk.useState)(gk), [Ok, Mk] = (0, Qk.useState)(null);

      function kR(kk, Rk) {
        Wk({
          ...ek,
          baseOptions: {
            ...ek.baseOptions,
            [kk]: Rk
          }
        })
      }

      function RR(kk, Rk) {
        Wk({
          ...ek,
          listedOptions: {
            ...ek.listedOptions,
            [kk]: Rk
          }
        })
      }

      function jR(kk, Rk) {
        Wk({
          ...ek,
          worldOptions: {
            ...ek.worldOptions,
            [kk]: Rk
          }
        })
      }

      function rR(kk) {
        Wk({
          ...ek,
          mapOptions: {
            ...ek.mapOptions,
            ...kk
          }
        })
      }(0, Qk.useEffect)((() => {
        Ck.c.getNewStarterName().then((kk => {
          Wk((Rk => "" !== Rk.baseOptions.name ? Rk : {
            ...Rk,
            baseOptions: {
              ...Rk.baseOptions,
              name: kk
            }
          }))
        })).catch((kk => {
          console.error("Error getting new starter name:", kk)
        }))
      }), []), (0, Qk.useEffect)((() => {
        "customSchematic" === ek.mapOptions.mapType && null === Ok && (0, Uk.postJsonWithMetricsCookiesAndJsonResponse)(`${Ak.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((kk => {
          Mk(kk)
        }))
      }), [ek.mapOptions.mapType, Ok]);
      const YR = {
          tpRequests: {
            isEnabled: () => !ek.worldOptions.disableTpRequests,
            zK: kk => {
              jR("disableTpRequests", !kk)
            }
          },
          spawnProtection: {
            isEnabled: () => ek.worldOptions.spawnProtection,
            zK: kk => {
              jR("spawnProtection", kk)
            }
          },
          spawnReset: {
            isEnabled: () => ek.worldOptions.enableSpawnReset,
            zK: kk => {
              jR("enableSpawnReset", kk)
            }
          },
          smpMarketplace: {
            isEnabled: () => ek.worldOptions.enableSmpMarketplace,
            zK: kk => {
              jR("enableSmpMarketplace", kk)
            }
          },
          survivalGuns: {
            isEnabled: () => ek.worldOptions.enableSurvivalGuns,
            zK: kk => {
              jR("enableSurvivalGuns", kk)
            }
          },
          fallDamage: {
            isEnabled: () => !ek.worldOptions.disableFallDamage,
            zK: kk => {
              jR("disableFallDamage", !kk)
            }
          },
          dayNight: {
            isEnabled: () => ek.worldOptions.enableDayNight,
            zK: kk => {
              jR("enableDayNight", kk)
            }
          }
        },
        QR = "Enter" !== vk,
        wR = (0, Hk.jsx)(lk.h, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== vk,
          children: (0, Hk.jsx)(wk.d, {
            domRef: sk,
            onValueChange: (kk, Rk) => {
              const jk = (0, nk.tb)(kk);
              kR("name", jk), sk.current.value = jk
            },
            maxLength: nk.K,
            defaultValue: ek.baseOptions.name
          })
        });
      return (0, Hk.jsxs)("div", {
        className: ck()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === vk,
          AdvancedMode: mk
        }),
        children: [(0, Hk.jsx)(Fk.c, {
          children: Jk(uk ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === vk && (0, Hk.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Hk.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Hk.jsx)(ak.e, {
              name: "check"
            }), (0, Hk.jsx)(Ik.b, {})]
          }), (0, Hk.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Hk.jsx)(Ek.j, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Bk.m)("worldCreation"), Nk((0, Dk.e)(tk, ek.baseOptions.name))
              },
              children: Jk("homePage:joinLobbyName", {
                lobbyName: ek.baseOptions.name
              })
            })
          })]
        }), (0, Hk.jsx)(zk.d, {
          locked: QR,
          children: (0, Hk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!mk && wR, mk && (0, Hk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hk.jsx)("div", {
                className: "SectionTitle",
                children: Jk("customLobby:generalOptions")
              }), (0, Hk.jsxs)(rk.b, {
                level: 2,
                className: "SectionBody",
                children: [wR, (0, Hk.jsx)(lk.h, {
                  label: "customLobby:visibility",
                  circleInfoText: Jk("customLobby:visibilityDescription"),
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(yk.c, {
                    options: Yk.t.map((kk => ({
                      value: kk,
                      label: Yk.f[kk]
                    }))),
                    value: ek.baseOptions.visibility,
                    onChange: kk => {
                      kR("visibility", kk.value)
                    }
                  })
                })]
              })]
            }), uk && (0, Hk.jsx)(pk.c, {
              value: ek.worldOptions.defaultGamemode,
              onChange: kk => {
                jR("defaultGamemode", kk)
              },
              showAll: mk,
              disabled: QR
            }), (uk || !(0, dk.B)(Pk) && Pk > 0) && (0, Hk.jsx)(pk.f, {
              mapTypes: uk ? Yk.L : Yk.p,
              value: ek.mapOptions.mapType,
              onChange: kk => {
                const Rk = {
                  mapType: kk
                };
                "customSchematic" !== kk && (Rk.schematicIdList = []), rR(Rk)
              },
              showAll: mk,
              disabled: QR,
              children: "customSchematic" === ek.mapOptions.mapType && (0, Hk.jsxs)(Hk.Fragment, {
                children: [(0, Hk.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [uk && Jk("customLobby:selectWorldSchematic"), !uk && Jk("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Pk
                  })]
                }), (0, Hk.jsx)("div", {
                  className: ck()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== vk
                  }),
                  children: (0, Hk.jsx)(Gk.d, {
                    loading: null === Ok,
                    schematics: null !== Ok && void 0 !== Ok ? Ok : [],
                    onSchematicPicked: function(kk) {
                      const Rk = ek.mapOptions.schematicIdList;
                      if (Rk.includes(kk.schematicId)) rR({
                        schematicIdList: Rk.filter((Rk => Rk !== kk.schematicId))
                      });
                      else {
                        if (Pk && ek.mapOptions.schematicIdList.length >= Pk) return;
                        rR({
                          schematicIdList: [...ek.mapOptions.schematicIdList, kk.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ek.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), mk && (0, Hk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hk.jsx)("div", {
                className: "SectionTitle",
                children: Jk("customLobby:listedOptions")
              }), (0, Hk.jsxs)(rk.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, Hk.jsx)(lk.h, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(wk.d, {
                    onValueChange: (kk, Rk) => {
                      RR("description", kk)
                    },
                    maxLength: 100,
                    defaultValue: ek.listedOptions.description
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(rk.b, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, Hk.jsx)("input", {
                      type: "color",
                      value: ek.listedOptions.color,
                      onChange: kk => {
                        RR("color", kk.target.value)
                      }
                    })
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(wk.d, {
                    onValueChange: (kk, Rk) => {
                      RR("emojis", kk)
                    },
                    maxLength: 6,
                    defaultValue: ek.listedOptions.emojis
                  })
                })]
              })]
            }), mk && uk && (0, Hk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hk.jsx)("div", {
                className: "SectionTitle",
                children: Jk("customLobby:advancedOptions")
              }), (0, Hk.jsxs)(rk.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, Hk.jsx)(lk.h, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(wk.d, {
                    onValueChange: (kk, Rk) => {
                      jR("worldGenSeed", kk)
                    },
                    maxLength: nk.K
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(lk.e, {
                    checked: ek.worldOptions.disableProtectors,
                    setChecked: kk => {
                      jR("disableProtectors", kk)
                    }
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(lk.e, {
                    checked: ek.worldOptions.disableTribeCreation,
                    setChecked: kk => {
                      jR("disableTribeCreation", kk)
                    }
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)("input", {
                    type: "number",
                    max: qk.G,
                    value: null !== (Tk = ek.worldOptions.voidDeathHeight) && void 0 !== Tk ? Tk : "",
                    onChange: kk => {
                      const Rk = parseInt(kk.target.value);
                      jR("voidDeathHeight", isNaN(Rk) ? null : Rk)
                    }
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(lk.e, {
                    checked: ek.worldOptions.disableLobbySpawn,
                    setChecked: kk => {
                      jR("disableLobbySpawn", kk)
                    }
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)("input", {
                    type: "number",
                    min: qk.P,
                    max: qk.J,
                    value: null !== (Zk = ek.worldOptions.worldBorder) && void 0 !== Zk ? Zk : "",
                    onChange: kk => {
                      const Rk = parseInt(kk.target.value);
                      jR("worldBorder", isNaN(Rk) ? null : Rk)
                    }
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(lk.e, {
                    checked: ek.worldOptions.disableMobs,
                    setChecked: kk => {
                      jR("disableMobs", kk)
                    }
                  })
                }), (0, Hk.jsx)(lk.h, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== vk,
                  children: (0, Hk.jsx)(lk.e, {
                    checked: !0 === ek.worldOptions.disableReplays,
                    setChecked: kk => {
                      jR("disableReplays", kk)
                    }
                  })
                })]
              })]
            }), uk && (0, Hk.jsx)(Kk.c, {
              callbacks: YR,
              disabled: "Enter" !== vk,
              advancedMode: mk
            })]
          })
        }), (0, Hk.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Hk.jsx)(Ek.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== vk,
            onClick: () => {
              !async function() {
                if ("Enter" === vk) {
                  fk("Loading"), Vk("");
                  try {
                    await Ck.c.createCustomLobby(ek), fk("Success")
                  } catch (kk) {
                    Vk(kk.message), console.error(kk.message), fk("Enter")
                  }
                }
              }()
            },
            children: Jk("general:create")
          }), uk && (0, Hk.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": QR || void 0,
            children: (0, Hk.jsx)(lk.h, {
              label: "customLobby:showAdvancedOptions",
              disabled: QR,
              onLabelClick: () => {
                hk(!mk)
              },
              children: (0, Hk.jsx)(lk.e, {
                checked: mk,
                setChecked: hk
              })
            })
          }), ik && (0, Hk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ik
          })]
        })]
      })
    }
  },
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
  38551: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      e: () => Gk
    });
    var rk = jk(76),
      Yk = jk(1828),
      Qk = jk(1528),
      wk = jk(1982),
      Tk = jk(6534),
      ck = jk(7947),
      yk = jk(1606),
      Uk = jk(1642),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        loading: Rk,
        schematics: jk,
        onSchematicPicked: rk,
        selectedSchematicIdList: Yk = [],
        disableAutoExport: ck
      } = kk;
      const {
        t: yk
      } = (0, Qk.D)();
      return (0, Ak.jsxs)("div", {
        className: "SchematicList",
        children: [Rk && (0, Ak.jsx)(wk.c, {}), !Rk && 0 === jk.length && (0, Ak.jsx)("div", {
          className: "NoSchematicsText",
          children: yk("worldBuilder:noSavedSchematic")
        }), !Rk && jk.map((kk => (0, Ak.jsx)(Tk.e, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            rk(kk)
          },
          isSelected: Yk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && ck,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function Ek(kk) {
      let {
        ownedSchematics: Rk,
        currentWorldSchematicId: jk,
        onClose: Yk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), [Tk, Ek] = (0, rk.useState)(null);
      return (0, Ak.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Tk && (0, Ak.jsxs)(Ak.Fragment, {
          children: [(0, Ak.jsx)(Uk.c, {
            role: "heading",
            "aria-level": 1,
            children: wk("worldBuilder:schematicList")
          }), (0, Ak.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, Ak.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wk("worldBuilder:clickSchematicForOptions")
            }), (0, Ak.jsx)(yk.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Ak.jsx)(Ck, {
                loading: !1,
                schematics: Rk,
                onSchematicPicked: kk => {
                  Ek(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Tk && (0, Ak.jsx)(ck.i, {
          schematic: Tk,
          inSourceWorld: Tk.schematicId === jk,
          onSchematicUpdate: kk => {
            Ek(kk)
          },
          onClose: () => {
            Ek(null), Yk()
          }
        })]
      })
    }

    function Gk(kk) {
      let {
        ownedSchematics: Rk,
        currentWorldSchematicId: jk,
        onClose: rk
      } = kk;
      Yk.NotificationProvider.showCustomPopup({
        body: kk => (0, Ak.jsx)(Ek, {
          ownedSchematics: Rk,
          currentWorldSchematicId: jk,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: rk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7920: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1982),
      Tk = jk(5161),
      ck = jk(835),
      yk = jk(5114),
      Uk = jk(6556),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        game: Rk
      } = kk;
      const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rk = (0, yk.g)(Rk, jk),
        Ck = (0, Tk.f)(rk),
        Ek = void 0 !== Ck.blurhash;
      return (0, Ak.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
          loaderType: "Secondary"
        }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
          className: Yk()("SchematicImage", Uk.g, {
            SchematicImageFadeIn: Ck.fadeIn && !Ek
          }),
          style: (0, Uk.f)(Ck),
          children: (0, Ak.jsx)(Uk.b, {
            image: Ck
          })
        }), Ck.failed && (0, Ak.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ak.jsx)(Qk.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8035: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(7986),
      Tk = jk(1982),
      ck = jk(1528),
      yk = jk(6173),
      Uk = jk(6316),
      Ak = jk(1867),
      Ck = jk(6178),
      Ek = jk(8041),
      Gk = jk(8048),
      Lk = jk(1413);

    function Dk(kk) {
      let {
        folderName: Rk,
        onTexturePackUpdated: Yk,
        disabled: Dk = !1,
        maxFileSizeMb: bk,
        packOwner: Bk
      } = kk;
      const {
        t: Ik
      } = (0, ck.D)(), [dk, lk] = (0, rk.useState)(!1), [Sk, qk] = (0, rk.useState)(null), [nk, Kk] = (0, rk.useState)(null), ak = (0, rk.useRef)(null);
      async function pk(kk) {
        lk(!0);
        try {
          const Rk = await (0, yk.q)(kk);
          if ("customGame" === Bk && (0, Uk.i)(Rk)) return void qk(Ik(Uk.d));
          if (void 0 !== bk) {
            const kk = JSON.stringify(Rk).length / 1048576;
            if (kk > bk) return void qk(Ik("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: bk
            }))
          }
          qk(null), Kk(null), Yk(Rk), ak.current = Rk,
            function(kk, Rk) {
              const rk = kk.modelOverrides;
              rk && jk.e(309).then((() => jk(39368))).then((jk => {
                let {
                  packDisplayName: Yk,
                  refusedPackModels: Qk,
                  packModelSummary: wk
                } = jk;
                const Tk = Yk(kk.metaData);
                Rk(wk(Tk, Qk(Tk, rk, !1)))
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(Rk, (kk => {
              ak.current === Rk && Kk(kk)
            }))
        } catch (Rk) {
          if (Rk instanceof Ck.b) {
            const kk = "customTexturePack:invalidPack" !== Rk.translationKey || (0, Gk.e)() ? Rk.translationKey : "customTexturePack:invalidPackZip";
            qk((0, Ek.k)(Ik, kk, Rk.params))
          } else console.error("Couldn't read the texture pack", Rk), qk(Ik("customTexturePack:errorTitle"))
        } finally {
          lk(!1)
        }
      }
      const {
        getRootProps: zk,
        getInputProps: Fk,
        isDragActive: Hk,
        open: Zk
      } = (0, wk.e)({
        onDrop: pk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Dk
      });
      return (0, Lk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Lk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Ik("settingsMenu:customTextureWarning"), ".", (0, Lk.jsx)("br", {}), Ik("settingsMenu:viewDocumentation"), ":", " ", (0, Lk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Sk && (0, Lk.jsxs)("div", {
          className: "CustomTextureError",
          children: [Ik("general:error"), ": ", Sk]
        }), nk && (0, Lk.jsx)("div", {
          className: "CustomTextureError",
          children: nk
        }), (0, Lk.jsxs)("div", {
          ...zk({
            className: Qk()("CustomTextureFolderUpload", {
              ActiveDrag: Hk,
              Disabled: Dk
            })
          }),
          children: [(0, Lk.jsx)("input", {
            ...Fk({
              webkitdirectory: "true"
            })
          }), dk && (0, Lk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Lk.jsx)(Tk.c, {})
          }), !dk && !Hk && Rk && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Lk.jsx)(Ak.e, {
                name: "folder-image"
              })
            }), (0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Rk
            })]
          }), !dk && (Hk || !Rk) && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Lk.jsx)(Ak.e, {
                name: "up-from-bracket"
              })
            }), (0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Ik((0, Gk.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !dk && (0, Lk.jsx)(Gk.c, {
            disabled: Dk,
            openFolderPicker: Zk,
            onFiles: kk => {
              pk(kk)
            }
          })]
        })]
      })
    }
  },
  8048: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      e: () => yk
    });
    var rk = jk(76),
      Yk = jk(1970),
      Qk = jk(1528),
      wk = jk(117),
      Tk = jk(6111),
      ck = jk(1413);

    function yk() {
      return !(0, wk.isMobile)()
    }

    function Uk(kk) {
      let {
        disabled: Rk,
        openFolderPicker: jk,
        onFiles: wk
      } = kk;
      const {
        t: Uk
      } = (0, Qk.D)(), Ak = (0, rk.useRef)(null);
      return (0, ck.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ck.jsx)("input", {
          ref: Ak,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const Rk = Array.from(kk.target.files);
            kk.target.value = "", wk(Rk)
          }
        }), yk() && (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: jk,
          children: Uk("general:chooseFolder")
        }), (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: () => {
            (0, Tk.e)(Ak.current)
          },
          children: Uk("general:chooseZip")
        })]
      })
    }
  },
  8030: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      i: () => Dk
    });
    var rk = jk(6173),
      Yk = jk(3046),
      Qk = jk(76),
      wk = jk(1383),
      Tk = jk.n(wk),
      ck = jk(1606),
      yk = jk(1982),
      Uk = jk(6164),
      Ak = jk(1828),
      Ck = jk(8035),
      Ek = jk(8056),
      Gk = jk(1413);

    function Lk() {
      var kk;
      const [, Rk] = (0, Qk.useReducer)((kk => kk + 1), 0);

      function jk(kk) {
        Uk.c.setFromJson(kk, "player");
        const jk = Uk.c.saveTexturePack(),
          rk = Uk.c.toJson();
        jk.then((kk => {
          kk && (0, Ek.d)(rk)
        })), Rk()
      }
      async function wk(kk) {
        if (Uk.c.getId() !== kk.metaData.id) {
          if (Uk.c.getId() === Yk.r.CUSTOM && Uk.c.getFromFolderName()) {
            const kk = Ak.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await kk.getResult()) return
          }
          jk(kk)
        }
      }
      const Tk = rk.e,
        ck = [Tk, ...Object.values(Yk.r).filter((kk => kk !== Tk))];
      return (0, Gk.jsx)(Gk.Fragment, {
        children: (0, Gk.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Gk.jsx)("div", {
            className: "TexturePackList",
            children: ck.map((kk => (0, Gk.jsx)(Dk, {
              id: kk,
              isSelected: kk === Uk.c.getId(),
              setSelected: wk
            }, kk)))
          }), Uk.c.getId() === Yk.r.CUSTOM && (0, Gk.jsx)(Ck.d, {
            folderName: null !== (kk = Uk.c.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              jk(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Dk(kk) {
      let {
        id: Rk,
        isSelected: jk,
        setSelected: wk,
        disabled: Uk = !1
      } = kk;
      const [Ak, Ck] = (0, Qk.useState)(!0), [Ek, Lk] = (0, Qk.useState)(""), [Dk, bk] = (0, Qk.useState)(""), [Bk, Ik] = (0, Qk.useState)(""), dk = (0, Qk.useRef)({});
      return (0, Qk.useEffect)((() => {
        (0, rk.n)(Rk).then((kk => {
          var Rk;
          kk && (dk.current = kk, Ck(!1), Lk(dk.current.metaData.name), bk(dk.current.metaData.author), Ik(null !== (Rk = dk.current.metaData.previewImage) && void 0 !== Rk ? Rk : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${Rk}`, kk)
        }))
      }), [Rk]), (0, Gk.jsxs)(ck.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Uk || void 0,
        className: Tk()("TexturePack", {
          Selected: jk,
          Custom: Rk === Yk.r.CUSTOM,
          Disabled: Uk
        }),
        onClick: () => {
          Ak || Uk || wk(dk.current)
        },
        children: [(0, Gk.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Bk ? `url(${Bk})` : void 0
          }
        }), Ak && (0, Gk.jsx)("div", {
          className: "TexturePackName",
          children: (0, Gk.jsx)(yk.c, {})
        }), !Ak && Ek && (0, Gk.jsx)("div", {
          className: "TexturePackName",
          children: Ek
        }), !Ak && Dk && (0, Gk.jsx)("div", {
          className: "TexturePackAuthor",
          children: Dk
        })]
      })
    }
  },
  8041: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk,
      k: () => Qk
    });
    var rk = jk(5754);
    const Yk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Qk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rk = {};
      for (const Yk in jk) rk[Yk] = `\0${Yk}\0`;
      return kk(Rk, rk).replace(/\0(\w+)\0/g, ((kk, Rk) => jk[Rk]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function Tk(kk) {
      const Rk = new Map(kk.map((kk => [ck(kk).join("."), kk])));
      if (0 === Rk.size) return [];
      const jk = Uk([...Rk.values()]);
      return 0 === jk[0].length ? [] : jk
    }

    function ck(kk) {
      return Yk.map((Rk => Rk(kk)))
    }
    const yk = Yk.map((kk => new Set(rk.i.map(kk)).size));

    function Uk(kk) {
      const Rk = Yk.map((Rk => new Set(kk.map(Rk)))),
        jk = Rk.reduce(((kk, Rk) => kk * Rk.size), 1),
        rk = Rk.every(((kk, Rk) => 1 === kk.size || kk.size === yk[Rk]));
      if (jk === kk.length && rk) return [Yk.filter(((kk, jk) => 1 === Rk[jk].size)).map((Rk => Rk(kk[0])))];
      let Qk = null;
      for (let wk = 0; wk < Yk.length; wk++) {
        if (1 === Rk[wk].size) continue;
        const jk = Ak(kk, Yk[wk]).flatMap(Uk);
        (null === Qk || jk.length < Qk.length) && (Qk = jk)
      }
      return Qk
    }

    function Ak(kk, Rk) {
      const jk = new Map;
      for (const Yk of kk) {
        var rk;
        const kk = Rk(Yk);
        jk.set(kk, [...null !== (rk = jk.get(kk)) && void 0 !== rk ? rk : [], Yk])
      }
      return [...jk.values()]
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
  8059: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return wk(kk, Rk)
    }

    function Yk(kk, Rk) {
      return wk(Qk(kk), Qk(Rk))
    }

    function Qk(kk) {
      var Rk, jk, rk, Yk, Qk;
      return {
        textureOverrides: null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {},
        modelOverrides: null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {},
        skyBoxes: null !== (rk = kk.skyBoxes) && void 0 !== rk ? rk : {},
        customCss: null !== (Yk = kk.customCss) && void 0 !== Yk ? Yk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Qk = kk.animations) && void 0 !== Qk ? Qk : {}
      }
    }

    function wk(kk, Rk) {
      if (kk === Rk) return !0;
      if ("object" !== typeof kk || "object" !== typeof Rk || null === kk || null === Rk || Array.isArray(kk) !== Array.isArray(Rk)) return !1;
      const jk = kk,
        rk = Rk,
        Yk = Object.keys(jk);
      return Yk.length === Object.keys(rk).length && Yk.every((kk => Object.prototype.hasOwnProperty.call(rk, kk) && wk(jk[kk], rk[kk])))
    }
    jk.d(Rk, {
      b: () => Yk,
      c: () => rk
    })
  },
  8056: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Tk
    });
    var rk = jk(3046),
      Yk = jk(8059);
    let Qk = null;

    function wk(kk) {
      Qk = {
        pack: kk.metaData.id === rk.e ? null : kk
      }
    }

    function Tk(kk) {
      return !(null === Qk || !(0, Yk.c)(Qk.pack, kk)) && (Qk = null, !0)
    }
  },
  38547: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);