export const id = 273;
export const ids = [273];
export const modules = {
  39253: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      g: () => Ds
    });
    var ks = ts(49),
      os = ts(1636),
      Es = ts(1428),
      Ps = ts(1778),
      Os = ts(5434),
      zs = ts(6787),
      hs = ts(1516);

    function ps(ss) {
      let {
        loading: Cs,
        schematics: ts,
        onSchematicPicked: ks,
        selectedSchematicIdList: os = [],
        disableAutoExport: zs
      } = ss;
      const {
        t: ps
      } = (0, Es.F)();
      return (0, hs.jsxs)("div", {
        className: "SchematicList",
        children: [Cs && (0, hs.jsx)(Ps.b, {}), !Cs && 0 === ts.length && (0, hs.jsx)("div", {
          className: "NoSchematicsText",
          children: ps("worldBuilder:noSavedSchematic")
        }), !Cs && ts.map((ss => (0, hs.jsx)(Os.h, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            ks(ss)
          },
          isSelected: os.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && zs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function xs(ss) {
      let {
        ownedSchematics: Cs,
        currentWorldSchematicId: ts,
        onClose: os
      } = ss;
      const {
        t: Ps
      } = (0, Es.F)(), [Os, xs] = (0, ks.useState)(null);
      return (0, hs.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Os && (0, hs.jsxs)(hs.Fragment, {
          children: [(0, hs.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ps("worldBuilder:schematicList")
          }), (0, hs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ps("worldBuilder:clickSchematicForOptions")
          }), (0, hs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, hs.jsx)(ps, {
              loading: !1,
              schematics: Cs,
              onSchematicPicked: ss => {
                xs(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Os && (0, hs.jsx)(zs.i, {
          schematic: Os,
          inSourceWorld: Os.schematicId === ts,
          onSchematicUpdate: ss => {
            xs(ss)
          },
          onClose: () => {
            xs(null), os()
          }
        })]
      })
    }

    function Ds(ss) {
      let {
        ownedSchematics: Cs,
        currentWorldSchematicId: ts,
        onClose: ks
      } = ss;
      os.NotificationProvider.showCustomPopup({
        body: ss => (0, hs.jsx)(xs, {
          ownedSchematics: Cs,
          currentWorldSchematicId: ts,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: ks,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  56394: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      runClientGameMessage: () => Fs
    });
    var ks = ts(2869),
      os = ts(2908),
      Es = ts(1619),
      Ps = ts(39253),
      Os = ts(6828),
      zs = ts(1325),
      hs = ts.n(zs),
      ps = ts(49),
      xs = ts(1636),
      Ds = ts(1766),
      qs = ts(404),
      fs = ts(1428),
      Hs = ts(1679),
      Ts = ts(1516);

    function Ms(ss) {
      let {
        onFilePicked: Cs
      } = ss;
      const {
        t: ts
      } = (0, fs.F)(), [ks, os] = (0, ps.useState)(null), {
        getRootProps: Es,
        getInputProps: Ps,
        isDragActive: zs
      } = (0, Os.b)({
        onDrop: ss => {
          ss.length > 0 && os(ss[0])
        },
        useFsAccessApi: !1
      }), xs = ks && ks.size > 1024 * qs.Fd;
      return (0, Ts.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Ts.jsxs)("div", {
          ...Es({
            className: hs()("SchematicUpload", {
              ActiveDrag: zs
            })
          }),
          children: [(0, Ts.jsx)("input", {
            ...Ps({
              accept: ".bloxdschem"
            })
          }), !zs && ks ? (0, Ts.jsxs)(Ts.Fragment, {
            children: [(0, Ts.jsx)("div", {
              className: hs()("SchematicUploadIcon", "Active", {
                TooBig: xs
              }),
              children: (0, Ts.jsx)(Hs.c, {
                name: "file-lines"
              })
            }), (0, Ts.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: ks.name
            })]
          }) : (0, Ts.jsxs)(Ts.Fragment, {
            children: [(0, Ts.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Ts.jsx)(Hs.c, {
                name: "up-from-bracket"
              })
            }), (0, Ts.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: ts("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Ts.jsx)(Ds.h, {
          disabled: xs || !ks,
          className: "SchematicUploadButton",
          onClick: () => {
            !xs && ks && Cs(ks)
          },
          children: xs ? ts("worldBuilder:fileTooBig", {
            maxSizeKb: qs.Fd
          }) : ts("worldBuilder:upload")
        })]
      })
    }

    function ws(ss) {
      let {
        ownedSchematics: Cs,
        onClose: ts,
        onChosenPreset: ks,
        onChosenFile: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)();
      return (0, Ts.jsxs)(Ts.Fragment, {
        children: [(0, Ts.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Es("worldBuilder:loadSchematic")
        }), (0, Ts.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Es("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Ts.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Ts.jsx)(Ps.e, {
            schematics: Cs,
            onSchematicPicked: ss => {
              ks(ss.schematicId), ts()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Ts.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Es("worldBuilder:uploadNewSchematic")
        }), (0, Ts.jsx)(Ms, {
          onFilePicked: async ss => {
            try {
              await os(ss)
            } catch (Cs) {
              console.warn("Schematic upload failed", Cs)
            } finally {
              ts()
            }
          }
        })]
      })
    }
    var Xs = ts(6787),
      As = ts(2025),
      Ss = ts(5747),
      us = ts(380);

    function ns(ss) {
      var Cs;
      let {
        ownedSchematics: ts,
        onClose: ks,
        onChosenEdit: os,
        onChosenNew: Es,
        onChosenDownload: Os
      } = ss;
      const {
        t: zs
      } = (0, fs.F)(), [hs, xs] = (0, ps.useState)("choose"), [qs, Hs] = (0, ps.useState)(null), [Ms, ws] = (0, ps.useState)(null);
      return (0, Ts.jsxs)(Ts.Fragment, {
        children: [(0, Ts.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: zs("worldBuilder:saveSchematic")
        }), "choose" === hs && (0, Ts.jsxs)(Ts.Fragment, {
          children: [(0, Ts.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: zs("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Ts.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ts.jsx)(Ps.e, {
              schematics: ts,
              onSchematicPicked: ss => {
                Hs(ss.schematicId), ws("existing"), xs("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Ts.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: zs("general:otherOptions")
          }), (0, Ts.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Ts.jsx)(Ds.h, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ws("new"), xs("save")
              },
              children: zs("worldBuilder:saveAsNewSchematic")
            }), (0, Ts.jsx)(Ds.c, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ws("file"), xs("save")
              },
              children: zs("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== hs && (0, Ts.jsx)(vs, {
          type: Ms,
          ownedSchematics: ts,
          onSubmit: (ss, Cs, ts) => {
            "file" === Ms ? Os(Cs, ss) : "new" === Ms ? Es(Cs, ts, ss) : os(qs, Cs, ts, ss), ks()
          },
          onBack: () => {
            xs("choose")
          },
          prepopName: "existing" === Ms ? null === (Cs = ts.find((ss => ss.schematicId === qs))) || void 0 === Cs ? void 0 : Cs.name : null
        })]
      })
    }

    function vs(ss) {
      let {
        type: Cs,
        prepopName: ts,
        ownedSchematics: ks,
        onSubmit: os,
        onBack: Es
      } = ss;
      const {
        t: Ps
      } = (0, fs.F)(), [Os, zs] = (0, ps.useState)(""), [xs, qs] = (0, ps.useState)(""), [Hs, Ms] = (0, ps.useState)(null), [ws, Xs] = (0, ps.useState)(!0), ns = ss => {
        var os;
        ss = null !== (os = ss) && void 0 !== os ? os : Os;
        const Es = (0, us.rb)(ss, "new" === Cs || "existing" === Cs && ss !== ts);
        return Es ? (Ms(Ps(Es.translationKey, Es.params)), !1) : "new" === Cs && ks.find((Cs => Cs.name === ss)) ? (Ms(Ps("worldBuilder:schematicAlreadyExists")), !1) : (Ms(null), !0)
      };
      return (0, Ts.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Ts.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ps("general:name")
        }), (0, Ts.jsx)(As.c, {
          className: hs()("SaveSchematicName", {
            Error: Hs
          }),
          forcedText: ts,
          onValueChange: ss => {
            zs(ss), ns(ss)
          },
          placeholderText: Ps("worldBuilder:schematicNamePlaceholder"),
          maxLength: us.gb
        }), (0, Ts.jsx)("h2", {
          className: hs()("SaveSchematicError", {
            Hidden: !Hs
          }),
          children: Hs
        }), (0, Ts.jsx)("h2", {
          className: hs()("SchematicPopupSubtitle", {
            Hidden: "file" === Cs
          }),
          children: Ps("general:description")
        }), (0, Ts.jsx)(As.c, {
          className: hs()("SaveSchematicDescription", {
            Hidden: "file" === Cs
          }),
          onValueChange: qs,
          placeholderText: Ps("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: us.db,
          useTextarea: !0
        }), (0, Ts.jsxs)("div", {
          className: hs()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Cs
          }),
          children: [(0, Ts.jsx)(Ss.d, {
            checked: ws,
            onChange: ss => {
              Xs(ss.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Ts.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Ps("existing" === Cs ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Cs && (0, Ts.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Ps("worldBuilder:lobbyCodeWarning")
        }), (0, Ts.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Ts.jsx)(Ds.h, {
            className: "SaveSchematicButton",
            onClick: () => {
              ns() && os(ws, Os, xs)
            },
            children: Ps("file" === Cs ? "general:download" : "general:save")
          }), (0, Ts.jsx)(Ds.H, {
            className: "SaveSchematicButton",
            onClick: Es,
            children: Ps("general:cancel")
          })]
        })]
      })
    }
    var ls = ts(1438),
      Vs = ts(2083),
      Gs = ts(39904),
      as = ts(1350);

    function Fs(ss, Cs) {
      if ("devDownloadJson" !== ss) ! function(ss, Cs) {
        const ts = ls.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Es.b)().websocketUrl);
        let Os = !1;
        const zs = async (ss, Cs) => {
          if (Os) return;
          Os = !0;
          const {
            gameNameWithVariation: ks,
            lobbyName: Ps
          } = (0, Es.b)(), zs = {
            gameNameWithVariation: ks,
            lobbyName: Ps
          };
          return await (0, as.postJsonWithMetricsCookiesAndJsonResponse)(`${ts}/schematic/${ss}`, os.I[ss].toBuffer({
            ...zs,
            ...Cs
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: Cs,
            onChosenDownload: ts,
            onChosenEdit: ks,
            onChosenNew: os,
            onClose: Es
          } = ss;
          xs.NotificationProvider.showCustomPopup({
            body: ss => (0, Ts.jsx)(ns, {
              ownedSchematics: Cs,
              onChosenDownload: ts,
              onChosenEdit: ks,
              onChosenNew: os,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Es,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Cs,
          onChosenDownload: (ss, Cs) => {
            zs("download-schematic", {
              name: ss,
              includeLobbyCode: Cs
            }).then((Cs => {
              let {
                buffer: {
                  data: ts
                }
              } = Cs;
              const os = ks.lx.from(ts);
              (0, Vs.downloadBlob)(new Blob([os], {
                type: "application/octet-stream"
              }), `${ss}.bloxdschem`)
            }))
          },
          onClose: () => {
            zs("cancel", {})
          },
          onChosenEdit: (ss, Cs, ts, ks) => {
            zs("save-to-profile", {
              schematicId: ss,
              name: Cs,
              description: ts,
              includeLobbyCode: ks
            })
          },
          onChosenNew: (ss, Cs, ts) => {
            zs("save-to-profile", {
              schematicId: null,
              name: ss,
              description: Cs,
              includeLobbyCode: ts
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: Cs,
            onChosenFile: ts,
            onChosenPreset: ks,
            onClose: os
          } = ss;
          xs.NotificationProvider.showCustomPopup({
            body: ss => (0, Ts.jsx)(ws, {
              ownedSchematics: Cs,
              onChosenFile: ts,
              onChosenPreset: ks,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: os,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Cs,
          onChosenFile: async ss => {
            const Cs = ks.lx.from(await ss.arrayBuffer()),
              {
                gameNameWithVariation: Ps,
                lobbyName: Os
              } = (0, Es.b)();
            await (0, as.postBinaryWithMetricsCookiesAndCustomResponse)(`${ts}/schematic/upload-schematic`, os.I["upload-schematic"].toBuffer({
              gameNameWithVariation: Ps,
              lobbyName: Os,
              schematic: Cs
            }), {
              retries: 1
            }, as.HttpPayloadType.json)
          },
          onChosenPreset: ss => {
            zs("load-from-profile", {
              schematicId: ss
            })
          },
          onClose: () => {
            zs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ss)(0, Ps.g)({
          ownedSchematics: Array.isArray(Cs) ? Cs : Cs.schematics,
          currentWorldSchematicId: Array.isArray(Cs) ? null : Cs.currentWorldSchematicId,
          onClose: () => {
            zs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ss) {
          var hs;
          const ss = null !== (hs = Cs.schematic) && void 0 !== hs ? hs : Cs;
          (0, Xs.j)({
            schematic: ss,
            inSourceWorld: ss.schematicId === Cs.currentWorldSchematicId,
            presetGameCategory: (0, Gs.j)(),
            onClose: () => {
              zs("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ss}`)
      }(ss, Cs);
      else {
        const ss = JSON.stringify(Cs.data, null, 2);
        (0, Vs.downloadBlob)(new Blob([ss], {
          type: "application/json"
        }), Cs.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);