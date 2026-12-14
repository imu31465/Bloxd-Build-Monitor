export const id = 147;
export const ids = [147];
export const modules = {
  7431: (TT, wT, NT) => {
    var dT = NT(7440);

    function yT() {}

    function rT() {}
    rT.resetWarningCache = yT, TT.exports = function() {
      function TT(TT, wT, NT, yT, rT, xT) {
        if (xT !== dT) {
          var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw YT.name = "Invariant Violation", YT
        }
      }

      function wT() {
        return TT
      }
      TT.isRequired = TT;
      var NT = {
        array: TT,
        bigint: TT,
        bool: TT,
        func: TT,
        number: TT,
        object: TT,
        string: TT,
        symbol: TT,
        any: TT,
        arrayOf: wT,
        element: TT,
        elementType: TT,
        instanceOf: wT,
        node: TT,
        objectOf: wT,
        oneOf: wT,
        oneOfType: wT,
        shape: wT,
        exact: wT,
        checkPropTypes: rT,
        resetWarningCache: yT
      };
      return NT.PropTypes = NT, NT
    }
  },
  7422: (TT, wT, NT) => {
    TT.exports = NT(7431)()
  },
  7440: TT => {
    TT.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  36980: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      CreateCustomLobby: () => ET
    });
    var dT = NT(1501),
      yT = (NT(36984), NT(6587)),
      rT = NT(78),
      xT = NT(2139),
      YT = NT(1318),
      GT = NT.n(YT),
      oT = NT(5122),
      VT = NT(1345),
      hT = NT(1424),
      mT = NT(2918),
      WT = NT(1828),
      BT = NT(36992),
      FT = NT(1414),
      RT = NT(136),
      ST = NT(1891),
      AT = NT(26),
      DT = NT(1834),
      MT = NT(727),
      uT = NT(7374),
      fT = NT(143),
      kT = NT(757),
      XT = NT(414),
      UT = NT(7387),
      lT = NT(1763),
      bT = NT(37001),
      gT = NT(37007),
      eT = NT(1535),
      LT = NT(1513);

    function ET(TT) {
      var wT, NT, YT, ET;
      let {
        gameNameWithVariation: iT,
        close: cT,
        initialDefaultGamemode: KT
      } = TT;
      const {
        t: jT
      } = (0, FT.G)(), PT = (0, ST.useNavigatePreserveSearch)(), [qT, zT] = (0, rT.useState)("Enter"), [sT, aT] = (0, rT.useState)(""), pT = rT.useRef(null), nT = null === (wT = fT.c[iT]) || void 0 === wT ? void 0 : wT.showWorldsInsteadOfCustomLobbies, vT = nT ? 1 : null === (NT = fT.c[iT]) || void 0 === NT ? void 0 : NT.customLobbyCustomSchematicLimit, [JT, OT] = (0, rT.useState)(!nT);
      KT || (KT = "classic_creative" === iT || "classic_creativeFlat" === iT ? "creative" : "classic" === iT ? "peaceful" : "survival");
      const CT = {
        baseOptions: {
          gameNameWithVariation: nT ? "classic" : iT,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === iT ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      nT && (CT.worldOptions = {
        defaultGamemode: KT,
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
      const [ZT, IT] = (0, rT.useState)(CT), [tT, QT] = (0, rT.useState)(null);

      function HT(TT, wT) {
        IT({
          ...ZT,
          baseOptions: {
            ...ZT.baseOptions,
            [TT]: wT
          }
        })
      }

      function Tw(TT, wT) {
        IT({
          ...ZT,
          listedOptions: {
            ...ZT.listedOptions,
            [TT]: wT
          }
        })
      }

      function ww(TT, wT) {
        IT({
          ...ZT,
          worldOptions: {
            ...ZT.worldOptions,
            [TT]: wT
          }
        })
      }

      function Nw(TT) {
        IT({
          ...ZT,
          mapOptions: {
            ...ZT.mapOptions,
            ...TT
          }
        })
      }(0, rT.useEffect)((() => {
        mT.d.getNewStarterName().then((TT => {
          IT((wT => "" !== wT.baseOptions.name ? wT : {
            ...wT,
            baseOptions: {
              ...wT.baseOptions,
              name: TT
            }
          }))
        })).catch((TT => {
          console.error("Error getting new starter name:", TT)
        }))
      }), []), (0, rT.useEffect)((() => {
        "customSchematic" === ZT.mapOptions.mapType && null === tT && (0, VT.postJsonWithMetricsCookiesAndJsonResponse)(`${hT.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((TT => {
          QT(TT)
        }))
      }), [ZT.mapOptions.mapType, tT]);
      const dw = {
          tpRequests: {
            isEnabled: () => !ZT.worldOptions.disableTpRequests,
            PU: TT => {
              ww("disableTpRequests", !TT)
            }
          },
          spawnProtection: {
            isEnabled: () => ZT.worldOptions.spawnProtection,
            PU: TT => {
              ww("spawnProtection", TT)
            }
          },
          spawnReset: {
            isEnabled: () => ZT.worldOptions.enableSpawnReset,
            PU: TT => {
              ww("enableSpawnReset", TT)
            }
          },
          smpMarketplace: {
            isEnabled: () => ZT.worldOptions.enableSmpMarketplace,
            PU: TT => {
              ww("enableSmpMarketplace", TT)
            }
          },
          survivalGuns: {
            isEnabled: () => ZT.worldOptions.enableSurvivalGuns,
            PU: TT => {
              ww("enableSurvivalGuns", TT)
            }
          },
          fallDamage: {
            isEnabled: () => !ZT.worldOptions.disableFallDamage,
            PU: TT => {
              ww("disableFallDamage", !TT)
            }
          },
          dayNight: {
            isEnabled: () => ZT.worldOptions.enableDayNight,
            PU: TT => {
              ww("enableDayNight", TT)
            }
          }
        },
        yw = "Enter" !== qT,
        rw = (0, LT.jsx)(uT.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== qT,
          children: (0, LT.jsx)(xT.b, {
            domRef: pT,
            onValueChange: (TT, wT) => {
              const NT = (0, XT.gb)(TT);
              HT("name", NT), pT.current.value = NT
            },
            maxLength: XT.D,
            defaultValue: ZT.baseOptions.name
          })
        });
      return (0, LT.jsxs)("div", {
        className: GT()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === qT,
          AdvancedMode: JT
        }),
        children: [(0, LT.jsx)(eT.b, {
          children: jT(nT ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === qT && (0, LT.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, LT.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, LT.jsx)(lT.d, {
              name: "check"
            }), (0, LT.jsx)(DT.e, {})]
          }), (0, LT.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, LT.jsx)(WT.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, AT.f)("worldCreation"), PT((0, RT.c)(iT, ZT.baseOptions.name))
              },
              children: jT("homePage:joinLobbyName", {
                lobbyName: ZT.baseOptions.name
              })
            })
          })]
        }), (0, LT.jsx)(gT.e, {
          locked: yw,
          children: (0, LT.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!JT && rw, JT && (0, LT.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, LT.jsx)("div", {
                className: "SectionTitle",
                children: jT("customLobby:generalOptions")
              }), (0, LT.jsxs)(dT.d, {
                level: 2,
                className: "SectionBody",
                children: [rw, (0, LT.jsx)(uT.f, {
                  label: "customLobby:visibility",
                  circleInfoText: jT("customLobby:visibilityDescription"),
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(oT.c, {
                    options: yT.v.map((TT => ({
                      value: TT,
                      label: yT.i[TT]
                    }))),
                    value: ZT.baseOptions.visibility,
                    onChange: TT => {
                      HT("visibility", TT.value)
                    }
                  })
                })]
              })]
            }), nT && (0, LT.jsx)(bT.c, {
              value: ZT.worldOptions.defaultGamemode,
              onChange: TT => {
                ww("defaultGamemode", TT)
              },
              showAll: JT,
              disabled: yw
            }), (nT || !(0, MT.s)(vT) && vT > 0) && (0, LT.jsx)(bT.d, {
              mapTypes: nT ? yT.G : yT.r,
              value: ZT.mapOptions.mapType,
              onChange: TT => {
                const wT = {
                  mapType: TT
                };
                "customSchematic" !== TT && (wT.schematicIdList = []), Nw(wT)
              },
              showAll: JT,
              disabled: yw,
              children: "customSchematic" === ZT.mapOptions.mapType && (0, LT.jsxs)(LT.Fragment, {
                children: [(0, LT.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [nT && jT("customLobby:selectWorldSchematic"), !nT && jT("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: vT
                  })]
                }), (0, LT.jsx)("div", {
                  className: GT()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== qT
                  }),
                  children: (0, LT.jsx)(BT.c, {
                    loading: null === tT,
                    schematics: null !== tT && void 0 !== tT ? tT : [],
                    onSchematicPicked: function(TT) {
                      const wT = ZT.mapOptions.schematicIdList;
                      if (wT.includes(TT.schematicId)) Nw({
                        schematicIdList: wT.filter((wT => wT !== TT.schematicId))
                      });
                      else {
                        if (vT && ZT.mapOptions.schematicIdList.length >= vT) return;
                        Nw({
                          schematicIdList: [...ZT.mapOptions.schematicIdList, TT.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ZT.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), JT && (0, LT.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, LT.jsx)("div", {
                className: "SectionTitle",
                children: jT("customLobby:listedOptions")
              }), (0, LT.jsxs)(dT.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, LT.jsx)(uT.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(xT.b, {
                    onValueChange: (TT, wT) => {
                      Tw("description", TT)
                    },
                    maxLength: 100,
                    defaultValue: ZT.listedOptions.description
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(dT.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, LT.jsx)("input", {
                      type: "color",
                      value: ZT.listedOptions.color,
                      onChange: TT => {
                        Tw("color", TT.target.value)
                      }
                    })
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(xT.b, {
                    onValueChange: (TT, wT) => {
                      Tw("emojis", TT)
                    },
                    maxLength: 6,
                    defaultValue: ZT.listedOptions.emojis
                  })
                })]
              })]
            }), JT && nT && (0, LT.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, LT.jsx)("div", {
                className: "SectionTitle",
                children: jT("customLobby:advancedOptions")
              }), (0, LT.jsxs)(dT.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, LT.jsx)(uT.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(xT.b, {
                    onValueChange: (TT, wT) => {
                      ww("worldGenSeed", TT)
                    },
                    maxLength: XT.D
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(uT.c, {
                    checked: ZT.worldOptions.disableProtectors,
                    setChecked: TT => {
                      ww("disableProtectors", TT)
                    }
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(uT.c, {
                    checked: ZT.worldOptions.disableTribeCreation,
                    setChecked: TT => {
                      ww("disableTribeCreation", TT)
                    }
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)("input", {
                    type: "number",
                    max: kT.J,
                    value: null !== (YT = ZT.worldOptions.voidDeathHeight) && void 0 !== YT ? YT : "",
                    onChange: TT => {
                      const wT = parseInt(TT.target.value);
                      ww("voidDeathHeight", isNaN(wT) ? null : wT)
                    }
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(uT.c, {
                    checked: ZT.worldOptions.disableLobbySpawn,
                    setChecked: TT => {
                      ww("disableLobbySpawn", TT)
                    }
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)("input", {
                    type: "number",
                    min: kT.P,
                    max: kT.L,
                    value: null !== (ET = ZT.worldOptions.worldBorder) && void 0 !== ET ? ET : "",
                    onChange: TT => {
                      const wT = parseInt(TT.target.value);
                      ww("worldBorder", isNaN(wT) ? null : wT)
                    }
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(uT.c, {
                    checked: ZT.worldOptions.disableMobs,
                    setChecked: TT => {
                      ww("disableMobs", TT)
                    }
                  })
                }), (0, LT.jsx)(uT.f, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== qT,
                  children: (0, LT.jsx)(uT.c, {
                    checked: !0 === ZT.worldOptions.disableReplays,
                    setChecked: TT => {
                      ww("disableReplays", TT)
                    }
                  })
                })]
              })]
            }), nT && (0, LT.jsx)(UT.e, {
              callbacks: dw,
              disabled: "Enter" !== qT,
              advancedMode: JT
            })]
          })
        }), (0, LT.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, LT.jsx)(WT.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== qT,
            onClick: () => {
              !async function() {
                if ("Enter" === qT) {
                  zT("Loading"), aT("");
                  try {
                    await mT.d.createCustomLobby(ZT), zT("Success")
                  } catch (TT) {
                    aT(TT.message), console.error(TT.message), zT("Enter")
                  }
                }
              }()
            },
            children: jT("general:create")
          }), nT && (0, LT.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": yw || void 0,
            children: (0, LT.jsx)(uT.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: yw,
              onLabelClick: () => {
                OT(!JT)
              },
              children: (0, LT.jsx)(uT.c, {
                checked: JT,
                setChecked: OT
              })
            })
          }), sT && (0, LT.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: sT
          })]
        })]
      })
    }
  },
  37007: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(6542),
      YT = NT(1513);

    function GT(TT) {
      let {
        locked: wT,
        children: NT
      } = TT;
      const dT = (0, rT.useRef)(null),
        GT = (0, xT.f)(dT, "y");
      return (0, YT.jsx)("div", {
        ref: dT,
        className: yT()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: GT.before,
          CreateCustomLobbyBodyMoreBelow: GT.after
        }),
        "data-pad-ignore": wT || void 0,
        children: NT
      })
    }
  },
  36992: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      d: () => BT
    });
    var dT = NT(78),
      yT = NT(1720),
      rT = NT(1414),
      xT = NT(1842),
      YT = NT(6038),
      GT = NT(7372),
      oT = NT(1501),
      VT = NT(1535),
      hT = NT(1513);

    function mT(TT) {
      let {
        loading: wT,
        schematics: NT,
        onSchematicPicked: dT,
        selectedSchematicIdList: yT = [],
        disableAutoExport: GT
      } = TT;
      const {
        t: oT
      } = (0, rT.G)();
      return (0, hT.jsxs)("div", {
        className: "SchematicList",
        children: [wT && (0, hT.jsx)(xT.b, {}), !wT && 0 === NT.length && (0, hT.jsx)("div", {
          className: "NoSchematicsText",
          children: oT("worldBuilder:noSavedSchematic")
        }), !wT && NT.map((TT => (0, hT.jsx)(YT.g, {
          source: {
            type: "schematic",
            schematic: TT
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            dT(TT)
          },
          isSelected: yT.includes(TT.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: TT.isAutoExported && GT,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, TT.schematicId)))]
      })
    }

    function WT(TT) {
      let {
        ownedSchematics: wT,
        currentWorldSchematicId: NT,
        onClose: yT
      } = TT;
      const {
        t: xT
      } = (0, rT.G)(), [YT, WT] = (0, dT.useState)(null);
      return (0, hT.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === YT && (0, hT.jsxs)(hT.Fragment, {
          children: [(0, hT.jsx)(VT.b, {
            role: "heading",
            "aria-level": 1,
            children: xT("worldBuilder:schematicList")
          }), (0, hT.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, hT.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: xT("worldBuilder:clickSchematicForOptions")
            }), (0, hT.jsx)(oT.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, hT.jsx)(mT, {
                loading: !1,
                schematics: wT,
                onSchematicPicked: TT => {
                  WT(TT)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== YT && (0, hT.jsx)(GT.l, {
          schematic: YT,
          inSourceWorld: YT.schematicId === NT,
          onSchematicUpdate: TT => {
            WT(TT)
          },
          onClose: () => {
            WT(null), yT()
          }
        })]
      })
    }

    function BT(TT) {
      let {
        ownedSchematics: wT,
        currentWorldSchematicId: NT,
        onClose: dT
      } = TT;
      yT.NotificationProvider.showCustomPopup({
        body: TT => (0, hT.jsx)(WT, {
          ownedSchematics: wT,
          currentWorldSchematicId: NT,
          onClose: TT
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dT,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37001: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      d: () => hT
    });
    var dT = NT(1501),
      yT = (NT(78), NT(1318)),
      rT = NT.n(yT),
      xT = NT(6587),
      YT = NT(425),
      GT = NT(1414),
      oT = NT(1513);

    function VT(TT) {
      let {
        value: wT,
        onChange: NT,
        showAll: yT,
        disabled: VT = !1
      } = TT;
      const {
        t: hT
      } = (0, GT.G)();
      return (0, oT.jsxs)("div", {
        className: rT()("BloxdForm GamemodeForm", {
          BasicOptions: !yT
        }),
        children: [(0, oT.jsx)("div", {
          className: "SectionTitle",
          children: hT("classic:defaultGamemode")
        }), (0, oT.jsx)(dT.d, {
          level: 2,
          className: "SectionBody",
          children: xT.F.map((TT => yT || (0, xT.A)(TT) ? (0, oT.jsx)("button", {
            type: "button",
            className: rT()("WorldGamemode", {
              Selected: wT === TT
            }),
            disabled: VT,
            onClick: () => {
              NT(TT)
            },
            style: {
              "--background-image": `url(${YT.m[TT]})`
            },
            children: YT.l[TT]
          }, TT) : null))
        })]
      })
    }

    function hT(TT) {
      let {
        mapTypes: wT,
        value: NT,
        onChange: yT,
        showAll: VT,
        disabled: hT = !1,
        children: mT
      } = TT;
      const {
        t: WT
      } = (0, GT.G)();
      return (0, oT.jsxs)("div", {
        className: rT()("BloxdForm MapTypeForm", {
          BasicOptions: !VT
        }),
        children: [(0, oT.jsx)("div", {
          className: "SectionTitle",
          children: WT("customLobby:mapType")
        }), (0, oT.jsx)(dT.d, {
          level: 2,
          className: "SectionBody",
          children: wT.map((TT => VT || (0, xT.C)(TT) ? (0, oT.jsx)("button", {
            type: "button",
            className: rT()("MapType", {
              Selected: NT === TT
            }),
            disabled: hT,
            onClick: () => {
              yT(TT)
            },
            style: {
              "--background-image": `url(${YT.h[TT]})`
            },
            children: YT.f[TT]
          }, TT) : null))
        }), mT]
      })
    }
  },
  36984: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);