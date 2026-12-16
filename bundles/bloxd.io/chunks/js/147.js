export const id = 147;
export const ids = [147];
export const modules = {
  8038: (II, JI, iI) => {
    var pI = iI(8047);

    function rI() {}

    function mI() {}
    mI.resetWarningCache = rI, II.exports = function() {
      function II(II, JI, iI, rI, mI, EI) {
        if (EI !== pI) {
          var gI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gI.name = "Invariant Violation", gI
        }
      }

      function JI() {
        return II
      }
      II.isRequired = II;
      var iI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: JI,
        element: II,
        elementType: II,
        instanceOf: JI,
        node: II,
        objectOf: JI,
        oneOf: JI,
        oneOfType: JI,
        shape: JI,
        exact: JI,
        checkPropTypes: mI,
        resetWarningCache: rI
      };
      return iI.PropTypes = iI, iI
    }
  },
  8036: (II, JI, iI) => {
    II.exports = iI(8038)()
  },
  8047: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38291: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      e: () => PI
    });
    var pI = iI(66),
      rI = iI(1857),
      mI = iI(1566),
      EI = iI(2021),
      gI = iI(6557),
      wI = iI(7989),
      MI = iI(1639),
      uI = iI(1674),
      xI = iI(1453);

    function kI(II) {
      let {
        loading: JI,
        schematics: iI,
        onSchematicPicked: pI,
        selectedSchematicIdList: rI = [],
        disableAutoExport: wI
      } = II;
      const {
        t: MI
      } = (0, mI.D)();
      return (0, xI.jsxs)("div", {
        className: "SchematicList",
        children: [JI && (0, xI.jsx)(EI.d, {}), !JI && 0 === iI.length && (0, xI.jsx)("div", {
          className: "NoSchematicsText",
          children: MI("worldBuilder:noSavedSchematic")
        }), !JI && iI.map((II => (0, xI.jsx)(gI.f, {
          source: {
            type: "schematic",
            schematic: II
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pI(II)
          },
          isSelected: rI.includes(II.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: II.isAutoExported && wI,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, II.schematicId)))]
      })
    }

    function eI(II) {
      let {
        ownedSchematics: JI,
        currentWorldSchematicId: iI,
        onClose: rI
      } = II;
      const {
        t: EI
      } = (0, mI.D)(), [gI, eI] = (0, pI.useState)(null);
      return (0, xI.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gI && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)(uI.b, {
            role: "heading",
            "aria-level": 1,
            children: EI("worldBuilder:schematicList")
          }), (0, xI.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: EI("worldBuilder:clickSchematicForOptions")
            }), (0, xI.jsx)(MI.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xI.jsx)(kI, {
                loading: !1,
                schematics: JI,
                onSchematicPicked: II => {
                  eI(II)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== gI && (0, xI.jsx)(wI.j, {
          schematic: gI,
          inSourceWorld: gI.schematicId === iI,
          onSchematicUpdate: II => {
            eI(II)
          },
          onClose: () => {
            eI(null), rI()
          }
        })]
      })
    }

    function PI(II) {
      let {
        ownedSchematics: JI,
        currentWorldSchematicId: iI,
        onClose: pI
      } = II;
      rI.NotificationProvider.showCustomPopup({
        body: II => (0, xI.jsx)(eI, {
          ownedSchematics: JI,
          currentWorldSchematicId: iI,
          onClose: II
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pI,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7969: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(2021),
      gI = iI(5288),
      wI = iI(870),
      MI = iI(5222),
      uI = iI(6590),
      xI = iI(1453);

    function kI(II) {
      let {
        game: JI
      } = II;
      const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pI = (0, MI.e)(JI, iI),
        kI = (0, gI.c)(pI),
        eI = void 0 !== kI.blurhash;
      return (0, xI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
          loaderType: "Secondary"
        }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
          className: rI()("SchematicImage", uI.g, {
            SchematicImageFadeIn: kI.fadeIn && !eI
          }),
          style: (0, uI.e)(kI),
          children: (0, xI.jsx)(uI.d, {
            image: kI
          })
        }), kI.failed && (0, xI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xI.jsx)(mI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8070: (II, JI, iI) => {
    iI.d(JI, {
      c: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(8028),
      gI = iI(2021),
      wI = iI(1566),
      MI = iI(6179),
      uI = iI(6345),
      xI = iI(1908),
      kI = iI(6187),
      eI = iI(8077),
      PI = iI(8083),
      DI = iI(1453);

    function LI(II) {
      let {
        folderName: JI,
        onTexturePackUpdated: rI,
        disabled: LI = !1,
        maxFileSizeMb: XI,
        packOwner: HI
      } = II;
      const {
        t: qI
      } = (0, wI.D)(), [hI, ZI] = (0, pI.useState)(!1), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), CI = (0, pI.useRef)(null);
      async function FI(II) {
        ZI(!0);
        try {
          const JI = await (0, MI.n)(II);
          if ("customGame" === HI && (0, uI.n)(JI)) return void yI(qI(uI.e));
          if (void 0 !== XI) {
            const II = JSON.stringify(JI).length / 1048576;
            if (II > XI) return void yI(qI("customTexturePack:packTooBig", {
              size: II.toFixed(1),
              max: XI
            }))
          }
          yI(null), nI(null), rI(JI), CI.current = JI,
            function(II, JI) {
              const pI = II.modelOverrides;
              pI && iI.e(305).then((() => iI(39511))).then((iI => {
                let {
                  packDisplayName: rI,
                  refusedPackModels: mI,
                  packModelSummary: EI
                } = iI;
                const gI = rI(II.metaData);
                JI(EI(gI, mI(gI, pI, !1)))
              })).catch((II => {
                console.error("Checking the texture pack's models failed:", II)
              }))
            }(JI, (II => {
              CI.current === JI && nI(II)
            }))
        } catch (JI) {
          if (JI instanceof kI.e) {
            const II = "customTexturePack:invalidPack" !== JI.translationKey || (0, PI.e)() ? JI.translationKey : "customTexturePack:invalidPackZip";
            yI((0, eI.j)(qI, II, JI.params))
          } else console.error("Couldn't read the texture pack", JI), yI(qI("customTexturePack:errorTitle"))
        } finally {
          ZI(!1)
        }
      }
      const {
        getRootProps: NI,
        getInputProps: AI,
        isDragActive: VI,
        open: bI
      } = (0, EI.d)({
        onDrop: FI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: LI
      });
      return (0, DI.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, DI.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [qI("settingsMenu:customTextureWarning"), ".", (0, DI.jsx)("br", {}), qI("settingsMenu:viewDocumentation"), ":", " ", (0, DI.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), KI && (0, DI.jsxs)("div", {
          className: "CustomTextureError",
          children: [qI("general:error"), ": ", KI]
        }), cI && (0, DI.jsx)("div", {
          className: "CustomTextureError",
          children: cI
        }), (0, DI.jsxs)("div", {
          ...NI({
            className: mI()("CustomTextureFolderUpload", {
              ActiveDrag: VI,
              Disabled: LI
            })
          }),
          children: [(0, DI.jsx)("input", {
            ...AI({
              webkitdirectory: "true"
            })
          }), hI && (0, DI.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, DI.jsx)(gI.d, {})
          }), !hI && !VI && JI && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, DI.jsx)(xI.d, {
                name: "folder-image"
              })
            }), (0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: JI
            })]
          }), !hI && (VI || !JI) && (0, DI.jsxs)(DI.Fragment, {
            children: [(0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, DI.jsx)(xI.d, {
                name: "up-from-bracket"
              })
            }), (0, DI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: qI((0, PI.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !hI && (0, DI.jsx)(PI.c, {
            disabled: LI,
            openFolderPicker: bI,
            onFiles: II => {
              FI(II)
            }
          })]
        })]
      })
    }
  },
  8083: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      e: () => MI
    });
    var pI = iI(66),
      rI = iI(2008),
      mI = iI(1566),
      EI = iI(114),
      gI = iI(6138),
      wI = iI(1453);

    function MI() {
      return !(0, EI.isMobile)()
    }

    function uI(II) {
      let {
        disabled: JI,
        openFolderPicker: iI,
        onFiles: EI
      } = II;
      const {
        t: uI
      } = (0, mI.D)(), xI = (0, pI.useRef)(null);
      return (0, wI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, wI.jsx)("input", {
          ref: xI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const JI = Array.from(II.target.files);
            II.target.value = "", EI(JI)
          }
        }), MI() && (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: iI,
          children: uI("general:chooseFolder")
        }), (0, wI.jsx)(rI.g, {
          disabled: JI,
          onClick: () => {
            (0, gI.f)(xI.current)
          },
          children: uI("general:chooseZip")
        })]
      })
    }
  },
  8065: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      h: () => LI
    });
    var pI = iI(6179),
      rI = iI(3070),
      mI = iI(66),
      EI = iI(1427),
      gI = iI.n(EI),
      wI = iI(1639),
      MI = iI(2021),
      uI = iI(6171),
      xI = iI(1857),
      kI = iI(8070),
      eI = iI(8092),
      PI = iI(1453);

    function DI() {
      var II;
      const [, JI] = (0, mI.useReducer)((II => II + 1), 0);

      function iI(II) {
        uI.c.setFromJson(II, "player");
        const iI = uI.c.saveTexturePack(),
          pI = uI.c.toJson();
        iI.then((II => {
          II && (0, eI.c)(pI)
        })), JI()
      }
      async function EI(II) {
        if (uI.c.getId() !== II.metaData.id) {
          if (uI.c.getId() === rI.o.CUSTOM && uI.c.getFromFolderName()) {
            const II = xI.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await II.getResult()) return
          }
          iI(II)
        }
      }
      const gI = pI.b,
        wI = [gI, ...Object.values(rI.o).filter((II => II !== gI))];
      return (0, PI.jsx)(PI.Fragment, {
        children: (0, PI.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, PI.jsx)("div", {
            className: "TexturePackList",
            children: wI.map((II => (0, PI.jsx)(LI, {
              id: II,
              isSelected: II === uI.c.getId(),
              setSelected: EI
            }, II)))
          }), uI.c.getId() === rI.o.CUSTOM && (0, PI.jsx)(kI.c, {
            folderName: null !== (II = uI.c.getFromFolderName()) && void 0 !== II ? II : null,
            onTexturePackUpdated: function(II) {
              iI(II)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function LI(II) {
      let {
        id: JI,
        isSelected: iI,
        setSelected: EI,
        disabled: uI = !1
      } = II;
      const [xI, kI] = (0, mI.useState)(!0), [eI, DI] = (0, mI.useState)(""), [LI, XI] = (0, mI.useState)(""), [HI, qI] = (0, mI.useState)(""), hI = (0, mI.useRef)({});
      return (0, mI.useEffect)((() => {
        (0, pI.l)(JI).then((II => {
          var JI;
          II && (hI.current = II, kI(!1), DI(hI.current.metaData.name), XI(hI.current.metaData.author), qI(null !== (JI = hI.current.metaData.previewImage) && void 0 !== JI ? JI : ""))
        })).catch((II => {
          console.warn(`Failed to fetch texture pack ${JI}`, II)
        }))
      }), [JI]), (0, PI.jsxs)(wI.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": uI || void 0,
        className: gI()("TexturePack", {
          Selected: iI,
          Custom: JI === rI.o.CUSTOM,
          Disabled: uI
        }),
        onClick: () => {
          xI || uI || EI(hI.current)
        },
        children: [(0, PI.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: HI ? `url(${HI})` : void 0
          }
        }), xI && (0, PI.jsx)("div", {
          className: "TexturePackName",
          children: (0, PI.jsx)(MI.d, {})
        }), !xI && eI && (0, PI.jsx)("div", {
          className: "TexturePackName",
          children: eI
        }), !xI && LI && (0, PI.jsx)("div", {
          className: "TexturePackAuthor",
          children: LI
        })]
      })
    }
  },
  8077: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      g: () => EI,
      j: () => mI
    });
    var pI = iI(5837);
    const rI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function mI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pI = {};
      for (const rI in iI) pI[rI] = `\0${rI}\0`;
      return II(JI, pI).replace(/\0(\w+)\0/g, ((II, JI) => iI[JI]))
    }

    function EI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function gI(II) {
      const JI = new Map(II.map((II => [wI(II).join("."), II])));
      if (0 === JI.size) return [];
      const iI = uI([...JI.values()]);
      return 0 === iI[0].length ? [] : iI
    }

    function wI(II) {
      return rI.map((JI => JI(II)))
    }
    const MI = rI.map((II => new Set(pI.g.map(II)).size));

    function uI(II) {
      const JI = rI.map((JI => new Set(II.map(JI)))),
        iI = JI.reduce(((II, JI) => II * JI.size), 1),
        pI = JI.every(((II, JI) => 1 === II.size || II.size === MI[JI]));
      if (iI === II.length && pI) return [rI.filter(((II, iI) => 1 === JI[iI].size)).map((JI => JI(II[0])))];
      let mI = null;
      for (let EI = 0; EI < rI.length; EI++) {
        if (1 === JI[EI].size) continue;
        const iI = xI(II, rI[EI]).flatMap(uI);
        (null === mI || iI.length < mI.length) && (mI = iI)
      }
      return mI
    }

    function xI(II, JI) {
      const iI = new Map;
      for (const rI of II) {
        var pI;
        const II = JI(rI);
        iI.set(II, [...null !== (pI = iI.get(II)) && void 0 !== pI ? pI : [], rI])
      }
      return [...iI.values()]
    }
  },
  56505: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      runClientGameMessage: () => tI
    });
    var pI = iI(3492),
      rI = iI(792),
      mI = iI(3519),
      EI = iI(1829),
      gI = iI(38291),
      wI = iI(8028),
      MI = iI(1427),
      uI = iI.n(MI),
      xI = iI(66),
      kI = iI(1857),
      eI = iI(2008),
      PI = iI(468),
      DI = iI(1566),
      LI = iI(1908),
      XI = iI(1639),
      HI = iI(1674),
      qI = iI(1453);

    function hI(II) {
      let {
        onFilePicked: JI
      } = II;
      const {
        t: iI
      } = (0, DI.D)(), [pI, rI] = (0, xI.useState)(null), {
        getRootProps: mI,
        getInputProps: EI,
        isDragActive: gI
      } = (0, wI.d)({
        onDrop: II => {
          II.length > 0 && rI(II[0])
        },
        useFsAccessApi: !1
      }), MI = pI && pI.size > 1024 * PI.$c;
      return (0, qI.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, qI.jsxs)("div", {
          ...mI({
            className: uI()("SchematicUpload", {
              ActiveDrag: gI
            })
          }),
          children: [(0, qI.jsx)("input", {
            ...EI({
              accept: ".bloxdschem"
            })
          }), !gI && pI ? (0, qI.jsxs)(qI.Fragment, {
            children: [(0, qI.jsx)("div", {
              className: uI()("SchematicUploadIcon", "Active", {
                TooBig: MI
              }),
              children: (0, qI.jsx)(LI.d, {
                name: "file-lines"
              })
            }), (0, qI.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: pI.name
            })]
          }) : (0, qI.jsxs)(qI.Fragment, {
            children: [(0, qI.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, qI.jsx)(LI.d, {
                name: "up-from-bracket"
              })
            }), (0, qI.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: iI("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, qI.jsx)(eI.p, {
          disabled: MI || !pI,
          className: "SchematicUploadButton",
          onClick: () => {
            !MI && pI && JI(pI)
          },
          children: MI ? iI("worldBuilder:fileTooBig", {
            maxSizeKb: PI.$c
          }) : iI("worldBuilder:upload")
        })]
      })
    }

    function ZI(II) {
      let {
        ownedSchematics: JI,
        onClose: iI,
        onChosenPreset: pI,
        onChosenFile: rI
      } = II;
      const {
        t: mI
      } = (0, DI.D)();
      return (0, qI.jsxs)(qI.Fragment, {
        children: [(0, qI.jsx)(HI.b, {
          role: "heading",
          "aria-level": 1,
          children: mI("worldBuilder:loadSchematic")
        }), (0, qI.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, qI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: mI("worldBuilder:chooseOneOfYourSchematics")
          }), (0, qI.jsx)(XI.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, qI.jsx)(gI.c, {
              schematics: JI,
              onSchematicPicked: II => {
                pI(II.schematicId), iI()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, qI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: mI("worldBuilder:uploadNewSchematic")
          }), (0, qI.jsx)(hI, {
            onFilePicked: async II => {
              try {
                await rI(II)
              } catch (JI) {
                console.warn("Schematic upload failed", JI)
              } finally {
                iI()
              }
            }
          })]
        })]
      })
    }
    var KI = iI(7989),
      yI = iI(2346),
      cI = iI(6857),
      nI = iI(441);

    function CI(II) {
      var JI;
      let {
        ownedSchematics: iI,
        onClose: pI,
        onChosenEdit: rI,
        onChosenNew: mI,
        onChosenDownload: EI
      } = II;
      const {
        t: wI
      } = (0, DI.D)(), [MI, uI] = (0, xI.useState)("choose"), [kI, PI] = (0, xI.useState)(null), [LI, hI] = (0, xI.useState)(null);
      return (0, qI.jsxs)(qI.Fragment, {
        children: [(0, qI.jsx)(HI.b, {
          role: "heading",
          "aria-level": 1,
          children: wI("worldBuilder:saveSchematic")
        }), (0, qI.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === MI && (0, qI.jsxs)(qI.Fragment, {
            children: [(0, qI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wI("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, qI.jsx)(XI.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, qI.jsx)(gI.c, {
                schematics: iI,
                onSchematicPicked: II => {
                  PI(II.schematicId), hI("existing"), uI("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, qI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wI("general:otherOptions")
            }), (0, qI.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, qI.jsx)(eI.p, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  hI("new"), uI("save")
                },
                children: wI("worldBuilder:saveAsNewSchematic")
              }), (0, qI.jsx)(eI.g, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  hI("file"), uI("save")
                },
                children: wI("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== MI && (0, qI.jsx)(FI, {
            type: LI,
            ownedSchematics: iI,
            onSubmit: (II, JI, iI) => {
              "file" === LI ? EI(JI, II) : "new" === LI ? mI(JI, iI, II) : rI(kI, JI, iI, II), pI()
            },
            onBack: () => {
              uI("choose")
            },
            prepopName: "existing" === LI ? null === (JI = iI.find((II => II.schematicId === kI))) || void 0 === JI ? void 0 : JI.name : null
          })]
        })]
      })
    }

    function FI(II) {
      let {
        type: JI,
        prepopName: iI,
        ownedSchematics: pI,
        onSubmit: rI,
        onBack: mI
      } = II;
      const {
        t: EI
      } = (0, DI.D)(), [gI, wI] = (0, xI.useState)(""), [MI, kI] = (0, xI.useState)(""), [PI, LI] = (0, xI.useState)(null), [XI, HI] = (0, xI.useState)(!0), hI = II => {
        var rI;
        II = null !== (rI = II) && void 0 !== rI ? rI : gI;
        const mI = (0, nI.eb)(II, "new" === JI || "existing" === JI && II !== iI);
        return mI ? (LI(EI(mI.translationKey, mI.params)), !1) : "new" === JI && pI.find((JI => JI.name === II)) ? (LI(EI("worldBuilder:schematicAlreadyExists")), !1) : (LI(null), !0)
      };
      return (0, qI.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, qI.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: EI("general:name")
        }), (0, qI.jsx)(yI.e, {
          className: uI()("SaveSchematicName", {
            Error: PI
          }),
          forcedText: iI,
          onValueChange: II => {
            wI(II), hI(II)
          },
          placeholderText: EI("worldBuilder:schematicNamePlaceholder"),
          maxLength: nI.Y
        }), (0, qI.jsx)("h2", {
          className: uI()("SaveSchematicError", {
            Hidden: !PI
          }),
          children: PI
        }), (0, qI.jsx)("h2", {
          className: uI()("SchematicPopupSubtitle", {
            Hidden: "file" === JI
          }),
          children: EI("general:description")
        }), (0, qI.jsx)(yI.e, {
          className: uI()("SaveSchematicDescription", {
            Hidden: "file" === JI
          }),
          onValueChange: kI,
          placeholderText: EI("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: nI.V,
          useTextarea: !0
        }), (0, qI.jsxs)("div", {
          className: uI()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === JI
          }),
          children: [(0, qI.jsx)(cI.b, {
            checked: XI,
            onChange: II => {
              HI(II.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, qI.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: EI("existing" === JI ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === JI && (0, qI.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: EI("worldBuilder:lobbyCodeWarning")
        }), (0, qI.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, qI.jsx)(eI.p, {
            className: "SaveSchematicButton",
            onClick: () => {
              hI() && rI(XI, gI, MI)
            },
            children: EI("file" === JI ? "general:download" : "general:save")
          }), (0, qI.jsx)(eI.Q, {
            className: "SaveSchematicButton",
            onClick: mI,
            children: EI("general:cancel")
          })]
        })]
      })
    }
    var NI = iI(2066),
      AI = iI(1612),
      VI = iI(1488);
    async function bI(II) {
      var JI;
      let iI;
      try {
        const JI = await VI.userContextManager.getCurrentUserContext();
        iI = await NI.e.makeSocialApiRequest("/social/get-custom-game-live-counts", JI, {
          schematicId: II
        })
      } catch (mI) {
        return console.warn("Couldn't count a custom game's players before saving over it", mI), !0
      }
      if (!((null === (JI = iI) || void 0 === JI ? void 0 : JI.players) >= 1)) return !0;
      const pI = function(II) {
          let {
            lobbies: JI,
            players: iI
          } = II;
          return JI > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : iI > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(iI),
        rI = (0, DI.m)(AI.i.get().getCurrentLanguageCode(), pI);
      return !0 === await kI.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: pI,
        textOpts: {
          title: {
            lobbies: iI.lobbies.toLocaleString(rI),
            players: iI.players.toLocaleString(rI)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        destructive: !0,
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var WI = iI(2679),
      GI = iI(1574),
      jI = iI(2421),
      oI = iI(42609);
    let fI = null;

    function sI(II) {
      WI.gameBridge.send("sendChatMessage", {
        ME: `//export ${II}`,
        channelName: null
      })
    }

    function tI(II, JI) {
      if ("devDownloadJson" !== II) ! function(II, JI) {
        const iI = GI.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, EI.c)().websocketUrl);
        let wI = !1;
        const MI = async (II, JI) => {
          if (wI) return;
          wI = !0;
          const {
            gameNameWithVariation: pI,
            lobbyName: rI
          } = (0, EI.c)(), gI = {
            gameNameWithVariation: pI,
            lobbyName: rI
          };
          return await (0, VI.postJsonWithMetricsCookiesAndJsonResponse)(`${iI}/schematic/${II}`, mI.m[II].toBuffer({
            ...gI,
            ...JI
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === II) {
          let II = !1;
          ! function(II) {
            let {
              ownedSchematics: JI,
              onChosenDownload: iI,
              onChosenEdit: pI,
              onChosenNew: rI,
              onClose: mI
            } = II;
            kI.NotificationProvider.showCustomPopup({
              body: II => (0, qI.jsx)(CI, {
                ownedSchematics: JI,
                onChosenDownload: iI,
                onChosenEdit: pI,
                onChosenNew: rI,
                onClose: II
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: mI,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: JI,
            onChosenDownload: (II, JI) => {
              MI("download-schematic", {
                name: II,
                includeLobbyCode: JI
              }).then((JI => {
                let {
                  buffer: {
                    data: iI
                  }
                } = JI;
                const rI = pI.ux.from(iI);
                (0, jI.downloadBlob)(new Blob([rI], {
                  type: "application/octet-stream"
                }), `${II}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (II) return;
              MI("cancel", {})
            },
            onChosenEdit: (JI, iI, pI, rI) => {
              const mI = {
                schematicId: JI,
                name: iI,
                description: pI,
                includeLobbyCode: rI
              };
              II = !0, bI(JI).then((II => {
                if (II) MI("save-to-profile", mI);
                else {
                  MI("cancel", {})
                }
              }))
            },
            onChosenNew: (II, JI, iI) => {
              MI("save-to-profile", {
                schematicId: null,
                name: II,
                description: JI,
                includeLobbyCode: iI
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === II) ! function(II) {
          let {
            ownedSchematics: JI,
            onChosenFile: iI,
            onChosenPreset: pI,
            onClose: rI
          } = II;
          kI.NotificationProvider.showCustomPopup({
            body: II => (0, qI.jsx)(ZI, {
              ownedSchematics: JI,
              onChosenFile: iI,
              onChosenPreset: pI,
              onClose: II
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: rI,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: JI,
          onChosenFile: async II => {
            const JI = pI.ux.from(await II.arrayBuffer()),
              {
                gameNameWithVariation: rI,
                lobbyName: gI
              } = (0, EI.c)();
            await (0, VI.postBinaryWithMetricsCookiesAndCustomResponse)(`${iI}/schematic/upload-schematic`, mI.m["upload-schematic"].toBuffer({
              gameNameWithVariation: rI,
              lobbyName: gI,
              schematic: JI
            }), {
              retries: 1
            }, VI.HttpPayloadType.json)
          },
          onChosenPreset: II => {
            MI("load-from-profile", {
              schematicId: II
            })
          },
          onClose: () => {
            MI("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === II)(0, gI.e)({
          ownedSchematics: Array.isArray(JI) ? JI : JI.schematics,
          currentWorldSchematicId: Array.isArray(JI) ? null : JI.currentWorldSchematicId,
          onClose: () => {
            MI("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === II) {
          var uI;
          const II = null !== (uI = JI.schematic) && void 0 !== uI ? uI : JI;
          (0, KI.k)({
            schematic: II,
            inSourceWorld: II.schematicId === JI.currentWorldSchematicId,
            presetGameCategory: (0, oI.k)(),
            onClose: () => {
              MI("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === II) {
          var xI;
          if (!Array.isArray(JI) || "string" !== typeof JI[0] || "string" !== typeof JI[1]) return;
          const [II, iI] = JI;
          if ((null === (xI = fI) || void 0 === xI ? void 0 : xI.token) === iI) return void(null !== fI.answer && sI(fI.answer));
          const pI = {
            token: iI,
            answer: null
          };
          fI = pI, bI(II).then((II => {
            pI.answer = `${II?rI.q:rI.m}${iI}`, sI(pI.answer)
          }))
        } else console.error(`Unknown plugin message type ${II}`)
      }(II, JI);
      else {
        const II = JSON.stringify(JI.data, null, 2);
        (0, jI.downloadBlob)(new Blob([II], {
          type: "application/json"
        }), JI.filename)
      }
    }
  },
  8096: (II, JI, iI) => {
    function pI(II, JI) {
      return EI(II, JI)
    }

    function rI(II, JI) {
      return EI(mI(II), mI(JI))
    }

    function mI(II) {
      var JI, iI, pI, rI, mI;
      return {
        textureOverrides: null !== (JI = II.textureOverrides) && void 0 !== JI ? JI : {},
        modelOverrides: null !== (iI = II.modelOverrides) && void 0 !== iI ? iI : {},
        skyBoxes: null !== (pI = II.skyBoxes) && void 0 !== pI ? pI : {},
        customCss: null !== (rI = II.customCss) && void 0 !== rI ? rI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (mI = II.animations) && void 0 !== mI ? mI : {}
      }
    }

    function EI(II, JI) {
      if (II === JI) return !0;
      if ("object" !== typeof II || "object" !== typeof JI || null === II || null === JI || Array.isArray(II) !== Array.isArray(JI)) return !1;
      const iI = II,
        pI = JI,
        rI = Object.keys(iI);
      return rI.length === Object.keys(pI).length && rI.every((II => Object.prototype.hasOwnProperty.call(pI, II) && EI(iI[II], pI[II])))
    }
    iI.d(JI, {
      c: () => rI,
      f: () => pI
    })
  },
  8092: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => gI
    });
    var pI = iI(3070),
      rI = iI(8096);
    let mI = null;

    function EI(II) {
      mI = {
        pack: II.metaData.id === pI.b ? null : II
      }
    }

    function gI(II) {
      return !(null === mI || !(0, rI.f)(mI.pack, II)) && (mI = null, !0)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);