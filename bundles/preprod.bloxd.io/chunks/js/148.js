export const id = 148;
export const ids = [148];
export const modules = {
  7431: (TT, wT, NT) => {
    var dT = NT(7440);

    function yT() {}

    function rT() {}
    rT.resetWarningCache = yT, TT.exports = function() {
      function TT(TT, wT, NT, yT, rT, xT) {
        if (xT !== dT) {
          var YT = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw YT.name = "Invariant Violation", YT
        }
      }

      function wT() {
        return TT
      }
      TT.isRequired = TT;
      var NT = {
        array: TT,
        bigint: TT,
        bool: TT,
        func: TT,
        number: TT,
        object: TT,
        string: TT,
        symbol: TT,
        any: TT,
        arrayOf: wT,
        element: TT,
        elementType: TT,
        instanceOf: wT,
        node: TT,
        objectOf: wT,
        oneOf: wT,
        oneOfType: wT,
        shape: wT,
        exact: wT,
        checkPropTypes: rT,
        resetWarningCache: yT
      };
      return NT.PropTypes = NT, NT
    }
  },
  7422: (TT, wT, NT) => {
    TT.exports = NT(7431)()
  },
  7440: TT => {
    TT.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  36992: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      d: () => BT
    });
    var dT = NT(78),
      yT = NT(1720),
      rT = NT(1414),
      xT = NT(1842),
      YT = NT(6038),
      GT = NT(7372),
      oT = NT(1501),
      VT = NT(1535),
      hT = NT(1513);

    function mT(TT) {
      let {
        loading: wT,
        schematics: NT,
        onSchematicPicked: dT,
        selectedSchematicIdList: yT = [],
        disableAutoExport: GT
      } = TT;
      const {
        t: oT
      } = (0, rT.G)();
      return (0, hT.jsxs)("div", {
        className: "SchematicList",
        children: [wT && (0, hT.jsx)(xT.b, {}), !wT && 0 === NT.length && (0, hT.jsx)("div", {
          className: "NoSchematicsText",
          children: oT("worldBuilder:noSavedSchematic")
        }), !wT && NT.map((TT => (0, hT.jsx)(YT.g, {
          source: {
            type: "schematic",
            schematic: TT
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            dT(TT)
          },
          isSelected: yT.includes(TT.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: TT.isAutoExported && GT,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, TT.schematicId)))]
      })
    }

    function WT(TT) {
      let {
        ownedSchematics: wT,
        currentWorldSchematicId: NT,
        onClose: yT
      } = TT;
      const {
        t: xT
      } = (0, rT.G)(), [YT, WT] = (0, dT.useState)(null);
      return (0, hT.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === YT && (0, hT.jsxs)(hT.Fragment, {
          children: [(0, hT.jsx)(VT.b, {
            role: "heading",
            "aria-level": 1,
            children: xT("worldBuilder:schematicList")
          }), (0, hT.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, hT.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: xT("worldBuilder:clickSchematicForOptions")
            }), (0, hT.jsx)(oT.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, hT.jsx)(mT, {
                loading: !1,
                schematics: wT,
                onSchematicPicked: TT => {
                  WT(TT)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== YT && (0, hT.jsx)(GT.l, {
          schematic: YT,
          inSourceWorld: YT.schematicId === NT,
          onSchematicUpdate: TT => {
            WT(TT)
          },
          onClose: () => {
            WT(null), yT()
          }
        })]
      })
    }

    function BT(TT) {
      let {
        ownedSchematics: wT,
        currentWorldSchematicId: NT,
        onClose: dT
      } = TT;
      yT.NotificationProvider.showCustomPopup({
        body: TT => (0, hT.jsx)(WT, {
          ownedSchematics: wT,
          currentWorldSchematicId: NT,
          onClose: TT
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dT,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  53748: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      runClientGameMessage: () => zT
    });
    var dT = NT(3263),
      yT = NT(741),
      rT = NT(3301),
      xT = NT(1706),
      YT = NT(36992),
      GT = NT(7414),
      oT = NT(1318),
      VT = NT.n(oT),
      hT = NT(78),
      mT = NT(1720),
      WT = NT(1828),
      BT = NT(433),
      FT = NT(1414),
      RT = NT(1763),
      ST = NT(1501),
      AT = NT(1535),
      DT = NT(1513);

    function MT(TT) {
      let {
        onFilePicked: wT
      } = TT;
      const {
        t: NT
      } = (0, FT.G)(), [dT, yT] = (0, hT.useState)(null), {
        getRootProps: rT,
        getInputProps: xT,
        isDragActive: YT
      } = (0, GT.b)({
        onDrop: TT => {
          TT.length > 0 && yT(TT[0])
        },
        useFsAccessApi: !1
      }), oT = dT && dT.size > 1024 * BT.Tc;
      return (0, DT.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, DT.jsxs)("div", {
          ...rT({
            className: VT()("SchematicUpload", {
              ActiveDrag: YT
            })
          }),
          children: [(0, DT.jsx)("input", {
            ...xT({
              accept: ".bloxdschem"
            })
          }), !YT && dT ? (0, DT.jsxs)(DT.Fragment, {
            children: [(0, DT.jsx)("div", {
              className: VT()("SchematicUploadIcon", "Active", {
                TooBig: oT
              }),
              children: (0, DT.jsx)(RT.d, {
                name: "file-lines"
              })
            }), (0, DT.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: dT.name
            })]
          }) : (0, DT.jsxs)(DT.Fragment, {
            children: [(0, DT.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, DT.jsx)(RT.d, {
                name: "up-from-bracket"
              })
            }), (0, DT.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: NT("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, DT.jsx)(WT.m, {
          disabled: oT || !dT,
          className: "SchematicUploadButton",
          onClick: () => {
            !oT && dT && wT(dT)
          },
          children: oT ? NT("worldBuilder:fileTooBig", {
            maxSizeKb: BT.Tc
          }) : NT("worldBuilder:upload")
        })]
      })
    }

    function uT(TT) {
      let {
        ownedSchematics: wT,
        onClose: NT,
        onChosenPreset: dT,
        onChosenFile: yT
      } = TT;
      const {
        t: rT
      } = (0, FT.G)();
      return (0, DT.jsxs)(DT.Fragment, {
        children: [(0, DT.jsx)(AT.b, {
          role: "heading",
          "aria-level": 1,
          children: rT("worldBuilder:loadSchematic")
        }), (0, DT.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, DT.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: rT("worldBuilder:chooseOneOfYourSchematics")
          }), (0, DT.jsx)(ST.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, DT.jsx)(YT.c, {
              schematics: wT,
              onSchematicPicked: TT => {
                dT(TT.schematicId), NT()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, DT.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: rT("worldBuilder:uploadNewSchematic")
          }), (0, DT.jsx)(MT, {
            onFilePicked: async TT => {
              try {
                await yT(TT)
              } catch (wT) {
                console.warn("Schematic upload failed", wT)
              } finally {
                NT()
              }
            }
          })]
        })]
      })
    }
    var fT = NT(7372),
      kT = NT(2139),
      XT = NT(6327),
      UT = NT(414);

    function lT(TT) {
      var wT;
      let {
        ownedSchematics: NT,
        onClose: dT,
        onChosenEdit: yT,
        onChosenNew: rT,
        onChosenDownload: xT
      } = TT;
      const {
        t: GT
      } = (0, FT.G)(), [oT, VT] = (0, hT.useState)("choose"), [mT, BT] = (0, hT.useState)(null), [RT, MT] = (0, hT.useState)(null);
      return (0, DT.jsxs)(DT.Fragment, {
        children: [(0, DT.jsx)(AT.b, {
          role: "heading",
          "aria-level": 1,
          children: GT("worldBuilder:saveSchematic")
        }), (0, DT.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === oT && (0, DT.jsxs)(DT.Fragment, {
            children: [(0, DT.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: GT("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, DT.jsx)(ST.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, DT.jsx)(YT.c, {
                schematics: NT,
                onSchematicPicked: TT => {
                  BT(TT.schematicId), MT("existing"), VT("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, DT.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: GT("general:otherOptions")
            }), (0, DT.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, DT.jsx)(WT.m, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  MT("new"), VT("save")
                },
                children: GT("worldBuilder:saveAsNewSchematic")
              }), (0, DT.jsx)(WT.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  MT("file"), VT("save")
                },
                children: GT("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== oT && (0, DT.jsx)(bT, {
            type: RT,
            ownedSchematics: NT,
            onSubmit: (TT, wT, NT) => {
              "file" === RT ? xT(wT, TT) : "new" === RT ? rT(wT, NT, TT) : yT(mT, wT, NT, TT), dT()
            },
            onBack: () => {
              VT("choose")
            },
            prepopName: "existing" === RT ? null === (wT = NT.find((TT => TT.schematicId === mT))) || void 0 === wT ? void 0 : wT.name : null
          })]
        })]
      })
    }

    function bT(TT) {
      let {
        type: wT,
        prepopName: NT,
        ownedSchematics: dT,
        onSubmit: yT,
        onBack: rT
      } = TT;
      const {
        t: xT
      } = (0, FT.G)(), [YT, GT] = (0, hT.useState)(""), [oT, mT] = (0, hT.useState)(""), [BT, RT] = (0, hT.useState)(null), [ST, AT] = (0, hT.useState)(!0), MT = TT => {
        var yT;
        TT = null !== (yT = TT) && void 0 !== yT ? yT : YT;
        const rT = (0, UT.ob)(TT, "new" === wT || "existing" === wT && TT !== NT);
        return rT ? (RT(xT(rT.translationKey, rT.params)), !1) : "new" === wT && dT.find((wT => wT.name === TT)) ? (RT(xT("worldBuilder:schematicAlreadyExists")), !1) : (RT(null), !0)
      };
      return (0, DT.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, DT.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: xT("general:name")
        }), (0, DT.jsx)(kT.b, {
          className: VT()("SaveSchematicName", {
            Error: BT
          }),
          forcedText: NT,
          onValueChange: TT => {
            GT(TT), MT(TT)
          },
          placeholderText: xT("worldBuilder:schematicNamePlaceholder"),
          maxLength: UT.eb
        }), (0, DT.jsx)("h2", {
          className: VT()("SaveSchematicError", {
            Hidden: !BT
          }),
          children: BT
        }), (0, DT.jsx)("h2", {
          className: VT()("SchematicPopupSubtitle", {
            Hidden: "file" === wT
          }),
          children: xT("general:description")
        }), (0, DT.jsx)(kT.b, {
          className: VT()("SaveSchematicDescription", {
            Hidden: "file" === wT
          }),
          onValueChange: mT,
          placeholderText: xT("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: UT.db,
          useTextarea: !0
        }), (0, DT.jsxs)("div", {
          className: VT()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === wT
          }),
          children: [(0, DT.jsx)(XT.e, {
            checked: ST,
            onChange: TT => {
              AT(TT.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, DT.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: xT("existing" === wT ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === wT && (0, DT.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: xT("worldBuilder:lobbyCodeWarning")
        }), (0, DT.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, DT.jsx)(WT.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              MT() && yT(ST, YT, oT)
            },
            children: xT("file" === wT ? "general:download" : "general:save")
          }), (0, DT.jsx)(WT.Q, {
            className: "SaveSchematicButton",
            onClick: rT,
            children: xT("general:cancel")
          })]
        })]
      })
    }
    var gT = NT(1876),
      eT = NT(1475),
      LT = NT(1345);
    async function ET(TT) {
      var wT;
      let NT;
      try {
        const wT = await LT.userContextManager.getCurrentUserContext();
        NT = await gT.e.makeSocialApiRequest("/social/get-custom-game-live-counts", wT, {
          schematicId: TT
        })
      } catch (rT) {
        return console.warn("Couldn't count a custom game's players before saving over it", rT), !0
      }
      if (!((null === (wT = NT) || void 0 === wT ? void 0 : wT.players) >= 1)) return !0;
      const dT = function(TT) {
          let {
            lobbies: wT,
            players: NT
          } = TT;
          return wT > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : NT > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(NT),
        yT = (0, FT.o)(eT.f.get().getCurrentLanguageCode(), dT);
      return !0 === await mT.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: dT,
        textOpts: {
          title: {
            lobbies: NT.lobbies.toLocaleString(yT),
            players: NT.players.toLocaleString(yT)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        destructive: !0,
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var iT = NT(2496),
      cT = NT(1424),
      KT = NT(2230),
      jT = NT(40621);
    let PT = null;

    function qT(TT) {
      iT.gameBridge.send("sendChatMessage", {
        BV: `//export ${TT}`,
        channelName: null
      })
    }

    function zT(TT, wT) {
      if ("devDownloadJson" !== TT) ! function(TT, wT) {
        const NT = cT.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, xT.e)().websocketUrl);
        let GT = !1;
        const oT = async (TT, wT) => {
          if (GT) return;
          GT = !0;
          const {
            gameNameWithVariation: dT,
            lobbyName: yT
          } = (0, xT.e)(), YT = {
            gameNameWithVariation: dT,
            lobbyName: yT
          };
          return await (0, LT.postJsonWithMetricsCookiesAndJsonResponse)(`${NT}/schematic/${TT}`, rT.n[TT].toBuffer({
            ...YT,
            ...wT
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === TT) {
          let TT = !1;
          ! function(TT) {
            let {
              ownedSchematics: wT,
              onChosenDownload: NT,
              onChosenEdit: dT,
              onChosenNew: yT,
              onClose: rT
            } = TT;
            mT.NotificationProvider.showCustomPopup({
              body: TT => (0, DT.jsx)(lT, {
                ownedSchematics: wT,
                onChosenDownload: NT,
                onChosenEdit: dT,
                onChosenNew: yT,
                onClose: TT
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: rT,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: wT,
            onChosenDownload: (TT, wT) => {
              oT("download-schematic", {
                name: TT,
                includeLobbyCode: wT
              }).then((wT => {
                let {
                  buffer: {
                    data: NT
                  }
                } = wT;
                const yT = dT.Uh.from(NT);
                (0, KT.downloadBlob)(new Blob([yT], {
                  type: "application/octet-stream"
                }), `${TT}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (TT) return;
              oT("cancel", {})
            },
            onChosenEdit: (wT, NT, dT, yT) => {
              const rT = {
                schematicId: wT,
                name: NT,
                description: dT,
                includeLobbyCode: yT
              };
              TT = !0, ET(wT).then((TT => {
                if (TT) oT("save-to-profile", rT);
                else {
                  oT("cancel", {})
                }
              }))
            },
            onChosenNew: (TT, wT, NT) => {
              oT("save-to-profile", {
                schematicId: null,
                name: TT,
                description: wT,
                includeLobbyCode: NT
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === TT) ! function(TT) {
          let {
            ownedSchematics: wT,
            onChosenFile: NT,
            onChosenPreset: dT,
            onClose: yT
          } = TT;
          mT.NotificationProvider.showCustomPopup({
            body: TT => (0, DT.jsx)(uT, {
              ownedSchematics: wT,
              onChosenFile: NT,
              onChosenPreset: dT,
              onClose: TT
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: yT,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: wT,
          onChosenFile: async TT => {
            const wT = dT.Uh.from(await TT.arrayBuffer()),
              {
                gameNameWithVariation: yT,
                lobbyName: YT
              } = (0, xT.e)();
            await (0, LT.postBinaryWithMetricsCookiesAndCustomResponse)(`${NT}/schematic/upload-schematic`, rT.n["upload-schematic"].toBuffer({
              gameNameWithVariation: yT,
              lobbyName: YT,
              schematic: wT
            }), {
              retries: 1
            }, LT.HttpPayloadType.json)
          },
          onChosenPreset: TT => {
            oT("load-from-profile", {
              schematicId: TT
            })
          },
          onClose: () => {
            oT("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === TT)(0, YT.d)({
          ownedSchematics: Array.isArray(wT) ? wT : wT.schematics,
          currentWorldSchematicId: Array.isArray(wT) ? null : wT.currentWorldSchematicId,
          onClose: () => {
            oT("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === TT) {
          var VT;
          const TT = null !== (VT = wT.schematic) && void 0 !== VT ? VT : wT;
          (0, fT.p)({
            schematic: TT,
            inSourceWorld: TT.schematicId === wT.currentWorldSchematicId,
            presetGameCategory: (0, jT.m)(),
            onClose: () => {
              oT("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === TT) {
          var hT;
          if (!Array.isArray(wT) || "string" !== typeof wT[0] || "string" !== typeof wT[1]) return;
          const [TT, NT] = wT;
          if ((null === (hT = PT) || void 0 === hT ? void 0 : hT.token) === NT) return void(null !== PT.answer && qT(PT.answer));
          const dT = {
            token: NT,
            answer: null
          };
          PT = dT, ET(TT).then((TT => {
            dT.answer = `${TT?yT.o:yT.m}${NT}`, qT(dT.answer)
          }))
        } else console.error(`Unknown plugin message type ${TT}`)
      }(TT, wT);
      else {
        const TT = JSON.stringify(wT.data, null, 2);
        (0, KT.downloadBlob)(new Blob([TT], {
          type: "application/json"
        }), wT.filename)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);