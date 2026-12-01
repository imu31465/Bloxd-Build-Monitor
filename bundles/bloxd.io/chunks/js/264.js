export const id = 264;
export const ids = [264];
export const modules = {
  38510: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      g: () => yr
    });
    var pr = tr(72),
      sr = tr(1583),
      Kr = tr(1317),
      Cr = tr(1548),
      br = tr(5076),
      kr = tr(6185),
      Sr = tr(1423);

    function Rr(rr) {
      let {
        loading: Lr,
        schematics: tr,
        onSchematicPicked: pr,
        selectedSchematicIdList: sr = [],
        disableAutoExport: kr
      } = rr;
      const {
        t: Rr
      } = (0, Kr.z)();
      return (0, Sr.jsxs)("div", {
        className: "SchematicList",
        children: [Lr && (0, Sr.jsx)(Cr.e, {}), !Lr && 0 === tr.length && (0, Sr.jsx)("div", {
          className: "NoSchematicsText",
          children: Rr("worldBuilder:noSavedSchematic")
        }), !Lr && tr.map((rr => (0, Sr.jsx)(br.d, {
          source: {
            type: "schematic",
            schematic: rr
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pr(rr)
          },
          isSelected: sr.includes(rr.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: rr.isAutoExported && kr,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, rr.schematicId)))]
      })
    }

    function Nr(rr) {
      let {
        ownedSchematics: Lr,
        currentWorldSchematicId: tr,
        onClose: sr
      } = rr;
      const {
        t: Cr
      } = (0, Kr.z)(), [br, Nr] = (0, pr.useState)(null);
      return (0, Sr.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === br && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Cr("worldBuilder:schematicList")
          }), (0, Sr.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Cr("worldBuilder:clickSchematicForOptions")
          }), (0, Sr.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Sr.jsx)(Rr, {
              loading: !1,
              schematics: Lr,
              onSchematicPicked: rr => {
                Nr(rr)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== br && (0, Sr.jsx)(kr.h, {
          schematic: br,
          inSourceWorld: br.schematicId === tr,
          onSchematicUpdate: rr => {
            Nr(rr)
          },
          onClose: () => {
            Nr(null), sr()
          }
        })]
      })
    }

    function yr(rr) {
      let {
        ownedSchematics: Lr,
        currentWorldSchematicId: tr,
        onClose: pr
      } = rr;
      sr.NotificationProvider.showCustomPopup({
        body: rr => (0, Sr.jsx)(Nr, {
          ownedSchematics: Lr,
          currentWorldSchematicId: tr,
          onClose: rr
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pr,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  54792: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      runClientGameMessage: () => Yr
    });
    var pr = tr(2669),
      sr = tr(2704),
      Kr = tr(1516),
      Cr = tr(38510),
      br = tr(6224),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(72),
      Nr = tr(1583),
      yr = tr(1678),
      qr = tr(388),
      Br = tr(1317),
      ar = tr(1554),
      er = tr(1423);

    function Zr(rr) {
      let {
        onFilePicked: Lr
      } = rr;
      const {
        t: tr
      } = (0, Br.z)(), [pr, sr] = (0, Rr.useState)(null), {
        getRootProps: Kr,
        getInputProps: Cr,
        isDragActive: kr
      } = (0, br.e)({
        onDrop: rr => {
          rr.length > 0 && sr(rr[0])
        },
        useFsAccessApi: !1
      }), Nr = pr && pr.size > 1024 * qr.zd;
      return (0, er.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, er.jsxs)("div", {
          ...Kr({
            className: Sr()("SchematicUpload", {
              ActiveDrag: kr
            })
          }),
          children: [(0, er.jsx)("input", {
            ...Cr({
              accept: ".bloxdschem"
            })
          }), !kr && pr ? (0, er.jsxs)(er.Fragment, {
            children: [(0, er.jsx)("div", {
              className: Sr()("SchematicUploadIcon", "Active", {
                TooBig: Nr
              }),
              children: (0, er.jsx)(ar.d, {
                name: "file-lines"
              })
            }), (0, er.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: pr.name
            })]
          }) : (0, er.jsxs)(er.Fragment, {
            children: [(0, er.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, er.jsx)(ar.d, {
                name: "up-from-bracket"
              })
            }), (0, er.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: tr("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, er.jsx)(yr.j, {
          disabled: Nr || !pr,
          className: "SchematicUploadButton",
          onClick: () => {
            !Nr && pr && Lr(pr)
          },
          children: Nr ? tr("worldBuilder:fileTooBig", {
            maxSizeKb: qr.zd
          }) : tr("worldBuilder:upload")
        })]
      })
    }

    function vr(rr) {
      let {
        ownedSchematics: Lr,
        onClose: tr,
        onChosenPreset: pr,
        onChosenFile: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)();
      return (0, er.jsxs)(er.Fragment, {
        children: [(0, er.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Kr("worldBuilder:loadSchematic")
        }), (0, er.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Kr("worldBuilder:chooseOneOfYourSchematics")
        }), (0, er.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, er.jsx)(Cr.c, {
            schematics: Lr,
            onSchematicPicked: rr => {
              pr(rr.schematicId), tr()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, er.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Kr("worldBuilder:uploadNewSchematic")
        }), (0, er.jsx)(Zr, {
          onFilePicked: async rr => {
            try {
              await sr(rr)
            } catch (Lr) {
              console.warn("Schematic upload failed", Lr)
            } finally {
              tr()
            }
          }
        })]
      })
    }
    var wr = tr(6185),
      xr = tr(1920),
      jr = tr(5429),
      gr = tr(1362);

    function cr(rr) {
      var Lr;
      let {
        ownedSchematics: tr,
        onClose: pr,
        onChosenEdit: sr,
        onChosenNew: Kr,
        onChosenDownload: br
      } = rr;
      const {
        t: kr
      } = (0, Br.z)(), [Sr, Nr] = (0, Rr.useState)("choose"), [qr, ar] = (0, Rr.useState)(null), [Zr, vr] = (0, Rr.useState)(null);
      return (0, er.jsxs)(er.Fragment, {
        children: [(0, er.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: kr("worldBuilder:saveSchematic")
        }), "choose" === Sr && (0, er.jsxs)(er.Fragment, {
          children: [(0, er.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: kr("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, er.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, er.jsx)(Cr.c, {
              schematics: tr,
              onSchematicPicked: rr => {
                ar(rr.schematicId), vr("existing"), Nr("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, er.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: kr("general:otherOptions")
          }), (0, er.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, er.jsx)(yr.j, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                vr("new"), Nr("save")
              },
              children: kr("worldBuilder:saveAsNewSchematic")
            }), (0, er.jsx)(yr.d, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                vr("file"), Nr("save")
              },
              children: kr("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== Sr && (0, er.jsx)(lr, {
          type: Zr,
          ownedSchematics: tr,
          onSubmit: (rr, Lr, tr) => {
            "file" === Zr ? br(Lr, rr) : "new" === Zr ? Kr(Lr, tr, rr) : sr(qr, Lr, tr, rr), pr()
          },
          onBack: () => {
            Nr("choose")
          },
          prepopName: "existing" === Zr ? null === (Lr = tr.find((rr => rr.schematicId === qr))) || void 0 === Lr ? void 0 : Lr.name : null
        })]
      })
    }

    function lr(rr) {
      let {
        type: Lr,
        prepopName: tr,
        ownedSchematics: pr,
        onSubmit: sr,
        onBack: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Br.z)(), [br, kr] = (0, Rr.useState)(""), [Nr, qr] = (0, Rr.useState)(""), [ar, Zr] = (0, Rr.useState)(null), [vr, wr] = (0, Rr.useState)(!0), cr = rr => {
        var sr;
        rr = null !== (sr = rr) && void 0 !== sr ? sr : br;
        const Kr = (0, gr.ub)(rr, "new" === Lr || "existing" === Lr && rr !== tr);
        return Kr ? (Zr(Cr(Kr.translationKey, Kr.params)), !1) : "new" === Lr && pr.find((Lr => Lr.name === rr)) ? (Zr(Cr("worldBuilder:schematicAlreadyExists")), !1) : (Zr(null), !0)
      };
      return (0, er.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, er.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Cr("general:name")
        }), (0, er.jsx)(xr.b, {
          className: Sr()("SaveSchematicName", {
            Error: ar
          }),
          forcedText: tr,
          onValueChange: rr => {
            kr(rr), cr(rr)
          },
          placeholderText: Cr("worldBuilder:schematicNamePlaceholder"),
          maxLength: gr.kb
        }), (0, er.jsx)("h2", {
          className: Sr()("SaveSchematicError", {
            Hidden: !ar
          }),
          children: ar
        }), (0, er.jsx)("h2", {
          className: Sr()("SchematicPopupSubtitle", {
            Hidden: "file" === Lr
          }),
          children: Cr("general:description")
        }), (0, er.jsx)(xr.b, {
          className: Sr()("SaveSchematicDescription", {
            Hidden: "file" === Lr
          }),
          onValueChange: qr,
          placeholderText: Cr("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: gr.ib,
          useTextarea: !0
        }), (0, er.jsxs)("div", {
          className: Sr()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Lr
          }),
          children: [(0, er.jsx)(jr.b, {
            checked: vr,
            onChange: rr => {
              wr(rr.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, er.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Cr("existing" === Lr ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Lr && (0, er.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Cr("worldBuilder:lobbyCodeWarning")
        }), (0, er.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, er.jsx)(yr.j, {
            className: "SaveSchematicButton",
            onClick: () => {
              cr() && sr(vr, br, Nr)
            },
            children: Cr("file" === Lr ? "general:download" : "general:save")
          }), (0, er.jsx)(yr.F, {
            className: "SaveSchematicButton",
            onClick: Kr,
            children: Cr("general:cancel")
          })]
        })]
      })
    }
    var fr = tr(1330),
      ur = tr(1995),
      Hr = tr(38997),
      Er = tr(1244);

    function Yr(rr, Lr) {
      if ("devDownloadJson" !== rr) ! function(rr, Lr) {
        const tr = fr.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Kr.b)().websocketUrl);
        let br = !1;
        const kr = async (rr, Lr) => {
          if (br) return;
          br = !0;
          const {
            gameNameWithVariation: pr,
            lobbyName: Cr
          } = (0, Kr.b)(), kr = {
            gameNameWithVariation: pr,
            lobbyName: Cr
          };
          return await (0, Er.postJsonWithMetricsCookiesAndJsonResponse)(`${tr}/schematic/${rr}`, sr.C[rr].toBuffer({
            ...kr,
            ...Lr
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === rr) ! function(rr) {
          let {
            ownedSchematics: Lr,
            onChosenDownload: tr,
            onChosenEdit: pr,
            onChosenNew: sr,
            onClose: Kr
          } = rr;
          Nr.NotificationProvider.showCustomPopup({
            body: rr => (0, er.jsx)(cr, {
              ownedSchematics: Lr,
              onChosenDownload: tr,
              onChosenEdit: pr,
              onChosenNew: sr,
              onClose: rr
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Kr,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Lr,
          onChosenDownload: (rr, Lr) => {
            kr("download-schematic", {
              name: rr,
              includeLobbyCode: Lr
            }).then((Lr => {
              let {
                buffer: {
                  data: tr
                }
              } = Lr;
              const sr = pr.BN.from(tr);
              (0, ur.downloadBlob)(new Blob([sr], {
                type: "application/octet-stream"
              }), `${rr}.bloxdschem`)
            }))
          },
          onClose: () => {
            kr("cancel", {})
          },
          onChosenEdit: (rr, Lr, tr, pr) => {
            kr("save-to-profile", {
              schematicId: rr,
              name: Lr,
              description: tr,
              includeLobbyCode: pr
            })
          },
          onChosenNew: (rr, Lr, tr) => {
            kr("save-to-profile", {
              schematicId: null,
              name: rr,
              description: Lr,
              includeLobbyCode: tr
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === rr) ! function(rr) {
          let {
            ownedSchematics: Lr,
            onChosenFile: tr,
            onChosenPreset: pr,
            onClose: sr
          } = rr;
          Nr.NotificationProvider.showCustomPopup({
            body: rr => (0, er.jsx)(vr, {
              ownedSchematics: Lr,
              onChosenFile: tr,
              onChosenPreset: pr,
              onClose: rr
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: sr,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Lr,
          onChosenFile: async rr => {
            const Lr = pr.BN.from(await rr.arrayBuffer()),
              {
                gameNameWithVariation: Cr,
                lobbyName: br
              } = (0, Kr.b)();
            await (0, Er.postBinaryWithMetricsCookiesAndCustomResponse)(`${tr}/schematic/upload-schematic`, sr.C["upload-schematic"].toBuffer({
              gameNameWithVariation: Cr,
              lobbyName: br,
              schematic: Lr
            }), {
              retries: 1
            }, Er.HttpPayloadType.json)
          },
          onChosenPreset: rr => {
            kr("load-from-profile", {
              schematicId: rr
            })
          },
          onClose: () => {
            kr("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === rr)(0, Cr.g)({
          ownedSchematics: Array.isArray(Lr) ? Lr : Lr.schematics,
          currentWorldSchematicId: Array.isArray(Lr) ? null : Lr.currentWorldSchematicId,
          onClose: () => {
            kr("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === rr) {
          var Sr;
          const rr = null !== (Sr = Lr.schematic) && void 0 !== Sr ? Sr : Lr;
          (0, wr.k)({
            schematic: rr,
            inSourceWorld: rr.schematicId === Lr.currentWorldSchematicId,
            presetGameCategory: (0, Hr.l)(),
            onClose: () => {
              kr("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${rr}`)
      }(rr, Lr);
      else {
        const rr = JSON.stringify(Lr.data, null, 2);
        (0, ur.downloadBlob)(new Blob([rr], {
          type: "application/json"
        }), Lr.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);