export const id = 149;
export const ids = [149];
export const modules = {
  8075: (ee, Pe, Ne) => {
    var Me = Ne(8081);

    function qe() {}

    function ye() {}
    ye.resetWarningCache = qe, ee.exports = function() {
      function ee(ee, Pe, Ne, qe, ye, Ye) {
        if (Ye !== Me) {
          var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw te.name = "Invariant Violation", te
        }
      }

      function Pe() {
        return ee
      }
      ee.isRequired = ee;
      var Ne = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Pe,
        element: ee,
        elementType: ee,
        instanceOf: Pe,
        node: ee,
        objectOf: Pe,
        oneOf: Pe,
        oneOfType: Pe,
        shape: Pe,
        exact: Pe,
        checkPropTypes: ye,
        resetWarningCache: qe
      };
      return Ne.PropTypes = Ne, Ne
    }
  },
  8068: (ee, Pe, Ne) => {
    ee.exports = Ne(8075)()
  },
  8081: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38344: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      CreateCustomLobby: () => ve
    });
    var Me = Ne(1623),
      qe = (Ne(38350), Ne(7145)),
      ye = Ne(64),
      Ye = Ne(2327),
      te = Ne(1373),
      le = Ne.n(te),
      se = Ne(5255),
      Qe = Ne(1464),
      xe = Ne(1541),
      Re = Ne(3112),
      Le = Ne(1974),
      me = Ne(38352),
      he = Ne(1535),
      ue = Ne(120),
      He = Ne(2028),
      Xe = Ne(23),
      de = Ne(1979),
      Ve = Ne(755),
      Fe = Ne(8013),
      Se = Ne(124),
      Ze = Ne(792),
      je = Ne(437),
      Ke = Ne(8028),
      ze = Ne(1874),
      We = Ne(38359),
      ke = Ne(38364),
      De = Ne(1658),
      Je = Ne(1411);

    function ve(ee) {
      var Pe, Ne, te, ve;
      let {
        gameNameWithVariation: pe,
        close: Ae,
        initialDefaultGamemode: ne
      } = ee;
      const {
        t: Ue
      } = (0, he.D)(), we = (0, He.useNavigatePreserveSearch)(), [Ee, Te] = (0, ye.useState)("Enter"), [oe, ge] = (0, ye.useState)(""), Ge = ye.useRef(null), re = null === (Pe = Se.d[pe]) || void 0 === Pe ? void 0 : Pe.showWorldsInsteadOfCustomLobbies, Be = re ? 1 : null === (Ne = Se.d[pe]) || void 0 === Ne ? void 0 : Ne.customLobbyCustomSchematicLimit, [Ce, fe] = (0, ye.useState)(!re);
      ne || (ne = "classic_creative" === pe || "classic_creativeFlat" === pe ? "creative" : "classic" === pe ? "peaceful" : "survival");
      const Ie = {
        baseOptions: {
          gameNameWithVariation: re ? "classic" : pe,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === pe ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      re && (Ie.worldOptions = {
        defaultGamemode: ne,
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
      const [ie, Oe] = (0, ye.useState)(Ie), [ce, ae] = (0, ye.useState)(null);

      function be(ee, Pe) {
        Oe({
          ...ie,
          baseOptions: {
            ...ie.baseOptions,
            [ee]: Pe
          }
        })
      }

      function eP(ee, Pe) {
        Oe({
          ...ie,
          listedOptions: {
            ...ie.listedOptions,
            [ee]: Pe
          }
        })
      }

      function PP(ee, Pe) {
        Oe({
          ...ie,
          worldOptions: {
            ...ie.worldOptions,
            [ee]: Pe
          }
        })
      }

      function NP(ee) {
        Oe({
          ...ie,
          mapOptions: {
            ...ie.mapOptions,
            ...ee
          }
        })
      }(0, ye.useEffect)((() => {
        Re.c.getNewStarterName().then((ee => {
          Oe((Pe => "" !== Pe.baseOptions.name ? Pe : {
            ...Pe,
            baseOptions: {
              ...Pe.baseOptions,
              name: ee
            }
          }))
        })).catch((ee => {
          console.error("Error getting new starter name:", ee)
        }))
      }), []), (0, ye.useEffect)((() => {
        "customSchematic" === ie.mapOptions.mapType && null === ce && (0, Qe.postJsonWithMetricsCookiesAndJsonResponse)(`${xe.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ee => {
          ae(ee)
        }))
      }), [ie.mapOptions.mapType, ce]);
      const MP = {
          tpRequests: {
            isEnabled: () => !ie.worldOptions.disableTpRequests,
            bZ: ee => {
              PP("disableTpRequests", !ee)
            }
          },
          spawnProtection: {
            isEnabled: () => ie.worldOptions.spawnProtection,
            bZ: ee => {
              PP("spawnProtection", ee)
            }
          },
          spawnReset: {
            isEnabled: () => ie.worldOptions.enableSpawnReset,
            bZ: ee => {
              PP("enableSpawnReset", ee)
            }
          },
          smpMarketplace: {
            isEnabled: () => ie.worldOptions.enableSmpMarketplace,
            bZ: ee => {
              PP("enableSmpMarketplace", ee)
            }
          },
          survivalGuns: {
            isEnabled: () => ie.worldOptions.enableSurvivalGuns,
            bZ: ee => {
              PP("enableSurvivalGuns", ee)
            }
          },
          fallDamage: {
            isEnabled: () => !ie.worldOptions.disableFallDamage,
            bZ: ee => {
              PP("disableFallDamage", !ee)
            }
          },
          dayNight: {
            isEnabled: () => ie.worldOptions.enableDayNight,
            bZ: ee => {
              PP("enableDayNight", ee)
            }
          }
        },
        qP = "Enter" !== Ee,
        yP = (0, Je.jsx)(Fe.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Ee,
          children: (0, Je.jsx)(Ye.b, {
            domRef: Ge,
            onValueChange: (ee, Pe) => {
              const Ne = (0, je.fb)(ee);
              be("name", Ne), Ge.current.value = Ne
            },
            maxLength: je.G,
            defaultValue: ie.baseOptions.name
          })
        });
      return (0, Je.jsxs)("div", {
        className: le()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Ee,
          AdvancedMode: Ce
        }),
        children: [(0, Je.jsx)(De.b, {
          children: Ue(re ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === Ee && (0, Je.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Je.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Je.jsx)(ze.b, {
              name: "check"
            }), (0, Je.jsx)(de.c, {})]
          }), (0, Je.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Je.jsx)(Le.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Xe.l)("worldCreation"), we((0, ue.c)(pe, ie.baseOptions.name))
              },
              children: Ue("homePage:joinLobbyName", {
                lobbyName: ie.baseOptions.name
              })
            })
          })]
        }), (0, Je.jsx)(ke.b, {
          locked: qP,
          children: (0, Je.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Ce && yP, Ce && (0, Je.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Je.jsx)("div", {
                className: "SectionTitle",
                children: Ue("customLobby:generalOptions")
              }), (0, Je.jsxs)(Me.e, {
                level: 2,
                className: "SectionBody",
                children: [yP, (0, Je.jsx)(Fe.e, {
                  label: "customLobby:visibility",
                  circleInfoText: Ue("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(se.d, {
                    options: qe.r.map((ee => ({
                      value: ee,
                      label: qe.f[ee]
                    }))),
                    value: ie.baseOptions.visibility,
                    onChange: ee => {
                      be("visibility", ee.value)
                    }
                  })
                })]
              })]
            }), re && (0, Je.jsx)(We.b, {
              value: ie.worldOptions.defaultGamemode,
              onChange: ee => {
                PP("defaultGamemode", ee)
              },
              showAll: Ce,
              disabled: qP
            }), (re || !(0, Ve.B)(Be) && Be > 0) && (0, Je.jsx)(We.f, {
              mapTypes: re ? qe.C : qe.o,
              value: ie.mapOptions.mapType,
              onChange: ee => {
                const Pe = {
                  mapType: ee
                };
                "customSchematic" !== ee && (Pe.schematicIdList = []), NP(Pe)
              },
              showAll: Ce,
              disabled: qP,
              children: "customSchematic" === ie.mapOptions.mapType && (0, Je.jsxs)(Je.Fragment, {
                children: [(0, Je.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [re && Ue("customLobby:selectWorldSchematic"), !re && Ue("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Be
                  })]
                }), (0, Je.jsx)("div", {
                  className: le()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Ee
                  }),
                  children: (0, Je.jsx)(me.c, {
                    loading: null === ce,
                    schematics: null !== ce && void 0 !== ce ? ce : [],
                    onSchematicPicked: function(ee) {
                      const Pe = ie.mapOptions.schematicIdList;
                      if (Pe.includes(ee.schematicId)) NP({
                        schematicIdList: Pe.filter((Pe => Pe !== ee.schematicId))
                      });
                      else {
                        if (Be && ie.mapOptions.schematicIdList.length >= Be) return;
                        NP({
                          schematicIdList: [...ie.mapOptions.schematicIdList, ee.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ie.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Ce && (0, Je.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Je.jsx)("div", {
                className: "SectionTitle",
                children: Ue("customLobby:listedOptions")
              }), (0, Je.jsxs)(Me.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, Je.jsx)(Fe.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Ye.b, {
                    onValueChange: (ee, Pe) => {
                      eP("description", ee)
                    },
                    maxLength: 100,
                    defaultValue: ie.listedOptions.description
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Me.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, Je.jsx)("input", {
                      type: "color",
                      value: ie.listedOptions.color,
                      onChange: ee => {
                        eP("color", ee.target.value)
                      }
                    })
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Ye.b, {
                    onValueChange: (ee, Pe) => {
                      eP("emojis", ee)
                    },
                    maxLength: 6,
                    defaultValue: ie.listedOptions.emojis
                  })
                })]
              })]
            }), Ce && re && (0, Je.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Je.jsx)("div", {
                className: "SectionTitle",
                children: Ue("customLobby:advancedOptions")
              }), (0, Je.jsxs)(Me.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, Je.jsx)(Fe.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Ye.b, {
                    onValueChange: (ee, Pe) => {
                      PP("worldGenSeed", ee)
                    },
                    maxLength: je.G
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Fe.c, {
                    checked: ie.worldOptions.disableProtectors,
                    setChecked: ee => {
                      PP("disableProtectors", ee)
                    }
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Fe.c, {
                    checked: ie.worldOptions.disableTribeCreation,
                    setChecked: ee => {
                      PP("disableTribeCreation", ee)
                    }
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)("input", {
                    type: "number",
                    max: Ze.A,
                    value: null !== (te = ie.worldOptions.voidDeathHeight) && void 0 !== te ? te : "",
                    onChange: ee => {
                      const Pe = parseInt(ee.target.value);
                      PP("voidDeathHeight", isNaN(Pe) ? null : Pe)
                    }
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Fe.c, {
                    checked: ie.worldOptions.disableLobbySpawn,
                    setChecked: ee => {
                      PP("disableLobbySpawn", ee)
                    }
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)("input", {
                    type: "number",
                    min: Ze.H,
                    max: Ze.D,
                    value: null !== (ve = ie.worldOptions.worldBorder) && void 0 !== ve ? ve : "",
                    onChange: ee => {
                      const Pe = parseInt(ee.target.value);
                      PP("worldBorder", isNaN(Pe) ? null : Pe)
                    }
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Fe.c, {
                    checked: ie.worldOptions.disableMobs,
                    setChecked: ee => {
                      PP("disableMobs", ee)
                    }
                  })
                }), (0, Je.jsx)(Fe.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Ee,
                  children: (0, Je.jsx)(Fe.c, {
                    checked: !0 === ie.worldOptions.disableReplays,
                    setChecked: ee => {
                      PP("disableReplays", ee)
                    }
                  })
                })]
              })]
            }), re && (0, Je.jsx)(Ke.c, {
              callbacks: MP,
              disabled: "Enter" !== Ee,
              advancedMode: Ce
            })]
          })
        }), (0, Je.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Je.jsx)(Le.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Ee,
            onClick: () => {
              !async function() {
                if ("Enter" === Ee) {
                  Te("Loading"), ge("");
                  try {
                    await Re.c.createCustomLobby(ie), Te("Success")
                  } catch (ee) {
                    ge(ee.message), console.error(ee.message), Te("Enter")
                  }
                }
              }()
            },
            children: Ue("general:create")
          }), re && (0, Je.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": qP || void 0,
            children: (0, Je.jsx)(Fe.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: qP,
              onLabelClick: () => {
                fe(!Ce)
              },
              children: (0, Je.jsx)(Fe.c, {
                checked: Ce,
                setChecked: fe
              })
            })
          }), oe && (0, Je.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: oe
          })]
        })]
      })
    }
  },
  38364: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(7086),
      te = Ne(1411);

    function le(ee) {
      let {
        locked: Pe,
        children: Ne
      } = ee;
      const Me = (0, ye.useRef)(null),
        le = (0, Ye.e)(Me, "y");
      return (0, te.jsx)("div", {
        ref: Me,
        className: qe()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: le.before,
          CreateCustomLobbyBodyMoreBelow: le.after
        }),
        "data-pad-ignore": Pe || void 0,
        children: Ne
      })
    }
  },
  38352: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      d: () => me
    });
    var Me = Ne(64),
      qe = Ne(1834),
      ye = Ne(1535),
      Ye = Ne(1982),
      te = Ne(6541),
      le = Ne(8002),
      se = Ne(1623),
      Qe = Ne(1658),
      xe = Ne(1411);

    function Re(ee) {
      let {
        loading: Pe,
        schematics: Ne,
        onSchematicPicked: Me,
        selectedSchematicIdList: qe = [],
        disableAutoExport: le
      } = ee;
      const {
        t: se
      } = (0, ye.D)();
      return (0, xe.jsxs)("div", {
        className: "SchematicList",
        children: [Pe && (0, xe.jsx)(Ye.b, {}), !Pe && 0 === Ne.length && (0, xe.jsx)("div", {
          className: "NoSchematicsText",
          children: se("worldBuilder:noSavedSchematic")
        }), !Pe && Ne.map((ee => (0, xe.jsx)(te.h, {
          source: {
            type: "schematic",
            schematic: ee
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Me(ee)
          },
          isSelected: qe.includes(ee.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ee.isAutoExported && le,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ee.schematicId)))]
      })
    }

    function Le(ee) {
      let {
        ownedSchematics: Pe,
        currentWorldSchematicId: Ne,
        onClose: qe
      } = ee;
      const {
        t: Ye
      } = (0, ye.D)(), [te, Le] = (0, Me.useState)(null);
      return (0, xe.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === te && (0, xe.jsxs)(xe.Fragment, {
          children: [(0, xe.jsx)(Qe.b, {
            role: "heading",
            "aria-level": 1,
            children: Ye("worldBuilder:schematicList")
          }), (0, xe.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xe.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Ye("worldBuilder:clickSchematicForOptions")
            }), (0, xe.jsx)(se.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xe.jsx)(Re, {
                loading: !1,
                schematics: Pe,
                onSchematicPicked: ee => {
                  Le(ee)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== te && (0, xe.jsx)(le.j, {
          schematic: te,
          inSourceWorld: te.schematicId === Ne,
          onSchematicUpdate: ee => {
            Le(ee)
          },
          onClose: () => {
            Le(null), qe()
          }
        })]
      })
    }

    function me(ee) {
      let {
        ownedSchematics: Pe,
        currentWorldSchematicId: Ne,
        onClose: Me
      } = ee;
      qe.NotificationProvider.showCustomPopup({
        body: ee => (0, xe.jsx)(Le, {
          ownedSchematics: Pe,
          currentWorldSchematicId: Ne,
          onClose: ee
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Me,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1982),
      te = Ne(5186),
      le = Ne(846),
      se = Ne(5119),
      Qe = Ne(6578),
      xe = Ne(1411);

    function Re(ee) {
      let {
        game: Pe
      } = ee;
      const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Me = (0, se.g)(Pe, Ne),
        Re = (0, te.f)(Me),
        Le = void 0 !== Re.blurhash;
      return (0, xe.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
          loaderType: "Secondary"
        }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
          className: qe()("SchematicImage", Qe.e, {
            SchematicImageFadeIn: Re.fadeIn && !Le
          }),
          style: (0, Qe.c)(Re),
          children: (0, xe.jsx)(Qe.b, {
            image: Re
          })
        }), Re.failed && (0, xe.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xe.jsx)(ye.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8110: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(8062),
      te = Ne(1982),
      le = Ne(1535),
      se = Ne(6199),
      Qe = Ne(6324),
      xe = Ne(1874),
      Re = Ne(6202),
      Le = Ne(8114),
      me = Ne(8117),
      he = Ne(1411);

    function ue(ee) {
      let {
        folderName: Pe,
        onTexturePackUpdated: qe,
        disabled: ue = !1,
        maxFileSizeMb: He,
        packOwner: Xe
      } = ee;
      const {
        t: de
      } = (0, le.D)(), [Ve, Fe] = (0, Me.useState)(!1), [Se, Ze] = (0, Me.useState)(null), [je, Ke] = (0, Me.useState)(null), ze = (0, Me.useRef)(null);
      async function We(ee) {
        Fe(!0);
        try {
          const Pe = await (0, se.l)(ee);
          if ("customGame" === Xe && (0, Qe.j)(Pe)) return void Ze(de(Qe.d));
          if (void 0 !== He) {
            const ee = JSON.stringify(Pe).length / 1048576;
            if (ee > He) return void Ze(de("customTexturePack:packTooBig", {
              size: ee.toFixed(1),
              max: He
            }))
          }
          Ze(null), Ke(null), qe(Pe), ze.current = Pe,
            function(ee, Pe) {
              const Me = ee.modelOverrides;
              Me && Ne.e(309).then((() => Ne(39166))).then((Ne => {
                let {
                  packDisplayName: qe,
                  refusedPackModels: ye,
                  packModelSummary: Ye
                } = Ne;
                const te = qe(ee.metaData);
                Pe(Ye(te, ye(te, Me, !1)))
              })).catch((ee => {
                console.error("Checking the texture pack's models failed:", ee)
              }))
            }(Pe, (ee => {
              ze.current === Pe && Ke(ee)
            }))
        } catch (Pe) {
          if (Pe instanceof Re.d) {
            const ee = "customTexturePack:invalidPack" !== Pe.translationKey || (0, me.e)() ? Pe.translationKey : "customTexturePack:invalidPackZip";
            Ze((0, Le.i)(de, ee, Pe.params))
          } else console.error("Couldn't read the texture pack", Pe), Ze(de("customTexturePack:errorTitle"))
        } finally {
          Fe(!1)
        }
      }
      const {
        getRootProps: ke,
        getInputProps: De,
        isDragActive: Je,
        open: ve
      } = (0, Ye.e)({
        onDrop: We,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ue
      });
      return (0, he.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, he.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [de("settingsMenu:customTextureWarning"), ".", (0, he.jsx)("br", {}), de("settingsMenu:viewDocumentation"), ":", " ", (0, he.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Se && (0, he.jsxs)("div", {
          className: "CustomTextureError",
          children: [de("general:error"), ": ", Se]
        }), je && (0, he.jsx)("div", {
          className: "CustomTextureError",
          children: je
        }), (0, he.jsxs)("div", {
          ...ke({
            className: ye()("CustomTextureFolderUpload", {
              ActiveDrag: Je,
              Disabled: ue
            })
          }),
          children: [(0, he.jsx)("input", {
            ...De({
              webkitdirectory: "true"
            })
          }), Ve && (0, he.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, he.jsx)(te.b, {})
          }), !Ve && !Je && Pe && (0, he.jsxs)(he.Fragment, {
            children: [(0, he.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, he.jsx)(xe.b, {
                name: "folder-image"
              })
            }), (0, he.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Pe
            })]
          }), !Ve && (Je || !Pe) && (0, he.jsxs)(he.Fragment, {
            children: [(0, he.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, he.jsx)(xe.b, {
                name: "up-from-bracket"
              })
            }), (0, he.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: de((0, me.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Ve && (0, he.jsx)(me.c, {
            disabled: ue,
            openFolderPicker: ve,
            onFiles: ee => {
              We(ee)
            }
          })]
        })]
      })
    }
  },
  8117: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      e: () => se
    });
    var Me = Ne(64),
      qe = Ne(1974),
      ye = Ne(1535),
      Ye = Ne(99),
      te = Ne(6143),
      le = Ne(1411);

    function se() {
      return !(0, Ye.isMobile)()
    }

    function Qe(ee) {
      let {
        disabled: Pe,
        openFolderPicker: Ne,
        onFiles: Ye
      } = ee;
      const {
        t: Qe
      } = (0, ye.D)(), xe = (0, Me.useRef)(null);
      return (0, le.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, le.jsx)("input", {
          ref: xe,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Pe = Array.from(ee.target.files);
            ee.target.value = "", Ye(Pe)
          }
        }), se() && (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: Ne,
          children: Qe("general:chooseFolder")
        }), (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: () => {
            (0, te.g)(xe.current)
          },
          children: Qe("general:chooseZip")
        })]
      })
    }
  },
  8105: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he,
      f: () => ue
    });
    var Me = Ne(6199),
      qe = Ne(3070),
      ye = Ne(64),
      Ye = Ne(1373),
      te = Ne.n(Ye),
      le = Ne(1623),
      se = Ne(1982),
      Qe = Ne(6197),
      xe = Ne(1834),
      Re = Ne(8110),
      Le = Ne(8119),
      me = Ne(1411);

    function he() {
      var ee;
      const [, Pe] = (0, ye.useReducer)((ee => ee + 1), 0);

      function Ne(ee) {
        Qe.d.setFromJson(ee, "player");
        const Ne = Qe.d.saveTexturePack(),
          Me = Qe.d.toJson();
        Ne.then((ee => {
          ee && (0, Le.e)(Me)
        })), Pe()
      }
      async function Ye(ee) {
        if (Qe.d.getId() !== ee.metaData.id) {
          if (Qe.d.getId() === qe.p.CUSTOM && Qe.d.getFromFolderName()) {
            const ee = xe.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ee.getResult()) return
          }
          Ne(ee)
        }
      }
      const te = Me.c,
        le = [te, ...Object.values(qe.p).filter((ee => ee !== te))];
      return (0, me.jsx)(me.Fragment, {
        children: (0, me.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, me.jsx)("div", {
            className: "TexturePackList",
            children: le.map((ee => (0, me.jsx)(ue, {
              id: ee,
              isSelected: ee === Qe.d.getId(),
              setSelected: Ye
            }, ee)))
          }), Qe.d.getId() === qe.p.CUSTOM && (0, me.jsx)(Re.d, {
            folderName: null !== (ee = Qe.d.getFromFolderName()) && void 0 !== ee ? ee : null,
            onTexturePackUpdated: function(ee) {
              Ne(ee)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ue(ee) {
      let {
        id: Pe,
        isSelected: Ne,
        setSelected: Ye,
        disabled: Qe = !1
      } = ee;
      const [xe, Re] = (0, ye.useState)(!0), [Le, he] = (0, ye.useState)(""), [ue, He] = (0, ye.useState)(""), [Xe, de] = (0, ye.useState)(""), Ve = (0, ye.useRef)({});
      return (0, ye.useEffect)((() => {
        (0, Me.k)(Pe).then((ee => {
          var Pe;
          ee && (Ve.current = ee, Re(!1), he(Ve.current.metaData.name), He(Ve.current.metaData.author), de(null !== (Pe = Ve.current.metaData.previewImage) && void 0 !== Pe ? Pe : ""))
        })).catch((ee => {
          console.warn(`Failed to fetch texture pack ${Pe}`, ee)
        }))
      }), [Pe]), (0, me.jsxs)(le.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Qe || void 0,
        className: te()("TexturePack", {
          Selected: Ne,
          Custom: Pe === qe.p.CUSTOM,
          Disabled: Qe
        }),
        onClick: () => {
          xe || Qe || Ye(Ve.current)
        },
        children: [(0, me.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Xe ? `url(${Xe})` : void 0
          }
        }), xe && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: (0, me.jsx)(se.b, {})
        }), !xe && Le && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: Le
        }), !xe && ue && (0, me.jsx)("div", {
          className: "TexturePackAuthor",
          children: ue
        })]
      })
    }
  },
  8114: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      f: () => Ye,
      i: () => ye
    });
    var Me = Ne(5808);
    const qe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function ye(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Me = {};
      for (const qe in Ne) Me[qe] = `\0${qe}\0`;
      return ee(Pe, Me).replace(/\0(\w+)\0/g, ((ee, Pe) => Ne[Pe]))
    }

    function Ye(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function te(ee) {
      const Pe = new Map(ee.map((ee => [le(ee).join("."), ee])));
      if (0 === Pe.size) return [];
      const Ne = Qe([...Pe.values()]);
      return 0 === Ne[0].length ? [] : Ne
    }

    function le(ee) {
      return qe.map((Pe => Pe(ee)))
    }
    const se = qe.map((ee => new Set(Me.g.map(ee)).size));

    function Qe(ee) {
      const Pe = qe.map((Pe => new Set(ee.map(Pe)))),
        Ne = Pe.reduce(((ee, Pe) => ee * Pe.size), 1),
        Me = Pe.every(((ee, Pe) => 1 === ee.size || ee.size === se[Pe]));
      if (Ne === ee.length && Me) return [qe.filter(((ee, Ne) => 1 === Pe[Ne].size)).map((Pe => Pe(ee[0])))];
      let ye = null;
      for (let Ye = 0; Ye < qe.length; Ye++) {
        if (1 === Pe[Ye].size) continue;
        const Ne = xe(ee, qe[Ye]).flatMap(Qe);
        (null === ye || Ne.length < ye.length) && (ye = Ne)
      }
      return ye
    }

    function xe(ee, Pe) {
      const Ne = new Map;
      for (const qe of ee) {
        var Me;
        const ee = Pe(qe);
        Ne.set(ee, [...null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : [], qe])
      }
      return [...Ne.values()]
    }
  },
  38359: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Qe,
      f: () => xe
    });
    var Me = Ne(1623),
      qe = (Ne(64), Ne(1373)),
      ye = Ne.n(qe),
      Ye = Ne(7145),
      te = Ne(449),
      le = Ne(1535),
      se = Ne(1411);

    function Qe(ee) {
      let {
        value: Pe,
        onChange: Ne,
        showAll: qe,
        disabled: Qe = !1
      } = ee;
      const {
        t: xe
      } = (0, le.D)();
      return (0, se.jsxs)("div", {
        className: ye()("BloxdForm GamemodeForm", {
          BasicOptions: !qe
        }),
        children: [(0, se.jsx)("div", {
          className: "SectionTitle",
          children: xe("classic:defaultGamemode")
        }), (0, se.jsx)(Me.e, {
          level: 2,
          className: "SectionBody",
          children: Ye.z.map((ee => qe || (0, Ye.t)(ee) ? (0, se.jsx)("button", {
            type: "button",
            className: ye()("WorldGamemode", {
              Selected: Pe === ee
            }),
            disabled: Qe,
            onClick: () => {
              Ne(ee)
            },
            style: {
              "--background-image": `url(${te.v[ee]})`
            },
            children: te.s[ee]
          }, ee) : null))
        })]
      })
    }

    function xe(ee) {
      let {
        mapTypes: Pe,
        value: Ne,
        onChange: qe,
        showAll: Qe,
        disabled: xe = !1,
        children: Re
      } = ee;
      const {
        t: Le
      } = (0, le.D)();
      return (0, se.jsxs)("div", {
        className: ye()("BloxdForm MapTypeForm", {
          BasicOptions: !Qe
        }),
        children: [(0, se.jsx)("div", {
          className: "SectionTitle",
          children: Le("customLobby:mapType")
        }), (0, se.jsx)(Me.e, {
          level: 2,
          className: "SectionBody",
          children: Pe.map((ee => Qe || (0, Ye.u)(ee) ? (0, se.jsx)("button", {
            type: "button",
            className: ye()("MapType", {
              Selected: Ne === ee
            }),
            disabled: xe,
            onClick: () => {
              qe(ee)
            },
            style: {
              "--background-image": `url(${te.j[ee]})`
            },
            children: te.h[ee]
          }, ee) : null))
        }), Re]
      })
    }
  },
  8125: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return Ye(ee, Pe)
    }

    function qe(ee, Pe) {
      return Ye(ye(ee), ye(Pe))
    }

    function ye(ee) {
      var Pe, Ne, Me, qe, ye;
      return {
        textureOverrides: null !== (Pe = ee.textureOverrides) && void 0 !== Pe ? Pe : {},
        modelOverrides: null !== (Ne = ee.modelOverrides) && void 0 !== Ne ? Ne : {},
        skyBoxes: null !== (Me = ee.skyBoxes) && void 0 !== Me ? Me : {},
        customCss: null !== (qe = ee.customCss) && void 0 !== qe ? qe : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ye = ee.animations) && void 0 !== ye ? ye : {}
      }
    }

    function Ye(ee, Pe) {
      if (ee === Pe) return !0;
      if ("object" !== typeof ee || "object" !== typeof Pe || null === ee || null === Pe || Array.isArray(ee) !== Array.isArray(Pe)) return !1;
      const Ne = ee,
        Me = Pe,
        qe = Object.keys(Ne);
      return qe.length === Object.keys(Me).length && qe.every((ee => Object.prototype.hasOwnProperty.call(Me, ee) && Ye(Ne[ee], Me[ee])))
    }
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    })
  },
  8119: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      h: () => te
    });
    var Me = Ne(3070),
      qe = Ne(8125);
    let ye = null;

    function Ye(ee) {
      ye = {
        pack: ee.metaData.id === Me.e ? null : ee
      }
    }

    function te(ee) {
      return !(null === ye || !(0, qe.h)(ye.pack, ee)) && (ye = null, !0)
    }
  },
  38350: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);