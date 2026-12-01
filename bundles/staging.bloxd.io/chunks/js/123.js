export const id = 123;
export const ids = [123];
export const modules = {
  6169: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1554),
      Cr = tr(1548),
      br = tr(5098),
      kr = tr(144),
      Sr = tr(5142),
      Rr = tr(5129),
      Nr = tr(1423);

    function yr(rr) {
      let {
        game: Lr
      } = rr;
      const tr = (0, kr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        pr = (0, Sr.h)(Lr, tr),
        yr = (0, br.g)(pr),
        qr = void 0 !== yr.blurhash;
      return (0, Nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [yr.isLoading && !qr && (0, Nr.jsx)(Cr.e, {
          loaderType: "Secondary"
        }), !yr.failed && (null !== yr.src || qr) && (0, Nr.jsx)("div", {
          className: sr()("SchematicImage", Rr.i, {
            SchematicImageFadeIn: yr.fadeIn && !qr
          }),
          style: (0, Rr.e)(yr),
          children: (0, Nr.jsx)(Rr.d, {
            image: yr
          })
        }), yr.failed && (0, Nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Nr.jsx)(Kr.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6293: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => er
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(6224),
      br = tr(1548),
      kr = tr(1317),
      Sr = tr(4715),
      Rr = tr(4857),
      Nr = tr(1554),
      yr = tr(4721),
      qr = tr(6299),
      Br = tr(6305),
      ar = tr(1423);

    function er(rr) {
      let {
        folderName: Lr,
        onTexturePackUpdated: sr,
        disabled: er = !1,
        maxFileSizeMb: Zr,
        packOwner: vr
      } = rr;
      const {
        t: wr
      } = (0, kr.z)(), [xr, jr] = (0, pr.useState)(!1), [gr, cr] = (0, pr.useState)(null), [lr, fr] = (0, pr.useState)(null), ur = (0, pr.useRef)(null);
      async function Hr(rr) {
        jr(!0);
        try {
          const Lr = await (0, Sr.o)(rr);
          if ("customGame" === vr && (0, Rr.h)(Lr)) return void cr(wr(Rr.c));
          if (void 0 !== Zr) {
            const rr = JSON.stringify(Lr).length / 1048576;
            if (rr > Zr) return void cr(wr("customTexturePack:packTooBig", {
              size: rr.toFixed(1),
              max: Zr
            }))
          }
          cr(null), fr(null), sr(Lr), ur.current = Lr,
            function(rr, Lr) {
              const pr = rr.modelOverrides;
              pr && Promise.all([tr.e(249), tr.e(248)]).then((() => tr(36123))).then((tr => {
                let {
                  packDisplayName: sr,
                  refusedPackModels: Kr,
                  packModelSummary: Cr
                } = tr;
                const br = sr(rr.metaData);
                Lr(Cr(br, Kr(br, pr, !1)))
              })).catch((rr => {
                console.error("Checking the texture pack's models failed:", rr)
              }))
            }(Lr, (rr => {
              ur.current === Lr && fr(rr)
            }))
        } catch (Lr) {
          if (Lr instanceof yr.b) {
            const rr = "customTexturePack:invalidPack" !== Lr.translationKey || (0, Br.e)() ? Lr.translationKey : "customTexturePack:invalidPackZip";
            cr((0, qr.i)(wr, rr, Lr.params))
          } else console.error("Couldn't read the texture pack", Lr), cr(wr("customTexturePack:errorTitle"))
        } finally {
          jr(!1)
        }
      }
      const {
        getRootProps: Er,
        getInputProps: Yr,
        isDragActive: Fr,
        open: ir
      } = (0, Cr.e)({
        onDrop: Hr,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: er
      });
      return (0, ar.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, ar.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [wr("settingsMenu:customTextureWarning"), ".", (0, ar.jsx)("br", {}), wr("settingsMenu:viewDocumentation"), ":", " ", (0, ar.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), gr && (0, ar.jsxs)("div", {
          className: "CustomTextureError",
          children: [wr("general:error"), ": ", gr]
        }), lr && (0, ar.jsx)("div", {
          className: "CustomTextureError",
          children: lr
        }), (0, ar.jsxs)("div", {
          ...Er({
            className: Kr()("CustomTextureFolderUpload", {
              ActiveDrag: Fr,
              Disabled: er
            })
          }),
          children: [(0, ar.jsx)("input", {
            ...Yr({
              webkitdirectory: "true"
            })
          }), xr && (0, ar.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, ar.jsx)(br.e, {})
          }), !xr && !Fr && Lr && (0, ar.jsxs)(ar.Fragment, {
            children: [(0, ar.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, ar.jsx)(Nr.d, {
                name: "folder-image"
              })
            }), (0, ar.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Lr
            })]
          }), !xr && (Fr || !Lr) && (0, ar.jsxs)(ar.Fragment, {
            children: [(0, ar.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, ar.jsx)(Nr.d, {
                name: "up-from-bracket"
              })
            }), (0, ar.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: wr((0, Br.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !xr && (0, ar.jsx)(Br.c, {
            disabled: er,
            openFolderPicker: ir,
            onFiles: rr => {
              Hr(rr)
            }
          })]
        })]
      })
    }
  },
  6305: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      e: () => Sr
    });
    var pr = tr(72),
      sr = tr(1678),
      Kr = tr(1317),
      Cr = tr(107),
      br = tr(4686),
      kr = tr(1423);

    function Sr() {
      return !(0, Cr.isMobile)()
    }

    function Rr(rr) {
      let {
        disabled: Lr,
        openFolderPicker: tr,
        onFiles: Cr
      } = rr;
      const {
        t: Rr
      } = (0, Kr.z)(), Nr = (0, pr.useRef)(null);
      return (0, kr.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kr.jsx)("input", {
          ref: Nr,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(rr) {
            const Lr = Array.from(rr.target.files);
            rr.target.value = "", Cr(Lr)
          }
        }), Sr() && (0, kr.jsx)(sr.d, {
          disabled: Lr,
          onClick: tr,
          children: Rr("general:chooseFolder")
        }), (0, kr.jsx)(sr.d, {
          disabled: Lr,
          onClick: () => {
            (0, br.f)(Nr.current)
          },
          children: Rr("general:chooseZip")
        })]
      })
    }
  },
  6259: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      e: () => xr,
      g: () => ar,
      i: () => wr
    });
    var pr = tr(72),
      sr = tr(6266),
      Kr = tr(5429),
      Cr = tr(1595),
      br = tr(4556),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(1583),
      Nr = tr(1995),
      yr = tr(6289),
      qr = tr(1423);

    function Br(rr) {
      let {
        label: Lr,
        onClick: tr,
        checked: pr,
        circleInfoText: sr,
        className: br,
        disabled: kr,
        note: Rr
      } = rr;
      return (0, qr.jsxs)("div", {
        "aria-disabled": kr || void 0,
        "data-pad-focusable": !0,
        className: Sr()("SettingBox CheckboxContainer", {
          [br]: br,
          SettingBoxDisabled: kr
        }),
        onClick: () => {
          kr || tr(!pr)
        },
        children: [(0, qr.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qr.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qr.jsx)(Kr.b, {
              className: "SettingsCheckbox",
              checked: pr,
              disabled: kr,
              onChange: () => {}
            })
          }), (0, qr.jsxs)("div", {
            className: "CheckboxText",
            children: [Lr, sr && (0, qr.jsx)("span", {
              onClick: rr => rr.stopPropagation(),
              children: (0, qr.jsx)(Cr.e, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: sr
              })
            })]
          })]
        }), Rr && (0, qr.jsx)("div", {
          className: "SettingNote",
          children: Rr
        })]
      })
    }

    function ar(rr) {
      let {
        name: Lr,
        onChange: tr,
        min: sr,
        max: Kr,
        step: br,
        initValue: kr,
        circleInfoText: Rr,
        format: Nr,
        className: yr,
        padStep: Br,
        disabled: ar = !1,
        selectableMax: er,
        cappedNote: Zr,
        note: wr,
        onChangeComplete: xr,
        labelAction: jr
      } = rr;
      const [gr, cr] = (0, pr.useState)(kr), lr = (0, pr.useRef)(kr);
      (0, pr.useEffect)((() => {
        lr.current = kr, cr(kr)
      }), [kr]);
      const fr = void 0 !== er && er < Kr,
        ur = fr ? {
          "--slider-selectable": (er - sr) / (Kr - sr)
        } : void 0,
        Hr = fr && Zr ? Zr : wr,
        Er = (0, qr.jsxs)("div", {
          className: "SliderText",
          children: [`${Lr}: ${Nr?Nr(gr):gr}`, Rr && (0, qr.jsx)(Cr.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Rr
          })]
        });
      return (0, qr.jsxs)("div", {
        className: Sr()("SettingBox SettingsSliderDiv", {
          [yr]: yr,
          SettingBoxDisabled: ar,
          SliderCapped: fr
        }),
        style: ur,
        children: [void 0 === jr && Er, void 0 !== jr && (0, qr.jsxs)("div", {
          className: "SliderHeader",
          children: [Er, jr]
        }), (0, qr.jsx)("div", {
          className: "SliderDiv",
          children: (0, qr.jsx)(vr, {
            value: gr,
            min: sr,
            max: Kr,
            step: br,
            onChange: rr => {
              if (fr && rr >= er && gr === er) return;
              const Lr = fr ? Math.min(rr, er) : rr;
              lr.current = Lr, cr(Lr), tr(Lr)
            },
            onChangeComplete: xr && (() => {
              xr(lr.current)
            }),
            format: Nr,
            padStep: Br,
            disabled: ar
          })
        }), Hr && (0, qr.jsx)("div", {
          className: "SettingNote",
          children: Hr
        })]
      })
    }
    const er = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Zr(rr) {
      var Lr;
      return (null !== (Lr = String(rr).split(".")[1]) && void 0 !== Lr ? Lr : "").length
    }

    function vr(rr) {
      let {
        value: Lr,
        min: tr,
        max: Kr,
        step: Cr,
        onChange: br,
        orientation: kr,
        reverse: Sr,
        setIsChanging: Rr,
        tooltip: Nr,
        labels: Br,
        handleLabel: ar,
        format: vr,
        onChangeStart: wr,
        onChangeComplete: xr,
        padStep: jr,
        disabled: gr = !1
      } = rr;
      const cr = (0, pr.useRef)(null),
        lr = (0, pr.useRef)(null);
      (0, pr.useLayoutEffect)((() => {
        var rr, Lr, tr;
        const pr = null !== (rr = null === (Lr = cr.current) || void 0 === Lr ? void 0 : Lr.querySelector(".rangeslider")) && void 0 !== rr ? rr : null;
        null === pr || void 0 === pr || pr.setAttribute("data-pad-slider", ""), null === pr || void 0 === pr || pr.setAttribute("data-pad-focusable", ""), null === pr || void 0 === pr || null === (tr = pr.querySelector(".rangeslider__handle")) || void 0 === tr || tr.setAttribute("data-pad-slider-handle", ""), lr.current = pr
      }), []), (0, pr.useLayoutEffect)((() => {
        var rr, Lr;
        gr ? null === (rr = lr.current) || void 0 === rr || rr.setAttribute("aria-disabled", "true") : null === (Lr = lr.current) || void 0 === Lr || Lr.removeAttribute("aria-disabled")
      }), [gr]);
      const fr = Math.max(Zr(Cr), Zr(tr)),
        ur = rr => {
          if (rr >= Kr) return Kr;
          if (rr <= tr) return tr;
          const Lr = Number((Math.round((rr - tr) / Cr) * Cr + tr).toFixed(fr));
          return Math.min(Kr, Math.max(tr, Lr))
        },
        Hr = (0, pr.useRef)(xr);
      Hr.current = xr, (0, pr.useEffect)((() => {
        const rr = cr.current;
        if (!rr) return;
        const Lr = rr => {
          var Lr;
          er.has(rr.key) && (null === (Lr = Hr.current) || void 0 === Lr || Lr.call(Hr))
        };
        return rr.addEventListener("keyup", Lr), () => {
          rr.removeEventListener("keyup", Lr)
        }
      }), []);
      const Er = (0, pr.useRef)(null),
        Yr = (0, pr.useRef)((() => {}));
      Yr.current = () => {
        null === Rr || void 0 === Rr || Rr(!1), null === xr || void 0 === xr || xr()
      }, (0, pr.useLayoutEffect)((() => {
        const rr = Er.current,
          Lr = cr.current;
        let tr = !1;
        const pr = () => {
            rr.state.active && rr.handleEnd()
          },
          sr = rr => {
            tr = Array.from(rr.touches).some((rr => rr.target instanceof Node && Lr.contains(rr.target))), "touchcancel" !== rr.type || tr || pr()
          },
          Kr = () => {
            tr || document.hasFocus() || pr()
          },
          Cr = rr => {
            tr || rr.buttons !== 1 << [0, 2, 1][rr.button] || pr()
          };
        return Lr.addEventListener("touchstart", sr, !0), Lr.addEventListener("touchend", sr, !0), Lr.addEventListener("touchcancel", sr, !0), window.addEventListener("blur", Kr), document.addEventListener("mousedown", Cr, !0), () => {
          Lr.removeEventListener("touchstart", sr, !0), Lr.removeEventListener("touchend", sr, !0), Lr.removeEventListener("touchcancel", sr, !0), window.removeEventListener("blur", Kr), document.removeEventListener("mousedown", Cr, !0), document.removeEventListener("mousemove", rr.handleDrag), document.removeEventListener("mouseup", rr.handleEnd), rr.state.active && Yr.current()
        }
      }), []);
      const Fr = (0, pr.useRef)(!1);
      return (0, yr.f)(lr, {
        adjust: rr => {
          if (gr) return;
          const pr = null !== jr && void 0 !== jr ? jr : Math.max(Cr, Math.round((Kr - tr) / 20 / Cr) * Cr),
            sr = ur(Lr + rr * pr * (Sr ? -1 : 1));
          sr !== Lr && (null === wr || void 0 === wr || wr(), br(sr), null === xr || void 0 === xr || xr())
        },
        setFraction: rr => {
          if (gr) return;
          const pr = ur(tr + (Sr ? 1 - rr : rr) * (Kr - tr));
          pr !== Lr && (Fr.current || (Fr.current = !0, null === wr || void 0 === wr || wr()), br(pr))
        },
        endDrag: () => {
          Fr.current && (Fr.current = !1, null === xr || void 0 === xr || xr())
        }
      }), (0, qr.jsx)("div", {
        ref: cr,
        style: {
          display: "contents"
        },
        children: (0, qr.jsx)(sr.b, {
          ref: Er,
          value: Lr,
          min: tr,
          max: Kr,
          step: Cr,
          onChange: (rr, Lr) => {
            if ("keydown" !== Lr.type) {
              if ("mousemove" === Lr.type && 0 === Lr.buttons) return void Er.current.handleEnd();
              if (Er.current.state.limit <= 0) return
            }
            br(ur(rr))
          },
          orientation: kr,
          reverse: Sr,
          tooltip: Nr,
          labels: Br,
          handleLabel: ar,
          format: vr,
          onChangeStart: () => {
            null === wr || void 0 === wr || wr(), null === Rr || void 0 === Rr || Rr(!0)
          },
          onChangeComplete: () => {
            Yr.current()
          }
        })
      })
    }
    async function wr() {
      const rr = Rr.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await rr.getResult() && (0, Nr.reloadBloxd)()
    }

    function xr(rr) {
      let {
        label: Lr,
        options: tr,
        value: pr,
        onChange: sr,
        circleInfoText: Kr
      } = rr;
      return (0, qr.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qr.jsxs)("div", {
          className: "SliderText",
          children: [Lr, Kr && (0, qr.jsx)(Cr.e, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Kr
          })]
        }), (0, qr.jsx)(br.b, {
          ariaLabel: Lr,
          options: tr,
          value: pr,
          onChange: sr
        })]
      })
    }
  },
  6253: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => er,
      g: () => Zr
    });
    var pr = tr(4715),
      sr = tr(2531),
      Kr = tr(72),
      Cr = tr(1218),
      br = tr.n(Cr),
      kr = tr(1548),
      Sr = tr(4712),
      Rr = tr(1583),
      Nr = tr(6259),
      yr = tr(6293),
      qr = tr(693),
      Br = tr(6307),
      ar = tr(1423);

    function er(rr) {
      var Lr;
      let {
        setApplySettingsCallback: tr
      } = rr;
      const [, Cr] = (0, Kr.useReducer)((rr => rr + 1), 0), br = (0, Kr.useRef)(!1), kr = (0, Kr.useRef)(null);

      function er(rr, Lr) {
        Sr.c.setFromJson(rr, "player");
        const pr = Sr.c.saveTexturePack();
        if (qr.E) {
          const rr = Sr.c.toJson();
          pr.then((Lr => {
            Lr && (0, Br.e)(rr)
          }))
        } else br.current ||= Lr, kr.current !== Sr.c.getId() || Sr.c.getId() === sr.n.CUSTOM && br.current ? tr((() => Nr.i)) : tr(null);
        Cr()
      }
      async function vr(rr) {
        if (Sr.c.getId() !== rr.metaData.id) {
          if (Sr.c.getId() === sr.n.CUSTOM && Sr.c.getFromFolderName()) {
            const rr = Rr.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              destructive: !0,
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await rr.getResult()) return
          }
          er(rr, !1)
        }
      }(0, Kr.useEffect)((() => {
        kr.current = Sr.c.getId()
      }), []);
      const wr = pr.c,
        xr = [wr, ...Object.values(sr.n).filter((rr => rr !== wr))];
      return (0, ar.jsx)(ar.Fragment, {
        children: (0, ar.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, ar.jsx)("div", {
            className: "TexturePackList",
            children: xr.map((rr => (0, ar.jsx)(Zr, {
              id: rr,
              isSelected: rr === Sr.c.getId(),
              setSelected: vr
            }, rr)))
          }), Sr.c.getId() === sr.n.CUSTOM && (0, ar.jsx)(yr.e, {
            folderName: null !== (Lr = Sr.c.getFromFolderName()) && void 0 !== Lr ? Lr : null,
            onTexturePackUpdated: function(rr) {
              er(rr, !0)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Zr(rr) {
      let {
        id: Lr,
        isSelected: tr,
        setSelected: Cr,
        disabled: Sr = !1
      } = rr;
      const [Rr, Nr] = (0, Kr.useState)(!0), [yr, qr] = (0, Kr.useState)(""), [Br, er] = (0, Kr.useState)(""), [Zr, vr] = (0, Kr.useState)(""), wr = (0, Kr.useRef)({});
      return (0, Kr.useEffect)((() => {
        (0, pr.n)(Lr).then((rr => {
          var Lr;
          rr && (wr.current = rr, Nr(!1), qr(wr.current.metaData.name), er(wr.current.metaData.author), vr(null !== (Lr = wr.current.metaData.previewImage) && void 0 !== Lr ? Lr : ""))
        })).catch((rr => {
          console.warn(`Failed to fetch texture pack ${Lr}`, rr)
        }))
      }), [Lr]), (0, ar.jsxs)("div", {
        "data-pad-focusable": !0,
        "aria-disabled": Sr || void 0,
        className: br()("TexturePack", {
          Selected: tr,
          Custom: Lr === sr.n.CUSTOM,
          Disabled: Sr
        }),
        onClick: () => {
          Rr || Sr || Cr(wr.current)
        },
        children: [(0, ar.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Zr ? `url(${Zr})` : void 0
          }
        }), Rr && (0, ar.jsx)("div", {
          className: "TexturePackName",
          children: (0, ar.jsx)(kr.e, {})
        }), !Rr && yr && (0, ar.jsx)("div", {
          className: "TexturePackName",
          children: yr
        }), !Rr && Br && (0, ar.jsx)("div", {
          className: "TexturePackAuthor",
          children: Br
        })]
      })
    }
  },
  6299: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Cr,
      i: () => Kr
    });
    var pr = tr(4163);
    const sr = [rr => rr.strict ? "strict" : "nonStrict", rr => rr.program];

    function Kr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pr = {};
      for (const sr in tr) pr[sr] = `\0${sr}\0`;
      return rr(Lr, pr).replace(/\0(\w+)\0/g, ((rr, Lr) => tr[Lr]))
    }

    function Cr(rr) {
      return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
    }

    function br(rr) {
      const Lr = new Map(rr.map((rr => [kr(rr).join("."), rr])));
      if (0 === Lr.size) return [];
      const tr = Rr([...Lr.values()]);
      return 0 === tr[0].length ? [] : tr
    }

    function kr(rr) {
      return sr.map((Lr => Lr(rr)))
    }
    const Sr = sr.map((rr => new Set(pr.h.map(rr)).size));

    function Rr(rr) {
      const Lr = sr.map((Lr => new Set(rr.map(Lr)))),
        tr = Lr.reduce(((rr, Lr) => rr * Lr.size), 1),
        pr = Lr.every(((rr, Lr) => 1 === rr.size || rr.size === Sr[Lr]));
      if (tr === rr.length && pr) return [sr.filter(((rr, tr) => 1 === Lr[tr].size)).map((Lr => Lr(rr[0])))];
      let Kr = null;
      for (let Cr = 0; Cr < sr.length; Cr++) {
        if (1 === Lr[Cr].size) continue;
        const tr = Nr(rr, sr[Cr]).flatMap(Rr);
        (null === Kr || tr.length < Kr.length) && (Kr = tr)
      }
      return Kr
    }

    function Nr(rr, Lr) {
      const tr = new Map;
      for (const sr of rr) {
        var pr;
        const rr = Lr(sr);
        tr.set(rr, [...null !== (pr = tr.get(rr)) && void 0 !== pr ? pr : [], sr])
      }
      return [...tr.values()]
    }
  },
  6289: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      f: () => Cr
    });
    var pr = tr(72);
    const sr = new WeakMap,
      Kr = rr => {
        var Lr;
        const tr = rr.closest("[data-pad-slider]");
        return tr && null !== (Lr = sr.get(tr)) && void 0 !== Lr ? Lr : null
      },
      Cr = (rr, Lr) => {
        const tr = (0, pr.useRef)(Lr);
        tr.current = Lr, (0, pr.useEffect)((() => {
          if (rr.current) return ((rr, Lr) => (sr.set(rr, Lr), () => {
            sr.get(rr) === Lr && sr.delete(rr)
          }))(rr.current, {
            adjust: rr => {
              tr.current.adjust(rr)
            },
            setFraction: rr => {
              tr.current.setFraction(rr)
            },
            endDrag: () => {
              tr.current.endDrag()
            }
          })
        }), [rr])
      }
  },
  6316: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return Cr(rr, Lr)
    }

    function sr(rr, Lr) {
      return Cr(Kr(rr), Kr(Lr))
    }

    function Kr(rr) {
      var Lr, tr, pr, sr, Kr;
      return {
        textureOverrides: null !== (Lr = rr.textureOverrides) && void 0 !== Lr ? Lr : {},
        modelOverrides: null !== (tr = rr.modelOverrides) && void 0 !== tr ? tr : {},
        skyBoxes: null !== (pr = rr.skyBoxes) && void 0 !== pr ? pr : {},
        customCss: null !== (sr = rr.customCss) && void 0 !== sr ? sr : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Kr = rr.animations) && void 0 !== Kr ? Kr : {}
      }
    }

    function Cr(rr, Lr) {
      if (rr === Lr) return !0;
      if ("object" !== typeof rr || "object" !== typeof Lr || null === rr || null === Lr || Array.isArray(rr) !== Array.isArray(Lr)) return !1;
      const tr = rr,
        pr = Lr,
        sr = Object.keys(tr);
      return sr.length === Object.keys(pr).length && sr.every((rr => Object.prototype.hasOwnProperty.call(pr, rr) && Cr(tr[rr], pr[rr])))
    }
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    })
  },
  6307: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      i: () => br
    });
    var pr = tr(2531),
      sr = tr(6316);
    let Kr = null;

    function Cr(rr) {
      Kr = {
        pack: rr.metaData.id === pr.e ? null : rr
      }
    }

    function br(rr) {
      return !(null === Kr || !(0, sr.c)(Kr.pack, rr)) && (Kr = null, !0)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);