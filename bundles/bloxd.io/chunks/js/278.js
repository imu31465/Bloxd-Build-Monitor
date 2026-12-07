export const id = 278;
export const ids = [278];
export const modules = {
  39587: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CreateCustomLobby: () => pb
    });
    Qb(39596);
    var Yb = Qb(6206),
      Vb = Qb(73),
      Hb = Qb(2100),
      Sb = Qb(1385),
      rb = Qb.n(Sb),
      fb = Qb(5169),
      mb = Qb(1403),
      Ab = Qb(1484),
      Fb = Qb(6168),
      wb = Qb(1811),
      Xb = Qb(39605),
      Gb = Qb(1477),
      Tb = Qb(125),
      kb = Qb(1889),
      ib = Qb(23),
      ab = Qb(1816),
      lb = Qb(745),
      Nb = Qb(6948),
      sb = Qb(127),
      xb = Qb(773),
      zb = Qb(424),
      Pb = Qb(6959),
      gb = Qb(1729),
      Jb = Qb(39607),
      eb = Qb(39615),
      Kb = Qb(1569);

    function pb(bb) {
      var Lb, Qb, Sb, pb;
      let {
        gameNameWithVariation: Mb,
        close: ob,
        initialDefaultGamemode: jb
      } = bb;
      const {
        t: Ib
      } = (0, Gb.F)(), Eb = (0, kb.useNavigatePreserveSearch)(), [Ob, Bb] = (0, Vb.useState)("Enter"), [hb, tb] = (0, Vb.useState)(""), Cb = Vb.useRef(null), qb = null === (Lb = sb.d[Mb]) || void 0 === Lb ? void 0 : Lb.showWorldsInsteadOfCustomLobbies, ub = qb ? 1 : null === (Qb = sb.d[Mb]) || void 0 === Qb ? void 0 : Qb.customLobbyCustomSchematicLimit, [cb, yb] = (0, Vb.useState)(!qb);
      jb || (jb = "classic_creative" === Mb || "classic_creativeFlat" === Mb ? "creative" : "classic" === Mb ? "peaceful" : "survival");
      const Wb = {
        baseOptions: {
          gameNameWithVariation: qb ? "classic" : Mb,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Mb ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      qb && (Wb.worldOptions = {
        defaultGamemode: jb,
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
      const [Db, Ub] = (0, Vb.useState)(Wb), [Zb, nb] = (0, Vb.useState)(null);

      function vb(bb, Lb) {
        Ub({
          ...Db,
          baseOptions: {
            ...Db.baseOptions,
            [bb]: Lb
          }
        })
      }

      function Rb(bb, Lb) {
        Ub({
          ...Db,
          listedOptions: {
            ...Db.listedOptions,
            [bb]: Lb
          }
        })
      }

      function db(bb, Lb) {
        Ub({
          ...Db,
          worldOptions: {
            ...Db.worldOptions,
            [bb]: Lb
          }
        })
      }

      function bL(bb) {
        Ub({
          ...Db,
          mapOptions: {
            ...Db.mapOptions,
            ...bb
          }
        })
      }(0, Vb.useEffect)((() => {
        Fb.d.getNewStarterName().then((bb => {
          Ub((Lb => "" !== Lb.baseOptions.name ? Lb : {
            ...Lb,
            baseOptions: {
              ...Lb.baseOptions,
              name: bb
            }
          }))
        })).catch((bb => {
          console.error("Error getting new starter name:", bb)
        }))
      }), []), (0, Vb.useEffect)((() => {
        "customSchematic" === Db.mapOptions.mapType && null === Zb && (0, mb.postJsonWithMetricsCookiesAndJsonResponse)(`${Ab.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((bb => {
          nb(bb)
        }))
      }), [Db.mapOptions.mapType, Zb]);
      const LL = {
          tpRequests: {
            isEnabled: () => !Db.worldOptions.disableTpRequests,
            NK: bb => {
              db("disableTpRequests", !bb)
            }
          },
          spawnProtection: {
            isEnabled: () => Db.worldOptions.spawnProtection,
            NK: bb => {
              db("spawnProtection", bb)
            }
          },
          spawnReset: {
            isEnabled: () => Db.worldOptions.enableSpawnReset,
            NK: bb => {
              db("enableSpawnReset", bb)
            }
          },
          smpMarketplace: {
            isEnabled: () => Db.worldOptions.enableSmpMarketplace,
            NK: bb => {
              db("enableSmpMarketplace", bb)
            }
          },
          survivalGuns: {
            isEnabled: () => Db.worldOptions.enableSurvivalGuns,
            NK: bb => {
              db("enableSurvivalGuns", bb)
            }
          },
          fallDamage: {
            isEnabled: () => !Db.worldOptions.disableFallDamage,
            NK: bb => {
              db("disableFallDamage", !bb)
            }
          },
          dayNight: {
            isEnabled: () => Db.worldOptions.enableDayNight,
            NK: bb => {
              db("enableDayNight", bb)
            }
          }
        },
        QL = "Enter" !== Ob,
        YL = (0, Kb.jsx)(Nb.d, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Ob,
          children: (0, Kb.jsx)(Hb.d, {
            domRef: Cb,
            onValueChange: (bb, Lb) => {
              const Qb = (0, zb.nb)(bb);
              vb("name", Qb), Cb.current.value = Qb
            },
            maxLength: zb.J,
            defaultValue: Db.baseOptions.name
          })
        });
      return (0, Kb.jsxs)("div", {
        className: rb()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Ob,
          AdvancedMode: cb
        }),
        children: ["Success" === Ob && (0, Kb.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Kb.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Kb.jsx)(gb.b, {
              name: "check"
            }), (0, Kb.jsx)(ab.b, {})]
          }), (0, Kb.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Kb.jsx)(wb.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, ib.i)("worldCreation"), Eb((0, Tb.b)(Mb, Db.baseOptions.name))
              },
              children: Ib("homePage:joinLobbyName", {
                lobbyName: Db.baseOptions.name
              })
            })
          })]
        }), (0, Kb.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Kb.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Ib(qb ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Kb.jsx)(eb.c, {
          locked: QL,
          children: (0, Kb.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!cb && YL, cb && (0, Kb.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Kb.jsx)("div", {
                className: "SectionTitle",
                children: Ib("customLobby:generalOptions")
              }), (0, Kb.jsxs)("div", {
                className: "SectionBody",
                children: [YL, (0, Kb.jsx)(Nb.d, {
                  label: "customLobby:visibility",
                  circleInfoText: Ib("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(fb.e, {
                    options: Yb.p.map((bb => ({
                      value: bb,
                      label: Yb.d[bb]
                    }))),
                    value: Db.baseOptions.visibility,
                    onChange: bb => {
                      vb("visibility", bb.value)
                    }
                  })
                })]
              })]
            }), qb && (0, Kb.jsx)(Jb.e, {
              value: Db.worldOptions.defaultGamemode,
              onChange: bb => {
                db("defaultGamemode", bb)
              },
              showAll: cb,
              disabled: QL
            }), (qb || !(0, lb.I)(ub) && ub > 0) && (0, Kb.jsx)(Jb.f, {
              mapTypes: qb ? Yb.B : Yb.l,
              value: Db.mapOptions.mapType,
              onChange: bb => {
                const Lb = {
                  mapType: bb
                };
                "customSchematic" !== bb && (Lb.schematicIdList = []), bL(Lb)
              },
              showAll: cb,
              disabled: QL,
              children: "customSchematic" === Db.mapOptions.mapType && (0, Kb.jsxs)(Kb.Fragment, {
                children: [(0, Kb.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [qb && Ib("customLobby:selectWorldSchematic"), !qb && Ib("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: ub
                  })]
                }), (0, Kb.jsx)("div", {
                  className: rb()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Ob
                  }),
                  children: (0, Kb.jsx)(Xb.c, {
                    loading: null === Zb,
                    schematics: null !== Zb && void 0 !== Zb ? Zb : [],
                    onSchematicPicked: function(bb) {
                      const Lb = Db.mapOptions.schematicIdList;
                      if (Lb.includes(bb.schematicId)) bL({
                        schematicIdList: Lb.filter((Lb => Lb !== bb.schematicId))
                      });
                      else {
                        if (ub && Db.mapOptions.schematicIdList.length >= ub) return;
                        bL({
                          schematicIdList: [...Db.mapOptions.schematicIdList, bb.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Db.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), cb && (0, Kb.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Kb.jsx)("div", {
                className: "SectionTitle",
                children: Ib("customLobby:listedOptions")
              }), (0, Kb.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Kb.jsx)(Nb.d, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Hb.d, {
                    onValueChange: (bb, Lb) => {
                      Rb("description", bb)
                    },
                    maxLength: 100,
                    defaultValue: Db.listedOptions.description
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Kb.jsx)("input", {
                      type: "color",
                      value: Db.listedOptions.color,
                      onChange: bb => {
                        Rb("color", bb.target.value)
                      }
                    })
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Hb.d, {
                    onValueChange: (bb, Lb) => {
                      Rb("emojis", bb)
                    },
                    maxLength: 6,
                    defaultValue: Db.listedOptions.emojis
                  })
                })]
              })]
            }), cb && qb && (0, Kb.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Kb.jsx)("div", {
                className: "SectionTitle",
                children: Ib("customLobby:advancedOptions")
              }), (0, Kb.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Kb.jsx)(Nb.d, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Hb.d, {
                    onValueChange: (bb, Lb) => {
                      db("worldGenSeed", bb)
                    },
                    maxLength: zb.J
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Nb.b, {
                    checked: Db.worldOptions.disableProtectors,
                    setChecked: bb => {
                      db("disableProtectors", bb)
                    }
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Nb.b, {
                    checked: Db.worldOptions.disableTribeCreation,
                    setChecked: bb => {
                      db("disableTribeCreation", bb)
                    }
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)("input", {
                    type: "number",
                    max: xb.J,
                    value: null !== (Sb = Db.worldOptions.voidDeathHeight) && void 0 !== Sb ? Sb : "",
                    onChange: bb => {
                      const Lb = parseInt(bb.target.value);
                      db("voidDeathHeight", isNaN(Lb) ? null : Lb)
                    }
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Nb.b, {
                    checked: Db.worldOptions.disableLobbySpawn,
                    setChecked: bb => {
                      db("disableLobbySpawn", bb)
                    }
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)("input", {
                    type: "number",
                    min: xb.N,
                    max: xb.K,
                    value: null !== (pb = Db.worldOptions.worldBorder) && void 0 !== pb ? pb : "",
                    onChange: bb => {
                      const Lb = parseInt(bb.target.value);
                      db("worldBorder", isNaN(Lb) ? null : Lb)
                    }
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Nb.b, {
                    checked: Db.worldOptions.disableMobs,
                    setChecked: bb => {
                      db("disableMobs", bb)
                    }
                  })
                }), (0, Kb.jsx)(Nb.d, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Ob,
                  children: (0, Kb.jsx)(Nb.b, {
                    checked: !0 === Db.worldOptions.disableReplays,
                    setChecked: bb => {
                      db("disableReplays", bb)
                    }
                  })
                })]
              })]
            }), qb && (0, Kb.jsx)(Pb.c, {
              callbacks: LL,
              disabled: "Enter" !== Ob,
              advancedMode: cb
            })]
          })
        }), (0, Kb.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Kb.jsx)(wb.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Ob,
            onClick: () => {
              !async function() {
                if ("Enter" === Ob) {
                  Bb("Loading"), tb("");
                  try {
                    await Fb.d.createCustomLobby(Db), Bb("Success")
                  } catch (bb) {
                    tb(bb.message), console.error(bb.message), Bb("Enter")
                  }
                }
              }()
            },
            children: Ib("general:create")
          }), qb && (0, Kb.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": QL || void 0,
            children: (0, Kb.jsx)(Nb.d, {
              label: "customLobby:showAdvancedOptions",
              disabled: QL,
              onLabelClick: () => {
                yb(!cb)
              },
              children: (0, Kb.jsx)(Nb.b, {
                checked: cb,
                setChecked: yb
              })
            })
          }), hb && (0, Kb.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: hb
          })]
        })]
      })
    }
  },
  39615: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(6157),
      rb = Qb(1569);

    function fb(bb) {
      let {
        locked: Lb,
        children: Qb
      } = bb;
      const Yb = (0, Hb.useRef)(null),
        fb = (0, Sb.i)(Yb, "y");
      return (0, rb.jsx)("div", {
        ref: Yb,
        className: Vb()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fb.before,
          CreateCustomLobbyBodyMoreBelow: fb.after
        }),
        "data-pad-ignore": Lb || void 0,
        children: Qb
      })
    }
  },
  39605: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      f: () => wb
    });
    var Yb = Qb(73),
      Vb = Qb(1694),
      Hb = Qb(1477),
      Sb = Qb(1821),
      rb = Qb(5576),
      fb = Qb(6944),
      mb = Qb(1569);

    function Ab(bb) {
      let {
        loading: Lb,
        schematics: Qb,
        onSchematicPicked: Yb,
        selectedSchematicIdList: Vb = [],
        disableAutoExport: fb
      } = bb;
      const {
        t: Ab
      } = (0, Hb.F)();
      return (0, mb.jsxs)("div", {
        className: "SchematicList",
        children: [Lb && (0, mb.jsx)(Sb.c, {}), !Lb && 0 === Qb.length && (0, mb.jsx)("div", {
          className: "NoSchematicsText",
          children: Ab("worldBuilder:noSavedSchematic")
        }), !Lb && Qb.map((bb => (0, mb.jsx)(rb.f, {
          source: {
            type: "schematic",
            schematic: bb
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Yb(bb)
          },
          isSelected: Vb.includes(bb.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: bb.isAutoExported && fb,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, bb.schematicId)))]
      })
    }

    function Fb(bb) {
      let {
        ownedSchematics: Lb,
        currentWorldSchematicId: Qb,
        onClose: Vb
      } = bb;
      const {
        t: Sb
      } = (0, Hb.F)(), [rb, Fb] = (0, Yb.useState)(null);
      return (0, mb.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === rb && (0, mb.jsxs)(mb.Fragment, {
          children: [(0, mb.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Sb("worldBuilder:schematicList")
          }), (0, mb.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Sb("worldBuilder:clickSchematicForOptions")
          }), (0, mb.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, mb.jsx)(Ab, {
              loading: !1,
              schematics: Lb,
              onSchematicPicked: bb => {
                Fb(bb)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== rb && (0, mb.jsx)(fb.g, {
          schematic: rb,
          inSourceWorld: rb.schematicId === Qb,
          onSchematicUpdate: bb => {
            Fb(bb)
          },
          onClose: () => {
            Fb(null), Vb()
          }
        })]
      })
    }

    function wb(bb) {
      let {
        ownedSchematics: Lb,
        currentWorldSchematicId: Qb,
        onClose: Yb
      } = bb;
      Vb.NotificationProvider.showCustomPopup({
        body: bb => (0, mb.jsx)(Fb, {
          ownedSchematics: Lb,
          currentWorldSchematicId: Qb,
          onClose: bb
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Yb,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39607: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      f: () => Ab
    });
    Qb(73);
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(6206),
      Sb = Qb(430),
      rb = Qb(1477),
      fb = Qb(1569);

    function mb(bb) {
      let {
        value: Lb,
        onChange: Qb,
        showAll: Yb,
        disabled: mb = !1
      } = bb;
      const {
        t: Ab
      } = (0, rb.F)();
      return (0, fb.jsxs)("div", {
        className: Vb()("BloxdForm GamemodeForm", {
          BasicOptions: !Yb
        }),
        children: [(0, fb.jsx)("div", {
          className: "SectionTitle",
          children: Ab("classic:defaultGamemode")
        }), (0, fb.jsx)("div", {
          className: "SectionBody",
          children: Hb.z.map((bb => Yb || (0, Hb.u)(bb) ? (0, fb.jsx)("button", {
            type: "button",
            className: Vb()("WorldGamemode", {
              Selected: Lb === bb
            }),
            disabled: mb,
            onClick: () => {
              Qb(bb)
            },
            style: {
              "--background-image": `url(${Sb.w[bb]})`
            },
            children: Sb.t[bb]
          }, bb) : null))
        })]
      })
    }

    function Ab(bb) {
      let {
        mapTypes: Lb,
        value: Qb,
        onChange: Yb,
        showAll: mb,
        disabled: Ab = !1,
        children: Fb
      } = bb;
      const {
        t: wb
      } = (0, rb.F)();
      return (0, fb.jsxs)("div", {
        className: Vb()("BloxdForm MapTypeForm", {
          BasicOptions: !mb
        }),
        children: [(0, fb.jsx)("div", {
          className: "SectionTitle",
          children: wb("customLobby:mapType")
        }), (0, fb.jsx)("div", {
          className: "SectionBody",
          children: Lb.map((bb => mb || (0, Hb.w)(bb) ? (0, fb.jsx)("button", {
            type: "button",
            className: Vb()("MapType", {
              Selected: Qb === bb
            }),
            disabled: Ab,
            onClick: () => {
              Yb(bb)
            },
            style: {
              "--background-image": `url(${Sb.m[bb]})`
            },
            children: Sb.k[bb]
          }, bb) : null))
        }), Fb]
      })
    }
  },
  39596: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);