export const id = 147;
export const ids = [147];
export const modules = {
  7176: (rr, Wr, or) => {
    var mr = or(7179);

    function xr() {}

    function Vr() {}
    Vr.resetWarningCache = xr, rr.exports = function() {
      function rr(rr, Wr, or, xr, Vr, Zr) {
        if (Zr !== mr) {
          var dr = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dr.name = "Invariant Violation", dr
        }
      }

      function Wr() {
        return rr
      }
      rr.isRequired = rr;
      var or = {
        array: rr,
        bigint: rr,
        bool: rr,
        func: rr,
        number: rr,
        object: rr,
        string: rr,
        symbol: rr,
        any: rr,
        arrayOf: Wr,
        element: rr,
        elementType: rr,
        instanceOf: Wr,
        node: rr,
        objectOf: Wr,
        oneOf: Wr,
        oneOfType: Wr,
        shape: Wr,
        exact: Wr,
        checkPropTypes: Vr,
        resetWarningCache: xr
      };
      return or.PropTypes = or, or
    }
  },
  7174: (rr, Wr, or) => {
    rr.exports = or(7176)()
  },
  7179: rr => {
    rr.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37077: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      g: () => Sr
    });
    var mr = or(68),
      xr = or(1604),
      Vr = or(1329),
      Zr = or(1743),
      dr = or(5832),
      Rr = or(7127),
      gr = or(1425);

    function Xr(rr) {
      let {
        loading: Wr,
        schematics: or,
        onSchematicPicked: mr,
        selectedSchematicIdList: xr = [],
        disableAutoExport: Rr
      } = rr;
      const {
        t: Xr
      } = (0, Vr.v)();
      return (0, gr.jsxs)("div", {
        className: "SchematicList",
        children: [Wr && (0, gr.jsx)(Zr.d, {}), !Wr && 0 === or.length && (0, gr.jsx)("div", {
          className: "NoSchematicsText",
          children: Xr("worldBuilder:noSavedSchematic")
        }), !Wr && or.map((rr => (0, gr.jsx)(dr.e, {
          source: {
            type: "schematic",
            schematic: rr
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            mr(rr)
          },
          isSelected: xr.includes(rr.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: rr.isAutoExported && Rr,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, rr.schematicId)))]
      })
    }

    function nr(rr) {
      let {
        ownedSchematics: Wr,
        currentWorldSchematicId: or,
        onClose: xr
      } = rr;
      const {
        t: Zr
      } = (0, Vr.v)(), [dr, nr] = (0, mr.useState)(null);
      return (0, gr.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dr && (0, gr.jsxs)(gr.Fragment, {
          children: [(0, gr.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Zr("worldBuilder:schematicList")
          }), (0, gr.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Zr("worldBuilder:clickSchematicForOptions")
          }), (0, gr.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, gr.jsx)(Xr, {
              loading: !1,
              schematics: Wr,
              onSchematicPicked: rr => {
                nr(rr)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== dr && (0, gr.jsx)(Rr.h, {
          schematic: dr,
          inSourceWorld: dr.schematicId === or,
          onSchematicUpdate: rr => {
            nr(rr)
          },
          onClose: () => {
            nr(null), xr()
          }
        })]
      })
    }

    function Sr(rr) {
      let {
        ownedSchematics: Wr,
        currentWorldSchematicId: or,
        onClose: mr
      } = rr;
      xr.NotificationProvider.showCustomPopup({
        body: rr => (0, gr.jsx)(nr, {
          ownedSchematics: Wr,
          currentWorldSchematicId: or,
          onClose: rr
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: mr,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  53606: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      runClientGameMessage: () => wr
    });
    var mr = or(3085),
      xr = or(3132),
      Vr = or(1587),
      Zr = or(37077),
      dr = or(7172),
      Rr = or(1247),
      gr = or.n(Rr),
      Xr = or(68),
      nr = or(1604),
      Sr = or(1733),
      Er = or(423),
      Br = or(1329),
      Nr = or(1644),
      Ur = or(1425);

    function zr(rr) {
      let {
        onFilePicked: Wr
      } = rr;
      const {
        t: or
      } = (0, Br.v)(), [mr, xr] = (0, Xr.useState)(null), {
        getRootProps: Vr,
        getInputProps: Zr,
        isDragActive: Rr
      } = (0, dr.e)({
        onDrop: rr => {
          rr.length > 0 && xr(rr[0])
        },
        useFsAccessApi: !1
      }), nr = mr && mr.size > 1024 * Er.Yc;
      return (0, Ur.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Ur.jsxs)("div", {
          ...Vr({
            className: gr()("SchematicUpload", {
              ActiveDrag: Rr
            })
          }),
          children: [(0, Ur.jsx)("input", {
            ...Zr({
              accept: ".bloxdschem"
            })
          }), !Rr && mr ? (0, Ur.jsxs)(Ur.Fragment, {
            children: [(0, Ur.jsx)("div", {
              className: gr()("SchematicUploadIcon", "Active", {
                TooBig: nr
              }),
              children: (0, Ur.jsx)(Nr.e, {
                name: "file-lines"
              })
            }), (0, Ur.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: mr.name
            })]
          }) : (0, Ur.jsxs)(Ur.Fragment, {
            children: [(0, Ur.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Ur.jsx)(Nr.e, {
                name: "up-from-bracket"
              })
            }), (0, Ur.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: or("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Ur.jsx)(Sr.n, {
          disabled: nr || !mr,
          className: "SchematicUploadButton",
          onClick: () => {
            !nr && mr && Wr(mr)
          },
          children: nr ? or("worldBuilder:fileTooBig", {
            maxSizeKb: Er.Yc
          }) : or("worldBuilder:upload")
        })]
      })
    }

    function Dr(rr) {
      let {
        ownedSchematics: Wr,
        onClose: or,
        onChosenPreset: mr,
        onChosenFile: xr
      } = rr;
      const {
        t: Vr
      } = (0, Br.v)();
      return (0, Ur.jsxs)(Ur.Fragment, {
        children: [(0, Ur.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Vr("worldBuilder:loadSchematic")
        }), (0, Ur.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Vr("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Ur.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Ur.jsx)(Zr.c, {
            schematics: Wr,
            onSchematicPicked: rr => {
              mr(rr.schematicId), or()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Ur.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Vr("worldBuilder:uploadNewSchematic")
        }), (0, Ur.jsx)(zr, {
          onFilePicked: async rr => {
            try {
              await xr(rr)
            } catch (Wr) {
              console.warn("Schematic upload failed", Wr)
            } finally {
              or()
            }
          }
        })]
      })
    }
    var pr = or(7127),
      Kr = or(2016),
      Lr = or(6137),
      lr = or(400);

    function Qr(rr) {
      var Wr;
      let {
        ownedSchematics: or,
        onClose: mr,
        onChosenEdit: xr,
        onChosenNew: Vr,
        onChosenDownload: dr
      } = rr;
      const {
        t: Rr
      } = (0, Br.v)(), [gr, nr] = (0, Xr.useState)("choose"), [Er, Nr] = (0, Xr.useState)(null), [zr, Dr] = (0, Xr.useState)(null);
      return (0, Ur.jsxs)(Ur.Fragment, {
        children: [(0, Ur.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Rr("worldBuilder:saveSchematic")
        }), "choose" === gr && (0, Ur.jsxs)(Ur.Fragment, {
          children: [(0, Ur.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Rr("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Ur.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ur.jsx)(Zr.c, {
              schematics: or,
              onSchematicPicked: rr => {
                Nr(rr.schematicId), Dr("existing"), nr("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Ur.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Rr("general:otherOptions")
          }), (0, Ur.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Ur.jsx)(Sr.n, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                Dr("new"), nr("save")
              },
              children: Rr("worldBuilder:saveAsNewSchematic")
            }), (0, Ur.jsx)(Sr.e, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                Dr("file"), nr("save")
              },
              children: Rr("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== gr && (0, Ur.jsx)(Fr, {
          type: zr,
          ownedSchematics: or,
          onSubmit: (rr, Wr, or) => {
            "file" === zr ? dr(Wr, rr) : "new" === zr ? Vr(Wr, or, rr) : xr(Er, Wr, or, rr), mr()
          },
          onBack: () => {
            nr("choose")
          },
          prepopName: "existing" === zr ? null === (Wr = or.find((rr => rr.schematicId === Er))) || void 0 === Wr ? void 0 : Wr.name : null
        })]
      })
    }

    function Fr(rr) {
      let {
        type: Wr,
        prepopName: or,
        ownedSchematics: mr,
        onSubmit: xr,
        onBack: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Br.v)(), [dr, Rr] = (0, Xr.useState)(""), [nr, Er] = (0, Xr.useState)(""), [Nr, zr] = (0, Xr.useState)(null), [Dr, pr] = (0, Xr.useState)(!0), Qr = rr => {
        var xr;
        rr = null !== (xr = rr) && void 0 !== xr ? xr : dr;
        const Vr = (0, lr.hb)(rr, "new" === Wr || "existing" === Wr && rr !== or);
        return Vr ? (zr(Zr(Vr.translationKey, Vr.params)), !1) : "new" === Wr && mr.find((Wr => Wr.name === rr)) ? (zr(Zr("worldBuilder:schematicAlreadyExists")), !1) : (zr(null), !0)
      };
      return (0, Ur.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Ur.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Zr("general:name")
        }), (0, Ur.jsx)(Kr.e, {
          className: gr()("SaveSchematicName", {
            Error: Nr
          }),
          forcedText: or,
          onValueChange: rr => {
            Rr(rr), Qr(rr)
          },
          placeholderText: Zr("worldBuilder:schematicNamePlaceholder"),
          maxLength: lr.ab
        }), (0, Ur.jsx)("h2", {
          className: gr()("SaveSchematicError", {
            Hidden: !Nr
          }),
          children: Nr
        }), (0, Ur.jsx)("h2", {
          className: gr()("SchematicPopupSubtitle", {
            Hidden: "file" === Wr
          }),
          children: Zr("general:description")
        }), (0, Ur.jsx)(Kr.e, {
          className: gr()("SaveSchematicDescription", {
            Hidden: "file" === Wr
          }),
          onValueChange: Er,
          placeholderText: Zr("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: lr.Z,
          useTextarea: !0
        }), (0, Ur.jsxs)("div", {
          className: gr()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Wr
          }),
          children: [(0, Ur.jsx)(Lr.e, {
            checked: Dr,
            onChange: rr => {
              pr(rr.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Ur.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Zr("existing" === Wr ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Wr && (0, Ur.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Zr("worldBuilder:lobbyCodeWarning")
        }), (0, Ur.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Ur.jsx)(Sr.n, {
            className: "SaveSchematicButton",
            onClick: () => {
              Qr() && xr(Dr, dr, nr)
            },
            children: Zr("file" === Wr ? "general:download" : "general:save")
          }), (0, Ur.jsx)(Sr.T, {
            className: "SaveSchematicButton",
            onClick: Vr,
            children: Zr("general:cancel")
          })]
        })]
      })
    }
    var ar = or(1343),
      Cr = or(2083),
      Ar = or(40639),
      fr = or(1270);

    function wr(rr, Wr) {
      if ("devDownloadJson" !== rr) ! function(rr, Wr) {
        const or = ar.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Vr.c)().websocketUrl);
        let dr = !1;
        const Rr = async (rr, Wr) => {
          if (dr) return;
          dr = !0;
          const {
            gameNameWithVariation: mr,
            lobbyName: Zr
          } = (0, Vr.c)(), Rr = {
            gameNameWithVariation: mr,
            lobbyName: Zr
          };
          return await (0, fr.postJsonWithMetricsCookiesAndJsonResponse)(`${or}/schematic/${rr}`, xr.n[rr].toBuffer({
            ...Rr,
            ...Wr
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === rr) ! function(rr) {
          let {
            ownedSchematics: Wr,
            onChosenDownload: or,
            onChosenEdit: mr,
            onChosenNew: xr,
            onClose: Vr
          } = rr;
          nr.NotificationProvider.showCustomPopup({
            body: rr => (0, Ur.jsx)(Qr, {
              ownedSchematics: Wr,
              onChosenDownload: or,
              onChosenEdit: mr,
              onChosenNew: xr,
              onClose: rr
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Vr,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Wr,
          onChosenDownload: (rr, Wr) => {
            Rr("download-schematic", {
              name: rr,
              includeLobbyCode: Wr
            }).then((Wr => {
              let {
                buffer: {
                  data: or
                }
              } = Wr;
              const xr = mr.zn.from(or);
              (0, Cr.downloadBlob)(new Blob([xr], {
                type: "application/octet-stream"
              }), `${rr}.bloxdschem`)
            }))
          },
          onClose: () => {
            Rr("cancel", {})
          },
          onChosenEdit: (rr, Wr, or, mr) => {
            Rr("save-to-profile", {
              schematicId: rr,
              name: Wr,
              description: or,
              includeLobbyCode: mr
            })
          },
          onChosenNew: (rr, Wr, or) => {
            Rr("save-to-profile", {
              schematicId: null,
              name: rr,
              description: Wr,
              includeLobbyCode: or
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === rr) ! function(rr) {
          let {
            ownedSchematics: Wr,
            onChosenFile: or,
            onChosenPreset: mr,
            onClose: xr
          } = rr;
          nr.NotificationProvider.showCustomPopup({
            body: rr => (0, Ur.jsx)(Dr, {
              ownedSchematics: Wr,
              onChosenFile: or,
              onChosenPreset: mr,
              onClose: rr
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: xr,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Wr,
          onChosenFile: async rr => {
            const Wr = mr.zn.from(await rr.arrayBuffer()),
              {
                gameNameWithVariation: Zr,
                lobbyName: dr
              } = (0, Vr.c)();
            await (0, fr.postBinaryWithMetricsCookiesAndCustomResponse)(`${or}/schematic/upload-schematic`, xr.n["upload-schematic"].toBuffer({
              gameNameWithVariation: Zr,
              lobbyName: dr,
              schematic: Wr
            }), {
              retries: 1
            }, fr.HttpPayloadType.json)
          },
          onChosenPreset: rr => {
            Rr("load-from-profile", {
              schematicId: rr
            })
          },
          onClose: () => {
            Rr("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === rr)(0, Zr.g)({
          ownedSchematics: Array.isArray(Wr) ? Wr : Wr.schematics,
          currentWorldSchematicId: Array.isArray(Wr) ? null : Wr.currentWorldSchematicId,
          onClose: () => {
            Rr("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === rr) {
          var gr;
          const rr = null !== (gr = Wr.schematic) && void 0 !== gr ? gr : Wr;
          (0, pr.j)({
            schematic: rr,
            inSourceWorld: rr.schematicId === Wr.currentWorldSchematicId,
            presetGameCategory: (0, Ar.n)(),
            onClose: () => {
              Rr("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${rr}`)
      }(rr, Wr);
      else {
        const rr = JSON.stringify(Wr.data, null, 2);
        (0, Cr.downloadBlob)(new Blob([rr], {
          type: "application/json"
        }), Wr.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);