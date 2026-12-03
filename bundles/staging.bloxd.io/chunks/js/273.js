export const id = 273;
export const ids = [273];
export const modules = {
  39473: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      g: () => WU
    });
    var tU = FU(55),
      aU = FU(1667),
      gU = FU(1424),
      pU = FU(1811),
      nU = FU(5537),
      NU = FU(6542),
      dU = FU(1548);

    function AU(UU) {
      let {
        loading: uU,
        schematics: FU,
        onSchematicPicked: tU,
        selectedSchematicIdList: aU = [],
        disableAutoExport: NU
      } = UU;
      const {
        t: AU
      } = (0, gU.C)();
      return (0, dU.jsxs)("div", {
        className: "SchematicList",
        children: [uU && (0, dU.jsx)(pU.d, {}), !uU && 0 === FU.length && (0, dU.jsx)("div", {
          className: "NoSchematicsText",
          children: AU("worldBuilder:noSavedSchematic")
        }), !uU && FU.map((UU => (0, dU.jsx)(nU.f, {
          source: {
            type: "schematic",
            schematic: UU
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            tU(UU)
          },
          isSelected: aU.includes(UU.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: UU.isAutoExported && NU,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, UU.schematicId)))]
      })
    }

    function oU(UU) {
      let {
        ownedSchematics: uU,
        currentWorldSchematicId: FU,
        onClose: aU
      } = UU;
      const {
        t: pU
      } = (0, gU.C)(), [nU, oU] = (0, tU.useState)(null);
      return (0, dU.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === nU && (0, dU.jsxs)(dU.Fragment, {
          children: [(0, dU.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: pU("worldBuilder:schematicList")
          }), (0, dU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: pU("worldBuilder:clickSchematicForOptions")
          }), (0, dU.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, dU.jsx)(AU, {
              loading: !1,
              schematics: uU,
              onSchematicPicked: UU => {
                oU(UU)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== nU && (0, dU.jsx)(NU.g, {
          schematic: nU,
          inSourceWorld: nU.schematicId === FU,
          onSchematicUpdate: UU => {
            oU(UU)
          },
          onClose: () => {
            oU(null), aU()
          }
        })]
      })
    }

    function WU(UU) {
      let {
        ownedSchematics: uU,
        currentWorldSchematicId: FU,
        onClose: tU
      } = UU;
      aU.NotificationProvider.showCustomPopup({
        body: UU => (0, dU.jsx)(oU, {
          ownedSchematics: uU,
          currentWorldSchematicId: FU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tU,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  56586: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      runClientGameMessage: () => zU
    });
    var tU = FU(2899),
      aU = FU(2944),
      gU = FU(1646),
      pU = FU(39473),
      nU = FU(6583),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(55),
      oU = FU(1667),
      WU = FU(1796),
      KU = FU(384),
      xU = FU(1424),
      LU = FU(1712),
      eU = FU(1548);

    function bU(UU) {
      let {
        onFilePicked: uU
      } = UU;
      const {
        t: FU
      } = (0, xU.C)(), [tU, aU] = (0, AU.useState)(null), {
        getRootProps: gU,
        getInputProps: pU,
        isDragActive: NU
      } = (0, nU.e)({
        onDrop: UU => {
          UU.length > 0 && aU(UU[0])
        },
        useFsAccessApi: !1
      }), oU = tU && tU.size > 1024 * KU.md;
      return (0, eU.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, eU.jsxs)("div", {
          ...gU({
            className: dU()("SchematicUpload", {
              ActiveDrag: NU
            })
          }),
          children: [(0, eU.jsx)("input", {
            ...pU({
              accept: ".bloxdschem"
            })
          }), !NU && tU ? (0, eU.jsxs)(eU.Fragment, {
            children: [(0, eU.jsx)("div", {
              className: dU()("SchematicUploadIcon", "Active", {
                TooBig: oU
              }),
              children: (0, eU.jsx)(LU.c, {
                name: "file-lines"
              })
            }), (0, eU.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: tU.name
            })]
          }) : (0, eU.jsxs)(eU.Fragment, {
            children: [(0, eU.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, eU.jsx)(LU.c, {
                name: "up-from-bracket"
              })
            }), (0, eU.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: FU("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, eU.jsx)(WU.r, {
          disabled: oU || !tU,
          className: "SchematicUploadButton",
          onClick: () => {
            !oU && tU && uU(tU)
          },
          children: oU ? FU("worldBuilder:fileTooBig", {
            maxSizeKb: KU.md
          }) : FU("worldBuilder:upload")
        })]
      })
    }

    function qU(UU) {
      let {
        ownedSchematics: uU,
        onClose: FU,
        onChosenPreset: tU,
        onChosenFile: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)();
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: gU("worldBuilder:loadSchematic")
        }), (0, eU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: gU("worldBuilder:chooseOneOfYourSchematics")
        }), (0, eU.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, eU.jsx)(pU.c, {
            schematics: uU,
            onSchematicPicked: UU => {
              tU(UU.schematicId), FU()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, eU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: gU("worldBuilder:uploadNewSchematic")
        }), (0, eU.jsx)(bU, {
          onFilePicked: async UU => {
            try {
              await aU(UU)
            } catch (uU) {
              console.warn("Schematic upload failed", uU)
            } finally {
              FU()
            }
          }
        })]
      })
    }
    var CU = FU(6542),
      vU = FU(2075),
      iU = FU(5834),
      sU = FU(1471);

    function GU(UU) {
      var uU;
      let {
        ownedSchematics: FU,
        onClose: tU,
        onChosenEdit: aU,
        onChosenNew: gU,
        onChosenDownload: nU
      } = UU;
      const {
        t: NU
      } = (0, xU.C)(), [dU, oU] = (0, AU.useState)("choose"), [KU, LU] = (0, AU.useState)(null), [bU, qU] = (0, AU.useState)(null);
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: NU("worldBuilder:saveSchematic")
        }), "choose" === dU && (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: NU("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, eU.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, eU.jsx)(pU.c, {
              schematics: FU,
              onSchematicPicked: UU => {
                LU(UU.schematicId), qU("existing"), oU("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, eU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: NU("general:otherOptions")
          }), (0, eU.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, eU.jsx)(WU.r, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                qU("new"), oU("save")
              },
              children: NU("worldBuilder:saveAsNewSchematic")
            }), (0, eU.jsx)(WU.f, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                qU("file"), oU("save")
              },
              children: NU("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== dU && (0, eU.jsx)(PU, {
          type: bU,
          ownedSchematics: FU,
          onSubmit: (UU, uU, FU) => {
            "file" === bU ? nU(uU, UU) : "new" === bU ? gU(uU, FU, UU) : aU(KU, uU, FU, UU), tU()
          },
          onBack: () => {
            oU("choose")
          },
          prepopName: "existing" === bU ? null === (uU = FU.find((UU => UU.schematicId === KU))) || void 0 === uU ? void 0 : uU.name : null
        })]
      })
    }

    function PU(UU) {
      let {
        type: uU,
        prepopName: FU,
        ownedSchematics: tU,
        onSubmit: aU,
        onBack: gU
      } = UU;
      const {
        t: pU
      } = (0, xU.C)(), [nU, NU] = (0, AU.useState)(""), [oU, KU] = (0, AU.useState)(""), [LU, bU] = (0, AU.useState)(null), [qU, CU] = (0, AU.useState)(!0), GU = UU => {
        var aU;
        UU = null !== (aU = UU) && void 0 !== aU ? aU : nU;
        const gU = (0, sU.Bb)(UU, "new" === uU || "existing" === uU && UU !== FU);
        return gU ? (bU(pU(gU.translationKey, gU.params)), !1) : "new" === uU && tU.find((uU => uU.name === UU)) ? (bU(pU("worldBuilder:schematicAlreadyExists")), !1) : (bU(null), !0)
      };
      return (0, eU.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, eU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: pU("general:name")
        }), (0, eU.jsx)(vU.c, {
          className: dU()("SaveSchematicName", {
            Error: LU
          }),
          forcedText: FU,
          onValueChange: UU => {
            NU(UU), GU(UU)
          },
          placeholderText: pU("worldBuilder:schematicNamePlaceholder"),
          maxLength: sU.wb
        }), (0, eU.jsx)("h2", {
          className: dU()("SaveSchematicError", {
            Hidden: !LU
          }),
          children: LU
        }), (0, eU.jsx)("h2", {
          className: dU()("SchematicPopupSubtitle", {
            Hidden: "file" === uU
          }),
          children: pU("general:description")
        }), (0, eU.jsx)(vU.c, {
          className: dU()("SaveSchematicDescription", {
            Hidden: "file" === uU
          }),
          onValueChange: KU,
          placeholderText: pU("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: sU.tb,
          useTextarea: !0
        }), (0, eU.jsxs)("div", {
          className: dU()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === uU
          }),
          children: [(0, eU.jsx)(iU.d, {
            checked: qU,
            onChange: UU => {
              CU(UU.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, eU.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: pU("existing" === uU ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === uU && (0, eU.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: pU("worldBuilder:lobbyCodeWarning")
        }), (0, eU.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, eU.jsx)(WU.r, {
            className: "SaveSchematicButton",
            onClick: () => {
              GU() && aU(qU, nU, oU)
            },
            children: pU("file" === uU ? "general:download" : "general:save")
          }), (0, eU.jsx)(WU.W, {
            className: "SaveSchematicButton",
            onClick: gU,
            children: pU("general:cancel")
          })]
        })]
      })
    }
    var hU = FU(1437),
      EU = FU(2155),
      yU = FU(40131),
      cU = FU(1345);

    function zU(UU, uU) {
      if ("devDownloadJson" !== UU) ! function(UU, uU) {
        const FU = hU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, gU.c)().websocketUrl);
        let nU = !1;
        const NU = async (UU, uU) => {
          if (nU) return;
          nU = !0;
          const {
            gameNameWithVariation: tU,
            lobbyName: pU
          } = (0, gU.c)(), NU = {
            gameNameWithVariation: tU,
            lobbyName: pU
          };
          return await (0, cU.postJsonWithMetricsCookiesAndJsonResponse)(`${FU}/schematic/${UU}`, aU.A[UU].toBuffer({
            ...NU,
            ...uU
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === UU) ! function(UU) {
          let {
            ownedSchematics: uU,
            onChosenDownload: FU,
            onChosenEdit: tU,
            onChosenNew: aU,
            onClose: gU
          } = UU;
          oU.NotificationProvider.showCustomPopup({
            body: UU => (0, eU.jsx)(GU, {
              ownedSchematics: uU,
              onChosenDownload: FU,
              onChosenEdit: tU,
              onChosenNew: aU,
              onClose: UU
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: gU,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: uU,
          onChosenDownload: (UU, uU) => {
            NU("download-schematic", {
              name: UU,
              includeLobbyCode: uU
            }).then((uU => {
              let {
                buffer: {
                  data: FU
                }
              } = uU;
              const aU = tU.po.from(FU);
              (0, EU.downloadBlob)(new Blob([aU], {
                type: "application/octet-stream"
              }), `${UU}.bloxdschem`)
            }))
          },
          onClose: () => {
            NU("cancel", {})
          },
          onChosenEdit: (UU, uU, FU, tU) => {
            NU("save-to-profile", {
              schematicId: UU,
              name: uU,
              description: FU,
              includeLobbyCode: tU
            })
          },
          onChosenNew: (UU, uU, FU) => {
            NU("save-to-profile", {
              schematicId: null,
              name: UU,
              description: uU,
              includeLobbyCode: FU
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === UU) ! function(UU) {
          let {
            ownedSchematics: uU,
            onChosenFile: FU,
            onChosenPreset: tU,
            onClose: aU
          } = UU;
          oU.NotificationProvider.showCustomPopup({
            body: UU => (0, eU.jsx)(qU, {
              ownedSchematics: uU,
              onChosenFile: FU,
              onChosenPreset: tU,
              onClose: UU
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: aU,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: uU,
          onChosenFile: async UU => {
            const uU = tU.po.from(await UU.arrayBuffer()),
              {
                gameNameWithVariation: pU,
                lobbyName: nU
              } = (0, gU.c)();
            await (0, cU.postBinaryWithMetricsCookiesAndCustomResponse)(`${FU}/schematic/upload-schematic`, aU.A["upload-schematic"].toBuffer({
              gameNameWithVariation: pU,
              lobbyName: nU,
              schematic: uU
            }), {
              retries: 1
            }, cU.HttpPayloadType.json)
          },
          onChosenPreset: UU => {
            NU("load-from-profile", {
              schematicId: UU
            })
          },
          onClose: () => {
            NU("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, pU.g)({
          ownedSchematics: Array.isArray(uU) ? uU : uU.schematics,
          currentWorldSchematicId: Array.isArray(uU) ? null : uU.currentWorldSchematicId,
          onClose: () => {
            NU("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
          var dU;
          const UU = null !== (dU = uU.schematic) && void 0 !== dU ? dU : uU;
          (0, CU.j)({
            schematic: UU,
            inSourceWorld: UU.schematicId === uU.currentWorldSchematicId,
            presetGameCategory: (0, yU.i)(),
            onClose: () => {
              NU("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${UU}`)
      }(UU, uU);
      else {
        const UU = JSON.stringify(uU.data, null, 2);
        (0, EU.downloadBlob)(new Blob([UU], {
          type: "application/json"
        }), uU.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);