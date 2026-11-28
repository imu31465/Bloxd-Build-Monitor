export const id = 248;
export const ids = [248];
export const modules = {
  37820: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      g: () => SJ
    });
    var eJ = cJ(45),
      sJ = cJ(1427),
      nJ = cJ(1201),
      WJ = cJ(1400),
      PJ = cJ(4820),
      xJ = cJ(5807),
      FJ = cJ(1317);

    function iJ(JJ) {
      let {
        loading: ZJ,
        schematics: cJ,
        onSchematicPicked: eJ,
        selectedSchematicIdList: sJ = [],
        disableAutoExport: xJ
      } = JJ;
      const {
        t: iJ
      } = (0, nJ.y)();
      return (0, FJ.jsxs)("div", {
        className: "SchematicList",
        children: [ZJ && (0, FJ.jsx)(WJ.d, {}), !ZJ && 0 === cJ.length && (0, FJ.jsx)("div", {
          className: "NoSchematicsText",
          children: iJ("worldBuilder:noSavedSchematic")
        }), !ZJ && cJ.map((JJ => (0, FJ.jsx)(PJ.h, {
          source: {
            type: "schematic",
            schematic: JJ
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            eJ(JJ)
          },
          isSelected: sJ.includes(JJ.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: JJ.isAutoExported && xJ,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, JJ.schematicId)))]
      })
    }

    function hJ(JJ) {
      let {
        ownedSchematics: ZJ,
        currentWorldSchematicId: cJ,
        onClose: sJ
      } = JJ;
      const {
        t: WJ
      } = (0, nJ.y)(), [PJ, hJ] = (0, eJ.useState)(null);
      return (0, FJ.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === PJ && (0, FJ.jsxs)(FJ.Fragment, {
          children: [(0, FJ.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: WJ("worldBuilder:schematicList")
          }), (0, FJ.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: WJ("worldBuilder:clickSchematicForOptions")
          }), (0, FJ.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, FJ.jsx)(iJ, {
              loading: !1,
              schematics: ZJ,
              onSchematicPicked: JJ => {
                hJ(JJ)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== PJ && (0, FJ.jsx)(xJ.i, {
          schematic: PJ,
          inSourceWorld: PJ.schematicId === cJ,
          onSchematicUpdate: JJ => {
            hJ(JJ)
          },
          onClose: () => {
            hJ(null), sJ()
          }
        })]
      })
    }

    function SJ(JJ) {
      let {
        ownedSchematics: ZJ,
        currentWorldSchematicId: cJ,
        onClose: eJ
      } = JJ;
      sJ.NotificationProvider.showCustomPopup({
        body: JJ => (0, FJ.jsx)(hJ, {
          ownedSchematics: ZJ,
          currentWorldSchematicId: cJ,
          onClose: JJ
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: eJ,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  54323: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      runClientGameMessage: () => vJ
    });
    var eJ = cJ(2461),
      sJ = cJ(2498),
      nJ = cJ(1385),
      WJ = cJ(37820),
      PJ = cJ(5965),
      xJ = cJ(1116),
      FJ = cJ.n(xJ),
      iJ = cJ(45),
      hJ = cJ(1427),
      SJ = cJ(1536),
      RJ = cJ(378),
      CJ = cJ(1201),
      tJ = cJ(1409),
      gJ = cJ(1317);

    function pJ(JJ) {
      let {
        onFilePicked: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, CJ.y)(), [eJ, sJ] = (0, iJ.useState)(null), {
        getRootProps: nJ,
        getInputProps: WJ,
        isDragActive: xJ
      } = (0, PJ.e)({
        onDrop: JJ => {
          JJ.length > 0 && sJ(JJ[0])
        },
        useFsAccessApi: !1
      }), hJ = eJ && eJ.size > 1024 * RJ.td;
      return (0, gJ.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, gJ.jsxs)("div", {
          ...nJ({
            className: FJ()("SchematicUpload", {
              ActiveDrag: xJ
            })
          }),
          children: [(0, gJ.jsx)("input", {
            ...WJ({
              accept: ".bloxdschem"
            })
          }), !xJ && eJ ? (0, gJ.jsxs)(gJ.Fragment, {
            children: [(0, gJ.jsx)("div", {
              className: FJ()("SchematicUploadIcon", "Active", {
                TooBig: hJ
              }),
              children: (0, gJ.jsx)(tJ.e, {
                name: "file-lines"
              })
            }), (0, gJ.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: eJ.name
            })]
          }) : (0, gJ.jsxs)(gJ.Fragment, {
            children: [(0, gJ.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, gJ.jsx)(tJ.e, {
                name: "up-from-bracket"
              })
            }), (0, gJ.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: cJ("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, gJ.jsx)(SJ.o, {
          disabled: hJ || !eJ,
          className: "SchematicUploadButton",
          onClick: () => {
            !hJ && eJ && ZJ(eJ)
          },
          children: hJ ? cJ("worldBuilder:fileTooBig", {
            maxSizeKb: RJ.td
          }) : cJ("worldBuilder:upload")
        })]
      })
    }

    function qJ(JJ) {
      let {
        ownedSchematics: ZJ,
        onClose: cJ,
        onChosenPreset: eJ,
        onChosenFile: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, CJ.y)();
      return (0, gJ.jsxs)(gJ.Fragment, {
        children: [(0, gJ.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: nJ("worldBuilder:loadSchematic")
        }), (0, gJ.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: nJ("worldBuilder:chooseOneOfYourSchematics")
        }), (0, gJ.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, gJ.jsx)(WJ.c, {
            schematics: ZJ,
            onSchematicPicked: JJ => {
              eJ(JJ.schematicId), cJ()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, gJ.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: nJ("worldBuilder:uploadNewSchematic")
        }), (0, gJ.jsx)(pJ, {
          onFilePicked: async JJ => {
            try {
              await sJ(JJ)
            } catch (ZJ) {
              console.warn("Schematic upload failed", ZJ)
            } finally {
              cJ()
            }
          }
        })]
      })
    }
    var jJ = cJ(5807),
      IJ = cJ(1803),
      wJ = cJ(5128),
      LJ = cJ(1247);

    function AJ(JJ) {
      var ZJ;
      let {
        ownedSchematics: cJ,
        onClose: eJ,
        onChosenEdit: sJ,
        onChosenNew: nJ,
        onChosenDownload: PJ
      } = JJ;
      const {
        t: xJ
      } = (0, CJ.y)(), [FJ, hJ] = (0, iJ.useState)("choose"), [RJ, tJ] = (0, iJ.useState)(null), [pJ, qJ] = (0, iJ.useState)(null);
      return (0, gJ.jsxs)(gJ.Fragment, {
        children: [(0, gJ.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: xJ("worldBuilder:saveSchematic")
        }), "choose" === FJ && (0, gJ.jsxs)(gJ.Fragment, {
          children: [(0, gJ.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: xJ("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, gJ.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, gJ.jsx)(WJ.c, {
              schematics: cJ,
              onSchematicPicked: JJ => {
                tJ(JJ.schematicId), qJ("existing"), hJ("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, gJ.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: xJ("general:otherOptions")
          }), (0, gJ.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, gJ.jsx)(SJ.o, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                qJ("new"), hJ("save")
              },
              children: xJ("worldBuilder:saveAsNewSchematic")
            }), (0, gJ.jsx)(SJ.e, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                qJ("file"), hJ("save")
              },
              children: xJ("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== FJ && (0, gJ.jsx)(bJ, {
          type: pJ,
          ownedSchematics: cJ,
          onSubmit: (JJ, ZJ, cJ) => {
            "file" === pJ ? PJ(ZJ, JJ) : "new" === pJ ? nJ(ZJ, cJ, JJ) : sJ(RJ, ZJ, cJ, JJ), eJ()
          },
          onBack: () => {
            hJ("choose")
          },
          prepopName: "existing" === pJ ? null === (ZJ = cJ.find((JJ => JJ.schematicId === RJ))) || void 0 === ZJ ? void 0 : ZJ.name : null
        })]
      })
    }

    function bJ(JJ) {
      let {
        type: ZJ,
        prepopName: cJ,
        ownedSchematics: eJ,
        onSubmit: sJ,
        onBack: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, CJ.y)(), [PJ, xJ] = (0, iJ.useState)(""), [hJ, RJ] = (0, iJ.useState)(""), [tJ, pJ] = (0, iJ.useState)(null), [qJ, jJ] = (0, iJ.useState)(!0), AJ = JJ => {
        var sJ;
        JJ = null !== (sJ = JJ) && void 0 !== sJ ? sJ : PJ;
        const nJ = (0, LJ.sb)(JJ, "new" === ZJ || "existing" === ZJ && JJ !== cJ);
        return nJ ? (pJ(WJ(nJ.translationKey, nJ.params)), !1) : "new" === ZJ && eJ.find((ZJ => ZJ.name === JJ)) ? (pJ(WJ("worldBuilder:schematicAlreadyExists")), !1) : (pJ(null), !0)
      };
      return (0, gJ.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, gJ.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: WJ("general:name")
        }), (0, gJ.jsx)(IJ.d, {
          className: FJ()("SaveSchematicName", {
            Error: tJ
          }),
          forcedText: cJ,
          onValueChange: JJ => {
            xJ(JJ), AJ(JJ)
          },
          placeholderText: WJ("worldBuilder:schematicNamePlaceholder"),
          maxLength: LJ.kb
        }), (0, gJ.jsx)("h2", {
          className: FJ()("SaveSchematicError", {
            Hidden: !tJ
          }),
          children: tJ
        }), (0, gJ.jsx)("h2", {
          className: FJ()("SchematicPopupSubtitle", {
            Hidden: "file" === ZJ
          }),
          children: WJ("general:description")
        }), (0, gJ.jsx)(IJ.d, {
          className: FJ()("SaveSchematicDescription", {
            Hidden: "file" === ZJ
          }),
          onValueChange: RJ,
          placeholderText: WJ("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: LJ.hb,
          useTextarea: !0
        }), (0, gJ.jsxs)("div", {
          className: FJ()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === ZJ
          }),
          children: [(0, gJ.jsx)(wJ.b, {
            checked: qJ,
            onChange: JJ => {
              jJ(JJ.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, gJ.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: WJ("existing" === ZJ ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === ZJ && (0, gJ.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: WJ("worldBuilder:lobbyCodeWarning")
        }), (0, gJ.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, gJ.jsx)(SJ.o, {
            className: "SaveSchematicButton",
            onClick: () => {
              AJ() && sJ(qJ, PJ, hJ)
            },
            children: WJ("file" === ZJ ? "general:download" : "general:save")
          }), (0, gJ.jsx)(SJ.Q, {
            className: "SaveSchematicButton",
            onClick: nJ,
            children: WJ("general:cancel")
          })]
        })]
      })
    }
    var EJ = cJ(1215),
      HJ = cJ(1880),
      aJ = cJ(1140);

    function vJ(JJ, ZJ) {
      if ("devDownloadJson" !== JJ) ! function(JJ, ZJ) {
        const cJ = EJ.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, nJ.b)().websocketUrl);
        let PJ = !1;
        const xJ = async (JJ, ZJ) => {
          if (PJ) return;
          PJ = !0;
          const {
            gameNameWithVariation: eJ,
            lobbyName: WJ
          } = (0, nJ.b)(), xJ = {
            gameNameWithVariation: eJ,
            lobbyName: WJ
          };
          return await (0, aJ.postJsonWithMetricsCookiesAndJsonResponse)(`${cJ}/schematic/${JJ}`, sJ.G[JJ].toBuffer({
            ...xJ,
            ...ZJ
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === JJ) ! function(JJ) {
          let {
            ownedSchematics: ZJ,
            onChosenDownload: cJ,
            onChosenEdit: eJ,
            onChosenNew: sJ,
            onClose: nJ
          } = JJ;
          hJ.NotificationProvider.showCustomPopup({
            body: JJ => (0, gJ.jsx)(AJ, {
              ownedSchematics: ZJ,
              onChosenDownload: cJ,
              onChosenEdit: eJ,
              onChosenNew: sJ,
              onClose: JJ
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: nJ,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: ZJ,
          onChosenDownload: (JJ, ZJ) => {
            xJ("download-schematic", {
              name: JJ,
              includeLobbyCode: ZJ
            }).then((ZJ => {
              let {
                buffer: {
                  data: cJ
                }
              } = ZJ;
              const sJ = eJ.qh.from(cJ);
              (0, HJ.downloadBlob)(new Blob([sJ], {
                type: "application/octet-stream"
              }), `${JJ}.bloxdschem`)
            }))
          },
          onClose: () => {
            xJ("cancel", {})
          },
          onChosenEdit: (JJ, ZJ, cJ, eJ) => {
            xJ("save-to-profile", {
              schematicId: JJ,
              name: ZJ,
              description: cJ,
              includeLobbyCode: eJ
            })
          },
          onChosenNew: (JJ, ZJ, cJ) => {
            xJ("save-to-profile", {
              schematicId: null,
              name: JJ,
              description: ZJ,
              includeLobbyCode: cJ
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === JJ) ! function(JJ) {
          let {
            ownedSchematics: ZJ,
            onChosenFile: cJ,
            onChosenPreset: eJ,
            onClose: sJ
          } = JJ;
          hJ.NotificationProvider.showCustomPopup({
            body: JJ => (0, gJ.jsx)(qJ, {
              ownedSchematics: ZJ,
              onChosenFile: cJ,
              onChosenPreset: eJ,
              onClose: JJ
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: sJ,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: ZJ,
          onChosenFile: async JJ => {
            const ZJ = eJ.qh.from(await JJ.arrayBuffer()),
              {
                gameNameWithVariation: WJ,
                lobbyName: PJ
              } = (0, nJ.b)();
            await (0, aJ.postBinaryWithMetricsCookiesAndCustomResponse)(`${cJ}/schematic/upload-schematic`, sJ.G["upload-schematic"].toBuffer({
              gameNameWithVariation: WJ,
              lobbyName: PJ,
              schematic: ZJ
            }), {
              retries: 1
            }, aJ.HttpPayloadType.json)
          },
          onChosenPreset: JJ => {
            xJ("load-from-profile", {
              schematicId: JJ
            })
          },
          onClose: () => {
            xJ("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === JJ)(0, WJ.g)({
          ownedSchematics: Array.isArray(ZJ) ? ZJ : ZJ.schematics,
          currentWorldSchematicId: Array.isArray(ZJ) ? null : ZJ.currentWorldSchematicId,
          onClose: () => {
            xJ("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === JJ) {
          var FJ;
          const JJ = null !== (FJ = ZJ.schematic) && void 0 !== FJ ? FJ : ZJ;
          (0, jJ.k)({
            schematic: JJ,
            inSourceWorld: JJ.schematicId === ZJ.currentWorldSchematicId,
            onClose: () => {
              xJ("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${JJ}`)
      }(JJ, ZJ);
      else {
        const JJ = JSON.stringify(ZJ.data, null, 2);
        (0, HJ.downloadBlob)(new Blob([JJ], {
          type: "application/json"
        }), ZJ.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);