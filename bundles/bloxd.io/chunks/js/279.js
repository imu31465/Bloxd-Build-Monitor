export const id = 279;
export const ids = [279];
export const modules = {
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
  56933: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      runClientGameMessage: () => Bx
    });
    var Zx = gx(3073),
      Px = gx(3107),
      Ux = gx(1626),
      bx = gx(39651),
      Fx = gx(7013),
      fx = gx(1352),
      zx = gx.n(fx),
      kx = gx(74),
      sx = gx(1648),
      ax = gx(1770),
      wx = gx(488),
      Nx = gx(1429),
      lx = gx(1693),
      Ix = gx(1526);

    function cx(xx) {
      let {
        onFilePicked: px
      } = xx;
      const {
        t: gx
      } = (0, Nx.D)(), [Zx, Px] = (0, kx.useState)(null), {
        getRootProps: Ux,
        getInputProps: bx,
        isDragActive: fx
      } = (0, Fx.d)({
        onDrop: xx => {
          xx.length > 0 && Px(xx[0])
        },
        useFsAccessApi: !1
      }), sx = Zx && Zx.size > 1024 * wx.yd;
      return (0, Ix.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Ix.jsxs)("div", {
          ...Ux({
            className: zx()("SchematicUpload", {
              ActiveDrag: fx
            })
          }),
          children: [(0, Ix.jsx)("input", {
            ...bx({
              accept: ".bloxdschem"
            })
          }), !fx && Zx ? (0, Ix.jsxs)(Ix.Fragment, {
            children: [(0, Ix.jsx)("div", {
              className: zx()("SchematicUploadIcon", "Active", {
                TooBig: sx
              }),
              children: (0, Ix.jsx)(lx.b, {
                name: "file-lines"
              })
            }), (0, Ix.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Zx.name
            })]
          }) : (0, Ix.jsxs)(Ix.Fragment, {
            children: [(0, Ix.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Ix.jsx)(lx.b, {
                name: "up-from-bracket"
              })
            }), (0, Ix.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: gx("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Ix.jsx)(ax.p, {
          disabled: sx || !Zx,
          className: "SchematicUploadButton",
          onClick: () => {
            !sx && Zx && px(Zx)
          },
          children: sx ? gx("worldBuilder:fileTooBig", {
            maxSizeKb: wx.yd
          }) : gx("worldBuilder:upload")
        })]
      })
    }

    function vx(xx) {
      let {
        ownedSchematics: px,
        onClose: gx,
        onChosenPreset: Zx,
        onChosenFile: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)();
      return (0, Ix.jsxs)(Ix.Fragment, {
        children: [(0, Ix.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ux("worldBuilder:loadSchematic")
        }), (0, Ix.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ux("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Ix.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Ix.jsx)(bx.c, {
            schematics: px,
            onSchematicPicked: xx => {
              Zx(xx.schematicId), gx()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Ix.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ux("worldBuilder:uploadNewSchematic")
        }), (0, Ix.jsx)(cx, {
          onFilePicked: async xx => {
            try {
              await Px(xx)
            } catch (px) {
              console.warn("Schematic upload failed", px)
            } finally {
              gx()
            }
          }
        })]
      })
    }
    var dx = gx(6961),
      Yx = gx(2074),
      qx = gx(5872),
      hx = gx(462);

    function nx(xx) {
      var px;
      let {
        ownedSchematics: gx,
        onClose: Zx,
        onChosenEdit: Px,
        onChosenNew: Ux,
        onChosenDownload: Fx
      } = xx;
      const {
        t: fx
      } = (0, Nx.D)(), [zx, sx] = (0, kx.useState)("choose"), [wx, lx] = (0, kx.useState)(null), [cx, vx] = (0, kx.useState)(null);
      return (0, Ix.jsxs)(Ix.Fragment, {
        children: [(0, Ix.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: fx("worldBuilder:saveSchematic")
        }), "choose" === zx && (0, Ix.jsxs)(Ix.Fragment, {
          children: [(0, Ix.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: fx("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Ix.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ix.jsx)(bx.c, {
              schematics: gx,
              onSchematicPicked: xx => {
                lx(xx.schematicId), vx("existing"), sx("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Ix.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: fx("general:otherOptions")
          }), (0, Ix.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Ix.jsx)(ax.p, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                vx("new"), sx("save")
              },
              children: fx("worldBuilder:saveAsNewSchematic")
            }), (0, Ix.jsx)(ax.g, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                vx("file"), sx("save")
              },
              children: fx("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== zx && (0, Ix.jsx)(ox, {
          type: cx,
          ownedSchematics: gx,
          onSubmit: (xx, px, gx) => {
            "file" === cx ? Fx(px, xx) : "new" === cx ? Ux(px, gx, xx) : Px(wx, px, gx, xx), Zx()
          },
          onBack: () => {
            sx("choose")
          },
          prepopName: "existing" === cx ? null === (px = gx.find((xx => xx.schematicId === wx))) || void 0 === px ? void 0 : px.name : null
        })]
      })
    }

    function ox(xx) {
      let {
        type: px,
        prepopName: gx,
        ownedSchematics: Zx,
        onSubmit: Px,
        onBack: Ux
      } = xx;
      const {
        t: bx
      } = (0, Nx.D)(), [Fx, fx] = (0, kx.useState)(""), [sx, wx] = (0, kx.useState)(""), [lx, cx] = (0, kx.useState)(null), [vx, dx] = (0, kx.useState)(!0), nx = xx => {
        var Px;
        xx = null !== (Px = xx) && void 0 !== Px ? Px : Fx;
        const Ux = (0, hx.Ab)(xx, "new" === px || "existing" === px && xx !== gx);
        return Ux ? (cx(bx(Ux.translationKey, Ux.params)), !1) : "new" === px && Zx.find((px => px.name === xx)) ? (cx(bx("worldBuilder:schematicAlreadyExists")), !1) : (cx(null), !0)
      };
      return (0, Ix.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Ix.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: bx("general:name")
        }), (0, Ix.jsx)(Yx.d, {
          className: zx()("SaveSchematicName", {
            Error: lx
          }),
          forcedText: gx,
          onValueChange: xx => {
            fx(xx), nx(xx)
          },
          placeholderText: bx("worldBuilder:schematicNamePlaceholder"),
          maxLength: hx.sb
        }), (0, Ix.jsx)("h2", {
          className: zx()("SaveSchematicError", {
            Hidden: !lx
          }),
          children: lx
        }), (0, Ix.jsx)("h2", {
          className: zx()("SchematicPopupSubtitle", {
            Hidden: "file" === px
          }),
          children: bx("general:description")
        }), (0, Ix.jsx)(Yx.d, {
          className: zx()("SaveSchematicDescription", {
            Hidden: "file" === px
          }),
          onValueChange: wx,
          placeholderText: bx("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: hx.qb,
          useTextarea: !0
        }), (0, Ix.jsxs)("div", {
          className: zx()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === px
          }),
          children: [(0, Ix.jsx)(qx.b, {
            checked: vx,
            onChange: xx => {
              dx(xx.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Ix.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: bx("existing" === px ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === px && (0, Ix.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: bx("worldBuilder:lobbyCodeWarning")
        }), (0, Ix.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Ix.jsx)(ax.p, {
            className: "SaveSchematicButton",
            onClick: () => {
              nx() && Px(vx, Fx, sx)
            },
            children: bx("file" === px ? "general:download" : "general:save")
          }), (0, Ix.jsx)(ax.L, {
            className: "SaveSchematicButton",
            onClick: Ux,
            children: bx("general:cancel")
          })]
        })]
      })
    }
    var Lx = gx(1444),
      Tx = gx(2157),
      Cx = gx(40366),
      Hx = gx(1376);

    function Bx(xx, px) {
      if ("devDownloadJson" !== xx) ! function(xx, px) {
        const gx = Lx.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Ux.c)().websocketUrl);
        let Fx = !1;
        const fx = async (xx, px) => {
          if (Fx) return;
          Fx = !0;
          const {
            gameNameWithVariation: Zx,
            lobbyName: bx
          } = (0, Ux.c)(), fx = {
            gameNameWithVariation: Zx,
            lobbyName: bx
          };
          return await (0, Hx.postJsonWithMetricsCookiesAndJsonResponse)(`${gx}/schematic/${xx}`, Px.D[xx].toBuffer({
            ...fx,
            ...px
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === xx) ! function(xx) {
          let {
            ownedSchematics: px,
            onChosenDownload: gx,
            onChosenEdit: Zx,
            onChosenNew: Px,
            onClose: Ux
          } = xx;
          sx.NotificationProvider.showCustomPopup({
            body: xx => (0, Ix.jsx)(nx, {
              ownedSchematics: px,
              onChosenDownload: gx,
              onChosenEdit: Zx,
              onChosenNew: Px,
              onClose: xx
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Ux,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: px,
          onChosenDownload: (xx, px) => {
            fx("download-schematic", {
              name: xx,
              includeLobbyCode: px
            }).then((px => {
              let {
                buffer: {
                  data: gx
                }
              } = px;
              const Px = Zx.xs.from(gx);
              (0, Tx.downloadBlob)(new Blob([Px], {
                type: "application/octet-stream"
              }), `${xx}.bloxdschem`)
            }))
          },
          onClose: () => {
            fx("cancel", {})
          },
          onChosenEdit: (xx, px, gx, Zx) => {
            fx("save-to-profile", {
              schematicId: xx,
              name: px,
              description: gx,
              includeLobbyCode: Zx
            })
          },
          onChosenNew: (xx, px, gx) => {
            fx("save-to-profile", {
              schematicId: null,
              name: xx,
              description: px,
              includeLobbyCode: gx
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === xx) ! function(xx) {
          let {
            ownedSchematics: px,
            onChosenFile: gx,
            onChosenPreset: Zx,
            onClose: Px
          } = xx;
          sx.NotificationProvider.showCustomPopup({
            body: xx => (0, Ix.jsx)(vx, {
              ownedSchematics: px,
              onChosenFile: gx,
              onChosenPreset: Zx,
              onClose: xx
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Px,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: px,
          onChosenFile: async xx => {
            const px = Zx.xs.from(await xx.arrayBuffer()),
              {
                gameNameWithVariation: bx,
                lobbyName: Fx
              } = (0, Ux.c)();
            await (0, Hx.postBinaryWithMetricsCookiesAndCustomResponse)(`${gx}/schematic/upload-schematic`, Px.D["upload-schematic"].toBuffer({
              gameNameWithVariation: bx,
              lobbyName: Fx,
              schematic: px
            }), {
              retries: 1
            }, Hx.HttpPayloadType.json)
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
        else if ("Plugin|WorldBuilder|ListSchematics" === xx)(0, bx.e)({
          ownedSchematics: Array.isArray(px) ? px : px.schematics,
          currentWorldSchematicId: Array.isArray(px) ? null : px.currentWorldSchematicId,
          onClose: () => {
            fx("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === xx) {
          var zx;
          const xx = null !== (zx = px.schematic) && void 0 !== zx ? zx : px;
          (0, dx.l)({
            schematic: xx,
            inSourceWorld: xx.schematicId === px.currentWorldSchematicId,
            presetGameCategory: (0, Cx.l)(),
            onClose: () => {
              fx("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${xx}`)
      }(xx, px);
      else {
        const xx = JSON.stringify(px.data, null, 2);
        (0, Tx.downloadBlob)(new Blob([xx], {
          type: "application/json"
        }), px.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);