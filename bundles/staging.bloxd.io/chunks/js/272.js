export const id = 272;
export const ids = [272];
export const modules = {
  39078: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CreateCustomLobby: () => Ks
    });
    qs(39080);
    var Ps = qs(5949),
      as = qs(60),
      Ys = qs(2052),
      bs = qs(1345),
      gs = qs.n(bs),
      vs = qs(4947),
      Fs = qs(1377),
      zs = qs(1480),
      Xs = qs(5916),
      ds = qs(1785),
      os = qs(39086),
      Bs = qs(1467),
      Os = qs(105),
      is = qs(1855),
      Ds = qs(25),
      ts = qs(1793),
      Gs = qs(766),
      Zs = qs(6631),
      Us = qs(107),
      Qs = qs(789),
      Ws = qs(422),
      Es = qs(6639),
      cs = qs(1713),
      Ss = qs(39092),
      ps = qs(39099),
      Hs = qs(1552);

    function Ks(ss) {
      var Ms, qs, bs, Ks;
      let {
        gameNameWithVariation: ns,
        close: Is,
        initialDefaultGamemode: ks
      } = ss;
      const {
        t: xs
      } = (0, Bs.H)(), Ls = (0, is.useNavigatePreserveSearch)(), [Ts, ls] = (0, as.useState)("Enter"), [As, fs] = (0, as.useState)(""), Rs = as.useRef(null), ys = null === (Ms = Us.c[ns]) || void 0 === Ms ? void 0 : Ms.showWorldsInsteadOfCustomLobbies, Cs = ys ? 1 : null === (qs = Us.c[ns]) || void 0 === qs ? void 0 : qs.customLobbyCustomSchematicLimit, [es, hs] = (0, as.useState)(!ys);
      ks || (ks = "classic_creative" === ns || "classic_creativeFlat" === ns ? "creative" : "classic" === ns ? "peaceful" : "survival");
      const Ns = {
        baseOptions: {
          gameNameWithVariation: ys ? "classic" : ns,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === ns ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      ys && (Ns.worldOptions = {
        defaultGamemode: ks,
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
      const [us, Vs] = (0, as.useState)(Ns), [ws, rs] = (0, as.useState)(null);

      function ms(ss, Ms) {
        Vs({
          ...us,
          baseOptions: {
            ...us.baseOptions,
            [ss]: Ms
          }
        })
      }

      function sM(ss, Ms) {
        Vs({
          ...us,
          listedOptions: {
            ...us.listedOptions,
            [ss]: Ms
          }
        })
      }

      function MM(ss, Ms) {
        Vs({
          ...us,
          worldOptions: {
            ...us.worldOptions,
            [ss]: Ms
          }
        })
      }

      function qM(ss) {
        Vs({
          ...us,
          mapOptions: {
            ...us.mapOptions,
            ...ss
          }
        })
      }(0, as.useEffect)((() => {
        Xs.b.getNewStarterName().then((ss => {
          Vs((Ms => "" !== Ms.baseOptions.name ? Ms : {
            ...Ms,
            baseOptions: {
              ...Ms.baseOptions,
              name: ss
            }
          }))
        })).catch((ss => {
          console.error("Error getting new starter name:", ss)
        }))
      }), []), (0, as.useEffect)((() => {
        "customSchematic" === us.mapOptions.mapType && null === ws && (0, Fs.postJsonWithMetricsCookiesAndJsonResponse)(`${zs.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ss => {
          rs(ss)
        }))
      }), [us.mapOptions.mapType, ws]);
      const PM = {
          tpRequests: {
            isEnabled: () => !us.worldOptions.disableTpRequests,
            WU: ss => {
              MM("disableTpRequests", !ss)
            }
          },
          spawnProtection: {
            isEnabled: () => us.worldOptions.spawnProtection,
            WU: ss => {
              MM("spawnProtection", ss)
            }
          },
          spawnReset: {
            isEnabled: () => us.worldOptions.enableSpawnReset,
            WU: ss => {
              MM("enableSpawnReset", ss)
            }
          },
          smpMarketplace: {
            isEnabled: () => us.worldOptions.enableSmpMarketplace,
            WU: ss => {
              MM("enableSmpMarketplace", ss)
            }
          },
          survivalGuns: {
            isEnabled: () => us.worldOptions.enableSurvivalGuns,
            WU: ss => {
              MM("enableSurvivalGuns", ss)
            }
          },
          fallDamage: {
            isEnabled: () => !us.worldOptions.disableFallDamage,
            WU: ss => {
              MM("disableFallDamage", !ss)
            }
          },
          dayNight: {
            isEnabled: () => us.worldOptions.enableDayNight,
            WU: ss => {
              MM("enableDayNight", ss)
            }
          }
        },
        aM = "Enter" !== Ts,
        YM = (0, Hs.jsx)(Zs.h, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Ts,
          children: (0, Hs.jsx)(Ys.e, {
            domRef: Rs,
            onValueChange: (ss, Ms) => {
              const qs = (0, Ws.zb)(ss);
              ms("name", qs), Rs.current.value = qs
            },
            maxLength: Ws.P,
            defaultValue: us.baseOptions.name
          })
        });
      return (0, Hs.jsxs)("div", {
        className: gs()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Ts,
          AdvancedMode: es
        }),
        children: ["Success" === Ts && (0, Hs.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Hs.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Hs.jsx)(cs.c, {
              name: "check"
            }), (0, Hs.jsx)(ts.c, {})]
          }), (0, Hs.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Hs.jsx)(ds.j, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Ds.l)("worldCreation"), Ls((0, Os.e)(ns, us.baseOptions.name))
              },
              children: xs("homePage:joinLobbyName", {
                lobbyName: us.baseOptions.name
              })
            })
          })]
        }), (0, Hs.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: xs(ys ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Hs.jsx)(ps.d, {
          locked: aM,
          children: (0, Hs.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!es && YM, es && (0, Hs.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hs.jsx)("div", {
                className: "SectionTitle",
                children: xs("customLobby:generalOptions")
              }), (0, Hs.jsxs)("div", {
                className: "SectionBody",
                children: [YM, (0, Hs.jsx)(Zs.h, {
                  label: "customLobby:visibility",
                  circleInfoText: xs("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(vs.d, {
                    options: Ps.p.map((ss => ({
                      value: ss,
                      label: Ps.e[ss]
                    }))),
                    value: us.baseOptions.visibility,
                    onChange: ss => {
                      ms("visibility", ss.value)
                    }
                  })
                })]
              })]
            }), ys && (0, Hs.jsx)(Ss.c, {
              value: us.worldOptions.defaultGamemode,
              onChange: ss => {
                MM("defaultGamemode", ss)
              },
              showAll: es,
              disabled: aM
            }), (ys || !(0, Gs.F)(Cs) && Cs > 0) && (0, Hs.jsx)(Ss.d, {
              mapTypes: ys ? Ps.F : Ps.o,
              value: us.mapOptions.mapType,
              onChange: ss => {
                const Ms = {
                  mapType: ss
                };
                "customSchematic" !== ss && (Ms.schematicIdList = []), qM(Ms)
              },
              showAll: es,
              disabled: aM,
              children: "customSchematic" === us.mapOptions.mapType && (0, Hs.jsxs)(Hs.Fragment, {
                children: [(0, Hs.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [ys && xs("customLobby:selectWorldSchematic"), !ys && xs("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Cs
                  })]
                }), (0, Hs.jsx)("div", {
                  className: gs()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Ts
                  }),
                  children: (0, Hs.jsx)(os.d, {
                    loading: null === ws,
                    schematics: null !== ws && void 0 !== ws ? ws : [],
                    onSchematicPicked: function(ss) {
                      const Ms = us.mapOptions.schematicIdList;
                      if (Ms.includes(ss.schematicId)) qM({
                        schematicIdList: Ms.filter((Ms => Ms !== ss.schematicId))
                      });
                      else {
                        if (Cs && us.mapOptions.schematicIdList.length >= Cs) return;
                        qM({
                          schematicIdList: [...us.mapOptions.schematicIdList, ss.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: us.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), es && (0, Hs.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hs.jsx)("div", {
                className: "SectionTitle",
                children: xs("customLobby:listedOptions")
              }), (0, Hs.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Hs.jsx)(Zs.h, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(Ys.e, {
                    onValueChange: (ss, Ms) => {
                      sM("description", ss)
                    },
                    maxLength: 100,
                    defaultValue: us.listedOptions.description
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Hs.jsx)("input", {
                      type: "color",
                      value: us.listedOptions.color,
                      onChange: ss => {
                        sM("color", ss.target.value)
                      }
                    })
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(Ys.e, {
                    onValueChange: (ss, Ms) => {
                      sM("emojis", ss)
                    },
                    maxLength: 6,
                    defaultValue: us.listedOptions.emojis
                  })
                })]
              })]
            }), es && ys && (0, Hs.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hs.jsx)("div", {
                className: "SectionTitle",
                children: xs("customLobby:advancedOptions")
              }), (0, Hs.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Hs.jsx)(Zs.h, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(Ys.e, {
                    onValueChange: (ss, Ms) => {
                      MM("worldGenSeed", ss)
                    },
                    maxLength: Ws.P
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(Zs.d, {
                    checked: us.worldOptions.disableProtectors,
                    setChecked: ss => {
                      MM("disableProtectors", ss)
                    }
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(Zs.d, {
                    checked: us.worldOptions.disableTribeCreation,
                    setChecked: ss => {
                      MM("disableTribeCreation", ss)
                    }
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)("input", {
                    type: "number",
                    max: Qs.D,
                    value: null !== (bs = us.worldOptions.voidDeathHeight) && void 0 !== bs ? bs : "",
                    onChange: ss => {
                      const Ms = parseInt(ss.target.value);
                      MM("voidDeathHeight", isNaN(Ms) ? null : Ms)
                    }
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(Zs.d, {
                    checked: us.worldOptions.disableLobbySpawn,
                    setChecked: ss => {
                      MM("disableLobbySpawn", ss)
                    }
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)("input", {
                    type: "number",
                    min: Qs.L,
                    max: Qs.G,
                    value: null !== (Ks = us.worldOptions.worldBorder) && void 0 !== Ks ? Ks : "",
                    onChange: ss => {
                      const Ms = parseInt(ss.target.value);
                      MM("worldBorder", isNaN(Ms) ? null : Ms)
                    }
                  })
                }), (0, Hs.jsx)(Zs.h, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Ts,
                  children: (0, Hs.jsx)(Zs.d, {
                    checked: us.worldOptions.disableMobs,
                    setChecked: ss => {
                      MM("disableMobs", ss)
                    }
                  })
                })]
              })]
            }), ys && (0, Hs.jsx)(Es.d, {
              callbacks: PM,
              disabled: "Enter" !== Ts,
              advancedMode: es
            })]
          })
        }), (0, Hs.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Hs.jsx)(ds.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Ts,
            onClick: () => {
              !async function() {
                if ("Enter" === Ts) {
                  ls("Loading"), fs("");
                  try {
                    await Xs.b.createCustomLobby(us), ls("Success")
                  } catch (ss) {
                    fs(ss.message), console.error(ss.message), ls("Enter")
                  }
                }
              }()
            },
            children: xs("general:create")
          }), ys && (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": aM || void 0,
            children: (0, Hs.jsx)(Zs.h, {
              label: "customLobby:showAdvancedOptions",
              disabled: aM,
              onLabelClick: () => {
                hs(!es)
              },
              children: (0, Hs.jsx)(Zs.d, {
                checked: es,
                setChecked: hs
              })
            })
          }), As && (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: As
          })]
        })]
      })
    }
  },
  39099: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(60),
      bs = qs(5912),
      gs = qs(1552);

    function vs(ss) {
      let {
        locked: Ms,
        children: qs
      } = ss;
      const Ps = (0, Ys.useRef)(null),
        vs = (0, bs.f)(Ps, "y");
      return (0, gs.jsx)("div", {
        ref: Ps,
        className: as()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: vs.before,
          CreateCustomLobbyBodyMoreBelow: vs.after
        }),
        "data-pad-ignore": Ms || void 0,
        children: qs
      })
    }
  },
  39086: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      e: () => ds
    });
    var Ps = qs(60),
      as = qs(1666),
      Ys = qs(1467),
      bs = qs(1796),
      gs = qs(5344),
      vs = qs(6622),
      Fs = qs(1552);

    function zs(ss) {
      let {
        loading: Ms,
        schematics: qs,
        onSchematicPicked: Ps,
        selectedSchematicIdList: as = [],
        disableAutoExport: vs
      } = ss;
      const {
        t: zs
      } = (0, Ys.H)();
      return (0, Fs.jsxs)("div", {
        className: "SchematicList",
        children: [Ms && (0, Fs.jsx)(bs.c, {}), !Ms && 0 === qs.length && (0, Fs.jsx)("div", {
          className: "NoSchematicsText",
          children: zs("worldBuilder:noSavedSchematic")
        }), !Ms && qs.map((ss => (0, Fs.jsx)(gs.f, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Ps(ss)
          },
          isSelected: as.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && vs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Xs(ss) {
      let {
        ownedSchematics: Ms,
        currentWorldSchematicId: qs,
        onClose: as
      } = ss;
      const {
        t: bs
      } = (0, Ys.H)(), [gs, Xs] = (0, Ps.useState)(null);
      return (0, Fs.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gs && (0, Fs.jsxs)(Fs.Fragment, {
          children: [(0, Fs.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: bs("worldBuilder:schematicList")
          }), (0, Fs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bs("worldBuilder:clickSchematicForOptions")
          }), (0, Fs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Fs.jsx)(zs, {
              loading: !1,
              schematics: Ms,
              onSchematicPicked: ss => {
                Xs(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== gs && (0, Fs.jsx)(vs.h, {
          schematic: gs,
          inSourceWorld: gs.schematicId === qs,
          onSchematicUpdate: ss => {
            Xs(ss)
          },
          onClose: () => {
            Xs(null), as()
          }
        })]
      })
    }

    function ds(ss) {
      let {
        ownedSchematics: Ms,
        currentWorldSchematicId: qs,
        onClose: Ps
      } = ss;
      as.NotificationProvider.showCustomPopup({
        body: ss => (0, Fs.jsx)(Xs, {
          ownedSchematics: Ms,
          currentWorldSchematicId: qs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Ps,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39092: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs,
      d: () => zs
    });
    qs(60);
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(5949),
      bs = qs(436),
      gs = qs(1467),
      vs = qs(1552);

    function Fs(ss) {
      let {
        value: Ms,
        onChange: qs,
        showAll: Ps,
        disabled: Fs = !1
      } = ss;
      const {
        t: zs
      } = (0, gs.H)();
      return (0, vs.jsxs)("div", {
        className: as()("BloxdForm GamemodeForm", {
          BasicOptions: !Ps
        }),
        children: [(0, vs.jsx)("div", {
          className: "SectionTitle",
          children: zs("classic:defaultGamemode")
        }), (0, vs.jsx)("div", {
          className: "SectionBody",
          children: Ys.C.map((ss => Ps || (0, Ys.s)(ss) ? (0, vs.jsx)("button", {
            type: "button",
            className: as()("WorldGamemode", {
              Selected: Ms === ss
            }),
            disabled: Fs,
            onClick: () => {
              qs(ss)
            },
            style: {
              "--background-image": `url(${bs.A[ss]})`
            },
            children: bs.w[ss]
          }, ss) : null))
        })]
      })
    }

    function zs(ss) {
      let {
        mapTypes: Ms,
        value: qs,
        onChange: Ps,
        showAll: Fs,
        disabled: zs = !1,
        children: Xs
      } = ss;
      const {
        t: ds
      } = (0, gs.H)();
      return (0, vs.jsxs)("div", {
        className: as()("BloxdForm MapTypeForm", {
          BasicOptions: !Fs
        }),
        children: [(0, vs.jsx)("div", {
          className: "SectionTitle",
          children: ds("customLobby:mapType")
        }), (0, vs.jsx)("div", {
          className: "SectionBody",
          children: Ms.map((ss => Fs || (0, Ys.u)(ss) ? (0, vs.jsx)("button", {
            type: "button",
            className: as()("MapType", {
              Selected: qs === ss
            }),
            disabled: zs,
            onClick: () => {
              Ps(ss)
            },
            style: {
              "--background-image": `url(${bs.p[ss]})`
            },
            children: bs.m[ss]
          }, ss) : null))
        }), Xs]
      })
    }
  },
  39080: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);