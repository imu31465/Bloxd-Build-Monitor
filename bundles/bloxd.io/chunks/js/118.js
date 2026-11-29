export const id = 118;
export const ids = [118];
export const modules = {
  5640: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => hX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1482),
      AX = CX(1479),
      oX = CX(4750),
      iX = CX(148),
      LX = CX(4782),
      cX = CX(4775),
      dX = CX(1373);

    function hX(XX) {
      let {
        game: RX
      } = XX;
      const CX = (0, iX.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fX = (0, LX.f)(RX, CX),
        hX = (0, oX.f)(fX),
        PX = void 0 !== hX.blurhash;
      return (0, dX.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hX.isLoading && !PX && (0, dX.jsx)(AX.c, {
          loaderType: "Secondary"
        }), !hX.failed && (null !== hX.src || PX) && (0, dX.jsx)("div", {
          className: aX()("SchematicImage", cX.j, {
            SchematicImageFadeIn: hX.fadeIn && !PX
          }),
          style: (0, cX.h)(hX),
          children: (0, dX.jsx)(cX.e, {
            image: hX
          })
        }), hX.failed && (0, dX.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dX.jsx)(nX.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  5912: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(5821),
      oX = CX(1479),
      iX = CX(1275),
      LX = CX(4394),
      cX = CX(4522),
      dX = CX(1482),
      hX = CX(4399),
      PX = CX(5915),
      GX = CX(5935),
      NX = CX(1373);

    function eX(XX) {
      let {
        folderName: RX,
        onTexturePackUpdated: aX,
        disabled: eX = !1,
        maxFileSizeMb: bX,
        packOwner: QX
      } = XX;
      const {
        t: TX
      } = (0, iX.E)(), [uX, jX] = (0, fX.useState)(!1), [SX, zX] = (0, fX.useState)(null), [WX, ZX] = (0, fX.useState)(null), JX = (0, fX.useRef)(null);
      async function pX(XX) {
        jX(!0);
        try {
          const RX = await (0, LX.p)(XX);
          if ("customGame" === QX && (0, cX.i)(RX)) return void zX(TX(cX.b));
          if (void 0 !== bX) {
            const XX = JSON.stringify(RX).length / 1048576;
            if (XX > bX) return void zX(TX("customTexturePack:packTooBig", {
              size: XX.toFixed(1),
              max: bX
            }))
          }
          zX(null), ZX(null), aX(RX), JX.current = RX,
            function(XX, RX) {
              const fX = XX.modelOverrides;
              fX && Promise.all([CX.e(234), CX.e(233)]).then((() => CX(35595))).then((CX => {
                let {
                  packDisplayName: aX,
                  refusedPackModels: nX,
                  packModelSummary: AX
                } = CX;
                const oX = aX(XX.metaData);
                RX(AX(oX, nX(oX, fX, !1)))
              })).catch((XX => {
                console.error("Checking the texture pack's models failed:", XX)
              }))
            }(RX, (XX => {
              JX.current === RX && ZX(XX)
            }))
        } catch (RX) {
          if (RX instanceof hX.c) {
            const XX = "customTexturePack:invalidPack" !== RX.translationKey || (0, GX.i)() ? RX.translationKey : "customTexturePack:invalidPackZip";
            zX((0, PX.g)(TX, XX, RX.params))
          } else console.error("Couldn't read the texture pack", RX), zX(TX("customTexturePack:errorTitle"))
        } finally {
          jX(!1)
        }
      }
      const {
        getRootProps: BX,
        getInputProps: VX,
        isDragActive: MX,
        open: UX
      } = (0, AX.b)({
        onDrop: pX,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eX
      });
      return (0, NX.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, NX.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [TX("settingsMenu:customTextureWarning"), ".", (0, NX.jsx)("br", {}), TX("settingsMenu:viewDocumentation"), ":", " ", (0, NX.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), SX && (0, NX.jsxs)("div", {
          className: "CustomTextureError",
          children: [TX("general:error"), ": ", SX]
        }), WX && (0, NX.jsx)("div", {
          className: "CustomTextureError",
          children: WX
        }), (0, NX.jsxs)("div", {
          ...BX({
            className: nX()("CustomTextureFolderUpload", {
              ActiveDrag: MX,
              Disabled: eX
            })
          }),
          children: [(0, NX.jsx)("input", {
            ...VX({
              webkitdirectory: "true"
            })
          }), uX && (0, NX.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, NX.jsx)(oX.c, {})
          }), !uX && !MX && RX && (0, NX.jsxs)(NX.Fragment, {
            children: [(0, NX.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, NX.jsx)(dX.c, {
                name: "folder-image"
              })
            }), (0, NX.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: RX
            })]
          }), !uX && (MX || !RX) && (0, NX.jsxs)(NX.Fragment, {
            children: [(0, NX.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, NX.jsx)(dX.c, {
                name: "up-from-bracket"
              })
            }), (0, NX.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: TX((0, GX.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !uX && (0, NX.jsx)(GX.e, {
            disabled: eX,
            openFolderPicker: UX,
            onFiles: XX => {
              pX(XX)
            }
          })]
        })]
      })
    }
  },
  5935: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      i: () => LX
    });
    var fX = CX(58),
      aX = CX(1590),
      nX = CX(1275),
      AX = CX(104),
      oX = CX(4366),
      iX = CX(1373);

    function LX() {
      return !(0, AX.isMobile)()
    }

    function cX(XX) {
      let {
        disabled: RX,
        openFolderPicker: CX,
        onFiles: AX
      } = XX;
      const {
        t: cX
      } = (0, nX.E)(), dX = (0, fX.useRef)(null);
      return (0, iX.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, iX.jsx)("input", {
          ref: dX,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(XX) {
            const RX = Array.from(XX.target.files);
            XX.target.value = "", AX(RX)
          }
        }), LX() && (0, iX.jsx)(aX.d, {
          disabled: RX,
          onClick: CX,
          children: cX("general:chooseFolder")
        }), (0, iX.jsx)(aX.d, {
          disabled: RX,
          onClick: () => {
            (0, oX.g)(dX.current)
          },
          children: cX("general:chooseZip")
        })]
      })
    }
  },
  5869: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => GX,
      i: () => uX,
      k: () => NX,
      l: () => TX
    });
    var fX = CX(58),
      aX = CX(5878),
      nX = CX(5026),
      AX = CX(1517),
      oX = CX(4226),
      iX = CX(1189),
      LX = CX.n(iX),
      cX = CX(1503),
      dX = CX(1926),
      hX = CX(5903),
      PX = CX(1373);

    function GX(XX) {
      let {
        label: RX,
        onClick: CX,
        checked: fX,
        circleInfoText: aX,
        className: oX,
        disabled: iX,
        note: cX
      } = XX;
      return (0, PX.jsxs)("div", {
        "aria-disabled": iX || void 0,
        "data-pad-focusable": !0,
        className: LX()("SettingBox CheckboxContainer", {
          [oX]: oX,
          SettingBoxDisabled: iX
        }),
        onClick: () => {
          iX || CX(!fX)
        },
        children: [(0, PX.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, PX.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, PX.jsx)(nX.c, {
              className: "SettingsCheckbox",
              checked: fX,
              disabled: iX,
              onChange: () => {}
            })
          }), (0, PX.jsxs)("div", {
            className: "CheckboxText",
            children: [RX, aX && (0, PX.jsx)("span", {
              onClick: XX => XX.stopPropagation(),
              children: (0, PX.jsx)(AX.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aX
              })
            })]
          })]
        }), cX && (0, PX.jsx)("div", {
          className: "SettingNote",
          children: cX
        })]
      })
    }

    function NX(XX) {
      let {
        name: RX,
        onChange: CX,
        min: aX,
        max: nX,
        step: oX,
        initValue: iX,
        circleInfoText: cX,
        format: dX,
        className: hX,
        padStep: GX,
        disabled: NX = !1,
        selectableMax: eX,
        cappedNote: bX,
        note: TX,
        onChangeComplete: uX
      } = XX;
      const [jX, SX] = (0, fX.useState)(iX), zX = (0, fX.useRef)(iX);
      (0, fX.useEffect)((() => {
        zX.current = iX, SX(iX)
      }), [iX]);
      const WX = void 0 !== eX && eX < nX,
        ZX = WX ? {
          "--slider-selectable": (eX - aX) / (nX - aX)
        } : void 0,
        JX = WX && bX ? bX : TX;
      return (0, PX.jsxs)("div", {
        className: LX()("SettingBox SettingsSliderDiv", {
          [hX]: hX,
          SettingBoxDisabled: NX,
          SliderCapped: WX
        }),
        style: ZX,
        children: [(0, PX.jsxs)("div", {
          className: "SliderText",
          children: [`${RX}: ${dX?dX(jX):jX}`, cX && (0, PX.jsx)(AX.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: cX
          })]
        }), (0, PX.jsx)("div", {
          className: "SliderDiv",
          children: (0, PX.jsx)(QX, {
            value: jX,
            min: aX,
            max: nX,
            step: oX,
            onChange: XX => {
              if (WX && XX >= eX && jX === eX) return;
              const RX = WX ? Math.min(XX, eX) : XX;
              zX.current = RX, SX(RX), CX(RX)
            },
            onChangeComplete: uX && (() => {
              uX(zX.current)
            }),
            format: dX,
            padStep: GX,
            disabled: NX
          })
        }), JX && (0, PX.jsx)("div", {
          className: "SettingNote",
          children: JX
        })]
      })
    }
    const eX = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function bX(XX) {
      var RX;
      return (null !== (RX = String(XX).split(".")[1]) && void 0 !== RX ? RX : "").length
    }

    function QX(XX) {
      let {
        value: RX,
        min: CX,
        max: nX,
        step: AX,
        onChange: oX,
        orientation: iX,
        reverse: LX,
        setIsChanging: cX,
        tooltip: dX,
        labels: GX,
        handleLabel: NX,
        format: QX,
        onChangeStart: TX,
        onChangeComplete: uX,
        padStep: jX,
        disabled: SX = !1
      } = XX;
      const zX = (0, fX.useRef)(null),
        WX = (0, fX.useRef)(null);
      (0, fX.useLayoutEffect)((() => {
        var XX, RX, CX;
        const fX = null !== (XX = null === (RX = zX.current) || void 0 === RX ? void 0 : RX.querySelector(".rangeslider")) && void 0 !== XX ? XX : null;
        null === fX || void 0 === fX || fX.setAttribute("data-pad-slider", ""), null === fX || void 0 === fX || fX.setAttribute("data-pad-focusable", ""), null === fX || void 0 === fX || null === (CX = fX.querySelector(".rangeslider__handle")) || void 0 === CX || CX.setAttribute("data-pad-slider-handle", ""), WX.current = fX
      }), []), (0, fX.useLayoutEffect)((() => {
        var XX, RX;
        SX ? null === (XX = WX.current) || void 0 === XX || XX.setAttribute("aria-disabled", "true") : null === (RX = WX.current) || void 0 === RX || RX.removeAttribute("aria-disabled")
      }), [SX]);
      const ZX = Math.max(bX(AX), bX(CX)),
        JX = XX => {
          if (XX >= nX) return nX;
          if (XX <= CX) return CX;
          const RX = Number((Math.round((XX - CX) / AX) * AX + CX).toFixed(ZX));
          return Math.min(nX, Math.max(CX, RX))
        },
        pX = (0, fX.useRef)(uX);
      pX.current = uX, (0, fX.useEffect)((() => {
        const XX = zX.current;
        if (!XX) return;
        const RX = XX => {
          var RX;
          eX.has(XX.key) && (null === (RX = pX.current) || void 0 === RX || RX.call(pX))
        };
        return XX.addEventListener("keyup", RX), () => {
          XX.removeEventListener("keyup", RX)
        }
      }), []);
      const BX = (0, fX.useRef)(!1);
      return (0, hX.e)(WX, {
        adjust: XX => {
          if (SX) return;
          const fX = null !== jX && void 0 !== jX ? jX : Math.max(AX, Math.round((nX - CX) / 20 / AX) * AX),
            aX = JX(RX + XX * fX * (LX ? -1 : 1));
          aX !== RX && (null === TX || void 0 === TX || TX(), oX(aX), null === uX || void 0 === uX || uX())
        },
        setFraction: XX => {
          if (SX) return;
          const fX = JX(CX + (LX ? 1 - XX : XX) * (nX - CX));
          fX !== RX && (BX.current || (BX.current = !0, null === TX || void 0 === TX || TX()), oX(fX))
        },
        endDrag: () => {
          BX.current && (BX.current = !1, null === uX || void 0 === uX || uX())
        }
      }), (0, PX.jsx)("div", {
        ref: zX,
        style: {
          display: "contents"
        },
        children: (0, PX.jsx)(aX.c, {
          value: RX,
          min: CX,
          max: nX,
          step: AX,
          onChange: XX => {
            oX(JX(XX))
          },
          orientation: iX,
          reverse: LX,
          tooltip: dX,
          labels: GX,
          handleLabel: NX,
          format: QX,
          onChangeStart: () => {
            null === TX || void 0 === TX || TX(), null === cX || void 0 === cX || cX(!0)
          },
          onChangeComplete: () => {
            null === cX || void 0 === cX || cX(!1), null === uX || void 0 === uX || uX()
          }
        })
      })
    }
    async function TX() {
      const XX = cX.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await XX.getResult() && (0, dX.reloadBloxd)()
    }

    function uX(XX) {
      let {
        label: RX,
        options: CX,
        value: fX,
        onChange: aX,
        circleInfoText: nX
      } = XX;
      return (0, PX.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, PX.jsxs)("div", {
          className: "SliderText",
          children: [RX, nX && (0, PX.jsx)(AX.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: nX
          })]
        }), (0, PX.jsx)(oX.c, {
          ariaLabel: RX,
          options: CX,
          value: fX,
          onChange: aX
        })]
      })
    }
  },
  5867: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => eX,
      d: () => bX
    });
    var fX = CX(4394),
      aX = CX(2385),
      nX = CX(58),
      AX = CX(1189),
      oX = CX.n(AX),
      iX = CX(1479),
      LX = CX(4389),
      cX = CX(1503),
      dX = CX(5869),
      hX = CX(5912),
      PX = CX(710),
      GX = CX(5941),
      NX = CX(1373);

    function eX(XX) {
      var RX;
      let {
        setApplySettingsCallback: CX
      } = XX;
      const [, AX] = (0, nX.useReducer)((XX => XX + 1), 0), oX = (0, nX.useRef)(!1), iX = (0, nX.useRef)(null);

      function eX(XX, RX) {
        LX.d.setFromJson(XX, "player");
        const fX = LX.d.saveTexturePack();
        if (PX.I) {
          const XX = LX.d.toJson();
          fX.then((RX => {
            RX && (0, GX.c)(XX)
          }))
        } else oX.current ||= RX, iX.current !== LX.d.getId() || LX.d.getId() === aX.m.CUSTOM && oX.current ? CX((() => dX.l)) : CX(null);
        AX()
      }
      async function QX(XX) {
        if (LX.d.getId() !== XX.metaData.id) {
          if (LX.d.getId() === aX.m.CUSTOM && LX.d.getFromFolderName()) {
            const XX = cX.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await XX.getResult()) return
          }
          eX(XX, !1)
        }
      }(0, nX.useEffect)((() => {
        iX.current = LX.d.getId()
      }), []);
      const TX = fX.c,
        uX = [TX, ...Object.values(aX.m).filter((XX => XX !== TX))];
      return (0, NX.jsx)(NX.Fragment, {
        children: (0, NX.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, NX.jsx)("div", {
            className: "TexturePackList",
            children: uX.map((XX => (0, NX.jsx)(bX, {
              id: XX,
              isSelected: XX === LX.d.getId(),
              setSelected: QX
            }, XX)))
          }), LX.d.getId() === aX.m.CUSTOM && (0, NX.jsx)(hX.b, {
            folderName: null !== (RX = LX.d.getFromFolderName()) && void 0 !== RX ? RX : null,
            onTexturePackUpdated: function(XX) {
              eX(XX, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function bX(XX) {
      let {
        id: RX,
        isSelected: CX,
        setSelected: AX,
        disabled: LX = !1
      } = XX;
      const [cX, dX] = (0, nX.useState)(!0), [hX, PX] = (0, nX.useState)(""), [GX, eX] = (0, nX.useState)(""), [bX, QX] = (0, nX.useState)(""), TX = (0, nX.useRef)({});
      return (0, nX.useEffect)((() => {
        (0, fX.o)(RX).then((XX => {
          var RX;
          XX && (TX.current = XX, dX(!1), PX(TX.current.metaData.name), eX(TX.current.metaData.author), QX(null !== (RX = TX.current.metaData.previewImage) && void 0 !== RX ? RX : ""))
        })).catch((XX => {
          console.warn(`Failed to fetch texture pack ${RX}`, XX)
        }))
      }), [RX]), (0, NX.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": LX || void 0,
        className: oX()("TexturePack", {
          Selected: CX,
          Custom: RX === aX.m.CUSTOM,
          Disabled: LX
        }),
        onClick: () => {
          cX || LX || AX(TX.current)
        },
        children: [(0, NX.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: bX ? `url(${bX})` : void 0
          }
        }), cX && (0, NX.jsx)("div", {
          className: "TexturePackName",
          children: (0, NX.jsx)(iX.c, {})
        }), !cX && hX && (0, NX.jsx)("div", {
          className: "TexturePackName",
          children: hX
        }), !cX && GX && (0, NX.jsx)("div", {
          className: "TexturePackAuthor",
          children: GX
        })]
      })
    }
  },
  5915: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      f: () => AX,
      g: () => nX
    });
    var fX = CX(5922);
    const aX = [XX => XX.strict ? "strict" : "nonStrict", XX => XX.program];

    function nX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fX = {};
      for (const aX in CX) fX[aX] = `\0${aX}\0`;
      return XX(RX, fX).replace(/\0(\w+)\0/g, ((XX, RX) => CX[RX]))
    }

    function AX(XX) {
      return null === XX.file ? null : XX.line > 0 ? `${XX.file}:${XX.line}` : XX.file
    }

    function oX(XX) {
      const RX = new Map(XX.map((XX => [iX(XX).join("."), XX])));
      if (0 === RX.size) return [];
      const CX = cX([...RX.values()]);
      return 0 === CX[0].length ? [] : CX
    }

    function iX(XX) {
      return aX.map((RX => RX(XX)))
    }
    const LX = aX.map((XX => new Set(fX.d.map(XX)).size));

    function cX(XX) {
      const RX = aX.map((RX => new Set(XX.map(RX)))),
        CX = RX.reduce(((XX, RX) => XX * RX.size), 1),
        fX = RX.every(((XX, RX) => 1 === XX.size || XX.size === LX[RX]));
      if (CX === XX.length && fX) return [aX.filter(((XX, CX) => 1 === RX[CX].size)).map((RX => RX(XX[0])))];
      let nX = null;
      for (let AX = 0; AX < aX.length; AX++) {
        if (1 === RX[AX].size) continue;
        const CX = dX(XX, aX[AX]).flatMap(cX);
        (null === nX || CX.length < nX.length) && (nX = CX)
      }
      return nX
    }

    function dX(XX, RX) {
      const CX = new Map;
      for (const aX of XX) {
        var fX;
        const XX = RX(aX);
        CX.set(XX, [...null !== (fX = CX.get(XX)) && void 0 !== fX ? fX : [], aX])
      }
      return [...CX.values()]
    }
  },
  5903: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX,
      e: () => AX
    });
    var fX = CX(58);
    const aX = new WeakMap,
      nX = XX => {
        var RX;
        const CX = XX.closest("[data-pad-slider]");
        return CX && null !== (RX = aX.get(CX)) && void 0 !== RX ? RX : null
      },
      AX = (XX, RX) => {
        const CX = (0, fX.useRef)(RX);
        CX.current = RX, (0, fX.useEffect)((() => {
          if (XX.current) return ((XX, RX) => (aX.set(XX, RX), () => {
            aX.get(XX) === RX && aX.delete(XX)
          }))(XX.current, {
            adjust: XX => {
              CX.current.adjust(XX)
            },
            setFraction: XX => {
              CX.current.setFraction(XX)
            },
            endDrag: () => {
              CX.current.endDrag()
            }
          })
        }), [XX])
      }
  },
  5922: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.g,
      d: () => aX,
      e: () => fX.n
    });
    var fX = CX(5929);
    const aX = [!1, !0].flatMap((XX => ["terrain", "liquid", "model"].map((RX => ({
      strict: XX,
      program: RX
    })))))
  },
  5947: (XX, RX, CX) => {
    function fX(XX, RX) {
      return aX(XX, RX)
    }

    function aX(XX, RX) {
      if (XX === RX) return !0;
      if ("object" !== typeof XX || "object" !== typeof RX || null === XX || null === RX || Array.isArray(XX) !== Array.isArray(RX)) return !1;
      const CX = XX,
        fX = RX,
        nX = Object.keys(CX);
      return nX.length === Object.keys(fX).length && nX.every((XX => Object.prototype.hasOwnProperty.call(fX, XX) && aX(CX[XX], fX[XX])))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  5941: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      f: () => oX
    });
    var fX = CX(2385),
      aX = CX(5947);
    let nX = null;

    function AX(XX) {
      nX = {
        pack: XX.metaData.id === fX.e ? null : XX
      }
    }

    function oX(XX) {
      return !(null === nX || !(0, aX.e)(nX.pack, XX)) && (nX = null, !0)
    }
  },
  5929: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => hX,
      d: () => oX,
      e: () => AX,
      g: () => fX,
      i: () => NX,
      j: () => dX,
      n: () => aX,
      q: () => nX,
      u: () => LX,
      y: () => cX
    });
    const fX = 5;

    function aX(XX) {
      return XX === fX
    }

    function nX(XX) {
      return [...XX.features]
    }
    const AX = 262144,
      oX = 256,
      iX = 256;

    function LX(XX) {
      if ("object" !== typeof XX || null === XX || Array.isArray(XX)) return "The pack has no files.";
      const RX = [];
      for (const [CX, fX] of Object.entries(XX)) {
        if ("string" !== typeof fX) return `${CX} isn't text.`;
        RX.push({
          path: CX,
          source: fX
        })
      }
      return RX.sort(((XX, RX) => dX(XX.path, RX.path))),
        function(XX) {
          if (0 === XX.length) return "The pack has no .wgsl files.";
          if (XX.length > oX) return `The pack has more than ${oX} .wgsl files.`;
          const RX = new Set;
          for (const {
              path: CX
            }
            of XX) {
            const XX = PX(CX);
            if (null !== XX) return XX;
            if (RX.has(CX)) return `The pack has two files at ${CX}.`;
            RX.add(CX)
          }
          return hX(XX) > AX ? `The pack's .wgsl files are over ${AX/1024} KB in total.` : null
        }(RX) ?? RX
    }

    function cX(XX) {
      const RX = {};
      for (const CX of XX) RX[CX.path] = CX.source;
      return RX
    }

    function dX(XX, RX) {
      return XX < RX ? -1 : XX > RX ? 1 : 0
    }

    function hX(XX) {
      const RX = new TextEncoder;
      let CX = 0;
      for (const {
          source: fX
        }
        of XX) CX += RX.encode(fX).byteLength;
      return CX
    }

    function PX(XX) {
      if (!XX.toLowerCase().endsWith(".wgsl")) return `${XX} isn't a .wgsl file.`;
      if (XX.length > iX) return `A file path is over ${iX} characters.`;
      if (XX.includes("\\") || /[\u0000-\u001f]/.test(XX)) return `${XX} isn't a valid file path.`;
      return XX.split("/").some((XX => "" === XX || "." === XX || ".." === XX)) ? `${XX} isn't a valid file path.` : null
    }
    const GX = /^(.*)\[rot\[([1-4])$/;

    function NX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const fX = new Map;
      RX.forEach(((XX, RX) => {
        let {
          numAnimStates: CX,
          animStartIdx: aX
        } = XX;
        for (let nX = 1; nX < CX; nX++) fX.set(aX + nX - 1, RX)
      }));
      const aX = Object.entries(XX),
        nX = new Map;
      for (const [NX, eX] of aX) {
        const XX = GX.exec(NX);
        "1" === XX?.[2] && nX.set(XX[1], eX + 1)
      }
      const AX = XX => {
          const RX = GX.exec(XX);
          return RX && nX.has(RX[1]) ? {
            root: RX[1],
            rotation: Number(RX[2]) - 1
          } : null
        },
        oX = new Set(aX.map((XX => {
          let [RX] = XX;
          return AX(RX)?.root ?? RX
        }))),
        iX = (XX, CX) => {
          const fX = XX.replace(/_?0$/, "");
          return (RX[CX]?.numAnimStates ?? 0) > 1 && !oX.has(fX) ? fX : XX
        },
        LX = new Map;
      for (const [GX, NX] of aX) LX.set(NX, iX(AX(GX)?.root ?? GX, NX));
      const cX = aX.reduce(((XX, RX) => {
          let [, CX] = RX;
          return Math.max(XX, CX + 1)
        }), 0),
        dX = Array.from({
          length: cX
        }, ((XX, RX) => ({
          id: RX + 1,
          rotation: 0
        }))),
        hX = new Map,
        PX = new Map;
      for (const [GX, NX] of aX) {
        const XX = AX(GX),
          RX = fX.get(NX);
        if (void 0 !== RX) {
          const CX = LX.get(RX);
          PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "frame"
          }), XX && !PX.has(XX.root) && PX.set(XX.root, {
            name: XX.root,
            texture: CX,
            kind: "frame"
          });
          continue
        }
        const CX = LX.get(NX),
          aX = XX?.root ?? GX;
        if (CX !== aX && PX.set(aX, {
            name: aX,
            texture: CX,
            kind: "frame"
          }), XX) {
          const RX = nX.get(XX.root);
          dX[NX] = {
            id: RX,
            rotation: XX.rotation
          }, hX.set(CX, RX), PX.set(GX, {
            name: GX,
            texture: CX,
            kind: "rotation"
          })
        } else hX.set(CX, NX + 1)
      }
      for (const GX of hX.keys()) PX.delete(GX);
      for (const [GX, NX] of CX) {
        const XX = hX.get(NX);
        void 0 === XX || hX.has(GX) || (hX.set(GX, XX), PX.delete(GX))
      }
      return {
        named: [...hX].sort(((XX, RX) => {
          let [CX] = XX, [fX] = RX;
          return CX < fX ? -1 : CX > fX ? 1 : 0
        })).map((XX => {
          let [RX, CX] = XX;
          return {
            name: RX,
            id: CX
          }
        })),
        aliases: [...PX.values()],
        layers: dX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);