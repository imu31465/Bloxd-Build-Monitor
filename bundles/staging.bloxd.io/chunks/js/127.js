export const id = 127;
export const ids = [127];
export const modules = {
  6513: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1811),
      nU = FU(5548),
      NU = FU(147),
      dU = FU(4473),
      AU = FU(5575),
      oU = FU(1548);

    function WU(UU) {
      let {
        game: uU
      } = UU;
      const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tU = (0, dU.f)(uU, FU),
        WU = (0, nU.g)(tU),
        KU = void 0 !== WU.blurhash;
      return (0, oU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
          loaderType: "Secondary"
        }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
          className: aU()("SchematicImage", AU.f, {
            SchematicImageFadeIn: WU.fadeIn && !KU
          }),
          style: (0, AU.d)(WU),
          children: (0, oU.jsx)(AU.c, {
            image: WU
          })
        }), WU.failed && (0, oU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oU.jsx)(gU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6650: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => eU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(6583),
      nU = FU(1811),
      NU = FU(1424),
      dU = FU(5147),
      AU = FU(5307),
      oU = FU(1712),
      WU = FU(5154),
      KU = FU(6653),
      xU = FU(6655),
      LU = FU(1548);

    function eU(UU) {
      let {
        folderName: uU,
        onTexturePackUpdated: aU,
        disabled: eU = !1,
        maxFileSizeMb: bU,
        packOwner: qU
      } = UU;
      const {
        t: CU
      } = (0, NU.C)(), [vU, iU] = (0, tU.useState)(!1), [sU, GU] = (0, tU.useState)(null), [PU, hU] = (0, tU.useState)(null), EU = (0, tU.useRef)(null);
      async function yU(UU) {
        iU(!0);
        try {
          const uU = await (0, dU.p)(UU);
          if ("customGame" === qU && (0, AU.j)(uU)) return void GU(CU(AU.d));
          if (void 0 !== bU) {
            const UU = JSON.stringify(uU).length / 1048576;
            if (UU > bU) return void GU(CU("customTexturePack:packTooBig", {
              size: UU.toFixed(1),
              max: bU
            }))
          }
          GU(null), hU(null), aU(uU), EU.current = uU,
            function(UU, uU) {
              const tU = UU.modelOverrides;
              tU && Promise.all([FU.e(258), FU.e(257)]).then((() => FU(36964))).then((FU => {
                let {
                  packDisplayName: aU,
                  refusedPackModels: gU,
                  packModelSummary: pU
                } = FU;
                const nU = aU(UU.metaData);
                uU(pU(nU, gU(nU, tU, !1)))
              })).catch((UU => {
                console.error("Checking the texture pack's models failed:", UU)
              }))
            }(uU, (UU => {
              EU.current === uU && hU(UU)
            }))
        } catch (uU) {
          if (uU instanceof WU.d) {
            const UU = "customTexturePack:invalidPack" !== uU.translationKey || (0, xU.g)() ? uU.translationKey : "customTexturePack:invalidPackZip";
            GU((0, KU.j)(CU, UU, uU.params))
          } else console.error("Couldn't read the texture pack", uU), GU(CU("customTexturePack:errorTitle"))
        } finally {
          iU(!1)
        }
      }
      const {
        getRootProps: cU,
        getInputProps: zU,
        isDragActive: JU,
        open: SU
      } = (0, pU.e)({
        onDrop: yU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eU
      });
      return (0, LU.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, LU.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [CU("settingsMenu:customTextureWarning"), ".", (0, LU.jsx)("br", {}), CU("settingsMenu:viewDocumentation"), ":", " ", (0, LU.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), sU && (0, LU.jsxs)("div", {
          className: "CustomTextureError",
          children: [CU("general:error"), ": ", sU]
        }), PU && (0, LU.jsx)("div", {
          className: "CustomTextureError",
          children: PU
        }), (0, LU.jsxs)("div", {
          ...cU({
            className: gU()("CustomTextureFolderUpload", {
              ActiveDrag: JU,
              Disabled: eU
            })
          }),
          children: [(0, LU.jsx)("input", {
            ...zU({
              webkitdirectory: "true"
            })
          }), vU && (0, LU.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, LU.jsx)(nU.d, {})
          }), !vU && !JU && uU && (0, LU.jsxs)(LU.Fragment, {
            children: [(0, LU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, LU.jsx)(oU.c, {
                name: "folder-image"
              })
            }), (0, LU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: uU
            })]
          }), !vU && (JU || !uU) && (0, LU.jsxs)(LU.Fragment, {
            children: [(0, LU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, LU.jsx)(oU.c, {
                name: "up-from-bracket"
              })
            }), (0, LU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: CU((0, xU.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !vU && (0, LU.jsx)(xU.e, {
            disabled: eU,
            openFolderPicker: SU,
            onFiles: UU => {
              yU(UU)
            }
          })]
        })]
      })
    }
  },
  6655: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      g: () => dU
    });
    var tU = FU(55),
      aU = FU(1796),
      gU = FU(1424),
      pU = FU(101),
      nU = FU(5112),
      NU = FU(1548);

    function dU() {
      return !(0, pU.isMobile)()
    }

    function AU(UU) {
      let {
        disabled: uU,
        openFolderPicker: FU,
        onFiles: pU
      } = UU;
      const {
        t: AU
      } = (0, gU.C)(), oU = (0, tU.useRef)(null);
      return (0, NU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, NU.jsx)("input", {
          ref: oU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const uU = Array.from(UU.target.files);
            UU.target.value = "", pU(uU)
          }
        }), dU() && (0, NU.jsx)(aU.f, {
          disabled: uU,
          onClick: FU,
          children: AU("general:chooseFolder")
        }), (0, NU.jsx)(aU.f, {
          disabled: uU,
          onClick: () => {
            (0, nU.d)(oU.current)
          },
          children: AU("general:chooseZip")
        })]
      })
    }
  },
  6617: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => xU,
      d: () => vU,
      g: () => LU,
      k: () => CU
    });
    var tU = FU(55),
      aU = FU(6621),
      gU = FU(5834),
      pU = FU(1679),
      nU = FU(4961),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(1667),
      oU = FU(2155),
      WU = FU(6641),
      KU = FU(1548);

    function xU(UU) {
      let {
        label: uU,
        onClick: FU,
        checked: tU,
        circleInfoText: aU,
        className: nU,
        disabled: NU,
        note: AU
      } = UU;
      return (0, KU.jsxs)("div", {
        "aria-disabled": NU || void 0,
        "data-pad-focusable": !0,
        className: dU()("SettingBox CheckboxContainer", {
          [nU]: nU,
          SettingBoxDisabled: NU
        }),
        onClick: () => {
          NU || FU(!tU)
        },
        children: [(0, KU.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, KU.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, KU.jsx)(gU.d, {
              className: "SettingsCheckbox",
              checked: tU,
              disabled: NU,
              onChange: () => {}
            })
          }), (0, KU.jsxs)("div", {
            className: "CheckboxText",
            children: [uU, aU && (0, KU.jsx)("span", {
              onClick: UU => UU.stopPropagation(),
              children: (0, KU.jsx)(pU.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aU
              })
            })]
          })]
        }), AU && (0, KU.jsx)("div", {
          className: "SettingNote",
          children: AU
        })]
      })
    }

    function LU(UU) {
      let {
        name: uU,
        onChange: FU,
        min: aU,
        max: gU,
        step: nU,
        initValue: NU,
        circleInfoText: AU,
        format: oU,
        className: WU,
        padStep: xU,
        disabled: LU = !1,
        selectableMax: eU,
        cappedNote: bU,
        note: CU,
        onChangeComplete: vU,
        labelAction: iU
      } = UU;
      const [sU, GU] = (0, tU.useState)(NU), PU = (0, tU.useRef)(NU);
      (0, tU.useEffect)((() => {
        PU.current = NU, GU(NU)
      }), [NU]);
      const hU = void 0 !== eU && eU < gU,
        EU = hU ? {
          "--slider-selectable": (eU - aU) / (gU - aU)
        } : void 0,
        yU = hU && bU ? bU : CU,
        cU = (0, KU.jsxs)("div", {
          className: "SliderText",
          children: [`${uU}: ${oU?oU(sU):sU}`, AU && (0, KU.jsx)(pU.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: AU
          })]
        });
      return (0, KU.jsxs)("div", {
        className: dU()("SettingBox SettingsSliderDiv", {
          [WU]: WU,
          SettingBoxDisabled: LU,
          SliderCapped: hU
        }),
        style: EU,
        children: [void 0 === iU && cU, void 0 !== iU && (0, KU.jsxs)("div", {
          className: "SliderHeader",
          children: [cU, iU]
        }), (0, KU.jsx)("div", {
          className: "SliderDiv",
          children: (0, KU.jsx)(qU, {
            value: sU,
            min: aU,
            max: gU,
            step: nU,
            onChange: UU => {
              if (hU && UU >= eU && sU === eU) return;
              const uU = hU ? Math.min(UU, eU) : UU;
              PU.current = uU, GU(uU), FU(uU)
            },
            onChangeComplete: vU && (() => {
              vU(PU.current)
            }),
            format: oU,
            padStep: xU,
            disabled: LU
          })
        }), yU && (0, KU.jsx)("div", {
          className: "SettingNote",
          children: yU
        })]
      })
    }
    const eU = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function bU(UU) {
      var uU;
      return (null !== (uU = String(UU).split(".")[1]) && void 0 !== uU ? uU : "").length
    }

    function qU(UU) {
      let {
        value: uU,
        min: FU,
        max: gU,
        step: pU,
        onChange: nU,
        orientation: NU,
        reverse: dU,
        setIsChanging: AU,
        tooltip: oU,
        labels: xU,
        handleLabel: LU,
        format: qU,
        onChangeStart: CU,
        onChangeComplete: vU,
        padStep: iU,
        disabled: sU = !1
      } = UU;
      const GU = (0, tU.useRef)(null),
        PU = (0, tU.useRef)(null);
      (0, tU.useLayoutEffect)((() => {
        var UU, uU, FU;
        const tU = null !== (UU = null === (uU = GU.current) || void 0 === uU ? void 0 : uU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
        null === tU || void 0 === tU || tU.setAttribute("data-pad-slider", ""), null === tU || void 0 === tU || tU.setAttribute("data-pad-focusable", ""), null === tU || void 0 === tU || null === (FU = tU.querySelector(".rangeslider__handle")) || void 0 === FU || FU.setAttribute("data-pad-slider-handle", ""), PU.current = tU
      }), []), (0, tU.useLayoutEffect)((() => {
        var UU, uU;
        sU ? null === (UU = PU.current) || void 0 === UU || UU.setAttribute("aria-disabled", "true") : null === (uU = PU.current) || void 0 === uU || uU.removeAttribute("aria-disabled")
      }), [sU]);
      const hU = Math.max(bU(pU), bU(FU)),
        EU = UU => {
          if (UU >= gU) return gU;
          if (UU <= FU) return FU;
          const uU = Number((Math.round((UU - FU) / pU) * pU + FU).toFixed(hU));
          return Math.min(gU, Math.max(FU, uU))
        },
        yU = (0, tU.useRef)(vU);
      yU.current = vU, (0, tU.useEffect)((() => {
        const UU = GU.current;
        if (!UU) return;
        const uU = UU => {
          var uU;
          eU.has(UU.key) && (null === (uU = yU.current) || void 0 === uU || uU.call(yU))
        };
        return UU.addEventListener("keyup", uU), () => {
          UU.removeEventListener("keyup", uU)
        }
      }), []);
      const cU = (0, tU.useRef)(null),
        zU = (0, tU.useRef)((() => {}));
      zU.current = () => {
        null === AU || void 0 === AU || AU(!1), null === vU || void 0 === vU || vU()
      }, (0, tU.useLayoutEffect)((() => {
        const UU = cU.current,
          uU = GU.current;
        let FU = !1;
        const tU = () => {
            UU.state.active && UU.handleEnd()
          },
          aU = UU => {
            FU = Array.from(UU.touches).some((UU => UU.target instanceof Node && uU.contains(UU.target))), "touchcancel" !== UU.type || FU || tU()
          },
          gU = () => {
            FU || document.hasFocus() || tU()
          },
          pU = UU => {
            FU || UU.buttons !== 1 << [0, 2, 1][UU.button] || tU()
          };
        return uU.addEventListener("touchstart", aU, !0), uU.addEventListener("touchend", aU, !0), uU.addEventListener("touchcancel", aU, !0), window.addEventListener("blur", gU), document.addEventListener("mousedown", pU, !0), () => {
          uU.removeEventListener("touchstart", aU, !0), uU.removeEventListener("touchend", aU, !0), uU.removeEventListener("touchcancel", aU, !0), window.removeEventListener("blur", gU), document.removeEventListener("mousedown", pU, !0), document.removeEventListener("mousemove", UU.handleDrag), document.removeEventListener("mouseup", UU.handleEnd), UU.state.active && zU.current()
        }
      }), []);
      const JU = (0, tU.useRef)(!1);
      return (0, WU.f)(PU, {
        adjust: UU => {
          if (sU) return;
          const tU = null !== iU && void 0 !== iU ? iU : Math.max(pU, Math.round((gU - FU) / 20 / pU) * pU),
            aU = EU(uU + UU * tU * (dU ? -1 : 1));
          aU !== uU && (null === CU || void 0 === CU || CU(), nU(aU), null === vU || void 0 === vU || vU())
        },
        setFraction: UU => {
          if (sU) return;
          const tU = EU(FU + (dU ? 1 - UU : UU) * (gU - FU));
          tU !== uU && (JU.current || (JU.current = !0, null === CU || void 0 === CU || CU()), nU(tU))
        },
        endDrag: () => {
          JU.current && (JU.current = !1, null === vU || void 0 === vU || vU())
        }
      }), (0, KU.jsx)("div", {
        ref: GU,
        style: {
          display: "contents"
        },
        children: (0, KU.jsx)(aU.e, {
          ref: cU,
          value: uU,
          min: FU,
          max: gU,
          step: pU,
          onChange: (UU, uU) => {
            if ("keydown" !== uU.type) {
              if ("mousemove" === uU.type && 0 === uU.buttons) return void cU.current.handleEnd();
              if (cU.current.state.limit <= 0) return
            }
            nU(EU(UU))
          },
          orientation: NU,
          reverse: dU,
          tooltip: oU,
          labels: xU,
          handleLabel: LU,
          format: qU,
          onChangeStart: () => {
            null === CU || void 0 === CU || CU(), null === AU || void 0 === AU || AU(!0)
          },
          onChangeComplete: () => {
            zU.current()
          }
        })
      })
    }
    async function CU() {
      const UU = AU.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await UU.getResult() && (0, oU.reloadBloxd)()
    }

    function vU(UU) {
      let {
        label: uU,
        options: FU,
        value: tU,
        onChange: aU,
        circleInfoText: gU
      } = UU;
      return (0, KU.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, KU.jsxs)("div", {
          className: "SliderText",
          children: [uU, gU && (0, KU.jsx)(pU.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: gU
          })]
        }), (0, KU.jsx)(nU.b, {
          ariaLabel: uU,
          options: FU,
          value: tU,
          onChange: aU
        })]
      })
    }
  },
  6615: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => eU,
      g: () => bU
    });
    var tU = FU(5147),
      aU = FU(2769),
      gU = FU(55),
      pU = FU(1331),
      nU = FU.n(pU),
      NU = FU(1811),
      dU = FU(5144),
      AU = FU(1667),
      oU = FU(6617),
      WU = FU(6650),
      KU = FU(755),
      xU = FU(6661),
      LU = FU(1548);

    function eU(UU) {
      var uU;
      let {
        setApplySettingsCallback: FU
      } = UU;
      const [, pU] = (0, gU.useReducer)((UU => UU + 1), 0), nU = (0, gU.useRef)(!1), NU = (0, gU.useRef)(null);

      function eU(UU, uU) {
        dU.e.setFromJson(UU, "player");
        const tU = dU.e.saveTexturePack();
        if (KU.H) {
          const UU = dU.e.toJson();
          tU.then((uU => {
            uU && (0, xU.e)(UU)
          }))
        } else nU.current ||= uU, NU.current !== dU.e.getId() || dU.e.getId() === aU.o.CUSTOM && nU.current ? FU((() => oU.k)) : FU(null);
        pU()
      }
      async function qU(UU) {
        if (dU.e.getId() !== UU.metaData.id) {
          if (dU.e.getId() === aU.o.CUSTOM && dU.e.getFromFolderName()) {
            const UU = AU.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await UU.getResult()) return
          }
          eU(UU, !1)
        }
      }(0, gU.useEffect)((() => {
        NU.current = dU.e.getId()
      }), []);
      const CU = tU.c,
        vU = [CU, ...Object.values(aU.o).filter((UU => UU !== CU))];
      return (0, LU.jsx)(LU.Fragment, {
        children: (0, LU.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, LU.jsx)("div", {
            className: "TexturePackList",
            children: vU.map((UU => (0, LU.jsx)(bU, {
              id: UU,
              isSelected: UU === dU.e.getId(),
              setSelected: qU
            }, UU)))
          }), dU.e.getId() === aU.o.CUSTOM && (0, LU.jsx)(WU.b, {
            folderName: null !== (uU = dU.e.getFromFolderName()) && void 0 !== uU ? uU : null,
            onTexturePackUpdated: function(UU) {
              eU(UU, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function bU(UU) {
      let {
        id: uU,
        isSelected: FU,
        setSelected: pU,
        disabled: dU = !1
      } = UU;
      const [AU, oU] = (0, gU.useState)(!0), [WU, KU] = (0, gU.useState)(""), [xU, eU] = (0, gU.useState)(""), [bU, qU] = (0, gU.useState)(""), CU = (0, gU.useRef)({});
      return (0, gU.useEffect)((() => {
        (0, tU.n)(uU).then((UU => {
          var uU;
          UU && (CU.current = UU, oU(!1), KU(CU.current.metaData.name), eU(CU.current.metaData.author), qU(null !== (uU = CU.current.metaData.previewImage) && void 0 !== uU ? uU : ""))
        })).catch((UU => {
          console.warn(`Failed to fetch texture pack ${uU}`, UU)
        }))
      }), [uU]), (0, LU.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": dU || void 0,
        className: nU()("TexturePack", {
          Selected: FU,
          Custom: uU === aU.o.CUSTOM,
          Disabled: dU
        }),
        onClick: () => {
          AU || dU || pU(CU.current)
        },
        children: [(0, LU.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: bU ? `url(${bU})` : void 0
          }
        }), AU && (0, LU.jsx)("div", {
          className: "TexturePackName",
          children: (0, LU.jsx)(NU.d, {})
        }), !AU && WU && (0, LU.jsx)("div", {
          className: "TexturePackName",
          children: WU
        }), !AU && xU && (0, LU.jsx)("div", {
          className: "TexturePackAuthor",
          children: xU
        })]
      })
    }
  },
  6653: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => pU,
      j: () => gU
    });
    var tU = FU(4600);
    const aU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function gU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tU = {};
      for (const aU in FU) tU[aU] = `\0${aU}\0`;
      return UU(uU, tU).replace(/\0(\w+)\0/g, ((UU, uU) => FU[uU]))
    }

    function pU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function nU(UU) {
      const uU = new Map(UU.map((UU => [NU(UU).join("."), UU])));
      if (0 === uU.size) return [];
      const FU = AU([...uU.values()]);
      return 0 === FU[0].length ? [] : FU
    }

    function NU(UU) {
      return aU.map((uU => uU(UU)))
    }
    const dU = aU.map((UU => new Set(tU.f.map(UU)).size));

    function AU(UU) {
      const uU = aU.map((uU => new Set(UU.map(uU)))),
        FU = uU.reduce(((UU, uU) => UU * uU.size), 1),
        tU = uU.every(((UU, uU) => 1 === UU.size || UU.size === dU[uU]));
      if (FU === UU.length && tU) return [aU.filter(((UU, FU) => 1 === uU[FU].size)).map((uU => uU(UU[0])))];
      let gU = null;
      for (let pU = 0; pU < aU.length; pU++) {
        if (1 === uU[pU].size) continue;
        const FU = oU(UU, aU[pU]).flatMap(AU);
        (null === gU || FU.length < gU.length) && (gU = FU)
      }
      return gU
    }

    function oU(UU, uU) {
      const FU = new Map;
      for (const aU of UU) {
        var tU;
        const UU = uU(aU);
        FU.set(UU, [...null !== (tU = FU.get(UU)) && void 0 !== tU ? tU : [], aU])
      }
      return [...FU.values()]
    }
  },
  6641: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => pU
    });
    var tU = FU(55);
    const aU = new WeakMap,
      gU = UU => {
        var uU;
        const FU = UU.closest("[data-pad-slider]");
        return FU && null !== (uU = aU.get(FU)) && void 0 !== uU ? uU : null
      },
      pU = (UU, uU) => {
        const FU = (0, tU.useRef)(uU);
        FU.current = uU, (0, tU.useEffect)((() => {
          if (UU.current) return ((UU, uU) => (aU.set(UU, uU), () => {
            aU.get(UU) === uU && aU.delete(UU)
          }))(UU.current, {
            adjust: UU => {
              FU.current.adjust(UU)
            },
            setFraction: UU => {
              FU.current.setFraction(UU)
            },
            endDrag: () => {
              FU.current.endDrag()
            }
          })
        }), [UU])
      }
  },
  6665: (UU, uU, FU) => {
    function tU(UU, uU) {
      return pU(UU, uU)
    }

    function aU(UU, uU) {
      return pU(gU(UU), gU(uU))
    }

    function gU(UU) {
      var uU, FU, tU, aU, gU;
      return {
        textureOverrides: null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {},
        modelOverrides: null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {},
        skyBoxes: null !== (tU = UU.skyBoxes) && void 0 !== tU ? tU : {},
        customCss: null !== (aU = UU.customCss) && void 0 !== aU ? aU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (gU = UU.animations) && void 0 !== gU ? gU : {}
      }
    }

    function pU(UU, uU) {
      if (UU === uU) return !0;
      if ("object" !== typeof UU || "object" !== typeof uU || null === UU || null === uU || Array.isArray(UU) !== Array.isArray(uU)) return !1;
      const FU = UU,
        tU = uU,
        aU = Object.keys(FU);
      return aU.length === Object.keys(tU).length && aU.every((UU => Object.prototype.hasOwnProperty.call(tU, UU) && pU(FU[UU], tU[UU])))
    }
    FU.d(uU, {
      d: () => aU,
      e: () => tU
    })
  },
  6661: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      f: () => nU
    });
    var tU = FU(2769),
      aU = FU(6665);
    let gU = null;

    function pU(UU) {
      gU = {
        pack: UU.metaData.id === tU.c ? null : UU
      }
    }

    function nU(UU) {
      return !(null === gU || !(0, aU.e)(gU.pack, UU)) && (gU = null, !0)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);