export const id = 148;
export const ids = [148];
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
  53801: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      runClientGameMessage: () => Xx
    });
    var Kx = Hx(3181),
      rx = Hx(3216),
      vx = Hx(1646),
      Bx = Hx(37176),
      ox = Hx(7351),
      fx = Hx(1311),
      cx = Hx.n(fx),
      Tx = Hx(76),
      px = Hx(1662),
      hx = Hx(1772),
      Px = Hx(468),
      Zx = Hx(1391),
      jx = Hx(1700),
      Yx = Hx(1475),
      Sx = Hx(1505),
      dx = Hx(1482);

    function Gx(xx) {
      let {
        onFilePicked: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Zx.J)(), [Kx, rx] = (0, Tx.useState)(null), {
        getRootProps: vx,
        getInputProps: Bx,
        isDragActive: fx
      } = (0, ox.d)({
        onDrop: xx => {
          xx.length > 0 && rx(xx[0])
        },
        useFsAccessApi: !1
      }), px = Kx && Kx.size > 1024 * Px.id;
      return (0, dx.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, dx.jsxs)("div", {
          ...vx({
            className: cx()("SchematicUpload", {
              ActiveDrag: fx
            })
          }),
          children: [(0, dx.jsx)("input", {
            ...Bx({
              accept: ".bloxdschem"
            })
          }), !fx && Kx ? (0, dx.jsxs)(dx.Fragment, {
            children: [(0, dx.jsx)("div", {
              className: cx()("SchematicUploadIcon", "Active", {
                TooBig: px
              }),
              children: (0, dx.jsx)(jx.c, {
                name: "file-lines"
              })
            }), (0, dx.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Kx.name
            })]
          }) : (0, dx.jsxs)(dx.Fragment, {
            children: [(0, dx.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, dx.jsx)(jx.c, {
                name: "up-from-bracket"
              })
            }), (0, dx.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Hx("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, dx.jsx)(hx.m, {
          disabled: px || !Kx,
          className: "SchematicUploadButton",
          onClick: () => {
            !px && Kx && Ex(Kx)
          },
          children: px ? Hx("worldBuilder:fileTooBig", {
            maxSizeKb: Px.id
          }) : Hx("worldBuilder:upload")
        })]
      })
    }

    function ux(xx) {
      let {
        ownedSchematics: Ex,
        onClose: Hx,
        onChosenPreset: Kx,
        onChosenFile: rx
      } = xx;
      const {
        t: vx
      } = (0, Zx.J)();
      return (0, dx.jsxs)(dx.Fragment, {
        children: [(0, dx.jsx)(Sx.e, {
          role: "heading",
          "aria-level": 1,
          children: vx("worldBuilder:loadSchematic")
        }), (0, dx.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, dx.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: vx("worldBuilder:chooseOneOfYourSchematics")
          }), (0, dx.jsx)(Yx.b, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, dx.jsx)(Bx.b, {
              schematics: Ex,
              onSchematicPicked: xx => {
                Kx(xx.schematicId), Hx()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, dx.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: vx("worldBuilder:uploadNewSchematic")
          }), (0, dx.jsx)(Gx, {
            onFilePicked: async xx => {
              try {
                await rx(xx)
              } catch (Ex) {
                console.warn("Schematic upload failed", Ex)
              } finally {
                Hx()
              }
            }
          })]
        })]
      })
    }
    var ax = Hx(7298),
      Rx = Hx(2105),
      tx = Hx(6256),
      Ax = Hx(444);

    function bx(xx) {
      var Ex;
      let {
        ownedSchematics: Hx,
        onClose: Kx,
        onChosenEdit: rx,
        onChosenNew: vx,
        onChosenDownload: ox
      } = xx;
      const {
        t: fx
      } = (0, Zx.J)(), [cx, px] = (0, Tx.useState)("choose"), [Px, jx] = (0, Tx.useState)(null), [Gx, ux] = (0, Tx.useState)(null);
      return (0, dx.jsxs)(dx.Fragment, {
        children: [(0, dx.jsx)(Sx.e, {
          role: "heading",
          "aria-level": 1,
          children: fx("worldBuilder:saveSchematic")
        }), (0, dx.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === cx && (0, dx.jsxs)(dx.Fragment, {
            children: [(0, dx.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: fx("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, dx.jsx)(Yx.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, dx.jsx)(Bx.b, {
                schematics: Hx,
                onSchematicPicked: xx => {
                  jx(xx.schematicId), ux("existing"), px("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, dx.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: fx("general:otherOptions")
            }), (0, dx.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, dx.jsx)(hx.m, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  ux("new"), px("save")
                },
                children: fx("worldBuilder:saveAsNewSchematic")
              }), (0, dx.jsx)(hx.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  ux("file"), px("save")
                },
                children: fx("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== cx && (0, dx.jsx)(Qx, {
            type: Gx,
            ownedSchematics: Hx,
            onSubmit: (xx, Ex, Hx) => {
              "file" === Gx ? ox(Ex, xx) : "new" === Gx ? vx(Ex, Hx, xx) : rx(Px, Ex, Hx, xx), Kx()
            },
            onBack: () => {
              px("choose")
            },
            prepopName: "existing" === Gx ? null === (Ex = Hx.find((xx => xx.schematicId === Px))) || void 0 === Ex ? void 0 : Ex.name : null
          })]
        })]
      })
    }

    function Qx(xx) {
      let {
        type: Ex,
        prepopName: Hx,
        ownedSchematics: Kx,
        onSubmit: rx,
        onBack: vx
      } = xx;
      const {
        t: Bx
      } = (0, Zx.J)(), [ox, fx] = (0, Tx.useState)(""), [px, Px] = (0, Tx.useState)(""), [jx, Yx] = (0, Tx.useState)(null), [Sx, Gx] = (0, Tx.useState)(!0), ux = xx => {
        var rx;
        xx = null !== (rx = xx) && void 0 !== rx ? rx : ox;
        const vx = (0, Ax.lb)(xx, "new" === Ex || "existing" === Ex && xx !== Hx);
        return vx ? (Yx(Bx(vx.translationKey, vx.params)), !1) : "new" === Ex && Kx.find((Ex => Ex.name === xx)) ? (Yx(Bx("worldBuilder:schematicAlreadyExists")), !1) : (Yx(null), !0)
      };
      return (0, dx.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, dx.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Bx("general:name")
        }), (0, dx.jsx)(Rx.b, {
          className: cx()("SaveSchematicName", {
            Error: jx
          }),
          forcedText: Hx,
          onValueChange: xx => {
            fx(xx), ux(xx)
          },
          placeholderText: Bx("worldBuilder:schematicNamePlaceholder"),
          maxLength: Ax.gb
        }), (0, dx.jsx)("h2", {
          className: cx()("SaveSchematicError", {
            Hidden: !jx
          }),
          children: jx
        }), (0, dx.jsx)("h2", {
          className: cx()("SchematicPopupSubtitle", {
            Hidden: "file" === Ex
          }),
          children: Bx("general:description")
        }), (0, dx.jsx)(Rx.b, {
          className: cx()("SaveSchematicDescription", {
            Hidden: "file" === Ex
          }),
          onValueChange: Px,
          placeholderText: Bx("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Ax.fb,
          useTextarea: !0
        }), (0, dx.jsxs)("div", {
          className: cx()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Ex
          }),
          children: [(0, dx.jsx)(tx.d, {
            checked: Sx,
            onChange: xx => {
              Gx(xx.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, dx.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Bx("existing" === Ex ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Ex && (0, dx.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Bx("worldBuilder:lobbyCodeWarning")
        }), (0, dx.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, dx.jsx)(hx.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              ux() && rx(Sx, ox, px)
            },
            children: Bx("file" === Ex ? "general:download" : "general:save")
          }), (0, dx.jsx)(hx.W, {
            className: "SaveSchematicButton",
            onClick: vx,
            children: Bx("general:cancel")
          })]
        })]
      })
    }
    var nx = Hx(1404),
      wx = Hx(2185),
      Dx = Hx(40837),
      Fx = Hx(1331);

    function Xx(xx, Ex) {
      if ("devDownloadJson" !== xx) ! function(xx, Ex) {
        const Hx = nx.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, vx.c)().websocketUrl);
        let ox = !1;
        const fx = async (xx, Ex) => {
          if (ox) return;
          ox = !0;
          const {
            gameNameWithVariation: Kx,
            lobbyName: Bx
          } = (0, vx.c)(), fx = {
            gameNameWithVariation: Kx,
            lobbyName: Bx
          };
          return await (0, Fx.postJsonWithMetricsCookiesAndJsonResponse)(`${Hx}/schematic/${xx}`, rx.m[xx].toBuffer({
            ...fx,
            ...Ex
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === xx) ! function(xx) {
          let {
            ownedSchematics: Ex,
            onChosenDownload: Hx,
            onChosenEdit: Kx,
            onChosenNew: rx,
            onClose: vx
          } = xx;
          px.NotificationProvider.showCustomPopup({
            body: xx => (0, dx.jsx)(bx, {
              ownedSchematics: Ex,
              onChosenDownload: Hx,
              onChosenEdit: Kx,
              onChosenNew: rx,
              onClose: xx
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: vx,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Ex,
          onChosenDownload: (xx, Ex) => {
            fx("download-schematic", {
              name: xx,
              includeLobbyCode: Ex
            }).then((Ex => {
              let {
                buffer: {
                  data: Hx
                }
              } = Ex;
              const rx = Kx.Rp.from(Hx);
              (0, wx.downloadBlob)(new Blob([rx], {
                type: "application/octet-stream"
              }), `${xx}.bloxdschem`)
            }))
          },
          onClose: () => {
            fx("cancel", {})
          },
          onChosenEdit: (xx, Ex, Hx, Kx) => {
            fx("save-to-profile", {
              schematicId: xx,
              name: Ex,
              description: Hx,
              includeLobbyCode: Kx
            })
          },
          onChosenNew: (xx, Ex, Hx) => {
            fx("save-to-profile", {
              schematicId: null,
              name: xx,
              description: Ex,
              includeLobbyCode: Hx
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === xx) ! function(xx) {
          let {
            ownedSchematics: Ex,
            onChosenFile: Hx,
            onChosenPreset: Kx,
            onClose: rx
          } = xx;
          px.NotificationProvider.showCustomPopup({
            body: xx => (0, dx.jsx)(ux, {
              ownedSchematics: Ex,
              onChosenFile: Hx,
              onChosenPreset: Kx,
              onClose: xx
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: rx,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Ex,
          onChosenFile: async xx => {
            const Ex = Kx.Rp.from(await xx.arrayBuffer()),
              {
                gameNameWithVariation: Bx,
                lobbyName: ox
              } = (0, vx.c)();
            await (0, Fx.postBinaryWithMetricsCookiesAndCustomResponse)(`${Hx}/schematic/upload-schematic`, rx.m["upload-schematic"].toBuffer({
              gameNameWithVariation: Bx,
              lobbyName: ox,
              schematic: Ex
            }), {
              retries: 1
            }, Fx.HttpPayloadType.json)
          },
          onChosenPreset: xx => {
            fx("load-from-profile", {
              schematicId: xx
            })
          },
          onClose: () => {
            fx("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === xx)(0, Bx.c)({
          ownedSchematics: Array.isArray(Ex) ? Ex : Ex.schematics,
          currentWorldSchematicId: Array.isArray(Ex) ? null : Ex.currentWorldSchematicId,
          onClose: () => {
            fx("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === xx) {
          var cx;
          const xx = null !== (cx = Ex.schematic) && void 0 !== cx ? cx : Ex;
          (0, ax.j)({
            schematic: xx,
            inSourceWorld: xx.schematicId === Ex.currentWorldSchematicId,
            presetGameCategory: (0, Dx.j)(),
            onClose: () => {
              fx("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${xx}`)
      }(xx, Ex);
      else {
        const xx = JSON.stringify(Ex.data, null, 2);
        (0, wx.downloadBlob)(new Blob([xx], {
          type: "application/json"
        }), Ex.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);