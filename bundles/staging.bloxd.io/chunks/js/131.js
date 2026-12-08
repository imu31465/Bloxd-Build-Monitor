export const id = 131;
export const ids = [131];
export const modules = {
  6957: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1797),
      GP = RP(4639),
      lP = RP(832),
      wP = RP(4610),
      IP = RP(5716),
      gP = RP(1536);

    function jP(PP) {
      let {
        game: JP
      } = PP;
      const RP = (0, lP.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AP = (0, wP.d)(JP, RP),
        jP = (0, GP.f)(AP),
        vP = void 0 !== jP.blurhash;
      return (0, gP.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
          loaderType: "Secondary"
        }), !jP.failed && (null !== jP.src || vP) && (0, gP.jsx)("div", {
          className: fP()("SchematicImage", IP.j, {
            SchematicImageFadeIn: jP.fadeIn && !vP
          }),
          style: (0, IP.f)(jP),
          children: (0, gP.jsx)(IP.e, {
            image: jP
          })
        }), jP.failed && (0, gP.jsx)("div", {
          className: "SchematicImageError",
          children: (0, gP.jsx)(sP.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7111: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => pP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(7038),
      GP = RP(1797),
      lP = RP(1442),
      wP = RP(5324),
      IP = RP(5452),
      gP = RP(1706),
      jP = RP(5329),
      vP = RP(7114),
      yP = RP(7119),
      zP = RP(1536);

    function pP(PP) {
      let {
        folderName: JP,
        onTexturePackUpdated: fP,
        disabled: pP = !1,
        maxFileSizeMb: xP,
        packOwner: LP
      } = PP;
      const {
        t: HP
      } = (0, lP.A)(), [ZP, nP] = (0, AP.useState)(!1), [DP, TP] = (0, AP.useState)(null), [hP, aP] = (0, AP.useState)(null), YP = (0, AP.useRef)(null);
      async function iP(PP) {
        nP(!0);
        try {
          const JP = await (0, wP.t)(PP);
          if ("customGame" === LP && (0, IP.j)(JP)) return void TP(HP(IP.b));
          if (void 0 !== xP) {
            const PP = JSON.stringify(JP).length / 1048576;
            if (PP > xP) return void TP(HP("customTexturePack:packTooBig", {
              size: PP.toFixed(1),
              max: xP
            }))
          }
          TP(null), aP(null), fP(JP), YP.current = JP,
            function(PP, JP) {
              const AP = PP.modelOverrides;
              AP && Promise.all([RP.e(262), RP.e(261)]).then((() => RP(37331))).then((RP => {
                let {
                  packDisplayName: fP,
                  refusedPackModels: sP,
                  packModelSummary: SP
                } = RP;
                const GP = fP(PP.metaData);
                JP(SP(GP, sP(GP, AP, !1)))
              })).catch((PP => {
                console.error("Checking the texture pack's models failed:", PP)
              }))
            }(JP, (PP => {
              YP.current === JP && aP(PP)
            }))
        } catch (JP) {
          if (JP instanceof jP.e) {
            const PP = "customTexturePack:invalidPack" !== JP.translationKey || (0, yP.g)() ? JP.translationKey : "customTexturePack:invalidPackZip";
            TP((0, vP.j)(HP, PP, JP.params))
          } else console.error("Couldn't read the texture pack", JP), TP(HP("customTexturePack:errorTitle"))
        } finally {
          nP(!1)
        }
      }
      const {
        getRootProps: WP,
        getInputProps: mP,
        isDragActive: OP,
        open: rP
      } = (0, SP.b)({
        onDrop: iP,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: pP
      });
      return (0, zP.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, zP.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [HP("settingsMenu:customTextureWarning"), ".", (0, zP.jsx)("br", {}), HP("settingsMenu:viewDocumentation"), ":", " ", (0, zP.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), DP && (0, zP.jsxs)("div", {
          className: "CustomTextureError",
          children: [HP("general:error"), ": ", DP]
        }), hP && (0, zP.jsx)("div", {
          className: "CustomTextureError",
          children: hP
        }), (0, zP.jsxs)("div", {
          ...WP({
            className: sP()("CustomTextureFolderUpload", {
              ActiveDrag: OP,
              Disabled: pP
            })
          }),
          children: [(0, zP.jsx)("input", {
            ...mP({
              webkitdirectory: "true"
            })
          }), ZP && (0, zP.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, zP.jsx)(GP.b, {})
          }), !ZP && !OP && JP && (0, zP.jsxs)(zP.Fragment, {
            children: [(0, zP.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, zP.jsx)(gP.b, {
                name: "folder-image"
              })
            }), (0, zP.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: JP
            })]
          }), !ZP && (OP || !JP) && (0, zP.jsxs)(zP.Fragment, {
            children: [(0, zP.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, zP.jsx)(gP.b, {
                name: "up-from-bracket"
              })
            }), (0, zP.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: HP((0, yP.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !ZP && (0, zP.jsx)(yP.c, {
            disabled: pP,
            openFolderPicker: rP,
            onFiles: PP => {
              iP(PP)
            }
          })]
        })]
      })
    }
  },
  7119: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      g: () => wP
    });
    var AP = RP(71),
      fP = RP(1784),
      sP = RP(1442),
      SP = RP(115),
      GP = RP(5286),
      lP = RP(1536);

    function wP() {
      return !(0, SP.isMobile)()
    }

    function IP(PP) {
      let {
        disabled: JP,
        openFolderPicker: RP,
        onFiles: SP
      } = PP;
      const {
        t: IP
      } = (0, sP.A)(), gP = (0, AP.useRef)(null);
      return (0, lP.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, lP.jsx)("input", {
          ref: gP,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(PP) {
            const JP = Array.from(PP.target.files);
            PP.target.value = "", SP(JP)
          }
        }), wP() && (0, lP.jsx)(fP.c, {
          disabled: JP,
          onClick: RP,
          children: IP("general:chooseFolder")
        }), (0, lP.jsx)(fP.c, {
          disabled: JP,
          onClick: () => {
            (0, GP.f)(gP.current)
          },
          children: IP("general:chooseZip")
        })]
      })
    }
  },
  7075: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      d: () => ZP,
      h: () => zP,
      i: () => HP
    });
    var AP = RP(71),
      fP = RP(7079),
      sP = RP(5937),
      SP = RP(1673),
      GP = RP(4538),
      lP = RP(1337),
      wP = RP.n(lP),
      IP = RP(1658),
      gP = RP(2160),
      jP = RP(7105),
      vP = RP(1536);

    function yP(PP) {
      let {
        label: JP,
        onClick: RP,
        checked: AP,
        circleInfoText: fP,
        className: GP,
        disabled: lP,
        note: IP
      } = PP;
      return (0, vP.jsxs)("div", {
        "aria-disabled": lP || void 0,
        "data-pad-focusable": !0,
        className: wP()("SettingBox CheckboxContainer", {
          [GP]: GP,
          SettingBoxDisabled: lP
        }),
        onClick: () => {
          lP || RP(!AP)
        },
        children: [(0, vP.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, vP.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, vP.jsx)(sP.b, {
              className: "SettingsCheckbox",
              checked: AP,
              disabled: lP,
              onChange: () => {}
            })
          }), (0, vP.jsxs)("div", {
            className: "CheckboxText",
            children: [JP, fP && (0, vP.jsx)("span", {
              onClick: PP => PP.stopPropagation(),
              children: (0, vP.jsx)(SP.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: fP
              })
            })]
          })]
        }), IP && (0, vP.jsx)("div", {
          className: "SettingNote",
          children: IP
        })]
      })
    }

    function zP(PP) {
      let {
        name: JP,
        onChange: RP,
        min: fP,
        max: sP,
        step: GP,
        initValue: lP,
        circleInfoText: IP,
        format: gP,
        formatLabel: jP = gP,
        className: yP,
        padStep: zP,
        disabled: pP = !1,
        selectableMax: xP,
        cappedNote: HP,
        cappedNoteOnPush: ZP = !1,
        note: nP,
        onChangeComplete: DP,
        labelAction: TP
      } = PP;
      const [hP, aP] = (0, AP.useState)(lP), YP = (0, AP.useRef)(lP), [iP, WP] = (0, AP.useState)(!1);
      (0, AP.useEffect)((() => {
        lP !== YP.current && WP(!1), YP.current = lP, aP(lP)
      }), [lP]), (0, AP.useEffect)((() => {
        WP(!1)
      }), [xP]);
      const mP = void 0 !== xP && xP < sP,
        OP = mP ? {
          "--slider-selectable": (xP - fP) / (sP - fP)
        } : void 0,
        rP = mP && HP && (!ZP || iP) ? HP : nP,
        XP = (0, vP.jsxs)("div", {
          className: "SliderText",
          children: [`${JP}: ${jP?jP(hP):hP}`, IP && (0, vP.jsx)(SP.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: IP
          })]
        });
      return (0, vP.jsxs)("div", {
        className: wP()("SettingBox SettingsSliderDiv", {
          [yP]: yP,
          SettingBoxDisabled: pP,
          SliderCapped: mP
        }),
        style: OP,
        children: [void 0 === TP && XP, void 0 !== TP && (0, vP.jsxs)("div", {
          className: "SliderHeader",
          children: [XP, TP]
        }), (0, vP.jsx)("div", {
          className: "SliderDiv",
          children: (0, vP.jsx)(LP, {
            value: hP,
            min: fP,
            max: sP,
            step: GP,
            onChange: PP => {
              if (mP && PP > xP && WP(!0), mP && PP >= xP && hP === xP) return;
              const JP = mP ? Math.min(PP, xP) : PP;
              mP && JP < xP && WP(!1), YP.current = JP, aP(JP), RP(JP)
            },
            onChangeComplete: DP && (() => {
              DP(YP.current)
            }),
            format: gP,
            padStep: zP,
            disabled: pP
          })
        }), rP && (0, vP.jsx)("div", {
          className: "SettingNote",
          children: rP
        })]
      })
    }
    const pP = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function xP(PP) {
      var JP;
      return (null !== (JP = String(PP).split(".")[1]) && void 0 !== JP ? JP : "").length
    }

    function LP(PP) {
      let {
        value: JP,
        min: RP,
        max: sP,
        step: SP,
        onChange: GP,
        orientation: lP,
        reverse: wP,
        setIsChanging: IP,
        tooltip: gP,
        labels: yP,
        handleLabel: zP,
        format: LP,
        onChangeStart: HP,
        onChangeComplete: ZP,
        padStep: nP,
        disabled: DP = !1
      } = PP;
      const TP = (0, AP.useRef)(null),
        hP = (0, AP.useRef)(null);
      (0, AP.useLayoutEffect)((() => {
        var PP, JP, RP;
        const AP = null !== (PP = null === (JP = TP.current) || void 0 === JP ? void 0 : JP.querySelector(".rangeslider")) && void 0 !== PP ? PP : null;
        null === AP || void 0 === AP || AP.setAttribute("data-pad-slider", ""), null === AP || void 0 === AP || AP.setAttribute("data-pad-focusable", ""), null === AP || void 0 === AP || null === (RP = AP.querySelector(".rangeslider__handle")) || void 0 === RP || RP.setAttribute("data-pad-slider-handle", ""), hP.current = AP
      }), []), (0, AP.useLayoutEffect)((() => {
        var PP, JP;
        DP ? null === (PP = hP.current) || void 0 === PP || PP.setAttribute("aria-disabled", "true") : null === (JP = hP.current) || void 0 === JP || JP.removeAttribute("aria-disabled")
      }), [DP]);
      const aP = Math.max(xP(SP), xP(RP)),
        YP = PP => {
          if (PP >= sP) return sP;
          if (PP <= RP) return RP;
          const JP = Number((Math.round((PP - RP) / SP) * SP + RP).toFixed(aP));
          return Math.min(sP, Math.max(RP, JP))
        },
        iP = (0, AP.useRef)(ZP);
      iP.current = ZP, (0, AP.useEffect)((() => {
        const PP = TP.current;
        if (!PP) return;
        const JP = PP => {
          var JP;
          pP.has(PP.key) && (null === (JP = iP.current) || void 0 === JP || JP.call(iP))
        };
        return PP.addEventListener("keyup", JP), () => {
          PP.removeEventListener("keyup", JP)
        }
      }), []);
      const WP = (0, AP.useRef)(null),
        mP = (0, AP.useRef)((() => {}));
      mP.current = () => {
        null === IP || void 0 === IP || IP(!1), null === ZP || void 0 === ZP || ZP()
      }, (0, AP.useLayoutEffect)((() => {
        const PP = WP.current,
          JP = TP.current;
        let RP = !1;
        const AP = () => {
            PP.state.active && PP.handleEnd()
          },
          fP = PP => {
            RP = Array.from(PP.touches).some((PP => PP.target instanceof Node && JP.contains(PP.target))), "touchcancel" !== PP.type || RP || AP()
          },
          sP = () => {
            RP || document.hasFocus() || AP()
          },
          SP = PP => {
            RP || PP.buttons !== 1 << [0, 2, 1][PP.button] || AP()
          };
        return JP.addEventListener("touchstart", fP, !0), JP.addEventListener("touchend", fP, !0), JP.addEventListener("touchcancel", fP, !0), window.addEventListener("blur", sP), document.addEventListener("mousedown", SP, !0), () => {
          JP.removeEventListener("touchstart", fP, !0), JP.removeEventListener("touchend", fP, !0), JP.removeEventListener("touchcancel", fP, !0), window.removeEventListener("blur", sP), document.removeEventListener("mousedown", SP, !0), document.removeEventListener("mousemove", PP.handleDrag), document.removeEventListener("mouseup", PP.handleEnd), PP.state.active && mP.current()
        }
      }), []);
      const OP = (0, AP.useRef)(!1);
      return (0, jP.f)(hP, {
        adjust: PP => {
          if (DP) return;
          const AP = null !== nP && void 0 !== nP ? nP : Math.max(SP, Math.round((sP - RP) / 20 / SP) * SP),
            fP = YP(JP + PP * AP * (wP ? -1 : 1));
          fP !== JP && (null === HP || void 0 === HP || HP(), GP(fP), null === ZP || void 0 === ZP || ZP())
        },
        setFraction: PP => {
          if (DP) return;
          const AP = YP(RP + (wP ? 1 - PP : PP) * (sP - RP));
          AP !== JP && (OP.current || (OP.current = !0, null === HP || void 0 === HP || HP()), GP(AP))
        },
        endDrag: () => {
          OP.current && (OP.current = !1, null === ZP || void 0 === ZP || ZP())
        }
      }), (0, vP.jsx)("div", {
        ref: TP,
        style: {
          display: "contents"
        },
        children: (0, vP.jsx)(fP.d, {
          ref: WP,
          value: JP,
          min: RP,
          max: sP,
          step: SP,
          onChange: (PP, JP) => {
            if ("keydown" !== JP.type) {
              if ("mousemove" === JP.type && 0 === JP.buttons) return void WP.current.handleEnd();
              if (WP.current.state.limit <= 0) return
            }
            GP(YP(PP))
          },
          orientation: lP,
          reverse: wP,
          tooltip: gP,
          labels: yP,
          handleLabel: zP,
          format: LP,
          onChangeStart: () => {
            null === HP || void 0 === HP || HP(), null === IP || void 0 === IP || IP(!0)
          },
          onChangeComplete: () => {
            mP.current()
          }
        })
      })
    }
    async function HP() {
      const PP = IP.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await PP.getResult() && (0, gP.reloadBloxd)()
    }

    function ZP(PP) {
      let {
        label: JP,
        options: RP,
        value: AP,
        onChange: fP,
        circleInfoText: sP
      } = PP;
      return (0, vP.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, vP.jsxs)("div", {
          className: "SliderText",
          children: [JP, sP && (0, vP.jsx)(SP.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: sP
          })]
        }), (0, vP.jsx)(GP.b, {
          ariaLabel: JP,
          options: RP,
          value: AP,
          onChange: fP
        })]
      })
    }
  },
  7072: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => pP,
      g: () => xP
    });
    var AP = RP(5324),
      fP = RP(2780),
      sP = RP(71),
      SP = RP(1337),
      GP = RP.n(SP),
      lP = RP(1797),
      wP = RP(5319),
      IP = RP(1658),
      gP = RP(7075),
      jP = RP(7111),
      vP = RP(1054),
      yP = RP(7125),
      zP = RP(1536);

    function pP(PP) {
      var JP;
      let {
        setApplySettingsCallback: RP
      } = PP;
      const [, SP] = (0, sP.useReducer)((PP => PP + 1), 0), GP = (0, sP.useRef)(!1), lP = (0, sP.useRef)(null);

      function pP(PP, JP) {
        wP.c.setFromJson(PP, "player");
        const AP = wP.c.saveTexturePack();
        if (vP.B) {
          const PP = wP.c.toJson();
          AP.then((JP => {
            JP && (0, yP.b)(PP)
          }))
        } else GP.current ||= JP, lP.current !== wP.c.getId() || wP.c.getId() === fP.o.CUSTOM && GP.current ? RP((() => gP.i)) : RP(null);
        SP()
      }
      async function LP(PP) {
        if (wP.c.getId() !== PP.metaData.id) {
          if (wP.c.getId() === fP.o.CUSTOM && wP.c.getFromFolderName()) {
            const PP = IP.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await PP.getResult()) return
          }
          pP(PP, !1)
        }
      }(0, sP.useEffect)((() => {
        lP.current = wP.c.getId()
      }), []);
      const HP = AP.d,
        ZP = [HP, ...Object.values(fP.o).filter((PP => PP !== HP))];
      return (0, zP.jsx)(zP.Fragment, {
        children: (0, zP.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, zP.jsx)("div", {
            className: "TexturePackList",
            children: ZP.map((PP => (0, zP.jsx)(xP, {
              id: PP,
              isSelected: PP === wP.c.getId(),
              setSelected: LP
            }, PP)))
          }), wP.c.getId() === fP.o.CUSTOM && (0, zP.jsx)(jP.d, {
            folderName: null !== (JP = wP.c.getFromFolderName()) && void 0 !== JP ? JP : null,
            onTexturePackUpdated: function(PP) {
              pP(PP, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function xP(PP) {
      let {
        id: JP,
        isSelected: RP,
        setSelected: SP,
        disabled: wP = !1
      } = PP;
      const [IP, gP] = (0, sP.useState)(!0), [jP, vP] = (0, sP.useState)(""), [yP, pP] = (0, sP.useState)(""), [xP, LP] = (0, sP.useState)(""), HP = (0, sP.useRef)({});
      return (0, sP.useEffect)((() => {
        (0, AP.p)(JP).then((PP => {
          var JP;
          PP && (HP.current = PP, gP(!1), vP(HP.current.metaData.name), pP(HP.current.metaData.author), LP(null !== (JP = HP.current.metaData.previewImage) && void 0 !== JP ? JP : ""))
        })).catch((PP => {
          console.warn(`Failed to fetch texture pack ${JP}`, PP)
        }))
      }), [JP]), (0, zP.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": wP || void 0,
        className: GP()("TexturePack", {
          Selected: RP,
          Custom: JP === fP.o.CUSTOM,
          Disabled: wP
        }),
        onClick: () => {
          IP || wP || SP(HP.current)
        },
        children: [(0, zP.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: xP ? `url(${xP})` : void 0
          }
        }), IP && (0, zP.jsx)("div", {
          className: "TexturePackName",
          children: (0, zP.jsx)(lP.b, {})
        }), !IP && jP && (0, zP.jsx)("div", {
          className: "TexturePackName",
          children: jP
        }), !IP && yP && (0, zP.jsx)("div", {
          className: "TexturePackAuthor",
          children: yP
        })]
      })
    }
  },
  7114: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => SP,
      j: () => sP
    });
    var AP = RP(5002);
    const fP = [PP => PP.strict ? "strict" : "nonStrict", PP => PP.program];

    function sP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AP = {};
      for (const fP in RP) AP[fP] = `\0${fP}\0`;
      return PP(JP, AP).replace(/\0(\w+)\0/g, ((PP, JP) => RP[JP]))
    }

    function SP(PP) {
      return null === PP.file ? null : PP.line > 0 ? `${PP.file}:${PP.line}` : PP.file
    }

    function GP(PP) {
      const JP = new Map(PP.map((PP => [lP(PP).join("."), PP])));
      if (0 === JP.size) return [];
      const RP = IP([...JP.values()]);
      return 0 === RP[0].length ? [] : RP
    }

    function lP(PP) {
      return fP.map((JP => JP(PP)))
    }
    const wP = fP.map((PP => new Set(AP.d.map(PP)).size));

    function IP(PP) {
      const JP = fP.map((JP => new Set(PP.map(JP)))),
        RP = JP.reduce(((PP, JP) => PP * JP.size), 1),
        AP = JP.every(((PP, JP) => 1 === PP.size || PP.size === wP[JP]));
      if (RP === PP.length && AP) return [fP.filter(((PP, RP) => 1 === JP[RP].size)).map((JP => JP(PP[0])))];
      let sP = null;
      for (let SP = 0; SP < fP.length; SP++) {
        if (1 === JP[SP].size) continue;
        const RP = gP(PP, fP[SP]).flatMap(IP);
        (null === sP || RP.length < sP.length) && (sP = RP)
      }
      return sP
    }

    function gP(PP, JP) {
      const RP = new Map;
      for (const fP of PP) {
        var AP;
        const PP = JP(fP);
        RP.set(PP, [...null !== (AP = RP.get(PP)) && void 0 !== AP ? AP : [], fP])
      }
      return [...RP.values()]
    }
  },
  7105: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      f: () => SP
    });
    var AP = RP(71);
    const fP = new WeakMap,
      sP = PP => {
        var JP;
        const RP = PP.closest("[data-pad-slider]");
        return RP && null !== (JP = fP.get(RP)) && void 0 !== JP ? JP : null
      },
      SP = (PP, JP) => {
        const RP = (0, AP.useRef)(JP);
        RP.current = JP, (0, AP.useEffect)((() => {
          if (PP.current) return ((PP, JP) => (fP.set(PP, JP), () => {
            fP.get(PP) === JP && fP.delete(PP)
          }))(PP.current, {
            adjust: PP => {
              RP.current.adjust(PP)
            },
            setFraction: PP => {
              RP.current.setFraction(PP)
            },
            endDrag: () => {
              RP.current.endDrag()
            }
          })
        }), [PP])
      }
  },
  7129: (PP, JP, RP) => {
    function AP(PP, JP) {
      return SP(PP, JP)
    }

    function fP(PP, JP) {
      return SP(sP(PP), sP(JP))
    }

    function sP(PP) {
      var JP, RP, AP, fP, sP;
      return {
        textureOverrides: null !== (JP = PP.textureOverrides) && void 0 !== JP ? JP : {},
        modelOverrides: null !== (RP = PP.modelOverrides) && void 0 !== RP ? RP : {},
        skyBoxes: null !== (AP = PP.skyBoxes) && void 0 !== AP ? AP : {},
        customCss: null !== (fP = PP.customCss) && void 0 !== fP ? fP : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (sP = PP.animations) && void 0 !== sP ? sP : {}
      }
    }

    function SP(PP, JP) {
      if (PP === JP) return !0;
      if ("object" !== typeof PP || "object" !== typeof JP || null === PP || null === JP || Array.isArray(PP) !== Array.isArray(JP)) return !1;
      const RP = PP,
        AP = JP,
        fP = Object.keys(RP);
      return fP.length === Object.keys(AP).length && fP.every((PP => Object.prototype.hasOwnProperty.call(AP, PP) && SP(RP[PP], AP[PP])))
    }
    RP.d(JP, {
      b: () => fP,
      c: () => AP
    })
  },
  7125: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      f: () => GP
    });
    var AP = RP(2780),
      fP = RP(7129);
    let sP = null;

    function SP(PP) {
      sP = {
        pack: PP.metaData.id === AP.e ? null : PP
      }
    }

    function GP(PP) {
      return !(null === sP || !(0, fP.c)(sP.pack, PP)) && (sP = null, !0)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);