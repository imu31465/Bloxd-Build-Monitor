export const id = 150;
export const ids = [150];
export const modules = {
  7911: (OO, DO, MO) => {
    var TO = MO(7919);

    function SO() {}

    function HO() {}
    HO.resetWarningCache = SO, OO.exports = function() {
      function OO(OO, DO, MO, SO, HO, IO) {
        if (IO !== TO) {
          var uO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw uO.name = "Invariant Violation", uO
        }
      }

      function DO() {
        return OO
      }
      OO.isRequired = OO;
      var MO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: DO,
        element: OO,
        elementType: OO,
        instanceOf: DO,
        node: OO,
        objectOf: DO,
        oneOf: DO,
        oneOfType: DO,
        shape: DO,
        exact: DO,
        checkPropTypes: HO,
        resetWarningCache: SO
      };
      return MO.PropTypes = MO, MO
    }
  },
  7908: (OO, DO, MO) => {
    OO.exports = MO(7911)()
  },
  7919: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38403: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      e: () => EO
    });
    var TO = MO(63),
      SO = MO(1804),
      HO = MO(1489),
      IO = MO(1951),
      uO = MO(6472),
      kO = MO(7858),
      aO = MO(1564),
      QO = MO(1602),
      LO = MO(1386);

    function gO(OO) {
      let {
        loading: DO,
        schematics: MO,
        onSchematicPicked: TO,
        selectedSchematicIdList: SO = [],
        disableAutoExport: kO
      } = OO;
      const {
        t: aO
      } = (0, HO.E)();
      return (0, LO.jsxs)("div", {
        className: "SchematicList",
        children: [DO && (0, LO.jsx)(IO.c, {}), !DO && 0 === MO.length && (0, LO.jsx)("div", {
          className: "NoSchematicsText",
          children: aO("worldBuilder:noSavedSchematic")
        }), !DO && MO.map((OO => (0, LO.jsx)(uO.h, {
          source: {
            type: "schematic",
            schematic: OO
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            TO(OO)
          },
          isSelected: SO.includes(OO.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: OO.isAutoExported && kO,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, OO.schematicId)))]
      })
    }

    function zO(OO) {
      let {
        ownedSchematics: DO,
        currentWorldSchematicId: MO,
        onClose: SO
      } = OO;
      const {
        t: IO
      } = (0, HO.E)(), [uO, zO] = (0, TO.useState)(null);
      return (0, LO.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === uO && (0, LO.jsxs)(LO.Fragment, {
          children: [(0, LO.jsx)(QO.b, {
            role: "heading",
            "aria-level": 1,
            children: IO("worldBuilder:schematicList")
          }), (0, LO.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, LO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: IO("worldBuilder:clickSchematicForOptions")
            }), (0, LO.jsx)(aO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, LO.jsx)(gO, {
                loading: !1,
                schematics: DO,
                onSchematicPicked: OO => {
                  zO(OO)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== uO && (0, LO.jsx)(kO.d, {
          schematic: uO,
          inSourceWorld: uO.schematicId === MO,
          onSchematicUpdate: OO => {
            zO(OO)
          },
          onClose: () => {
            zO(null), SO()
          }
        })]
      })
    }

    function EO(OO) {
      let {
        ownedSchematics: DO,
        currentWorldSchematicId: MO,
        onClose: TO
      } = OO;
      SO.NotificationProvider.showCustomPopup({
        body: OO => (0, LO.jsx)(zO, {
          ownedSchematics: DO,
          currentWorldSchematicId: MO,
          onClose: OO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: TO,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7848: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1951),
      uO = MO(5102),
      kO = MO(761),
      aO = MO(5038),
      QO = MO(6510),
      LO = MO(1386);

    function gO(OO) {
      let {
        game: DO
      } = OO;
      const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        TO = (0, aO.f)(DO, MO),
        gO = (0, uO.h)(TO),
        zO = void 0 !== gO.blurhash;
      return (0, LO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
          loaderType: "Secondary"
        }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
          className: SO()("SchematicImage", QO.i, {
            SchematicImageFadeIn: gO.fadeIn && !zO
          }),
          style: (0, QO.e)(gO),
          children: (0, LO.jsx)(QO.d, {
            image: gO
          })
        }), gO.failed && (0, LO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, LO.jsx)(HO.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7933: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => xO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(7900),
      uO = MO(1951),
      kO = MO(1489),
      aO = MO(6067),
      QO = MO(6211),
      LO = MO(1844),
      gO = MO(6073),
      zO = MO(7937),
      EO = MO(7944),
      PO = MO(1386);

    function xO(OO) {
      let {
        folderName: DO,
        onTexturePackUpdated: SO,
        disabled: xO = !1,
        maxFileSizeMb: XO,
        packOwner: pO
      } = OO;
      const {
        t: wO
      } = (0, kO.E)(), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(null), [sO, AO] = (0, TO.useState)(null), RO = (0, TO.useRef)(null);
      async function jO(OO) {
        ZO(!0);
        try {
          const DO = await (0, aO.t)(OO);
          if ("customGame" === pO && (0, QO.m)(DO)) return void UO(wO(QO.e));
          if (void 0 !== XO) {
            const OO = JSON.stringify(DO).length / 1048576;
            if (OO > XO) return void UO(wO("customTexturePack:packTooBig", {
              size: OO.toFixed(1),
              max: XO
            }))
          }
          UO(null), AO(null), SO(DO), RO.current = DO,
            function(OO, DO) {
              const TO = OO.modelOverrides;
              TO && MO.e(309).then((() => MO(39233))).then((MO => {
                let {
                  packDisplayName: SO,
                  refusedPackModels: HO,
                  packModelSummary: IO
                } = MO;
                const uO = SO(OO.metaData);
                DO(IO(uO, HO(uO, TO, !1)))
              })).catch((OO => {
                console.error("Checking the texture pack's models failed:", OO)
              }))
            }(DO, (OO => {
              RO.current === DO && AO(OO)
            }))
        } catch (DO) {
          if (DO instanceof gO.b) {
            const OO = "customTexturePack:invalidPack" !== DO.translationKey || (0, EO.d)() ? DO.translationKey : "customTexturePack:invalidPackZip";
            UO((0, zO.g)(wO, OO, DO.params))
          } else console.error("Couldn't read the texture pack", DO), UO(wO("customTexturePack:errorTitle"))
        } finally {
          ZO(!1)
        }
      }
      const {
        getRootProps: eO,
        getInputProps: yO,
        isDragActive: iO,
        open: YO
      } = (0, IO.c)({
        onDrop: jO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xO
      });
      return (0, PO.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, PO.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [wO("settingsMenu:customTextureWarning"), ".", (0, PO.jsx)("br", {}), wO("settingsMenu:viewDocumentation"), ":", " ", (0, PO.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), KO && (0, PO.jsxs)("div", {
          className: "CustomTextureError",
          children: [wO("general:error"), ": ", KO]
        }), sO && (0, PO.jsx)("div", {
          className: "CustomTextureError",
          children: sO
        }), (0, PO.jsxs)("div", {
          ...eO({
            className: HO()("CustomTextureFolderUpload", {
              ActiveDrag: iO,
              Disabled: xO
            })
          }),
          children: [(0, PO.jsx)("input", {
            ...yO({
              webkitdirectory: "true"
            })
          }), CO && (0, PO.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, PO.jsx)(uO.c, {})
          }), !CO && !iO && DO && (0, PO.jsxs)(PO.Fragment, {
            children: [(0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, PO.jsx)(LO.b, {
                name: "folder-image"
              })
            }), (0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: DO
            })]
          }), !CO && (iO || !DO) && (0, PO.jsxs)(PO.Fragment, {
            children: [(0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, PO.jsx)(LO.b, {
                name: "up-from-bracket"
              })
            }), (0, PO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: wO((0, EO.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !CO && (0, PO.jsx)(EO.b, {
            disabled: xO,
            openFolderPicker: YO,
            onFiles: OO => {
              jO(OO)
            }
          })]
        })]
      })
    }
  },
  7944: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      d: () => aO
    });
    var TO = MO(63),
      SO = MO(1940),
      HO = MO(1489),
      IO = MO(96),
      uO = MO(6020),
      kO = MO(1386);

    function aO() {
      return !(0, IO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: DO,
        openFolderPicker: MO,
        onFiles: IO
      } = OO;
      const {
        t: QO
      } = (0, HO.E)(), LO = (0, TO.useRef)(null);
      return (0, kO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kO.jsx)("input", {
          ref: LO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const DO = Array.from(OO.target.files);
            OO.target.value = "", IO(DO)
          }
        }), aO() && (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: MO,
          children: QO("general:chooseFolder")
        }), (0, kO.jsx)(SO.f, {
          disabled: DO,
          onClick: () => {
            (0, uO.e)(LO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  7931: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      h: () => xO
    });
    var TO = MO(6067),
      SO = MO(2988),
      HO = MO(63),
      IO = MO(1348),
      uO = MO.n(IO),
      kO = MO(1564),
      aO = MO(1951),
      QO = MO(6065),
      LO = MO(1804),
      gO = MO(7933),
      zO = MO(7950),
      EO = MO(1386);

    function PO() {
      var OO;
      const [, DO] = (0, HO.useReducer)((OO => OO + 1), 0);

      function MO(OO) {
        QO.b.setFromJson(OO, "player");
        const MO = QO.b.saveTexturePack(),
          TO = QO.b.toJson();
        MO.then((OO => {
          OO && (0, zO.c)(TO)
        })), DO()
      }
      async function IO(OO) {
        if (QO.b.getId() !== OO.metaData.id) {
          if (QO.b.getId() === SO.n.CUSTOM && QO.b.getFromFolderName()) {
            const OO = LO.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await OO.getResult()) return
          }
          MO(OO)
        }
      }
      const uO = TO.d,
        kO = [uO, ...Object.values(SO.n).filter((OO => OO !== uO))];
      return (0, EO.jsx)(EO.Fragment, {
        children: (0, EO.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, EO.jsx)("div", {
            className: "TexturePackList",
            children: kO.map((OO => (0, EO.jsx)(xO, {
              id: OO,
              isSelected: OO === QO.b.getId(),
              setSelected: IO
            }, OO)))
          }), QO.b.getId() === SO.n.CUSTOM && (0, EO.jsx)(gO.c, {
            folderName: null !== (OO = QO.b.getFromFolderName()) && void 0 !== OO ? OO : null,
            onTexturePackUpdated: function(OO) {
              MO(OO)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function xO(OO) {
      let {
        id: DO,
        isSelected: MO,
        setSelected: IO,
        disabled: QO = !1
      } = OO;
      const [LO, gO] = (0, HO.useState)(!0), [zO, PO] = (0, HO.useState)(""), [xO, XO] = (0, HO.useState)(""), [pO, wO] = (0, HO.useState)(""), CO = (0, HO.useRef)({});
      return (0, HO.useEffect)((() => {
        (0, TO.q)(DO).then((OO => {
          var DO;
          OO && (CO.current = OO, gO(!1), PO(CO.current.metaData.name), XO(CO.current.metaData.author), wO(null !== (DO = CO.current.metaData.previewImage) && void 0 !== DO ? DO : ""))
        })).catch((OO => {
          console.warn(`Failed to fetch texture pack ${DO}`, OO)
        }))
      }), [DO]), (0, EO.jsxs)(kO.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": QO || void 0,
        className: uO()("TexturePack", {
          Selected: MO,
          Custom: DO === SO.n.CUSTOM,
          Disabled: QO
        }),
        onClick: () => {
          LO || QO || IO(CO.current)
        },
        children: [(0, EO.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: pO ? `url(${pO})` : void 0
          }
        }), LO && (0, EO.jsx)("div", {
          className: "TexturePackName",
          children: (0, EO.jsx)(aO.c, {})
        }), !LO && zO && (0, EO.jsx)("div", {
          className: "TexturePackName",
          children: zO
        }), !LO && xO && (0, EO.jsx)("div", {
          className: "TexturePackAuthor",
          children: xO
        })]
      })
    }
  },
  7937: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => IO,
      g: () => HO
    });
    var TO = MO(5672);
    const SO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function HO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const TO = {};
      for (const SO in MO) TO[SO] = `\0${SO}\0`;
      return OO(DO, TO).replace(/\0(\w+)\0/g, ((OO, DO) => MO[DO]))
    }

    function IO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function uO(OO) {
      const DO = new Map(OO.map((OO => [kO(OO).join("."), OO])));
      if (0 === DO.size) return [];
      const MO = QO([...DO.values()]);
      return 0 === MO[0].length ? [] : MO
    }

    function kO(OO) {
      return SO.map((DO => DO(OO)))
    }
    const aO = SO.map((OO => new Set(TO.g.map(OO)).size));

    function QO(OO) {
      const DO = SO.map((DO => new Set(OO.map(DO)))),
        MO = DO.reduce(((OO, DO) => OO * DO.size), 1),
        TO = DO.every(((OO, DO) => 1 === OO.size || OO.size === aO[DO]));
      if (MO === OO.length && TO) return [SO.filter(((OO, MO) => 1 === DO[MO].size)).map((DO => DO(OO[0])))];
      let HO = null;
      for (let IO = 0; IO < SO.length; IO++) {
        if (1 === DO[IO].size) continue;
        const MO = LO(OO, SO[IO]).flatMap(QO);
        (null === HO || MO.length < HO.length) && (HO = MO)
      }
      return HO
    }

    function LO(OO, DO) {
      const MO = new Map;
      for (const SO of OO) {
        var TO;
        const OO = DO(SO);
        MO.set(OO, [...null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : [], SO])
      }
      return [...MO.values()]
    }
  },
  55878: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      runClientGameMessage: () => hO
    });
    var TO = MO(3374),
      SO = MO(685),
      HO = MO(3411),
      IO = MO(1779),
      uO = MO(38403),
      kO = MO(7900),
      aO = MO(1348),
      QO = MO.n(aO),
      LO = MO(63),
      gO = MO(1804),
      zO = MO(1940),
      EO = MO(390),
      PO = MO(1489),
      xO = MO(1844),
      XO = MO(1564),
      pO = MO(1602),
      wO = MO(1386);

    function CO(OO) {
      let {
        onFilePicked: DO
      } = OO;
      const {
        t: MO
      } = (0, PO.E)(), [TO, SO] = (0, LO.useState)(null), {
        getRootProps: HO,
        getInputProps: IO,
        isDragActive: uO
      } = (0, kO.c)({
        onDrop: OO => {
          OO.length > 0 && SO(OO[0])
        },
        useFsAccessApi: !1
      }), aO = TO && TO.size > 1024 * EO.bd;
      return (0, wO.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, wO.jsxs)("div", {
          ...HO({
            className: QO()("SchematicUpload", {
              ActiveDrag: uO
            })
          }),
          children: [(0, wO.jsx)("input", {
            ...IO({
              accept: ".bloxdschem"
            })
          }), !uO && TO ? (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: QO()("SchematicUploadIcon", "Active", {
                TooBig: aO
              }),
              children: (0, wO.jsx)(xO.b, {
                name: "file-lines"
              })
            }), (0, wO.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: TO.name
            })]
          }) : (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, wO.jsx)(xO.b, {
                name: "up-from-bracket"
              })
            }), (0, wO.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: MO("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, wO.jsx)(zO.m, {
          disabled: aO || !TO,
          className: "SchematicUploadButton",
          onClick: () => {
            !aO && TO && DO(TO)
          },
          children: aO ? MO("worldBuilder:fileTooBig", {
            maxSizeKb: EO.bd
          }) : MO("worldBuilder:upload")
        })]
      })
    }

    function ZO(OO) {
      let {
        ownedSchematics: DO,
        onClose: MO,
        onChosenPreset: TO,
        onChosenFile: SO
      } = OO;
      const {
        t: HO
      } = (0, PO.E)();
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsx)(pO.b, {
          role: "heading",
          "aria-level": 1,
          children: HO("worldBuilder:loadSchematic")
        }), (0, wO.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, wO.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: HO("worldBuilder:chooseOneOfYourSchematics")
          }), (0, wO.jsx)(XO.b, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, wO.jsx)(uO.c, {
              schematics: DO,
              onSchematicPicked: OO => {
                TO(OO.schematicId), MO()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, wO.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: HO("worldBuilder:uploadNewSchematic")
          }), (0, wO.jsx)(CO, {
            onFilePicked: async OO => {
              try {
                await SO(OO)
              } catch (DO) {
                console.warn("Schematic upload failed", DO)
              } finally {
                MO()
              }
            }
          })]
        })]
      })
    }
    var KO = MO(7858),
      UO = MO(2236),
      sO = MO(6797),
      AO = MO(372);

    function RO(OO) {
      var DO;
      let {
        ownedSchematics: MO,
        onClose: TO,
        onChosenEdit: SO,
        onChosenNew: HO,
        onChosenDownload: IO
      } = OO;
      const {
        t: kO
      } = (0, PO.E)(), [aO, QO] = (0, LO.useState)("choose"), [gO, EO] = (0, LO.useState)(null), [xO, CO] = (0, LO.useState)(null);
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsx)(pO.b, {
          role: "heading",
          "aria-level": 1,
          children: kO("worldBuilder:saveSchematic")
        }), (0, wO.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === aO && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: kO("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, wO.jsx)(XO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, wO.jsx)(uO.c, {
                schematics: MO,
                onSchematicPicked: OO => {
                  EO(OO.schematicId), CO("existing"), QO("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, wO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: kO("general:otherOptions")
            }), (0, wO.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, wO.jsx)(zO.m, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  CO("new"), QO("save")
                },
                children: kO("worldBuilder:saveAsNewSchematic")
              }), (0, wO.jsx)(zO.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  CO("file"), QO("save")
                },
                children: kO("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== aO && (0, wO.jsx)(jO, {
            type: xO,
            ownedSchematics: MO,
            onSubmit: (OO, DO, MO) => {
              "file" === xO ? IO(DO, OO) : "new" === xO ? HO(DO, MO, OO) : SO(gO, DO, MO, OO), TO()
            },
            onBack: () => {
              QO("choose")
            },
            prepopName: "existing" === xO ? null === (DO = MO.find((OO => OO.schematicId === gO))) || void 0 === DO ? void 0 : DO.name : null
          })]
        })]
      })
    }

    function jO(OO) {
      let {
        type: DO,
        prepopName: MO,
        ownedSchematics: TO,
        onSubmit: SO,
        onBack: HO
      } = OO;
      const {
        t: IO
      } = (0, PO.E)(), [uO, kO] = (0, LO.useState)(""), [aO, gO] = (0, LO.useState)(""), [EO, xO] = (0, LO.useState)(null), [XO, pO] = (0, LO.useState)(!0), CO = OO => {
        var SO;
        OO = null !== (SO = OO) && void 0 !== SO ? SO : uO;
        const HO = (0, AO.ub)(OO, "new" === DO || "existing" === DO && OO !== MO);
        return HO ? (xO(IO(HO.translationKey, HO.params)), !1) : "new" === DO && TO.find((DO => DO.name === OO)) ? (xO(IO("worldBuilder:schematicAlreadyExists")), !1) : (xO(null), !0)
      };
      return (0, wO.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, wO.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: IO("general:name")
        }), (0, wO.jsx)(UO.b, {
          className: QO()("SaveSchematicName", {
            Error: EO
          }),
          forcedText: MO,
          onValueChange: OO => {
            kO(OO), CO(OO)
          },
          placeholderText: IO("worldBuilder:schematicNamePlaceholder"),
          maxLength: AO.mb
        }), (0, wO.jsx)("h2", {
          className: QO()("SaveSchematicError", {
            Hidden: !EO
          }),
          children: EO
        }), (0, wO.jsx)("h2", {
          className: QO()("SchematicPopupSubtitle", {
            Hidden: "file" === DO
          }),
          children: IO("general:description")
        }), (0, wO.jsx)(UO.b, {
          className: QO()("SaveSchematicDescription", {
            Hidden: "file" === DO
          }),
          onValueChange: gO,
          placeholderText: IO("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: AO.lb,
          useTextarea: !0
        }), (0, wO.jsxs)("div", {
          className: QO()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === DO
          }),
          children: [(0, wO.jsx)(sO.c, {
            checked: XO,
            onChange: OO => {
              pO(OO.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, wO.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: IO("existing" === DO ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === DO && (0, wO.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: IO("worldBuilder:lobbyCodeWarning")
        }), (0, wO.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, wO.jsx)(zO.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              CO() && SO(XO, uO, aO)
            },
            children: IO("file" === DO ? "general:download" : "general:save")
          }), (0, wO.jsx)(zO.R, {
            className: "SaveSchematicButton",
            onClick: HO,
            children: IO("general:cancel")
          })]
        })]
      })
    }
    var eO = MO(1989),
      yO = MO(1540),
      iO = MO(1415);
    async function YO(OO) {
      var DO;
      let MO;
      try {
        const DO = await iO.userContextManager.getCurrentUserContext();
        MO = await eO.d.makeSocialApiRequest("/social/get-custom-game-live-counts", DO, {
          schematicId: OO
        })
      } catch (HO) {
        return console.warn("Couldn't count a custom game's players before saving over it", HO), !0
      }
      if (!((null === (DO = MO) || void 0 === DO ? void 0 : DO.players) >= 1)) return !0;
      const TO = function(OO) {
          let {
            lobbies: DO,
            players: MO
          } = OO;
          return DO > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : MO > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(MO),
        SO = (0, PO.q)(yO.d.get().getCurrentLanguageCode(), TO);
      return !0 === await gO.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: TO,
        textOpts: {
          title: {
            lobbies: MO.lobbies.toLocaleString(SO),
            players: MO.players.toLocaleString(SO)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var WO = MO(2601),
      fO = MO(1501),
      NO = MO(2341),
      lO = MO(42227);
    let dO = null;

    function qO(OO) {
      WO.gameBridge.send("sendChatMessage", {
        xu: `//export ${OO}`,
        channelName: null
      })
    }

    function hO(OO, DO) {
      if ("devDownloadJson" !== OO) ! function(OO, DO) {
        const MO = fO.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, IO.b)().websocketUrl);
        let kO = !1;
        const aO = async (OO, DO) => {
          if (kO) return;
          kO = !0;
          const {
            gameNameWithVariation: TO,
            lobbyName: SO
          } = (0, IO.b)(), uO = {
            gameNameWithVariation: TO,
            lobbyName: SO
          };
          return await (0, iO.postJsonWithMetricsCookiesAndJsonResponse)(`${MO}/schematic/${OO}`, HO.o[OO].toBuffer({
            ...uO,
            ...DO
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === OO) {
          let OO = !1;
          ! function(OO) {
            let {
              ownedSchematics: DO,
              onChosenDownload: MO,
              onChosenEdit: TO,
              onChosenNew: SO,
              onClose: HO
            } = OO;
            gO.NotificationProvider.showCustomPopup({
              body: OO => (0, wO.jsx)(RO, {
                ownedSchematics: DO,
                onChosenDownload: MO,
                onChosenEdit: TO,
                onChosenNew: SO,
                onClose: OO
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: HO,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: DO,
            onChosenDownload: (OO, DO) => {
              aO("download-schematic", {
                name: OO,
                includeLobbyCode: DO
              }).then((DO => {
                let {
                  buffer: {
                    data: MO
                  }
                } = DO;
                const SO = TO.aL.from(MO);
                (0, NO.downloadBlob)(new Blob([SO], {
                  type: "application/octet-stream"
                }), `${OO}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (OO) return;
              aO("cancel", {})
            },
            onChosenEdit: (DO, MO, TO, SO) => {
              const HO = {
                schematicId: DO,
                name: MO,
                description: TO,
                includeLobbyCode: SO
              };
              OO = !0, YO(DO).then((OO => {
                if (OO) aO("save-to-profile", HO);
                else {
                  aO("cancel", {})
                }
              }))
            },
            onChosenNew: (OO, DO, MO) => {
              aO("save-to-profile", {
                schematicId: null,
                name: OO,
                description: DO,
                includeLobbyCode: MO
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === OO) ! function(OO) {
          let {
            ownedSchematics: DO,
            onChosenFile: MO,
            onChosenPreset: TO,
            onClose: SO
          } = OO;
          gO.NotificationProvider.showCustomPopup({
            body: OO => (0, wO.jsx)(ZO, {
              ownedSchematics: DO,
              onChosenFile: MO,
              onChosenPreset: TO,
              onClose: OO
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: SO,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: DO,
          onChosenFile: async OO => {
            const DO = TO.aL.from(await OO.arrayBuffer()),
              {
                gameNameWithVariation: SO,
                lobbyName: uO
              } = (0, IO.b)();
            await (0, iO.postBinaryWithMetricsCookiesAndCustomResponse)(`${MO}/schematic/upload-schematic`, HO.o["upload-schematic"].toBuffer({
              gameNameWithVariation: SO,
              lobbyName: uO,
              schematic: DO
            }), {
              retries: 1
            }, iO.HttpPayloadType.json)
          },
          onChosenPreset: OO => {
            aO("load-from-profile", {
              schematicId: OO
            })
          },
          onClose: () => {
            aO("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === OO)(0, uO.e)({
          ownedSchematics: Array.isArray(DO) ? DO : DO.schematics,
          currentWorldSchematicId: Array.isArray(DO) ? null : DO.currentWorldSchematicId,
          onClose: () => {
            aO("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === OO) {
          var QO;
          const OO = null !== (QO = DO.schematic) && void 0 !== QO ? QO : DO;
          (0, KO.f)({
            schematic: OO,
            inSourceWorld: OO.schematicId === DO.currentWorldSchematicId,
            presetGameCategory: (0, lO.m)(),
            onClose: () => {
              aO("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === OO) {
          var LO;
          if (!Array.isArray(DO) || "string" !== typeof DO[0] || "string" !== typeof DO[1]) return;
          const [OO, MO] = DO;
          if ((null === (LO = dO) || void 0 === LO ? void 0 : LO.token) === MO) return void(null !== dO.answer && qO(dO.answer));
          const TO = {
            token: MO,
            answer: null
          };
          dO = TO, YO(OO).then((OO => {
            TO.answer = `${OO?SO.r:SO.n}${MO}`, qO(TO.answer)
          }))
        } else console.error(`Unknown plugin message type ${OO}`)
      }(OO, DO);
      else {
        const OO = JSON.stringify(DO.data, null, 2);
        (0, NO.downloadBlob)(new Blob([OO], {
          type: "application/json"
        }), DO.filename)
      }
    }
  },
  7954: (OO, DO, MO) => {
    function TO(OO, DO) {
      return IO(OO, DO)
    }

    function SO(OO, DO) {
      return IO(HO(OO), HO(DO))
    }

    function HO(OO) {
      var DO, MO, TO, SO, HO;
      return {
        textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
        modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
        skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
        customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
      }
    }

    function IO(OO, DO) {
      if (OO === DO) return !0;
      if ("object" !== typeof OO || "object" !== typeof DO || null === OO || null === DO || Array.isArray(OO) !== Array.isArray(DO)) return !1;
      const MO = OO,
        TO = DO,
        SO = Object.keys(MO);
      return SO.length === Object.keys(TO).length && SO.every((OO => Object.prototype.hasOwnProperty.call(TO, OO) && IO(MO[OO], TO[OO])))
    }
    MO.d(DO, {
      e: () => SO,
      h: () => TO
    })
  },
  7950: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => uO
    });
    var TO = MO(2988),
      SO = MO(7954);
    let HO = null;

    function IO(OO) {
      HO = {
        pack: OO.metaData.id === TO.d ? null : OO
      }
    }

    function uO(OO) {
      return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);