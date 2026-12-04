export const id = 273;
export const ids = [273];
export const modules = {
  39086: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      e: () => ds
    });
    var Ps = qs(60),
      as = qs(1666),
      Ys = qs(1467),
      bs = qs(1796),
      gs = qs(5344),
      vs = qs(6622),
      Fs = qs(1552);

    function zs(ss) {
      let {
        loading: Ms,
        schematics: qs,
        onSchematicPicked: Ps,
        selectedSchematicIdList: as = [],
        disableAutoExport: vs
      } = ss;
      const {
        t: zs
      } = (0, Ys.H)();
      return (0, Fs.jsxs)("div", {
        className: "SchematicList",
        children: [Ms && (0, Fs.jsx)(bs.c, {}), !Ms && 0 === qs.length && (0, Fs.jsx)("div", {
          className: "NoSchematicsText",
          children: zs("worldBuilder:noSavedSchematic")
        }), !Ms && qs.map((ss => (0, Fs.jsx)(gs.f, {
          source: {
            type: "schematic",
            schematic: ss
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Ps(ss)
          },
          isSelected: as.includes(ss.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ss.isAutoExported && vs,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ss.schematicId)))]
      })
    }

    function Xs(ss) {
      let {
        ownedSchematics: Ms,
        currentWorldSchematicId: qs,
        onClose: as
      } = ss;
      const {
        t: bs
      } = (0, Ys.H)(), [gs, Xs] = (0, Ps.useState)(null);
      return (0, Fs.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gs && (0, Fs.jsxs)(Fs.Fragment, {
          children: [(0, Fs.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: bs("worldBuilder:schematicList")
          }), (0, Fs.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bs("worldBuilder:clickSchematicForOptions")
          }), (0, Fs.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Fs.jsx)(zs, {
              loading: !1,
              schematics: Ms,
              onSchematicPicked: ss => {
                Xs(ss)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== gs && (0, Fs.jsx)(vs.h, {
          schematic: gs,
          inSourceWorld: gs.schematicId === qs,
          onSchematicUpdate: ss => {
            Xs(ss)
          },
          onClose: () => {
            Xs(null), as()
          }
        })]
      })
    }

    function ds(ss) {
      let {
        ownedSchematics: Ms,
        currentWorldSchematicId: qs,
        onClose: Ps
      } = ss;
      as.NotificationProvider.showCustomPopup({
        body: ss => (0, Fs.jsx)(Xs, {
          ownedSchematics: Ms,
          currentWorldSchematicId: qs,
          onClose: ss
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Ps,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  56423: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      runClientGameMessage: () => Ks
    });
    var Ps = qs(2846),
      as = qs(2875),
      Ys = qs(1654),
      bs = qs(39086),
      gs = qs(6668),
      vs = qs(1345),
      Fs = qs.n(vs),
      zs = qs(60),
      Xs = qs(1666),
      ds = qs(1785),
      os = qs(450),
      Bs = qs(1467),
      Os = qs(1713),
      is = qs(1552);

    function Ds(ss) {
      let {
        onFilePicked: Ms
      } = ss;
      const {
        t: qs
      } = (0, Bs.H)(), [Ps, as] = (0, zs.useState)(null), {
        getRootProps: Ys,
        getInputProps: bs,
        isDragActive: vs
      } = (0, gs.d)({
        onDrop: ss => {
          ss.length > 0 && as(ss[0])
        },
        useFsAccessApi: !1
      }), Xs = Ps && Ps.size > 1024 * os.Bd;
      return (0, is.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, is.jsxs)("div", {
          ...Ys({
            className: Fs()("SchematicUpload", {
              ActiveDrag: vs
            })
          }),
          children: [(0, is.jsx)("input", {
            ...bs({
              accept: ".bloxdschem"
            })
          }), !vs && Ps ? (0, is.jsxs)(is.Fragment, {
            children: [(0, is.jsx)("div", {
              className: Fs()("SchematicUploadIcon", "Active", {
                TooBig: Xs
              }),
              children: (0, is.jsx)(Os.c, {
                name: "file-lines"
              })
            }), (0, is.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Ps.name
            })]
          }) : (0, is.jsxs)(is.Fragment, {
            children: [(0, is.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, is.jsx)(Os.c, {
                name: "up-from-bracket"
              })
            }), (0, is.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: qs("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, is.jsx)(ds.j, {
          disabled: Xs || !Ps,
          className: "SchematicUploadButton",
          onClick: () => {
            !Xs && Ps && Ms(Ps)
          },
          children: Xs ? qs("worldBuilder:fileTooBig", {
            maxSizeKb: os.Bd
          }) : qs("worldBuilder:upload")
        })]
      })
    }

    function ts(ss) {
      let {
        ownedSchematics: Ms,
        onClose: qs,
        onChosenPreset: Ps,
        onChosenFile: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)();
      return (0, is.jsxs)(is.Fragment, {
        children: [(0, is.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ys("worldBuilder:loadSchematic")
        }), (0, is.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ys("worldBuilder:chooseOneOfYourSchematics")
        }), (0, is.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, is.jsx)(bs.d, {
            schematics: Ms,
            onSchematicPicked: ss => {
              Ps(ss.schematicId), qs()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, is.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ys("worldBuilder:uploadNewSchematic")
        }), (0, is.jsx)(Ds, {
          onFilePicked: async ss => {
            try {
              await as(ss)
            } catch (Ms) {
              console.warn("Schematic upload failed", Ms)
            } finally {
              qs()
            }
          }
        })]
      })
    }
    var Gs = qs(6622),
      Zs = qs(2052),
      Us = qs(5654),
      Qs = qs(422);

    function Ws(ss) {
      var Ms;
      let {
        ownedSchematics: qs,
        onClose: Ps,
        onChosenEdit: as,
        onChosenNew: Ys,
        onChosenDownload: gs
      } = ss;
      const {
        t: vs
      } = (0, Bs.H)(), [Fs, Xs] = (0, zs.useState)("choose"), [os, Os] = (0, zs.useState)(null), [Ds, ts] = (0, zs.useState)(null);
      return (0, is.jsxs)(is.Fragment, {
        children: [(0, is.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: vs("worldBuilder:saveSchematic")
        }), "choose" === Fs && (0, is.jsxs)(is.Fragment, {
          children: [(0, is.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: vs("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, is.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, is.jsx)(bs.d, {
              schematics: qs,
              onSchematicPicked: ss => {
                Os(ss.schematicId), ts("existing"), Xs("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, is.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: vs("general:otherOptions")
          }), (0, is.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, is.jsx)(ds.j, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ts("new"), Xs("save")
              },
              children: vs("worldBuilder:saveAsNewSchematic")
            }), (0, is.jsx)(ds.c, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ts("file"), Xs("save")
              },
              children: vs("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== Fs && (0, is.jsx)(Es, {
          type: Ds,
          ownedSchematics: qs,
          onSubmit: (ss, Ms, qs) => {
            "file" === Ds ? gs(Ms, ss) : "new" === Ds ? Ys(Ms, qs, ss) : as(os, Ms, qs, ss), Ps()
          },
          onBack: () => {
            Xs("choose")
          },
          prepopName: "existing" === Ds ? null === (Ms = qs.find((ss => ss.schematicId === os))) || void 0 === Ms ? void 0 : Ms.name : null
        })]
      })
    }

    function Es(ss) {
      let {
        type: Ms,
        prepopName: qs,
        ownedSchematics: Ps,
        onSubmit: as,
        onBack: Ys
      } = ss;
      const {
        t: bs
      } = (0, Bs.H)(), [gs, vs] = (0, zs.useState)(""), [Xs, os] = (0, zs.useState)(""), [Os, Ds] = (0, zs.useState)(null), [ts, Gs] = (0, zs.useState)(!0), Ws = ss => {
        var as;
        ss = null !== (as = ss) && void 0 !== as ? as : gs;
        const Ys = (0, Qs.Ib)(ss, "new" === Ms || "existing" === Ms && ss !== qs);
        return Ys ? (Ds(bs(Ys.translationKey, Ys.params)), !1) : "new" === Ms && Ps.find((Ms => Ms.name === ss)) ? (Ds(bs("worldBuilder:schematicAlreadyExists")), !1) : (Ds(null), !0)
      };
      return (0, is.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, is.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: bs("general:name")
        }), (0, is.jsx)(Zs.e, {
          className: Fs()("SaveSchematicName", {
            Error: Os
          }),
          forcedText: qs,
          onValueChange: ss => {
            vs(ss), Ws(ss)
          },
          placeholderText: bs("worldBuilder:schematicNamePlaceholder"),
          maxLength: Qs.wb
        }), (0, is.jsx)("h2", {
          className: Fs()("SaveSchematicError", {
            Hidden: !Os
          }),
          children: Os
        }), (0, is.jsx)("h2", {
          className: Fs()("SchematicPopupSubtitle", {
            Hidden: "file" === Ms
          }),
          children: bs("general:description")
        }), (0, is.jsx)(Zs.e, {
          className: Fs()("SaveSchematicDescription", {
            Hidden: "file" === Ms
          }),
          onValueChange: os,
          placeholderText: bs("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Qs.vb,
          useTextarea: !0
        }), (0, is.jsxs)("div", {
          className: Fs()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Ms
          }),
          children: [(0, is.jsx)(Us.e, {
            checked: ts,
            onChange: ss => {
              Gs(ss.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, is.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: bs("existing" === Ms ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Ms && (0, is.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: bs("worldBuilder:lobbyCodeWarning")
        }), (0, is.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, is.jsx)(ds.j, {
            className: "SaveSchematicButton",
            onClick: () => {
              Ws() && as(ts, gs, Xs)
            },
            children: bs("file" === Ms ? "general:download" : "general:save")
          }), (0, is.jsx)(ds.J, {
            className: "SaveSchematicButton",
            onClick: Ys,
            children: bs("general:cancel")
          })]
        })]
      })
    }
    var cs = qs(1480),
      Ss = qs(2114),
      ps = qs(39789),
      Hs = qs(1377);

    function Ks(ss, Ms) {
      if ("devDownloadJson" !== ss) ! function(ss, Ms) {
        const qs = cs.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Ys.e)().websocketUrl);
        let gs = !1;
        const vs = async (ss, Ms) => {
          if (gs) return;
          gs = !0;
          const {
            gameNameWithVariation: Ps,
            lobbyName: bs
          } = (0, Ys.e)(), vs = {
            gameNameWithVariation: Ps,
            lobbyName: bs
          };
          return await (0, Hs.postJsonWithMetricsCookiesAndJsonResponse)(`${qs}/schematic/${ss}`, as.E[ss].toBuffer({
            ...vs,
            ...Ms
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: Ms,
            onChosenDownload: qs,
            onChosenEdit: Ps,
            onChosenNew: as,
            onClose: Ys
          } = ss;
          Xs.NotificationProvider.showCustomPopup({
            body: ss => (0, is.jsx)(Ws, {
              ownedSchematics: Ms,
              onChosenDownload: qs,
              onChosenEdit: Ps,
              onChosenNew: as,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Ys,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Ms,
          onChosenDownload: (ss, Ms) => {
            vs("download-schematic", {
              name: ss,
              includeLobbyCode: Ms
            }).then((Ms => {
              let {
                buffer: {
                  data: qs
                }
              } = Ms;
              const as = Ps.hz.from(qs);
              (0, Ss.downloadBlob)(new Blob([as], {
                type: "application/octet-stream"
              }), `${ss}.bloxdschem`)
            }))
          },
          onClose: () => {
            vs("cancel", {})
          },
          onChosenEdit: (ss, Ms, qs, Ps) => {
            vs("save-to-profile", {
              schematicId: ss,
              name: Ms,
              description: qs,
              includeLobbyCode: Ps
            })
          },
          onChosenNew: (ss, Ms, qs) => {
            vs("save-to-profile", {
              schematicId: null,
              name: ss,
              description: Ms,
              includeLobbyCode: qs
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ss) ! function(ss) {
          let {
            ownedSchematics: Ms,
            onChosenFile: qs,
            onChosenPreset: Ps,
            onClose: as
          } = ss;
          Xs.NotificationProvider.showCustomPopup({
            body: ss => (0, is.jsx)(ts, {
              ownedSchematics: Ms,
              onChosenFile: qs,
              onChosenPreset: Ps,
              onClose: ss
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: as,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Ms,
          onChosenFile: async ss => {
            const Ms = Ps.hz.from(await ss.arrayBuffer()),
              {
                gameNameWithVariation: bs,
                lobbyName: gs
              } = (0, Ys.e)();
            await (0, Hs.postBinaryWithMetricsCookiesAndCustomResponse)(`${qs}/schematic/upload-schematic`, as.E["upload-schematic"].toBuffer({
              gameNameWithVariation: bs,
              lobbyName: gs,
              schematic: Ms
            }), {
              retries: 1
            }, Hs.HttpPayloadType.json)
          },
          onChosenPreset: ss => {
            vs("load-from-profile", {
              schematicId: ss
            })
          },
          onClose: () => {
            vs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ss)(0, bs.e)({
          ownedSchematics: Array.isArray(Ms) ? Ms : Ms.schematics,
          currentWorldSchematicId: Array.isArray(Ms) ? null : Ms.currentWorldSchematicId,
          onClose: () => {
            vs("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ss) {
          var Fs;
          const ss = null !== (Fs = Ms.schematic) && void 0 !== Fs ? Fs : Ms;
          (0, Gs.k)({
            schematic: ss,
            inSourceWorld: ss.schematicId === Ms.currentWorldSchematicId,
            presetGameCategory: (0, ps.l)(),
            onClose: () => {
              vs("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ss}`)
      }(ss, Ms);
      else {
        const ss = JSON.stringify(Ms.data, null, 2);
        (0, Ss.downloadBlob)(new Blob([ss], {
          type: "application/json"
        }), Ms.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);