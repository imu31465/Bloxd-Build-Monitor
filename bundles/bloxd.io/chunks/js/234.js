export const id = 234;
export const ids = [234];
export const modules = {
  37128: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CreateCustomLobby: () => cN
    });
    eN(37132);
    var tN = eN(6586),
      ON = eN(77),
      VN = eN(2092),
      uN = eN(1354),
      KN = eN.n(uN),
      HN = eN(5573),
      FN = eN(1375),
      fN = eN(1448),
      rN = eN(2840),
      dN = eN(1797),
      LN = eN(37138),
      BN = eN(1441),
      jN = eN(138),
      TN = eN(1875),
      hN = eN(21),
      RN = eN(1803),
      XN = eN(742),
      YN = eN(7348),
      gN = eN(143),
      JN = eN(772),
      iN = eN(423),
      wN = eN(7362),
      ZN = eN(1709),
      bN = eN(37144),
      GN = eN(37147),
      sN = eN(1521);

    function cN(NN) {
      var nN, eN, uN, cN;
      let {
        gameNameWithVariation: oN,
        close: yN,
        initialDefaultGamemode: CN
      } = NN;
      const {
        t: MN
      } = (0, BN.D)(), DN = (0, TN.useNavigatePreserveSearch)(), [pN, vN] = (0, ON.useState)("Enter"), [IN, SN] = (0, ON.useState)(""), kN = ON.useRef(null), UN = null === (nN = gN.b[oN]) || void 0 === nN ? void 0 : nN.showWorldsInsteadOfCustomLobbies, QN = UN ? 1 : null === (eN = gN.b[oN]) || void 0 === eN ? void 0 : eN.customLobbyCustomSchematicLimit, [lN, xN] = (0, ON.useState)(!UN);
      CN || (CN = "classic_creative" === oN || "classic_creativeFlat" === oN ? "creative" : "classic" === oN ? "peaceful" : "survival");
      const aN = {
        baseOptions: {
          gameNameWithVariation: UN ? "classic" : oN,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === oN ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      UN && (aN.worldOptions = {
        defaultGamemode: CN,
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
      const [PN, EN] = (0, ON.useState)(aN), [mN, WN] = (0, ON.useState)(null);

      function zN(NN, nN) {
        EN({
          ...PN,
          baseOptions: {
            ...PN.baseOptions,
            [NN]: nN
          }
        })
      }

      function qN(NN, nN) {
        EN({
          ...PN,
          listedOptions: {
            ...PN.listedOptions,
            [NN]: nN
          }
        })
      }

      function AN(NN, nN) {
        EN({
          ...PN,
          worldOptions: {
            ...PN.worldOptions,
            [NN]: nN
          }
        })
      }

      function Nn(NN) {
        EN({
          ...PN,
          mapOptions: {
            ...PN.mapOptions,
            ...NN
          }
        })
      }(0, ON.useEffect)((() => {
        rN.d.getNewStarterName().then((NN => {
          EN((nN => "" !== nN.baseOptions.name ? nN : {
            ...nN,
            baseOptions: {
              ...nN.baseOptions,
              name: NN
            }
          }))
        })).catch((NN => {
          console.error("Error getting new starter name:", NN)
        }))
      }), []), (0, ON.useEffect)((() => {
        "customSchematic" === PN.mapOptions.mapType && null === mN && (0, FN.postJsonWithMetricsCookiesAndJsonResponse)(`${fN.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((NN => {
          WN(NN)
        }))
      }), [PN.mapOptions.mapType, mN]);
      const nn = {
          tpRequests: {
            isEnabled: () => !PN.worldOptions.disableTpRequests,
            bJ: NN => {
              AN("disableTpRequests", !NN)
            }
          },
          spawnProtection: {
            isEnabled: () => PN.worldOptions.spawnProtection,
            bJ: NN => {
              AN("spawnProtection", NN)
            }
          },
          spawnReset: {
            isEnabled: () => PN.worldOptions.enableSpawnReset,
            bJ: NN => {
              AN("enableSpawnReset", NN)
            }
          },
          smpMarketplace: {
            isEnabled: () => PN.worldOptions.enableSmpMarketplace,
            bJ: NN => {
              AN("enableSmpMarketplace", NN)
            }
          },
          survivalGuns: {
            isEnabled: () => PN.worldOptions.enableSurvivalGuns,
            bJ: NN => {
              AN("enableSurvivalGuns", NN)
            }
          },
          fallDamage: {
            isEnabled: () => !PN.worldOptions.disableFallDamage,
            bJ: NN => {
              AN("disableFallDamage", !NN)
            }
          },
          dayNight: {
            isEnabled: () => PN.worldOptions.enableDayNight,
            bJ: NN => {
              AN("enableDayNight", NN)
            }
          }
        },
        en = "Enter" !== pN,
        tn = (0, sN.jsx)(YN.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== pN,
          children: (0, sN.jsx)(VN.d, {
            domRef: kN,
            onValueChange: (NN, nN) => {
              const eN = (0, iN.gb)(NN);
              zN("name", eN), kN.current.value = eN
            },
            maxLength: iN.G,
            defaultValue: PN.baseOptions.name
          })
        });
      return (0, sN.jsxs)("div", {
        className: KN()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === pN,
          AdvancedMode: lN
        }),
        children: ["Success" === pN && (0, sN.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, sN.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, sN.jsx)(ZN.d, {
              name: "check"
            }), (0, sN.jsx)(RN.c, {})]
          }), (0, sN.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, sN.jsx)(dN.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, hN.o)("worldCreation"), DN((0, jN.d)(oN, PN.baseOptions.name))
              },
              children: MN("homePage:joinLobbyName", {
                lobbyName: PN.baseOptions.name
              })
            })
          })]
        }), (0, sN.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, sN.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: MN(UN ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, sN.jsx)(GN.d, {
          locked: en,
          children: (0, sN.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!lN && tn, lN && (0, sN.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sN.jsx)("div", {
                className: "SectionTitle",
                children: MN("customLobby:generalOptions")
              }), (0, sN.jsxs)("div", {
                className: "SectionBody",
                children: [tn, (0, sN.jsx)(YN.g, {
                  label: "customLobby:visibility",
                  circleInfoText: MN("customLobby:visibilityDescription"),
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(HN.c, {
                    options: tN.k.map((NN => ({
                      value: NN,
                      label: tN.d[NN]
                    }))),
                    value: PN.baseOptions.visibility,
                    onChange: NN => {
                      zN("visibility", NN.value)
                    }
                  })
                })]
              })]
            }), UN && (0, sN.jsx)(bN.e, {
              value: PN.worldOptions.defaultGamemode,
              onChange: NN => {
                AN("defaultGamemode", NN)
              },
              showAll: lN,
              disabled: en
            }), (UN || !(0, XN.G)(QN) && QN > 0) && (0, sN.jsx)(bN.i, {
              mapTypes: UN ? tN.z : tN.j,
              value: PN.mapOptions.mapType,
              onChange: NN => {
                const nN = {
                  mapType: NN
                };
                "customSchematic" !== NN && (nN.schematicIdList = []), Nn(nN)
              },
              showAll: lN,
              disabled: en,
              children: "customSchematic" === PN.mapOptions.mapType && (0, sN.jsxs)(sN.Fragment, {
                children: [(0, sN.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [UN && MN("customLobby:selectWorldSchematic"), !UN && MN("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: QN
                  })]
                }), (0, sN.jsx)("div", {
                  className: KN()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== pN
                  }),
                  children: (0, sN.jsx)(LN.d, {
                    loading: null === mN,
                    schematics: null !== mN && void 0 !== mN ? mN : [],
                    onSchematicPicked: function(NN) {
                      const nN = PN.mapOptions.schematicIdList;
                      if (nN.includes(NN.schematicId)) Nn({
                        schematicIdList: nN.filter((nN => nN !== NN.schematicId))
                      });
                      else {
                        if (QN && PN.mapOptions.schematicIdList.length >= QN) return;
                        Nn({
                          schematicIdList: [...PN.mapOptions.schematicIdList, NN.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: PN.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), lN && (0, sN.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sN.jsx)("div", {
                className: "SectionTitle",
                children: MN("customLobby:listedOptions")
              }), (0, sN.jsxs)("div", {
                className: "SectionBody",
                children: [(0, sN.jsx)(YN.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(VN.d, {
                    onValueChange: (NN, nN) => {
                      qN("description", NN)
                    },
                    maxLength: 100,
                    defaultValue: PN.listedOptions.description
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)("div", {
                    className: "OtherInput",
                    children: (0, sN.jsx)("input", {
                      type: "color",
                      value: PN.listedOptions.color,
                      onChange: NN => {
                        qN("color", NN.target.value)
                      }
                    })
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(VN.d, {
                    onValueChange: (NN, nN) => {
                      qN("emojis", NN)
                    },
                    maxLength: 6,
                    defaultValue: PN.listedOptions.emojis
                  })
                })]
              })]
            }), lN && UN && (0, sN.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sN.jsx)("div", {
                className: "SectionTitle",
                children: MN("customLobby:advancedOptions")
              }), (0, sN.jsxs)("div", {
                className: "SectionBody",
                children: [(0, sN.jsx)(YN.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(VN.d, {
                    onValueChange: (NN, nN) => {
                      AN("worldGenSeed", NN)
                    },
                    maxLength: iN.G
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(YN.e, {
                    checked: PN.worldOptions.disableProtectors,
                    setChecked: NN => {
                      AN("disableProtectors", NN)
                    }
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(YN.e, {
                    checked: PN.worldOptions.disableTribeCreation,
                    setChecked: NN => {
                      AN("disableTribeCreation", NN)
                    }
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)("input", {
                    type: "number",
                    max: JN.D,
                    value: null !== (uN = PN.worldOptions.voidDeathHeight) && void 0 !== uN ? uN : "",
                    onChange: NN => {
                      const nN = parseInt(NN.target.value);
                      AN("voidDeathHeight", isNaN(nN) ? null : nN)
                    }
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(YN.e, {
                    checked: PN.worldOptions.disableLobbySpawn,
                    setChecked: NN => {
                      AN("disableLobbySpawn", NN)
                    }
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)("input", {
                    type: "number",
                    min: JN.H,
                    max: JN.E,
                    value: null !== (cN = PN.worldOptions.worldBorder) && void 0 !== cN ? cN : "",
                    onChange: NN => {
                      const nN = parseInt(NN.target.value);
                      AN("worldBorder", isNaN(nN) ? null : nN)
                    }
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(YN.e, {
                    checked: PN.worldOptions.disableMobs,
                    setChecked: NN => {
                      AN("disableMobs", NN)
                    }
                  })
                }), (0, sN.jsx)(YN.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== pN,
                  children: (0, sN.jsx)(YN.e, {
                    checked: !0 === PN.worldOptions.disableReplays,
                    setChecked: NN => {
                      AN("disableReplays", NN)
                    }
                  })
                })]
              })]
            }), UN && (0, sN.jsx)(wN.e, {
              callbacks: nn,
              disabled: "Enter" !== pN,
              advancedMode: lN
            })]
          })
        }), (0, sN.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, sN.jsx)(dN.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== pN,
            onClick: () => {
              !async function() {
                if ("Enter" === pN) {
                  vN("Loading"), SN("");
                  try {
                    await rN.d.createCustomLobby(PN), vN("Success")
                  } catch (NN) {
                    SN(NN.message), console.error(NN.message), vN("Enter")
                  }
                }
              }()
            },
            children: MN("general:create")
          }), UN && (0, sN.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": en || void 0,
            children: (0, sN.jsx)(YN.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: en,
              onLabelClick: () => {
                xN(!lN)
              },
              children: (0, sN.jsx)(YN.e, {
                checked: lN,
                setChecked: xN
              })
            })
          }), IN && (0, sN.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: IN
          })]
        })]
      })
    }
  },
  37147: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(77),
      uN = eN(6550),
      KN = eN(1521);

    function HN(NN) {
      let {
        locked: nN,
        children: eN
      } = NN;
      const tN = (0, VN.useRef)(null),
        HN = (0, uN.g)(tN, "y");
      return (0, KN.jsx)("div", {
        ref: tN,
        className: ON()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: HN.before,
          CreateCustomLobbyBodyMoreBelow: HN.after
        }),
        "data-pad-ignore": nN || void 0,
        children: eN
      })
    }
  },
  37138: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      e: () => dN
    });
    var tN = eN(77),
      ON = eN(1666),
      VN = eN(1441),
      uN = eN(1811),
      KN = eN(6017),
      HN = eN(7339),
      FN = eN(1521);

    function fN(NN) {
      let {
        loading: nN,
        schematics: eN,
        onSchematicPicked: tN,
        selectedSchematicIdList: ON = [],
        disableAutoExport: HN
      } = NN;
      const {
        t: fN
      } = (0, VN.D)();
      return (0, FN.jsxs)("div", {
        className: "SchematicList",
        children: [nN && (0, FN.jsx)(uN.c, {}), !nN && 0 === eN.length && (0, FN.jsx)("div", {
          className: "NoSchematicsText",
          children: fN("worldBuilder:noSavedSchematic")
        }), !nN && eN.map((NN => (0, FN.jsx)(KN.f, {
          source: {
            type: "schematic",
            schematic: NN
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            tN(NN)
          },
          isSelected: ON.includes(NN.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: NN.isAutoExported && HN,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, NN.schematicId)))]
      })
    }

    function rN(NN) {
      let {
        ownedSchematics: nN,
        currentWorldSchematicId: eN,
        onClose: ON
      } = NN;
      const {
        t: uN
      } = (0, VN.D)(), [KN, rN] = (0, tN.useState)(null);
      return (0, FN.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KN && (0, FN.jsxs)(FN.Fragment, {
          children: [(0, FN.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: uN("worldBuilder:schematicList")
          }), (0, FN.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: uN("worldBuilder:clickSchematicForOptions")
          }), (0, FN.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, FN.jsx)(fN, {
              loading: !1,
              schematics: nN,
              onSchematicPicked: NN => {
                rN(NN)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== KN && (0, FN.jsx)(HN.f, {
          schematic: KN,
          inSourceWorld: KN.schematicId === eN,
          onSchematicUpdate: NN => {
            rN(NN)
          },
          onClose: () => {
            rN(null), ON()
          }
        })]
      })
    }

    function dN(NN) {
      let {
        ownedSchematics: nN,
        currentWorldSchematicId: eN,
        onClose: tN
      } = NN;
      ON.NotificationProvider.showCustomPopup({
        body: NN => (0, FN.jsx)(rN, {
          ownedSchematics: nN,
          currentWorldSchematicId: eN,
          onClose: NN
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tN,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37144: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      i: () => fN
    });
    eN(77);
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(6586),
      uN = eN(435),
      KN = eN(1441),
      HN = eN(1521);

    function FN(NN) {
      let {
        value: nN,
        onChange: eN,
        showAll: tN,
        disabled: FN = !1
      } = NN;
      const {
        t: fN
      } = (0, KN.D)();
      return (0, HN.jsxs)("div", {
        className: ON()("BloxdForm GamemodeForm", {
          BasicOptions: !tN
        }),
        children: [(0, HN.jsx)("div", {
          className: "SectionTitle",
          children: fN("classic:defaultGamemode")
        }), (0, HN.jsx)("div", {
          className: "SectionBody",
          children: VN.w.map((NN => tN || (0, VN.q)(NN) ? (0, HN.jsx)("button", {
            type: "button",
            className: ON()("WorldGamemode", {
              Selected: nN === NN
            }),
            disabled: FN,
            onClick: () => {
              eN(NN)
            },
            style: {
              "--background-image": `url(${uN.t[NN]})`
            },
            children: uN.s[NN]
          }, NN) : null))
        })]
      })
    }

    function fN(NN) {
      let {
        mapTypes: nN,
        value: eN,
        onChange: tN,
        showAll: FN,
        disabled: fN = !1,
        children: rN
      } = NN;
      const {
        t: dN
      } = (0, KN.D)();
      return (0, HN.jsxs)("div", {
        className: ON()("BloxdForm MapTypeForm", {
          BasicOptions: !FN
        }),
        children: [(0, HN.jsx)("div", {
          className: "SectionTitle",
          children: dN("customLobby:mapType")
        }), (0, HN.jsx)("div", {
          className: "SectionBody",
          children: nN.map((NN => FN || (0, VN.r)(NN) ? (0, HN.jsx)("button", {
            type: "button",
            className: ON()("MapType", {
              Selected: eN === NN
            }),
            disabled: fN,
            onClick: () => {
              tN(NN)
            },
            style: {
              "--background-image": `url(${uN.l[NN]})`
            },
            children: uN.k[NN]
          }, NN) : null))
        }), rN]
      })
    }
  },
  37132: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);