export const id = 272;
export const ids = [272];
export const modules = {
  39316: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CreateCustomLobby: () => vs
    });
    xs(39325);
    var fs = xs(6034),
      Bs = xs(66),
      Gs = xs(2030),
      Ys = xs(1311),
      Xs = xs.n(Ys),
      rs = xs(5012),
      Es = xs(1339),
      qs = xs(1429),
      Ns = xs(5995),
      Ks = xs(1774),
      ws = xs(39329),
      Ls = xs(1418),
      Vs = xs(133),
      Fs = xs(1852),
      is = xs(16),
      Os = xs(1780),
      ps = xs(744),
      us = xs(6721),
      gs = xs(136),
      es = xs(776),
      Rs = xs(439),
      Ss = xs(6734),
      bs = xs(1676),
      Ws = xs(39338),
      cs = xs(39343),
      Hs = xs(1518);

    function vs(ss) {
      var ds, xs, Ys, vs;
      let {
        gameNameWithVariation: Us,
        close: Ts,
        initialDefaultGamemode: ys
      } = ss;
      const {
        t: Zs
      } = (0, Ls.I)(), Cs = (0, Fs.useNavigatePreserveSearch)(), [As, zs] = (0, Bs.useState)("Enter"), [as, ls] = (0, Bs.useState)(""), os = Bs.useRef(null), ms = null === (ds = gs.d[Us]) || void 0 === ds ? void 0 : ds.showWorldsInsteadOfCustomLobbies, Is = ms ? 1 : null === (xs = gs.d[Us]) || void 0 === xs ? void 0 : xs.customLobbyCustomSchematicLimit, [Qs, ks] = (0, Bs.useState)(!ms);
      ys || (ys = "classic_creative" === Us || "classic_creativeFlat" === Us ? "creative" : "classic" === Us ? "peaceful" : "survival");
      const Ps = {
        baseOptions: {
          gameNameWithVariation: ms ? "classic" : Us,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Us ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      ms && (Ps.worldOptions = {
        defaultGamemode: ys,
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
      const [ns, Ms] = (0, Bs.useState)(Ps), [ts, hs] = (0, Bs.useState)(null);

      function Ds(ss, ds) {
        Ms({
          ...ns,
          baseOptions: {
            ...ns.baseOptions,
            [ss]: ds
          }
        })
      }

      function sj(ss, ds) {
        Ms({
          ...ns,
          listedOptions: {
            ...ns.listedOptions,
            [ss]: ds
          }
        })
      }

      function jj(ss, ds) {
        Ms({
          ...ns,
          worldOptions: {
            ...ns.worldOptions,
            [ss]: ds
          }
        })
      }

      function dj(ss) {
        Ms({
          ...ns,
          mapOptions: {
            ...ns.mapOptions,
            ...ss
          }
        })
      }(0, Bs.useEffect)((() => {
        Ns.b.getNewStarterName().then((ss => {
          Ms((ds => "" !== ds.baseOptions.name ? ds : {
            ...ds,
            baseOptions: {
              ...ds.baseOptions,
              name: ss
            }
          }))
        })).catch((ss => {
          console.error("Error getting new starter name:", ss)
        }))
      }), []), (0, Bs.useEffect)((() => {
        "customSchematic" === ns.mapOptions.mapType && null === ts && (0, Es.postJsonWithMetricsCookiesAndJsonResponse)(`${qs.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ss => {
          hs(ss)
        }))
      }), [ns.mapOptions.mapType, ts]);
      const xj = {
          tpRequests: {
            isEnabled: () => !ns.worldOptions.disableTpRequests,
            dW: ss => {
              jj("disableTpRequests", !ss)
            }
          },
          spawnProtection: {
            isEnabled: () => ns.worldOptions.spawnProtection,
            dW: ss => {
              jj("spawnProtection", ss)
            }
          },
          spawnReset: {
            isEnabled: () => ns.worldOptions.enableSpawnReset,
            dW: ss => {
              jj("enableSpawnReset", ss)
            }
          },
          smpMarketplace: {
            isEnabled: () => ns.worldOptions.enableSmpMarketplace,
            dW: ss => {
              jj("enableSmpMarketplace", ss)
            }
          },
          survivalGuns: {
            isEnabled: () => ns.worldOptions.enableSurvivalGuns,
            dW: ss => {
              jj("enableSurvivalGuns", ss)
            }
          },
          fallDamage: {
            isEnabled: () => !ns.worldOptions.disableFallDamage,
            dW: ss => {
              jj("disableFallDamage", !ss)
            }
          },
          dayNight: {
            isEnabled: () => ns.worldOptions.enableDayNight,
            dW: ss => {
              jj("enableDayNight", ss)
            }
          }
        },
        fj = "Enter" !== As,
        Jj = (0, Hs.jsx)(us.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== As,
          children: (0, Hs.jsx)(Gs.e, {
            domRef: os,
            onValueChange: (ss, ds) => {
              const xs = (0, Rs.lb)(ss);
              Ds("name", xs), os.current.value = xs
            },
            maxLength: Rs.I,
            defaultValue: ns.baseOptions.name
          })
        });
      return (0, Hs.jsxs)("div", {
        className: Xs()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === As,
          AdvancedMode: Qs
        }),
        children: ["Success" === As && (0, Hs.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Hs.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Hs.jsx)(bs.e, {
              name: "check"
            }), (0, Hs.jsx)(Os.b, {})]
          }), (0, Hs.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Hs.jsx)(Ks.l, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, is.l)("worldCreation"), Cs((0, Vs.c)(Us, ns.baseOptions.name))
              },
              children: Zs("homePage:joinLobbyName", {
                lobbyName: ns.baseOptions.name
              })
            })
          })]
        }), (0, Hs.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Zs(ms ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Hs.jsx)(cs.d, {
          locked: fj,
          children: (0, Hs.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Qs && Jj, Qs && (0, Hs.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hs.jsx)("div", {
                className: "SectionTitle",
                children: Zs("customLobby:generalOptions")
              }), (0, Hs.jsxs)("div", {
                className: "SectionBody",
                children: [Jj, (0, Hs.jsx)(us.e, {
                  label: "customLobby:visibility",
                  circleInfoText: Zs("customLobby:visibilityDescription"),
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(rs.d, {
                    options: fs.p.map((ss => ({
                      value: ss,
                      label: fs.c[ss]
                    }))),
                    value: ns.baseOptions.visibility,
                    onChange: ss => {
                      Ds("visibility", ss.value)
                    }
                  })
                })]
              })]
            }), ms && (0, Hs.jsx)(Ws.e, {
              value: ns.worldOptions.defaultGamemode,
              onChange: ss => {
                jj("defaultGamemode", ss)
              },
              showAll: Qs,
              disabled: fj
            }), (ms || !(0, ps.P)(Is) && Is > 0) && (0, Hs.jsx)(Ws.g, {
              mapTypes: ms ? fs.H : fs.l,
              value: ns.mapOptions.mapType,
              onChange: ss => {
                const ds = {
                  mapType: ss
                };
                "customSchematic" !== ss && (ds.schematicIdList = []), dj(ds)
              },
              showAll: Qs,
              disabled: fj,
              children: "customSchematic" === ns.mapOptions.mapType && (0, Hs.jsxs)(Hs.Fragment, {
                children: [(0, Hs.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [ms && Zs("customLobby:selectWorldSchematic"), !ms && Zs("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Is
                  })]
                }), (0, Hs.jsx)("div", {
                  className: Xs()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== As
                  }),
                  children: (0, Hs.jsx)(ws.c, {
                    loading: null === ts,
                    schematics: null !== ts && void 0 !== ts ? ts : [],
                    onSchematicPicked: function(ss) {
                      const ds = ns.mapOptions.schematicIdList;
                      if (ds.includes(ss.schematicId)) dj({
                        schematicIdList: ds.filter((ds => ds !== ss.schematicId))
                      });
                      else {
                        if (Is && ns.mapOptions.schematicIdList.length >= Is) return;
                        dj({
                          schematicIdList: [...ns.mapOptions.schematicIdList, ss.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ns.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Qs && (0, Hs.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hs.jsx)("div", {
                className: "SectionTitle",
                children: Zs("customLobby:listedOptions")
              }), (0, Hs.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Hs.jsx)(us.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(Gs.e, {
                    onValueChange: (ss, ds) => {
                      sj("description", ss)
                    },
                    maxLength: 100,
                    defaultValue: ns.listedOptions.description
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Hs.jsx)("input", {
                      type: "color",
                      value: ns.listedOptions.color,
                      onChange: ss => {
                        sj("color", ss.target.value)
                      }
                    })
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(Gs.e, {
                    onValueChange: (ss, ds) => {
                      sj("emojis", ss)
                    },
                    maxLength: 6,
                    defaultValue: ns.listedOptions.emojis
                  })
                })]
              })]
            }), Qs && ms && (0, Hs.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hs.jsx)("div", {
                className: "SectionTitle",
                children: Zs("customLobby:advancedOptions")
              }), (0, Hs.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Hs.jsx)(us.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(Gs.e, {
                    onValueChange: (ss, ds) => {
                      jj("worldGenSeed", ss)
                    },
                    maxLength: Rs.I
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(us.c, {
                    checked: ns.worldOptions.disableProtectors,
                    setChecked: ss => {
                      jj("disableProtectors", ss)
                    }
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(us.c, {
                    checked: ns.worldOptions.disableTribeCreation,
                    setChecked: ss => {
                      jj("disableTribeCreation", ss)
                    }
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)("input", {
                    type: "number",
                    max: es.F,
                    value: null !== (Ys = ns.worldOptions.voidDeathHeight) && void 0 !== Ys ? Ys : "",
                    onChange: ss => {
                      const ds = parseInt(ss.target.value);
                      jj("voidDeathHeight", isNaN(ds) ? null : ds)
                    }
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(us.c, {
                    checked: ns.worldOptions.disableLobbySpawn,
                    setChecked: ss => {
                      jj("disableLobbySpawn", ss)
                    }
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)("input", {
                    type: "number",
                    min: es.O,
                    max: es.H,
                    value: null !== (vs = ns.worldOptions.worldBorder) && void 0 !== vs ? vs : "",
                    onChange: ss => {
                      const ds = parseInt(ss.target.value);
                      jj("worldBorder", isNaN(ds) ? null : ds)
                    }
                  })
                }), (0, Hs.jsx)(us.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== As,
                  children: (0, Hs.jsx)(us.c, {
                    checked: ns.worldOptions.disableMobs,
                    setChecked: ss => {
                      jj("disableMobs", ss)
                    }
                  })
                })]
              })]
            }), ms && (0, Hs.jsx)(Ss.d, {
              callbacks: xj,
              disabled: "Enter" !== As,
              advancedMode: Qs
            })]
          })
        }), (0, Hs.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Hs.jsx)(Ks.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== As,
            onClick: () => {
              !async function() {
                if ("Enter" === As) {
                  zs("Loading"), ls("");
                  try {
                    await Ns.b.createCustomLobby(ns), zs("Success")
                  } catch (ss) {
                    ls(ss.message), console.error(ss.message), zs("Enter")
                  }
                }
              }()
            },
            children: Zs("general:create")
          }), ms && (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": fj || void 0,
            children: (0, Hs.jsx)(us.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: fj,
              onLabelClick: () => {
                ks(!Qs)
              },
              children: (0, Hs.jsx)(us.c, {
                checked: Qs,
                setChecked: ks
              })
            })
          }), as && (0, Hs.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: as
          })]
        })]
      })
    }
  },
  39343: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(66),
      Ys = xs(5980),
      Xs = xs(1518);

    function rs(ss) {
      let {
        locked: ds,
        children: xs
      } = ss;
      const fs = (0, Gs.useRef)(null),
        rs = (0, Ys.f)(fs, "y");
      return (0, Xs.jsx)("div", {
        ref: fs,
        className: Bs()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: rs.before,
          CreateCustomLobbyBodyMoreBelow: rs.after
        }),
        "data-pad-ignore": ds || void 0,
        children: xs
      })
    }
  },
  39329: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      f: () => Ks
    });
    var fs = xs(66),
      Bs = xs(1636),
      Gs = xs(1418),
      Ys = xs(1787),
      Xs = xs(5382),
      rs = xs(6719),
      Es = xs(1518);

    function qs(ss) {
      let {
        loading: ds,
        schematics: xs,
        onSchematicPicked: fs,
        selectedSchematicIdList: Bs = [],
        disableAutoExport: rs
      } = ss;
      const {
        t: qs
      } = (0, Gs.I)();
      return (0, Es.jsxs)("div", {
        className: "SchematicList",
        children: [ds && (0, Es.jsx)(Ys.d, {}), !ds && 0 === xs.length && (0, Es.jsx)("div", {
          className: "NoSchematicsText",
          children: qs("worldBuilder:noSavedSchematic")
        }), !ds && xs.map((ss => (0, Es.jsx)(Xs.f, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            fs(ss)
          },
          isSelected: Bs.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && rs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Ns(ss) {
      let {
        ownedSchematics: ds,
        currentWorldSchematicId: xs,
        onClose: Bs
      } = ss;
      const {
        t: Ys
      } = (0, Gs.I)(), [Xs, Ns] = (0, fs.useState)(null);
      return (0, Es.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Xs && (0, Es.jsxs)(Es.Fragment, {
          children: [(0, Es.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ys("worldBuilder:schematicList")
          }), (0, Es.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ys("worldBuilder:clickSchematicForOptions")
          }), (0, Es.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Es.jsx)(qs, {
              loading: !1,
              schematics: ds,
              onSchematicPicked: ss => {
                Ns(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Xs && (0, Es.jsx)(rs.k, {
          schematic: Xs,
          inSourceWorld: Xs.schematicId === xs,
          onSchematicUpdate: ss => {
            Ns(ss)
          },
          onClose: () => {
            Ns(null), Bs()
          }
        })]
      })
    }

    function Ks(ss) {
      let {
        ownedSchematics: ds,
        currentWorldSchematicId: xs,
        onClose: fs
      } = ss;
      Bs.NotificationProvider.showCustomPopup({
        body: ss => (0, Es.jsx)(Ns, {
          ownedSchematics: ds,
          currentWorldSchematicId: xs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: fs,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39338: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Es,
      g: () => qs
    });
    xs(66);
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(6034),
      Ys = xs(447),
      Xs = xs(1418),
      rs = xs(1518);

    function Es(ss) {
      let {
        value: ds,
        onChange: xs,
        showAll: fs,
        disabled: Es = !1
      } = ss;
      const {
        t: qs
      } = (0, Xs.I)();
      return (0, rs.jsxs)("div", {
        className: Bs()("BloxdForm GamemodeForm", {
          BasicOptions: !fs
        }),
        children: [(0, rs.jsx)("div", {
          className: "SectionTitle",
          children: qs("classic:defaultGamemode")
        }), (0, rs.jsx)("div", {
          className: "SectionBody",
          children: Gs.F.map((ss => fs || (0, Gs.u)(ss) ? (0, rs.jsx)("button", {
            type: "button",
            className: Bs()("WorldGamemode", {
              Selected: ds === ss
            }),
            disabled: Es,
            onClick: () => {
              xs(ss)
            },
            style: {
              "--background-image": `url(${Ys.E[ss]})`
            },
            children: Ys.A[ss]
          }, ss) : null))
        })]
      })
    }

    function qs(ss) {
      let {
        mapTypes: ds,
        value: xs,
        onChange: fs,
        showAll: Es,
        disabled: qs = !1,
        children: Ns
      } = ss;
      const {
        t: Ks
      } = (0, Xs.I)();
      return (0, rs.jsxs)("div", {
        className: Bs()("BloxdForm MapTypeForm", {
          BasicOptions: !Es
        }),
        children: [(0, rs.jsx)("div", {
          className: "SectionTitle",
          children: Ks("customLobby:mapType")
        }), (0, rs.jsx)("div", {
          className: "SectionBody",
          children: ds.map((ss => Es || (0, Gs.x)(ss) ? (0, rs.jsx)("button", {
            type: "button",
            className: Bs()("MapType", {
              Selected: xs === ss
            }),
            disabled: qs,
            onClick: () => {
              fs(ss)
            },
            style: {
              "--background-image": `url(${Ys.q[ss]})`
            },
            children: Ys.o[ss]
          }, ss) : null))
        }), Ns]
      })
    }
  },
  39325: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);