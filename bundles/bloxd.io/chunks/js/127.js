export const id = 127;
export const ids = [127];
export const modules = {
  6604: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1722),
      iF = IF(5310),
      bF = IF(810),
      oF = IF(4338),
      rF = IF(5337),
      GF = IF(1490);

    function kF(FF) {
      let {
        game: cF
      } = FF;
      const IF = (0, bF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        KF = (0, oF.i)(cF, IF),
        kF = (0, iF.f)(KF),
        QF = void 0 !== kF.blurhash;
      return (0, GF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kF.isLoading && !QF && (0, GF.jsx)(uF.b, {
          loaderType: "Secondary"
        }), !kF.failed && (null !== kF.src || QF) && (0, GF.jsx)("div", {
          className: sF()("SchematicImage", rF.j, {
            SchematicImageFadeIn: kF.fadeIn && !QF
          }),
          style: (0, rF.f)(kF),
          children: (0, GF.jsx)(rF.b, {
            image: kF
          })
        }), kF.failed && (0, GF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, GF.jsx)(AF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6748: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(6672),
      iF = IF(1722),
      bF = IF(1393),
      oF = IF(4973),
      rF = IF(5080),
      GF = IF(1625),
      kF = IF(4980),
      QF = IF(6751),
      YF = IF(6758),
      zF = IF(1490);

    function BF(FF) {
      let {
        folderName: cF,
        onTexturePackUpdated: sF,
        disabled: BF = !1,
        maxFileSizeMb: JF,
        packOwner: SF
      } = FF;
      const {
        t: VF
      } = (0, bF.F)(), [tF, RF] = (0, KF.useState)(!1), [pF, fF] = (0, KF.useState)(null), [MF, eF] = (0, KF.useState)(null), DF = (0, KF.useRef)(null);
      async function LF(FF) {
        RF(!0);
        try {
          const cF = await (0, oF.k)(FF);
          if ("customGame" === SF && (0, rF.m)(cF)) return void fF(VF(rF.d));
          if (void 0 !== JF) {
            const FF = JSON.stringify(cF).length / 1048576;
            if (FF > JF) return void fF(VF("customTexturePack:packTooBig", {
              size: FF.toFixed(1),
              max: JF
            }))
          }
          fF(null), eF(null), sF(cF), DF.current = cF,
            function(FF, cF) {
              const KF = FF.modelOverrides;
              KF && Promise.all([IF.e(258), IF.e(257)]).then((() => IF(36675))).then((IF => {
                let {
                  packDisplayName: sF,
                  refusedPackModels: AF,
                  packModelSummary: uF
                } = IF;
                const iF = sF(FF.metaData);
                cF(uF(iF, AF(iF, KF, !1)))
              })).catch((FF => {
                console.error("Checking the texture pack's models failed:", FF)
              }))
            }(cF, (FF => {
              DF.current === cF && eF(FF)
            }))
        } catch (cF) {
          if (cF instanceof kF.e) {
            const FF = "customTexturePack:invalidPack" !== cF.translationKey || (0, YF.d)() ? cF.translationKey : "customTexturePack:invalidPackZip";
            fF((0, QF.j)(VF, FF, cF.params))
          } else console.error("Couldn't read the texture pack", cF), fF(VF("customTexturePack:errorTitle"))
        } finally {
          RF(!1)
        }
      }
      const {
        getRootProps: CF,
        getInputProps: xF,
        isDragActive: aF,
        open: qF
      } = (0, uF.b)({
        onDrop: LF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: BF
      });
      return (0, zF.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, zF.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [VF("settingsMenu:customTextureWarning"), ".", (0, zF.jsx)("br", {}), VF("settingsMenu:viewDocumentation"), ":", " ", (0, zF.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), pF && (0, zF.jsxs)("div", {
          className: "CustomTextureError",
          children: [VF("general:error"), ": ", pF]
        }), MF && (0, zF.jsx)("div", {
          className: "CustomTextureError",
          children: MF
        }), (0, zF.jsxs)("div", {
          ...CF({
            className: AF()("CustomTextureFolderUpload", {
              ActiveDrag: aF,
              Disabled: BF
            })
          }),
          children: [(0, zF.jsx)("input", {
            ...xF({
              webkitdirectory: "true"
            })
          }), tF && (0, zF.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, zF.jsx)(iF.b, {})
          }), !tF && !aF && cF && (0, zF.jsxs)(zF.Fragment, {
            children: [(0, zF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, zF.jsx)(GF.b, {
                name: "folder-image"
              })
            }), (0, zF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: cF
            })]
          }), !tF && (aF || !cF) && (0, zF.jsxs)(zF.Fragment, {
            children: [(0, zF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, zF.jsx)(GF.b, {
                name: "up-from-bracket"
              })
            }), (0, zF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: VF((0, YF.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !tF && (0, zF.jsx)(YF.b, {
            disabled: BF,
            openFolderPicker: qF,
            onFiles: FF => {
              LF(FF)
            }
          })]
        })]
      })
    }
  },
  6758: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => rF,
      d: () => oF
    });
    var KF = IF(83),
      sF = IF(1714),
      AF = IF(1393),
      uF = IF(120),
      iF = IF(4950),
      bF = IF(1490);

    function oF() {
      return !(0, uF.isMobile)()
    }

    function rF(FF) {
      let {
        disabled: cF,
        openFolderPicker: IF,
        onFiles: uF
      } = FF;
      const {
        t: rF
      } = (0, AF.F)(), GF = (0, KF.useRef)(null);
      return (0, bF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, bF.jsx)("input", {
          ref: GF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const cF = Array.from(FF.target.files);
            FF.target.value = "", uF(cF)
          }
        }), oF() && (0, bF.jsx)(sF.e, {
          disabled: cF,
          onClick: IF,
          children: rF("general:chooseFolder")
        }), (0, bF.jsx)(sF.e, {
          disabled: cF,
          onClick: () => {
            (0, iF.e)(GF.current)
          },
          children: rF("general:chooseZip")
        })]
      })
    }
  },
  6714: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => YF,
      g: () => tF,
      h: () => zF,
      i: () => VF
    });
    var KF = IF(83),
      sF = IF(6722),
      AF = IF(5628),
      uF = IF(1600),
      iF = IF(4794),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(1590),
      GF = IF(2029),
      kF = IF(6745),
      QF = IF(1490);

    function YF(FF) {
      let {
        label: cF,
        onClick: IF,
        checked: KF,
        circleInfoText: sF,
        className: iF,
        disabled: bF,
        note: rF
      } = FF;
      return (0, QF.jsxs)("div", {
        "aria-disabled": bF || void 0,
        "data-pad-focusable": !0,
        className: oF()("SettingBox CheckboxContainer", {
          [iF]: iF,
          SettingBoxDisabled: bF
        }),
        onClick: () => {
          bF || IF(!KF)
        },
        children: [(0, QF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, QF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, QF.jsx)(AF.c, {
              className: "SettingsCheckbox",
              checked: KF,
              disabled: bF,
              onChange: () => {}
            })
          }), (0, QF.jsxs)("div", {
            className: "CheckboxText",
            children: [cF, sF && (0, QF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, QF.jsx)(uF.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sF
              })
            })]
          })]
        }), rF && (0, QF.jsx)("div", {
          className: "SettingNote",
          children: rF
        })]
      })
    }

    function zF(FF) {
      let {
        name: cF,
        onChange: IF,
        min: sF,
        max: AF,
        step: iF,
        initValue: bF,
        circleInfoText: rF,
        format: GF,
        className: kF,
        padStep: YF,
        disabled: zF = !1,
        selectableMax: BF,
        cappedNote: JF,
        note: VF,
        onChangeComplete: tF,
        labelAction: RF
      } = FF;
      const [pF, fF] = (0, KF.useState)(bF), MF = (0, KF.useRef)(bF);
      (0, KF.useEffect)((() => {
        MF.current = bF, fF(bF)
      }), [bF]);
      const eF = void 0 !== BF && BF < AF,
        DF = eF ? {
          "--slider-selectable": (BF - sF) / (AF - sF)
        } : void 0,
        LF = eF && JF ? JF : VF,
        CF = (0, QF.jsxs)("div", {
          className: "SliderText",
          children: [`${cF}: ${GF?GF(pF):pF}`, rF && (0, QF.jsx)(uF.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: rF
          })]
        });
      return (0, QF.jsxs)("div", {
        className: oF()("SettingBox SettingsSliderDiv", {
          [kF]: kF,
          SettingBoxDisabled: zF,
          SliderCapped: eF
        }),
        style: DF,
        children: [void 0 === RF && CF, void 0 !== RF && (0, QF.jsxs)("div", {
          className: "SliderHeader",
          children: [CF, RF]
        }), (0, QF.jsx)("div", {
          className: "SliderDiv",
          children: (0, QF.jsx)(SF, {
            value: pF,
            min: sF,
            max: AF,
            step: iF,
            onChange: FF => {
              if (eF && FF >= BF && pF === BF) return;
              const cF = eF ? Math.min(FF, BF) : FF;
              MF.current = cF, fF(cF), IF(cF)
            },
            onChangeComplete: tF && (() => {
              tF(MF.current)
            }),
            format: GF,
            padStep: YF,
            disabled: zF
          })
        }), LF && (0, QF.jsx)("div", {
          className: "SettingNote",
          children: LF
        })]
      })
    }
    const BF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function JF(FF) {
      var cF;
      return (null !== (cF = String(FF).split(".")[1]) && void 0 !== cF ? cF : "").length
    }

    function SF(FF) {
      let {
        value: cF,
        min: IF,
        max: AF,
        step: uF,
        onChange: iF,
        orientation: bF,
        reverse: oF,
        setIsChanging: rF,
        tooltip: GF,
        labels: YF,
        handleLabel: zF,
        format: SF,
        onChangeStart: VF,
        onChangeComplete: tF,
        padStep: RF,
        disabled: pF = !1
      } = FF;
      const fF = (0, KF.useRef)(null),
        MF = (0, KF.useRef)(null);
      (0, KF.useLayoutEffect)((() => {
        var FF, cF, IF;
        const KF = null !== (FF = null === (cF = fF.current) || void 0 === cF ? void 0 : cF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === KF || void 0 === KF || KF.setAttribute("data-pad-slider", ""), null === KF || void 0 === KF || KF.setAttribute("data-pad-focusable", ""), null === KF || void 0 === KF || null === (IF = KF.querySelector(".rangeslider__handle")) || void 0 === IF || IF.setAttribute("data-pad-slider-handle", ""), MF.current = KF
      }), []), (0, KF.useLayoutEffect)((() => {
        var FF, cF;
        pF ? null === (FF = MF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (cF = MF.current) || void 0 === cF || cF.removeAttribute("aria-disabled")
      }), [pF]);
      const eF = Math.max(JF(uF), JF(IF)),
        DF = FF => {
          if (FF >= AF) return AF;
          if (FF <= IF) return IF;
          const cF = Number((Math.round((FF - IF) / uF) * uF + IF).toFixed(eF));
          return Math.min(AF, Math.max(IF, cF))
        },
        LF = (0, KF.useRef)(tF);
      LF.current = tF, (0, KF.useEffect)((() => {
        const FF = fF.current;
        if (!FF) return;
        const cF = FF => {
          var cF;
          BF.has(FF.key) && (null === (cF = LF.current) || void 0 === cF || cF.call(LF))
        };
        return FF.addEventListener("keyup", cF), () => {
          FF.removeEventListener("keyup", cF)
        }
      }), []);
      const CF = (0, KF.useRef)(null),
        xF = (0, KF.useRef)((() => {}));
      xF.current = () => {
        null === rF || void 0 === rF || rF(!1), null === tF || void 0 === tF || tF()
      }, (0, KF.useLayoutEffect)((() => {
        const FF = CF.current,
          cF = fF.current;
        let IF = !1;
        const KF = () => {
            FF.state.active && FF.handleEnd()
          },
          sF = FF => {
            IF = Array.from(FF.touches).some((FF => FF.target instanceof Node && cF.contains(FF.target))), "touchcancel" !== FF.type || IF || KF()
          },
          AF = () => {
            IF || document.hasFocus() || KF()
          },
          uF = FF => {
            IF || FF.buttons !== 1 << [0, 2, 1][FF.button] || KF()
          };
        return cF.addEventListener("touchstart", sF, !0), cF.addEventListener("touchend", sF, !0), cF.addEventListener("touchcancel", sF, !0), window.addEventListener("blur", AF), document.addEventListener("mousedown", uF, !0), () => {
          cF.removeEventListener("touchstart", sF, !0), cF.removeEventListener("touchend", sF, !0), cF.removeEventListener("touchcancel", sF, !0), window.removeEventListener("blur", AF), document.removeEventListener("mousedown", uF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && xF.current()
        }
      }), []);
      const aF = (0, KF.useRef)(!1);
      return (0, kF.g)(MF, {
        adjust: FF => {
          if (pF) return;
          const KF = null !== RF && void 0 !== RF ? RF : Math.max(uF, Math.round((AF - IF) / 20 / uF) * uF),
            sF = DF(cF + FF * KF * (oF ? -1 : 1));
          sF !== cF && (null === VF || void 0 === VF || VF(), iF(sF), null === tF || void 0 === tF || tF())
        },
        setFraction: FF => {
          if (pF) return;
          const KF = DF(IF + (oF ? 1 - FF : FF) * (AF - IF));
          KF !== cF && (aF.current || (aF.current = !0, null === VF || void 0 === VF || VF()), iF(KF))
        },
        endDrag: () => {
          aF.current && (aF.current = !1, null === tF || void 0 === tF || tF())
        }
      }), (0, QF.jsx)("div", {
        ref: fF,
        style: {
          display: "contents"
        },
        children: (0, QF.jsx)(sF.e, {
          ref: CF,
          value: cF,
          min: IF,
          max: AF,
          step: uF,
          onChange: (FF, cF) => {
            if ("keydown" !== cF.type) {
              if ("mousemove" === cF.type && 0 === cF.buttons) return void CF.current.handleEnd();
              if (CF.current.state.limit <= 0) return
            }
            iF(DF(FF))
          },
          orientation: bF,
          reverse: oF,
          tooltip: GF,
          labels: YF,
          handleLabel: zF,
          format: SF,
          onChangeStart: () => {
            null === VF || void 0 === VF || VF(), null === rF || void 0 === rF || rF(!0)
          },
          onChangeComplete: () => {
            xF.current()
          }
        })
      })
    }
    async function VF() {
      const FF = rF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await FF.getResult() && (0, GF.reloadBloxd)()
    }

    function tF(FF) {
      let {
        label: cF,
        options: IF,
        value: KF,
        onChange: sF,
        circleInfoText: AF
      } = FF;
      return (0, QF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, QF.jsxs)("div", {
          className: "SliderText",
          children: [cF, AF && (0, QF.jsx)(uF.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AF
          })]
        }), (0, QF.jsx)(iF.e, {
          ariaLabel: cF,
          options: IF,
          value: KF,
          onChange: sF
        })]
      })
    }
  },
  6706: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => BF,
      d: () => JF
    });
    var KF = IF(4973),
      sF = IF(2639),
      AF = IF(83),
      uF = IF(1294),
      iF = IF.n(uF),
      bF = IF(1722),
      oF = IF(4970),
      rF = IF(1590),
      GF = IF(6714),
      kF = IF(6748),
      QF = IF(1032),
      YF = IF(6764),
      zF = IF(1490);

    function BF(FF) {
      var cF;
      let {
        setApplySettingsCallback: IF
      } = FF;
      const [, uF] = (0, AF.useReducer)((FF => FF + 1), 0), iF = (0, AF.useRef)(!1), bF = (0, AF.useRef)(null);

      function BF(FF, cF) {
        oF.b.setFromJson(FF, "player");
        const KF = oF.b.saveTexturePack();
        if (QF.D) {
          const FF = oF.b.toJson();
          KF.then((cF => {
            cF && (0, YF.e)(FF)
          }))
        } else iF.current ||= cF, bF.current !== oF.b.getId() || oF.b.getId() === sF.o.CUSTOM && iF.current ? IF((() => GF.i)) : IF(null);
        uF()
      }
      async function SF(FF) {
        if (oF.b.getId() !== FF.metaData.id) {
          if (oF.b.getId() === sF.o.CUSTOM && oF.b.getFromFolderName()) {
            const FF = rF.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await FF.getResult()) return
          }
          BF(FF, !1)
        }
      }(0, AF.useEffect)((() => {
        bF.current = oF.b.getId()
      }), []);
      const VF = KF.b,
        tF = [VF, ...Object.values(sF.o).filter((FF => FF !== VF))];
      return (0, zF.jsx)(zF.Fragment, {
        children: (0, zF.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, zF.jsx)("div", {
            className: "TexturePackList",
            children: tF.map((FF => (0, zF.jsx)(JF, {
              id: FF,
              isSelected: FF === oF.b.getId(),
              setSelected: SF
            }, FF)))
          }), oF.b.getId() === sF.o.CUSTOM && (0, zF.jsx)(kF.e, {
            folderName: null !== (cF = oF.b.getFromFolderName()) && void 0 !== cF ? cF : null,
            onTexturePackUpdated: function(FF) {
              BF(FF, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function JF(FF) {
      let {
        id: cF,
        isSelected: IF,
        setSelected: uF,
        disabled: oF = !1
      } = FF;
      const [rF, GF] = (0, AF.useState)(!0), [kF, QF] = (0, AF.useState)(""), [YF, BF] = (0, AF.useState)(""), [JF, SF] = (0, AF.useState)(""), VF = (0, AF.useRef)({});
      return (0, AF.useEffect)((() => {
        (0, KF.j)(cF).then((FF => {
          var cF;
          FF && (VF.current = FF, GF(!1), QF(VF.current.metaData.name), BF(VF.current.metaData.author), SF(null !== (cF = VF.current.metaData.previewImage) && void 0 !== cF ? cF : ""))
        })).catch((FF => {
          console.warn(`Failed to fetch texture pack ${cF}`, FF)
        }))
      }), [cF]), (0, zF.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": oF || void 0,
        className: iF()("TexturePack", {
          Selected: IF,
          Custom: cF === sF.o.CUSTOM,
          Disabled: oF
        }),
        onClick: () => {
          rF || oF || uF(VF.current)
        },
        children: [(0, zF.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: JF ? `url(${JF})` : void 0
          }
        }), rF && (0, zF.jsx)("div", {
          className: "TexturePackName",
          children: (0, zF.jsx)(bF.b, {})
        }), !rF && kF && (0, zF.jsx)("div", {
          className: "TexturePackName",
          children: kF
        }), !rF && YF && (0, zF.jsx)("div", {
          className: "TexturePackAuthor",
          children: YF
        })]
      })
    }
  },
  6751: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => uF,
      j: () => AF
    });
    var KF = IF(4443);
    const sF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function AF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const KF = {};
      for (const sF in IF) KF[sF] = `\0${sF}\0`;
      return FF(cF, KF).replace(/\0(\w+)\0/g, ((FF, cF) => IF[cF]))
    }

    function uF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function iF(FF) {
      const cF = new Map(FF.map((FF => [bF(FF).join("."), FF])));
      if (0 === cF.size) return [];
      const IF = rF([...cF.values()]);
      return 0 === IF[0].length ? [] : IF
    }

    function bF(FF) {
      return sF.map((cF => cF(FF)))
    }
    const oF = sF.map((FF => new Set(KF.h.map(FF)).size));

    function rF(FF) {
      const cF = sF.map((cF => new Set(FF.map(cF)))),
        IF = cF.reduce(((FF, cF) => FF * cF.size), 1),
        KF = cF.every(((FF, cF) => 1 === FF.size || FF.size === oF[cF]));
      if (IF === FF.length && KF) return [sF.filter(((FF, IF) => 1 === cF[IF].size)).map((cF => cF(FF[0])))];
      let AF = null;
      for (let uF = 0; uF < sF.length; uF++) {
        if (1 === cF[uF].size) continue;
        const IF = GF(FF, sF[uF]).flatMap(rF);
        (null === AF || IF.length < AF.length) && (AF = IF)
      }
      return AF
    }

    function GF(FF, cF) {
      const IF = new Map;
      for (const sF of FF) {
        var KF;
        const FF = cF(sF);
        IF.set(FF, [...null !== (KF = IF.get(FF)) && void 0 !== KF ? KF : [], sF])
      }
      return [...IF.values()]
    }
  },
  6745: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      g: () => uF
    });
    var KF = IF(83);
    const sF = new WeakMap,
      AF = FF => {
        var cF;
        const IF = FF.closest("[data-pad-slider]");
        return IF && null !== (cF = sF.get(IF)) && void 0 !== cF ? cF : null
      },
      uF = (FF, cF) => {
        const IF = (0, KF.useRef)(cF);
        IF.current = cF, (0, KF.useEffect)((() => {
          if (FF.current) return ((FF, cF) => (sF.set(FF, cF), () => {
            sF.get(FF) === cF && sF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              IF.current.adjust(FF)
            },
            setFraction: FF => {
              IF.current.setFraction(FF)
            },
            endDrag: () => {
              IF.current.endDrag()
            }
          })
        }), [FF])
      }
  },
  6771: (FF, cF, IF) => {
    function KF(FF, cF) {
      return uF(FF, cF)
    }

    function sF(FF, cF) {
      return uF(AF(FF), AF(cF))
    }

    function AF(FF) {
      var cF, IF, KF, sF, AF;
      return {
        textureOverrides: null !== (cF = FF.textureOverrides) && void 0 !== cF ? cF : {},
        modelOverrides: null !== (IF = FF.modelOverrides) && void 0 !== IF ? IF : {},
        skyBoxes: null !== (KF = FF.skyBoxes) && void 0 !== KF ? KF : {},
        customCss: null !== (sF = FF.customCss) && void 0 !== sF ? sF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (AF = FF.animations) && void 0 !== AF ? AF : {}
      }
    }

    function uF(FF, cF) {
      if (FF === cF) return !0;
      if ("object" !== typeof FF || "object" !== typeof cF || null === FF || null === cF || Array.isArray(FF) !== Array.isArray(cF)) return !1;
      const IF = FF,
        KF = cF,
        sF = Object.keys(IF);
      return sF.length === Object.keys(KF).length && sF.every((FF => Object.prototype.hasOwnProperty.call(KF, FF) && uF(IF[FF], KF[FF])))
    }
    IF.d(cF, {
      d: () => sF,
      h: () => KF
    })
  },
  6764: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      g: () => iF
    });
    var KF = IF(2639),
      sF = IF(6771);
    let AF = null;

    function uF(FF) {
      AF = {
        pack: FF.metaData.id === KF.d ? null : FF
      }
    }

    function iF(FF) {
      return !(null === AF || !(0, sF.h)(AF.pack, FF)) && (AF = null, !0)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);