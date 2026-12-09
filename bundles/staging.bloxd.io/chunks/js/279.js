export const id = 279;
export const ids = [279];
export const modules = {
  39832: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CreateCustomLobby: () => ze
    });
    je(39841);
    var le = je(6265),
      Me = je(69),
      ae = je(2052),
      Re = je(1315),
      ne = je.n(Re),
      Ye = je(5263),
      re = je(1336),
      oe = je(1426),
      Ke = je(6225),
      ie = je(1768),
      Ae = je(39848),
      we = je(1412),
      fe = je(136),
      Ne = je(1850),
      Pe = je(20),
      me = je(1777),
      pe = je(735),
      ce = je(6969),
      ve = je(145),
      Se = je(767),
      he = je(430),
      Ge = je(6985),
      Fe = je(1676),
      ge = je(39852),
      te = je(39857),
      Be = je(1515);

    function ze(ee) {
      var Qe, je, Re, ze;
      let {
        gameNameWithVariation: Le,
        close: Te,
        initialDefaultGamemode: Ue
      } = ee;
      const {
        t: qe
      } = (0, we.F)(), Je = (0, Ne.useNavigatePreserveSearch)(), [We, Ce] = (0, Me.useState)("Enter"), [ye, Ie] = (0, Me.useState)(""), He = Me.useRef(null), se = null === (Qe = ve.d[Le]) || void 0 === Qe ? void 0 : Qe.showWorldsInsteadOfCustomLobbies, be = se ? 1 : null === (je = ve.d[Le]) || void 0 === je ? void 0 : je.customLobbyCustomSchematicLimit, [de, ke] = (0, Me.useState)(!se);
      Ue || (Ue = "classic_creative" === Le || "classic_creativeFlat" === Le ? "creative" : "classic" === Le ? "peaceful" : "survival");
      const Oe = {
        baseOptions: {
          gameNameWithVariation: se ? "classic" : Le,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Le ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      se && (Oe.worldOptions = {
        defaultGamemode: Ue,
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
      const [Xe, xe] = (0, Me.useState)(Oe), [Ee, Ve] = (0, Me.useState)(null);

      function ue(ee, Qe) {
        xe({
          ...Xe,
          baseOptions: {
            ...Xe.baseOptions,
            [ee]: Qe
          }
        })
      }

      function Ze(ee, Qe) {
        xe({
          ...Xe,
          listedOptions: {
            ...Xe.listedOptions,
            [ee]: Qe
          }
        })
      }

      function De(ee, Qe) {
        xe({
          ...Xe,
          worldOptions: {
            ...Xe.worldOptions,
            [ee]: Qe
          }
        })
      }

      function eQ(ee) {
        xe({
          ...Xe,
          mapOptions: {
            ...Xe.mapOptions,
            ...ee
          }
        })
      }(0, Me.useEffect)((() => {
        Ke.c.getNewStarterName().then((ee => {
          xe((Qe => "" !== Qe.baseOptions.name ? Qe : {
            ...Qe,
            baseOptions: {
              ...Qe.baseOptions,
              name: ee
            }
          }))
        })).catch((ee => {
          console.error("Error getting new starter name:", ee)
        }))
      }), []), (0, Me.useEffect)((() => {
        "customSchematic" === Xe.mapOptions.mapType && null === Ee && (0, re.postJsonWithMetricsCookiesAndJsonResponse)(`${oe.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ee => {
          Ve(ee)
        }))
      }), [Xe.mapOptions.mapType, Ee]);
      const QQ = {
          tpRequests: {
            isEnabled: () => !Xe.worldOptions.disableTpRequests,
            sG: ee => {
              De("disableTpRequests", !ee)
            }
          },
          spawnProtection: {
            isEnabled: () => Xe.worldOptions.spawnProtection,
            sG: ee => {
              De("spawnProtection", ee)
            }
          },
          spawnReset: {
            isEnabled: () => Xe.worldOptions.enableSpawnReset,
            sG: ee => {
              De("enableSpawnReset", ee)
            }
          },
          smpMarketplace: {
            isEnabled: () => Xe.worldOptions.enableSmpMarketplace,
            sG: ee => {
              De("enableSmpMarketplace", ee)
            }
          },
          survivalGuns: {
            isEnabled: () => Xe.worldOptions.enableSurvivalGuns,
            sG: ee => {
              De("enableSurvivalGuns", ee)
            }
          },
          fallDamage: {
            isEnabled: () => !Xe.worldOptions.disableFallDamage,
            sG: ee => {
              De("disableFallDamage", !ee)
            }
          },
          dayNight: {
            isEnabled: () => Xe.worldOptions.enableDayNight,
            sG: ee => {
              De("enableDayNight", ee)
            }
          }
        },
        jQ = "Enter" !== We,
        lQ = (0, Be.jsx)(ce.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== We,
          children: (0, Be.jsx)(ae.b, {
            domRef: He,
            onValueChange: (ee, Qe) => {
              const je = (0, he.tb)(ee);
              ue("name", je), He.current.value = je
            },
            maxLength: he.R,
            defaultValue: Xe.baseOptions.name
          })
        });
      return (0, Be.jsxs)("div", {
        className: ne()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === We,
          AdvancedMode: de
        }),
        children: ["Success" === We && (0, Be.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Be.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Be.jsx)(Fe.e, {
              name: "check"
            }), (0, Be.jsx)(me.c, {})]
          }), (0, Be.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Be.jsx)(ie.t, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Pe.k)("worldCreation"), Je((0, fe.b)(Le, Xe.baseOptions.name))
              },
              children: qe("homePage:joinLobbyName", {
                lobbyName: Xe.baseOptions.name
              })
            })
          })]
        }), (0, Be.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Be.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: qe(se ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Be.jsx)(te.c, {
          locked: jQ,
          children: (0, Be.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!de && lQ, de && (0, Be.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Be.jsx)("div", {
                className: "SectionTitle",
                children: qe("customLobby:generalOptions")
              }), (0, Be.jsxs)("div", {
                className: "SectionBody",
                children: [lQ, (0, Be.jsx)(ce.e, {
                  label: "customLobby:visibility",
                  circleInfoText: qe("customLobby:visibilityDescription"),
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(Ye.c, {
                    options: le.q.map((ee => ({
                      value: ee,
                      label: le.d[ee]
                    }))),
                    value: Xe.baseOptions.visibility,
                    onChange: ee => {
                      ue("visibility", ee.value)
                    }
                  })
                })]
              })]
            }), se && (0, Be.jsx)(ge.d, {
              value: Xe.worldOptions.defaultGamemode,
              onChange: ee => {
                De("defaultGamemode", ee)
              },
              showAll: de,
              disabled: jQ
            }), (se || !(0, pe.F)(be) && be > 0) && (0, Be.jsx)(ge.f, {
              mapTypes: se ? le.H : le.m,
              value: Xe.mapOptions.mapType,
              onChange: ee => {
                const Qe = {
                  mapType: ee
                };
                "customSchematic" !== ee && (Qe.schematicIdList = []), eQ(Qe)
              },
              showAll: de,
              disabled: jQ,
              children: "customSchematic" === Xe.mapOptions.mapType && (0, Be.jsxs)(Be.Fragment, {
                children: [(0, Be.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [se && qe("customLobby:selectWorldSchematic"), !se && qe("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: be
                  })]
                }), (0, Be.jsx)("div", {
                  className: ne()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== We
                  }),
                  children: (0, Be.jsx)(Ae.b, {
                    loading: null === Ee,
                    schematics: null !== Ee && void 0 !== Ee ? Ee : [],
                    onSchematicPicked: function(ee) {
                      const Qe = Xe.mapOptions.schematicIdList;
                      if (Qe.includes(ee.schematicId)) eQ({
                        schematicIdList: Qe.filter((Qe => Qe !== ee.schematicId))
                      });
                      else {
                        if (be && Xe.mapOptions.schematicIdList.length >= be) return;
                        eQ({
                          schematicIdList: [...Xe.mapOptions.schematicIdList, ee.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Xe.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), de && (0, Be.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Be.jsx)("div", {
                className: "SectionTitle",
                children: qe("customLobby:listedOptions")
              }), (0, Be.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Be.jsx)(ce.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ae.b, {
                    onValueChange: (ee, Qe) => {
                      Ze("description", ee)
                    },
                    maxLength: 100,
                    defaultValue: Xe.listedOptions.description
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Be.jsx)("input", {
                      type: "color",
                      value: Xe.listedOptions.color,
                      onChange: ee => {
                        Ze("color", ee.target.value)
                      }
                    })
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ae.b, {
                    onValueChange: (ee, Qe) => {
                      Ze("emojis", ee)
                    },
                    maxLength: 6,
                    defaultValue: Xe.listedOptions.emojis
                  })
                })]
              })]
            }), de && se && (0, Be.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Be.jsx)("div", {
                className: "SectionTitle",
                children: qe("customLobby:advancedOptions")
              }), (0, Be.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Be.jsx)(ce.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ae.b, {
                    onValueChange: (ee, Qe) => {
                      De("worldGenSeed", ee)
                    },
                    maxLength: he.R
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ce.c, {
                    checked: Xe.worldOptions.disableProtectors,
                    setChecked: ee => {
                      De("disableProtectors", ee)
                    }
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ce.c, {
                    checked: Xe.worldOptions.disableTribeCreation,
                    setChecked: ee => {
                      De("disableTribeCreation", ee)
                    }
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)("input", {
                    type: "number",
                    max: Se.J,
                    value: null !== (Re = Xe.worldOptions.voidDeathHeight) && void 0 !== Re ? Re : "",
                    onChange: ee => {
                      const Qe = parseInt(ee.target.value);
                      De("voidDeathHeight", isNaN(Qe) ? null : Qe)
                    }
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ce.c, {
                    checked: Xe.worldOptions.disableLobbySpawn,
                    setChecked: ee => {
                      De("disableLobbySpawn", ee)
                    }
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)("input", {
                    type: "number",
                    min: Se.Q,
                    max: Se.M,
                    value: null !== (ze = Xe.worldOptions.worldBorder) && void 0 !== ze ? ze : "",
                    onChange: ee => {
                      const Qe = parseInt(ee.target.value);
                      De("worldBorder", isNaN(Qe) ? null : Qe)
                    }
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ce.c, {
                    checked: Xe.worldOptions.disableMobs,
                    setChecked: ee => {
                      De("disableMobs", ee)
                    }
                  })
                }), (0, Be.jsx)(ce.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== We,
                  children: (0, Be.jsx)(ce.c, {
                    checked: !0 === Xe.worldOptions.disableReplays,
                    setChecked: ee => {
                      De("disableReplays", ee)
                    }
                  })
                })]
              })]
            }), se && (0, Be.jsx)(Ge.c, {
              callbacks: QQ,
              disabled: "Enter" !== We,
              advancedMode: de
            })]
          })
        }), (0, Be.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Be.jsx)(ie.t, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== We,
            onClick: () => {
              !async function() {
                if ("Enter" === We) {
                  Ce("Loading"), Ie("");
                  try {
                    await Ke.c.createCustomLobby(Xe), Ce("Success")
                  } catch (ee) {
                    Ie(ee.message), console.error(ee.message), Ce("Enter")
                  }
                }
              }()
            },
            children: qe("general:create")
          }), se && (0, Be.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": jQ || void 0,
            children: (0, Be.jsx)(ce.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: jQ,
              onLabelClick: () => {
                ke(!de)
              },
              children: (0, Be.jsx)(ce.c, {
                checked: de,
                setChecked: ke
              })
            })
          }), ye && (0, Be.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ye
          })]
        })]
      })
    }
  },
  39857: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(6210),
      ne = je(1515);

    function Ye(ee) {
      let {
        locked: Qe,
        children: je
      } = ee;
      const le = (0, ae.useRef)(null),
        Ye = (0, Re.e)(le, "y");
      return (0, ne.jsx)("div", {
        ref: le,
        className: Me()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Ye.before,
          CreateCustomLobbyBodyMoreBelow: Ye.after
        }),
        "data-pad-ignore": Qe || void 0,
        children: je
      })
    }
  },
  39848: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      e: () => ie
    });
    var le = je(69),
      Me = je(1638),
      ae = je(1412),
      Re = je(1782),
      ne = je(5648),
      Ye = je(6961),
      re = je(1515);

    function oe(ee) {
      let {
        loading: Qe,
        schematics: je,
        onSchematicPicked: le,
        selectedSchematicIdList: Me = [],
        disableAutoExport: Ye
      } = ee;
      const {
        t: oe
      } = (0, ae.F)();
      return (0, re.jsxs)("div", {
        className: "SchematicList",
        children: [Qe && (0, re.jsx)(Re.d, {}), !Qe && 0 === je.length && (0, re.jsx)("div", {
          className: "NoSchematicsText",
          children: oe("worldBuilder:noSavedSchematic")
        }), !Qe && je.map((ee => (0, re.jsx)(ne.d, {
          source: {
            type: "schematic",
            schematic: ee
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            le(ee)
          },
          isSelected: Me.includes(ee.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ee.isAutoExported && Ye,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ee.schematicId)))]
      })
    }

    function Ke(ee) {
      let {
        ownedSchematics: Qe,
        currentWorldSchematicId: je,
        onClose: Me
      } = ee;
      const {
        t: Re
      } = (0, ae.F)(), [ne, Ke] = (0, le.useState)(null);
      return (0, re.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ne && (0, re.jsxs)(re.Fragment, {
          children: [(0, re.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Re("worldBuilder:schematicList")
          }), (0, re.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Re("worldBuilder:clickSchematicForOptions")
          }), (0, re.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, re.jsx)(oe, {
              loading: !1,
              schematics: Qe,
              onSchematicPicked: ee => {
                Ke(ee)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== ne && (0, re.jsx)(Ye.m, {
          schematic: ne,
          inSourceWorld: ne.schematicId === je,
          onSchematicUpdate: ee => {
            Ke(ee)
          },
          onClose: () => {
            Ke(null), Me()
          }
        })]
      })
    }

    function ie(ee) {
      let {
        ownedSchematics: Qe,
        currentWorldSchematicId: je,
        onClose: le
      } = ee;
      Me.NotificationProvider.showCustomPopup({
        body: ee => (0, re.jsx)(Ke, {
          ownedSchematics: Qe,
          currentWorldSchematicId: je,
          onClose: ee
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: le,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39852: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      f: () => oe
    });
    je(69);
    var le = je(1315),
      Me = je.n(le),
      ae = je(6265),
      Re = je(439),
      ne = je(1412),
      Ye = je(1515);

    function re(ee) {
      let {
        value: Qe,
        onChange: je,
        showAll: le,
        disabled: re = !1
      } = ee;
      const {
        t: oe
      } = (0, ne.F)();
      return (0, Ye.jsxs)("div", {
        className: Me()("BloxdForm GamemodeForm", {
          BasicOptions: !le
        }),
        children: [(0, Ye.jsx)("div", {
          className: "SectionTitle",
          children: oe("classic:defaultGamemode")
        }), (0, Ye.jsx)("div", {
          className: "SectionBody",
          children: ae.E.map((ee => le || (0, ae.w)(ee) ? (0, Ye.jsx)("button", {
            type: "button",
            className: Me()("WorldGamemode", {
              Selected: Qe === ee
            }),
            disabled: re,
            onClick: () => {
              je(ee)
            },
            style: {
              "--background-image": `url(${Re.w[ee]})`
            },
            children: Re.t[ee]
          }, ee) : null))
        })]
      })
    }

    function oe(ee) {
      let {
        mapTypes: Qe,
        value: je,
        onChange: le,
        showAll: re,
        disabled: oe = !1,
        children: Ke
      } = ee;
      const {
        t: ie
      } = (0, ne.F)();
      return (0, Ye.jsxs)("div", {
        className: Me()("BloxdForm MapTypeForm", {
          BasicOptions: !re
        }),
        children: [(0, Ye.jsx)("div", {
          className: "SectionTitle",
          children: ie("customLobby:mapType")
        }), (0, Ye.jsx)("div", {
          className: "SectionBody",
          children: Qe.map((ee => re || (0, ae.z)(ee) ? (0, Ye.jsx)("button", {
            type: "button",
            className: Me()("MapType", {
              Selected: je === ee
            }),
            disabled: oe,
            onClick: () => {
              le(ee)
            },
            style: {
              "--background-image": `url(${Re.n[ee]})`
            },
            children: Re.l[ee]
          }, ee) : null))
        }), Ke]
      })
    }
  },
  39841: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);