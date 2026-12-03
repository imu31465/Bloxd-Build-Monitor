export const id = 127;
export const ids = [127];
export const modules = {
  6546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1845),
      gI = sI(5471),
      MI = sI(157),
      OI = sI(4409),
      lI = sI(5499),
      AI = sI(1575);

    function cI(II) {
      let {
        game: RI
      } = II;
      const sI = (0, MI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        WI = (0, OI.h)(RI, sI),
        cI = (0, gI.f)(WI),
        zI = void 0 !== cI.blurhash;
      return (0, AI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cI.isLoading && !zI && (0, AI.jsx)(eI.b, {
          loaderType: "Secondary"
        }), !cI.failed && (null !== cI.src || zI) && (0, AI.jsx)("div", {
          className: QI()("SchematicImage", lI.f, {
            SchematicImageFadeIn: cI.fadeIn && !zI
          }),
          style: (0, lI.e)(cI),
          children: (0, AI.jsx)(lI.d, {
            image: cI
          })
        }), cI.failed && (0, AI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, AI.jsx)(TI.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6687: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(6615),
      gI = sI(1845),
      MI = sI(1468),
      OI = sI(5114),
      lI = sI(5229),
      AI = sI(1747),
      cI = sI(5116),
      zI = sI(6691),
      JI = sI(6698),
      qI = sI(1575);

    function XI(II) {
      let {
        folderName: RI,
        onTexturePackUpdated: QI,
        disabled: XI = !1,
        maxFileSizeMb: wI,
        packOwner: EI
      } = II;
      const {
        t: kI
      } = (0, MI.H)(), [bI, xI] = (0, WI.useState)(!1), [SI, HI] = (0, WI.useState)(null), [pI, vI] = (0, WI.useState)(null), KI = (0, WI.useRef)(null);
      async function rI(II) {
        xI(!0);
        try {
          const RI = await (0, OI.n)(II);
          if ("customGame" === EI && (0, lI.l)(RI)) return void HI(kI(lI.d));
          if (void 0 !== wI) {
            const II = JSON.stringify(RI).length / 1048576;
            if (II > wI) return void HI(kI("customTexturePack:packTooBig", {
              size: II.toFixed(1),
              max: wI
            }))
          }
          HI(null), vI(null), QI(RI), KI.current = RI,
            function(II, RI) {
              const WI = II.modelOverrides;
              WI && Promise.all([sI.e(258), sI.e(257)]).then((() => sI(36809))).then((sI => {
                let {
                  packDisplayName: QI,
                  refusedPackModels: TI,
                  packModelSummary: eI
                } = sI;
                const gI = QI(II.metaData);
                RI(eI(gI, TI(gI, WI, !1)))
              })).catch((II => {
                console.error("Checking the texture pack's models failed:", II)
              }))
            }(RI, (II => {
              KI.current === RI && vI(II)
            }))
        } catch (RI) {
          if (RI instanceof cI.e) {
            const II = "customTexturePack:invalidPack" !== RI.translationKey || (0, JI.i)() ? RI.translationKey : "customTexturePack:invalidPackZip";
            HI((0, zI.l)(kI, II, RI.params))
          } else console.error("Couldn't read the texture pack", RI), HI(kI("customTexturePack:errorTitle"))
        } finally {
          xI(!1)
        }
      }
      const {
        getRootProps: dI,
        getInputProps: jI,
        isDragActive: nI,
        open: ZI
      } = (0, eI.d)({
        onDrop: rI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: XI
      });
      return (0, qI.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, qI.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [kI("settingsMenu:customTextureWarning"), ".", (0, qI.jsx)("br", {}), kI("settingsMenu:viewDocumentation"), ":", " ", (0, qI.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), SI && (0, qI.jsxs)("div", {
          className: "CustomTextureError",
          children: [kI("general:error"), ": ", SI]
        }), pI && (0, qI.jsx)("div", {
          className: "CustomTextureError",
          children: pI
        }), (0, qI.jsxs)("div", {
          ...dI({
            className: TI()("CustomTextureFolderUpload", {
              ActiveDrag: nI,
              Disabled: XI
            })
          }),
          children: [(0, qI.jsx)("input", {
            ...jI({
              webkitdirectory: "true"
            })
          }), bI && (0, qI.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, qI.jsx)(gI.b, {})
          }), !bI && !nI && RI && (0, qI.jsxs)(qI.Fragment, {
            children: [(0, qI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, qI.jsx)(AI.b, {
                name: "folder-image"
              })
            }), (0, qI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: RI
            })]
          }), !bI && (nI || !RI) && (0, qI.jsxs)(qI.Fragment, {
            children: [(0, qI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, qI.jsx)(AI.b, {
                name: "up-from-bracket"
              })
            }), (0, qI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: kI((0, JI.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !bI && (0, qI.jsx)(JI.e, {
            disabled: XI,
            openFolderPicker: ZI,
            onFiles: II => {
              rI(II)
            }
          })]
        })]
      })
    }
  },
  6698: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => OI
    });
    var WI = sI(73),
      QI = sI(1829),
      TI = sI(1468),
      eI = sI(117),
      gI = sI(5075),
      MI = sI(1575);

    function OI() {
      return !(0, eI.isMobile)()
    }

    function lI(II) {
      let {
        disabled: RI,
        openFolderPicker: sI,
        onFiles: eI
      } = II;
      const {
        t: lI
      } = (0, TI.H)(), AI = (0, WI.useRef)(null);
      return (0, MI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, MI.jsx)("input", {
          ref: AI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const RI = Array.from(II.target.files);
            II.target.value = "", eI(RI)
          }
        }), OI() && (0, MI.jsx)(QI.g, {
          disabled: RI,
          onClick: sI,
          children: lI("general:chooseFolder")
        }), (0, MI.jsx)(QI.g, {
          disabled: RI,
          onClick: () => {
            (0, gI.g)(AI.current)
          },
          children: lI("general:chooseZip")
        })]
      })
    }
  },
  6658: (II, RI, sI) => {
    sI.d(RI, {
      e: () => JI,
      g: () => bI,
      j: () => qI,
      m: () => kI
    });
    var WI = sI(73),
      QI = sI(6661),
      TI = sI(5778),
      eI = sI(1714),
      gI = sI(4885),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(1703),
      AI = sI(2200),
      cI = sI(6678),
      zI = sI(1575);

    function JI(II) {
      let {
        label: RI,
        onClick: sI,
        checked: WI,
        circleInfoText: QI,
        className: gI,
        disabled: MI,
        note: lI
      } = II;
      return (0, zI.jsxs)("div", {
        "aria-disabled": MI || void 0,
        "data-pad-focusable": !0,
        className: OI()("SettingBox CheckboxContainer", {
          [gI]: gI,
          SettingBoxDisabled: MI
        }),
        onClick: () => {
          MI || sI(!WI)
        },
        children: [(0, zI.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, zI.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, zI.jsx)(TI.b, {
              className: "SettingsCheckbox",
              checked: WI,
              disabled: MI,
              onChange: () => {}
            })
          }), (0, zI.jsxs)("div", {
            className: "CheckboxText",
            children: [RI, QI && (0, zI.jsx)("span", {
              onClick: II => II.stopPropagation(),
              children: (0, zI.jsx)(eI.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: QI
              })
            })]
          })]
        }), lI && (0, zI.jsx)("div", {
          className: "SettingNote",
          children: lI
        })]
      })
    }

    function qI(II) {
      let {
        name: RI,
        onChange: sI,
        min: QI,
        max: TI,
        step: gI,
        initValue: MI,
        circleInfoText: lI,
        format: AI,
        className: cI,
        padStep: JI,
        disabled: qI = !1,
        selectableMax: XI,
        cappedNote: wI,
        note: kI,
        onChangeComplete: bI,
        labelAction: xI
      } = II;
      const [SI, HI] = (0, WI.useState)(MI), pI = (0, WI.useRef)(MI);
      (0, WI.useEffect)((() => {
        pI.current = MI, HI(MI)
      }), [MI]);
      const vI = void 0 !== XI && XI < TI,
        KI = vI ? {
          "--slider-selectable": (XI - QI) / (TI - QI)
        } : void 0,
        rI = vI && wI ? wI : kI,
        dI = (0, zI.jsxs)("div", {
          className: "SliderText",
          children: [`${RI}: ${AI?AI(SI):SI}`, lI && (0, zI.jsx)(eI.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: lI
          })]
        });
      return (0, zI.jsxs)("div", {
        className: OI()("SettingBox SettingsSliderDiv", {
          [cI]: cI,
          SettingBoxDisabled: qI,
          SliderCapped: vI
        }),
        style: KI,
        children: [void 0 === xI && dI, void 0 !== xI && (0, zI.jsxs)("div", {
          className: "SliderHeader",
          children: [dI, xI]
        }), (0, zI.jsx)("div", {
          className: "SliderDiv",
          children: (0, zI.jsx)(EI, {
            value: SI,
            min: QI,
            max: TI,
            step: gI,
            onChange: II => {
              if (vI && II >= XI && SI === XI) return;
              const RI = vI ? Math.min(II, XI) : II;
              pI.current = RI, HI(RI), sI(RI)
            },
            onChangeComplete: bI && (() => {
              bI(pI.current)
            }),
            format: AI,
            padStep: JI,
            disabled: qI
          })
        }), rI && (0, zI.jsx)("div", {
          className: "SettingNote",
          children: rI
        })]
      })
    }
    const XI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function wI(II) {
      var RI;
      return (null !== (RI = String(II).split(".")[1]) && void 0 !== RI ? RI : "").length
    }

    function EI(II) {
      let {
        value: RI,
        min: sI,
        max: TI,
        step: eI,
        onChange: gI,
        orientation: MI,
        reverse: OI,
        setIsChanging: lI,
        tooltip: AI,
        labels: JI,
        handleLabel: qI,
        format: EI,
        onChangeStart: kI,
        onChangeComplete: bI,
        padStep: xI,
        disabled: SI = !1
      } = II;
      const HI = (0, WI.useRef)(null),
        pI = (0, WI.useRef)(null);
      (0, WI.useLayoutEffect)((() => {
        var II, RI, sI;
        const WI = null !== (II = null === (RI = HI.current) || void 0 === RI ? void 0 : RI.querySelector(".rangeslider")) && void 0 !== II ? II : null;
        null === WI || void 0 === WI || WI.setAttribute("data-pad-slider", ""), null === WI || void 0 === WI || WI.setAttribute("data-pad-focusable", ""), null === WI || void 0 === WI || null === (sI = WI.querySelector(".rangeslider__handle")) || void 0 === sI || sI.setAttribute("data-pad-slider-handle", ""), pI.current = WI
      }), []), (0, WI.useLayoutEffect)((() => {
        var II, RI;
        SI ? null === (II = pI.current) || void 0 === II || II.setAttribute("aria-disabled", "true") : null === (RI = pI.current) || void 0 === RI || RI.removeAttribute("aria-disabled")
      }), [SI]);
      const vI = Math.max(wI(eI), wI(sI)),
        KI = II => {
          if (II >= TI) return TI;
          if (II <= sI) return sI;
          const RI = Number((Math.round((II - sI) / eI) * eI + sI).toFixed(vI));
          return Math.min(TI, Math.max(sI, RI))
        },
        rI = (0, WI.useRef)(bI);
      rI.current = bI, (0, WI.useEffect)((() => {
        const II = HI.current;
        if (!II) return;
        const RI = II => {
          var RI;
          XI.has(II.key) && (null === (RI = rI.current) || void 0 === RI || RI.call(rI))
        };
        return II.addEventListener("keyup", RI), () => {
          II.removeEventListener("keyup", RI)
        }
      }), []);
      const dI = (0, WI.useRef)(null),
        jI = (0, WI.useRef)((() => {}));
      jI.current = () => {
        null === lI || void 0 === lI || lI(!1), null === bI || void 0 === bI || bI()
      }, (0, WI.useLayoutEffect)((() => {
        const II = dI.current,
          RI = HI.current;
        let sI = !1;
        const WI = () => {
            II.state.active && II.handleEnd()
          },
          QI = II => {
            sI = Array.from(II.touches).some((II => II.target instanceof Node && RI.contains(II.target))), "touchcancel" !== II.type || sI || WI()
          },
          TI = () => {
            sI || document.hasFocus() || WI()
          },
          eI = II => {
            sI || II.buttons !== 1 << [0, 2, 1][II.button] || WI()
          };
        return RI.addEventListener("touchstart", QI, !0), RI.addEventListener("touchend", QI, !0), RI.addEventListener("touchcancel", QI, !0), window.addEventListener("blur", TI), document.addEventListener("mousedown", eI, !0), () => {
          RI.removeEventListener("touchstart", QI, !0), RI.removeEventListener("touchend", QI, !0), RI.removeEventListener("touchcancel", QI, !0), window.removeEventListener("blur", TI), document.removeEventListener("mousedown", eI, !0), document.removeEventListener("mousemove", II.handleDrag), document.removeEventListener("mouseup", II.handleEnd), II.state.active && jI.current()
        }
      }), []);
      const nI = (0, WI.useRef)(!1);
      return (0, cI.e)(pI, {
        adjust: II => {
          if (SI) return;
          const WI = null !== xI && void 0 !== xI ? xI : Math.max(eI, Math.round((TI - sI) / 20 / eI) * eI),
            QI = KI(RI + II * WI * (OI ? -1 : 1));
          QI !== RI && (null === kI || void 0 === kI || kI(), gI(QI), null === bI || void 0 === bI || bI())
        },
        setFraction: II => {
          if (SI) return;
          const WI = KI(sI + (OI ? 1 - II : II) * (TI - sI));
          WI !== RI && (nI.current || (nI.current = !0, null === kI || void 0 === kI || kI()), gI(WI))
        },
        endDrag: () => {
          nI.current && (nI.current = !1, null === bI || void 0 === bI || bI())
        }
      }), (0, zI.jsx)("div", {
        ref: HI,
        style: {
          display: "contents"
        },
        children: (0, zI.jsx)(QI.c, {
          ref: dI,
          value: RI,
          min: sI,
          max: TI,
          step: eI,
          onChange: (II, RI) => {
            if ("keydown" !== RI.type) {
              if ("mousemove" === RI.type && 0 === RI.buttons) return void dI.current.handleEnd();
              if (dI.current.state.limit <= 0) return
            }
            gI(KI(II))
          },
          orientation: MI,
          reverse: OI,
          tooltip: AI,
          labels: JI,
          handleLabel: qI,
          format: EI,
          onChangeStart: () => {
            null === kI || void 0 === kI || kI(), null === lI || void 0 === lI || lI(!0)
          },
          onChangeComplete: () => {
            jI.current()
          }
        })
      })
    }
    async function kI() {
      const II = lI.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await II.getResult() && (0, AI.reloadBloxd)()
    }

    function bI(II) {
      let {
        label: RI,
        options: sI,
        value: WI,
        onChange: QI,
        circleInfoText: TI
      } = II;
      return (0, zI.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, zI.jsxs)("div", {
          className: "SliderText",
          children: [RI, TI && (0, zI.jsx)(eI.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: TI
          })]
        }), (0, zI.jsx)(gI.c, {
          ariaLabel: RI,
          options: sI,
          value: WI,
          onChange: QI
        })]
      })
    }
  },
  6649: (II, RI, sI) => {
    sI.d(RI, {
      c: () => XI,
      g: () => wI
    });
    var WI = sI(5114),
      QI = sI(2784),
      TI = sI(73),
      eI = sI(1368),
      gI = sI.n(eI),
      MI = sI(1845),
      OI = sI(5109),
      lI = sI(1703),
      AI = sI(6658),
      cI = sI(6687),
      zI = sI(777),
      JI = sI(6706),
      qI = sI(1575);

    function XI(II) {
      var RI;
      let {
        setApplySettingsCallback: sI
      } = II;
      const [, eI] = (0, TI.useReducer)((II => II + 1), 0), gI = (0, TI.useRef)(!1), MI = (0, TI.useRef)(null);

      function XI(II, RI) {
        OI.c.setFromJson(II, "player");
        const WI = OI.c.saveTexturePack();
        if (zI.H) {
          const II = OI.c.toJson();
          WI.then((RI => {
            RI && (0, JI.d)(II)
          }))
        } else gI.current ||= RI, MI.current !== OI.c.getId() || OI.c.getId() === QI.n.CUSTOM && gI.current ? sI((() => AI.m)) : sI(null);
        eI()
      }
      async function EI(II) {
        if (OI.c.getId() !== II.metaData.id) {
          if (OI.c.getId() === QI.n.CUSTOM && OI.c.getFromFolderName()) {
            const II = lI.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await II.getResult()) return
          }
          XI(II, !1)
        }
      }(0, TI.useEffect)((() => {
        MI.current = OI.c.getId()
      }), []);
      const kI = WI.c,
        bI = [kI, ...Object.values(QI.n).filter((II => II !== kI))];
      return (0, qI.jsx)(qI.Fragment, {
        children: (0, qI.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, qI.jsx)("div", {
            className: "TexturePackList",
            children: bI.map((II => (0, qI.jsx)(wI, {
              id: II,
              isSelected: II === OI.c.getId(),
              setSelected: EI
            }, II)))
          }), OI.c.getId() === QI.n.CUSTOM && (0, qI.jsx)(cI.e, {
            folderName: null !== (RI = OI.c.getFromFolderName()) && void 0 !== RI ? RI : null,
            onTexturePackUpdated: function(II) {
              XI(II, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function wI(II) {
      let {
        id: RI,
        isSelected: sI,
        setSelected: eI,
        disabled: OI = !1
      } = II;
      const [lI, AI] = (0, TI.useState)(!0), [cI, zI] = (0, TI.useState)(""), [JI, XI] = (0, TI.useState)(""), [wI, EI] = (0, TI.useState)(""), kI = (0, TI.useRef)({});
      return (0, TI.useEffect)((() => {
        (0, WI.m)(RI).then((II => {
          var RI;
          II && (kI.current = II, AI(!1), zI(kI.current.metaData.name), XI(kI.current.metaData.author), EI(null !== (RI = kI.current.metaData.previewImage) && void 0 !== RI ? RI : ""))
        })).catch((II => {
          console.warn(`Failed to fetch texture pack ${RI}`, II)
        }))
      }), [RI]), (0, qI.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": OI || void 0,
        className: gI()("TexturePack", {
          Selected: sI,
          Custom: RI === QI.n.CUSTOM,
          Disabled: OI
        }),
        onClick: () => {
          lI || OI || eI(kI.current)
        },
        children: [(0, qI.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: wI ? `url(${wI})` : void 0
          }
        }), lI && (0, qI.jsx)("div", {
          className: "TexturePackName",
          children: (0, qI.jsx)(MI.b, {})
        }), !lI && cI && (0, qI.jsx)("div", {
          className: "TexturePackName",
          children: cI
        }), !lI && JI && (0, qI.jsx)("div", {
          className: "TexturePackAuthor",
          children: JI
        })]
      })
    }
  },
  6691: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      i: () => eI,
      l: () => TI
    });
    var WI = sI(4527);
    const QI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function TI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const WI = {};
      for (const QI in sI) WI[QI] = `\0${QI}\0`;
      return II(RI, WI).replace(/\0(\w+)\0/g, ((II, RI) => sI[RI]))
    }

    function eI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function gI(II) {
      const RI = new Map(II.map((II => [MI(II).join("."), II])));
      if (0 === RI.size) return [];
      const sI = lI([...RI.values()]);
      return 0 === sI[0].length ? [] : sI
    }

    function MI(II) {
      return QI.map((RI => RI(II)))
    }
    const OI = QI.map((II => new Set(WI.f.map(II)).size));

    function lI(II) {
      const RI = QI.map((RI => new Set(II.map(RI)))),
        sI = RI.reduce(((II, RI) => II * RI.size), 1),
        WI = RI.every(((II, RI) => 1 === II.size || II.size === OI[RI]));
      if (sI === II.length && WI) return [QI.filter(((II, sI) => 1 === RI[sI].size)).map((RI => RI(II[0])))];
      let TI = null;
      for (let eI = 0; eI < QI.length; eI++) {
        if (1 === RI[eI].size) continue;
        const sI = AI(II, QI[eI]).flatMap(lI);
        (null === TI || sI.length < TI.length) && (TI = sI)
      }
      return TI
    }

    function AI(II, RI) {
      const sI = new Map;
      for (const QI of II) {
        var WI;
        const II = RI(QI);
        sI.set(II, [...null !== (WI = sI.get(II)) && void 0 !== WI ? WI : [], QI])
      }
      return [...sI.values()]
    }
  },
  6678: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      e: () => eI
    });
    var WI = sI(73);
    const QI = new WeakMap,
      TI = II => {
        var RI;
        const sI = II.closest("[data-pad-slider]");
        return sI && null !== (RI = QI.get(sI)) && void 0 !== RI ? RI : null
      },
      eI = (II, RI) => {
        const sI = (0, WI.useRef)(RI);
        sI.current = RI, (0, WI.useEffect)((() => {
          if (II.current) return ((II, RI) => (QI.set(II, RI), () => {
            QI.get(II) === RI && QI.delete(II)
          }))(II.current, {
            adjust: II => {
              sI.current.adjust(II)
            },
            setFraction: II => {
              sI.current.setFraction(II)
            },
            endDrag: () => {
              sI.current.endDrag()
            }
          })
        }), [II])
      }
  },
  6715: (II, RI, sI) => {
    function WI(II, RI) {
      return eI(II, RI)
    }

    function QI(II, RI) {
      return eI(TI(II), TI(RI))
    }

    function TI(II) {
      var RI, sI, WI, QI, TI;
      return {
        textureOverrides: null !== (RI = II.textureOverrides) && void 0 !== RI ? RI : {},
        modelOverrides: null !== (sI = II.modelOverrides) && void 0 !== sI ? sI : {},
        skyBoxes: null !== (WI = II.skyBoxes) && void 0 !== WI ? WI : {},
        customCss: null !== (QI = II.customCss) && void 0 !== QI ? QI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (TI = II.animations) && void 0 !== TI ? TI : {}
      }
    }

    function eI(II, RI) {
      if (II === RI) return !0;
      if ("object" !== typeof II || "object" !== typeof RI || null === II || null === RI || Array.isArray(II) !== Array.isArray(RI)) return !1;
      const sI = II,
        WI = RI,
        QI = Object.keys(sI);
      return QI.length === Object.keys(WI).length && QI.every((II => Object.prototype.hasOwnProperty.call(WI, II) && eI(sI[II], WI[II])))
    }
    sI.d(RI, {
      d: () => QI,
      f: () => WI
    })
  },
  6706: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => gI
    });
    var WI = sI(2784),
      QI = sI(6715);
    let TI = null;

    function eI(II) {
      TI = {
        pack: II.metaData.id === WI.c ? null : II
      }
    }

    function gI(II) {
      return !(null === TI || !(0, QI.f)(TI.pack, II)) && (TI = null, !0)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);