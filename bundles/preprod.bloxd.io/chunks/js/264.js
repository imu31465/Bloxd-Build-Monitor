export const id = 264;
export const ids = [264];
export const modules = {
  39146: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      c: () => bV
    });
    var tV = PV(70),
      pV = PV(1634),
      fV = PV(1338),
      IV = PV(1593),
      SV = PV(5320),
      gV = PV(6362),
      jV = PV(1452);

    function ZV(VV) {
      let {
        loading: XV,
        schematics: PV,
        onSchematicPicked: tV,
        selectedSchematicIdList: pV = [],
        disableAutoExport: gV
      } = VV;
      const {
        t: ZV
      } = (0, fV.F)();
      return (0, jV.jsxs)("div", {
        className: "SchematicList",
        children: [XV && (0, jV.jsx)(IV.d, {}), !XV && 0 === PV.length && (0, jV.jsx)("div", {
          className: "NoSchematicsText",
          children: ZV("worldBuilder:noSavedSchematic")
        }), !XV && PV.map((VV => (0, jV.jsx)(SV.e, {
          source: {
            type: "schematic",
            schematic: VV
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            tV(VV)
          },
          isSelected: pV.includes(VV.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: VV.isAutoExported && gV,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, VV.schematicId)))]
      })
    }

    function cV(VV) {
      let {
        ownedSchematics: XV,
        currentWorldSchematicId: PV,
        onClose: pV
      } = VV;
      const {
        t: IV
      } = (0, fV.F)(), [SV, cV] = (0, tV.useState)(null);
      return (0, jV.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === SV && (0, jV.jsxs)(jV.Fragment, {
          children: [(0, jV.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: IV("worldBuilder:schematicList")
          }), (0, jV.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: IV("worldBuilder:clickSchematicForOptions")
          }), (0, jV.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, jV.jsx)(ZV, {
              loading: !1,
              schematics: XV,
              onSchematicPicked: VV => {
                cV(VV)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== SV && (0, jV.jsx)(gV.g, {
          schematic: SV,
          inSourceWorld: SV.schematicId === PV,
          onSchematicUpdate: VV => {
            cV(VV)
          },
          onClose: () => {
            cV(null), pV()
          }
        })]
      })
    }

    function bV(VV) {
      let {
        ownedSchematics: XV,
        currentWorldSchematicId: PV,
        onClose: tV
      } = VV;
      pV.NotificationProvider.showCustomPopup({
        body: VV => (0, jV.jsx)(cV, {
          ownedSchematics: XV,
          currentWorldSchematicId: PV,
          onClose: VV
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: tV,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  55287: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      runClientGameMessage: () => WV
    });
    var tV = PV(2778),
      pV = PV(2824),
      fV = PV(1559),
      IV = PV(39146),
      SV = PV(6401),
      gV = PV(1250),
      jV = PV.n(gV),
      ZV = PV(70),
      cV = PV(1634),
      bV = PV(1736),
      kV = PV(411),
      LV = PV(1338),
      TV = PV(1596),
      wV = PV(1452);

    function nV(VV) {
      let {
        onFilePicked: XV
      } = VV;
      const {
        t: PV
      } = (0, LV.F)(), [tV, pV] = (0, ZV.useState)(null), {
        getRootProps: fV,
        getInputProps: IV,
        isDragActive: gV
      } = (0, SV.b)({
        onDrop: VV => {
          VV.length > 0 && pV(VV[0])
        },
        useFsAccessApi: !1
      }), cV = tV && tV.size > 1024 * kV.qd;
      return (0, wV.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, wV.jsxs)("div", {
          ...fV({
            className: jV()("SchematicUpload", {
              ActiveDrag: gV
            })
          }),
          children: [(0, wV.jsx)("input", {
            ...IV({
              accept: ".bloxdschem"
            })
          }), !gV && tV ? (0, wV.jsxs)(wV.Fragment, {
            children: [(0, wV.jsx)("div", {
              className: jV()("SchematicUploadIcon", "Active", {
                TooBig: cV
              }),
              children: (0, wV.jsx)(TV.e, {
                name: "file-lines"
              })
            }), (0, wV.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: tV.name
            })]
          }) : (0, wV.jsxs)(wV.Fragment, {
            children: [(0, wV.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, wV.jsx)(TV.e, {
                name: "up-from-bracket"
              })
            }), (0, wV.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: PV("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, wV.jsx)(bV.k, {
          disabled: cV || !tV,
          className: "SchematicUploadButton",
          onClick: () => {
            !cV && tV && XV(tV)
          },
          children: cV ? PV("worldBuilder:fileTooBig", {
            maxSizeKb: kV.qd
          }) : PV("worldBuilder:upload")
        })]
      })
    }

    function eV(VV) {
      let {
        ownedSchematics: XV,
        onClose: PV,
        onChosenPreset: tV,
        onChosenFile: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)();
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: fV("worldBuilder:loadSchematic")
        }), (0, wV.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: fV("worldBuilder:chooseOneOfYourSchematics")
        }), (0, wV.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, wV.jsx)(IV.b, {
            schematics: XV,
            onSchematicPicked: VV => {
              tV(VV.schematicId), PV()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, wV.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: fV("worldBuilder:uploadNewSchematic")
        }), (0, wV.jsx)(nV, {
          onFilePicked: async VV => {
            try {
              await pV(VV)
            } catch (XV) {
              console.warn("Schematic upload failed", XV)
            } finally {
              PV()
            }
          }
        })]
      })
    }
    var sV = PV(6362),
      YV = PV(1982),
      UV = PV(5604),
      CV = PV(1379);

    function lV(VV) {
      var XV;
      let {
        ownedSchematics: PV,
        onClose: tV,
        onChosenEdit: pV,
        onChosenNew: fV,
        onChosenDownload: SV
      } = VV;
      const {
        t: gV
      } = (0, LV.F)(), [jV, cV] = (0, ZV.useState)("choose"), [kV, TV] = (0, ZV.useState)(null), [nV, eV] = (0, ZV.useState)(null);
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: gV("worldBuilder:saveSchematic")
        }), "choose" === jV && (0, wV.jsxs)(wV.Fragment, {
          children: [(0, wV.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: gV("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, wV.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, wV.jsx)(IV.b, {
              schematics: PV,
              onSchematicPicked: VV => {
                TV(VV.schematicId), eV("existing"), cV("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, wV.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: gV("general:otherOptions")
          }), (0, wV.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, wV.jsx)(bV.k, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                eV("new"), cV("save")
              },
              children: gV("worldBuilder:saveAsNewSchematic")
            }), (0, wV.jsx)(bV.d, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                eV("file"), cV("save")
              },
              children: gV("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== jV && (0, wV.jsx)(EV, {
          type: nV,
          ownedSchematics: PV,
          onSubmit: (VV, XV, PV) => {
            "file" === nV ? SV(XV, VV) : "new" === nV ? fV(XV, PV, VV) : pV(kV, XV, PV, VV), tV()
          },
          onBack: () => {
            cV("choose")
          },
          prepopName: "existing" === nV ? null === (XV = PV.find((VV => VV.schematicId === kV))) || void 0 === XV ? void 0 : XV.name : null
        })]
      })
    }

    function EV(VV) {
      let {
        type: XV,
        prepopName: PV,
        ownedSchematics: tV,
        onSubmit: pV,
        onBack: fV
      } = VV;
      const {
        t: IV
      } = (0, LV.F)(), [SV, gV] = (0, ZV.useState)(""), [cV, kV] = (0, ZV.useState)(""), [TV, nV] = (0, ZV.useState)(null), [eV, sV] = (0, ZV.useState)(!0), lV = VV => {
        var pV;
        VV = null !== (pV = VV) && void 0 !== pV ? pV : SV;
        const fV = (0, CV.sb)(VV, "new" === XV || "existing" === XV && VV !== PV);
        return fV ? (nV(IV(fV.translationKey, fV.params)), !1) : "new" === XV && tV.find((XV => XV.name === VV)) ? (nV(IV("worldBuilder:schematicAlreadyExists")), !1) : (nV(null), !0)
      };
      return (0, wV.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, wV.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: IV("general:name")
        }), (0, wV.jsx)(YV.c, {
          className: jV()("SaveSchematicName", {
            Error: TV
          }),
          forcedText: PV,
          onValueChange: VV => {
            gV(VV), lV(VV)
          },
          placeholderText: IV("worldBuilder:schematicNamePlaceholder"),
          maxLength: CV.jb
        }), (0, wV.jsx)("h2", {
          className: jV()("SaveSchematicError", {
            Hidden: !TV
          }),
          children: TV
        }), (0, wV.jsx)("h2", {
          className: jV()("SchematicPopupSubtitle", {
            Hidden: "file" === XV
          }),
          children: IV("general:description")
        }), (0, wV.jsx)(YV.c, {
          className: jV()("SaveSchematicDescription", {
            Hidden: "file" === XV
          }),
          onValueChange: kV,
          placeholderText: IV("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: CV.hb,
          useTextarea: !0
        }), (0, wV.jsxs)("div", {
          className: jV()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === XV
          }),
          children: [(0, wV.jsx)(UV.c, {
            checked: eV,
            onChange: VV => {
              sV(VV.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, wV.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: IV("existing" === XV ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === XV && (0, wV.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: IV("worldBuilder:lobbyCodeWarning")
        }), (0, wV.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, wV.jsx)(bV.k, {
            className: "SaveSchematicButton",
            onClick: () => {
              lV() && pV(eV, SV, cV)
            },
            children: IV("file" === XV ? "general:download" : "general:save")
          }), (0, wV.jsx)(bV.I, {
            className: "SaveSchematicButton",
            onClick: fV,
            children: IV("general:cancel")
          })]
        })]
      })
    }
    var OV = PV(1351),
      FV = PV(2068),
      KV = PV(39705),
      rV = PV(1272);

    function WV(VV, XV) {
      if ("devDownloadJson" !== VV) ! function(VV, XV) {
        const PV = OV.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, fV.d)().websocketUrl);
        let SV = !1;
        const gV = async (VV, XV) => {
          if (SV) return;
          SV = !0;
          const {
            gameNameWithVariation: tV,
            lobbyName: IV
          } = (0, fV.d)(), gV = {
            gameNameWithVariation: tV,
            lobbyName: IV
          };
          return await (0, rV.postJsonWithMetricsCookiesAndJsonResponse)(`${PV}/schematic/${VV}`, pV.E[VV].toBuffer({
            ...gV,
            ...XV
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === VV) ! function(VV) {
          let {
            ownedSchematics: XV,
            onChosenDownload: PV,
            onChosenEdit: tV,
            onChosenNew: pV,
            onClose: fV
          } = VV;
          cV.NotificationProvider.showCustomPopup({
            body: VV => (0, wV.jsx)(lV, {
              ownedSchematics: XV,
              onChosenDownload: PV,
              onChosenEdit: tV,
              onChosenNew: pV,
              onClose: VV
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: fV,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: XV,
          onChosenDownload: (VV, XV) => {
            gV("download-schematic", {
              name: VV,
              includeLobbyCode: XV
            }).then((XV => {
              let {
                buffer: {
                  data: PV
                }
              } = XV;
              const pV = tV.Vc.from(PV);
              (0, FV.downloadBlob)(new Blob([pV], {
                type: "application/octet-stream"
              }), `${VV}.bloxdschem`)
            }))
          },
          onClose: () => {
            gV("cancel", {})
          },
          onChosenEdit: (VV, XV, PV, tV) => {
            gV("save-to-profile", {
              schematicId: VV,
              name: XV,
              description: PV,
              includeLobbyCode: tV
            })
          },
          onChosenNew: (VV, XV, PV) => {
            gV("save-to-profile", {
              schematicId: null,
              name: VV,
              description: XV,
              includeLobbyCode: PV
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === VV) ! function(VV) {
          let {
            ownedSchematics: XV,
            onChosenFile: PV,
            onChosenPreset: tV,
            onClose: pV
          } = VV;
          cV.NotificationProvider.showCustomPopup({
            body: VV => (0, wV.jsx)(eV, {
              ownedSchematics: XV,
              onChosenFile: PV,
              onChosenPreset: tV,
              onClose: VV
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: pV,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: XV,
          onChosenFile: async VV => {
            const XV = tV.Vc.from(await VV.arrayBuffer()),
              {
                gameNameWithVariation: IV,
                lobbyName: SV
              } = (0, fV.d)();
            await (0, rV.postBinaryWithMetricsCookiesAndCustomResponse)(`${PV}/schematic/upload-schematic`, pV.E["upload-schematic"].toBuffer({
              gameNameWithVariation: IV,
              lobbyName: SV,
              schematic: XV
            }), {
              retries: 1
            }, rV.HttpPayloadType.json)
          },
          onChosenPreset: VV => {
            gV("load-from-profile", {
              schematicId: VV
            })
          },
          onClose: () => {
            gV("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === VV)(0, IV.c)({
          ownedSchematics: Array.isArray(XV) ? XV : XV.schematics,
          currentWorldSchematicId: Array.isArray(XV) ? null : XV.currentWorldSchematicId,
          onClose: () => {
            gV("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === VV) {
          var jV;
          const VV = null !== (jV = XV.schematic) && void 0 !== jV ? jV : XV;
          (0, sV.h)({
            schematic: VV,
            inSourceWorld: VV.schematicId === XV.currentWorldSchematicId,
            presetGameCategory: (0, KV.n)(),
            onClose: () => {
              gV("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${VV}`)
      }(VV, XV);
      else {
        const VV = JSON.stringify(XV.data, null, 2);
        (0, FV.downloadBlob)(new Blob([VV], {
          type: "application/json"
        }), XV.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);