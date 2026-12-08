export const id = 279;
export const ids = [279];
export const modules = {
  39870: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CreateCustomLobby: () => mP
    });
    RP(39876);
    var AP = RP(6269),
      fP = RP(71),
      sP = RP(2078),
      SP = RP(1337),
      GP = RP.n(SP),
      lP = RP(5275),
      wP = RP(1364),
      IP = RP(1453),
      gP = RP(6233),
      jP = RP(1784),
      vP = RP(39881),
      yP = RP(1442),
      zP = RP(134),
      pP = RP(1857),
      xP = RP(16),
      LP = RP(1792),
      HP = RP(766),
      ZP = RP(6990),
      nP = RP(143),
      DP = RP(795),
      TP = RP(433),
      hP = RP(7003),
      aP = RP(1706),
      YP = RP(39885),
      iP = RP(39887),
      WP = RP(1536);

    function mP(PP) {
      var JP, RP, SP, mP;
      let {
        gameNameWithVariation: OP,
        close: rP,
        initialDefaultGamemode: XP
      } = PP;
      const {
        t: oP
      } = (0, yP.A)(), NP = (0, pP.useNavigatePreserveSearch)(), [cP, FP] = (0, fP.useState)("Enter"), [kP, qP] = (0, fP.useState)(""), eP = fP.useRef(null), dP = null === (JP = nP.e[OP]) || void 0 === JP ? void 0 : JP.showWorldsInsteadOfCustomLobbies, KP = dP ? 1 : null === (RP = nP.e[OP]) || void 0 === RP ? void 0 : RP.customLobbyCustomSchematicLimit, [BP, QP] = (0, fP.useState)(!dP);
      XP || (XP = "classic_creative" === OP || "classic_creativeFlat" === OP ? "creative" : "classic" === OP ? "peaceful" : "survival");
      const CP = {
        baseOptions: {
          gameNameWithVariation: dP ? "classic" : OP,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === OP ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      dP && (CP.worldOptions = {
        defaultGamemode: XP,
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
      const [MP, UP] = (0, fP.useState)(CP), [tP, bP] = (0, fP.useState)(null);

      function VP(PP, JP) {
        UP({
          ...MP,
          baseOptions: {
            ...MP.baseOptions,
            [PP]: JP
          }
        })
      }

      function EP(PP, JP) {
        UP({
          ...MP,
          listedOptions: {
            ...MP.listedOptions,
            [PP]: JP
          }
        })
      }

      function uP(PP, JP) {
        UP({
          ...MP,
          worldOptions: {
            ...MP.worldOptions,
            [PP]: JP
          }
        })
      }

      function PJ(PP) {
        UP({
          ...MP,
          mapOptions: {
            ...MP.mapOptions,
            ...PP
          }
        })
      }(0, fP.useEffect)((() => {
        gP.e.getNewStarterName().then((PP => {
          UP((JP => "" !== JP.baseOptions.name ? JP : {
            ...JP,
            baseOptions: {
              ...JP.baseOptions,
              name: PP
            }
          }))
        })).catch((PP => {
          console.error("Error getting new starter name:", PP)
        }))
      }), []), (0, fP.useEffect)((() => {
        "customSchematic" === MP.mapOptions.mapType && null === tP && (0, wP.postJsonWithMetricsCookiesAndJsonResponse)(`${IP.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((PP => {
          bP(PP)
        }))
      }), [MP.mapOptions.mapType, tP]);
      const JJ = {
          tpRequests: {
            isEnabled: () => !MP.worldOptions.disableTpRequests,
            lD: PP => {
              uP("disableTpRequests", !PP)
            }
          },
          spawnProtection: {
            isEnabled: () => MP.worldOptions.spawnProtection,
            lD: PP => {
              uP("spawnProtection", PP)
            }
          },
          spawnReset: {
            isEnabled: () => MP.worldOptions.enableSpawnReset,
            lD: PP => {
              uP("enableSpawnReset", PP)
            }
          },
          smpMarketplace: {
            isEnabled: () => MP.worldOptions.enableSmpMarketplace,
            lD: PP => {
              uP("enableSmpMarketplace", PP)
            }
          },
          survivalGuns: {
            isEnabled: () => MP.worldOptions.enableSurvivalGuns,
            lD: PP => {
              uP("enableSurvivalGuns", PP)
            }
          },
          fallDamage: {
            isEnabled: () => !MP.worldOptions.disableFallDamage,
            lD: PP => {
              uP("disableFallDamage", !PP)
            }
          },
          dayNight: {
            isEnabled: () => MP.worldOptions.enableDayNight,
            lD: PP => {
              uP("enableDayNight", PP)
            }
          }
        },
        RJ = "Enter" !== cP,
        AJ = (0, WP.jsx)(ZP.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== cP,
          children: (0, WP.jsx)(sP.b, {
            domRef: eP,
            onValueChange: (PP, JP) => {
              const RP = (0, TP.Ab)(PP);
              VP("name", RP), eP.current.value = RP
            },
            maxLength: TP.V,
            defaultValue: MP.baseOptions.name
          })
        });
      return (0, WP.jsxs)("div", {
        className: GP()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === cP,
          AdvancedMode: BP
        }),
        children: ["Success" === cP && (0, WP.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, WP.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, WP.jsx)(aP.b, {
              name: "check"
            }), (0, WP.jsx)(LP.d, {})]
          }), (0, WP.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, WP.jsx)(jP.j, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, xP.m)("worldCreation"), NP((0, zP.d)(OP, MP.baseOptions.name))
              },
              children: oP("homePage:joinLobbyName", {
                lobbyName: MP.baseOptions.name
              })
            })
          })]
        }), (0, WP.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, WP.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: oP(dP ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, WP.jsx)(iP.c, {
          locked: RJ,
          children: (0, WP.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!BP && AJ, BP && (0, WP.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WP.jsx)("div", {
                className: "SectionTitle",
                children: oP("customLobby:generalOptions")
              }), (0, WP.jsxs)("div", {
                className: "SectionBody",
                children: [AJ, (0, WP.jsx)(ZP.f, {
                  label: "customLobby:visibility",
                  circleInfoText: oP("customLobby:visibilityDescription"),
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(lP.c, {
                    options: AP.s.map((PP => ({
                      value: PP,
                      label: AP.h[PP]
                    }))),
                    value: MP.baseOptions.visibility,
                    onChange: PP => {
                      VP("visibility", PP.value)
                    }
                  })
                })]
              })]
            }), dP && (0, WP.jsx)(YP.d, {
              value: MP.worldOptions.defaultGamemode,
              onChange: PP => {
                uP("defaultGamemode", PP)
              },
              showAll: BP,
              disabled: RJ
            }), (dP || !(0, HP.J)(KP) && KP > 0) && (0, WP.jsx)(YP.e, {
              mapTypes: dP ? AP.F : AP.r,
              value: MP.mapOptions.mapType,
              onChange: PP => {
                const JP = {
                  mapType: PP
                };
                "customSchematic" !== PP && (JP.schematicIdList = []), PJ(JP)
              },
              showAll: BP,
              disabled: RJ,
              children: "customSchematic" === MP.mapOptions.mapType && (0, WP.jsxs)(WP.Fragment, {
                children: [(0, WP.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [dP && oP("customLobby:selectWorldSchematic"), !dP && oP("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: KP
                  })]
                }), (0, WP.jsx)("div", {
                  className: GP()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== cP
                  }),
                  children: (0, WP.jsx)(vP.c, {
                    loading: null === tP,
                    schematics: null !== tP && void 0 !== tP ? tP : [],
                    onSchematicPicked: function(PP) {
                      const JP = MP.mapOptions.schematicIdList;
                      if (JP.includes(PP.schematicId)) PJ({
                        schematicIdList: JP.filter((JP => JP !== PP.schematicId))
                      });
                      else {
                        if (KP && MP.mapOptions.schematicIdList.length >= KP) return;
                        PJ({
                          schematicIdList: [...MP.mapOptions.schematicIdList, PP.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: MP.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), BP && (0, WP.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WP.jsx)("div", {
                className: "SectionTitle",
                children: oP("customLobby:listedOptions")
              }), (0, WP.jsxs)("div", {
                className: "SectionBody",
                children: [(0, WP.jsx)(ZP.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(sP.b, {
                    onValueChange: (PP, JP) => {
                      EP("description", PP)
                    },
                    maxLength: 100,
                    defaultValue: MP.listedOptions.description
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)("div", {
                    className: "OtherInput",
                    children: (0, WP.jsx)("input", {
                      type: "color",
                      value: MP.listedOptions.color,
                      onChange: PP => {
                        EP("color", PP.target.value)
                      }
                    })
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(sP.b, {
                    onValueChange: (PP, JP) => {
                      EP("emojis", PP)
                    },
                    maxLength: 6,
                    defaultValue: MP.listedOptions.emojis
                  })
                })]
              })]
            }), BP && dP && (0, WP.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WP.jsx)("div", {
                className: "SectionTitle",
                children: oP("customLobby:advancedOptions")
              }), (0, WP.jsxs)("div", {
                className: "SectionBody",
                children: [(0, WP.jsx)(ZP.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(sP.b, {
                    onValueChange: (PP, JP) => {
                      uP("worldGenSeed", PP)
                    },
                    maxLength: TP.V
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(ZP.d, {
                    checked: MP.worldOptions.disableProtectors,
                    setChecked: PP => {
                      uP("disableProtectors", PP)
                    }
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(ZP.d, {
                    checked: MP.worldOptions.disableTribeCreation,
                    setChecked: PP => {
                      uP("disableTribeCreation", PP)
                    }
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)("input", {
                    type: "number",
                    max: DP.D,
                    value: null !== (SP = MP.worldOptions.voidDeathHeight) && void 0 !== SP ? SP : "",
                    onChange: PP => {
                      const JP = parseInt(PP.target.value);
                      uP("voidDeathHeight", isNaN(JP) ? null : JP)
                    }
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(ZP.d, {
                    checked: MP.worldOptions.disableLobbySpawn,
                    setChecked: PP => {
                      uP("disableLobbySpawn", PP)
                    }
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)("input", {
                    type: "number",
                    min: DP.L,
                    max: DP.H,
                    value: null !== (mP = MP.worldOptions.worldBorder) && void 0 !== mP ? mP : "",
                    onChange: PP => {
                      const JP = parseInt(PP.target.value);
                      uP("worldBorder", isNaN(JP) ? null : JP)
                    }
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(ZP.d, {
                    checked: MP.worldOptions.disableMobs,
                    setChecked: PP => {
                      uP("disableMobs", PP)
                    }
                  })
                }), (0, WP.jsx)(ZP.f, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== cP,
                  children: (0, WP.jsx)(ZP.d, {
                    checked: !0 === MP.worldOptions.disableReplays,
                    setChecked: PP => {
                      uP("disableReplays", PP)
                    }
                  })
                })]
              })]
            }), dP && (0, WP.jsx)(hP.d, {
              callbacks: JJ,
              disabled: "Enter" !== cP,
              advancedMode: BP
            })]
          })
        }), (0, WP.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, WP.jsx)(jP.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== cP,
            onClick: () => {
              !async function() {
                if ("Enter" === cP) {
                  FP("Loading"), qP("");
                  try {
                    await gP.e.createCustomLobby(MP), FP("Success")
                  } catch (PP) {
                    qP(PP.message), console.error(PP.message), FP("Enter")
                  }
                }
              }()
            },
            children: oP("general:create")
          }), dP && (0, WP.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": RJ || void 0,
            children: (0, WP.jsx)(ZP.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: RJ,
              onLabelClick: () => {
                QP(!BP)
              },
              children: (0, WP.jsx)(ZP.d, {
                checked: BP,
                setChecked: QP
              })
            })
          }), kP && (0, WP.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: kP
          })]
        })]
      })
    }
  },
  39887: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(6228),
      GP = RP(1536);

    function lP(PP) {
      let {
        locked: JP,
        children: RP
      } = PP;
      const AP = (0, sP.useRef)(null),
        lP = (0, SP.g)(AP, "y");
      return (0, GP.jsx)("div", {
        ref: AP,
        className: fP()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: lP.before,
          CreateCustomLobbyBodyMoreBelow: lP.after
        }),
        "data-pad-ignore": JP || void 0,
        children: RP
      })
    }
  },
  39881: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => jP
    });
    var AP = RP(71),
      fP = RP(1658),
      sP = RP(1442),
      SP = RP(1797),
      GP = RP(5686),
      lP = RP(6981),
      wP = RP(1536);

    function IP(PP) {
      let {
        loading: JP,
        schematics: RP,
        onSchematicPicked: AP,
        selectedSchematicIdList: fP = [],
        disableAutoExport: lP
      } = PP;
      const {
        t: IP
      } = (0, sP.A)();
      return (0, wP.jsxs)("div", {
        className: "SchematicList",
        children: [JP && (0, wP.jsx)(SP.b, {}), !JP && 0 === RP.length && (0, wP.jsx)("div", {
          className: "NoSchematicsText",
          children: IP("worldBuilder:noSavedSchematic")
        }), !JP && RP.map((PP => (0, wP.jsx)(GP.e, {
          source: {
            type: "schematic",
            schematic: PP
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            AP(PP)
          },
          isSelected: fP.includes(PP.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: PP.isAutoExported && lP,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, PP.schematicId)))]
      })
    }

    function gP(PP) {
      let {
        ownedSchematics: JP,
        currentWorldSchematicId: RP,
        onClose: fP
      } = PP;
      const {
        t: SP
      } = (0, sP.A)(), [GP, gP] = (0, AP.useState)(null);
      return (0, wP.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === GP && (0, wP.jsxs)(wP.Fragment, {
          children: [(0, wP.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: SP("worldBuilder:schematicList")
          }), (0, wP.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: SP("worldBuilder:clickSchematicForOptions")
          }), (0, wP.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, wP.jsx)(IP, {
              loading: !1,
              schematics: JP,
              onSchematicPicked: PP => {
                gP(PP)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== GP && (0, wP.jsx)(lP.h, {
          schematic: GP,
          inSourceWorld: GP.schematicId === RP,
          onSchematicUpdate: PP => {
            gP(PP)
          },
          onClose: () => {
            gP(null), fP()
          }
        })]
      })
    }

    function jP(PP) {
      let {
        ownedSchematics: JP,
        currentWorldSchematicId: RP,
        onClose: AP
      } = PP;
      fP.NotificationProvider.showCustomPopup({
        body: PP => (0, wP.jsx)(gP, {
          ownedSchematics: JP,
          currentWorldSchematicId: RP,
          onClose: PP
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: AP,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39885: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      e: () => IP
    });
    RP(71);
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(6269),
      SP = RP(445),
      GP = RP(1442),
      lP = RP(1536);

    function wP(PP) {
      let {
        value: JP,
        onChange: RP,
        showAll: AP,
        disabled: wP = !1
      } = PP;
      const {
        t: IP
      } = (0, GP.A)();
      return (0, lP.jsxs)("div", {
        className: fP()("BloxdForm GamemodeForm", {
          BasicOptions: !AP
        }),
        children: [(0, lP.jsx)("div", {
          className: "SectionTitle",
          children: IP("classic:defaultGamemode")
        }), (0, lP.jsx)("div", {
          className: "SectionBody",
          children: sP.E.map((PP => AP || (0, sP.w)(PP) ? (0, lP.jsx)("button", {
            type: "button",
            className: fP()("WorldGamemode", {
              Selected: JP === PP
            }),
            disabled: wP,
            onClick: () => {
              RP(PP)
            },
            style: {
              "--background-image": `url(${SP.z[PP]})`
            },
            children: SP.w[PP]
          }, PP) : null))
        })]
      })
    }

    function IP(PP) {
      let {
        mapTypes: JP,
        value: RP,
        onChange: AP,
        showAll: wP,
        disabled: IP = !1,
        children: gP
      } = PP;
      const {
        t: jP
      } = (0, GP.A)();
      return (0, lP.jsxs)("div", {
        className: fP()("BloxdForm MapTypeForm", {
          BasicOptions: !wP
        }),
        children: [(0, lP.jsx)("div", {
          className: "SectionTitle",
          children: jP("customLobby:mapType")
        }), (0, lP.jsx)("div", {
          className: "SectionBody",
          children: JP.map((PP => wP || (0, sP.z)(PP) ? (0, lP.jsx)("button", {
            type: "button",
            className: fP()("MapType", {
              Selected: RP === PP
            }),
            disabled: IP,
            onClick: () => {
              AP(PP)
            },
            style: {
              "--background-image": `url(${SP.p[PP]})`
            },
            children: SP.l[PP]
          }, PP) : null))
        }), gP]
      })
    }
  },
  39876: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);