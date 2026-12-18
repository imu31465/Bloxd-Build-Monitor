export const id = 150;
export const ids = [150];
export const modules = {
  8075: (ee, Pe, Ne) => {
    var Me = Ne(8081);

    function qe() {}

    function ye() {}
    ye.resetWarningCache = qe, ee.exports = function() {
      function ee(ee, Pe, Ne, qe, ye, Ye) {
        if (Ye !== Me) {
          var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw te.name = "Invariant Violation", te
        }
      }

      function Pe() {
        return ee
      }
      ee.isRequired = ee;
      var Ne = {
        array: ee,
        bigint: ee,
        bool: ee,
        func: ee,
        number: ee,
        object: ee,
        string: ee,
        symbol: ee,
        any: ee,
        arrayOf: Pe,
        element: ee,
        elementType: ee,
        instanceOf: Pe,
        node: ee,
        objectOf: Pe,
        oneOf: Pe,
        oneOfType: Pe,
        shape: Pe,
        exact: Pe,
        checkPropTypes: ye,
        resetWarningCache: qe
      };
      return Ne.PropTypes = Ne, Ne
    }
  },
  8068: (ee, Pe, Ne) => {
    ee.exports = Ne(8075)()
  },
  8081: ee => {
    ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38352: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      d: () => me
    });
    var Me = Ne(64),
      qe = Ne(1834),
      ye = Ne(1535),
      Ye = Ne(1982),
      te = Ne(6541),
      le = Ne(8002),
      se = Ne(1623),
      Qe = Ne(1658),
      xe = Ne(1411);

    function Re(ee) {
      let {
        loading: Pe,
        schematics: Ne,
        onSchematicPicked: Me,
        selectedSchematicIdList: qe = [],
        disableAutoExport: le
      } = ee;
      const {
        t: se
      } = (0, ye.D)();
      return (0, xe.jsxs)("div", {
        className: "SchematicList",
        children: [Pe && (0, xe.jsx)(Ye.b, {}), !Pe && 0 === Ne.length && (0, xe.jsx)("div", {
          className: "NoSchematicsText",
          children: se("worldBuilder:noSavedSchematic")
        }), !Pe && Ne.map((ee => (0, xe.jsx)(te.h, {
          source: {
            type: "schematic",
            schematic: ee
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Me(ee)
          },
          isSelected: qe.includes(ee.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ee.isAutoExported && le,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ee.schematicId)))]
      })
    }

    function Le(ee) {
      let {
        ownedSchematics: Pe,
        currentWorldSchematicId: Ne,
        onClose: qe
      } = ee;
      const {
        t: Ye
      } = (0, ye.D)(), [te, Le] = (0, Me.useState)(null);
      return (0, xe.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === te && (0, xe.jsxs)(xe.Fragment, {
          children: [(0, xe.jsx)(Qe.b, {
            role: "heading",
            "aria-level": 1,
            children: Ye("worldBuilder:schematicList")
          }), (0, xe.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xe.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Ye("worldBuilder:clickSchematicForOptions")
            }), (0, xe.jsx)(se.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xe.jsx)(Re, {
                loading: !1,
                schematics: Pe,
                onSchematicPicked: ee => {
                  Le(ee)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== te && (0, xe.jsx)(le.j, {
          schematic: te,
          inSourceWorld: te.schematicId === Ne,
          onSchematicUpdate: ee => {
            Le(ee)
          },
          onClose: () => {
            Le(null), qe()
          }
        })]
      })
    }

    function me(ee) {
      let {
        ownedSchematics: Pe,
        currentWorldSchematicId: Ne,
        onClose: Me
      } = ee;
      qe.NotificationProvider.showCustomPopup({
        body: ee => (0, xe.jsx)(Le, {
          ownedSchematics: Pe,
          currentWorldSchematicId: Ne,
          onClose: ee
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Me,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1982),
      te = Ne(5186),
      le = Ne(846),
      se = Ne(5119),
      Qe = Ne(6578),
      xe = Ne(1411);

    function Re(ee) {
      let {
        game: Pe
      } = ee;
      const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Me = (0, se.g)(Pe, Ne),
        Re = (0, te.f)(Me),
        Le = void 0 !== Re.blurhash;
      return (0, xe.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
          loaderType: "Secondary"
        }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
          className: qe()("SchematicImage", Qe.e, {
            SchematicImageFadeIn: Re.fadeIn && !Le
          }),
          style: (0, Qe.c)(Re),
          children: (0, xe.jsx)(Qe.b, {
            image: Re
          })
        }), Re.failed && (0, xe.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xe.jsx)(ye.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8110: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(8062),
      te = Ne(1982),
      le = Ne(1535),
      se = Ne(6199),
      Qe = Ne(6324),
      xe = Ne(1874),
      Re = Ne(6202),
      Le = Ne(8114),
      me = Ne(8117),
      he = Ne(1411);

    function ue(ee) {
      let {
        folderName: Pe,
        onTexturePackUpdated: qe,
        disabled: ue = !1,
        maxFileSizeMb: He,
        packOwner: Xe
      } = ee;
      const {
        t: de
      } = (0, le.D)(), [Ve, Fe] = (0, Me.useState)(!1), [Se, Ze] = (0, Me.useState)(null), [je, Ke] = (0, Me.useState)(null), ze = (0, Me.useRef)(null);
      async function We(ee) {
        Fe(!0);
        try {
          const Pe = await (0, se.l)(ee);
          if ("customGame" === Xe && (0, Qe.j)(Pe)) return void Ze(de(Qe.d));
          if (void 0 !== He) {
            const ee = JSON.stringify(Pe).length / 1048576;
            if (ee > He) return void Ze(de("customTexturePack:packTooBig", {
              size: ee.toFixed(1),
              max: He
            }))
          }
          Ze(null), Ke(null), qe(Pe), ze.current = Pe,
            function(ee, Pe) {
              const Me = ee.modelOverrides;
              Me && Ne.e(309).then((() => Ne(39166))).then((Ne => {
                let {
                  packDisplayName: qe,
                  refusedPackModels: ye,
                  packModelSummary: Ye
                } = Ne;
                const te = qe(ee.metaData);
                Pe(Ye(te, ye(te, Me, !1)))
              })).catch((ee => {
                console.error("Checking the texture pack's models failed:", ee)
              }))
            }(Pe, (ee => {
              ze.current === Pe && Ke(ee)
            }))
        } catch (Pe) {
          if (Pe instanceof Re.d) {
            const ee = "customTexturePack:invalidPack" !== Pe.translationKey || (0, me.e)() ? Pe.translationKey : "customTexturePack:invalidPackZip";
            Ze((0, Le.i)(de, ee, Pe.params))
          } else console.error("Couldn't read the texture pack", Pe), Ze(de("customTexturePack:errorTitle"))
        } finally {
          Fe(!1)
        }
      }
      const {
        getRootProps: ke,
        getInputProps: De,
        isDragActive: Je,
        open: ve
      } = (0, Ye.e)({
        onDrop: We,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ue
      });
      return (0, he.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, he.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [de("settingsMenu:customTextureWarning"), ".", (0, he.jsx)("br", {}), de("settingsMenu:viewDocumentation"), ":", " ", (0, he.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Se && (0, he.jsxs)("div", {
          className: "CustomTextureError",
          children: [de("general:error"), ": ", Se]
        }), je && (0, he.jsx)("div", {
          className: "CustomTextureError",
          children: je
        }), (0, he.jsxs)("div", {
          ...ke({
            className: ye()("CustomTextureFolderUpload", {
              ActiveDrag: Je,
              Disabled: ue
            })
          }),
          children: [(0, he.jsx)("input", {
            ...De({
              webkitdirectory: "true"
            })
          }), Ve && (0, he.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, he.jsx)(te.b, {})
          }), !Ve && !Je && Pe && (0, he.jsxs)(he.Fragment, {
            children: [(0, he.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, he.jsx)(xe.b, {
                name: "folder-image"
              })
            }), (0, he.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Pe
            })]
          }), !Ve && (Je || !Pe) && (0, he.jsxs)(he.Fragment, {
            children: [(0, he.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, he.jsx)(xe.b, {
                name: "up-from-bracket"
              })
            }), (0, he.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: de((0, me.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Ve && (0, he.jsx)(me.c, {
            disabled: ue,
            openFolderPicker: ve,
            onFiles: ee => {
              We(ee)
            }
          })]
        })]
      })
    }
  },
  8117: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      e: () => se
    });
    var Me = Ne(64),
      qe = Ne(1974),
      ye = Ne(1535),
      Ye = Ne(99),
      te = Ne(6143),
      le = Ne(1411);

    function se() {
      return !(0, Ye.isMobile)()
    }

    function Qe(ee) {
      let {
        disabled: Pe,
        openFolderPicker: Ne,
        onFiles: Ye
      } = ee;
      const {
        t: Qe
      } = (0, ye.D)(), xe = (0, Me.useRef)(null);
      return (0, le.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, le.jsx)("input", {
          ref: xe,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ee) {
            const Pe = Array.from(ee.target.files);
            ee.target.value = "", Ye(Pe)
          }
        }), se() && (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: Ne,
          children: Qe("general:chooseFolder")
        }), (0, le.jsx)(qe.e, {
          disabled: Pe,
          onClick: () => {
            (0, te.g)(xe.current)
          },
          children: Qe("general:chooseZip")
        })]
      })
    }
  },
  8105: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he,
      f: () => ue
    });
    var Me = Ne(6199),
      qe = Ne(3070),
      ye = Ne(64),
      Ye = Ne(1373),
      te = Ne.n(Ye),
      le = Ne(1623),
      se = Ne(1982),
      Qe = Ne(6197),
      xe = Ne(1834),
      Re = Ne(8110),
      Le = Ne(8119),
      me = Ne(1411);

    function he() {
      var ee;
      const [, Pe] = (0, ye.useReducer)((ee => ee + 1), 0);

      function Ne(ee) {
        Qe.d.setFromJson(ee, "player");
        const Ne = Qe.d.saveTexturePack(),
          Me = Qe.d.toJson();
        Ne.then((ee => {
          ee && (0, Le.e)(Me)
        })), Pe()
      }
      async function Ye(ee) {
        if (Qe.d.getId() !== ee.metaData.id) {
          if (Qe.d.getId() === qe.p.CUSTOM && Qe.d.getFromFolderName()) {
            const ee = xe.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ee.getResult()) return
          }
          Ne(ee)
        }
      }
      const te = Me.c,
        le = [te, ...Object.values(qe.p).filter((ee => ee !== te))];
      return (0, me.jsx)(me.Fragment, {
        children: (0, me.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, me.jsx)("div", {
            className: "TexturePackList",
            children: le.map((ee => (0, me.jsx)(ue, {
              id: ee,
              isSelected: ee === Qe.d.getId(),
              setSelected: Ye
            }, ee)))
          }), Qe.d.getId() === qe.p.CUSTOM && (0, me.jsx)(Re.d, {
            folderName: null !== (ee = Qe.d.getFromFolderName()) && void 0 !== ee ? ee : null,
            onTexturePackUpdated: function(ee) {
              Ne(ee)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ue(ee) {
      let {
        id: Pe,
        isSelected: Ne,
        setSelected: Ye,
        disabled: Qe = !1
      } = ee;
      const [xe, Re] = (0, ye.useState)(!0), [Le, he] = (0, ye.useState)(""), [ue, He] = (0, ye.useState)(""), [Xe, de] = (0, ye.useState)(""), Ve = (0, ye.useRef)({});
      return (0, ye.useEffect)((() => {
        (0, Me.k)(Pe).then((ee => {
          var Pe;
          ee && (Ve.current = ee, Re(!1), he(Ve.current.metaData.name), He(Ve.current.metaData.author), de(null !== (Pe = Ve.current.metaData.previewImage) && void 0 !== Pe ? Pe : ""))
        })).catch((ee => {
          console.warn(`Failed to fetch texture pack ${Pe}`, ee)
        }))
      }), [Pe]), (0, me.jsxs)(le.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Qe || void 0,
        className: te()("TexturePack", {
          Selected: Ne,
          Custom: Pe === qe.p.CUSTOM,
          Disabled: Qe
        }),
        onClick: () => {
          xe || Qe || Ye(Ve.current)
        },
        children: [(0, me.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Xe ? `url(${Xe})` : void 0
          }
        }), xe && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: (0, me.jsx)(se.b, {})
        }), !xe && Le && (0, me.jsx)("div", {
          className: "TexturePackName",
          children: Le
        }), !xe && ue && (0, me.jsx)("div", {
          className: "TexturePackAuthor",
          children: ue
        })]
      })
    }
  },
  8114: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      f: () => Ye,
      i: () => ye
    });
    var Me = Ne(5808);
    const qe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];

    function ye(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Me = {};
      for (const qe in Ne) Me[qe] = `\0${qe}\0`;
      return ee(Pe, Me).replace(/\0(\w+)\0/g, ((ee, Pe) => Ne[Pe]))
    }

    function Ye(ee) {
      return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
    }

    function te(ee) {
      const Pe = new Map(ee.map((ee => [le(ee).join("."), ee])));
      if (0 === Pe.size) return [];
      const Ne = Qe([...Pe.values()]);
      return 0 === Ne[0].length ? [] : Ne
    }

    function le(ee) {
      return qe.map((Pe => Pe(ee)))
    }
    const se = qe.map((ee => new Set(Me.g.map(ee)).size));

    function Qe(ee) {
      const Pe = qe.map((Pe => new Set(ee.map(Pe)))),
        Ne = Pe.reduce(((ee, Pe) => ee * Pe.size), 1),
        Me = Pe.every(((ee, Pe) => 1 === ee.size || ee.size === se[Pe]));
      if (Ne === ee.length && Me) return [qe.filter(((ee, Ne) => 1 === Pe[Ne].size)).map((Pe => Pe(ee[0])))];
      let ye = null;
      for (let Ye = 0; Ye < qe.length; Ye++) {
        if (1 === Pe[Ye].size) continue;
        const Ne = xe(ee, qe[Ye]).flatMap(Qe);
        (null === ye || Ne.length < ye.length) && (ye = Ne)
      }
      return ye
    }

    function xe(ee, Pe) {
      const Ne = new Map;
      for (const qe of ee) {
        var Me;
        const ee = Pe(qe);
        Ne.set(ee, [...null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : [], qe])
      }
      return [...Ne.values()]
    }
  },
  55427: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      runClientGameMessage: () => Te
    });
    var Me = Ne(3443),
      qe = Ne(767),
      ye = Ne(3472),
      Ye = Ne(1818),
      te = Ne(38352),
      le = Ne(8062),
      se = Ne(1373),
      Qe = Ne.n(se),
      xe = Ne(64),
      Re = Ne(1834),
      Le = Ne(1974),
      me = Ne(459),
      he = Ne(1535),
      ue = Ne(1874),
      He = Ne(1623),
      Xe = Ne(1658),
      de = Ne(1411);

    function Ve(ee) {
      let {
        onFilePicked: Pe
      } = ee;
      const {
        t: Ne
      } = (0, he.D)(), [Me, qe] = (0, xe.useState)(null), {
        getRootProps: ye,
        getInputProps: Ye,
        isDragActive: te
      } = (0, le.e)({
        onDrop: ee => {
          ee.length > 0 && qe(ee[0])
        },
        useFsAccessApi: !1
      }), se = Me && Me.size > 1024 * me.Lc;
      return (0, de.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, de.jsxs)("div", {
          ...ye({
            className: Qe()("SchematicUpload", {
              ActiveDrag: te
            })
          }),
          children: [(0, de.jsx)("input", {
            ...Ye({
              accept: ".bloxdschem"
            })
          }), !te && Me ? (0, de.jsxs)(de.Fragment, {
            children: [(0, de.jsx)("div", {
              className: Qe()("SchematicUploadIcon", "Active", {
                TooBig: se
              }),
              children: (0, de.jsx)(ue.b, {
                name: "file-lines"
              })
            }), (0, de.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Me.name
            })]
          }) : (0, de.jsxs)(de.Fragment, {
            children: [(0, de.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, de.jsx)(ue.b, {
                name: "up-from-bracket"
              })
            }), (0, de.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Ne("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, de.jsx)(Le.m, {
          disabled: se || !Me,
          className: "SchematicUploadButton",
          onClick: () => {
            !se && Me && Pe(Me)
          },
          children: se ? Ne("worldBuilder:fileTooBig", {
            maxSizeKb: me.Lc
          }) : Ne("worldBuilder:upload")
        })]
      })
    }

    function Fe(ee) {
      let {
        ownedSchematics: Pe,
        onClose: Ne,
        onChosenPreset: Me,
        onChosenFile: qe
      } = ee;
      const {
        t: ye
      } = (0, he.D)();
      return (0, de.jsxs)(de.Fragment, {
        children: [(0, de.jsx)(Xe.b, {
          role: "heading",
          "aria-level": 1,
          children: ye("worldBuilder:loadSchematic")
        }), (0, de.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, de.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: ye("worldBuilder:chooseOneOfYourSchematics")
          }), (0, de.jsx)(He.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, de.jsx)(te.c, {
              schematics: Pe,
              onSchematicPicked: ee => {
                Me(ee.schematicId), Ne()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, de.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: ye("worldBuilder:uploadNewSchematic")
          }), (0, de.jsx)(Ve, {
            onFilePicked: async ee => {
              try {
                await qe(ee)
              } catch (Pe) {
                console.warn("Schematic upload failed", Pe)
              } finally {
                Ne()
              }
            }
          })]
        })]
      })
    }
    var Se = Ne(8002),
      Ze = Ne(2327),
      je = Ne(6840),
      Ke = Ne(437);

    function ze(ee) {
      var Pe;
      let {
        ownedSchematics: Ne,
        onClose: Me,
        onChosenEdit: qe,
        onChosenNew: ye,
        onChosenDownload: Ye
      } = ee;
      const {
        t: le
      } = (0, he.D)(), [se, Qe] = (0, xe.useState)("choose"), [Re, me] = (0, xe.useState)(null), [ue, Ve] = (0, xe.useState)(null);
      return (0, de.jsxs)(de.Fragment, {
        children: [(0, de.jsx)(Xe.b, {
          role: "heading",
          "aria-level": 1,
          children: le("worldBuilder:saveSchematic")
        }), (0, de.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === se && (0, de.jsxs)(de.Fragment, {
            children: [(0, de.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: le("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, de.jsx)(He.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, de.jsx)(te.c, {
                schematics: Ne,
                onSchematicPicked: ee => {
                  me(ee.schematicId), Ve("existing"), Qe("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, de.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: le("general:otherOptions")
            }), (0, de.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, de.jsx)(Le.m, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Ve("new"), Qe("save")
                },
                children: le("worldBuilder:saveAsNewSchematic")
              }), (0, de.jsx)(Le.e, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Ve("file"), Qe("save")
                },
                children: le("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== se && (0, de.jsx)(We, {
            type: ue,
            ownedSchematics: Ne,
            onSubmit: (ee, Pe, Ne) => {
              "file" === ue ? Ye(Pe, ee) : "new" === ue ? ye(Pe, Ne, ee) : qe(Re, Pe, Ne, ee), Me()
            },
            onBack: () => {
              Qe("choose")
            },
            prepopName: "existing" === ue ? null === (Pe = Ne.find((ee => ee.schematicId === Re))) || void 0 === Pe ? void 0 : Pe.name : null
          })]
        })]
      })
    }

    function We(ee) {
      let {
        type: Pe,
        prepopName: Ne,
        ownedSchematics: Me,
        onSubmit: qe,
        onBack: ye
      } = ee;
      const {
        t: Ye
      } = (0, he.D)(), [te, le] = (0, xe.useState)(""), [se, Re] = (0, xe.useState)(""), [me, ue] = (0, xe.useState)(null), [He, Xe] = (0, xe.useState)(!0), Ve = ee => {
        var qe;
        ee = null !== (qe = ee) && void 0 !== qe ? qe : te;
        const ye = (0, Ke.lb)(ee, "new" === Pe || "existing" === Pe && ee !== Ne);
        return ye ? (ue(Ye(ye.translationKey, ye.params)), !1) : "new" === Pe && Me.find((Pe => Pe.name === ee)) ? (ue(Ye("worldBuilder:schematicAlreadyExists")), !1) : (ue(null), !0)
      };
      return (0, de.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, de.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Ye("general:name")
        }), (0, de.jsx)(Ze.b, {
          className: Qe()("SaveSchematicName", {
            Error: me
          }),
          forcedText: Ne,
          onValueChange: ee => {
            le(ee), Ve(ee)
          },
          placeholderText: Ye("worldBuilder:schematicNamePlaceholder"),
          maxLength: Ke.db
        }), (0, de.jsx)("h2", {
          className: Qe()("SaveSchematicError", {
            Hidden: !me
          }),
          children: me
        }), (0, de.jsx)("h2", {
          className: Qe()("SchematicPopupSubtitle", {
            Hidden: "file" === Pe
          }),
          children: Ye("general:description")
        }), (0, de.jsx)(Ze.b, {
          className: Qe()("SaveSchematicDescription", {
            Hidden: "file" === Pe
          }),
          onValueChange: Re,
          placeholderText: Ye("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Ke.cb,
          useTextarea: !0
        }), (0, de.jsxs)("div", {
          className: Qe()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Pe
          }),
          children: [(0, de.jsx)(je.e, {
            checked: He,
            onChange: ee => {
              Xe(ee.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, de.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Ye("existing" === Pe ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Pe && (0, de.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Ye("worldBuilder:lobbyCodeWarning")
        }), (0, de.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, de.jsx)(Le.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              Ve() && qe(He, te, se)
            },
            children: Ye("file" === Pe ? "general:download" : "general:save")
          }), (0, de.jsx)(Le.R, {
            className: "SaveSchematicButton",
            onClick: ye,
            children: Ye("general:cancel")
          })]
        })]
      })
    }
    var ke = Ne(2006),
      De = Ne(1590),
      Je = Ne(1464);
    async function ve(ee) {
      var Pe;
      let Ne;
      try {
        const Pe = await Je.userContextManager.getCurrentUserContext();
        Ne = await ke.c.makeSocialApiRequest("/social/get-custom-game-live-counts", Pe, {
          schematicId: ee
        })
      } catch (ye) {
        return console.warn("Couldn't count a custom game's players before saving over it", ye), !0
      }
      if (!((null === (Pe = Ne) || void 0 === Pe ? void 0 : Pe.players) >= 1)) return !0;
      const Me = function(ee) {
          let {
            lobbies: Pe,
            players: Ne
          } = ee;
          return Pe > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Ne > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Ne),
        qe = (0, he.s)(De.h.get().getCurrentLanguageCode(), Me);
      return !0 === await Re.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: Me,
        textOpts: {
          title: {
            lobbies: Ne.lobbies.toLocaleString(qe),
            players: Ne.players.toLocaleString(qe)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var pe = Ne(2640),
      Ae = Ne(1541),
      ne = Ne(2398),
      Ue = Ne(42160);
    let we = null;

    function Ee(ee) {
      pe.gameBridge.send("sendChatMessage", {
        Rt: `//export ${ee}`,
        channelName: null
      })
    }

    function Te(ee, Pe) {
      if ("devDownloadJson" !== ee) ! function(ee, Pe) {
        const Ne = Ae.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Ye.e)().websocketUrl);
        let le = !1;
        const se = async (ee, Pe) => {
          if (le) return;
          le = !0;
          const {
            gameNameWithVariation: Me,
            lobbyName: qe
          } = (0, Ye.e)(), te = {
            gameNameWithVariation: Me,
            lobbyName: qe
          };
          return await (0, Je.postJsonWithMetricsCookiesAndJsonResponse)(`${Ne}/schematic/${ee}`, ye.o[ee].toBuffer({
            ...te,
            ...Pe
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ee) {
          let ee = !1;
          ! function(ee) {
            let {
              ownedSchematics: Pe,
              onChosenDownload: Ne,
              onChosenEdit: Me,
              onChosenNew: qe,
              onClose: ye
            } = ee;
            Re.NotificationProvider.showCustomPopup({
              body: ee => (0, de.jsx)(ze, {
                ownedSchematics: Pe,
                onChosenDownload: Ne,
                onChosenEdit: Me,
                onChosenNew: qe,
                onClose: ee
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: ye,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: Pe,
            onChosenDownload: (ee, Pe) => {
              se("download-schematic", {
                name: ee,
                includeLobbyCode: Pe
              }).then((Pe => {
                let {
                  buffer: {
                    data: Ne
                  }
                } = Pe;
                const qe = Me.Jx.from(Ne);
                (0, ne.downloadBlob)(new Blob([qe], {
                  type: "application/octet-stream"
                }), `${ee}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (ee) return;
              se("cancel", {})
            },
            onChosenEdit: (Pe, Ne, Me, qe) => {
              const ye = {
                schematicId: Pe,
                name: Ne,
                description: Me,
                includeLobbyCode: qe
              };
              ee = !0, ve(Pe).then((ee => {
                if (ee) se("save-to-profile", ye);
                else {
                  se("cancel", {})
                }
              }))
            },
            onChosenNew: (ee, Pe, Ne) => {
              se("save-to-profile", {
                schematicId: null,
                name: ee,
                description: Pe,
                includeLobbyCode: Ne
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === ee) ! function(ee) {
          let {
            ownedSchematics: Pe,
            onChosenFile: Ne,
            onChosenPreset: Me,
            onClose: qe
          } = ee;
          Re.NotificationProvider.showCustomPopup({
            body: ee => (0, de.jsx)(Fe, {
              ownedSchematics: Pe,
              onChosenFile: Ne,
              onChosenPreset: Me,
              onClose: ee
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: qe,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Pe,
          onChosenFile: async ee => {
            const Pe = Me.Jx.from(await ee.arrayBuffer()),
              {
                gameNameWithVariation: qe,
                lobbyName: te
              } = (0, Ye.e)();
            await (0, Je.postBinaryWithMetricsCookiesAndCustomResponse)(`${Ne}/schematic/upload-schematic`, ye.o["upload-schematic"].toBuffer({
              gameNameWithVariation: qe,
              lobbyName: te,
              schematic: Pe
            }), {
              retries: 1
            }, Je.HttpPayloadType.json)
          },
          onChosenPreset: ee => {
            se("load-from-profile", {
              schematicId: ee
            })
          },
          onClose: () => {
            se("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ee)(0, te.d)({
          ownedSchematics: Array.isArray(Pe) ? Pe : Pe.schematics,
          currentWorldSchematicId: Array.isArray(Pe) ? null : Pe.currentWorldSchematicId,
          onClose: () => {
            se("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ee) {
          var Qe;
          const ee = null !== (Qe = Pe.schematic) && void 0 !== Qe ? Qe : Pe;
          (0, Se.m)({
            schematic: ee,
            inSourceWorld: ee.schematicId === Pe.currentWorldSchematicId,
            presetGameCategory: (0, Ue.h)(),
            onClose: () => {
              se("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === ee) {
          var xe;
          if (!Array.isArray(Pe) || "string" !== typeof Pe[0] || "string" !== typeof Pe[1]) return;
          const [ee, Ne] = Pe;
          if ((null === (xe = we) || void 0 === xe ? void 0 : xe.token) === Ne) return void(null !== we.answer && Ee(we.answer));
          const Me = {
            token: Ne,
            answer: null
          };
          we = Me, ve(ee).then((ee => {
            Me.answer = `${ee?qe.p:qe.l}${Ne}`, Ee(Me.answer)
          }))
        } else console.error(`Unknown plugin message type ${ee}`)
      }(ee, Pe);
      else {
        const ee = JSON.stringify(Pe.data, null, 2);
        (0, ne.downloadBlob)(new Blob([ee], {
          type: "application/json"
        }), Pe.filename)
      }
    }
  },
  8125: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return Ye(ee, Pe)
    }

    function qe(ee, Pe) {
      return Ye(ye(ee), ye(Pe))
    }

    function ye(ee) {
      var Pe, Ne, Me, qe, ye;
      return {
        textureOverrides: null !== (Pe = ee.textureOverrides) && void 0 !== Pe ? Pe : {},
        modelOverrides: null !== (Ne = ee.modelOverrides) && void 0 !== Ne ? Ne : {},
        skyBoxes: null !== (Me = ee.skyBoxes) && void 0 !== Me ? Me : {},
        customCss: null !== (qe = ee.customCss) && void 0 !== qe ? qe : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ye = ee.animations) && void 0 !== ye ? ye : {}
      }
    }

    function Ye(ee, Pe) {
      if (ee === Pe) return !0;
      if ("object" !== typeof ee || "object" !== typeof Pe || null === ee || null === Pe || Array.isArray(ee) !== Array.isArray(Pe)) return !1;
      const Ne = ee,
        Me = Pe,
        qe = Object.keys(Ne);
      return qe.length === Object.keys(Me).length && qe.every((ee => Object.prototype.hasOwnProperty.call(Me, ee) && Ye(Ne[ee], Me[ee])))
    }
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    })
  },
  8119: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      h: () => te
    });
    var Me = Ne(3070),
      qe = Ne(8125);
    let ye = null;

    function Ye(ee) {
      ye = {
        pack: ee.metaData.id === Me.e ? null : ee
      }
    }

    function te(ee) {
      return !(null === ye || !(0, qe.h)(ye.pack, ee)) && (ye = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);