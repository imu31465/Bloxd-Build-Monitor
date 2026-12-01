export const id = 263;
export const ids = [263];
export const modules = {
  38672: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      f: () => gF
    });
    var HF = pF(51),
      oF = pF(1571),
      vF = pF(1314),
      WF = pF(1545),
      tF = pF(5115),
      KF = pF(6197),
      zF = pF(1429);

    function CF(FF) {
      let {
        loading: jF,
        schematics: pF,
        onSchematicPicked: HF,
        selectedSchematicIdList: oF = [],
        disableAutoExport: KF
      } = FF;
      const {
        t: CF
      } = (0, vF.C)();
      return (0, zF.jsxs)("div", {
        className: "SchematicList",
        children: [jF && (0, zF.jsx)(WF.b, {}), !jF && 0 === pF.length && (0, zF.jsx)("div", {
          className: "NoSchematicsText",
          children: CF("worldBuilder:noSavedSchematic")
        }), !jF && pF.map((FF => (0, zF.jsx)(tF.f, {
          source: {
            type: "schematic",
            schematic: FF
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            HF(FF)
          },
          isSelected: oF.includes(FF.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: FF.isAutoExported && KF,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, FF.schematicId)))]
      })
    }

    function qF(FF) {
      let {
        ownedSchematics: jF,
        currentWorldSchematicId: pF,
        onClose: oF
      } = FF;
      const {
        t: WF
      } = (0, vF.C)(), [tF, qF] = (0, HF.useState)(null);
      return (0, zF.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === tF && (0, zF.jsxs)(zF.Fragment, {
          children: [(0, zF.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: WF("worldBuilder:schematicList")
          }), (0, zF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: WF("worldBuilder:clickSchematicForOptions")
          }), (0, zF.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, zF.jsx)(CF, {
              loading: !1,
              schematics: jF,
              onSchematicPicked: FF => {
                qF(FF)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== tF && (0, zF.jsx)(KF.f, {
          schematic: tF,
          inSourceWorld: tF.schematicId === pF,
          onSchematicUpdate: FF => {
            qF(FF)
          },
          onClose: () => {
            qF(null), oF()
          }
        })]
      })
    }

    function gF(FF) {
      let {
        ownedSchematics: jF,
        currentWorldSchematicId: pF,
        onClose: HF
      } = FF;
      oF.NotificationProvider.showCustomPopup({
        body: FF => (0, zF.jsx)(qF, {
          ownedSchematics: jF,
          currentWorldSchematicId: pF,
          onClose: FF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: HF,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  54899: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      runClientGameMessage: () => MF
    });
    var HF = pF(2571),
      oF = pF(2614),
      vF = pF(1518),
      WF = pF(38672),
      tF = pF(6240),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(51),
      qF = pF(1571),
      gF = pF(1665),
      iF = pF(362),
      lF = pF(1314),
      sF = pF(1550),
      ZF = pF(1429);

    function yF(FF) {
      let {
        onFilePicked: jF
      } = FF;
      const {
        t: pF
      } = (0, lF.C)(), [HF, oF] = (0, CF.useState)(null), {
        getRootProps: vF,
        getInputProps: WF,
        isDragActive: KF
      } = (0, tF.d)({
        onDrop: FF => {
          FF.length > 0 && oF(FF[0])
        },
        useFsAccessApi: !1
      }), qF = HF && HF.size > 1024 * iF.od;
      return (0, ZF.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, ZF.jsxs)("div", {
          ...vF({
            className: zF()("SchematicUpload", {
              ActiveDrag: KF
            })
          }),
          children: [(0, ZF.jsx)("input", {
            ...WF({
              accept: ".bloxdschem"
            })
          }), !KF && HF ? (0, ZF.jsxs)(ZF.Fragment, {
            children: [(0, ZF.jsx)("div", {
              className: zF()("SchematicUploadIcon", "Active", {
                TooBig: qF
              }),
              children: (0, ZF.jsx)(sF.e, {
                name: "file-lines"
              })
            }), (0, ZF.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: HF.name
            })]
          }) : (0, ZF.jsxs)(ZF.Fragment, {
            children: [(0, ZF.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, ZF.jsx)(sF.e, {
                name: "up-from-bracket"
              })
            }), (0, ZF.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: pF("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, ZF.jsx)(gF.l, {
          disabled: qF || !HF,
          className: "SchematicUploadButton",
          onClick: () => {
            !qF && HF && jF(HF)
          },
          children: qF ? pF("worldBuilder:fileTooBig", {
            maxSizeKb: iF.od
          }) : pF("worldBuilder:upload")
        })]
      })
    }

    function JF(FF) {
      let {
        ownedSchematics: jF,
        onClose: pF,
        onChosenPreset: HF,
        onChosenFile: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)();
      return (0, ZF.jsxs)(ZF.Fragment, {
        children: [(0, ZF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: vF("worldBuilder:loadSchematic")
        }), (0, ZF.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: vF("worldBuilder:chooseOneOfYourSchematics")
        }), (0, ZF.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, ZF.jsx)(WF.d, {
            schematics: jF,
            onSchematicPicked: FF => {
              HF(FF.schematicId), pF()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, ZF.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: vF("worldBuilder:uploadNewSchematic")
        }), (0, ZF.jsx)(yF, {
          onFilePicked: async FF => {
            try {
              await oF(FF)
            } catch (jF) {
              console.warn("Schematic upload failed", jF)
            } finally {
              pF()
            }
          }
        })]
      })
    }
    var RF = pF(6197),
      DF = pF(1920),
      hF = pF(5463),
      bF = pF(1348);

    function OF(FF) {
      var jF;
      let {
        ownedSchematics: pF,
        onClose: HF,
        onChosenEdit: oF,
        onChosenNew: vF,
        onChosenDownload: tF
      } = FF;
      const {
        t: KF
      } = (0, lF.C)(), [zF, qF] = (0, CF.useState)("choose"), [iF, sF] = (0, CF.useState)(null), [yF, JF] = (0, CF.useState)(null);
      return (0, ZF.jsxs)(ZF.Fragment, {
        children: [(0, ZF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: KF("worldBuilder:saveSchematic")
        }), "choose" === zF && (0, ZF.jsxs)(ZF.Fragment, {
          children: [(0, ZF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: KF("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, ZF.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, ZF.jsx)(WF.d, {
              schematics: pF,
              onSchematicPicked: FF => {
                sF(FF.schematicId), JF("existing"), qF("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, ZF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: KF("general:otherOptions")
          }), (0, ZF.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, ZF.jsx)(gF.l, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                JF("new"), qF("save")
              },
              children: KF("worldBuilder:saveAsNewSchematic")
            }), (0, ZF.jsx)(gF.f, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                JF("file"), qF("save")
              },
              children: KF("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== zF && (0, ZF.jsx)(YF, {
          type: yF,
          ownedSchematics: pF,
          onSubmit: (FF, jF, pF) => {
            "file" === yF ? tF(jF, FF) : "new" === yF ? vF(jF, pF, FF) : oF(iF, jF, pF, FF), HF()
          },
          onBack: () => {
            qF("choose")
          },
          prepopName: "existing" === yF ? null === (jF = pF.find((FF => FF.schematicId === iF))) || void 0 === jF ? void 0 : jF.name : null
        })]
      })
    }

    function YF(FF) {
      let {
        type: jF,
        prepopName: pF,
        ownedSchematics: HF,
        onSubmit: oF,
        onBack: vF
      } = FF;
      const {
        t: WF
      } = (0, lF.C)(), [tF, KF] = (0, CF.useState)(""), [qF, iF] = (0, CF.useState)(""), [sF, yF] = (0, CF.useState)(null), [JF, RF] = (0, CF.useState)(!0), OF = FF => {
        var oF;
        FF = null !== (oF = FF) && void 0 !== oF ? oF : tF;
        const vF = (0, bF.Db)(FF, "new" === jF || "existing" === jF && FF !== pF);
        return vF ? (yF(WF(vF.translationKey, vF.params)), !1) : "new" === jF && HF.find((jF => jF.name === FF)) ? (yF(WF("worldBuilder:schematicAlreadyExists")), !1) : (yF(null), !0)
      };
      return (0, ZF.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, ZF.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: WF("general:name")
        }), (0, ZF.jsx)(DF.e, {
          className: zF()("SaveSchematicName", {
            Error: sF
          }),
          forcedText: pF,
          onValueChange: FF => {
            KF(FF), OF(FF)
          },
          placeholderText: WF("worldBuilder:schematicNamePlaceholder"),
          maxLength: bF.tb
        }), (0, ZF.jsx)("h2", {
          className: zF()("SaveSchematicError", {
            Hidden: !sF
          }),
          children: sF
        }), (0, ZF.jsx)("h2", {
          className: zF()("SchematicPopupSubtitle", {
            Hidden: "file" === jF
          }),
          children: WF("general:description")
        }), (0, ZF.jsx)(DF.e, {
          className: zF()("SaveSchematicDescription", {
            Hidden: "file" === jF
          }),
          onValueChange: iF,
          placeholderText: WF("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: bF.sb,
          useTextarea: !0
        }), (0, ZF.jsxs)("div", {
          className: zF()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === jF
          }),
          children: [(0, ZF.jsx)(hF.e, {
            checked: JF,
            onChange: FF => {
              RF(FF.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, ZF.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: WF("existing" === jF ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === jF && (0, ZF.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: WF("worldBuilder:lobbyCodeWarning")
        }), (0, ZF.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, ZF.jsx)(gF.l, {
            className: "SaveSchematicButton",
            onClick: () => {
              OF() && oF(JF, tF, qF)
            },
            children: WF("file" === jF ? "general:download" : "general:save")
          }), (0, ZF.jsx)(gF.H, {
            className: "SaveSchematicButton",
            onClick: vF,
            children: WF("general:cancel")
          })]
        })]
      })
    }
    var XF = pF(1324),
      QF = pF(2007),
      mF = pF(39141),
      IF = pF(1252);

    function MF(FF, jF) {
      if ("devDownloadJson" !== FF) ! function(FF, jF) {
        const pF = XF.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, vF.b)().websocketUrl);
        let tF = !1;
        const KF = async (FF, jF) => {
          if (tF) return;
          tF = !0;
          const {
            gameNameWithVariation: HF,
            lobbyName: WF
          } = (0, vF.b)(), KF = {
            gameNameWithVariation: HF,
            lobbyName: WF
          };
          return await (0, IF.postJsonWithMetricsCookiesAndJsonResponse)(`${pF}/schematic/${FF}`, oF.B[FF].toBuffer({
            ...KF,
            ...jF
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === FF) ! function(FF) {
          let {
            ownedSchematics: jF,
            onChosenDownload: pF,
            onChosenEdit: HF,
            onChosenNew: oF,
            onClose: vF
          } = FF;
          qF.NotificationProvider.showCustomPopup({
            body: FF => (0, ZF.jsx)(OF, {
              ownedSchematics: jF,
              onChosenDownload: pF,
              onChosenEdit: HF,
              onChosenNew: oF,
              onClose: FF
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: vF,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: jF,
          onChosenDownload: (FF, jF) => {
            KF("download-schematic", {
              name: FF,
              includeLobbyCode: jF
            }).then((jF => {
              let {
                buffer: {
                  data: pF
                }
              } = jF;
              const oF = HF.oq.from(pF);
              (0, QF.downloadBlob)(new Blob([oF], {
                type: "application/octet-stream"
              }), `${FF}.bloxdschem`)
            }))
          },
          onClose: () => {
            KF("cancel", {})
          },
          onChosenEdit: (FF, jF, pF, HF) => {
            KF("save-to-profile", {
              schematicId: FF,
              name: jF,
              description: pF,
              includeLobbyCode: HF
            })
          },
          onChosenNew: (FF, jF, pF) => {
            KF("save-to-profile", {
              schematicId: null,
              name: FF,
              description: jF,
              includeLobbyCode: pF
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === FF) ! function(FF) {
          let {
            ownedSchematics: jF,
            onChosenFile: pF,
            onChosenPreset: HF,
            onClose: oF
          } = FF;
          qF.NotificationProvider.showCustomPopup({
            body: FF => (0, ZF.jsx)(JF, {
              ownedSchematics: jF,
              onChosenFile: pF,
              onChosenPreset: HF,
              onClose: FF
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: oF,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: jF,
          onChosenFile: async FF => {
            const jF = HF.oq.from(await FF.arrayBuffer()),
              {
                gameNameWithVariation: WF,
                lobbyName: tF
              } = (0, vF.b)();
            await (0, IF.postBinaryWithMetricsCookiesAndCustomResponse)(`${pF}/schematic/upload-schematic`, oF.B["upload-schematic"].toBuffer({
              gameNameWithVariation: WF,
              lobbyName: tF,
              schematic: jF
            }), {
              retries: 1
            }, IF.HttpPayloadType.json)
          },
          onChosenPreset: FF => {
            KF("load-from-profile", {
              schematicId: FF
            })
          },
          onClose: () => {
            KF("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === FF)(0, WF.f)({
          ownedSchematics: Array.isArray(jF) ? jF : jF.schematics,
          currentWorldSchematicId: Array.isArray(jF) ? null : jF.currentWorldSchematicId,
          onClose: () => {
            KF("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === FF) {
          var zF;
          const FF = null !== (zF = jF.schematic) && void 0 !== zF ? zF : jF;
          (0, RF.h)({
            schematic: FF,
            inSourceWorld: FF.schematicId === jF.currentWorldSchematicId,
            presetGameCategory: (0, mF.m)(),
            onClose: () => {
              KF("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${FF}`)
      }(FF, jF);
      else {
        const FF = JSON.stringify(jF.data, null, 2);
        (0, QF.downloadBlob)(new Blob([FF], {
          type: "application/json"
        }), jF.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);