export const id = 147;
export const ids = [147];
export const modules = {
  7367: (xx, Ex, Hx) => {
    var Kx = Hx(7370);

    function rx() {}

    function vx() {}
    vx.resetWarningCache = rx, xx.exports = function() {
      function xx(xx, Ex, Hx, rx, vx, Bx) {
        if (Bx !== Kx) {
          var ox = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ox.name = "Invariant Violation", ox
        }
      }

      function Ex() {
        return xx
      }
      xx.isRequired = xx;
      var Hx = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: Ex,
        element: xx,
        elementType: xx,
        instanceOf: Ex,
        node: xx,
        objectOf: Ex,
        oneOf: Ex,
        oneOfType: Ex,
        shape: Ex,
        exact: Ex,
        checkPropTypes: vx,
        resetWarningCache: rx
      };
      return Hx.PropTypes = Hx, Hx
    }
  },
  7360: (xx, Ex, Hx) => {
    xx.exports = Hx(7367)()
  },
  7370: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37166: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      CreateCustomLobby: () => Xx
    });
    var Kx = Hx(1475),
      rx = (Hx(37169), Hx(6524)),
      vx = Hx(76),
      Bx = Hx(2105),
      ox = Hx(1311),
      fx = Hx.n(ox),
      cx = Hx(5038),
      Tx = Hx(1331),
      px = Hx(1404),
      hx = Hx(2837),
      Px = Hx(1772),
      Zx = Hx(37176),
      jx = Hx(1391),
      Yx = Hx(136),
      Sx = Hx(1845),
      dx = Hx(25),
      Gx = Hx(1774),
      ux = Hx(735),
      ax = Hx(7306),
      Rx = Hx(139),
      tx = Hx(759),
      Ax = Hx(444),
      bx = Hx(7323),
      Qx = Hx(1700),
      nx = Hx(37183),
      wx = Hx(37189),
      Dx = Hx(1505),
      Fx = Hx(1482);

    function Xx(xx) {
      var Ex, Hx, ox, Xx;
      let {
        gameNameWithVariation: qx,
        close: gx,
        initialDefaultGamemode: Vx
      } = xx;
      const {
        t: Ix
      } = (0, jx.J)(), lx = (0, Sx.useNavigatePreserveSearch)(), [yx, Ux] = (0, vx.useState)("Enter"), [kx, Mx] = (0, vx.useState)(""), Jx = vx.useRef(null), ex = null === (Ex = Rx.d[qx]) || void 0 === Ex ? void 0 : Ex.showWorldsInsteadOfCustomLobbies, mx = ex ? 1 : null === (Hx = Rx.d[qx]) || void 0 === Hx ? void 0 : Hx.customLobbyCustomSchematicLimit, [Lx, Ox] = (0, vx.useState)(!ex);
      Vx || (Vx = "classic_creative" === qx || "classic_creativeFlat" === qx ? "creative" : "classic" === qx ? "peaceful" : "survival");
      const Wx = {
        baseOptions: {
          gameNameWithVariation: ex ? "classic" : qx,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === qx ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      ex && (Wx.worldOptions = {
        defaultGamemode: Vx,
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
      const [ix, zx] = (0, vx.useState)(Wx), [Nx, Cx] = (0, vx.useState)(null);

      function sx(xx, Ex) {
        zx({
          ...ix,
          baseOptions: {
            ...ix.baseOptions,
            [xx]: Ex
          }
        })
      }

      function xE(xx, Ex) {
        zx({
          ...ix,
          listedOptions: {
            ...ix.listedOptions,
            [xx]: Ex
          }
        })
      }

      function EE(xx, Ex) {
        zx({
          ...ix,
          worldOptions: {
            ...ix.worldOptions,
            [xx]: Ex
          }
        })
      }

      function HE(xx) {
        zx({
          ...ix,
          mapOptions: {
            ...ix.mapOptions,
            ...xx
          }
        })
      }(0, vx.useEffect)((() => {
        hx.c.getNewStarterName().then((xx => {
          zx((Ex => "" !== Ex.baseOptions.name ? Ex : {
            ...Ex,
            baseOptions: {
              ...Ex.baseOptions,
              name: xx
            }
          }))
        })).catch((xx => {
          console.error("Error getting new starter name:", xx)
        }))
      }), []), (0, vx.useEffect)((() => {
        "customSchematic" === ix.mapOptions.mapType && null === Nx && (0, Tx.postJsonWithMetricsCookiesAndJsonResponse)(`${px.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((xx => {
          Cx(xx)
        }))
      }), [ix.mapOptions.mapType, Nx]);
      const KE = {
          tpRequests: {
            isEnabled: () => !ix.worldOptions.disableTpRequests,
            JQ: xx => {
              EE("disableTpRequests", !xx)
            }
          },
          spawnProtection: {
            isEnabled: () => ix.worldOptions.spawnProtection,
            JQ: xx => {
              EE("spawnProtection", xx)
            }
          },
          spawnReset: {
            isEnabled: () => ix.worldOptions.enableSpawnReset,
            JQ: xx => {
              EE("enableSpawnReset", xx)
            }
          },
          smpMarketplace: {
            isEnabled: () => ix.worldOptions.enableSmpMarketplace,
            JQ: xx => {
              EE("enableSmpMarketplace", xx)
            }
          },
          survivalGuns: {
            isEnabled: () => ix.worldOptions.enableSurvivalGuns,
            JQ: xx => {
              EE("enableSurvivalGuns", xx)
            }
          },
          fallDamage: {
            isEnabled: () => !ix.worldOptions.disableFallDamage,
            JQ: xx => {
              EE("disableFallDamage", !xx)
            }
          },
          dayNight: {
            isEnabled: () => ix.worldOptions.enableDayNight,
            JQ: xx => {
              EE("enableDayNight", xx)
            }
          }
        },
        rE = "Enter" !== yx,
        vE = (0, Fx.jsx)(ax.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== yx,
          children: (0, Fx.jsx)(Bx.b, {
            domRef: Jx,
            onValueChange: (xx, Ex) => {
              const Hx = (0, Ax.ib)(xx);
              sx("name", Hx), Jx.current.value = Hx
            },
            maxLength: Ax.J,
            defaultValue: ix.baseOptions.name
          })
        });
      return (0, Fx.jsxs)("div", {
        className: fx()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === yx,
          AdvancedMode: Lx
        }),
        children: [(0, Fx.jsx)(Dx.e, {
          children: Ix(ex ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === yx && (0, Fx.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Fx.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Fx.jsx)(Qx.c, {
              name: "check"
            }), (0, Fx.jsx)(Gx.e, {})]
          }), (0, Fx.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Fx.jsx)(Px.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, dx.i)("worldCreation"), lx((0, Yx.b)(qx, ix.baseOptions.name))
              },
              children: Ix("homePage:joinLobbyName", {
                lobbyName: ix.baseOptions.name
              })
            })
          })]
        }), (0, Fx.jsx)(wx.e, {
          locked: rE,
          children: (0, Fx.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Lx && vE, Lx && (0, Fx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Fx.jsx)("div", {
                className: "SectionTitle",
                children: Ix("customLobby:generalOptions")
              }), (0, Fx.jsxs)(Kx.b, {
                level: 2,
                className: "SectionBody",
                children: [vE, (0, Fx.jsx)(ax.f, {
                  label: "customLobby:visibility",
                  circleInfoText: Ix("customLobby:visibilityDescription"),
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(cx.d, {
                    options: rx.w.map((xx => ({
                      value: xx,
                      label: rx.g[xx]
                    }))),
                    value: ix.baseOptions.visibility,
                    onChange: xx => {
                      sx("visibility", xx.value)
                    }
                  })
                })]
              })]
            }), ex && (0, Fx.jsx)(nx.d, {
              value: ix.worldOptions.defaultGamemode,
              onChange: xx => {
                EE("defaultGamemode", xx)
              },
              showAll: Lx,
              disabled: rE
            }), (ex || !(0, ux.F)(mx) && mx > 0) && (0, Fx.jsx)(nx.g, {
              mapTypes: ex ? rx.K : rx.s,
              value: ix.mapOptions.mapType,
              onChange: xx => {
                const Ex = {
                  mapType: xx
                };
                "customSchematic" !== xx && (Ex.schematicIdList = []), HE(Ex)
              },
              showAll: Lx,
              disabled: rE,
              children: "customSchematic" === ix.mapOptions.mapType && (0, Fx.jsxs)(Fx.Fragment, {
                children: [(0, Fx.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [ex && Ix("customLobby:selectWorldSchematic"), !ex && Ix("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: mx
                  })]
                }), (0, Fx.jsx)("div", {
                  className: fx()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== yx
                  }),
                  children: (0, Fx.jsx)(Zx.b, {
                    loading: null === Nx,
                    schematics: null !== Nx && void 0 !== Nx ? Nx : [],
                    onSchematicPicked: function(xx) {
                      const Ex = ix.mapOptions.schematicIdList;
                      if (Ex.includes(xx.schematicId)) HE({
                        schematicIdList: Ex.filter((Ex => Ex !== xx.schematicId))
                      });
                      else {
                        if (mx && ix.mapOptions.schematicIdList.length >= mx) return;
                        HE({
                          schematicIdList: [...ix.mapOptions.schematicIdList, xx.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: ix.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Lx && (0, Fx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Fx.jsx)("div", {
                className: "SectionTitle",
                children: Ix("customLobby:listedOptions")
              }), (0, Fx.jsxs)(Kx.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, Fx.jsx)(ax.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(Bx.b, {
                    onValueChange: (xx, Ex) => {
                      xE("description", xx)
                    },
                    maxLength: 100,
                    defaultValue: ix.listedOptions.description
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(Kx.b, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, Fx.jsx)("input", {
                      type: "color",
                      value: ix.listedOptions.color,
                      onChange: xx => {
                        xE("color", xx.target.value)
                      }
                    })
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(Bx.b, {
                    onValueChange: (xx, Ex) => {
                      xE("emojis", xx)
                    },
                    maxLength: 6,
                    defaultValue: ix.listedOptions.emojis
                  })
                })]
              })]
            }), Lx && ex && (0, Fx.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Fx.jsx)("div", {
                className: "SectionTitle",
                children: Ix("customLobby:advancedOptions")
              }), (0, Fx.jsxs)(Kx.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, Fx.jsx)(ax.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(Bx.b, {
                    onValueChange: (xx, Ex) => {
                      EE("worldGenSeed", xx)
                    },
                    maxLength: Ax.J
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(ax.b, {
                    checked: ix.worldOptions.disableProtectors,
                    setChecked: xx => {
                      EE("disableProtectors", xx)
                    }
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(ax.b, {
                    checked: ix.worldOptions.disableTribeCreation,
                    setChecked: xx => {
                      EE("disableTribeCreation", xx)
                    }
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)("input", {
                    type: "number",
                    max: tx.C,
                    value: null !== (ox = ix.worldOptions.voidDeathHeight) && void 0 !== ox ? ox : "",
                    onChange: xx => {
                      const Ex = parseInt(xx.target.value);
                      EE("voidDeathHeight", isNaN(Ex) ? null : Ex)
                    }
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(ax.b, {
                    checked: ix.worldOptions.disableLobbySpawn,
                    setChecked: xx => {
                      EE("disableLobbySpawn", xx)
                    }
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)("input", {
                    type: "number",
                    min: tx.I,
                    max: tx.E,
                    value: null !== (Xx = ix.worldOptions.worldBorder) && void 0 !== Xx ? Xx : "",
                    onChange: xx => {
                      const Ex = parseInt(xx.target.value);
                      EE("worldBorder", isNaN(Ex) ? null : Ex)
                    }
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(ax.b, {
                    checked: ix.worldOptions.disableMobs,
                    setChecked: xx => {
                      EE("disableMobs", xx)
                    }
                  })
                }), (0, Fx.jsx)(ax.f, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== yx,
                  children: (0, Fx.jsx)(ax.b, {
                    checked: !0 === ix.worldOptions.disableReplays,
                    setChecked: xx => {
                      EE("disableReplays", xx)
                    }
                  })
                })]
              })]
            }), ex && (0, Fx.jsx)(bx.b, {
              callbacks: KE,
              disabled: "Enter" !== yx,
              advancedMode: Lx
            })]
          })
        }), (0, Fx.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Fx.jsx)(Px.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== yx,
            onClick: () => {
              !async function() {
                if ("Enter" === yx) {
                  Ux("Loading"), Mx("");
                  try {
                    await hx.c.createCustomLobby(ix), Ux("Success")
                  } catch (xx) {
                    Mx(xx.message), console.error(xx.message), Ux("Enter")
                  }
                }
              }()
            },
            children: Ix("general:create")
          }), ex && (0, Fx.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": rE || void 0,
            children: (0, Fx.jsx)(ax.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: rE,
              onLabelClick: () => {
                Ox(!Lx)
              },
              children: (0, Fx.jsx)(ax.b, {
                checked: Lx,
                setChecked: Ox
              })
            })
          }), kx && (0, Fx.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: kx
          })]
        })]
      })
    }
  },
  37189: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(6476),
      ox = Hx(1482);

    function fx(xx) {
      let {
        locked: Ex,
        children: Hx
      } = xx;
      const Kx = (0, vx.useRef)(null),
        fx = (0, Bx.h)(Kx, "y");
      return (0, ox.jsx)("div", {
        ref: Kx,
        className: rx()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fx.before,
          CreateCustomLobbyBodyMoreBelow: fx.after
        }),
        "data-pad-ignore": Ex || void 0,
        children: Hx
      })
    }
  },
  37176: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx,
      c: () => Zx
    });
    var Kx = Hx(76),
      rx = Hx(1662),
      vx = Hx(1391),
      Bx = Hx(1781),
      ox = Hx(5980),
      fx = Hx(7298),
      cx = Hx(1475),
      Tx = Hx(1505),
      px = Hx(1482);

    function hx(xx) {
      let {
        loading: Ex,
        schematics: Hx,
        onSchematicPicked: Kx,
        selectedSchematicIdList: rx = [],
        disableAutoExport: fx
      } = xx;
      const {
        t: cx
      } = (0, vx.J)();
      return (0, px.jsxs)("div", {
        className: "SchematicList",
        children: [Ex && (0, px.jsx)(Bx.d, {}), !Ex && 0 === Hx.length && (0, px.jsx)("div", {
          className: "NoSchematicsText",
          children: cx("worldBuilder:noSavedSchematic")
        }), !Ex && Hx.map((xx => (0, px.jsx)(ox.d, {
          source: {
            type: "schematic",
            schematic: xx
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Kx(xx)
          },
          isSelected: rx.includes(xx.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: xx.isAutoExported && fx,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, xx.schematicId)))]
      })
    }

    function Px(xx) {
      let {
        ownedSchematics: Ex,
        currentWorldSchematicId: Hx,
        onClose: rx
      } = xx;
      const {
        t: Bx
      } = (0, vx.J)(), [ox, Px] = (0, Kx.useState)(null);
      return (0, px.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ox && (0, px.jsxs)(px.Fragment, {
          children: [(0, px.jsx)(Tx.e, {
            role: "heading",
            "aria-level": 1,
            children: Bx("worldBuilder:schematicList")
          }), (0, px.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, px.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Bx("worldBuilder:clickSchematicForOptions")
            }), (0, px.jsx)(cx.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, px.jsx)(hx, {
                loading: !1,
                schematics: Ex,
                onSchematicPicked: xx => {
                  Px(xx)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== ox && (0, px.jsx)(fx.g, {
          schematic: ox,
          inSourceWorld: ox.schematicId === Hx,
          onSchematicUpdate: xx => {
            Px(xx)
          },
          onClose: () => {
            Px(null), rx()
          }
        })]
      })
    }

    function Zx(xx) {
      let {
        ownedSchematics: Ex,
        currentWorldSchematicId: Hx,
        onClose: Kx
      } = xx;
      rx.NotificationProvider.showCustomPopup({
        body: xx => (0, px.jsx)(Px, {
          ownedSchematics: Ex,
          currentWorldSchematicId: Hx,
          onClose: xx
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Kx,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx,
      g: () => px
    });
    var Kx = Hx(1475),
      rx = (Hx(76), Hx(1311)),
      vx = Hx.n(rx),
      Bx = Hx(6524),
      ox = Hx(452),
      fx = Hx(1391),
      cx = Hx(1482);

    function Tx(xx) {
      let {
        value: Ex,
        onChange: Hx,
        showAll: rx,
        disabled: Tx = !1
      } = xx;
      const {
        t: px
      } = (0, fx.J)();
      return (0, cx.jsxs)("div", {
        className: vx()("BloxdForm GamemodeForm", {
          BasicOptions: !rx
        }),
        children: [(0, cx.jsx)("div", {
          className: "SectionTitle",
          children: px("classic:defaultGamemode")
        }), (0, cx.jsx)(Kx.b, {
          level: 2,
          className: "SectionBody",
          children: Bx.H.map((xx => rx || (0, Bx.B)(xx) ? (0, cx.jsx)("button", {
            type: "button",
            className: vx()("WorldGamemode", {
              Selected: Ex === xx
            }),
            disabled: Tx,
            onClick: () => {
              Hx(xx)
            },
            style: {
              "--background-image": `url(${ox.q[xx]})`
            },
            children: ox.p[xx]
          }, xx) : null))
        })]
      })
    }

    function px(xx) {
      let {
        mapTypes: Ex,
        value: Hx,
        onChange: rx,
        showAll: Tx,
        disabled: px = !1,
        children: hx
      } = xx;
      const {
        t: Px
      } = (0, fx.J)();
      return (0, cx.jsxs)("div", {
        className: vx()("BloxdForm MapTypeForm", {
          BasicOptions: !Tx
        }),
        children: [(0, cx.jsx)("div", {
          className: "SectionTitle",
          children: Px("customLobby:mapType")
        }), (0, cx.jsx)(Kx.b, {
          level: 2,
          className: "SectionBody",
          children: Ex.map((xx => Tx || (0, Bx.C)(xx) ? (0, cx.jsx)("button", {
            type: "button",
            className: vx()("MapType", {
              Selected: Hx === xx
            }),
            disabled: px,
            onClick: () => {
              rx(xx)
            },
            style: {
              "--background-image": `url(${ox.h[xx]})`
            },
            children: ox.g[xx]
          }, xx) : null))
        }), hx]
      })
    }
  },
  37169: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);