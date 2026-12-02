export const id = 272;
export const ids = [272];
export const modules = {
  39056: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => nU,
      e: () => hU
    });
    var qU = yU(68),
      RU = yU(1687),
      DU = yU(1440),
      VU = yU(1812),
      kU = yU(5395),
      MU = yU(6397),
      ZU = yU(1548);

    function nU(UU) {
      let {
        loading: oU,
        schematics: yU,
        onSchematicPicked: qU,
        selectedSchematicIdList: RU = [],
        disableAutoExport: MU
      } = UU;
      const {
        t: nU
      } = (0, DU.J)();
      return (0, ZU.jsxs)("div", {
        className: "SchematicList",
        children: [oU && (0, ZU.jsx)(VU.b, {}), !oU && 0 === yU.length && (0, ZU.jsx)("div", {
          className: "NoSchematicsText",
          children: nU("worldBuilder:noSavedSchematic")
        }), !oU && yU.map((UU => (0, ZU.jsx)(kU.d, {
          source: {
            type: "schematic",
            schematic: UU
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            qU(UU)
          },
          isSelected: RU.includes(UU.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: UU.isAutoExported && MU,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, UU.schematicId)))]
      })
    }

    function TU(UU) {
      let {
        ownedSchematics: oU,
        currentWorldSchematicId: yU,
        onClose: RU
      } = UU;
      const {
        t: VU
      } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
      return (0, ZU.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === kU && (0, ZU.jsxs)(ZU.Fragment, {
          children: [(0, ZU.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: VU("worldBuilder:schematicList")
          }), (0, ZU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: VU("worldBuilder:clickSchematicForOptions")
          }), (0, ZU.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, ZU.jsx)(nU, {
              loading: !1,
              schematics: oU,
              onSchematicPicked: UU => {
                TU(UU)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== kU && (0, ZU.jsx)(MU.k, {
          schematic: kU,
          inSourceWorld: kU.schematicId === yU,
          onSchematicUpdate: UU => {
            TU(UU)
          },
          onClose: () => {
            TU(null), RU()
          }
        })]
      })
    }

    function hU(UU) {
      let {
        ownedSchematics: oU,
        currentWorldSchematicId: yU,
        onClose: qU
      } = UU;
      RU.NotificationProvider.showCustomPopup({
        body: UU => (0, ZU.jsx)(TU, {
          ownedSchematics: oU,
          currentWorldSchematicId: yU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: qU,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  55942: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      runClientGameMessage: () => QU
    });
    var qU = yU(2861),
      RU = yU(2895),
      DU = yU(1667),
      VU = yU(39056),
      kU = yU(6440),
      MU = yU(1350),
      ZU = yU.n(MU),
      nU = yU(68),
      TU = yU(1687),
      hU = yU(1799),
      PU = yU(411),
      pU = yU(1440),
      mU = yU(1721),
      CU = yU(1548);

    function wU(UU) {
      let {
        onFilePicked: oU
      } = UU;
      const {
        t: yU
      } = (0, pU.J)(), [qU, RU] = (0, nU.useState)(null), {
        getRootProps: DU,
        getInputProps: VU,
        isDragActive: MU
      } = (0, kU.e)({
        onDrop: UU => {
          UU.length > 0 && RU(UU[0])
        },
        useFsAccessApi: !1
      }), TU = qU && qU.size > 1024 * PU.Jd;
      return (0, CU.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, CU.jsxs)("div", {
          ...DU({
            className: ZU()("SchematicUpload", {
              ActiveDrag: MU
            })
          }),
          children: [(0, CU.jsx)("input", {
            ...VU({
              accept: ".bloxdschem"
            })
          }), !MU && qU ? (0, CU.jsxs)(CU.Fragment, {
            children: [(0, CU.jsx)("div", {
              className: ZU()("SchematicUploadIcon", "Active", {
                TooBig: TU
              }),
              children: (0, CU.jsx)(mU.c, {
                name: "file-lines"
              })
            }), (0, CU.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: qU.name
            })]
          }) : (0, CU.jsxs)(CU.Fragment, {
            children: [(0, CU.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, CU.jsx)(mU.c, {
                name: "up-from-bracket"
              })
            }), (0, CU.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: yU("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, CU.jsx)(hU.l, {
          disabled: TU || !qU,
          className: "SchematicUploadButton",
          onClick: () => {
            !TU && qU && oU(qU)
          },
          children: TU ? yU("worldBuilder:fileTooBig", {
            maxSizeKb: PU.Jd
          }) : yU("worldBuilder:upload")
        })]
      })
    }

    function KU(UU) {
      let {
        ownedSchematics: oU,
        onClose: yU,
        onChosenPreset: qU,
        onChosenFile: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)();
      return (0, CU.jsxs)(CU.Fragment, {
        children: [(0, CU.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: DU("worldBuilder:loadSchematic")
        }), (0, CU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: DU("worldBuilder:chooseOneOfYourSchematics")
        }), (0, CU.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, CU.jsx)(VU.d, {
            schematics: oU,
            onSchematicPicked: UU => {
              qU(UU.schematicId), yU()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, CU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: DU("worldBuilder:uploadNewSchematic")
        }), (0, CU.jsx)(wU, {
          onFilePicked: async UU => {
            try {
              await RU(UU)
            } catch (oU) {
              console.warn("Schematic upload failed", oU)
            } finally {
              yU()
            }
          }
        })]
      })
    }
    var FU = yU(6397),
      eU = yU(2028),
      lU = yU(5675),
      sU = yU(1477);

    function rU(UU) {
      var oU;
      let {
        ownedSchematics: yU,
        onClose: qU,
        onChosenEdit: RU,
        onChosenNew: DU,
        onChosenDownload: kU
      } = UU;
      const {
        t: MU
      } = (0, pU.J)(), [ZU, TU] = (0, nU.useState)("choose"), [PU, mU] = (0, nU.useState)(null), [wU, KU] = (0, nU.useState)(null);
      return (0, CU.jsxs)(CU.Fragment, {
        children: [(0, CU.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: MU("worldBuilder:saveSchematic")
        }), "choose" === ZU && (0, CU.jsxs)(CU.Fragment, {
          children: [(0, CU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: MU("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, CU.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, CU.jsx)(VU.d, {
              schematics: yU,
              onSchematicPicked: UU => {
                mU(UU.schematicId), KU("existing"), TU("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, CU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: MU("general:otherOptions")
          }), (0, CU.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, CU.jsx)(hU.l, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                KU("new"), TU("save")
              },
              children: MU("worldBuilder:saveAsNewSchematic")
            }), (0, CU.jsx)(hU.e, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                KU("file"), TU("save")
              },
              children: MU("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== ZU && (0, CU.jsx)(aU, {
          type: wU,
          ownedSchematics: yU,
          onSubmit: (UU, oU, yU) => {
            "file" === wU ? kU(oU, UU) : "new" === wU ? DU(oU, yU, UU) : RU(PU, oU, yU, UU), qU()
          },
          onBack: () => {
            TU("choose")
          },
          prepopName: "existing" === wU ? null === (oU = yU.find((UU => UU.schematicId === PU))) || void 0 === oU ? void 0 : oU.name : null
        })]
      })
    }

    function aU(UU) {
      let {
        type: oU,
        prepopName: yU,
        ownedSchematics: qU,
        onSubmit: RU,
        onBack: DU
      } = UU;
      const {
        t: VU
      } = (0, pU.J)(), [kU, MU] = (0, nU.useState)(""), [TU, PU] = (0, nU.useState)(""), [mU, wU] = (0, nU.useState)(null), [KU, FU] = (0, nU.useState)(!0), rU = UU => {
        var RU;
        UU = null !== (RU = UU) && void 0 !== RU ? RU : kU;
        const DU = (0, sU.nb)(UU, "new" === oU || "existing" === oU && UU !== yU);
        return DU ? (wU(VU(DU.translationKey, DU.params)), !1) : "new" === oU && qU.find((oU => oU.name === UU)) ? (wU(VU("worldBuilder:schematicAlreadyExists")), !1) : (wU(null), !0)
      };
      return (0, CU.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, CU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: VU("general:name")
        }), (0, CU.jsx)(eU.d, {
          className: ZU()("SaveSchematicName", {
            Error: mU
          }),
          forcedText: yU,
          onValueChange: UU => {
            MU(UU), rU(UU)
          },
          placeholderText: VU("worldBuilder:schematicNamePlaceholder"),
          maxLength: sU.db
        }), (0, CU.jsx)("h2", {
          className: ZU()("SaveSchematicError", {
            Hidden: !mU
          }),
          children: mU
        }), (0, CU.jsx)("h2", {
          className: ZU()("SchematicPopupSubtitle", {
            Hidden: "file" === oU
          }),
          children: VU("general:description")
        }), (0, CU.jsx)(eU.d, {
          className: ZU()("SaveSchematicDescription", {
            Hidden: "file" === oU
          }),
          onValueChange: PU,
          placeholderText: VU("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: sU.ab,
          useTextarea: !0
        }), (0, CU.jsxs)("div", {
          className: ZU()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === oU
          }),
          children: [(0, CU.jsx)(lU.c, {
            checked: KU,
            onChange: UU => {
              FU(UU.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, CU.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: VU("existing" === oU ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === oU && (0, CU.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: VU("worldBuilder:lobbyCodeWarning")
        }), (0, CU.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, CU.jsx)(hU.l, {
            className: "SaveSchematicButton",
            onClick: () => {
              rU() && RU(KU, kU, TU)
            },
            children: VU("file" === oU ? "general:download" : "general:save")
          }), (0, CU.jsx)(hU.L, {
            className: "SaveSchematicButton",
            onClick: DU,
            children: VU("general:cancel")
          })]
        })]
      })
    }
    var OU = yU(1449),
      JU = yU(2105),
      GU = yU(39702),
      YU = yU(1377);

    function QU(UU, oU) {
      if ("devDownloadJson" !== UU) ! function(UU, oU) {
        const yU = OU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, DU.d)().websocketUrl);
        let kU = !1;
        const MU = async (UU, oU) => {
          if (kU) return;
          kU = !0;
          const {
            gameNameWithVariation: qU,
            lobbyName: VU
          } = (0, DU.d)(), MU = {
            gameNameWithVariation: qU,
            lobbyName: VU
          };
          return await (0, YU.postJsonWithMetricsCookiesAndJsonResponse)(`${yU}/schematic/${UU}`, RU.A[UU].toBuffer({
            ...MU,
            ...oU
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === UU) ! function(UU) {
          let {
            ownedSchematics: oU,
            onChosenDownload: yU,
            onChosenEdit: qU,
            onChosenNew: RU,
            onClose: DU
          } = UU;
          TU.NotificationProvider.showCustomPopup({
            body: UU => (0, CU.jsx)(rU, {
              ownedSchematics: oU,
              onChosenDownload: yU,
              onChosenEdit: qU,
              onChosenNew: RU,
              onClose: UU
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: DU,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: oU,
          onChosenDownload: (UU, oU) => {
            MU("download-schematic", {
              name: UU,
              includeLobbyCode: oU
            }).then((oU => {
              let {
                buffer: {
                  data: yU
                }
              } = oU;
              const RU = qU.ZT.from(yU);
              (0, JU.downloadBlob)(new Blob([RU], {
                type: "application/octet-stream"
              }), `${UU}.bloxdschem`)
            }))
          },
          onClose: () => {
            MU("cancel", {})
          },
          onChosenEdit: (UU, oU, yU, qU) => {
            MU("save-to-profile", {
              schematicId: UU,
              name: oU,
              description: yU,
              includeLobbyCode: qU
            })
          },
          onChosenNew: (UU, oU, yU) => {
            MU("save-to-profile", {
              schematicId: null,
              name: UU,
              description: oU,
              includeLobbyCode: yU
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === UU) ! function(UU) {
          let {
            ownedSchematics: oU,
            onChosenFile: yU,
            onChosenPreset: qU,
            onClose: RU
          } = UU;
          TU.NotificationProvider.showCustomPopup({
            body: UU => (0, CU.jsx)(KU, {
              ownedSchematics: oU,
              onChosenFile: yU,
              onChosenPreset: qU,
              onClose: UU
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: RU,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: oU,
          onChosenFile: async UU => {
            const oU = qU.ZT.from(await UU.arrayBuffer()),
              {
                gameNameWithVariation: VU,
                lobbyName: kU
              } = (0, DU.d)();
            await (0, YU.postBinaryWithMetricsCookiesAndCustomResponse)(`${yU}/schematic/upload-schematic`, RU.A["upload-schematic"].toBuffer({
              gameNameWithVariation: VU,
              lobbyName: kU,
              schematic: oU
            }), {
              retries: 1
            }, YU.HttpPayloadType.json)
          },
          onChosenPreset: UU => {
            MU("load-from-profile", {
              schematicId: UU
            })
          },
          onClose: () => {
            MU("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, VU.e)({
          ownedSchematics: Array.isArray(oU) ? oU : oU.schematics,
          currentWorldSchematicId: Array.isArray(oU) ? null : oU.currentWorldSchematicId,
          onClose: () => {
            MU("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
          var ZU;
          const UU = null !== (ZU = oU.schematic) && void 0 !== ZU ? ZU : oU;
          (0, FU.l)({
            schematic: UU,
            inSourceWorld: UU.schematicId === oU.currentWorldSchematicId,
            presetGameCategory: (0, GU.j)(),
            onClose: () => {
              MU("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${UU}`)
      }(UU, oU);
      else {
        const UU = JSON.stringify(oU.data, null, 2);
        (0, JU.downloadBlob)(new Blob([UU], {
          type: "application/json"
        }), oU.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);