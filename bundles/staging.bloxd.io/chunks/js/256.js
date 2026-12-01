export const id = 256;
export const ids = [256];
export const modules = {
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
  55105: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      runClientGameMessage: () => Gx
    });
    var rx = Ox(2722),
      Kx = Ox(2760),
      hx = Ox(1602),
      cx = Ox(38701),
      Jx = Ox(6155),
      tx = Ox(1271),
      Sx = Ox.n(tx),
      Dx = Ox(64),
      ox = Ox(1662),
      ix = Ox(1778),
      Xx = Ox(409),
      Ix = Ox(1360),
      jx = Ox(1641),
      Nx = Ox(1484);

    function Ax(xx) {
      let {
        onFilePicked: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Ix.D)(), [rx, Kx] = (0, Dx.useState)(null), {
        getRootProps: hx,
        getInputProps: cx,
        isDragActive: tx
      } = (0, Jx.b)({
        onDrop: xx => {
          xx.length > 0 && Kx(xx[0])
        },
        useFsAccessApi: !1
      }), ox = rx && rx.size > 1024 * Xx.dd;
      return (0, Nx.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Nx.jsxs)("div", {
          ...hx({
            className: Sx()("SchematicUpload", {
              ActiveDrag: tx
            })
          }),
          children: [(0, Nx.jsx)("input", {
            ...cx({
              accept: ".bloxdschem"
            })
          }), !tx && rx ? (0, Nx.jsxs)(Nx.Fragment, {
            children: [(0, Nx.jsx)("div", {
              className: Sx()("SchematicUploadIcon", "Active", {
                TooBig: ox
              }),
              children: (0, Nx.jsx)(jx.e, {
                name: "file-lines"
              })
            }), (0, Nx.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: rx.name
            })]
          }) : (0, Nx.jsxs)(Nx.Fragment, {
            children: [(0, Nx.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Nx.jsx)(jx.e, {
                name: "up-from-bracket"
              })
            }), (0, Nx.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Ox("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Nx.jsx)(ix.l, {
          disabled: ox || !rx,
          className: "SchematicUploadButton",
          onClick: () => {
            !ox && rx && Hx(rx)
          },
          children: ox ? Ox("worldBuilder:fileTooBig", {
            maxSizeKb: Xx.dd
          }) : Ox("worldBuilder:upload")
        })]
      })
    }

    function fx(xx) {
      let {
        ownedSchematics: Hx,
        onClose: Ox,
        onChosenPreset: rx,
        onChosenFile: Kx
      } = xx;
      const {
        t: hx
      } = (0, Ix.D)();
      return (0, Nx.jsxs)(Nx.Fragment, {
        children: [(0, Nx.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: hx("worldBuilder:loadSchematic")
        }), (0, Nx.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: hx("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Nx.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Nx.jsx)(cx.c, {
            schematics: Hx,
            onSchematicPicked: xx => {
              rx(xx.schematicId), Ox()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Nx.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: hx("worldBuilder:uploadNewSchematic")
        }), (0, Nx.jsx)(Ax, {
          onFilePicked: async xx => {
            try {
              await Kx(xx)
            } catch (Hx) {
              console.warn("Schematic upload failed", Hx)
            } finally {
              Ox()
            }
          }
        })]
      })
    }
    var Tx = Ox(6107),
      ax = Ox(2027),
      Px = Ox(5416),
      zx = Ox(1399);

    function Wx(xx) {
      var Hx;
      let {
        ownedSchematics: Ox,
        onClose: rx,
        onChosenEdit: Kx,
        onChosenNew: hx,
        onChosenDownload: Jx
      } = xx;
      const {
        t: tx
      } = (0, Ix.D)(), [Sx, ox] = (0, Dx.useState)("choose"), [Xx, jx] = (0, Dx.useState)(null), [Ax, fx] = (0, Dx.useState)(null);
      return (0, Nx.jsxs)(Nx.Fragment, {
        children: [(0, Nx.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: tx("worldBuilder:saveSchematic")
        }), "choose" === Sx && (0, Nx.jsxs)(Nx.Fragment, {
          children: [(0, Nx.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: tx("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Nx.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Nx.jsx)(cx.c, {
              schematics: Ox,
              onSchematicPicked: xx => {
                jx(xx.schematicId), fx("existing"), ox("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Nx.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: tx("general:otherOptions")
          }), (0, Nx.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Nx.jsx)(ix.l, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                fx("new"), ox("save")
              },
              children: tx("worldBuilder:saveAsNewSchematic")
            }), (0, Nx.jsx)(ix.g, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                fx("file"), ox("save")
              },
              children: tx("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== Sx && (0, Nx.jsx)(Yx, {
          type: Ax,
          ownedSchematics: Ox,
          onSubmit: (xx, Hx, Ox) => {
            "file" === Ax ? Jx(Hx, xx) : "new" === Ax ? hx(Hx, Ox, xx) : Kx(Xx, Hx, Ox, xx), rx()
          },
          onBack: () => {
            ox("choose")
          },
          prepopName: "existing" === Ax ? null === (Hx = Ox.find((xx => xx.schematicId === Xx))) || void 0 === Hx ? void 0 : Hx.name : null
        })]
      })
    }

    function Yx(xx) {
      let {
        type: Hx,
        prepopName: Ox,
        ownedSchematics: rx,
        onSubmit: Kx,
        onBack: hx
      } = xx;
      const {
        t: cx
      } = (0, Ix.D)(), [Jx, tx] = (0, Dx.useState)(""), [ox, Xx] = (0, Dx.useState)(""), [jx, Ax] = (0, Dx.useState)(null), [fx, Tx] = (0, Dx.useState)(!0), Wx = xx => {
        var Kx;
        xx = null !== (Kx = xx) && void 0 !== Kx ? Kx : Jx;
        const hx = (0, zx.ub)(xx, "new" === Hx || "existing" === Hx && xx !== Ox);
        return hx ? (Ax(cx(hx.translationKey, hx.params)), !1) : "new" === Hx && rx.find((Hx => Hx.name === xx)) ? (Ax(cx("worldBuilder:schematicAlreadyExists")), !1) : (Ax(null), !0)
      };
      return (0, Nx.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Nx.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: cx("general:name")
        }), (0, Nx.jsx)(ax.b, {
          className: Sx()("SaveSchematicName", {
            Error: jx
          }),
          forcedText: Ox,
          onValueChange: xx => {
            tx(xx), Wx(xx)
          },
          placeholderText: cx("worldBuilder:schematicNamePlaceholder"),
          maxLength: zx.mb
        }), (0, Nx.jsx)("h2", {
          className: Sx()("SaveSchematicError", {
            Hidden: !jx
          }),
          children: jx
        }), (0, Nx.jsx)("h2", {
          className: Sx()("SchematicPopupSubtitle", {
            Hidden: "file" === Hx
          }),
          children: cx("general:description")
        }), (0, Nx.jsx)(ax.b, {
          className: Sx()("SaveSchematicDescription", {
            Hidden: "file" === Hx
          }),
          onValueChange: Xx,
          placeholderText: cx("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: zx.jb,
          useTextarea: !0
        }), (0, Nx.jsxs)("div", {
          className: Sx()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Hx
          }),
          children: [(0, Nx.jsx)(Px.c, {
            checked: fx,
            onChange: xx => {
              Tx(xx.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Nx.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: cx("existing" === Hx ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Hx && (0, Nx.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: cx("worldBuilder:lobbyCodeWarning")
        }), (0, Nx.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Nx.jsx)(ix.l, {
            className: "SaveSchematicButton",
            onClick: () => {
              Wx() && Kx(fx, Jx, ox)
            },
            children: cx("file" === Hx ? "general:download" : "general:save")
          }), (0, Nx.jsx)(ix.M, {
            className: "SaveSchematicButton",
            onClick: hx,
            children: cx("general:cancel")
          })]
        })]
      })
    }
    var Fx = Ox(1373),
      ux = Ox(2082),
      dx = Ox(1294);

    function Gx(xx, Hx) {
      if ("devDownloadJson" !== xx) ! function(xx, Hx) {
        const Ox = Fx.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, hx.c)().websocketUrl);
        let Jx = !1;
        const tx = async (xx, Hx) => {
          if (Jx) return;
          Jx = !0;
          const {
            gameNameWithVariation: rx,
            lobbyName: cx
          } = (0, hx.c)(), tx = {
            gameNameWithVariation: rx,
            lobbyName: cx
          };
          return await (0, dx.postJsonWithMetricsCookiesAndJsonResponse)(`${Ox}/schematic/${xx}`, Kx.C[xx].toBuffer({
            ...tx,
            ...Hx
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === xx) ! function(xx) {
          let {
            ownedSchematics: Hx,
            onChosenDownload: Ox,
            onChosenEdit: rx,
            onChosenNew: Kx,
            onClose: hx
          } = xx;
          ox.NotificationProvider.showCustomPopup({
            body: xx => (0, Nx.jsx)(Wx, {
              ownedSchematics: Hx,
              onChosenDownload: Ox,
              onChosenEdit: rx,
              onChosenNew: Kx,
              onClose: xx
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: hx,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Hx,
          onChosenDownload: (xx, Hx) => {
            tx("download-schematic", {
              name: xx,
              includeLobbyCode: Hx
            }).then((Hx => {
              let {
                buffer: {
                  data: Ox
                }
              } = Hx;
              const Kx = rx.Po.from(Ox);
              (0, ux.downloadBlob)(new Blob([Kx], {
                type: "application/octet-stream"
              }), `${xx}.bloxdschem`)
            }))
          },
          onClose: () => {
            tx("cancel", {})
          },
          onChosenEdit: (xx, Hx, Ox, rx) => {
            tx("save-to-profile", {
              schematicId: xx,
              name: Hx,
              description: Ox,
              includeLobbyCode: rx
            })
          },
          onChosenNew: (xx, Hx, Ox) => {
            tx("save-to-profile", {
              schematicId: null,
              name: xx,
              description: Hx,
              includeLobbyCode: Ox
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === xx) ! function(xx) {
          let {
            ownedSchematics: Hx,
            onChosenFile: Ox,
            onChosenPreset: rx,
            onClose: Kx
          } = xx;
          ox.NotificationProvider.showCustomPopup({
            body: xx => (0, Nx.jsx)(fx, {
              ownedSchematics: Hx,
              onChosenFile: Ox,
              onChosenPreset: rx,
              onClose: xx
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Kx,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Hx,
          onChosenFile: async xx => {
            const Hx = rx.Po.from(await xx.arrayBuffer()),
              {
                gameNameWithVariation: cx,
                lobbyName: Jx
              } = (0, hx.c)();
            await (0, dx.postBinaryWithMetricsCookiesAndCustomResponse)(`${Ox}/schematic/upload-schematic`, Kx.C["upload-schematic"].toBuffer({
              gameNameWithVariation: cx,
              lobbyName: Jx,
              schematic: Hx
            }), {
              retries: 1
            }, dx.HttpPayloadType.json)
          },
          onChosenPreset: xx => {
            tx("load-from-profile", {
              schematicId: xx
            })
          },
          onClose: () => {
            tx("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === xx)(0, cx.d)({
          ownedSchematics: Array.isArray(Hx) ? Hx : Hx.schematics,
          currentWorldSchematicId: Array.isArray(Hx) ? null : Hx.currentWorldSchematicId,
          onClose: () => {
            tx("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === xx) {
          var Sx;
          const xx = null !== (Sx = Hx.schematic) && void 0 !== Sx ? Sx : Hx;
          (0, Tx.j)({
            schematic: xx,
            inSourceWorld: xx.schematicId === Hx.currentWorldSchematicId,
            onClose: () => {
              tx("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${xx}`)
      }(xx, Hx);
      else {
        const xx = JSON.stringify(Hx.data, null, 2);
        (0, ux.downloadBlob)(new Blob([xx], {
          type: "application/json"
        }), Hx.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);