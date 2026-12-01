export const id = 262;
export const ids = [262];
export const modules = {
  38785: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CreateCustomLobby: () => oe
    });
    Pe(38787);
    var Be = Pe(5607),
      fe = Pe(59),
      Ee = Pe(1951),
      Ne = Pe(1251),
      Qe = Pe.n(Ne),
      Fe = Pe(4564),
      ge = Pe(1276),
      Ue = Pe(1363),
      Ke = Pe(5564),
      ke = Pe(1702),
      ie = Pe(38790),
      de = Pe(1355),
      me = Pe(1564),
      Oe = Pe(1769),
      Re = Pe(24),
      ue = Pe(1709),
      Ze = Pe(666),
      Se = Pe(6094),
      re = Pe(928),
      Ie = Pe(1408),
      De = Pe(1394),
      be = Pe(6104),
      ve = Pe(1585),
      ne = Pe(38795),
      Ae = Pe(38803),
      ae = Pe(1456);

    function oe(ee) {
      var Me, Pe, Ne, oe;
      let {
        gameNameWithVariation: we,
        close: Je,
        initialDefaultGamemode: Xe
      } = ee;
      const {
        t: le
      } = (0, de.A)(), Ge = (0, Oe.useNavigatePreserveSearch)(), [Ve, ye] = (0, fe.useState)("Enter"), [Le, Ce] = (0, fe.useState)(""), We = fe.useRef(null), Ye = null === (Me = re.d[we]) || void 0 === Me ? void 0 : Me.showWorldsInsteadOfCustomLobbies, Te = Ye ? 1 : null === (Pe = re.d[we]) || void 0 === Pe ? void 0 : Pe.customLobbyCustomSchematicLimit, [xe, He] = (0, fe.useState)(!Ye);
      Xe || (Xe = "classic_creative" === we || "classic_creativeFlat" === we ? "creative" : "classic" === we ? "peaceful" : "survival");
      const qe = {
        baseOptions: {
          gameNameWithVariation: Ye ? "classic" : we,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === we ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Ye && (qe.worldOptions = {
        defaultGamemode: Xe,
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
      const [ze, pe] = (0, fe.useState)(qe), [ce, je] = (0, fe.useState)(null);

      function se(ee, Me) {
        pe({
          ...ze,
          baseOptions: {
            ...ze.baseOptions,
            [ee]: Me
          }
        })
      }

      function he(ee, Me) {
        pe({
          ...ze,
          listedOptions: {
            ...ze.listedOptions,
            [ee]: Me
          }
        })
      }

      function te(ee, Me) {
        pe({
          ...ze,
          worldOptions: {
            ...ze.worldOptions,
            [ee]: Me
          }
        })
      }

      function eM(ee) {
        pe({
          ...ze,
          mapOptions: {
            ...ze.mapOptions,
            ...ee
          }
        })
      }(0, fe.useEffect)((() => {
        Ke.c.getNewStarterName().then((ee => {
          pe((Me => "" !== Me.baseOptions.name ? Me : {
            ...Me,
            baseOptions: {
              ...Me.baseOptions,
              name: ee
            }
          }))
        })).catch((ee => {
          console.error("Error getting new starter name:", ee)
        }))
      }), []), (0, fe.useEffect)((() => {
        "customSchematic" === ze.mapOptions.mapType && null === ce && (0, ge.postJsonWithMetricsCookiesAndJsonResponse)(`${Ue.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ee => {
          je(ee)
        }))
      }), [ze.mapOptions.mapType, ce]);
      const MM = {
          tpRequests: {
            isEnabled: () => !ze.worldOptions.disableTpRequests,
            qD: ee => {
              te("disableTpRequests", !ee)
            }
          },
          spawnProtection: {
            isEnabled: () => ze.worldOptions.spawnProtection,
            qD: ee => {
              te("spawnProtection", ee)
            }
          },
          spawnReset: {
            isEnabled: () => ze.worldOptions.enableSpawnReset,
            qD: ee => {
              te("enableSpawnReset", ee)
            }
          },
          smpMarketplace: {
            isEnabled: () => ze.worldOptions.enableSmpMarketplace,
            qD: ee => {
              te("enableSmpMarketplace", ee)
            }
          },
          survivalGuns: {
            isEnabled: () => ze.worldOptions.enableSurvivalGuns,
            qD: ee => {
              te("enableSurvivalGuns", ee)
            }
          },
          fallDamage: {
            isEnabled: () => !ze.worldOptions.disableFallDamage,
            qD: ee => {
              te("disableFallDamage", !ee)
            }
          },
          dayNight: {
            isEnabled: () => ze.worldOptions.enableDayNight,
            qD: ee => {
              te("enableDayNight", ee)
            }
          }
        },
        PM = "Enter" !== Ve,
        BM = (0, ae.jsx)(Se.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Ve,
          children: (0, ae.jsx)(Ee.d, {
            domRef: We,
            onValueChange: (ee, Me) => {
              const Pe = (0, De.nb)(ee);
              se("name", Pe), We.current.value = Pe
            },
            maxLength: De.E,
            defaultValue: ze.baseOptions.name
          })
        });
      return (0, ae.jsxs)("div", {
        className: Qe()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Ve,
          AdvancedMode: xe
        }),
        children: ["Success" === Ve && (0, ae.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, ae.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, ae.jsx)(ve.c, {
              name: "check"
            }), (0, ae.jsx)(ue.e, {})]
          }), (0, ae.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, ae.jsx)(ke.o, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Re.k)("worldCreation"), Ge((0, me.e)(we, ze.baseOptions.name))
              },
              children: le("homePage:joinLobbyName", {
                lobbyName: ze.baseOptions.name
              })
            })
          })]
        }), (0, ae.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, ae.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: le(Ye ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, ae.jsx)(Ae.e, {
          locked: PM,
          children: (0, ae.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!xe && BM, xe && (0, ae.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, ae.jsx)("div", {
                className: "SectionTitle",
                children: le("customLobby:generalOptions")
              }), (0, ae.jsxs)("div", {
                className: "SectionBody",
                children: [BM, (0, ae.jsx)(Se.e, {
                  label: "customLobby:visibility",
                  circleInfoText: le("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Fe.c, {
                    options: Be.s.map((ee => ({
                      value: ee,
                      label: Be.h[ee]
                    }))),
                    value: ze.baseOptions.visibility,
                    onChange: ee => {
                      se("visibility", ee.value)
                    }
                  })
                })]
              })]
            }), Ye && (0, ae.jsx)(ne.e, {
              value: ze.worldOptions.defaultGamemode,
              onChange: ee => {
                te("defaultGamemode", ee)
              },
              showAll: xe,
              disabled: PM
            }), (Ye || !(0, Ze.M)(Te) && Te > 0) && (0, ae.jsx)(ne.h, {
              mapTypes: Ye ? Be.J : Be.q,
              value: ze.mapOptions.mapType,
              onChange: ee => {
                const Me = {
                  mapType: ee
                };
                "customSchematic" !== ee && (Me.schematicIdList = []), eM(Me)
              },
              showAll: xe,
              disabled: PM,
              children: "customSchematic" === ze.mapOptions.mapType && (0, ae.jsxs)(ae.Fragment, {
                children: [(0, ae.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Ye && le("customLobby:selectWorldSchematic"), !Ye && le("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Te
                  })]
                }), (0, ae.jsx)("div", {
                  className: Qe()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Ve
                  }),
                  children: (0, ae.jsx)(ie.c, {
                    loading: null === ce,
                    schematics: null !== ce && void 0 !== ce ? ce : [],
                    onSchematicPicked: function(ee) {
                      const Me = ze.mapOptions.schematicIdList;
                      if (Me.includes(ee.schematicId)) eM({
                        schematicIdList: Me.filter((Me => Me !== ee.schematicId))
                      });
                      else {
                        if (Te && ze.mapOptions.schematicIdList.length >= Te) return;
                        eM({
                          schematicIdList: [...ze.mapOptions.schematicIdList, ee.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ze.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), xe && (0, ae.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, ae.jsx)("div", {
                className: "SectionTitle",
                children: le("customLobby:listedOptions")
              }), (0, ae.jsxs)("div", {
                className: "SectionBody",
                children: [(0, ae.jsx)(Se.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Ee.d, {
                    onValueChange: (ee, Me) => {
                      he("description", ee)
                    },
                    maxLength: 100,
                    defaultValue: ze.listedOptions.description
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)("div", {
                    className: "OtherInput",
                    children: (0, ae.jsx)("input", {
                      type: "color",
                      value: ze.listedOptions.color,
                      onChange: ee => {
                        he("color", ee.target.value)
                      }
                    })
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Ee.d, {
                    onValueChange: (ee, Me) => {
                      he("emojis", ee)
                    },
                    maxLength: 6,
                    defaultValue: ze.listedOptions.emojis
                  })
                })]
              })]
            }), xe && Ye && (0, ae.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, ae.jsx)("div", {
                className: "SectionTitle",
                children: le("customLobby:advancedOptions")
              }), (0, ae.jsxs)("div", {
                className: "SectionBody",
                children: [(0, ae.jsx)(Se.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Ee.d, {
                    onValueChange: (ee, Me) => {
                      te("worldGenSeed", ee)
                    },
                    maxLength: De.E
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Se.c, {
                    checked: ze.worldOptions.disableProtectors,
                    setChecked: ee => {
                      te("disableProtectors", ee)
                    }
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Se.c, {
                    checked: ze.worldOptions.disableTribeCreation,
                    setChecked: ee => {
                      te("disableTribeCreation", ee)
                    }
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)("input", {
                    type: "number",
                    max: Ie.C,
                    value: null !== (Ne = ze.worldOptions.voidDeathHeight) && void 0 !== Ne ? Ne : "",
                    onChange: ee => {
                      const Me = parseInt(ee.target.value);
                      te("voidDeathHeight", isNaN(Me) ? null : Me)
                    }
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Se.c, {
                    checked: ze.worldOptions.disableLobbySpawn,
                    setChecked: ee => {
                      te("disableLobbySpawn", ee)
                    }
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)("input", {
                    type: "number",
                    min: Ie.K,
                    max: Ie.D,
                    value: null !== (oe = ze.worldOptions.worldBorder) && void 0 !== oe ? oe : "",
                    onChange: ee => {
                      const Me = parseInt(ee.target.value);
                      te("worldBorder", isNaN(Me) ? null : Me)
                    }
                  })
                }), (0, ae.jsx)(Se.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Ve,
                  children: (0, ae.jsx)(Se.c, {
                    checked: ze.worldOptions.disableMobs,
                    setChecked: ee => {
                      te("disableMobs", ee)
                    }
                  })
                })]
              })]
            }), Ye && (0, ae.jsx)(be.e, {
              callbacks: MM,
              disabled: "Enter" !== Ve,
              advancedMode: xe
            })]
          })
        }), (0, ae.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, ae.jsx)(ke.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Ve,
            onClick: () => {
              !async function() {
                if ("Enter" === Ve) {
                  ye("Loading"), Ce("");
                  try {
                    await Ke.c.createCustomLobby(ze), ye("Success")
                  } catch (ee) {
                    Ce(ee.message), console.error(ee.message), ye("Enter")
                  }
                }
              }()
            },
            children: le("general:create")
          }), Ye && (0, ae.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": PM || void 0,
            children: (0, ae.jsx)(Se.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: PM,
              onLabelClick: () => {
                He(!xe)
              },
              children: (0, ae.jsx)(Se.c, {
                checked: xe,
                setChecked: He
              })
            })
          }), Le && (0, ae.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Le
          })]
        })]
      })
    }
  },
  38803: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(5555),
      Qe = Pe(1456);

    function Fe(ee) {
      let {
        locked: Me,
        children: Pe
      } = ee;
      const Be = (0, Ee.useRef)(null),
        Fe = (0, Ne.b)(Be, "y");
      return (0, Qe.jsx)("div", {
        ref: Be,
        className: fe()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Fe.before,
          CreateCustomLobbyBodyMoreBelow: Fe.after
        }),
        "data-pad-ignore": Me || void 0,
        children: Pe
      })
    }
  },
  38790: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      e: () => ke
    });
    var Be = Pe(59),
      fe = Pe(1605),
      Ee = Pe(1355),
      Ne = Pe(1576),
      Qe = Pe(4952),
      Fe = Pe(6085),
      ge = Pe(1456);

    function Ue(ee) {
      let {
        loading: Me,
        schematics: Pe,
        onSchematicPicked: Be,
        selectedSchematicIdList: fe = [],
        disableAutoExport: Fe
      } = ee;
      const {
        t: Ue
      } = (0, Ee.A)();
      return (0, ge.jsxs)("div", {
        className: "SchematicList",
        children: [Me && (0, ge.jsx)(Ne.d, {}), !Me && 0 === Pe.length && (0, ge.jsx)("div", {
          className: "NoSchematicsText",
          children: Ue("worldBuilder:noSavedSchematic")
        }), !Me && Pe.map((ee => (0, ge.jsx)(Qe.h, {
          source: {
            type: "schematic",
            schematic: ee
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Be(ee)
          },
          isSelected: fe.includes(ee.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ee.isAutoExported && Fe,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ee.schematicId)))]
      })
    }

    function Ke(ee) {
      let {
        ownedSchematics: Me,
        currentWorldSchematicId: Pe,
        onClose: fe
      } = ee;
      const {
        t: Ne
      } = (0, Ee.A)(), [Qe, Ke] = (0, Be.useState)(null);
      return (0, ge.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Qe && (0, ge.jsxs)(ge.Fragment, {
          children: [(0, ge.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ne("worldBuilder:schematicList")
          }), (0, ge.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ne("worldBuilder:clickSchematicForOptions")
          }), (0, ge.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, ge.jsx)(Ue, {
              loading: !1,
              schematics: Me,
              onSchematicPicked: ee => {
                Ke(ee)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Qe && (0, ge.jsx)(Fe.j, {
          schematic: Qe,
          inSourceWorld: Qe.schematicId === Pe,
          onSchematicUpdate: ee => {
            Ke(ee)
          },
          onClose: () => {
            Ke(null), fe()
          }
        })]
      })
    }

    function ke(ee) {
      let {
        ownedSchematics: Me,
        currentWorldSchematicId: Pe,
        onClose: Be
      } = ee;
      fe.NotificationProvider.showCustomPopup({
        body: ee => (0, ge.jsx)(Ke, {
          ownedSchematics: Me,
          currentWorldSchematicId: Pe,
          onClose: ee
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Be,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38795: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      h: () => Ue
    });
    Pe(59);
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(5607),
      Ne = Pe(340),
      Qe = Pe(1355),
      Fe = Pe(1456);

    function ge(ee) {
      let {
        value: Me,
        onChange: Pe,
        showAll: Be,
        disabled: ge = !1
      } = ee;
      const {
        t: Ue
      } = (0, Qe.A)();
      return (0, Fe.jsxs)("div", {
        className: fe()("BloxdForm GamemodeForm", {
          BasicOptions: !Be
        }),
        children: [(0, Fe.jsx)("div", {
          className: "SectionTitle",
          children: Ue("classic:defaultGamemode")
        }), (0, Fe.jsx)("div", {
          className: "SectionBody",
          children: Ee.G.map((ee => Be || (0, Ee.y)(ee) ? (0, Fe.jsx)("button", {
            type: "button",
            className: fe()("WorldGamemode", {
              Selected: Me === ee
            }),
            disabled: ge,
            onClick: () => {
              Pe(ee)
            },
            style: {
              "--background-image": `url(${Ne.x[ee]})`
            },
            children: Ne.w[ee]
          }, ee) : null))
        })]
      })
    }

    function Ue(ee) {
      let {
        mapTypes: Me,
        value: Pe,
        onChange: Be,
        showAll: ge,
        disabled: Ue = !1,
        children: Ke
      } = ee;
      const {
        t: ke
      } = (0, Qe.A)();
      return (0, Fe.jsxs)("div", {
        className: fe()("BloxdForm MapTypeForm", {
          BasicOptions: !ge
        }),
        children: [(0, Fe.jsx)("div", {
          className: "SectionTitle",
          children: ke("customLobby:mapType")
        }), (0, Fe.jsx)("div", {
          className: "SectionBody",
          children: Me.map((ee => ge || (0, Ee.B)(ee) ? (0, Fe.jsx)("button", {
            type: "button",
            className: fe()("MapType", {
              Selected: Pe === ee
            }),
            disabled: Ue,
            onClick: () => {
              Be(ee)
            },
            style: {
              "--background-image": `url(${Ne.n[ee]})`
            },
            children: Ne.k[ee]
          }, ee) : null))
        }), Ke]
      })
    }
  },
  38787: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);