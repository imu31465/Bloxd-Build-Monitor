export const id = 235;
export const ids = [235];
export const modules = {
  37138: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      e: () => dN
    });
    var tN = eN(77),
      ON = eN(1666),
      VN = eN(1441),
      uN = eN(1811),
      KN = eN(6017),
      HN = eN(7339),
      FN = eN(1521);

    function fN(NN) {
      let {
        loading: nN,
        schematics: eN,
        onSchematicPicked: tN,
        selectedSchematicIdList: ON = [],
        disableAutoExport: HN
      } = NN;
      const {
        t: fN
      } = (0, VN.D)();
      return (0, FN.jsxs)("div", {
        className: "SchematicList",
        children: [nN && (0, FN.jsx)(uN.c, {}), !nN && 0 === eN.length && (0, FN.jsx)("div", {
          className: "NoSchematicsText",
          children: fN("worldBuilder:noSavedSchematic")
        }), !nN && eN.map((NN => (0, FN.jsx)(KN.f, {
          source: {
            type: "schematic",
            schematic: NN
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            tN(NN)
          },
          isSelected: ON.includes(NN.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: NN.isAutoExported && HN,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, NN.schematicId)))]
      })
    }

    function rN(NN) {
      let {
        ownedSchematics: nN,
        currentWorldSchematicId: eN,
        onClose: ON
      } = NN;
      const {
        t: uN
      } = (0, VN.D)(), [KN, rN] = (0, tN.useState)(null);
      return (0, FN.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KN && (0, FN.jsxs)(FN.Fragment, {
          children: [(0, FN.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: uN("worldBuilder:schematicList")
          }), (0, FN.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: uN("worldBuilder:clickSchematicForOptions")
          }), (0, FN.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, FN.jsx)(fN, {
              loading: !1,
              schematics: nN,
              onSchematicPicked: NN => {
                rN(NN)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== KN && (0, FN.jsx)(HN.f, {
          schematic: KN,
          inSourceWorld: KN.schematicId === eN,
          onSchematicUpdate: NN => {
            rN(NN)
          },
          onClose: () => {
            rN(null), ON()
          }
        })]
      })
    }

    function dN(NN) {
      let {
        ownedSchematics: nN,
        currentWorldSchematicId: eN,
        onClose: tN
      } = NN;
      ON.NotificationProvider.showCustomPopup({
        body: NN => (0, FN.jsx)(rN, {
          ownedSchematics: nN,
          currentWorldSchematicId: eN,
          onClose: NN
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tN,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  57754: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      runClientGameMessage: () => cN
    });
    var tN = eN(3190),
      ON = eN(3224),
      VN = eN(1650),
      uN = eN(37138),
      KN = eN(7380),
      HN = eN(1354),
      FN = eN.n(HN),
      fN = eN(77),
      rN = eN(1666),
      dN = eN(1797),
      LN = eN(448),
      BN = eN(1441),
      jN = eN(1709),
      TN = eN(1521);

    function hN(NN) {
      let {
        onFilePicked: nN
      } = NN;
      const {
        t: eN
      } = (0, BN.D)(), [tN, ON] = (0, fN.useState)(null), {
        getRootProps: VN,
        getInputProps: uN,
        isDragActive: HN
      } = (0, KN.d)({
        onDrop: NN => {
          NN.length > 0 && ON(NN[0])
        },
        useFsAccessApi: !1
      }), rN = tN && tN.size > 1024 * LN.Sd;
      return (0, TN.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, TN.jsxs)("div", {
          ...VN({
            className: FN()("SchematicUpload", {
              ActiveDrag: HN
            })
          }),
          children: [(0, TN.jsx)("input", {
            ...uN({
              accept: ".bloxdschem"
            })
          }), !HN && tN ? (0, TN.jsxs)(TN.Fragment, {
            children: [(0, TN.jsx)("div", {
              className: FN()("SchematicUploadIcon", "Active", {
                TooBig: rN
              }),
              children: (0, TN.jsx)(jN.d, {
                name: "file-lines"
              })
            }), (0, TN.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: tN.name
            })]
          }) : (0, TN.jsxs)(TN.Fragment, {
            children: [(0, TN.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, TN.jsx)(jN.d, {
                name: "up-from-bracket"
              })
            }), (0, TN.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: eN("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, TN.jsx)(dN.m, {
          disabled: rN || !tN,
          className: "SchematicUploadButton",
          onClick: () => {
            !rN && tN && nN(tN)
          },
          children: rN ? eN("worldBuilder:fileTooBig", {
            maxSizeKb: LN.Sd
          }) : eN("worldBuilder:upload")
        })]
      })
    }

    function RN(NN) {
      let {
        ownedSchematics: nN,
        onClose: eN,
        onChosenPreset: tN,
        onChosenFile: ON
      } = NN;
      const {
        t: VN
      } = (0, BN.D)();
      return (0, TN.jsxs)(TN.Fragment, {
        children: [(0, TN.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: VN("worldBuilder:loadSchematic")
        }), (0, TN.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: VN("worldBuilder:chooseOneOfYourSchematics")
        }), (0, TN.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, TN.jsx)(uN.d, {
            schematics: nN,
            onSchematicPicked: NN => {
              tN(NN.schematicId), eN()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, TN.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: VN("worldBuilder:uploadNewSchematic")
        }), (0, TN.jsx)(hN, {
          onFilePicked: async NN => {
            try {
              await ON(NN)
            } catch (nN) {
              console.warn("Schematic upload failed", nN)
            } finally {
              eN()
            }
          }
        })]
      })
    }
    var XN = eN(7339),
      YN = eN(2092),
      gN = eN(6267),
      JN = eN(423);

    function iN(NN) {
      var nN;
      let {
        ownedSchematics: eN,
        onClose: tN,
        onChosenEdit: ON,
        onChosenNew: VN,
        onChosenDownload: KN
      } = NN;
      const {
        t: HN
      } = (0, BN.D)(), [FN, rN] = (0, fN.useState)("choose"), [LN, jN] = (0, fN.useState)(null), [hN, RN] = (0, fN.useState)(null);
      return (0, TN.jsxs)(TN.Fragment, {
        children: [(0, TN.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: HN("worldBuilder:saveSchematic")
        }), "choose" === FN && (0, TN.jsxs)(TN.Fragment, {
          children: [(0, TN.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: HN("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, TN.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, TN.jsx)(uN.d, {
              schematics: eN,
              onSchematicPicked: NN => {
                jN(NN.schematicId), RN("existing"), rN("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, TN.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: HN("general:otherOptions")
          }), (0, TN.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, TN.jsx)(dN.m, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                RN("new"), rN("save")
              },
              children: HN("worldBuilder:saveAsNewSchematic")
            }), (0, TN.jsx)(dN.f, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                RN("file"), rN("save")
              },
              children: HN("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== FN && (0, TN.jsx)(wN, {
          type: hN,
          ownedSchematics: eN,
          onSubmit: (NN, nN, eN) => {
            "file" === hN ? KN(nN, NN) : "new" === hN ? VN(nN, eN, NN) : ON(LN, nN, eN, NN), tN()
          },
          onBack: () => {
            rN("choose")
          },
          prepopName: "existing" === hN ? null === (nN = eN.find((NN => NN.schematicId === LN))) || void 0 === nN ? void 0 : nN.name : null
        })]
      })
    }

    function wN(NN) {
      let {
        type: nN,
        prepopName: eN,
        ownedSchematics: tN,
        onSubmit: ON,
        onBack: VN
      } = NN;
      const {
        t: uN
      } = (0, BN.D)(), [KN, HN] = (0, fN.useState)(""), [rN, LN] = (0, fN.useState)(""), [jN, hN] = (0, fN.useState)(null), [RN, XN] = (0, fN.useState)(!0), iN = NN => {
        var ON;
        NN = null !== (ON = NN) && void 0 !== ON ? ON : KN;
        const VN = (0, JN.ob)(NN, "new" === nN || "existing" === nN && NN !== eN);
        return VN ? (hN(uN(VN.translationKey, VN.params)), !1) : "new" === nN && tN.find((nN => nN.name === NN)) ? (hN(uN("worldBuilder:schematicAlreadyExists")), !1) : (hN(null), !0)
      };
      return (0, TN.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, TN.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: uN("general:name")
        }), (0, TN.jsx)(YN.d, {
          className: FN()("SaveSchematicName", {
            Error: jN
          }),
          forcedText: eN,
          onValueChange: NN => {
            HN(NN), iN(NN)
          },
          placeholderText: uN("worldBuilder:schematicNamePlaceholder"),
          maxLength: JN.eb
        }), (0, TN.jsx)("h2", {
          className: FN()("SaveSchematicError", {
            Hidden: !jN
          }),
          children: jN
        }), (0, TN.jsx)("h2", {
          className: FN()("SchematicPopupSubtitle", {
            Hidden: "file" === nN
          }),
          children: uN("general:description")
        }), (0, TN.jsx)(YN.d, {
          className: FN()("SaveSchematicDescription", {
            Hidden: "file" === nN
          }),
          onValueChange: LN,
          placeholderText: uN("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: JN.cb,
          useTextarea: !0
        }), (0, TN.jsxs)("div", {
          className: FN()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === nN
          }),
          children: [(0, TN.jsx)(gN.e, {
            checked: RN,
            onChange: NN => {
              XN(NN.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, TN.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: uN("existing" === nN ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === nN && (0, TN.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: uN("worldBuilder:lobbyCodeWarning")
        }), (0, TN.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, TN.jsx)(dN.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              iN() && ON(RN, KN, rN)
            },
            children: uN("file" === nN ? "general:download" : "general:save")
          }), (0, TN.jsx)(dN.T, {
            className: "SaveSchematicButton",
            onClick: VN,
            children: uN("general:cancel")
          })]
        })]
      })
    }
    var ZN = eN(1448),
      bN = eN(2152),
      GN = eN(40988),
      sN = eN(1375);

    function cN(NN, nN) {
      if ("devDownloadJson" !== NN) ! function(NN, nN) {
        const eN = ZN.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, VN.b)().websocketUrl);
        let KN = !1;
        const HN = async (NN, nN) => {
          if (KN) return;
          KN = !0;
          const {
            gameNameWithVariation: tN,
            lobbyName: uN
          } = (0, VN.b)(), HN = {
            gameNameWithVariation: tN,
            lobbyName: uN
          };
          return await (0, sN.postJsonWithMetricsCookiesAndJsonResponse)(`${eN}/schematic/${NN}`, ON.y[NN].toBuffer({
            ...HN,
            ...nN
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === NN) ! function(NN) {
          let {
            ownedSchematics: nN,
            onChosenDownload: eN,
            onChosenEdit: tN,
            onChosenNew: ON,
            onClose: VN
          } = NN;
          rN.NotificationProvider.showCustomPopup({
            body: NN => (0, TN.jsx)(iN, {
              ownedSchematics: nN,
              onChosenDownload: eN,
              onChosenEdit: tN,
              onChosenNew: ON,
              onClose: NN
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: VN,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: nN,
          onChosenDownload: (NN, nN) => {
            HN("download-schematic", {
              name: NN,
              includeLobbyCode: nN
            }).then((nN => {
              let {
                buffer: {
                  data: eN
                }
              } = nN;
              const ON = tN.Lr.from(eN);
              (0, bN.downloadBlob)(new Blob([ON], {
                type: "application/octet-stream"
              }), `${NN}.bloxdschem`)
            }))
          },
          onClose: () => {
            HN("cancel", {})
          },
          onChosenEdit: (NN, nN, eN, tN) => {
            HN("save-to-profile", {
              schematicId: NN,
              name: nN,
              description: eN,
              includeLobbyCode: tN
            })
          },
          onChosenNew: (NN, nN, eN) => {
            HN("save-to-profile", {
              schematicId: null,
              name: NN,
              description: nN,
              includeLobbyCode: eN
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === NN) ! function(NN) {
          let {
            ownedSchematics: nN,
            onChosenFile: eN,
            onChosenPreset: tN,
            onClose: ON
          } = NN;
          rN.NotificationProvider.showCustomPopup({
            body: NN => (0, TN.jsx)(RN, {
              ownedSchematics: nN,
              onChosenFile: eN,
              onChosenPreset: tN,
              onClose: NN
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: ON,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: nN,
          onChosenFile: async NN => {
            const nN = tN.Lr.from(await NN.arrayBuffer()),
              {
                gameNameWithVariation: uN,
                lobbyName: KN
              } = (0, VN.b)();
            await (0, sN.postBinaryWithMetricsCookiesAndCustomResponse)(`${eN}/schematic/upload-schematic`, ON.y["upload-schematic"].toBuffer({
              gameNameWithVariation: uN,
              lobbyName: KN,
              schematic: nN
            }), {
              retries: 1
            }, sN.HttpPayloadType.json)
          },
          onChosenPreset: NN => {
            HN("load-from-profile", {
              schematicId: NN
            })
          },
          onClose: () => {
            HN("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === NN)(0, uN.e)({
          ownedSchematics: Array.isArray(nN) ? nN : nN.schematics,
          currentWorldSchematicId: Array.isArray(nN) ? null : nN.currentWorldSchematicId,
          onClose: () => {
            HN("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === NN) {
          var FN;
          const NN = null !== (FN = nN.schematic) && void 0 !== FN ? FN : nN;
          (0, XN.g)({
            schematic: NN,
            inSourceWorld: NN.schematicId === nN.currentWorldSchematicId,
            presetGameCategory: (0, GN.m)(),
            onClose: () => {
              HN("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${NN}`)
      }(NN, nN);
      else {
        const NN = JSON.stringify(nN.data, null, 2);
        (0, bN.downloadBlob)(new Blob([NN], {
          type: "application/json"
        }), nN.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);