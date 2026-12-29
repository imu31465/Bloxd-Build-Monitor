export const id = 146;
export const ids = [146, 150];
export const modules = {
  39733: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      g: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(1874),
      Tk = Ck(1510),
      wk = Ck(2019),
      ik = Ck(7146),
      Gk = Ck(8741),
      Vk = Ck(1579),
      Yk = Ck(1618),
      dk = Ck(1402);

    function uk(kk) {
      let {
        loading: ek,
        schematics: Ck,
        onSchematicPicked: Xk,
        selectedSchematicIdList: Sk = [],
        disableAutoExport: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)();
      return (0, dk.jsxs)("div", {
        className: "SchematicList",
        children: [ek && (0, dk.jsx)(wk.b, {}), !ek && 0 === Ck.length && (0, dk.jsx)("div", {
          className: "NoSchematicsText",
          children: Vk("worldBuilder:noSavedSchematic")
        }), !ek && Ck.map((kk => (0, dk.jsx)(ik.g, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Xk(kk)
          },
          isSelected: Sk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && Gk,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function Kk(kk) {
      let {
        ownedSchematics: ek,
        currentWorldSchematicId: Ck,
        onClose: Sk
      } = kk;
      const {
        t: wk
      } = (0, Tk.D)(), [ik, Kk] = (0, Xk.useState)(null);
      return (0, dk.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ik && (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)(Yk.c, {
            role: "heading",
            "aria-level": 1,
            children: wk("worldBuilder:schematicList")
          }), (0, dk.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, dk.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wk("worldBuilder:clickSchematicForOptions")
            }), (0, dk.jsx)(Vk.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, dk.jsx)(uk, {
                loading: !1,
                schematics: ek,
                onSchematicPicked: kk => {
                  Kk(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== ik && (0, dk.jsx)(Gk.h, {
          schematic: ik,
          inSourceWorld: ik.schematicId === Ck,
          onSchematicUpdate: kk => {
            Kk(kk)
          },
          onClose: () => {
            Kk(null), Sk()
          }
        })]
      })
    }

    function Qk(kk) {
      let {
        ownedSchematics: ek,
        currentWorldSchematicId: Ck,
        onClose: Xk
      } = kk;
      Sk.NotificationProvider.showCustomPopup({
        body: kk => (0, dk.jsx)(Kk, {
          ownedSchematics: ek,
          currentWorldSchematicId: Ck,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Xk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8708: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(2019),
      ik = Ck(5812),
      Gk = Ck(814),
      Vk = Ck(5784),
      Yk = Ck(7178),
      dk = Ck(1402);

    function uk(kk) {
      let {
        game: ek,
        defer: Ck = !1
      } = kk;
      const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uk = (0, Vk.g)(ek, Xk),
        Kk = (0, ik.e)(uk, {
          defer: Ck
        }),
        Qk = void 0 !== Kk.blurhash;
      return (0, dk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
          loaderType: "Secondary"
        }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
          className: Sk()("SchematicImage", Yk.j, {
            SchematicImageFadeIn: Kk.fadeIn && !Qk
          }),
          style: (0, Yk.h)(Kk),
          children: (0, dk.jsx)(Yk.d, {
            image: Kk
          })
        }), Kk.failed && (0, dk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dk.jsx)(Tk.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8851: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(8803),
      ik = Ck(2019),
      Gk = Ck(1510),
      Vk = Ck(6779),
      Yk = Ck(6944),
      dk = Ck(1917),
      uk = Ck(6782),
      Kk = Ck(8853),
      Qk = Ck(8867),
      Jk = Ck(1402);

    function Pk(kk) {
      let {
        folderName: ek,
        onTexturePackUpdated: Sk,
        disabled: Pk = !1,
        maxFileSizeMb: xk,
        packOwner: ck
      } = kk;
      const {
        t: Ak
      } = (0, Gk.D)(), [yk, Uk] = (0, Xk.useState)(!1), [Rk, lk] = (0, Xk.useState)(null), [pk, nk] = (0, Xk.useState)([]), fk = (0, Xk.useRef)(null);
      async function Zk(kk) {
        Uk(!0), nk([]), fk.current = null;
        try {
          const {
            texturePackJson: ek,
            warnings: Xk
          } = await (0, Vk.h)(kk);
          if ("customGame" === ck && (0, Yk.i)(ek)) return void lk(Ak(Yk.b));
          if (void 0 !== xk) {
            const kk = JSON.stringify(ek).length / 1048576;
            if (kk > xk) return void lk(Ak("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: xk
            }))
          }
          lk(null);
          const Tk = Xk.map((kk => {
            let {
              translationKey: ek,
              params: Ck
            } = kk;
            return (0, Kk.i)(Ak, ek, Ck)
          }));
          nk(Tk), Sk(ek), fk.current = ek,
            function(kk, ek) {
              const Xk = kk.modelOverrides;
              Xk && Ck.e(301).then((() => Ck(40378))).then((Ck => {
                let {
                  packDisplayName: Sk,
                  refusedPackModels: Tk,
                  packModelSummary: wk
                } = Ck;
                const ik = Sk(kk.metaData),
                  Gk = wk(ik, Tk(ik, Xk, !1));
                Gk && ek(Gk)
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(ek, (kk => {
              fk.current === ek && nk([...Tk, kk])
            }))
        } catch (ek) {
          if (ek instanceof uk.c) {
            const kk = "customTexturePack:invalidPack" !== ek.translationKey || (0, Qk.f)() ? ek.translationKey : "customTexturePack:invalidPackZip";
            lk((0, Kk.i)(Ak, kk, ek.params))
          } else console.error("Couldn't read the texture pack", ek), lk(Ak("customTexturePack:errorTitle"))
        } finally {
          Uk(!1)
        }
      }
      const {
        getRootProps: ak,
        getInputProps: qk,
        isDragActive: bk,
        open: rk
      } = (0, wk.c)({
        onDrop: Zk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Pk
      });
      return (0, Jk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Jk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Ak("settingsMenu:customTextureWarning"), ".", (0, Jk.jsx)("br", {}), Ak("settingsMenu:viewDocumentation"), ":", " ", (0, Jk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Rk && (0, Jk.jsxs)("div", {
          className: "CustomTextureError",
          children: [Ak("general:error"), ": ", Rk]
        }), pk.length > 0 && (0, Jk.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Jk.jsx)("div", {
            children: Ak("customTexturePack:loadedWithSkips")
          }), pk.map((kk => (0, Jk.jsx)("div", {
            children: kk
          }, kk)))]
        }), (0, Jk.jsxs)("div", {
          ...ak({
            className: Tk()("CustomTextureFolderUpload", {
              ActiveDrag: bk,
              Disabled: Pk
            })
          }),
          children: [(0, Jk.jsx)("input", {
            ...qk({
              webkitdirectory: "true"
            })
          }), yk && (0, Jk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Jk.jsx)(ik.b, {})
          }), !yk && !bk && ek && (0, Jk.jsxs)(Jk.Fragment, {
            children: [(0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Jk.jsx)(dk.c, {
                name: "folder-image"
              })
            }), (0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ek
            })]
          }), !yk && (bk || !ek) && (0, Jk.jsxs)(Jk.Fragment, {
            children: [(0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Jk.jsx)(dk.c, {
                name: "up-from-bracket"
              })
            }), (0, Jk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Ak((0, Qk.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !yk && (0, Jk.jsx)(Qk.e, {
            disabled: Pk,
            openFolderPicker: rk,
            onFiles: kk => {
              Zk(kk)
            }
          })]
        })]
      })
    }
  },
  8867: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(2007),
      Tk = Ck(1510),
      wk = Ck(116),
      ik = Ck(6703),
      Gk = Ck(1402);

    function Vk() {
      return !(0, wk.isMobile)()
    }

    function Yk(kk) {
      let {
        disabled: ek,
        openFolderPicker: Ck,
        onFiles: wk
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)(), dk = (0, Xk.useRef)(null);
      return (0, Gk.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gk.jsx)("input", {
          ref: dk,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const ek = Array.from(kk.target.files);
            kk.target.value = "", wk(ek)
          }
        }), Vk() && (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: Ck,
          children: Yk("general:chooseFolder")
        }), (0, Gk.jsx)(Sk.d, {
          disabled: ek,
          onClick: () => {
            (0, ik.g)(dk.current)
          },
          children: Yk("general:chooseZip")
        })]
      })
    }
  },
  8844: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Jk,
      h: () => Pk
    });
    var Xk = Ck(6779),
      Sk = Ck(3209),
      Tk = Ck(62),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(1579),
      Vk = Ck(2019),
      Yk = Ck(6772),
      dk = Ck(1874),
      uk = Ck(8851),
      Kk = Ck(8875),
      Qk = Ck(1402);

    function Jk() {
      var kk;
      const [, ek] = (0, Tk.useReducer)((kk => kk + 1), 0);

      function Ck(kk) {
        Yk.c.setFromJson(kk, "player");
        const Ck = Yk.c.saveTexturePack(),
          Xk = Yk.c.toJson();
        Ck.then((kk => {
          kk && (0, Kk.c)(Xk)
        })), ek()
      }
      async function wk(kk) {
        if (Yk.c.getId() !== kk.metaData.id) {
          if (Yk.c.getId() === Sk.s.CUSTOM && Yk.c.getFromFolderName()) {
            const kk = dk.NotificationProvider.showPromptPopup({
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
          Ck(kk)
        }
      }
      const ik = Xk.b,
        Gk = [ik, ...Object.values(Sk.s).filter((kk => kk !== ik))];
      return (0, Qk.jsx)(Qk.Fragment, {
        children: (0, Qk.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Qk.jsx)("div", {
            className: "TexturePackList",
            children: Gk.map((kk => (0, Qk.jsx)(Pk, {
              id: kk,
              isSelected: kk === Yk.c.getId(),
              setSelected: wk
            }, kk)))
          }), Yk.c.getId() === Sk.s.CUSTOM && (0, Qk.jsx)(uk.d, {
            folderName: null !== (kk = Yk.c.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              Ck(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Pk(kk) {
      let {
        id: ek,
        isSelected: Ck,
        setSelected: wk,
        disabled: Yk = !1
      } = kk;
      const [dk, uk] = (0, Tk.useState)(!0), [Kk, Jk] = (0, Tk.useState)(""), [Pk, xk] = (0, Tk.useState)(""), [ck, Ak] = (0, Tk.useState)(""), yk = (0, Tk.useRef)({});
      return (0, Tk.useEffect)((() => {
        (0, Xk.f)(ek).then((kk => {
          var ek;
          kk && (yk.current = kk, uk(!1), Jk(yk.current.metaData.name), xk(yk.current.metaData.author), Ak(null !== (ek = yk.current.metaData.previewImage) && void 0 !== ek ? ek : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${ek}`, kk)
        }))
      }), [ek]), (0, Qk.jsxs)(Gk.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Yk || void 0,
        className: ik()("TexturePack", {
          Selected: Ck,
          Custom: ek === Sk.s.CUSTOM,
          Disabled: Yk
        }),
        onClick: () => {
          dk || Yk || wk(yk.current)
        },
        children: [(0, Qk.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: ck ? `url(${ck})` : void 0
          }
        }), dk && (0, Qk.jsx)("div", {
          className: "TexturePackName",
          children: (0, Qk.jsx)(Vk.b, {})
        }), !dk && Kk && (0, Qk.jsx)("div", {
          className: "TexturePackName",
          children: Kk
        }), !dk && Pk && (0, Qk.jsx)("div", {
          className: "TexturePackAuthor",
          children: Pk
        })]
      })
    }
  },
  8853: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => wk,
      i: () => Tk
    });
    var Xk = Ck(8856);
    const Sk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function Tk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Xk = {};
      for (const Sk in Ck) Xk[Sk] = `\0${Sk}\0`;
      return kk(ek, Xk).replace(/\0(\w+)\0/g, ((kk, ek) => Ck[ek]))
    }

    function wk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function ik(kk) {
      const ek = new Map(kk.map((kk => [Gk(kk).join("."), kk])));
      if (0 === ek.size) return [];
      const Ck = Yk([...ek.values()]);
      return 0 === Ck[0].length ? [] : Ck
    }

    function Gk(kk) {
      return Sk.map((ek => ek(kk)))
    }
    const Vk = Sk.map((kk => new Set(Xk.c.map(kk)).size));

    function Yk(kk) {
      const ek = Sk.map((ek => new Set(kk.map(ek)))),
        Ck = ek.reduce(((kk, ek) => kk * ek.size), 1),
        Xk = ek.every(((kk, ek) => 1 === kk.size || kk.size === Vk[ek]));
      if (Ck === kk.length && Xk) return [Sk.filter(((kk, Ck) => 1 === ek[Ck].size)).map((ek => ek(kk[0])))];
      let Tk = null;
      for (let wk = 0; wk < Sk.length; wk++) {
        if (1 === ek[wk].size) continue;
        const Ck = dk(kk, Sk[wk]).flatMap(Yk);
        (null === Tk || Ck.length < Tk.length) && (Tk = Ck)
      }
      return Tk
    }

    function dk(kk, ek) {
      const Ck = new Map;
      for (const Sk of kk) {
        var Xk;
        const kk = ek(Sk);
        Ck.set(kk, [...null !== (Xk = Ck.get(kk)) && void 0 !== Xk ? Xk : [], Sk])
      }
      return [...Ck.values()]
    }
  },
  55753: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      runClientGameMessage: () => Ek
    });
    var Xk = Ck(3616),
      Sk = Ck(149),
      Tk = Ck(3644),
      wk = Ck(1808),
      ik = Ck(39733),
      Gk = Ck(8803),
      Vk = Ck(1363),
      Yk = Ck.n(Vk),
      dk = Ck(62),
      uk = Ck(1874),
      Kk = Ck(2007),
      Qk = Ck(156),
      Jk = Ck(1510),
      Pk = Ck(1917),
      xk = Ck(1579),
      ck = Ck(1618),
      Ak = Ck(1402);

    function yk(kk) {
      let {
        onFilePicked: ek
      } = kk;
      const {
        t: Ck
      } = (0, Jk.D)(), [Xk, Sk] = (0, dk.useState)(null), {
        getRootProps: Tk,
        getInputProps: wk,
        isDragActive: ik
      } = (0, Gk.c)({
        onDrop: kk => {
          kk.length > 0 && Sk(kk[0])
        },
        useFsAccessApi: !1
      }), Vk = Xk && Xk.size > 1024 * Qk.Hc;
      return (0, Ak.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Ak.jsxs)("div", {
          ...Tk({
            className: Yk()("SchematicUpload", {
              ActiveDrag: ik
            })
          }),
          children: [(0, Ak.jsx)("input", {
            ...wk({
              accept: ".bloxdschem"
            })
          }), !ik && Xk ? (0, Ak.jsxs)(Ak.Fragment, {
            children: [(0, Ak.jsx)("div", {
              className: Yk()("SchematicUploadIcon", "Active", {
                TooBig: Vk
              }),
              children: (0, Ak.jsx)(Pk.c, {
                name: "file-lines"
              })
            }), (0, Ak.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Xk.name
            })]
          }) : (0, Ak.jsxs)(Ak.Fragment, {
            children: [(0, Ak.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Ak.jsx)(Pk.c, {
                name: "up-from-bracket"
              })
            }), (0, Ak.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Ck("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Ak.jsx)(Kk.i, {
          disabled: Vk || !Xk,
          className: "SchematicUploadButton",
          onClick: () => {
            !Vk && Xk && ek(Xk)
          },
          children: Vk ? Ck("worldBuilder:fileTooBig", {
            maxSizeKb: Qk.Hc
          }) : Ck("worldBuilder:upload")
        })]
      })
    }

    function Uk(kk) {
      let {
        ownedSchematics: ek,
        onClose: Ck,
        onChosenPreset: Xk,
        onChosenFile: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Jk.D)();
      return (0, Ak.jsxs)(Ak.Fragment, {
        children: [(0, Ak.jsx)(ck.c, {
          role: "heading",
          "aria-level": 1,
          children: Tk("worldBuilder:loadSchematic")
        }), (0, Ak.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, Ak.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Tk("worldBuilder:chooseOneOfYourSchematics")
          }), (0, Ak.jsx)(xk.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, Ak.jsx)(ik.e, {
              schematics: ek,
              onSchematicPicked: kk => {
                Xk(kk.schematicId), Ck()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, Ak.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Tk("worldBuilder:uploadNewSchematic")
          }), (0, Ak.jsx)(yk, {
            onFilePicked: async kk => {
              try {
                await Sk(kk)
              } catch (ek) {
                console.warn("Schematic upload failed", ek)
              } finally {
                Ck()
              }
            }
          })]
        })]
      })
    }
    var Rk = Ck(8741),
      lk = Ck(2391),
      pk = Ck(7495),
      nk = Ck(745);

    function fk(kk) {
      var ek;
      let {
        ownedSchematics: Ck,
        onClose: Xk,
        onChosenEdit: Sk,
        onChosenNew: Tk,
        onChosenDownload: wk
      } = kk;
      const {
        t: Gk
      } = (0, Jk.D)(), [Vk, Yk] = (0, dk.useState)("choose"), [uk, Qk] = (0, dk.useState)(null), [Pk, yk] = (0, dk.useState)(null);
      return (0, Ak.jsxs)(Ak.Fragment, {
        children: [(0, Ak.jsx)(ck.c, {
          role: "heading",
          "aria-level": 1,
          children: Gk("worldBuilder:saveSchematic")
        }), (0, Ak.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Vk && (0, Ak.jsxs)(Ak.Fragment, {
            children: [(0, Ak.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Gk("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, Ak.jsx)(xk.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Ak.jsx)(ik.e, {
                schematics: Ck,
                onSchematicPicked: kk => {
                  Qk(kk.schematicId), yk("existing"), Yk("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, Ak.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Gk("general:otherOptions")
            }), (0, Ak.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, Ak.jsx)(Kk.i, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  yk("new"), Yk("save")
                },
                children: Gk("worldBuilder:saveAsNewSchematic")
              }), (0, Ak.jsx)(Kk.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  yk("file"), Yk("save")
                },
                children: Gk("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Vk && (0, Ak.jsx)(Zk, {
            type: Pk,
            ownedSchematics: Ck,
            onSubmit: (kk, ek, Ck) => {
              "file" === Pk ? wk(ek, kk) : "new" === Pk ? Tk(ek, Ck, kk) : Sk(uk, ek, Ck, kk), Xk()
            },
            onBack: () => {
              Yk("choose")
            },
            prepopName: "existing" === Pk ? null === (ek = Ck.find((kk => kk.schematicId === uk))) || void 0 === ek ? void 0 : ek.name : null
          })]
        })]
      })
    }

    function Zk(kk) {
      let {
        type: ek,
        prepopName: Ck,
        ownedSchematics: Xk,
        onSubmit: Sk,
        onBack: Tk
      } = kk;
      const {
        t: wk
      } = (0, Jk.D)(), [ik, Gk] = (0, dk.useState)(""), [Vk, uk] = (0, dk.useState)(""), [Qk, Pk] = (0, dk.useState)(null), [xk, ck] = (0, dk.useState)(!0), yk = kk => {
        var Sk;
        kk = null !== (Sk = kk) && void 0 !== Sk ? Sk : ik;
        const Tk = (0, nk.kb)(kk, "new" === ek || "existing" === ek && kk !== Ck);
        return Tk ? (Pk(wk(Tk.translationKey, Tk.params)), !1) : "new" === ek && Xk.find((ek => ek.name === kk)) ? (Pk(wk("worldBuilder:schematicAlreadyExists")), !1) : (Pk(null), !0)
      };
      return (0, Ak.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Ak.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: wk("general:name")
        }), (0, Ak.jsx)(lk.c, {
          className: Yk()("SaveSchematicName", {
            Error: Qk
          }),
          forcedText: Ck,
          onValueChange: kk => {
            Gk(kk), yk(kk)
          },
          placeholderText: wk("worldBuilder:schematicNamePlaceholder"),
          maxLength: nk.$
        }), (0, Ak.jsx)("h2", {
          className: Yk()("SaveSchematicError", {
            Hidden: !Qk
          }),
          children: Qk
        }), (0, Ak.jsx)("h2", {
          className: Yk()("SchematicPopupSubtitle", {
            Hidden: "file" === ek
          }),
          children: wk("general:description")
        }), (0, Ak.jsx)(lk.c, {
          className: Yk()("SaveSchematicDescription", {
            Hidden: "file" === ek
          }),
          onValueChange: uk,
          placeholderText: wk("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: nk._,
          useTextarea: !0
        }), (0, Ak.jsxs)("div", {
          className: Yk()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === ek
          }),
          children: [(0, Ak.jsx)(pk.b, {
            checked: xk,
            onChange: kk => {
              ck(kk.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Ak.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: wk("existing" === ek ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === ek && (0, Ak.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: wk("worldBuilder:lobbyCodeWarning")
        }), (0, Ak.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Ak.jsx)(Kk.i, {
            className: "SaveSchematicButton",
            onClick: () => {
              yk() && Sk(xk, ik, Vk)
            },
            children: wk("file" === ek ? "general:download" : "general:save")
          }), (0, Ak.jsx)(Kk.S, {
            className: "SaveSchematicButton",
            onClick: Tk,
            children: wk("general:cancel")
          })]
        })]
      })
    }
    var ak = Ck(2058),
      qk = Ck(1554),
      bk = Ck(1420);
    async function rk(kk) {
      var ek;
      let Ck;
      try {
        const ek = await bk.userContextManager.getCurrentUserContext();
        Ck = await ak.c.makeSocialApiRequest("/social/get-custom-game-live-counts", ek, {
          schematicId: kk
        })
      } catch (Tk) {
        return console.warn("Couldn't count a custom game's players before saving over it", Tk), !0
      }
      if (!((null === (ek = Ck) || void 0 === ek ? void 0 : ek.players) >= 1)) return !0;
      const Xk = function(kk) {
          let {
            lobbies: ek,
            players: Ck
          } = kk;
          return ek > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Ck > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Ck),
        Sk = (0, Jk.r)(qk.e.get().getCurrentLanguageCode(), Xk);
      return !0 === await uk.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: Xk,
        textOpts: {
          title: {
            lobbies: Ck.lobbies.toLocaleString(Sk),
            players: Ck.players.toLocaleString(Sk)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var Mk = Ck(2756),
      jk = Ck(1522),
      Lk = Ck(2501),
      zk = Ck(43188);
    let hk = null;

    function Dk(kk) {
      Mk.gameBridge.send("sendChatMessage", {
        Qw: `//export ${kk}`,
        channelName: null
      })
    }

    function Ek(kk, ek) {
      if ("devDownloadJson" !== kk) ! function(kk, ek) {
        const Ck = jk.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, wk.c)().websocketUrl);
        let Gk = !1;
        const Vk = async (kk, ek) => {
          if (Gk) return;
          Gk = !0;
          const {
            gameNameWithVariation: Xk,
            lobbyName: Sk
          } = (0, wk.c)(), ik = {
            gameNameWithVariation: Xk,
            lobbyName: Sk
          };
          return await (0, bk.postJsonWithMetricsCookiesAndJsonResponse)(`${Ck}/schematic/${kk}`, Tk.n[kk].toBuffer({
            ...ik,
            ...ek
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === kk) {
          let kk = !1;
          ! function(kk) {
            let {
              ownedSchematics: ek,
              onChosenDownload: Ck,
              onChosenEdit: Xk,
              onChosenNew: Sk,
              onClose: Tk
            } = kk;
            uk.NotificationProvider.showCustomPopup({
              body: kk => (0, Ak.jsx)(fk, {
                ownedSchematics: ek,
                onChosenDownload: Ck,
                onChosenEdit: Xk,
                onChosenNew: Sk,
                onClose: kk
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: Tk,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: ek,
            onChosenDownload: (kk, ek) => {
              Vk("download-schematic", {
                name: kk,
                includeLobbyCode: ek
              }).then((ek => {
                let {
                  buffer: {
                    data: Ck
                  }
                } = ek;
                const Sk = Xk.Sd.from(Ck);
                (0, Lk.downloadBlob)(new Blob([Sk], {
                  type: "application/octet-stream"
                }), `${kk}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (kk) return;
              Vk("cancel", {})
            },
            onChosenEdit: (ek, Ck, Xk, Sk) => {
              const Tk = {
                schematicId: ek,
                name: Ck,
                description: Xk,
                includeLobbyCode: Sk
              };
              kk = !0, rk(ek).then((kk => {
                if (kk) Vk("save-to-profile", Tk);
                else {
                  Vk("cancel", {})
                }
              }))
            },
            onChosenNew: (kk, ek, Ck) => {
              Vk("save-to-profile", {
                schematicId: null,
                name: kk,
                description: ek,
                includeLobbyCode: Ck
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === kk) ! function(kk) {
          let {
            ownedSchematics: ek,
            onChosenFile: Ck,
            onChosenPreset: Xk,
            onClose: Sk
          } = kk;
          uk.NotificationProvider.showCustomPopup({
            body: kk => (0, Ak.jsx)(Uk, {
              ownedSchematics: ek,
              onChosenFile: Ck,
              onChosenPreset: Xk,
              onClose: kk
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Sk,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: ek,
          onChosenFile: async kk => {
            const ek = Xk.Sd.from(await kk.arrayBuffer()),
              {
                gameNameWithVariation: Sk,
                lobbyName: ik
              } = (0, wk.c)();
            await (0, bk.postBinaryWithMetricsCookiesAndCustomResponse)(`${Ck}/schematic/upload-schematic`, Tk.n["upload-schematic"].toBuffer({
              gameNameWithVariation: Sk,
              lobbyName: ik,
              schematic: ek
            }), {
              retries: 1
            }, bk.HttpPayloadType.json)
          },
          onChosenPreset: kk => {
            Vk("load-from-profile", {
              schematicId: kk
            })
          },
          onClose: () => {
            Vk("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === kk)(0, ik.g)({
          ownedSchematics: Array.isArray(ek) ? ek : ek.schematics,
          currentWorldSchematicId: Array.isArray(ek) ? null : ek.currentWorldSchematicId,
          onClose: () => {
            Vk("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === kk) {
          var Yk;
          const kk = null !== (Yk = ek.schematic) && void 0 !== Yk ? Yk : ek;
          (0, Rk.j)({
            schematic: kk,
            inSourceWorld: kk.schematicId === ek.currentWorldSchematicId,
            presetGameCategory: (0, zk.l)(),
            onClose: () => {
              Vk("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === kk) {
          var dk;
          if (!Array.isArray(ek) || "string" !== typeof ek[0] || "string" !== typeof ek[1]) return;
          const [kk, Ck] = ek;
          if ((null === (dk = hk) || void 0 === dk ? void 0 : dk.token) === Ck) return void(null !== hk.answer && Dk(hk.answer));
          const Xk = {
            token: Ck,
            answer: null
          };
          hk = Xk, rk(kk).then((kk => {
            Xk.answer = `${kk?Sk.p:Sk.l}${Ck}`, Dk(Xk.answer)
          }))
        } else console.error(`Unknown plugin message type ${kk}`)
      }(kk, ek);
      else {
        const kk = JSON.stringify(ek.data, null, 2);
        (0, Lk.downloadBlob)(new Blob([kk], {
          type: "application/json"
        }), ek.filename)
      }
    }
  },
  8881: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return wk(kk, ek)
    }

    function Sk(kk, ek) {
      return wk(Tk(kk), Tk(ek))
    }

    function Tk(kk) {
      var ek, Ck, Xk, Sk, Tk;
      return {
        textureOverrides: null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {},
        modelOverrides: null !== (Ck = kk.modelOverrides) && void 0 !== Ck ? Ck : {},
        skyBoxes: null !== (Xk = kk.skyBoxes) && void 0 !== Xk ? Xk : {},
        customCss: null !== (Sk = kk.customCss) && void 0 !== Sk ? Sk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Tk = kk.animations) && void 0 !== Tk ? Tk : {}
      }
    }

    function wk(kk, ek) {
      if (kk === ek) return !0;
      if ("object" !== typeof kk || "object" !== typeof ek || null === kk || null === ek || Array.isArray(kk) !== Array.isArray(ek)) return !1;
      const Ck = kk,
        Xk = ek,
        Sk = Object.keys(Ck);
      return Sk.length === Object.keys(Xk).length && Sk.every((kk => Object.prototype.hasOwnProperty.call(Xk, kk) && wk(Ck[kk], Xk[kk])))
    }
    Ck.d(ek, {
      c: () => Sk,
      f: () => Xk
    })
  },
  8875: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      g: () => ik
    });
    var Xk = Ck(3209),
      Sk = Ck(8881);
    let Tk = null;

    function wk(kk) {
      Tk = {
        pack: kk.metaData.id === Xk.d ? null : kk
      }
    }

    function ik(kk) {
      return !(null === Tk || !(0, Sk.f)(Tk.pack, kk)) && (Tk = null, !0)
    }
  },
  8779: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Tk,
      D: () => ik,
      F: () => Vk,
      b: () => wk,
      e: () => Sk,
      f: () => dk,
      h: () => uk,
      i: () => Pk,
      l: () => Gk,
      p: () => Xk,
      t: () => Kk,
      v: () => Qk,
      x: () => Jk
    });
    const Xk = ["public", "unlisted", "private"],
      Sk = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Tk = 20,
      wk = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      ik = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Gk = ["default", "customSchematic"],
      Vk = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Yk = ["survival", "peaceful", "creative"],
      dk = ["default", "flat", "twoDimensions", "skyGrid"],
      uk = ["dayNight", "fallDamage", "survivalGuns"],
      Kk = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function Jk(kk) {
      return dk.includes(kk)
    }
    const Pk = ["global", "perLobby", "none"]
  },
  8813: (kk, ek, Ck) => {
    var Xk = Ck(8818);

    function Sk() {}

    function Tk() {}
    Tk.resetWarningCache = Sk, kk.exports = function() {
      function kk(kk, ek, Ck, Sk, Tk, wk) {
        if (wk !== Xk) {
          var ik = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ik.name = "Invariant Violation", ik
        }
      }

      function ek() {
        return kk
      }
      kk.isRequired = kk;
      var Ck = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: ek,
        element: kk,
        elementType: kk,
        instanceOf: ek,
        node: kk,
        objectOf: ek,
        oneOf: ek,
        oneOfType: ek,
        shape: ek,
        exact: ek,
        checkPropTypes: Tk,
        resetWarningCache: Sk
      };
      return Ck.PropTypes = Ck, Ck
    }
  },
  8807: (kk, ek, Ck) => {
    kk.exports = Ck(8813)()
  },
  8818: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);