export const id = 137;
export const ids = [137];
export const modules = {
  7603: (pp, op, gp) => {
    var Zp = gp(7610);

    function Tp() {}

    function zp() {}
    zp.resetWarningCache = Tp, pp.exports = function() {
      function pp(pp, op, gp, Tp, zp, Op) {
        if (Op !== Zp) {
          var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Dp.name = "Invariant Violation", Dp
        }
      }

      function op() {
        return pp
      }
      pp.isRequired = pp;
      var gp = {
        array: pp,
        bigint: pp,
        bool: pp,
        func: pp,
        number: pp,
        object: pp,
        string: pp,
        symbol: pp,
        any: pp,
        arrayOf: op,
        element: pp,
        elementType: pp,
        instanceOf: op,
        node: pp,
        objectOf: op,
        oneOf: op,
        oneOfType: op,
        shape: op,
        exact: op,
        checkPropTypes: zp,
        resetWarningCache: Tp
      };
      return gp.PropTypes = gp, gp
    }
  },
  7600: (pp, op, gp) => {
    pp.exports = gp(7603)()
  },
  7610: pp => {
    pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  37602: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      d: () => qp
    });
    var Zp = gp(64),
      Tp = gp(1840),
      zp = gp(1521),
      Op = gp(1962),
      Dp = gp(6261),
      ap = gp(7556),
      Bp = gp(1607),
      Ip = gp(1655),
      lp = gp(1620);

    function bp(pp) {
      let {
        loading: op,
        schematics: gp,
        onSchematicPicked: Zp,
        selectedSchematicIdList: Tp = [],
        disableAutoExport: ap
      } = pp;
      const {
        t: Bp
      } = (0, zp.D)();
      return (0, lp.jsxs)("div", {
        className: "SchematicList",
        children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
          className: "NoSchematicsText",
          children: Bp("worldBuilder:noSavedSchematic")
        }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
          source: {
            type: "schematic",
            schematic: pp
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Zp(pp)
          },
          isSelected: Tp.includes(pp.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: pp.isAutoExported && ap,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, pp.schematicId)))]
      })
    }

    function jp(pp) {
      let {
        ownedSchematics: op,
        currentWorldSchematicId: gp,
        onClose: Tp
      } = pp;
      const {
        t: Op
      } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
      return (0, lp.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
          children: [(0, lp.jsx)(Ip.b, {
            role: "heading",
            "aria-level": 1,
            children: Op("worldBuilder:schematicList")
          }), (0, lp.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, lp.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Op("worldBuilder:clickSchematicForOptions")
            }), (0, lp.jsx)(Bp.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, lp.jsx)(bp, {
                loading: !1,
                schematics: op,
                onSchematicPicked: pp => {
                  jp(pp)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Dp && (0, lp.jsx)(ap.l, {
          schematic: Dp,
          inSourceWorld: Dp.schematicId === gp,
          onSchematicUpdate: pp => {
            jp(pp)
          },
          onClose: () => {
            jp(null), Tp()
          }
        })]
      })
    }

    function qp(pp) {
      let {
        ownedSchematics: op,
        currentWorldSchematicId: gp,
        onClose: Zp
      } = pp;
      Tp.NotificationProvider.showCustomPopup({
        body: pp => (0, lp.jsx)(jp, {
          ownedSchematics: op,
          currentWorldSchematicId: gp,
          onClose: pp
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Zp,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7537: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1962),
      Dp = gp(5043),
      ap = gp(848),
      Bp = gp(4986),
      Ip = gp(6288),
      lp = gp(1620);

    function bp(pp) {
      let {
        game: op
      } = pp;
      const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zp = (0, Bp.f)(op, gp),
        bp = (0, Dp.c)(Zp),
        jp = void 0 !== bp.blurhash;
      return (0, lp.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
          loaderType: "Secondary"
        }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
          className: Tp()("SchematicImage", Ip.j, {
            SchematicImageFadeIn: bp.fadeIn && !jp
          }),
          style: (0, Ip.f)(bp),
          children: (0, lp.jsx)(Ip.c, {
            image: bp
          })
        }), bp.failed && (0, lp.jsx)("div", {
          className: "SchematicImageError",
          children: (0, lp.jsx)(zp.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7631: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(7593),
      Dp = gp(1962),
      ap = gp(1521),
      Bp = gp(5936),
      Ip = gp(6059),
      lp = gp(1875),
      bp = gp(5942),
      jp = gp(7634),
      qp = gp(7642),
      Cp = gp(1620);

    function ip(pp) {
      let {
        folderName: op,
        onTexturePackUpdated: Tp,
        disabled: ip = !1,
        maxFileSizeMb: Up,
        packOwner: rp
      } = pp;
      const {
        t: dp
      } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
      async function sp(pp) {
        vp(!0);
        try {
          const op = await (0, Bp.o)(pp);
          if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
          if (void 0 !== Up) {
            const pp = JSON.stringify(op).length / 1048576;
            if (pp > Up) return void Rp(dp("customTexturePack:packTooBig", {
              size: pp.toFixed(1),
              max: Up
            }))
          }
          Rp(null), Ap(null), Tp(op), yp.current = op,
            function(pp, op) {
              const Zp = pp.modelOverrides;
              Zp && Promise.all([gp.e(287), gp.e(286)]).then((() => gp(38626))).then((gp => {
                let {
                  packDisplayName: Tp,
                  refusedPackModels: zp,
                  packModelSummary: Op
                } = gp;
                const Dp = Tp(pp.metaData);
                op(Op(Dp, zp(Dp, Zp, !1)))
              })).catch((pp => {
                console.error("Checking the texture pack's models failed:", pp)
              }))
            }(op, (pp => {
              yp.current === op && Ap(pp)
            }))
        } catch (op) {
          if (op instanceof bp.d) {
            const pp = "customTexturePack:invalidPack" !== op.translationKey || (0, qp.d)() ? op.translationKey : "customTexturePack:invalidPackZip";
            Rp((0, jp.m)(dp, pp, op.params))
          } else console.error("Couldn't read the texture pack", op), Rp(dp("customTexturePack:errorTitle"))
        } finally {
          vp(!1)
        }
      }
      const {
        getRootProps: Jp,
        getInputProps: Lp,
        isDragActive: kp,
        open: Mp
      } = (0, Op.d)({
        onDrop: sp,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ip
      });
      return (0, Cp.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Cp.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [dp("settingsMenu:customTextureWarning"), ".", (0, Cp.jsx)("br", {}), dp("settingsMenu:viewDocumentation"), ":", " ", (0, Cp.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Sp && (0, Cp.jsxs)("div", {
          className: "CustomTextureError",
          children: [dp("general:error"), ": ", Sp]
        }), Fp && (0, Cp.jsx)("div", {
          className: "CustomTextureError",
          children: Fp
        }), (0, Cp.jsxs)("div", {
          ...Jp({
            className: zp()("CustomTextureFolderUpload", {
              ActiveDrag: kp,
              Disabled: ip
            })
          }),
          children: [(0, Cp.jsx)("input", {
            ...Lp({
              webkitdirectory: "true"
            })
          }), Vp && (0, Cp.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Cp.jsx)(Dp.d, {})
          }), !Vp && !kp && op && (0, Cp.jsxs)(Cp.Fragment, {
            children: [(0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Cp.jsx)(lp.e, {
                name: "folder-image"
              })
            }), (0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: op
            })]
          }), !Vp && (kp || !op) && (0, Cp.jsxs)(Cp.Fragment, {
            children: [(0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Cp.jsx)(lp.e, {
                name: "up-from-bracket"
              })
            }), (0, Cp.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: dp((0, qp.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Vp && (0, Cp.jsx)(qp.b, {
            disabled: ip,
            openFolderPicker: Mp,
            onFiles: pp => {
              sp(pp)
            }
          })]
        })]
      })
    }
  },
  7642: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      d: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(1954),
      zp = gp(1521),
      Op = gp(106),
      Dp = gp(5889),
      ap = gp(1620);

    function Bp() {
      return !(0, Op.isMobile)()
    }

    function Ip(pp) {
      let {
        disabled: op,
        openFolderPicker: gp,
        onFiles: Op
      } = pp;
      const {
        t: Ip
      } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
      return (0, ap.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ap.jsx)("input", {
          ref: lp,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(pp) {
            const op = Array.from(pp.target.files);
            pp.target.value = "", Op(op)
          }
        }), Bp() && (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: gp,
          children: Ip("general:chooseFolder")
        }), (0, ap.jsx)(Tp.d, {
          disabled: op,
          onClick: () => {
            (0, Dp.f)(lp.current)
          },
          children: Ip("general:chooseZip")
        })]
      })
    }
  },
  7625: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      f: () => ip
    });
    var Zp = gp(5936),
      Tp = gp(2994),
      zp = gp(64),
      Op = gp(1396),
      Dp = gp.n(Op),
      ap = gp(1607),
      Bp = gp(1962),
      Ip = gp(5932),
      lp = gp(1840),
      bp = gp(7631),
      jp = gp(7646),
      qp = gp(1620);

    function Cp() {
      var pp;
      const [, op] = (0, zp.useReducer)((pp => pp + 1), 0);

      function gp(pp) {
        Ip.c.setFromJson(pp, "player");
        const gp = Ip.c.saveTexturePack(),
          Zp = Ip.c.toJson();
        gp.then((pp => {
          pp && (0, jp.b)(Zp)
        })), op()
      }
      async function Op(pp) {
        if (Ip.c.getId() !== pp.metaData.id) {
          if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
            const pp = lp.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await pp.getResult()) return
          }
          gp(pp)
        }
      }
      const Dp = Zp.b,
        ap = [Dp, ...Object.values(Tp.o).filter((pp => pp !== Dp))];
      return (0, qp.jsx)(qp.Fragment, {
        children: (0, qp.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, qp.jsx)("div", {
            className: "TexturePackList",
            children: ap.map((pp => (0, qp.jsx)(ip, {
              id: pp,
              isSelected: pp === Ip.c.getId(),
              setSelected: Op
            }, pp)))
          }), Ip.c.getId() === Tp.o.CUSTOM && (0, qp.jsx)(bp.d, {
            folderName: null !== (pp = Ip.c.getFromFolderName()) && void 0 !== pp ? pp : null,
            onTexturePackUpdated: function(pp) {
              gp(pp)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function ip(pp) {
      let {
        id: op,
        isSelected: gp,
        setSelected: Op,
        disabled: Ip = !1
      } = pp;
      const [lp, bp] = (0, zp.useState)(!0), [jp, Cp] = (0, zp.useState)(""), [ip, Up] = (0, zp.useState)(""), [rp, dp] = (0, zp.useState)(""), Vp = (0, zp.useRef)({});
      return (0, zp.useEffect)((() => {
        (0, Zp.l)(op).then((pp => {
          var op;
          pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
        })).catch((pp => {
          console.warn(`Failed to fetch texture pack ${op}`, pp)
        }))
      }), [op]), (0, qp.jsxs)(ap.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Ip || void 0,
        className: Dp()("TexturePack", {
          Selected: gp,
          Custom: op === Tp.o.CUSTOM,
          Disabled: Ip
        }),
        onClick: () => {
          lp || Ip || Op(Vp.current)
        },
        children: [(0, qp.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: rp ? `url(${rp})` : void 0
          }
        }), lp && (0, qp.jsx)("div", {
          className: "TexturePackName",
          children: (0, qp.jsx)(Bp.d, {})
        }), !lp && jp && (0, qp.jsx)("div", {
          className: "TexturePackName",
          children: jp
        }), !lp && ip && (0, qp.jsx)("div", {
          className: "TexturePackAuthor",
          children: ip
        })]
      })
    }
  },
  7634: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => Op,
      m: () => zp
    });
    var Zp = gp(5607);
    const Tp = [pp => pp.strict ? "strict" : "nonStrict", pp => pp.program];

    function zp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zp = {};
      for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
      return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
    }

    function Op(pp) {
      return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
    }

    function Dp(pp) {
      const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
      if (0 === op.size) return [];
      const gp = Ip([...op.values()]);
      return 0 === gp[0].length ? [] : gp
    }

    function ap(pp) {
      return Tp.map((op => op(pp)))
    }
    const Bp = Tp.map((pp => new Set(Zp.d.map(pp)).size));

    function Ip(pp) {
      const op = Tp.map((op => new Set(pp.map(op)))),
        gp = op.reduce(((pp, op) => pp * op.size), 1),
        Zp = op.every(((pp, op) => 1 === pp.size || pp.size === Bp[op]));
      if (gp === pp.length && Zp) return [Tp.filter(((pp, gp) => 1 === op[gp].size)).map((op => op(pp[0])))];
      let zp = null;
      for (let Op = 0; Op < Tp.length; Op++) {
        if (1 === op[Op].size) continue;
        const gp = lp(pp, Tp[Op]).flatMap(Ip);
        (null === zp || gp.length < zp.length) && (zp = gp)
      }
      return zp
    }

    function lp(pp, op) {
      const gp = new Map;
      for (const Tp of pp) {
        var Zp;
        const pp = op(Tp);
        gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
      }
      return [...gp.values()]
    }
  },
  54967: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      runClientGameMessage: () => wp
    });
    var Zp = gp(3384),
      Tp = gp(792),
      zp = gp(3415),
      Op = gp(1817),
      Dp = gp(37602),
      ap = gp(7593),
      Bp = gp(1396),
      Ip = gp.n(Bp),
      lp = gp(64),
      bp = gp(1840),
      jp = gp(1954),
      qp = gp(441),
      Cp = gp(1521),
      ip = gp(1875),
      Up = gp(1607),
      rp = gp(1655),
      dp = gp(1620);

    function Vp(pp) {
      let {
        onFilePicked: op
      } = pp;
      const {
        t: gp
      } = (0, Cp.D)(), [Zp, Tp] = (0, lp.useState)(null), {
        getRootProps: zp,
        getInputProps: Op,
        isDragActive: Dp
      } = (0, ap.d)({
        onDrop: pp => {
          pp.length > 0 && Tp(pp[0])
        },
        useFsAccessApi: !1
      }), Bp = Zp && Zp.size > 1024 * qp.Xc;
      return (0, dp.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, dp.jsxs)("div", {
          ...zp({
            className: Ip()("SchematicUpload", {
              ActiveDrag: Dp
            })
          }),
          children: [(0, dp.jsx)("input", {
            ...Op({
              accept: ".bloxdschem"
            })
          }), !Dp && Zp ? (0, dp.jsxs)(dp.Fragment, {
            children: [(0, dp.jsx)("div", {
              className: Ip()("SchematicUploadIcon", "Active", {
                TooBig: Bp
              }),
              children: (0, dp.jsx)(ip.e, {
                name: "file-lines"
              })
            }), (0, dp.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Zp.name
            })]
          }) : (0, dp.jsxs)(dp.Fragment, {
            children: [(0, dp.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, dp.jsx)(ip.e, {
                name: "up-from-bracket"
              })
            }), (0, dp.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: gp("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, dp.jsx)(jp.m, {
          disabled: Bp || !Zp,
          className: "SchematicUploadButton",
          onClick: () => {
            !Bp && Zp && op(Zp)
          },
          children: Bp ? gp("worldBuilder:fileTooBig", {
            maxSizeKb: qp.Xc
          }) : gp("worldBuilder:upload")
        })]
      })
    }

    function vp(pp) {
      let {
        ownedSchematics: op,
        onClose: gp,
        onChosenPreset: Zp,
        onChosenFile: Tp
      } = pp;
      const {
        t: zp
      } = (0, Cp.D)();
      return (0, dp.jsxs)(dp.Fragment, {
        children: [(0, dp.jsx)(rp.b, {
          role: "heading",
          "aria-level": 1,
          children: zp("worldBuilder:loadSchematic")
        }), (0, dp.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, dp.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: zp("worldBuilder:chooseOneOfYourSchematics")
          }), (0, dp.jsx)(Up.b, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, dp.jsx)(Dp.b, {
              schematics: op,
              onSchematicPicked: pp => {
                Zp(pp.schematicId), gp()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, dp.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: zp("worldBuilder:uploadNewSchematic")
          }), (0, dp.jsx)(Vp, {
            onFilePicked: async pp => {
              try {
                await Tp(pp)
              } catch (op) {
                console.warn("Schematic upload failed", op)
              } finally {
                gp()
              }
            }
          })]
        })]
      })
    }
    var Sp = gp(7556),
      Rp = gp(2279),
      Fp = gp(6499),
      Ap = gp(421);

    function yp(pp) {
      var op;
      let {
        ownedSchematics: gp,
        onClose: Zp,
        onChosenEdit: Tp,
        onChosenNew: zp,
        onChosenDownload: Op
      } = pp;
      const {
        t: ap
      } = (0, Cp.D)(), [Bp, Ip] = (0, lp.useState)("choose"), [bp, qp] = (0, lp.useState)(null), [ip, Vp] = (0, lp.useState)(null);
      return (0, dp.jsxs)(dp.Fragment, {
        children: [(0, dp.jsx)(rp.b, {
          role: "heading",
          "aria-level": 1,
          children: ap("worldBuilder:saveSchematic")
        }), (0, dp.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Bp && (0, dp.jsxs)(dp.Fragment, {
            children: [(0, dp.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ap("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, dp.jsx)(Up.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, dp.jsx)(Dp.b, {
                schematics: gp,
                onSchematicPicked: pp => {
                  qp(pp.schematicId), Vp("existing"), Ip("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, dp.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ap("general:otherOptions")
            }), (0, dp.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, dp.jsx)(jp.m, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Vp("new"), Ip("save")
                },
                children: ap("worldBuilder:saveAsNewSchematic")
              }), (0, dp.jsx)(jp.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Vp("file"), Ip("save")
                },
                children: ap("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Bp && (0, dp.jsx)(sp, {
            type: ip,
            ownedSchematics: gp,
            onSubmit: (pp, op, gp) => {
              "file" === ip ? Op(op, pp) : "new" === ip ? zp(op, gp, pp) : Tp(bp, op, gp, pp), Zp()
            },
            onBack: () => {
              Ip("choose")
            },
            prepopName: "existing" === ip ? null === (op = gp.find((pp => pp.schematicId === bp))) || void 0 === op ? void 0 : op.name : null
          })]
        })]
      })
    }

    function sp(pp) {
      let {
        type: op,
        prepopName: gp,
        ownedSchematics: Zp,
        onSubmit: Tp,
        onBack: zp
      } = pp;
      const {
        t: Op
      } = (0, Cp.D)(), [Dp, ap] = (0, lp.useState)(""), [Bp, bp] = (0, lp.useState)(""), [qp, ip] = (0, lp.useState)(null), [Up, rp] = (0, lp.useState)(!0), Vp = pp => {
        var Tp;
        pp = null !== (Tp = pp) && void 0 !== Tp ? Tp : Dp;
        const zp = (0, Ap.jb)(pp, "new" === op || "existing" === op && pp !== gp);
        return zp ? (ip(Op(zp.translationKey, zp.params)), !1) : "new" === op && Zp.find((op => op.name === pp)) ? (ip(Op("worldBuilder:schematicAlreadyExists")), !1) : (ip(null), !0)
      };
      return (0, dp.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, dp.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Op("general:name")
        }), (0, dp.jsx)(Rp.b, {
          className: Ip()("SaveSchematicName", {
            Error: qp
          }),
          forcedText: gp,
          onValueChange: pp => {
            ap(pp), Vp(pp)
          },
          placeholderText: Op("worldBuilder:schematicNamePlaceholder"),
          maxLength: Ap.cb
        }), (0, dp.jsx)("h2", {
          className: Ip()("SaveSchematicError", {
            Hidden: !qp
          }),
          children: qp
        }), (0, dp.jsx)("h2", {
          className: Ip()("SchematicPopupSubtitle", {
            Hidden: "file" === op
          }),
          children: Op("general:description")
        }), (0, dp.jsx)(Rp.b, {
          className: Ip()("SaveSchematicDescription", {
            Hidden: "file" === op
          }),
          onValueChange: bp,
          placeholderText: Op("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Ap.$,
          useTextarea: !0
        }), (0, dp.jsxs)("div", {
          className: Ip()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === op
          }),
          children: [(0, dp.jsx)(Fp.d, {
            checked: Up,
            onChange: pp => {
              rp(pp.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, dp.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Op("existing" === op ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === op && (0, dp.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Op("worldBuilder:lobbyCodeWarning")
        }), (0, dp.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, dp.jsx)(jp.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              Vp() && Tp(Up, Dp, Bp)
            },
            children: Op("file" === op ? "general:download" : "general:save")
          }), (0, dp.jsx)(jp.T, {
            className: "SaveSchematicButton",
            onClick: zp,
            children: Op("general:cancel")
          })]
        })]
      })
    }
    var Jp = gp(2011),
      Lp = gp(1574),
      kp = gp(1446);
    async function Mp(pp) {
      var op;
      let gp;
      try {
        const op = await kp.userContextManager.getCurrentUserContext();
        gp = await Jp.d.makeSocialApiRequest("/social/get-custom-game-live-counts", op, {
          schematicId: pp
        })
      } catch (zp) {
        return console.warn("Couldn't count a custom game's players before saving over it", zp), !0
      }
      if (!((null === (op = gp) || void 0 === op ? void 0 : op.players) >= 1)) return !0;
      const Zp = function(pp) {
          let {
            lobbies: op,
            players: gp
          } = pp;
          return op > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : gp > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(gp),
        Tp = (0, Cp.o)(Lp.f.get().getCurrentLanguageCode(), Zp);
      return !0 === await bp.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: Zp,
        textOpts: {
          title: {
            lobbies: gp.lobbies.toLocaleString(Tp),
            players: gp.players.toLocaleString(Tp)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        destructive: !0,
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var np = gp(2611),
      Xp = gp(1531),
      mp = gp(2348),
      Wp = gp(41652);
    let cp = null;

    function Gp(pp) {
      np.gameBridge.send("sendChatMessage", {
        dD: `//export ${pp}`,
        channelName: null
      })
    }

    function wp(pp, op) {
      if ("devDownloadJson" !== pp) ! function(pp, op) {
        const gp = Xp.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Op.b)().websocketUrl);
        let ap = !1;
        const Bp = async (pp, op) => {
          if (ap) return;
          ap = !0;
          const {
            gameNameWithVariation: Zp,
            lobbyName: Tp
          } = (0, Op.b)(), Dp = {
            gameNameWithVariation: Zp,
            lobbyName: Tp
          };
          return await (0, kp.postJsonWithMetricsCookiesAndJsonResponse)(`${gp}/schematic/${pp}`, zp.l[pp].toBuffer({
            ...Dp,
            ...op
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === pp) {
          let pp = !1;
          ! function(pp) {
            let {
              ownedSchematics: op,
              onChosenDownload: gp,
              onChosenEdit: Zp,
              onChosenNew: Tp,
              onClose: zp
            } = pp;
            bp.NotificationProvider.showCustomPopup({
              body: pp => (0, dp.jsx)(yp, {
                ownedSchematics: op,
                onChosenDownload: gp,
                onChosenEdit: Zp,
                onChosenNew: Tp,
                onClose: pp
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: zp,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: op,
            onChosenDownload: (pp, op) => {
              Bp("download-schematic", {
                name: pp,
                includeLobbyCode: op
              }).then((op => {
                let {
                  buffer: {
                    data: gp
                  }
                } = op;
                const Tp = Zp.Tl.from(gp);
                (0, mp.downloadBlob)(new Blob([Tp], {
                  type: "application/octet-stream"
                }), `${pp}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (pp) return;
              Bp("cancel", {})
            },
            onChosenEdit: (op, gp, Zp, Tp) => {
              const zp = {
                schematicId: op,
                name: gp,
                description: Zp,
                includeLobbyCode: Tp
              };
              pp = !0, Mp(op).then((pp => {
                if (pp) Bp("save-to-profile", zp);
                else {
                  Bp("cancel", {})
                }
              }))
            },
            onChosenNew: (pp, op, gp) => {
              Bp("save-to-profile", {
                schematicId: null,
                name: pp,
                description: op,
                includeLobbyCode: gp
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === pp) ! function(pp) {
          let {
            ownedSchematics: op,
            onChosenFile: gp,
            onChosenPreset: Zp,
            onClose: Tp
          } = pp;
          bp.NotificationProvider.showCustomPopup({
            body: pp => (0, dp.jsx)(vp, {
              ownedSchematics: op,
              onChosenFile: gp,
              onChosenPreset: Zp,
              onClose: pp
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Tp,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: op,
          onChosenFile: async pp => {
            const op = Zp.Tl.from(await pp.arrayBuffer()),
              {
                gameNameWithVariation: Tp,
                lobbyName: Dp
              } = (0, Op.b)();
            await (0, kp.postBinaryWithMetricsCookiesAndCustomResponse)(`${gp}/schematic/upload-schematic`, zp.l["upload-schematic"].toBuffer({
              gameNameWithVariation: Tp,
              lobbyName: Dp,
              schematic: op
            }), {
              retries: 1
            }, kp.HttpPayloadType.json)
          },
          onChosenPreset: pp => {
            Bp("load-from-profile", {
              schematicId: pp
            })
          },
          onClose: () => {
            Bp("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === pp)(0, Dp.d)({
          ownedSchematics: Array.isArray(op) ? op : op.schematics,
          currentWorldSchematicId: Array.isArray(op) ? null : op.currentWorldSchematicId,
          onClose: () => {
            Bp("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === pp) {
          var Ip;
          const pp = null !== (Ip = op.schematic) && void 0 !== Ip ? Ip : op;
          (0, Sp.n)({
            schematic: pp,
            inSourceWorld: pp.schematicId === op.currentWorldSchematicId,
            presetGameCategory: (0, Wp.m)(),
            onClose: () => {
              Bp("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === pp) {
          var lp;
          if (!Array.isArray(op) || "string" !== typeof op[0] || "string" !== typeof op[1]) return;
          const [pp, gp] = op;
          if ((null === (lp = cp) || void 0 === lp ? void 0 : lp.token) === gp) return void(null !== cp.answer && Gp(cp.answer));
          const Zp = {
            token: gp,
            answer: null
          };
          cp = Zp, Mp(pp).then((pp => {
            Zp.answer = `${pp?Tp.q:Tp.o}${gp}`, Gp(Zp.answer)
          }))
        } else console.error(`Unknown plugin message type ${pp}`)
      }(pp, op);
      else {
        const pp = JSON.stringify(op.data, null, 2);
        (0, mp.downloadBlob)(new Blob([pp], {
          type: "application/json"
        }), op.filename)
      }
    }
  },
  7649: (pp, op, gp) => {
    function Zp(pp, op) {
      return Op(pp, op)
    }

    function Tp(pp, op) {
      return Op(zp(pp), zp(op))
    }

    function zp(pp) {
      var op, gp, Zp, Tp, zp;
      return {
        textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
        modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
        skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
        customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
      }
    }

    function Op(pp, op) {
      if (pp === op) return !0;
      if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
      const gp = pp,
        Zp = op,
        Tp = Object.keys(gp);
      return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
    }
    gp.d(op, {
      b: () => Tp,
      c: () => Zp
    })
  },
  7646: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      e: () => Dp
    });
    var Zp = gp(2994),
      Tp = gp(7649);
    let zp = null;

    function Op(pp) {
      zp = {
        pack: pp.metaData.id === Zp.e ? null : pp
      }
    }

    function Dp(pp) {
      return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);