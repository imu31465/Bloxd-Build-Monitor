export const id = 147;
export const ids = [147];
export const modules = {
  7971: (ww, Pw, Uw) => {
    var Fw = Uw(7974);

    function Dw() {}

    function uw() {}
    uw.resetWarningCache = Dw, ww.exports = function() {
      function ww(ww, Pw, Uw, Dw, uw, jw) {
        if (jw !== Fw) {
          var pw = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pw.name = "Invariant Violation", pw
        }
      }

      function Pw() {
        return ww
      }
      ww.isRequired = ww;
      var Uw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: Pw,
        element: ww,
        elementType: ww,
        instanceOf: Pw,
        node: ww,
        objectOf: Pw,
        oneOf: Pw,
        oneOfType: Pw,
        shape: Pw,
        exact: Pw,
        checkPropTypes: uw,
        resetWarningCache: Dw
      };
      return Uw.PropTypes = Uw, Uw
    }
  },
  7966: (ww, Pw, Uw) => {
    ww.exports = Uw(7971)()
  },
  7974: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37959: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(1813),
      uw = Uw(1527),
      jw = Uw(1951),
      pw = Uw(6436),
      ow = Uw(7923),
      Lw = Uw(1597),
      Kw = Uw(1629),
      tw = Uw(1428);

    function ew(ww) {
      let {
        loading: Pw,
        schematics: Uw,
        onSchematicPicked: Fw,
        selectedSchematicIdList: Dw = [],
        disableAutoExport: ow
      } = ww;
      const {
        t: Lw
      } = (0, uw.F)();
      return (0, tw.jsxs)("div", {
        className: "SchematicList",
        children: [Pw && (0, tw.jsx)(jw.d, {}), !Pw && 0 === Uw.length && (0, tw.jsx)("div", {
          className: "NoSchematicsText",
          children: Lw("worldBuilder:noSavedSchematic")
        }), !Pw && Uw.map((ww => (0, tw.jsx)(pw.h, {
          source: {
            type: "schematic",
            schematic: ww
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Fw(ww)
          },
          isSelected: Dw.includes(ww.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ww.isAutoExported && ow,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ww.schematicId)))]
      })
    }

    function Qw(ww) {
      let {
        ownedSchematics: Pw,
        currentWorldSchematicId: Uw,
        onClose: Dw
      } = ww;
      const {
        t: jw
      } = (0, uw.F)(), [pw, Qw] = (0, Fw.useState)(null);
      return (0, tw.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === pw && (0, tw.jsxs)(tw.Fragment, {
          children: [(0, tw.jsx)(Kw.c, {
            role: "heading",
            "aria-level": 1,
            children: jw("worldBuilder:schematicList")
          }), (0, tw.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, tw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: jw("worldBuilder:clickSchematicForOptions")
            }), (0, tw.jsx)(Lw.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, tw.jsx)(ew, {
                loading: !1,
                schematics: Pw,
                onSchematicPicked: ww => {
                  Qw(ww)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== pw && (0, tw.jsx)(ow.k, {
          schematic: pw,
          inSourceWorld: pw.schematicId === Uw,
          onSchematicUpdate: ww => {
            Qw(ww)
          },
          onClose: () => {
            Qw(null), Dw()
          }
        })]
      })
    }

    function hw(ww) {
      let {
        ownedSchematics: Pw,
        currentWorldSchematicId: Uw,
        onClose: Fw
      } = ww;
      Dw.NotificationProvider.showCustomPopup({
        body: ww => (0, tw.jsx)(Qw, {
          ownedSchematics: Pw,
          currentWorldSchematicId: Uw,
          onClose: ww
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Fw,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7903: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1951),
      pw = Uw(5190),
      ow = Uw(868),
      Lw = Uw(5130),
      Kw = Uw(6469),
      tw = Uw(1428);

    function ew(ww) {
      let {
        game: Pw
      } = ww;
      const Uw = (0, ow.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Fw = (0, Lw.h)(Pw, Uw),
        ew = (0, pw.h)(Fw),
        Qw = void 0 !== ew.blurhash;
      return (0, tw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ew.isLoading && !Qw && (0, tw.jsx)(jw.d, {
          loaderType: "Secondary"
        }), !ew.failed && (null !== ew.src || Qw) && (0, tw.jsx)("div", {
          className: Dw()("SchematicImage", Kw.g, {
            SchematicImageFadeIn: ew.fadeIn && !Qw
          }),
          style: (0, Kw.f)(ew),
          children: (0, tw.jsx)(Kw.e, {
            image: ew
          })
        }), ew.failed && (0, tw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, tw.jsx)(uw.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8003: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(7963),
      pw = Uw(1951),
      ow = Uw(1527),
      Lw = Uw(6063),
      Kw = Uw(6193),
      tw = Uw(1853),
      ew = Uw(6067),
      Qw = Uw(8007),
      hw = Uw(8010),
      Ew = Uw(1428);

    function Zw(ww) {
      let {
        folderName: Pw,
        onTexturePackUpdated: Dw,
        disabled: Zw = !1,
        maxFileSizeMb: gw,
        packOwner: Ww
      } = ww;
      const {
        t: nw
      } = (0, ow.F)(), [sw, aw] = (0, Fw.useState)(!1), [Aw, lw] = (0, Fw.useState)(null), [dw, Hw] = (0, Fw.useState)(null), qw = (0, Fw.useRef)(null);
      async function Mw(ww) {
        aw(!0);
        try {
          const Pw = await (0, Lw.o)(ww);
          if ("customGame" === Ww && (0, Kw.n)(Pw)) return void lw(nw(Kw.d));
          if (void 0 !== gw) {
            const ww = JSON.stringify(Pw).length / 1048576;
            if (ww > gw) return void lw(nw("customTexturePack:packTooBig", {
              size: ww.toFixed(1),
              max: gw
            }))
          }
          lw(null), Hw(null), Dw(Pw), qw.current = Pw,
            function(ww, Pw) {
              const Fw = ww.modelOverrides;
              Fw && Uw.e(305).then((() => Uw(39113))).then((Uw => {
                let {
                  packDisplayName: Dw,
                  refusedPackModels: uw,
                  packModelSummary: jw
                } = Uw;
                const pw = Dw(ww.metaData);
                Pw(jw(pw, uw(pw, Fw, !1)))
              })).catch((ww => {
                console.error("Checking the texture pack's models failed:", ww)
              }))
            }(Pw, (ww => {
              qw.current === Pw && Hw(ww)
            }))
        } catch (Pw) {
          if (Pw instanceof ew.c) {
            const ww = "customTexturePack:invalidPack" !== Pw.translationKey || (0, hw.h)() ? Pw.translationKey : "customTexturePack:invalidPackZip";
            lw((0, Qw.j)(nw, ww, Pw.params))
          } else console.error("Couldn't read the texture pack", Pw), lw(nw("customTexturePack:errorTitle"))
        } finally {
          aw(!1)
        }
      }
      const {
        getRootProps: mw,
        getInputProps: fw,
        isDragActive: Bw,
        open: zw
      } = (0, jw.b)({
        onDrop: Mw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Zw
      });
      return (0, Ew.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Ew.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [nw("settingsMenu:customTextureWarning"), ".", (0, Ew.jsx)("br", {}), nw("settingsMenu:viewDocumentation"), ":", " ", (0, Ew.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Aw && (0, Ew.jsxs)("div", {
          className: "CustomTextureError",
          children: [nw("general:error"), ": ", Aw]
        }), dw && (0, Ew.jsx)("div", {
          className: "CustomTextureError",
          children: dw
        }), (0, Ew.jsxs)("div", {
          ...mw({
            className: uw()("CustomTextureFolderUpload", {
              ActiveDrag: Bw,
              Disabled: Zw
            })
          }),
          children: [(0, Ew.jsx)("input", {
            ...fw({
              webkitdirectory: "true"
            })
          }), sw && (0, Ew.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Ew.jsx)(pw.d, {})
          }), !sw && !Bw && Pw && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Ew.jsx)(tw.b, {
                name: "folder-image"
              })
            }), (0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Pw
            })]
          }), !sw && (Bw || !Pw) && (0, Ew.jsxs)(Ew.Fragment, {
            children: [(0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Ew.jsx)(tw.b, {
                name: "up-from-bracket"
              })
            }), (0, Ew.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: nw((0, hw.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !sw && (0, Ew.jsx)(hw.e, {
            disabled: Zw,
            openFolderPicker: zw,
            onFiles: ww => {
              Mw(ww)
            }
          })]
        })]
      })
    }
  },
  8010: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1943),
      uw = Uw(1527),
      jw = Uw(127),
      pw = Uw(6022),
      ow = Uw(1428);

    function Lw() {
      return !(0, jw.isMobile)()
    }

    function Kw(ww) {
      let {
        disabled: Pw,
        openFolderPicker: Uw,
        onFiles: jw
      } = ww;
      const {
        t: Kw
      } = (0, uw.F)(), tw = (0, Fw.useRef)(null);
      return (0, ow.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ow.jsx)("input", {
          ref: tw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const Pw = Array.from(ww.target.files);
            ww.target.value = "", jw(Pw)
          }
        }), Lw() && (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: Uw,
          children: Kw("general:chooseFolder")
        }), (0, ow.jsx)(Dw.g, {
          disabled: Pw,
          onClick: () => {
            (0, pw.f)(tw.current)
          },
          children: Kw("general:chooseZip")
        })]
      })
    }
  },
  7994: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      d: () => Zw
    });
    var Fw = Uw(6063),
      Dw = Uw(3040),
      uw = Uw(76),
      jw = Uw(1390),
      pw = Uw.n(jw),
      ow = Uw(1597),
      Lw = Uw(1951),
      Kw = Uw(6061),
      tw = Uw(1813),
      ew = Uw(8003),
      Qw = Uw(8012),
      hw = Uw(1428);

    function Ew() {
      var ww;
      const [, Pw] = (0, uw.useReducer)((ww => ww + 1), 0);

      function Uw(ww) {
        Kw.c.setFromJson(ww, "player");
        const Uw = Kw.c.saveTexturePack(),
          Fw = Kw.c.toJson();
        Uw.then((ww => {
          ww && (0, Qw.e)(Fw)
        })), Pw()
      }
      async function jw(ww) {
        if (Kw.c.getId() !== ww.metaData.id) {
          if (Kw.c.getId() === Dw.o.CUSTOM && Kw.c.getFromFolderName()) {
            const ww = tw.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ww.getResult()) return
          }
          Uw(ww)
        }
      }
      const pw = Fw.c,
        ow = [pw, ...Object.values(Dw.o).filter((ww => ww !== pw))];
      return (0, hw.jsx)(hw.Fragment, {
        children: (0, hw.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, hw.jsx)("div", {
            className: "TexturePackList",
            children: ow.map((ww => (0, hw.jsx)(Zw, {
              id: ww,
              isSelected: ww === Kw.c.getId(),
              setSelected: jw
            }, ww)))
          }), Kw.c.getId() === Dw.o.CUSTOM && (0, hw.jsx)(ew.d, {
            folderName: null !== (ww = Kw.c.getFromFolderName()) && void 0 !== ww ? ww : null,
            onTexturePackUpdated: function(ww) {
              Uw(ww)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Zw(ww) {
      let {
        id: Pw,
        isSelected: Uw,
        setSelected: jw,
        disabled: Kw = !1
      } = ww;
      const [tw, ew] = (0, uw.useState)(!0), [Qw, Ew] = (0, uw.useState)(""), [Zw, gw] = (0, uw.useState)(""), [Ww, nw] = (0, uw.useState)(""), sw = (0, uw.useRef)({});
      return (0, uw.useEffect)((() => {
        (0, Fw.m)(Pw).then((ww => {
          var Pw;
          ww && (sw.current = ww, ew(!1), Ew(sw.current.metaData.name), gw(sw.current.metaData.author), nw(null !== (Pw = sw.current.metaData.previewImage) && void 0 !== Pw ? Pw : ""))
        })).catch((ww => {
          console.warn(`Failed to fetch texture pack ${Pw}`, ww)
        }))
      }), [Pw]), (0, hw.jsxs)(ow.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Kw || void 0,
        className: pw()("TexturePack", {
          Selected: Uw,
          Custom: Pw === Dw.o.CUSTOM,
          Disabled: Kw
        }),
        onClick: () => {
          tw || Kw || jw(sw.current)
        },
        children: [(0, hw.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Ww ? `url(${Ww})` : void 0
          }
        }), tw && (0, hw.jsx)("div", {
          className: "TexturePackName",
          children: (0, hw.jsx)(Lw.d, {})
        }), !tw && Qw && (0, hw.jsx)("div", {
          className: "TexturePackName",
          children: Qw
        }), !tw && Zw && (0, hw.jsx)("div", {
          className: "TexturePackAuthor",
          children: Zw
        })]
      })
    }
  },
  8007: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => jw,
      j: () => uw
    });
    var Fw = Uw(5732);
    const Dw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function uw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Fw = {};
      for (const Dw in Uw) Fw[Dw] = `\0${Dw}\0`;
      return ww(Pw, Fw).replace(/\0(\w+)\0/g, ((ww, Pw) => Uw[Pw]))
    }

    function jw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function pw(ww) {
      const Pw = new Map(ww.map((ww => [ow(ww).join("."), ww])));
      if (0 === Pw.size) return [];
      const Uw = Kw([...Pw.values()]);
      return 0 === Uw[0].length ? [] : Uw
    }

    function ow(ww) {
      return Dw.map((Pw => Pw(ww)))
    }
    const Lw = Dw.map((ww => new Set(Fw.f.map(ww)).size));

    function Kw(ww) {
      const Pw = Dw.map((Pw => new Set(ww.map(Pw)))),
        Uw = Pw.reduce(((ww, Pw) => ww * Pw.size), 1),
        Fw = Pw.every(((ww, Pw) => 1 === ww.size || ww.size === Lw[Pw]));
      if (Uw === ww.length && Fw) return [Dw.filter(((ww, Uw) => 1 === Pw[Uw].size)).map((Pw => Pw(ww[0])))];
      let uw = null;
      for (let jw = 0; jw < Dw.length; jw++) {
        if (1 === Pw[jw].size) continue;
        const Uw = tw(ww, Dw[jw]).flatMap(Kw);
        (null === uw || Uw.length < uw.length) && (uw = Uw)
      }
      return uw
    }

    function tw(ww, Pw) {
      const Uw = new Map;
      for (const Dw of ww) {
        var Fw;
        const ww = Pw(Dw);
        Uw.set(ww, [...null !== (Fw = Uw.get(ww)) && void 0 !== Fw ? Fw : [], Dw])
      }
      return [...Uw.values()]
    }
  },
  55781: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      runClientGameMessage: () => vw
    });
    var Fw = Uw(3440),
      Dw = Uw(810),
      uw = Uw(3474),
      jw = Uw(1784),
      pw = Uw(37959),
      ow = Uw(7963),
      Lw = Uw(1390),
      Kw = Uw.n(Lw),
      tw = Uw(76),
      ew = Uw(1813),
      Qw = Uw(1943),
      hw = Uw(472),
      Ew = Uw(1527),
      Zw = Uw(1853),
      gw = Uw(1597),
      Ww = Uw(1629),
      nw = Uw(1428);

    function sw(ww) {
      let {
        onFilePicked: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ew.F)(), [Fw, Dw] = (0, tw.useState)(null), {
        getRootProps: uw,
        getInputProps: jw,
        isDragActive: pw
      } = (0, ow.b)({
        onDrop: ww => {
          ww.length > 0 && Dw(ww[0])
        },
        useFsAccessApi: !1
      }), Lw = Fw && Fw.size > 1024 * hw.Wc;
      return (0, nw.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, nw.jsxs)("div", {
          ...uw({
            className: Kw()("SchematicUpload", {
              ActiveDrag: pw
            })
          }),
          children: [(0, nw.jsx)("input", {
            ...jw({
              accept: ".bloxdschem"
            })
          }), !pw && Fw ? (0, nw.jsxs)(nw.Fragment, {
            children: [(0, nw.jsx)("div", {
              className: Kw()("SchematicUploadIcon", "Active", {
                TooBig: Lw
              }),
              children: (0, nw.jsx)(Zw.b, {
                name: "file-lines"
              })
            }), (0, nw.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Fw.name
            })]
          }) : (0, nw.jsxs)(nw.Fragment, {
            children: [(0, nw.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, nw.jsx)(Zw.b, {
                name: "up-from-bracket"
              })
            }), (0, nw.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Uw("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, nw.jsx)(Qw.n, {
          disabled: Lw || !Fw,
          className: "SchematicUploadButton",
          onClick: () => {
            !Lw && Fw && Pw(Fw)
          },
          children: Lw ? Uw("worldBuilder:fileTooBig", {
            maxSizeKb: hw.Wc
          }) : Uw("worldBuilder:upload")
        })]
      })
    }

    function aw(ww) {
      let {
        ownedSchematics: Pw,
        onClose: Uw,
        onChosenPreset: Fw,
        onChosenFile: Dw
      } = ww;
      const {
        t: uw
      } = (0, Ew.F)();
      return (0, nw.jsxs)(nw.Fragment, {
        children: [(0, nw.jsx)(Ww.c, {
          role: "heading",
          "aria-level": 1,
          children: uw("worldBuilder:loadSchematic")
        }), (0, nw.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, nw.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: uw("worldBuilder:chooseOneOfYourSchematics")
          }), (0, nw.jsx)(gw.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, nw.jsx)(pw.e, {
              schematics: Pw,
              onSchematicPicked: ww => {
                Fw(ww.schematicId), Uw()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, nw.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: uw("worldBuilder:uploadNewSchematic")
          }), (0, nw.jsx)(sw, {
            onFilePicked: async ww => {
              try {
                await Dw(ww)
              } catch (Pw) {
                console.warn("Schematic upload failed", Pw)
              } finally {
                Uw()
              }
            }
          })]
        })]
      })
    }
    var Aw = Uw(7923),
      lw = Uw(2289),
      dw = Uw(6783),
      Hw = Uw(448);

    function qw(ww) {
      var Pw;
      let {
        ownedSchematics: Uw,
        onClose: Fw,
        onChosenEdit: Dw,
        onChosenNew: uw,
        onChosenDownload: jw
      } = ww;
      const {
        t: ow
      } = (0, Ew.F)(), [Lw, Kw] = (0, tw.useState)("choose"), [ew, hw] = (0, tw.useState)(null), [Zw, sw] = (0, tw.useState)(null);
      return (0, nw.jsxs)(nw.Fragment, {
        children: [(0, nw.jsx)(Ww.c, {
          role: "heading",
          "aria-level": 1,
          children: ow("worldBuilder:saveSchematic")
        }), (0, nw.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Lw && (0, nw.jsxs)(nw.Fragment, {
            children: [(0, nw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ow("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, nw.jsx)(gw.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, nw.jsx)(pw.e, {
                schematics: Uw,
                onSchematicPicked: ww => {
                  hw(ww.schematicId), sw("existing"), Kw("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, nw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ow("general:otherOptions")
            }), (0, nw.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, nw.jsx)(Qw.n, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  sw("new"), Kw("save")
                },
                children: ow("worldBuilder:saveAsNewSchematic")
              }), (0, nw.jsx)(Qw.g, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  sw("file"), Kw("save")
                },
                children: ow("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Lw && (0, nw.jsx)(Mw, {
            type: Zw,
            ownedSchematics: Uw,
            onSubmit: (ww, Pw, Uw) => {
              "file" === Zw ? jw(Pw, ww) : "new" === Zw ? uw(Pw, Uw, ww) : Dw(ew, Pw, Uw, ww), Fw()
            },
            onBack: () => {
              Kw("choose")
            },
            prepopName: "existing" === Zw ? null === (Pw = Uw.find((ww => ww.schematicId === ew))) || void 0 === Pw ? void 0 : Pw.name : null
          })]
        })]
      })
    }

    function Mw(ww) {
      let {
        type: Pw,
        prepopName: Uw,
        ownedSchematics: Fw,
        onSubmit: Dw,
        onBack: uw
      } = ww;
      const {
        t: jw
      } = (0, Ew.F)(), [pw, ow] = (0, tw.useState)(""), [Lw, ew] = (0, tw.useState)(""), [hw, Zw] = (0, tw.useState)(null), [gw, Ww] = (0, tw.useState)(!0), sw = ww => {
        var Dw;
        ww = null !== (Dw = ww) && void 0 !== Dw ? Dw : pw;
        const uw = (0, Hw.Bb)(ww, "new" === Pw || "existing" === Pw && ww !== Uw);
        return uw ? (Zw(jw(uw.translationKey, uw.params)), !1) : "new" === Pw && Fw.find((Pw => Pw.name === ww)) ? (Zw(jw("worldBuilder:schematicAlreadyExists")), !1) : (Zw(null), !0)
      };
      return (0, nw.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, nw.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: jw("general:name")
        }), (0, nw.jsx)(lw.e, {
          className: Kw()("SaveSchematicName", {
            Error: hw
          }),
          forcedText: Uw,
          onValueChange: ww => {
            ow(ww), sw(ww)
          },
          placeholderText: jw("worldBuilder:schematicNamePlaceholder"),
          maxLength: Hw.sb
        }), (0, nw.jsx)("h2", {
          className: Kw()("SaveSchematicError", {
            Hidden: !hw
          }),
          children: hw
        }), (0, nw.jsx)("h2", {
          className: Kw()("SchematicPopupSubtitle", {
            Hidden: "file" === Pw
          }),
          children: jw("general:description")
        }), (0, nw.jsx)(lw.e, {
          className: Kw()("SaveSchematicDescription", {
            Hidden: "file" === Pw
          }),
          onValueChange: ew,
          placeholderText: jw("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Hw.ob,
          useTextarea: !0
        }), (0, nw.jsxs)("div", {
          className: Kw()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Pw
          }),
          children: [(0, nw.jsx)(dw.b, {
            checked: gw,
            onChange: ww => {
              Ww(ww.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, nw.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: jw("existing" === Pw ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Pw && (0, nw.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: jw("worldBuilder:lobbyCodeWarning")
        }), (0, nw.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, nw.jsx)(Qw.n, {
            className: "SaveSchematicButton",
            onClick: () => {
              sw() && Dw(gw, pw, Lw)
            },
            children: jw("file" === Pw ? "general:download" : "general:save")
          }), (0, nw.jsx)(Qw.P, {
            className: "SaveSchematicButton",
            onClick: uw,
            children: jw("general:cancel")
          })]
        })]
      })
    }
    var mw = Uw(1998),
      fw = Uw(1577),
      Bw = Uw(1462);
    async function zw(ww) {
      var Pw;
      let Uw;
      try {
        const Pw = await Bw.userContextManager.getCurrentUserContext();
        Uw = await mw.e.makeSocialApiRequest("/social/get-custom-game-live-counts", Pw, {
          schematicId: ww
        })
      } catch (uw) {
        return console.warn("Couldn't count a custom game's players before saving over it", uw), !0
      }
      if (!((null === (Pw = Uw) || void 0 === Pw ? void 0 : Pw.players) >= 1)) return !0;
      const Fw = function(ww) {
          let {
            lobbies: Pw,
            players: Uw
          } = ww;
          return Pw > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Uw > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Uw),
        Dw = (0, Ew.r)(fw.i.get().getCurrentLanguageCode(), Fw);
      return !0 === await ew.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: Fw,
        textOpts: {
          title: {
            lobbies: Uw.lobbies.toLocaleString(Dw),
            players: Uw.players.toLocaleString(Dw)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        destructive: !0,
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var Yw = Uw(2629),
      Sw = Uw(1538),
      iw = Uw(2360),
      kw = Uw(42141);
    let xw = null;

    function Gw(ww) {
      Yw.gameBridge.send("sendChatMessage", {
        Uj: `//export ${ww}`,
        channelName: null
      })
    }

    function vw(ww, Pw) {
      if ("devDownloadJson" !== ww) ! function(ww, Pw) {
        const Uw = Sw.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, jw.e)().websocketUrl);
        let ow = !1;
        const Lw = async (ww, Pw) => {
          if (ow) return;
          ow = !0;
          const {
            gameNameWithVariation: Fw,
            lobbyName: Dw
          } = (0, jw.e)(), pw = {
            gameNameWithVariation: Fw,
            lobbyName: Dw
          };
          return await (0, Bw.postJsonWithMetricsCookiesAndJsonResponse)(`${Uw}/schematic/${ww}`, uw.k[ww].toBuffer({
            ...pw,
            ...Pw
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ww) {
          let ww = !1;
          ! function(ww) {
            let {
              ownedSchematics: Pw,
              onChosenDownload: Uw,
              onChosenEdit: Fw,
              onChosenNew: Dw,
              onClose: uw
            } = ww;
            ew.NotificationProvider.showCustomPopup({
              body: ww => (0, nw.jsx)(qw, {
                ownedSchematics: Pw,
                onChosenDownload: Uw,
                onChosenEdit: Fw,
                onChosenNew: Dw,
                onClose: ww
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: uw,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: Pw,
            onChosenDownload: (ww, Pw) => {
              Lw("download-schematic", {
                name: ww,
                includeLobbyCode: Pw
              }).then((Pw => {
                let {
                  buffer: {
                    data: Uw
                  }
                } = Pw;
                const Dw = Fw.tt.from(Uw);
                (0, iw.downloadBlob)(new Blob([Dw], {
                  type: "application/octet-stream"
                }), `${ww}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (ww) return;
              Lw("cancel", {})
            },
            onChosenEdit: (Pw, Uw, Fw, Dw) => {
              const uw = {
                schematicId: Pw,
                name: Uw,
                description: Fw,
                includeLobbyCode: Dw
              };
              ww = !0, zw(Pw).then((ww => {
                if (ww) Lw("save-to-profile", uw);
                else {
                  Lw("cancel", {})
                }
              }))
            },
            onChosenNew: (ww, Pw, Uw) => {
              Lw("save-to-profile", {
                schematicId: null,
                name: ww,
                description: Pw,
                includeLobbyCode: Uw
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === ww) ! function(ww) {
          let {
            ownedSchematics: Pw,
            onChosenFile: Uw,
            onChosenPreset: Fw,
            onClose: Dw
          } = ww;
          ew.NotificationProvider.showCustomPopup({
            body: ww => (0, nw.jsx)(aw, {
              ownedSchematics: Pw,
              onChosenFile: Uw,
              onChosenPreset: Fw,
              onClose: ww
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Dw,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Pw,
          onChosenFile: async ww => {
            const Pw = Fw.tt.from(await ww.arrayBuffer()),
              {
                gameNameWithVariation: Dw,
                lobbyName: pw
              } = (0, jw.e)();
            await (0, Bw.postBinaryWithMetricsCookiesAndCustomResponse)(`${Uw}/schematic/upload-schematic`, uw.k["upload-schematic"].toBuffer({
              gameNameWithVariation: Dw,
              lobbyName: pw,
              schematic: Pw
            }), {
              retries: 1
            }, Bw.HttpPayloadType.json)
          },
          onChosenPreset: ww => {
            Lw("load-from-profile", {
              schematicId: ww
            })
          },
          onClose: () => {
            Lw("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ww)(0, pw.f)({
          ownedSchematics: Array.isArray(Pw) ? Pw : Pw.schematics,
          currentWorldSchematicId: Array.isArray(Pw) ? null : Pw.currentWorldSchematicId,
          onClose: () => {
            Lw("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ww) {
          var Kw;
          const ww = null !== (Kw = Pw.schematic) && void 0 !== Kw ? Kw : Pw;
          (0, Aw.l)({
            schematic: ww,
            inSourceWorld: ww.schematicId === Pw.currentWorldSchematicId,
            presetGameCategory: (0, kw.j)(),
            onClose: () => {
              Lw("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === ww) {
          var tw;
          if (!Array.isArray(Pw) || "string" !== typeof Pw[0] || "string" !== typeof Pw[1]) return;
          const [ww, Uw] = Pw;
          if ((null === (tw = xw) || void 0 === tw ? void 0 : tw.token) === Uw) return void(null !== xw.answer && Gw(xw.answer));
          const Fw = {
            token: Uw,
            answer: null
          };
          xw = Fw, zw(ww).then((ww => {
            Fw.answer = `${ww?Dw.o:Dw.n}${Uw}`, Gw(Fw.answer)
          }))
        } else console.error(`Unknown plugin message type ${ww}`)
      }(ww, Pw);
      else {
        const ww = JSON.stringify(Pw.data, null, 2);
        (0, iw.downloadBlob)(new Blob([ww], {
          type: "application/json"
        }), Pw.filename)
      }
    }
  },
  8017: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return jw(ww, Pw)
    }

    function Dw(ww, Pw) {
      return jw(uw(ww), uw(Pw))
    }

    function uw(ww) {
      var Pw, Uw, Fw, Dw, uw;
      return {
        textureOverrides: null !== (Pw = ww.textureOverrides) && void 0 !== Pw ? Pw : {},
        modelOverrides: null !== (Uw = ww.modelOverrides) && void 0 !== Uw ? Uw : {},
        skyBoxes: null !== (Fw = ww.skyBoxes) && void 0 !== Fw ? Fw : {},
        customCss: null !== (Dw = ww.customCss) && void 0 !== Dw ? Dw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (uw = ww.animations) && void 0 !== uw ? uw : {}
      }
    }

    function jw(ww, Pw) {
      if (ww === Pw) return !0;
      if ("object" !== typeof ww || "object" !== typeof Pw || null === ww || null === Pw || Array.isArray(ww) !== Array.isArray(Pw)) return !1;
      const Uw = ww,
        Fw = Pw,
        Dw = Object.keys(Uw);
      return Dw.length === Object.keys(Fw).length && Dw.every((ww => Object.prototype.hasOwnProperty.call(Fw, ww) && jw(Uw[ww], Fw[ww])))
    }
    Uw.d(Pw, {
      c: () => Dw,
      f: () => Fw
    })
  },
  8012: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => pw
    });
    var Fw = Uw(3040),
      Dw = Uw(8017);
    let uw = null;

    function jw(ww) {
      uw = {
        pack: ww.metaData.id === Fw.c ? null : ww
      }
    }

    function pw(ww) {
      return !(null === uw || !(0, Dw.f)(uw.pack, ww)) && (uw = null, !0)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);