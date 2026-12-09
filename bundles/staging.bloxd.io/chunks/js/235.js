export const id = 235;
export const ids = [235];
export const modules = {
  37117: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => Tt
    });
    var Lt = ht(64),
      Rt = ht(1631),
      At = ht(1418),
      bt = ht(1771),
      Ut = ht(5911),
      Gt = ht(7258),
      et = ht(1504);

    function kt(tt) {
      let {
        loading: pt,
        schematics: ht,
        onSchematicPicked: Lt,
        selectedSchematicIdList: Rt = [],
        disableAutoExport: Gt
      } = tt;
      const {
        t: kt
      } = (0, At.A)();
      return (0, et.jsxs)("div", {
        className: "SchematicList",
        children: [pt && (0, et.jsx)(bt.b, {}), !pt && 0 === ht.length && (0, et.jsx)("div", {
          className: "NoSchematicsText",
          children: kt("worldBuilder:noSavedSchematic")
        }), !pt && ht.map((tt => (0, et.jsx)(Ut.g, {
          source: {
            type: "schematic",
            schematic: tt
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Lt(tt)
          },
          isSelected: Rt.includes(tt.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: tt.isAutoExported && Gt,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, tt.schematicId)))]
      })
    }

    function mt(tt) {
      let {
        ownedSchematics: pt,
        currentWorldSchematicId: ht,
        onClose: Rt
      } = tt;
      const {
        t: bt
      } = (0, At.A)(), [Ut, mt] = (0, Lt.useState)(null);
      return (0, et.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ut && (0, et.jsxs)(et.Fragment, {
          children: [(0, et.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: bt("worldBuilder:schematicList")
          }), (0, et.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: bt("worldBuilder:clickSchematicForOptions")
          }), (0, et.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, et.jsx)(kt, {
              loading: !1,
              schematics: pt,
              onSchematicPicked: tt => {
                mt(tt)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Ut && (0, et.jsx)(Gt.h, {
          schematic: Ut,
          inSourceWorld: Ut.schematicId === ht,
          onSchematicUpdate: tt => {
            mt(tt)
          },
          onClose: () => {
            mt(null), Rt()
          }
        })]
      })
    }

    function Tt(tt) {
      let {
        ownedSchematics: pt,
        currentWorldSchematicId: ht,
        onClose: Lt
      } = tt;
      Rt.NotificationProvider.showCustomPopup({
        body: tt => (0, et.jsx)(mt, {
          ownedSchematics: pt,
          currentWorldSchematicId: ht,
          onClose: tt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Lt,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  57674: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      runClientGameMessage: () => Xt
    });
    var Lt = ht(3103),
      Rt = ht(3132),
      At = ht(1613),
      bt = ht(37117),
      Ut = ht(7298),
      Gt = ht(1330),
      et = ht.n(Gt),
      kt = ht(64),
      mt = ht(1631),
      Tt = ht(1762),
      Ot = ht(432),
      rt = ht(1418),
      ft = ht(1679),
      Kt = ht(1504);

    function it(tt) {
      let {
        onFilePicked: pt
      } = tt;
      const {
        t: ht
      } = (0, rt.A)(), [Lt, Rt] = (0, kt.useState)(null), {
        getRootProps: At,
        getInputProps: bt,
        isDragActive: Gt
      } = (0, Ut.d)({
        onDrop: tt => {
          tt.length > 0 && Rt(tt[0])
        },
        useFsAccessApi: !1
      }), mt = Lt && Lt.size > 1024 * Ot.xd;
      return (0, Kt.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Kt.jsxs)("div", {
          ...At({
            className: et()("SchematicUpload", {
              ActiveDrag: Gt
            })
          }),
          children: [(0, Kt.jsx)("input", {
            ...bt({
              accept: ".bloxdschem"
            })
          }), !Gt && Lt ? (0, Kt.jsxs)(Kt.Fragment, {
            children: [(0, Kt.jsx)("div", {
              className: et()("SchematicUploadIcon", "Active", {
                TooBig: mt
              }),
              children: (0, Kt.jsx)(ft.e, {
                name: "file-lines"
              })
            }), (0, Kt.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Lt.name
            })]
          }) : (0, Kt.jsxs)(Kt.Fragment, {
            children: [(0, Kt.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Kt.jsx)(ft.e, {
                name: "up-from-bracket"
              })
            }), (0, Kt.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: ht("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Kt.jsx)(Tt.m, {
          disabled: mt || !Lt,
          className: "SchematicUploadButton",
          onClick: () => {
            !mt && Lt && pt(Lt)
          },
          children: mt ? ht("worldBuilder:fileTooBig", {
            maxSizeKb: Ot.xd
          }) : ht("worldBuilder:upload")
        })]
      })
    }

    function qt(tt) {
      let {
        ownedSchematics: pt,
        onClose: ht,
        onChosenPreset: Lt,
        onChosenFile: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)();
      return (0, Kt.jsxs)(Kt.Fragment, {
        children: [(0, Kt.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: At("worldBuilder:loadSchematic")
        }), (0, Kt.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: At("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Kt.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Kt.jsx)(bt.b, {
            schematics: pt,
            onSchematicPicked: tt => {
              Lt(tt.schematicId), ht()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Kt.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: At("worldBuilder:uploadNewSchematic")
        }), (0, Kt.jsx)(it, {
          onFilePicked: async tt => {
            try {
              await Rt(tt)
            } catch (pt) {
              console.warn("Schematic upload failed", pt)
            } finally {
              ht()
            }
          }
        })]
      })
    }
    var ot = ht(7258),
      It = ht(2084),
      Qt = ht(6176),
      Yt = ht(417);

    function Bt(tt) {
      var pt;
      let {
        ownedSchematics: ht,
        onClose: Lt,
        onChosenEdit: Rt,
        onChosenNew: At,
        onChosenDownload: Ut
      } = tt;
      const {
        t: Gt
      } = (0, rt.A)(), [et, mt] = (0, kt.useState)("choose"), [Ot, ft] = (0, kt.useState)(null), [it, qt] = (0, kt.useState)(null);
      return (0, Kt.jsxs)(Kt.Fragment, {
        children: [(0, Kt.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Gt("worldBuilder:saveSchematic")
        }), "choose" === et && (0, Kt.jsxs)(Kt.Fragment, {
          children: [(0, Kt.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Gt("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Kt.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Kt.jsx)(bt.b, {
              schematics: ht,
              onSchematicPicked: tt => {
                ft(tt.schematicId), qt("existing"), mt("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Kt.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Gt("general:otherOptions")
          }), (0, Kt.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Kt.jsx)(Tt.m, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                qt("new"), mt("save")
              },
              children: Gt("worldBuilder:saveAsNewSchematic")
            }), (0, Kt.jsx)(Tt.e, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                qt("file"), mt("save")
              },
              children: Gt("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== et && (0, Kt.jsx)(Dt, {
          type: it,
          ownedSchematics: ht,
          onSubmit: (tt, pt, ht) => {
            "file" === it ? Ut(pt, tt) : "new" === it ? At(pt, ht, tt) : Rt(Ot, pt, ht, tt), Lt()
          },
          onBack: () => {
            mt("choose")
          },
          prepopName: "existing" === it ? null === (pt = ht.find((tt => tt.schematicId === Ot))) || void 0 === pt ? void 0 : pt.name : null
        })]
      })
    }

    function Dt(tt) {
      let {
        type: pt,
        prepopName: ht,
        ownedSchematics: Lt,
        onSubmit: Rt,
        onBack: At
      } = tt;
      const {
        t: bt
      } = (0, rt.A)(), [Ut, Gt] = (0, kt.useState)(""), [mt, Ot] = (0, kt.useState)(""), [ft, it] = (0, kt.useState)(null), [qt, ot] = (0, kt.useState)(!0), Bt = tt => {
        var Rt;
        tt = null !== (Rt = tt) && void 0 !== Rt ? Rt : Ut;
        const At = (0, Yt.ob)(tt, "new" === pt || "existing" === pt && tt !== ht);
        return At ? (it(bt(At.translationKey, At.params)), !1) : "new" === pt && Lt.find((pt => pt.name === tt)) ? (it(bt("worldBuilder:schematicAlreadyExists")), !1) : (it(null), !0)
      };
      return (0, Kt.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Kt.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: bt("general:name")
        }), (0, Kt.jsx)(It.b, {
          className: et()("SaveSchematicName", {
            Error: ft
          }),
          forcedText: ht,
          onValueChange: tt => {
            Gt(tt), Bt(tt)
          },
          placeholderText: bt("worldBuilder:schematicNamePlaceholder"),
          maxLength: Yt.ib
        }), (0, Kt.jsx)("h2", {
          className: et()("SaveSchematicError", {
            Hidden: !ft
          }),
          children: ft
        }), (0, Kt.jsx)("h2", {
          className: et()("SchematicPopupSubtitle", {
            Hidden: "file" === pt
          }),
          children: bt("general:description")
        }), (0, Kt.jsx)(It.b, {
          className: et()("SaveSchematicDescription", {
            Hidden: "file" === pt
          }),
          onValueChange: Ot,
          placeholderText: bt("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Yt.fb,
          useTextarea: !0
        }), (0, Kt.jsxs)("div", {
          className: et()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === pt
          }),
          children: [(0, Kt.jsx)(Qt.d, {
            checked: qt,
            onChange: tt => {
              ot(tt.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Kt.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: bt("existing" === pt ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === pt && (0, Kt.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: bt("worldBuilder:lobbyCodeWarning")
        }), (0, Kt.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Kt.jsx)(Tt.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              Bt() && Rt(qt, Ut, mt)
            },
            children: bt("file" === pt ? "general:download" : "general:save")
          }), (0, Kt.jsx)(Tt.J, {
            className: "SaveSchematicButton",
            onClick: At,
            children: bt("general:cancel")
          })]
        })]
      })
    }
    var Mt = ht(1429),
      Ct = ht(2169),
      jt = ht(40953),
      lt = ht(1348);

    function Xt(tt, pt) {
      if ("devDownloadJson" !== tt) ! function(tt, pt) {
        const ht = Mt.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, At.d)().websocketUrl);
        let Ut = !1;
        const Gt = async (tt, pt) => {
          if (Ut) return;
          Ut = !0;
          const {
            gameNameWithVariation: Lt,
            lobbyName: bt
          } = (0, At.d)(), Gt = {
            gameNameWithVariation: Lt,
            lobbyName: bt
          };
          return await (0, lt.postJsonWithMetricsCookiesAndJsonResponse)(`${ht}/schematic/${tt}`, Rt.A[tt].toBuffer({
            ...Gt,
            ...pt
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === tt) ! function(tt) {
          let {
            ownedSchematics: pt,
            onChosenDownload: ht,
            onChosenEdit: Lt,
            onChosenNew: Rt,
            onClose: At
          } = tt;
          mt.NotificationProvider.showCustomPopup({
            body: tt => (0, Kt.jsx)(Bt, {
              ownedSchematics: pt,
              onChosenDownload: ht,
              onChosenEdit: Lt,
              onChosenNew: Rt,
              onClose: tt
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: At,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: pt,
          onChosenDownload: (tt, pt) => {
            Gt("download-schematic", {
              name: tt,
              includeLobbyCode: pt
            }).then((pt => {
              let {
                buffer: {
                  data: ht
                }
              } = pt;
              const Rt = Lt.Um.from(ht);
              (0, Ct.downloadBlob)(new Blob([Rt], {
                type: "application/octet-stream"
              }), `${tt}.bloxdschem`)
            }))
          },
          onClose: () => {
            Gt("cancel", {})
          },
          onChosenEdit: (tt, pt, ht, Lt) => {
            Gt("save-to-profile", {
              schematicId: tt,
              name: pt,
              description: ht,
              includeLobbyCode: Lt
            })
          },
          onChosenNew: (tt, pt, ht) => {
            Gt("save-to-profile", {
              schematicId: null,
              name: tt,
              description: pt,
              includeLobbyCode: ht
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === tt) ! function(tt) {
          let {
            ownedSchematics: pt,
            onChosenFile: ht,
            onChosenPreset: Lt,
            onClose: Rt
          } = tt;
          mt.NotificationProvider.showCustomPopup({
            body: tt => (0, Kt.jsx)(qt, {
              ownedSchematics: pt,
              onChosenFile: ht,
              onChosenPreset: Lt,
              onClose: tt
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Rt,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: pt,
          onChosenFile: async tt => {
            const pt = Lt.Um.from(await tt.arrayBuffer()),
              {
                gameNameWithVariation: bt,
                lobbyName: Ut
              } = (0, At.d)();
            await (0, lt.postBinaryWithMetricsCookiesAndCustomResponse)(`${ht}/schematic/upload-schematic`, Rt.A["upload-schematic"].toBuffer({
              gameNameWithVariation: bt,
              lobbyName: Ut,
              schematic: pt
            }), {
              retries: 1
            }, lt.HttpPayloadType.json)
          },
          onChosenPreset: tt => {
            Gt("load-from-profile", {
              schematicId: tt
            })
          },
          onClose: () => {
            Gt("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === tt)(0, bt.c)({
          ownedSchematics: Array.isArray(pt) ? pt : pt.schematics,
          currentWorldSchematicId: Array.isArray(pt) ? null : pt.currentWorldSchematicId,
          onClose: () => {
            Gt("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === tt) {
          var et;
          const tt = null !== (et = pt.schematic) && void 0 !== et ? et : pt;
          (0, ot.j)({
            schematic: tt,
            inSourceWorld: tt.schematicId === pt.currentWorldSchematicId,
            presetGameCategory: (0, jt.m)(),
            onClose: () => {
              Gt("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${tt}`)
      }(tt, pt);
      else {
        const tt = JSON.stringify(pt.data, null, 2);
        (0, Ct.downloadBlob)(new Blob([tt], {
          type: "application/json"
        }), pt.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);