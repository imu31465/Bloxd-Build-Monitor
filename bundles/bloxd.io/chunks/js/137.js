export const id = 137;
export const ids = [137];
export const modules = {
  7643: (YY, QY, bY) => {
    var lY = bY(7646);

    function HY() {}

    function vY() {}
    vY.resetWarningCache = HY, YY.exports = function() {
      function YY(YY, QY, bY, HY, vY, qY) {
        if (qY !== lY) {
          var BY = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw BY.name = "Invariant Violation", BY
        }
      }

      function QY() {
        return YY
      }
      YY.isRequired = YY;
      var bY = {
        array: YY,
        bigint: YY,
        bool: YY,
        func: YY,
        number: YY,
        object: YY,
        string: YY,
        symbol: YY,
        any: YY,
        arrayOf: QY,
        element: YY,
        elementType: YY,
        instanceOf: QY,
        node: YY,
        objectOf: QY,
        oneOf: QY,
        oneOfType: QY,
        shape: QY,
        exact: QY,
        checkPropTypes: vY,
        resetWarningCache: HY
      };
      return bY.PropTypes = bY, bY
    }
  },
  7636: (YY, QY, bY) => {
    YY.exports = bY(7643)()
  },
  7646: YY => {
    YY.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37793: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => oY
    });
    var lY = bY(64),
      HY = bY(1776),
      vY = bY(1517),
      qY = bY(1914),
      BY = bY(6173),
      VY = bY(7588),
      yY = bY(1587),
      pY = bY(1621),
      ZY = bY(1418);

    function fY(YY) {
      let {
        loading: QY,
        schematics: bY,
        onSchematicPicked: lY,
        selectedSchematicIdList: HY = [],
        disableAutoExport: VY
      } = YY;
      const {
        t: yY
      } = (0, vY.B)();
      return (0, ZY.jsxs)("div", {
        className: "SchematicList",
        children: [QY && (0, ZY.jsx)(qY.d, {}), !QY && 0 === bY.length && (0, ZY.jsx)("div", {
          className: "NoSchematicsText",
          children: yY("worldBuilder:noSavedSchematic")
        }), !QY && bY.map((YY => (0, ZY.jsx)(BY.f, {
          source: {
            type: "schematic",
            schematic: YY
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            lY(YY)
          },
          isSelected: HY.includes(YY.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: YY.isAutoExported && VY,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, YY.schematicId)))]
      })
    }

    function CY(YY) {
      let {
        ownedSchematics: QY,
        currentWorldSchematicId: bY,
        onClose: HY
      } = YY;
      const {
        t: qY
      } = (0, vY.B)(), [BY, CY] = (0, lY.useState)(null);
      return (0, ZY.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === BY && (0, ZY.jsxs)(ZY.Fragment, {
          children: [(0, ZY.jsx)(pY.e, {
            role: "heading",
            "aria-level": 1,
            children: qY("worldBuilder:schematicList")
          }), (0, ZY.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, ZY.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: qY("worldBuilder:clickSchematicForOptions")
            }), (0, ZY.jsx)(yY.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, ZY.jsx)(fY, {
                loading: !1,
                schematics: QY,
                onSchematicPicked: YY => {
                  CY(YY)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== BY && (0, ZY.jsx)(VY.j, {
          schematic: BY,
          inSourceWorld: BY.schematicId === bY,
          onSchematicUpdate: YY => {
            CY(YY)
          },
          onClose: () => {
            CY(null), HY()
          }
        })]
      })
    }

    function oY(YY) {
      let {
        ownedSchematics: QY,
        currentWorldSchematicId: bY,
        onClose: lY
      } = YY;
      HY.NotificationProvider.showCustomPopup({
        body: YY => (0, ZY.jsx)(CY, {
          ownedSchematics: QY,
          currentWorldSchematicId: bY,
          onClose: YY
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: lY,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7568: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1914),
      BY = bY(4969),
      VY = bY(802),
      yY = bY(4918),
      pY = bY(6216),
      ZY = bY(1418);

    function fY(YY) {
      let {
        game: QY
      } = YY;
      const bY = (0, VY.is99NightsCrazyGamesBundle)() ? "large" : "small",
        lY = (0, yY.f)(QY, bY),
        fY = (0, BY.e)(lY),
        CY = void 0 !== fY.blurhash;
      return (0, ZY.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [fY.isLoading && !CY && (0, ZY.jsx)(qY.d, {
          loaderType: "Secondary"
        }), !fY.failed && (null !== fY.src || CY) && (0, ZY.jsx)("div", {
          className: HY()("SchematicImage", pY.j, {
            SchematicImageFadeIn: fY.fadeIn && !CY
          }),
          style: (0, pY.h)(fY),
          children: (0, ZY.jsx)(pY.d, {
            image: fY
          })
        }), fY.failed && (0, ZY.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ZY.jsx)(vY.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7664: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(7630),
      BY = bY(1914),
      VY = bY(1517),
      yY = bY(5805),
      pY = bY(5929),
      ZY = bY(1813),
      fY = bY(5811),
      CY = bY(7667),
      oY = bY(7670),
      FY = bY(1418);

    function xY(YY) {
      let {
        folderName: QY,
        onTexturePackUpdated: HY,
        disabled: xY = !1,
        maxFileSizeMb: KY,
        packOwner: eY
      } = YY;
      const {
        t: DY
      } = (0, VY.B)(), [GY, AY] = (0, lY.useState)(!1), [LY, mY] = (0, lY.useState)(null), [PY, rY] = (0, lY.useState)(null), jY = (0, lY.useRef)(null);
      async function cY(YY) {
        AY(!0);
        try {
          const QY = await (0, yY.o)(YY);
          if ("customGame" === eY && (0, pY.p)(QY)) return void mY(DY(pY.e));
          if (void 0 !== KY) {
            const YY = JSON.stringify(QY).length / 1048576;
            if (YY > KY) return void mY(DY("customTexturePack:packTooBig", {
              size: YY.toFixed(1),
              max: KY
            }))
          }
          mY(null), rY(null), HY(QY), jY.current = QY,
            function(YY, QY) {
              const lY = YY.modelOverrides;
              lY && Promise.all([bY.e(287), bY.e(286)]).then((() => bY(38758))).then((bY => {
                let {
                  packDisplayName: HY,
                  refusedPackModels: vY,
                  packModelSummary: qY
                } = bY;
                const BY = HY(YY.metaData);
                QY(qY(BY, vY(BY, lY, !1)))
              })).catch((YY => {
                console.error("Checking the texture pack's models failed:", YY)
              }))
            }(QY, (YY => {
              jY.current === QY && rY(YY)
            }))
        } catch (QY) {
          if (QY instanceof fY.e) {
            const YY = "customTexturePack:invalidPack" !== QY.translationKey || (0, oY.f)() ? QY.translationKey : "customTexturePack:invalidPackZip";
            mY((0, CY.h)(DY, YY, QY.params))
          } else console.error("Couldn't read the texture pack", QY), mY(DY("customTexturePack:errorTitle"))
        } finally {
          AY(!1)
        }
      }
      const {
        getRootProps: hY,
        getInputProps: wY,
        isDragActive: dY,
        open: gY
      } = (0, qY.e)({
        onDrop: cY,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xY
      });
      return (0, FY.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, FY.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [DY("settingsMenu:customTextureWarning"), ".", (0, FY.jsx)("br", {}), DY("settingsMenu:viewDocumentation"), ":", " ", (0, FY.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), LY && (0, FY.jsxs)("div", {
          className: "CustomTextureError",
          children: [DY("general:error"), ": ", LY]
        }), PY && (0, FY.jsx)("div", {
          className: "CustomTextureError",
          children: PY
        }), (0, FY.jsxs)("div", {
          ...hY({
            className: vY()("CustomTextureFolderUpload", {
              ActiveDrag: dY,
              Disabled: xY
            })
          }),
          children: [(0, FY.jsx)("input", {
            ...wY({
              webkitdirectory: "true"
            })
          }), GY && (0, FY.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, FY.jsx)(BY.d, {})
          }), !GY && !dY && QY && (0, FY.jsxs)(FY.Fragment, {
            children: [(0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, FY.jsx)(ZY.e, {
                name: "folder-image"
              })
            }), (0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: QY
            })]
          }), !GY && (dY || !QY) && (0, FY.jsxs)(FY.Fragment, {
            children: [(0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, FY.jsx)(ZY.e, {
                name: "up-from-bracket"
              })
            }), (0, FY.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: DY((0, oY.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !GY && (0, FY.jsx)(oY.d, {
            disabled: xY,
            openFolderPicker: gY,
            onFiles: YY => {
              cY(YY)
            }
          })]
        })]
      })
    }
  },
  7670: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => yY
    });
    var lY = bY(64),
      HY = bY(1900),
      vY = bY(1517),
      qY = bY(105),
      BY = bY(5767),
      VY = bY(1418);

    function yY() {
      return !(0, qY.isMobile)()
    }

    function pY(YY) {
      let {
        disabled: QY,
        openFolderPicker: bY,
        onFiles: qY
      } = YY;
      const {
        t: pY
      } = (0, vY.B)(), ZY = (0, lY.useRef)(null);
      return (0, VY.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, VY.jsx)("input", {
          ref: ZY,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(YY) {
            const QY = Array.from(YY.target.files);
            YY.target.value = "", qY(QY)
          }
        }), yY() && (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: bY,
          children: pY("general:chooseFolder")
        }), (0, VY.jsx)(HY.e, {
          disabled: QY,
          onClick: () => {
            (0, BY.e)(ZY.current)
          },
          children: pY("general:chooseZip")
        })]
      })
    }
  },
  7660: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY,
      e: () => xY
    });
    var lY = bY(5805),
      HY = bY(2900),
      vY = bY(64),
      qY = bY(1391),
      BY = bY.n(qY),
      VY = bY(1587),
      yY = bY(1914),
      pY = bY(5796),
      ZY = bY(1776),
      fY = bY(7664),
      CY = bY(7674),
      oY = bY(1418);

    function FY() {
      var YY;
      const [, QY] = (0, vY.useReducer)((YY => YY + 1), 0);

      function bY(YY) {
        pY.e.setFromJson(YY, "player");
        const bY = pY.e.saveTexturePack(),
          lY = pY.e.toJson();
        bY.then((YY => {
          YY && (0, CY.e)(lY)
        })), QY()
      }
      async function qY(YY) {
        if (pY.e.getId() !== YY.metaData.id) {
          if (pY.e.getId() === HY.n.CUSTOM && pY.e.getFromFolderName()) {
            const YY = ZY.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await YY.getResult()) return
          }
          bY(YY)
        }
      }
      const BY = lY.c,
        VY = [BY, ...Object.values(HY.n).filter((YY => YY !== BY))];
      return (0, oY.jsx)(oY.Fragment, {
        children: (0, oY.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, oY.jsx)("div", {
            className: "TexturePackList",
            children: VY.map((YY => (0, oY.jsx)(xY, {
              id: YY,
              isSelected: YY === pY.e.getId(),
              setSelected: qY
            }, YY)))
          }), pY.e.getId() === HY.n.CUSTOM && (0, oY.jsx)(fY.b, {
            folderName: null !== (YY = pY.e.getFromFolderName()) && void 0 !== YY ? YY : null,
            onTexturePackUpdated: function(YY) {
              bY(YY)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function xY(YY) {
      let {
        id: QY,
        isSelected: bY,
        setSelected: qY,
        disabled: pY = !1
      } = YY;
      const [ZY, fY] = (0, vY.useState)(!0), [CY, FY] = (0, vY.useState)(""), [xY, KY] = (0, vY.useState)(""), [eY, DY] = (0, vY.useState)(""), GY = (0, vY.useRef)({});
      return (0, vY.useEffect)((() => {
        (0, lY.k)(QY).then((YY => {
          var QY;
          YY && (GY.current = YY, fY(!1), FY(GY.current.metaData.name), KY(GY.current.metaData.author), DY(null !== (QY = GY.current.metaData.previewImage) && void 0 !== QY ? QY : ""))
        })).catch((YY => {
          console.warn(`Failed to fetch texture pack ${QY}`, YY)
        }))
      }), [QY]), (0, oY.jsxs)(VY.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": pY || void 0,
        className: BY()("TexturePack", {
          Selected: bY,
          Custom: QY === HY.n.CUSTOM,
          Disabled: pY
        }),
        onClick: () => {
          ZY || pY || qY(GY.current)
        },
        children: [(0, oY.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: eY ? `url(${eY})` : void 0
          }
        }), ZY && (0, oY.jsx)("div", {
          className: "TexturePackName",
          children: (0, oY.jsx)(yY.d, {})
        }), !ZY && CY && (0, oY.jsx)("div", {
          className: "TexturePackName",
          children: CY
        }), !ZY && xY && (0, oY.jsx)("div", {
          className: "TexturePackAuthor",
          children: xY
        })]
      })
    }
  },
  7667: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      e: () => qY,
      h: () => vY
    });
    var lY = bY(5517);
    const HY = [YY => YY.strict ? "strict" : "nonStrict", YY => YY.program];

    function vY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const lY = {};
      for (const HY in bY) lY[HY] = `\0${HY}\0`;
      return YY(QY, lY).replace(/\0(\w+)\0/g, ((YY, QY) => bY[QY]))
    }

    function qY(YY) {
      return null === YY.file ? null : YY.line > 0 ? `${YY.file}:${YY.line}` : YY.file
    }

    function BY(YY) {
      const QY = new Map(YY.map((YY => [VY(YY).join("."), YY])));
      if (0 === QY.size) return [];
      const bY = pY([...QY.values()]);
      return 0 === bY[0].length ? [] : bY
    }

    function VY(YY) {
      return HY.map((QY => QY(YY)))
    }
    const yY = HY.map((YY => new Set(lY.g.map(YY)).size));

    function pY(YY) {
      const QY = HY.map((QY => new Set(YY.map(QY)))),
        bY = QY.reduce(((YY, QY) => YY * QY.size), 1),
        lY = QY.every(((YY, QY) => 1 === YY.size || YY.size === yY[QY]));
      if (bY === YY.length && lY) return [HY.filter(((YY, bY) => 1 === QY[bY].size)).map((QY => QY(YY[0])))];
      let vY = null;
      for (let qY = 0; qY < HY.length; qY++) {
        if (1 === QY[qY].size) continue;
        const bY = ZY(YY, HY[qY]).flatMap(pY);
        (null === vY || bY.length < vY.length) && (vY = bY)
      }
      return vY
    }

    function ZY(YY, QY) {
      const bY = new Map;
      for (const HY of YY) {
        var lY;
        const YY = QY(HY);
        bY.set(YY, [...null !== (lY = bY.get(YY)) && void 0 !== lY ? lY : [], HY])
      }
      return [...bY.values()]
    }
  },
  55158: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      runClientGameMessage: () => EY
    });
    var lY = bY(3267),
      HY = bY(753),
      vY = bY(3302),
      qY = bY(1765),
      BY = bY(37793),
      VY = bY(7630),
      yY = bY(1391),
      pY = bY.n(yY),
      ZY = bY(64),
      fY = bY(1776),
      CY = bY(1900),
      oY = bY(446),
      FY = bY(1517),
      xY = bY(1813),
      KY = bY(1587),
      eY = bY(1621),
      DY = bY(1418);

    function GY(YY) {
      let {
        onFilePicked: QY
      } = YY;
      const {
        t: bY
      } = (0, FY.B)(), [lY, HY] = (0, ZY.useState)(null), {
        getRootProps: vY,
        getInputProps: qY,
        isDragActive: BY
      } = (0, VY.e)({
        onDrop: YY => {
          YY.length > 0 && HY(YY[0])
        },
        useFsAccessApi: !1
      }), yY = lY && lY.size > 1024 * oY.cd;
      return (0, DY.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, DY.jsxs)("div", {
          ...vY({
            className: pY()("SchematicUpload", {
              ActiveDrag: BY
            })
          }),
          children: [(0, DY.jsx)("input", {
            ...qY({
              accept: ".bloxdschem"
            })
          }), !BY && lY ? (0, DY.jsxs)(DY.Fragment, {
            children: [(0, DY.jsx)("div", {
              className: pY()("SchematicUploadIcon", "Active", {
                TooBig: yY
              }),
              children: (0, DY.jsx)(xY.e, {
                name: "file-lines"
              })
            }), (0, DY.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: lY.name
            })]
          }) : (0, DY.jsxs)(DY.Fragment, {
            children: [(0, DY.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, DY.jsx)(xY.e, {
                name: "up-from-bracket"
              })
            }), (0, DY.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: bY("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, DY.jsx)(CY.n, {
          disabled: yY || !lY,
          className: "SchematicUploadButton",
          onClick: () => {
            !yY && lY && QY(lY)
          },
          children: yY ? bY("worldBuilder:fileTooBig", {
            maxSizeKb: oY.cd
          }) : bY("worldBuilder:upload")
        })]
      })
    }

    function AY(YY) {
      let {
        ownedSchematics: QY,
        onClose: bY,
        onChosenPreset: lY,
        onChosenFile: HY
      } = YY;
      const {
        t: vY
      } = (0, FY.B)();
      return (0, DY.jsxs)(DY.Fragment, {
        children: [(0, DY.jsx)(eY.e, {
          role: "heading",
          "aria-level": 1,
          children: vY("worldBuilder:loadSchematic")
        }), (0, DY.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, DY.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: vY("worldBuilder:chooseOneOfYourSchematics")
          }), (0, DY.jsx)(KY.c, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, DY.jsx)(BY.c, {
              schematics: QY,
              onSchematicPicked: YY => {
                lY(YY.schematicId), bY()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, DY.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: vY("worldBuilder:uploadNewSchematic")
          }), (0, DY.jsx)(GY, {
            onFilePicked: async YY => {
              try {
                await HY(YY)
              } catch (QY) {
                console.warn("Schematic upload failed", QY)
              } finally {
                bY()
              }
            }
          })]
        })]
      })
    }
    var LY = bY(7588),
      mY = bY(2213),
      PY = bY(6488),
      rY = bY(425);

    function jY(YY) {
      var QY;
      let {
        ownedSchematics: bY,
        onClose: lY,
        onChosenEdit: HY,
        onChosenNew: vY,
        onChosenDownload: qY
      } = YY;
      const {
        t: VY
      } = (0, FY.B)(), [yY, pY] = (0, ZY.useState)("choose"), [fY, oY] = (0, ZY.useState)(null), [xY, GY] = (0, ZY.useState)(null);
      return (0, DY.jsxs)(DY.Fragment, {
        children: [(0, DY.jsx)(eY.e, {
          role: "heading",
          "aria-level": 1,
          children: VY("worldBuilder:saveSchematic")
        }), (0, DY.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === yY && (0, DY.jsxs)(DY.Fragment, {
            children: [(0, DY.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: VY("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, DY.jsx)(KY.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, DY.jsx)(BY.c, {
                schematics: bY,
                onSchematicPicked: YY => {
                  oY(YY.schematicId), GY("existing"), pY("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, DY.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: VY("general:otherOptions")
            }), (0, DY.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, DY.jsx)(CY.n, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  GY("new"), pY("save")
                },
                children: VY("worldBuilder:saveAsNewSchematic")
              }), (0, DY.jsx)(CY.e, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  GY("file"), pY("save")
                },
                children: VY("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== yY && (0, DY.jsx)(cY, {
            type: xY,
            ownedSchematics: bY,
            onSubmit: (YY, QY, bY) => {
              "file" === xY ? qY(QY, YY) : "new" === xY ? vY(QY, bY, YY) : HY(fY, QY, bY, YY), lY()
            },
            onBack: () => {
              pY("choose")
            },
            prepopName: "existing" === xY ? null === (QY = bY.find((YY => YY.schematicId === fY))) || void 0 === QY ? void 0 : QY.name : null
          })]
        })]
      })
    }

    function cY(YY) {
      let {
        type: QY,
        prepopName: bY,
        ownedSchematics: lY,
        onSubmit: HY,
        onBack: vY
      } = YY;
      const {
        t: qY
      } = (0, FY.B)(), [BY, VY] = (0, ZY.useState)(""), [yY, fY] = (0, ZY.useState)(""), [oY, xY] = (0, ZY.useState)(null), [KY, eY] = (0, ZY.useState)(!0), GY = YY => {
        var HY;
        YY = null !== (HY = YY) && void 0 !== HY ? HY : BY;
        const vY = (0, rY.ob)(YY, "new" === QY || "existing" === QY && YY !== bY);
        return vY ? (xY(qY(vY.translationKey, vY.params)), !1) : "new" === QY && lY.find((QY => QY.name === YY)) ? (xY(qY("worldBuilder:schematicAlreadyExists")), !1) : (xY(null), !0)
      };
      return (0, DY.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, DY.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: qY("general:name")
        }), (0, DY.jsx)(mY.b, {
          className: pY()("SaveSchematicName", {
            Error: oY
          }),
          forcedText: bY,
          onValueChange: YY => {
            VY(YY), GY(YY)
          },
          placeholderText: qY("worldBuilder:schematicNamePlaceholder"),
          maxLength: rY.gb
        }), (0, DY.jsx)("h2", {
          className: pY()("SaveSchematicError", {
            Hidden: !oY
          }),
          children: oY
        }), (0, DY.jsx)("h2", {
          className: pY()("SchematicPopupSubtitle", {
            Hidden: "file" === QY
          }),
          children: qY("general:description")
        }), (0, DY.jsx)(mY.b, {
          className: pY()("SaveSchematicDescription", {
            Hidden: "file" === QY
          }),
          onValueChange: fY,
          placeholderText: qY("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: rY.fb,
          useTextarea: !0
        }), (0, DY.jsxs)("div", {
          className: pY()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === QY
          }),
          children: [(0, DY.jsx)(PY.c, {
            checked: KY,
            onChange: YY => {
              eY(YY.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, DY.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: qY("existing" === QY ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === QY && (0, DY.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: qY("worldBuilder:lobbyCodeWarning")
        }), (0, DY.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, DY.jsx)(CY.n, {
            className: "SaveSchematicButton",
            onClick: () => {
              GY() && HY(KY, BY, yY)
            },
            children: qY("file" === QY ? "general:download" : "general:save")
          }), (0, DY.jsx)(CY.R, {
            className: "SaveSchematicButton",
            onClick: vY,
            children: qY("general:cancel")
          })]
        })]
      })
    }
    var hY = bY(1956),
      wY = bY(1561),
      dY = bY(1447);
    async function gY(YY) {
      var QY;
      let bY;
      try {
        const QY = await dY.userContextManager.getCurrentUserContext();
        bY = await hY.c.makeSocialApiRequest("/social/get-custom-game-live-counts", QY, {
          schematicId: YY
        })
      } catch (vY) {
        return console.warn("Couldn't count a custom game's players before saving over it", vY), !0
      }
      if (!((null === (QY = bY) || void 0 === QY ? void 0 : QY.players) >= 1)) return !0;
      const lY = function(YY) {
          let {
            lobbies: QY,
            players: bY
          } = YY;
          return QY > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : bY > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(bY),
        HY = (0, FY.p)(wY.g.get().getCurrentLanguageCode(), lY);
      return !0 === await fY.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: lY,
        textOpts: {
          title: {
            lobbies: bY.lobbies.toLocaleString(HY),
            players: bY.players.toLocaleString(HY)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        destructive: !0,
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var zY = bY(2547),
      iY = bY(1521),
      uY = bY(2297),
      OY = bY(41874);
    let WY = null;

    function tY(YY) {
      zY.gameBridge.send("sendChatMessage", {
        vB: `//export ${YY}`,
        channelName: null
      })
    }

    function EY(YY, QY) {
      if ("devDownloadJson" !== YY) ! function(YY, QY) {
        const bY = iY.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, qY.e)().websocketUrl);
        let VY = !1;
        const yY = async (YY, QY) => {
          if (VY) return;
          VY = !0;
          const {
            gameNameWithVariation: lY,
            lobbyName: HY
          } = (0, qY.e)(), BY = {
            gameNameWithVariation: lY,
            lobbyName: HY
          };
          return await (0, dY.postJsonWithMetricsCookiesAndJsonResponse)(`${bY}/schematic/${YY}`, vY.i[YY].toBuffer({
            ...BY,
            ...QY
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === YY) {
          let YY = !1;
          ! function(YY) {
            let {
              ownedSchematics: QY,
              onChosenDownload: bY,
              onChosenEdit: lY,
              onChosenNew: HY,
              onClose: vY
            } = YY;
            fY.NotificationProvider.showCustomPopup({
              body: YY => (0, DY.jsx)(jY, {
                ownedSchematics: QY,
                onChosenDownload: bY,
                onChosenEdit: lY,
                onChosenNew: HY,
                onClose: YY
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: vY,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: QY,
            onChosenDownload: (YY, QY) => {
              yY("download-schematic", {
                name: YY,
                includeLobbyCode: QY
              }).then((QY => {
                let {
                  buffer: {
                    data: bY
                  }
                } = QY;
                const HY = lY.Sp.from(bY);
                (0, uY.downloadBlob)(new Blob([HY], {
                  type: "application/octet-stream"
                }), `${YY}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (YY) return;
              yY("cancel", {})
            },
            onChosenEdit: (QY, bY, lY, HY) => {
              const vY = {
                schematicId: QY,
                name: bY,
                description: lY,
                includeLobbyCode: HY
              };
              YY = !0, gY(QY).then((YY => {
                if (YY) yY("save-to-profile", vY);
                else {
                  yY("cancel", {})
                }
              }))
            },
            onChosenNew: (YY, QY, bY) => {
              yY("save-to-profile", {
                schematicId: null,
                name: YY,
                description: QY,
                includeLobbyCode: bY
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === YY) ! function(YY) {
          let {
            ownedSchematics: QY,
            onChosenFile: bY,
            onChosenPreset: lY,
            onClose: HY
          } = YY;
          fY.NotificationProvider.showCustomPopup({
            body: YY => (0, DY.jsx)(AY, {
              ownedSchematics: QY,
              onChosenFile: bY,
              onChosenPreset: lY,
              onClose: YY
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: HY,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: QY,
          onChosenFile: async YY => {
            const QY = lY.Sp.from(await YY.arrayBuffer()),
              {
                gameNameWithVariation: HY,
                lobbyName: BY
              } = (0, qY.e)();
            await (0, dY.postBinaryWithMetricsCookiesAndCustomResponse)(`${bY}/schematic/upload-schematic`, vY.i["upload-schematic"].toBuffer({
              gameNameWithVariation: HY,
              lobbyName: BY,
              schematic: QY
            }), {
              retries: 1
            }, dY.HttpPayloadType.json)
          },
          onChosenPreset: YY => {
            yY("load-from-profile", {
              schematicId: YY
            })
          },
          onClose: () => {
            yY("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === YY)(0, BY.e)({
          ownedSchematics: Array.isArray(QY) ? QY : QY.schematics,
          currentWorldSchematicId: Array.isArray(QY) ? null : QY.currentWorldSchematicId,
          onClose: () => {
            yY("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === YY) {
          var pY;
          const YY = null !== (pY = QY.schematic) && void 0 !== pY ? pY : QY;
          (0, LY.k)({
            schematic: YY,
            inSourceWorld: YY.schematicId === QY.currentWorldSchematicId,
            presetGameCategory: (0, OY.l)(),
            onClose: () => {
              yY("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === YY) {
          var ZY;
          if (!Array.isArray(QY) || "string" !== typeof QY[0] || "string" !== typeof QY[1]) return;
          const [YY, bY] = QY;
          if ((null === (ZY = WY) || void 0 === ZY ? void 0 : ZY.token) === bY) return void(null !== WY.answer && tY(WY.answer));
          const lY = {
            token: bY,
            answer: null
          };
          WY = lY, gY(YY).then((YY => {
            lY.answer = `${YY?HY.s:HY.q}${bY}`, tY(lY.answer)
          }))
        } else console.error(`Unknown plugin message type ${YY}`)
      }(YY, QY);
      else {
        const YY = JSON.stringify(QY.data, null, 2);
        (0, uY.downloadBlob)(new Blob([YY], {
          type: "application/json"
        }), QY.filename)
      }
    }
  },
  7679: (YY, QY, bY) => {
    function lY(YY, QY) {
      return qY(YY, QY)
    }

    function HY(YY, QY) {
      return qY(vY(YY), vY(QY))
    }

    function vY(YY) {
      var QY, bY, lY, HY, vY;
      return {
        textureOverrides: null !== (QY = YY.textureOverrides) && void 0 !== QY ? QY : {},
        modelOverrides: null !== (bY = YY.modelOverrides) && void 0 !== bY ? bY : {},
        skyBoxes: null !== (lY = YY.skyBoxes) && void 0 !== lY ? lY : {},
        customCss: null !== (HY = YY.customCss) && void 0 !== HY ? HY : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vY = YY.animations) && void 0 !== vY ? vY : {}
      }
    }

    function qY(YY, QY) {
      if (YY === QY) return !0;
      if ("object" !== typeof YY || "object" !== typeof QY || null === YY || null === QY || Array.isArray(YY) !== Array.isArray(QY)) return !1;
      const bY = YY,
        lY = QY,
        HY = Object.keys(bY);
      return HY.length === Object.keys(lY).length && HY.every((YY => Object.prototype.hasOwnProperty.call(lY, YY) && qY(bY[YY], lY[YY])))
    }
    bY.d(QY, {
      d: () => HY,
      h: () => lY
    })
  },
  7674: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY
    });
    var lY = bY(2900),
      HY = bY(7679);
    let vY = null;

    function qY(YY) {
      vY = {
        pack: YY.metaData.id === lY.c ? null : YY
      }
    }

    function BY(YY) {
      return !(null === vY || !(0, HY.h)(vY.pack, YY)) && (vY = null, !0)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);