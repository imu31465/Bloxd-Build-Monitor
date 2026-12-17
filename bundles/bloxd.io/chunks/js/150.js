export const id = 150;
export const ids = [150];
export const modules = {
  8181: (UU, jU, eU) => {
    var nU = eU(8187);

    function FU() {}

    function OU() {}
    OU.resetWarningCache = FU, UU.exports = function() {
      function UU(UU, jU, eU, FU, OU, pU) {
        if (pU !== nU) {
          var KU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KU.name = "Invariant Violation", KU
        }
      }

      function jU() {
        return UU
      }
      UU.isRequired = UU;
      var eU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: jU,
        element: UU,
        elementType: UU,
        instanceOf: jU,
        node: UU,
        objectOf: jU,
        oneOf: jU,
        oneOfType: jU,
        shape: jU,
        exact: jU,
        checkPropTypes: OU,
        resetWarningCache: FU
      };
      return eU.PropTypes = eU, eU
    }
  },
  8179: (UU, jU, eU) => {
    UU.exports = eU(8181)()
  },
  8187: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38819: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => JU
    });
    var nU = eU(70),
      FU = eU(1853),
      OU = eU(1527),
      pU = eU(1985),
      KU = eU(6668),
      TU = eU(8131),
      wU = eU(1621),
      qU = eU(1662),
      uU = eU(1435);

    function AU(UU) {
      let {
        loading: jU,
        schematics: eU,
        onSchematicPicked: nU,
        selectedSchematicIdList: FU = [],
        disableAutoExport: TU
      } = UU;
      const {
        t: wU
      } = (0, OU.P)();
      return (0, uU.jsxs)("div", {
        className: "SchematicList",
        children: [jU && (0, uU.jsx)(pU.e, {}), !jU && 0 === eU.length && (0, uU.jsx)("div", {
          className: "NoSchematicsText",
          children: wU("worldBuilder:noSavedSchematic")
        }), !jU && eU.map((UU => (0, uU.jsx)(KU.e, {
          source: {
            type: "schematic",
            schematic: UU
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            nU(UU)
          },
          isSelected: FU.includes(UU.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: UU.isAutoExported && TU,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, UU.schematicId)))]
      })
    }

    function lU(UU) {
      let {
        ownedSchematics: jU,
        currentWorldSchematicId: eU,
        onClose: FU
      } = UU;
      const {
        t: pU
      } = (0, OU.P)(), [KU, lU] = (0, nU.useState)(null);
      return (0, uU.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KU && (0, uU.jsxs)(uU.Fragment, {
          children: [(0, uU.jsx)(qU.c, {
            role: "heading",
            "aria-level": 1,
            children: pU("worldBuilder:schematicList")
          }), (0, uU.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, uU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: pU("worldBuilder:clickSchematicForOptions")
            }), (0, uU.jsx)(wU.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, uU.jsx)(AU, {
                loading: !1,
                schematics: jU,
                onSchematicPicked: UU => {
                  lU(UU)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== KU && (0, uU.jsx)(TU.j, {
          schematic: KU,
          inSourceWorld: KU.schematicId === eU,
          onSchematicUpdate: UU => {
            lU(UU)
          },
          onClose: () => {
            lU(null), FU()
          }
        })]
      })
    }

    function JU(UU) {
      let {
        ownedSchematics: jU,
        currentWorldSchematicId: eU,
        onClose: nU
      } = UU;
      FU.NotificationProvider.showCustomPopup({
        body: UU => (0, uU.jsx)(lU, {
          ownedSchematics: jU,
          currentWorldSchematicId: eU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: nU,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8109: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1985),
      KU = eU(5281),
      TU = eU(858),
      wU = eU(5236),
      qU = eU(6697),
      uU = eU(1435);

    function AU(UU) {
      let {
        game: jU
      } = UU;
      const eU = (0, TU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nU = (0, wU.e)(jU, eU),
        AU = (0, KU.i)(nU),
        lU = void 0 !== AU.blurhash;
      return (0, uU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AU.isLoading && !lU && (0, uU.jsx)(pU.e, {
          loaderType: "Secondary"
        }), !AU.failed && (null !== AU.src || lU) && (0, uU.jsx)("div", {
          className: FU()("SchematicImage", qU.i, {
            SchematicImageFadeIn: AU.fadeIn && !lU
          }),
          style: (0, qU.f)(AU),
          children: (0, uU.jsx)(qU.c, {
            image: AU
          })
        }), AU.failed && (0, uU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uU.jsx)(OU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8211: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => aU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(8174),
      KU = eU(1985),
      TU = eU(1527),
      wU = eU(6260),
      qU = eU(6443),
      uU = eU(1899),
      AU = eU(6262),
      lU = eU(8219),
      JU = eU(8228),
      WU = eU(1435);

    function aU(UU) {
      let {
        folderName: jU,
        onTexturePackUpdated: FU,
        disabled: aU = !1,
        maxFileSizeMb: zU,
        packOwner: fU
      } = UU;
      const {
        t: tU
      } = (0, TU.P)(), [HU, DU] = (0, nU.useState)(!1), [RU, LU] = (0, nU.useState)(null), [SU, cU] = (0, nU.useState)(null), NU = (0, nU.useRef)(null);
      async function XU(UU) {
        DU(!0);
        try {
          const jU = await (0, wU.p)(UU);
          if ("customGame" === fU && (0, qU.g)(jU)) return void LU(tU(qU.b));
          if (void 0 !== zU) {
            const UU = JSON.stringify(jU).length / 1048576;
            if (UU > zU) return void LU(tU("customTexturePack:packTooBig", {
              size: UU.toFixed(1),
              max: zU
            }))
          }
          LU(null), cU(null), FU(jU), NU.current = jU,
            function(UU, jU) {
              const nU = UU.modelOverrides;
              nU && eU.e(309).then((() => eU(39667))).then((eU => {
                let {
                  packDisplayName: FU,
                  refusedPackModels: OU,
                  packModelSummary: pU
                } = eU;
                const KU = FU(UU.metaData);
                jU(pU(KU, OU(KU, nU, !1)))
              })).catch((UU => {
                console.error("Checking the texture pack's models failed:", UU)
              }))
            }(jU, (UU => {
              NU.current === jU && cU(UU)
            }))
        } catch (jU) {
          if (jU instanceof AU.b) {
            const UU = "customTexturePack:invalidPack" !== jU.translationKey || (0, JU.f)() ? jU.translationKey : "customTexturePack:invalidPackZip";
            LU((0, lU.f)(tU, UU, jU.params))
          } else console.error("Couldn't read the texture pack", jU), LU(tU("customTexturePack:errorTitle"))
        } finally {
          DU(!1)
        }
      }
      const {
        getRootProps: oU,
        getInputProps: EU,
        isDragActive: BU,
        open: ZU
      } = (0, pU.d)({
        onDrop: XU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: aU
      });
      return (0, WU.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, WU.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [tU("settingsMenu:customTextureWarning"), ".", (0, WU.jsx)("br", {}), tU("settingsMenu:viewDocumentation"), ":", " ", (0, WU.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), RU && (0, WU.jsxs)("div", {
          className: "CustomTextureError",
          children: [tU("general:error"), ": ", RU]
        }), SU && (0, WU.jsx)("div", {
          className: "CustomTextureError",
          children: SU
        }), (0, WU.jsxs)("div", {
          ...oU({
            className: OU()("CustomTextureFolderUpload", {
              ActiveDrag: BU,
              Disabled: aU
            })
          }),
          children: [(0, WU.jsx)("input", {
            ...EU({
              webkitdirectory: "true"
            })
          }), HU && (0, WU.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, WU.jsx)(KU.e, {})
          }), !HU && !BU && jU && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, WU.jsx)(uU.c, {
                name: "folder-image"
              })
            }), (0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: jU
            })]
          }), !HU && (BU || !jU) && (0, WU.jsxs)(WU.Fragment, {
            children: [(0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, WU.jsx)(uU.c, {
                name: "up-from-bracket"
              })
            }), (0, WU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: tU((0, JU.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !HU && (0, WU.jsx)(JU.b, {
            disabled: aU,
            openFolderPicker: ZU,
            onFiles: UU => {
              XU(UU)
            }
          })]
        })]
      })
    }
  },
  8228: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      f: () => wU
    });
    var nU = eU(70),
      FU = eU(1979),
      OU = eU(1527),
      pU = eU(113),
      KU = eU(6202),
      TU = eU(1435);

    function wU() {
      return !(0, pU.isMobile)()
    }

    function qU(UU) {
      let {
        disabled: jU,
        openFolderPicker: eU,
        onFiles: pU
      } = UU;
      const {
        t: qU
      } = (0, OU.P)(), uU = (0, nU.useRef)(null);
      return (0, TU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, TU.jsx)("input", {
          ref: uU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const jU = Array.from(UU.target.files);
            UU.target.value = "", pU(jU)
          }
        }), wU() && (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: eU,
          children: qU("general:chooseFolder")
        }), (0, TU.jsx)(FU.f, {
          disabled: jU,
          onClick: () => {
            (0, KU.e)(uU.current)
          },
          children: qU("general:chooseZip")
        })]
      })
    }
  },
  8207: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      g: () => aU
    });
    var nU = eU(6260),
      FU = eU(3115),
      OU = eU(70),
      pU = eU(1406),
      KU = eU.n(pU),
      TU = eU(1621),
      wU = eU(1985),
      qU = eU(6252),
      uU = eU(1853),
      AU = eU(8211),
      lU = eU(8236),
      JU = eU(1435);

    function WU() {
      var UU;
      const [, jU] = (0, OU.useReducer)((UU => UU + 1), 0);

      function eU(UU) {
        qU.e.setFromJson(UU, "player");
        const eU = qU.e.saveTexturePack(),
          nU = qU.e.toJson();
        eU.then((UU => {
          UU && (0, lU.e)(nU)
        })), jU()
      }
      async function pU(UU) {
        if (qU.e.getId() !== UU.metaData.id) {
          if (qU.e.getId() === FU.r.CUSTOM && qU.e.getFromFolderName()) {
            const UU = uU.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await UU.getResult()) return
          }
          eU(UU)
        }
      }
      const KU = nU.c,
        TU = [KU, ...Object.values(FU.r).filter((UU => UU !== KU))];
      return (0, JU.jsx)(JU.Fragment, {
        children: (0, JU.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, JU.jsx)("div", {
            className: "TexturePackList",
            children: TU.map((UU => (0, JU.jsx)(aU, {
              id: UU,
              isSelected: UU === qU.e.getId(),
              setSelected: pU
            }, UU)))
          }), qU.e.getId() === FU.r.CUSTOM && (0, JU.jsx)(AU.d, {
            folderName: null !== (UU = qU.e.getFromFolderName()) && void 0 !== UU ? UU : null,
            onTexturePackUpdated: function(UU) {
              eU(UU)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function aU(UU) {
      let {
        id: jU,
        isSelected: eU,
        setSelected: pU,
        disabled: qU = !1
      } = UU;
      const [uU, AU] = (0, OU.useState)(!0), [lU, WU] = (0, OU.useState)(""), [aU, zU] = (0, OU.useState)(""), [fU, tU] = (0, OU.useState)(""), HU = (0, OU.useRef)({});
      return (0, OU.useEffect)((() => {
        (0, nU.m)(jU).then((UU => {
          var jU;
          UU && (HU.current = UU, AU(!1), WU(HU.current.metaData.name), zU(HU.current.metaData.author), tU(null !== (jU = HU.current.metaData.previewImage) && void 0 !== jU ? jU : ""))
        })).catch((UU => {
          console.warn(`Failed to fetch texture pack ${jU}`, UU)
        }))
      }), [jU]), (0, JU.jsxs)(TU.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": qU || void 0,
        className: KU()("TexturePack", {
          Selected: eU,
          Custom: jU === FU.r.CUSTOM,
          Disabled: qU
        }),
        onClick: () => {
          uU || qU || pU(HU.current)
        },
        children: [(0, JU.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: fU ? `url(${fU})` : void 0
          }
        }), uU && (0, JU.jsx)("div", {
          className: "TexturePackName",
          children: (0, JU.jsx)(wU.e, {})
        }), !uU && lU && (0, JU.jsx)("div", {
          className: "TexturePackName",
          children: lU
        }), !uU && aU && (0, JU.jsx)("div", {
          className: "TexturePackAuthor",
          children: aU
        })]
      })
    }
  },
  8219: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => pU,
      f: () => OU
    });
    var nU = eU(5860);
    const FU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function OU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nU = {};
      for (const FU in eU) nU[FU] = `\0${FU}\0`;
      return UU(jU, nU).replace(/\0(\w+)\0/g, ((UU, jU) => eU[jU]))
    }

    function pU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function KU(UU) {
      const jU = new Map(UU.map((UU => [TU(UU).join("."), UU])));
      if (0 === jU.size) return [];
      const eU = qU([...jU.values()]);
      return 0 === eU[0].length ? [] : eU
    }

    function TU(UU) {
      return FU.map((jU => jU(UU)))
    }
    const wU = FU.map((UU => new Set(nU.g.map(UU)).size));

    function qU(UU) {
      const jU = FU.map((jU => new Set(UU.map(jU)))),
        eU = jU.reduce(((UU, jU) => UU * jU.size), 1),
        nU = jU.every(((UU, jU) => 1 === UU.size || UU.size === wU[jU]));
      if (eU === UU.length && nU) return [FU.filter(((UU, eU) => 1 === jU[eU].size)).map((jU => jU(UU[0])))];
      let OU = null;
      for (let pU = 0; pU < FU.length; pU++) {
        if (1 === jU[pU].size) continue;
        const eU = uU(UU, FU[pU]).flatMap(qU);
        (null === OU || eU.length < OU.length) && (OU = eU)
      }
      return OU
    }

    function uU(UU, jU) {
      const eU = new Map;
      for (const FU of UU) {
        var nU;
        const UU = jU(FU);
        eU.set(UU, [...null !== (nU = eU.get(UU)) && void 0 !== nU ? nU : [], FU])
      }
      return [...eU.values()]
    }
  },
  56118: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      runClientGameMessage: () => yU
    });
    var nU = eU(3504),
      FU = eU(789),
      OU = eU(3536),
      pU = eU(1827),
      KU = eU(38819),
      TU = eU(8174),
      wU = eU(1406),
      qU = eU.n(wU),
      uU = eU(70),
      AU = eU(1853),
      lU = eU(1979),
      JU = eU(474),
      WU = eU(1527),
      aU = eU(1899),
      zU = eU(1621),
      fU = eU(1662),
      tU = eU(1435);

    function HU(UU) {
      let {
        onFilePicked: jU
      } = UU;
      const {
        t: eU
      } = (0, WU.P)(), [nU, FU] = (0, uU.useState)(null), {
        getRootProps: OU,
        getInputProps: pU,
        isDragActive: KU
      } = (0, TU.d)({
        onDrop: UU => {
          UU.length > 0 && FU(UU[0])
        },
        useFsAccessApi: !1
      }), wU = nU && nU.size > 1024 * JU.Uc;
      return (0, tU.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, tU.jsxs)("div", {
          ...OU({
            className: qU()("SchematicUpload", {
              ActiveDrag: KU
            })
          }),
          children: [(0, tU.jsx)("input", {
            ...pU({
              accept: ".bloxdschem"
            })
          }), !KU && nU ? (0, tU.jsxs)(tU.Fragment, {
            children: [(0, tU.jsx)("div", {
              className: qU()("SchematicUploadIcon", "Active", {
                TooBig: wU
              }),
              children: (0, tU.jsx)(aU.c, {
                name: "file-lines"
              })
            }), (0, tU.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: nU.name
            })]
          }) : (0, tU.jsxs)(tU.Fragment, {
            children: [(0, tU.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, tU.jsx)(aU.c, {
                name: "up-from-bracket"
              })
            }), (0, tU.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: eU("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, tU.jsx)(lU.o, {
          disabled: wU || !nU,
          className: "SchematicUploadButton",
          onClick: () => {
            !wU && nU && jU(nU)
          },
          children: wU ? eU("worldBuilder:fileTooBig", {
            maxSizeKb: JU.Uc
          }) : eU("worldBuilder:upload")
        })]
      })
    }

    function DU(UU) {
      let {
        ownedSchematics: jU,
        onClose: eU,
        onChosenPreset: nU,
        onChosenFile: FU
      } = UU;
      const {
        t: OU
      } = (0, WU.P)();
      return (0, tU.jsxs)(tU.Fragment, {
        children: [(0, tU.jsx)(fU.c, {
          role: "heading",
          "aria-level": 1,
          children: OU("worldBuilder:loadSchematic")
        }), (0, tU.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, tU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: OU("worldBuilder:chooseOneOfYourSchematics")
          }), (0, tU.jsx)(zU.c, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, tU.jsx)(KU.c, {
              schematics: jU,
              onSchematicPicked: UU => {
                nU(UU.schematicId), eU()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, tU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: OU("worldBuilder:uploadNewSchematic")
          }), (0, tU.jsx)(HU, {
            onFilePicked: async UU => {
              try {
                await FU(UU)
              } catch (jU) {
                console.warn("Schematic upload failed", jU)
              } finally {
                eU()
              }
            }
          })]
        })]
      })
    }
    var RU = eU(8131),
      LU = eU(2351),
      SU = eU(6948),
      cU = eU(448);

    function NU(UU) {
      var jU;
      let {
        ownedSchematics: eU,
        onClose: nU,
        onChosenEdit: FU,
        onChosenNew: OU,
        onChosenDownload: pU
      } = UU;
      const {
        t: TU
      } = (0, WU.P)(), [wU, qU] = (0, uU.useState)("choose"), [AU, JU] = (0, uU.useState)(null), [aU, HU] = (0, uU.useState)(null);
      return (0, tU.jsxs)(tU.Fragment, {
        children: [(0, tU.jsx)(fU.c, {
          role: "heading",
          "aria-level": 1,
          children: TU("worldBuilder:saveSchematic")
        }), (0, tU.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === wU && (0, tU.jsxs)(tU.Fragment, {
            children: [(0, tU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: TU("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, tU.jsx)(zU.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, tU.jsx)(KU.c, {
                schematics: eU,
                onSchematicPicked: UU => {
                  JU(UU.schematicId), HU("existing"), qU("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, tU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: TU("general:otherOptions")
            }), (0, tU.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, tU.jsx)(lU.o, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  HU("new"), qU("save")
                },
                children: TU("worldBuilder:saveAsNewSchematic")
              }), (0, tU.jsx)(lU.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  HU("file"), qU("save")
                },
                children: TU("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== wU && (0, tU.jsx)(XU, {
            type: aU,
            ownedSchematics: eU,
            onSubmit: (UU, jU, eU) => {
              "file" === aU ? pU(jU, UU) : "new" === aU ? OU(jU, eU, UU) : FU(AU, jU, eU, UU), nU()
            },
            onBack: () => {
              qU("choose")
            },
            prepopName: "existing" === aU ? null === (jU = eU.find((UU => UU.schematicId === AU))) || void 0 === jU ? void 0 : jU.name : null
          })]
        })]
      })
    }

    function XU(UU) {
      let {
        type: jU,
        prepopName: eU,
        ownedSchematics: nU,
        onSubmit: FU,
        onBack: OU
      } = UU;
      const {
        t: pU
      } = (0, WU.P)(), [KU, TU] = (0, uU.useState)(""), [wU, AU] = (0, uU.useState)(""), [JU, aU] = (0, uU.useState)(null), [zU, fU] = (0, uU.useState)(!0), HU = UU => {
        var FU;
        UU = null !== (FU = UU) && void 0 !== FU ? FU : KU;
        const OU = (0, cU.tb)(UU, "new" === jU || "existing" === jU && UU !== eU);
        return OU ? (aU(pU(OU.translationKey, OU.params)), !1) : "new" === jU && nU.find((jU => jU.name === UU)) ? (aU(pU("worldBuilder:schematicAlreadyExists")), !1) : (aU(null), !0)
      };
      return (0, tU.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, tU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: pU("general:name")
        }), (0, tU.jsx)(LU.c, {
          className: qU()("SaveSchematicName", {
            Error: JU
          }),
          forcedText: eU,
          onValueChange: UU => {
            TU(UU), HU(UU)
          },
          placeholderText: pU("worldBuilder:schematicNamePlaceholder"),
          maxLength: cU.hb
        }), (0, tU.jsx)("h2", {
          className: qU()("SaveSchematicError", {
            Hidden: !JU
          }),
          children: JU
        }), (0, tU.jsx)("h2", {
          className: qU()("SchematicPopupSubtitle", {
            Hidden: "file" === jU
          }),
          children: pU("general:description")
        }), (0, tU.jsx)(LU.c, {
          className: qU()("SaveSchematicDescription", {
            Hidden: "file" === jU
          }),
          onValueChange: AU,
          placeholderText: pU("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: cU.fb,
          useTextarea: !0
        }), (0, tU.jsxs)("div", {
          className: qU()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === jU
          }),
          children: [(0, tU.jsx)(SU.d, {
            checked: zU,
            onChange: UU => {
              fU(UU.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, tU.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: pU("existing" === jU ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === jU && (0, tU.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: pU("worldBuilder:lobbyCodeWarning")
        }), (0, tU.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, tU.jsx)(lU.o, {
            className: "SaveSchematicButton",
            onClick: () => {
              HU() && FU(zU, KU, wU)
            },
            children: pU("file" === jU ? "general:download" : "general:save")
          }), (0, tU.jsx)(lU.T, {
            className: "SaveSchematicButton",
            onClick: OU,
            children: pU("general:cancel")
          })]
        })]
      })
    }
    var oU = eU(2020),
      EU = eU(1586),
      BU = eU(1475);
    async function ZU(UU) {
      var jU;
      let eU;
      try {
        const jU = await BU.userContextManager.getCurrentUserContext();
        eU = await oU.e.makeSocialApiRequest("/social/get-custom-game-live-counts", jU, {
          schematicId: UU
        })
      } catch (OU) {
        return console.warn("Couldn't count a custom game's players before saving over it", OU), !0
      }
      if (!((null === (jU = eU) || void 0 === jU ? void 0 : jU.players) >= 1)) return !0;
      const nU = function(UU) {
          let {
            lobbies: jU,
            players: eU
          } = UU;
          return jU > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : eU > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(eU),
        FU = (0, WU.t)(EU.h.get().getCurrentLanguageCode(), nU);
      return !0 === await AU.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: nU,
        textOpts: {
          title: {
            lobbies: eU.lobbies.toLocaleString(FU),
            players: eU.players.toLocaleString(FU)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var rU = eU(2690),
      YU = eU(1538),
      IU = eU(2427),
      GU = eU(42583);
    let hU = null;

    function VU(UU) {
      rU.gameBridge.send("sendChatMessage", {
        DK: `//export ${UU}`,
        channelName: null
      })
    }

    function yU(UU, jU) {
      if ("devDownloadJson" !== UU) ! function(UU, jU) {
        const eU = YU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, pU.d)().websocketUrl);
        let TU = !1;
        const wU = async (UU, jU) => {
          if (TU) return;
          TU = !0;
          const {
            gameNameWithVariation: nU,
            lobbyName: FU
          } = (0, pU.d)(), KU = {
            gameNameWithVariation: nU,
            lobbyName: FU
          };
          return await (0, BU.postJsonWithMetricsCookiesAndJsonResponse)(`${eU}/schematic/${UU}`, OU.p[UU].toBuffer({
            ...KU,
            ...jU
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === UU) {
          let UU = !1;
          ! function(UU) {
            let {
              ownedSchematics: jU,
              onChosenDownload: eU,
              onChosenEdit: nU,
              onChosenNew: FU,
              onClose: OU
            } = UU;
            AU.NotificationProvider.showCustomPopup({
              body: UU => (0, tU.jsx)(NU, {
                ownedSchematics: jU,
                onChosenDownload: eU,
                onChosenEdit: nU,
                onChosenNew: FU,
                onClose: UU
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: OU,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: jU,
            onChosenDownload: (UU, jU) => {
              wU("download-schematic", {
                name: UU,
                includeLobbyCode: jU
              }).then((jU => {
                let {
                  buffer: {
                    data: eU
                  }
                } = jU;
                const FU = nU.lu.from(eU);
                (0, IU.downloadBlob)(new Blob([FU], {
                  type: "application/octet-stream"
                }), `${UU}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (UU) return;
              wU("cancel", {})
            },
            onChosenEdit: (jU, eU, nU, FU) => {
              const OU = {
                schematicId: jU,
                name: eU,
                description: nU,
                includeLobbyCode: FU
              };
              UU = !0, ZU(jU).then((UU => {
                if (UU) wU("save-to-profile", OU);
                else {
                  wU("cancel", {})
                }
              }))
            },
            onChosenNew: (UU, jU, eU) => {
              wU("save-to-profile", {
                schematicId: null,
                name: UU,
                description: jU,
                includeLobbyCode: eU
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === UU) ! function(UU) {
          let {
            ownedSchematics: jU,
            onChosenFile: eU,
            onChosenPreset: nU,
            onClose: FU
          } = UU;
          AU.NotificationProvider.showCustomPopup({
            body: UU => (0, tU.jsx)(DU, {
              ownedSchematics: jU,
              onChosenFile: eU,
              onChosenPreset: nU,
              onClose: UU
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: FU,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: jU,
          onChosenFile: async UU => {
            const jU = nU.lu.from(await UU.arrayBuffer()),
              {
                gameNameWithVariation: FU,
                lobbyName: KU
              } = (0, pU.d)();
            await (0, BU.postBinaryWithMetricsCookiesAndCustomResponse)(`${eU}/schematic/upload-schematic`, OU.p["upload-schematic"].toBuffer({
              gameNameWithVariation: FU,
              lobbyName: KU,
              schematic: jU
            }), {
              retries: 1
            }, BU.HttpPayloadType.json)
          },
          onChosenPreset: UU => {
            wU("load-from-profile", {
              schematicId: UU
            })
          },
          onClose: () => {
            wU("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, KU.f)({
          ownedSchematics: Array.isArray(jU) ? jU : jU.schematics,
          currentWorldSchematicId: Array.isArray(jU) ? null : jU.currentWorldSchematicId,
          onClose: () => {
            wU("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
          var qU;
          const UU = null !== (qU = jU.schematic) && void 0 !== qU ? qU : jU;
          (0, RU.n)({
            schematic: UU,
            inSourceWorld: UU.schematicId === jU.currentWorldSchematicId,
            presetGameCategory: (0, GU.n)(),
            onClose: () => {
              wU("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === UU) {
          var uU;
          if (!Array.isArray(jU) || "string" !== typeof jU[0] || "string" !== typeof jU[1]) return;
          const [UU, eU] = jU;
          if ((null === (uU = hU) || void 0 === uU ? void 0 : uU.token) === eU) return void(null !== hU.answer && VU(hU.answer));
          const nU = {
            token: eU,
            answer: null
          };
          hU = nU, ZU(UU).then((UU => {
            nU.answer = `${UU?FU.q:FU.m}${eU}`, VU(nU.answer)
          }))
        } else console.error(`Unknown plugin message type ${UU}`)
      }(UU, jU);
      else {
        const UU = JSON.stringify(jU.data, null, 2);
        (0, IU.downloadBlob)(new Blob([UU], {
          type: "application/json"
        }), jU.filename)
      }
    }
  },
  8245: (UU, jU, eU) => {
    function nU(UU, jU) {
      return pU(UU, jU)
    }

    function FU(UU, jU) {
      return pU(OU(UU), OU(jU))
    }

    function OU(UU) {
      var jU, eU, nU, FU, OU;
      return {
        textureOverrides: null !== (jU = UU.textureOverrides) && void 0 !== jU ? jU : {},
        modelOverrides: null !== (eU = UU.modelOverrides) && void 0 !== eU ? eU : {},
        skyBoxes: null !== (nU = UU.skyBoxes) && void 0 !== nU ? nU : {},
        customCss: null !== (FU = UU.customCss) && void 0 !== FU ? FU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (OU = UU.animations) && void 0 !== OU ? OU : {}
      }
    }

    function pU(UU, jU) {
      if (UU === jU) return !0;
      if ("object" !== typeof UU || "object" !== typeof jU || null === UU || null === jU || Array.isArray(UU) !== Array.isArray(jU)) return !1;
      const eU = UU,
        nU = jU,
        FU = Object.keys(eU);
      return FU.length === Object.keys(nU).length && FU.every((UU => Object.prototype.hasOwnProperty.call(nU, UU) && pU(eU[UU], nU[UU])))
    }
    eU.d(jU, {
      e: () => FU,
      f: () => nU
    })
  },
  8236: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => KU
    });
    var nU = eU(3115),
      FU = eU(8245);
    let OU = null;

    function pU(UU) {
      OU = {
        pack: UU.metaData.id === nU.e ? null : UU
      }
    }

    function KU(UU) {
      return !(null === OU || !(0, FU.f)(OU.pack, UU)) && (OU = null, !0)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);