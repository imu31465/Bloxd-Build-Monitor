export const id = 248;
export const ids = [248];
export const modules = {
  37772: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      g: () => hX
    });
    var fX = CX(58),
      aX = CX(1503),
      nX = CX(1275),
      AX = CX(1479),
      oX = CX(4726),
      iX = CX(5665),
      LX = CX(1373);

    function cX(XX) {
      let {
        loading: RX,
        schematics: CX,
        onSchematicPicked: fX,
        selectedSchematicIdList: aX = [],
        disableAutoExport: iX
      } = XX;
      const {
        t: cX
      } = (0, nX.E)();
      return (0, LX.jsxs)("div", {
        className: "SchematicList",
        children: [RX && (0, LX.jsx)(AX.c, {}), !RX && 0 === CX.length && (0, LX.jsx)("div", {
          className: "NoSchematicsText",
          children: cX("worldBuilder:noSavedSchematic")
        }), !RX && CX.map((XX => (0, LX.jsx)(oX.f, {
          source: {
            type: "schematic",
            schematic: XX
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            fX(XX)
          },
          isSelected: aX.includes(XX.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: XX.isAutoExported && iX,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, XX.schematicId)))]
      })
    }

    function dX(XX) {
      let {
        ownedSchematics: RX,
        currentWorldSchematicId: CX,
        onClose: aX
      } = XX;
      const {
        t: AX
      } = (0, nX.E)(), [oX, dX] = (0, fX.useState)(null);
      return (0, LX.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === oX && (0, LX.jsxs)(LX.Fragment, {
          children: [(0, LX.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: AX("worldBuilder:schematicList")
          }), (0, LX.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: AX("worldBuilder:clickSchematicForOptions")
          }), (0, LX.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, LX.jsx)(cX, {
              loading: !1,
              schematics: RX,
              onSchematicPicked: XX => {
                dX(XX)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== oX && (0, LX.jsx)(iX.l, {
          schematic: oX,
          inSourceWorld: oX.schematicId === CX,
          onSchematicUpdate: XX => {
            dX(XX)
          },
          onClose: () => {
            dX(null), aX()
          }
        })]
      })
    }

    function hX(XX) {
      let {
        ownedSchematics: RX,
        currentWorldSchematicId: CX,
        onClose: fX
      } = XX;
      aX.NotificationProvider.showCustomPopup({
        body: XX => (0, LX.jsx)(dX, {
          ownedSchematics: RX,
          currentWorldSchematicId: CX,
          onClose: XX
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: fX,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  54128: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      runClientGameMessage: () => BX
    });
    var fX = CX(2512),
      aX = CX(2554),
      nX = CX(1459),
      AX = CX(37772),
      oX = CX(5821),
      iX = CX(1189),
      LX = CX.n(iX),
      cX = CX(58),
      dX = CX(1503),
      hX = CX(1590),
      PX = CX(395),
      GX = CX(1275),
      NX = CX(1482),
      eX = CX(1373);

    function bX(XX) {
      let {
        onFilePicked: RX
      } = XX;
      const {
        t: CX
      } = (0, GX.E)(), [fX, aX] = (0, cX.useState)(null), {
        getRootProps: nX,
        getInputProps: AX,
        isDragActive: iX
      } = (0, oX.b)({
        onDrop: XX => {
          XX.length > 0 && aX(XX[0])
        },
        useFsAccessApi: !1
      }), dX = fX && fX.size > 1024 * PX.Id;
      return (0, eX.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, eX.jsxs)("div", {
          ...nX({
            className: LX()("SchematicUpload", {
              ActiveDrag: iX
            })
          }),
          children: [(0, eX.jsx)("input", {
            ...AX({
              accept: ".bloxdschem"
            })
          }), !iX && fX ? (0, eX.jsxs)(eX.Fragment, {
            children: [(0, eX.jsx)("div", {
              className: LX()("SchematicUploadIcon", "Active", {
                TooBig: dX
              }),
              children: (0, eX.jsx)(NX.c, {
                name: "file-lines"
              })
            }), (0, eX.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: fX.name
            })]
          }) : (0, eX.jsxs)(eX.Fragment, {
            children: [(0, eX.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, eX.jsx)(NX.c, {
                name: "up-from-bracket"
              })
            }), (0, eX.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: CX("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, eX.jsx)(hX.n, {
          disabled: dX || !fX,
          className: "SchematicUploadButton",
          onClick: () => {
            !dX && fX && RX(fX)
          },
          children: dX ? CX("worldBuilder:fileTooBig", {
            maxSizeKb: PX.Id
          }) : CX("worldBuilder:upload")
        })]
      })
    }

    function QX(XX) {
      let {
        ownedSchematics: RX,
        onClose: CX,
        onChosenPreset: fX,
        onChosenFile: aX
      } = XX;
      const {
        t: nX
      } = (0, GX.E)();
      return (0, eX.jsxs)(eX.Fragment, {
        children: [(0, eX.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: nX("worldBuilder:loadSchematic")
        }), (0, eX.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: nX("worldBuilder:chooseOneOfYourSchematics")
        }), (0, eX.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, eX.jsx)(AX.e, {
            schematics: RX,
            onSchematicPicked: XX => {
              fX(XX.schematicId), CX()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, eX.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: nX("worldBuilder:uploadNewSchematic")
        }), (0, eX.jsx)(bX, {
          onFilePicked: async XX => {
            try {
              await aX(XX)
            } catch (RX) {
              console.warn("Schematic upload failed", RX)
            } finally {
              CX()
            }
          }
        })]
      })
    }
    var TX = CX(5665),
      uX = CX(1860),
      jX = CX(5026),
      SX = CX(1314);

    function zX(XX) {
      var RX;
      let {
        ownedSchematics: CX,
        onClose: fX,
        onChosenEdit: aX,
        onChosenNew: nX,
        onChosenDownload: oX
      } = XX;
      const {
        t: iX
      } = (0, GX.E)(), [LX, dX] = (0, cX.useState)("choose"), [PX, NX] = (0, cX.useState)(null), [bX, QX] = (0, cX.useState)(null);
      return (0, eX.jsxs)(eX.Fragment, {
        children: [(0, eX.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: iX("worldBuilder:saveSchematic")
        }), "choose" === LX && (0, eX.jsxs)(eX.Fragment, {
          children: [(0, eX.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: iX("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, eX.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, eX.jsx)(AX.e, {
              schematics: CX,
              onSchematicPicked: XX => {
                NX(XX.schematicId), QX("existing"), dX("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, eX.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: iX("general:otherOptions")
          }), (0, eX.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, eX.jsx)(hX.n, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                QX("new"), dX("save")
              },
              children: iX("worldBuilder:saveAsNewSchematic")
            }), (0, eX.jsx)(hX.d, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                QX("file"), dX("save")
              },
              children: iX("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== LX && (0, eX.jsx)(WX, {
          type: bX,
          ownedSchematics: CX,
          onSubmit: (XX, RX, CX) => {
            "file" === bX ? oX(RX, XX) : "new" === bX ? nX(RX, CX, XX) : aX(PX, RX, CX, XX), fX()
          },
          onBack: () => {
            dX("choose")
          },
          prepopName: "existing" === bX ? null === (RX = CX.find((XX => XX.schematicId === PX))) || void 0 === RX ? void 0 : RX.name : null
        })]
      })
    }

    function WX(XX) {
      let {
        type: RX,
        prepopName: CX,
        ownedSchematics: fX,
        onSubmit: aX,
        onBack: nX
      } = XX;
      const {
        t: AX
      } = (0, GX.E)(), [oX, iX] = (0, cX.useState)(""), [dX, PX] = (0, cX.useState)(""), [NX, bX] = (0, cX.useState)(null), [QX, TX] = (0, cX.useState)(!0), zX = XX => {
        var aX;
        XX = null !== (aX = XX) && void 0 !== aX ? aX : oX;
        const nX = (0, SX.ub)(XX, "new" === RX || "existing" === RX && XX !== CX);
        return nX ? (bX(AX(nX.translationKey, nX.params)), !1) : "new" === RX && fX.find((RX => RX.name === XX)) ? (bX(AX("worldBuilder:schematicAlreadyExists")), !1) : (bX(null), !0)
      };
      return (0, eX.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, eX.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: AX("general:name")
        }), (0, eX.jsx)(uX.c, {
          className: LX()("SaveSchematicName", {
            Error: NX
          }),
          forcedText: CX,
          onValueChange: XX => {
            iX(XX), zX(XX)
          },
          placeholderText: AX("worldBuilder:schematicNamePlaceholder"),
          maxLength: SX.jb
        }), (0, eX.jsx)("h2", {
          className: LX()("SaveSchematicError", {
            Hidden: !NX
          }),
          children: NX
        }), (0, eX.jsx)("h2", {
          className: LX()("SchematicPopupSubtitle", {
            Hidden: "file" === RX
          }),
          children: AX("general:description")
        }), (0, eX.jsx)(uX.c, {
          className: LX()("SaveSchematicDescription", {
            Hidden: "file" === RX
          }),
          onValueChange: PX,
          placeholderText: AX("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: SX.gb,
          useTextarea: !0
        }), (0, eX.jsxs)("div", {
          className: LX()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === RX
          }),
          children: [(0, eX.jsx)(jX.c, {
            checked: QX,
            onChange: XX => {
              TX(XX.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, eX.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: AX("existing" === RX ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === RX && (0, eX.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: AX("worldBuilder:lobbyCodeWarning")
        }), (0, eX.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, eX.jsx)(hX.n, {
            className: "SaveSchematicButton",
            onClick: () => {
              zX() && aX(QX, oX, dX)
            },
            children: AX("file" === RX ? "general:download" : "general:save")
          }), (0, eX.jsx)(hX.I, {
            className: "SaveSchematicButton",
            onClick: nX,
            children: AX("general:cancel")
          })]
        })]
      })
    }
    var ZX = CX(1288),
      JX = CX(1926),
      pX = CX(1216);

    function BX(XX, RX) {
      if ("devDownloadJson" !== XX) ! function(XX, RX) {
        const CX = ZX.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, nX.b)().websocketUrl);
        let oX = !1;
        const iX = async (XX, RX) => {
          if (oX) return;
          oX = !0;
          const {
            gameNameWithVariation: fX,
            lobbyName: AX
          } = (0, nX.b)(), iX = {
            gameNameWithVariation: fX,
            lobbyName: AX
          };
          return await (0, pX.postJsonWithMetricsCookiesAndJsonResponse)(`${CX}/schematic/${XX}`, aX.z[XX].toBuffer({
            ...iX,
            ...RX
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === XX) ! function(XX) {
          let {
            ownedSchematics: RX,
            onChosenDownload: CX,
            onChosenEdit: fX,
            onChosenNew: aX,
            onClose: nX
          } = XX;
          dX.NotificationProvider.showCustomPopup({
            body: XX => (0, eX.jsx)(zX, {
              ownedSchematics: RX,
              onChosenDownload: CX,
              onChosenEdit: fX,
              onChosenNew: aX,
              onClose: XX
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: nX,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: RX,
          onChosenDownload: (XX, RX) => {
            iX("download-schematic", {
              name: XX,
              includeLobbyCode: RX
            }).then((RX => {
              let {
                buffer: {
                  data: CX
                }
              } = RX;
              const aX = fX.bd.from(CX);
              (0, JX.downloadBlob)(new Blob([aX], {
                type: "application/octet-stream"
              }), `${XX}.bloxdschem`)
            }))
          },
          onClose: () => {
            iX("cancel", {})
          },
          onChosenEdit: (XX, RX, CX, fX) => {
            iX("save-to-profile", {
              schematicId: XX,
              name: RX,
              description: CX,
              includeLobbyCode: fX
            })
          },
          onChosenNew: (XX, RX, CX) => {
            iX("save-to-profile", {
              schematicId: null,
              name: XX,
              description: RX,
              includeLobbyCode: CX
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === XX) ! function(XX) {
          let {
            ownedSchematics: RX,
            onChosenFile: CX,
            onChosenPreset: fX,
            onClose: aX
          } = XX;
          dX.NotificationProvider.showCustomPopup({
            body: XX => (0, eX.jsx)(QX, {
              ownedSchematics: RX,
              onChosenFile: CX,
              onChosenPreset: fX,
              onClose: XX
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: aX,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: RX,
          onChosenFile: async XX => {
            const RX = fX.bd.from(await XX.arrayBuffer()),
              {
                gameNameWithVariation: AX,
                lobbyName: oX
              } = (0, nX.b)();
            await (0, pX.postBinaryWithMetricsCookiesAndCustomResponse)(`${CX}/schematic/upload-schematic`, aX.z["upload-schematic"].toBuffer({
              gameNameWithVariation: AX,
              lobbyName: oX,
              schematic: RX
            }), {
              retries: 1
            }, pX.HttpPayloadType.json)
          },
          onChosenPreset: XX => {
            iX("load-from-profile", {
              schematicId: XX
            })
          },
          onClose: () => {
            iX("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === XX)(0, AX.g)({
          ownedSchematics: Array.isArray(RX) ? RX : RX.schematics,
          currentWorldSchematicId: Array.isArray(RX) ? null : RX.currentWorldSchematicId,
          onClose: () => {
            iX("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === XX) {
          var LX;
          const XX = null !== (LX = RX.schematic) && void 0 !== LX ? LX : RX;
          (0, TX.n)({
            schematic: XX,
            inSourceWorld: XX.schematicId === RX.currentWorldSchematicId,
            onClose: () => {
              iX("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${XX}`)
      }(XX, RX);
      else {
        const XX = JSON.stringify(RX.data, null, 2);
        (0, JX.downloadBlob)(new Blob([XX], {
          type: "application/json"
        }), RX.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);