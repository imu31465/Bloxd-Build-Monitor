export const id = 273;
export const ids = [273];
export const modules = {
  39191: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      f: () => kF
    });
    var KF = IF(83),
      sF = IF(1590),
      AF = IF(1393),
      uF = IF(1722),
      iF = IF(5296),
      bF = IF(6627),
      oF = IF(1490);

    function rF(FF) {
      let {
        loading: cF,
        schematics: IF,
        onSchematicPicked: KF,
        selectedSchematicIdList: sF = [],
        disableAutoExport: bF
      } = FF;
      const {
        t: rF
      } = (0, AF.F)();
      return (0, oF.jsxs)("div", {
        className: "SchematicList",
        children: [cF && (0, oF.jsx)(uF.b, {}), !cF && 0 === IF.length && (0, oF.jsx)("div", {
          className: "NoSchematicsText",
          children: rF("worldBuilder:noSavedSchematic")
        }), !cF && IF.map((FF => (0, oF.jsx)(iF.f, {
          source: {
            type: "schematic",
            schematic: FF
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            KF(FF)
          },
          isSelected: sF.includes(FF.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: FF.isAutoExported && bF,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, FF.schematicId)))]
      })
    }

    function GF(FF) {
      let {
        ownedSchematics: cF,
        currentWorldSchematicId: IF,
        onClose: sF
      } = FF;
      const {
        t: uF
      } = (0, AF.F)(), [iF, GF] = (0, KF.useState)(null);
      return (0, oF.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === iF && (0, oF.jsxs)(oF.Fragment, {
          children: [(0, oF.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: uF("worldBuilder:schematicList")
          }), (0, oF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: uF("worldBuilder:clickSchematicForOptions")
          }), (0, oF.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, oF.jsx)(rF, {
              loading: !1,
              schematics: cF,
              onSchematicPicked: FF => {
                GF(FF)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== iF && (0, oF.jsx)(bF.h, {
          schematic: iF,
          inSourceWorld: iF.schematicId === IF,
          onSchematicUpdate: FF => {
            GF(FF)
          },
          onClose: () => {
            GF(null), sF()
          }
        })]
      })
    }

    function kF(FF) {
      let {
        ownedSchematics: cF,
        currentWorldSchematicId: IF,
        onClose: KF
      } = FF;
      sF.NotificationProvider.showCustomPopup({
        body: FF => (0, oF.jsx)(GF, {
          ownedSchematics: cF,
          currentWorldSchematicId: IF,
          onClose: FF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: KF,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  56330: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      runClientGameMessage: () => xF
    });
    var KF = IF(2782),
      sF = IF(2811),
      AF = IF(1582),
      uF = IF(39191),
      iF = IF(6672),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(83),
      GF = IF(1590),
      kF = IF(1714),
      QF = IF(450),
      YF = IF(1393),
      zF = IF(1625),
      BF = IF(1490);

    function JF(FF) {
      let {
        onFilePicked: cF
      } = FF;
      const {
        t: IF
      } = (0, YF.F)(), [KF, sF] = (0, rF.useState)(null), {
        getRootProps: AF,
        getInputProps: uF,
        isDragActive: bF
      } = (0, iF.b)({
        onDrop: FF => {
          FF.length > 0 && sF(FF[0])
        },
        useFsAccessApi: !1
      }), GF = KF && KF.size > 1024 * QF.xd;
      return (0, BF.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, BF.jsxs)("div", {
          ...AF({
            className: oF()("SchematicUpload", {
              ActiveDrag: bF
            })
          }),
          children: [(0, BF.jsx)("input", {
            ...uF({
              accept: ".bloxdschem"
            })
          }), !bF && KF ? (0, BF.jsxs)(BF.Fragment, {
            children: [(0, BF.jsx)("div", {
              className: oF()("SchematicUploadIcon", "Active", {
                TooBig: GF
              }),
              children: (0, BF.jsx)(zF.b, {
                name: "file-lines"
              })
            }), (0, BF.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: KF.name
            })]
          }) : (0, BF.jsxs)(BF.Fragment, {
            children: [(0, BF.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, BF.jsx)(zF.b, {
                name: "up-from-bracket"
              })
            }), (0, BF.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: IF("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, BF.jsx)(kF.m, {
          disabled: GF || !KF,
          className: "SchematicUploadButton",
          onClick: () => {
            !GF && KF && cF(KF)
          },
          children: GF ? IF("worldBuilder:fileTooBig", {
            maxSizeKb: QF.xd
          }) : IF("worldBuilder:upload")
        })]
      })
    }

    function SF(FF) {
      let {
        ownedSchematics: cF,
        onClose: IF,
        onChosenPreset: KF,
        onChosenFile: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)();
      return (0, BF.jsxs)(BF.Fragment, {
        children: [(0, BF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: AF("worldBuilder:loadSchematic")
        }), (0, BF.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: AF("worldBuilder:chooseOneOfYourSchematics")
        }), (0, BF.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, BF.jsx)(uF.c, {
            schematics: cF,
            onSchematicPicked: FF => {
              KF(FF.schematicId), IF()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, BF.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: AF("worldBuilder:uploadNewSchematic")
        }), (0, BF.jsx)(JF, {
          onFilePicked: async FF => {
            try {
              await sF(FF)
            } catch (cF) {
              console.warn("Schematic upload failed", cF)
            } finally {
              IF()
            }
          }
        })]
      })
    }
    var VF = IF(6627),
      tF = IF(1955),
      RF = IF(5628),
      pF = IF(432);

    function fF(FF) {
      var cF;
      let {
        ownedSchematics: IF,
        onClose: KF,
        onChosenEdit: sF,
        onChosenNew: AF,
        onChosenDownload: iF
      } = FF;
      const {
        t: bF
      } = (0, YF.F)(), [oF, GF] = (0, rF.useState)("choose"), [QF, zF] = (0, rF.useState)(null), [JF, SF] = (0, rF.useState)(null);
      return (0, BF.jsxs)(BF.Fragment, {
        children: [(0, BF.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bF("worldBuilder:saveSchematic")
        }), "choose" === oF && (0, BF.jsxs)(BF.Fragment, {
          children: [(0, BF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bF("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, BF.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, BF.jsx)(uF.c, {
              schematics: IF,
              onSchematicPicked: FF => {
                zF(FF.schematicId), SF("existing"), GF("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, BF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bF("general:otherOptions")
          }), (0, BF.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, BF.jsx)(kF.m, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                SF("new"), GF("save")
              },
              children: bF("worldBuilder:saveAsNewSchematic")
            }), (0, BF.jsx)(kF.e, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                SF("file"), GF("save")
              },
              children: bF("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== oF && (0, BF.jsx)(MF, {
          type: JF,
          ownedSchematics: IF,
          onSubmit: (FF, cF, IF) => {
            "file" === JF ? iF(cF, FF) : "new" === JF ? AF(cF, IF, FF) : sF(QF, cF, IF, FF), KF()
          },
          onBack: () => {
            GF("choose")
          },
          prepopName: "existing" === JF ? null === (cF = IF.find((FF => FF.schematicId === QF))) || void 0 === cF ? void 0 : cF.name : null
        })]
      })
    }

    function MF(FF) {
      let {
        type: cF,
        prepopName: IF,
        ownedSchematics: KF,
        onSubmit: sF,
        onBack: AF
      } = FF;
      const {
        t: uF
      } = (0, YF.F)(), [iF, bF] = (0, rF.useState)(""), [GF, QF] = (0, rF.useState)(""), [zF, JF] = (0, rF.useState)(null), [SF, VF] = (0, rF.useState)(!0), fF = FF => {
        var sF;
        FF = null !== (sF = FF) && void 0 !== sF ? sF : iF;
        const AF = (0, pF.xb)(FF, "new" === cF || "existing" === cF && FF !== IF);
        return AF ? (JF(uF(AF.translationKey, AF.params)), !1) : "new" === cF && KF.find((cF => cF.name === FF)) ? (JF(uF("worldBuilder:schematicAlreadyExists")), !1) : (JF(null), !0)
      };
      return (0, BF.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, BF.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: uF("general:name")
        }), (0, BF.jsx)(tF.b, {
          className: oF()("SaveSchematicName", {
            Error: zF
          }),
          forcedText: IF,
          onValueChange: FF => {
            bF(FF), fF(FF)
          },
          placeholderText: uF("worldBuilder:schematicNamePlaceholder"),
          maxLength: pF.ob
        }), (0, BF.jsx)("h2", {
          className: oF()("SaveSchematicError", {
            Hidden: !zF
          }),
          children: zF
        }), (0, BF.jsx)("h2", {
          className: oF()("SchematicPopupSubtitle", {
            Hidden: "file" === cF
          }),
          children: uF("general:description")
        }), (0, BF.jsx)(tF.b, {
          className: oF()("SaveSchematicDescription", {
            Hidden: "file" === cF
          }),
          onValueChange: QF,
          placeholderText: uF("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: pF.mb,
          useTextarea: !0
        }), (0, BF.jsxs)("div", {
          className: oF()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === cF
          }),
          children: [(0, BF.jsx)(RF.c, {
            checked: SF,
            onChange: FF => {
              VF(FF.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, BF.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: uF("existing" === cF ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === cF && (0, BF.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: uF("worldBuilder:lobbyCodeWarning")
        }), (0, BF.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, BF.jsx)(kF.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              fF() && sF(SF, iF, GF)
            },
            children: uF("file" === cF ? "general:download" : "general:save")
          }), (0, BF.jsx)(kF.J, {
            className: "SaveSchematicButton",
            onClick: AF,
            children: uF("general:cancel")
          })]
        })]
      })
    }
    var eF = IF(1400),
      DF = IF(2029),
      LF = IF(39833),
      CF = IF(1322);

    function xF(FF, cF) {
      if ("devDownloadJson" !== FF) ! function(FF, cF) {
        const IF = eF.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, AF.e)().websocketUrl);
        let iF = !1;
        const bF = async (FF, cF) => {
          if (iF) return;
          iF = !0;
          const {
            gameNameWithVariation: KF,
            lobbyName: uF
          } = (0, AF.e)(), bF = {
            gameNameWithVariation: KF,
            lobbyName: uF
          };
          return await (0, CF.postJsonWithMetricsCookiesAndJsonResponse)(`${IF}/schematic/${FF}`, sF.B[FF].toBuffer({
            ...bF,
            ...cF
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === FF) ! function(FF) {
          let {
            ownedSchematics: cF,
            onChosenDownload: IF,
            onChosenEdit: KF,
            onChosenNew: sF,
            onClose: AF
          } = FF;
          GF.NotificationProvider.showCustomPopup({
            body: FF => (0, BF.jsx)(fF, {
              ownedSchematics: cF,
              onChosenDownload: IF,
              onChosenEdit: KF,
              onChosenNew: sF,
              onClose: FF
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: AF,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: cF,
          onChosenDownload: (FF, cF) => {
            bF("download-schematic", {
              name: FF,
              includeLobbyCode: cF
            }).then((cF => {
              let {
                buffer: {
                  data: IF
                }
              } = cF;
              const sF = KF.zG.from(IF);
              (0, DF.downloadBlob)(new Blob([sF], {
                type: "application/octet-stream"
              }), `${FF}.bloxdschem`)
            }))
          },
          onClose: () => {
            bF("cancel", {})
          },
          onChosenEdit: (FF, cF, IF, KF) => {
            bF("save-to-profile", {
              schematicId: FF,
              name: cF,
              description: IF,
              includeLobbyCode: KF
            })
          },
          onChosenNew: (FF, cF, IF) => {
            bF("save-to-profile", {
              schematicId: null,
              name: FF,
              description: cF,
              includeLobbyCode: IF
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === FF) ! function(FF) {
          let {
            ownedSchematics: cF,
            onChosenFile: IF,
            onChosenPreset: KF,
            onClose: sF
          } = FF;
          GF.NotificationProvider.showCustomPopup({
            body: FF => (0, BF.jsx)(SF, {
              ownedSchematics: cF,
              onChosenFile: IF,
              onChosenPreset: KF,
              onClose: FF
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: sF,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: cF,
          onChosenFile: async FF => {
            const cF = KF.zG.from(await FF.arrayBuffer()),
              {
                gameNameWithVariation: uF,
                lobbyName: iF
              } = (0, AF.e)();
            await (0, CF.postBinaryWithMetricsCookiesAndCustomResponse)(`${IF}/schematic/upload-schematic`, sF.B["upload-schematic"].toBuffer({
              gameNameWithVariation: uF,
              lobbyName: iF,
              schematic: cF
            }), {
              retries: 1
            }, CF.HttpPayloadType.json)
          },
          onChosenPreset: FF => {
            bF("load-from-profile", {
              schematicId: FF
            })
          },
          onClose: () => {
            bF("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === FF)(0, uF.f)({
          ownedSchematics: Array.isArray(cF) ? cF : cF.schematics,
          currentWorldSchematicId: Array.isArray(cF) ? null : cF.currentWorldSchematicId,
          onClose: () => {
            bF("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === FF) {
          var oF;
          const FF = null !== (oF = cF.schematic) && void 0 !== oF ? oF : cF;
          (0, VF.j)({
            schematic: FF,
            inSourceWorld: FF.schematicId === cF.currentWorldSchematicId,
            presetGameCategory: (0, LF.m)(),
            onClose: () => {
              bF("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${FF}`)
      }(FF, cF);
      else {
        const FF = JSON.stringify(cF.data, null, 2);
        (0, DF.downloadBlob)(new Blob([FF], {
          type: "application/json"
        }), cF.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);