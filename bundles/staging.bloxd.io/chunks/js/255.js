export const id = 255;
export const ids = [255];
export const modules = {
  38347: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CreateCustomLobby: () => ts
    });
    fs(38355);
    var Ts = fs(5674),
      ws = fs(53),
      Ds = fs(1839),
      Ks = fs(1165),
      ls = fs.n(Ks),
      Fs = fs(4549),
      vs = fs(1192),
      Us = fs(1272),
      Hs = fs(5632),
      as = fs(1602),
      Bs = fs(38360),
      Os = fs(1260),
      As = fs(1481),
      Ms = fs(1672),
      ys = fs(20),
      es = fs(1609),
      ns = fs(641),
      Ns = fs(6067),
      cs = fs(869),
      Gs = fs(1319),
      Cs = fs(1303),
      ks = fs(6074),
      hs = fs(1500),
      Zs = fs(38368),
      Ls = fs(38375),
      ds = fs(1357);

    function ts(ss) {
      var Qs, fs, Ks, ts;
      let {
        gameNameWithVariation: rs,
        close: us,
        initialDefaultGamemode: Is
      } = ss;
      const {
        t: ps
      } = (0, Os.D)(), xs = (0, Ms.useNavigatePreserveSearch)(), [qs, ms] = (0, ws.useState)("Enter"), [is, Vs] = (0, ws.useState)(""), Es = ws.useRef(null), zs = null === (Qs = cs.b[rs]) || void 0 === Qs ? void 0 : Qs.showWorldsInsteadOfCustomLobbies, Ys = zs ? 1 : null === (fs = cs.b[rs]) || void 0 === fs ? void 0 : fs.customLobbyCustomSchematicLimit, [gs, bs] = (0, ws.useState)(!zs);
      Is || (Is = "classic_creative" === rs || "classic_creativeFlat" === rs ? "creative" : "classic" === rs ? "peaceful" : "survival");
      const Ws = {
        baseOptions: {
          gameNameWithVariation: zs ? "classic" : rs,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === rs ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      zs && (Ws.worldOptions = {
        defaultGamemode: Is,
        disableProtectors: !1,
        spawnProtection: !0,
        disableTpRequests: !1,
        disableTribeCreation: !1,
        disableLobbySpawn: !1,
        voidDeathHeight: -1e4,
        worldBorder: null,
        disableFallDamage: !0,
        disableMobs: !1,
        worldGenSeed: "",
        enableSmpMarketplace: !1,
        enableSurvivalGuns: !1,
        enableSpawnReset: !1,
        enableDayNight: !0
      });
      const [Xs, Rs] = (0, ws.useState)(Ws), [Ps, os] = (0, ws.useState)(null);

      function Ss(ss, Qs) {
        Rs({
          ...Xs,
          baseOptions: {
            ...Xs.baseOptions,
            [ss]: Qs
          }
        })
      }

      function sQ(ss, Qs) {
        Rs({
          ...Xs,
          listedOptions: {
            ...Xs.listedOptions,
            [ss]: Qs
          }
        })
      }

      function QQ(ss, Qs) {
        Rs({
          ...Xs,
          worldOptions: {
            ...Xs.worldOptions,
            [ss]: Qs
          }
        })
      }

      function fQ(ss) {
        Rs({
          ...Xs,
          mapOptions: {
            ...Xs.mapOptions,
            ...ss
          }
        })
      }(0, ws.useEffect)((() => {
        Hs.e.getNewStarterName().then((ss => {
          Rs((Qs => "" !== Qs.baseOptions.name ? Qs : {
            ...Qs,
            baseOptions: {
              ...Qs.baseOptions,
              name: ss
            }
          }))
        })).catch((ss => {
          console.error("Error getting new starter name:", ss)
        }))
      }), []), (0, ws.useEffect)((() => {
        "customSchematic" === Xs.mapOptions.mapType && null === Ps && (0, vs.postJsonWithMetricsCookiesAndJsonResponse)(`${Us.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ss => {
          os(ss)
        }))
      }), [Xs.mapOptions.mapType, Ps]);
      const TQ = {
          tpRequests: {
            isEnabled: () => !Xs.worldOptions.disableTpRequests,
            JG: ss => {
              QQ("disableTpRequests", !ss)
            }
          },
          spawnProtection: {
            isEnabled: () => Xs.worldOptions.spawnProtection,
            JG: ss => {
              QQ("spawnProtection", ss)
            }
          },
          spawnReset: {
            isEnabled: () => Xs.worldOptions.enableSpawnReset,
            JG: ss => {
              QQ("enableSpawnReset", ss)
            }
          },
          smpMarketplace: {
            isEnabled: () => Xs.worldOptions.enableSmpMarketplace,
            JG: ss => {
              QQ("enableSmpMarketplace", ss)
            }
          },
          survivalGuns: {
            isEnabled: () => Xs.worldOptions.enableSurvivalGuns,
            JG: ss => {
              QQ("enableSurvivalGuns", ss)
            }
          },
          fallDamage: {
            isEnabled: () => !Xs.worldOptions.disableFallDamage,
            JG: ss => {
              QQ("disableFallDamage", !ss)
            }
          },
          dayNight: {
            isEnabled: () => Xs.worldOptions.enableDayNight,
            JG: ss => {
              QQ("enableDayNight", ss)
            }
          }
        },
        wQ = "Enter" !== qs,
        DQ = (0, ds.jsx)(Ns.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== qs,
          children: (0, ds.jsx)(Ds.e, {
            domRef: Es,
            onValueChange: (ss, Qs) => {
              const fs = (0, Cs.pb)(ss);
              Ss("name", fs), Es.current.value = fs
            },
            maxLength: Cs.Q,
            defaultValue: Xs.baseOptions.name
          })
        });
      return (0, ds.jsxs)("div", {
        className: ls()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === qs,
          AdvancedMode: gs
        }),
        children: ["Success" === qs && (0, ds.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, ds.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, ds.jsx)(hs.e, {
              name: "check"
            }), (0, ds.jsx)(es.c, {})]
          }), (0, ds.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, ds.jsx)(as.o, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, ys.l)("worldCreation"), xs((0, As.e)(rs, Xs.baseOptions.name))
              },
              children: ps("homePage:joinLobbyName", {
                lobbyName: Xs.baseOptions.name
              })
            })
          })]
        }), (0, ds.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, ds.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: ps(zs ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, ds.jsx)(Ls.c, {
          locked: wQ,
          children: (0, ds.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!gs && DQ, gs && (0, ds.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, ds.jsx)("div", {
                className: "SectionTitle",
                children: ps("customLobby:generalOptions")
              }), (0, ds.jsxs)("div", {
                className: "SectionBody",
                children: [DQ, (0, ds.jsx)(Ns.g, {
                  label: "customLobby:visibility",
                  circleInfoText: ps("customLobby:visibilityDescription"),
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Fs.d, {
                    options: Ts.q.map((ss => ({
                      value: ss,
                      label: Ts.e[ss]
                    }))),
                    value: Xs.baseOptions.visibility,
                    onChange: ss => {
                      Ss("visibility", ss.value)
                    }
                  })
                })]
              })]
            }), zs && (0, ds.jsx)(Zs.c, {
              value: Xs.worldOptions.defaultGamemode,
              onChange: ss => {
                QQ("defaultGamemode", ss)
              },
              showAll: gs,
              disabled: wQ
            }), (zs || !(0, ns.O)(Ys) && Ys > 0) && (0, ds.jsx)(Zs.d, {
              mapTypes: zs ? Ts.D : Ts.n,
              value: Xs.mapOptions.mapType,
              onChange: ss => {
                const Qs = {
                  mapType: ss
                };
                "customSchematic" !== ss && (Qs.schematicIdList = []), fQ(Qs)
              },
              showAll: gs,
              disabled: wQ,
              children: "customSchematic" === Xs.mapOptions.mapType && (0, ds.jsxs)(ds.Fragment, {
                children: [(0, ds.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [zs && ps("customLobby:selectWorldSchematic"), !zs && ps("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Ys
                  })]
                }), (0, ds.jsx)("div", {
                  className: ls()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== qs
                  }),
                  children: (0, ds.jsx)(Bs.c, {
                    loading: null === Ps,
                    schematics: null !== Ps && void 0 !== Ps ? Ps : [],
                    onSchematicPicked: function(ss) {
                      const Qs = Xs.mapOptions.schematicIdList;
                      if (Qs.includes(ss.schematicId)) fQ({
                        schematicIdList: Qs.filter((Qs => Qs !== ss.schematicId))
                      });
                      else {
                        if (Ys && Xs.mapOptions.schematicIdList.length >= Ys) return;
                        fQ({
                          schematicIdList: [...Xs.mapOptions.schematicIdList, ss.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Xs.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), gs && (0, ds.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, ds.jsx)("div", {
                className: "SectionTitle",
                children: ps("customLobby:listedOptions")
              }), (0, ds.jsxs)("div", {
                className: "SectionBody",
                children: [(0, ds.jsx)(Ns.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Ds.e, {
                    onValueChange: (ss, Qs) => {
                      sQ("description", ss)
                    },
                    maxLength: 100,
                    defaultValue: Xs.listedOptions.description
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)("div", {
                    className: "OtherInput",
                    children: (0, ds.jsx)("input", {
                      type: "color",
                      value: Xs.listedOptions.color,
                      onChange: ss => {
                        sQ("color", ss.target.value)
                      }
                    })
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Ds.e, {
                    onValueChange: (ss, Qs) => {
                      sQ("emojis", ss)
                    },
                    maxLength: 6,
                    defaultValue: Xs.listedOptions.emojis
                  })
                })]
              })]
            }), gs && zs && (0, ds.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, ds.jsx)("div", {
                className: "SectionTitle",
                children: ps("customLobby:advancedOptions")
              }), (0, ds.jsxs)("div", {
                className: "SectionBody",
                children: [(0, ds.jsx)(Ns.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Ds.e, {
                    onValueChange: (ss, Qs) => {
                      QQ("worldGenSeed", ss)
                    },
                    maxLength: Cs.Q
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Ns.c, {
                    checked: Xs.worldOptions.disableProtectors,
                    setChecked: ss => {
                      QQ("disableProtectors", ss)
                    }
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Ns.c, {
                    checked: Xs.worldOptions.disableTribeCreation,
                    setChecked: ss => {
                      QQ("disableTribeCreation", ss)
                    }
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)("input", {
                    type: "number",
                    max: Gs.D,
                    value: null !== (Ks = Xs.worldOptions.voidDeathHeight) && void 0 !== Ks ? Ks : "",
                    onChange: ss => {
                      const Qs = parseInt(ss.target.value);
                      QQ("voidDeathHeight", isNaN(Qs) ? null : Qs)
                    }
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Ns.c, {
                    checked: Xs.worldOptions.disableLobbySpawn,
                    setChecked: ss => {
                      QQ("disableLobbySpawn", ss)
                    }
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)("input", {
                    type: "number",
                    min: Gs.G,
                    max: Gs.E,
                    value: null !== (ts = Xs.worldOptions.worldBorder) && void 0 !== ts ? ts : "",
                    onChange: ss => {
                      const Qs = parseInt(ss.target.value);
                      QQ("worldBorder", isNaN(Qs) ? null : Qs)
                    }
                  })
                }), (0, ds.jsx)(Ns.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== qs,
                  children: (0, ds.jsx)(Ns.c, {
                    checked: Xs.worldOptions.disableMobs,
                    setChecked: ss => {
                      QQ("disableMobs", ss)
                    }
                  })
                })]
              })]
            }), zs && (0, ds.jsx)(ks.b, {
              callbacks: TQ,
              disabled: "Enter" !== qs,
              advancedMode: gs
            })]
          })
        }), (0, ds.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, ds.jsx)(as.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== qs,
            onClick: () => {
              !async function() {
                if ("Enter" === qs) {
                  ms("Loading"), Vs("");
                  try {
                    await Hs.e.createCustomLobby(Xs), ms("Success")
                  } catch (ss) {
                    Vs(ss.message), console.error(ss.message), ms("Enter")
                  }
                }
              }()
            },
            children: ps("general:create")
          }), zs && (0, ds.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": wQ || void 0,
            children: (0, ds.jsx)(Ns.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: wQ,
              onLabelClick: () => {
                bs(!gs)
              },
              children: (0, ds.jsx)(Ns.c, {
                checked: gs,
                setChecked: bs
              })
            })
          }), is && (0, ds.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: is
          })]
        })]
      })
    }
  },
  38375: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(53),
      Ks = fs(5622),
      ls = fs(1357);

    function Fs(ss) {
      let {
        locked: Qs,
        children: fs
      } = ss;
      const Ts = (0, Ds.useRef)(null),
        Fs = (0, Ks.b)(Ts, "y");
      return (0, ls.jsx)("div", {
        ref: Ts,
        className: ws()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Fs.before,
          CreateCustomLobbyBodyMoreBelow: Fs.after
        }),
        "data-pad-ignore": Qs || void 0,
        children: fs
      })
    }
  },
  38360: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      e: () => as
    });
    var Ts = fs(53),
      ws = fs(1521),
      Ds = fs(1260),
      Ks = fs(1491),
      ls = fs(5021),
      Fs = fs(6062),
      vs = fs(1357);

    function Us(ss) {
      let {
        loading: Qs,
        schematics: fs,
        onSchematicPicked: Ts,
        selectedSchematicIdList: ws = [],
        disableAutoExport: Fs
      } = ss;
      const {
        t: Us
      } = (0, Ds.D)();
      return (0, vs.jsxs)("div", {
        className: "SchematicList",
        children: [Qs && (0, vs.jsx)(Ks.c, {}), !Qs && 0 === fs.length && (0, vs.jsx)("div", {
          className: "NoSchematicsText",
          children: Us("worldBuilder:noSavedSchematic")
        }), !Qs && fs.map((ss => (0, vs.jsx)(ls.d, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Ts(ss)
          },
          isSelected: ws.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && Fs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Hs(ss) {
      let {
        ownedSchematics: Qs,
        currentWorldSchematicId: fs,
        onClose: ws
      } = ss;
      const {
        t: Ks
      } = (0, Ds.D)(), [ls, Hs] = (0, Ts.useState)(null);
      return (0, vs.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ls && (0, vs.jsxs)(vs.Fragment, {
          children: [(0, vs.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ks("worldBuilder:schematicList")
          }), (0, vs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ks("worldBuilder:clickSchematicForOptions")
          }), (0, vs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, vs.jsx)(Us, {
              loading: !1,
              schematics: Qs,
              onSchematicPicked: ss => {
                Hs(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== ls && (0, vs.jsx)(Fs.h, {
          schematic: ls,
          inSourceWorld: ls.schematicId === fs,
          onSchematicUpdate: ss => {
            Hs(ss)
          },
          onClose: () => {
            Hs(null), ws()
          }
        })]
      })
    }

    function as(ss) {
      let {
        ownedSchematics: Qs,
        currentWorldSchematicId: fs,
        onClose: Ts
      } = ss;
      ws.NotificationProvider.showCustomPopup({
        body: ss => (0, vs.jsx)(Hs, {
          ownedSchematics: Qs,
          currentWorldSchematicId: fs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Ts,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38368: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      d: () => Us
    });
    fs(53);
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(5674),
      Ks = fs(340),
      ls = fs(1260),
      Fs = fs(1357);

    function vs(ss) {
      let {
        value: Qs,
        onChange: fs,
        showAll: Ts,
        disabled: vs = !1
      } = ss;
      const {
        t: Us
      } = (0, ls.D)();
      return (0, Fs.jsxs)("div", {
        className: ws()("BloxdForm GamemodeForm", {
          BasicOptions: !Ts
        }),
        children: [(0, Fs.jsx)("div", {
          className: "SectionTitle",
          children: Us("classic:defaultGamemode")
        }), (0, Fs.jsx)("div", {
          className: "SectionBody",
          children: Ds.C.map((ss => Ts || (0, Ds.v)(ss) ? (0, Fs.jsx)("button", {
            type: "button",
            className: ws()("WorldGamemode", {
              Selected: Qs === ss
            }),
            disabled: vs,
            onClick: () => {
              fs(ss)
            },
            style: {
              "--background-image": `url(${Ks.x[ss]})`
            },
            children: Ks.u[ss]
          }, ss) : null))
        })]
      })
    }

    function Us(ss) {
      let {
        mapTypes: Qs,
        value: fs,
        onChange: Ts,
        showAll: vs,
        disabled: Us = !1,
        children: Hs
      } = ss;
      const {
        t: as
      } = (0, ls.D)();
      return (0, Fs.jsxs)("div", {
        className: ws()("BloxdForm MapTypeForm", {
          BasicOptions: !vs
        }),
        children: [(0, Fs.jsx)("div", {
          className: "SectionTitle",
          children: as("customLobby:mapType")
        }), (0, Fs.jsx)("div", {
          className: "SectionBody",
          children: Qs.map((ss => vs || (0, Ds.x)(ss) ? (0, Fs.jsx)("button", {
            type: "button",
            className: ws()("MapType", {
              Selected: fs === ss
            }),
            disabled: Us,
            onClick: () => {
              Ts(ss)
            },
            style: {
              "--background-image": `url(${Ks.n[ss]})`
            },
            children: Ks.l[ss]
          }, ss) : null))
        }), Hs]
      })
    }
  },
  38355: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);