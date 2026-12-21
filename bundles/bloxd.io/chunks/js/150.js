export const id = 150;
export const ids = [150];
export const modules = {
  8001: (kk, Rk, jk) => {
    var rk = jk(8010);

    function Yk() {}

    function Qk() {}
    Qk.resetWarningCache = Yk, kk.exports = function() {
      function kk(kk, Rk, jk, Yk, Qk, wk) {
        if (wk !== rk) {
          var Tk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Tk.name = "Invariant Violation", Tk
        }
      }

      function Rk() {
        return kk
      }
      kk.isRequired = kk;
      var jk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: Rk,
        element: kk,
        elementType: kk,
        instanceOf: Rk,
        node: kk,
        objectOf: Rk,
        oneOf: Rk,
        oneOfType: Rk,
        shape: Rk,
        exact: Rk,
        checkPropTypes: Qk,
        resetWarningCache: Yk
      };
      return jk.PropTypes = jk, jk
    }
  },
  7994: (kk, Rk, jk) => {
    kk.exports = jk(8001)()
  },
  8010: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38551: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      e: () => Gk
    });
    var rk = jk(76),
      Yk = jk(1828),
      Qk = jk(1528),
      wk = jk(1982),
      Tk = jk(6534),
      ck = jk(7947),
      yk = jk(1606),
      Uk = jk(1642),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        loading: Rk,
        schematics: jk,
        onSchematicPicked: rk,
        selectedSchematicIdList: Yk = [],
        disableAutoExport: ck
      } = kk;
      const {
        t: yk
      } = (0, Qk.D)();
      return (0, Ak.jsxs)("div", {
        className: "SchematicList",
        children: [Rk && (0, Ak.jsx)(wk.c, {}), !Rk && 0 === jk.length && (0, Ak.jsx)("div", {
          className: "NoSchematicsText",
          children: yk("worldBuilder:noSavedSchematic")
        }), !Rk && jk.map((kk => (0, Ak.jsx)(Tk.e, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            rk(kk)
          },
          isSelected: Yk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && ck,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function Ek(kk) {
      let {
        ownedSchematics: Rk,
        currentWorldSchematicId: jk,
        onClose: Yk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), [Tk, Ek] = (0, rk.useState)(null);
      return (0, Ak.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Tk && (0, Ak.jsxs)(Ak.Fragment, {
          children: [(0, Ak.jsx)(Uk.c, {
            role: "heading",
            "aria-level": 1,
            children: wk("worldBuilder:schematicList")
          }), (0, Ak.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, Ak.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wk("worldBuilder:clickSchematicForOptions")
            }), (0, Ak.jsx)(yk.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Ak.jsx)(Ck, {
                loading: !1,
                schematics: Rk,
                onSchematicPicked: kk => {
                  Ek(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Tk && (0, Ak.jsx)(ck.i, {
          schematic: Tk,
          inSourceWorld: Tk.schematicId === jk,
          onSchematicUpdate: kk => {
            Ek(kk)
          },
          onClose: () => {
            Ek(null), Yk()
          }
        })]
      })
    }

    function Gk(kk) {
      let {
        ownedSchematics: Rk,
        currentWorldSchematicId: jk,
        onClose: rk
      } = kk;
      Yk.NotificationProvider.showCustomPopup({
        body: kk => (0, Ak.jsx)(Ek, {
          ownedSchematics: Rk,
          currentWorldSchematicId: jk,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: rk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7920: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1982),
      Tk = jk(5161),
      ck = jk(835),
      yk = jk(5114),
      Uk = jk(6556),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        game: Rk
      } = kk;
      const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rk = (0, yk.g)(Rk, jk),
        Ck = (0, Tk.f)(rk),
        Ek = void 0 !== Ck.blurhash;
      return (0, Ak.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
          loaderType: "Secondary"
        }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
          className: Yk()("SchematicImage", Uk.g, {
            SchematicImageFadeIn: Ck.fadeIn && !Ek
          }),
          style: (0, Uk.f)(Ck),
          children: (0, Ak.jsx)(Uk.b, {
            image: Ck
          })
        }), Ck.failed && (0, Ak.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ak.jsx)(Qk.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8035: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(7986),
      Tk = jk(1982),
      ck = jk(1528),
      yk = jk(6173),
      Uk = jk(6316),
      Ak = jk(1867),
      Ck = jk(6178),
      Ek = jk(8041),
      Gk = jk(8048),
      Lk = jk(1413);

    function Dk(kk) {
      let {
        folderName: Rk,
        onTexturePackUpdated: Yk,
        disabled: Dk = !1,
        maxFileSizeMb: bk,
        packOwner: Bk
      } = kk;
      const {
        t: Ik
      } = (0, ck.D)(), [dk, lk] = (0, rk.useState)(!1), [Sk, qk] = (0, rk.useState)(null), [nk, Kk] = (0, rk.useState)(null), ak = (0, rk.useRef)(null);
      async function pk(kk) {
        lk(!0);
        try {
          const Rk = await (0, yk.q)(kk);
          if ("customGame" === Bk && (0, Uk.i)(Rk)) return void qk(Ik(Uk.d));
          if (void 0 !== bk) {
            const kk = JSON.stringify(Rk).length / 1048576;
            if (kk > bk) return void qk(Ik("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: bk
            }))
          }
          qk(null), Kk(null), Yk(Rk), ak.current = Rk,
            function(kk, Rk) {
              const rk = kk.modelOverrides;
              rk && jk.e(309).then((() => jk(39368))).then((jk => {
                let {
                  packDisplayName: Yk,
                  refusedPackModels: Qk,
                  packModelSummary: wk
                } = jk;
                const Tk = Yk(kk.metaData);
                Rk(wk(Tk, Qk(Tk, rk, !1)))
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(Rk, (kk => {
              ak.current === Rk && Kk(kk)
            }))
        } catch (Rk) {
          if (Rk instanceof Ck.b) {
            const kk = "customTexturePack:invalidPack" !== Rk.translationKey || (0, Gk.e)() ? Rk.translationKey : "customTexturePack:invalidPackZip";
            qk((0, Ek.k)(Ik, kk, Rk.params))
          } else console.error("Couldn't read the texture pack", Rk), qk(Ik("customTexturePack:errorTitle"))
        } finally {
          lk(!1)
        }
      }
      const {
        getRootProps: zk,
        getInputProps: Fk,
        isDragActive: Hk,
        open: Zk
      } = (0, wk.e)({
        onDrop: pk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Dk
      });
      return (0, Lk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Lk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Ik("settingsMenu:customTextureWarning"), ".", (0, Lk.jsx)("br", {}), Ik("settingsMenu:viewDocumentation"), ":", " ", (0, Lk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Sk && (0, Lk.jsxs)("div", {
          className: "CustomTextureError",
          children: [Ik("general:error"), ": ", Sk]
        }), nk && (0, Lk.jsx)("div", {
          className: "CustomTextureError",
          children: nk
        }), (0, Lk.jsxs)("div", {
          ...zk({
            className: Qk()("CustomTextureFolderUpload", {
              ActiveDrag: Hk,
              Disabled: Dk
            })
          }),
          children: [(0, Lk.jsx)("input", {
            ...Fk({
              webkitdirectory: "true"
            })
          }), dk && (0, Lk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Lk.jsx)(Tk.c, {})
          }), !dk && !Hk && Rk && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Lk.jsx)(Ak.e, {
                name: "folder-image"
              })
            }), (0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Rk
            })]
          }), !dk && (Hk || !Rk) && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Lk.jsx)(Ak.e, {
                name: "up-from-bracket"
              })
            }), (0, Lk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Ik((0, Gk.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !dk && (0, Lk.jsx)(Gk.c, {
            disabled: Dk,
            openFolderPicker: Zk,
            onFiles: kk => {
              pk(kk)
            }
          })]
        })]
      })
    }
  },
  8048: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      e: () => yk
    });
    var rk = jk(76),
      Yk = jk(1970),
      Qk = jk(1528),
      wk = jk(117),
      Tk = jk(6111),
      ck = jk(1413);

    function yk() {
      return !(0, wk.isMobile)()
    }

    function Uk(kk) {
      let {
        disabled: Rk,
        openFolderPicker: jk,
        onFiles: wk
      } = kk;
      const {
        t: Uk
      } = (0, Qk.D)(), Ak = (0, rk.useRef)(null);
      return (0, ck.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, ck.jsx)("input", {
          ref: Ak,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const Rk = Array.from(kk.target.files);
            kk.target.value = "", wk(Rk)
          }
        }), yk() && (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: jk,
          children: Uk("general:chooseFolder")
        }), (0, ck.jsx)(Yk.d, {
          disabled: Rk,
          onClick: () => {
            (0, Tk.e)(Ak.current)
          },
          children: Uk("general:chooseZip")
        })]
      })
    }
  },
  8030: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      i: () => Dk
    });
    var rk = jk(6173),
      Yk = jk(3046),
      Qk = jk(76),
      wk = jk(1383),
      Tk = jk.n(wk),
      ck = jk(1606),
      yk = jk(1982),
      Uk = jk(6164),
      Ak = jk(1828),
      Ck = jk(8035),
      Ek = jk(8056),
      Gk = jk(1413);

    function Lk() {
      var kk;
      const [, Rk] = (0, Qk.useReducer)((kk => kk + 1), 0);

      function jk(kk) {
        Uk.c.setFromJson(kk, "player");
        const jk = Uk.c.saveTexturePack(),
          rk = Uk.c.toJson();
        jk.then((kk => {
          kk && (0, Ek.d)(rk)
        })), Rk()
      }
      async function wk(kk) {
        if (Uk.c.getId() !== kk.metaData.id) {
          if (Uk.c.getId() === Yk.r.CUSTOM && Uk.c.getFromFolderName()) {
            const kk = Ak.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await kk.getResult()) return
          }
          jk(kk)
        }
      }
      const Tk = rk.e,
        ck = [Tk, ...Object.values(Yk.r).filter((kk => kk !== Tk))];
      return (0, Gk.jsx)(Gk.Fragment, {
        children: (0, Gk.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Gk.jsx)("div", {
            className: "TexturePackList",
            children: ck.map((kk => (0, Gk.jsx)(Dk, {
              id: kk,
              isSelected: kk === Uk.c.getId(),
              setSelected: wk
            }, kk)))
          }), Uk.c.getId() === Yk.r.CUSTOM && (0, Gk.jsx)(Ck.d, {
            folderName: null !== (kk = Uk.c.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              jk(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Dk(kk) {
      let {
        id: Rk,
        isSelected: jk,
        setSelected: wk,
        disabled: Uk = !1
      } = kk;
      const [Ak, Ck] = (0, Qk.useState)(!0), [Ek, Lk] = (0, Qk.useState)(""), [Dk, bk] = (0, Qk.useState)(""), [Bk, Ik] = (0, Qk.useState)(""), dk = (0, Qk.useRef)({});
      return (0, Qk.useEffect)((() => {
        (0, rk.n)(Rk).then((kk => {
          var Rk;
          kk && (dk.current = kk, Ck(!1), Lk(dk.current.metaData.name), bk(dk.current.metaData.author), Ik(null !== (Rk = dk.current.metaData.previewImage) && void 0 !== Rk ? Rk : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${Rk}`, kk)
        }))
      }), [Rk]), (0, Gk.jsxs)(ck.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Uk || void 0,
        className: Tk()("TexturePack", {
          Selected: jk,
          Custom: Rk === Yk.r.CUSTOM,
          Disabled: Uk
        }),
        onClick: () => {
          Ak || Uk || wk(dk.current)
        },
        children: [(0, Gk.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Bk ? `url(${Bk})` : void 0
          }
        }), Ak && (0, Gk.jsx)("div", {
          className: "TexturePackName",
          children: (0, Gk.jsx)(yk.c, {})
        }), !Ak && Ek && (0, Gk.jsx)("div", {
          className: "TexturePackName",
          children: Ek
        }), !Ak && Dk && (0, Gk.jsx)("div", {
          className: "TexturePackAuthor",
          children: Dk
        })]
      })
    }
  },
  8041: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk,
      k: () => Qk
    });
    var rk = jk(5754);
    const Yk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Qk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rk = {};
      for (const Yk in jk) rk[Yk] = `\0${Yk}\0`;
      return kk(Rk, rk).replace(/\0(\w+)\0/g, ((kk, Rk) => jk[Rk]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function Tk(kk) {
      const Rk = new Map(kk.map((kk => [ck(kk).join("."), kk])));
      if (0 === Rk.size) return [];
      const jk = Uk([...Rk.values()]);
      return 0 === jk[0].length ? [] : jk
    }

    function ck(kk) {
      return Yk.map((Rk => Rk(kk)))
    }
    const yk = Yk.map((kk => new Set(rk.i.map(kk)).size));

    function Uk(kk) {
      const Rk = Yk.map((Rk => new Set(kk.map(Rk)))),
        jk = Rk.reduce(((kk, Rk) => kk * Rk.size), 1),
        rk = Rk.every(((kk, Rk) => 1 === kk.size || kk.size === yk[Rk]));
      if (jk === kk.length && rk) return [Yk.filter(((kk, jk) => 1 === Rk[jk].size)).map((Rk => Rk(kk[0])))];
      let Qk = null;
      for (let wk = 0; wk < Yk.length; wk++) {
        if (1 === Rk[wk].size) continue;
        const jk = Ak(kk, Yk[wk]).flatMap(Uk);
        (null === Qk || jk.length < Qk.length) && (Qk = jk)
      }
      return Qk
    }

    function Ak(kk, Rk) {
      const jk = new Map;
      for (const Yk of kk) {
        var rk;
        const kk = Rk(Yk);
        jk.set(kk, [...null !== (rk = jk.get(kk)) && void 0 !== rk ? rk : [], Yk])
      }
      return [...jk.values()]
    }
  },
  55683: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      runClientGameMessage: () => fk
    });
    var rk = jk(3417),
      Yk = jk(782),
      Qk = jk(3454),
      wk = jk(1802),
      Tk = jk(38551),
      ck = jk(7986),
      yk = jk(1383),
      Uk = jk.n(yk),
      Ak = jk(76),
      Ck = jk(1828),
      Ek = jk(1970),
      Gk = jk(472),
      Lk = jk(1528),
      Dk = jk(1867),
      bk = jk(1606),
      Bk = jk(1642),
      Ik = jk(1413);

    function dk(kk) {
      let {
        onFilePicked: Rk
      } = kk;
      const {
        t: jk
      } = (0, Lk.D)(), [rk, Yk] = (0, Ak.useState)(null), {
        getRootProps: Qk,
        getInputProps: wk,
        isDragActive: Tk
      } = (0, ck.e)({
        onDrop: kk => {
          kk.length > 0 && Yk(kk[0])
        },
        useFsAccessApi: !1
      }), yk = rk && rk.size > 1024 * Gk.gd;
      return (0, Ik.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Ik.jsxs)("div", {
          ...Qk({
            className: Uk()("SchematicUpload", {
              ActiveDrag: Tk
            })
          }),
          children: [(0, Ik.jsx)("input", {
            ...wk({
              accept: ".bloxdschem"
            })
          }), !Tk && rk ? (0, Ik.jsxs)(Ik.Fragment, {
            children: [(0, Ik.jsx)("div", {
              className: Uk()("SchematicUploadIcon", "Active", {
                TooBig: yk
              }),
              children: (0, Ik.jsx)(Dk.e, {
                name: "file-lines"
              })
            }), (0, Ik.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: rk.name
            })]
          }) : (0, Ik.jsxs)(Ik.Fragment, {
            children: [(0, Ik.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Ik.jsx)(Dk.e, {
                name: "up-from-bracket"
              })
            }), (0, Ik.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: jk("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Ik.jsx)(Ek.j, {
          disabled: yk || !rk,
          className: "SchematicUploadButton",
          onClick: () => {
            !yk && rk && Rk(rk)
          },
          children: yk ? jk("worldBuilder:fileTooBig", {
            maxSizeKb: Gk.gd
          }) : jk("worldBuilder:upload")
        })]
      })
    }

    function lk(kk) {
      let {
        ownedSchematics: Rk,
        onClose: jk,
        onChosenPreset: rk,
        onChosenFile: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Lk.D)();
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsx)(Bk.c, {
          role: "heading",
          "aria-level": 1,
          children: Qk("worldBuilder:loadSchematic")
        }), (0, Ik.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, Ik.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Qk("worldBuilder:chooseOneOfYourSchematics")
          }), (0, Ik.jsx)(bk.b, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ik.jsx)(Tk.d, {
              schematics: Rk,
              onSchematicPicked: kk => {
                rk(kk.schematicId), jk()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, Ik.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Qk("worldBuilder:uploadNewSchematic")
          }), (0, Ik.jsx)(dk, {
            onFilePicked: async kk => {
              try {
                await Yk(kk)
              } catch (Rk) {
                console.warn("Schematic upload failed", Rk)
              } finally {
                jk()
              }
            }
          })]
        })]
      })
    }
    var Sk = jk(7947),
      qk = jk(2307),
      nk = jk(6816),
      Kk = jk(446);

    function ak(kk) {
      var Rk;
      let {
        ownedSchematics: jk,
        onClose: rk,
        onChosenEdit: Yk,
        onChosenNew: Qk,
        onChosenDownload: wk
      } = kk;
      const {
        t: ck
      } = (0, Lk.D)(), [yk, Uk] = (0, Ak.useState)("choose"), [Ck, Gk] = (0, Ak.useState)(null), [Dk, dk] = (0, Ak.useState)(null);
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsx)(Bk.c, {
          role: "heading",
          "aria-level": 1,
          children: ck("worldBuilder:saveSchematic")
        }), (0, Ik.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === yk && (0, Ik.jsxs)(Ik.Fragment, {
            children: [(0, Ik.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ck("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, Ik.jsx)(bk.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Ik.jsx)(Tk.d, {
                schematics: jk,
                onSchematicPicked: kk => {
                  Gk(kk.schematicId), dk("existing"), Uk("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, Ik.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ck("general:otherOptions")
            }), (0, Ik.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, Ik.jsx)(Ek.j, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  dk("new"), Uk("save")
                },
                children: ck("worldBuilder:saveAsNewSchematic")
              }), (0, Ik.jsx)(Ek.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  dk("file"), Uk("save")
                },
                children: ck("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== yk && (0, Ik.jsx)(pk, {
            type: Dk,
            ownedSchematics: jk,
            onSubmit: (kk, Rk, jk) => {
              "file" === Dk ? wk(Rk, kk) : "new" === Dk ? Qk(Rk, jk, kk) : Yk(Ck, Rk, jk, kk), rk()
            },
            onBack: () => {
              Uk("choose")
            },
            prepopName: "existing" === Dk ? null === (Rk = jk.find((kk => kk.schematicId === Ck))) || void 0 === Rk ? void 0 : Rk.name : null
          })]
        })]
      })
    }

    function pk(kk) {
      let {
        type: Rk,
        prepopName: jk,
        ownedSchematics: rk,
        onSubmit: Yk,
        onBack: Qk
      } = kk;
      const {
        t: wk
      } = (0, Lk.D)(), [Tk, ck] = (0, Ak.useState)(""), [yk, Ck] = (0, Ak.useState)(""), [Gk, Dk] = (0, Ak.useState)(null), [bk, Bk] = (0, Ak.useState)(!0), dk = kk => {
        var Yk;
        kk = null !== (Yk = kk) && void 0 !== Yk ? Yk : Tk;
        const Qk = (0, Kk.yb)(kk, "new" === Rk || "existing" === Rk && kk !== jk);
        return Qk ? (Dk(wk(Qk.translationKey, Qk.params)), !1) : "new" === Rk && rk.find((Rk => Rk.name === kk)) ? (Dk(wk("worldBuilder:schematicAlreadyExists")), !1) : (Dk(null), !0)
      };
      return (0, Ik.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Ik.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: wk("general:name")
        }), (0, Ik.jsx)(qk.d, {
          className: Uk()("SaveSchematicName", {
            Error: Gk
          }),
          forcedText: jk,
          onValueChange: kk => {
            ck(kk), dk(kk)
          },
          placeholderText: wk("worldBuilder:schematicNamePlaceholder"),
          maxLength: Kk.qb
        }), (0, Ik.jsx)("h2", {
          className: Uk()("SaveSchematicError", {
            Hidden: !Gk
          }),
          children: Gk
        }), (0, Ik.jsx)("h2", {
          className: Uk()("SchematicPopupSubtitle", {
            Hidden: "file" === Rk
          }),
          children: wk("general:description")
        }), (0, Ik.jsx)(qk.d, {
          className: Uk()("SaveSchematicDescription", {
            Hidden: "file" === Rk
          }),
          onValueChange: Ck,
          placeholderText: wk("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: Kk.mb,
          useTextarea: !0
        }), (0, Ik.jsxs)("div", {
          className: Uk()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Rk
          }),
          children: [(0, Ik.jsx)(nk.c, {
            checked: bk,
            onChange: kk => {
              Bk(kk.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Ik.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: wk("existing" === Rk ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Rk && (0, Ik.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: wk("worldBuilder:lobbyCodeWarning")
        }), (0, Ik.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Ik.jsx)(Ek.j, {
            className: "SaveSchematicButton",
            onClick: () => {
              dk() && Yk(bk, Tk, yk)
            },
            children: wk("file" === Rk ? "general:download" : "general:save")
          }), (0, Ik.jsx)(Ek.T, {
            className: "SaveSchematicButton",
            onClick: Qk,
            children: wk("general:cancel")
          })]
        })]
      })
    }
    var zk = jk(2015),
      Fk = jk(1583),
      Hk = jk(1463);
    async function Zk(kk) {
      var Rk;
      let jk;
      try {
        const Rk = await Hk.userContextManager.getCurrentUserContext();
        jk = await zk.d.makeSocialApiRequest("/social/get-custom-game-live-counts", Rk, {
          schematicId: kk
        })
      } catch (Qk) {
        return console.warn("Couldn't count a custom game's players before saving over it", Qk), !0
      }
      if (!((null === (Rk = jk) || void 0 === Rk ? void 0 : Rk.players) >= 1)) return !0;
      const rk = function(kk) {
          let {
            lobbies: Rk,
            players: jk
          } = kk;
          return Rk > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : jk > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(jk),
        Yk = (0, Lk.n)(Fk.i.get().getCurrentLanguageCode(), rk);
      return !0 === await Ck.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: rk,
        textOpts: {
          title: {
            lobbies: jk.lobbies.toLocaleString(Yk),
            players: jk.players.toLocaleString(Yk)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var tk = jk(2604),
      Xk = jk(1543),
      xk = jk(2375),
      Jk = jk(42379);
    let Nk = null;

    function vk(kk) {
      tk.gameBridge.send("sendChatMessage", {
        TT: `//export ${kk}`,
        channelName: null
      })
    }

    function fk(kk, Rk) {
      if ("devDownloadJson" !== kk) ! function(kk, Rk) {
        const jk = Xk.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, wk.e)().websocketUrl);
        let ck = !1;
        const yk = async (kk, Rk) => {
          if (ck) return;
          ck = !0;
          const {
            gameNameWithVariation: rk,
            lobbyName: Yk
          } = (0, wk.e)(), Tk = {
            gameNameWithVariation: rk,
            lobbyName: Yk
          };
          return await (0, Hk.postJsonWithMetricsCookiesAndJsonResponse)(`${jk}/schematic/${kk}`, Qk.m[kk].toBuffer({
            ...Tk,
            ...Rk
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === kk) {
          let kk = !1;
          ! function(kk) {
            let {
              ownedSchematics: Rk,
              onChosenDownload: jk,
              onChosenEdit: rk,
              onChosenNew: Yk,
              onClose: Qk
            } = kk;
            Ck.NotificationProvider.showCustomPopup({
              body: kk => (0, Ik.jsx)(ak, {
                ownedSchematics: Rk,
                onChosenDownload: jk,
                onChosenEdit: rk,
                onChosenNew: Yk,
                onClose: kk
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: Qk,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: Rk,
            onChosenDownload: (kk, Rk) => {
              yk("download-schematic", {
                name: kk,
                includeLobbyCode: Rk
              }).then((Rk => {
                let {
                  buffer: {
                    data: jk
                  }
                } = Rk;
                const Yk = rk.GA.from(jk);
                (0, xk.downloadBlob)(new Blob([Yk], {
                  type: "application/octet-stream"
                }), `${kk}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (kk) return;
              yk("cancel", {})
            },
            onChosenEdit: (Rk, jk, rk, Yk) => {
              const Qk = {
                schematicId: Rk,
                name: jk,
                description: rk,
                includeLobbyCode: Yk
              };
              kk = !0, Zk(Rk).then((kk => {
                if (kk) yk("save-to-profile", Qk);
                else {
                  yk("cancel", {})
                }
              }))
            },
            onChosenNew: (kk, Rk, jk) => {
              yk("save-to-profile", {
                schematicId: null,
                name: kk,
                description: Rk,
                includeLobbyCode: jk
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === kk) ! function(kk) {
          let {
            ownedSchematics: Rk,
            onChosenFile: jk,
            onChosenPreset: rk,
            onClose: Yk
          } = kk;
          Ck.NotificationProvider.showCustomPopup({
            body: kk => (0, Ik.jsx)(lk, {
              ownedSchematics: Rk,
              onChosenFile: jk,
              onChosenPreset: rk,
              onClose: kk
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Yk,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Rk,
          onChosenFile: async kk => {
            const Rk = rk.GA.from(await kk.arrayBuffer()),
              {
                gameNameWithVariation: Yk,
                lobbyName: Tk
              } = (0, wk.e)();
            await (0, Hk.postBinaryWithMetricsCookiesAndCustomResponse)(`${jk}/schematic/upload-schematic`, Qk.m["upload-schematic"].toBuffer({
              gameNameWithVariation: Yk,
              lobbyName: Tk,
              schematic: Rk
            }), {
              retries: 1
            }, Hk.HttpPayloadType.json)
          },
          onChosenPreset: kk => {
            yk("load-from-profile", {
              schematicId: kk
            })
          },
          onClose: () => {
            yk("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === kk)(0, Tk.e)({
          ownedSchematics: Array.isArray(Rk) ? Rk : Rk.schematics,
          currentWorldSchematicId: Array.isArray(Rk) ? null : Rk.currentWorldSchematicId,
          onClose: () => {
            yk("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === kk) {
          var Uk;
          const kk = null !== (Uk = Rk.schematic) && void 0 !== Uk ? Uk : Rk;
          (0, Sk.j)({
            schematic: kk,
            inSourceWorld: kk.schematicId === Rk.currentWorldSchematicId,
            presetGameCategory: (0, Jk.k)(),
            onClose: () => {
              yk("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === kk) {
          var Ak;
          if (!Array.isArray(Rk) || "string" !== typeof Rk[0] || "string" !== typeof Rk[1]) return;
          const [kk, jk] = Rk;
          if ((null === (Ak = Nk) || void 0 === Ak ? void 0 : Ak.token) === jk) return void(null !== Nk.answer && vk(Nk.answer));
          const rk = {
            token: jk,
            answer: null
          };
          Nk = rk, Zk(kk).then((kk => {
            rk.answer = `${kk?Yk.p:Yk.n}${jk}`, vk(rk.answer)
          }))
        } else console.error(`Unknown plugin message type ${kk}`)
      }(kk, Rk);
      else {
        const kk = JSON.stringify(Rk.data, null, 2);
        (0, xk.downloadBlob)(new Blob([kk], {
          type: "application/json"
        }), Rk.filename)
      }
    }
  },
  8059: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return wk(kk, Rk)
    }

    function Yk(kk, Rk) {
      return wk(Qk(kk), Qk(Rk))
    }

    function Qk(kk) {
      var Rk, jk, rk, Yk, Qk;
      return {
        textureOverrides: null !== (Rk = kk.textureOverrides) && void 0 !== Rk ? Rk : {},
        modelOverrides: null !== (jk = kk.modelOverrides) && void 0 !== jk ? jk : {},
        skyBoxes: null !== (rk = kk.skyBoxes) && void 0 !== rk ? rk : {},
        customCss: null !== (Yk = kk.customCss) && void 0 !== Yk ? Yk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Qk = kk.animations) && void 0 !== Qk ? Qk : {}
      }
    }

    function wk(kk, Rk) {
      if (kk === Rk) return !0;
      if ("object" !== typeof kk || "object" !== typeof Rk || null === kk || null === Rk || Array.isArray(kk) !== Array.isArray(Rk)) return !1;
      const jk = kk,
        rk = Rk,
        Yk = Object.keys(jk);
      return Yk.length === Object.keys(rk).length && Yk.every((kk => Object.prototype.hasOwnProperty.call(rk, kk) && wk(jk[kk], rk[kk])))
    }
    jk.d(Rk, {
      b: () => Yk,
      c: () => rk
    })
  },
  8056: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Tk
    });
    var rk = jk(3046),
      Yk = jk(8059);
    let Qk = null;

    function wk(kk) {
      Qk = {
        pack: kk.metaData.id === rk.e ? null : kk
      }
    }

    function Tk(kk) {
      return !(null === Qk || !(0, Yk.c)(Qk.pack, kk)) && (Qk = null, !0)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);