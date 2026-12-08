export const id = 280;
export const ids = [280];
export const modules = {
  39881: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => jP
    });
    var AP = RP(71),
      fP = RP(1658),
      sP = RP(1442),
      SP = RP(1797),
      GP = RP(5686),
      lP = RP(6981),
      wP = RP(1536);

    function IP(PP) {
      let {
        loading: JP,
        schematics: RP,
        onSchematicPicked: AP,
        selectedSchematicIdList: fP = [],
        disableAutoExport: lP
      } = PP;
      const {
        t: IP
      } = (0, sP.A)();
      return (0, wP.jsxs)("div", {
        className: "SchematicList",
        children: [JP && (0, wP.jsx)(SP.b, {}), !JP && 0 === RP.length && (0, wP.jsx)("div", {
          className: "NoSchematicsText",
          children: IP("worldBuilder:noSavedSchematic")
        }), !JP && RP.map((PP => (0, wP.jsx)(GP.e, {
          source: {
            type: "schematic",
            schematic: PP
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            AP(PP)
          },
          isSelected: fP.includes(PP.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: PP.isAutoExported && lP,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, PP.schematicId)))]
      })
    }

    function gP(PP) {
      let {
        ownedSchematics: JP,
        currentWorldSchematicId: RP,
        onClose: fP
      } = PP;
      const {
        t: SP
      } = (0, sP.A)(), [GP, gP] = (0, AP.useState)(null);
      return (0, wP.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === GP && (0, wP.jsxs)(wP.Fragment, {
          children: [(0, wP.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: SP("worldBuilder:schematicList")
          }), (0, wP.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: SP("worldBuilder:clickSchematicForOptions")
          }), (0, wP.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, wP.jsx)(IP, {
              loading: !1,
              schematics: JP,
              onSchematicPicked: PP => {
                gP(PP)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== GP && (0, wP.jsx)(lP.h, {
          schematic: GP,
          inSourceWorld: GP.schematicId === RP,
          onSchematicUpdate: PP => {
            gP(PP)
          },
          onClose: () => {
            gP(null), fP()
          }
        })]
      })
    }

    function jP(PP) {
      let {
        ownedSchematics: JP,
        currentWorldSchematicId: RP,
        onClose: AP
      } = PP;
      fP.NotificationProvider.showCustomPopup({
        body: PP => (0, wP.jsx)(gP, {
          ownedSchematics: JP,
          currentWorldSchematicId: RP,
          onClose: PP
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: AP,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  57548: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      runClientGameMessage: () => mP
    });
    var AP = RP(3082),
      fP = RP(3127),
      sP = RP(1637),
      SP = RP(39881),
      GP = RP(7038),
      lP = RP(1337),
      wP = RP.n(lP),
      IP = RP(71),
      gP = RP(1658),
      jP = RP(1784),
      vP = RP(457),
      yP = RP(1442),
      zP = RP(1706),
      pP = RP(1536);

    function xP(PP) {
      let {
        onFilePicked: JP
      } = PP;
      const {
        t: RP
      } = (0, yP.A)(), [AP, fP] = (0, IP.useState)(null), {
        getRootProps: sP,
        getInputProps: SP,
        isDragActive: lP
      } = (0, GP.b)({
        onDrop: PP => {
          PP.length > 0 && fP(PP[0])
        },
        useFsAccessApi: !1
      }), gP = AP && AP.size > 1024 * vP.Gd;
      return (0, pP.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, pP.jsxs)("div", {
          ...sP({
            className: wP()("SchematicUpload", {
              ActiveDrag: lP
            })
          }),
          children: [(0, pP.jsx)("input", {
            ...SP({
              accept: ".bloxdschem"
            })
          }), !lP && AP ? (0, pP.jsxs)(pP.Fragment, {
            children: [(0, pP.jsx)("div", {
              className: wP()("SchematicUploadIcon", "Active", {
                TooBig: gP
              }),
              children: (0, pP.jsx)(zP.b, {
                name: "file-lines"
              })
            }), (0, pP.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: AP.name
            })]
          }) : (0, pP.jsxs)(pP.Fragment, {
            children: [(0, pP.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, pP.jsx)(zP.b, {
                name: "up-from-bracket"
              })
            }), (0, pP.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: RP("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, pP.jsx)(jP.j, {
          disabled: gP || !AP,
          className: "SchematicUploadButton",
          onClick: () => {
            !gP && AP && JP(AP)
          },
          children: gP ? RP("worldBuilder:fileTooBig", {
            maxSizeKb: vP.Gd
          }) : RP("worldBuilder:upload")
        })]
      })
    }

    function LP(PP) {
      let {
        ownedSchematics: JP,
        onClose: RP,
        onChosenPreset: AP,
        onChosenFile: fP
      } = PP;
      const {
        t: sP
      } = (0, yP.A)();
      return (0, pP.jsxs)(pP.Fragment, {
        children: [(0, pP.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: sP("worldBuilder:loadSchematic")
        }), (0, pP.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: sP("worldBuilder:chooseOneOfYourSchematics")
        }), (0, pP.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, pP.jsx)(SP.c, {
            schematics: JP,
            onSchematicPicked: PP => {
              AP(PP.schematicId), RP()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, pP.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: sP("worldBuilder:uploadNewSchematic")
        }), (0, pP.jsx)(xP, {
          onFilePicked: async PP => {
            try {
              await fP(PP)
            } catch (JP) {
              console.warn("Schematic upload failed", JP)
            } finally {
              RP()
            }
          }
        })]
      })
    }
    var HP = RP(6981),
      ZP = RP(2078),
      nP = RP(5937),
      DP = RP(433);

    function TP(PP) {
      var JP;
      let {
        ownedSchematics: RP,
        onClose: AP,
        onChosenEdit: fP,
        onChosenNew: sP,
        onChosenDownload: GP
      } = PP;
      const {
        t: lP
      } = (0, yP.A)(), [wP, gP] = (0, IP.useState)("choose"), [vP, zP] = (0, IP.useState)(null), [xP, LP] = (0, IP.useState)(null);
      return (0, pP.jsxs)(pP.Fragment, {
        children: [(0, pP.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: lP("worldBuilder:saveSchematic")
        }), "choose" === wP && (0, pP.jsxs)(pP.Fragment, {
          children: [(0, pP.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: lP("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, pP.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, pP.jsx)(SP.c, {
              schematics: RP,
              onSchematicPicked: PP => {
                zP(PP.schematicId), LP("existing"), gP("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, pP.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: lP("general:otherOptions")
          }), (0, pP.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, pP.jsx)(jP.j, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                LP("new"), gP("save")
              },
              children: lP("worldBuilder:saveAsNewSchematic")
            }), (0, pP.jsx)(jP.c, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                LP("file"), gP("save")
              },
              children: lP("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== wP && (0, pP.jsx)(hP, {
          type: xP,
          ownedSchematics: RP,
          onSubmit: (PP, JP, RP) => {
            "file" === xP ? GP(JP, PP) : "new" === xP ? sP(JP, RP, PP) : fP(vP, JP, RP, PP), AP()
          },
          onBack: () => {
            gP("choose")
          },
          prepopName: "existing" === xP ? null === (JP = RP.find((PP => PP.schematicId === vP))) || void 0 === JP ? void 0 : JP.name : null
        })]
      })
    }

    function hP(PP) {
      let {
        type: JP,
        prepopName: RP,
        ownedSchematics: AP,
        onSubmit: fP,
        onBack: sP
      } = PP;
      const {
        t: SP
      } = (0, yP.A)(), [GP, lP] = (0, IP.useState)(""), [gP, vP] = (0, IP.useState)(""), [zP, xP] = (0, IP.useState)(null), [LP, HP] = (0, IP.useState)(!0), TP = PP => {
        var fP;
        PP = null !== (fP = PP) && void 0 !== fP ? fP : GP;
        const sP = (0, DP.Gb)(PP, "new" === JP || "existing" === JP && PP !== RP);
        return sP ? (xP(SP(sP.translationKey, sP.params)), !1) : "new" === JP && AP.find((JP => JP.name === PP)) ? (xP(SP("worldBuilder:schematicAlreadyExists")), !1) : (xP(null), !0)
      };
      return (0, pP.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, pP.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: SP("general:name")
        }), (0, pP.jsx)(ZP.b, {
          className: wP()("SaveSchematicName", {
            Error: zP
          }),
          forcedText: RP,
          onValueChange: PP => {
            lP(PP), TP(PP)
          },
          placeholderText: SP("worldBuilder:schematicNamePlaceholder"),
          maxLength: DP.yb
        }), (0, pP.jsx)("h2", {
          className: wP()("SaveSchematicError", {
            Hidden: !zP
          }),
          children: zP
        }), (0, pP.jsx)("h2", {
          className: wP()("SchematicPopupSubtitle", {
            Hidden: "file" === JP
          }),
          children: SP("general:description")
        }), (0, pP.jsx)(ZP.b, {
          className: wP()("SaveSchematicDescription", {
            Hidden: "file" === JP
          }),
          onValueChange: vP,
          placeholderText: SP("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: DP.xb,
          useTextarea: !0
        }), (0, pP.jsxs)("div", {
          className: wP()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === JP
          }),
          children: [(0, pP.jsx)(nP.b, {
            checked: LP,
            onChange: PP => {
              HP(PP.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, pP.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: SP("existing" === JP ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === JP && (0, pP.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: SP("worldBuilder:lobbyCodeWarning")
        }), (0, pP.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, pP.jsx)(jP.j, {
            className: "SaveSchematicButton",
            onClick: () => {
              TP() && fP(LP, GP, gP)
            },
            children: SP("file" === JP ? "general:download" : "general:save")
          }), (0, pP.jsx)(jP.J, {
            className: "SaveSchematicButton",
            onClick: sP,
            children: SP("general:cancel")
          })]
        })]
      })
    }
    var aP = RP(1453),
      YP = RP(2160),
      iP = RP(40686),
      WP = RP(1364);

    function mP(PP, JP) {
      if ("devDownloadJson" !== PP) ! function(PP, JP) {
        const RP = aP.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, sP.c)().websocketUrl);
        let GP = !1;
        const lP = async (PP, JP) => {
          if (GP) return;
          GP = !0;
          const {
            gameNameWithVariation: AP,
            lobbyName: SP
          } = (0, sP.c)(), lP = {
            gameNameWithVariation: AP,
            lobbyName: SP
          };
          return await (0, WP.postJsonWithMetricsCookiesAndJsonResponse)(`${RP}/schematic/${PP}`, fP.A[PP].toBuffer({
            ...lP,
            ...JP
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === PP) ! function(PP) {
          let {
            ownedSchematics: JP,
            onChosenDownload: RP,
            onChosenEdit: AP,
            onChosenNew: fP,
            onClose: sP
          } = PP;
          gP.NotificationProvider.showCustomPopup({
            body: PP => (0, pP.jsx)(TP, {
              ownedSchematics: JP,
              onChosenDownload: RP,
              onChosenEdit: AP,
              onChosenNew: fP,
              onClose: PP
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: sP,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: JP,
          onChosenDownload: (PP, JP) => {
            lP("download-schematic", {
              name: PP,
              includeLobbyCode: JP
            }).then((JP => {
              let {
                buffer: {
                  data: RP
                }
              } = JP;
              const fP = AP.Ig.from(RP);
              (0, YP.downloadBlob)(new Blob([fP], {
                type: "application/octet-stream"
              }), `${PP}.bloxdschem`)
            }))
          },
          onClose: () => {
            lP("cancel", {})
          },
          onChosenEdit: (PP, JP, RP, AP) => {
            lP("save-to-profile", {
              schematicId: PP,
              name: JP,
              description: RP,
              includeLobbyCode: AP
            })
          },
          onChosenNew: (PP, JP, RP) => {
            lP("save-to-profile", {
              schematicId: null,
              name: PP,
              description: JP,
              includeLobbyCode: RP
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === PP) ! function(PP) {
          let {
            ownedSchematics: JP,
            onChosenFile: RP,
            onChosenPreset: AP,
            onClose: fP
          } = PP;
          gP.NotificationProvider.showCustomPopup({
            body: PP => (0, pP.jsx)(LP, {
              ownedSchematics: JP,
              onChosenFile: RP,
              onChosenPreset: AP,
              onClose: PP
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: fP,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: JP,
          onChosenFile: async PP => {
            const JP = AP.Ig.from(await PP.arrayBuffer()),
              {
                gameNameWithVariation: SP,
                lobbyName: GP
              } = (0, sP.c)();
            await (0, WP.postBinaryWithMetricsCookiesAndCustomResponse)(`${RP}/schematic/upload-schematic`, fP.A["upload-schematic"].toBuffer({
              gameNameWithVariation: SP,
              lobbyName: GP,
              schematic: JP
            }), {
              retries: 1
            }, WP.HttpPayloadType.json)
          },
          onChosenPreset: PP => {
            lP("load-from-profile", {
              schematicId: PP
            })
          },
          onClose: () => {
            lP("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === PP)(0, SP.f)({
          ownedSchematics: Array.isArray(JP) ? JP : JP.schematics,
          currentWorldSchematicId: Array.isArray(JP) ? null : JP.currentWorldSchematicId,
          onClose: () => {
            lP("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === PP) {
          var wP;
          const PP = null !== (wP = JP.schematic) && void 0 !== wP ? wP : JP;
          (0, HP.l)({
            schematic: PP,
            inSourceWorld: PP.schematicId === JP.currentWorldSchematicId,
            presetGameCategory: (0, iP.p)(),
            onClose: () => {
              lP("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${PP}`)
      }(PP, JP);
      else {
        const PP = JSON.stringify(JP.data, null, 2);
        (0, YP.downloadBlob)(new Blob([PP], {
          type: "application/json"
        }), JP.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);