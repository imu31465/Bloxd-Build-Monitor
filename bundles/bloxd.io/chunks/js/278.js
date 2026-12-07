export const id = 278;
export const ids = [278];
export const modules = {
  39644: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CreateCustomLobby: () => Bx
    });
    gx(39648);
    var Zx = gx(6198),
      Px = gx(74),
      Ux = gx(2074),
      bx = gx(1352),
      Fx = gx.n(bx),
      fx = gx(5152),
      zx = gx(1376),
      kx = gx(1444),
      sx = gx(6167),
      ax = gx(1770),
      wx = gx(39651),
      Nx = gx(1429),
      lx = gx(133),
      Ix = gx(1844),
      cx = gx(24),
      vx = gx(1777),
      dx = gx(757),
      Yx = gx(6967),
      qx = gx(135),
      hx = gx(792),
      nx = gx(462),
      ox = gx(6980),
      Lx = gx(1693),
      Tx = gx(39654),
      Cx = gx(39658),
      Hx = gx(1526);

    function Bx(xx) {
      var px, gx, bx, Bx;
      let {
        gameNameWithVariation: ex,
        close: Xx,
        initialDefaultGamemode: yx
      } = xx;
      const {
        t: Dx
      } = (0, Nx.D)(), Jx = (0, Ix.useNavigatePreserveSearch)(), [Qx, Kx] = (0, Px.useState)("Enter"), [Wx, tx] = (0, Px.useState)(""), Ox = Px.useRef(null), Vx = null === (px = qx.d[ex]) || void 0 === px ? void 0 : px.showWorldsInsteadOfCustomLobbies, Mx = Vx ? 1 : null === (gx = qx.d[ex]) || void 0 === gx ? void 0 : gx.customLobbyCustomSchematicLimit, [Gx, Sx] = (0, Px.useState)(!Vx);
      yx || (yx = "classic_creative" === ex || "classic_creativeFlat" === ex ? "creative" : "classic" === ex ? "peaceful" : "survival");
      const ux = {
        baseOptions: {
          gameNameWithVariation: Vx ? "classic" : ex,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === ex ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Vx && (ux.worldOptions = {
        defaultGamemode: yx,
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
      const [ix, rx] = (0, Px.useState)(ux), [mx, Ex] = (0, Px.useState)(null);

      function jx(xx, px) {
        rx({
          ...ix,
          baseOptions: {
            ...ix.baseOptions,
            [xx]: px
          }
        })
      }

      function Rx(xx, px) {
        rx({
          ...ix,
          listedOptions: {
            ...ix.listedOptions,
            [xx]: px
          }
        })
      }

      function Ax(xx, px) {
        rx({
          ...ix,
          worldOptions: {
            ...ix.worldOptions,
            [xx]: px
          }
        })
      }

      function xp(xx) {
        rx({
          ...ix,
          mapOptions: {
            ...ix.mapOptions,
            ...xx
          }
        })
      }(0, Px.useEffect)((() => {
        sx.b.getNewStarterName().then((xx => {
          rx((px => "" !== px.baseOptions.name ? px : {
            ...px,
            baseOptions: {
              ...px.baseOptions,
              name: xx
            }
          }))
        })).catch((xx => {
          console.error("Error getting new starter name:", xx)
        }))
      }), []), (0, Px.useEffect)((() => {
        "customSchematic" === ix.mapOptions.mapType && null === mx && (0, zx.postJsonWithMetricsCookiesAndJsonResponse)(`${kx.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((xx => {
          Ex(xx)
        }))
      }), [ix.mapOptions.mapType, mx]);
      const pp = {
          tpRequests: {
            isEnabled: () => !ix.worldOptions.disableTpRequests,
            pT: xx => {
              Ax("disableTpRequests", !xx)
            }
          },
          spawnProtection: {
            isEnabled: () => ix.worldOptions.spawnProtection,
            pT: xx => {
              Ax("spawnProtection", xx)
            }
          },
          spawnReset: {
            isEnabled: () => ix.worldOptions.enableSpawnReset,
            pT: xx => {
              Ax("enableSpawnReset", xx)
            }
          },
          smpMarketplace: {
            isEnabled: () => ix.worldOptions.enableSmpMarketplace,
            pT: xx => {
              Ax("enableSmpMarketplace", xx)
            }
          },
          survivalGuns: {
            isEnabled: () => ix.worldOptions.enableSurvivalGuns,
            pT: xx => {
              Ax("enableSurvivalGuns", xx)
            }
          },
          fallDamage: {
            isEnabled: () => !ix.worldOptions.disableFallDamage,
            pT: xx => {
              Ax("disableFallDamage", !xx)
            }
          },
          dayNight: {
            isEnabled: () => ix.worldOptions.enableDayNight,
            pT: xx => {
              Ax("enableDayNight", xx)
            }
          }
        },
        gp = "Enter" !== Qx,
        Zp = (0, Hx.jsx)(Yx.i, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Qx,
          children: (0, Hx.jsx)(Ux.d, {
            domRef: Ox,
            onValueChange: (xx, px) => {
              const gx = (0, nx.vb)(xx);
              jx("name", gx), Ox.current.value = gx
            },
            maxLength: nx.R,
            defaultValue: ix.baseOptions.name
          })
        });
      return (0, Hx.jsxs)("div", {
        className: Fx()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Qx,
          AdvancedMode: Gx
        }),
        children: ["Success" === Qx && (0, Hx.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Hx.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Hx.jsx)(Lx.b, {
              name: "check"
            }), (0, Hx.jsx)(vx.d, {})]
          }), (0, Hx.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Hx.jsx)(ax.p, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, cx.l)("worldCreation"), Jx((0, lx.b)(ex, ix.baseOptions.name))
              },
              children: Dx("homePage:joinLobbyName", {
                lobbyName: ix.baseOptions.name
              })
            })
          })]
        }), (0, Hx.jsx)("div", {
          className: "CreateCustomLobbyTitleContainer",
          children: (0, Hx.jsx)("div", {
            className: "CreateCustomLobbyTitle",
            children: Dx(Vx ? "homePage:createWorld" : "homePage:createCustomLobby")
          })
        }), (0, Hx.jsx)(Cx.c, {
          locked: gp,
          children: (0, Hx.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Gx && Zp, Gx && (0, Hx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hx.jsx)("div", {
                className: "SectionTitle",
                children: Dx("customLobby:generalOptions")
              }), (0, Hx.jsxs)("div", {
                className: "SectionBody",
                children: [Zp, (0, Hx.jsx)(Yx.i, {
                  label: "customLobby:visibility",
                  circleInfoText: Dx("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(fx.e, {
                    options: Zx.x.map((xx => ({
                      value: xx,
                      label: Zx.i[xx]
                    }))),
                    value: ix.baseOptions.visibility,
                    onChange: xx => {
                      jx("visibility", xx.value)
                    }
                  })
                })]
              })]
            }), Vx && (0, Hx.jsx)(Tx.b, {
              value: ix.worldOptions.defaultGamemode,
              onChange: xx => {
                Ax("defaultGamemode", xx)
              },
              showAll: Gx,
              disabled: gp
            }), (Vx || !(0, dx.P)(Mx) && Mx > 0) && (0, Hx.jsx)(Tx.e, {
              mapTypes: Vx ? Zx.M : Zx.u,
              value: ix.mapOptions.mapType,
              onChange: xx => {
                const px = {
                  mapType: xx
                };
                "customSchematic" !== xx && (px.schematicIdList = []), xp(px)
              },
              showAll: Gx,
              disabled: gp,
              children: "customSchematic" === ix.mapOptions.mapType && (0, Hx.jsxs)(Hx.Fragment, {
                children: [(0, Hx.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Vx && Dx("customLobby:selectWorldSchematic"), !Vx && Dx("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Mx
                  })]
                }), (0, Hx.jsx)("div", {
                  className: Fx()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Qx
                  }),
                  children: (0, Hx.jsx)(wx.c, {
                    loading: null === mx,
                    schematics: null !== mx && void 0 !== mx ? mx : [],
                    onSchematicPicked: function(xx) {
                      const px = ix.mapOptions.schematicIdList;
                      if (px.includes(xx.schematicId)) xp({
                        schematicIdList: px.filter((px => px !== xx.schematicId))
                      });
                      else {
                        if (Mx && ix.mapOptions.schematicIdList.length >= Mx) return;
                        xp({
                          schematicIdList: [...ix.mapOptions.schematicIdList, xx.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ix.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Gx && (0, Hx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hx.jsx)("div", {
                className: "SectionTitle",
                children: Dx("customLobby:listedOptions")
              }), (0, Hx.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Hx.jsx)(Yx.i, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Ux.d, {
                    onValueChange: (xx, px) => {
                      Rx("description", xx)
                    },
                    maxLength: 100,
                    defaultValue: ix.listedOptions.description
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)("div", {
                    className: "OtherInput",
                    children: (0, Hx.jsx)("input", {
                      type: "color",
                      value: ix.listedOptions.color,
                      onChange: xx => {
                        Rx("color", xx.target.value)
                      }
                    })
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Ux.d, {
                    onValueChange: (xx, px) => {
                      Rx("emojis", xx)
                    },
                    maxLength: 6,
                    defaultValue: ix.listedOptions.emojis
                  })
                })]
              })]
            }), Gx && Vx && (0, Hx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Hx.jsx)("div", {
                className: "SectionTitle",
                children: Dx("customLobby:advancedOptions")
              }), (0, Hx.jsxs)("div", {
                className: "SectionBody",
                children: [(0, Hx.jsx)(Yx.i, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Ux.d, {
                    onValueChange: (xx, px) => {
                      Ax("worldGenSeed", xx)
                    },
                    maxLength: nx.R
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Yx.e, {
                    checked: ix.worldOptions.disableProtectors,
                    setChecked: xx => {
                      Ax("disableProtectors", xx)
                    }
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Yx.e, {
                    checked: ix.worldOptions.disableTribeCreation,
                    setChecked: xx => {
                      Ax("disableTribeCreation", xx)
                    }
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)("input", {
                    type: "number",
                    max: hx.y,
                    value: null !== (bx = ix.worldOptions.voidDeathHeight) && void 0 !== bx ? bx : "",
                    onChange: xx => {
                      const px = parseInt(xx.target.value);
                      Ax("voidDeathHeight", isNaN(px) ? null : px)
                    }
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Yx.e, {
                    checked: ix.worldOptions.disableLobbySpawn,
                    setChecked: xx => {
                      Ax("disableLobbySpawn", xx)
                    }
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)("input", {
                    type: "number",
                    min: hx.G,
                    max: hx.B,
                    value: null !== (Bx = ix.worldOptions.worldBorder) && void 0 !== Bx ? Bx : "",
                    onChange: xx => {
                      const px = parseInt(xx.target.value);
                      Ax("worldBorder", isNaN(px) ? null : px)
                    }
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Yx.e, {
                    checked: ix.worldOptions.disableMobs,
                    setChecked: xx => {
                      Ax("disableMobs", xx)
                    }
                  })
                }), (0, Hx.jsx)(Yx.i, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Qx,
                  children: (0, Hx.jsx)(Yx.e, {
                    checked: !0 === ix.worldOptions.disableReplays,
                    setChecked: xx => {
                      Ax("disableReplays", xx)
                    }
                  })
                })]
              })]
            }), Vx && (0, Hx.jsx)(ox.d, {
              callbacks: pp,
              disabled: "Enter" !== Qx,
              advancedMode: Gx
            })]
          })
        }), (0, Hx.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Hx.jsx)(ax.p, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Qx,
            onClick: () => {
              !async function() {
                if ("Enter" === Qx) {
                  Kx("Loading"), tx("");
                  try {
                    await sx.b.createCustomLobby(ix), Kx("Success")
                  } catch (xx) {
                    tx(xx.message), console.error(xx.message), Kx("Enter")
                  }
                }
              }()
            },
            children: Dx("general:create")
          }), Vx && (0, Hx.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": gp || void 0,
            children: (0, Hx.jsx)(Yx.i, {
              label: "customLobby:showAdvancedOptions",
              disabled: gp,
              onLabelClick: () => {
                Sx(!Gx)
              },
              children: (0, Hx.jsx)(Yx.e, {
                checked: Gx,
                setChecked: Sx
              })
            })
          }), Wx && (0, Hx.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Wx
          })]
        })]
      })
    }
  },
  39658: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(6160),
      Fx = gx(1526);

    function fx(xx) {
      let {
        locked: px,
        children: gx
      } = xx;
      const Zx = (0, Ux.useRef)(null),
        fx = (0, bx.f)(Zx, "y");
      return (0, Fx.jsx)("div", {
        ref: Zx,
        className: Px()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fx.before,
          CreateCustomLobbyBodyMoreBelow: fx.after
        }),
        "data-pad-ignore": px || void 0,
        children: gx
      })
    }
  },
  39651: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      e: () => ax
    });
    var Zx = gx(74),
      Px = gx(1648),
      Ux = gx(1429),
      bx = gx(1780),
      Fx = gx(5580),
      fx = gx(6961),
      zx = gx(1526);

    function kx(xx) {
      let {
        loading: px,
        schematics: gx,
        onSchematicPicked: Zx,
        selectedSchematicIdList: Px = [],
        disableAutoExport: fx
      } = xx;
      const {
        t: kx
      } = (0, Ux.D)();
      return (0, zx.jsxs)("div", {
        className: "SchematicList",
        children: [px && (0, zx.jsx)(bx.e, {}), !px && 0 === gx.length && (0, zx.jsx)("div", {
          className: "NoSchematicsText",
          children: kx("worldBuilder:noSavedSchematic")
        }), !px && gx.map((xx => (0, zx.jsx)(Fx.e, {
          source: {
            type: "schematic",
            schematic: xx
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Zx(xx)
          },
          isSelected: Px.includes(xx.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: xx.isAutoExported && fx,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, xx.schematicId)))]
      })
    }

    function sx(xx) {
      let {
        ownedSchematics: px,
        currentWorldSchematicId: gx,
        onClose: Px
      } = xx;
      const {
        t: bx
      } = (0, Ux.D)(), [Fx, sx] = (0, Zx.useState)(null);
      return (0, zx.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Fx && (0, zx.jsxs)(zx.Fragment, {
          children: [(0, zx.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: bx("worldBuilder:schematicList")
          }), (0, zx.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bx("worldBuilder:clickSchematicForOptions")
          }), (0, zx.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, zx.jsx)(kx, {
              loading: !1,
              schematics: px,
              onSchematicPicked: xx => {
                sx(xx)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Fx && (0, zx.jsx)(fx.h, {
          schematic: Fx,
          inSourceWorld: Fx.schematicId === gx,
          onSchematicUpdate: xx => {
            sx(xx)
          },
          onClose: () => {
            sx(null), Px()
          }
        })]
      })
    }

    function ax(xx) {
      let {
        ownedSchematics: px,
        currentWorldSchematicId: gx,
        onClose: Zx
      } = xx;
      Px.NotificationProvider.showCustomPopup({
        body: xx => (0, zx.jsx)(sx, {
          ownedSchematics: px,
          currentWorldSchematicId: gx,
          onClose: xx
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Zx,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39654: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      e: () => kx
    });
    gx(74);
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(6198),
      bx = gx(475),
      Fx = gx(1429),
      fx = gx(1526);

    function zx(xx) {
      let {
        value: px,
        onChange: gx,
        showAll: Zx,
        disabled: zx = !1
      } = xx;
      const {
        t: kx
      } = (0, Fx.D)();
      return (0, fx.jsxs)("div", {
        className: Px()("BloxdForm GamemodeForm", {
          BasicOptions: !Zx
        }),
        children: [(0, fx.jsx)("div", {
          className: "SectionTitle",
          children: kx("classic:defaultGamemode")
        }), (0, fx.jsx)("div", {
          className: "SectionBody",
          children: Ux.J.map((xx => Zx || (0, Ux.D)(xx) ? (0, fx.jsx)("button", {
            type: "button",
            className: Px()("WorldGamemode", {
              Selected: px === xx
            }),
            disabled: zx,
            onClick: () => {
              gx(xx)
            },
            style: {
              "--background-image": `url(${bx.n[xx]})`
            },
            children: bx.m[xx]
          }, xx) : null))
        })]
      })
    }

    function kx(xx) {
      let {
        mapTypes: px,
        value: gx,
        onChange: Zx,
        showAll: zx,
        disabled: kx = !1,
        children: sx
      } = xx;
      const {
        t: ax
      } = (0, Fx.D)();
      return (0, fx.jsxs)("div", {
        className: Px()("BloxdForm MapTypeForm", {
          BasicOptions: !zx
        }),
        children: [(0, fx.jsx)("div", {
          className: "SectionTitle",
          children: ax("customLobby:mapType")
        }), (0, fx.jsx)("div", {
          className: "SectionBody",
          children: px.map((xx => zx || (0, Ux.E)(xx) ? (0, fx.jsx)("button", {
            type: "button",
            className: Px()("MapType", {
              Selected: gx === xx
            }),
            disabled: kx,
            onClick: () => {
              Zx(xx)
            },
            style: {
              "--background-image": `url(${bx.j[xx]})`
            },
            children: bx.g[xx]
          }, xx) : null))
        }), sx]
      })
    }
  },
  39648: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);