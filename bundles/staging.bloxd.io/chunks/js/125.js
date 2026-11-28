export const id = 125;
export const ids = [125];
export const modules = {
  37737: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CreateCustomLobby: () => Ht
    });
    bt(37744);
    var dt = bt(5363),
      qt = bt(44),
      Kt = bt(1814),
      Wt = bt(1116),
      Dt = bt.n(Wt),
      Qt = bt(4357),
      Ct = bt(1145),
      Jt = bt(1215),
      Vt = bt(5329),
      pt = bt(1545),
      It = bt(37746),
      Tt = bt(1204),
      nt = bt(1412),
      ot = bt(1600),
      rt = bt(16),
      it = bt(1548),
      Rt = bt(645),
      zt = bt(5723),
      lt = bt(830),
      Bt = bt(1261),
      Yt = bt(1246),
      Nt = bt(5735),
      vt = bt(1434),
      Ot = bt(37750),
      St = bt(37758),
      Mt = bt(1317);

    function Ht(tt) {
      var jt, bt, Wt, Ht;
      let {
        gameNameWithVariation: ct,
        close: st,
        initialDefaultGamemode: mt
      } = tt;
      const {
        t: et
      } = (0, Tt.J)(), Ut = (0, ot.useNavigatePreserveSearch)(), [Gt, xt] = (0, qt.useState)("Enter"), [ht, Zt] = (0, qt.useState)(""), Pt = qt.useRef(null), ut = null === (jt = lt.d[ct]) || void 0 === jt ? void 0 : jt.showWorldsInsteadOfCustomLobbies, gt = ut ? 1 : null === (bt = lt.d[ct]) || void 0 === bt ? void 0 : bt.customLobbyCustomSchematicLimit, [Xt, Et] = (0, qt.useState)(!ut);
      mt || (mt = "classic_creative" === ct || "classic_creativeFlat" === ct ? "creative" : "classic" === ct ? "peaceful" : "survival");
      const Ft = {
        baseOptions: {
          gameNameWithVariation: ut ? "classic" : ct,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === ct ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      ut && (Ft.worldOptions = {
        defaultGamemode: mt,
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
      const [yt, Lt] = (0, qt.useState)(Ft), [kt, ft] = (0, qt.useState)(null);

      function wt(tt, jt) {
        Lt({
          ...yt,
          baseOptions: {
            ...yt.baseOptions,
            [tt]: jt
          }
        })
      }

      function At(tt, jt) {
        Lt({
          ...yt,
          listedOptions: {
            ...yt.listedOptions,
            [tt]: jt
          }
        })
      }

      function tj(tt, jt) {
        Lt({
          ...yt,
          worldOptions: {
            ...yt.worldOptions,
            [tt]: jt
          }
        })
      }

      function jj(tt) {
        Lt({
          ...yt,
          mapOptions: {
            ...yt.mapOptions,
            ...tt
          }
        })
      }(0, qt.useEffect)((() => {
        Vt.c.getNewStarterName().then((tt => {
          Lt((jt => "" !== jt.baseOptions.name ? jt : {
            ...jt,
            baseOptions: {
              ...jt.baseOptions,
              name: tt
            }
          }))
        })).catch((tt => {
          console.error("Error getting new starter name:", tt)
        }))
      }), []), (0, qt.useEffect)((() => {
        "customSchematic" === yt.mapOptions.mapType && null === kt && (0, Ct.postJsonWithMetricsCookiesAndJsonResponse)(`${Jt.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((tt => {
          ft(tt)
        }))
      }), [yt.mapOptions.mapType, kt]);
      const bj = {
          tpRequests: {
            isEnabled: () => !yt.worldOptions.disableTpRequests,
            TY: tt => {
              tj("disableTpRequests", !tt)
            }
          },
          spawnProtection: {
            isEnabled: () => yt.worldOptions.spawnProtection,
            TY: tt => {
              tj("spawnProtection", tt)
            }
          },
          spawnReset: {
            isEnabled: () => yt.worldOptions.enableSpawnReset,
            TY: tt => {
              tj("enableSpawnReset", tt)
            }
          },
          smpMarketplace: {
            isEnabled: () => yt.worldOptions.enableSmpMarketplace,
            TY: tt => {
              tj("enableSmpMarketplace", tt)
            }
          },
          survivalGuns: {
            isEnabled: () => yt.worldOptions.enableSurvivalGuns,
            TY: tt => {
              tj("enableSurvivalGuns", tt)
            }
          },
          fallDamage: {
            isEnabled: () => !yt.worldOptions.disableFallDamage,
            TY: tt => {
              tj("disableFallDamage", !tt)
            }
          },
          dayNight: {
            isEnabled: () => yt.worldOptions.enableDayNight,
            TY: tt => {
              tj("enableDayNight", tt)
            }
          }
        },
        dj = "Enter" !== Gt,
        qj = (0, Mt.jsx)(zt.d, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Gt,
          children: (0, Mt.jsx)(Kt.c, {
            domRef: Pt,
            onValueChange: (tt, jt) => {
              const bt = (0, Yt.mb)(tt);
              wt("name", bt), Pt.current.value = bt
            },
            maxLength: Yt.J,
            defaultValue: yt.baseOptions.name
          })
        });
      return (0, Mt.jsxs)("div", {
        className: Dt()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Gt,
          AdvancedMode: Xt
        }),
        children: ["Success" === Gt && (0, Mt.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Mt.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Mt.jsx)(vt.d, {
              name: "check"
            }), (0, Mt.jsx)(it.c, {})]
          }), (0, Mt.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Mt.jsx)(pt.q, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, rt.j)("worldCreation"), Ut((0, nt.e)(ct, yt.baseOptions.name))
              },
              children: et("homePage:joinLobbyName", {
                lobbyName: yt.baseOptions.name
              })
            })
          })]
        }), (0, Mt.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Mt.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: et(ut ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Mt.jsx)(St.c, {
          locked: dj,
          children: (0, Mt.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Xt && qj, Xt && (0, Mt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Mt.jsx)("div", {
                className: "SectionTitle",
                children: et("customLobby:generalOptions")
              }), (0, Mt.jsxs)("div", {
                className: "SectionBody",
                children: [qj, (0, Mt.jsx)(zt.d, {
                  label: "customLobby:visibility",
                  circleInfoText: et("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(Qt.e, {
                    options: dt.m.map((tt => ({
                      value: tt,
                      label: dt.e[tt]
                    }))),
                    value: yt.baseOptions.visibility,
                    onChange: tt => {
                      wt("visibility", tt.value)
                    }
                  })
                })]
              })]
            }), ut && (0, Mt.jsx)(Ot.c, {
              value: yt.worldOptions.defaultGamemode,
              onChange: tt => {
                tj("defaultGamemode", tt)
              },
              showAll: Xt,
              disabled: dj
            }), (ut || !(0, Rt.C)(gt) && gt > 0) && (0, Mt.jsx)(Ot.e, {
              mapTypes: ut ? dt.y : dt.l,
              value: yt.mapOptions.mapType,
              onChange: tt => {
                const jt = {
                  mapType: tt
                };
                "customSchematic" !== tt && (jt.schematicIdList = []), jj(jt)
              },
              showAll: Xt,
              disabled: dj,
              children: "customSchematic" === yt.mapOptions.mapType && (0, Mt.jsxs)(Mt.Fragment, {
                children: [(0, Mt.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [ut && et("customLobby:selectWorldSchematic"), !ut && et("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: gt
                  })]
                }), (0, Mt.jsx)("div", {
                  className: Dt()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Gt
                  }),
                  children: (0, Mt.jsx)(It.b, {
                    loading: null === kt,
                    schematics: null !== kt && void 0 !== kt ? kt : [],
                    onSchematicPicked: function(tt) {
                      const jt = yt.mapOptions.schematicIdList;
                      if (jt.includes(tt.schematicId)) jj({
                        schematicIdList: jt.filter((jt => jt !== tt.schematicId))
                      });
                      else {
                        if (gt && yt.mapOptions.schematicIdList.length >= gt) return;
                        jj({
                          schematicIdList: [...yt.mapOptions.schematicIdList, tt.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: yt.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Xt && (0, Mt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Mt.jsx)("div", {
                className: "SectionTitle",
                children: et("customLobby:listedOptions")
              }), (0, Mt.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Mt.jsx)(zt.d, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(Kt.c, {
                    onValueChange: (tt, jt) => {
                      At("description", tt)
                    },
                    maxLength: 100,
                    defaultValue: yt.listedOptions.description
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Mt.jsx)("input", {
                      type: "color",
                      value: yt.listedOptions.color,
                      onChange: tt => {
                        At("color", tt.target.value)
                      }
                    })
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(Kt.c, {
                    onValueChange: (tt, jt) => {
                      At("emojis", tt)
                    },
                    maxLength: 6,
                    defaultValue: yt.listedOptions.emojis
                  })
                })]
              })]
            }), Xt && ut && (0, Mt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Mt.jsx)("div", {
                className: "SectionTitle",
                children: et("customLobby:advancedOptions")
              }), (0, Mt.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Mt.jsx)(zt.d, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(Kt.c, {
                    onValueChange: (tt, jt) => {
                      tj("worldGenSeed", tt)
                    },
                    maxLength: Yt.J
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(zt.c, {
                    checked: yt.worldOptions.disableProtectors,
                    setChecked: tt => {
                      tj("disableProtectors", tt)
                    }
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(zt.c, {
                    checked: yt.worldOptions.disableTribeCreation,
                    setChecked: tt => {
                      tj("disableTribeCreation", tt)
                    }
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)("input", {
                    type: "number",
                    max: Bt.D,
                    value: null !== (Wt = yt.worldOptions.voidDeathHeight) && void 0 !== Wt ? Wt : "",
                    onChange: tt => {
                      const jt = parseInt(tt.target.value);
                      tj("voidDeathHeight", isNaN(jt) ? null : jt)
                    }
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(zt.c, {
                    checked: yt.worldOptions.disableLobbySpawn,
                    setChecked: tt => {
                      tj("disableLobbySpawn", tt)
                    }
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)("input", {
                    type: "number",
                    min: Bt.J,
                    max: Bt.E,
                    value: null !== (Ht = yt.worldOptions.worldBorder) && void 0 !== Ht ? Ht : "",
                    onChange: tt => {
                      const jt = parseInt(tt.target.value);
                      tj("worldBorder", isNaN(jt) ? null : jt)
                    }
                  })
                }), (0, Mt.jsx)(zt.d, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Gt,
                  children: (0, Mt.jsx)(zt.c, {
                    checked: yt.worldOptions.disableMobs,
                    setChecked: tt => {
                      tj("disableMobs", tt)
                    }
                  })
                })]
              })]
            }), ut && (0, Mt.jsx)(Nt.b, {
              callbacks: bj,
              disabled: "Enter" !== Gt,
              advancedMode: Xt
            })]
          })
        }), (0, Mt.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Mt.jsx)(pt.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Gt,
            onClick: () => {
              !async function() {
                if ("Enter" === Gt) {
                  xt("Loading"), Zt("");
                  try {
                    await Vt.c.createCustomLobby(yt), xt("Success")
                  } catch (tt) {
                    Zt(tt.message), console.error(tt.message), xt("Enter")
                  }
                }
              }()
            },
            children: et("general:create")
          }), ut && (0, Mt.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": dj || void 0,
            children: (0, Mt.jsx)(zt.d, {
              label: "customLobby:showAdvancedOptions",
              disabled: dj,
              onLabelClick: () => {
                Et(!Xt)
              },
              children: (0, Mt.jsx)(zt.c, {
                checked: Xt,
                setChecked: Et
              })
            })
          }), ht && (0, Mt.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ht
          })]
        })]
      })
    }
  },
  37758: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(44),
      Wt = bt(5316),
      Dt = bt(1317);

    function Qt(tt) {
      let {
        locked: jt,
        children: bt
      } = tt;
      const dt = (0, Kt.useRef)(null),
        Qt = (0, Wt.b)(dt, "y");
      return (0, Dt.jsx)("div", {
        ref: dt,
        className: qt()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Qt.before,
          CreateCustomLobbyBodyMoreBelow: Qt.after
        }),
        "data-pad-ignore": jt || void 0,
        children: bt
      })
    }
  },
  37746: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      d: () => pt
    });
    var dt = bt(44),
      qt = bt(1461),
      Kt = bt(1204),
      Wt = bt(1427),
      Dt = bt(4743),
      Qt = bt(5714),
      Ct = bt(1317);

    function Jt(tt) {
      let {
        loading: jt,
        schematics: bt,
        onSchematicPicked: dt,
        selectedSchematicIdList: qt = [],
        disableAutoExport: Qt
      } = tt;
      const {
        t: Jt
      } = (0, Kt.J)();
      return (0, Ct.jsxs)("div", {
        className: "SchematicList",
        children: [jt && (0, Ct.jsx)(Wt.b, {}), !jt && 0 === bt.length && (0, Ct.jsx)("div", {
          className: "NoSchematicsText",
          children: Jt("worldBuilder:noSavedSchematic")
        }), !jt && bt.map((tt => (0, Ct.jsx)(Dt.d, {
          source: {
            type: "schematic",
            schematic: tt
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            dt(tt)
          },
          isSelected: qt.includes(tt.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: tt.isAutoExported && Qt,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, tt.schematicId)))]
      })
    }

    function Vt(tt) {
      let {
        ownedSchematics: jt,
        currentWorldSchematicId: bt,
        onClose: qt
      } = tt;
      const {
        t: Wt
      } = (0, Kt.J)(), [Dt, Vt] = (0, dt.useState)(null);
      return (0, Ct.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Dt && (0, Ct.jsxs)(Ct.Fragment, {
          children: [(0, Ct.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Wt("worldBuilder:schematicList")
          }), (0, Ct.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Wt("worldBuilder:clickSchematicForOptions")
          }), (0, Ct.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ct.jsx)(Jt, {
              loading: !1,
              schematics: jt,
              onSchematicPicked: tt => {
                Vt(tt)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Dt && (0, Ct.jsx)(Qt.j, {
          schematic: Dt,
          inSourceWorld: Dt.schematicId === bt,
          onSchematicUpdate: tt => {
            Vt(tt)
          },
          onClose: () => {
            Vt(null), qt()
          }
        })]
      })
    }

    function pt(tt) {
      let {
        ownedSchematics: jt,
        currentWorldSchematicId: bt,
        onClose: dt
      } = tt;
      qt.NotificationProvider.showCustomPopup({
        body: tt => (0, Ct.jsx)(Vt, {
          ownedSchematics: jt,
          currentWorldSchematicId: bt,
          onClose: tt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dt,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37750: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      e: () => Jt
    });
    bt(44);
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(5363),
      Wt = bt(331),
      Dt = bt(1204),
      Qt = bt(1317);

    function Ct(tt) {
      let {
        value: jt,
        onChange: bt,
        showAll: dt,
        disabled: Ct = !1
      } = tt;
      const {
        t: Jt
      } = (0, Dt.J)();
      return (0, Qt.jsxs)("div", {
        className: qt()("BloxdForm GamemodeForm", {
          BasicOptions: !dt
        }),
        children: [(0, Qt.jsx)("div", {
          className: "SectionTitle",
          children: Jt("classic:defaultGamemode")
        }), (0, Qt.jsx)("div", {
          className: "SectionBody",
          children: Kt.w.map((tt => dt || (0, Kt.q)(tt) ? (0, Qt.jsx)("button", {
            type: "button",
            className: qt()("WorldGamemode", {
              Selected: jt === tt
            }),
            disabled: Ct,
            onClick: () => {
              bt(tt)
            },
            style: {
              "--background-image": `url(${Wt.z[tt]})`
            },
            children: Wt.v[tt]
          }, tt) : null))
        })]
      })
    }

    function Jt(tt) {
      let {
        mapTypes: jt,
        value: bt,
        onChange: dt,
        showAll: Ct,
        disabled: Jt = !1,
        children: Vt
      } = tt;
      const {
        t: pt
      } = (0, Dt.J)();
      return (0, Qt.jsxs)("div", {
        className: qt()("BloxdForm MapTypeForm", {
          BasicOptions: !Ct
        }),
        children: [(0, Qt.jsx)("div", {
          className: "SectionTitle",
          children: pt("customLobby:mapType")
        }), (0, Qt.jsx)("div", {
          className: "SectionBody",
          children: jt.map((tt => Ct || (0, Kt.s)(tt) ? (0, Qt.jsx)("button", {
            type: "button",
            className: qt()("MapType", {
              Selected: bt === tt
            }),
            disabled: Jt,
            onClick: () => {
              dt(tt)
            },
            style: {
              "--background-image": `url(${Wt.q[tt]})`
            },
            children: Wt.m[tt]
          }, tt) : null))
        }), Vt]
      })
    }
  },
  5847: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Kt
    });
    var dt = bt(5798);
    const qt = "Air",
      Kt = Object.freeze(new dt.f(qt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  37744: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);