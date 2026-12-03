export const id = 272;
export const ids = [272];
export const modules = {
  39310: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CreateCustomLobby: () => jI
    });
    sI(39318);
    var WI = sI(6128),
      QI = sI(73),
      TI = sI(2129),
      eI = sI(1368),
      gI = sI.n(eI),
      MI = sI(5064),
      OI = sI(1394),
      lI = sI(1475),
      AI = sI(6078),
      cI = sI(1829),
      zI = sI(39320),
      JI = sI(1468),
      qI = sI(1697),
      XI = sI(1918),
      wI = sI(30),
      EI = sI(1838),
      kI = sI(744),
      bI = sI(6576),
      xI = sI(1012),
      SI = sI(1511),
      HI = sI(1498),
      pI = sI(6588),
      vI = sI(1747),
      KI = sI(39328),
      rI = sI(39335),
      dI = sI(1575);

    function jI(II) {
      var RI, sI, eI, jI;
      let {
        gameNameWithVariation: nI,
        close: ZI,
        initialDefaultGamemode: LI
      } = II;
      const {
        t: CI
      } = (0, JI.H)(), FI = (0, XI.useNavigatePreserveSearch)(), [iI, mI] = (0, QI.useState)("Enter"), [VI, DI] = (0, QI.useState)(""), BI = QI.useRef(null), tI = null === (RI = xI.b[nI]) || void 0 === RI ? void 0 : RI.showWorldsInsteadOfCustomLobbies, fI = tI ? 1 : null === (sI = xI.b[nI]) || void 0 === sI ? void 0 : sI.customLobbyCustomSchematicLimit, [YI, UI] = (0, QI.useState)(!tI);
      LI || (LI = "classic_creative" === nI || "classic_creativeFlat" === nI ? "creative" : "classic" === nI ? "peaceful" : "survival");
      const GI = {
        baseOptions: {
          gameNameWithVariation: tI ? "classic" : nI,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === nI ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      tI && (GI.worldOptions = {
        defaultGamemode: LI,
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
      const [uI, NI] = (0, QI.useState)(GI), [aI, oI] = (0, QI.useState)(null);

      function PI(II, RI) {
        NI({
          ...uI,
          baseOptions: {
            ...uI.baseOptions,
            [II]: RI
          }
        })
      }

      function yI(II, RI) {
        NI({
          ...uI,
          listedOptions: {
            ...uI.listedOptions,
            [II]: RI
          }
        })
      }

      function hI(II, RI) {
        NI({
          ...uI,
          worldOptions: {
            ...uI.worldOptions,
            [II]: RI
          }
        })
      }

      function IR(II) {
        NI({
          ...uI,
          mapOptions: {
            ...uI.mapOptions,
            ...II
          }
        })
      }(0, QI.useEffect)((() => {
        AI.c.getNewStarterName().then((II => {
          NI((RI => "" !== RI.baseOptions.name ? RI : {
            ...RI,
            baseOptions: {
              ...RI.baseOptions,
              name: II
            }
          }))
        })).catch((II => {
          console.error("Error getting new starter name:", II)
        }))
      }), []), (0, QI.useEffect)((() => {
        "customSchematic" === uI.mapOptions.mapType && null === aI && (0, OI.postJsonWithMetricsCookiesAndJsonResponse)(`${lI.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((II => {
          oI(II)
        }))
      }), [uI.mapOptions.mapType, aI]);
      const RR = {
          tpRequests: {
            isEnabled: () => !uI.worldOptions.disableTpRequests,
            lH: II => {
              hI("disableTpRequests", !II)
            }
          },
          spawnProtection: {
            isEnabled: () => uI.worldOptions.spawnProtection,
            lH: II => {
              hI("spawnProtection", II)
            }
          },
          spawnReset: {
            isEnabled: () => uI.worldOptions.enableSpawnReset,
            lH: II => {
              hI("enableSpawnReset", II)
            }
          },
          smpMarketplace: {
            isEnabled: () => uI.worldOptions.enableSmpMarketplace,
            lH: II => {
              hI("enableSmpMarketplace", II)
            }
          },
          survivalGuns: {
            isEnabled: () => uI.worldOptions.enableSurvivalGuns,
            lH: II => {
              hI("enableSurvivalGuns", II)
            }
          },
          fallDamage: {
            isEnabled: () => !uI.worldOptions.disableFallDamage,
            lH: II => {
              hI("disableFallDamage", !II)
            }
          },
          dayNight: {
            isEnabled: () => uI.worldOptions.enableDayNight,
            lH: II => {
              hI("enableDayNight", II)
            }
          }
        },
        sR = "Enter" !== iI,
        WR = (0, dI.jsx)(bI.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== iI,
          children: (0, dI.jsx)(TI.d, {
            domRef: BI,
            onValueChange: (II, RI) => {
              const sI = (0, HI.rb)(II);
              PI("name", sI), BI.current.value = sI
            },
            maxLength: HI.M,
            defaultValue: uI.baseOptions.name
          })
        });
      return (0, dI.jsxs)("div", {
        className: gI()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === iI,
          AdvancedMode: YI
        }),
        children: ["Success" === iI && (0, dI.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, dI.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, dI.jsx)(vI.b, {
              name: "check"
            }), (0, dI.jsx)(EI.b, {})]
          }), (0, dI.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, dI.jsx)(cI.s, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, wI.j)("worldCreation"), FI((0, qI.c)(nI, uI.baseOptions.name))
              },
              children: CI("homePage:joinLobbyName", {
                lobbyName: uI.baseOptions.name
              })
            })
          })]
        }), (0, dI.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, dI.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: CI(tI ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, dI.jsx)(rI.e, {
          locked: sR,
          children: (0, dI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!YI && WR, YI && (0, dI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, dI.jsx)("div", {
                className: "SectionTitle",
                children: CI("customLobby:generalOptions")
              }), (0, dI.jsxs)("div", {
                className: "SectionBody",
                children: [WR, (0, dI.jsx)(bI.f, {
                  label: "customLobby:visibility",
                  circleInfoText: CI("customLobby:visibilityDescription"),
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(MI.b, {
                    options: WI.u.map((II => ({
                      value: II,
                      label: WI.e[II]
                    }))),
                    value: uI.baseOptions.visibility,
                    onChange: II => {
                      PI("visibility", II.value)
                    }
                  })
                })]
              })]
            }), tI && (0, dI.jsx)(KI.c, {
              value: uI.worldOptions.defaultGamemode,
              onChange: II => {
                hI("defaultGamemode", II)
              },
              showAll: YI,
              disabled: sR
            }), (tI || !(0, kI.L)(fI) && fI > 0) && (0, dI.jsx)(KI.f, {
              mapTypes: tI ? WI.J : WI.q,
              value: uI.mapOptions.mapType,
              onChange: II => {
                const RI = {
                  mapType: II
                };
                "customSchematic" !== II && (RI.schematicIdList = []), IR(RI)
              },
              showAll: YI,
              disabled: sR,
              children: "customSchematic" === uI.mapOptions.mapType && (0, dI.jsxs)(dI.Fragment, {
                children: [(0, dI.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [tI && CI("customLobby:selectWorldSchematic"), !tI && CI("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: fI
                  })]
                }), (0, dI.jsx)("div", {
                  className: gI()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== iI
                  }),
                  children: (0, dI.jsx)(zI.d, {
                    loading: null === aI,
                    schematics: null !== aI && void 0 !== aI ? aI : [],
                    onSchematicPicked: function(II) {
                      const RI = uI.mapOptions.schematicIdList;
                      if (RI.includes(II.schematicId)) IR({
                        schematicIdList: RI.filter((RI => RI !== II.schematicId))
                      });
                      else {
                        if (fI && uI.mapOptions.schematicIdList.length >= fI) return;
                        IR({
                          schematicIdList: [...uI.mapOptions.schematicIdList, II.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: uI.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), YI && (0, dI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, dI.jsx)("div", {
                className: "SectionTitle",
                children: CI("customLobby:listedOptions")
              }), (0, dI.jsxs)("div", {
                className: "SectionBody",
                children: [(0, dI.jsx)(bI.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(TI.d, {
                    onValueChange: (II, RI) => {
                      yI("description", II)
                    },
                    maxLength: 100,
                    defaultValue: uI.listedOptions.description
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)("div", {
                    className: "OtherInput",
                    children: (0, dI.jsx)("input", {
                      type: "color",
                      value: uI.listedOptions.color,
                      onChange: II => {
                        yI("color", II.target.value)
                      }
                    })
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(TI.d, {
                    onValueChange: (II, RI) => {
                      yI("emojis", II)
                    },
                    maxLength: 6,
                    defaultValue: uI.listedOptions.emojis
                  })
                })]
              })]
            }), YI && tI && (0, dI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, dI.jsx)("div", {
                className: "SectionTitle",
                children: CI("customLobby:advancedOptions")
              }), (0, dI.jsxs)("div", {
                className: "SectionBody",
                children: [(0, dI.jsx)(bI.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(TI.d, {
                    onValueChange: (II, RI) => {
                      hI("worldGenSeed", II)
                    },
                    maxLength: HI.M
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(bI.c, {
                    checked: uI.worldOptions.disableProtectors,
                    setChecked: II => {
                      hI("disableProtectors", II)
                    }
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(bI.c, {
                    checked: uI.worldOptions.disableTribeCreation,
                    setChecked: II => {
                      hI("disableTribeCreation", II)
                    }
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)("input", {
                    type: "number",
                    max: SI.z,
                    value: null !== (eI = uI.worldOptions.voidDeathHeight) && void 0 !== eI ? eI : "",
                    onChange: II => {
                      const RI = parseInt(II.target.value);
                      hI("voidDeathHeight", isNaN(RI) ? null : RI)
                    }
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(bI.c, {
                    checked: uI.worldOptions.disableLobbySpawn,
                    setChecked: II => {
                      hI("disableLobbySpawn", II)
                    }
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)("input", {
                    type: "number",
                    min: SI.H,
                    max: SI.A,
                    value: null !== (jI = uI.worldOptions.worldBorder) && void 0 !== jI ? jI : "",
                    onChange: II => {
                      const RI = parseInt(II.target.value);
                      hI("worldBorder", isNaN(RI) ? null : RI)
                    }
                  })
                }), (0, dI.jsx)(bI.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== iI,
                  children: (0, dI.jsx)(bI.c, {
                    checked: uI.worldOptions.disableMobs,
                    setChecked: II => {
                      hI("disableMobs", II)
                    }
                  })
                })]
              })]
            }), tI && (0, dI.jsx)(pI.b, {
              callbacks: RR,
              disabled: "Enter" !== iI,
              advancedMode: YI
            })]
          })
        }), (0, dI.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, dI.jsx)(cI.s, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== iI,
            onClick: () => {
              !async function() {
                if ("Enter" === iI) {
                  mI("Loading"), DI("");
                  try {
                    await AI.c.createCustomLobby(uI), mI("Success")
                  } catch (II) {
                    DI(II.message), console.error(II.message), mI("Enter")
                  }
                }
              }()
            },
            children: CI("general:create")
          }), tI && (0, dI.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": sR || void 0,
            children: (0, dI.jsx)(bI.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: sR,
              onLabelClick: () => {
                UI(!YI)
              },
              children: (0, dI.jsx)(bI.c, {
                checked: YI,
                setChecked: UI
              })
            })
          }), VI && (0, dI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: VI
          })]
        })]
      })
    }
  },
  39335: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(73),
      eI = sI(6069),
      gI = sI(1575);

    function MI(II) {
      let {
        locked: RI,
        children: sI
      } = II;
      const WI = (0, TI.useRef)(null),
        MI = (0, eI.f)(WI, "y");
      return (0, gI.jsx)("div", {
        ref: WI,
        className: QI()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: MI.before,
          CreateCustomLobbyBodyMoreBelow: MI.after
        }),
        "data-pad-ignore": RI || void 0,
        children: sI
      })
    }
  },
  39320: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      g: () => cI
    });
    var WI = sI(73),
      QI = sI(1703),
      TI = sI(1468),
      eI = sI(1845),
      gI = sI(5459),
      MI = sI(6571),
      OI = sI(1575);

    function lI(II) {
      let {
        loading: RI,
        schematics: sI,
        onSchematicPicked: WI,
        selectedSchematicIdList: QI = [],
        disableAutoExport: MI
      } = II;
      const {
        t: lI
      } = (0, TI.H)();
      return (0, OI.jsxs)("div", {
        className: "SchematicList",
        children: [RI && (0, OI.jsx)(eI.b, {}), !RI && 0 === sI.length && (0, OI.jsx)("div", {
          className: "NoSchematicsText",
          children: lI("worldBuilder:noSavedSchematic")
        }), !RI && sI.map((II => (0, OI.jsx)(gI.i, {
          source: {
            type: "schematic",
            schematic: II
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            WI(II)
          },
          isSelected: QI.includes(II.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: II.isAutoExported && MI,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, II.schematicId)))]
      })
    }

    function AI(II) {
      let {
        ownedSchematics: RI,
        currentWorldSchematicId: sI,
        onClose: QI
      } = II;
      const {
        t: eI
      } = (0, TI.H)(), [gI, AI] = (0, WI.useState)(null);
      return (0, OI.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gI && (0, OI.jsxs)(OI.Fragment, {
          children: [(0, OI.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: eI("worldBuilder:schematicList")
          }), (0, OI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: eI("worldBuilder:clickSchematicForOptions")
          }), (0, OI.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, OI.jsx)(lI, {
              loading: !1,
              schematics: RI,
              onSchematicPicked: II => {
                AI(II)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== gI && (0, OI.jsx)(MI.j, {
          schematic: gI,
          inSourceWorld: gI.schematicId === sI,
          onSchematicUpdate: II => {
            AI(II)
          },
          onClose: () => {
            AI(null), QI()
          }
        })]
      })
    }

    function cI(II) {
      let {
        ownedSchematics: RI,
        currentWorldSchematicId: sI,
        onClose: WI
      } = II;
      QI.NotificationProvider.showCustomPopup({
        body: II => (0, OI.jsx)(AI, {
          ownedSchematics: RI,
          currentWorldSchematicId: sI,
          onClose: II
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: WI,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39328: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      f: () => lI
    });
    sI(73);
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(6128),
      eI = sI(406),
      gI = sI(1468),
      MI = sI(1575);

    function OI(II) {
      let {
        value: RI,
        onChange: sI,
        showAll: WI,
        disabled: OI = !1
      } = II;
      const {
        t: lI
      } = (0, gI.H)();
      return (0, MI.jsxs)("div", {
        className: QI()("BloxdForm GamemodeForm", {
          BasicOptions: !WI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: lI("classic:defaultGamemode")
        }), (0, MI.jsx)("div", {
          className: "SectionBody",
          children: TI.G.map((II => WI || (0, TI.z)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: QI()("WorldGamemode", {
              Selected: RI === II
            }),
            disabled: OI,
            onClick: () => {
              sI(II)
            },
            style: {
              "--background-image": `url(${eI.y[II]})`
            },
            children: eI.u[II]
          }, II) : null))
        })]
      })
    }

    function lI(II) {
      let {
        mapTypes: RI,
        value: sI,
        onChange: WI,
        showAll: OI,
        disabled: lI = !1,
        children: AI
      } = II;
      const {
        t: cI
      } = (0, gI.H)();
      return (0, MI.jsxs)("div", {
        className: QI()("BloxdForm MapTypeForm", {
          BasicOptions: !OI
        }),
        children: [(0, MI.jsx)("div", {
          className: "SectionTitle",
          children: cI("customLobby:mapType")
        }), (0, MI.jsx)("div", {
          className: "SectionBody",
          children: RI.map((II => OI || (0, TI.B)(II) ? (0, MI.jsx)("button", {
            type: "button",
            className: QI()("MapType", {
              Selected: sI === II
            }),
            disabled: lI,
            onClick: () => {
              WI(II)
            },
            style: {
              "--background-image": `url(${eI.m[II]})`
            },
            children: eI.j[II]
          }, II) : null))
        }), AI]
      })
    }
  },
  39318: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);