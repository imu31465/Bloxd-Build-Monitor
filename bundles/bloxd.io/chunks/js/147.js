export const id = 147;
export const ids = [147];
export const modules = {
  7148: (ff, tf, If) => {
    var bf = If(7154);

    function ef() {}

    function Lf() {}
    Lf.resetWarningCache = ef, ff.exports = function() {
      function ff(ff, tf, If, ef, Lf, nf) {
        if (nf !== bf) {
          var Ef = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ef.name = "Invariant Violation", Ef
        }
      }

      function tf() {
        return ff
      }
      ff.isRequired = ff;
      var If = {
        array: ff,
        bigint: ff,
        bool: ff,
        func: ff,
        number: ff,
        object: ff,
        string: ff,
        symbol: ff,
        any: ff,
        arrayOf: tf,
        element: ff,
        elementType: ff,
        instanceOf: tf,
        node: ff,
        objectOf: tf,
        oneOf: tf,
        oneOfType: tf,
        shape: tf,
        exact: tf,
        checkPropTypes: Lf,
        resetWarningCache: ef
      };
      return If.PropTypes = If, If
    }
  },
  7143: (ff, tf, If) => {
    ff.exports = If(7148)()
  },
  7154: ff => {
    ff.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37066: (ff, tf, If) => {
    If.d(tf, {
      d: () => sf,
      e: () => zf
    });
    var bf = If(77),
      ef = If(1641),
      Lf = If(1379),
      nf = If(1776),
      Ef = If(5823),
      af = If(7090),
      df = If(1474);

    function sf(ff) {
      let {
        loading: tf,
        schematics: If,
        onSchematicPicked: bf,
        selectedSchematicIdList: ef = [],
        disableAutoExport: af
      } = ff;
      const {
        t: sf
      } = (0, Lf.B)();
      return (0, df.jsxs)("div", {
        className: "SchematicList",
        children: [tf && (0, df.jsx)(nf.d, {}), !tf && 0 === If.length && (0, df.jsx)("div", {
          className: "NoSchematicsText",
          children: sf("worldBuilder:noSavedSchematic")
        }), !tf && If.map((ff => (0, df.jsx)(Ef.e, {
          source: {
            type: "schematic",
            schematic: ff
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            bf(ff)
          },
          isSelected: ef.includes(ff.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ff.isAutoExported && af,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ff.schematicId)))]
      })
    }

    function Df(ff) {
      let {
        ownedSchematics: tf,
        currentWorldSchematicId: If,
        onClose: ef
      } = ff;
      const {
        t: nf
      } = (0, Lf.B)(), [Ef, Df] = (0, bf.useState)(null);
      return (0, df.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ef && (0, df.jsxs)(df.Fragment, {
          children: [(0, df.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: nf("worldBuilder:schematicList")
          }), (0, df.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: nf("worldBuilder:clickSchematicForOptions")
          }), (0, df.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, df.jsx)(sf, {
              loading: !1,
              schematics: tf,
              onSchematicPicked: ff => {
                Df(ff)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Ef && (0, df.jsx)(af.j, {
          schematic: Ef,
          inSourceWorld: Ef.schematicId === If,
          onSchematicUpdate: ff => {
            Df(ff)
          },
          onClose: () => {
            Df(null), ef()
          }
        })]
      })
    }

    function zf(ff) {
      let {
        ownedSchematics: tf,
        currentWorldSchematicId: If,
        onClose: bf
      } = ff;
      ef.NotificationProvider.showCustomPopup({
        body: ff => (0, df.jsx)(Df, {
          ownedSchematics: tf,
          currentWorldSchematicId: If,
          onClose: ff
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: bf,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  53615: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      runClientGameMessage: () => Af
    });
    var bf = If(3121),
      ef = If(3149),
      Lf = If(1628),
      nf = If(37066),
      Ef = If(7134),
      af = If(1293),
      df = If.n(af),
      sf = If(77),
      Df = If(1641),
      zf = If(1768),
      uf = If(452),
      Xf = If(1379),
      of = If(1686),
      Cf = If(1474);

    function wf(ff) {
      let {
        onFilePicked: tf
      } = ff;
      const {
        t: If
      } = (0, Xf.B)(), [bf, ef] = (0, sf.useState)(null), {
        getRootProps: Lf,
        getInputProps: nf,
        isDragActive: af
      } = (0, Ef.b)({
        onDrop: ff => {
          ff.length > 0 && ef(ff[0])
        },
        useFsAccessApi: !1
      }), Df = bf && bf.size > 1024 * uf.Yc;
      return (0, Cf.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Cf.jsxs)("div", {
          ...Lf({
            className: df()("SchematicUpload", {
              ActiveDrag: af
            })
          }),
          children: [(0, Cf.jsx)("input", {
            ...nf({
              accept: ".bloxdschem"
            })
          }), !af && bf ? (0, Cf.jsxs)(Cf.Fragment, {
            children: [(0, Cf.jsx)("div", {
              className: df()("SchematicUploadIcon", "Active", {
                TooBig: Df
              }),
              children: (0, Cf.jsx)(of.b, {
                name: "file-lines"
              })
            }), (0, Cf.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: bf.name
            })]
          }) : (0, Cf.jsxs)(Cf.Fragment, {
            children: [(0, Cf.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Cf.jsx)(of.b, {
                name: "up-from-bracket"
              })
            }), (0, Cf.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: If("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Cf.jsx)(zf.q, {
          disabled: Df || !bf,
          className: "SchematicUploadButton",
          onClick: () => {
            !Df && bf && tf(bf)
          },
          children: Df ? If("worldBuilder:fileTooBig", {
            maxSizeKb: uf.Yc
          }) : If("worldBuilder:upload")
        })]
      })
    }

    function Uf(ff) {
      let {
        ownedSchematics: tf,
        onClose: If,
        onChosenPreset: bf,
        onChosenFile: ef
      } = ff;
      const {
        t: Lf
      } = (0, Xf.B)();
      return (0, Cf.jsxs)(Cf.Fragment, {
        children: [(0, Cf.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Lf("worldBuilder:loadSchematic")
        }), (0, Cf.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Lf("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Cf.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Cf.jsx)(nf.d, {
            schematics: tf,
            onSchematicPicked: ff => {
              bf(ff.schematicId), If()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Cf.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Lf("worldBuilder:uploadNewSchematic")
        }), (0, Cf.jsx)(wf, {
          onFilePicked: async ff => {
            try {
              await ef(ff)
            } catch (tf) {
              console.warn("Schematic upload failed", tf)
            } finally {
              If()
            }
          }
        })]
      })
    }
    var Jf = If(7090),
      rf = If(2061),
      Tf = If(6115),
      Of = If(429);

    function kf(ff) {
      var tf;
      let {
        ownedSchematics: If,
        onClose: bf,
        onChosenEdit: ef,
        onChosenNew: Lf,
        onChosenDownload: Ef
      } = ff;
      const {
        t: af
      } = (0, Xf.B)(), [df, Df] = (0, sf.useState)("choose"), [uf, of] = (0, sf.useState)(null), [wf, Uf] = (0, sf.useState)(null);
      return (0, Cf.jsxs)(Cf.Fragment, {
        children: [(0, Cf.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: af("worldBuilder:saveSchematic")
        }), "choose" === df && (0, Cf.jsxs)(Cf.Fragment, {
          children: [(0, Cf.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: af("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Cf.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Cf.jsx)(nf.d, {
              schematics: If,
              onSchematicPicked: ff => {
                of(ff.schematicId), Uf("existing"), Df("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Cf.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: af("general:otherOptions")
          }), (0, Cf.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Cf.jsx)(zf.q, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                Uf("new"), Df("save")
              },
              children: af("worldBuilder:saveAsNewSchematic")
            }), (0, Cf.jsx)(zf.i, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                Uf("file"), Df("save")
              },
              children: af("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== df && (0, Cf.jsx)(Kf, {
          type: wf,
          ownedSchematics: If,
          onSubmit: (ff, tf, If) => {
            "file" === wf ? Ef(tf, ff) : "new" === wf ? Lf(tf, If, ff) : ef(uf, tf, If, ff), bf()
          },
          onBack: () => {
            Df("choose")
          },
          prepopName: "existing" === wf ? null === (tf = If.find((ff => ff.schematicId === uf))) || void 0 === tf ? void 0 : tf.name : null
        })]
      })
    }

    function Kf(ff) {
      let {
        type: tf,
        prepopName: If,
        ownedSchematics: bf,
        onSubmit: ef,
        onBack: Lf
      } = ff;
      const {
        t: nf
      } = (0, Xf.B)(), [Ef, af] = (0, sf.useState)(""), [Df, uf] = (0, sf.useState)(""), [of, wf] = (0, sf.useState)(null), [Uf, Jf] = (0, sf.useState)(!0), kf = ff => {
        var ef;
        ff = null !== (ef = ff) && void 0 !== ef ? ef : Ef;
        const Lf = (0, Of.fb)(ff, "new" === tf || "existing" === tf && ff !== If);
        return Lf ? (wf(nf(Lf.translationKey, Lf.params)), !1) : "new" === tf && bf.find((tf => tf.name === ff)) ? (wf(nf("worldBuilder:schematicAlreadyExists")), !1) : (wf(null), !0)
      };
      return (0, Cf.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Cf.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: nf("general:name")
        }), (0, Cf.jsx)(rf.d, {
          className: df()("SaveSchematicName", {
            Error: of
          }),
          forcedText: If,
          onValueChange: ff => {
            af(ff), kf(ff)
          },
          placeholderText: nf("worldBuilder:schematicNamePlaceholder"),
          maxLength: Of.$
        }), (0, Cf.jsx)("h2", {
          className: df()("SaveSchematicError", {
            Hidden: !of
          }),
          children: of
        }), (0, Cf.jsx)("h2", {
          className: df()("SchematicPopupSubtitle", {
            Hidden: "file" === tf
          }),
          children: nf("general:description")
        }), (0, Cf.jsx)(rf.d, {
          className: df()("SaveSchematicDescription", {
            Hidden: "file" === tf
          }),
          onValueChange: uf,
          placeholderText: nf("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Of.Z,
          useTextarea: !0
        }), (0, Cf.jsxs)("div", {
          className: df()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === tf
          }),
          children: [(0, Cf.jsx)(Tf.c, {
            checked: Uf,
            onChange: ff => {
              Jf(ff.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Cf.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: nf("existing" === tf ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === tf && (0, Cf.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: nf("worldBuilder:lobbyCodeWarning")
        }), (0, Cf.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Cf.jsx)(zf.q, {
            className: "SaveSchematicButton",
            onClick: () => {
              kf() && ef(Uf, Ef, Df)
            },
            children: nf("file" === tf ? "general:download" : "general:save")
          }), (0, Cf.jsx)(zf.V, {
            className: "SaveSchematicButton",
            onClick: Lf,
            children: nf("general:cancel")
          })]
        })]
      })
    }
    var lf = If(1387),
      Bf = If(2142),
      Qf = If(40647),
      Yf = If(1303);

    function Af(ff, tf) {
      if ("devDownloadJson" !== ff) ! function(ff, tf) {
        const If = lf.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Lf.c)().websocketUrl);
        let Ef = !1;
        const af = async (ff, tf) => {
          if (Ef) return;
          Ef = !0;
          const {
            gameNameWithVariation: bf,
            lobbyName: nf
          } = (0, Lf.c)(), af = {
            gameNameWithVariation: bf,
            lobbyName: nf
          };
          return await (0, Yf.postJsonWithMetricsCookiesAndJsonResponse)(`${If}/schematic/${ff}`, ef.m[ff].toBuffer({
            ...af,
            ...tf
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ff) ! function(ff) {
          let {
            ownedSchematics: tf,
            onChosenDownload: If,
            onChosenEdit: bf,
            onChosenNew: ef,
            onClose: Lf
          } = ff;
          Df.NotificationProvider.showCustomPopup({
            body: ff => (0, Cf.jsx)(kf, {
              ownedSchematics: tf,
              onChosenDownload: If,
              onChosenEdit: bf,
              onChosenNew: ef,
              onClose: ff
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Lf,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: tf,
          onChosenDownload: (ff, tf) => {
            af("download-schematic", {
              name: ff,
              includeLobbyCode: tf
            }).then((tf => {
              let {
                buffer: {
                  data: If
                }
              } = tf;
              const ef = bf.ks.from(If);
              (0, Bf.downloadBlob)(new Blob([ef], {
                type: "application/octet-stream"
              }), `${ff}.bloxdschem`)
            }))
          },
          onClose: () => {
            af("cancel", {})
          },
          onChosenEdit: (ff, tf, If, bf) => {
            af("save-to-profile", {
              schematicId: ff,
              name: tf,
              description: If,
              includeLobbyCode: bf
            })
          },
          onChosenNew: (ff, tf, If) => {
            af("save-to-profile", {
              schematicId: null,
              name: ff,
              description: tf,
              includeLobbyCode: If
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ff) ! function(ff) {
          let {
            ownedSchematics: tf,
            onChosenFile: If,
            onChosenPreset: bf,
            onClose: ef
          } = ff;
          Df.NotificationProvider.showCustomPopup({
            body: ff => (0, Cf.jsx)(Uf, {
              ownedSchematics: tf,
              onChosenFile: If,
              onChosenPreset: bf,
              onClose: ff
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: ef,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: tf,
          onChosenFile: async ff => {
            const tf = bf.ks.from(await ff.arrayBuffer()),
              {
                gameNameWithVariation: nf,
                lobbyName: Ef
              } = (0, Lf.c)();
            await (0, Yf.postBinaryWithMetricsCookiesAndCustomResponse)(`${If}/schematic/upload-schematic`, ef.m["upload-schematic"].toBuffer({
              gameNameWithVariation: nf,
              lobbyName: Ef,
              schematic: tf
            }), {
              retries: 1
            }, Yf.HttpPayloadType.json)
          },
          onChosenPreset: ff => {
            af("load-from-profile", {
              schematicId: ff
            })
          },
          onClose: () => {
            af("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ff)(0, nf.e)({
          ownedSchematics: Array.isArray(tf) ? tf : tf.schematics,
          currentWorldSchematicId: Array.isArray(tf) ? null : tf.currentWorldSchematicId,
          onClose: () => {
            af("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ff) {
          var df;
          const ff = null !== (df = tf.schematic) && void 0 !== df ? df : tf;
          (0, Jf.n)({
            schematic: ff,
            inSourceWorld: ff.schematicId === tf.currentWorldSchematicId,
            presetGameCategory: (0, Qf.j)(),
            onClose: () => {
              af("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ff}`)
      }(ff, tf);
      else {
        const ff = JSON.stringify(tf.data, null, 2);
        (0, Bf.downloadBlob)(new Blob([ff], {
          type: "application/json"
        }), tf.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);