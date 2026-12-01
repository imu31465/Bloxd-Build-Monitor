export const id = 263;
export const ids = [263];
export const modules = {
  38790: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      e: () => ke
    });
    var Be = Pe(59),
      fe = Pe(1605),
      Ee = Pe(1355),
      Ne = Pe(1576),
      Qe = Pe(4952),
      Fe = Pe(6085),
      ge = Pe(1456);

    function Ue(ee) {
      let {
        loading: Me,
        schematics: Pe,
        onSchematicPicked: Be,
        selectedSchematicIdList: fe = [],
        disableAutoExport: Fe
      } = ee;
      const {
        t: Ue
      } = (0, Ee.A)();
      return (0, ge.jsxs)("div", {
        className: "SchematicList",
        children: [Me && (0, ge.jsx)(Ne.d, {}), !Me && 0 === Pe.length && (0, ge.jsx)("div", {
          className: "NoSchematicsText",
          children: Ue("worldBuilder:noSavedSchematic")
        }), !Me && Pe.map((ee => (0, ge.jsx)(Qe.h, {
          source: {
            type: "schematic",
            schematic: ee
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Be(ee)
          },
          isSelected: fe.includes(ee.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ee.isAutoExported && Fe,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ee.schematicId)))]
      })
    }

    function Ke(ee) {
      let {
        ownedSchematics: Me,
        currentWorldSchematicId: Pe,
        onClose: fe
      } = ee;
      const {
        t: Ne
      } = (0, Ee.A)(), [Qe, Ke] = (0, Be.useState)(null);
      return (0, ge.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Qe && (0, ge.jsxs)(ge.Fragment, {
          children: [(0, ge.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Ne("worldBuilder:schematicList")
          }), (0, ge.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ne("worldBuilder:clickSchematicForOptions")
          }), (0, ge.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, ge.jsx)(Ue, {
              loading: !1,
              schematics: Me,
              onSchematicPicked: ee => {
                Ke(ee)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== Qe && (0, ge.jsx)(Fe.j, {
          schematic: Qe,
          inSourceWorld: Qe.schematicId === Pe,
          onSchematicUpdate: ee => {
            Ke(ee)
          },
          onClose: () => {
            Ke(null), fe()
          }
        })]
      })
    }

    function ke(ee) {
      let {
        ownedSchematics: Me,
        currentWorldSchematicId: Pe,
        onClose: Be
      } = ee;
      fe.NotificationProvider.showCustomPopup({
        body: ee => (0, ge.jsx)(Ke, {
          ownedSchematics: Me,
          currentWorldSchematicId: Pe,
          onClose: ee
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Be,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  55165: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      runClientGameMessage: () => oe
    });
    var Be = Pe(2662),
      fe = Pe(2680),
      Ee = Pe(1551),
      Ne = Pe(38790),
      Qe = Pe(6122),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(59),
      Ke = Pe(1605),
      ke = Pe(1702),
      ie = Pe(349),
      de = Pe(1355),
      me = Pe(1585),
      Oe = Pe(1456);

    function Re(ee) {
      let {
        onFilePicked: Me
      } = ee;
      const {
        t: Pe
      } = (0, de.A)(), [Be, fe] = (0, Ue.useState)(null), {
        getRootProps: Ee,
        getInputProps: Ne,
        isDragActive: Fe
      } = (0, Qe.e)({
        onDrop: ee => {
          ee.length > 0 && fe(ee[0])
        },
        useFsAccessApi: !1
      }), Ke = Be && Be.size > 1024 * ie.bd;
      return (0, Oe.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Oe.jsxs)("div", {
          ...Ee({
            className: ge()("SchematicUpload", {
              ActiveDrag: Fe
            })
          }),
          children: [(0, Oe.jsx)("input", {
            ...Ne({
              accept: ".bloxdschem"
            })
          }), !Fe && Be ? (0, Oe.jsxs)(Oe.Fragment, {
            children: [(0, Oe.jsx)("div", {
              className: ge()("SchematicUploadIcon", "Active", {
                TooBig: Ke
              }),
              children: (0, Oe.jsx)(me.c, {
                name: "file-lines"
              })
            }), (0, Oe.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Be.name
            })]
          }) : (0, Oe.jsxs)(Oe.Fragment, {
            children: [(0, Oe.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Oe.jsx)(me.c, {
                name: "up-from-bracket"
              })
            }), (0, Oe.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Pe("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Oe.jsx)(ke.o, {
          disabled: Ke || !Be,
          className: "SchematicUploadButton",
          onClick: () => {
            !Ke && Be && Me(Be)
          },
          children: Ke ? Pe("worldBuilder:fileTooBig", {
            maxSizeKb: ie.bd
          }) : Pe("worldBuilder:upload")
        })]
      })
    }

    function ue(ee) {
      let {
        ownedSchematics: Me,
        onClose: Pe,
        onChosenPreset: Be,
        onChosenFile: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)();
      return (0, Oe.jsxs)(Oe.Fragment, {
        children: [(0, Oe.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ee("worldBuilder:loadSchematic")
        }), (0, Oe.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ee("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Oe.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Oe.jsx)(Ne.c, {
            schematics: Me,
            onSchematicPicked: ee => {
              Be(ee.schematicId), Pe()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Oe.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ee("worldBuilder:uploadNewSchematic")
        }), (0, Oe.jsx)(Re, {
          onFilePicked: async ee => {
            try {
              await fe(ee)
            } catch (Me) {
              console.warn("Schematic upload failed", Me)
            } finally {
              Pe()
            }
          }
        })]
      })
    }
    var Ze = Pe(6085),
      Se = Pe(1951),
      re = Pe(5298),
      Ie = Pe(1394);

    function De(ee) {
      var Me;
      let {
        ownedSchematics: Pe,
        onClose: Be,
        onChosenEdit: fe,
        onChosenNew: Ee,
        onChosenDownload: Qe
      } = ee;
      const {
        t: Fe
      } = (0, de.A)(), [ge, Ke] = (0, Ue.useState)("choose"), [ie, me] = (0, Ue.useState)(null), [Re, ue] = (0, Ue.useState)(null);
      return (0, Oe.jsxs)(Oe.Fragment, {
        children: [(0, Oe.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Fe("worldBuilder:saveSchematic")
        }), "choose" === ge && (0, Oe.jsxs)(Oe.Fragment, {
          children: [(0, Oe.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Fe("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Oe.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Oe.jsx)(Ne.c, {
              schematics: Pe,
              onSchematicPicked: ee => {
                me(ee.schematicId), ue("existing"), Ke("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Oe.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Fe("general:otherOptions")
          }), (0, Oe.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Oe.jsx)(ke.o, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ue("new"), Ke("save")
              },
              children: Fe("worldBuilder:saveAsNewSchematic")
            }), (0, Oe.jsx)(ke.h, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                ue("file"), Ke("save")
              },
              children: Fe("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== ge && (0, Oe.jsx)(be, {
          type: Re,
          ownedSchematics: Pe,
          onSubmit: (ee, Me, Pe) => {
            "file" === Re ? Qe(Me, ee) : "new" === Re ? Ee(Me, Pe, ee) : fe(ie, Me, Pe, ee), Be()
          },
          onBack: () => {
            Ke("choose")
          },
          prepopName: "existing" === Re ? null === (Me = Pe.find((ee => ee.schematicId === ie))) || void 0 === Me ? void 0 : Me.name : null
        })]
      })
    }

    function be(ee) {
      let {
        type: Me,
        prepopName: Pe,
        ownedSchematics: Be,
        onSubmit: fe,
        onBack: Ee
      } = ee;
      const {
        t: Ne
      } = (0, de.A)(), [Qe, Fe] = (0, Ue.useState)(""), [Ke, ie] = (0, Ue.useState)(""), [me, Re] = (0, Ue.useState)(null), [ue, Ze] = (0, Ue.useState)(!0), De = ee => {
        var fe;
        ee = null !== (fe = ee) && void 0 !== fe ? fe : Qe;
        const Ee = (0, Ie.xb)(ee, "new" === Me || "existing" === Me && ee !== Pe);
        return Ee ? (Re(Ne(Ee.translationKey, Ee.params)), !1) : "new" === Me && Be.find((Me => Me.name === ee)) ? (Re(Ne("worldBuilder:schematicAlreadyExists")), !1) : (Re(null), !0)
      };
      return (0, Oe.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Oe.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ne("general:name")
        }), (0, Oe.jsx)(Se.d, {
          className: ge()("SaveSchematicName", {
            Error: me
          }),
          forcedText: Pe,
          onValueChange: ee => {
            Fe(ee), De(ee)
          },
          placeholderText: Ne("worldBuilder:schematicNamePlaceholder"),
          maxLength: Ie.kb
        }), (0, Oe.jsx)("h2", {
          className: ge()("SaveSchematicError", {
            Hidden: !me
          }),
          children: me
        }), (0, Oe.jsx)("h2", {
          className: ge()("SchematicPopupSubtitle", {
            Hidden: "file" === Me
          }),
          children: Ne("general:description")
        }), (0, Oe.jsx)(Se.d, {
          className: ge()("SaveSchematicDescription", {
            Hidden: "file" === Me
          }),
          onValueChange: ie,
          placeholderText: Ne("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Ie.ib,
          useTextarea: !0
        }), (0, Oe.jsxs)("div", {
          className: ge()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Me
          }),
          children: [(0, Oe.jsx)(re.b, {
            checked: ue,
            onChange: ee => {
              Ze(ee.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Oe.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Ne("existing" === Me ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Me && (0, Oe.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Ne("worldBuilder:lobbyCodeWarning")
        }), (0, Oe.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Oe.jsx)(ke.o, {
            className: "SaveSchematicButton",
            onClick: () => {
              De() && fe(ue, Qe, Ke)
            },
            children: Ne("file" === Me ? "general:download" : "general:save")
          }), (0, Oe.jsx)(ke.K, {
            className: "SaveSchematicButton",
            onClick: Ee,
            children: Ne("general:cancel")
          })]
        })]
      })
    }
    var ve = Pe(1363),
      ne = Pe(2034),
      Ae = Pe(39303),
      ae = Pe(1276);

    function oe(ee, Me) {
      if ("devDownloadJson" !== ee) ! function(ee, Me) {
        const Pe = ve.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Ee.c)().websocketUrl);
        let Qe = !1;
        const Fe = async (ee, Me) => {
          if (Qe) return;
          Qe = !0;
          const {
            gameNameWithVariation: Be,
            lobbyName: Ne
          } = (0, Ee.c)(), Fe = {
            gameNameWithVariation: Be,
            lobbyName: Ne
          };
          return await (0, ae.postJsonWithMetricsCookiesAndJsonResponse)(`${Pe}/schematic/${ee}`, fe.C[ee].toBuffer({
            ...Fe,
            ...Me
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ee) ! function(ee) {
          let {
            ownedSchematics: Me,
            onChosenDownload: Pe,
            onChosenEdit: Be,
            onChosenNew: fe,
            onClose: Ee
          } = ee;
          Ke.NotificationProvider.showCustomPopup({
            body: ee => (0, Oe.jsx)(De, {
              ownedSchematics: Me,
              onChosenDownload: Pe,
              onChosenEdit: Be,
              onChosenNew: fe,
              onClose: ee
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Ee,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Me,
          onChosenDownload: (ee, Me) => {
            Fe("download-schematic", {
              name: ee,
              includeLobbyCode: Me
            }).then((Me => {
              let {
                buffer: {
                  data: Pe
                }
              } = Me;
              const fe = Be.jU.from(Pe);
              (0, ne.downloadBlob)(new Blob([fe], {
                type: "application/octet-stream"
              }), `${ee}.bloxdschem`)
            }))
          },
          onClose: () => {
            Fe("cancel", {})
          },
          onChosenEdit: (ee, Me, Pe, Be) => {
            Fe("save-to-profile", {
              schematicId: ee,
              name: Me,
              description: Pe,
              includeLobbyCode: Be
            })
          },
          onChosenNew: (ee, Me, Pe) => {
            Fe("save-to-profile", {
              schematicId: null,
              name: ee,
              description: Me,
              includeLobbyCode: Pe
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ee) ! function(ee) {
          let {
            ownedSchematics: Me,
            onChosenFile: Pe,
            onChosenPreset: Be,
            onClose: fe
          } = ee;
          Ke.NotificationProvider.showCustomPopup({
            body: ee => (0, Oe.jsx)(ue, {
              ownedSchematics: Me,
              onChosenFile: Pe,
              onChosenPreset: Be,
              onClose: ee
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: fe,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Me,
          onChosenFile: async ee => {
            const Me = Be.jU.from(await ee.arrayBuffer()),
              {
                gameNameWithVariation: Ne,
                lobbyName: Qe
              } = (0, Ee.c)();
            await (0, ae.postBinaryWithMetricsCookiesAndCustomResponse)(`${Pe}/schematic/upload-schematic`, fe.C["upload-schematic"].toBuffer({
              gameNameWithVariation: Ne,
              lobbyName: Qe,
              schematic: Me
            }), {
              retries: 1
            }, ae.HttpPayloadType.json)
          },
          onChosenPreset: ee => {
            Fe("load-from-profile", {
              schematicId: ee
            })
          },
          onClose: () => {
            Fe("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ee)(0, Ne.e)({
          ownedSchematics: Array.isArray(Me) ? Me : Me.schematics,
          currentWorldSchematicId: Array.isArray(Me) ? null : Me.currentWorldSchematicId,
          onClose: () => {
            Fe("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ee) {
          var ge;
          const ee = null !== (ge = Me.schematic) && void 0 !== ge ? ge : Me;
          (0, Ze.m)({
            schematic: ee,
            inSourceWorld: ee.schematicId === Me.currentWorldSchematicId,
            presetGameCategory: (0, Ae.i)(),
            onClose: () => {
              Fe("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ee}`)
      }(ee, Me);
      else {
        const ee = JSON.stringify(Me.data, null, 2);
        (0, ne.downloadBlob)(new Blob([ee], {
          type: "application/json"
        }), Me.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);