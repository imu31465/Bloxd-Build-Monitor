export const id = 119;
export const ids = [119];
export const modules = {
  6051: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1581),
      AC = lC(1572),
      KC = lC(5039),
      LC = lC(157),
      vC = lC(5103),
      bC = lC(5075),
      cC = lC(1431);

    function hC(CC) {
      let {
        game: DC
      } = CC;
      const lC = (0, LC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        oC = (0, vC.h)(DC, lC),
        hC = (0, KC.h)(oC),
        kC = void 0 !== hC.blurhash;
      return (0, cC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
          loaderType: "Secondary"
        }), !hC.failed && (null !== hC.src || kC) && (0, cC.jsx)("div", {
          className: aC()("SchematicImage", bC.j, {
            SchematicImageFadeIn: hC.fadeIn && !kC
          }),
          style: (0, bC.i)(hC),
          children: (0, cC.jsx)(bC.e, {
            image: hC
          })
        }), hC.failed && (0, cC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cC.jsx)(PC.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6183: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => yC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(6126),
      KC = lC(1572),
      LC = lC(1312),
      vC = lC(4603),
      bC = lC(4755),
      cC = lC(1581),
      hC = lC(4609),
      kC = lC(6189),
      QC = lC(6214),
      rC = lC(1431);

    function yC(CC) {
      let {
        folderName: DC,
        onTexturePackUpdated: aC,
        disabled: yC = !1,
        maxFileSizeMb: iC,
        packOwner: XC
      } = CC;
      const {
        t: RC
      } = (0, LC.E)(), [EC, xC] = (0, oC.useState)(!1), [nC, wC] = (0, oC.useState)(null), [uC, jC] = (0, oC.useState)(null), SC = (0, oC.useRef)(null);
      async function BC(CC) {
        xC(!0);
        try {
          const DC = await (0, vC.l)(CC);
          if ("customGame" === XC && (0, bC.l)(DC)) return void wC(RC(bC.e));
          if (void 0 !== iC) {
            const CC = JSON.stringify(DC).length / 1048576;
            if (CC > iC) return void wC(RC("customTexturePack:packTooBig", {
              size: CC.toFixed(1),
              max: iC
            }))
          }
          wC(null), jC(null), aC(DC), SC.current = DC,
            function(CC, DC) {
              const oC = CC.modelOverrides;
              oC && Promise.all([lC.e(238), lC.e(237)]).then((() => lC(35992))).then((lC => {
                let {
                  packDisplayName: aC,
                  refusedPackModels: PC,
                  packModelSummary: AC
                } = lC;
                const KC = aC(CC.metaData);
                DC(AC(KC, PC(KC, oC, !1)))
              })).catch((CC => {
                console.error("Checking the texture pack's models failed:", CC)
              }))
            }(DC, (CC => {
              SC.current === DC && jC(CC)
            }))
        } catch (DC) {
          if (DC instanceof hC.c) {
            const CC = "customTexturePack:invalidPack" !== DC.translationKey || (0, QC.i)() ? DC.translationKey : "customTexturePack:invalidPackZip";
            wC((0, kC.k)(RC, CC, DC.params))
          } else console.error("Couldn't read the texture pack", DC), wC(RC("customTexturePack:errorTitle"))
        } finally {
          xC(!1)
        }
      }
      const {
        getRootProps: sC,
        getInputProps: ZC,
        isDragActive: UC,
        open: TC
      } = (0, AC.d)({
        onDrop: BC,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: yC
      });
      return (0, rC.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, rC.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [RC("settingsMenu:customTextureWarning"), ".", (0, rC.jsx)("br", {}), RC("settingsMenu:viewDocumentation"), ":", " ", (0, rC.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), nC && (0, rC.jsxs)("div", {
          className: "CustomTextureError",
          children: [RC("general:error"), ": ", nC]
        }), uC && (0, rC.jsx)("div", {
          className: "CustomTextureError",
          children: uC
        }), (0, rC.jsxs)("div", {
          ...sC({
            className: PC()("CustomTextureFolderUpload", {
              ActiveDrag: UC,
              Disabled: yC
            })
          }),
          children: [(0, rC.jsx)("input", {
            ...ZC({
              webkitdirectory: "true"
            })
          }), EC && (0, rC.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, rC.jsx)(KC.e, {})
          }), !EC && !UC && DC && (0, rC.jsxs)(rC.Fragment, {
            children: [(0, rC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, rC.jsx)(cC.b, {
                name: "folder-image"
              })
            }), (0, rC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: DC
            })]
          }), !EC && (UC || !DC) && (0, rC.jsxs)(rC.Fragment, {
            children: [(0, rC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, rC.jsx)(cC.b, {
                name: "up-from-bracket"
              })
            }), (0, rC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: RC((0, QC.i)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !EC && (0, rC.jsx)(QC.e, {
            disabled: yC,
            openFolderPicker: TC,
            onFiles: CC => {
              BC(CC)
            }
          })]
        })]
      })
    }
  },
  6214: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => vC
    });
    var oC = lC(81),
      aC = lC(1700),
      PC = lC(1312),
      AC = lC(125),
      KC = lC(4573),
      LC = lC(1431);

    function vC() {
      return !(0, AC.isMobile)()
    }

    function bC(CC) {
      let {
        disabled: DC,
        openFolderPicker: lC,
        onFiles: AC
      } = CC;
      const {
        t: bC
      } = (0, PC.E)(), cC = (0, oC.useRef)(null);
      return (0, LC.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, LC.jsx)("input", {
          ref: cC,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(CC) {
            const DC = Array.from(CC.target.files);
            CC.target.value = "", AC(DC)
          }
        }), vC() && (0, LC.jsx)(aC.f, {
          disabled: DC,
          onClick: lC,
          children: bC("general:chooseFolder")
        }), (0, LC.jsx)(aC.f, {
          disabled: DC,
          onClick: () => {
            (0, KC.h)(cC.current)
          },
          children: bC("general:chooseZip")
        })]
      })
    }
  },
  6157: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => QC,
      d: () => EC,
      f: () => rC,
      g: () => RC
    });
    var oC = lC(81),
      aC = lC(6160),
      PC = lC(5380),
      AC = lC(1621),
      KC = lC(4426),
      LC = lC(1214),
      vC = lC.n(LC),
      bC = lC(1607),
      cC = lC(2004),
      hC = lC(6174),
      kC = lC(1431);

    function QC(CC) {
      let {
        label: DC,
        onClick: lC,
        checked: oC,
        circleInfoText: aC,
        className: KC,
        disabled: LC,
        note: bC
      } = CC;
      return (0, kC.jsxs)("div", {
        "aria-disabled": LC || void 0,
        "data-pad-focusable": !0,
        className: vC()("SettingBox CheckboxContainer", {
          [KC]: KC,
          SettingBoxDisabled: LC
        }),
        onClick: () => {
          LC || lC(!oC)
        },
        children: [(0, kC.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, kC.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, kC.jsx)(PC.c, {
              className: "SettingsCheckbox",
              checked: oC,
              disabled: LC,
              onChange: () => {}
            })
          }), (0, kC.jsxs)("div", {
            className: "CheckboxText",
            children: [DC, aC && (0, kC.jsx)("span", {
              onClick: CC => CC.stopPropagation(),
              children: (0, kC.jsx)(AC.d, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: aC
              })
            })]
          })]
        }), bC && (0, kC.jsx)("div", {
          className: "SettingNote",
          children: bC
        })]
      })
    }

    function rC(CC) {
      let {
        name: DC,
        onChange: lC,
        min: aC,
        max: PC,
        step: KC,
        initValue: LC,
        circleInfoText: bC,
        format: cC,
        className: hC,
        padStep: QC,
        disabled: rC = !1,
        selectableMax: yC,
        cappedNote: iC,
        note: RC,
        onChangeComplete: EC,
        labelAction: xC
      } = CC;
      const [nC, wC] = (0, oC.useState)(LC), uC = (0, oC.useRef)(LC);
      (0, oC.useEffect)((() => {
        uC.current = LC, wC(LC)
      }), [LC]);
      const jC = void 0 !== yC && yC < PC,
        SC = jC ? {
          "--slider-selectable": (yC - aC) / (PC - aC)
        } : void 0,
        BC = jC && iC ? iC : RC,
        sC = (0, kC.jsxs)("div", {
          className: "SliderText",
          children: [`${DC}: ${cC?cC(nC):nC}`, bC && (0, kC.jsx)(AC.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: bC
          })]
        });
      return (0, kC.jsxs)("div", {
        className: vC()("SettingBox SettingsSliderDiv", {
          [hC]: hC,
          SettingBoxDisabled: rC,
          SliderCapped: jC
        }),
        style: SC,
        children: [void 0 === xC && sC, void 0 !== xC && (0, kC.jsxs)("div", {
          className: "SliderHeader",
          children: [sC, xC]
        }), (0, kC.jsx)("div", {
          className: "SliderDiv",
          children: (0, kC.jsx)(XC, {
            value: nC,
            min: aC,
            max: PC,
            step: KC,
            onChange: CC => {
              if (jC && CC >= yC && nC === yC) return;
              const DC = jC ? Math.min(CC, yC) : CC;
              uC.current = DC, wC(DC), lC(DC)
            },
            onChangeComplete: EC && (() => {
              EC(uC.current)
            }),
            format: cC,
            padStep: QC,
            disabled: rC
          })
        }), BC && (0, kC.jsx)("div", {
          className: "SettingNote",
          children: BC
        })]
      })
    }
    const yC = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function iC(CC) {
      var DC;
      return (null !== (DC = String(CC).split(".")[1]) && void 0 !== DC ? DC : "").length
    }

    function XC(CC) {
      let {
        value: DC,
        min: lC,
        max: PC,
        step: AC,
        onChange: KC,
        orientation: LC,
        reverse: vC,
        setIsChanging: bC,
        tooltip: cC,
        labels: QC,
        handleLabel: rC,
        format: XC,
        onChangeStart: RC,
        onChangeComplete: EC,
        padStep: xC,
        disabled: nC = !1
      } = CC;
      const wC = (0, oC.useRef)(null),
        uC = (0, oC.useRef)(null);
      (0, oC.useLayoutEffect)((() => {
        var CC, DC, lC;
        const oC = null !== (CC = null === (DC = wC.current) || void 0 === DC ? void 0 : DC.querySelector(".rangeslider")) && void 0 !== CC ? CC : null;
        null === oC || void 0 === oC || oC.setAttribute("data-pad-slider", ""), null === oC || void 0 === oC || oC.setAttribute("data-pad-focusable", ""), null === oC || void 0 === oC || null === (lC = oC.querySelector(".rangeslider__handle")) || void 0 === lC || lC.setAttribute("data-pad-slider-handle", ""), uC.current = oC
      }), []), (0, oC.useLayoutEffect)((() => {
        var CC, DC;
        nC ? null === (CC = uC.current) || void 0 === CC || CC.setAttribute("aria-disabled", "true") : null === (DC = uC.current) || void 0 === DC || DC.removeAttribute("aria-disabled")
      }), [nC]);
      const jC = Math.max(iC(AC), iC(lC)),
        SC = CC => {
          if (CC >= PC) return PC;
          if (CC <= lC) return lC;
          const DC = Number((Math.round((CC - lC) / AC) * AC + lC).toFixed(jC));
          return Math.min(PC, Math.max(lC, DC))
        },
        BC = (0, oC.useRef)(EC);
      BC.current = EC, (0, oC.useEffect)((() => {
        const CC = wC.current;
        if (!CC) return;
        const DC = CC => {
          var DC;
          yC.has(CC.key) && (null === (DC = BC.current) || void 0 === DC || DC.call(BC))
        };
        return CC.addEventListener("keyup", DC), () => {
          CC.removeEventListener("keyup", DC)
        }
      }), []);
      const sC = (0, oC.useRef)(null),
        ZC = (0, oC.useRef)((() => {}));
      ZC.current = () => {
        null === bC || void 0 === bC || bC(!1), null === EC || void 0 === EC || EC()
      }, (0, oC.useLayoutEffect)((() => {
        const CC = sC.current,
          DC = wC.current;
        let lC = !1;
        const oC = () => {
            CC.state.active && CC.handleEnd()
          },
          aC = CC => {
            lC = Array.from(CC.touches).some((CC => CC.target instanceof Node && DC.contains(CC.target))), "touchcancel" !== CC.type || lC || oC()
          },
          PC = () => {
            lC || document.hasFocus() || oC()
          },
          AC = CC => {
            lC || CC.buttons !== 1 << [0, 2, 1][CC.button] || oC()
          };
        return DC.addEventListener("touchstart", aC, !0), DC.addEventListener("touchend", aC, !0), DC.addEventListener("touchcancel", aC, !0), window.addEventListener("blur", PC), document.addEventListener("mousedown", AC, !0), () => {
          DC.removeEventListener("touchstart", aC, !0), DC.removeEventListener("touchend", aC, !0), DC.removeEventListener("touchcancel", aC, !0), window.removeEventListener("blur", PC), document.removeEventListener("mousedown", AC, !0), document.removeEventListener("mousemove", CC.handleDrag), document.removeEventListener("mouseup", CC.handleEnd), CC.state.active && ZC.current()
        }
      }), []);
      const UC = (0, oC.useRef)(!1);
      return (0, hC.g)(uC, {
        adjust: CC => {
          if (nC) return;
          const oC = null !== xC && void 0 !== xC ? xC : Math.max(AC, Math.round((PC - lC) / 20 / AC) * AC),
            aC = SC(DC + CC * oC * (vC ? -1 : 1));
          aC !== DC && (null === RC || void 0 === RC || RC(), KC(aC), null === EC || void 0 === EC || EC())
        },
        setFraction: CC => {
          if (nC) return;
          const oC = SC(lC + (vC ? 1 - CC : CC) * (PC - lC));
          oC !== DC && (UC.current || (UC.current = !0, null === RC || void 0 === RC || RC()), KC(oC))
        },
        endDrag: () => {
          UC.current && (UC.current = !1, null === EC || void 0 === EC || EC())
        }
      }), (0, kC.jsx)("div", {
        ref: wC,
        style: {
          display: "contents"
        },
        children: (0, kC.jsx)(aC.b, {
          ref: sC,
          value: DC,
          min: lC,
          max: PC,
          step: AC,
          onChange: (CC, DC) => {
            if ("keydown" !== DC.type) {
              if ("mousemove" === DC.type && 0 === DC.buttons) return void sC.current.handleEnd();
              if (sC.current.state.limit <= 0) return
            }
            KC(SC(CC))
          },
          orientation: LC,
          reverse: vC,
          tooltip: cC,
          labels: QC,
          handleLabel: rC,
          format: XC,
          onChangeStart: () => {
            null === RC || void 0 === RC || RC(), null === bC || void 0 === bC || bC(!0)
          },
          onChangeComplete: () => {
            ZC.current()
          }
        })
      })
    }
    async function RC() {
      const CC = bC.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await CC.getResult() && (0, cC.reloadBloxd)()
    }

    function EC(CC) {
      let {
        label: DC,
        options: lC,
        value: oC,
        onChange: aC,
        circleInfoText: PC
      } = CC;
      return (0, kC.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, kC.jsxs)("div", {
          className: "SliderText",
          children: [DC, PC && (0, kC.jsx)(AC.d, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: PC
          })]
        }), (0, kC.jsx)(KC.b, {
          ariaLabel: DC,
          options: lC,
          value: oC,
          onChange: aC
        })]
      })
    }
  },
  6152: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => yC,
      e: () => iC
    });
    var oC = lC(4603),
      aC = lC(2479),
      PC = lC(81),
      AC = lC(1214),
      KC = lC.n(AC),
      LC = lC(1572),
      vC = lC(4595),
      bC = lC(1607),
      cC = lC(6157),
      hC = lC(6183),
      kC = lC(728),
      QC = lC(6222),
      rC = lC(1431);

    function yC(CC) {
      var DC;
      let {
        setApplySettingsCallback: lC
      } = CC;
      const [, AC] = (0, PC.useReducer)((CC => CC + 1), 0), KC = (0, PC.useRef)(!1), LC = (0, PC.useRef)(null);

      function yC(CC, DC) {
        vC.e.setFromJson(CC, "player");
        const oC = vC.e.saveTexturePack();
        if (kC.I) {
          const CC = vC.e.toJson();
          oC.then((DC => {
            DC && (0, QC.b)(CC)
          }))
        } else KC.current ||= DC, LC.current !== vC.e.getId() || vC.e.getId() === aC.p.CUSTOM && KC.current ? lC((() => cC.g)) : lC(null);
        AC()
      }
      async function XC(CC) {
        if (vC.e.getId() !== CC.metaData.id) {
          if (vC.e.getId() === aC.p.CUSTOM && vC.e.getFromFolderName()) {
            const CC = bC.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await CC.getResult()) return
          }
          yC(CC, !1)
        }
      }(0, PC.useEffect)((() => {
        LC.current = vC.e.getId()
      }), []);
      const RC = oC.b,
        EC = [RC, ...Object.values(aC.p).filter((CC => CC !== RC))];
      return (0, rC.jsx)(rC.Fragment, {
        children: (0, rC.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, rC.jsx)("div", {
            className: "TexturePackList",
            children: EC.map((CC => (0, rC.jsx)(iC, {
              id: CC,
              isSelected: CC === vC.e.getId(),
              setSelected: XC
            }, CC)))
          }), vC.e.getId() === aC.p.CUSTOM && (0, rC.jsx)(hC.e, {
            folderName: null !== (DC = vC.e.getFromFolderName()) && void 0 !== DC ? DC : null,
            onTexturePackUpdated: function(CC) {
              yC(CC, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function iC(CC) {
      let {
        id: DC,
        isSelected: lC,
        setSelected: AC,
        disabled: vC = !1
      } = CC;
      const [bC, cC] = (0, PC.useState)(!0), [hC, kC] = (0, PC.useState)(""), [QC, yC] = (0, PC.useState)(""), [iC, XC] = (0, PC.useState)(""), RC = (0, PC.useRef)({});
      return (0, PC.useEffect)((() => {
        (0, oC.j)(DC).then((CC => {
          var DC;
          CC && (RC.current = CC, cC(!1), kC(RC.current.metaData.name), yC(RC.current.metaData.author), XC(null !== (DC = RC.current.metaData.previewImage) && void 0 !== DC ? DC : ""))
        })).catch((CC => {
          console.warn(`Failed to fetch texture pack ${DC}`, CC)
        }))
      }), [DC]), (0, rC.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": vC || void 0,
        className: KC()("TexturePack", {
          Selected: lC,
          Custom: DC === aC.p.CUSTOM,
          Disabled: vC
        }),
        onClick: () => {
          bC || vC || AC(RC.current)
        },
        children: [(0, rC.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: iC ? `url(${iC})` : void 0
          }
        }), bC && (0, rC.jsx)("div", {
          className: "TexturePackName",
          children: (0, rC.jsx)(LC.e, {})
        }), !bC && hC && (0, rC.jsx)("div", {
          className: "TexturePackName",
          children: hC
        }), !bC && QC && (0, rC.jsx)("div", {
          className: "TexturePackAuthor",
          children: QC
        })]
      })
    }
  },
  6189: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      h: () => AC,
      k: () => PC
    });
    var oC = lC(6198);
    const aC = [CC => CC.strict ? "strict" : "nonStrict", CC => CC.program];

    function PC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const oC = {};
      for (const aC in lC) oC[aC] = `\0${aC}\0`;
      return CC(DC, oC).replace(/\0(\w+)\0/g, ((CC, DC) => lC[DC]))
    }

    function AC(CC) {
      return null === CC.file ? null : CC.line > 0 ? `${CC.file}:${CC.line}` : CC.file
    }

    function KC(CC) {
      const DC = new Map(CC.map((CC => [LC(CC).join("."), CC])));
      if (0 === DC.size) return [];
      const lC = bC([...DC.values()]);
      return 0 === lC[0].length ? [] : lC
    }

    function LC(CC) {
      return aC.map((DC => DC(CC)))
    }
    const vC = aC.map((CC => new Set(oC.g.map(CC)).size));

    function bC(CC) {
      const DC = aC.map((DC => new Set(CC.map(DC)))),
        lC = DC.reduce(((CC, DC) => CC * DC.size), 1),
        oC = DC.every(((CC, DC) => 1 === CC.size || CC.size === vC[DC]));
      if (lC === CC.length && oC) return [aC.filter(((CC, lC) => 1 === DC[lC].size)).map((DC => DC(CC[0])))];
      let PC = null;
      for (let AC = 0; AC < aC.length; AC++) {
        if (1 === DC[AC].size) continue;
        const lC = cC(CC, aC[AC]).flatMap(bC);
        (null === PC || lC.length < PC.length) && (PC = lC)
      }
      return PC
    }

    function cC(CC, DC) {
      const lC = new Map;
      for (const aC of CC) {
        var oC;
        const CC = DC(aC);
        lC.set(CC, [...null !== (oC = lC.get(CC)) && void 0 !== oC ? oC : [], aC])
      }
      return [...lC.values()]
    }
  },
  6174: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => AC
    });
    var oC = lC(81);
    const aC = new WeakMap,
      PC = CC => {
        var DC;
        const lC = CC.closest("[data-pad-slider]");
        return lC && null !== (DC = aC.get(lC)) && void 0 !== DC ? DC : null
      },
      AC = (CC, DC) => {
        const lC = (0, oC.useRef)(DC);
        lC.current = DC, (0, oC.useEffect)((() => {
          if (CC.current) return ((CC, DC) => (aC.set(CC, DC), () => {
            aC.get(CC) === DC && aC.delete(CC)
          }))(CC.current, {
            adjust: CC => {
              lC.current.adjust(CC)
            },
            setFraction: CC => {
              lC.current.setFraction(CC)
            },
            endDrag: () => {
              lC.current.endDrag()
            }
          })
        }), [CC])
      }
  },
  6198: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.k,
      g: () => aC,
      i: () => oC.u
    });
    var oC = lC(6206);
    const aC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model"].map((DC => ({
      strict: CC,
      program: DC
    })))))
  },
  6228: (CC, DC, lC) => {
    function oC(CC, DC) {
      return aC(CC, DC)
    }

    function aC(CC, DC) {
      if (CC === DC) return !0;
      if ("object" !== typeof CC || "object" !== typeof DC || null === CC || null === DC || Array.isArray(CC) !== Array.isArray(DC)) return !1;
      const lC = CC,
        oC = DC,
        PC = Object.keys(lC);
      return PC.length === Object.keys(oC).length && PC.every((CC => Object.prototype.hasOwnProperty.call(oC, CC) && aC(lC[CC], oC[CC])))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  6222: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      d: () => KC
    });
    var oC = lC(2479),
      aC = lC(6228);
    let PC = null;

    function AC(CC) {
      PC = {
        pack: CC.metaData.id === oC.b ? null : CC
      }
    }

    function KC(CC) {
      return !(null === PC || !(0, aC.e)(PC.pack, CC)) && (PC = null, !0)
    }
  },
  6206: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => bC,
      B: () => hC,
      e: () => KC,
      i: () => AC,
      k: () => oC,
      m: () => rC,
      q: () => cC,
      u: () => aC,
      w: () => PC,
      x: () => vC
    });
    const oC = 5;

    function aC(CC) {
      return CC === oC
    }

    function PC(CC) {
      return [...CC.features]
    }
    const AC = 262144,
      KC = 256,
      LC = 256;

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const DC = [];
      for (const [lC, oC] of Object.entries(CC)) {
        if ("string" !== typeof oC) return `${lC} isn't text.`;
        DC.push({
          path: lC,
          source: oC
        })
      }
      return DC.sort(((CC, DC) => cC(CC.path, DC.path))),
        function(CC) {
          if (0 === CC.length) return "The pack has no .wgsl files.";
          if (CC.length > KC) return `The pack has more than ${KC} .wgsl files.`;
          const DC = new Set;
          for (const {
              path: lC
            }
            of CC) {
            const CC = kC(lC);
            if (null !== CC) return CC;
            if (DC.has(lC)) return `The pack has two files at ${lC}.`;
            DC.add(lC)
          }
          return hC(CC) > AC ? `The pack's .wgsl files are over ${AC/1024} KB in total.` : null
        }(DC) ?? DC
    }

    function bC(CC) {
      const DC = {};
      for (const lC of CC) DC[lC.path] = lC.source;
      return DC
    }

    function cC(CC, DC) {
      return CC < DC ? -1 : CC > DC ? 1 : 0
    }

    function hC(CC) {
      const DC = new TextEncoder;
      let lC = 0;
      for (const {
          source: oC
        }
        of CC) lC += DC.encode(oC).byteLength;
      return lC
    }

    function kC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > LC) return `A file path is over ${LC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const QC = /^(.*)\[rot\[([1-4])$/;

    function rC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const oC = new Map;
      DC.forEach(((CC, DC) => {
        let {
          numAnimStates: lC,
          animStartIdx: aC
        } = CC;
        for (let PC = 1; PC < lC; PC++) oC.set(aC + PC - 1, DC)
      }));
      const aC = Object.entries(CC),
        PC = new Map;
      for (const [rC, yC] of aC) {
        const CC = QC.exec(rC);
        "1" === CC?.[2] && PC.set(CC[1], yC + 1)
      }
      const AC = CC => {
          const DC = QC.exec(CC);
          return DC && PC.has(DC[1]) ? {
            root: DC[1],
            rotation: Number(DC[2]) - 1
          } : null
        },
        KC = new Set(aC.map((CC => {
          let [DC] = CC;
          return AC(DC)?.root ?? DC
        }))),
        LC = (CC, lC) => {
          const oC = CC.replace(/_?0$/, "");
          return (DC[lC]?.numAnimStates ?? 0) > 1 && !KC.has(oC) ? oC : CC
        },
        vC = new Map;
      for (const [QC, rC] of aC) vC.set(rC, LC(AC(QC)?.root ?? QC, rC));
      const bC = aC.reduce(((CC, DC) => {
          let [, lC] = DC;
          return Math.max(CC, lC + 1)
        }), 0),
        cC = Array.from({
          length: bC
        }, ((CC, DC) => ({
          id: DC + 1,
          rotation: 0
        }))),
        hC = new Map,
        kC = new Map;
      for (const [QC, rC] of aC) {
        const CC = AC(QC),
          DC = oC.get(rC);
        if (void 0 !== DC) {
          const lC = vC.get(DC);
          kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "frame"
          }), CC && !kC.has(CC.root) && kC.set(CC.root, {
            name: CC.root,
            texture: lC,
            kind: "frame"
          });
          continue
        }
        const lC = vC.get(rC),
          aC = CC?.root ?? QC;
        if (lC !== aC && kC.set(aC, {
            name: aC,
            texture: lC,
            kind: "frame"
          }), CC) {
          const DC = PC.get(CC.root);
          cC[rC] = {
            id: DC,
            rotation: CC.rotation
          }, hC.set(lC, DC), kC.set(QC, {
            name: QC,
            texture: lC,
            kind: "rotation"
          })
        } else hC.set(lC, rC + 1)
      }
      for (const QC of hC.keys()) kC.delete(QC);
      for (const [QC, rC] of lC) {
        const CC = hC.get(rC);
        void 0 === CC || hC.has(QC) || (hC.set(QC, CC), kC.delete(QC))
      }
      return {
        named: [...hC].sort(((CC, DC) => {
          let [lC] = CC, [oC] = DC;
          return lC < oC ? -1 : lC > oC ? 1 : 0
        })).map((CC => {
          let [DC, lC] = CC;
          return {
            name: DC,
            id: lC
          }
        })),
        aliases: [...kC.values()],
        layers: cC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);