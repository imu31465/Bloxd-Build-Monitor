export const id = 256;
export const ids = [256];
export const modules = {
  38360: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Us,
      e: () => as
    });
    var Ts = fs(53),
      ws = fs(1521),
      Ds = fs(1260),
      Ks = fs(1491),
      ls = fs(5021),
      Fs = fs(6062),
      vs = fs(1357);

    function Us(ss) {
      let {
        loading: Qs,
        schematics: fs,
        onSchematicPicked: Ts,
        selectedSchematicIdList: ws = [],
        disableAutoExport: Fs
      } = ss;
      const {
        t: Us
      } = (0, Ds.D)();
      return (0, vs.jsxs)("div", {
        className: "SchematicList",
        children: [Qs && (0, vs.jsx)(Ks.c, {}), !Qs && 0 === fs.length && (0, vs.jsx)("div", {
          className: "NoSchematicsText",
          children: Us("worldBuilder:noSavedSchematic")
        }), !Qs && fs.map((ss => (0, vs.jsx)(ls.d, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Ts(ss)
          },
          isSelected: ws.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && Fs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Hs(ss) {
      let {
        ownedSchematics: Qs,
        currentWorldSchematicId: fs,
        onClose: ws
      } = ss;
      const {
        t: Ks
      } = (0, Ds.D)(), [ls, Hs] = (0, Ts.useState)(null);
      return (0, vs.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ls && (0, vs.jsxs)(vs.Fragment, {
          children: [(0, vs.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ks("worldBuilder:schematicList")
          }), (0, vs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ks("worldBuilder:clickSchematicForOptions")
          }), (0, vs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, vs.jsx)(Us, {
              loading: !1,
              schematics: Qs,
              onSchematicPicked: ss => {
                Hs(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== ls && (0, vs.jsx)(Fs.h, {
          schematic: ls,
          inSourceWorld: ls.schematicId === fs,
          onSchematicUpdate: ss => {
            Hs(ss)
          },
          onClose: () => {
            Hs(null), ws()
          }
        })]
      })
    }

    function as(ss) {
      let {
        ownedSchematics: Qs,
        currentWorldSchematicId: fs,
        onClose: Ts
      } = ss;
      ws.NotificationProvider.showCustomPopup({
        body: ss => (0, vs.jsx)(Hs, {
          ownedSchematics: Qs,
          currentWorldSchematicId: fs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Ts,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  54585: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      runClientGameMessage: () => ds
    });
    var Ts = fs(2512),
      ws = fs(2536),
      Ds = fs(1461),
      Ks = fs(38360),
      ls = fs(6099),
      Fs = fs(1165),
      vs = fs.n(Fs),
      Us = fs(53),
      Hs = fs(1521),
      as = fs(1602),
      Bs = fs(351),
      Os = fs(1260),
      As = fs(1500),
      Ms = fs(1357);

    function ys(ss) {
      let {
        onFilePicked: Qs
      } = ss;
      const {
        t: fs
      } = (0, Os.D)(), [Ts, ws] = (0, Us.useState)(null), {
        getRootProps: Ds,
        getInputProps: Ks,
        isDragActive: Fs
      } = (0, ls.b)({
        onDrop: ss => {
          ss.length > 0 && ws(ss[0])
        },
        useFsAccessApi: !1
      }), Hs = Ts && Ts.size > 1024 * Bs.xd;
      return (0, Ms.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Ms.jsxs)("div", {
          ...Ds({
            className: vs()("SchematicUpload", {
              ActiveDrag: Fs
            })
          }),
          children: [(0, Ms.jsx)("input", {
            ...Ks({
              accept: ".bloxdschem"
            })
          }), !Fs && Ts ? (0, Ms.jsxs)(Ms.Fragment, {
            children: [(0, Ms.jsx)("div", {
              className: vs()("SchematicUploadIcon", "Active", {
                TooBig: Hs
              }),
              children: (0, Ms.jsx)(As.e, {
                name: "file-lines"
              })
            }), (0, Ms.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Ts.name
            })]
          }) : (0, Ms.jsxs)(Ms.Fragment, {
            children: [(0, Ms.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Ms.jsx)(As.e, {
                name: "up-from-bracket"
              })
            }), (0, Ms.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: fs("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Ms.jsx)(as.o, {
          disabled: Hs || !Ts,
          className: "SchematicUploadButton",
          onClick: () => {
            !Hs && Ts && Qs(Ts)
          },
          children: Hs ? fs("worldBuilder:fileTooBig", {
            maxSizeKb: Bs.xd
          }) : fs("worldBuilder:upload")
        })]
      })
    }

    function es(ss) {
      let {
        ownedSchematics: Qs,
        onClose: fs,
        onChosenPreset: Ts,
        onChosenFile: ws
      } = ss;
      const {
        t: Ds
      } = (0, Os.D)();
      return (0, Ms.jsxs)(Ms.Fragment, {
        children: [(0, Ms.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ds("worldBuilder:loadSchematic")
        }), (0, Ms.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ds("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Ms.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Ms.jsx)(Ks.c, {
            schematics: Qs,
            onSchematicPicked: ss => {
              Ts(ss.schematicId), fs()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Ms.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ds("worldBuilder:uploadNewSchematic")
        }), (0, Ms.jsx)(ys, {
          onFilePicked: async ss => {
            try {
              await ws(ss)
            } catch (Qs) {
              console.warn("Schematic upload failed", Qs)
            } finally {
              fs()
            }
          }
        })]
      })
    }
    var ns = fs(6062),
      Ns = fs(1839),
      cs = fs(5372),
      Gs = fs(1303);

    function Cs(ss) {
      var Qs;
      let {
        ownedSchematics: fs,
        onClose: Ts,
        onChosenEdit: ws,
        onChosenNew: Ds,
        onChosenDownload: ls
      } = ss;
      const {
        t: Fs
      } = (0, Os.D)(), [vs, Hs] = (0, Us.useState)("choose"), [Bs, As] = (0, Us.useState)(null), [ys, es] = (0, Us.useState)(null);
      return (0, Ms.jsxs)(Ms.Fragment, {
        children: [(0, Ms.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Fs("worldBuilder:saveSchematic")
        }), "choose" === vs && (0, Ms.jsxs)(Ms.Fragment, {
          children: [(0, Ms.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Fs("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Ms.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ms.jsx)(Ks.c, {
              schematics: fs,
              onSchematicPicked: ss => {
                As(ss.schematicId), es("existing"), Hs("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Ms.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Fs("general:otherOptions")
          }), (0, Ms.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Ms.jsx)(as.o, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                es("new"), Hs("save")
              },
              children: Fs("worldBuilder:saveAsNewSchematic")
            }), (0, Ms.jsx)(as.h, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                es("file"), Hs("save")
              },
              children: Fs("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== vs && (0, Ms.jsx)(ks, {
          type: ys,
          ownedSchematics: fs,
          onSubmit: (ss, Qs, fs) => {
            "file" === ys ? ls(Qs, ss) : "new" === ys ? Ds(Qs, fs, ss) : ws(Bs, Qs, fs, ss), Ts()
          },
          onBack: () => {
            Hs("choose")
          },
          prepopName: "existing" === ys ? null === (Qs = fs.find((ss => ss.schematicId === Bs))) || void 0 === Qs ? void 0 : Qs.name : null
        })]
      })
    }

    function ks(ss) {
      let {
        type: Qs,
        prepopName: fs,
        ownedSchematics: Ts,
        onSubmit: ws,
        onBack: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Os.D)(), [ls, Fs] = (0, Us.useState)(""), [Hs, Bs] = (0, Us.useState)(""), [As, ys] = (0, Us.useState)(null), [es, ns] = (0, Us.useState)(!0), Cs = ss => {
        var ws;
        ss = null !== (ws = ss) && void 0 !== ws ? ws : ls;
        const Ds = (0, Gs.Bb)(ss, "new" === Qs || "existing" === Qs && ss !== fs);
        return Ds ? (ys(Ks(Ds.translationKey, Ds.params)), !1) : "new" === Qs && Ts.find((Qs => Qs.name === ss)) ? (ys(Ks("worldBuilder:schematicAlreadyExists")), !1) : (ys(null), !0)
      };
      return (0, Ms.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Ms.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ks("general:name")
        }), (0, Ms.jsx)(Ns.e, {
          className: vs()("SaveSchematicName", {
            Error: As
          }),
          forcedText: fs,
          onValueChange: ss => {
            Fs(ss), Cs(ss)
          },
          placeholderText: Ks("worldBuilder:schematicNamePlaceholder"),
          maxLength: Gs.ob
        }), (0, Ms.jsx)("h2", {
          className: vs()("SaveSchematicError", {
            Hidden: !As
          }),
          children: As
        }), (0, Ms.jsx)("h2", {
          className: vs()("SchematicPopupSubtitle", {
            Hidden: "file" === Qs
          }),
          children: Ks("general:description")
        }), (0, Ms.jsx)(Ns.e, {
          className: vs()("SaveSchematicDescription", {
            Hidden: "file" === Qs
          }),
          onValueChange: Bs,
          placeholderText: Ks("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Gs.lb,
          useTextarea: !0
        }), (0, Ms.jsxs)("div", {
          className: vs()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Qs
          }),
          children: [(0, Ms.jsx)(cs.e, {
            checked: es,
            onChange: ss => {
              ns(ss.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Ms.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Ks("existing" === Qs ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Qs && (0, Ms.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Ks("worldBuilder:lobbyCodeWarning")
        }), (0, Ms.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Ms.jsx)(as.o, {
            className: "SaveSchematicButton",
            onClick: () => {
              Cs() && ws(es, ls, Hs)
            },
            children: Ks("file" === Qs ? "general:download" : "general:save")
          }), (0, Ms.jsx)(as.J, {
            className: "SaveSchematicButton",
            onClick: Ds,
            children: Ks("general:cancel")
          })]
        })]
      })
    }
    var hs = fs(1272),
      Zs = fs(1921),
      Ls = fs(1192);

    function ds(ss, Qs) {
      if ("devDownloadJson" !== ss) ! function(ss, Qs) {
        const fs = hs.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Ds.e)().websocketUrl);
        let ls = !1;
        const Fs = async (ss, Qs) => {
          if (ls) return;
          ls = !0;
          const {
            gameNameWithVariation: Ts,
            lobbyName: Ks
          } = (0, Ds.e)(), Fs = {
            gameNameWithVariation: Ts,
            lobbyName: Ks
          };
          return await (0, Ls.postJsonWithMetricsCookiesAndJsonResponse)(`${fs}/schematic/${ss}`, ws.B[ss].toBuffer({
            ...Fs,
            ...Qs
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: Qs,
            onChosenDownload: fs,
            onChosenEdit: Ts,
            onChosenNew: ws,
            onClose: Ds
          } = ss;
          Hs.NotificationProvider.showCustomPopup({
            body: ss => (0, Ms.jsx)(Cs, {
              ownedSchematics: Qs,
              onChosenDownload: fs,
              onChosenEdit: Ts,
              onChosenNew: ws,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Ds,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Qs,
          onChosenDownload: (ss, Qs) => {
            Fs("download-schematic", {
              name: ss,
              includeLobbyCode: Qs
            }).then((Qs => {
              let {
                buffer: {
                  data: fs
                }
              } = Qs;
              const ws = Ts.SU.from(fs);
              (0, Zs.downloadBlob)(new Blob([ws], {
                type: "application/octet-stream"
              }), `${ss}.bloxdschem`)
            }))
          },
          onClose: () => {
            Fs("cancel", {})
          },
          onChosenEdit: (ss, Qs, fs, Ts) => {
            Fs("save-to-profile", {
              schematicId: ss,
              name: Qs,
              description: fs,
              includeLobbyCode: Ts
            })
          },
          onChosenNew: (ss, Qs, fs) => {
            Fs("save-to-profile", {
              schematicId: null,
              name: ss,
              description: Qs,
              includeLobbyCode: fs
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: Qs,
            onChosenFile: fs,
            onChosenPreset: Ts,
            onClose: ws
          } = ss;
          Hs.NotificationProvider.showCustomPopup({
            body: ss => (0, Ms.jsx)(es, {
              ownedSchematics: Qs,
              onChosenFile: fs,
              onChosenPreset: Ts,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: ws,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Qs,
          onChosenFile: async ss => {
            const Qs = Ts.SU.from(await ss.arrayBuffer()),
              {
                gameNameWithVariation: Ks,
                lobbyName: ls
              } = (0, Ds.e)();
            await (0, Ls.postBinaryWithMetricsCookiesAndCustomResponse)(`${fs}/schematic/upload-schematic`, ws.B["upload-schematic"].toBuffer({
              gameNameWithVariation: Ks,
              lobbyName: ls,
              schematic: Qs
            }), {
              retries: 1
            }, Ls.HttpPayloadType.json)
          },
          onChosenPreset: ss => {
            Fs("load-from-profile", {
              schematicId: ss
            })
          },
          onClose: () => {
            Fs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ss)(0, Ks.e)({
          ownedSchematics: Array.isArray(Qs) ? Qs : Qs.schematics,
          currentWorldSchematicId: Array.isArray(Qs) ? null : Qs.currentWorldSchematicId,
          onClose: () => {
            Fs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ss) {
          var vs;
          const ss = null !== (vs = Qs.schematic) && void 0 !== vs ? vs : Qs;
          (0, ns.k)({
            schematic: ss,
            inSourceWorld: ss.schematicId === Qs.currentWorldSchematicId,
            onClose: () => {
              Fs("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ss}`)
      }(ss, Qs);
      else {
        const ss = JSON.stringify(Qs.data, null, 2);
        (0, Zs.downloadBlob)(new Blob([ss], {
          type: "application/json"
        }), Qs.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);