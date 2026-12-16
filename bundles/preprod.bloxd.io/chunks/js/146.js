export const id = 146;
export const ids = [146];
export const modules = {
  8038: (II, JI, iI) => {
    var pI = iI(8047);

    function rI() {}

    function mI() {}
    mI.resetWarningCache = rI, II.exports = function() {
      function II(II, JI, iI, rI, mI, EI) {
        if (EI !== pI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function JI() {
        return II
      }
      II.isRequired = II;
      var iI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: JI,
        element: II,
        elementType: II,
        instanceOf: JI,
        node: II,
        objectOf: JI,
        oneOf: JI,
        oneOfType: JI,
        shape: JI,
        exact: JI,
        checkPropTypes: mI,
        resetWarningCache: rI
      };
      return iI.PropTypes = iI, iI
    }
  },
  8036: (II, JI, iI) => {
    II.exports = iI(8038)()
  },
  8047: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38276: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      CreateCustomLobby: () => bI
    });
    var pI = iI(1639),
      rI = (iI(38283), iI(7172)),
      mI = iI(66),
      EI = iI(2346),
      gI = iI(1427),
      wI = iI.n(gI),
      MI = iI(5349),
      uI = iI(1488),
      xI = iI(1574),
      kI = iI(3132),
      eI = iI(2008),
      PI = iI(38291),
      DI = iI(1566),
      LI = iI(128),
      XI = iI(2083),
      HI = iI(12),
      qI = iI(2014),
      hI = iI(784),
      ZI = iI(7995),
      KI = iI(134),
      yI = iI(813),
      cI = iI(441),
      nI = iI(8e3),
      CI = iI(1908),
      FI = iI(38295),
      NI = iI(38303),
      AI = iI(1674),
      VI = iI(1453);

    function bI(II) {
      var JI, iI, gI, bI;
      let {
        gameNameWithVariation: WI,
        close: GI,
        initialDefaultGamemode: jI
      } = II;
      const {
        t: oI
      } = (0, DI.D)(), fI = (0, XI.useNavigatePreserveSearch)(), [sI, tI] = (0, mI.useState)("Enter"), [SI, TI] = (0, mI.useState)(""), dI = mI.useRef(null), aI = null === (JI = KI.d[WI]) || void 0 === JI ? void 0 : JI.showWorldsInsteadOfCustomLobbies, OI = aI ? 1 : null === (iI = KI.d[WI]) || void 0 === iI ? void 0 : iI.customLobbyCustomSchematicLimit, [YI, RI] = (0, mI.useState)(!aI);
      jI || (jI = "classic_creative" === WI || "classic_creativeFlat" === WI ? "creative" : "classic" === WI ? "peaceful" : "survival");
      const QI = {
        baseOptions: {
          gameNameWithVariation: aI ? "classic" : WI,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === WI ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      aI && (QI.worldOptions = {
        defaultGamemode: jI,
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
      const [UI, lI] = (0, mI.useState)(QI), [vI, zI] = (0, mI.useState)(null);

      function BI(II, JI) {
        lI({
          ...UI,
          baseOptions: {
            ...UI.baseOptions,
            [II]: JI
          }
        })
      }

      function IJ(II, JI) {
        lI({
          ...UI,
          listedOptions: {
            ...UI.listedOptions,
            [II]: JI
          }
        })
      }

      function JJ(II, JI) {
        lI({
          ...UI,
          worldOptions: {
            ...UI.worldOptions,
            [II]: JI
          }
        })
      }

      function iJ(II) {
        lI({
          ...UI,
          mapOptions: {
            ...UI.mapOptions,
            ...II
          }
        })
      }(0, mI.useEffect)((() => {
        kI.d.getNewStarterName().then((II => {
          lI((JI => "" !== JI.baseOptions.name ? JI : {
            ...JI,
            baseOptions: {
              ...JI.baseOptions,
              name: II
            }
          }))
        })).catch((II => {
          console.error("Error getting new starter name:", II)
        }))
      }), []), (0, mI.useEffect)((() => {
        "customSchematic" === UI.mapOptions.mapType && null === vI && (0, uI.postJsonWithMetricsCookiesAndJsonResponse)(`${xI.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((II => {
          zI(II)
        }))
      }), [UI.mapOptions.mapType, vI]);
      const pJ = {
          tpRequests: {
            isEnabled: () => !UI.worldOptions.disableTpRequests,
            Iy: II => {
              JJ("disableTpRequests", !II)
            }
          },
          spawnProtection: {
            isEnabled: () => UI.worldOptions.spawnProtection,
            Iy: II => {
              JJ("spawnProtection", II)
            }
          },
          spawnReset: {
            isEnabled: () => UI.worldOptions.enableSpawnReset,
            Iy: II => {
              JJ("enableSpawnReset", II)
            }
          },
          smpMarketplace: {
            isEnabled: () => UI.worldOptions.enableSmpMarketplace,
            Iy: II => {
              JJ("enableSmpMarketplace", II)
            }
          },
          survivalGuns: {
            isEnabled: () => UI.worldOptions.enableSurvivalGuns,
            Iy: II => {
              JJ("enableSurvivalGuns", II)
            }
          },
          fallDamage: {
            isEnabled: () => !UI.worldOptions.disableFallDamage,
            Iy: II => {
              JJ("disableFallDamage", !II)
            }
          },
          dayNight: {
            isEnabled: () => UI.worldOptions.enableDayNight,
            Iy: II => {
              JJ("enableDayNight", II)
            }
          }
        },
        rJ = "Enter" !== sI,
        mJ = (0, VI.jsx)(ZI.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== sI,
          children: (0, VI.jsx)(EI.e, {
            domRef: dI,
            onValueChange: (II, JI) => {
              const iI = (0, cI.$)(II);
              BI("name", iI), dI.current.value = iI
            },
            maxLength: cI.y,
            defaultValue: UI.baseOptions.name
          })
        });
      return (0, VI.jsxs)("div", {
        className: wI()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === sI,
          AdvancedMode: YI
        }),
        children: [(0, VI.jsx)(AI.b, {
          children: oI(aI ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === sI && (0, VI.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, VI.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, VI.jsx)(CI.d, {
              name: "check"
            }), (0, VI.jsx)(qI.c, {})]
          }), (0, VI.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, VI.jsx)(eI.p, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, HI.k)("worldCreation"), fI((0, LI.d)(WI, UI.baseOptions.name))
              },
              children: oI("homePage:joinLobbyName", {
                lobbyName: UI.baseOptions.name
              })
            })
          })]
        }), (0, VI.jsx)(NI.e, {
          locked: rJ,
          children: (0, VI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!YI && mJ, YI && (0, VI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, VI.jsx)("div", {
                className: "SectionTitle",
                children: oI("customLobby:generalOptions")
              }), (0, VI.jsxs)(pI.d, {
                level: 2,
                className: "SectionBody",
                children: [mJ, (0, VI.jsx)(ZI.g, {
                  label: "customLobby:visibility",
                  circleInfoText: oI("customLobby:visibilityDescription"),
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(MI.e, {
                    options: rI.r.map((II => ({
                      value: II,
                      label: rI.c[II]
                    }))),
                    value: UI.baseOptions.visibility,
                    onChange: II => {
                      BI("visibility", II.value)
                    }
                  })
                })]
              })]
            }), aI && (0, VI.jsx)(FI.d, {
              value: UI.worldOptions.defaultGamemode,
              onChange: II => {
                JJ("defaultGamemode", II)
              },
              showAll: YI,
              disabled: rJ
            }), (aI || !(0, hI.G)(OI) && OI > 0) && (0, VI.jsx)(FI.h, {
              mapTypes: aI ? rI.H : rI.o,
              value: UI.mapOptions.mapType,
              onChange: II => {
                const JI = {
                  mapType: II
                };
                "customSchematic" !== II && (JI.schematicIdList = []), iJ(JI)
              },
              showAll: YI,
              disabled: rJ,
              children: "customSchematic" === UI.mapOptions.mapType && (0, VI.jsxs)(VI.Fragment, {
                children: [(0, VI.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [aI && oI("customLobby:selectWorldSchematic"), !aI && oI("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: OI
                  })]
                }), (0, VI.jsx)("div", {
                  className: wI()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== sI
                  }),
                  children: (0, VI.jsx)(PI.c, {
                    loading: null === vI,
                    schematics: null !== vI && void 0 !== vI ? vI : [],
                    onSchematicPicked: function(II) {
                      const JI = UI.mapOptions.schematicIdList;
                      if (JI.includes(II.schematicId)) iJ({
                        schematicIdList: JI.filter((JI => JI !== II.schematicId))
                      });
                      else {
                        if (OI && UI.mapOptions.schematicIdList.length >= OI) return;
                        iJ({
                          schematicIdList: [...UI.mapOptions.schematicIdList, II.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: UI.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), YI && (0, VI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, VI.jsx)("div", {
                className: "SectionTitle",
                children: oI("customLobby:listedOptions")
              }), (0, VI.jsxs)(pI.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, VI.jsx)(ZI.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(EI.e, {
                    onValueChange: (II, JI) => {
                      IJ("description", II)
                    },
                    maxLength: 100,
                    defaultValue: UI.listedOptions.description
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(pI.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, VI.jsx)("input", {
                      type: "color",
                      value: UI.listedOptions.color,
                      onChange: II => {
                        IJ("color", II.target.value)
                      }
                    })
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(EI.e, {
                    onValueChange: (II, JI) => {
                      IJ("emojis", II)
                    },
                    maxLength: 6,
                    defaultValue: UI.listedOptions.emojis
                  })
                })]
              })]
            }), YI && aI && (0, VI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, VI.jsx)("div", {
                className: "SectionTitle",
                children: oI("customLobby:advancedOptions")
              }), (0, VI.jsxs)(pI.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, VI.jsx)(ZI.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(EI.e, {
                    onValueChange: (II, JI) => {
                      JJ("worldGenSeed", II)
                    },
                    maxLength: cI.y
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(ZI.c, {
                    checked: UI.worldOptions.disableProtectors,
                    setChecked: II => {
                      JJ("disableProtectors", II)
                    }
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(ZI.c, {
                    checked: UI.worldOptions.disableTribeCreation,
                    setChecked: II => {
                      JJ("disableTribeCreation", II)
                    }
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)("input", {
                    type: "number",
                    max: yI.J,
                    value: null !== (gI = UI.worldOptions.voidDeathHeight) && void 0 !== gI ? gI : "",
                    onChange: II => {
                      const JI = parseInt(II.target.value);
                      JJ("voidDeathHeight", isNaN(JI) ? null : JI)
                    }
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(ZI.c, {
                    checked: UI.worldOptions.disableLobbySpawn,
                    setChecked: II => {
                      JJ("disableLobbySpawn", II)
                    }
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)("input", {
                    type: "number",
                    min: yI.T,
                    max: yI.M,
                    value: null !== (bI = UI.worldOptions.worldBorder) && void 0 !== bI ? bI : "",
                    onChange: II => {
                      const JI = parseInt(II.target.value);
                      JJ("worldBorder", isNaN(JI) ? null : JI)
                    }
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(ZI.c, {
                    checked: UI.worldOptions.disableMobs,
                    setChecked: II => {
                      JJ("disableMobs", II)
                    }
                  })
                }), (0, VI.jsx)(ZI.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== sI,
                  children: (0, VI.jsx)(ZI.c, {
                    checked: !0 === UI.worldOptions.disableReplays,
                    setChecked: II => {
                      JJ("disableReplays", II)
                    }
                  })
                })]
              })]
            }), aI && (0, VI.jsx)(nI.b, {
              callbacks: pJ,
              disabled: "Enter" !== sI,
              advancedMode: YI
            })]
          })
        }), (0, VI.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, VI.jsx)(eI.p, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== sI,
            onClick: () => {
              !async function() {
                if ("Enter" === sI) {
                  tI("Loading"), TI("");
                  try {
                    await kI.d.createCustomLobby(UI), tI("Success")
                  } catch (II) {
                    TI(II.message), console.error(II.message), tI("Enter")
                  }
                }
              }()
            },
            children: oI("general:create")
          }), aI && (0, VI.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": rJ || void 0,
            children: (0, VI.jsx)(ZI.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: rJ,
              onLabelClick: () => {
                RI(!YI)
              },
              children: (0, VI.jsx)(ZI.c, {
                checked: YI,
                setChecked: RI
              })
            })
          }), SI && (0, VI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: SI
          })]
        })]
      })
    }
  },
  38303: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(7136),
      gI = iI(1453);

    function wI(II) {
      let {
        locked: JI,
        children: iI
      } = II;
      const pI = (0, mI.useRef)(null),
        wI = (0, EI.e)(pI, "y");
      return (0, gI.jsx)("div", {
        ref: pI,
        className: rI()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: wI.before,
          CreateCustomLobbyBodyMoreBelow: wI.after
        }),
        "data-pad-ignore": JI || void 0,
        children: iI
      })
    }
  },
  38291: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      e: () => PI
    });
    var pI = iI(66),
      rI = iI(1857),
      mI = iI(1566),
      EI = iI(2021),
      gI = iI(6557),
      wI = iI(7989),
      MI = iI(1639),
      uI = iI(1674),
      xI = iI(1453);

    function kI(II) {
      let {
        loading: JI,
        schematics: iI,
        onSchematicPicked: pI,
        selectedSchematicIdList: rI = [],
        disableAutoExport: wI
      } = II;
      const {
        t: MI
      } = (0, mI.D)();
      return (0, xI.jsxs)("div", {
        className: "SchematicList",
        children: [JI && (0, xI.jsx)(EI.d, {}), !JI && 0 === iI.length && (0, xI.jsx)("div", {
          className: "NoSchematicsText",
          children: MI("worldBuilder:noSavedSchematic")
        }), !JI && iI.map((II => (0, xI.jsx)(gI.f, {
          source: {
            type: "schematic",
            schematic: II
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pI(II)
          },
          isSelected: rI.includes(II.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: II.isAutoExported && wI,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, II.schematicId)))]
      })
    }

    function eI(II) {
      let {
        ownedSchematics: JI,
        currentWorldSchematicId: iI,
        onClose: rI
      } = II;
      const {
        t: EI
      } = (0, mI.D)(), [gI, eI] = (0, pI.useState)(null);
      return (0, xI.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gI && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)(uI.b, {
            role: "heading",
            "aria-level": 1,
            children: EI("worldBuilder:schematicList")
          }), (0, xI.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: EI("worldBuilder:clickSchematicForOptions")
            }), (0, xI.jsx)(MI.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xI.jsx)(kI, {
                loading: !1,
                schematics: JI,
                onSchematicPicked: II => {
                  eI(II)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== gI && (0, xI.jsx)(wI.j, {
          schematic: gI,
          inSourceWorld: gI.schematicId === iI,
          onSchematicUpdate: II => {
            eI(II)
          },
          onClose: () => {
            eI(null), rI()
          }
        })]
      })
    }

    function PI(II) {
      let {
        ownedSchematics: JI,
        currentWorldSchematicId: iI,
        onClose: pI
      } = II;
      rI.NotificationProvider.showCustomPopup({
        body: II => (0, xI.jsx)(eI, {
          ownedSchematics: JI,
          currentWorldSchematicId: iI,
          onClose: II
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pI,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7969: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(2021),
      gI = iI(5288),
      wI = iI(870),
      MI = iI(5222),
      uI = iI(6590),
      xI = iI(1453);

    function kI(II) {
      let {
        game: JI
      } = II;
      const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pI = (0, MI.e)(JI, iI),
        kI = (0, gI.c)(pI),
        eI = void 0 !== kI.blurhash;
      return (0, xI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
          loaderType: "Secondary"
        }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
          className: rI()("SchematicImage", uI.g, {
            SchematicImageFadeIn: kI.fadeIn && !eI
          }),
          style: (0, uI.e)(kI),
          children: (0, xI.jsx)(uI.d, {
            image: kI
          })
        }), kI.failed && (0, xI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xI.jsx)(mI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8070: (II, JI, iI) => {
    iI.d(JI, {
      c: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(8028),
      gI = iI(2021),
      wI = iI(1566),
      MI = iI(6179),
      uI = iI(6345),
      xI = iI(1908),
      kI = iI(6187),
      eI = iI(8077),
      PI = iI(8083),
      DI = iI(1453);

    function LI(II) {
      let {
        folderName: JI,
        onTexturePackUpdated: rI,
        disabled: LI = !1,
        maxFileSizeMb: XI,
        packOwner: HI
      } = II;
      const {
        t: qI
      } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
      async function FI(II) {
        ZI(!0);
        try {
          const JI = await (0, MI.n)(II);
          if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
          if (void 0 !== XI) {
            const II = JSON.stringify(JI).length / 1048576;
            if (II > XI) return void yI(qI("customTexturePack:packTooBig", {
              size: II.toFixed(1),
              max: XI
            }))
          }
          yI(null), nI(null), rI(JI), CI.current = JI,
            function(II, JI) {
              const pI = II.modelOverrides;
              pI && iI.e(305).then((() => iI(39511))).then((iI => {
                let {
                  packDisplayName: rI,
                  refusedPackModels: mI,
                  packModelSummary: EI
                } = iI;
                const gI = rI(II.metaData);
                JI(EI(gI, mI(gI, pI, !1)))
              })).catch((II => {
                console.error("Checking the texture pack's models failed:", II)
              }))
            }(JI, (II => {
              CI.current === JI && nI(II)
            }))
        } catch (JI) {
          if (JI instanceof kI.e) {
            const II = "customTexturePack:invalidPack" !== JI.translationKey || (0, PI.e)() ? JI.translationKey : "customTexturePack:invalidPackZip";
            yI((0, eI.j)(qI, II, JI.params))
          } else console.error("Couldn't read the texture pack", JI), yI(qI("customTexturePack:errorTitle"))
        } finally {
          ZI(!1)
        }
      }
      const {
        getRootProps: NI,
        getInputProps: AI,
        isDragActive: VI,
        open: bI
      } = (0, EI.d)({
        onDrop: FI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: LI
      });
      return (0, DI.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, DI.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [qI("settingsMenu:customTextureWarning"), ".", (0, DI.jsx)("br", {}), qI("settingsMenu:viewDocumentation"), ":", " ", (0, DI.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), KI && (0, DI.jsxs)("div", {
          className: "CustomTextureError",
          children: [qI("general:error"), ": ", KI]
        }), cI && (0, DI.jsx)("div", {
          className: "CustomTextureError",
          children: cI
        }), (0, DI.jsxs)("div", {
          ...NI({
            className: mI()("CustomTextureFolderUpload", {
              ActiveDrag: VI,
              Disabled: LI
            })
          }),
          children: [(0, DI.jsx)("input", {
            ...AI({
              webkitdirectory: "true"
            })
          }), hI && (0, DI.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, DI.jsx)(gI.d, {})
          }), !hI && !VI && JI && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, DI.jsx)(xI.d, {
                name: "folder-image"
              })
            }), (0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: JI
            })]
          }), !hI && (VI || !JI) && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, DI.jsx)(xI.d, {
                name: "up-from-bracket"
              })
            }), (0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: qI((0, PI.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !hI && (0, DI.jsx)(PI.c, {
            disabled: LI,
            openFolderPicker: bI,
            onFiles: II => {
              FI(II)
            }
          })]
        })]
      })
    }
  },
  8083: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      e: () => MI
    });
    var pI = iI(66),
      rI = iI(2008),
      mI = iI(1566),
      EI = iI(114),
      gI = iI(6138),
      wI = iI(1453);

    function MI() {
      return !(0, EI.isMobile)()
    }

    function uI(II) {
      let {
        disabled: JI,
        openFolderPicker: iI,
        onFiles: EI
      } = II;
      const {
        t: uI
      } = (0, mI.D)(), xI = (0, pI.useRef)(null);
      return (0, wI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, wI.jsx)("input", {
          ref: xI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const JI = Array.from(II.target.files);
            II.target.value = "", EI(JI)
          }
        }), MI() && (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: iI,
          children: uI("general:chooseFolder")
        }), (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: () => {
            (0, gI.f)(xI.current)
          },
          children: uI("general:chooseZip")
        })]
      })
    }
  },
  8065: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      h: () => LI
    });
    var pI = iI(6179),
      rI = iI(3070),
      mI = iI(66),
      EI = iI(1427),
      gI = iI.n(EI),
      wI = iI(1639),
      MI = iI(2021),
      uI = iI(6171),
      xI = iI(1857),
      kI = iI(8070),
      eI = iI(8092),
      PI = iI(1453);

    function DI() {
      var II;
      const [, JI] = (0, mI.useReducer)((II => II + 1), 0);

      function iI(II) {
        uI.c.setFromJson(II, "player");
        const iI = uI.c.saveTexturePack(),
          pI = uI.c.toJson();
        iI.then((II => {
          II && (0, eI.c)(pI)
        })), JI()
      }
      async function EI(II) {
        if (uI.c.getId() !== II.metaData.id) {
          if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
            const II = xI.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await II.getResult()) return
          }
          iI(II)
        }
      }
      const gI = pI.b,
        wI = [gI, ...Object.values(rI.o).filter((II => II !== gI))];
      return (0, PI.jsx)(PI.Fragment, {
        children: (0, PI.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, PI.jsx)("div", {
            className: "TexturePackList",
            children: wI.map((II => (0, PI.jsx)(LI, {
              id: II,
              isSelected: II === uI.c.getId(),
              setSelected: EI
            }, II)))
          }), uI.c.getId() === rI.o.CUSTOM && (0, PI.jsx)(kI.c, {
            folderName: null !== (II = uI.c.getFromFolderName()) && void 0 !== II ? II : null,
            onTexturePackUpdated: function(II) {
              iI(II)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function LI(II) {
      let {
        id: JI,
        isSelected: iI,
        setSelected: EI,
        disabled: uI = !1
      } = II;
      const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
      return (0, mI.useEffect)((() => {
        (0, pI.l)(JI).then((II => {
          var JI;
          II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
        })).catch((II => {
          console.warn(`Failed to fetch texture pack ${JI}`, II)
        }))
      }), [JI]), (0, PI.jsxs)(wI.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": uI || void 0,
        className: gI()("TexturePack", {
          Selected: iI,
          Custom: JI === rI.o.CUSTOM,
          Disabled: uI
        }),
        onClick: () => {
          xI || uI || EI(hI.current)
        },
        children: [(0, PI.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: HI ? `url(${HI})` : void 0
          }
        }), xI && (0, PI.jsx)("div", {
          className: "TexturePackName",
          children: (0, PI.jsx)(MI.d, {})
        }), !xI && eI && (0, PI.jsx)("div", {
          className: "TexturePackName",
          children: eI
        }), !xI && LI && (0, PI.jsx)("div", {
          className: "TexturePackAuthor",
          children: LI
        })]
      })
    }
  },
  8077: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      g: () => EI,
      j: () => mI
    });
    var pI = iI(5837);
    const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function mI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pI = {};
      for (const rI in iI) pI[rI] = `\0${rI}\0`;
      return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
    }

    function EI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function gI(II) {
      const JI = new Map(II.map((II => [wI(II).join("."), II])));
      if (0 === JI.size) return [];
      const iI = uI([...JI.values()]);
      return 0 === iI[0].length ? [] : iI
    }

    function wI(II) {
      return rI.map((JI => JI(II)))
    }
    const MI = rI.map((II => new Set(pI.g.map(II)).size));

    function uI(II) {
      const JI = rI.map((JI => new Set(II.map(JI)))),
        iI = JI.reduce(((II, JI) => II * JI.size), 1),
        pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
      if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
      let mI = null;
      for (let EI = 0; EI < rI.length; EI++) {
        if (1 === JI[EI].size) continue;
        const iI = xI(II, rI[EI]).flatMap(uI);
        (null === mI || iI.length < mI.length) && (mI = iI)
      }
      return mI
    }

    function xI(II, JI) {
      const iI = new Map;
      for (const rI of II) {
        var pI;
        const II = JI(rI);
        iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
      }
      return [...iI.values()]
    }
  },
  38295: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      h: () => xI
    });
    var pI = iI(1639),
      rI = (iI(66), iI(1427)),
      mI = iI.n(rI),
      EI = iI(7172),
      gI = iI(453),
      wI = iI(1566),
      MI = iI(1453);

    function uI(II) {
      let {
        value: JI,
        onChange: iI,
        showAll: rI,
        disabled: uI = !1
      } = II;
      const {
        t: xI
      } = (0, wI.D)();
      return (0, MI.jsxs)("div", {
        className: mI()("BloxdForm GamemodeForm", {
          BasicOptions: !rI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: xI("classic:defaultGamemode")
        }), (0, MI.jsx)(pI.d, {
          level: 2,
          className: "SectionBody",
          children: EI.E.map((II => rI || (0, EI.x)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: mI()("WorldGamemode", {
              Selected: JI === II
            }),
            disabled: uI,
            onClick: () => {
              iI(II)
            },
            style: {
              "--background-image": `url(${gI.z[II]})`
            },
            children: gI.x[II]
          }, II) : null))
        })]
      })
    }

    function xI(II) {
      let {
        mapTypes: JI,
        value: iI,
        onChange: rI,
        showAll: uI,
        disabled: xI = !1,
        children: kI
      } = II;
      const {
        t: eI
      } = (0, wI.D)();
      return (0, MI.jsxs)("div", {
        className: mI()("BloxdForm MapTypeForm", {
          BasicOptions: !uI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: eI("customLobby:mapType")
        }), (0, MI.jsx)(pI.d, {
          level: 2,
          className: "SectionBody",
          children: JI.map((II => uI || (0, EI.z)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: mI()("MapType", {
              Selected: iI === II
            }),
            disabled: xI,
            onClick: () => {
              rI(II)
            },
            style: {
              "--background-image": `url(${gI.n[II]})`
            },
            children: gI.m[II]
          }, II) : null))
        }), kI]
      })
    }
  },
  8096: (II, JI, iI) => {
    function pI(II, JI) {
      return EI(II, JI)
    }

    function rI(II, JI) {
      return EI(mI(II), mI(JI))
    }

    function mI(II) {
      var JI, iI, pI, rI, mI;
      return {
        textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
        modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
        skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
        customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (mI = II.animations) && void 0 !== mI ? mI : {}
      }
    }

    function EI(II, JI) {
      if (II === JI) return !0;
      if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
      const iI = II,
        pI = JI,
        rI = Object.keys(iI);
      return rI.length === Object.keys(pI).length && rI.every((II => Object.prototype.hasOwnProperty.call(pI, II) && EI(iI[II], pI[II])))
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  8092: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => gI
    });
    var pI = iI(3070),
      rI = iI(8096);
    let mI = null;

    function EI(II) {
      mI = {
        pack: II.metaData.id === pI.b ? null : II
      }
    }

    function gI(II) {
      return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
    }
  },
  38283: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);