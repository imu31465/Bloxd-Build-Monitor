export const id = 234;
export const ids = [234];
export const modules = {
  37104: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CreateCustomLobby: () => Xt
    });
    ht(37111);
    var Lt = ht(6550),
      Rt = ht(64),
      At = ht(2084),
      bt = ht(1330),
      Ut = ht.n(bt),
      Gt = ht(5494),
      et = ht(1348),
      kt = ht(1429),
      mt = ht(2755),
      Tt = ht(1762),
      Ot = ht(37117),
      rt = ht(1418),
      ft = ht(118),
      Kt = ht(1847),
      it = ht(22),
      qt = ht(1766),
      ot = ht(723),
      It = ht(7264),
      Qt = ht(123),
      Yt = ht(752),
      Bt = ht(417),
      Dt = ht(7274),
      Mt = ht(1679),
      Ct = ht(37123),
      jt = ht(37125),
      lt = ht(1504);

    function Xt(tt) {
      var pt, ht, bt, Xt;
      let {
        gameNameWithVariation: st,
        close: dt,
        initialDefaultGamemode: Wt
      } = tt;
      const {
        t: ut
      } = (0, rt.A)(), Pt = (0, Kt.useNavigatePreserveSearch)(), [gt, Ft] = (0, Rt.useState)("Enter"), [nt, vt] = (0, Rt.useState)(""), Zt = Rt.useRef(null), yt = null === (pt = Qt.d[st]) || void 0 === pt ? void 0 : pt.showWorldsInsteadOfCustomLobbies, Nt = yt ? 1 : null === (ht = Qt.d[st]) || void 0 === ht ? void 0 : ht.customLobbyCustomSchematicLimit, [wt, xt] = (0, Rt.useState)(!yt);
      Wt || (Wt = "classic_creative" === st || "classic_creativeFlat" === st ? "creative" : "classic" === st ? "peaceful" : "survival");
      const Ht = {
        baseOptions: {
          gameNameWithVariation: yt ? "classic" : st,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === st ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      yt && (Ht.worldOptions = {
        defaultGamemode: Wt,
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
      const [Vt, ct] = (0, Rt.useState)(Ht), [zt, Et] = (0, Rt.useState)(null);

      function St(tt, pt) {
        ct({
          ...Vt,
          baseOptions: {
            ...Vt.baseOptions,
            [tt]: pt
          }
        })
      }

      function Jt(tt, pt) {
        ct({
          ...Vt,
          listedOptions: {
            ...Vt.listedOptions,
            [tt]: pt
          }
        })
      }

      function tp(tt, pt) {
        ct({
          ...Vt,
          worldOptions: {
            ...Vt.worldOptions,
            [tt]: pt
          }
        })
      }

      function pp(tt) {
        ct({
          ...Vt,
          mapOptions: {
            ...Vt.mapOptions,
            ...tt
          }
        })
      }(0, Rt.useEffect)((() => {
        mt.c.getNewStarterName().then((tt => {
          ct((pt => "" !== pt.baseOptions.name ? pt : {
            ...pt,
            baseOptions: {
              ...pt.baseOptions,
              name: tt
            }
          }))
        })).catch((tt => {
          console.error("Error getting new starter name:", tt)
        }))
      }), []), (0, Rt.useEffect)((() => {
        "customSchematic" === Vt.mapOptions.mapType && null === zt && (0, et.postJsonWithMetricsCookiesAndJsonResponse)(`${kt.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((tt => {
          Et(tt)
        }))
      }), [Vt.mapOptions.mapType, zt]);
      const hp = {
          tpRequests: {
            isEnabled: () => !Vt.worldOptions.disableTpRequests,
            RD: tt => {
              tp("disableTpRequests", !tt)
            }
          },
          spawnProtection: {
            isEnabled: () => Vt.worldOptions.spawnProtection,
            RD: tt => {
              tp("spawnProtection", tt)
            }
          },
          spawnReset: {
            isEnabled: () => Vt.worldOptions.enableSpawnReset,
            RD: tt => {
              tp("enableSpawnReset", tt)
            }
          },
          smpMarketplace: {
            isEnabled: () => Vt.worldOptions.enableSmpMarketplace,
            RD: tt => {
              tp("enableSmpMarketplace", tt)
            }
          },
          survivalGuns: {
            isEnabled: () => Vt.worldOptions.enableSurvivalGuns,
            RD: tt => {
              tp("enableSurvivalGuns", tt)
            }
          },
          fallDamage: {
            isEnabled: () => !Vt.worldOptions.disableFallDamage,
            RD: tt => {
              tp("disableFallDamage", !tt)
            }
          },
          dayNight: {
            isEnabled: () => Vt.worldOptions.enableDayNight,
            RD: tt => {
              tp("enableDayNight", tt)
            }
          }
        },
        Lp = "Enter" !== gt,
        Rp = (0, lt.jsx)(It.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== gt,
          children: (0, lt.jsx)(At.b, {
            domRef: Zt,
            onValueChange: (tt, pt) => {
              const ht = (0, Bt.jb)(tt);
              St("name", ht), Zt.current.value = ht
            },
            maxLength: Bt.M,
            defaultValue: Vt.baseOptions.name
          })
        });
      return (0, lt.jsxs)("div", {
        className: Ut()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === gt,
          AdvancedMode: wt
        }),
        children: ["Success" === gt && (0, lt.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, lt.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, lt.jsx)(Mt.e, {
              name: "check"
            }), (0, lt.jsx)(qt.e, {})]
          }), (0, lt.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, lt.jsx)(Tt.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, it.k)("worldCreation"), Pt((0, ft.e)(st, Vt.baseOptions.name))
              },
              children: ut("homePage:joinLobbyName", {
                lobbyName: Vt.baseOptions.name
              })
            })
          })]
        }), (0, lt.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, lt.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: ut(yt ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, lt.jsx)(jt.e, {
          locked: Lp,
          children: (0, lt.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!wt && Rp, wt && (0, lt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, lt.jsx)("div", {
                className: "SectionTitle",
                children: ut("customLobby:generalOptions")
              }), (0, lt.jsxs)("div", {
                className: "SectionBody",
                children: [Rp, (0, lt.jsx)(It.g, {
                  label: "customLobby:visibility",
                  circleInfoText: ut("customLobby:visibilityDescription"),
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(Gt.c, {
                    options: Lt.q.map((tt => ({
                      value: tt,
                      label: Lt.g[tt]
                    }))),
                    value: Vt.baseOptions.visibility,
                    onChange: tt => {
                      St("visibility", tt.value)
                    }
                  })
                })]
              })]
            }), yt && (0, lt.jsx)(Ct.c, {
              value: Vt.worldOptions.defaultGamemode,
              onChange: tt => {
                tp("defaultGamemode", tt)
              },
              showAll: wt,
              disabled: Lp
            }), (yt || !(0, ot.I)(Nt) && Nt > 0) && (0, lt.jsx)(Ct.e, {
              mapTypes: yt ? Lt.G : Lt.n,
              value: Vt.mapOptions.mapType,
              onChange: tt => {
                const pt = {
                  mapType: tt
                };
                "customSchematic" !== tt && (pt.schematicIdList = []), pp(pt)
              },
              showAll: wt,
              disabled: Lp,
              children: "customSchematic" === Vt.mapOptions.mapType && (0, lt.jsxs)(lt.Fragment, {
                children: [(0, lt.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [yt && ut("customLobby:selectWorldSchematic"), !yt && ut("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Nt
                  })]
                }), (0, lt.jsx)("div", {
                  className: Ut()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== gt
                  }),
                  children: (0, lt.jsx)(Ot.b, {
                    loading: null === zt,
                    schematics: null !== zt && void 0 !== zt ? zt : [],
                    onSchematicPicked: function(tt) {
                      const pt = Vt.mapOptions.schematicIdList;
                      if (pt.includes(tt.schematicId)) pp({
                        schematicIdList: pt.filter((pt => pt !== tt.schematicId))
                      });
                      else {
                        if (Nt && Vt.mapOptions.schematicIdList.length >= Nt) return;
                        pp({
                          schematicIdList: [...Vt.mapOptions.schematicIdList, tt.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Vt.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), wt && (0, lt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, lt.jsx)("div", {
                className: "SectionTitle",
                children: ut("customLobby:listedOptions")
              }), (0, lt.jsxs)("div", {
                className: "SectionBody",
                children: [(0, lt.jsx)(It.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(At.b, {
                    onValueChange: (tt, pt) => {
                      Jt("description", tt)
                    },
                    maxLength: 100,
                    defaultValue: Vt.listedOptions.description
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)("div", {
                    className: "OtherInput",
                    children: (0, lt.jsx)("input", {
                      type: "color",
                      value: Vt.listedOptions.color,
                      onChange: tt => {
                        Jt("color", tt.target.value)
                      }
                    })
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(At.b, {
                    onValueChange: (tt, pt) => {
                      Jt("emojis", tt)
                    },
                    maxLength: 6,
                    defaultValue: Vt.listedOptions.emojis
                  })
                })]
              })]
            }), wt && yt && (0, lt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, lt.jsx)("div", {
                className: "SectionTitle",
                children: ut("customLobby:advancedOptions")
              }), (0, lt.jsxs)("div", {
                className: "SectionBody",
                children: [(0, lt.jsx)(It.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(At.b, {
                    onValueChange: (tt, pt) => {
                      tp("worldGenSeed", tt)
                    },
                    maxLength: Bt.M
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(It.c, {
                    checked: Vt.worldOptions.disableProtectors,
                    setChecked: tt => {
                      tp("disableProtectors", tt)
                    }
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(It.c, {
                    checked: Vt.worldOptions.disableTribeCreation,
                    setChecked: tt => {
                      tp("disableTribeCreation", tt)
                    }
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)("input", {
                    type: "number",
                    max: Yt.H,
                    value: null !== (bt = Vt.worldOptions.voidDeathHeight) && void 0 !== bt ? bt : "",
                    onChange: tt => {
                      const pt = parseInt(tt.target.value);
                      tp("voidDeathHeight", isNaN(pt) ? null : pt)
                    }
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(It.c, {
                    checked: Vt.worldOptions.disableLobbySpawn,
                    setChecked: tt => {
                      tp("disableLobbySpawn", tt)
                    }
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)("input", {
                    type: "number",
                    min: Yt.O,
                    max: Yt.I,
                    value: null !== (Xt = Vt.worldOptions.worldBorder) && void 0 !== Xt ? Xt : "",
                    onChange: tt => {
                      const pt = parseInt(tt.target.value);
                      tp("worldBorder", isNaN(pt) ? null : pt)
                    }
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(It.c, {
                    checked: Vt.worldOptions.disableMobs,
                    setChecked: tt => {
                      tp("disableMobs", tt)
                    }
                  })
                }), (0, lt.jsx)(It.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== gt,
                  children: (0, lt.jsx)(It.c, {
                    checked: !0 === Vt.worldOptions.disableReplays,
                    setChecked: tt => {
                      tp("disableReplays", tt)
                    }
                  })
                })]
              })]
            }), yt && (0, lt.jsx)(Dt.b, {
              callbacks: hp,
              disabled: "Enter" !== gt,
              advancedMode: wt
            })]
          })
        }), (0, lt.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, lt.jsx)(Tt.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== gt,
            onClick: () => {
              !async function() {
                if ("Enter" === gt) {
                  Ft("Loading"), vt("");
                  try {
                    await mt.c.createCustomLobby(Vt), Ft("Success")
                  } catch (tt) {
                    vt(tt.message), console.error(tt.message), Ft("Enter")
                  }
                }
              }()
            },
            children: ut("general:create")
          }), yt && (0, lt.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Lp || void 0,
            children: (0, lt.jsx)(It.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: Lp,
              onLabelClick: () => {
                xt(!wt)
              },
              children: (0, lt.jsx)(It.c, {
                checked: wt,
                setChecked: xt
              })
            })
          }), nt && (0, lt.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: nt
          })]
        })]
      })
    }
  },
  37125: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Gt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(6501),
      Ut = ht(1504);

    function Gt(tt) {
      let {
        locked: pt,
        children: ht
      } = tt;
      const Lt = (0, At.useRef)(null),
        Gt = (0, bt.e)(Lt, "y");
      return (0, Ut.jsx)("div", {
        ref: Lt,
        className: Rt()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Gt.before,
          CreateCustomLobbyBodyMoreBelow: Gt.after
        }),
        "data-pad-ignore": pt || void 0,
        children: ht
      })
    }
  },
  37117: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => Tt
    });
    var Lt = ht(64),
      Rt = ht(1631),
      At = ht(1418),
      bt = ht(1771),
      Ut = ht(5911),
      Gt = ht(7258),
      et = ht(1504);

    function kt(tt) {
      let {
        loading: pt,
        schematics: ht,
        onSchematicPicked: Lt,
        selectedSchematicIdList: Rt = [],
        disableAutoExport: Gt
      } = tt;
      const {
        t: kt
      } = (0, At.A)();
      return (0, et.jsxs)("div", {
        className: "SchematicList",
        children: [pt && (0, et.jsx)(bt.b, {}), !pt && 0 === ht.length && (0, et.jsx)("div", {
          className: "NoSchematicsText",
          children: kt("worldBuilder:noSavedSchematic")
        }), !pt && ht.map((tt => (0, et.jsx)(Ut.g, {
          source: {
            type: "schematic",
            schematic: tt
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Lt(tt)
          },
          isSelected: Rt.includes(tt.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: tt.isAutoExported && Gt,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, tt.schematicId)))]
      })
    }

    function mt(tt) {
      let {
        ownedSchematics: pt,
        currentWorldSchematicId: ht,
        onClose: Rt
      } = tt;
      const {
        t: bt
      } = (0, At.A)(), [Ut, mt] = (0, Lt.useState)(null);
      return (0, et.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ut && (0, et.jsxs)(et.Fragment, {
          children: [(0, et.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: bt("worldBuilder:schematicList")
          }), (0, et.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bt("worldBuilder:clickSchematicForOptions")
          }), (0, et.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, et.jsx)(kt, {
              loading: !1,
              schematics: pt,
              onSchematicPicked: tt => {
                mt(tt)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Ut && (0, et.jsx)(Gt.h, {
          schematic: Ut,
          inSourceWorld: Ut.schematicId === ht,
          onSchematicUpdate: tt => {
            mt(tt)
          },
          onClose: () => {
            mt(null), Rt()
          }
        })]
      })
    }

    function Tt(tt) {
      let {
        ownedSchematics: pt,
        currentWorldSchematicId: ht,
        onClose: Lt
      } = tt;
      Rt.NotificationProvider.showCustomPopup({
        body: tt => (0, et.jsx)(mt, {
          ownedSchematics: pt,
          currentWorldSchematicId: ht,
          onClose: tt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Lt,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37123: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      e: () => kt
    });
    ht(64);
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(6550),
      bt = ht(424),
      Ut = ht(1418),
      Gt = ht(1504);

    function et(tt) {
      let {
        value: pt,
        onChange: ht,
        showAll: Lt,
        disabled: et = !1
      } = tt;
      const {
        t: kt
      } = (0, Ut.A)();
      return (0, Gt.jsxs)("div", {
        className: Rt()("BloxdForm GamemodeForm", {
          BasicOptions: !Lt
        }),
        children: [(0, Gt.jsx)("div", {
          className: "SectionTitle",
          children: kt("classic:defaultGamemode")
        }), (0, Gt.jsx)("div", {
          className: "SectionBody",
          children: At.F.map((tt => Lt || (0, At.x)(tt) ? (0, Gt.jsx)("button", {
            type: "button",
            className: Rt()("WorldGamemode", {
              Selected: pt === tt
            }),
            disabled: et,
            onClick: () => {
              ht(tt)
            },
            style: {
              "--background-image": `url(${bt.x[tt]})`
            },
            children: bt.u[tt]
          }, tt) : null))
        })]
      })
    }

    function kt(tt) {
      let {
        mapTypes: pt,
        value: ht,
        onChange: Lt,
        showAll: et,
        disabled: kt = !1,
        children: mt
      } = tt;
      const {
        t: Tt
      } = (0, Ut.A)();
      return (0, Gt.jsxs)("div", {
        className: Rt()("BloxdForm MapTypeForm", {
          BasicOptions: !et
        }),
        children: [(0, Gt.jsx)("div", {
          className: "SectionTitle",
          children: Tt("customLobby:mapType")
        }), (0, Gt.jsx)("div", {
          className: "SectionBody",
          children: pt.map((tt => et || (0, At.y)(tt) ? (0, Gt.jsx)("button", {
            type: "button",
            className: Rt()("MapType", {
              Selected: ht === tt
            }),
            disabled: kt,
            onClick: () => {
              Lt(tt)
            },
            style: {
              "--background-image": `url(${bt.n[tt]})`
            },
            children: bt.k[tt]
          }, tt) : null))
        }), mt]
      })
    }
  },
  37111: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);