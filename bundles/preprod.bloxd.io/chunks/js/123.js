export const id = 123;
export const ids = [123];
export const modules = {
  6171: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1545),
      tF = pF(5129),
      KF = pF(121),
      zF = pF(5176),
      CF = pF(5159),
      qF = pF(1429);

    function gF(FF) {
      let {
        game: jF
      } = FF;
      const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        HF = (0, zF.f)(jF, pF),
        gF = (0, tF.e)(HF),
        iF = void 0 !== gF.blurhash;
      return (0, qF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gF.isLoading && !iF && (0, qF.jsx)(WF.b, {
          loaderType: "Secondary"
        }), !gF.failed && (null !== gF.src || iF) && (0, qF.jsx)("div", {
          className: oF()("SchematicImage", CF.g, {
            SchematicImageFadeIn: gF.fadeIn && !iF
          }),
          style: (0, CF.e)(gF),
          children: (0, qF.jsx)(CF.d, {
            image: gF
          })
        }), gF.failed && (0, qF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, qF.jsx)(vF.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6306: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => ZF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(6240),
      tF = pF(1545),
      KF = pF(1314),
      zF = pF(4687),
      CF = pF(4850),
      qF = pF(1550),
      gF = pF(4696),
      iF = pF(6312),
      lF = pF(6315),
      sF = pF(1429);

    function ZF(FF) {
      let {
        folderName: jF,
        onTexturePackUpdated: oF,
        disabled: ZF = !1,
        maxFileSizeMb: yF,
        packOwner: JF
      } = FF;
      const {
        t: RF
      } = (0, KF.C)(), [DF, hF] = (0, HF.useState)(!1), [bF, OF] = (0, HF.useState)(null), [YF, XF] = (0, HF.useState)(null), QF = (0, HF.useRef)(null);
      async function mF(FF) {
        hF(!0);
        try {
          const jF = await (0, zF.k)(FF);
          if ("customGame" === JF && (0, CF.i)(jF)) return void OF(RF(CF.e));
          if (void 0 !== yF) {
            const FF = JSON.stringify(jF).length / 1048576;
            if (FF > yF) return void OF(RF("customTexturePack:packTooBig", {
              size: FF.toFixed(1),
              max: yF
            }))
          }
          OF(null), XF(null), oF(jF), QF.current = jF,
            function(FF, jF) {
              const HF = FF.modelOverrides;
              HF && Promise.all([pF.e(248), pF.e(247)]).then((() => pF(36237))).then((pF => {
                let {
                  packDisplayName: oF,
                  refusedPackModels: vF,
                  packModelSummary: WF
                } = pF;
                const tF = oF(FF.metaData);
                jF(WF(tF, vF(tF, HF, !1)))
              })).catch((FF => {
                console.error("Checking the texture pack's models failed:", FF)
              }))
            }(jF, (FF => {
              QF.current === jF && XF(FF)
            }))
        } catch (jF) {
          if (jF instanceof gF.c) {
            const FF = "customTexturePack:invalidPack" !== jF.translationKey || (0, lF.h)() ? jF.translationKey : "customTexturePack:invalidPackZip";
            OF((0, iF.g)(RF, FF, jF.params))
          } else console.error("Couldn't read the texture pack", jF), OF(RF("customTexturePack:errorTitle"))
        } finally {
          hF(!1)
        }
      }
      const {
        getRootProps: IF,
        getInputProps: MF,
        isDragActive: TF,
        open: LF
      } = (0, WF.d)({
        onDrop: mF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: ZF
      });
      return (0, sF.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, sF.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [RF("settingsMenu:customTextureWarning"), ".", (0, sF.jsx)("br", {}), RF("settingsMenu:viewDocumentation"), ":", " ", (0, sF.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), bF && (0, sF.jsxs)("div", {
          className: "CustomTextureError",
          children: [RF("general:error"), ": ", bF]
        }), YF && (0, sF.jsx)("div", {
          className: "CustomTextureError",
          children: YF
        }), (0, sF.jsxs)("div", {
          ...IF({
            className: vF()("CustomTextureFolderUpload", {
              ActiveDrag: TF,
              Disabled: ZF
            })
          }),
          children: [(0, sF.jsx)("input", {
            ...MF({
              webkitdirectory: "true"
            })
          }), DF && (0, sF.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, sF.jsx)(tF.b, {})
          }), !DF && !TF && jF && (0, sF.jsxs)(sF.Fragment, {
            children: [(0, sF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, sF.jsx)(qF.e, {
                name: "folder-image"
              })
            }), (0, sF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: jF
            })]
          }), !DF && (TF || !jF) && (0, sF.jsxs)(sF.Fragment, {
            children: [(0, sF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, sF.jsx)(qF.e, {
                name: "up-from-bracket"
              })
            }), (0, sF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: RF((0, lF.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !DF && (0, sF.jsx)(lF.d, {
            disabled: ZF,
            openFolderPicker: LF,
            onFiles: FF => {
              mF(FF)
            }
          })]
        })]
      })
    }
  },
  6315: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      h: () => zF
    });
    var HF = pF(51),
      oF = pF(1665),
      vF = pF(1314),
      WF = pF(84),
      tF = pF(4651),
      KF = pF(1429);

    function zF() {
      return !(0, WF.isMobile)()
    }

    function CF(FF) {
      let {
        disabled: jF,
        openFolderPicker: pF,
        onFiles: WF
      } = FF;
      const {
        t: CF
      } = (0, vF.C)(), qF = (0, HF.useRef)(null);
      return (0, KF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, KF.jsx)("input", {
          ref: qF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const jF = Array.from(FF.target.files);
            FF.target.value = "", WF(jF)
          }
        }), zF() && (0, KF.jsx)(oF.f, {
          disabled: jF,
          onClick: pF,
          children: CF("general:chooseFolder")
        }), (0, KF.jsx)(oF.f, {
          disabled: jF,
          onClick: () => {
            (0, tF.f)(qF.current)
          },
          children: CF("general:chooseZip")
        })]
      })
    }
  },
  6274: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      f: () => DF,
      g: () => sF,
      j: () => RF
    });
    var HF = pF(51),
      oF = pF(6277),
      vF = pF(5463),
      WF = pF(1587),
      tF = pF(4474),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(1571),
      qF = pF(2007),
      gF = pF(6299),
      iF = pF(1429);

    function lF(FF) {
      let {
        label: jF,
        onClick: pF,
        checked: HF,
        circleInfoText: oF,
        className: tF,
        disabled: KF,
        note: CF
      } = FF;
      return (0, iF.jsxs)("div", {
        "aria-disabled": KF || void 0,
        "data-pad-focusable": !0,
        className: zF()("SettingBox CheckboxContainer", {
          [tF]: tF,
          SettingBoxDisabled: KF
        }),
        onClick: () => {
          KF || pF(!HF)
        },
        children: [(0, iF.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, iF.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, iF.jsx)(vF.e, {
              className: "SettingsCheckbox",
              checked: HF,
              disabled: KF,
              onChange: () => {}
            })
          }), (0, iF.jsxs)("div", {
            className: "CheckboxText",
            children: [jF, oF && (0, iF.jsx)("span", {
              onClick: FF => FF.stopPropagation(),
              children: (0, iF.jsx)(WF.b, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: oF
              })
            })]
          })]
        }), CF && (0, iF.jsx)("div", {
          className: "SettingNote",
          children: CF
        })]
      })
    }

    function sF(FF) {
      let {
        name: jF,
        onChange: pF,
        min: oF,
        max: vF,
        step: tF,
        initValue: KF,
        circleInfoText: CF,
        format: qF,
        className: gF,
        padStep: lF,
        disabled: sF = !1,
        selectableMax: ZF,
        cappedNote: yF,
        note: RF,
        onChangeComplete: DF,
        labelAction: hF
      } = FF;
      const [bF, OF] = (0, HF.useState)(KF), YF = (0, HF.useRef)(KF);
      (0, HF.useEffect)((() => {
        YF.current = KF, OF(KF)
      }), [KF]);
      const XF = void 0 !== ZF && ZF < vF,
        QF = XF ? {
          "--slider-selectable": (ZF - oF) / (vF - oF)
        } : void 0,
        mF = XF && yF ? yF : RF,
        IF = (0, iF.jsxs)("div", {
          className: "SliderText",
          children: [`${jF}: ${qF?qF(bF):bF}`, CF && (0, iF.jsx)(WF.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: CF
          })]
        });
      return (0, iF.jsxs)("div", {
        className: zF()("SettingBox SettingsSliderDiv", {
          [gF]: gF,
          SettingBoxDisabled: sF,
          SliderCapped: XF
        }),
        style: QF,
        children: [void 0 === hF && IF, void 0 !== hF && (0, iF.jsxs)("div", {
          className: "SliderHeader",
          children: [IF, hF]
        }), (0, iF.jsx)("div", {
          className: "SliderDiv",
          children: (0, iF.jsx)(JF, {
            value: bF,
            min: oF,
            max: vF,
            step: tF,
            onChange: FF => {
              if (XF && FF >= ZF && bF === ZF) return;
              const jF = XF ? Math.min(FF, ZF) : FF;
              YF.current = jF, OF(jF), pF(jF)
            },
            onChangeComplete: DF && (() => {
              DF(YF.current)
            }),
            format: qF,
            padStep: lF,
            disabled: sF
          })
        }), mF && (0, iF.jsx)("div", {
          className: "SettingNote",
          children: mF
        })]
      })
    }
    const ZF = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function yF(FF) {
      var jF;
      return (null !== (jF = String(FF).split(".")[1]) && void 0 !== jF ? jF : "").length
    }

    function JF(FF) {
      let {
        value: jF,
        min: pF,
        max: vF,
        step: WF,
        onChange: tF,
        orientation: KF,
        reverse: zF,
        setIsChanging: CF,
        tooltip: qF,
        labels: lF,
        handleLabel: sF,
        format: JF,
        onChangeStart: RF,
        onChangeComplete: DF,
        padStep: hF,
        disabled: bF = !1
      } = FF;
      const OF = (0, HF.useRef)(null),
        YF = (0, HF.useRef)(null);
      (0, HF.useLayoutEffect)((() => {
        var FF, jF, pF;
        const HF = null !== (FF = null === (jF = OF.current) || void 0 === jF ? void 0 : jF.querySelector(".rangeslider")) && void 0 !== FF ? FF : null;
        null === HF || void 0 === HF || HF.setAttribute("data-pad-slider", ""), null === HF || void 0 === HF || HF.setAttribute("data-pad-focusable", ""), null === HF || void 0 === HF || null === (pF = HF.querySelector(".rangeslider__handle")) || void 0 === pF || pF.setAttribute("data-pad-slider-handle", ""), YF.current = HF
      }), []), (0, HF.useLayoutEffect)((() => {
        var FF, jF;
        bF ? null === (FF = YF.current) || void 0 === FF || FF.setAttribute("aria-disabled", "true") : null === (jF = YF.current) || void 0 === jF || jF.removeAttribute("aria-disabled")
      }), [bF]);
      const XF = Math.max(yF(WF), yF(pF)),
        QF = FF => {
          if (FF >= vF) return vF;
          if (FF <= pF) return pF;
          const jF = Number((Math.round((FF - pF) / WF) * WF + pF).toFixed(XF));
          return Math.min(vF, Math.max(pF, jF))
        },
        mF = (0, HF.useRef)(DF);
      mF.current = DF, (0, HF.useEffect)((() => {
        const FF = OF.current;
        if (!FF) return;
        const jF = FF => {
          var jF;
          ZF.has(FF.key) && (null === (jF = mF.current) || void 0 === jF || jF.call(mF))
        };
        return FF.addEventListener("keyup", jF), () => {
          FF.removeEventListener("keyup", jF)
        }
      }), []);
      const IF = (0, HF.useRef)(null),
        MF = (0, HF.useRef)((() => {}));
      MF.current = () => {
        null === CF || void 0 === CF || CF(!1), null === DF || void 0 === DF || DF()
      }, (0, HF.useLayoutEffect)((() => {
        const FF = IF.current,
          jF = OF.current;
        let pF = !1;
        const HF = () => {
            FF.state.active && FF.handleEnd()
          },
          oF = FF => {
            pF = Array.from(FF.touches).some((FF => FF.target instanceof Node && jF.contains(FF.target))), "touchcancel" !== FF.type || pF || HF()
          },
          vF = () => {
            pF || document.hasFocus() || HF()
          },
          WF = FF => {
            pF || FF.buttons !== 1 << [0, 2, 1][FF.button] || HF()
          };
        return jF.addEventListener("touchstart", oF, !0), jF.addEventListener("touchend", oF, !0), jF.addEventListener("touchcancel", oF, !0), window.addEventListener("blur", vF), document.addEventListener("mousedown", WF, !0), () => {
          jF.removeEventListener("touchstart", oF, !0), jF.removeEventListener("touchend", oF, !0), jF.removeEventListener("touchcancel", oF, !0), window.removeEventListener("blur", vF), document.removeEventListener("mousedown", WF, !0), document.removeEventListener("mousemove", FF.handleDrag), document.removeEventListener("mouseup", FF.handleEnd), FF.state.active && MF.current()
        }
      }), []);
      const TF = (0, HF.useRef)(!1);
      return (0, gF.i)(YF, {
        adjust: FF => {
          if (bF) return;
          const HF = null !== hF && void 0 !== hF ? hF : Math.max(WF, Math.round((vF - pF) / 20 / WF) * WF),
            oF = QF(jF + FF * HF * (zF ? -1 : 1));
          oF !== jF && (null === RF || void 0 === RF || RF(), tF(oF), null === DF || void 0 === DF || DF())
        },
        setFraction: FF => {
          if (bF) return;
          const HF = QF(pF + (zF ? 1 - FF : FF) * (vF - pF));
          HF !== jF && (TF.current || (TF.current = !0, null === RF || void 0 === RF || RF()), tF(HF))
        },
        endDrag: () => {
          TF.current && (TF.current = !1, null === DF || void 0 === DF || DF())
        }
      }), (0, iF.jsx)("div", {
        ref: OF,
        style: {
          display: "contents"
        },
        children: (0, iF.jsx)(oF.b, {
          ref: IF,
          value: jF,
          min: pF,
          max: vF,
          step: WF,
          onChange: (FF, jF) => {
            if ("keydown" !== jF.type) {
              if ("mousemove" === jF.type && 0 === jF.buttons) return void IF.current.handleEnd();
              if (IF.current.state.limit <= 0) return
            }
            tF(QF(FF))
          },
          orientation: KF,
          reverse: zF,
          tooltip: qF,
          labels: lF,
          handleLabel: sF,
          format: JF,
          onChangeStart: () => {
            null === RF || void 0 === RF || RF(), null === CF || void 0 === CF || CF(!0)
          },
          onChangeComplete: () => {
            MF.current()
          }
        })
      })
    }
    async function RF() {
      const FF = CF.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await FF.getResult() && (0, qF.reloadBloxd)()
    }

    function DF(FF) {
      let {
        label: jF,
        options: pF,
        value: HF,
        onChange: oF,
        circleInfoText: vF
      } = FF;
      return (0, iF.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, iF.jsxs)("div", {
          className: "SliderText",
          children: [jF, vF && (0, iF.jsx)(WF.b, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: vF
          })]
        }), (0, iF.jsx)(tF.c, {
          ariaLabel: jF,
          options: pF,
          value: HF,
          onChange: oF
        })]
      })
    }
  },
  6270: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF
    });
    var HF = pF(4687),
      oF = pF(2443),
      vF = pF(51),
      WF = pF(1233),
      tF = pF.n(WF),
      KF = pF(1545),
      zF = pF(4678),
      CF = pF(1571),
      qF = pF(6274),
      gF = pF(6306),
      iF = pF(691),
      lF = pF(6322),
      sF = pF(1429);

    function ZF(FF) {
      var jF;
      let {
        setApplySettingsCallback: pF
      } = FF;
      const [, WF] = (0, vF.useReducer)((FF => FF + 1), 0), tF = (0, vF.useRef)(!1), KF = (0, vF.useRef)(null);

      function ZF(FF, jF) {
        zF.d.setFromJson(FF, "player");
        const HF = zF.d.saveTexturePack();
        if (iF.G) {
          const FF = zF.d.toJson();
          HF.then((jF => {
            jF && (0, lF.e)(FF)
          }))
        } else tF.current ||= jF, KF.current !== zF.d.getId() || zF.d.getId() === oF.r.CUSTOM && tF.current ? pF((() => qF.j)) : pF(null);
        WF()
      }
      async function JF(FF) {
        if (zF.d.getId() !== FF.metaData.id) {
          if (zF.d.getId() === oF.r.CUSTOM && zF.d.getFromFolderName()) {
            const FF = CF.NotificationProvider.showPromptPopup({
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
          ZF(FF, !1)
        }
      }(0, vF.useEffect)((() => {
        KF.current = zF.d.getId()
      }), []);
      const RF = HF.b,
        DF = [RF, ...Object.values(oF.r).filter((FF => FF !== RF))];
      return (0, sF.jsx)(sF.Fragment, {
        children: (0, sF.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, sF.jsx)("div", {
            className: "TexturePackList",
            children: DF.map((FF => (0, sF.jsx)(yF, {
              id: FF,
              isSelected: FF === zF.d.getId(),
              setSelected: JF
            }, FF)))
          }), zF.d.getId() === oF.r.CUSTOM && (0, sF.jsx)(gF.c, {
            folderName: null !== (jF = zF.d.getFromFolderName()) && void 0 !== jF ? jF : null,
            onTexturePackUpdated: function(FF) {
              ZF(FF, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function yF(FF) {
      let {
        id: jF,
        isSelected: pF,
        setSelected: WF,
        disabled: zF = !1
      } = FF;
      const [CF, qF] = (0, vF.useState)(!0), [gF, iF] = (0, vF.useState)(""), [lF, ZF] = (0, vF.useState)(""), [yF, JF] = (0, vF.useState)(""), RF = (0, vF.useRef)({});
      return (0, vF.useEffect)((() => {
        (0, HF.j)(jF).then((FF => {
          var jF;
          FF && (RF.current = FF, qF(!1), iF(RF.current.metaData.name), ZF(RF.current.metaData.author), JF(null !== (jF = RF.current.metaData.previewImage) && void 0 !== jF ? jF : ""))
        })).catch((FF => {
          console.warn(`Failed to fetch texture pack ${jF}`, FF)
        }))
      }), [jF]), (0, sF.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": zF || void 0,
        className: tF()("TexturePack", {
          Selected: pF,
          Custom: jF === oF.r.CUSTOM,
          Disabled: zF
        }),
        onClick: () => {
          CF || zF || WF(RF.current)
        },
        children: [(0, sF.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: yF ? `url(${yF})` : void 0
          }
        }), CF && (0, sF.jsx)("div", {
          className: "TexturePackName",
          children: (0, sF.jsx)(KF.b, {})
        }), !CF && gF && (0, sF.jsx)("div", {
          className: "TexturePackName",
          children: gF
        }), !CF && lF && (0, sF.jsx)("div", {
          className: "TexturePackAuthor",
          children: lF
        })]
      })
    }
  },
  6312: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => WF,
      g: () => vF
    });
    var HF = pF(4103);
    const oF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function vF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const HF = {};
      for (const oF in pF) HF[oF] = `\0${oF}\0`;
      return FF(jF, HF).replace(/\0(\w+)\0/g, ((FF, jF) => pF[jF]))
    }

    function WF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function tF(FF) {
      const jF = new Map(FF.map((FF => [KF(FF).join("."), FF])));
      if (0 === jF.size) return [];
      const pF = CF([...jF.values()]);
      return 0 === pF[0].length ? [] : pF
    }

    function KF(FF) {
      return oF.map((jF => jF(FF)))
    }
    const zF = oF.map((FF => new Set(HF.e.map(FF)).size));

    function CF(FF) {
      const jF = oF.map((jF => new Set(FF.map(jF)))),
        pF = jF.reduce(((FF, jF) => FF * jF.size), 1),
        HF = jF.every(((FF, jF) => 1 === FF.size || FF.size === zF[jF]));
      if (pF === FF.length && HF) return [oF.filter(((FF, pF) => 1 === jF[pF].size)).map((jF => jF(FF[0])))];
      let vF = null;
      for (let WF = 0; WF < oF.length; WF++) {
        if (1 === jF[WF].size) continue;
        const pF = qF(FF, oF[WF]).flatMap(CF);
        (null === vF || pF.length < vF.length) && (vF = pF)
      }
      return vF
    }

    function qF(FF, jF) {
      const pF = new Map;
      for (const oF of FF) {
        var HF;
        const FF = jF(oF);
        pF.set(FF, [...null !== (HF = pF.get(FF)) && void 0 !== HF ? HF : [], oF])
      }
      return [...pF.values()]
    }
  },
  6299: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF
    });
    var HF = pF(51);
    const oF = new WeakMap,
      vF = FF => {
        var jF;
        const pF = FF.closest("[data-pad-slider]");
        return pF && null !== (jF = oF.get(pF)) && void 0 !== jF ? jF : null
      },
      WF = (FF, jF) => {
        const pF = (0, HF.useRef)(jF);
        pF.current = jF, (0, HF.useEffect)((() => {
          if (FF.current) return ((FF, jF) => (oF.set(FF, jF), () => {
            oF.get(FF) === jF && oF.delete(FF)
          }))(FF.current, {
            adjust: FF => {
              pF.current.adjust(FF)
            },
            setFraction: FF => {
              pF.current.setFraction(FF)
            },
            endDrag: () => {
              pF.current.endDrag()
            }
          })
        }), [FF])
      }
  },
  6327: (FF, jF, pF) => {
    function HF(FF, jF) {
      return WF(FF, jF)
    }

    function oF(FF, jF) {
      return WF(vF(FF), vF(jF))
    }

    function vF(FF) {
      var jF, pF, HF, oF, vF;
      return {
        textureOverrides: null !== (jF = FF.textureOverrides) && void 0 !== jF ? jF : {},
        modelOverrides: null !== (pF = FF.modelOverrides) && void 0 !== pF ? pF : {},
        skyBoxes: null !== (HF = FF.skyBoxes) && void 0 !== HF ? HF : {},
        customCss: null !== (oF = FF.customCss) && void 0 !== oF ? oF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vF = FF.animations) && void 0 !== vF ? vF : {}
      }
    }

    function WF(FF, jF) {
      if (FF === jF) return !0;
      if ("object" !== typeof FF || "object" !== typeof jF || null === FF || null === jF || Array.isArray(FF) !== Array.isArray(jF)) return !1;
      const pF = FF,
        HF = jF,
        oF = Object.keys(pF);
      return oF.length === Object.keys(HF).length && oF.every((FF => Object.prototype.hasOwnProperty.call(HF, FF) && WF(pF[FF], HF[FF])))
    }
    pF.d(jF, {
      b: () => oF,
      d: () => HF
    })
  },
  6322: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      f: () => tF
    });
    var HF = pF(2443),
      oF = pF(6327);
    let vF = null;

    function WF(FF) {
      vF = {
        pack: FF.metaData.id === HF.e ? null : FF
      }
    }

    function tF(FF) {
      return !(null === vF || !(0, oF.d)(vF.pack, FF)) && (vF = null, !0)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);