export const id = 137;
export const ids = [137];
export const modules = {
  7446: (OO, yO, EO) => {
    var kO = EO(7449);

    function LO() {}

    function zO() {}
    zO.resetWarningCache = LO, OO.exports = function() {
      function OO(OO, yO, EO, LO, zO, nO) {
        if (nO !== kO) {
          var dO = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dO.name = "Invariant Violation", dO
        }
      }

      function yO() {
        return OO
      }
      OO.isRequired = OO;
      var EO = {
        array: OO,
        bigint: OO,
        bool: OO,
        func: OO,
        number: OO,
        object: OO,
        string: OO,
        symbol: OO,
        any: OO,
        arrayOf: yO,
        element: OO,
        elementType: OO,
        instanceOf: yO,
        node: OO,
        objectOf: yO,
        oneOf: yO,
        oneOfType: yO,
        shape: yO,
        exact: yO,
        checkPropTypes: zO,
        resetWarningCache: LO
      };
      return EO.PropTypes = EO, EO
    }
  },
  7444: (OO, yO, EO) => {
    OO.exports = EO(7446)()
  },
  7449: OO => {
    OO.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37479: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      f: () => gO
    });
    var kO = EO(58),
      LO = EO(1631),
      zO = EO(1358),
      nO = EO(1772),
      dO = EO(6040),
      BO = EO(7395),
      HO = EO(1431),
      QO = EO(1461),
      hO = EO(1265);

    function VO(OO) {
      let {
        loading: yO,
        schematics: EO,
        onSchematicPicked: kO,
        selectedSchematicIdList: LO = [],
        disableAutoExport: BO
      } = OO;
      const {
        t: HO
      } = (0, zO.B)();
      return (0, hO.jsxs)("div", {
        className: "SchematicList",
        children: [yO && (0, hO.jsx)(nO.d, {}), !yO && 0 === EO.length && (0, hO.jsx)("div", {
          className: "NoSchematicsText",
          children: HO("worldBuilder:noSavedSchematic")
        }), !yO && EO.map((OO => (0, hO.jsx)(dO.d, {
          source: {
            type: "schematic",
            schematic: OO
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kO(OO)
          },
          isSelected: LO.includes(OO.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: OO.isAutoExported && BO,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, OO.schematicId)))]
      })
    }

    function tO(OO) {
      let {
        ownedSchematics: yO,
        currentWorldSchematicId: EO,
        onClose: LO
      } = OO;
      const {
        t: nO
      } = (0, zO.B)(), [dO, tO] = (0, kO.useState)(null);
      return (0, hO.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dO && (0, hO.jsxs)(hO.Fragment, {
          children: [(0, hO.jsx)(QO.c, {
            role: "heading",
            "aria-level": 1,
            children: nO("worldBuilder:schematicList")
          }), (0, hO.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, hO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nO("worldBuilder:clickSchematicForOptions")
            }), (0, hO.jsx)(HO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, hO.jsx)(VO, {
                loading: !1,
                schematics: yO,
                onSchematicPicked: OO => {
                  tO(OO)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== dO && (0, hO.jsx)(BO.i, {
          schematic: dO,
          inSourceWorld: dO.schematicId === EO,
          onSchematicUpdate: OO => {
            tO(OO)
          },
          onClose: () => {
            tO(null), LO()
          }
        })]
      })
    }

    function gO(OO) {
      let {
        ownedSchematics: yO,
        currentWorldSchematicId: EO,
        onClose: kO
      } = OO;
      LO.NotificationProvider.showCustomPopup({
        body: OO => (0, hO.jsx)(tO, {
          ownedSchematics: yO,
          currentWorldSchematicId: EO,
          onClose: OO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kO,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7374: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1772),
      dO = EO(4856),
      BO = EO(741),
      HO = EO(4804),
      QO = EO(6079),
      hO = EO(1265);

    function VO(OO) {
      let {
        game: yO
      } = OO;
      const EO = (0, BO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kO = (0, HO.g)(yO, EO),
        VO = (0, dO.f)(kO),
        tO = void 0 !== VO.blurhash;
      return (0, hO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [VO.isLoading && !tO && (0, hO.jsx)(nO.d, {
          loaderType: "Secondary"
        }), !VO.failed && (null !== VO.src || tO) && (0, hO.jsx)("div", {
          className: LO()("SchematicImage", QO.h, {
            SchematicImageFadeIn: VO.fadeIn && !tO
          }),
          style: (0, QO.e)(VO),
          children: (0, hO.jsx)(QO.b, {
            image: VO
          })
        }), VO.failed && (0, hO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hO.jsx)(zO.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7479: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => bO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(7438),
      dO = EO(1772),
      BO = EO(1358),
      HO = EO(5698),
      QO = EO(5813),
      hO = EO(1674),
      VO = EO(5700),
      tO = EO(7483),
      gO = EO(7491),
      wO = EO(1265);

    function bO(OO) {
      let {
        folderName: yO,
        onTexturePackUpdated: LO,
        disabled: bO = !1,
        maxFileSizeMb: DO,
        packOwner: UO
      } = OO;
      const {
        t: RO
      } = (0, BO.B)(), [KO, cO] = (0, kO.useState)(!1), [FO, fO] = (0, kO.useState)(null), [GO, ZO] = (0, kO.useState)(null), vO = (0, kO.useRef)(null);
      async function JO(OO) {
        cO(!0);
        try {
          const yO = await (0, HO.m)(OO);
          if ("customGame" === UO && (0, QO.f)(yO)) return void fO(RO(QO.b));
          if (void 0 !== DO) {
            const OO = JSON.stringify(yO).length / 1048576;
            if (OO > DO) return void fO(RO("customTexturePack:packTooBig", {
              size: OO.toFixed(1),
              max: DO
            }))
          }
          fO(null), ZO(null), LO(yO), vO.current = yO,
            function(OO, yO) {
              const kO = OO.modelOverrides;
              kO && Promise.all([EO.e(287), EO.e(286)]).then((() => EO(38447))).then((EO => {
                let {
                  packDisplayName: LO,
                  refusedPackModels: zO,
                  packModelSummary: nO
                } = EO;
                const dO = LO(OO.metaData);
                yO(nO(dO, zO(dO, kO, !1)))
              })).catch((OO => {
                console.error("Checking the texture pack's models failed:", OO)
              }))
            }(yO, (OO => {
              vO.current === yO && ZO(OO)
            }))
        } catch (yO) {
          if (yO instanceof VO.d) {
            const OO = "customTexturePack:invalidPack" !== yO.translationKey || (0, gO.c)() ? yO.translationKey : "customTexturePack:invalidPackZip";
            fO((0, tO.i)(RO, OO, yO.params))
          } else console.error("Couldn't read the texture pack", yO), fO(RO("customTexturePack:errorTitle"))
        } finally {
          cO(!1)
        }
      }
      const {
        getRootProps: pO,
        getInputProps: mO,
        isDragActive: jO,
        open: sO
      } = (0, nO.b)({
        onDrop: JO,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: bO
      });
      return (0, wO.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, wO.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [RO("settingsMenu:customTextureWarning"), ".", (0, wO.jsx)("br", {}), RO("settingsMenu:viewDocumentation"), ":", " ", (0, wO.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), FO && (0, wO.jsxs)("div", {
          className: "CustomTextureError",
          children: [RO("general:error"), ": ", FO]
        }), GO && (0, wO.jsx)("div", {
          className: "CustomTextureError",
          children: GO
        }), (0, wO.jsxs)("div", {
          ...pO({
            className: zO()("CustomTextureFolderUpload", {
              ActiveDrag: jO,
              Disabled: bO
            })
          }),
          children: [(0, wO.jsx)("input", {
            ...mO({
              webkitdirectory: "true"
            })
          }), KO && (0, wO.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, wO.jsx)(dO.d, {})
          }), !KO && !jO && yO && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, wO.jsx)(hO.c, {
                name: "folder-image"
              })
            }), (0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: yO
            })]
          }), !KO && (jO || !yO) && (0, wO.jsxs)(wO.Fragment, {
            children: [(0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, wO.jsx)(hO.c, {
                name: "up-from-bracket"
              })
            }), (0, wO.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: RO((0, gO.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !KO && (0, wO.jsx)(gO.b, {
            disabled: bO,
            openFolderPicker: sO,
            onFiles: OO => {
              JO(OO)
            }
          })]
        })]
      })
    }
  },
  7491: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      c: () => HO
    });
    var kO = EO(58),
      LO = EO(1768),
      zO = EO(1358),
      nO = EO(92),
      dO = EO(5651),
      BO = EO(1265);

    function HO() {
      return !(0, nO.isMobile)()
    }

    function QO(OO) {
      let {
        disabled: yO,
        openFolderPicker: EO,
        onFiles: nO
      } = OO;
      const {
        t: QO
      } = (0, zO.B)(), hO = (0, kO.useRef)(null);
      return (0, BO.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, BO.jsx)("input", {
          ref: hO,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(OO) {
            const yO = Array.from(OO.target.files);
            OO.target.value = "", nO(yO)
          }
        }), HO() && (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: EO,
          children: QO("general:chooseFolder")
        }), (0, BO.jsx)(LO.d, {
          disabled: yO,
          onClick: () => {
            (0, dO.f)(hO.current)
          },
          children: QO("general:chooseZip")
        })]
      })
    }
  },
  7470: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      f: () => bO
    });
    var kO = EO(5698),
      LO = EO(2799),
      zO = EO(58),
      nO = EO(1230),
      dO = EO.n(nO),
      BO = EO(1431),
      HO = EO(1772),
      QO = EO(5689),
      hO = EO(1631),
      VO = EO(7479),
      tO = EO(7499),
      gO = EO(1265);

    function wO() {
      var OO;
      const [, yO] = (0, zO.useReducer)((OO => OO + 1), 0);

      function EO(OO) {
        QO.c.setFromJson(OO, "player");
        const EO = QO.c.saveTexturePack(),
          kO = QO.c.toJson();
        EO.then((OO => {
          OO && (0, tO.d)(kO)
        })), yO()
      }
      async function nO(OO) {
        if (QO.c.getId() !== OO.metaData.id) {
          if (QO.c.getId() === LO.n.CUSTOM && QO.c.getFromFolderName()) {
            const OO = hO.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await OO.getResult()) return
          }
          EO(OO)
        }
      }
      const dO = kO.e,
        BO = [dO, ...Object.values(LO.n).filter((OO => OO !== dO))];
      return (0, gO.jsx)(gO.Fragment, {
        children: (0, gO.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, gO.jsx)("div", {
            className: "TexturePackList",
            children: BO.map((OO => (0, gO.jsx)(bO, {
              id: OO,
              isSelected: OO === QO.c.getId(),
              setSelected: nO
            }, OO)))
          }), QO.c.getId() === LO.n.CUSTOM && (0, gO.jsx)(VO.e, {
            folderName: null !== (OO = QO.c.getFromFolderName()) && void 0 !== OO ? OO : null,
            onTexturePackUpdated: function(OO) {
              EO(OO)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function bO(OO) {
      let {
        id: yO,
        isSelected: EO,
        setSelected: nO,
        disabled: QO = !1
      } = OO;
      const [hO, VO] = (0, zO.useState)(!0), [tO, wO] = (0, zO.useState)(""), [bO, DO] = (0, zO.useState)(""), [UO, RO] = (0, zO.useState)(""), KO = (0, zO.useRef)({});
      return (0, zO.useEffect)((() => {
        (0, kO.l)(yO).then((OO => {
          var yO;
          OO && (KO.current = OO, VO(!1), wO(KO.current.metaData.name), DO(KO.current.metaData.author), RO(null !== (yO = KO.current.metaData.previewImage) && void 0 !== yO ? yO : ""))
        })).catch((OO => {
          console.warn(`Failed to fetch texture pack ${yO}`, OO)
        }))
      }), [yO]), (0, gO.jsxs)(BO.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": QO || void 0,
        className: dO()("TexturePack", {
          Selected: EO,
          Custom: yO === LO.n.CUSTOM,
          Disabled: QO
        }),
        onClick: () => {
          hO || QO || nO(KO.current)
        },
        children: [(0, gO.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: UO ? `url(${UO})` : void 0
          }
        }), hO && (0, gO.jsx)("div", {
          className: "TexturePackName",
          children: (0, gO.jsx)(HO.d, {})
        }), !hO && tO && (0, gO.jsx)("div", {
          className: "TexturePackName",
          children: tO
        }), !hO && bO && (0, gO.jsx)("div", {
          className: "TexturePackAuthor",
          children: bO
        })]
      })
    }
  },
  7483: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      f: () => nO,
      i: () => zO
    });
    var kO = EO(5394);
    const LO = [OO => OO.strict ? "strict" : "nonStrict", OO => OO.program];

    function zO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kO = {};
      for (const LO in EO) kO[LO] = `\0${LO}\0`;
      return OO(yO, kO).replace(/\0(\w+)\0/g, ((OO, yO) => EO[yO]))
    }

    function nO(OO) {
      return null === OO.file ? null : OO.line > 0 ? `${OO.file}:${OO.line}` : OO.file
    }

    function dO(OO) {
      const yO = new Map(OO.map((OO => [BO(OO).join("."), OO])));
      if (0 === yO.size) return [];
      const EO = QO([...yO.values()]);
      return 0 === EO[0].length ? [] : EO
    }

    function BO(OO) {
      return LO.map((yO => yO(OO)))
    }
    const HO = LO.map((OO => new Set(kO.f.map(OO)).size));

    function QO(OO) {
      const yO = LO.map((yO => new Set(OO.map(yO)))),
        EO = yO.reduce(((OO, yO) => OO * yO.size), 1),
        kO = yO.every(((OO, yO) => 1 === OO.size || OO.size === HO[yO]));
      if (EO === OO.length && kO) return [LO.filter(((OO, EO) => 1 === yO[EO].size)).map((yO => yO(OO[0])))];
      let zO = null;
      for (let nO = 0; nO < LO.length; nO++) {
        if (1 === yO[nO].size) continue;
        const EO = hO(OO, LO[nO]).flatMap(QO);
        (null === zO || EO.length < zO.length) && (zO = EO)
      }
      return zO
    }

    function hO(OO, yO) {
      const EO = new Map;
      for (const LO of OO) {
        var kO;
        const OO = yO(LO);
        EO.set(OO, [...null !== (kO = EO.get(OO)) && void 0 !== kO ? kO : [], LO])
      }
      return [...EO.values()]
    }
  },
  54813: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      runClientGameMessage: () => xO
    });
    var kO = EO(3217),
      LO = EO(699),
      zO = EO(3244),
      nO = EO(1611),
      dO = EO(37479),
      BO = EO(7438),
      HO = EO(1230),
      QO = EO.n(HO),
      hO = EO(58),
      VO = EO(1631),
      tO = EO(1768),
      gO = EO(404),
      wO = EO(1358),
      bO = EO(1674),
      DO = EO(1431),
      UO = EO(1461),
      RO = EO(1265);

    function KO(OO) {
      let {
        onFilePicked: yO
      } = OO;
      const {
        t: EO
      } = (0, wO.B)(), [kO, LO] = (0, hO.useState)(null), {
        getRootProps: zO,
        getInputProps: nO,
        isDragActive: dO
      } = (0, BO.b)({
        onDrop: OO => {
          OO.length > 0 && LO(OO[0])
        },
        useFsAccessApi: !1
      }), HO = kO && kO.size > 1024 * gO.Gc;
      return (0, RO.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, RO.jsxs)("div", {
          ...zO({
            className: QO()("SchematicUpload", {
              ActiveDrag: dO
            })
          }),
          children: [(0, RO.jsx)("input", {
            ...nO({
              accept: ".bloxdschem"
            })
          }), !dO && kO ? (0, RO.jsxs)(RO.Fragment, {
            children: [(0, RO.jsx)("div", {
              className: QO()("SchematicUploadIcon", "Active", {
                TooBig: HO
              }),
              children: (0, RO.jsx)(bO.c, {
                name: "file-lines"
              })
            }), (0, RO.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: kO.name
            })]
          }) : (0, RO.jsxs)(RO.Fragment, {
            children: [(0, RO.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, RO.jsx)(bO.c, {
                name: "up-from-bracket"
              })
            }), (0, RO.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: EO("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, RO.jsx)(tO.j, {
          disabled: HO || !kO,
          className: "SchematicUploadButton",
          onClick: () => {
            !HO && kO && yO(kO)
          },
          children: HO ? EO("worldBuilder:fileTooBig", {
            maxSizeKb: gO.Gc
          }) : EO("worldBuilder:upload")
        })]
      })
    }

    function cO(OO) {
      let {
        ownedSchematics: yO,
        onClose: EO,
        onChosenPreset: kO,
        onChosenFile: LO
      } = OO;
      const {
        t: zO
      } = (0, wO.B)();
      return (0, RO.jsxs)(RO.Fragment, {
        children: [(0, RO.jsx)(UO.c, {
          role: "heading",
          "aria-level": 1,
          children: zO("worldBuilder:loadSchematic")
        }), (0, RO.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, RO.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: zO("worldBuilder:chooseOneOfYourSchematics")
          }), (0, RO.jsx)(DO.b, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, RO.jsx)(dO.c, {
              schematics: yO,
              onSchematicPicked: OO => {
                kO(OO.schematicId), EO()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, RO.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: zO("worldBuilder:uploadNewSchematic")
          }), (0, RO.jsx)(KO, {
            onFilePicked: async OO => {
              try {
                await LO(OO)
              } catch (yO) {
                console.warn("Schematic upload failed", yO)
              } finally {
                EO()
              }
            }
          })]
        })]
      })
    }
    var FO = EO(7395),
      fO = EO(2086),
      GO = EO(6302),
      ZO = EO(393);

    function vO(OO) {
      var yO;
      let {
        ownedSchematics: EO,
        onClose: kO,
        onChosenEdit: LO,
        onChosenNew: zO,
        onChosenDownload: nO
      } = OO;
      const {
        t: BO
      } = (0, wO.B)(), [HO, QO] = (0, hO.useState)("choose"), [VO, gO] = (0, hO.useState)(null), [bO, KO] = (0, hO.useState)(null);
      return (0, RO.jsxs)(RO.Fragment, {
        children: [(0, RO.jsx)(UO.c, {
          role: "heading",
          "aria-level": 1,
          children: BO("worldBuilder:saveSchematic")
        }), (0, RO.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === HO && (0, RO.jsxs)(RO.Fragment, {
            children: [(0, RO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: BO("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, RO.jsx)(DO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, RO.jsx)(dO.c, {
                schematics: EO,
                onSchematicPicked: OO => {
                  gO(OO.schematicId), KO("existing"), QO("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, RO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: BO("general:otherOptions")
            }), (0, RO.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, RO.jsx)(tO.j, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  KO("new"), QO("save")
                },
                children: BO("worldBuilder:saveAsNewSchematic")
              }), (0, RO.jsx)(tO.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  KO("file"), QO("save")
                },
                children: BO("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== HO && (0, RO.jsx)(JO, {
            type: bO,
            ownedSchematics: EO,
            onSubmit: (OO, yO, EO) => {
              "file" === bO ? nO(yO, OO) : "new" === bO ? zO(yO, EO, OO) : LO(VO, yO, EO, OO), kO()
            },
            onBack: () => {
              QO("choose")
            },
            prepopName: "existing" === bO ? null === (yO = EO.find((OO => OO.schematicId === VO))) || void 0 === yO ? void 0 : yO.name : null
          })]
        })]
      })
    }

    function JO(OO) {
      let {
        type: yO,
        prepopName: EO,
        ownedSchematics: kO,
        onSubmit: LO,
        onBack: zO
      } = OO;
      const {
        t: nO
      } = (0, wO.B)(), [dO, BO] = (0, hO.useState)(""), [HO, VO] = (0, hO.useState)(""), [gO, bO] = (0, hO.useState)(null), [DO, UO] = (0, hO.useState)(!0), KO = OO => {
        var LO;
        OO = null !== (LO = OO) && void 0 !== LO ? LO : dO;
        const zO = (0, ZO.nb)(OO, "new" === yO || "existing" === yO && OO !== EO);
        return zO ? (bO(nO(zO.translationKey, zO.params)), !1) : "new" === yO && kO.find((yO => yO.name === OO)) ? (bO(nO("worldBuilder:schematicAlreadyExists")), !1) : (bO(null), !0)
      };
      return (0, RO.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, RO.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: nO("general:name")
        }), (0, RO.jsx)(fO.d, {
          className: QO()("SaveSchematicName", {
            Error: gO
          }),
          forcedText: EO,
          onValueChange: OO => {
            BO(OO), KO(OO)
          },
          placeholderText: nO("worldBuilder:schematicNamePlaceholder"),
          maxLength: ZO.eb
        }), (0, RO.jsx)("h2", {
          className: QO()("SaveSchematicError", {
            Hidden: !gO
          }),
          children: gO
        }), (0, RO.jsx)("h2", {
          className: QO()("SchematicPopupSubtitle", {
            Hidden: "file" === yO
          }),
          children: nO("general:description")
        }), (0, RO.jsx)(fO.d, {
          className: QO()("SaveSchematicDescription", {
            Hidden: "file" === yO
          }),
          onValueChange: VO,
          placeholderText: nO("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: ZO.db,
          useTextarea: !0
        }), (0, RO.jsxs)("div", {
          className: QO()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === yO
          }),
          children: [(0, RO.jsx)(GO.d, {
            checked: DO,
            onChange: OO => {
              UO(OO.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, RO.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: nO("existing" === yO ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === yO && (0, RO.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: nO("worldBuilder:lobbyCodeWarning")
        }), (0, RO.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, RO.jsx)(tO.j, {
            className: "SaveSchematicButton",
            onClick: () => {
              KO() && LO(DO, dO, HO)
            },
            children: nO("file" === yO ? "general:download" : "general:save")
          }), (0, RO.jsx)(tO.N, {
            className: "SaveSchematicButton",
            onClick: zO,
            children: nO("general:cancel")
          })]
        })]
      })
    }
    var pO = EO(1812),
      mO = EO(1400),
      jO = EO(1286);
    async function sO(OO) {
      var yO;
      let EO;
      try {
        const yO = await jO.userContextManager.getCurrentUserContext();
        EO = await pO.d.makeSocialApiRequest("/social/get-custom-game-live-counts", yO, {
          schematicId: OO
        })
      } catch (zO) {
        return console.warn("Couldn't count a custom game's players before saving over it", zO), !0
      }
      if (!((null === (yO = EO) || void 0 === yO ? void 0 : yO.players) >= 1)) return !0;
      const kO = function(OO) {
          let {
            lobbies: yO,
            players: EO
          } = OO;
          return yO > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : EO > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(EO),
        LO = (0, wO.q)(mO.d.get().getCurrentLanguageCode(), kO);
      return !0 === await VO.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: kO,
        textOpts: {
          title: {
            lobbies: EO.lobbies.toLocaleString(LO),
            players: EO.players.toLocaleString(LO)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        destructive: !0,
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var oO = EO(2436),
      iO = EO(1363),
      lO = EO(2158),
      TO = EO(41522);
    let uO = null;

    function qO(OO) {
      oO.gameBridge.send("sendChatMessage", {
        Rd: `//export ${OO}`,
        channelName: null
      })
    }

    function xO(OO, yO) {
      if ("devDownloadJson" !== OO) ! function(OO, yO) {
        const EO = iO.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, nO.e)().websocketUrl);
        let BO = !1;
        const HO = async (OO, yO) => {
          if (BO) return;
          BO = !0;
          const {
            gameNameWithVariation: kO,
            lobbyName: LO
          } = (0, nO.e)(), dO = {
            gameNameWithVariation: kO,
            lobbyName: LO
          };
          return await (0, jO.postJsonWithMetricsCookiesAndJsonResponse)(`${EO}/schematic/${OO}`, zO.r[OO].toBuffer({
            ...dO,
            ...yO
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === OO) {
          let OO = !1;
          ! function(OO) {
            let {
              ownedSchematics: yO,
              onChosenDownload: EO,
              onChosenEdit: kO,
              onChosenNew: LO,
              onClose: zO
            } = OO;
            VO.NotificationProvider.showCustomPopup({
              body: OO => (0, RO.jsx)(vO, {
                ownedSchematics: yO,
                onChosenDownload: EO,
                onChosenEdit: kO,
                onChosenNew: LO,
                onClose: OO
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: zO,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: yO,
            onChosenDownload: (OO, yO) => {
              HO("download-schematic", {
                name: OO,
                includeLobbyCode: yO
              }).then((yO => {
                let {
                  buffer: {
                    data: EO
                  }
                } = yO;
                const LO = kO.Hh.from(EO);
                (0, lO.downloadBlob)(new Blob([LO], {
                  type: "application/octet-stream"
                }), `${OO}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (OO) return;
              HO("cancel", {})
            },
            onChosenEdit: (yO, EO, kO, LO) => {
              const zO = {
                schematicId: yO,
                name: EO,
                description: kO,
                includeLobbyCode: LO
              };
              OO = !0, sO(yO).then((OO => {
                if (OO) HO("save-to-profile", zO);
                else {
                  HO("cancel", {})
                }
              }))
            },
            onChosenNew: (OO, yO, EO) => {
              HO("save-to-profile", {
                schematicId: null,
                name: OO,
                description: yO,
                includeLobbyCode: EO
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === OO) ! function(OO) {
          let {
            ownedSchematics: yO,
            onChosenFile: EO,
            onChosenPreset: kO,
            onClose: LO
          } = OO;
          VO.NotificationProvider.showCustomPopup({
            body: OO => (0, RO.jsx)(cO, {
              ownedSchematics: yO,
              onChosenFile: EO,
              onChosenPreset: kO,
              onClose: OO
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: LO,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: yO,
          onChosenFile: async OO => {
            const yO = kO.Hh.from(await OO.arrayBuffer()),
              {
                gameNameWithVariation: LO,
                lobbyName: dO
              } = (0, nO.e)();
            await (0, jO.postBinaryWithMetricsCookiesAndCustomResponse)(`${EO}/schematic/upload-schematic`, zO.r["upload-schematic"].toBuffer({
              gameNameWithVariation: LO,
              lobbyName: dO,
              schematic: yO
            }), {
              retries: 1
            }, jO.HttpPayloadType.json)
          },
          onChosenPreset: OO => {
            HO("load-from-profile", {
              schematicId: OO
            })
          },
          onClose: () => {
            HO("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === OO)(0, dO.f)({
          ownedSchematics: Array.isArray(yO) ? yO : yO.schematics,
          currentWorldSchematicId: Array.isArray(yO) ? null : yO.currentWorldSchematicId,
          onClose: () => {
            HO("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === OO) {
          var QO;
          const OO = null !== (QO = yO.schematic) && void 0 !== QO ? QO : yO;
          (0, FO.m)({
            schematic: OO,
            inSourceWorld: OO.schematicId === yO.currentWorldSchematicId,
            presetGameCategory: (0, TO.i)(),
            onClose: () => {
              HO("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === OO) {
          var hO;
          if (!Array.isArray(yO) || "string" !== typeof yO[0] || "string" !== typeof yO[1]) return;
          const [OO, EO] = yO;
          if ((null === (hO = uO) || void 0 === hO ? void 0 : hO.token) === EO) return void(null !== uO.answer && qO(uO.answer));
          const kO = {
            token: EO,
            answer: null
          };
          uO = kO, sO(OO).then((OO => {
            kO.answer = `${OO?LO.m:LO.l}${EO}`, qO(kO.answer)
          }))
        } else console.error(`Unknown plugin message type ${OO}`)
      }(OO, yO);
      else {
        const OO = JSON.stringify(yO.data, null, 2);
        (0, lO.downloadBlob)(new Blob([OO], {
          type: "application/json"
        }), yO.filename)
      }
    }
  },
  7505: (OO, yO, EO) => {
    function kO(OO, yO) {
      return nO(OO, yO)
    }

    function LO(OO, yO) {
      return nO(zO(OO), zO(yO))
    }

    function zO(OO) {
      var yO, EO, kO, LO, zO;
      return {
        textureOverrides: null !== (yO = OO.textureOverrides) && void 0 !== yO ? yO : {},
        modelOverrides: null !== (EO = OO.modelOverrides) && void 0 !== EO ? EO : {},
        skyBoxes: null !== (kO = OO.skyBoxes) && void 0 !== kO ? kO : {},
        customCss: null !== (LO = OO.customCss) && void 0 !== LO ? LO : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zO = OO.animations) && void 0 !== zO ? zO : {}
      }
    }

    function nO(OO, yO) {
      if (OO === yO) return !0;
      if ("object" !== typeof OO || "object" !== typeof yO || null === OO || null === yO || Array.isArray(OO) !== Array.isArray(yO)) return !1;
      const EO = OO,
        kO = yO,
        LO = Object.keys(EO);
      return LO.length === Object.keys(kO).length && LO.every((OO => Object.prototype.hasOwnProperty.call(kO, OO) && nO(EO[OO], kO[OO])))
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  7499: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => dO
    });
    var kO = EO(2799),
      LO = EO(7505);
    let zO = null;

    function nO(OO) {
      zO = {
        pack: OO.metaData.id === kO.b ? null : OO
      }
    }

    function dO(OO) {
      return !(null === zO || !(0, LO.f)(zO.pack, OO)) && (zO = null, !0)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);