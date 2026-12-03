export const id = 273;
export const ids = [273];
export const modules = {
  39320: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      g: () => cI
    });
    var WI = sI(73),
      QI = sI(1703),
      TI = sI(1468),
      eI = sI(1845),
      gI = sI(5459),
      MI = sI(6571),
      OI = sI(1575);

    function lI(II) {
      let {
        loading: RI,
        schematics: sI,
        onSchematicPicked: WI,
        selectedSchematicIdList: QI = [],
        disableAutoExport: MI
      } = II;
      const {
        t: lI
      } = (0, TI.H)();
      return (0, OI.jsxs)("div", {
        className: "SchematicList",
        children: [RI && (0, OI.jsx)(eI.b, {}), !RI && 0 === sI.length && (0, OI.jsx)("div", {
          className: "NoSchematicsText",
          children: lI("worldBuilder:noSavedSchematic")
        }), !RI && sI.map((II => (0, OI.jsx)(gI.i, {
          source: {
            type: "schematic",
            schematic: II
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            WI(II)
          },
          isSelected: QI.includes(II.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: II.isAutoExported && MI,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, II.schematicId)))]
      })
    }

    function AI(II) {
      let {
        ownedSchematics: RI,
        currentWorldSchematicId: sI,
        onClose: QI
      } = II;
      const {
        t: eI
      } = (0, TI.H)(), [gI, AI] = (0, WI.useState)(null);
      return (0, OI.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gI && (0, OI.jsxs)(OI.Fragment, {
          children: [(0, OI.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: eI("worldBuilder:schematicList")
          }), (0, OI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: eI("worldBuilder:clickSchematicForOptions")
          }), (0, OI.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, OI.jsx)(lI, {
              loading: !1,
              schematics: RI,
              onSchematicPicked: II => {
                AI(II)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== gI && (0, OI.jsx)(MI.j, {
          schematic: gI,
          inSourceWorld: gI.schematicId === sI,
          onSchematicUpdate: II => {
            AI(II)
          },
          onClose: () => {
            AI(null), QI()
          }
        })]
      })
    }

    function cI(II) {
      let {
        ownedSchematics: RI,
        currentWorldSchematicId: sI,
        onClose: WI
      } = II;
      QI.NotificationProvider.showCustomPopup({
        body: II => (0, OI.jsx)(AI, {
          ownedSchematics: RI,
          currentWorldSchematicId: sI,
          onClose: II
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: WI,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  56401: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      runClientGameMessage: () => jI
    });
    var WI = sI(2909),
      QI = sI(2944),
      TI = sI(1686),
      eI = sI(39320),
      gI = sI(6615),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(73),
      AI = sI(1703),
      cI = sI(1829),
      zI = sI(421),
      JI = sI(1468),
      qI = sI(1747),
      XI = sI(1575);

    function wI(II) {
      let {
        onFilePicked: RI
      } = II;
      const {
        t: sI
      } = (0, JI.H)(), [WI, QI] = (0, lI.useState)(null), {
        getRootProps: TI,
        getInputProps: eI,
        isDragActive: MI
      } = (0, gI.d)({
        onDrop: II => {
          II.length > 0 && QI(II[0])
        },
        useFsAccessApi: !1
      }), AI = WI && WI.size > 1024 * zI.xd;
      return (0, XI.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, XI.jsxs)("div", {
          ...TI({
            className: OI()("SchematicUpload", {
              ActiveDrag: MI
            })
          }),
          children: [(0, XI.jsx)("input", {
            ...eI({
              accept: ".bloxdschem"
            })
          }), !MI && WI ? (0, XI.jsxs)(XI.Fragment, {
            children: [(0, XI.jsx)("div", {
              className: OI()("SchematicUploadIcon", "Active", {
                TooBig: AI
              }),
              children: (0, XI.jsx)(qI.b, {
                name: "file-lines"
              })
            }), (0, XI.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: WI.name
            })]
          }) : (0, XI.jsxs)(XI.Fragment, {
            children: [(0, XI.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, XI.jsx)(qI.b, {
                name: "up-from-bracket"
              })
            }), (0, XI.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: sI("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, XI.jsx)(cI.s, {
          disabled: AI || !WI,
          className: "SchematicUploadButton",
          onClick: () => {
            !AI && WI && RI(WI)
          },
          children: AI ? sI("worldBuilder:fileTooBig", {
            maxSizeKb: zI.xd
          }) : sI("worldBuilder:upload")
        })]
      })
    }

    function EI(II) {
      let {
        ownedSchematics: RI,
        onClose: sI,
        onChosenPreset: WI,
        onChosenFile: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)();
      return (0, XI.jsxs)(XI.Fragment, {
        children: [(0, XI.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: TI("worldBuilder:loadSchematic")
        }), (0, XI.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: TI("worldBuilder:chooseOneOfYourSchematics")
        }), (0, XI.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, XI.jsx)(eI.d, {
            schematics: RI,
            onSchematicPicked: II => {
              WI(II.schematicId), sI()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, XI.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: TI("worldBuilder:uploadNewSchematic")
        }), (0, XI.jsx)(wI, {
          onFilePicked: async II => {
            try {
              await QI(II)
            } catch (RI) {
              console.warn("Schematic upload failed", RI)
            } finally {
              sI()
            }
          }
        })]
      })
    }
    var kI = sI(6571),
      bI = sI(2129),
      xI = sI(5778),
      SI = sI(1498);

    function HI(II) {
      var RI;
      let {
        ownedSchematics: sI,
        onClose: WI,
        onChosenEdit: QI,
        onChosenNew: TI,
        onChosenDownload: gI
      } = II;
      const {
        t: MI
      } = (0, JI.H)(), [OI, AI] = (0, lI.useState)("choose"), [zI, qI] = (0, lI.useState)(null), [wI, EI] = (0, lI.useState)(null);
      return (0, XI.jsxs)(XI.Fragment, {
        children: [(0, XI.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: MI("worldBuilder:saveSchematic")
        }), "choose" === OI && (0, XI.jsxs)(XI.Fragment, {
          children: [(0, XI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: MI("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, XI.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, XI.jsx)(eI.d, {
              schematics: sI,
              onSchematicPicked: II => {
                qI(II.schematicId), EI("existing"), AI("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, XI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: MI("general:otherOptions")
          }), (0, XI.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, XI.jsx)(cI.s, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                EI("new"), AI("save")
              },
              children: MI("worldBuilder:saveAsNewSchematic")
            }), (0, XI.jsx)(cI.g, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                EI("file"), AI("save")
              },
              children: MI("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== OI && (0, XI.jsx)(pI, {
          type: wI,
          ownedSchematics: sI,
          onSubmit: (II, RI, sI) => {
            "file" === wI ? gI(RI, II) : "new" === wI ? TI(RI, sI, II) : QI(zI, RI, sI, II), WI()
          },
          onBack: () => {
            AI("choose")
          },
          prepopName: "existing" === wI ? null === (RI = sI.find((II => II.schematicId === zI))) || void 0 === RI ? void 0 : RI.name : null
        })]
      })
    }

    function pI(II) {
      let {
        type: RI,
        prepopName: sI,
        ownedSchematics: WI,
        onSubmit: QI,
        onBack: TI
      } = II;
      const {
        t: eI
      } = (0, JI.H)(), [gI, MI] = (0, lI.useState)(""), [AI, zI] = (0, lI.useState)(""), [qI, wI] = (0, lI.useState)(null), [EI, kI] = (0, lI.useState)(!0), HI = II => {
        var QI;
        II = null !== (QI = II) && void 0 !== QI ? QI : gI;
        const TI = (0, SI.Bb)(II, "new" === RI || "existing" === RI && II !== sI);
        return TI ? (wI(eI(TI.translationKey, TI.params)), !1) : "new" === RI && WI.find((RI => RI.name === II)) ? (wI(eI("worldBuilder:schematicAlreadyExists")), !1) : (wI(null), !0)
      };
      return (0, XI.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, XI.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: eI("general:name")
        }), (0, XI.jsx)(bI.d, {
          className: OI()("SaveSchematicName", {
            Error: qI
          }),
          forcedText: sI,
          onValueChange: II => {
            MI(II), HI(II)
          },
          placeholderText: eI("worldBuilder:schematicNamePlaceholder"),
          maxLength: SI.pb
        }), (0, XI.jsx)("h2", {
          className: OI()("SaveSchematicError", {
            Hidden: !qI
          }),
          children: qI
        }), (0, XI.jsx)("h2", {
          className: OI()("SchematicPopupSubtitle", {
            Hidden: "file" === RI
          }),
          children: eI("general:description")
        }), (0, XI.jsx)(bI.d, {
          className: OI()("SaveSchematicDescription", {
            Hidden: "file" === RI
          }),
          onValueChange: zI,
          placeholderText: eI("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: SI.mb,
          useTextarea: !0
        }), (0, XI.jsxs)("div", {
          className: OI()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === RI
          }),
          children: [(0, XI.jsx)(xI.b, {
            checked: EI,
            onChange: II => {
              kI(II.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, XI.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: eI("existing" === RI ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === RI && (0, XI.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: eI("worldBuilder:lobbyCodeWarning")
        }), (0, XI.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, XI.jsx)(cI.s, {
            className: "SaveSchematicButton",
            onClick: () => {
              HI() && QI(EI, gI, AI)
            },
            children: eI("file" === RI ? "general:download" : "general:save")
          }), (0, XI.jsx)(cI.R, {
            className: "SaveSchematicButton",
            onClick: TI,
            children: eI("general:cancel")
          })]
        })]
      })
    }
    var vI = sI(1475),
      KI = sI(2200),
      rI = sI(39962),
      dI = sI(1394);

    function jI(II, RI) {
      if ("devDownloadJson" !== II) ! function(II, RI) {
        const sI = vI.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, TI.b)().websocketUrl);
        let gI = !1;
        const MI = async (II, RI) => {
          if (gI) return;
          gI = !0;
          const {
            gameNameWithVariation: WI,
            lobbyName: eI
          } = (0, TI.b)(), MI = {
            gameNameWithVariation: WI,
            lobbyName: eI
          };
          return await (0, dI.postJsonWithMetricsCookiesAndJsonResponse)(`${sI}/schematic/${II}`, QI.x[II].toBuffer({
            ...MI,
            ...RI
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === II) ! function(II) {
          let {
            ownedSchematics: RI,
            onChosenDownload: sI,
            onChosenEdit: WI,
            onChosenNew: QI,
            onClose: TI
          } = II;
          AI.NotificationProvider.showCustomPopup({
            body: II => (0, XI.jsx)(HI, {
              ownedSchematics: RI,
              onChosenDownload: sI,
              onChosenEdit: WI,
              onChosenNew: QI,
              onClose: II
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: TI,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: RI,
          onChosenDownload: (II, RI) => {
            MI("download-schematic", {
              name: II,
              includeLobbyCode: RI
            }).then((RI => {
              let {
                buffer: {
                  data: sI
                }
              } = RI;
              const QI = WI.TA.from(sI);
              (0, KI.downloadBlob)(new Blob([QI], {
                type: "application/octet-stream"
              }), `${II}.bloxdschem`)
            }))
          },
          onClose: () => {
            MI("cancel", {})
          },
          onChosenEdit: (II, RI, sI, WI) => {
            MI("save-to-profile", {
              schematicId: II,
              name: RI,
              description: sI,
              includeLobbyCode: WI
            })
          },
          onChosenNew: (II, RI, sI) => {
            MI("save-to-profile", {
              schematicId: null,
              name: II,
              description: RI,
              includeLobbyCode: sI
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === II) ! function(II) {
          let {
            ownedSchematics: RI,
            onChosenFile: sI,
            onChosenPreset: WI,
            onClose: QI
          } = II;
          AI.NotificationProvider.showCustomPopup({
            body: II => (0, XI.jsx)(EI, {
              ownedSchematics: RI,
              onChosenFile: sI,
              onChosenPreset: WI,
              onClose: II
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: QI,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: RI,
          onChosenFile: async II => {
            const RI = WI.TA.from(await II.arrayBuffer()),
              {
                gameNameWithVariation: eI,
                lobbyName: gI
              } = (0, TI.b)();
            await (0, dI.postBinaryWithMetricsCookiesAndCustomResponse)(`${sI}/schematic/upload-schematic`, QI.x["upload-schematic"].toBuffer({
              gameNameWithVariation: eI,
              lobbyName: gI,
              schematic: RI
            }), {
              retries: 1
            }, dI.HttpPayloadType.json)
          },
          onChosenPreset: II => {
            MI("load-from-profile", {
              schematicId: II
            })
          },
          onClose: () => {
            MI("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === II)(0, eI.g)({
          ownedSchematics: Array.isArray(RI) ? RI : RI.schematics,
          currentWorldSchematicId: Array.isArray(RI) ? null : RI.currentWorldSchematicId,
          onClose: () => {
            MI("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === II) {
          var OI;
          const II = null !== (OI = RI.schematic) && void 0 !== OI ? OI : RI;
          (0, kI.n)({
            schematic: II,
            inSourceWorld: II.schematicId === RI.currentWorldSchematicId,
            presetGameCategory: (0, rI.k)(),
            onClose: () => {
              MI("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${II}`)
      }(II, RI);
      else {
        const II = JSON.stringify(RI.data, null, 2);
        (0, KI.downloadBlob)(new Blob([II], {
          type: "application/json"
        }), RI.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);