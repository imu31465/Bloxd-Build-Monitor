export const id = 144;
export const ids = [144];
export const modules = {
  7736: (DD, JD, FD) => {
    var kD = FD(7739);

    function sD() {}

    function UD() {}
    UD.resetWarningCache = sD, DD.exports = function() {
      function DD(DD, JD, FD, sD, UD, xD) {
        if (xD !== kD) {
          var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw dD.name = "Invariant Violation", dD
        }
      }

      function JD() {
        return DD
      }
      DD.isRequired = DD;
      var FD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: JD,
        element: DD,
        elementType: DD,
        instanceOf: JD,
        node: DD,
        objectOf: JD,
        oneOf: JD,
        oneOfType: JD,
        shape: JD,
        exact: JD,
        checkPropTypes: UD,
        resetWarningCache: sD
      };
      return FD.PropTypes = FD, FD
    }
  },
  7727: (DD, JD, FD) => {
    DD.exports = FD(7736)()
  },
  7739: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37991: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      d: () => yD
    });
    var kD = FD(66),
      sD = FD(1748),
      UD = FD(1447),
      xD = FD(1875),
      dD = FD(6275),
      uD = FD(7673),
      pD = FD(1530),
      zD = FD(1558),
      jD = FD(1349);

    function tD(DD) {
      let {
        loading: JD,
        schematics: FD,
        onSchematicPicked: kD,
        selectedSchematicIdList: sD = [],
        disableAutoExport: uD
      } = DD;
      const {
        t: pD
      } = (0, UD.I)();
      return (0, jD.jsxs)("div", {
        className: "SchematicList",
        children: [JD && (0, jD.jsx)(xD.c, {}), !JD && 0 === FD.length && (0, jD.jsx)("div", {
          className: "NoSchematicsText",
          children: pD("worldBuilder:noSavedSchematic")
        }), !JD && FD.map((DD => (0, jD.jsx)(dD.h, {
          source: {
            type: "schematic",
            schematic: DD
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kD(DD)
          },
          isSelected: sD.includes(DD.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: DD.isAutoExported && uD,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, DD.schematicId)))]
      })
    }

    function eD(DD) {
      let {
        ownedSchematics: JD,
        currentWorldSchematicId: FD,
        onClose: sD
      } = DD;
      const {
        t: xD
      } = (0, UD.I)(), [dD, eD] = (0, kD.useState)(null);
      return (0, jD.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dD && (0, jD.jsxs)(jD.Fragment, {
          children: [(0, jD.jsx)(zD.c, {
            role: "heading",
            "aria-level": 1,
            children: xD("worldBuilder:schematicList")
          }), (0, jD.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, jD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: xD("worldBuilder:clickSchematicForOptions")
            }), (0, jD.jsx)(pD.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, jD.jsx)(tD, {
                loading: !1,
                schematics: JD,
                onSchematicPicked: DD => {
                  eD(DD)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== dD && (0, jD.jsx)(uD.j, {
          schematic: dD,
          inSourceWorld: dD.schematicId === FD,
          onSchematicUpdate: DD => {
            eD(DD)
          },
          onClose: () => {
            eD(null), sD()
          }
        })]
      })
    }

    function yD(DD) {
      let {
        ownedSchematics: JD,
        currentWorldSchematicId: FD,
        onClose: kD
      } = DD;
      sD.NotificationProvider.showCustomPopup({
        body: DD => (0, jD.jsx)(eD, {
          ownedSchematics: JD,
          currentWorldSchematicId: FD,
          onClose: DD
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kD,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7660: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(1875),
      dD = FD(4987),
      uD = FD(791),
      pD = FD(4928),
      zD = FD(6306),
      jD = FD(1349);

    function tD(DD) {
      let {
        game: JD
      } = DD;
      const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kD = (0, pD.f)(JD, FD),
        tD = (0, dD.e)(kD),
        eD = void 0 !== tD.blurhash;
      return (0, jD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
          loaderType: "Secondary"
        }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
          className: sD()("SchematicImage", zD.i, {
            SchematicImageFadeIn: tD.fadeIn && !eD
          }),
          style: (0, zD.h)(tD),
          children: (0, jD.jsx)(zD.e, {
            image: tD
          })
        }), tD.failed && (0, jD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jD.jsx)(UD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7763: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(7723),
      dD = FD(1875),
      uD = FD(1447),
      pD = FD(5916),
      zD = FD(6033),
      jD = FD(1788),
      tD = FD(5924),
      eD = FD(7772),
      yD = FD(7781),
      hD = FD(1349);

    function rD(DD) {
      let {
        folderName: JD,
        onTexturePackUpdated: sD,
        disabled: rD = !1,
        maxFileSizeMb: GD,
        packOwner: BD
      } = DD;
      const {
        t: LD
      } = (0, uD.I)(), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), CD = (0, kD.useRef)(null);
      async function ZD(DD) {
        fD(!0);
        try {
          const JD = await (0, pD.k)(DD);
          if ("customGame" === BD && (0, zD.k)(JD)) return void qD(LD(zD.d));
          if (void 0 !== GD) {
            const DD = JSON.stringify(JD).length / 1048576;
            if (DD > GD) return void qD(LD("customTexturePack:packTooBig", {
              size: DD.toFixed(1),
              max: GD
            }))
          }
          qD(null), cD(null), sD(JD), CD.current = JD,
            function(DD, JD) {
              const kD = DD.modelOverrides;
              kD && Promise.all([FD.e(300), FD.e(299)]).then((() => FD(39096))).then((FD => {
                let {
                  packDisplayName: sD,
                  refusedPackModels: UD,
                  packModelSummary: xD
                } = FD;
                const dD = sD(DD.metaData);
                JD(xD(dD, UD(dD, kD, !1)))
              })).catch((DD => {
                console.error("Checking the texture pack's models failed:", DD)
              }))
            }(JD, (DD => {
              CD.current === JD && cD(DD)
            }))
        } catch (JD) {
          if (JD instanceof tD.d) {
            const DD = "customTexturePack:invalidPack" !== JD.translationKey || (0, yD.f)() ? JD.translationKey : "customTexturePack:invalidPackZip";
            qD((0, eD.f)(LD, DD, JD.params))
          } else console.error("Couldn't read the texture pack", JD), qD(LD("customTexturePack:errorTitle"))
        } finally {
          fD(!1)
        }
      }
      const {
        getRootProps: VD,
        getInputProps: bD,
        isDragActive: TD,
        open: iD
      } = (0, xD.d)({
        onDrop: ZD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: rD
      });
      return (0, hD.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, hD.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [LD("settingsMenu:customTextureWarning"), ".", (0, hD.jsx)("br", {}), LD("settingsMenu:viewDocumentation"), ":", " ", (0, hD.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), nD && (0, hD.jsxs)("div", {
          className: "CustomTextureError",
          children: [LD("general:error"), ": ", nD]
        }), ID && (0, hD.jsx)("div", {
          className: "CustomTextureError",
          children: ID
        }), (0, hD.jsxs)("div", {
          ...VD({
            className: UD()("CustomTextureFolderUpload", {
              ActiveDrag: TD,
              Disabled: rD
            })
          }),
          children: [(0, hD.jsx)("input", {
            ...bD({
              webkitdirectory: "true"
            })
          }), SD && (0, hD.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, hD.jsx)(dD.c, {})
          }), !SD && !TD && JD && (0, hD.jsxs)(hD.Fragment, {
            children: [(0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, hD.jsx)(jD.e, {
                name: "folder-image"
              })
            }), (0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: JD
            })]
          }), !SD && (TD || !JD) && (0, hD.jsxs)(hD.Fragment, {
            children: [(0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, hD.jsx)(jD.e, {
                name: "up-from-bracket"
              })
            }), (0, hD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: LD((0, yD.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !SD && (0, hD.jsx)(yD.e, {
            disabled: rD,
            openFolderPicker: iD,
            onFiles: DD => {
              ZD(DD)
            }
          })]
        })]
      })
    }
  },
  7781: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => pD
    });
    var kD = FD(66),
      sD = FD(1862),
      UD = FD(1447),
      xD = FD(105),
      dD = FD(5864),
      uD = FD(1349);

    function pD() {
      return !(0, xD.isMobile)()
    }

    function zD(DD) {
      let {
        disabled: JD,
        openFolderPicker: FD,
        onFiles: xD
      } = DD;
      const {
        t: zD
      } = (0, UD.I)(), jD = (0, kD.useRef)(null);
      return (0, uD.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uD.jsx)("input", {
          ref: jD,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(DD) {
            const JD = Array.from(DD.target.files);
            DD.target.value = "", xD(JD)
          }
        }), pD() && (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: FD,
          children: zD("general:chooseFolder")
        }), (0, uD.jsx)(sD.h, {
          disabled: JD,
          onClick: () => {
            (0, dD.e)(jD.current)
          },
          children: zD("general:chooseZip")
        })]
      })
    }
  },
  7757: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      g: () => rD
    });
    var kD = FD(5916),
      sD = FD(3047),
      UD = FD(66),
      xD = FD(1319),
      dD = FD.n(xD),
      uD = FD(1530),
      pD = FD(1875),
      zD = FD(5913),
      jD = FD(1748),
      tD = FD(7763),
      eD = FD(7784),
      yD = FD(1349);

    function hD() {
      var DD;
      const [, JD] = (0, UD.useReducer)((DD => DD + 1), 0);

      function FD(DD) {
        zD.c.setFromJson(DD, "player");
        const FD = zD.c.saveTexturePack(),
          kD = zD.c.toJson();
        FD.then((DD => {
          DD && (0, eD.d)(kD)
        })), JD()
      }
      async function xD(DD) {
        if (zD.c.getId() !== DD.metaData.id) {
          if (zD.c.getId() === sD.p.CUSTOM && zD.c.getFromFolderName()) {
            const DD = jD.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await DD.getResult()) return
          }
          FD(DD)
        }
      }
      const dD = kD.c,
        uD = [dD, ...Object.values(sD.p).filter((DD => DD !== dD))];
      return (0, yD.jsx)(yD.Fragment, {
        children: (0, yD.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, yD.jsx)("div", {
            className: "TexturePackList",
            children: uD.map((DD => (0, yD.jsx)(rD, {
              id: DD,
              isSelected: DD === zD.c.getId(),
              setSelected: xD
            }, DD)))
          }), zD.c.getId() === sD.p.CUSTOM && (0, yD.jsx)(tD.d, {
            folderName: null !== (DD = zD.c.getFromFolderName()) && void 0 !== DD ? DD : null,
            onTexturePackUpdated: function(DD) {
              FD(DD)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function rD(DD) {
      let {
        id: JD,
        isSelected: FD,
        setSelected: xD,
        disabled: zD = !1
      } = DD;
      const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
      return (0, UD.useEffect)((() => {
        (0, kD.j)(JD).then((DD => {
          var JD;
          DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
        })).catch((DD => {
          console.warn(`Failed to fetch texture pack ${JD}`, DD)
        }))
      }), [JD]), (0, yD.jsxs)(uD.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": zD || void 0,
        className: dD()("TexturePack", {
          Selected: FD,
          Custom: JD === sD.p.CUSTOM,
          Disabled: zD
        }),
        onClick: () => {
          jD || zD || xD(SD.current)
        },
        children: [(0, yD.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: BD ? `url(${BD})` : void 0
          }
        }), jD && (0, yD.jsx)("div", {
          className: "TexturePackName",
          children: (0, yD.jsx)(pD.c, {})
        }), !jD && eD && (0, yD.jsx)("div", {
          className: "TexturePackName",
          children: eD
        }), !jD && rD && (0, yD.jsx)("div", {
          className: "TexturePackAuthor",
          children: rD
        })]
      })
    }
  },
  7772: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      d: () => xD,
      f: () => UD
    });
    var kD = FD(5579);
    const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];

    function UD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kD = {};
      for (const sD in FD) kD[sD] = `\0${sD}\0`;
      return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
    }

    function xD(DD) {
      return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
    }

    function dD(DD) {
      const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
      if (0 === JD.size) return [];
      const FD = zD([...JD.values()]);
      return 0 === FD[0].length ? [] : FD
    }

    function uD(DD) {
      return sD.map((JD => JD(DD)))
    }
    const pD = sD.map((DD => new Set(kD.e.map(DD)).size));

    function zD(DD) {
      const JD = sD.map((JD => new Set(DD.map(JD)))),
        FD = JD.reduce(((DD, JD) => DD * JD.size), 1),
        kD = JD.every(((DD, JD) => 1 === DD.size || DD.size === pD[JD]));
      if (FD === DD.length && kD) return [sD.filter(((DD, FD) => 1 === JD[FD].size)).map((JD => JD(DD[0])))];
      let UD = null;
      for (let xD = 0; xD < sD.length; xD++) {
        if (1 === JD[xD].size) continue;
        const FD = jD(DD, sD[xD]).flatMap(zD);
        (null === UD || FD.length < UD.length) && (UD = FD)
      }
      return UD
    }

    function jD(DD, JD) {
      const FD = new Map;
      for (const sD of DD) {
        var kD;
        const DD = JD(sD);
        FD.set(DD, [...null !== (kD = FD.get(DD)) && void 0 !== kD ? kD : [], sD])
      }
      return [...FD.values()]
    }
  },
  55812: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      runClientGameMessage: () => aD
    });
    var kD = FD(3335),
      sD = FD(734),
      UD = FD(3368),
      xD = FD(1725),
      dD = FD(37991),
      uD = FD(7723),
      pD = FD(1319),
      zD = FD.n(pD),
      jD = FD(66),
      tD = FD(1748),
      eD = FD(1862),
      yD = FD(424),
      hD = FD(1447),
      rD = FD(1788),
      GD = FD(1530),
      BD = FD(1558),
      LD = FD(1349);

    function SD(DD) {
      let {
        onFilePicked: JD
      } = DD;
      const {
        t: FD
      } = (0, hD.I)(), [kD, sD] = (0, jD.useState)(null), {
        getRootProps: UD,
        getInputProps: xD,
        isDragActive: dD
      } = (0, uD.d)({
        onDrop: DD => {
          DD.length > 0 && sD(DD[0])
        },
        useFsAccessApi: !1
      }), pD = kD && kD.size > 1024 * yD.gd;
      return (0, LD.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, LD.jsxs)("div", {
          ...UD({
            className: zD()("SchematicUpload", {
              ActiveDrag: dD
            })
          }),
          children: [(0, LD.jsx)("input", {
            ...xD({
              accept: ".bloxdschem"
            })
          }), !dD && kD ? (0, LD.jsxs)(LD.Fragment, {
            children: [(0, LD.jsx)("div", {
              className: zD()("SchematicUploadIcon", "Active", {
                TooBig: pD
              }),
              children: (0, LD.jsx)(rD.e, {
                name: "file-lines"
              })
            }), (0, LD.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: kD.name
            })]
          }) : (0, LD.jsxs)(LD.Fragment, {
            children: [(0, LD.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, LD.jsx)(rD.e, {
                name: "up-from-bracket"
              })
            }), (0, LD.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: FD("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, LD.jsx)(eD.q, {
          disabled: pD || !kD,
          className: "SchematicUploadButton",
          onClick: () => {
            !pD && kD && JD(kD)
          },
          children: pD ? FD("worldBuilder:fileTooBig", {
            maxSizeKb: yD.gd
          }) : FD("worldBuilder:upload")
        })]
      })
    }

    function fD(DD) {
      let {
        ownedSchematics: JD,
        onClose: FD,
        onChosenPreset: kD,
        onChosenFile: sD
      } = DD;
      const {
        t: UD
      } = (0, hD.I)();
      return (0, LD.jsxs)(LD.Fragment, {
        children: [(0, LD.jsx)(BD.c, {
          role: "heading",
          "aria-level": 1,
          children: UD("worldBuilder:loadSchematic")
        }), (0, LD.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, LD.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: UD("worldBuilder:chooseOneOfYourSchematics")
          }), (0, LD.jsx)(GD.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, LD.jsx)(dD.b, {
              schematics: JD,
              onSchematicPicked: DD => {
                kD(DD.schematicId), FD()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, LD.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: UD("worldBuilder:uploadNewSchematic")
          }), (0, LD.jsx)(SD, {
            onFilePicked: async DD => {
              try {
                await sD(DD)
              } catch (JD) {
                console.warn("Schematic upload failed", JD)
              } finally {
                FD()
              }
            }
          })]
        })]
      })
    }
    var nD = FD(7673),
      qD = FD(2204),
      ID = FD(6565),
      cD = FD(409);

    function CD(DD) {
      var JD;
      let {
        ownedSchematics: FD,
        onClose: kD,
        onChosenEdit: sD,
        onChosenNew: UD,
        onChosenDownload: xD
      } = DD;
      const {
        t: uD
      } = (0, hD.I)(), [pD, zD] = (0, jD.useState)("choose"), [tD, yD] = (0, jD.useState)(null), [rD, SD] = (0, jD.useState)(null);
      return (0, LD.jsxs)(LD.Fragment, {
        children: [(0, LD.jsx)(BD.c, {
          role: "heading",
          "aria-level": 1,
          children: uD("worldBuilder:saveSchematic")
        }), (0, LD.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === pD && (0, LD.jsxs)(LD.Fragment, {
            children: [(0, LD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: uD("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, LD.jsx)(GD.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, LD.jsx)(dD.b, {
                schematics: FD,
                onSchematicPicked: DD => {
                  yD(DD.schematicId), SD("existing"), zD("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, LD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: uD("general:otherOptions")
            }), (0, LD.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, LD.jsx)(eD.q, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  SD("new"), zD("save")
                },
                children: uD("worldBuilder:saveAsNewSchematic")
              }), (0, LD.jsx)(eD.h, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  SD("file"), zD("save")
                },
                children: uD("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== pD && (0, LD.jsx)(ZD, {
            type: rD,
            ownedSchematics: FD,
            onSubmit: (DD, JD, FD) => {
              "file" === rD ? xD(JD, DD) : "new" === rD ? UD(JD, FD, DD) : sD(tD, JD, FD, DD), kD()
            },
            onBack: () => {
              zD("choose")
            },
            prepopName: "existing" === rD ? null === (JD = FD.find((DD => DD.schematicId === tD))) || void 0 === JD ? void 0 : JD.name : null
          })]
        })]
      })
    }

    function ZD(DD) {
      let {
        type: JD,
        prepopName: FD,
        ownedSchematics: kD,
        onSubmit: sD,
        onBack: UD
      } = DD;
      const {
        t: xD
      } = (0, hD.I)(), [dD, uD] = (0, jD.useState)(""), [pD, tD] = (0, jD.useState)(""), [yD, rD] = (0, jD.useState)(null), [GD, BD] = (0, jD.useState)(!0), SD = DD => {
        var sD;
        DD = null !== (sD = DD) && void 0 !== sD ? sD : dD;
        const UD = (0, cD.ob)(DD, "new" === JD || "existing" === JD && DD !== FD);
        return UD ? (rD(xD(UD.translationKey, UD.params)), !1) : "new" === JD && kD.find((JD => JD.name === DD)) ? (rD(xD("worldBuilder:schematicAlreadyExists")), !1) : (rD(null), !0)
      };
      return (0, LD.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, LD.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: xD("general:name")
        }), (0, LD.jsx)(qD.b, {
          className: zD()("SaveSchematicName", {
            Error: yD
          }),
          forcedText: FD,
          onValueChange: DD => {
            uD(DD), SD(DD)
          },
          placeholderText: xD("worldBuilder:schematicNamePlaceholder"),
          maxLength: cD.hb
        }), (0, LD.jsx)("h2", {
          className: zD()("SaveSchematicError", {
            Hidden: !yD
          }),
          children: yD
        }), (0, LD.jsx)("h2", {
          className: zD()("SchematicPopupSubtitle", {
            Hidden: "file" === JD
          }),
          children: xD("general:description")
        }), (0, LD.jsx)(qD.b, {
          className: zD()("SaveSchematicDescription", {
            Hidden: "file" === JD
          }),
          onValueChange: tD,
          placeholderText: xD("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: cD.gb,
          useTextarea: !0
        }), (0, LD.jsxs)("div", {
          className: zD()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === JD
          }),
          children: [(0, LD.jsx)(ID.d, {
            checked: GD,
            onChange: DD => {
              BD(DD.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, LD.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: xD("existing" === JD ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === JD && (0, LD.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: xD("worldBuilder:lobbyCodeWarning")
        }), (0, LD.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, LD.jsx)(eD.q, {
            className: "SaveSchematicButton",
            onClick: () => {
              SD() && sD(GD, dD, pD)
            },
            children: xD("file" === JD ? "general:download" : "general:save")
          }), (0, LD.jsx)(eD.S, {
            className: "SaveSchematicButton",
            onClick: UD,
            children: xD("general:cancel")
          })]
        })]
      })
    }
    var VD = FD(1927),
      bD = FD(1495),
      TD = FD(1393);
    async function iD(DD) {
      var JD;
      let FD;
      try {
        const JD = await TD.userContextManager.getCurrentUserContext();
        FD = await VD.b.makeSocialApiRequest("/social/get-custom-game-live-counts", JD, {
          schematicId: DD
        })
      } catch (UD) {
        return console.warn("Couldn't count a custom game's players before saving over it", UD), !0
      }
      if (!((null === (JD = FD) || void 0 === JD ? void 0 : JD.players) >= 1)) return !0;
      const kD = function(DD) {
          let {
            lobbies: JD,
            players: FD
          } = DD;
          return JD > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : FD > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(FD),
        sD = (0, hD.s)(bD.g.get().getCurrentLanguageCode(), kD);
      return !0 === await tD.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: kD,
        textOpts: {
          title: {
            lobbies: FD.lobbies.toLocaleString(sD),
            players: FD.players.toLocaleString(sD)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        destructive: !0,
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var mD = FD(2711),
      KD = FD(1455),
      ED = FD(2481),
      YD = FD(42261);
    let MD = null;

    function ND(DD) {
      mD.gameBridge.send("sendChatMessage", {
        au: `//export ${DD}`,
        channelName: null
      })
    }

    function aD(DD, JD) {
      if ("devDownloadJson" !== DD) ! function(DD, JD) {
        const FD = KD.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, xD.d)().websocketUrl);
        let uD = !1;
        const pD = async (DD, JD) => {
          if (uD) return;
          uD = !0;
          const {
            gameNameWithVariation: kD,
            lobbyName: sD
          } = (0, xD.d)(), dD = {
            gameNameWithVariation: kD,
            lobbyName: sD
          };
          return await (0, TD.postJsonWithMetricsCookiesAndJsonResponse)(`${FD}/schematic/${DD}`, UD.l[DD].toBuffer({
            ...dD,
            ...JD
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === DD) {
          let DD = !1;
          ! function(DD) {
            let {
              ownedSchematics: JD,
              onChosenDownload: FD,
              onChosenEdit: kD,
              onChosenNew: sD,
              onClose: UD
            } = DD;
            tD.NotificationProvider.showCustomPopup({
              body: DD => (0, LD.jsx)(CD, {
                ownedSchematics: JD,
                onChosenDownload: FD,
                onChosenEdit: kD,
                onChosenNew: sD,
                onClose: DD
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: UD,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: JD,
            onChosenDownload: (DD, JD) => {
              pD("download-schematic", {
                name: DD,
                includeLobbyCode: JD
              }).then((JD => {
                let {
                  buffer: {
                    data: FD
                  }
                } = JD;
                const sD = kD.jj.from(FD);
                (0, ED.downloadBlob)(new Blob([sD], {
                  type: "application/octet-stream"
                }), `${DD}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (DD) return;
              pD("cancel", {})
            },
            onChosenEdit: (JD, FD, kD, sD) => {
              const UD = {
                schematicId: JD,
                name: FD,
                description: kD,
                includeLobbyCode: sD
              };
              DD = !0, iD(JD).then((DD => {
                if (DD) pD("save-to-profile", UD);
                else {
                  pD("cancel", {})
                }
              }))
            },
            onChosenNew: (DD, JD, FD) => {
              pD("save-to-profile", {
                schematicId: null,
                name: DD,
                description: JD,
                includeLobbyCode: FD
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === DD) ! function(DD) {
          let {
            ownedSchematics: JD,
            onChosenFile: FD,
            onChosenPreset: kD,
            onClose: sD
          } = DD;
          tD.NotificationProvider.showCustomPopup({
            body: DD => (0, LD.jsx)(fD, {
              ownedSchematics: JD,
              onChosenFile: FD,
              onChosenPreset: kD,
              onClose: DD
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: sD,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: JD,
          onChosenFile: async DD => {
            const JD = kD.jj.from(await DD.arrayBuffer()),
              {
                gameNameWithVariation: sD,
                lobbyName: dD
              } = (0, xD.d)();
            await (0, TD.postBinaryWithMetricsCookiesAndCustomResponse)(`${FD}/schematic/upload-schematic`, UD.l["upload-schematic"].toBuffer({
              gameNameWithVariation: sD,
              lobbyName: dD,
              schematic: JD
            }), {
              retries: 1
            }, TD.HttpPayloadType.json)
          },
          onChosenPreset: DD => {
            pD("load-from-profile", {
              schematicId: DD
            })
          },
          onClose: () => {
            pD("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === DD)(0, dD.d)({
          ownedSchematics: Array.isArray(JD) ? JD : JD.schematics,
          currentWorldSchematicId: Array.isArray(JD) ? null : JD.currentWorldSchematicId,
          onClose: () => {
            pD("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === DD) {
          var zD;
          const DD = null !== (zD = JD.schematic) && void 0 !== zD ? zD : JD;
          (0, nD.l)({
            schematic: DD,
            inSourceWorld: DD.schematicId === JD.currentWorldSchematicId,
            presetGameCategory: (0, YD.l)(),
            onClose: () => {
              pD("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === DD) {
          var jD;
          if (!Array.isArray(JD) || "string" !== typeof JD[0] || "string" !== typeof JD[1]) return;
          const [DD, FD] = JD;
          if ((null === (jD = MD) || void 0 === jD ? void 0 : jD.token) === FD) return void(null !== MD.answer && ND(MD.answer));
          const kD = {
            token: FD,
            answer: null
          };
          MD = kD, iD(DD).then((DD => {
            kD.answer = `${DD?sD.t:sD.p}${FD}`, ND(kD.answer)
          }))
        } else console.error(`Unknown plugin message type ${DD}`)
      }(DD, JD);
      else {
        const DD = JSON.stringify(JD.data, null, 2);
        (0, ED.downloadBlob)(new Blob([DD], {
          type: "application/json"
        }), JD.filename)
      }
    }
  },
  7788: (DD, JD, FD) => {
    function kD(DD, JD) {
      return xD(DD, JD)
    }

    function sD(DD, JD) {
      return xD(UD(DD), UD(JD))
    }

    function UD(DD) {
      var JD, FD, kD, sD, UD;
      return {
        textureOverrides: null !== (JD = DD.textureOverrides) && void 0 !== JD ? JD : {},
        modelOverrides: null !== (FD = DD.modelOverrides) && void 0 !== FD ? FD : {},
        skyBoxes: null !== (kD = DD.skyBoxes) && void 0 !== kD ? kD : {},
        customCss: null !== (sD = DD.customCss) && void 0 !== sD ? sD : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UD = DD.animations) && void 0 !== UD ? UD : {}
      }
    }

    function xD(DD, JD) {
      if (DD === JD) return !0;
      if ("object" !== typeof DD || "object" !== typeof JD || null === DD || null === JD || Array.isArray(DD) !== Array.isArray(JD)) return !1;
      const FD = DD,
        kD = JD,
        sD = Object.keys(FD);
      return sD.length === Object.keys(kD).length && sD.every((DD => Object.prototype.hasOwnProperty.call(kD, DD) && xD(FD[DD], kD[DD])))
    }
    FD.d(JD, {
      e: () => sD,
      g: () => kD
    })
  },
  7784: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => dD
    });
    var kD = FD(3047),
      sD = FD(7788);
    let UD = null;

    function xD(DD) {
      UD = {
        pack: DD.metaData.id === kD.c ? null : DD
      }
    }

    function dD(DD) {
      return !(null === UD || !(0, sD.g)(UD.pack, DD)) && (UD = null, !0)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);