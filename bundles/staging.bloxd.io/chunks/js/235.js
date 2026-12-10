export const id = 235;
export const ids = [235];
export const modules = {
  37011: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      f: () => Ps
    });
    var us = Gs(67),
      ns = Gs(1618),
      cs = Gs(1389),
      Es = Gs(1749),
      Ks = Gs(5850),
      bs = Gs(7207),
      os = Gs(1481);

    function Zs(ss) {
      let {
        loading: ws,
        schematics: Gs,
        onSchematicPicked: us,
        selectedSchematicIdList: ns = [],
        disableAutoExport: bs
      } = ss;
      const {
        t: Zs
      } = (0, cs.B)();
      return (0, os.jsxs)("div", {
        className: "SchematicList",
        children: [ws && (0, os.jsx)(Es.d, {}), !ws && 0 === Gs.length && (0, os.jsx)("div", {
          className: "NoSchematicsText",
          children: Zs("worldBuilder:noSavedSchematic")
        }), !ws && Gs.map((ss => (0, os.jsx)(Ks.h, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            us(ss)
          },
          isSelected: ns.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && bs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Us(ss) {
      let {
        ownedSchematics: ws,
        currentWorldSchematicId: Gs,
        onClose: ns
      } = ss;
      const {
        t: Es
      } = (0, cs.B)(), [Ks, Us] = (0, us.useState)(null);
      return (0, os.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ks && (0, os.jsxs)(os.Fragment, {
          children: [(0, os.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Es("worldBuilder:schematicList")
          }), (0, os.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Es("worldBuilder:clickSchematicForOptions")
          }), (0, os.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, os.jsx)(Zs, {
              loading: !1,
              schematics: ws,
              onSchematicPicked: ss => {
                Us(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Ks && (0, os.jsx)(bs.h, {
          schematic: Ks,
          inSourceWorld: Ks.schematicId === Gs,
          onSchematicUpdate: ss => {
            Us(ss)
          },
          onClose: () => {
            Us(null), ns()
          }
        })]
      })
    }

    function Ps(ss) {
      let {
        ownedSchematics: ws,
        currentWorldSchematicId: Gs,
        onClose: us
      } = ss;
      ns.NotificationProvider.showCustomPopup({
        body: ss => (0, os.jsx)(Us, {
          ownedSchematics: ws,
          currentWorldSchematicId: Gs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: us,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  57374: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      runClientGameMessage: () => es
    });
    var us = Gs(3068),
      ns = Gs(3099),
      cs = Gs(1593),
      Es = Gs(37011),
      Ks = Gs(7242),
      bs = Gs(1294),
      os = Gs.n(bs),
      Zs = Gs(67),
      Us = Gs(1618),
      Ps = Gs(1733),
      xs = Gs(418),
      qs = Gs(1389),
      ks = Gs(1656),
      Qs = Gs(1481);

    function Ms(ss) {
      let {
        onFilePicked: ws
      } = ss;
      const {
        t: Gs
      } = (0, qs.B)(), [us, ns] = (0, Zs.useState)(null), {
        getRootProps: cs,
        getInputProps: Es,
        isDragActive: bs
      } = (0, Ks.c)({
        onDrop: ss => {
          ss.length > 0 && ns(ss[0])
        },
        useFsAccessApi: !1
      }), Us = us && us.size > 1024 * xs.ud;
      return (0, Qs.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Qs.jsxs)("div", {
          ...cs({
            className: os()("SchematicUpload", {
              ActiveDrag: bs
            })
          }),
          children: [(0, Qs.jsx)("input", {
            ...Es({
              accept: ".bloxdschem"
            })
          }), !bs && us ? (0, Qs.jsxs)(Qs.Fragment, {
            children: [(0, Qs.jsx)("div", {
              className: os()("SchematicUploadIcon", "Active", {
                TooBig: Us
              }),
              children: (0, Qs.jsx)(ks.e, {
                name: "file-lines"
              })
            }), (0, Qs.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: us.name
            })]
          }) : (0, Qs.jsxs)(Qs.Fragment, {
            children: [(0, Qs.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Qs.jsx)(ks.e, {
                name: "up-from-bracket"
              })
            }), (0, Qs.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Gs("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Qs.jsx)(Ps.q, {
          disabled: Us || !us,
          className: "SchematicUploadButton",
          onClick: () => {
            !Us && us && ws(us)
          },
          children: Us ? Gs("worldBuilder:fileTooBig", {
            maxSizeKb: xs.ud
          }) : Gs("worldBuilder:upload")
        })]
      })
    }

    function ls(ss) {
      let {
        ownedSchematics: ws,
        onClose: Gs,
        onChosenPreset: us,
        onChosenFile: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)();
      return (0, Qs.jsxs)(Qs.Fragment, {
        children: [(0, Qs.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: cs("worldBuilder:loadSchematic")
        }), (0, Qs.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: cs("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Qs.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Qs.jsx)(Es.c, {
            schematics: ws,
            onSchematicPicked: ss => {
              us(ss.schematicId), Gs()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Qs.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: cs("worldBuilder:uploadNewSchematic")
        }), (0, Qs.jsx)(Ms, {
          onFilePicked: async ss => {
            try {
              await ns(ss)
            } catch (ws) {
              console.warn("Schematic upload failed", ws)
            } finally {
              Gs()
            }
          }
        })]
      })
    }
    var Cs = Gs(7207),
      ms = Gs(2034),
      gs = Gs(6104),
      rs = Gs(394);

    function Ds(ss) {
      var ws;
      let {
        ownedSchematics: Gs,
        onClose: us,
        onChosenEdit: ns,
        onChosenNew: cs,
        onChosenDownload: Ks
      } = ss;
      const {
        t: bs
      } = (0, qs.B)(), [os, Us] = (0, Zs.useState)("choose"), [xs, ks] = (0, Zs.useState)(null), [Ms, ls] = (0, Zs.useState)(null);
      return (0, Qs.jsxs)(Qs.Fragment, {
        children: [(0, Qs.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: bs("worldBuilder:saveSchematic")
        }), "choose" === os && (0, Qs.jsxs)(Qs.Fragment, {
          children: [(0, Qs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bs("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Qs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Qs.jsx)(Es.c, {
              schematics: Gs,
              onSchematicPicked: ss => {
                ks(ss.schematicId), ls("existing"), Us("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Qs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bs("general:otherOptions")
          }), (0, Qs.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Qs.jsx)(Ps.q, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ls("new"), Us("save")
              },
              children: bs("worldBuilder:saveAsNewSchematic")
            }), (0, Qs.jsx)(Ps.h, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ls("file"), Us("save")
              },
              children: bs("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== os && (0, Qs.jsx)(ys, {
          type: Ms,
          ownedSchematics: Gs,
          onSubmit: (ss, ws, Gs) => {
            "file" === Ms ? Ks(ws, ss) : "new" === Ms ? cs(ws, Gs, ss) : ns(xs, ws, Gs, ss), us()
          },
          onBack: () => {
            Us("choose")
          },
          prepopName: "existing" === Ms ? null === (ws = Gs.find((ss => ss.schematicId === xs))) || void 0 === ws ? void 0 : ws.name : null
        })]
      })
    }

    function ys(ss) {
      let {
        type: ws,
        prepopName: Gs,
        ownedSchematics: us,
        onSubmit: ns,
        onBack: cs
      } = ss;
      const {
        t: Es
      } = (0, qs.B)(), [Ks, bs] = (0, Zs.useState)(""), [Us, xs] = (0, Zs.useState)(""), [ks, Ms] = (0, Zs.useState)(null), [ls, Cs] = (0, Zs.useState)(!0), Ds = ss => {
        var ns;
        ss = null !== (ns = ss) && void 0 !== ns ? ns : Ks;
        const cs = (0, rs.vb)(ss, "new" === ws || "existing" === ws && ss !== Gs);
        return cs ? (Ms(Es(cs.translationKey, cs.params)), !1) : "new" === ws && us.find((ws => ws.name === ss)) ? (Ms(Es("worldBuilder:schematicAlreadyExists")), !1) : (Ms(null), !0)
      };
      return (0, Qs.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Qs.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Es("general:name")
        }), (0, Qs.jsx)(ms.c, {
          className: os()("SaveSchematicName", {
            Error: ks
          }),
          forcedText: Gs,
          onValueChange: ss => {
            bs(ss), Ds(ss)
          },
          placeholderText: Es("worldBuilder:schematicNamePlaceholder"),
          maxLength: rs.kb
        }), (0, Qs.jsx)("h2", {
          className: os()("SaveSchematicError", {
            Hidden: !ks
          }),
          children: ks
        }), (0, Qs.jsx)("h2", {
          className: os()("SchematicPopupSubtitle", {
            Hidden: "file" === ws
          }),
          children: Es("general:description")
        }), (0, Qs.jsx)(ms.c, {
          className: os()("SaveSchematicDescription", {
            Hidden: "file" === ws
          }),
          onValueChange: xs,
          placeholderText: Es("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: rs.ib,
          useTextarea: !0
        }), (0, Qs.jsxs)("div", {
          className: os()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === ws
          }),
          children: [(0, Qs.jsx)(gs.e, {
            checked: ls,
            onChange: ss => {
              Cs(ss.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Qs.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Es("existing" === ws ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === ws && (0, Qs.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Es("worldBuilder:lobbyCodeWarning")
        }), (0, Qs.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Qs.jsx)(Ps.q, {
            className: "SaveSchematicButton",
            onClick: () => {
              Ds() && ns(ls, Ks, Us)
            },
            children: Es("file" === ws ? "general:download" : "general:save")
          }), (0, Qs.jsx)(Ps.X, {
            className: "SaveSchematicButton",
            onClick: cs,
            children: Es("general:cancel")
          })]
        })]
      })
    }
    var Fs = Gs(1396),
      zs = Gs(2090),
      Os = Gs(40814),
      Is = Gs(1315);

    function es(ss, ws) {
      if ("devDownloadJson" !== ss) ! function(ss, ws) {
        const Gs = Fs.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, cs.b)().websocketUrl);
        let Ks = !1;
        const bs = async (ss, ws) => {
          if (Ks) return;
          Ks = !0;
          const {
            gameNameWithVariation: us,
            lobbyName: Es
          } = (0, cs.b)(), bs = {
            gameNameWithVariation: us,
            lobbyName: Es
          };
          return await (0, Is.postJsonWithMetricsCookiesAndJsonResponse)(`${Gs}/schematic/${ss}`, ns.A[ss].toBuffer({
            ...bs,
            ...ws
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: ws,
            onChosenDownload: Gs,
            onChosenEdit: us,
            onChosenNew: ns,
            onClose: cs
          } = ss;
          Us.NotificationProvider.showCustomPopup({
            body: ss => (0, Qs.jsx)(Ds, {
              ownedSchematics: ws,
              onChosenDownload: Gs,
              onChosenEdit: us,
              onChosenNew: ns,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: cs,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: ws,
          onChosenDownload: (ss, ws) => {
            bs("download-schematic", {
              name: ss,
              includeLobbyCode: ws
            }).then((ws => {
              let {
                buffer: {
                  data: Gs
                }
              } = ws;
              const ns = us.oo.from(Gs);
              (0, zs.downloadBlob)(new Blob([ns], {
                type: "application/octet-stream"
              }), `${ss}.bloxdschem`)
            }))
          },
          onClose: () => {
            bs("cancel", {})
          },
          onChosenEdit: (ss, ws, Gs, us) => {
            bs("save-to-profile", {
              schematicId: ss,
              name: ws,
              description: Gs,
              includeLobbyCode: us
            })
          },
          onChosenNew: (ss, ws, Gs) => {
            bs("save-to-profile", {
              schematicId: null,
              name: ss,
              description: ws,
              includeLobbyCode: Gs
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: ws,
            onChosenFile: Gs,
            onChosenPreset: us,
            onClose: ns
          } = ss;
          Us.NotificationProvider.showCustomPopup({
            body: ss => (0, Qs.jsx)(ls, {
              ownedSchematics: ws,
              onChosenFile: Gs,
              onChosenPreset: us,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: ns,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: ws,
          onChosenFile: async ss => {
            const ws = us.oo.from(await ss.arrayBuffer()),
              {
                gameNameWithVariation: Es,
                lobbyName: Ks
              } = (0, cs.b)();
            await (0, Is.postBinaryWithMetricsCookiesAndCustomResponse)(`${Gs}/schematic/upload-schematic`, ns.A["upload-schematic"].toBuffer({
              gameNameWithVariation: Es,
              lobbyName: Ks,
              schematic: ws
            }), {
              retries: 1
            }, Is.HttpPayloadType.json)
          },
          onChosenPreset: ss => {
            bs("load-from-profile", {
              schematicId: ss
            })
          },
          onClose: () => {
            bs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ss)(0, Es.f)({
          ownedSchematics: Array.isArray(ws) ? ws : ws.schematics,
          currentWorldSchematicId: Array.isArray(ws) ? null : ws.currentWorldSchematicId,
          onClose: () => {
            bs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ss) {
          var os;
          const ss = null !== (os = ws.schematic) && void 0 !== os ? os : ws;
          (0, Cs.j)({
            schematic: ss,
            inSourceWorld: ss.schematicId === ws.currentWorldSchematicId,
            presetGameCategory: (0, Os.j)(),
            onClose: () => {
              bs("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ss}`)
      }(ss, ws);
      else {
        const ss = JSON.stringify(ws.data, null, 2);
        (0, zs.downloadBlob)(new Blob([ss], {
          type: "application/json"
        }), ws.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);