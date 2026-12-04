export const id = 273;
export const ids = [273];
export const modules = {
  39329: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      f: () => Ks
    });
    var fs = xs(66),
      Bs = xs(1636),
      Gs = xs(1418),
      Ys = xs(1787),
      Xs = xs(5382),
      rs = xs(6719),
      Es = xs(1518);

    function qs(ss) {
      let {
        loading: ds,
        schematics: xs,
        onSchematicPicked: fs,
        selectedSchematicIdList: Bs = [],
        disableAutoExport: rs
      } = ss;
      const {
        t: qs
      } = (0, Gs.I)();
      return (0, Es.jsxs)("div", {
        className: "SchematicList",
        children: [ds && (0, Es.jsx)(Ys.d, {}), !ds && 0 === xs.length && (0, Es.jsx)("div", {
          className: "NoSchematicsText",
          children: qs("worldBuilder:noSavedSchematic")
        }), !ds && xs.map((ss => (0, Es.jsx)(Xs.f, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            fs(ss)
          },
          isSelected: Bs.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && rs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Ns(ss) {
      let {
        ownedSchematics: ds,
        currentWorldSchematicId: xs,
        onClose: Bs
      } = ss;
      const {
        t: Ys
      } = (0, Gs.I)(), [Xs, Ns] = (0, fs.useState)(null);
      return (0, Es.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Xs && (0, Es.jsxs)(Es.Fragment, {
          children: [(0, Es.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ys("worldBuilder:schematicList")
          }), (0, Es.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ys("worldBuilder:clickSchematicForOptions")
          }), (0, Es.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Es.jsx)(qs, {
              loading: !1,
              schematics: ds,
              onSchematicPicked: ss => {
                Ns(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Xs && (0, Es.jsx)(rs.k, {
          schematic: Xs,
          inSourceWorld: Xs.schematicId === xs,
          onSchematicUpdate: ss => {
            Ns(ss)
          },
          onClose: () => {
            Ns(null), Bs()
          }
        })]
      })
    }

    function Ks(ss) {
      let {
        ownedSchematics: ds,
        currentWorldSchematicId: xs,
        onClose: fs
      } = ss;
      Bs.NotificationProvider.showCustomPopup({
        body: ss => (0, Es.jsx)(Ns, {
          ownedSchematics: ds,
          currentWorldSchematicId: xs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: fs,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  56406: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      runClientGameMessage: () => vs
    });
    var fs = xs(2873),
      Bs = xs(2912),
      Gs = xs(1621),
      Ys = xs(39329),
      Xs = xs(6764),
      rs = xs(1311),
      Es = xs.n(rs),
      qs = xs(66),
      Ns = xs(1636),
      Ks = xs(1774),
      ws = xs(456),
      Ls = xs(1418),
      Vs = xs(1676),
      Fs = xs(1518);

    function is(ss) {
      let {
        onFilePicked: ds
      } = ss;
      const {
        t: xs
      } = (0, Ls.I)(), [fs, Bs] = (0, qs.useState)(null), {
        getRootProps: Gs,
        getInputProps: Ys,
        isDragActive: rs
      } = (0, Xs.d)({
        onDrop: ss => {
          ss.length > 0 && Bs(ss[0])
        },
        useFsAccessApi: !1
      }), Ns = fs && fs.size > 1024 * ws.Ed;
      return (0, Fs.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Fs.jsxs)("div", {
          ...Gs({
            className: Es()("SchematicUpload", {
              ActiveDrag: rs
            })
          }),
          children: [(0, Fs.jsx)("input", {
            ...Ys({
              accept: ".bloxdschem"
            })
          }), !rs && fs ? (0, Fs.jsxs)(Fs.Fragment, {
            children: [(0, Fs.jsx)("div", {
              className: Es()("SchematicUploadIcon", "Active", {
                TooBig: Ns
              }),
              children: (0, Fs.jsx)(Vs.e, {
                name: "file-lines"
              })
            }), (0, Fs.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: fs.name
            })]
          }) : (0, Fs.jsxs)(Fs.Fragment, {
            children: [(0, Fs.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Fs.jsx)(Vs.e, {
                name: "up-from-bracket"
              })
            }), (0, Fs.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: xs("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Fs.jsx)(Ks.l, {
          disabled: Ns || !fs,
          className: "SchematicUploadButton",
          onClick: () => {
            !Ns && fs && ds(fs)
          },
          children: Ns ? xs("worldBuilder:fileTooBig", {
            maxSizeKb: ws.Ed
          }) : xs("worldBuilder:upload")
        })]
      })
    }

    function Os(ss) {
      let {
        ownedSchematics: ds,
        onClose: xs,
        onChosenPreset: fs,
        onChosenFile: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)();
      return (0, Fs.jsxs)(Fs.Fragment, {
        children: [(0, Fs.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Gs("worldBuilder:loadSchematic")
        }), (0, Fs.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Gs("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Fs.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Fs.jsx)(Ys.c, {
            schematics: ds,
            onSchematicPicked: ss => {
              fs(ss.schematicId), xs()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Fs.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Gs("worldBuilder:uploadNewSchematic")
        }), (0, Fs.jsx)(is, {
          onFilePicked: async ss => {
            try {
              await Bs(ss)
            } catch (ds) {
              console.warn("Schematic upload failed", ds)
            } finally {
              xs()
            }
          }
        })]
      })
    }
    var ps = xs(6719),
      us = xs(2030),
      gs = xs(5695),
      es = xs(439);

    function Rs(ss) {
      var ds;
      let {
        ownedSchematics: xs,
        onClose: fs,
        onChosenEdit: Bs,
        onChosenNew: Gs,
        onChosenDownload: Xs
      } = ss;
      const {
        t: rs
      } = (0, Ls.I)(), [Es, Ns] = (0, qs.useState)("choose"), [ws, Vs] = (0, qs.useState)(null), [is, Os] = (0, qs.useState)(null);
      return (0, Fs.jsxs)(Fs.Fragment, {
        children: [(0, Fs.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: rs("worldBuilder:saveSchematic")
        }), "choose" === Es && (0, Fs.jsxs)(Fs.Fragment, {
          children: [(0, Fs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: rs("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Fs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Fs.jsx)(Ys.c, {
              schematics: xs,
              onSchematicPicked: ss => {
                Vs(ss.schematicId), Os("existing"), Ns("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Fs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: rs("general:otherOptions")
          }), (0, Fs.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Fs.jsx)(Ks.l, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                Os("new"), Ns("save")
              },
              children: rs("worldBuilder:saveAsNewSchematic")
            }), (0, Fs.jsx)(Ks.e, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                Os("file"), Ns("save")
              },
              children: rs("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== Es && (0, Fs.jsx)(Ss, {
          type: is,
          ownedSchematics: xs,
          onSubmit: (ss, ds, xs) => {
            "file" === is ? Xs(ds, ss) : "new" === is ? Gs(ds, xs, ss) : Bs(ws, ds, xs, ss), fs()
          },
          onBack: () => {
            Ns("choose")
          },
          prepopName: "existing" === is ? null === (ds = xs.find((ss => ss.schematicId === ws))) || void 0 === ds ? void 0 : ds.name : null
        })]
      })
    }

    function Ss(ss) {
      let {
        type: ds,
        prepopName: xs,
        ownedSchematics: fs,
        onSubmit: Bs,
        onBack: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Ls.I)(), [Xs, rs] = (0, qs.useState)(""), [Ns, ws] = (0, qs.useState)(""), [Vs, is] = (0, qs.useState)(null), [Os, ps] = (0, qs.useState)(!0), Rs = ss => {
        var Bs;
        ss = null !== (Bs = ss) && void 0 !== Bs ? Bs : Xs;
        const Gs = (0, es.rb)(ss, "new" === ds || "existing" === ds && ss !== xs);
        return Gs ? (is(Ys(Gs.translationKey, Gs.params)), !1) : "new" === ds && fs.find((ds => ds.name === ss)) ? (is(Ys("worldBuilder:schematicAlreadyExists")), !1) : (is(null), !0)
      };
      return (0, Fs.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Fs.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ys("general:name")
        }), (0, Fs.jsx)(us.e, {
          className: Es()("SaveSchematicName", {
            Error: Vs
          }),
          forcedText: xs,
          onValueChange: ss => {
            rs(ss), Rs(ss)
          },
          placeholderText: Ys("worldBuilder:schematicNamePlaceholder"),
          maxLength: es.kb
        }), (0, Fs.jsx)("h2", {
          className: Es()("SaveSchematicError", {
            Hidden: !Vs
          }),
          children: Vs
        }), (0, Fs.jsx)("h2", {
          className: Es()("SchematicPopupSubtitle", {
            Hidden: "file" === ds
          }),
          children: Ys("general:description")
        }), (0, Fs.jsx)(us.e, {
          className: Es()("SaveSchematicDescription", {
            Hidden: "file" === ds
          }),
          onValueChange: ws,
          placeholderText: Ys("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: es.jb,
          useTextarea: !0
        }), (0, Fs.jsxs)("div", {
          className: Es()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === ds
          }),
          children: [(0, Fs.jsx)(gs.e, {
            checked: Os,
            onChange: ss => {
              ps(ss.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Fs.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Ys("existing" === ds ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === ds && (0, Fs.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Ys("worldBuilder:lobbyCodeWarning")
        }), (0, Fs.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Fs.jsx)(Ks.l, {
            className: "SaveSchematicButton",
            onClick: () => {
              Rs() && Bs(Os, Xs, Ns)
            },
            children: Ys("file" === ds ? "general:download" : "general:save")
          }), (0, Fs.jsx)(Ks.Q, {
            className: "SaveSchematicButton",
            onClick: Gs,
            children: Ys("general:cancel")
          })]
        })]
      })
    }
    var bs = xs(1429),
      Ws = xs(2102),
      cs = xs(39996),
      Hs = xs(1339);

    function vs(ss, ds) {
      if ("devDownloadJson" !== ss) ! function(ss, ds) {
        const xs = bs.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Gs.d)().websocketUrl);
        let Xs = !1;
        const rs = async (ss, ds) => {
          if (Xs) return;
          Xs = !0;
          const {
            gameNameWithVariation: fs,
            lobbyName: Ys
          } = (0, Gs.d)(), rs = {
            gameNameWithVariation: fs,
            lobbyName: Ys
          };
          return await (0, Hs.postJsonWithMetricsCookiesAndJsonResponse)(`${xs}/schematic/${ss}`, Bs.E[ss].toBuffer({
            ...rs,
            ...ds
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: ds,
            onChosenDownload: xs,
            onChosenEdit: fs,
            onChosenNew: Bs,
            onClose: Gs
          } = ss;
          Ns.NotificationProvider.showCustomPopup({
            body: ss => (0, Fs.jsx)(Rs, {
              ownedSchematics: ds,
              onChosenDownload: xs,
              onChosenEdit: fs,
              onChosenNew: Bs,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Gs,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: ds,
          onChosenDownload: (ss, ds) => {
            rs("download-schematic", {
              name: ss,
              includeLobbyCode: ds
            }).then((ds => {
              let {
                buffer: {
                  data: xs
                }
              } = ds;
              const Bs = fs.qE.from(xs);
              (0, Ws.downloadBlob)(new Blob([Bs], {
                type: "application/octet-stream"
              }), `${ss}.bloxdschem`)
            }))
          },
          onClose: () => {
            rs("cancel", {})
          },
          onChosenEdit: (ss, ds, xs, fs) => {
            rs("save-to-profile", {
              schematicId: ss,
              name: ds,
              description: xs,
              includeLobbyCode: fs
            })
          },
          onChosenNew: (ss, ds, xs) => {
            rs("save-to-profile", {
              schematicId: null,
              name: ss,
              description: ds,
              includeLobbyCode: xs
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: ds,
            onChosenFile: xs,
            onChosenPreset: fs,
            onClose: Bs
          } = ss;
          Ns.NotificationProvider.showCustomPopup({
            body: ss => (0, Fs.jsx)(Os, {
              ownedSchematics: ds,
              onChosenFile: xs,
              onChosenPreset: fs,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Bs,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: ds,
          onChosenFile: async ss => {
            const ds = fs.qE.from(await ss.arrayBuffer()),
              {
                gameNameWithVariation: Ys,
                lobbyName: Xs
              } = (0, Gs.d)();
            await (0, Hs.postBinaryWithMetricsCookiesAndCustomResponse)(`${xs}/schematic/upload-schematic`, Bs.E["upload-schematic"].toBuffer({
              gameNameWithVariation: Ys,
              lobbyName: Xs,
              schematic: ds
            }), {
              retries: 1
            }, Hs.HttpPayloadType.json)
          },
          onChosenPreset: ss => {
            rs("load-from-profile", {
              schematicId: ss
            })
          },
          onClose: () => {
            rs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ss)(0, Ys.f)({
          ownedSchematics: Array.isArray(ds) ? ds : ds.schematics,
          currentWorldSchematicId: Array.isArray(ds) ? null : ds.currentWorldSchematicId,
          onClose: () => {
            rs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ss) {
          var Es;
          const ss = null !== (Es = ds.schematic) && void 0 !== Es ? Es : ds;
          (0, ps.n)({
            schematic: ss,
            inSourceWorld: ss.schematicId === ds.currentWorldSchematicId,
            presetGameCategory: (0, cs.l)(),
            onClose: () => {
              rs("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ss}`)
      }(ss, ds);
      else {
        const ss = JSON.stringify(ds.data, null, 2);
        (0, Ws.downloadBlob)(new Blob([ss], {
          type: "application/json"
        }), ds.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);