export const id = 248;
export const ids = [248];
export const modules = {
  37746: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      d: () => pt
    });
    var dt = bt(44),
      qt = bt(1461),
      Kt = bt(1204),
      Wt = bt(1427),
      Dt = bt(4743),
      Qt = bt(5714),
      Ct = bt(1317);

    function Jt(tt) {
      let {
        loading: jt,
        schematics: bt,
        onSchematicPicked: dt,
        selectedSchematicIdList: qt = [],
        disableAutoExport: Qt
      } = tt;
      const {
        t: Jt
      } = (0, Kt.J)();
      return (0, Ct.jsxs)("div", {
        className: "SchematicList",
        children: [jt && (0, Ct.jsx)(Wt.b, {}), !jt && 0 === bt.length && (0, Ct.jsx)("div", {
          className: "NoSchematicsText",
          children: Jt("worldBuilder:noSavedSchematic")
        }), !jt && bt.map((tt => (0, Ct.jsx)(Dt.d, {
          source: {
            type: "schematic",
            schematic: tt
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            dt(tt)
          },
          isSelected: qt.includes(tt.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: tt.isAutoExported && Qt,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, tt.schematicId)))]
      })
    }

    function Vt(tt) {
      let {
        ownedSchematics: jt,
        currentWorldSchematicId: bt,
        onClose: qt
      } = tt;
      const {
        t: Wt
      } = (0, Kt.J)(), [Dt, Vt] = (0, dt.useState)(null);
      return (0, Ct.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Dt && (0, Ct.jsxs)(Ct.Fragment, {
          children: [(0, Ct.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Wt("worldBuilder:schematicList")
          }), (0, Ct.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Wt("worldBuilder:clickSchematicForOptions")
          }), (0, Ct.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ct.jsx)(Jt, {
              loading: !1,
              schematics: jt,
              onSchematicPicked: tt => {
                Vt(tt)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Dt && (0, Ct.jsx)(Qt.j, {
          schematic: Dt,
          inSourceWorld: Dt.schematicId === bt,
          onSchematicUpdate: tt => {
            Vt(tt)
          },
          onClose: () => {
            Vt(null), qt()
          }
        })]
      })
    }

    function pt(tt) {
      let {
        ownedSchematics: jt,
        currentWorldSchematicId: bt,
        onClose: dt
      } = tt;
      qt.NotificationProvider.showCustomPopup({
        body: tt => (0, Ct.jsx)(Vt, {
          ownedSchematics: jt,
          currentWorldSchematicId: bt,
          onClose: tt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dt,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  54106: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      runClientGameMessage: () => Mt
    });
    var dt = bt(2451),
      qt = bt(2470),
      Kt = bt(1403),
      Wt = bt(37746),
      Dt = bt(5888),
      Qt = bt(1116),
      Ct = bt.n(Qt),
      Jt = bt(44),
      Vt = bt(1461),
      pt = bt(1545),
      It = bt(348),
      Tt = bt(1204),
      nt = bt(1434),
      ot = bt(1317);

    function rt(tt) {
      let {
        onFilePicked: jt
      } = tt;
      const {
        t: bt
      } = (0, Tt.J)(), [dt, qt] = (0, Jt.useState)(null), {
        getRootProps: Kt,
        getInputProps: Wt,
        isDragActive: Qt
      } = (0, Dt.b)({
        onDrop: tt => {
          tt.length > 0 && qt(tt[0])
        },
        useFsAccessApi: !1
      }), Vt = dt && dt.size > 1024 * It.gd;
      return (0, ot.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, ot.jsxs)("div", {
          ...Kt({
            className: Ct()("SchematicUpload", {
              ActiveDrag: Qt
            })
          }),
          children: [(0, ot.jsx)("input", {
            ...Wt({
              accept: ".bloxdschem"
            })
          }), !Qt && dt ? (0, ot.jsxs)(ot.Fragment, {
            children: [(0, ot.jsx)("div", {
              className: Ct()("SchematicUploadIcon", "Active", {
                TooBig: Vt
              }),
              children: (0, ot.jsx)(nt.d, {
                name: "file-lines"
              })
            }), (0, ot.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: dt.name
            })]
          }) : (0, ot.jsxs)(ot.Fragment, {
            children: [(0, ot.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, ot.jsx)(nt.d, {
                name: "up-from-bracket"
              })
            }), (0, ot.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: bt("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, ot.jsx)(pt.q, {
          disabled: Vt || !dt,
          className: "SchematicUploadButton",
          onClick: () => {
            !Vt && dt && jt(dt)
          },
          children: Vt ? bt("worldBuilder:fileTooBig", {
            maxSizeKb: It.gd
          }) : bt("worldBuilder:upload")
        })]
      })
    }

    function it(tt) {
      let {
        ownedSchematics: jt,
        onClose: bt,
        onChosenPreset: dt,
        onChosenFile: qt
      } = tt;
      const {
        t: Kt
      } = (0, Tt.J)();
      return (0, ot.jsxs)(ot.Fragment, {
        children: [(0, ot.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Kt("worldBuilder:loadSchematic")
        }), (0, ot.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Kt("worldBuilder:chooseOneOfYourSchematics")
        }), (0, ot.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, ot.jsx)(Wt.b, {
            schematics: jt,
            onSchematicPicked: tt => {
              dt(tt.schematicId), bt()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, ot.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Kt("worldBuilder:uploadNewSchematic")
        }), (0, ot.jsx)(rt, {
          onFilePicked: async tt => {
            try {
              await qt(tt)
            } catch (jt) {
              console.warn("Schematic upload failed", jt)
            } finally {
              bt()
            }
          }
        })]
      })
    }
    var Rt = bt(5714),
      zt = bt(1814),
      lt = bt(5088),
      Bt = bt(1246);

    function Yt(tt) {
      var jt;
      let {
        ownedSchematics: bt,
        onClose: dt,
        onChosenEdit: qt,
        onChosenNew: Kt,
        onChosenDownload: Dt
      } = tt;
      const {
        t: Qt
      } = (0, Tt.J)(), [Ct, Vt] = (0, Jt.useState)("choose"), [It, nt] = (0, Jt.useState)(null), [rt, it] = (0, Jt.useState)(null);
      return (0, ot.jsxs)(ot.Fragment, {
        children: [(0, ot.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Qt("worldBuilder:saveSchematic")
        }), "choose" === Ct && (0, ot.jsxs)(ot.Fragment, {
          children: [(0, ot.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Qt("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, ot.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, ot.jsx)(Wt.b, {
              schematics: bt,
              onSchematicPicked: tt => {
                nt(tt.schematicId), it("existing"), Vt("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, ot.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Qt("general:otherOptions")
          }), (0, ot.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, ot.jsx)(pt.q, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                it("new"), Vt("save")
              },
              children: Qt("worldBuilder:saveAsNewSchematic")
            }), (0, ot.jsx)(pt.f, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                it("file"), Vt("save")
              },
              children: Qt("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== Ct && (0, ot.jsx)(Nt, {
          type: rt,
          ownedSchematics: bt,
          onSubmit: (tt, jt, bt) => {
            "file" === rt ? Dt(jt, tt) : "new" === rt ? Kt(jt, bt, tt) : qt(It, jt, bt, tt), dt()
          },
          onBack: () => {
            Vt("choose")
          },
          prepopName: "existing" === rt ? null === (jt = bt.find((tt => tt.schematicId === It))) || void 0 === jt ? void 0 : jt.name : null
        })]
      })
    }

    function Nt(tt) {
      let {
        type: jt,
        prepopName: bt,
        ownedSchematics: dt,
        onSubmit: qt,
        onBack: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Tt.J)(), [Dt, Qt] = (0, Jt.useState)(""), [Vt, It] = (0, Jt.useState)(""), [nt, rt] = (0, Jt.useState)(null), [it, Rt] = (0, Jt.useState)(!0), Yt = tt => {
        var qt;
        tt = null !== (qt = tt) && void 0 !== qt ? qt : Dt;
        const Kt = (0, Bt.sb)(tt, "new" === jt || "existing" === jt && tt !== bt);
        return Kt ? (rt(Wt(Kt.translationKey, Kt.params)), !1) : "new" === jt && dt.find((jt => jt.name === tt)) ? (rt(Wt("worldBuilder:schematicAlreadyExists")), !1) : (rt(null), !0)
      };
      return (0, ot.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, ot.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Wt("general:name")
        }), (0, ot.jsx)(zt.c, {
          className: Ct()("SaveSchematicName", {
            Error: nt
          }),
          forcedText: bt,
          onValueChange: tt => {
            Qt(tt), Yt(tt)
          },
          placeholderText: Wt("worldBuilder:schematicNamePlaceholder"),
          maxLength: Bt.kb
        }), (0, ot.jsx)("h2", {
          className: Ct()("SaveSchematicError", {
            Hidden: !nt
          }),
          children: nt
        }), (0, ot.jsx)("h2", {
          className: Ct()("SchematicPopupSubtitle", {
            Hidden: "file" === jt
          }),
          children: Wt("general:description")
        }), (0, ot.jsx)(zt.c, {
          className: Ct()("SaveSchematicDescription", {
            Hidden: "file" === jt
          }),
          onValueChange: It,
          placeholderText: Wt("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Bt.ib,
          useTextarea: !0
        }), (0, ot.jsxs)("div", {
          className: Ct()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === jt
          }),
          children: [(0, ot.jsx)(lt.e, {
            checked: it,
            onChange: tt => {
              Rt(tt.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, ot.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Wt("existing" === jt ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === jt && (0, ot.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Wt("worldBuilder:lobbyCodeWarning")
        }), (0, ot.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, ot.jsx)(pt.q, {
            className: "SaveSchematicButton",
            onClick: () => {
              Yt() && qt(it, Dt, Vt)
            },
            children: Wt("file" === jt ? "general:download" : "general:save")
          }), (0, ot.jsx)(pt.H, {
            className: "SaveSchematicButton",
            onClick: Kt,
            children: Wt("general:cancel")
          })]
        })]
      })
    }
    var vt = bt(1215),
      Ot = bt(1880),
      St = bt(1145);

    function Mt(tt, jt) {
      if ("devDownloadJson" !== tt) ! function(tt, jt) {
        const bt = vt.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Kt.e)().websocketUrl);
        let Dt = !1;
        const Qt = async (tt, jt) => {
          if (Dt) return;
          Dt = !0;
          const {
            gameNameWithVariation: dt,
            lobbyName: Wt
          } = (0, Kt.e)(), Qt = {
            gameNameWithVariation: dt,
            lobbyName: Wt
          };
          return await (0, St.postJsonWithMetricsCookiesAndJsonResponse)(`${bt}/schematic/${tt}`, qt.B[tt].toBuffer({
            ...Qt,
            ...jt
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === tt) ! function(tt) {
          let {
            ownedSchematics: jt,
            onChosenDownload: bt,
            onChosenEdit: dt,
            onChosenNew: qt,
            onClose: Kt
          } = tt;
          Vt.NotificationProvider.showCustomPopup({
            body: tt => (0, ot.jsx)(Yt, {
              ownedSchematics: jt,
              onChosenDownload: bt,
              onChosenEdit: dt,
              onChosenNew: qt,
              onClose: tt
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Kt,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: jt,
          onChosenDownload: (tt, jt) => {
            Qt("download-schematic", {
              name: tt,
              includeLobbyCode: jt
            }).then((jt => {
              let {
                buffer: {
                  data: bt
                }
              } = jt;
              const qt = dt.fC.from(bt);
              (0, Ot.downloadBlob)(new Blob([qt], {
                type: "application/octet-stream"
              }), `${tt}.bloxdschem`)
            }))
          },
          onClose: () => {
            Qt("cancel", {})
          },
          onChosenEdit: (tt, jt, bt, dt) => {
            Qt("save-to-profile", {
              schematicId: tt,
              name: jt,
              description: bt,
              includeLobbyCode: dt
            })
          },
          onChosenNew: (tt, jt, bt) => {
            Qt("save-to-profile", {
              schematicId: null,
              name: tt,
              description: jt,
              includeLobbyCode: bt
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === tt) ! function(tt) {
          let {
            ownedSchematics: jt,
            onChosenFile: bt,
            onChosenPreset: dt,
            onClose: qt
          } = tt;
          Vt.NotificationProvider.showCustomPopup({
            body: tt => (0, ot.jsx)(it, {
              ownedSchematics: jt,
              onChosenFile: bt,
              onChosenPreset: dt,
              onClose: tt
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: qt,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: jt,
          onChosenFile: async tt => {
            const jt = dt.fC.from(await tt.arrayBuffer()),
              {
                gameNameWithVariation: Wt,
                lobbyName: Dt
              } = (0, Kt.e)();
            await (0, St.postBinaryWithMetricsCookiesAndCustomResponse)(`${bt}/schematic/upload-schematic`, qt.B["upload-schematic"].toBuffer({
              gameNameWithVariation: Wt,
              lobbyName: Dt,
              schematic: jt
            }), {
              retries: 1
            }, St.HttpPayloadType.json)
          },
          onChosenPreset: tt => {
            Qt("load-from-profile", {
              schematicId: tt
            })
          },
          onClose: () => {
            Qt("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === tt)(0, Wt.d)({
          ownedSchematics: Array.isArray(jt) ? jt : jt.schematics,
          currentWorldSchematicId: Array.isArray(jt) ? null : jt.currentWorldSchematicId,
          onClose: () => {
            Qt("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === tt) {
          var Ct;
          const tt = null !== (Ct = jt.schematic) && void 0 !== Ct ? Ct : jt;
          (0, Rt.m)({
            schematic: tt,
            inSourceWorld: tt.schematicId === jt.currentWorldSchematicId,
            onClose: () => {
              Qt("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${tt}`)
      }(tt, jt);
      else {
        const tt = JSON.stringify(jt.data, null, 2);
        (0, Ot.downloadBlob)(new Blob([tt], {
          type: "application/json"
        }), jt.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);