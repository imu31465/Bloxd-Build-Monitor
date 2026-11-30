export const id = 256;
export const ids = [256];
export const modules = {
  38404: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      g: () => hC
    });
    var oC = lC(81),
      aC = lC(1607),
      PC = lC(1312),
      AC = lC(1572),
      KC = lC(5018),
      LC = lC(6075),
      vC = lC(1431);

    function bC(CC) {
      let {
        loading: DC,
        schematics: lC,
        onSchematicPicked: oC,
        selectedSchematicIdList: aC = [],
        disableAutoExport: LC
      } = CC;
      const {
        t: bC
      } = (0, PC.E)();
      return (0, vC.jsxs)("div", {
        className: "SchematicList",
        children: [DC && (0, vC.jsx)(AC.e, {}), !DC && 0 === lC.length && (0, vC.jsx)("div", {
          className: "NoSchematicsText",
          children: bC("worldBuilder:noSavedSchematic")
        }), !DC && lC.map((CC => (0, vC.jsx)(KC.i, {
          source: {
            type: "schematic",
            schematic: CC
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            oC(CC)
          },
          isSelected: aC.includes(CC.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: CC.isAutoExported && LC,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, CC.schematicId)))]
      })
    }

    function cC(CC) {
      let {
        ownedSchematics: DC,
        currentWorldSchematicId: lC,
        onClose: aC
      } = CC;
      const {
        t: AC
      } = (0, PC.E)(), [KC, cC] = (0, oC.useState)(null);
      return (0, vC.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KC && (0, vC.jsxs)(vC.Fragment, {
          children: [(0, vC.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: AC("worldBuilder:schematicList")
          }), (0, vC.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: AC("worldBuilder:clickSchematicForOptions")
          }), (0, vC.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, vC.jsx)(bC, {
              loading: !1,
              schematics: DC,
              onSchematicPicked: CC => {
                cC(CC)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== KC && (0, vC.jsx)(LC.h, {
          schematic: KC,
          inSourceWorld: KC.schematicId === lC,
          onSchematicUpdate: CC => {
            cC(CC)
          },
          onClose: () => {
            cC(null), aC()
          }
        })]
      })
    }

    function hC(CC) {
      let {
        ownedSchematics: DC,
        currentWorldSchematicId: lC,
        onClose: oC
      } = CC;
      aC.NotificationProvider.showCustomPopup({
        body: CC => (0, vC.jsx)(cC, {
          ownedSchematics: DC,
          currentWorldSchematicId: lC,
          onClose: CC
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: oC,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  54599: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      runClientGameMessage: () => sC
    });
    var oC = lC(2624),
      aC = lC(2656),
      PC = lC(1541),
      AC = lC(38404),
      KC = lC(6126),
      LC = lC(1214),
      vC = lC.n(LC),
      bC = lC(81),
      cC = lC(1607),
      hC = lC(1700),
      kC = lC(382),
      QC = lC(1312),
      rC = lC(1581),
      yC = lC(1431);

    function iC(CC) {
      let {
        onFilePicked: DC
      } = CC;
      const {
        t: lC
      } = (0, QC.E)(), [oC, aC] = (0, bC.useState)(null), {
        getRootProps: PC,
        getInputProps: AC,
        isDragActive: LC
      } = (0, KC.d)({
        onDrop: CC => {
          CC.length > 0 && aC(CC[0])
        },
        useFsAccessApi: !1
      }), cC = oC && oC.size > 1024 * kC.nd;
      return (0, yC.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, yC.jsxs)("div", {
          ...PC({
            className: vC()("SchematicUpload", {
              ActiveDrag: LC
            })
          }),
          children: [(0, yC.jsx)("input", {
            ...AC({
              accept: ".bloxdschem"
            })
          }), !LC && oC ? (0, yC.jsxs)(yC.Fragment, {
            children: [(0, yC.jsx)("div", {
              className: vC()("SchematicUploadIcon", "Active", {
                TooBig: cC
              }),
              children: (0, yC.jsx)(rC.b, {
                name: "file-lines"
              })
            }), (0, yC.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: oC.name
            })]
          }) : (0, yC.jsxs)(yC.Fragment, {
            children: [(0, yC.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, yC.jsx)(rC.b, {
                name: "up-from-bracket"
              })
            }), (0, yC.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: lC("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, yC.jsx)(hC.k, {
          disabled: cC || !oC,
          className: "SchematicUploadButton",
          onClick: () => {
            !cC && oC && DC(oC)
          },
          children: cC ? lC("worldBuilder:fileTooBig", {
            maxSizeKb: kC.nd
          }) : lC("worldBuilder:upload")
        })]
      })
    }

    function XC(CC) {
      let {
        ownedSchematics: DC,
        onClose: lC,
        onChosenPreset: oC,
        onChosenFile: aC
      } = CC;
      const {
        t: PC
      } = (0, QC.E)();
      return (0, yC.jsxs)(yC.Fragment, {
        children: [(0, yC.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: PC("worldBuilder:loadSchematic")
        }), (0, yC.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: PC("worldBuilder:chooseOneOfYourSchematics")
        }), (0, yC.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, yC.jsx)(AC.d, {
            schematics: DC,
            onSchematicPicked: CC => {
              oC(CC.schematicId), lC()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, yC.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: PC("worldBuilder:uploadNewSchematic")
        }), (0, yC.jsx)(iC, {
          onFilePicked: async CC => {
            try {
              await aC(CC)
            } catch (DC) {
              console.warn("Schematic upload failed", DC)
            } finally {
              lC()
            }
          }
        })]
      })
    }
    var RC = lC(6075),
      EC = lC(1929),
      xC = lC(5380),
      nC = lC(1355);

    function wC(CC) {
      var DC;
      let {
        ownedSchematics: lC,
        onClose: oC,
        onChosenEdit: aC,
        onChosenNew: PC,
        onChosenDownload: KC
      } = CC;
      const {
        t: LC
      } = (0, QC.E)(), [vC, cC] = (0, bC.useState)("choose"), [kC, rC] = (0, bC.useState)(null), [iC, XC] = (0, bC.useState)(null);
      return (0, yC.jsxs)(yC.Fragment, {
        children: [(0, yC.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: LC("worldBuilder:saveSchematic")
        }), "choose" === vC && (0, yC.jsxs)(yC.Fragment, {
          children: [(0, yC.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: LC("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, yC.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, yC.jsx)(AC.d, {
              schematics: lC,
              onSchematicPicked: CC => {
                rC(CC.schematicId), XC("existing"), cC("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, yC.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: LC("general:otherOptions")
          }), (0, yC.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, yC.jsx)(hC.k, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                XC("new"), cC("save")
              },
              children: LC("worldBuilder:saveAsNewSchematic")
            }), (0, yC.jsx)(hC.f, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                XC("file"), cC("save")
              },
              children: LC("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== vC && (0, yC.jsx)(uC, {
          type: iC,
          ownedSchematics: lC,
          onSubmit: (CC, DC, lC) => {
            "file" === iC ? KC(DC, CC) : "new" === iC ? PC(DC, lC, CC) : aC(kC, DC, lC, CC), oC()
          },
          onBack: () => {
            cC("choose")
          },
          prepopName: "existing" === iC ? null === (DC = lC.find((CC => CC.schematicId === kC))) || void 0 === DC ? void 0 : DC.name : null
        })]
      })
    }

    function uC(CC) {
      let {
        type: DC,
        prepopName: lC,
        ownedSchematics: oC,
        onSubmit: aC,
        onBack: PC
      } = CC;
      const {
        t: AC
      } = (0, QC.E)(), [KC, LC] = (0, bC.useState)(""), [cC, kC] = (0, bC.useState)(""), [rC, iC] = (0, bC.useState)(null), [XC, RC] = (0, bC.useState)(!0), wC = CC => {
        var aC;
        CC = null !== (aC = CC) && void 0 !== aC ? aC : KC;
        const PC = (0, nC.ub)(CC, "new" === DC || "existing" === DC && CC !== lC);
        return PC ? (iC(AC(PC.translationKey, PC.params)), !1) : "new" === DC && oC.find((DC => DC.name === CC)) ? (iC(AC("worldBuilder:schematicAlreadyExists")), !1) : (iC(null), !0)
      };
      return (0, yC.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, yC.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: AC("general:name")
        }), (0, yC.jsx)(EC.c, {
          className: vC()("SaveSchematicName", {
            Error: rC
          }),
          forcedText: lC,
          onValueChange: CC => {
            LC(CC), wC(CC)
          },
          placeholderText: AC("worldBuilder:schematicNamePlaceholder"),
          maxLength: nC.kb
        }), (0, yC.jsx)("h2", {
          className: vC()("SaveSchematicError", {
            Hidden: !rC
          }),
          children: rC
        }), (0, yC.jsx)("h2", {
          className: vC()("SchematicPopupSubtitle", {
            Hidden: "file" === DC
          }),
          children: AC("general:description")
        }), (0, yC.jsx)(EC.c, {
          className: vC()("SaveSchematicDescription", {
            Hidden: "file" === DC
          }),
          onValueChange: kC,
          placeholderText: AC("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: nC.jb,
          useTextarea: !0
        }), (0, yC.jsxs)("div", {
          className: vC()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === DC
          }),
          children: [(0, yC.jsx)(xC.c, {
            checked: XC,
            onChange: CC => {
              RC(CC.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, yC.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: AC("existing" === DC ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === DC && (0, yC.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: AC("worldBuilder:lobbyCodeWarning")
        }), (0, yC.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, yC.jsx)(hC.k, {
            className: "SaveSchematicButton",
            onClick: () => {
              wC() && aC(XC, KC, cC)
            },
            children: AC("file" === DC ? "general:download" : "general:save")
          }), (0, yC.jsx)(hC.J, {
            className: "SaveSchematicButton",
            onClick: PC,
            children: AC("general:cancel")
          })]
        })]
      })
    }
    var jC = lC(1321),
      SC = lC(2004),
      BC = lC(1237);

    function sC(CC, DC) {
      if ("devDownloadJson" !== CC) ! function(CC, DC) {
        const lC = jC.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, PC.e)().websocketUrl);
        let KC = !1;
        const LC = async (CC, DC) => {
          if (KC) return;
          KC = !0;
          const {
            gameNameWithVariation: oC,
            lobbyName: AC
          } = (0, PC.e)(), LC = {
            gameNameWithVariation: oC,
            lobbyName: AC
          };
          return await (0, BC.postJsonWithMetricsCookiesAndJsonResponse)(`${lC}/schematic/${CC}`, aC.E[CC].toBuffer({
            ...LC,
            ...DC
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === CC) ! function(CC) {
          let {
            ownedSchematics: DC,
            onChosenDownload: lC,
            onChosenEdit: oC,
            onChosenNew: aC,
            onClose: PC
          } = CC;
          cC.NotificationProvider.showCustomPopup({
            body: CC => (0, yC.jsx)(wC, {
              ownedSchematics: DC,
              onChosenDownload: lC,
              onChosenEdit: oC,
              onChosenNew: aC,
              onClose: CC
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: PC,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: DC,
          onChosenDownload: (CC, DC) => {
            LC("download-schematic", {
              name: CC,
              includeLobbyCode: DC
            }).then((DC => {
              let {
                buffer: {
                  data: lC
                }
              } = DC;
              const aC = oC.Yb.from(lC);
              (0, SC.downloadBlob)(new Blob([aC], {
                type: "application/octet-stream"
              }), `${CC}.bloxdschem`)
            }))
          },
          onClose: () => {
            LC("cancel", {})
          },
          onChosenEdit: (CC, DC, lC, oC) => {
            LC("save-to-profile", {
              schematicId: CC,
              name: DC,
              description: lC,
              includeLobbyCode: oC
            })
          },
          onChosenNew: (CC, DC, lC) => {
            LC("save-to-profile", {
              schematicId: null,
              name: CC,
              description: DC,
              includeLobbyCode: lC
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === CC) ! function(CC) {
          let {
            ownedSchematics: DC,
            onChosenFile: lC,
            onChosenPreset: oC,
            onClose: aC
          } = CC;
          cC.NotificationProvider.showCustomPopup({
            body: CC => (0, yC.jsx)(XC, {
              ownedSchematics: DC,
              onChosenFile: lC,
              onChosenPreset: oC,
              onClose: CC
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: aC,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: DC,
          onChosenFile: async CC => {
            const DC = oC.Yb.from(await CC.arrayBuffer()),
              {
                gameNameWithVariation: AC,
                lobbyName: KC
              } = (0, PC.e)();
            await (0, BC.postBinaryWithMetricsCookiesAndCustomResponse)(`${lC}/schematic/upload-schematic`, aC.E["upload-schematic"].toBuffer({
              gameNameWithVariation: AC,
              lobbyName: KC,
              schematic: DC
            }), {
              retries: 1
            }, BC.HttpPayloadType.json)
          },
          onChosenPreset: CC => {
            LC("load-from-profile", {
              schematicId: CC
            })
          },
          onClose: () => {
            LC("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === CC)(0, AC.g)({
          ownedSchematics: Array.isArray(DC) ? DC : DC.schematics,
          currentWorldSchematicId: Array.isArray(DC) ? null : DC.currentWorldSchematicId,
          onClose: () => {
            LC("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === CC) {
          var vC;
          const CC = null !== (vC = DC.schematic) && void 0 !== vC ? vC : DC;
          (0, RC.k)({
            schematic: CC,
            inSourceWorld: CC.schematicId === DC.currentWorldSchematicId,
            onClose: () => {
              LC("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${CC}`)
      }(CC, DC);
      else {
        const CC = JSON.stringify(DC.data, null, 2);
        (0, SC.downloadBlob)(new Blob([CC], {
          type: "application/json"
        }), DC.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);