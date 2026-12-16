export const id = 146;
export const ids = [146];
export const modules = {
  7971: (ww, Pw, Uw) => {
    var Fw = Uw(7974);

    function Dw() {}

    function uw() {}
    uw.resetWarningCache = Dw, ww.exports = function() {
      function ww(ww, Pw, Uw, Dw, uw, jw) {
        if (jw !== Fw) {
          var pw = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pw.name = "Invariant Violation", pw
        }
      }

      function Pw() {
        return ww
      }
      ww.isRequired = ww;
      var Uw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: Pw,
        element: ww,
        elementType: ww,
        instanceOf: Pw,
        node: ww,
        objectOf: Pw,
        oneOf: Pw,
        oneOfType: Pw,
        shape: Pw,
        exact: Pw,
        checkPropTypes: uw,
        resetWarningCache: Dw
      };
      return Uw.PropTypes = Uw, Uw
    }
  },
  7966: (ww, Pw, Uw) => {
    ww.exports = Uw(7971)()
  },
  7974: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37947: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      CreateCustomLobby: () => zw
    });
    var Fw = Uw(1597),
      Dw = (Uw(37956), Uw(7080)),
      uw = Uw(76),
      jw = Uw(2289),
      pw = Uw(1390),
      ow = Uw.n(pw),
      Lw = Uw(5241),
      Kw = Uw(1462),
      tw = Uw(1538),
      ew = Uw(3096),
      Qw = Uw(1943),
      hw = Uw(37959),
      Ew = Uw(1527),
      Zw = Uw(148),
      gw = Uw(2014),
      Ww = Uw(18),
      nw = Uw(1947),
      sw = Uw(797),
      aw = Uw(7931),
      Aw = Uw(157),
      lw = Uw(824),
      dw = Uw(448),
      Hw = Uw(7939),
      qw = Uw(1853),
      Mw = Uw(37961),
      mw = Uw(37969),
      fw = Uw(1629),
      Bw = Uw(1428);

    function zw(ww) {
      var Pw, Uw, pw, zw;
      let {
        gameNameWithVariation: Yw,
        close: Sw,
        initialDefaultGamemode: iw
      } = ww;
      const {
        t: kw
      } = (0, Ew.F)(), xw = (0, gw.useNavigatePreserveSearch)(), [Gw, vw] = (0, uw.useState)("Enter"), [Cw, yw] = (0, uw.useState)(""), Rw = uw.useRef(null), Ow = null === (Pw = Aw.b[Yw]) || void 0 === Pw ? void 0 : Pw.showWorldsInsteadOfCustomLobbies, Tw = Ow ? 1 : null === (Uw = Aw.b[Yw]) || void 0 === Uw ? void 0 : Uw.customLobbyCustomSchematicLimit, [Jw, Vw] = (0, uw.useState)(!Ow);
      iw || (iw = "classic_creative" === Yw || "classic_creativeFlat" === Yw ? "creative" : "classic" === Yw ? "peaceful" : "survival");
      const rw = {
        baseOptions: {
          gameNameWithVariation: Ow ? "classic" : Yw,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Yw ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Ow && (rw.worldOptions = {
        defaultGamemode: iw,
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
      const [Iw, Xw] = (0, uw.useState)(rw), [Nw, bw] = (0, uw.useState)(null);

      function wP(ww, Pw) {
        Xw({
          ...Iw,
          baseOptions: {
            ...Iw.baseOptions,
            [ww]: Pw
          }
        })
      }

      function PP(ww, Pw) {
        Xw({
          ...Iw,
          listedOptions: {
            ...Iw.listedOptions,
            [ww]: Pw
          }
        })
      }

      function UP(ww, Pw) {
        Xw({
          ...Iw,
          worldOptions: {
            ...Iw.worldOptions,
            [ww]: Pw
          }
        })
      }

      function FP(ww) {
        Xw({
          ...Iw,
          mapOptions: {
            ...Iw.mapOptions,
            ...ww
          }
        })
      }(0, uw.useEffect)((() => {
        ew.d.getNewStarterName().then((ww => {
          Xw((Pw => "" !== Pw.baseOptions.name ? Pw : {
            ...Pw,
            baseOptions: {
              ...Pw.baseOptions,
              name: ww
            }
          }))
        })).catch((ww => {
          console.error("Error getting new starter name:", ww)
        }))
      }), []), (0, uw.useEffect)((() => {
        "customSchematic" === Iw.mapOptions.mapType && null === Nw && (0, Kw.postJsonWithMetricsCookiesAndJsonResponse)(`${tw.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ww => {
          bw(ww)
        }))
      }), [Iw.mapOptions.mapType, Nw]);
      const DP = {
          tpRequests: {
            isEnabled: () => !Iw.worldOptions.disableTpRequests,
            XM: ww => {
              UP("disableTpRequests", !ww)
            }
          },
          spawnProtection: {
            isEnabled: () => Iw.worldOptions.spawnProtection,
            XM: ww => {
              UP("spawnProtection", ww)
            }
          },
          spawnReset: {
            isEnabled: () => Iw.worldOptions.enableSpawnReset,
            XM: ww => {
              UP("enableSpawnReset", ww)
            }
          },
          smpMarketplace: {
            isEnabled: () => Iw.worldOptions.enableSmpMarketplace,
            XM: ww => {
              UP("enableSmpMarketplace", ww)
            }
          },
          survivalGuns: {
            isEnabled: () => Iw.worldOptions.enableSurvivalGuns,
            XM: ww => {
              UP("enableSurvivalGuns", ww)
            }
          },
          fallDamage: {
            isEnabled: () => !Iw.worldOptions.disableFallDamage,
            XM: ww => {
              UP("disableFallDamage", !ww)
            }
          },
          dayNight: {
            isEnabled: () => Iw.worldOptions.enableDayNight,
            XM: ww => {
              UP("enableDayNight", ww)
            }
          }
        },
        uP = "Enter" !== Gw,
        jP = (0, Bw.jsx)(aw.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Gw,
          children: (0, Bw.jsx)(jw.e, {
            domRef: Rw,
            onValueChange: (ww, Pw) => {
              const Uw = (0, dw.wb)(ww);
              wP("name", Uw), Rw.current.value = Uw
            },
            maxLength: dw.N,
            defaultValue: Iw.baseOptions.name
          })
        });
      return (0, Bw.jsxs)("div", {
        className: ow()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Gw,
          AdvancedMode: Jw
        }),
        children: [(0, Bw.jsx)(fw.c, {
          children: kw(Ow ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === Gw && (0, Bw.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Bw.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Bw.jsx)(qw.b, {
              name: "check"
            }), (0, Bw.jsx)(nw.b, {})]
          }), (0, Bw.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Bw.jsx)(Qw.n, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Ww.m)("worldCreation"), xw((0, Zw.b)(Yw, Iw.baseOptions.name))
              },
              children: kw("homePage:joinLobbyName", {
                lobbyName: Iw.baseOptions.name
              })
            })
          })]
        }), (0, Bw.jsx)(mw.d, {
          locked: uP,
          children: (0, Bw.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Jw && jP, Jw && (0, Bw.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Bw.jsx)("div", {
                className: "SectionTitle",
                children: kw("customLobby:generalOptions")
              }), (0, Bw.jsxs)(Fw.d, {
                level: 2,
                className: "SectionBody",
                children: [jP, (0, Bw.jsx)(aw.g, {
                  label: "customLobby:visibility",
                  circleInfoText: kw("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(Lw.b, {
                    options: Dw.s.map((ww => ({
                      value: ww,
                      label: Dw.f[ww]
                    }))),
                    value: Iw.baseOptions.visibility,
                    onChange: ww => {
                      wP("visibility", ww.value)
                    }
                  })
                })]
              })]
            }), Ow && (0, Bw.jsx)(Mw.d, {
              value: Iw.worldOptions.defaultGamemode,
              onChange: ww => {
                UP("defaultGamemode", ww)
              },
              showAll: Jw,
              disabled: uP
            }), (Ow || !(0, sw.C)(Tw) && Tw > 0) && (0, Bw.jsx)(Mw.f, {
              mapTypes: Ow ? Dw.G : Dw.r,
              value: Iw.mapOptions.mapType,
              onChange: ww => {
                const Pw = {
                  mapType: ww
                };
                "customSchematic" !== ww && (Pw.schematicIdList = []), FP(Pw)
              },
              showAll: Jw,
              disabled: uP,
              children: "customSchematic" === Iw.mapOptions.mapType && (0, Bw.jsxs)(Bw.Fragment, {
                children: [(0, Bw.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Ow && kw("customLobby:selectWorldSchematic"), !Ow && kw("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Tw
                  })]
                }), (0, Bw.jsx)("div", {
                  className: ow()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Gw
                  }),
                  children: (0, Bw.jsx)(hw.e, {
                    loading: null === Nw,
                    schematics: null !== Nw && void 0 !== Nw ? Nw : [],
                    onSchematicPicked: function(ww) {
                      const Pw = Iw.mapOptions.schematicIdList;
                      if (Pw.includes(ww.schematicId)) FP({
                        schematicIdList: Pw.filter((Pw => Pw !== ww.schematicId))
                      });
                      else {
                        if (Tw && Iw.mapOptions.schematicIdList.length >= Tw) return;
                        FP({
                          schematicIdList: [...Iw.mapOptions.schematicIdList, ww.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Iw.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Jw && (0, Bw.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Bw.jsx)("div", {
                className: "SectionTitle",
                children: kw("customLobby:listedOptions")
              }), (0, Bw.jsxs)(Fw.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, Bw.jsx)(aw.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(jw.e, {
                    onValueChange: (ww, Pw) => {
                      PP("description", ww)
                    },
                    maxLength: 100,
                    defaultValue: Iw.listedOptions.description
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(Fw.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, Bw.jsx)("input", {
                      type: "color",
                      value: Iw.listedOptions.color,
                      onChange: ww => {
                        PP("color", ww.target.value)
                      }
                    })
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(jw.e, {
                    onValueChange: (ww, Pw) => {
                      PP("emojis", ww)
                    },
                    maxLength: 6,
                    defaultValue: Iw.listedOptions.emojis
                  })
                })]
              })]
            }), Jw && Ow && (0, Bw.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Bw.jsx)("div", {
                className: "SectionTitle",
                children: kw("customLobby:advancedOptions")
              }), (0, Bw.jsxs)(Fw.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, Bw.jsx)(aw.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(jw.e, {
                    onValueChange: (ww, Pw) => {
                      UP("worldGenSeed", ww)
                    },
                    maxLength: dw.N
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(aw.e, {
                    checked: Iw.worldOptions.disableProtectors,
                    setChecked: ww => {
                      UP("disableProtectors", ww)
                    }
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(aw.e, {
                    checked: Iw.worldOptions.disableTribeCreation,
                    setChecked: ww => {
                      UP("disableTribeCreation", ww)
                    }
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)("input", {
                    type: "number",
                    max: lw.A,
                    value: null !== (pw = Iw.worldOptions.voidDeathHeight) && void 0 !== pw ? pw : "",
                    onChange: ww => {
                      const Pw = parseInt(ww.target.value);
                      UP("voidDeathHeight", isNaN(Pw) ? null : Pw)
                    }
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(aw.e, {
                    checked: Iw.worldOptions.disableLobbySpawn,
                    setChecked: ww => {
                      UP("disableLobbySpawn", ww)
                    }
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)("input", {
                    type: "number",
                    min: lw.H,
                    max: lw.C,
                    value: null !== (zw = Iw.worldOptions.worldBorder) && void 0 !== zw ? zw : "",
                    onChange: ww => {
                      const Pw = parseInt(ww.target.value);
                      UP("worldBorder", isNaN(Pw) ? null : Pw)
                    }
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(aw.e, {
                    checked: Iw.worldOptions.disableMobs,
                    setChecked: ww => {
                      UP("disableMobs", ww)
                    }
                  })
                }), (0, Bw.jsx)(aw.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Gw,
                  children: (0, Bw.jsx)(aw.e, {
                    checked: !0 === Iw.worldOptions.disableReplays,
                    setChecked: ww => {
                      UP("disableReplays", ww)
                    }
                  })
                })]
              })]
            }), Ow && (0, Bw.jsx)(Hw.d, {
              callbacks: DP,
              disabled: "Enter" !== Gw,
              advancedMode: Jw
            })]
          })
        }), (0, Bw.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Bw.jsx)(Qw.n, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Gw,
            onClick: () => {
              !async function() {
                if ("Enter" === Gw) {
                  vw("Loading"), yw("");
                  try {
                    await ew.d.createCustomLobby(Iw), vw("Success")
                  } catch (ww) {
                    yw(ww.message), console.error(ww.message), vw("Enter")
                  }
                }
              }()
            },
            children: kw("general:create")
          }), Ow && (0, Bw.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": uP || void 0,
            children: (0, Bw.jsx)(aw.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: uP,
              onLabelClick: () => {
                Vw(!Jw)
              },
              children: (0, Bw.jsx)(aw.e, {
                checked: Jw,
                setChecked: Vw
              })
            })
          }), Cw && (0, Bw.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Cw
          })]
        })]
      })
    }
  },
  37969: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(7036),
      pw = Uw(1428);

    function ow(ww) {
      let {
        locked: Pw,
        children: Uw
      } = ww;
      const Fw = (0, uw.useRef)(null),
        ow = (0, jw.g)(Fw, "y");
      return (0, pw.jsx)("div", {
        ref: Fw,
        className: Dw()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: ow.before,
          CreateCustomLobbyBodyMoreBelow: ow.after
        }),
        "data-pad-ignore": Pw || void 0,
        children: Uw
      })
    }
  },
  37959: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(1813),
      uw = Uw(1527),
      jw = Uw(1951),
      pw = Uw(6436),
      ow = Uw(7923),
      Lw = Uw(1597),
      Kw = Uw(1629),
      tw = Uw(1428);

    function ew(ww) {
      let {
        loading: Pw,
        schematics: Uw,
        onSchematicPicked: Fw,
        selectedSchematicIdList: Dw = [],
        disableAutoExport: ow
      } = ww;
      const {
        t: Lw
      } = (0, uw.F)();
      return (0, tw.jsxs)("div", {
        className: "SchematicList",
        children: [Pw && (0, tw.jsx)(jw.d, {}), !Pw && 0 === Uw.length && (0, tw.jsx)("div", {
          className: "NoSchematicsText",
          children: Lw("worldBuilder:noSavedSchematic")
        }), !Pw && Uw.map((ww => (0, tw.jsx)(pw.h, {
          source: {
            type: "schematic",
            schematic: ww
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Fw(ww)
          },
          isSelected: Dw.includes(ww.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ww.isAutoExported && ow,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ww.schematicId)))]
      })
    }

    function Qw(ww) {
      let {
        ownedSchematics: Pw,
        currentWorldSchematicId: Uw,
        onClose: Dw
      } = ww;
      const {
        t: jw
      } = (0, uw.F)(), [pw, Qw] = (0, Fw.useState)(null);
      return (0, tw.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === pw && (0, tw.jsxs)(tw.Fragment, {
          children: [(0, tw.jsx)(Kw.c, {
            role: "heading",
            "aria-level": 1,
            children: jw("worldBuilder:schematicList")
          }), (0, tw.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, tw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: jw("worldBuilder:clickSchematicForOptions")
            }), (0, tw.jsx)(Lw.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, tw.jsx)(ew, {
                loading: !1,
                schematics: Pw,
                onSchematicPicked: ww => {
                  Qw(ww)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== pw && (0, tw.jsx)(ow.k, {
          schematic: pw,
          inSourceWorld: pw.schematicId === Uw,
          onSchematicUpdate: ww => {
            Qw(ww)
          },
          onClose: () => {
            Qw(null), Dw()
          }
        })]
      })
    }

    function hw(ww) {
      let {
        ownedSchematics: Pw,
        currentWorldSchematicId: Uw,
        onClose: Fw
      } = ww;
      Dw.NotificationProvider.showCustomPopup({
        body: ww => (0, tw.jsx)(Qw, {
          ownedSchematics: Pw,
          currentWorldSchematicId: Uw,
          onClose: ww
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Fw,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1951),
      pw = Uw(5190),
      ow = Uw(868),
      Lw = Uw(5130),
      Kw = Uw(6469),
      tw = Uw(1428);

    function ew(ww) {
      let {
        game: Pw
      } = ww;
      const Uw = (0, ow.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Fw = (0, Lw.h)(Pw, Uw),
        ew = (0, pw.h)(Fw),
        Qw = void 0 !== ew.blurhash;
      return (0, tw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ew.isLoading && !Qw && (0, tw.jsx)(jw.d, {
          loaderType: "Secondary"
        }), !ew.failed && (null !== ew.src || Qw) && (0, tw.jsx)("div", {
          className: Dw()("SchematicImage", Kw.g, {
            SchematicImageFadeIn: ew.fadeIn && !Qw
          }),
          style: (0, Kw.f)(ew),
          children: (0, tw.jsx)(Kw.e, {
            image: ew
          })
        }), ew.failed && (0, tw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, tw.jsx)(uw.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8003: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(7963),
      pw = Uw(1951),
      ow = Uw(1527),
      Lw = Uw(6063),
      Kw = Uw(6193),
      tw = Uw(1853),
      ew = Uw(6067),
      Qw = Uw(8007),
      hw = Uw(8010),
      Ew = Uw(1428);

    function Zw(ww) {
      let {
        folderName: Pw,
        onTexturePackUpdated: Dw,
        disabled: Zw = !1,
        maxFileSizeMb: gw,
        packOwner: Ww
      } = ww;
      const {
        t: nw
      } = (0, ow.F)(), [sw, aw] = (0, Fw.useState)(!1), [Aw, lw] = (0, Fw.useState)(null), [dw, Hw] = (0, Fw.useState)(null), qw = (0, Fw.useRef)(null);
      async function Mw(ww) {
        aw(!0);
        try {
          const Pw = await (0, Lw.o)(ww);
          if ("customGame" === Ww && (0, Kw.n)(Pw)) return void lw(nw(Kw.d));
          if (void 0 !== gw) {
            const ww = JSON.stringify(Pw).length / 1048576;
            if (ww > gw) return void lw(nw("customTexturePack:packTooBig", {
              size: ww.toFixed(1),
              max: gw
            }))
          }
          lw(null), Hw(null), Dw(Pw), qw.current = Pw,
            function(ww, Pw) {
              const Fw = ww.modelOverrides;
              Fw && Uw.e(305).then((() => Uw(39113))).then((Uw => {
                let {
                  packDisplayName: Dw,
                  refusedPackModels: uw,
                  packModelSummary: jw
                } = Uw;
                const pw = Dw(ww.metaData);
                Pw(jw(pw, uw(pw, Fw, !1)))
              })).catch((ww => {
                console.error("Checking the texture pack's models failed:", ww)
              }))
            }(Pw, (ww => {
              qw.current === Pw && Hw(ww)
            }))
        } catch (Pw) {
          if (Pw instanceof ew.c) {
            const ww = "customTexturePack:invalidPack" !== Pw.translationKey || (0, hw.h)() ? Pw.translationKey : "customTexturePack:invalidPackZip";
            lw((0, Qw.j)(nw, ww, Pw.params))
          } else console.error("Couldn't read the texture pack", Pw), lw(nw("customTexturePack:errorTitle"))
        } finally {
          aw(!1)
        }
      }
      const {
        getRootProps: mw,
        getInputProps: fw,
        isDragActive: Bw,
        open: zw
      } = (0, jw.b)({
        onDrop: Mw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Zw
      });
      return (0, Ew.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Ew.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [nw("settingsMenu:customTextureWarning"), ".", (0, Ew.jsx)("br", {}), nw("settingsMenu:viewDocumentation"), ":", " ", (0, Ew.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Aw && (0, Ew.jsxs)("div", {
          className: "CustomTextureError",
          children: [nw("general:error"), ": ", Aw]
        }), dw && (0, Ew.jsx)("div", {
          className: "CustomTextureError",
          children: dw
        }), (0, Ew.jsxs)("div", {
          ...mw({
            className: uw()("CustomTextureFolderUpload", {
              ActiveDrag: Bw,
              Disabled: Zw
            })
          }),
          children: [(0, Ew.jsx)("input", {
            ...fw({
              webkitdirectory: "true"
            })
          }), sw && (0, Ew.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Ew.jsx)(pw.d, {})
          }), !sw && !Bw && Pw && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Ew.jsx)(tw.b, {
                name: "folder-image"
              })
            }), (0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Pw
            })]
          }), !sw && (Bw || !Pw) && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Ew.jsx)(tw.b, {
                name: "up-from-bracket"
              })
            }), (0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: nw((0, hw.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !sw && (0, Ew.jsx)(hw.e, {
            disabled: Zw,
            openFolderPicker: zw,
            onFiles: ww => {
              Mw(ww)
            }
          })]
        })]
      })
    }
  },
  8010: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1943),
      uw = Uw(1527),
      jw = Uw(127),
      pw = Uw(6022),
      ow = Uw(1428);

    function Lw() {
      return !(0, jw.isMobile)()
    }

    function Kw(ww) {
      let {
        disabled: Pw,
        openFolderPicker: Uw,
        onFiles: jw
      } = ww;
      const {
        t: Kw
      } = (0, uw.F)(), tw = (0, Fw.useRef)(null);
      return (0, ow.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ow.jsx)("input", {
          ref: tw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const Pw = Array.from(ww.target.files);
            ww.target.value = "", jw(Pw)
          }
        }), Lw() && (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: Uw,
          children: Kw("general:chooseFolder")
        }), (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: () => {
            (0, pw.f)(tw.current)
          },
          children: Kw("general:chooseZip")
        })]
      })
    }
  },
  7994: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      d: () => Zw
    });
    var Fw = Uw(6063),
      Dw = Uw(3040),
      uw = Uw(76),
      jw = Uw(1390),
      pw = Uw.n(jw),
      ow = Uw(1597),
      Lw = Uw(1951),
      Kw = Uw(6061),
      tw = Uw(1813),
      ew = Uw(8003),
      Qw = Uw(8012),
      hw = Uw(1428);

    function Ew() {
      var ww;
      const [, Pw] = (0, uw.useReducer)((ww => ww + 1), 0);

      function Uw(ww) {
        Kw.c.setFromJson(ww, "player");
        const Uw = Kw.c.saveTexturePack(),
          Fw = Kw.c.toJson();
        Uw.then((ww => {
          ww && (0, Qw.e)(Fw)
        })), Pw()
      }
      async function jw(ww) {
        if (Kw.c.getId() !== ww.metaData.id) {
          if (Kw.c.getId() === Dw.o.CUSTOM && Kw.c.getFromFolderName()) {
            const ww = tw.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ww.getResult()) return
          }
          Uw(ww)
        }
      }
      const pw = Fw.c,
        ow = [pw, ...Object.values(Dw.o).filter((ww => ww !== pw))];
      return (0, hw.jsx)(hw.Fragment, {
        children: (0, hw.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, hw.jsx)("div", {
            className: "TexturePackList",
            children: ow.map((ww => (0, hw.jsx)(Zw, {
              id: ww,
              isSelected: ww === Kw.c.getId(),
              setSelected: jw
            }, ww)))
          }), Kw.c.getId() === Dw.o.CUSTOM && (0, hw.jsx)(ew.d, {
            folderName: null !== (ww = Kw.c.getFromFolderName()) && void 0 !== ww ? ww : null,
            onTexturePackUpdated: function(ww) {
              Uw(ww)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Zw(ww) {
      let {
        id: Pw,
        isSelected: Uw,
        setSelected: jw,
        disabled: Kw = !1
      } = ww;
      const [tw, ew] = (0, uw.useState)(!0), [Qw, Ew] = (0, uw.useState)(""), [Zw, gw] = (0, uw.useState)(""), [Ww, nw] = (0, uw.useState)(""), sw = (0, uw.useRef)({});
      return (0, uw.useEffect)((() => {
        (0, Fw.m)(Pw).then((ww => {
          var Pw;
          ww && (sw.current = ww, ew(!1), Ew(sw.current.metaData.name), gw(sw.current.metaData.author), nw(null !== (Pw = sw.current.metaData.previewImage) && void 0 !== Pw ? Pw : ""))
        })).catch((ww => {
          console.warn(`Failed to fetch texture pack ${Pw}`, ww)
        }))
      }), [Pw]), (0, hw.jsxs)(ow.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Kw || void 0,
        className: pw()("TexturePack", {
          Selected: Uw,
          Custom: Pw === Dw.o.CUSTOM,
          Disabled: Kw
        }),
        onClick: () => {
          tw || Kw || jw(sw.current)
        },
        children: [(0, hw.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Ww ? `url(${Ww})` : void 0
          }
        }), tw && (0, hw.jsx)("div", {
          className: "TexturePackName",
          children: (0, hw.jsx)(Lw.d, {})
        }), !tw && Qw && (0, hw.jsx)("div", {
          className: "TexturePackName",
          children: Qw
        }), !tw && Zw && (0, hw.jsx)("div", {
          className: "TexturePackAuthor",
          children: Zw
        })]
      })
    }
  },
  8007: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => jw,
      j: () => uw
    });
    var Fw = Uw(5732);
    const Dw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function uw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Fw = {};
      for (const Dw in Uw) Fw[Dw] = `\0${Dw}\0`;
      return ww(Pw, Fw).replace(/\0(\w+)\0/g, ((ww, Pw) => Uw[Pw]))
    }

    function jw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function pw(ww) {
      const Pw = new Map(ww.map((ww => [ow(ww).join("."), ww])));
      if (0 === Pw.size) return [];
      const Uw = Kw([...Pw.values()]);
      return 0 === Uw[0].length ? [] : Uw
    }

    function ow(ww) {
      return Dw.map((Pw => Pw(ww)))
    }
    const Lw = Dw.map((ww => new Set(Fw.f.map(ww)).size));

    function Kw(ww) {
      const Pw = Dw.map((Pw => new Set(ww.map(Pw)))),
        Uw = Pw.reduce(((ww, Pw) => ww * Pw.size), 1),
        Fw = Pw.every(((ww, Pw) => 1 === ww.size || ww.size === Lw[Pw]));
      if (Uw === ww.length && Fw) return [Dw.filter(((ww, Uw) => 1 === Pw[Uw].size)).map((Pw => Pw(ww[0])))];
      let uw = null;
      for (let jw = 0; jw < Dw.length; jw++) {
        if (1 === Pw[jw].size) continue;
        const Uw = tw(ww, Dw[jw]).flatMap(Kw);
        (null === uw || Uw.length < uw.length) && (uw = Uw)
      }
      return uw
    }

    function tw(ww, Pw) {
      const Uw = new Map;
      for (const Dw of ww) {
        var Fw;
        const ww = Pw(Dw);
        Uw.set(ww, [...null !== (Fw = Uw.get(ww)) && void 0 !== Fw ? Fw : [], Dw])
      }
      return [...Uw.values()]
    }
  },
  37961: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw,
      f: () => tw
    });
    var Fw = Uw(1597),
      Dw = (Uw(76), Uw(1390)),
      uw = Uw.n(Dw),
      jw = Uw(7080),
      pw = Uw(459),
      ow = Uw(1527),
      Lw = Uw(1428);

    function Kw(ww) {
      let {
        value: Pw,
        onChange: Uw,
        showAll: Dw,
        disabled: Kw = !1
      } = ww;
      const {
        t: tw
      } = (0, ow.F)();
      return (0, Lw.jsxs)("div", {
        className: uw()("BloxdForm GamemodeForm", {
          BasicOptions: !Dw
        }),
        children: [(0, Lw.jsx)("div", {
          className: "SectionTitle",
          children: tw("classic:defaultGamemode")
        }), (0, Lw.jsx)(Fw.d, {
          level: 2,
          className: "SectionBody",
          children: jw.C.map((ww => Dw || (0, jw.u)(ww) ? (0, Lw.jsx)("button", {
            type: "button",
            className: uw()("WorldGamemode", {
              Selected: Pw === ww
            }),
            disabled: Kw,
            onClick: () => {
              Uw(ww)
            },
            style: {
              "--background-image": `url(${pw.x[ww]})`
            },
            children: pw.v[ww]
          }, ww) : null))
        })]
      })
    }

    function tw(ww) {
      let {
        mapTypes: Pw,
        value: Uw,
        onChange: Dw,
        showAll: Kw,
        disabled: tw = !1,
        children: ew
      } = ww;
      const {
        t: Qw
      } = (0, ow.F)();
      return (0, Lw.jsxs)("div", {
        className: uw()("BloxdForm MapTypeForm", {
          BasicOptions: !Kw
        }),
        children: [(0, Lw.jsx)("div", {
          className: "SectionTitle",
          children: Qw("customLobby:mapType")
        }), (0, Lw.jsx)(Fw.d, {
          level: 2,
          className: "SectionBody",
          children: Pw.map((ww => Kw || (0, jw.x)(ww) ? (0, Lw.jsx)("button", {
            type: "button",
            className: uw()("MapType", {
              Selected: Uw === ww
            }),
            disabled: tw,
            onClick: () => {
              Dw(ww)
            },
            style: {
              "--background-image": `url(${pw.l[ww]})`
            },
            children: pw.i[ww]
          }, ww) : null))
        }), ew]
      })
    }
  },
  8017: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return jw(ww, Pw)
    }

    function Dw(ww, Pw) {
      return jw(uw(ww), uw(Pw))
    }

    function uw(ww) {
      var Pw, Uw, Fw, Dw, uw;
      return {
        textureOverrides: null !== (Pw = ww.textureOverrides) && void 0 !== Pw ? Pw : {},
        modelOverrides: null !== (Uw = ww.modelOverrides) && void 0 !== Uw ? Uw : {},
        skyBoxes: null !== (Fw = ww.skyBoxes) && void 0 !== Fw ? Fw : {},
        customCss: null !== (Dw = ww.customCss) && void 0 !== Dw ? Dw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (uw = ww.animations) && void 0 !== uw ? uw : {}
      }
    }

    function jw(ww, Pw) {
      if (ww === Pw) return !0;
      if ("object" !== typeof ww || "object" !== typeof Pw || null === ww || null === Pw || Array.isArray(ww) !== Array.isArray(Pw)) return !1;
      const Uw = ww,
        Fw = Pw,
        Dw = Object.keys(Uw);
      return Dw.length === Object.keys(Fw).length && Dw.every((ww => Object.prototype.hasOwnProperty.call(Fw, ww) && jw(Uw[ww], Fw[ww])))
    }
    Uw.d(Pw, {
      c: () => Dw,
      f: () => Fw
    })
  },
  8012: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => pw
    });
    var Fw = Uw(3040),
      Dw = Uw(8017);
    let uw = null;

    function jw(ww) {
      uw = {
        pack: ww.metaData.id === Fw.c ? null : ww
      }
    }

    function pw(ww) {
      return !(null === uw || !(0, Dw.f)(uw.pack, ww)) && (uw = null, !0)
    }
  },
  37956: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);