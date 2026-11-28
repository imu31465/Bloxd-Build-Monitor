export const id = 118;
export const ids = [118];
export const modules = {
  5787: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1409),
      WJ = cJ(1400),
      PJ = cJ(4847),
      xJ = cJ(119),
      FJ = cJ(4875),
      iJ = cJ(4869),
      hJ = cJ(1317);

    function SJ(JJ) {
      let {
        game: ZJ
      } = JJ;
      const cJ = (0, xJ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        eJ = (0, FJ.c)(ZJ, cJ),
        SJ = (0, PJ.d)(eJ),
        RJ = void 0 !== SJ.blurhash;
      return (0, hJ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SJ.isLoading && !RJ && (0, hJ.jsx)(WJ.d, {
          loaderType: "Secondary"
        }), !SJ.failed && (null !== SJ.src || RJ) && (0, hJ.jsx)("div", {
          className: sJ()("SchematicImage", iJ.d, {
            SchematicImageFadeIn: SJ.fadeIn && !RJ
          }),
          style: (0, iJ.c)(SJ),
          children: (0, hJ.jsx)(iJ.b, {
            image: SJ
          })
        }), SJ.failed && (0, hJ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hJ.jsx)(nJ.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6032: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(5965),
      PJ = cJ(1400),
      xJ = cJ(1201),
      FJ = cJ(4473),
      iJ = cJ(4599),
      hJ = cJ(1409),
      SJ = cJ(4477),
      RJ = cJ(6036),
      CJ = cJ(6048),
      tJ = cJ(1317);

    function gJ(JJ) {
      let {
        folderName: ZJ,
        onTexturePackUpdated: sJ,
        disabled: gJ = !1,
        maxFileSizeMb: pJ,
        packOwner: qJ
      } = JJ;
      const {
        t: jJ
      } = (0, xJ.y)(), [IJ, wJ] = (0, eJ.useState)(!1), [LJ, AJ] = (0, eJ.useState)(null), [bJ, EJ] = (0, eJ.useState)(null), HJ = (0, eJ.useRef)(null);
      async function aJ(JJ) {
        wJ(!0);
        try {
          const ZJ = await (0, FJ.s)(JJ);
          if ("customGame" === qJ && (0, iJ.k)(ZJ)) return void AJ(jJ(iJ.b));
          if (void 0 !== pJ) {
            const JJ = JSON.stringify(ZJ).length / 1048576;
            if (JJ > pJ) return void AJ(jJ("customTexturePack:packTooBig", {
              size: JJ.toFixed(1),
              max: pJ
            }))
          }
          AJ(null), EJ(null), sJ(ZJ), HJ.current = ZJ,
            function(JJ, ZJ) {
              const eJ = JJ.modelOverrides;
              eJ && Promise.all([cJ.e(234), cJ.e(233)]).then((() => cJ(35553))).then((cJ => {
                let {
                  packDisplayName: sJ,
                  refusedPackModels: nJ,
                  packModelSummary: WJ
                } = cJ;
                const PJ = sJ(JJ.metaData);
                ZJ(WJ(PJ, nJ(PJ, eJ, !1)))
              })).catch((JJ => {
                console.error("Checking the texture pack's models failed:", JJ)
              }))
            }(ZJ, (JJ => {
              HJ.current === ZJ && EJ(JJ)
            }))
        } catch (ZJ) {
          if (ZJ instanceof SJ.d) {
            const JJ = "customTexturePack:invalidPack" !== ZJ.translationKey || (0, CJ.e)() ? ZJ.translationKey : "customTexturePack:invalidPackZip";
            AJ((0, RJ.g)(jJ, JJ, ZJ.params))
          } else console.error("Couldn't read the texture pack", ZJ), AJ(jJ("customTexturePack:errorTitle"))
        } finally {
          wJ(!1)
        }
      }
      const {
        getRootProps: vJ,
        getInputProps: zJ,
        isDragActive: QJ,
        open: VJ
      } = (0, WJ.e)({
        onDrop: aJ,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: gJ
      });
      return (0, tJ.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, tJ.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [jJ("settingsMenu:customTextureWarning"), ".", (0, tJ.jsx)("br", {}), jJ("settingsMenu:viewDocumentation"), ":", " ", (0, tJ.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), LJ && (0, tJ.jsxs)("div", {
          className: "CustomTextureError",
          children: [jJ("general:error"), ": ", LJ]
        }), bJ && (0, tJ.jsx)("div", {
          className: "CustomTextureError",
          children: bJ
        }), (0, tJ.jsxs)("div", {
          ...vJ({
            className: nJ()("CustomTextureFolderUpload", {
              ActiveDrag: QJ,
              Disabled: gJ
            })
          }),
          children: [(0, tJ.jsx)("input", {
            ...zJ({
              webkitdirectory: "true"
            })
          }), IJ && (0, tJ.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, tJ.jsx)(PJ.d, {})
          }), !IJ && !QJ && ZJ && (0, tJ.jsxs)(tJ.Fragment, {
            children: [(0, tJ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, tJ.jsx)(hJ.e, {
                name: "folder-image"
              })
            }), (0, tJ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ZJ
            })]
          }), !IJ && (QJ || !ZJ) && (0, tJ.jsxs)(tJ.Fragment, {
            children: [(0, tJ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, tJ.jsx)(hJ.e, {
                name: "up-from-bracket"
              })
            }), (0, tJ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: jJ((0, CJ.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !IJ && (0, tJ.jsx)(CJ.b, {
            disabled: gJ,
            openFolderPicker: VJ,
            onFiles: JJ => {
              aJ(JJ)
            }
          })]
        })]
      })
    }
  },
  6048: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => iJ,
      e: () => FJ
    });
    var eJ = cJ(45),
      sJ = cJ(1536),
      nJ = cJ(1201),
      WJ = cJ(80),
      PJ = cJ(4438),
      xJ = cJ(1317);

    function FJ() {
      return !(0, WJ.isMobile)()
    }

    function iJ(JJ) {
      let {
        disabled: ZJ,
        openFolderPicker: cJ,
        onFiles: WJ
      } = JJ;
      const {
        t: iJ
      } = (0, nJ.y)(), hJ = (0, eJ.useRef)(null);
      return (0, xJ.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, xJ.jsx)("input", {
          ref: hJ,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(JJ) {
            const ZJ = Array.from(JJ.target.files);
            JJ.target.value = "", WJ(ZJ)
          }
        }), FJ() && (0, xJ.jsx)(sJ.e, {
          disabled: ZJ,
          onClick: cJ,
          children: iJ("general:chooseFolder")
        }), (0, xJ.jsx)(sJ.e, {
          disabled: ZJ,
          onClick: () => {
            (0, PJ.f)(hJ.current)
          },
          children: iJ("general:chooseZip")
        })]
      })
    }
  },
  6009: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ,
      c: () => IJ,
      f: () => tJ,
      h: () => jJ
    });
    var eJ = cJ(45),
      sJ = cJ(6012),
      nJ = cJ(5128),
      WJ = cJ(1440),
      PJ = cJ(4317),
      xJ = cJ(1116),
      FJ = cJ.n(xJ),
      iJ = cJ(1427),
      hJ = cJ(1880),
      SJ = cJ(6030),
      RJ = cJ(1317);

    function CJ(JJ) {
      let {
        label: ZJ,
        onClick: cJ,
        checked: eJ,
        circleInfoText: sJ,
        className: PJ,
        disabled: xJ,
        note: iJ
      } = JJ;
      return (0, RJ.jsxs)("div", {
        "aria-disabled": xJ || void 0,
        "data-pad-focusable": !0,
        className: FJ()("SettingBox CheckboxContainer", {
          [PJ]: PJ,
          SettingBoxDisabled: xJ
        }),
        onClick: () => {
          xJ || cJ(!eJ)
        },
        children: [(0, RJ.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, RJ.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, RJ.jsx)(nJ.b, {
              className: "SettingsCheckbox",
              checked: eJ,
              disabled: xJ,
              onChange: () => {}
            })
          }), (0, RJ.jsxs)("div", {
            className: "CheckboxText",
            children: [ZJ, sJ && (0, RJ.jsx)("span", {
              onClick: JJ => JJ.stopPropagation(),
              children: (0, RJ.jsx)(WJ.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sJ
              })
            })]
          })]
        }), iJ && (0, RJ.jsx)("div", {
          className: "SettingNote",
          children: iJ
        })]
      })
    }

    function tJ(JJ) {
      let {
        name: ZJ,
        onChange: cJ,
        min: sJ,
        max: nJ,
        step: PJ,
        initValue: xJ,
        circleInfoText: iJ,
        format: hJ,
        className: SJ,
        padStep: CJ,
        disabled: tJ = !1,
        selectableMax: gJ,
        cappedNote: pJ,
        note: jJ,
        onChangeComplete: IJ
      } = JJ;
      const [wJ, LJ] = (0, eJ.useState)(xJ), AJ = (0, eJ.useRef)(xJ);
      (0, eJ.useEffect)((() => {
        AJ.current = xJ, LJ(xJ)
      }), [xJ]);
      const bJ = void 0 !== gJ && gJ < nJ,
        EJ = bJ ? {
          "--slider-selectable": (gJ - sJ) / (nJ - sJ)
        } : void 0,
        HJ = bJ && pJ ? pJ : jJ;
      return (0, RJ.jsxs)("div", {
        className: FJ()("SettingBox SettingsSliderDiv", {
          [SJ]: SJ,
          SettingBoxDisabled: tJ,
          SliderCapped: bJ
        }),
        style: EJ,
        children: [(0, RJ.jsxs)("div", {
          className: "SliderText",
          children: [`${ZJ}: ${hJ?hJ(wJ):wJ}`, iJ && (0, RJ.jsx)(WJ.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: iJ
          })]
        }), (0, RJ.jsx)("div", {
          className: "SliderDiv",
          children: (0, RJ.jsx)(qJ, {
            value: wJ,
            min: sJ,
            max: nJ,
            step: PJ,
            onChange: JJ => {
              if (bJ && JJ >= gJ && wJ === gJ) return;
              const ZJ = bJ ? Math.min(JJ, gJ) : JJ;
              AJ.current = ZJ, LJ(ZJ), cJ(ZJ)
            },
            onChangeComplete: IJ && (() => {
              IJ(AJ.current)
            }),
            format: hJ,
            padStep: CJ,
            disabled: tJ
          })
        }), HJ && (0, RJ.jsx)("div", {
          className: "SettingNote",
          children: HJ
        })]
      })
    }
    const gJ = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function pJ(JJ) {
      var ZJ;
      return (null !== (ZJ = String(JJ).split(".")[1]) && void 0 !== ZJ ? ZJ : "").length
    }

    function qJ(JJ) {
      let {
        value: ZJ,
        min: cJ,
        max: nJ,
        step: WJ,
        onChange: PJ,
        orientation: xJ,
        reverse: FJ,
        setIsChanging: iJ,
        tooltip: hJ,
        labels: CJ,
        handleLabel: tJ,
        format: qJ,
        onChangeStart: jJ,
        onChangeComplete: IJ,
        padStep: wJ,
        disabled: LJ = !1
      } = JJ;
      const AJ = (0, eJ.useRef)(null),
        bJ = (0, eJ.useRef)(null);
      (0, eJ.useLayoutEffect)((() => {
        var JJ, ZJ, cJ;
        const eJ = null !== (JJ = null === (ZJ = AJ.current) || void 0 === ZJ ? void 0 : ZJ.querySelector(".rangeslider")) && void 0 !== JJ ? JJ : null;
        null === eJ || void 0 === eJ || eJ.setAttribute("data-pad-slider", ""), null === eJ || void 0 === eJ || eJ.setAttribute("data-pad-focusable", ""), null === eJ || void 0 === eJ || null === (cJ = eJ.querySelector(".rangeslider__handle")) || void 0 === cJ || cJ.setAttribute("data-pad-slider-handle", ""), bJ.current = eJ
      }), []), (0, eJ.useLayoutEffect)((() => {
        var JJ, ZJ;
        LJ ? null === (JJ = bJ.current) || void 0 === JJ || JJ.setAttribute("aria-disabled", "true") : null === (ZJ = bJ.current) || void 0 === ZJ || ZJ.removeAttribute("aria-disabled")
      }), [LJ]);
      const EJ = Math.max(pJ(WJ), pJ(cJ)),
        HJ = JJ => {
          if (JJ >= nJ) return nJ;
          if (JJ <= cJ) return cJ;
          const ZJ = Number((Math.round((JJ - cJ) / WJ) * WJ + cJ).toFixed(EJ));
          return Math.min(nJ, Math.max(cJ, ZJ))
        },
        aJ = (0, eJ.useRef)(IJ);
      aJ.current = IJ, (0, eJ.useEffect)((() => {
        const JJ = AJ.current;
        if (!JJ) return;
        const ZJ = JJ => {
          var ZJ;
          gJ.has(JJ.key) && (null === (ZJ = aJ.current) || void 0 === ZJ || ZJ.call(aJ))
        };
        return JJ.addEventListener("keyup", ZJ), () => {
          JJ.removeEventListener("keyup", ZJ)
        }
      }), []);
      const vJ = (0, eJ.useRef)(!1);
      return (0, SJ.i)(bJ, {
        adjust: JJ => {
          if (LJ) return;
          const eJ = null !== wJ && void 0 !== wJ ? wJ : Math.max(WJ, Math.round((nJ - cJ) / 20 / WJ) * WJ),
            sJ = HJ(ZJ + JJ * eJ * (FJ ? -1 : 1));
          sJ !== ZJ && (null === jJ || void 0 === jJ || jJ(), PJ(sJ), null === IJ || void 0 === IJ || IJ())
        },
        setFraction: JJ => {
          if (LJ) return;
          const eJ = HJ(cJ + (FJ ? 1 - JJ : JJ) * (nJ - cJ));
          eJ !== ZJ && (vJ.current || (vJ.current = !0, null === jJ || void 0 === jJ || jJ()), PJ(eJ))
        },
        endDrag: () => {
          vJ.current && (vJ.current = !1, null === IJ || void 0 === IJ || IJ())
        }
      }), (0, RJ.jsx)("div", {
        ref: AJ,
        style: {
          display: "contents"
        },
        children: (0, RJ.jsx)(sJ.b, {
          value: ZJ,
          min: cJ,
          max: nJ,
          step: WJ,
          onChange: JJ => {
            PJ(HJ(JJ))
          },
          orientation: xJ,
          reverse: FJ,
          tooltip: hJ,
          labels: CJ,
          handleLabel: tJ,
          format: qJ,
          onChangeStart: () => {
            null === jJ || void 0 === jJ || jJ(), null === iJ || void 0 === iJ || iJ(!0)
          },
          onChangeComplete: () => {
            null === iJ || void 0 === iJ || iJ(!1), null === IJ || void 0 === IJ || IJ()
          }
        })
      })
    }
    async function jJ() {
      const JJ = iJ.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await JJ.getResult() && (0, hJ.reloadBloxd)()
    }

    function IJ(JJ) {
      let {
        label: ZJ,
        options: cJ,
        value: eJ,
        onChange: sJ,
        circleInfoText: nJ
      } = JJ;
      return (0, RJ.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, RJ.jsxs)("div", {
          className: "SliderText",
          children: [ZJ, nJ && (0, RJ.jsx)(WJ.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nJ
          })]
        }), (0, RJ.jsx)(PJ.c, {
          ariaLabel: ZJ,
          options: cJ,
          value: eJ,
          onChange: sJ
        })]
      })
    }
  },
  6001: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => gJ,
      f: () => pJ
    });
    var eJ = cJ(4473),
      sJ = cJ(2333),
      nJ = cJ(45),
      WJ = cJ(1116),
      PJ = cJ.n(WJ),
      xJ = cJ(1400),
      FJ = cJ(4468),
      iJ = cJ(1427),
      hJ = cJ(6009),
      SJ = cJ(6032),
      RJ = cJ(676),
      CJ = cJ(6054),
      tJ = cJ(1317);

    function gJ(JJ) {
      var ZJ;
      let {
        setApplySettingsCallback: cJ
      } = JJ;
      const [, WJ] = (0, nJ.useReducer)((JJ => JJ + 1), 0), PJ = (0, nJ.useRef)(!1), xJ = (0, nJ.useRef)(null);

      function gJ(JJ, ZJ) {
        FJ.e.setFromJson(JJ, "player");
        const eJ = FJ.e.saveTexturePack();
        if (RJ.E) {
          const JJ = FJ.e.toJson();
          eJ.then((ZJ => {
            ZJ && (0, CJ.e)(JJ)
          }))
        } else PJ.current ||= ZJ, xJ.current !== FJ.e.getId() || FJ.e.getId() === sJ.r.CUSTOM && PJ.current ? cJ((() => hJ.h)) : cJ(null);
        WJ()
      }
      async function qJ(JJ) {
        if (FJ.e.getId() !== JJ.metaData.id) {
          if (FJ.e.getId() === sJ.r.CUSTOM && FJ.e.getFromFolderName()) {
            const JJ = iJ.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await JJ.getResult()) return
          }
          gJ(JJ, !1)
        }
      }(0, nJ.useEffect)((() => {
        xJ.current = FJ.e.getId()
      }), []);
      const jJ = eJ.d,
        IJ = [jJ, ...Object.values(sJ.r).filter((JJ => JJ !== jJ))];
      return (0, tJ.jsx)(tJ.Fragment, {
        children: (0, tJ.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, tJ.jsx)("div", {
            className: "TexturePackList",
            children: IJ.map((JJ => (0, tJ.jsx)(pJ, {
              id: JJ,
              isSelected: JJ === FJ.e.getId(),
              setSelected: qJ
            }, JJ)))
          }), FJ.e.getId() === sJ.r.CUSTOM && (0, tJ.jsx)(SJ.e, {
            folderName: null !== (ZJ = FJ.e.getFromFolderName()) && void 0 !== ZJ ? ZJ : null,
            onTexturePackUpdated: function(JJ) {
              gJ(JJ, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function pJ(JJ) {
      let {
        id: ZJ,
        isSelected: cJ,
        setSelected: WJ,
        disabled: FJ = !1
      } = JJ;
      const [iJ, hJ] = (0, nJ.useState)(!0), [SJ, RJ] = (0, nJ.useState)(""), [CJ, gJ] = (0, nJ.useState)(""), [pJ, qJ] = (0, nJ.useState)(""), jJ = (0, nJ.useRef)({});
      return (0, nJ.useEffect)((() => {
        (0, eJ.q)(ZJ).then((JJ => {
          var ZJ;
          JJ && (jJ.current = JJ, hJ(!1), RJ(jJ.current.metaData.name), gJ(jJ.current.metaData.author), qJ(null !== (ZJ = jJ.current.metaData.previewImage) && void 0 !== ZJ ? ZJ : ""))
        })).catch((JJ => {
          console.warn(`Failed to fetch texture pack ${ZJ}`, JJ)
        }))
      }), [ZJ]), (0, tJ.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": FJ || void 0,
        className: PJ()("TexturePack", {
          Selected: cJ,
          Custom: ZJ === sJ.r.CUSTOM,
          Disabled: FJ
        }),
        onClick: () => {
          iJ || FJ || WJ(jJ.current)
        },
        children: [(0, tJ.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: pJ ? `url(${pJ})` : void 0
          }
        }), iJ && (0, tJ.jsx)("div", {
          className: "TexturePackName",
          children: (0, tJ.jsx)(xJ.d, {})
        }), !iJ && SJ && (0, tJ.jsx)("div", {
          className: "TexturePackName",
          children: SJ
        }), !iJ && CJ && (0, tJ.jsx)("div", {
          className: "TexturePackAuthor",
          children: CJ
        })]
      })
    }
  },
  6036: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      e: () => WJ,
      g: () => nJ
    });
    var eJ = cJ(6039);
    const sJ = [JJ => JJ.strict ? "strict" : "nonStrict", JJ => JJ.program];

    function nJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const eJ = {};
      for (const sJ in cJ) eJ[sJ] = `\0${sJ}\0`;
      return JJ(ZJ, eJ).replace(/\0(\w+)\0/g, ((JJ, ZJ) => cJ[ZJ]))
    }

    function WJ(JJ) {
      return null === JJ.file ? null : JJ.line > 0 ? `${JJ.file}:${JJ.line}` : JJ.file
    }

    function PJ(JJ) {
      const ZJ = new Map(JJ.map((JJ => [xJ(JJ).join("."), JJ])));
      if (0 === ZJ.size) return [];
      const cJ = iJ([...ZJ.values()]);
      return 0 === cJ[0].length ? [] : cJ
    }

    function xJ(JJ) {
      return sJ.map((ZJ => ZJ(JJ)))
    }
    const FJ = sJ.map((JJ => new Set(eJ.e.map(JJ)).size));

    function iJ(JJ) {
      const ZJ = sJ.map((ZJ => new Set(JJ.map(ZJ)))),
        cJ = ZJ.reduce(((JJ, ZJ) => JJ * ZJ.size), 1),
        eJ = ZJ.every(((JJ, ZJ) => 1 === JJ.size || JJ.size === FJ[ZJ]));
      if (cJ === JJ.length && eJ) return [sJ.filter(((JJ, cJ) => 1 === ZJ[cJ].size)).map((ZJ => ZJ(JJ[0])))];
      let nJ = null;
      for (let WJ = 0; WJ < sJ.length; WJ++) {
        if (1 === ZJ[WJ].size) continue;
        const cJ = hJ(JJ, sJ[WJ]).flatMap(iJ);
        (null === nJ || cJ.length < nJ.length) && (nJ = cJ)
      }
      return nJ
    }

    function hJ(JJ, ZJ) {
      const cJ = new Map;
      for (const sJ of JJ) {
        var eJ;
        const JJ = ZJ(sJ);
        cJ.set(JJ, [...null !== (eJ = cJ.get(JJ)) && void 0 !== eJ ? eJ : [], sJ])
      }
      return [...cJ.values()]
    }
  },
  6030: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      i: () => WJ
    });
    var eJ = cJ(45);
    const sJ = new WeakMap,
      nJ = JJ => {
        var ZJ;
        const cJ = JJ.closest("[data-pad-slider]");
        return cJ && null !== (ZJ = sJ.get(cJ)) && void 0 !== ZJ ? ZJ : null
      },
      WJ = (JJ, ZJ) => {
        const cJ = (0, eJ.useRef)(ZJ);
        cJ.current = ZJ, (0, eJ.useEffect)((() => {
          if (JJ.current) return ((JJ, ZJ) => (sJ.set(JJ, ZJ), () => {
            sJ.get(JJ) === ZJ && sJ.delete(JJ)
          }))(JJ.current, {
            adjust: JJ => {
              cJ.current.adjust(JJ)
            },
            setFraction: JJ => {
              cJ.current.setFraction(JJ)
            },
            endDrag: () => {
              cJ.current.endDrag()
            }
          })
        }), [JJ])
      }
  },
  6039: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.j,
      e: () => sJ,
      g: () => eJ.n
    });
    var eJ = cJ(6045);
    const sJ = [!1, !0].flatMap((JJ => ["terrain", "liquid", "model"].map((ZJ => ({
      strict: JJ,
      program: ZJ
    })))))
  },
  6056: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return sJ(JJ, ZJ)
    }

    function sJ(JJ, ZJ) {
      if (JJ === ZJ) return !0;
      if ("object" !== typeof JJ || "object" !== typeof ZJ || null === JJ || null === ZJ || Array.isArray(JJ) !== Array.isArray(ZJ)) return !1;
      const cJ = JJ,
        eJ = ZJ,
        nJ = Object.keys(cJ);
      return nJ.length === Object.keys(eJ).length && nJ.every((JJ => Object.prototype.hasOwnProperty.call(eJ, JJ) && sJ(cJ[JJ], eJ[JJ])))
    }
    cJ.d(ZJ, {
      d: () => eJ
    })
  },
  6054: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      h: () => PJ
    });
    var eJ = cJ(2333),
      sJ = cJ(6056);
    let nJ = null;

    function WJ(JJ) {
      nJ = {
        pack: JJ.metaData.id === eJ.c ? null : JJ
      }
    }

    function PJ(JJ) {
      return !(null === nJ || !(0, sJ.d)(nJ.pack, JJ)) && (nJ = null, !0)
    }
  },
  6045: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => WJ,
      j: () => eJ,
      k: () => tJ,
      l: () => hJ,
      n: () => sJ,
      o: () => nJ,
      q: () => FJ,
      r: () => iJ,
      t: () => SJ
    });
    const eJ = 5;

    function sJ(JJ) {
      return JJ === eJ
    }

    function nJ(JJ) {
      return [...JJ.features]
    }
    const WJ = 262144,
      PJ = 256,
      xJ = 256;

    function FJ(JJ) {
      if ("object" !== typeof JJ || null === JJ || Array.isArray(JJ)) return "The pack has no files.";
      const ZJ = [];
      for (const [cJ, eJ] of Object.entries(JJ)) {
        if ("string" !== typeof eJ) return `${cJ} isn't text.`;
        ZJ.push({
          path: cJ,
          source: eJ
        })
      }
      return ZJ.sort(((JJ, ZJ) => hJ(JJ.path, ZJ.path))),
        function(JJ) {
          if (0 === JJ.length) return "The pack has no .wgsl files.";
          if (JJ.length > PJ) return `The pack has more than ${PJ} .wgsl files.`;
          const ZJ = new Set;
          for (const {
              path: cJ
            }
            of JJ) {
            const JJ = RJ(cJ);
            if (null !== JJ) return JJ;
            if (ZJ.has(cJ)) return `The pack has two files at ${cJ}.`;
            ZJ.add(cJ)
          }
          return SJ(JJ) > WJ ? `The pack's .wgsl files are over ${WJ/1024} KB in total.` : null
        }(ZJ) ?? ZJ
    }

    function iJ(JJ) {
      const ZJ = {};
      for (const cJ of JJ) ZJ[cJ.path] = cJ.source;
      return ZJ
    }

    function hJ(JJ, ZJ) {
      return JJ < ZJ ? -1 : JJ > ZJ ? 1 : 0
    }

    function SJ(JJ) {
      const ZJ = new TextEncoder;
      let cJ = 0;
      for (const {
          source: eJ
        }
        of JJ) cJ += ZJ.encode(eJ).byteLength;
      return cJ
    }

    function RJ(JJ) {
      if (!JJ.toLowerCase().endsWith(".wgsl")) return `${JJ} isn't a .wgsl file.`;
      if (JJ.length > xJ) return `A file path is over ${xJ} characters.`;
      if (JJ.includes("\\") || /[\u0000-\u001f]/.test(JJ)) return `${JJ} isn't a valid file path.`;
      return JJ.split("/").some((JJ => "" === JJ || "." === JJ || ".." === JJ)) ? `${JJ} isn't a valid file path.` : null
    }
    const CJ = /^(.*)\[rot\[([1-4])$/;

    function tJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const eJ = new Map;
      ZJ.forEach(((JJ, ZJ) => {
        let {
          numAnimStates: cJ,
          animStartIdx: sJ
        } = JJ;
        for (let nJ = 1; nJ < cJ; nJ++) eJ.set(sJ + nJ - 1, ZJ)
      }));
      const sJ = Object.entries(JJ),
        nJ = new Map;
      for (const [tJ, gJ] of sJ) {
        const JJ = CJ.exec(tJ);
        "1" === JJ?.[2] && nJ.set(JJ[1], gJ + 1)
      }
      const WJ = JJ => {
          const ZJ = CJ.exec(JJ);
          return ZJ && nJ.has(ZJ[1]) ? {
            root: ZJ[1],
            rotation: Number(ZJ[2]) - 1
          } : null
        },
        PJ = new Set(sJ.map((JJ => {
          let [ZJ] = JJ;
          return WJ(ZJ)?.root ?? ZJ
        }))),
        xJ = (JJ, cJ) => {
          const eJ = JJ.replace(/_?0$/, "");
          return (ZJ[cJ]?.numAnimStates ?? 0) > 1 && !PJ.has(eJ) ? eJ : JJ
        },
        FJ = new Map;
      for (const [CJ, tJ] of sJ) FJ.set(tJ, xJ(WJ(CJ)?.root ?? CJ, tJ));
      const iJ = sJ.reduce(((JJ, ZJ) => {
          let [, cJ] = ZJ;
          return Math.max(JJ, cJ + 1)
        }), 0),
        hJ = Array.from({
          length: iJ
        }, ((JJ, ZJ) => ({
          id: ZJ + 1,
          rotation: 0
        }))),
        SJ = new Map,
        RJ = new Map;
      for (const [CJ, tJ] of sJ) {
        const JJ = WJ(CJ),
          ZJ = eJ.get(tJ);
        if (void 0 !== ZJ) {
          const cJ = FJ.get(ZJ);
          RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "frame"
          }), JJ && !RJ.has(JJ.root) && RJ.set(JJ.root, {
            name: JJ.root,
            texture: cJ,
            kind: "frame"
          });
          continue
        }
        const cJ = FJ.get(tJ),
          sJ = JJ?.root ?? CJ;
        if (cJ !== sJ && RJ.set(sJ, {
            name: sJ,
            texture: cJ,
            kind: "frame"
          }), JJ) {
          const ZJ = nJ.get(JJ.root);
          hJ[tJ] = {
            id: ZJ,
            rotation: JJ.rotation
          }, SJ.set(cJ, ZJ), RJ.set(CJ, {
            name: CJ,
            texture: cJ,
            kind: "rotation"
          })
        } else SJ.set(cJ, tJ + 1)
      }
      for (const CJ of SJ.keys()) RJ.delete(CJ);
      for (const [CJ, tJ] of cJ) {
        const JJ = SJ.get(tJ);
        void 0 === JJ || SJ.has(CJ) || (SJ.set(CJ, JJ), RJ.delete(CJ))
      }
      return {
        named: [...SJ].sort(((JJ, ZJ) => {
          let [cJ] = JJ, [eJ] = ZJ;
          return cJ < eJ ? -1 : cJ > eJ ? 1 : 0
        })).map((JJ => {
          let [ZJ, cJ] = JJ;
          return {
            name: ZJ,
            id: cJ
          }
        })),
        aliases: [...RJ.values()],
        layers: hJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);