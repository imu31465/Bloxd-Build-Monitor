export const id = 255;
export const ids = [255];
export const modules = {
  38691: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CreateCustomLobby: () => bx
    });
    Ox(38699);
    var rx = Ox(5712),
      Kx = Ox(64),
      hx = Ox(2027),
      cx = Ox(1271),
      Jx = Ox.n(cx),
      tx = Ox(4623),
      Sx = Ox(1294),
      Dx = Ox(1373),
      ox = Ox(5676),
      ix = Ox(1778),
      Xx = Ox(38701),
      Ix = Ox(1360),
      jx = Ox(1622),
      Nx = Ox(1844),
      Ax = Ox(17),
      fx = Ox(1781),
      Tx = Ox(730),
      ax = Ox(6113),
      Px = Ox(941),
      zx = Ox(1419),
      Wx = Ox(1399),
      Yx = Ox(6122),
      Fx = Ox(1641),
      ux = Ox(38709),
      dx = Ox(38711),
      Gx = Ox(1484);

    function bx(xx) {
      var Hx, Ox, cx, bx;
      let {
        gameNameWithVariation: Mx,
        close: Qx,
        initialDefaultGamemode: mx
      } = xx;
      const {
        t: sx
      } = (0, Ix.D)(), nx = (0, Nx.useNavigatePreserveSearch)(), [lx, ex] = (0, Kx.useState)("Enter"), [px, Ex] = (0, Kx.useState)(""), Rx = Kx.useRef(null), Ux = null === (Hx = Px.e[Mx]) || void 0 === Hx ? void 0 : Hx.showWorldsInsteadOfCustomLobbies, qx = Ux ? 1 : null === (Ox = Px.e[Mx]) || void 0 === Ox ? void 0 : Ox.customLobbyCustomSchematicLimit, [Lx, Vx] = (0, Kx.useState)(!Ux);
      mx || (mx = "classic_creative" === Mx || "classic_creativeFlat" === Mx ? "creative" : "classic" === Mx ? "peaceful" : "survival");
      const wx = {
        baseOptions: {
          gameNameWithVariation: Ux ? "classic" : Mx,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Mx ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Ux && (wx.worldOptions = {
        defaultGamemode: mx,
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
      const [Bx, Zx] = (0, Kx.useState)(wx), [gx, Cx] = (0, Kx.useState)(null);

      function kx(xx, Hx) {
        Zx({
          ...Bx,
          baseOptions: {
            ...Bx.baseOptions,
            [xx]: Hx
          }
        })
      }

      function yx(xx, Hx) {
        Zx({
          ...Bx,
          listedOptions: {
            ...Bx.listedOptions,
            [xx]: Hx
          }
        })
      }

      function vx(xx, Hx) {
        Zx({
          ...Bx,
          worldOptions: {
            ...Bx.worldOptions,
            [xx]: Hx
          }
        })
      }

      function xH(xx) {
        Zx({
          ...Bx,
          mapOptions: {
            ...Bx.mapOptions,
            ...xx
          }
        })
      }(0, Kx.useEffect)((() => {
        ox.d.getNewStarterName().then((xx => {
          Zx((Hx => "" !== Hx.baseOptions.name ? Hx : {
            ...Hx,
            baseOptions: {
              ...Hx.baseOptions,
              name: xx
            }
          }))
        })).catch((xx => {
          console.error("Error getting new starter name:", xx)
        }))
      }), []), (0, Kx.useEffect)((() => {
        "customSchematic" === Bx.mapOptions.mapType && null === gx && (0, Sx.postJsonWithMetricsCookiesAndJsonResponse)(`${Dx.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((xx => {
          Cx(xx)
        }))
      }), [Bx.mapOptions.mapType, gx]);
      const HH = {
          tpRequests: {
            isEnabled: () => !Bx.worldOptions.disableTpRequests,
            aY: xx => {
              vx("disableTpRequests", !xx)
            }
          },
          spawnProtection: {
            isEnabled: () => Bx.worldOptions.spawnProtection,
            aY: xx => {
              vx("spawnProtection", xx)
            }
          },
          spawnReset: {
            isEnabled: () => Bx.worldOptions.enableSpawnReset,
            aY: xx => {
              vx("enableSpawnReset", xx)
            }
          },
          smpMarketplace: {
            isEnabled: () => Bx.worldOptions.enableSmpMarketplace,
            aY: xx => {
              vx("enableSmpMarketplace", xx)
            }
          },
          survivalGuns: {
            isEnabled: () => Bx.worldOptions.enableSurvivalGuns,
            aY: xx => {
              vx("enableSurvivalGuns", xx)
            }
          },
          fallDamage: {
            isEnabled: () => !Bx.worldOptions.disableFallDamage,
            aY: xx => {
              vx("disableFallDamage", !xx)
            }
          },
          dayNight: {
            isEnabled: () => Bx.worldOptions.enableDayNight,
            aY: xx => {
              vx("enableDayNight", xx)
            }
          }
        },
        OH = "Enter" !== lx,
        rH = (0, Gx.jsx)(ax.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== lx,
          children: (0, Gx.jsx)(hx.b, {
            domRef: Rx,
            onValueChange: (xx, Hx) => {
              const Ox = (0, Wx.nb)(xx);
              kx("name", Ox), Rx.current.value = Ox
            },
            maxLength: Wx.L,
            defaultValue: Bx.baseOptions.name
          })
        });
      return (0, Gx.jsxs)("div", {
        className: Jx()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === lx,
          AdvancedMode: Lx
        }),
        children: ["Success" === lx && (0, Gx.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Gx.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Gx.jsx)(Fx.e, {
              name: "check"
            }), (0, Gx.jsx)(fx.b, {})]
          }), (0, Gx.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Gx.jsx)(ix.l, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Ax.j)("worldCreation"), nx((0, jx.d)(Mx, Bx.baseOptions.name))
              },
              children: sx("homePage:joinLobbyName", {
                lobbyName: Bx.baseOptions.name
              })
            })
          })]
        }), (0, Gx.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Gx.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: sx(Ux ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Gx.jsx)(dx.e, {
          locked: OH,
          children: (0, Gx.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Lx && rH, Lx && (0, Gx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Gx.jsx)("div", {
                className: "SectionTitle",
                children: sx("customLobby:generalOptions")
              }), (0, Gx.jsxs)("div", {
                className: "SectionBody",
                children: [rH, (0, Gx.jsx)(ax.g, {
                  label: "customLobby:visibility",
                  circleInfoText: sx("customLobby:visibilityDescription"),
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(tx.e, {
                    options: rx.r.map((xx => ({
                      value: xx,
                      label: rx.e[xx]
                    }))),
                    value: Bx.baseOptions.visibility,
                    onChange: xx => {
                      kx("visibility", xx.value)
                    }
                  })
                })]
              })]
            }), Ux && (0, Gx.jsx)(ux.c, {
              value: Bx.worldOptions.defaultGamemode,
              onChange: xx => {
                vx("defaultGamemode", xx)
              },
              showAll: Lx,
              disabled: OH
            }), (Ux || !(0, Tx.O)(qx) && qx > 0) && (0, Gx.jsx)(ux.g, {
              mapTypes: Ux ? rx.G : rx.n,
              value: Bx.mapOptions.mapType,
              onChange: xx => {
                const Hx = {
                  mapType: xx
                };
                "customSchematic" !== xx && (Hx.schematicIdList = []), xH(Hx)
              },
              showAll: Lx,
              disabled: OH,
              children: "customSchematic" === Bx.mapOptions.mapType && (0, Gx.jsxs)(Gx.Fragment, {
                children: [(0, Gx.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Ux && sx("customLobby:selectWorldSchematic"), !Ux && sx("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: qx
                  })]
                }), (0, Gx.jsx)("div", {
                  className: Jx()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== lx
                  }),
                  children: (0, Gx.jsx)(Xx.c, {
                    loading: null === gx,
                    schematics: null !== gx && void 0 !== gx ? gx : [],
                    onSchematicPicked: function(xx) {
                      const Hx = Bx.mapOptions.schematicIdList;
                      if (Hx.includes(xx.schematicId)) xH({
                        schematicIdList: Hx.filter((Hx => Hx !== xx.schematicId))
                      });
                      else {
                        if (qx && Bx.mapOptions.schematicIdList.length >= qx) return;
                        xH({
                          schematicIdList: [...Bx.mapOptions.schematicIdList, xx.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Bx.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Lx && (0, Gx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Gx.jsx)("div", {
                className: "SectionTitle",
                children: sx("customLobby:listedOptions")
              }), (0, Gx.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Gx.jsx)(ax.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(hx.b, {
                    onValueChange: (xx, Hx) => {
                      yx("description", xx)
                    },
                    maxLength: 100,
                    defaultValue: Bx.listedOptions.description
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Gx.jsx)("input", {
                      type: "color",
                      value: Bx.listedOptions.color,
                      onChange: xx => {
                        yx("color", xx.target.value)
                      }
                    })
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(hx.b, {
                    onValueChange: (xx, Hx) => {
                      yx("emojis", xx)
                    },
                    maxLength: 6,
                    defaultValue: Bx.listedOptions.emojis
                  })
                })]
              })]
            }), Lx && Ux && (0, Gx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Gx.jsx)("div", {
                className: "SectionTitle",
                children: sx("customLobby:advancedOptions")
              }), (0, Gx.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Gx.jsx)(ax.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(hx.b, {
                    onValueChange: (xx, Hx) => {
                      vx("worldGenSeed", xx)
                    },
                    maxLength: Wx.L
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(ax.c, {
                    checked: Bx.worldOptions.disableProtectors,
                    setChecked: xx => {
                      vx("disableProtectors", xx)
                    }
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(ax.c, {
                    checked: Bx.worldOptions.disableTribeCreation,
                    setChecked: xx => {
                      vx("disableTribeCreation", xx)
                    }
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)("input", {
                    type: "number",
                    max: zx.K,
                    value: null !== (cx = Bx.worldOptions.voidDeathHeight) && void 0 !== cx ? cx : "",
                    onChange: xx => {
                      const Hx = parseInt(xx.target.value);
                      vx("voidDeathHeight", isNaN(Hx) ? null : Hx)
                    }
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(ax.c, {
                    checked: Bx.worldOptions.disableLobbySpawn,
                    setChecked: xx => {
                      vx("disableLobbySpawn", xx)
                    }
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)("input", {
                    type: "number",
                    min: zx.U,
                    max: zx.N,
                    value: null !== (bx = Bx.worldOptions.worldBorder) && void 0 !== bx ? bx : "",
                    onChange: xx => {
                      const Hx = parseInt(xx.target.value);
                      vx("worldBorder", isNaN(Hx) ? null : Hx)
                    }
                  })
                }), (0, Gx.jsx)(ax.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== lx,
                  children: (0, Gx.jsx)(ax.c, {
                    checked: Bx.worldOptions.disableMobs,
                    setChecked: xx => {
                      vx("disableMobs", xx)
                    }
                  })
                })]
              })]
            }), Ux && (0, Gx.jsx)(Yx.e, {
              callbacks: HH,
              disabled: "Enter" !== lx,
              advancedMode: Lx
            })]
          })
        }), (0, Gx.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Gx.jsx)(ix.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== lx,
            onClick: () => {
              !async function() {
                if ("Enter" === lx) {
                  ex("Loading"), Ex("");
                  try {
                    await ox.d.createCustomLobby(Bx), ex("Success")
                  } catch (xx) {
                    Ex(xx.message), console.error(xx.message), ex("Enter")
                  }
                }
              }()
            },
            children: sx("general:create")
          }), Ux && (0, Gx.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": OH || void 0,
            children: (0, Gx.jsx)(ax.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: OH,
              onLabelClick: () => {
                Vx(!Lx)
              },
              children: (0, Gx.jsx)(ax.c, {
                checked: Lx,
                setChecked: Vx
              })
            })
          }), px && (0, Gx.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: px
          })]
        })]
      })
    }
  },
  38711: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(64),
      cx = Ox(5664),
      Jx = Ox(1484);

    function tx(xx) {
      let {
        locked: Hx,
        children: Ox
      } = xx;
      const rx = (0, hx.useRef)(null),
        tx = (0, cx.d)(rx, "y");
      return (0, Jx.jsx)("div", {
        ref: rx,
        className: Kx()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: tx.before,
          CreateCustomLobbyBodyMoreBelow: tx.after
        }),
        "data-pad-ignore": Hx || void 0,
        children: Ox
      })
    }
  },
  38701: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      d: () => ix
    });
    var rx = Ox(64),
      Kx = Ox(1662),
      hx = Ox(1360),
      cx = Ox(1636),
      Jx = Ox(5064),
      tx = Ox(6107),
      Sx = Ox(1484);

    function Dx(xx) {
      let {
        loading: Hx,
        schematics: Ox,
        onSchematicPicked: rx,
        selectedSchematicIdList: Kx = [],
        disableAutoExport: tx
      } = xx;
      const {
        t: Dx
      } = (0, hx.D)();
      return (0, Sx.jsxs)("div", {
        className: "SchematicList",
        children: [Hx && (0, Sx.jsx)(cx.c, {}), !Hx && 0 === Ox.length && (0, Sx.jsx)("div", {
          className: "NoSchematicsText",
          children: Dx("worldBuilder:noSavedSchematic")
        }), !Hx && Ox.map((xx => (0, Sx.jsx)(Jx.f, {
          source: {
            type: "schematic",
            schematic: xx
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            rx(xx)
          },
          isSelected: Kx.includes(xx.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: xx.isAutoExported && tx,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, xx.schematicId)))]
      })
    }

    function ox(xx) {
      let {
        ownedSchematics: Hx,
        currentWorldSchematicId: Ox,
        onClose: Kx
      } = xx;
      const {
        t: cx
      } = (0, hx.D)(), [Jx, ox] = (0, rx.useState)(null);
      return (0, Sx.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Jx && (0, Sx.jsxs)(Sx.Fragment, {
          children: [(0, Sx.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: cx("worldBuilder:schematicList")
          }), (0, Sx.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: cx("worldBuilder:clickSchematicForOptions")
          }), (0, Sx.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Sx.jsx)(Dx, {
              loading: !1,
              schematics: Hx,
              onSchematicPicked: xx => {
                ox(xx)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Jx && (0, Sx.jsx)(tx.h, {
          schematic: Jx,
          inSourceWorld: Jx.schematicId === Ox,
          onSchematicUpdate: xx => {
            ox(xx)
          },
          onClose: () => {
            ox(null), Kx()
          }
        })]
      })
    }

    function ix(xx) {
      let {
        ownedSchematics: Hx,
        currentWorldSchematicId: Ox,
        onClose: rx
      } = xx;
      Kx.NotificationProvider.showCustomPopup({
        body: xx => (0, Sx.jsx)(ox, {
          ownedSchematics: Hx,
          currentWorldSchematicId: Ox,
          onClose: xx
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: rx,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38709: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      g: () => Dx
    });
    Ox(64);
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(5712),
      cx = Ox(390),
      Jx = Ox(1360),
      tx = Ox(1484);

    function Sx(xx) {
      let {
        value: Hx,
        onChange: Ox,
        showAll: rx,
        disabled: Sx = !1
      } = xx;
      const {
        t: Dx
      } = (0, Jx.D)();
      return (0, tx.jsxs)("div", {
        className: Kx()("BloxdForm GamemodeForm", {
          BasicOptions: !rx
        }),
        children: [(0, tx.jsx)("div", {
          className: "SectionTitle",
          children: Dx("classic:defaultGamemode")
        }), (0, tx.jsx)("div", {
          className: "SectionBody",
          children: hx.C.map((xx => rx || (0, hx.u)(xx) ? (0, tx.jsx)("button", {
            type: "button",
            className: Kx()("WorldGamemode", {
              Selected: Hx === xx
            }),
            disabled: Sx,
            onClick: () => {
              Ox(xx)
            },
            style: {
              "--background-image": `url(${cx.u[xx]})`
            },
            children: cx.s[xx]
          }, xx) : null))
        })]
      })
    }

    function Dx(xx) {
      let {
        mapTypes: Hx,
        value: Ox,
        onChange: rx,
        showAll: Sx,
        disabled: Dx = !1,
        children: ox
      } = xx;
      const {
        t: ix
      } = (0, Jx.D)();
      return (0, tx.jsxs)("div", {
        className: Kx()("BloxdForm MapTypeForm", {
          BasicOptions: !Sx
        }),
        children: [(0, tx.jsx)("div", {
          className: "SectionTitle",
          children: ix("customLobby:mapType")
        }), (0, tx.jsx)("div", {
          className: "SectionBody",
          children: Hx.map((xx => Sx || (0, hx.y)(xx) ? (0, tx.jsx)("button", {
            type: "button",
            className: Kx()("MapType", {
              Selected: Ox === xx
            }),
            disabled: Dx,
            onClick: () => {
              rx(xx)
            },
            style: {
              "--background-image": `url(${cx.j[xx]})`
            },
            children: cx.g[xx]
          }, xx) : null))
        }), ox]
      })
    }
  },
  38699: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);