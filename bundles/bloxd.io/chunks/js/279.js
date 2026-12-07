export const id = 279;
export const ids = [279];
export const modules = {
  39605: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      f: () => wb
    });
    var Yb = Qb(73),
      Vb = Qb(1694),
      Hb = Qb(1477),
      Sb = Qb(1821),
      rb = Qb(5576),
      fb = Qb(6944),
      mb = Qb(1569);

    function Ab(bb) {
      let {
        loading: Lb,
        schematics: Qb,
        onSchematicPicked: Yb,
        selectedSchematicIdList: Vb = [],
        disableAutoExport: fb
      } = bb;
      const {
        t: Ab
      } = (0, Hb.F)();
      return (0, mb.jsxs)("div", {
        className: "SchematicList",
        children: [Lb && (0, mb.jsx)(Sb.c, {}), !Lb && 0 === Qb.length && (0, mb.jsx)("div", {
          className: "NoSchematicsText",
          children: Ab("worldBuilder:noSavedSchematic")
        }), !Lb && Qb.map((bb => (0, mb.jsx)(rb.f, {
          source: {
            type: "schematic",
            schematic: bb
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Yb(bb)
          },
          isSelected: Vb.includes(bb.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: bb.isAutoExported && fb,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, bb.schematicId)))]
      })
    }

    function Fb(bb) {
      let {
        ownedSchematics: Lb,
        currentWorldSchematicId: Qb,
        onClose: Vb
      } = bb;
      const {
        t: Sb
      } = (0, Hb.F)(), [rb, Fb] = (0, Yb.useState)(null);
      return (0, mb.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === rb && (0, mb.jsxs)(mb.Fragment, {
          children: [(0, mb.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Sb("worldBuilder:schematicList")
          }), (0, mb.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Sb("worldBuilder:clickSchematicForOptions")
          }), (0, mb.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, mb.jsx)(Ab, {
              loading: !1,
              schematics: Lb,
              onSchematicPicked: bb => {
                Fb(bb)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== rb && (0, mb.jsx)(fb.g, {
          schematic: rb,
          inSourceWorld: rb.schematicId === Qb,
          onSchematicUpdate: bb => {
            Fb(bb)
          },
          onClose: () => {
            Fb(null), Vb()
          }
        })]
      })
    }

    function wb(bb) {
      let {
        ownedSchematics: Lb,
        currentWorldSchematicId: Qb,
        onClose: Yb
      } = bb;
      Vb.NotificationProvider.showCustomPopup({
        body: bb => (0, mb.jsx)(Fb, {
          ownedSchematics: Lb,
          currentWorldSchematicId: Qb,
          onClose: bb
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Yb,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  57128: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      runClientGameMessage: () => pb
    });
    var Yb = Qb(3038),
      Vb = Qb(3067),
      Hb = Qb(1676),
      Sb = Qb(39605),
      rb = Qb(6988),
      fb = Qb(1385),
      mb = Qb.n(fb),
      Ab = Qb(73),
      Fb = Qb(1694),
      wb = Qb(1811),
      Xb = Qb(445),
      Gb = Qb(1477),
      Tb = Qb(1729),
      kb = Qb(1569);

    function ib(bb) {
      let {
        onFilePicked: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Gb.F)(), [Yb, Vb] = (0, Ab.useState)(null), {
        getRootProps: Hb,
        getInputProps: Sb,
        isDragActive: fb
      } = (0, rb.c)({
        onDrop: bb => {
          bb.length > 0 && Vb(bb[0])
        },
        useFsAccessApi: !1
      }), Fb = Yb && Yb.size > 1024 * Xb.ld;
      return (0, kb.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, kb.jsxs)("div", {
          ...Hb({
            className: mb()("SchematicUpload", {
              ActiveDrag: fb
            })
          }),
          children: [(0, kb.jsx)("input", {
            ...Sb({
              accept: ".bloxdschem"
            })
          }), !fb && Yb ? (0, kb.jsxs)(kb.Fragment, {
            children: [(0, kb.jsx)("div", {
              className: mb()("SchematicUploadIcon", "Active", {
                TooBig: Fb
              }),
              children: (0, kb.jsx)(Tb.b, {
                name: "file-lines"
              })
            }), (0, kb.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Yb.name
            })]
          }) : (0, kb.jsxs)(kb.Fragment, {
            children: [(0, kb.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, kb.jsx)(Tb.b, {
                name: "up-from-bracket"
              })
            }), (0, kb.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Qb("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, kb.jsx)(wb.m, {
          disabled: Fb || !Yb,
          className: "SchematicUploadButton",
          onClick: () => {
            !Fb && Yb && Lb(Yb)
          },
          children: Fb ? Qb("worldBuilder:fileTooBig", {
            maxSizeKb: Xb.ld
          }) : Qb("worldBuilder:upload")
        })]
      })
    }

    function ab(bb) {
      let {
        ownedSchematics: Lb,
        onClose: Qb,
        onChosenPreset: Yb,
        onChosenFile: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)();
      return (0, kb.jsxs)(kb.Fragment, {
        children: [(0, kb.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Hb("worldBuilder:loadSchematic")
        }), (0, kb.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Hb("worldBuilder:chooseOneOfYourSchematics")
        }), (0, kb.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, kb.jsx)(Sb.c, {
            schematics: Lb,
            onSchematicPicked: bb => {
              Yb(bb.schematicId), Qb()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, kb.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Hb("worldBuilder:uploadNewSchematic")
        }), (0, kb.jsx)(ib, {
          onFilePicked: async bb => {
            try {
              await Vb(bb)
            } catch (Lb) {
              console.warn("Schematic upload failed", Lb)
            } finally {
              Qb()
            }
          }
        })]
      })
    }
    var lb = Qb(6944),
      Nb = Qb(2100),
      sb = Qb(5878),
      xb = Qb(424);

    function zb(bb) {
      var Lb;
      let {
        ownedSchematics: Qb,
        onClose: Yb,
        onChosenEdit: Vb,
        onChosenNew: Hb,
        onChosenDownload: rb
      } = bb;
      const {
        t: fb
      } = (0, Gb.F)(), [mb, Fb] = (0, Ab.useState)("choose"), [Xb, Tb] = (0, Ab.useState)(null), [ib, ab] = (0, Ab.useState)(null);
      return (0, kb.jsxs)(kb.Fragment, {
        children: [(0, kb.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: fb("worldBuilder:saveSchematic")
        }), "choose" === mb && (0, kb.jsxs)(kb.Fragment, {
          children: [(0, kb.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: fb("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, kb.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, kb.jsx)(Sb.c, {
              schematics: Qb,
              onSchematicPicked: bb => {
                Tb(bb.schematicId), ab("existing"), Fb("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, kb.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: fb("general:otherOptions")
          }), (0, kb.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, kb.jsx)(wb.m, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ab("new"), Fb("save")
              },
              children: fb("worldBuilder:saveAsNewSchematic")
            }), (0, kb.jsx)(wb.e, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ab("file"), Fb("save")
              },
              children: fb("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== mb && (0, kb.jsx)(Pb, {
          type: ib,
          ownedSchematics: Qb,
          onSubmit: (bb, Lb, Qb) => {
            "file" === ib ? rb(Lb, bb) : "new" === ib ? Hb(Lb, Qb, bb) : Vb(Xb, Lb, Qb, bb), Yb()
          },
          onBack: () => {
            Fb("choose")
          },
          prepopName: "existing" === ib ? null === (Lb = Qb.find((bb => bb.schematicId === Xb))) || void 0 === Lb ? void 0 : Lb.name : null
        })]
      })
    }

    function Pb(bb) {
      let {
        type: Lb,
        prepopName: Qb,
        ownedSchematics: Yb,
        onSubmit: Vb,
        onBack: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Gb.F)(), [rb, fb] = (0, Ab.useState)(""), [Fb, Xb] = (0, Ab.useState)(""), [Tb, ib] = (0, Ab.useState)(null), [ab, lb] = (0, Ab.useState)(!0), zb = bb => {
        var Vb;
        bb = null !== (Vb = bb) && void 0 !== Vb ? Vb : rb;
        const Hb = (0, xb.ub)(bb, "new" === Lb || "existing" === Lb && bb !== Qb);
        return Hb ? (ib(Sb(Hb.translationKey, Hb.params)), !1) : "new" === Lb && Yb.find((Lb => Lb.name === bb)) ? (ib(Sb("worldBuilder:schematicAlreadyExists")), !1) : (ib(null), !0)
      };
      return (0, kb.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, kb.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Sb("general:name")
        }), (0, kb.jsx)(Nb.d, {
          className: mb()("SaveSchematicName", {
            Error: Tb
          }),
          forcedText: Qb,
          onValueChange: bb => {
            fb(bb), zb(bb)
          },
          placeholderText: Sb("worldBuilder:schematicNamePlaceholder"),
          maxLength: xb.lb
        }), (0, kb.jsx)("h2", {
          className: mb()("SaveSchematicError", {
            Hidden: !Tb
          }),
          children: Tb
        }), (0, kb.jsx)("h2", {
          className: mb()("SchematicPopupSubtitle", {
            Hidden: "file" === Lb
          }),
          children: Sb("general:description")
        }), (0, kb.jsx)(Nb.d, {
          className: mb()("SaveSchematicDescription", {
            Hidden: "file" === Lb
          }),
          onValueChange: Xb,
          placeholderText: Sb("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: xb.kb,
          useTextarea: !0
        }), (0, kb.jsxs)("div", {
          className: mb()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Lb
          }),
          children: [(0, kb.jsx)(sb.c, {
            checked: ab,
            onChange: bb => {
              lb(bb.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, kb.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Sb("existing" === Lb ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Lb && (0, kb.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Sb("worldBuilder:lobbyCodeWarning")
        }), (0, kb.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, kb.jsx)(wb.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              zb() && Vb(ab, rb, Fb)
            },
            children: Sb("file" === Lb ? "general:download" : "general:save")
          }), (0, kb.jsx)(wb.S, {
            className: "SaveSchematicButton",
            onClick: Hb,
            children: Sb("general:cancel")
          })]
        })]
      })
    }
    var gb = Qb(1484),
      Jb = Qb(2169),
      eb = Qb(40346),
      Kb = Qb(1403);

    function pb(bb, Lb) {
      if ("devDownloadJson" !== bb) ! function(bb, Lb) {
        const Qb = gb.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Hb.e)().websocketUrl);
        let rb = !1;
        const fb = async (bb, Lb) => {
          if (rb) return;
          rb = !0;
          const {
            gameNameWithVariation: Yb,
            lobbyName: Sb
          } = (0, Hb.e)(), fb = {
            gameNameWithVariation: Yb,
            lobbyName: Sb
          };
          return await (0, Kb.postJsonWithMetricsCookiesAndJsonResponse)(`${Qb}/schematic/${bb}`, Vb.K[bb].toBuffer({
            ...fb,
            ...Lb
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === bb) ! function(bb) {
          let {
            ownedSchematics: Lb,
            onChosenDownload: Qb,
            onChosenEdit: Yb,
            onChosenNew: Vb,
            onClose: Hb
          } = bb;
          Fb.NotificationProvider.showCustomPopup({
            body: bb => (0, kb.jsx)(zb, {
              ownedSchematics: Lb,
              onChosenDownload: Qb,
              onChosenEdit: Yb,
              onChosenNew: Vb,
              onClose: bb
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Hb,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Lb,
          onChosenDownload: (bb, Lb) => {
            fb("download-schematic", {
              name: bb,
              includeLobbyCode: Lb
            }).then((Lb => {
              let {
                buffer: {
                  data: Qb
                }
              } = Lb;
              const Vb = Yb.VF.from(Qb);
              (0, Jb.downloadBlob)(new Blob([Vb], {
                type: "application/octet-stream"
              }), `${bb}.bloxdschem`)
            }))
          },
          onClose: () => {
            fb("cancel", {})
          },
          onChosenEdit: (bb, Lb, Qb, Yb) => {
            fb("save-to-profile", {
              schematicId: bb,
              name: Lb,
              description: Qb,
              includeLobbyCode: Yb
            })
          },
          onChosenNew: (bb, Lb, Qb) => {
            fb("save-to-profile", {
              schematicId: null,
              name: bb,
              description: Lb,
              includeLobbyCode: Qb
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === bb) ! function(bb) {
          let {
            ownedSchematics: Lb,
            onChosenFile: Qb,
            onChosenPreset: Yb,
            onClose: Vb
          } = bb;
          Fb.NotificationProvider.showCustomPopup({
            body: bb => (0, kb.jsx)(ab, {
              ownedSchematics: Lb,
              onChosenFile: Qb,
              onChosenPreset: Yb,
              onClose: bb
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Vb,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Lb,
          onChosenFile: async bb => {
            const Lb = Yb.VF.from(await bb.arrayBuffer()),
              {
                gameNameWithVariation: Sb,
                lobbyName: rb
              } = (0, Hb.e)();
            await (0, Kb.postBinaryWithMetricsCookiesAndCustomResponse)(`${Qb}/schematic/upload-schematic`, Vb.K["upload-schematic"].toBuffer({
              gameNameWithVariation: Sb,
              lobbyName: rb,
              schematic: Lb
            }), {
              retries: 1
            }, Kb.HttpPayloadType.json)
          },
          onChosenPreset: bb => {
            fb("load-from-profile", {
              schematicId: bb
            })
          },
          onClose: () => {
            fb("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === bb)(0, Sb.f)({
          ownedSchematics: Array.isArray(Lb) ? Lb : Lb.schematics,
          currentWorldSchematicId: Array.isArray(Lb) ? null : Lb.currentWorldSchematicId,
          onClose: () => {
            fb("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === bb) {
          var mb;
          const bb = null !== (mb = Lb.schematic) && void 0 !== mb ? mb : Lb;
          (0, lb.i)({
            schematic: bb,
            inSourceWorld: bb.schematicId === Lb.currentWorldSchematicId,
            presetGameCategory: (0, eb.j)(),
            onClose: () => {
              fb("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${bb}`)
      }(bb, Lb);
      else {
        const bb = JSON.stringify(Lb.data, null, 2);
        (0, Jb.downloadBlob)(new Blob([bb], {
          type: "application/json"
        }), Lb.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);