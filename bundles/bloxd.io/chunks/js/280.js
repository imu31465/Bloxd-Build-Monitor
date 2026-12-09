export const id = 280;
export const ids = [280];
export const modules = {
  39848: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      e: () => ie
    });
    var le = je(69),
      Me = je(1638),
      ae = je(1412),
      Re = je(1782),
      ne = je(5648),
      Ye = je(6961),
      re = je(1515);

    function oe(ee) {
      let {
        loading: Qe,
        schematics: je,
        onSchematicPicked: le,
        selectedSchematicIdList: Me = [],
        disableAutoExport: Ye
      } = ee;
      const {
        t: oe
      } = (0, ae.F)();
      return (0, re.jsxs)("div", {
        className: "SchematicList",
        children: [Qe && (0, re.jsx)(Re.d, {}), !Qe && 0 === je.length && (0, re.jsx)("div", {
          className: "NoSchematicsText",
          children: oe("worldBuilder:noSavedSchematic")
        }), !Qe && je.map((ee => (0, re.jsx)(ne.d, {
          source: {
            type: "schematic",
            schematic: ee
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            le(ee)
          },
          isSelected: Me.includes(ee.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ee.isAutoExported && Ye,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ee.schematicId)))]
      })
    }

    function Ke(ee) {
      let {
        ownedSchematics: Qe,
        currentWorldSchematicId: je,
        onClose: Me
      } = ee;
      const {
        t: Re
      } = (0, ae.F)(), [ne, Ke] = (0, le.useState)(null);
      return (0, re.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ne && (0, re.jsxs)(re.Fragment, {
          children: [(0, re.jsx)("h1", {
            className: "SchematicPopupTitle",
            children: Re("worldBuilder:schematicList")
          }), (0, re.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Re("worldBuilder:clickSchematicForOptions")
          }), (0, re.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, re.jsx)(oe, {
              loading: !1,
              schematics: Qe,
              onSchematicPicked: ee => {
                Ke(ee)
              },
              disableAutoExport: !1
            })
          })]
        }), null !== ne && (0, re.jsx)(Ye.m, {
          schematic: ne,
          inSourceWorld: ne.schematicId === je,
          onSchematicUpdate: ee => {
            Ke(ee)
          },
          onClose: () => {
            Ke(null), Me()
          }
        })]
      })
    }

    function ie(ee) {
      let {
        ownedSchematics: Qe,
        currentWorldSchematicId: je,
        onClose: le
      } = ee;
      Me.NotificationProvider.showCustomPopup({
        body: ee => (0, re.jsx)(Ke, {
          ownedSchematics: Qe,
          currentWorldSchematicId: je,
          onClose: ee
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: le,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  57319: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      runClientGameMessage: () => ze
    });
    var le = je(3054),
      Me = je(3077),
      ae = je(1624),
      Re = je(39848),
      ne = je(7017),
      Ye = je(1315),
      re = je.n(Ye),
      oe = je(69),
      Ke = je(1638),
      ie = je(1768),
      Ae = je(450),
      we = je(1412),
      fe = je(1676),
      Ne = je(1515);

    function Pe(ee) {
      let {
        onFilePicked: Qe
      } = ee;
      const {
        t: je
      } = (0, we.F)(), [le, Me] = (0, oe.useState)(null), {
        getRootProps: ae,
        getInputProps: Re,
        isDragActive: Ye
      } = (0, ne.b)({
        onDrop: ee => {
          ee.length > 0 && Me(ee[0])
        },
        useFsAccessApi: !1
      }), Ke = le && le.size > 1024 * Ae.qd;
      return (0, Ne.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Ne.jsxs)("div", {
          ...ae({
            className: re()("SchematicUpload", {
              ActiveDrag: Ye
            })
          }),
          children: [(0, Ne.jsx)("input", {
            ...Re({
              accept: ".bloxdschem"
            })
          }), !Ye && le ? (0, Ne.jsxs)(Ne.Fragment, {
            children: [(0, Ne.jsx)("div", {
              className: re()("SchematicUploadIcon", "Active", {
                TooBig: Ke
              }),
              children: (0, Ne.jsx)(fe.e, {
                name: "file-lines"
              })
            }), (0, Ne.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: le.name
            })]
          }) : (0, Ne.jsxs)(Ne.Fragment, {
            children: [(0, Ne.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Ne.jsx)(fe.e, {
                name: "up-from-bracket"
              })
            }), (0, Ne.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: je("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Ne.jsx)(ie.t, {
          disabled: Ke || !le,
          className: "SchematicUploadButton",
          onClick: () => {
            !Ke && le && Qe(le)
          },
          children: Ke ? je("worldBuilder:fileTooBig", {
            maxSizeKb: Ae.qd
          }) : je("worldBuilder:upload")
        })]
      })
    }

    function me(ee) {
      let {
        ownedSchematics: Qe,
        onClose: je,
        onChosenPreset: le,
        onChosenFile: Me
      } = ee;
      const {
        t: ae
      } = (0, we.F)();
      return (0, Ne.jsxs)(Ne.Fragment, {
        children: [(0, Ne.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: ae("worldBuilder:loadSchematic")
        }), (0, Ne.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: ae("worldBuilder:chooseOneOfYourSchematics")
        }), (0, Ne.jsx)("div", {
          className: "SchematicPopupSchematicListContainer",
          children: (0, Ne.jsx)(Re.b, {
            schematics: Qe,
            onSchematicPicked: ee => {
              le(ee.schematicId), je()
            },
            loading: !1,
            disableAutoExport: !0
          })
        }), (0, Ne.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: ae("worldBuilder:uploadNewSchematic")
        }), (0, Ne.jsx)(Pe, {
          onFilePicked: async ee => {
            try {
              await Me(ee)
            } catch (Qe) {
              console.warn("Schematic upload failed", Qe)
            } finally {
              je()
            }
          }
        })]
      })
    }
    var pe = je(6961),
      ce = je(2052),
      ve = je(5906),
      Se = je(430);

    function he(ee) {
      var Qe;
      let {
        ownedSchematics: je,
        onClose: le,
        onChosenEdit: Me,
        onChosenNew: ae,
        onChosenDownload: ne
      } = ee;
      const {
        t: Ye
      } = (0, we.F)(), [re, Ke] = (0, oe.useState)("choose"), [Ae, fe] = (0, oe.useState)(null), [Pe, me] = (0, oe.useState)(null);
      return (0, Ne.jsxs)(Ne.Fragment, {
        children: [(0, Ne.jsx)("h1", {
          className: "SchematicPopupTitle",
          children: Ye("worldBuilder:saveSchematic")
        }), "choose" === re && (0, Ne.jsxs)(Ne.Fragment, {
          children: [(0, Ne.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ye("worldBuilder:overwriteOneOfYourSchematics")
          }), (0, Ne.jsx)("div", {
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ne.jsx)(Re.b, {
              schematics: je,
              onSchematicPicked: ee => {
                fe(ee.schematicId), me("existing"), Ke("save")
              },
              loading: !1,
              disableAutoExport: !1
            })
          }), (0, Ne.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Ye("general:otherOptions")
          }), (0, Ne.jsxs)("div", {
            className: "OtherOptions",
            children: [(0, Ne.jsx)(ie.t, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                me("new"), Ke("save")
              },
              children: Ye("worldBuilder:saveAsNewSchematic")
            }), (0, Ne.jsx)(ie.i, {
              className: "ChooseUploadSchematicButton",
              onClick: () => {
                me("file"), Ke("save")
              },
              children: Ye("worldBuilder:downloadSchematic")
            })]
          })]
        }), "choose" !== re && (0, Ne.jsx)(Ge, {
          type: Pe,
          ownedSchematics: je,
          onSubmit: (ee, Qe, je) => {
            "file" === Pe ? ne(Qe, ee) : "new" === Pe ? ae(Qe, je, ee) : Me(Ae, Qe, je, ee), le()
          },
          onBack: () => {
            Ke("choose")
          },
          prepopName: "existing" === Pe ? null === (Qe = je.find((ee => ee.schematicId === Ae))) || void 0 === Qe ? void 0 : Qe.name : null
        })]
      })
    }

    function Ge(ee) {
      let {
        type: Qe,
        prepopName: je,
        ownedSchematics: le,
        onSubmit: Me,
        onBack: ae
      } = ee;
      const {
        t: Re
      } = (0, we.F)(), [ne, Ye] = (0, oe.useState)(""), [Ke, Ae] = (0, oe.useState)(""), [fe, Pe] = (0, oe.useState)(null), [me, pe] = (0, oe.useState)(!0), he = ee => {
        var Me;
        ee = null !== (Me = ee) && void 0 !== Me ? Me : ne;
        const ae = (0, Se.Cb)(ee, "new" === Qe || "existing" === Qe && ee !== je);
        return ae ? (Pe(Re(ae.translationKey, ae.params)), !1) : "new" === Qe && le.find((Qe => Qe.name === ee)) ? (Pe(Re("worldBuilder:schematicAlreadyExists")), !1) : (Pe(null), !0)
      };
      return (0, Ne.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Ne.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Re("general:name")
        }), (0, Ne.jsx)(ce.b, {
          className: re()("SaveSchematicName", {
            Error: fe
          }),
          forcedText: je,
          onValueChange: ee => {
            Ye(ee), he(ee)
          },
          placeholderText: Re("worldBuilder:schematicNamePlaceholder"),
          maxLength: Se.qb
        }), (0, Ne.jsx)("h2", {
          className: re()("SaveSchematicError", {
            Hidden: !fe
          }),
          children: fe
        }), (0, Ne.jsx)("h2", {
          className: re()("SchematicPopupSubtitle", {
            Hidden: "file" === Qe
          }),
          children: Re("general:description")
        }), (0, Ne.jsx)(ce.b, {
          className: re()("SaveSchematicDescription", {
            Hidden: "file" === Qe
          }),
          onValueChange: Ae,
          placeholderText: Re("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Se.ob,
          useTextarea: !0
        }), (0, Ne.jsxs)("div", {
          className: re()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Qe
          }),
          children: [(0, Ne.jsx)(ve.b, {
            checked: me,
            onChange: ee => {
              pe(ee.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Ne.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Re("existing" === Qe ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Qe && (0, Ne.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Re("worldBuilder:lobbyCodeWarning")
        }), (0, Ne.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Ne.jsx)(ie.t, {
            className: "SaveSchematicButton",
            onClick: () => {
              he() && Me(me, ne, Ke)
            },
            children: Re("file" === Qe ? "general:download" : "general:save")
          }), (0, Ne.jsx)(ie.T, {
            className: "SaveSchematicButton",
            onClick: ae,
            children: Re("general:cancel")
          })]
        })]
      })
    }
    var Fe = je(1426),
      ge = je(2119),
      te = je(40615),
      Be = je(1336);

    function ze(ee, Qe) {
      if ("devDownloadJson" !== ee) ! function(ee, Qe) {
        const je = Fe.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, ae.d)().websocketUrl);
        let ne = !1;
        const Ye = async (ee, Qe) => {
          if (ne) return;
          ne = !0;
          const {
            gameNameWithVariation: le,
            lobbyName: Re
          } = (0, ae.d)(), Ye = {
            gameNameWithVariation: le,
            lobbyName: Re
          };
          return await (0, Be.postJsonWithMetricsCookiesAndJsonResponse)(`${je}/schematic/${ee}`, Me.C[ee].toBuffer({
            ...Ye,
            ...Qe
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ee) ! function(ee) {
          let {
            ownedSchematics: Qe,
            onChosenDownload: je,
            onChosenEdit: le,
            onChosenNew: Me,
            onClose: ae
          } = ee;
          Ke.NotificationProvider.showCustomPopup({
            body: ee => (0, Ne.jsx)(he, {
              ownedSchematics: Qe,
              onChosenDownload: je,
              onChosenEdit: le,
              onChosenNew: Me,
              onClose: ee
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: ae,
            unlockPointerKey: "schematicSaverPopup"
          })
        }({
          ownedSchematics: Qe,
          onChosenDownload: (ee, Qe) => {
            Ye("download-schematic", {
              name: ee,
              includeLobbyCode: Qe
            }).then((Qe => {
              let {
                buffer: {
                  data: je
                }
              } = Qe;
              const Me = le.AK.from(je);
              (0, ge.downloadBlob)(new Blob([Me], {
                type: "application/octet-stream"
              }), `${ee}.bloxdschem`)
            }))
          },
          onClose: () => {
            Ye("cancel", {})
          },
          onChosenEdit: (ee, Qe, je, le) => {
            Ye("save-to-profile", {
              schematicId: ee,
              name: Qe,
              description: je,
              includeLobbyCode: le
            })
          },
          onChosenNew: (ee, Qe, je) => {
            Ye("save-to-profile", {
              schematicId: null,
              name: ee,
              description: Qe,
              includeLobbyCode: je
            })
          }
        });
        else if ("Plugin|WorldBuilder|LoadSchematic" === ee) ! function(ee) {
          let {
            ownedSchematics: Qe,
            onChosenFile: je,
            onChosenPreset: le,
            onClose: Me
          } = ee;
          Ke.NotificationProvider.showCustomPopup({
            body: ee => (0, Ne.jsx)(me, {
              ownedSchematics: Qe,
              onChosenFile: je,
              onChosenPreset: le,
              onClose: ee
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Me,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Qe,
          onChosenFile: async ee => {
            const Qe = le.AK.from(await ee.arrayBuffer()),
              {
                gameNameWithVariation: Re,
                lobbyName: ne
              } = (0, ae.d)();
            await (0, Be.postBinaryWithMetricsCookiesAndCustomResponse)(`${je}/schematic/upload-schematic`, Me.C["upload-schematic"].toBuffer({
              gameNameWithVariation: Re,
              lobbyName: ne,
              schematic: Qe
            }), {
              retries: 1
            }, Be.HttpPayloadType.json)
          },
          onChosenPreset: ee => {
            Ye("load-from-profile", {
              schematicId: ee
            })
          },
          onClose: () => {
            Ye("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ee)(0, Re.e)({
          ownedSchematics: Array.isArray(Qe) ? Qe : Qe.schematics,
          currentWorldSchematicId: Array.isArray(Qe) ? null : Qe.currentWorldSchematicId,
          onClose: () => {
            Ye("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ee) {
          var re;
          const ee = null !== (re = Qe.schematic) && void 0 !== re ? re : Qe;
          (0, pe.o)({
            schematic: ee,
            inSourceWorld: ee.schematicId === Qe.currentWorldSchematicId,
            presetGameCategory: (0, te.i)(),
            onClose: () => {
              Ye("cancel", {})
            }
          })
        } else console.error(`Unknown plugin message type ${ee}`)
      }(ee, Qe);
      else {
        const ee = JSON.stringify(Qe.data, null, 2);
        (0, ge.downloadBlob)(new Blob([ee], {
          type: "application/json"
        }), Qe.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);