export const id = 123;
export const ids = [123];
export const modules = {
  6345: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1593),
      SV = PV(5337),
      gV = PV(146),
      jV = PV(4300),
      ZV = PV(5357),
      cV = PV(1452);

    function bV(VV) {
      let {
        game: XV
      } = VV;
      const PV = (0, gV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tV = (0, jV.f)(XV, PV),
        bV = (0, SV.d)(tV),
        kV = void 0 !== bV.blurhash;
      return (0, cV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bV.isLoading && !kV && (0, cV.jsx)(IV.d, {
          loaderType: "Secondary"
        }), !bV.failed && (null !== bV.src || kV) && (0, cV.jsx)("div", {
          className: pV()("SchematicImage", ZV.j, {
            SchematicImageFadeIn: bV.fadeIn && !kV
          }),
          style: (0, ZV.f)(bV),
          children: (0, cV.jsx)(ZV.e, {
            image: bV
          })
        }), bV.failed && (0, cV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cV.jsx)(fV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6472: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => wV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(6401),
      SV = PV(1593),
      gV = PV(1338),
      jV = PV(4993),
      ZV = PV(5112),
      cV = PV(1596),
      bV = PV(4996),
      kV = PV(6476),
      LV = PV(6482),
      TV = PV(1452);

    function wV(VV) {
      let {
        folderName: XV,
        onTexturePackUpdated: pV,
        disabled: wV = !1,
        maxFileSizeMb: nV,
        packOwner: eV
      } = VV;
      const {
        t: sV
      } = (0, gV.F)(), [YV, UV] = (0, tV.useState)(!1), [CV, lV] = (0, tV.useState)(null), [EV, OV] = (0, tV.useState)(null), FV = (0, tV.useRef)(null);
      async function KV(VV) {
        UV(!0);
        try {
          const XV = await (0, jV.n)(VV);
          if ("customGame" === eV && (0, ZV.n)(XV)) return void lV(sV(ZV.d));
          if (void 0 !== nV) {
            const VV = JSON.stringify(XV).length / 1048576;
            if (VV > nV) return void lV(sV("customTexturePack:packTooBig", {
              size: VV.toFixed(1),
              max: nV
            }))
          }
          lV(null), OV(null), pV(XV), FV.current = XV,
            function(VV, XV) {
              const tV = VV.modelOverrides;
              tV && Promise.all([PV.e(248), PV.e(247)]).then((() => PV(36653))).then((PV => {
                let {
                  packDisplayName: pV,
                  refusedPackModels: fV,
                  packModelSummary: IV
                } = PV;
                const SV = pV(VV.metaData);
                XV(IV(SV, fV(SV, tV, !1)))
              })).catch((VV => {
                console.error("Checking the texture pack's models failed:", VV)
              }))
            }(XV, (VV => {
              FV.current === XV && OV(VV)
            }))
        } catch (XV) {
          if (XV instanceof bV.c) {
            const VV = "customTexturePack:invalidPack" !== XV.translationKey || (0, LV.g)() ? XV.translationKey : "customTexturePack:invalidPackZip";
            lV((0, kV.i)(sV, VV, XV.params))
          } else console.error("Couldn't read the texture pack", XV), lV(sV("customTexturePack:errorTitle"))
        } finally {
          UV(!1)
        }
      }
      const {
        getRootProps: rV,
        getInputProps: WV,
        isDragActive: dV,
        open: aV
      } = (0, IV.b)({
        onDrop: KV,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: wV
      });
      return (0, TV.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, TV.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [sV("settingsMenu:customTextureWarning"), ".", (0, TV.jsx)("br", {}), sV("settingsMenu:viewDocumentation"), ":", " ", (0, TV.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), CV && (0, TV.jsxs)("div", {
          className: "CustomTextureError",
          children: [sV("general:error"), ": ", CV]
        }), EV && (0, TV.jsx)("div", {
          className: "CustomTextureError",
          children: EV
        }), (0, TV.jsxs)("div", {
          ...rV({
            className: fV()("CustomTextureFolderUpload", {
              ActiveDrag: dV,
              Disabled: wV
            })
          }),
          children: [(0, TV.jsx)("input", {
            ...WV({
              webkitdirectory: "true"
            })
          }), YV && (0, TV.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, TV.jsx)(SV.d, {})
          }), !YV && !dV && XV && (0, TV.jsxs)(TV.Fragment, {
            children: [(0, TV.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, TV.jsx)(cV.e, {
                name: "folder-image"
              })
            }), (0, TV.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: XV
            })]
          }), !YV && (dV || !XV) && (0, TV.jsxs)(TV.Fragment, {
            children: [(0, TV.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, TV.jsx)(cV.e, {
                name: "up-from-bracket"
              })
            }), (0, TV.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: sV((0, LV.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !YV && (0, TV.jsx)(LV.e, {
            disabled: wV,
            openFolderPicker: aV,
            onFiles: VV => {
              KV(VV)
            }
          })]
        })]
      })
    }
  },
  6482: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      g: () => jV
    });
    var tV = PV(70),
      pV = PV(1736),
      fV = PV(1338),
      IV = PV(112),
      SV = PV(4945),
      gV = PV(1452);

    function jV() {
      return !(0, IV.isMobile)()
    }

    function ZV(VV) {
      let {
        disabled: XV,
        openFolderPicker: PV,
        onFiles: IV
      } = VV;
      const {
        t: ZV
      } = (0, fV.F)(), cV = (0, tV.useRef)(null);
      return (0, gV.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, gV.jsx)("input", {
          ref: cV,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(VV) {
            const XV = Array.from(VV.target.files);
            VV.target.value = "", IV(XV)
          }
        }), jV() && (0, gV.jsx)(pV.d, {
          disabled: XV,
          onClick: PV,
          children: ZV("general:chooseFolder")
        }), (0, gV.jsx)(pV.d, {
          disabled: XV,
          onClick: () => {
            (0, SV.g)(cV.current)
          },
          children: ZV("general:chooseZip")
        })]
      })
    }
  },
  6442: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => LV,
      d: () => YV,
      f: () => TV,
      j: () => sV
    });
    var tV = PV(70),
      pV = PV(6445),
      fV = PV(5604),
      IV = PV(1646),
      SV = PV(4786),
      gV = PV(1250),
      jV = PV.n(gV),
      ZV = PV(1634),
      cV = PV(2068),
      bV = PV(6470),
      kV = PV(1452);

    function LV(VV) {
      let {
        label: XV,
        onClick: PV,
        checked: tV,
        circleInfoText: pV,
        className: SV,
        disabled: gV,
        note: ZV
      } = VV;
      return (0, kV.jsxs)("div", {
        "aria-disabled": gV || void 0,
        "data-pad-focusable": !0,
        className: jV()("SettingBox CheckboxContainer", {
          [SV]: SV,
          SettingBoxDisabled: gV
        }),
        onClick: () => {
          gV || PV(!tV)
        },
        children: [(0, kV.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, kV.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, kV.jsx)(fV.c, {
              className: "SettingsCheckbox",
              checked: tV,
              disabled: gV,
              onChange: () => {}
            })
          }), (0, kV.jsxs)("div", {
            className: "CheckboxText",
            children: [XV, pV && (0, kV.jsx)("span", {
              onClick: VV => VV.stopPropagation(),
              children: (0, kV.jsx)(IV.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: pV
              })
            })]
          })]
        }), ZV && (0, kV.jsx)("div", {
          className: "SettingNote",
          children: ZV
        })]
      })
    }

    function TV(VV) {
      let {
        name: XV,
        onChange: PV,
        min: pV,
        max: fV,
        step: SV,
        initValue: gV,
        circleInfoText: ZV,
        format: cV,
        className: bV,
        padStep: LV,
        disabled: TV = !1,
        selectableMax: wV,
        cappedNote: nV,
        note: sV,
        onChangeComplete: YV,
        labelAction: UV
      } = VV;
      const [CV, lV] = (0, tV.useState)(gV), EV = (0, tV.useRef)(gV);
      (0, tV.useEffect)((() => {
        EV.current = gV, lV(gV)
      }), [gV]);
      const OV = void 0 !== wV && wV < fV,
        FV = OV ? {
          "--slider-selectable": (wV - pV) / (fV - pV)
        } : void 0,
        KV = OV && nV ? nV : sV,
        rV = (0, kV.jsxs)("div", {
          className: "SliderText",
          children: [`${XV}: ${cV?cV(CV):CV}`, ZV && (0, kV.jsx)(IV.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ZV
          })]
        });
      return (0, kV.jsxs)("div", {
        className: jV()("SettingBox SettingsSliderDiv", {
          [bV]: bV,
          SettingBoxDisabled: TV,
          SliderCapped: OV
        }),
        style: FV,
        children: [void 0 === UV && rV, void 0 !== UV && (0, kV.jsxs)("div", {
          className: "SliderHeader",
          children: [rV, UV]
        }), (0, kV.jsx)("div", {
          className: "SliderDiv",
          children: (0, kV.jsx)(eV, {
            value: CV,
            min: pV,
            max: fV,
            step: SV,
            onChange: VV => {
              if (OV && VV >= wV && CV === wV) return;
              const XV = OV ? Math.min(VV, wV) : VV;
              EV.current = XV, lV(XV), PV(XV)
            },
            onChangeComplete: YV && (() => {
              YV(EV.current)
            }),
            format: cV,
            padStep: LV,
            disabled: TV
          })
        }), KV && (0, kV.jsx)("div", {
          className: "SettingNote",
          children: KV
        })]
      })
    }
    const wV = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function nV(VV) {
      var XV;
      return (null !== (XV = String(VV).split(".")[1]) && void 0 !== XV ? XV : "").length
    }

    function eV(VV) {
      let {
        value: XV,
        min: PV,
        max: fV,
        step: IV,
        onChange: SV,
        orientation: gV,
        reverse: jV,
        setIsChanging: ZV,
        tooltip: cV,
        labels: LV,
        handleLabel: TV,
        format: eV,
        onChangeStart: sV,
        onChangeComplete: YV,
        padStep: UV,
        disabled: CV = !1
      } = VV;
      const lV = (0, tV.useRef)(null),
        EV = (0, tV.useRef)(null);
      (0, tV.useLayoutEffect)((() => {
        var VV, XV, PV;
        const tV = null !== (VV = null === (XV = lV.current) || void 0 === XV ? void 0 : XV.querySelector(".rangeslider")) && void 0 !== VV ? VV : null;
        null === tV || void 0 === tV || tV.setAttribute("data-pad-slider", ""), null === tV || void 0 === tV || tV.setAttribute("data-pad-focusable", ""), null === tV || void 0 === tV || null === (PV = tV.querySelector(".rangeslider__handle")) || void 0 === PV || PV.setAttribute("data-pad-slider-handle", ""), EV.current = tV
      }), []), (0, tV.useLayoutEffect)((() => {
        var VV, XV;
        CV ? null === (VV = EV.current) || void 0 === VV || VV.setAttribute("aria-disabled", "true") : null === (XV = EV.current) || void 0 === XV || XV.removeAttribute("aria-disabled")
      }), [CV]);
      const OV = Math.max(nV(IV), nV(PV)),
        FV = VV => {
          if (VV >= fV) return fV;
          if (VV <= PV) return PV;
          const XV = Number((Math.round((VV - PV) / IV) * IV + PV).toFixed(OV));
          return Math.min(fV, Math.max(PV, XV))
        },
        KV = (0, tV.useRef)(YV);
      KV.current = YV, (0, tV.useEffect)((() => {
        const VV = lV.current;
        if (!VV) return;
        const XV = VV => {
          var XV;
          wV.has(VV.key) && (null === (XV = KV.current) || void 0 === XV || XV.call(KV))
        };
        return VV.addEventListener("keyup", XV), () => {
          VV.removeEventListener("keyup", XV)
        }
      }), []);
      const rV = (0, tV.useRef)(null),
        WV = (0, tV.useRef)((() => {}));
      WV.current = () => {
        null === ZV || void 0 === ZV || ZV(!1), null === YV || void 0 === YV || YV()
      }, (0, tV.useLayoutEffect)((() => {
        const VV = rV.current,
          XV = lV.current;
        let PV = !1;
        const tV = () => {
            VV.state.active && VV.handleEnd()
          },
          pV = VV => {
            PV = Array.from(VV.touches).some((VV => VV.target instanceof Node && XV.contains(VV.target))), "touchcancel" !== VV.type || PV || tV()
          },
          fV = () => {
            PV || document.hasFocus() || tV()
          },
          IV = VV => {
            PV || VV.buttons !== 1 << [0, 2, 1][VV.button] || tV()
          };
        return XV.addEventListener("touchstart", pV, !0), XV.addEventListener("touchend", pV, !0), XV.addEventListener("touchcancel", pV, !0), window.addEventListener("blur", fV), document.addEventListener("mousedown", IV, !0), () => {
          XV.removeEventListener("touchstart", pV, !0), XV.removeEventListener("touchend", pV, !0), XV.removeEventListener("touchcancel", pV, !0), window.removeEventListener("blur", fV), document.removeEventListener("mousedown", IV, !0), document.removeEventListener("mousemove", VV.handleDrag), document.removeEventListener("mouseup", VV.handleEnd), VV.state.active && WV.current()
        }
      }), []);
      const dV = (0, tV.useRef)(!1);
      return (0, bV.f)(EV, {
        adjust: VV => {
          if (CV) return;
          const tV = null !== UV && void 0 !== UV ? UV : Math.max(IV, Math.round((fV - PV) / 20 / IV) * IV),
            pV = FV(XV + VV * tV * (jV ? -1 : 1));
          pV !== XV && (null === sV || void 0 === sV || sV(), SV(pV), null === YV || void 0 === YV || YV())
        },
        setFraction: VV => {
          if (CV) return;
          const tV = FV(PV + (jV ? 1 - VV : VV) * (fV - PV));
          tV !== XV && (dV.current || (dV.current = !0, null === sV || void 0 === sV || sV()), SV(tV))
        },
        endDrag: () => {
          dV.current && (dV.current = !1, null === YV || void 0 === YV || YV())
        }
      }), (0, kV.jsx)("div", {
        ref: lV,
        style: {
          display: "contents"
        },
        children: (0, kV.jsx)(pV.c, {
          ref: rV,
          value: XV,
          min: PV,
          max: fV,
          step: IV,
          onChange: (VV, XV) => {
            if ("keydown" !== XV.type) {
              if ("mousemove" === XV.type && 0 === XV.buttons) return void rV.current.handleEnd();
              if (rV.current.state.limit <= 0) return
            }
            SV(FV(VV))
          },
          orientation: gV,
          reverse: jV,
          tooltip: cV,
          labels: LV,
          handleLabel: TV,
          format: eV,
          onChangeStart: () => {
            null === sV || void 0 === sV || sV(), null === ZV || void 0 === ZV || ZV(!0)
          },
          onChangeComplete: () => {
            WV.current()
          }
        })
      })
    }
    async function sV() {
      const VV = ZV.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await VV.getResult() && (0, cV.reloadBloxd)()
    }

    function YV(VV) {
      let {
        label: XV,
        options: PV,
        value: tV,
        onChange: pV,
        circleInfoText: fV
      } = VV;
      return (0, kV.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, kV.jsxs)("div", {
          className: "SliderText",
          children: [XV, fV && (0, kV.jsx)(IV.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: fV
          })]
        }), (0, kV.jsx)(SV.d, {
          ariaLabel: XV,
          options: PV,
          value: tV,
          onChange: pV
        })]
      })
    }
  },
  6438: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => wV,
      f: () => nV
    });
    var tV = PV(4993),
      pV = PV(2637),
      fV = PV(70),
      IV = PV(1250),
      SV = PV.n(IV),
      gV = PV(1593),
      jV = PV(4986),
      ZV = PV(1634),
      cV = PV(6442),
      bV = PV(6472),
      kV = PV(701),
      LV = PV(6489),
      TV = PV(1452);

    function wV(VV) {
      var XV;
      let {
        setApplySettingsCallback: PV
      } = VV;
      const [, IV] = (0, fV.useReducer)((VV => VV + 1), 0), SV = (0, fV.useRef)(!1), gV = (0, fV.useRef)(null);

      function wV(VV, XV) {
        jV.e.setFromJson(VV, "player");
        const tV = jV.e.saveTexturePack();
        if (kV.F) {
          const VV = jV.e.toJson();
          tV.then((XV => {
            XV && (0, LV.b)(VV)
          }))
        } else SV.current ||= XV, gV.current !== jV.e.getId() || jV.e.getId() === pV.o.CUSTOM && SV.current ? PV((() => cV.j)) : PV(null);
        IV()
      }
      async function eV(VV) {
        if (jV.e.getId() !== VV.metaData.id) {
          if (jV.e.getId() === pV.o.CUSTOM && jV.e.getFromFolderName()) {
            const VV = ZV.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await VV.getResult()) return
          }
          wV(VV, !1)
        }
      }(0, fV.useEffect)((() => {
        gV.current = jV.e.getId()
      }), []);
      const sV = tV.d,
        YV = [sV, ...Object.values(pV.o).filter((VV => VV !== sV))];
      return (0, TV.jsx)(TV.Fragment, {
        children: (0, TV.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, TV.jsx)("div", {
            className: "TexturePackList",
            children: YV.map((VV => (0, TV.jsx)(nV, {
              id: VV,
              isSelected: VV === jV.e.getId(),
              setSelected: eV
            }, VV)))
          }), jV.e.getId() === pV.o.CUSTOM && (0, TV.jsx)(bV.b, {
            folderName: null !== (XV = jV.e.getFromFolderName()) && void 0 !== XV ? XV : null,
            onTexturePackUpdated: function(VV) {
              wV(VV, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function nV(VV) {
      let {
        id: XV,
        isSelected: PV,
        setSelected: IV,
        disabled: jV = !1
      } = VV;
      const [ZV, cV] = (0, fV.useState)(!0), [bV, kV] = (0, fV.useState)(""), [LV, wV] = (0, fV.useState)(""), [nV, eV] = (0, fV.useState)(""), sV = (0, fV.useRef)({});
      return (0, fV.useEffect)((() => {
        (0, tV.l)(XV).then((VV => {
          var XV;
          VV && (sV.current = VV, cV(!1), kV(sV.current.metaData.name), wV(sV.current.metaData.author), eV(null !== (XV = sV.current.metaData.previewImage) && void 0 !== XV ? XV : ""))
        })).catch((VV => {
          console.warn(`Failed to fetch texture pack ${XV}`, VV)
        }))
      }), [XV]), (0, TV.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": jV || void 0,
        className: SV()("TexturePack", {
          Selected: PV,
          Custom: XV === pV.o.CUSTOM,
          Disabled: jV
        }),
        onClick: () => {
          ZV || jV || IV(sV.current)
        },
        children: [(0, TV.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: nV ? `url(${nV})` : void 0
          }
        }), ZV && (0, TV.jsx)("div", {
          className: "TexturePackName",
          children: (0, TV.jsx)(gV.d, {})
        }), !ZV && bV && (0, TV.jsx)("div", {
          className: "TexturePackName",
          children: bV
        }), !ZV && LV && (0, TV.jsx)("div", {
          className: "TexturePackAuthor",
          children: LV
        })]
      })
    }
  },
  6476: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      f: () => IV,
      i: () => fV
    });
    var tV = PV(4400);
    const pV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];

    function fV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tV = {};
      for (const pV in PV) tV[pV] = `\0${pV}\0`;
      return VV(XV, tV).replace(/\0(\w+)\0/g, ((VV, XV) => PV[XV]))
    }

    function IV(VV) {
      return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
    }

    function SV(VV) {
      const XV = new Map(VV.map((VV => [gV(VV).join("."), VV])));
      if (0 === XV.size) return [];
      const PV = ZV([...XV.values()]);
      return 0 === PV[0].length ? [] : PV
    }

    function gV(VV) {
      return pV.map((XV => XV(VV)))
    }
    const jV = pV.map((VV => new Set(tV.d.map(VV)).size));

    function ZV(VV) {
      const XV = pV.map((XV => new Set(VV.map(XV)))),
        PV = XV.reduce(((VV, XV) => VV * XV.size), 1),
        tV = XV.every(((VV, XV) => 1 === VV.size || VV.size === jV[XV]));
      if (PV === VV.length && tV) return [pV.filter(((VV, PV) => 1 === XV[PV].size)).map((XV => XV(VV[0])))];
      let fV = null;
      for (let IV = 0; IV < pV.length; IV++) {
        if (1 === XV[IV].size) continue;
        const PV = cV(VV, pV[IV]).flatMap(ZV);
        (null === fV || PV.length < fV.length) && (fV = PV)
      }
      return fV
    }

    function cV(VV, XV) {
      const PV = new Map;
      for (const pV of VV) {
        var tV;
        const VV = XV(pV);
        PV.set(VV, [...null !== (tV = PV.get(VV)) && void 0 !== tV ? tV : [], pV])
      }
      return [...PV.values()]
    }
  },
  6470: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      f: () => IV
    });
    var tV = PV(70);
    const pV = new WeakMap,
      fV = VV => {
        var XV;
        const PV = VV.closest("[data-pad-slider]");
        return PV && null !== (XV = pV.get(PV)) && void 0 !== XV ? XV : null
      },
      IV = (VV, XV) => {
        const PV = (0, tV.useRef)(XV);
        PV.current = XV, (0, tV.useEffect)((() => {
          if (VV.current) return ((VV, XV) => (pV.set(VV, XV), () => {
            pV.get(VV) === XV && pV.delete(VV)
          }))(VV.current, {
            adjust: VV => {
              PV.current.adjust(VV)
            },
            setFraction: VV => {
              PV.current.setFraction(VV)
            },
            endDrag: () => {
              PV.current.endDrag()
            }
          })
        }), [VV])
      }
  },
  6493: (VV, XV, PV) => {
    function tV(VV, XV) {
      return IV(VV, XV)
    }

    function pV(VV, XV) {
      return IV(fV(VV), fV(XV))
    }

    function fV(VV) {
      var XV, PV, tV, pV, fV;
      return {
        textureOverrides: null !== (XV = VV.textureOverrides) && void 0 !== XV ? XV : {},
        modelOverrides: null !== (PV = VV.modelOverrides) && void 0 !== PV ? PV : {},
        skyBoxes: null !== (tV = VV.skyBoxes) && void 0 !== tV ? tV : {},
        customCss: null !== (pV = VV.customCss) && void 0 !== pV ? pV : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (fV = VV.animations) && void 0 !== fV ? fV : {}
      }
    }

    function IV(VV, XV) {
      if (VV === XV) return !0;
      if ("object" !== typeof VV || "object" !== typeof XV || null === VV || null === XV || Array.isArray(VV) !== Array.isArray(XV)) return !1;
      const PV = VV,
        tV = XV,
        pV = Object.keys(PV);
      return pV.length === Object.keys(tV).length && pV.every((VV => Object.prototype.hasOwnProperty.call(tV, VV) && IV(PV[VV], tV[VV])))
    }
    PV.d(XV, {
      b: () => pV,
      c: () => tV
    })
  },
  6489: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      d: () => SV
    });
    var tV = PV(2637),
      pV = PV(6493);
    let fV = null;

    function IV(VV) {
      fV = {
        pack: VV.metaData.id === tV.b ? null : VV
      }
    }

    function SV(VV) {
      return !(null === fV || !(0, pV.c)(fV.pack, VV)) && (fV = null, !0)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);