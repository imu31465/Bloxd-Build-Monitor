export const id = 131;
export const ids = [131];
export const modules = {
  7313: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1709),
      uN = eN(1811),
      KN = eN(4788),
      HN = eN(817),
      FN = eN(4752),
      fN = eN(6051),
      rN = eN(1521);

    function dN(NN) {
      let {
        game: nN
      } = NN;
      const eN = (0, HN.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tN = (0, FN.i)(nN, eN),
        dN = (0, KN.g)(tN),
        LN = void 0 !== dN.blurhash;
      return (0, rN.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [dN.isLoading && !LN && (0, rN.jsx)(uN.c, {
          loaderType: "Secondary"
        }), !dN.failed && (null !== dN.src || LN) && (0, rN.jsx)("div", {
          className: ON()("SchematicImage", fN.h, {
            SchematicImageFadeIn: dN.fadeIn && !LN
          }),
          style: (0, fN.f)(dN),
          children: (0, rN.jsx)(fN.b, {
            image: dN
          })
        }), dN.failed && (0, rN.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rN.jsx)(VN.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7451: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => TN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(7380),
      KN = eN(1811),
      HN = eN(1441),
      FN = eN(5633),
      fN = eN(5762),
      rN = eN(1709),
      dN = eN(5641),
      LN = eN(7456),
      BN = eN(7463),
      jN = eN(1521);

    function TN(NN) {
      let {
        folderName: nN,
        onTexturePackUpdated: ON,
        disabled: TN = !1,
        maxFileSizeMb: hN,
        packOwner: RN
      } = NN;
      const {
        t: XN
      } = (0, HN.D)(), [YN, gN] = (0, tN.useState)(!1), [JN, iN] = (0, tN.useState)(null), [wN, ZN] = (0, tN.useState)(null), bN = (0, tN.useRef)(null);
      async function GN(NN) {
        gN(!0);
        try {
          const nN = await (0, FN.p)(NN);
          if ("customGame" === RN && (0, fN.l)(nN)) return void iN(XN(fN.e));
          if (void 0 !== hN) {
            const NN = JSON.stringify(nN).length / 1048576;
            if (NN > hN) return void iN(XN("customTexturePack:packTooBig", {
              size: NN.toFixed(1),
              max: hN
            }))
          }
          iN(null), ZN(null), ON(nN), bN.current = nN,
            function(NN, nN) {
              const tN = NN.modelOverrides;
              tN && Promise.all([eN.e(267), eN.e(266)]).then((() => eN(37629))).then((eN => {
                let {
                  packDisplayName: ON,
                  refusedPackModels: VN,
                  packModelSummary: uN
                } = eN;
                const KN = ON(NN.metaData);
                nN(uN(KN, VN(KN, tN, !1)))
              })).catch((NN => {
                console.error("Checking the texture pack's models failed:", NN)
              }))
            }(nN, (NN => {
              bN.current === nN && ZN(NN)
            }))
        } catch (nN) {
          if (nN instanceof dN.b) {
            const NN = "customTexturePack:invalidPack" !== nN.translationKey || (0, BN.f)() ? nN.translationKey : "customTexturePack:invalidPackZip";
            iN((0, LN.g)(XN, NN, nN.params))
          } else console.error("Couldn't read the texture pack", nN), iN(XN("customTexturePack:errorTitle"))
        } finally {
          gN(!1)
        }
      }
      const {
        getRootProps: sN,
        getInputProps: cN,
        isDragActive: oN,
        open: yN
      } = (0, uN.d)({
        onDrop: GN,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: TN
      });
      return (0, jN.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, jN.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [XN("settingsMenu:customTextureWarning"), ".", (0, jN.jsx)("br", {}), XN("settingsMenu:viewDocumentation"), ":", " ", (0, jN.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), JN && (0, jN.jsxs)("div", {
          className: "CustomTextureError",
          children: [XN("general:error"), ": ", JN]
        }), wN && (0, jN.jsx)("div", {
          className: "CustomTextureError",
          children: wN
        }), (0, jN.jsxs)("div", {
          ...sN({
            className: VN()("CustomTextureFolderUpload", {
              ActiveDrag: oN,
              Disabled: TN
            })
          }),
          children: [(0, jN.jsx)("input", {
            ...cN({
              webkitdirectory: "true"
            })
          }), YN && (0, jN.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, jN.jsx)(KN.c, {})
          }), !YN && !oN && nN && (0, jN.jsxs)(jN.Fragment, {
            children: [(0, jN.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, jN.jsx)(rN.d, {
                name: "folder-image"
              })
            }), (0, jN.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: nN
            })]
          }), !YN && (oN || !nN) && (0, jN.jsxs)(jN.Fragment, {
            children: [(0, jN.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, jN.jsx)(rN.d, {
                name: "up-from-bracket"
              })
            }), (0, jN.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: XN((0, BN.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !YN && (0, jN.jsx)(BN.b, {
            disabled: TN,
            openFolderPicker: yN,
            onFiles: NN => {
              GN(NN)
            }
          })]
        })]
      })
    }
  },
  7463: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      f: () => FN
    });
    var tN = eN(77),
      ON = eN(1797),
      VN = eN(1441),
      uN = eN(125),
      KN = eN(5587),
      HN = eN(1521);

    function FN() {
      return !(0, uN.isMobile)()
    }

    function fN(NN) {
      let {
        disabled: nN,
        openFolderPicker: eN,
        onFiles: uN
      } = NN;
      const {
        t: fN
      } = (0, VN.D)(), rN = (0, tN.useRef)(null);
      return (0, HN.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, HN.jsx)("input", {
          ref: rN,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(NN) {
            const nN = Array.from(NN.target.files);
            NN.target.value = "", uN(nN)
          }
        }), FN() && (0, HN.jsx)(ON.f, {
          disabled: nN,
          onClick: eN,
          children: fN("general:chooseFolder")
        }), (0, HN.jsx)(ON.f, {
          disabled: nN,
          onClick: () => {
            (0, KN.h)(rN.current)
          },
          children: fN("general:chooseZip")
        })]
      })
    }
  },
  7421: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => BN,
      h: () => YN,
      i: () => jN,
      m: () => XN
    });
    var tN = eN(77),
      ON = eN(7425),
      VN = eN(6267),
      uN = eN(1676),
      KN = eN(4695),
      HN = eN(1354),
      FN = eN.n(HN),
      fN = eN(1666),
      rN = eN(2152),
      dN = eN(7447),
      LN = eN(1521);

    function BN(NN) {
      let {
        label: nN,
        onClick: eN,
        checked: tN,
        circleInfoText: ON,
        className: KN,
        disabled: HN,
        note: fN
      } = NN;
      return (0, LN.jsxs)("div", {
        "aria-disabled": HN || void 0,
        "data-pad-focusable": !0,
        className: FN()("SettingBox CheckboxContainer", {
          [KN]: KN,
          SettingBoxDisabled: HN
        }),
        onClick: () => {
          HN || eN(!tN)
        },
        children: [(0, LN.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, LN.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, LN.jsx)(VN.e, {
              className: "SettingsCheckbox",
              checked: tN,
              disabled: HN,
              onChange: () => {}
            })
          }), (0, LN.jsxs)("div", {
            className: "CheckboxText",
            children: [nN, ON && (0, LN.jsx)("span", {
              onClick: NN => NN.stopPropagation(),
              children: (0, LN.jsx)(uN.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: ON
              })
            })]
          })]
        }), fN && (0, LN.jsx)("div", {
          className: "SettingNote",
          children: fN
        })]
      })
    }

    function jN(NN) {
      let {
        name: nN,
        onChange: eN,
        min: ON,
        max: VN,
        step: KN,
        initValue: HN,
        circleInfoText: fN,
        format: rN,
        formatLabel: dN = rN,
        className: BN,
        padStep: jN,
        disabled: TN = !1,
        selectableMax: hN,
        cappedNote: XN,
        cappedNoteOnPush: YN = !1,
        note: gN,
        onChangeComplete: JN,
        labelAction: iN
      } = NN;
      const [wN, ZN] = (0, tN.useState)(HN), bN = (0, tN.useRef)(HN), [GN, sN] = (0, tN.useState)(!1);
      (0, tN.useEffect)((() => {
        HN !== bN.current && sN(!1), bN.current = HN, ZN(HN)
      }), [HN]), (0, tN.useEffect)((() => {
        sN(!1)
      }), [hN]);
      const cN = void 0 !== hN && hN < VN,
        oN = cN ? {
          "--slider-selectable": (hN - ON) / (VN - ON)
        } : void 0,
        yN = cN && XN && (!YN || GN) ? XN : gN,
        CN = (0, LN.jsxs)("div", {
          className: "SliderText",
          children: [`${nN}: ${dN?dN(wN):wN}`, fN && (0, LN.jsx)(uN.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: fN
          })]
        });
      return (0, LN.jsxs)("div", {
        className: FN()("SettingBox SettingsSliderDiv", {
          [BN]: BN,
          SettingBoxDisabled: TN,
          SliderCapped: cN
        }),
        style: oN,
        children: [void 0 === iN && CN, void 0 !== iN && (0, LN.jsxs)("div", {
          className: "SliderHeader",
          children: [CN, iN]
        }), (0, LN.jsx)("div", {
          className: "SliderDiv",
          children: (0, LN.jsx)(RN, {
            value: wN,
            min: ON,
            max: VN,
            step: KN,
            onChange: NN => {
              if (cN && NN > hN && sN(!0), cN && NN >= hN && wN === hN) return;
              const nN = cN ? Math.min(NN, hN) : NN;
              cN && nN < hN && sN(!1), bN.current = nN, ZN(nN), eN(nN)
            },
            onChangeComplete: JN && (() => {
              JN(bN.current)
            }),
            format: rN,
            padStep: jN,
            disabled: TN
          })
        }), yN && (0, LN.jsx)("div", {
          className: "SettingNote",
          children: yN
        })]
      })
    }
    const TN = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function hN(NN) {
      var nN;
      return (null !== (nN = String(NN).split(".")[1]) && void 0 !== nN ? nN : "").length
    }

    function RN(NN) {
      let {
        value: nN,
        min: eN,
        max: VN,
        step: uN,
        onChange: KN,
        orientation: HN,
        reverse: FN,
        setIsChanging: fN,
        tooltip: rN,
        labels: BN,
        handleLabel: jN,
        format: RN,
        onChangeStart: XN,
        onChangeComplete: YN,
        padStep: gN,
        disabled: JN = !1
      } = NN;
      const iN = (0, tN.useRef)(null),
        wN = (0, tN.useRef)(null);
      (0, tN.useLayoutEffect)((() => {
        var NN, nN, eN;
        const tN = null !== (NN = null === (nN = iN.current) || void 0 === nN ? void 0 : nN.querySelector(".rangeslider")) && void 0 !== NN ? NN : null;
        null === tN || void 0 === tN || tN.setAttribute("data-pad-slider", ""), null === tN || void 0 === tN || tN.setAttribute("data-pad-focusable", ""), null === tN || void 0 === tN || null === (eN = tN.querySelector(".rangeslider__handle")) || void 0 === eN || eN.setAttribute("data-pad-slider-handle", ""), wN.current = tN
      }), []), (0, tN.useLayoutEffect)((() => {
        var NN, nN;
        JN ? null === (NN = wN.current) || void 0 === NN || NN.setAttribute("aria-disabled", "true") : null === (nN = wN.current) || void 0 === nN || nN.removeAttribute("aria-disabled")
      }), [JN]);
      const ZN = Math.max(hN(uN), hN(eN)),
        bN = NN => {
          if (NN >= VN) return VN;
          if (NN <= eN) return eN;
          const nN = Number((Math.round((NN - eN) / uN) * uN + eN).toFixed(ZN));
          return Math.min(VN, Math.max(eN, nN))
        },
        GN = (0, tN.useRef)(YN);
      GN.current = YN, (0, tN.useEffect)((() => {
        const NN = iN.current;
        if (!NN) return;
        const nN = NN => {
          var nN;
          TN.has(NN.key) && (null === (nN = GN.current) || void 0 === nN || nN.call(GN))
        };
        return NN.addEventListener("keyup", nN), () => {
          NN.removeEventListener("keyup", nN)
        }
      }), []);
      const sN = (0, tN.useRef)(null),
        cN = (0, tN.useRef)((() => {}));
      cN.current = () => {
        null === fN || void 0 === fN || fN(!1), null === YN || void 0 === YN || YN()
      }, (0, tN.useLayoutEffect)((() => {
        const NN = sN.current,
          nN = iN.current;
        let eN = !1;
        const tN = () => {
            NN.state.active && NN.handleEnd()
          },
          ON = NN => {
            eN = Array.from(NN.touches).some((NN => NN.target instanceof Node && nN.contains(NN.target))), "touchcancel" !== NN.type || eN || tN()
          },
          VN = () => {
            eN || document.hasFocus() || tN()
          },
          uN = NN => {
            eN || NN.buttons !== 1 << [0, 2, 1][NN.button] || tN()
          };
        return nN.addEventListener("touchstart", ON, !0), nN.addEventListener("touchend", ON, !0), nN.addEventListener("touchcancel", ON, !0), window.addEventListener("blur", VN), document.addEventListener("mousedown", uN, !0), () => {
          nN.removeEventListener("touchstart", ON, !0), nN.removeEventListener("touchend", ON, !0), nN.removeEventListener("touchcancel", ON, !0), window.removeEventListener("blur", VN), document.removeEventListener("mousedown", uN, !0), document.removeEventListener("mousemove", NN.handleDrag), document.removeEventListener("mouseup", NN.handleEnd), NN.state.active && cN.current()
        }
      }), []);
      const oN = (0, tN.useRef)(!1);
      return (0, dN.f)(wN, {
        adjust: NN => {
          if (JN) return;
          const tN = null !== gN && void 0 !== gN ? gN : Math.max(uN, Math.round((VN - eN) / 20 / uN) * uN),
            ON = bN(nN + NN * tN * (FN ? -1 : 1));
          ON !== nN && (null === XN || void 0 === XN || XN(), KN(ON), null === YN || void 0 === YN || YN())
        },
        setFraction: NN => {
          if (JN) return;
          const tN = bN(eN + (FN ? 1 - NN : NN) * (VN - eN));
          tN !== nN && (oN.current || (oN.current = !0, null === XN || void 0 === XN || XN()), KN(tN))
        },
        endDrag: () => {
          oN.current && (oN.current = !1, null === YN || void 0 === YN || YN())
        }
      }), (0, LN.jsx)("div", {
        ref: iN,
        style: {
          display: "contents"
        },
        children: (0, LN.jsx)(ON.e, {
          ref: sN,
          value: nN,
          min: eN,
          max: VN,
          step: uN,
          onChange: (NN, nN) => {
            if ("keydown" !== nN.type) {
              if ("mousemove" === nN.type && 0 === nN.buttons) return void sN.current.handleEnd();
              if (sN.current.state.limit <= 0) return
            }
            KN(bN(NN))
          },
          orientation: HN,
          reverse: FN,
          tooltip: rN,
          labels: BN,
          handleLabel: jN,
          format: RN,
          onChangeStart: () => {
            null === XN || void 0 === XN || XN(), null === fN || void 0 === fN || fN(!0)
          },
          onChangeComplete: () => {
            cN.current()
          }
        })
      })
    }
    async function XN() {
      const NN = fN.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await NN.getResult() && (0, rN.reloadBloxd)()
    }

    function YN(NN) {
      let {
        label: nN,
        options: eN,
        value: tN,
        onChange: ON,
        circleInfoText: VN
      } = NN;
      return (0, LN.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, LN.jsxs)("div", {
          className: "SliderText",
          children: [nN, VN && (0, LN.jsx)(uN.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: VN
          })]
        }), (0, LN.jsx)(KN.b, {
          ariaLabel: nN,
          options: eN,
          value: tN,
          onChange: ON
        })]
      })
    }
  },
  7415: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => TN,
      e: () => hN
    });
    var tN = eN(5633),
      ON = eN(2788),
      VN = eN(77),
      uN = eN(1354),
      KN = eN.n(uN),
      HN = eN(1811),
      FN = eN(5629),
      fN = eN(1666),
      rN = eN(7421),
      dN = eN(7451),
      LN = eN(1060),
      BN = eN(7470),
      jN = eN(1521);

    function TN(NN) {
      var nN;
      let {
        setApplySettingsCallback: eN
      } = NN;
      const [, uN] = (0, VN.useReducer)((NN => NN + 1), 0), KN = (0, VN.useRef)(!1), HN = (0, VN.useRef)(null);

      function TN(NN, nN) {
        FN.c.setFromJson(NN, "player");
        const tN = FN.c.saveTexturePack();
        if (LN.F) {
          const NN = FN.c.toJson();
          tN.then((nN => {
            nN && (0, BN.b)(NN)
          }))
        } else KN.current ||= nN, HN.current !== FN.c.getId() || FN.c.getId() === ON.s.CUSTOM && KN.current ? eN((() => rN.m)) : eN(null);
        uN()
      }
      async function RN(NN) {
        if (FN.c.getId() !== NN.metaData.id) {
          if (FN.c.getId() === ON.s.CUSTOM && FN.c.getFromFolderName()) {
            const NN = fN.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await NN.getResult()) return
          }
          TN(NN, !1)
        }
      }(0, VN.useEffect)((() => {
        HN.current = FN.c.getId()
      }), []);
      const XN = tN.b,
        YN = [XN, ...Object.values(ON.s).filter((NN => NN !== XN))];
      return (0, jN.jsx)(jN.Fragment, {
        children: (0, jN.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, jN.jsx)("div", {
            className: "TexturePackList",
            children: YN.map((NN => (0, jN.jsx)(hN, {
              id: NN,
              isSelected: NN === FN.c.getId(),
              setSelected: RN
            }, NN)))
          }), FN.c.getId() === ON.s.CUSTOM && (0, jN.jsx)(dN.b, {
            folderName: null !== (nN = FN.c.getFromFolderName()) && void 0 !== nN ? nN : null,
            onTexturePackUpdated: function(NN) {
              TN(NN, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function hN(NN) {
      let {
        id: nN,
        isSelected: eN,
        setSelected: uN,
        disabled: FN = !1
      } = NN;
      const [fN, rN] = (0, VN.useState)(!0), [dN, LN] = (0, VN.useState)(""), [BN, TN] = (0, VN.useState)(""), [hN, RN] = (0, VN.useState)(""), XN = (0, VN.useRef)({});
      return (0, VN.useEffect)((() => {
        (0, tN.m)(nN).then((NN => {
          var nN;
          NN && (XN.current = NN, rN(!1), LN(XN.current.metaData.name), TN(XN.current.metaData.author), RN(null !== (nN = XN.current.metaData.previewImage) && void 0 !== nN ? nN : ""))
        })).catch((NN => {
          console.warn(`Failed to fetch texture pack ${nN}`, NN)
        }))
      }), [nN]), (0, jN.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": FN || void 0,
        className: KN()("TexturePack", {
          Selected: eN,
          Custom: nN === ON.s.CUSTOM,
          Disabled: FN
        }),
        onClick: () => {
          fN || FN || uN(XN.current)
        },
        children: [(0, jN.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: hN ? `url(${hN})` : void 0
          }
        }), fN && (0, jN.jsx)("div", {
          className: "TexturePackName",
          children: (0, jN.jsx)(HN.c, {})
        }), !fN && dN && (0, jN.jsx)("div", {
          className: "TexturePackName",
          children: dN
        }), !fN && BN && (0, jN.jsx)("div", {
          className: "TexturePackAuthor",
          children: BN
        })]
      })
    }
  },
  7456: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      e: () => uN,
      g: () => VN
    });
    var tN = eN(5290);
    const ON = [NN => NN.strict ? "strict" : "nonStrict", NN => NN.program];

    function VN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tN = {};
      for (const ON in eN) tN[ON] = `\0${ON}\0`;
      return NN(nN, tN).replace(/\0(\w+)\0/g, ((NN, nN) => eN[nN]))
    }

    function uN(NN) {
      return null === NN.file ? null : NN.line > 0 ? `${NN.file}:${NN.line}` : NN.file
    }

    function KN(NN) {
      const nN = new Map(NN.map((NN => [HN(NN).join("."), NN])));
      if (0 === nN.size) return [];
      const eN = fN([...nN.values()]);
      return 0 === eN[0].length ? [] : eN
    }

    function HN(NN) {
      return ON.map((nN => nN(NN)))
    }
    const FN = ON.map((NN => new Set(tN.d.map(NN)).size));

    function fN(NN) {
      const nN = ON.map((nN => new Set(NN.map(nN)))),
        eN = nN.reduce(((NN, nN) => NN * nN.size), 1),
        tN = nN.every(((NN, nN) => 1 === NN.size || NN.size === FN[nN]));
      if (eN === NN.length && tN) return [ON.filter(((NN, eN) => 1 === nN[eN].size)).map((nN => nN(NN[0])))];
      let VN = null;
      for (let uN = 0; uN < ON.length; uN++) {
        if (1 === nN[uN].size) continue;
        const eN = rN(NN, ON[uN]).flatMap(fN);
        (null === VN || eN.length < VN.length) && (VN = eN)
      }
      return VN
    }

    function rN(NN, nN) {
      const eN = new Map;
      for (const ON of NN) {
        var tN;
        const NN = nN(ON);
        eN.set(NN, [...null !== (tN = eN.get(NN)) && void 0 !== tN ? tN : [], ON])
      }
      return [...eN.values()]
    }
  },
  7447: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      f: () => uN
    });
    var tN = eN(77);
    const ON = new WeakMap,
      VN = NN => {
        var nN;
        const eN = NN.closest("[data-pad-slider]");
        return eN && null !== (nN = ON.get(eN)) && void 0 !== nN ? nN : null
      },
      uN = (NN, nN) => {
        const eN = (0, tN.useRef)(nN);
        eN.current = nN, (0, tN.useEffect)((() => {
          if (NN.current) return ((NN, nN) => (ON.set(NN, nN), () => {
            ON.get(NN) === nN && ON.delete(NN)
          }))(NN.current, {
            adjust: NN => {
              eN.current.adjust(NN)
            },
            setFraction: NN => {
              eN.current.setFraction(NN)
            },
            endDrag: () => {
              eN.current.endDrag()
            }
          })
        }), [NN])
      }
  },
  7475: (NN, nN, eN) => {
    function tN(NN, nN) {
      return uN(NN, nN)
    }

    function ON(NN, nN) {
      return uN(VN(NN), VN(nN))
    }

    function VN(NN) {
      var nN, eN, tN, ON, VN;
      return {
        textureOverrides: null !== (nN = NN.textureOverrides) && void 0 !== nN ? nN : {},
        modelOverrides: null !== (eN = NN.modelOverrides) && void 0 !== eN ? eN : {},
        skyBoxes: null !== (tN = NN.skyBoxes) && void 0 !== tN ? tN : {},
        customCss: null !== (ON = NN.customCss) && void 0 !== ON ? ON : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (VN = NN.animations) && void 0 !== VN ? VN : {}
      }
    }

    function uN(NN, nN) {
      if (NN === nN) return !0;
      if ("object" !== typeof NN || "object" !== typeof nN || null === NN || null === nN || Array.isArray(NN) !== Array.isArray(nN)) return !1;
      const eN = NN,
        tN = nN,
        ON = Object.keys(eN);
      return ON.length === Object.keys(tN).length && ON.every((NN => Object.prototype.hasOwnProperty.call(tN, NN) && uN(eN[NN], tN[NN])))
    }
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    })
  },
  7470: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      d: () => KN
    });
    var tN = eN(2788),
      ON = eN(7475);
    let VN = null;

    function uN(NN) {
      VN = {
        pack: NN.metaData.id === tN.d ? null : NN
      }
    }

    function KN(NN) {
      return !(null === VN || !(0, ON.f)(VN.pack, NN)) && (VN = null, !0)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);