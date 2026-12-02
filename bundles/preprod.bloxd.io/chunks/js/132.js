export const id = 132;
export const ids = [132];
export const modules = {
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
  8135: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => HV
    });
    var tV = PV(70),
      pV = PV(1807),
      fV = PV(8046),
      IV = PV(1379),
      SV = PV(411),
      gV = PV(1829),
      jV = PV(1593),
      ZV = PV(1799),
      cV = PV(1736),
      bV = PV(1646),
      kV = PV(1925),
      LV = PV(4042),
      TV = PV(4163),
      wV = PV(5874),
      nV = PV(1270),
      eV = PV(1786),
      sV = PV(112),
      YV = PV(1338);
    const UV = PV.p + "static/media/bloxdhubLogo.6a6c367af2ad6e6f1eb3.webp";
    var CV = PV(1250),
      lV = PV.n(CV),
      EV = PV(1596),
      OV = PV(1634),
      FV = PV(8043),
      KV = PV(1452);
    const rV = (0, tV.lazy)((() => Promise.all([PV.e(126), PV.e(95), PV.e(155), PV.e(152), PV.e(133)]).then((() => PV(8076))).then((VV => ({
      default: VV.ShaderPackPublishForm
    })))));

    function WV(VV) {
      let {
        details: XV,
        owner: PV,
        onChanged: pV
      } = VV;
      const {
        t: IV
      } = (0, YV.F)(), SV = (0, ZV.useNavigatePreserveSearch)(), {
        userContext: gV
      } = (0, nV.d)(), [bV, kV] = (0, tV.useState)(!1), [LV, TV] = (0, tV.useState)(null), [wV, sV] = (0, tV.useState)(!1), {
        packId: UV,
        name: CV,
        description: WV,
        live: dV
      } = XV;
      async function aV(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV;
        kV(!0), TV(null);
        try {
          await VV(), XV()
        } catch (PV) {
          console.error("Failed to change a shader pack", PV), TV((0, FV.v)(PV, IV, "shaderPackListing:ownerActionFailed"))
        } finally {
          kV(!1)
        }
      }
      const iV = (0, FV.q)(gV);
      return (0, KV.jsxs)("section", {
        className: "ShaderPackOwnerPanel",
        children: [(0, KV.jsx)("h2", {
          className: "ShaderPackSectionTitle",
          children: IV("general:manage")
        }), (0, FV.S)(PV, !(null === dV || void 0 === dV || !dV.renderId), Date.now(), IV).map((VV => (0, KV.jsxs)("div", {
          className: lV()("ShaderPackOwnerNotice", {
            Warning: "warning" === VV.tone
          }),
          children: [(0, KV.jsx)(EV.e, {
            name: "warning" === VV.tone ? "triangle-exclamation" : "circle-info"
          }), (0, KV.jsxs)("div", {
            children: [VV.text, VV.detail && (0, KV.jsx)("pre", {
              className: "ShaderPackOwnerNoticeDetail",
              children: VV.detail
            })]
          })]
        }, VV.text))), XV.ban && (0, KV.jsxs)("div", {
          className: "ShaderPackOwnerNotice Warning",
          children: [(0, KV.jsx)(EV.e, {
            name: "ban"
          }), (0, KV.jsxs)("div", {
            children: ["Banned by ", XV.ban.byName, " on ", new Date(XV.ban.at).toLocaleString()]
          })]
        }), LV && (0, KV.jsx)("div", {
          className: "ShaderPackOwnerError",
          children: LV
        }), (0, KV.jsxs)("div", {
          className: "ShaderPackOwnerActions",
          children: [(0, KV.jsxs)(cV.N, {
            disabled: bV,
            onClick: () => {
              !async function() {
                const VV = await OV.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:renameTitle",
                  initialValue: CV,
                  maxLength: fV.C,
                  submitText: "general:save",
                  validate: VV => VV.trim().length < fV.E ? IV("shaderPackListing:nameTooShort", {
                    min: String(fV.E)
                  }) : null
                }).getResult();
                "notificationTornDown" !== VV && "submit" === (null === VV || void 0 === VV ? void 0 : VV.type) && VV.value.trim() !== CV && await aV((() => eV.e.updateShaderPack(gV, {
                  packId: UV,
                  name: VV.value.trim()
                })))
              }()
            },
            children: [(0, KV.jsx)(EV.e, {
              name: "pen"
            }), " ", IV("shaderPackListing:rename")]
          }), (0, KV.jsxs)(cV.N, {
            disabled: bV,
            onClick: () => {
              !async function() {
                const VV = await OV.NotificationProvider.showInputPopup({
                  title: "shaderPackListing:editDescription",
                  initialValue: WV,
                  maxLength: fV.q,
                  multiline: !0,
                  allowEmptySubmit: !0,
                  submitText: "general:save"
                }).getResult();
                "notificationTornDown" !== VV && "submit" === (null === VV || void 0 === VV ? void 0 : VV.type) && VV.value.trim() !== WV && await aV((() => eV.e.updateShaderPack(gV, {
                  packId: UV,
                  description: VV.value.trim()
                })))
              }()
            },
            children: [(0, KV.jsx)(EV.e, {
              name: "file-lines"
            }), " ", IV("shaderPackListing:editDescription")]
          }), (0, KV.jsxs)(cV.N, {
            disabled: bV || PV.isBanned && !PV.listed,
            onClick: () => {
              aV((() => eV.e.updateShaderPack(gV, {
                packId: UV,
                listed: !PV.listed
              })))
            },
            children: [(0, KV.jsx)(EV.e, {
              name: PV.listed ? "eye-slash" : "eye"
            }), " ", IV(PV.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
          }), !PV.isBanned && (0, KV.jsxs)(cV.d, {
            disabled: bV,
            onClick: () => {
              sV(!wV)
            },
            children: [(0, KV.jsx)(EV.e, {
              name: "upload"
            }), " ", IV("shaderPackListing:uploadVersion")]
          }), (0, KV.jsxs)(cV.K, {
            disabled: bV || PV.isBanned,
            onClick: () => {
              !async function() {
                !0 === await OV.NotificationProvider.showPromptPopup({
                  title: "shaderPackListing:deleteTitle",
                  subtitle: "shaderPackListing:deleteSubtitle",
                  confirmText: "general:delete",
                  cancelText: "general:cancel",
                  destructive: !0
                }).getResult() && await aV((() => eV.e.deleteShaderPack(gV, UV)), (() => {
                  SV(`${FV.R}?section=mine`, {
                    replace: !0
                  })
                }))
              }()
            },
            children: [(0, KV.jsx)(EV.e, {
              name: "trash-can"
            }), " ", IV("general:delete")]
          }), iV && (0, KV.jsxs)(cV.K, {
            disabled: bV,
            onClick: () => {
              aV((() => eV.e.setShaderPackBanned(gV, UV, !PV.isBanned)))
            },
            children: [(0, KV.jsx)(EV.e, {
              name: PV.isBanned ? "circle-check" : "ban"
            }), " ", PV.isBanned ? "Unban" : "Ban"]
          })]
        }), wV && (0, KV.jsx)(tV.Suspense, {
          fallback: (0, KV.jsx)(jV.d, {}),
          children: (0, KV.jsx)(rV, {
            existing: {
              packId: UV,
              name: CV,
              description: WV
            },
            onPublished: () => {
              sV(!1), pV()
            }
          })
        })]
      })
    }
    var dV = PV(87),
      aV = PV(2263),
      iV = PV(1439),
      zV = PV(6470),
      uV = PV(1351),
      vV = PV(8060),
      DV = PV(8055),
      BV = PV(8064);

    function QV(VV) {
      let {
        item: XV
      } = VV;
      const {
        t: PV
      } = (0, YV.F)(), [pV] = (0, vV.j)(), [IV, SV] = (0, tV.useState)(pV), [gV, jV] = (0, tV.useState)(!1), [ZV, cV] = (0, tV.useState)(!1), {
        s3Url: bV
      } = uV.clientSideServerUrls, {
        width: kV,
        height: LV
      } = fV.u.large, TV = (0, fV.x)(bV, XV, IV, "large"), {
        renderVersion: wV
      } = XV;
      return (0, KV.jsxs)("div", {
        className: "ShaderPackPreviews",
        children: [(0, KV.jsx)(BV.d, {
          selected: IV,
          onSelect: VV => {
            SV(VV), jV(!1)
          },
          imageUrl: VV => (0, fV.x)(bV, XV, VV, "thumb")
        }), (0, KV.jsxs)("div", {
          className: "ShaderPackPreviewStage",
          children: [!gV && (0, KV.jsxs)("button", {
            type: "button",
            className: "ShaderPackPreviewMain",
            title: null === wV ? void 0 : PV("shaderPackListing:fullSize"),
            disabled: null === wV,
            onClick: () => {
              cV(!0)
            },
            children: [(0, KV.jsx)("img", {
              src: TV,
              width: kV,
              height: LV,
              alt: PV(FV.db[IV]),
              draggable: !1
            }), (0, KV.jsx)(DV.c, {
              item: XV
            })]
          }), !gV && null !== wV && (0, KV.jsxs)(GV, {
            side: "Right",
            onClick: () => {
              jV(!0)
            },
            children: [(0, KV.jsx)(EV.e, {
              name: "arrows-left-right"
            }), " ", PV("shaderPackListing:compare")]
          }), gV && null !== wV && (0, KV.jsx)(qV, {
            item: XV,
            packUrl: TV,
            baselineUrl: (0, fV.o)(bV, wV, IV, "large")
          }), gV && (0, KV.jsx)(GV, {
            side: "Left",
            onClick: () => {
              jV(!1)
            },
            children: PV("shaderPackListing:withPack")
          }), gV && (0, KV.jsx)(GV, {
            side: "Right",
            onClick: () => {
              jV(!1)
            },
            children: PV("shaderPackListing:withoutPack")
          })]
        }), ZV && (0, KV.jsx)(oV, {
          fullUrl: (0, fV.x)(bV, XV, IV, "full"),
          largeUrl: TV,
          alt: PV(FV.db[IV]),
          onClose: () => {
            cV(!1)
          }
        })]
      })
    }

    function oV(VV) {
      let {
        fullUrl: XV,
        largeUrl: PV,
        alt: pV,
        onClose: fV
      } = VV;
      const IV = (0, tV.useRef)(null);
      return (0, iV.l)("popup", IV, fV), (0, tV.useEffect)((() => {
        function VV(VV) {
          "Escape" === VV.key && (VV.stopPropagation(), fV())
        }
        return window.addEventListener("keydown", VV, !0), () => {
          window.removeEventListener("keydown", VV, !0)
        }
      }), [fV]), (0, dV.createPortal)((0, KV.jsxs)("div", {
        ref: IV,
        className: "ShaderPackFullSize",
        onClick: fV,
        children: [(0, KV.jsx)("img", {
          className: "ShaderPackFullSizeImage",
          src: XV,
          alt: pV,
          draggable: !1,
          style: {
            backgroundImage: `url(${PV})`
          }
        }), (0, KV.jsx)(cV.g, {
          className: "ShaderPackFullSizeClose",
          onClick: fV
        })]
      }), document.body)
    }
    const hV = 5;

    function qV(VV) {
      let {
        item: XV,
        packUrl: PV,
        baselineUrl: pV
      } = VV;
      const {
        t: IV
      } = (0, YV.F)(), [SV, gV] = (0, tV.useState)(50), jV = (0, tV.useRef)(!1), ZV = (0, tV.useRef)(null), {
        width: cV,
        height: bV
      } = fV.u.large;

      function kV(VV) {
        gV((XV => (0, aV.f)(XV + VV, 0, 100)))
      }

      function LV(VV) {
        const XV = VV.currentTarget.getBoundingClientRect();
        gV((0, aV.f)((VV.clientX - XV.left) / XV.width * 100, 0, 100))
      }
      return (0, zV.f)(ZV, {
        adjust: VV => {
          kV(VV * hV)
        },
        setFraction: VV => {
          gV(100 * VV)
        },
        endDrag: () => {}
      }), (0, KV.jsxs)("div", {
        ref: ZV,
        className: "ShaderPackCompare",
        "data-pad-slider": "",
        "data-pad-focusable": "",
        role: "slider",
        tabIndex: 0,
        "aria-label": IV("shaderPackListing:compare"),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(SV),
        style: {
          "--split": `${SV}%`
        },
        onKeyDown: function(VV) {
          const XV = "ArrowLeft" === VV.key ? -hV : "ArrowRight" === VV.key ? hV : 0;
          0 !== XV && (VV.preventDefault(), kV(XV))
        },
        onPointerDown: VV => {
          jV.current = !0, VV.currentTarget.setPointerCapture(VV.pointerId), LV(VV)
        },
        onPointerMove: VV => {
          jV.current && LV(VV)
        },
        onPointerUp: () => {
          jV.current = !1
        },
        onPointerCancel: () => {
          jV.current = !1
        },
        children: [(0, KV.jsx)("img", {
          className: "ShaderPackCompareBaseline",
          src: pV,
          width: cV,
          height: bV,
          alt: "",
          draggable: !1,
          style: {
            backgroundImage: `url(${PV})`
          }
        }), (0, KV.jsx)("div", {
          className: "ShaderPackCompareLine"
        }), (0, KV.jsx)("img", {
          className: "ShaderPackComparePack",
          src: PV,
          width: cV,
          height: bV,
          alt: "",
          draggable: !1
        }), (0, KV.jsx)(DV.c, {
          item: XV,
          className: "ShaderPackCompareNotice"
        })]
      })
    }

    function GV(VV) {
      let {
        side: XV,
        onClick: PV,
        children: tV
      } = VV;
      return (0, KV.jsx)("button", {
        type: "button",
        className: `ShaderPackStageButton ${XV}`,
        onClick: PV,
        children: (0, KV.jsx)("span", {
          className: "ShaderPackStageButtonFace SmallTextBold",
          children: tV
        })
      })
    }
    var JV = PV(6442),
      NV = PV(385),
      RV = PV(811),
      MV = PV(4422);
    const AV = {
      compiler: "shaderPack:compilerUnavailable",
      download: "shaderPackListing:useDownloadFailed",
      apiVersion: "shaderPackListing:useOtherApiVersion",
      invalid: "shaderPackListing:useInvalid",
      errors: "shaderPackListing:useFailsHere",
      save: "shaderPack:saveFailed"
    };

    function yV(VV) {
      const {
        userContext: XV
      } = (0, nV.d)(), [pV, fV] = (0, tV.useState)(null), [IV, SV] = (0, tV.useState)(!1), [gV, jV] = (0, tV.useState)(!1), [ZV, cV] = (0, tV.useState)(null), bV = null === VV || void 0 === VV ? void 0 : VV.packId, kV = null === VV || void 0 === VV ? void 0 : VV.sourceHash;
      return (0, tV.useEffect)((() => {
        if (SV(!1), cV(null), void 0 === bV) return;
        let VV = !1;
        return Promise.all([(0, sV.hasUsableWebGpuAdapter)(), (0, MV.f)()]).then((XV => {
          let [PV, tV] = XV;
          var pV;
          VV || (fV(PV), SV((null === tV || void 0 === tV || null === (pV = tV.listing) || void 0 === pV ? void 0 : pV.packId) === bV && tV.listing.sourceHash === kV))
        })).catch((XV => {
          console.error("Failed to check whether this shader pack can be used", XV), VV || fV(!1)
        })), () => {
          VV = !0
        }
      }), [bV, kV]), {
        webGpuUsable: pV,
        inUse: IV,
        busy: gV,
        errorKey: ZV,
        use: () => {
          null !== VV && async function(VV) {
            jV(!0), cV(null);
            try {
              const {
                installListedShaderPack: tV
              } = await Promise.all([PV.e(95), PV.e(155), PV.e(159)]).then((() => PV(43807))), pV = await tV({
                packId: VV.packId,
                sourceHash: VV.sourceHash,
                name: VV.name,
                ownerName: VV.ownerName,
                description: VV.description
              });
              if ("failed" === pV.kind) return void cV(AV[pV.reason]);
              SV(!0), eV.e.recordShaderPackDownload(XV, VV.packId).catch((VV => {
                console.error("Failed to count a shader pack's download", VV)
              })), (0, JV.j)()
            } catch (tV) {
              console.error("Failed to use the shader pack", tV), cV("shaderPack:unexpectedError")
            } finally {
              jV(!1)
            }
          }(VV)
        }
      }
    }

    function xV(VV) {
      let {
        packUse: XV
      } = VV;
      const {
        t: PV
      } = (0, YV.F)(), {
        webGpuUsable: tV,
        inUse: pV,
        busy: fV,
        errorKey: IV,
        use: SV
      } = XV, gV = (0, RV.d)(), jV = pV && !gV;
      return (0, KV.jsxs)("div", {
        className: "ShaderPackUse",
        children: [(0, KV.jsxs)(cV.k, {
          disabled: !0 !== tV || pV || gV,
          loading: fV,
          onClick: SV,
          children: [(0, KV.jsx)(EV.e, {
            name: jV ? "check" : "download"
          }), " ", PV(jV ? "shaderPackListing:inUse" : "shaderPackListing:use")]
        }), gV && (0, KV.jsx)("div", {
          className: "ShaderPackUseNote",
          children: PV("shaderPack:pausedOnIos")
        }), !gV && !1 === tV && (0, KV.jsx)("div", {
          className: "ShaderPackUseNote",
          children: PV((0, NV.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
        }), IV && (0, KV.jsx)("div", {
          className: "ShaderPackUseNote Error",
          children: PV(IV)
        })]
      })
    }

    function HV() {
      var VV;
      const {
        t: XV
      } = (0, YV.F)(), PV = (0, ZV.useNavigatePreserveSearch)(), {
        packId: fV
      } = (0, pV.x)(), {
        userContext: IV,
        isUserContextUpdating: SV
      } = (0, nV.d)(), [bV, LV] = (0, tV.useState)(null), [TV, sV] = (0, tV.useState)(null), [UV, CV] = (0, tV.useState)(0), lV = (0, tV.useRef)(0);

      function EV() {
        var VV;
        null !== (VV = (0, ZV.getPreviousLocation)()) && void 0 !== VV && VV.startsWith(FV.R) ? PV(-1) : PV(FV.R)
      }(0, wV.b)(EV), (0, vV.d)(), (0, tV.useEffect)((() => {
        if (SV || void 0 === fV) return;
        const VV = ++lV.current;
        sV(null), eV.e.getShaderPack(IV, fV).then((XV => {
          lV.current === VV && LV(XV)
        })).catch((XV => {
          lV.current === VV && (console.error("Failed to get the shader pack", XV), LV(null), sV({
            error: XV
          }))
        }))
      }), [fV, IV, SV, UV]);
      const OV = () => {
          CV((VV => VV + 1))
        },
        rV = (null === bV || void 0 === bV ? void 0 : bV.packId) === fV ? bV : null,
        dV = (0, vV.m)(),
        aV = yV(null !== (VV = null === rV || void 0 === rV ? void 0 : rV.live) && void 0 !== VV ? VV : null),
        iV = null !== rV && void 0 !== rV && rV.live ? (0, KV.jsx)(mV, {
          item: rV.live,
          favourites: dV,
          packUse: aV
        }) : null;
      return (0, KV.jsxs)("article", {
        className: "ShaderPackInformation AnimFadeIn",
        children: [null !== rV && (0, KV.jsx)(kV.c, {
          meta: (0, gV.X)(rV.name)
        }), (0, KV.jsx)(cV.c, {
          onClick: EV,
          children: XV("shaderPackListing:backToPacks")
        }), null === rV && null === TV && (0, KV.jsx)("div", {
          className: "ShaderPackInformationMessage",
          children: (0, KV.jsx)(jV.d, {})
        }), null !== TV && (0, KV.jsxs)("div", {
          className: "ShaderPackInformationMessage",
          children: [(0, FV.v)(TV.error, XV, "shaderPackListing:loadPackFailed"), (0, KV.jsx)(cV.d, {
            onClick: OV,
            children: XV("general:tryAgain")
          })]
        }), null !== rV && null === TV && (0, KV.jsxs)("div", {
          className: "ShaderPackInformationBody",
          children: [(0, KV.jsxs)("header", {
            className: "ShaderPackInformationHeader",
            children: [(0, KV.jsx)("h1", {
              className: "FullyFancyText",
              children: rV.name
            }), iV]
          }), rV.live && (0, KV.jsx)(QV, {
            item: rV.live
          }), rV.live && (0, KV.jsx)(VX, {
            item: rV.live,
            ownerPreview: rV.ownerPreview,
            bloxdhubSlug: rV.bloxdhubSlug,
            actions: iV
          }), rV.owner && (0, KV.jsx)(WV, {
            details: rV,
            owner: rV.owner,
            onChanged: OV
          })]
        })]
      })
    }

    function mV(VV) {
      let {
        item: XV,
        favourites: PV,
        packUse: tV
      } = VV;
      const pV = PV.isFavourite(XV.packId);
      return (0, KV.jsxs)("div", {
        className: "ShaderPackInformationActions",
        children: [sV.featureFlags.settings.canUseShaderPacks && (0, KV.jsx)(xV, {
          packUse: tV
        }), (0, KV.jsx)(cV.v, {
          className: "ShaderPackInformationLike",
          onClick: () => {
            PV.toggle(XV.packId)
          },
          isLiked: !0 === pV,
          isLoading: null === pV
        })]
      })
    }

    function VX(VV) {
      let {
        item: XV,
        ownerPreview: PV,
        bloxdhubSlug: tV,
        actions: pV
      } = VV;
      const {
        t: SV
      } = (0, YV.F)(), gV = (0, TV.o)(), jV = null === tV ? null : (0, fV.f)(tV);
      return (0, KV.jsxs)("div", {
        className: "ShaderPackFacts",
        children: [XV.description && (0, KV.jsx)("p", {
          className: "ShaderPackDescription",
          children: XV.description
        }), (0, KV.jsxs)("div", {
          className: "ShaderPackFeatureList",
          children: [(null !== PV || null !== jV) && (0, KV.jsx)("div", {
            className: "ShaderPackAuthor",
            children: null !== PV ? (0, KV.jsxs)(KV.Fragment, {
              children: [(0, KV.jsx)(LV.g, {
                playerSocialPreview: PV,
                showLocation: !1,
                linkToProfile: !0
              }), null !== jV && (0, KV.jsx)("a", {
                className: "ShaderPackBloxdhubLogo",
                href: jV,
                target: "_blank",
                rel: "noopener noreferrer",
                children: (0, KV.jsx)("img", {
                  src: UV,
                  alt: fV.b
                })
              })]
            }) : (0, KV.jsxs)("a", {
              className: "ShaderPackBloxdhubName",
              href: jV,
              target: "_blank",
              rel: "noopener noreferrer",
              children: [fV.b, (0, KV.jsx)("img", {
                src: UV,
                alt: ""
              })]
            })
          }), FV.y.filter((VV => XV.features.includes(VV))).map((VV => (0, KV.jsx)(ZV.LinkPreserveSearch, {
            className: "ShaderPackFeature",
            to: (0, FV.F)(VV),
            children: SV(FV.I[VV])
          }, VV)))]
        }), pV, (0, KV.jsxs)("dl", {
          className: "ShaderPackFactList",
          children: [(0, KV.jsxs)("div", {
            children: [(0, KV.jsx)("dt", {
              children: SV("shaderPackListing:downloads")
            }), (0, KV.jsx)("dd", {
              children: (0, IV.N)(XV.downloads)
            })]
          }), (0, KV.jsx)(XX, {
            label: SV("shaderPackListing:updated"),
            time: XV.listedUpdatedAt,
            now: gV
          }), (0, KV.jsx)(XX, {
            label: SV("shaderPackListing:created"),
            time: XV.publishedAt,
            now: gV
          }), null !== XV.gpuCost && (0, KV.jsxs)("div", {
            children: [(0, KV.jsx)("dt", {
              children: SV("shaderPackListing:lag")
            }), (0, KV.jsx)("dd", {
              children: SV("shaderPackListing:lagPercent", {
                percent: String((0, FV.P)(XV.gpuCost))
              })
            })]
          }), (0, KV.jsxs)("div", {
            children: [(0, KV.jsx)("dt", {
              children: SV("shaderPackListing:size")
            }), (0, KV.jsx)("dd", {
              children: SV("shaderPackListing:sizeValue", {
                kilobytes: String((0, FV.L)(XV.sourceBytes))
              })
            })]
          }), (0, KV.jsxs)("div", {
            children: [(0, KV.jsx)("dt", {
              children: SV("shaderPackListing:files")
            }), (0, KV.jsx)("dd", {
              children: XV.fileCount
            })]
          })]
        })]
      })
    }

    function XX(VV) {
      let {
        label: XV,
        time: PV,
        now: tV
      } = VV;
      const {
        t: pV,
        selectedLanguage: fV
      } = (0, YV.F)(), IV = new Date(PV);
      let gV = IV.toLocaleDateString();
      if (tV - PV <= 30 * SV.j) {
        const VV = (0, YV.u)(fV.code, "shaderPackListing:timeAgo");
        gV = pV("shaderPackListing:timeAgo", {
          time: (0, SV.kb)(VV, PV, tV)
        })
      }
      return (0, KV.jsx)(bV.h, {
        tooltipInner: IV.toLocaleString(),
        children: (0, KV.jsxs)("div", {
          children: [(0, KV.jsx)("dt", {
            children: XV
          }), (0, KV.jsx)("dd", {
            children: gV
          })]
        })
      })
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);